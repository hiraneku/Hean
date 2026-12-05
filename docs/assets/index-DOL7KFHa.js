(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const n of s)if(n.type==="childList")for(const a of n.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const n={};return s.integrity&&(n.integrity=s.integrity),s.referrerPolicy&&(n.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?n.credentials="include":s.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function i(s){if(s.ep)return;s.ep=!0;const n=t(s);fetch(s.href,n)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ar="172",jh=0,cl=1,$h=2,Cr=1,qc=2,Ci=3,gi=0,Gt=1,me=2,Vi=0,Ft=1,ve=2,hl=3,ul=4,Zh=5,ss=100,Jh=101,Qh=102,eu=103,tu=104,iu=200,su=201,nu=202,au=203,Co=204,Eo=205,ou=206,ru=207,lu=208,cu=209,hu=210,uu=211,du=212,pu=213,fu=214,Ro=0,Po=1,ko=2,Os=3,Do=4,Lo=5,Io=6,Bo=7,Xc=0,mu=1,gu=2,Gi=0,vu=1,xu=2,yu=3,Su=4,Mu=5,bu=6,_u=7,Yc=300,zs=301,Vs=302,Fo=303,Uo=304,Da=306,Mn=1e3,as=1001,No=1002,ei=1003,wu=1004,Pn=1005,Yt=1006,Oa=1007,os=1008,vi=1009,Kc=1010,jc=1011,bn=1012,Er=1013,rs=1014,fi=1015,Ks=1016,Rr=1017,Pr=1018,Gs=1020,$c=35902,Zc=1021,Jc=1022,Qt=1023,Qc=1024,eh=1025,Bs=1026,Hs=1027,kr=1028,Dr=1029,th=1030,Lr=1031,Ir=1033,ga=33776,va=33777,xa=33778,ya=33779,Oo=35840,zo=35841,Vo=35842,Go=35843,Ho=36196,Wo=37492,qo=37496,Xo=37808,Yo=37809,Ko=37810,jo=37811,$o=37812,Zo=37813,Jo=37814,Qo=37815,er=37816,tr=37817,ir=37818,sr=37819,nr=37820,ar=37821,Sa=36492,or=36494,rr=36495,ih=36283,lr=36284,cr=36285,hr=36286,Tu=3200,Au=3201,sh=0,Cu=1,zi="",ai="srgb",Ws="srgb-linear",wa="linear",pt="srgb",hs=7680,dl=519,Eu=512,Ru=513,Pu=514,nh=515,ku=516,Du=517,Lu=518,Iu=519,ur=35044,pl="300 es",Ri=2e3,Ta=2001;class js{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const n=s.indexOf(t);n!==-1&&s.splice(n,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let n=0,a=s.length;n<a;n++)s[n].call(this,e);e.target=null}}}const Dt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let fl=1234567;const Fs=Math.PI/180,_n=180/Math.PI;function Pi(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Dt[o&255]+Dt[o>>8&255]+Dt[o>>16&255]+Dt[o>>24&255]+"-"+Dt[e&255]+Dt[e>>8&255]+"-"+Dt[e>>16&15|64]+Dt[e>>24&255]+"-"+Dt[t&63|128]+Dt[t>>8&255]+"-"+Dt[t>>16&255]+Dt[t>>24&255]+Dt[i&255]+Dt[i>>8&255]+Dt[i>>16&255]+Dt[i>>24&255]).toLowerCase()}function $e(o,e,t){return Math.max(e,Math.min(t,o))}function Br(o,e){return(o%e+e)%e}function Bu(o,e,t,i,s){return i+(o-e)*(s-i)/(t-e)}function Fu(o,e,t){return o!==e?(t-o)/(e-o):0}function gn(o,e,t){return(1-t)*o+t*e}function Uu(o,e,t,i){return gn(o,e,1-Math.exp(-t*i))}function Nu(o,e=1){return e-Math.abs(Br(o,e*2)-e)}function Ou(o,e,t){return o<=e?0:o>=t?1:(o=(o-e)/(t-e),o*o*(3-2*o))}function zu(o,e,t){return o<=e?0:o>=t?1:(o=(o-e)/(t-e),o*o*o*(o*(o*6-15)+10))}function Vu(o,e){return o+Math.floor(Math.random()*(e-o+1))}function Gu(o,e){return o+Math.random()*(e-o)}function Hu(o){return o*(.5-Math.random())}function Wu(o){o!==void 0&&(fl=o);let e=fl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function qu(o){return o*Fs}function Xu(o){return o*_n}function Yu(o){return(o&o-1)===0&&o!==0}function Ku(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function ju(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function $u(o,e,t,i,s){const n=Math.cos,a=Math.sin,r=n(t/2),l=a(t/2),c=n((e+i)/2),h=a((e+i)/2),u=n((e-i)/2),d=a((e-i)/2),p=n((i-e)/2),m=a((i-e)/2);switch(s){case"XYX":o.set(r*h,l*u,l*d,r*c);break;case"YZY":o.set(l*d,r*h,l*u,r*c);break;case"ZXZ":o.set(l*u,l*d,r*h,r*c);break;case"XZX":o.set(r*h,l*m,l*p,r*c);break;case"YXY":o.set(l*p,r*h,l*m,r*c);break;case"ZYZ":o.set(l*m,l*p,r*h,r*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function di(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function ut(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const U={DEG2RAD:Fs,RAD2DEG:_n,generateUUID:Pi,clamp:$e,euclideanModulo:Br,mapLinear:Bu,inverseLerp:Fu,lerp:gn,damp:Uu,pingpong:Nu,smoothstep:Ou,smootherstep:zu,randInt:Vu,randFloat:Gu,randFloatSpread:Hu,seededRandom:Wu,degToRad:qu,radToDeg:Xu,isPowerOfTwo:Yu,ceilPowerOfTwo:Ku,floorPowerOfTwo:ju,setQuaternionFromProperEuler:$u,normalize:ut,denormalize:di};class ge{constructor(e=0,t=0){ge.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),n=this.x-e.x,a=this.y-e.y;return this.x=n*i-a*s+e.x,this.y=n*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xe{constructor(e,t,i,s,n,a,r,l,c){Xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,n,a,r,l,c)}set(e,t,i,s,n,a,r,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=r,h[3]=t,h[4]=n,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,n=this.elements,a=i[0],r=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],m=i[8],v=s[0],g=s[3],f=s[6],y=s[1],S=s[4],M=s[7],A=s[2],w=s[5],T=s[8];return n[0]=a*v+r*y+l*A,n[3]=a*g+r*S+l*w,n[6]=a*f+r*M+l*T,n[1]=c*v+h*y+u*A,n[4]=c*g+h*S+u*w,n[7]=c*f+h*M+u*T,n[2]=d*v+p*y+m*A,n[5]=d*g+p*S+m*w,n[8]=d*f+p*M+m*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],n=e[3],a=e[4],r=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*r*c-i*n*h+i*r*l+s*n*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],n=e[3],a=e[4],r=e[5],l=e[6],c=e[7],h=e[8],u=h*a-r*c,d=r*l-h*n,p=c*n-a*l,m=t*u+i*d+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=u*v,e[1]=(s*c-h*i)*v,e[2]=(r*i-s*a)*v,e[3]=d*v,e[4]=(h*t-s*l)*v,e[5]=(s*n-r*t)*v,e[6]=p*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*n)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,n,a,r){const l=Math.cos(n),c=Math.sin(n);return this.set(i*l,i*c,-i*(l*a+c*r)+a+e,-s*c,s*l,-s*(-c*a+l*r)+r+t,0,0,1),this}scale(e,t){return this.premultiply(za.makeScale(e,t)),this}rotate(e){return this.premultiply(za.makeRotation(-e)),this}translate(e,t){return this.premultiply(za.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const za=new Xe;function ah(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Aa(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function Zu(){const o=Aa("canvas");return o.style.display="block",o}const ml={};function Ds(o){o in ml||(ml[o]=!0,console.warn(o))}function Ju(o,e,t){return new Promise(function(i,s){function n(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:s();break;case o.TIMEOUT_EXPIRED:setTimeout(n,t);break;default:i()}}setTimeout(n,t)})}function Qu(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function ed(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const gl=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vl=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function td(){const o={enabled:!0,workingColorSpace:Ws,spaces:{},convert:function(s,n,a){return this.enabled===!1||n===a||!n||!a||(this.spaces[n].transfer===pt&&(s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b)),this.spaces[n].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[n].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pt&&(s.r=Us(s.r),s.g=Us(s.g),s.b=Us(s.b))),s},fromWorkingColorSpace:function(s,n){return this.convert(s,this.workingColorSpace,n)},toWorkingColorSpace:function(s,n){return this.convert(s,n,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?wa:this.spaces[s].transfer},getLuminanceCoefficients:function(s,n=this.workingColorSpace){return s.fromArray(this.spaces[n].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,n,a){return s.copy(this.spaces[n].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return o.define({[Ws]:{primaries:e,whitePoint:i,transfer:wa,toXYZ:gl,fromXYZ:vl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ai},outputColorSpaceConfig:{drawingBufferColorSpace:ai}},[ai]:{primaries:e,whitePoint:i,transfer:pt,toXYZ:gl,fromXYZ:vl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ai}}}),o}const rt=td();function ki(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Us(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let us;class id{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{us===void 0&&(us=Aa("canvas")),us.width=e.width,us.height=e.height;const i=us.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=us}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Aa("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),n=s.data;for(let a=0;a<n.length;a++)n[a]=ki(n[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ki(t[i]/255)*255):t[i]=ki(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let sd=0;class oh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=Pi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let n;if(Array.isArray(s)){n=[];for(let a=0,r=s.length;a<r;a++)s[a].isDataTexture?n.push(Va(s[a].image)):n.push(Va(s[a]))}else n=Va(s);i.url=n}return t||(e.images[this.uuid]=i),i}}function Va(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?id.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let nd=0;class Ut extends js{constructor(e=Ut.DEFAULT_IMAGE,t=Ut.DEFAULT_MAPPING,i=as,s=as,n=Yt,a=os,r=Qt,l=vi,c=Ut.DEFAULT_ANISOTROPY,h=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=Pi(),this.name="",this.source=new oh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=n,this.minFilter=a,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mn:e.x=e.x-Math.floor(e.x);break;case as:e.x=e.x<0?0:1;break;case No:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Mn:e.y=e.y-Math.floor(e.y);break;case as:e.y=e.y<0?0:1;break;case No:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ut.DEFAULT_IMAGE=null;Ut.DEFAULT_MAPPING=Yc;Ut.DEFAULT_ANISOTROPY=1;class ft{constructor(e=0,t=0,i=0,s=1){ft.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,n=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*n,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*n,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*n,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*n,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,n;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],m=l[9],v=l[2],g=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,M=(p+1)/2,A=(f+1)/2,w=(h+d)/4,T=(u+v)/4,E=(m+g)/4;return S>M&&S>A?S<.01?(i=0,s=.707106781,n=.707106781):(i=Math.sqrt(S),s=w/i,n=T/i):M>A?M<.01?(i=.707106781,s=0,n=.707106781):(s=Math.sqrt(M),i=w/s,n=E/s):A<.01?(i=.707106781,s=.707106781,n=0):(n=Math.sqrt(A),i=T/n,s=E/n),this.set(i,s,n,t),this}let y=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ad extends js{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);const s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const n=new Ut(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);n.flipY=!1,n.generateMipmaps=i.generateMipmaps,n.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let r=0;r<a;r++)this.textures[r]=n.clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,n=this.textures.length;s<n;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new oh(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class mi extends ad{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class rh extends Ut{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ei,this.minFilter=ei,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class od extends Ut{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ei,this.minFilter=ei,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vt{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,n,a,r){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3];const d=n[a+0],p=n[a+1],m=n[a+2],v=n[a+3];if(r===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(r===1){e[t+0]=d,e[t+1]=p,e[t+2]=m,e[t+3]=v;return}if(u!==v||l!==d||c!==p||h!==m){let g=1-r;const f=l*d+c*p+h*m+u*v,y=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){const A=Math.sqrt(S),w=Math.atan2(A,f*y);g=Math.sin(g*w)/A,r=Math.sin(r*w)/A}const M=r*y;if(l=l*g+d*M,c=c*g+p*M,h=h*g+m*M,u=u*g+v*M,g===1-r){const A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,n,a){const r=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=n[a],d=n[a+1],p=n[a+2],m=n[a+3];return e[t]=r*m+h*u+l*p-c*d,e[t+1]=l*m+h*d+c*u-r*p,e[t+2]=c*m+h*p+r*d-l*u,e[t+3]=h*m-r*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,n=e._z,a=e._order,r=Math.cos,l=Math.sin,c=r(i/2),h=r(s/2),u=r(n/2),d=l(i/2),p=l(s/2),m=l(n/2);switch(a){case"XYZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"YZX":this._x=d*h*u+c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u-d*p*m;break;case"XZY":this._x=d*h*u-c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],n=t[8],a=t[1],r=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+r+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(n-c)*p,this._z=(a-s)*p}else if(i>r&&i>u){const p=2*Math.sqrt(1+i-r-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(n+c)/p}else if(r>u){const p=2*Math.sqrt(1+r-i-u);this._w=(n-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-i-r);this._w=(a-s)/p,this._x=(n+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,n=e._z,a=e._w,r=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*r+s*c-n*l,this._y=s*h+a*l+n*r-i*c,this._z=n*h+a*c+i*l-s*r,this._w=a*h-i*r-s*l-n*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,n=this._z,a=this._w;let r=a*e._w+i*e._x+s*e._y+n*e._z;if(r<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,r=-r):this.copy(e),r>=1)return this._w=a,this._x=i,this._y=s,this._z=n,this;const l=1-r*r;if(l<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*n+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,r),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=n*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),n=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),n*Math.sin(t),n*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class x{constructor(e=0,t=0,i=0){x.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6]*s,this.y=n[1]*t+n[4]*i+n[7]*s,this.z=n[2]*t+n[5]*i+n[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,n=e.elements,a=1/(n[3]*t+n[7]*i+n[11]*s+n[15]);return this.x=(n[0]*t+n[4]*i+n[8]*s+n[12])*a,this.y=(n[1]*t+n[5]*i+n[9]*s+n[13])*a,this.z=(n[2]*t+n[6]*i+n[10]*s+n[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,n=e.x,a=e.y,r=e.z,l=e.w,c=2*(a*s-r*i),h=2*(r*t-n*s),u=2*(n*i-a*t);return this.x=t+l*c+a*u-r*h,this.y=i+l*h+r*c-n*u,this.z=s+l*u+n*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,n=e.elements;return this.x=n[0]*t+n[4]*i+n[8]*s,this.y=n[1]*t+n[5]*i+n[9]*s,this.z=n[2]*t+n[6]*i+n[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,n=e.z,a=t.x,r=t.y,l=t.z;return this.x=s*l-n*r,this.y=n*a-i*l,this.z=i*r-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ga.copy(this).projectOnVector(e),this.sub(Ga)}reflect(e){return this.sub(Ga.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ga=new x,xl=new vt;class xi{constructor(e=new x(1/0,1/0,1/0),t=new x(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const n=i.getAttribute("position");if(t===!0&&n!==void 0&&e.isInstancedMesh!==!0)for(let a=0,r=n.count;a<r;a++)e.isMesh===!0?e.getVertexPosition(a,ci):ci.fromBufferAttribute(n,a),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),kn.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),kn.copy(i.boundingBox)),kn.applyMatrix4(e.matrixWorld),this.union(kn)}const s=e.children;for(let n=0,a=s.length;n<a;n++)this.expandByObject(s[n],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Js),Dn.subVectors(this.max,Js),ds.subVectors(e.a,Js),ps.subVectors(e.b,Js),fs.subVectors(e.c,Js),Di.subVectors(ps,ds),Li.subVectors(fs,ps),Ki.subVectors(ds,fs);let t=[0,-Di.z,Di.y,0,-Li.z,Li.y,0,-Ki.z,Ki.y,Di.z,0,-Di.x,Li.z,0,-Li.x,Ki.z,0,-Ki.x,-Di.y,Di.x,0,-Li.y,Li.x,0,-Ki.y,Ki.x,0];return!Ha(t,ds,ps,fs,Dn)||(t=[1,0,0,0,1,0,0,0,1],!Ha(t,ds,ps,fs,Dn))?!1:(Ln.crossVectors(Di,Li),t=[Ln.x,Ln.y,Ln.z],Ha(t,ds,ps,fs,Dn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Si=[new x,new x,new x,new x,new x,new x,new x,new x],ci=new x,kn=new xi,ds=new x,ps=new x,fs=new x,Di=new x,Li=new x,Ki=new x,Js=new x,Dn=new x,Ln=new x,ji=new x;function Ha(o,e,t,i,s){for(let n=0,a=o.length-3;n<=a;n+=3){ji.fromArray(o,n);const r=s.x*Math.abs(ji.x)+s.y*Math.abs(ji.y)+s.z*Math.abs(ji.z),l=e.dot(ji),c=t.dot(ji),h=i.dot(ji);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>r)return!1}return!0}const rd=new xi,Qs=new x,Wa=new x;class ls{constructor(e=new x,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):rd.setFromPoints(e).getCenter(i);let s=0;for(let n=0,a=e.length;n<a;n++)s=Math.max(s,i.distanceToSquared(e[n]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qs.subVectors(e,this.center);const t=Qs.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Qs,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qs.copy(e.center).add(Wa)),this.expandByPoint(Qs.copy(e.center).sub(Wa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Mi=new x,qa=new x,In=new x,Ii=new x,Xa=new x,Bn=new x,Ya=new x;class La{constructor(e=new x,t=new x(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mi.copy(this.origin).addScaledVector(this.direction,t),Mi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){qa.copy(e).add(t).multiplyScalar(.5),In.copy(t).sub(e).normalize(),Ii.copy(this.origin).sub(qa);const n=e.distanceTo(t)*.5,a=-this.direction.dot(In),r=Ii.dot(this.direction),l=-Ii.dot(In),c=Ii.lengthSq(),h=Math.abs(1-a*a);let u,d,p,m;if(h>0)if(u=a*l-r,d=a*r-l,m=n*h,u>=0)if(d>=-m)if(d<=m){const v=1/h;u*=v,d*=v,p=u*(u+a*d+2*r)+d*(a*u+d+2*l)+c}else d=n,u=Math.max(0,-(a*d+r)),p=-u*u+d*(d+2*l)+c;else d=-n,u=Math.max(0,-(a*d+r)),p=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*n+r)),d=u>0?-n:Math.min(Math.max(-n,-l),n),p=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-n,-l),n),p=d*(d+2*l)+c):(u=Math.max(0,-(a*n+r)),d=u>0?n:Math.min(Math.max(-n,-l),n),p=-u*u+d*(d+2*l)+c);else d=a>0?-n:n,u=Math.max(0,-(a*d+r)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(qa).addScaledVector(In,d),p}intersectSphere(e,t){Mi.subVectors(e.center,this.origin);const i=Mi.dot(this.direction),s=Mi.dot(Mi)-i*i,n=e.radius*e.radius;if(s>n)return null;const a=Math.sqrt(n-s),r=i-a,l=i+a;return l<0?null:r<0?this.at(l,t):this.at(r,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,n,a,r,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(n=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(n=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||n>s||((n>i||isNaN(i))&&(i=n),(a<s||isNaN(s))&&(s=a),u>=0?(r=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(r=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||r>s)||((r>i||i!==i)&&(i=r),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,t,i,s,n){Xa.subVectors(t,e),Bn.subVectors(i,e),Ya.crossVectors(Xa,Bn);let a=this.direction.dot(Ya),r;if(a>0){if(s)return null;r=1}else if(a<0)r=-1,a=-a;else return null;Ii.subVectors(this.origin,e);const l=r*this.direction.dot(Bn.crossVectors(Ii,Bn));if(l<0)return null;const c=r*this.direction.dot(Xa.cross(Ii));if(c<0||l+c>a)return null;const h=-r*Ii.dot(Ya);return h<0?null:this.at(h/a,n)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qe{constructor(e,t,i,s,n,a,r,l,c,h,u,d,p,m,v,g){qe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,n,a,r,l,c,h,u,d,p,m,v,g)}set(e,t,i,s,n,a,r,l,c,h,u,d,p,m,v,g){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=n,f[5]=a,f[9]=r,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=m,f[11]=v,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qe().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/ms.setFromMatrixColumn(e,0).length(),n=1/ms.setFromMatrixColumn(e,1).length(),a=1/ms.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*n,t[5]=i[5]*n,t[6]=i[6]*n,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,n=e.z,a=Math.cos(i),r=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(n),u=Math.sin(n);if(e.order==="XYZ"){const d=a*h,p=a*u,m=r*h,v=r*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+m*c,t[5]=d-v*c,t[9]=-r*l,t[2]=v-d*c,t[6]=m+p*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*h,p=l*u,m=c*h,v=c*u;t[0]=d+v*r,t[4]=m*r-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-r,t[2]=p*r-m,t[6]=v+d*r,t[10]=a*l}else if(e.order==="ZXY"){const d=l*h,p=l*u,m=c*h,v=c*u;t[0]=d-v*r,t[4]=-a*u,t[8]=m+p*r,t[1]=p+m*r,t[5]=a*h,t[9]=v-d*r,t[2]=-a*c,t[6]=r,t[10]=a*l}else if(e.order==="ZYX"){const d=a*h,p=a*u,m=r*h,v=r*u;t[0]=l*h,t[4]=m*c-p,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=p*c-m,t[2]=-c,t[6]=r*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,p=a*c,m=r*l,v=r*c;t[0]=l*h,t[4]=v-d*u,t[8]=m*u+p,t[1]=u,t[5]=a*h,t[9]=-r*h,t[2]=-c*h,t[6]=p*u+m,t[10]=d-v*u}else if(e.order==="XZY"){const d=a*l,p=a*c,m=r*l,v=r*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=a*h,t[9]=p*u-m,t[2]=m*u-p,t[6]=r*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ld,e,cd)}lookAt(e,t,i){const s=this.elements;return jt.subVectors(e,t),jt.lengthSq()===0&&(jt.z=1),jt.normalize(),Bi.crossVectors(i,jt),Bi.lengthSq()===0&&(Math.abs(i.z)===1?jt.x+=1e-4:jt.z+=1e-4,jt.normalize(),Bi.crossVectors(i,jt)),Bi.normalize(),Fn.crossVectors(jt,Bi),s[0]=Bi.x,s[4]=Fn.x,s[8]=jt.x,s[1]=Bi.y,s[5]=Fn.y,s[9]=jt.y,s[2]=Bi.z,s[6]=Fn.z,s[10]=jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,n=this.elements,a=i[0],r=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],m=i[2],v=i[6],g=i[10],f=i[14],y=i[3],S=i[7],M=i[11],A=i[15],w=s[0],T=s[4],E=s[8],_=s[12],b=s[1],P=s[5],F=s[9],D=s[13],L=s[2],V=s[6],H=s[10],Y=s[14],z=s[3],ee=s[7],de=s[11],Se=s[15];return n[0]=a*w+r*b+l*L+c*z,n[4]=a*T+r*P+l*V+c*ee,n[8]=a*E+r*F+l*H+c*de,n[12]=a*_+r*D+l*Y+c*Se,n[1]=h*w+u*b+d*L+p*z,n[5]=h*T+u*P+d*V+p*ee,n[9]=h*E+u*F+d*H+p*de,n[13]=h*_+u*D+d*Y+p*Se,n[2]=m*w+v*b+g*L+f*z,n[6]=m*T+v*P+g*V+f*ee,n[10]=m*E+v*F+g*H+f*de,n[14]=m*_+v*D+g*Y+f*Se,n[3]=y*w+S*b+M*L+A*z,n[7]=y*T+S*P+M*V+A*ee,n[11]=y*E+S*F+M*H+A*de,n[15]=y*_+S*D+M*Y+A*Se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],n=e[12],a=e[1],r=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],m=e[3],v=e[7],g=e[11],f=e[15];return m*(+n*l*u-s*c*u-n*r*d+i*c*d+s*r*p-i*l*p)+v*(+t*l*p-t*c*d+n*a*d-s*a*p+s*c*h-n*l*h)+g*(+t*c*u-t*r*p-n*a*u+i*a*p+n*r*h-i*c*h)+f*(-s*r*h-t*l*u+t*r*d+s*a*u-i*a*d+i*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],n=e[3],a=e[4],r=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],m=e[12],v=e[13],g=e[14],f=e[15],y=u*g*c-v*d*c+v*l*p-r*g*p-u*l*f+r*d*f,S=m*d*c-h*g*c-m*l*p+a*g*p+h*l*f-a*d*f,M=h*v*c-m*u*c+m*r*p-a*v*p-h*r*f+a*u*f,A=m*u*l-h*v*l-m*r*d+a*v*d+h*r*g-a*u*g,w=t*y+i*S+s*M+n*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/w;return e[0]=y*T,e[1]=(v*d*n-u*g*n-v*s*p+i*g*p+u*s*f-i*d*f)*T,e[2]=(r*g*n-v*l*n+v*s*c-i*g*c-r*s*f+i*l*f)*T,e[3]=(u*l*n-r*d*n-u*s*c+i*d*c+r*s*p-i*l*p)*T,e[4]=S*T,e[5]=(h*g*n-m*d*n+m*s*p-t*g*p-h*s*f+t*d*f)*T,e[6]=(m*l*n-a*g*n-m*s*c+t*g*c+a*s*f-t*l*f)*T,e[7]=(a*d*n-h*l*n+h*s*c-t*d*c-a*s*p+t*l*p)*T,e[8]=M*T,e[9]=(m*u*n-h*v*n-m*i*p+t*v*p+h*i*f-t*u*f)*T,e[10]=(a*v*n-m*r*n+m*i*c-t*v*c-a*i*f+t*r*f)*T,e[11]=(h*r*n-a*u*n-h*i*c+t*u*c+a*i*p-t*r*p)*T,e[12]=A*T,e[13]=(h*v*s-m*u*s+m*i*d-t*v*d-h*i*g+t*u*g)*T,e[14]=(m*r*s-a*v*s-m*i*l+t*v*l+a*i*g-t*r*g)*T,e[15]=(a*u*s-h*r*s+h*i*l-t*u*l-a*i*d+t*r*d)*T,this}scale(e){const t=this.elements,i=e.x,s=e.y,n=e.z;return t[0]*=i,t[4]*=s,t[8]*=n,t[1]*=i,t[5]*=s,t[9]*=n,t[2]*=i,t[6]*=s,t[10]*=n,t[3]*=i,t[7]*=s,t[11]*=n,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),n=1-i,a=e.x,r=e.y,l=e.z,c=n*a,h=n*r;return this.set(c*a+i,c*r-s*l,c*l+s*r,0,c*r+s*l,h*r+i,h*l-s*a,0,c*l-s*r,h*l+s*a,n*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,n,a){return this.set(1,i,n,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,n=t._x,a=t._y,r=t._z,l=t._w,c=n+n,h=a+a,u=r+r,d=n*c,p=n*h,m=n*u,v=a*h,g=a*u,f=r*u,y=l*c,S=l*h,M=l*u,A=i.x,w=i.y,T=i.z;return s[0]=(1-(v+f))*A,s[1]=(p+M)*A,s[2]=(m-S)*A,s[3]=0,s[4]=(p-M)*w,s[5]=(1-(d+f))*w,s[6]=(g+y)*w,s[7]=0,s[8]=(m+S)*T,s[9]=(g-y)*T,s[10]=(1-(d+v))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let n=ms.set(s[0],s[1],s[2]).length();const a=ms.set(s[4],s[5],s[6]).length(),r=ms.set(s[8],s[9],s[10]).length();this.determinant()<0&&(n=-n),e.x=s[12],e.y=s[13],e.z=s[14],hi.copy(this);const c=1/n,h=1/a,u=1/r;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=h,hi.elements[5]*=h,hi.elements[6]*=h,hi.elements[8]*=u,hi.elements[9]*=u,hi.elements[10]*=u,t.setFromRotationMatrix(hi),i.x=n,i.y=a,i.z=r,this}makePerspective(e,t,i,s,n,a,r=Ri){const l=this.elements,c=2*n/(t-e),h=2*n/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s);let p,m;if(r===Ri)p=-(a+n)/(a-n),m=-2*a*n/(a-n);else if(r===Ta)p=-a/(a-n),m=-a*n/(a-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,n,a,r=Ri){const l=this.elements,c=1/(t-e),h=1/(i-s),u=1/(a-n),d=(t+e)*c,p=(i+s)*h;let m,v;if(r===Ri)m=(a+n)*u,v=-2*u;else if(r===Ta)m=n*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const ms=new x,hi=new qe,ld=new x(0,0,0),cd=new x(1,1,1),Bi=new x,Fn=new x,jt=new x,yl=new qe,Sl=new vt;class Tt{constructor(e=0,t=0,i=0,s=Tt.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,n=s[0],a=s[4],r=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin($e(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,n)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(r,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,n),this._z=0);break;case"ZXY":this._x=Math.asin($e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,n)):(this._x=0,this._y=Math.atan2(r,p));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(r,n)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return yl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sl.setFromEuler(this),this.setFromQuaternion(Sl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Tt.DEFAULT_ORDER="XYZ";class Fr{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let hd=0;const Ml=new x,gs=new vt,bi=new qe,Un=new x,en=new x,ud=new x,dd=new vt,bl=new x(1,0,0),_l=new x(0,1,0),wl=new x(0,0,1),Tl={type:"added"},pd={type:"removed"},vs={type:"childadded",child:null},Ka={type:"childremoved",child:null};class xt extends js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xt.DEFAULT_UP.clone();const e=new x,t=new Tt,i=new vt,s=new x(1,1,1);function n(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(n),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qe},normalMatrix:{value:new Xe}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=xt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gs.setFromAxisAngle(e,t),this.quaternion.multiply(gs),this}rotateOnWorldAxis(e,t){return gs.setFromAxisAngle(e,t),this.quaternion.premultiply(gs),this}rotateX(e){return this.rotateOnAxis(bl,e)}rotateY(e){return this.rotateOnAxis(_l,e)}rotateZ(e){return this.rotateOnAxis(wl,e)}translateOnAxis(e,t){return Ml.copy(e).applyQuaternion(this.quaternion),this.position.add(Ml.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bl,e)}translateY(e){return this.translateOnAxis(_l,e)}translateZ(e){return this.translateOnAxis(wl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Un.copy(e):Un.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),en.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(en,Un,this.up):bi.lookAt(Un,en,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),gs.setFromRotationMatrix(bi),this.quaternion.premultiply(gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tl),vs.child=e,this.dispatchEvent(vs),vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pd),Ka.child=e,this.dispatchEvent(Ka),Ka.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tl),vs.child=e,this.dispatchEvent(vs),vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let n=0,a=s.length;n<a;n++)s[n].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(en,e,ud),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(en,dd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let n=0,a=s.length;n<a;n++)s[n].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function n(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=n(e.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];n(e.shapes,u)}else n(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(n(e.materials,this.material[l]));s.material=r}else s.material=n(e.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];s.animations.push(n(e.animations,l))}}if(t){const r=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),m=a(e.nodes);r.length>0&&(i.geometries=r),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(r){const l=[];for(const c in r){const h=r[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}xt.DEFAULT_UP=new x(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ui=new x,_i=new x,ja=new x,wi=new x,xs=new x,ys=new x,Al=new x,$a=new x,Za=new x,Ja=new x,Qa=new ft,eo=new ft,to=new ft;class Xt{constructor(e=new x,t=new x,i=new x){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ui.subVectors(e,t),s.cross(ui);const n=s.lengthSq();return n>0?s.multiplyScalar(1/Math.sqrt(n)):s.set(0,0,0)}static getBarycoord(e,t,i,s,n){ui.subVectors(s,t),_i.subVectors(i,t),ja.subVectors(e,t);const a=ui.dot(ui),r=ui.dot(_i),l=ui.dot(ja),c=_i.dot(_i),h=_i.dot(ja),u=a*c-r*r;if(u===0)return n.set(0,0,0),null;const d=1/u,p=(c*l-r*h)*d,m=(a*h-r*l)*d;return n.set(1-p-m,m,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,i,s,n,a,r,l){return this.getBarycoord(e,t,i,s,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,wi.x),l.addScaledVector(a,wi.y),l.addScaledVector(r,wi.z),l)}static getInterpolatedAttribute(e,t,i,s,n,a){return Qa.setScalar(0),eo.setScalar(0),to.setScalar(0),Qa.fromBufferAttribute(e,t),eo.fromBufferAttribute(e,i),to.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Qa,n.x),a.addScaledVector(eo,n.y),a.addScaledVector(to,n.z),a}static isFrontFacing(e,t,i,s){return ui.subVectors(i,t),_i.subVectors(e,t),ui.cross(_i).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),ui.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Xt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Xt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,n){return Xt.getInterpolation(e,this.a,this.b,this.c,t,i,s,n)}containsPoint(e){return Xt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Xt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,n=this.c;let a,r;xs.subVectors(s,i),ys.subVectors(n,i),$a.subVectors(e,i);const l=xs.dot($a),c=ys.dot($a);if(l<=0&&c<=0)return t.copy(i);Za.subVectors(e,s);const h=xs.dot(Za),u=ys.dot(Za);if(h>=0&&u<=h)return t.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(xs,a);Ja.subVectors(e,n);const p=xs.dot(Ja),m=ys.dot(Ja);if(m>=0&&p<=m)return t.copy(n);const v=p*c-l*m;if(v<=0&&c>=0&&m<=0)return r=c/(c-m),t.copy(i).addScaledVector(ys,r);const g=h*m-p*u;if(g<=0&&u-h>=0&&p-m>=0)return Al.subVectors(n,s),r=(u-h)/(u-h+(p-m)),t.copy(s).addScaledVector(Al,r);const f=1/(g+v+d);return a=v*f,r=d*f,t.copy(i).addScaledVector(xs,a).addScaledVector(ys,r)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const lh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},Nn={h:0,s:0,l:0};function io(o,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?o+(e-o)*6*t:t<1/2?e:t<2/3?o+(e-o)*6*(2/3-t):o}class xe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ai){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=i,rt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=rt.workingColorSpace){if(e=Br(e,1),t=$e(t,0,1),i=$e(i,0,1),t===0)this.r=this.g=this.b=i;else{const n=i<=.5?i*(1+t):i+t-i*t,a=2*i-n;this.r=io(a,n,e+1/3),this.g=io(a,n,e),this.b=io(a,n,e-1/3)}return rt.toWorkingColorSpace(this,s),this}setStyle(e,t=ai){function i(n){n!==void 0&&parseFloat(n)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let n;const a=s[1],r=s[2];switch(a){case"rgb":case"rgba":if(n=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(n[4]),this.setRGB(Math.min(255,parseInt(n[1],10))/255,Math.min(255,parseInt(n[2],10))/255,Math.min(255,parseInt(n[3],10))/255,t);if(n=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(n[4]),this.setRGB(Math.min(100,parseInt(n[1],10))/100,Math.min(100,parseInt(n[2],10))/100,Math.min(100,parseInt(n[3],10))/100,t);break;case"hsl":case"hsla":if(n=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(n[4]),this.setHSL(parseFloat(n[1])/360,parseFloat(n[2])/100,parseFloat(n[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const n=s[1],a=n.length;if(a===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(n,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ai){const i=lh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}copyLinearToSRGB(e){return this.r=Us(e.r),this.g=Us(e.g),this.b=Us(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ai){return rt.fromWorkingColorSpace(Lt.copy(this),e),Math.round($e(Lt.r*255,0,255))*65536+Math.round($e(Lt.g*255,0,255))*256+Math.round($e(Lt.b*255,0,255))}getHexString(e=ai){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.fromWorkingColorSpace(Lt.copy(this),t);const i=Lt.r,s=Lt.g,n=Lt.b,a=Math.max(i,s,n),r=Math.min(i,s,n);let l,c;const h=(r+a)/2;if(r===a)l=0,c=0;else{const u=a-r;switch(c=h<=.5?u/(a+r):u/(2-a-r),a){case i:l=(s-n)/u+(s<n?6:0);break;case s:l=(n-i)/u+2;break;case n:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.fromWorkingColorSpace(Lt.copy(this),t),e.r=Lt.r,e.g=Lt.g,e.b=Lt.b,e}getStyle(e=ai){rt.fromWorkingColorSpace(Lt.copy(this),e);const t=Lt.r,i=Lt.g,s=Lt.b;return e!==ai?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Fi),this.setHSL(Fi.h+e,Fi.s+t,Fi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Fi),e.getHSL(Nn);const i=gn(Fi.h,Nn.h,t),s=gn(Fi.s,Nn.s,t),n=gn(Fi.l,Nn.l,t);return this.setHSL(i,s,n),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,n=e.elements;return this.r=n[0]*t+n[3]*i+n[6]*s,this.g=n[1]*t+n[4]*i+n[7]*s,this.b=n[2]*t+n[5]*i+n[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Lt=new xe;xe.NAMES=lh;let fd=0;class qi extends js{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=Pi(),this.name="",this.type="Material",this.blending=Ft,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Co,this.blendDst=Eo,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hs,this.stencilZFail=hs,this.stencilZPass=hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ft&&(i.blending=this.blending),this.side!==gi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Co&&(i.blendSrc=this.blendSrc),this.blendDst!==Eo&&(i.blendDst=this.blendDst),this.blendEquation!==ss&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Os&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==hs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==hs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(n){const a=[];for(const r in n){const l=n[r];delete l.metadata,a.push(l)}return a}if(t){const n=s(e.textures),a=s(e.images);n.length>0&&(i.textures=n),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let n=0;n!==s;++n)i[n]=t[n].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class we extends qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tt,this.combine=Xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const bt=new x,On=new ge;class gt{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ur,this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,n=this.itemSize;s<n;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)On.fromBufferAttribute(this,t),On.applyMatrix3(e),this.setXY(t,On.x,On.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=di(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ut(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=di(t,this.array)),t}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=di(t,this.array)),t}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=di(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=di(t,this.array)),t}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),i=ut(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),i=ut(i,this.array),s=ut(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,n){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),i=ut(i,this.array),s=ut(s,this.array),n=ut(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=n,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ur&&(e.usage=this.usage),e}}class ch extends gt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class hh extends gt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class tt extends gt{constructor(e,t,i){super(new Float32Array(e),t,i)}}let md=0;const si=new qe,so=new xt,Ss=new x,$t=new xi,tn=new xi,Et=new x;class it extends js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ah(e)?hh:ch)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const n=new Xe().getNormalMatrix(e);i.applyNormalMatrix(n),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return si.makeRotationFromQuaternion(e),this.applyMatrix4(si),this}rotateX(e){return si.makeRotationX(e),this.applyMatrix4(si),this}rotateY(e){return si.makeRotationY(e),this.applyMatrix4(si),this}rotateZ(e){return si.makeRotationZ(e),this.applyMatrix4(si),this}translate(e,t,i){return si.makeTranslation(e,t,i),this.applyMatrix4(si),this}scale(e,t,i){return si.makeScale(e,t,i),this.applyMatrix4(si),this}lookAt(e){return so.lookAt(e),so.updateMatrix(),this.applyMatrix4(so.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,n=e.length;s<n;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new tt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const n=e[s];t.setXYZ(s,n.x,n.y,n.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new x(-1/0,-1/0,-1/0),new x(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const n=t[i];$t.setFromBufferAttribute(n),this.morphTargetsRelative?(Et.addVectors(this.boundingBox.min,$t.min),this.boundingBox.expandByPoint(Et),Et.addVectors(this.boundingBox.max,$t.max),this.boundingBox.expandByPoint(Et)):(this.boundingBox.expandByPoint($t.min),this.boundingBox.expandByPoint($t.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ls);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new x,1/0);return}if(e){const i=this.boundingSphere.center;if($t.setFromBufferAttribute(e),t)for(let n=0,a=t.length;n<a;n++){const r=t[n];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Et.addVectors($t.min,tn.min),$t.expandByPoint(Et),Et.addVectors($t.max,tn.max),$t.expandByPoint(Et)):($t.expandByPoint(tn.min),$t.expandByPoint(tn.max))}$t.getCenter(i);let s=0;for(let n=0,a=e.count;n<a;n++)Et.fromBufferAttribute(e,n),s=Math.max(s,i.distanceToSquared(Et));if(t)for(let n=0,a=t.length;n<a;n++){const r=t[n],l=this.morphTargetsRelative;for(let c=0,h=r.count;c<h;c++)Et.fromBufferAttribute(r,c),l&&(Ss.fromBufferAttribute(e,c),Et.add(Ss)),s=Math.max(s,i.distanceToSquared(Et))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,n=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new gt(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),r=[],l=[];for(let E=0;E<i.count;E++)r[E]=new x,l[E]=new x;const c=new x,h=new x,u=new x,d=new ge,p=new ge,m=new ge,v=new x,g=new x;function f(E,_,b){c.fromBufferAttribute(i,E),h.fromBufferAttribute(i,_),u.fromBufferAttribute(i,b),d.fromBufferAttribute(n,E),p.fromBufferAttribute(n,_),m.fromBufferAttribute(n,b),h.sub(c),u.sub(c),p.sub(d),m.sub(d);const P=1/(p.x*m.y-m.x*p.y);isFinite(P)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(P),g.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(P),r[E].add(v),r[_].add(v),r[b].add(v),l[E].add(g),l[_].add(g),l[b].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let E=0,_=y.length;E<_;++E){const b=y[E],P=b.start,F=b.count;for(let D=P,L=P+F;D<L;D+=3)f(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const S=new x,M=new x,A=new x,w=new x;function T(E){A.fromBufferAttribute(s,E),w.copy(A);const _=r[E];S.copy(_),S.sub(A.multiplyScalar(A.dot(_))).normalize(),M.crossVectors(w,_);const P=M.dot(l[E])<0?-1:1;a.setXYZW(E,S.x,S.y,S.z,P)}for(let E=0,_=y.length;E<_;++E){const b=y[E],P=b.start,F=b.count;for(let D=P,L=P+F;D<L;D+=3)T(e.getX(D+0)),T(e.getX(D+1)),T(e.getX(D+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new gt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const s=new x,n=new x,a=new x,r=new x,l=new x,c=new x,h=new x,u=new x;if(e)for(let d=0,p=e.count;d<p;d+=3){const m=e.getX(d+0),v=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),n.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),h.subVectors(a,n),u.subVectors(s,n),h.cross(u),r.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),r.add(h),l.add(h),c.add(h),i.setXYZ(m,r.x,r.y,r.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),n.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,n),u.subVectors(s,n),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Et.fromBufferAttribute(e,t),Et.normalize(),e.setXYZ(t,Et.x,Et.y,Et.z)}toNonIndexed(){function e(r,l){const c=r.array,h=r.itemSize,u=r.normalized,d=new c.constructor(l.length*h);let p=0,m=0;for(let v=0,g=l.length;v<g;v++){r.isInterleavedBufferAttribute?p=l[v]*r.data.stride+r.offset:p=l[v]*h;for(let f=0;f<h;f++)d[m++]=c[p++]}return new gt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new it,i=this.index.array,s=this.attributes;for(const r in s){const l=s[r],c=e(l,i);t.setAttribute(r,c)}const n=this.morphAttributes;for(const r in n){const l=[],c=n[r];for(let h=0,u=c.length;h<u;h++){const d=c[h],p=e(d,i);l.push(p)}t.morphAttributes[r]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let r=0,l=a.length;r<l;r++){const c=a[r];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let n=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,n=!0)}n&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const r=this.boundingSphere;return r!==null&&(e.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const n=e.morphAttributes;for(const c in n){const h=[],u=n[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const r=e.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Cl=new qe,$i=new La,zn=new ls,El=new x,Vn=new x,Gn=new x,Hn=new x,no=new x,Wn=new x,Rl=new x,qn=new x;class W extends xt{constructor(e=new it,t=new we){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,a=s.length;n<a;n++){const r=s[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=n}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,n=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const r=this.morphTargetInfluences;if(n&&r){Wn.set(0,0,0);for(let l=0,c=n.length;l<c;l++){const h=r[l],u=n[l];h!==0&&(no.fromBufferAttribute(u,e),a?Wn.addScaledVector(no,h):Wn.addScaledVector(no.sub(t),h))}t.add(Wn)}return t}raycast(e,t){const i=this.geometry,s=this.material,n=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),zn.copy(i.boundingSphere),zn.applyMatrix4(n),$i.copy(e.ray).recast(e.near),!(zn.containsPoint($i.origin)===!1&&($i.intersectSphere(zn,El)===null||$i.origin.distanceToSquared(El)>(e.far-e.near)**2))&&(Cl.copy(n).invert(),$i.copy(e.ray).applyMatrix4(Cl),!(i.boundingBox!==null&&$i.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,$i)))}_computeIntersections(e,t,i){let s;const n=this.geometry,a=this.material,r=n.index,l=n.attributes.position,c=n.attributes.uv,h=n.attributes.uv1,u=n.attributes.normal,d=n.groups,p=n.drawRange;if(r!==null)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){const g=d[m],f=a[g.materialIndex],y=Math.max(g.start,p.start),S=Math.min(r.count,Math.min(g.start+g.count,p.start+p.count));for(let M=y,A=S;M<A;M+=3){const w=r.getX(M),T=r.getX(M+1),E=r.getX(M+2);s=Xn(this,f,e,i,c,h,u,w,T,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,p.start),v=Math.min(r.count,p.start+p.count);for(let g=m,f=v;g<f;g+=3){const y=r.getX(g),S=r.getX(g+1),M=r.getX(g+2);s=Xn(this,a,e,i,c,h,u,y,S,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){const g=d[m],f=a[g.materialIndex],y=Math.max(g.start,p.start),S=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let M=y,A=S;M<A;M+=3){const w=M,T=M+1,E=M+2;s=Xn(this,f,e,i,c,h,u,w,T,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let g=m,f=v;g<f;g+=3){const y=g,S=g+1,M=g+2;s=Xn(this,a,e,i,c,h,u,y,S,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function gd(o,e,t,i,s,n,a,r){let l;if(e.side===Gt?l=i.intersectTriangle(a,n,s,!0,r):l=i.intersectTriangle(s,n,a,e.side===gi,r),l===null)return null;qn.copy(r),qn.applyMatrix4(o.matrixWorld);const c=t.ray.origin.distanceTo(qn);return c<t.near||c>t.far?null:{distance:c,point:qn.clone(),object:o}}function Xn(o,e,t,i,s,n,a,r,l,c){o.getVertexPosition(r,Vn),o.getVertexPosition(l,Gn),o.getVertexPosition(c,Hn);const h=gd(o,e,t,i,Vn,Gn,Hn,Rl);if(h){const u=new x;Xt.getBarycoord(Rl,Vn,Gn,Hn,u),s&&(h.uv=Xt.getInterpolatedAttribute(s,r,l,c,u,new ge)),n&&(h.uv1=Xt.getInterpolatedAttribute(n,r,l,c,u,new ge)),a&&(h.normal=Xt.getInterpolatedAttribute(a,r,l,c,u,new x),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:r,b:l,c,normal:new x,materialIndex:0};Xt.getNormal(Vn,Gn,Hn,d.normal),h.face=d,h.barycoord=u}return h}class _t extends it{constructor(e=1,t=1,i=1,s=1,n=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:n,depthSegments:a};const r=this;s=Math.floor(s),n=Math.floor(n),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,p=0;m("z","y","x",-1,-1,i,t,e,a,n,0),m("z","y","x",1,-1,i,t,-e,a,n,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,n,4),m("x","y","z",-1,-1,e,t,-i,s,n,5),this.setIndex(l),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(u,2));function m(v,g,f,y,S,M,A,w,T,E,_){const b=M/T,P=A/E,F=M/2,D=A/2,L=w/2,V=T+1,H=E+1;let Y=0,z=0;const ee=new x;for(let de=0;de<H;de++){const Se=de*P-D;for(let De=0;De<V;De++){const He=De*b-F;ee[v]=He*y,ee[g]=Se*S,ee[f]=L,c.push(ee.x,ee.y,ee.z),ee[v]=0,ee[g]=0,ee[f]=w>0?1:-1,h.push(ee.x,ee.y,ee.z),u.push(De/T),u.push(1-de/E),Y+=1}}for(let de=0;de<E;de++)for(let Se=0;Se<T;Se++){const De=d+Se+V*de,He=d+Se+V*(de+1),J=d+(Se+1)+V*(de+1),se=d+(Se+1)+V*de;l.push(De,He,se),l.push(He,J,se),z+=6}r.addGroup(p,z,_),p+=z,d+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function qs(o){const e={};for(const t in o){e[t]={};for(const i in o[t]){const s=o[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Vt(o){const e={};for(let t=0;t<o.length;t++){const i=qs(o[t]);for(const s in i)e[s]=i[s]}return e}function vd(o){const e=[];for(let t=0;t<o.length;t++)e.push(o[t].clone());return e}function uh(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}const xd={clone:qs,merge:Vt};var yd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ue extends qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yd,this.fragmentShader=Sd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qs(e.uniforms),this.uniformsGroups=vd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class dh extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=Ri}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ui=new x,Pl=new ge,kl=new ge;class Jt extends dh{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=_n*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Fs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _n*2*Math.atan(Math.tan(Fs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z)}getViewSize(e,t){return this.getViewBounds(e,Pl,kl),t.subVectors(kl,Pl)}setViewOffset(e,t,i,s,n,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Fs*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,n=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;n+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const r=this.filmOffset;r!==0&&(n+=e*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(n,n+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ms=-90,bs=1;class Md extends xt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Jt(Ms,bs,e,t);s.layers=this.layers,this.add(s);const n=new Jt(Ms,bs,e,t);n.layers=this.layers,this.add(n);const a=new Jt(Ms,bs,e,t);a.layers=this.layers,this.add(a);const r=new Jt(Ms,bs,e,t);r.layers=this.layers,this.add(r);const l=new Jt(Ms,bs,e,t);l.layers=this.layers,this.add(l);const c=new Jt(Ms,bs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,n,a,r,l]=t;for(const c of t)this.remove(c);if(e===Ri)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),n.up.set(0,0,-1),n.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ta)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),n.up.set(0,0,1),n.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[n,a,r,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,n),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,r),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class ph extends Ut{constructor(e,t,i,s,n,a,r,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:zs,super(e,t,i,s,n,a,r,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class bd extends mi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ph(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Yt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _t(5,5,5),n=new Ue({name:"CubemapFromEquirect",uniforms:qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Gt,blending:Vi});n.uniforms.tEquirect.value=t;const a=new W(s,n),r=t.minFilter;return t.minFilter===os&&(t.minFilter=Yt),new Md(1,10,this).update(e,a),t.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){const n=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(n)}}class Ur{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new xe(e),this.density=t}clone(){return new Ur(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class fh extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tt,this.environmentIntensity=1,this.environmentRotation=new Tt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class _d{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ur,this.updateRanges=[],this.version=0,this.uuid=Pi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,n=this.stride;s<n;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const zt=new x;class Ca{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=di(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ut(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=di(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=di(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=di(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=di(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),i=ut(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),i=ut(i,this.array),s=ut(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),i=ut(i,this.array),s=ut(s,this.array),n=ut(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=n,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)t.push(this.data.array[s+n])}return new gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ca(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)t.push(this.data.array[s+n])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Nr extends qi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let _s;const sn=new x,ws=new x,Ts=new x,As=new ge,nn=new ge,mh=new qe,Yn=new x,an=new x,Kn=new x,Dl=new ge,ao=new ge,Ll=new ge;class gh extends xt{constructor(e=new Nr){if(super(),this.isSprite=!0,this.type="Sprite",_s===void 0){_s=new it;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new _d(t,5);_s.setIndex([0,1,2,0,2,3]),_s.setAttribute("position",new Ca(i,3,0,!1)),_s.setAttribute("uv",new Ca(i,2,3,!1))}this.geometry=_s,this.material=e,this.center=new ge(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ws.setFromMatrixScale(this.matrixWorld),mh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ts.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ws.multiplyScalar(-Ts.z);const i=this.material.rotation;let s,n;i!==0&&(n=Math.cos(i),s=Math.sin(i));const a=this.center;jn(Yn.set(-.5,-.5,0),Ts,a,ws,s,n),jn(an.set(.5,-.5,0),Ts,a,ws,s,n),jn(Kn.set(.5,.5,0),Ts,a,ws,s,n),Dl.set(0,0),ao.set(1,0),Ll.set(1,1);let r=e.ray.intersectTriangle(Yn,an,Kn,!1,sn);if(r===null&&(jn(an.set(-.5,.5,0),Ts,a,ws,s,n),ao.set(0,1),r=e.ray.intersectTriangle(Yn,Kn,an,!1,sn),r===null))return;const l=e.ray.origin.distanceTo(sn);l<e.near||l>e.far||t.push({distance:l,point:sn.clone(),uv:Xt.getInterpolation(sn,Yn,an,Kn,Dl,ao,Ll,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function jn(o,e,t,i,s,n){As.subVectors(o,t).addScalar(.5).multiply(i),s!==void 0?(nn.x=n*As.x-s*As.y,nn.y=s*As.x+n*As.y):nn.copy(As),o.copy(e),o.x+=nn.x,o.y+=nn.y,o.applyMatrix4(mh)}class wd extends Ut{constructor(e=null,t=1,i=1,s,n,a,r,l,c=ei,h=ei,u,d){super(null,a,r,l,c,h,s,n,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Il extends gt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Cs=new qe,Bl=new qe,$n=[],Fl=new xi,Td=new qe,on=new W,rn=new ls;class Hi extends W{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Il(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Td)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Cs),Fl.copy(e.boundingBox).applyMatrix4(Cs),this.boundingBox.union(Fl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ls),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Cs),rn.copy(e.boundingSphere).applyMatrix4(Cs),this.boundingSphere.union(rn)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,n=i.length+1,a=e*n+1;for(let r=0;r<i.length;r++)i[r]=s[a+r]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(on.geometry=this.geometry,on.material=this.material,on.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rn.copy(this.boundingSphere),rn.applyMatrix4(i),e.ray.intersectsSphere(rn)!==!1))for(let n=0;n<s;n++){this.getMatrixAt(n,Cs),Bl.multiplyMatrices(i,Cs),on.matrixWorld=Bl,on.raycast(e,$n);for(let a=0,r=$n.length;a<r;a++){const l=$n[a];l.instanceId=n,l.object=this,t.push(l)}$n.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Il(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new wd(new Float32Array(s*this.count),s,this.count,kr,fi));const n=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const r=this.geometry.morphTargetsRelative?1:1-a,l=s*e;n[l]=r,n.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const oo=new x,Ad=new x,Cd=new Xe;class ts{constructor(e=new x(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=oo.subVectors(i,t).cross(Ad.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(oo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const n=-(e.start.dot(this.normal)+this.constant)/s;return n<0||n>1?null:t.copy(e.start).addScaledVector(i,n)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Cd.getNormalMatrix(e),s=this.coplanarPoint(oo).applyMatrix4(e),n=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(n),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Zi=new ls,Zn=new x;class Or{constructor(e=new ts,t=new ts,i=new ts,s=new ts,n=new ts,a=new ts){this.planes=[e,t,i,s,n,a]}set(e,t,i,s,n,a){const r=this.planes;return r[0].copy(e),r[1].copy(t),r[2].copy(i),r[3].copy(s),r[4].copy(n),r[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ri){const i=this.planes,s=e.elements,n=s[0],a=s[1],r=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],m=s[9],v=s[10],g=s[11],f=s[12],y=s[13],S=s[14],M=s[15];if(i[0].setComponents(l-n,d-c,g-p,M-f).normalize(),i[1].setComponents(l+n,d+c,g+p,M+f).normalize(),i[2].setComponents(l+a,d+h,g+m,M+y).normalize(),i[3].setComponents(l-a,d-h,g-m,M-y).normalize(),i[4].setComponents(l-r,d-u,g-v,M-S).normalize(),t===Ri)i[5].setComponents(l+r,d+u,g+v,M+S).normalize();else if(t===Ta)i[5].setComponents(r,u,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(e){return Zi.center.set(0,0,0),Zi.radius=.7071067811865476,Zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let n=0;n<6;n++)if(t[n].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Zn.x=s.normal.x>0?e.max.x:e.min.x,Zn.y=s.normal.y>0?e.max.y:e.min.y,Zn.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Zn)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ri extends qi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ea=new x,Ra=new x,Ul=new qe,ln=new La,Jn=new ls,ro=new x,Nl=new x;class Ls extends xt{constructor(e=new it,t=new ri){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,n=t.count;s<n;s++)Ea.fromBufferAttribute(t,s-1),Ra.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Ea.distanceTo(Ra);e.setAttribute("lineDistance",new tt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,n=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Jn.copy(i.boundingSphere),Jn.applyMatrix4(s),Jn.radius+=n,e.ray.intersectsSphere(Jn)===!1)return;Ul.copy(s).invert(),ln.copy(e.ray).applyMatrix4(Ul);const r=n/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const p=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let v=p,g=m-1;v<g;v+=c){const f=h.getX(v),y=h.getX(v+1),S=Qn(this,e,ln,l,f,y);S&&t.push(S)}if(this.isLineLoop){const v=h.getX(m-1),g=h.getX(p),f=Qn(this,e,ln,l,v,g);f&&t.push(f)}}else{const p=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let v=p,g=m-1;v<g;v+=c){const f=Qn(this,e,ln,l,v,v+1);f&&t.push(f)}if(this.isLineLoop){const v=Qn(this,e,ln,l,m-1,p);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,a=s.length;n<a;n++){const r=s[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=n}}}}}function Qn(o,e,t,i,s,n){const a=o.geometry.attributes.position;if(Ea.fromBufferAttribute(a,s),Ra.fromBufferAttribute(a,n),t.distanceSqToSegment(Ea,Ra,ro,Nl)>i)return;ro.applyMatrix4(o.matrixWorld);const l=e.ray.origin.distanceTo(ro);if(!(l<e.near||l>e.far))return{distance:l,point:Nl.clone().applyMatrix4(o.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:o}}const Ol=new x,zl=new x;class Oi extends Ls{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,n=t.count;s<n;s+=2)Ol.fromBufferAttribute(t,s),zl.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Ol.distanceTo(zl);e.setAttribute("lineDistance",new tt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class vh extends qi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Vl=new qe,dr=new La,ea=new ls,ta=new x;class pr extends xt{constructor(e=new it,t=new vh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,n=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ea.copy(i.boundingSphere),ea.applyMatrix4(s),ea.radius+=n,e.ray.intersectsSphere(ea)===!1)return;Vl.copy(s).invert(),dr.copy(e.ray).applyMatrix4(Vl);const r=n/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let m=d,v=p;m<v;m++){const g=c.getX(m);ta.fromBufferAttribute(u,g),Gl(ta,g,l,s,e,t,this)}}else{const d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let m=d,v=p;m<v;m++)ta.fromBufferAttribute(u,m),Gl(ta,m,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,a=s.length;n<a;n++){const r=s[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=n}}}}}function Gl(o,e,t,i,s,n,a){const r=dr.distanceSqToPoint(o);if(r<t){const l=new x;dr.closestPointToPoint(o,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;n.push({distance:c,distanceToRay:Math.sqrt(r),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Ye extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}}class zr extends Ut{constructor(e,t,i,s,n,a,r,l,c){super(e,t,i,s,n,a,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class xh extends Ut{constructor(e,t,i,s,n,a,r,l,c,h=Bs){if(h!==Bs&&h!==Hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Bs&&(i=rs),i===void 0&&h===Hs&&(i=Gs),super(null,s,n,a,r,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=r!==void 0?r:ei,this.minFilter=l!==void 0?l:ei,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class yi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),n=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),n+=i.distanceTo(s),t.push(n),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const i=this.getLengths();let s=0;const n=i.length;let a;t?a=t:a=e*i[n-1];let r=0,l=n-1,c;for(;r<=l;)if(s=Math.floor(r+(l-r)/2),c=i[s]-a,c<0)r=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(n-1);const h=i[s],d=i[s+1]-h,p=(a-h)/d;return(s+p)/(n-1)}getTangent(e,t){let s=e-1e-4,n=e+1e-4;s<0&&(s=0),n>1&&(n=1);const a=this.getPoint(s),r=this.getPoint(n),l=t||(a.isVector2?new ge:new x);return l.copy(r).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){const i=new x,s=[],n=[],a=[],r=new x,l=new qe;for(let p=0;p<=e;p++){const m=p/e;s[p]=this.getTangentAt(m,new x)}n[0]=new x,a[0]=new x;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),r.crossVectors(s[0],i).normalize(),n[0].crossVectors(s[0],r),a[0].crossVectors(s[0],n[0]);for(let p=1;p<=e;p++){if(n[p]=n[p-1].clone(),a[p]=a[p-1].clone(),r.crossVectors(s[p-1],s[p]),r.length()>Number.EPSILON){r.normalize();const m=Math.acos($e(s[p-1].dot(s[p]),-1,1));n[p].applyMatrix4(l.makeRotationAxis(r,m))}a[p].crossVectors(s[p],n[p])}if(t===!0){let p=Math.acos($e(n[0].dot(n[e]),-1,1));p/=e,s[0].dot(r.crossVectors(n[0],n[e]))>0&&(p=-p);for(let m=1;m<=e;m++)n[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],n[m])}return{tangents:s,normals:n,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Vr extends yi{constructor(e=0,t=0,i=1,s=1,n=0,a=Math.PI*2,r=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=n,this.aEndAngle=a,this.aClockwise=r,this.aRotation=l}getPoint(e,t=new ge){const i=t,s=Math.PI*2;let n=this.aEndAngle-this.aStartAngle;const a=Math.abs(n)<Number.EPSILON;for(;n<0;)n+=s;for(;n>s;)n-=s;n<Number.EPSILON&&(a?n=0:n=s),this.aClockwise===!0&&!a&&(n===s?n=-s:n=n-s);const r=this.aStartAngle+e*n;let l=this.aX+this.xRadius*Math.cos(r),c=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Ed extends Vr{constructor(e,t,i,s,n,a){super(e,t,i,i,s,n,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Gr(){let o=0,e=0,t=0,i=0;function s(n,a,r,l){o=n,e=r,t=-3*n+3*a-2*r-l,i=2*n-2*a+r+l}return{initCatmullRom:function(n,a,r,l,c){s(a,r,c*(r-n),c*(l-a))},initNonuniformCatmullRom:function(n,a,r,l,c,h,u){let d=(a-n)/c-(r-n)/(c+h)+(r-a)/h,p=(r-a)/h-(l-a)/(h+u)+(l-r)/u;d*=h,p*=h,s(a,r,d,p)},calc:function(n){const a=n*n,r=a*n;return o+e*n+t*a+i*r}}}const ia=new x,lo=new Gr,co=new Gr,ho=new Gr;class fr extends yi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new x){const i=t,s=this.points,n=s.length,a=(n-(this.closed?0:1))*e;let r=Math.floor(a),l=a-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/n)+1)*n:l===0&&r===n-1&&(r=n-2,l=1);let c,h;this.closed||r>0?c=s[(r-1)%n]:(ia.subVectors(s[0],s[1]).add(s[0]),c=ia);const u=s[r%n],d=s[(r+1)%n];if(this.closed||r+2<n?h=s[(r+2)%n]:(ia.subVectors(s[n-1],s[n-2]).add(s[n-1]),h=ia),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(h),p);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),lo.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,v,g),co.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,v,g),ho.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(lo.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),co.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),ho.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(lo.calc(l),co.calc(l),ho.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new x().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Hl(o,e,t,i,s){const n=(i-e)*.5,a=(s-t)*.5,r=o*o,l=o*r;return(2*t-2*i+n+a)*l+(-3*t+3*i-2*n-a)*r+n*o+t}function Rd(o,e){const t=1-o;return t*t*e}function Pd(o,e){return 2*(1-o)*o*e}function kd(o,e){return o*o*e}function vn(o,e,t,i){return Rd(o,e)+Pd(o,t)+kd(o,i)}function Dd(o,e){const t=1-o;return t*t*t*e}function Ld(o,e){const t=1-o;return 3*t*t*o*e}function Id(o,e){return 3*(1-o)*o*o*e}function Bd(o,e){return o*o*o*e}function xn(o,e,t,i,s){return Dd(o,e)+Ld(o,t)+Id(o,i)+Bd(o,s)}class yh extends yi{constructor(e=new ge,t=new ge,i=new ge,s=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ge){const i=t,s=this.v0,n=this.v1,a=this.v2,r=this.v3;return i.set(xn(e,s.x,n.x,a.x,r.x),xn(e,s.y,n.y,a.y,r.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Fd extends yi{constructor(e=new x,t=new x,i=new x,s=new x){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new x){const i=t,s=this.v0,n=this.v1,a=this.v2,r=this.v3;return i.set(xn(e,s.x,n.x,a.x,r.x),xn(e,s.y,n.y,a.y,r.y),xn(e,s.z,n.z,a.z,r.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Sh extends yi{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ud extends yi{constructor(e=new x,t=new x){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new x){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new x){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Mh extends yi{constructor(e=new ge,t=new ge,i=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ge){const i=t,s=this.v0,n=this.v1,a=this.v2;return i.set(vn(e,s.x,n.x,a.x),vn(e,s.y,n.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bh extends yi{constructor(e=new x,t=new x,i=new x){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new x){const i=t,s=this.v0,n=this.v1,a=this.v2;return i.set(vn(e,s.x,n.x,a.x),vn(e,s.y,n.y,a.y),vn(e,s.z,n.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class _h extends yi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){const i=t,s=this.points,n=(s.length-1)*e,a=Math.floor(n),r=n-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Hl(r,l.x,c.x,h.x,u.x),Hl(r,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new ge().fromArray(s))}return this}}var mr=Object.freeze({__proto__:null,ArcCurve:Ed,CatmullRomCurve3:fr,CubicBezierCurve:yh,CubicBezierCurve3:Fd,EllipseCurve:Vr,LineCurve:Sh,LineCurve3:Ud,QuadraticBezierCurve:Mh,QuadraticBezierCurve3:bh,SplineCurve:_h});class Nd extends yi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mr[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let n=0;for(;n<s.length;){if(s[n]>=i){const a=s[n]-i,r=this.curves[n],l=r.getLength(),c=l===0?0:1-a/l;return r.getPointAt(c,t)}n++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,n=this.curves;s<n.length;s++){const a=n[s],r=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(r);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new mr[s.type]().fromJSON(s))}return this}}class Od extends Nd{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Sh(this.currentPoint.clone(),new ge(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const n=new Mh(this.currentPoint.clone(),new ge(e,t),new ge(i,s));return this.curves.push(n),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,n,a){const r=new yh(this.currentPoint.clone(),new ge(e,t),new ge(i,s),new ge(n,a));return this.curves.push(r),this.currentPoint.set(n,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new _h(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,n,a){const r=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+r,t+l,i,s,n,a),this}absarc(e,t,i,s,n,a){return this.absellipse(e,t,i,i,s,n,a),this}ellipse(e,t,i,s,n,a,r,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,n,a,r,l),this}absellipse(e,t,i,s,n,a,r,l){const c=new Vr(e,t,i,s,n,a,r,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ia extends it{constructor(e=[new ge(0,-.5),new ge(.5,0),new ge(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=$e(s,0,Math.PI*2);const n=[],a=[],r=[],l=[],c=[],h=1/t,u=new x,d=new ge,p=new x,m=new x,v=new x;let g=0,f=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,f=e[y+1].y-e[y].y,p.x=f*1,p.y=-g,p.z=f*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:g=e[y+1].x-e[y].x,f=e[y+1].y-e[y].y,p.x=f*1,p.y=-g,p.z=f*0,m.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(m)}for(let y=0;y<=t;y++){const S=i+y*h*s,M=Math.sin(S),A=Math.cos(S);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*M,u.y=e[w].y,u.z=e[w].x*A,a.push(u.x,u.y,u.z),d.x=y/t,d.y=w/(e.length-1),r.push(d.x,d.y);const T=l[3*w+0]*M,E=l[3*w+1],_=l[3*w+0]*A;c.push(T,E,_)}}for(let y=0;y<t;y++)for(let S=0;S<e.length-1;S++){const M=S+y*e.length,A=M,w=M+e.length,T=M+e.length+1,E=M+1;n.push(A,w,E),n.push(T,E,w)}this.setIndex(n),this.setAttribute("position",new tt(a,3)),this.setAttribute("uv",new tt(r,2)),this.setAttribute("normal",new tt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ia(e.points,e.segments,e.phiStart,e.phiLength)}}class Hr extends Ia{constructor(e=1,t=1,i=4,s=8){const n=new Od;n.absarc(0,-t/2,e,Math.PI*1.5,0),n.absarc(0,t/2,e,0,Math.PI*.5),super(n.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new Hr(e.radius,e.length,e.capSegments,e.radialSegments)}}class Wr extends it{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const n=[],a=[],r=[],l=[],c=new x,h=new ge;a.push(0,0,0),r.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const p=i+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),r.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)n.push(u,u+1,0);this.setIndex(n),this.setAttribute("position",new tt(a,3)),this.setAttribute("normal",new tt(r,3)),this.setAttribute("uv",new tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class oi extends it{constructor(e=1,t=1,i=1,s=32,n=1,a=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:n,openEnded:a,thetaStart:r,thetaLength:l};const c=this;s=Math.floor(s),n=Math.floor(n);const h=[],u=[],d=[],p=[];let m=0;const v=[],g=i/2;let f=0;y(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new tt(u,3)),this.setAttribute("normal",new tt(d,3)),this.setAttribute("uv",new tt(p,2));function y(){const M=new x,A=new x;let w=0;const T=(t-e)/i;for(let E=0;E<=n;E++){const _=[],b=E/n,P=b*(t-e)+e;for(let F=0;F<=s;F++){const D=F/s,L=D*l+r,V=Math.sin(L),H=Math.cos(L);A.x=P*V,A.y=-b*i+g,A.z=P*H,u.push(A.x,A.y,A.z),M.set(V,T,H).normalize(),d.push(M.x,M.y,M.z),p.push(D,1-b),_.push(m++)}v.push(_)}for(let E=0;E<s;E++)for(let _=0;_<n;_++){const b=v[_][E],P=v[_+1][E],F=v[_+1][E+1],D=v[_][E+1];(e>0||_!==0)&&(h.push(b,P,D),w+=3),(t>0||_!==n-1)&&(h.push(P,F,D),w+=3)}c.addGroup(f,w,0),f+=w}function S(M){const A=m,w=new ge,T=new x;let E=0;const _=M===!0?e:t,b=M===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,g*b,0),d.push(0,b,0),p.push(.5,.5),m++;const P=m;for(let F=0;F<=s;F++){const L=F/s*l+r,V=Math.cos(L),H=Math.sin(L);T.x=_*H,T.y=g*b,T.z=_*V,u.push(T.x,T.y,T.z),d.push(0,b,0),w.x=V*.5+.5,w.y=H*.5*b+.5,p.push(w.x,w.y),m++}for(let F=0;F<s;F++){const D=A+F,L=P+F;M===!0?h.push(L,L+1,D):h.push(L+1,L,D),E+=3}c.addGroup(f,E,M===!0?1:2),f+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class qt extends oi{constructor(e=1,t=1,i=32,s=1,n=!1,a=0,r=Math.PI*2){super(0,e,t,i,s,n,a,r),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:n,thetaStart:a,thetaLength:r}}static fromJSON(e){return new qt(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ba extends it{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const n=[],a=[];r(s),c(i),h(),this.setAttribute("position",new tt(n,3)),this.setAttribute("normal",new tt(n.slice(),3)),this.setAttribute("uv",new tt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function r(y){const S=new x,M=new x,A=new x;for(let w=0;w<t.length;w+=3)p(t[w+0],S),p(t[w+1],M),p(t[w+2],A),l(S,M,A,y)}function l(y,S,M,A){const w=A+1,T=[];for(let E=0;E<=w;E++){T[E]=[];const _=y.clone().lerp(M,E/w),b=S.clone().lerp(M,E/w),P=w-E;for(let F=0;F<=P;F++)F===0&&E===w?T[E][F]=_:T[E][F]=_.clone().lerp(b,F/P)}for(let E=0;E<w;E++)for(let _=0;_<2*(w-E)-1;_++){const b=Math.floor(_/2);_%2===0?(d(T[E][b+1]),d(T[E+1][b]),d(T[E][b])):(d(T[E][b+1]),d(T[E+1][b+1]),d(T[E+1][b]))}}function c(y){const S=new x;for(let M=0;M<n.length;M+=3)S.x=n[M+0],S.y=n[M+1],S.z=n[M+2],S.normalize().multiplyScalar(y),n[M+0]=S.x,n[M+1]=S.y,n[M+2]=S.z}function h(){const y=new x;for(let S=0;S<n.length;S+=3){y.x=n[S+0],y.y=n[S+1],y.z=n[S+2];const M=g(y)/2/Math.PI+.5,A=f(y)/Math.PI+.5;a.push(M,1-A)}m(),u()}function u(){for(let y=0;y<a.length;y+=6){const S=a[y+0],M=a[y+2],A=a[y+4],w=Math.max(S,M,A),T=Math.min(S,M,A);w>.9&&T<.1&&(S<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),A<.2&&(a[y+4]+=1))}}function d(y){n.push(y.x,y.y,y.z)}function p(y,S){const M=y*3;S.x=e[M+0],S.y=e[M+1],S.z=e[M+2]}function m(){const y=new x,S=new x,M=new x,A=new x,w=new ge,T=new ge,E=new ge;for(let _=0,b=0;_<n.length;_+=9,b+=6){y.set(n[_+0],n[_+1],n[_+2]),S.set(n[_+3],n[_+4],n[_+5]),M.set(n[_+6],n[_+7],n[_+8]),w.set(a[b+0],a[b+1]),T.set(a[b+2],a[b+3]),E.set(a[b+4],a[b+5]),A.copy(y).add(S).add(M).divideScalar(3);const P=g(A);v(w,b+0,y,P),v(T,b+2,S,P),v(E,b+4,M,P)}}function v(y,S,M,A){A<0&&y.x===1&&(a[S]=y.x-1),M.x===0&&M.z===0&&(a[S]=A/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ba(e.vertices,e.indices,e.radius,e.details)}}const sa=new x,na=new x,uo=new x,aa=new Xt;class zd extends it{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),n=Math.cos(Fs*t),a=e.getIndex(),r=e.getAttribute("position"),l=a?a.count:r.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let m=0;m<l;m+=3){a?(c[0]=a.getX(m),c[1]=a.getX(m+1),c[2]=a.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);const{a:v,b:g,c:f}=aa;if(v.fromBufferAttribute(r,c[0]),g.fromBufferAttribute(r,c[1]),f.fromBufferAttribute(r,c[2]),aa.getNormal(uo),u[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,u[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[2]=`${Math.round(f.x*s)},${Math.round(f.y*s)},${Math.round(f.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let y=0;y<3;y++){const S=(y+1)%3,M=u[y],A=u[S],w=aa[h[y]],T=aa[h[S]],E=`${M}_${A}`,_=`${A}_${M}`;_ in d&&d[_]?(uo.dot(d[_].normal)<=n&&(p.push(w.x,w.y,w.z),p.push(T.x,T.y,T.z)),d[_]=null):E in d||(d[E]={index0:c[y],index1:c[S],normal:uo.clone()})}}for(const m in d)if(d[m]){const{index0:v,index1:g}=d[m];sa.fromBufferAttribute(r,v),na.fromBufferAttribute(r,g),p.push(sa.x,sa.y,sa.z),p.push(na.x,na.y,na.z)}this.setAttribute("position",new tt(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class wn extends Ba{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],n=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,n,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new wn(e.radius,e.detail)}}class Xs extends Ba{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Xs(e.radius,e.detail)}}class Je extends it{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const n=e/2,a=t/2,r=Math.floor(i),l=Math.floor(s),c=r+1,h=l+1,u=e/r,d=t/l,p=[],m=[],v=[],g=[];for(let f=0;f<h;f++){const y=f*d-a;for(let S=0;S<c;S++){const M=S*u-n;m.push(M,-y,0),v.push(0,0,1),g.push(S/r),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<r;y++){const S=y+c*f,M=y+c*(f+1),A=y+1+c*(f+1),w=y+1+c*f;p.push(S,M,w),p.push(M,A,w)}this.setIndex(p),this.setAttribute("position",new tt(m,3)),this.setAttribute("normal",new tt(v,3)),this.setAttribute("uv",new tt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Je(e.width,e.height,e.widthSegments,e.heightSegments)}}class It extends it{constructor(e=.5,t=1,i=32,s=1,n=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:n,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const r=[],l=[],c=[],h=[];let u=e;const d=(t-e)/s,p=new x,m=new ge;for(let v=0;v<=s;v++){for(let g=0;g<=i;g++){const f=n+g/i*a;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let v=0;v<s;v++){const g=v*(i+1);for(let f=0;f<i;f++){const y=f+g,S=y,M=y+i+1,A=y+i+2,w=y+1;r.push(S,M,w),r.push(M,A,w)}}this.setIndex(r),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(c,3)),this.setAttribute("uv",new tt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new It(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class kt extends it{constructor(e=1,t=32,i=16,s=0,n=Math.PI*2,a=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:n,thetaStart:a,thetaLength:r},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+r,Math.PI);let c=0;const h=[],u=new x,d=new x,p=[],m=[],v=[],g=[];for(let f=0;f<=i;f++){const y=[],S=f/i;let M=0;f===0&&a===0?M=.5/t:f===i&&l===Math.PI&&(M=-.5/t);for(let A=0;A<=t;A++){const w=A/t;u.x=-e*Math.cos(s+w*n)*Math.sin(a+S*r),u.y=e*Math.cos(a+S*r),u.z=e*Math.sin(s+w*n)*Math.sin(a+S*r),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),g.push(w+M,1-S),y.push(c++)}h.push(y)}for(let f=0;f<i;f++)for(let y=0;y<t;y++){const S=h[f][y+1],M=h[f][y],A=h[f+1][y],w=h[f+1][y+1];(f!==0||a>0)&&p.push(S,M,w),(f!==i-1||l<Math.PI)&&p.push(M,A,w)}this.setIndex(p),this.setAttribute("position",new tt(m,3)),this.setAttribute("normal",new tt(v,3)),this.setAttribute("uv",new tt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Wi extends it{constructor(e=1,t=.4,i=12,s=48,n=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:n},i=Math.floor(i),s=Math.floor(s);const a=[],r=[],l=[],c=[],h=new x,u=new x,d=new x;for(let p=0;p<=i;p++)for(let m=0;m<=s;m++){const v=m/s*n,g=p/i*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(v),u.y=(e+t*Math.cos(g))*Math.sin(v),u.z=t*Math.sin(g),r.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=s;m++){const v=(s+1)*p+m-1,g=(s+1)*(p-1)+m-1,f=(s+1)*(p-1)+m,y=(s+1)*p+m;a.push(v,g,y),a.push(g,f,y)}this.setIndex(a),this.setAttribute("position",new tt(r,3)),this.setAttribute("normal",new tt(l,3)),this.setAttribute("uv",new tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Pa extends it{constructor(e=new bh(new x(-1,-1,0),new x(-1,1,0),new x(1,1,0)),t=64,i=1,s=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:n};const a=e.computeFrenetFrames(t,n);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const r=new x,l=new x,c=new ge;let h=new x;const u=[],d=[],p=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new tt(u,3)),this.setAttribute("normal",new tt(d,3)),this.setAttribute("uv",new tt(p,2));function v(){for(let S=0;S<t;S++)g(S);g(n===!1?t:0),y(),f()}function g(S){h=e.getPointAt(S/t,h);const M=a.normals[S],A=a.binormals[S];for(let w=0;w<=s;w++){const T=w/s*Math.PI*2,E=Math.sin(T),_=-Math.cos(T);l.x=_*M.x+E*A.x,l.y=_*M.y+E*A.y,l.z=_*M.z+E*A.z,l.normalize(),d.push(l.x,l.y,l.z),r.x=h.x+i*l.x,r.y=h.y+i*l.y,r.z=h.z+i*l.z,u.push(r.x,r.y,r.z)}}function f(){for(let S=1;S<=t;S++)for(let M=1;M<=s;M++){const A=(s+1)*(S-1)+(M-1),w=(s+1)*S+(M-1),T=(s+1)*S+M,E=(s+1)*(S-1)+M;m.push(A,w,E),m.push(w,T,E)}}function y(){for(let S=0;S<=t;S++)for(let M=0;M<=s;M++)c.x=S/t,c.y=M/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Pa(new mr[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Bt extends qi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sh,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Vd extends qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Gd extends qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class qr extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Hd extends qr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const po=new qe,Wl=new x,ql=new x;class wh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Or,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Wl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wl),ql.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ql),t.updateMatrixWorld(),po.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(po),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(po)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Xl=new qe,cn=new x,fo=new x;class Wd extends wh{constructor(){super(new Jt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ge(4,2),this._viewportCount=6,this._viewports=[new ft(2,1,1,1),new ft(0,1,1,1),new ft(3,1,1,1),new ft(1,1,1,1),new ft(3,0,1,1),new ft(1,0,1,1)],this._cubeDirections=[new x(1,0,0),new x(-1,0,0),new x(0,0,1),new x(0,0,-1),new x(0,1,0),new x(0,-1,0)],this._cubeUps=[new x(0,1,0),new x(0,1,0),new x(0,1,0),new x(0,1,0),new x(0,0,1),new x(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,s=this.matrix,n=e.distance||i.far;n!==i.far&&(i.far=n,i.updateProjectionMatrix()),cn.setFromMatrixPosition(e.matrixWorld),i.position.copy(cn),fo.copy(i.position),fo.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(fo),i.updateMatrixWorld(),s.makeTranslation(-cn.x,-cn.y,-cn.z),Xl.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xl)}}class Yl extends qr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Wd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Xr extends dh{constructor(e=-1,t=1,i=1,s=-1,n=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=n,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,n,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let n=i-e,a=i+e,r=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;n+=c*this.view.offsetX,a=n+c*this.view.width,r-=h*this.view.offsetY,l=r-h*this.view.height}this.projectionMatrix.makeOrthographic(n,a,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class qd extends wh{constructor(){super(new Xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Xd extends qr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new qd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Yd extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}const Kl=new qe;class Kd{constructor(e,t,i=0,s=1/0){this.ray=new La(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Fr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Kl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Kl),this}intersectObject(e,t=!0,i=[]){return gr(e,this,i,t),i.sort(jl),i}intersectObjects(e,t=!0,i=[]){for(let s=0,n=e.length;s<n;s++)gr(e[s],this,i,t);return i.sort(jl),i}}function jl(o,e){return o.distance-e.distance}function gr(o,e,t,i){let s=!0;if(o.layers.test(e.layers)&&o.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const n=o.children;for(let a=0,r=n.length;a<r;a++)gr(n[a],e,t,!0)}}function $l(o,e,t,i){const s=jd(i);switch(t){case Zc:return o*e;case Qc:return o*e;case eh:return o*e*2;case kr:return o*e/s.components*s.byteLength;case Dr:return o*e/s.components*s.byteLength;case th:return o*e*2/s.components*s.byteLength;case Lr:return o*e*2/s.components*s.byteLength;case Jc:return o*e*3/s.components*s.byteLength;case Qt:return o*e*4/s.components*s.byteLength;case Ir:return o*e*4/s.components*s.byteLength;case ga:case va:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case xa:case ya:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case zo:case Go:return Math.max(o,16)*Math.max(e,8)/4;case Oo:case Vo:return Math.max(o,8)*Math.max(e,8)/2;case Ho:case Wo:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case qo:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Xo:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Yo:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Ko:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case jo:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case $o:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Zo:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Jo:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Qo:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case er:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case tr:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case ir:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case sr:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case nr:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case ar:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Sa:case or:case rr:return Math.ceil(o/4)*Math.ceil(e/4)*16;case ih:case lr:return Math.ceil(o/4)*Math.ceil(e/4)*8;case cr:case hr:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function jd(o){switch(o){case vi:case Kc:return{byteLength:1,components:1};case bn:case jc:case Ks:return{byteLength:2,components:1};case Rr:case Pr:return{byteLength:2,components:4};case rs:case Er:case fi:return{byteLength:4,components:1};case $c:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ar}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ar);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Th(){let o=null,e=!1,t=null,i=null;function s(n,a){t(n,a),i=o.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=o.requestAnimationFrame(s),e=!0)},stop:function(){o.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(n){t=n},setContext:function(n){o=n}}}function $d(o){const e=new WeakMap;function t(r,l){const c=r.array,h=r.usage,u=c.byteLength,d=o.createBuffer();o.bindBuffer(l,d),o.bufferData(l,c,h),r.onUploadCallback();let p;if(c instanceof Float32Array)p=o.FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?p=o.HALF_FLOAT:p=o.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=o.SHORT;else if(c instanceof Uint32Array)p=o.UNSIGNED_INT;else if(c instanceof Int32Array)p=o.INT;else if(c instanceof Int8Array)p=o.BYTE;else if(c instanceof Uint8Array)p=o.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:u}}function i(r,l,c){const h=l.array,u=l.updateRanges;if(o.bindBuffer(c,r),u.length===0)o.bufferSubData(c,0,h);else{u.sort((p,m)=>p.start-m.start);let d=0;for(let p=1;p<u.length;p++){const m=u[d],v=u[p];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,m=u.length;p<m;p++){const v=u[p];o.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(r){return r.isInterleavedBufferAttribute&&(r=r.data),e.get(r)}function n(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=e.get(r);l&&(o.deleteBuffer(l.buffer),e.delete(r))}function a(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const h=e.get(r);(!h||h.version<r.version)&&e.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=e.get(r);if(c===void 0)e.set(r,t(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,r,l),c.version=r.version}}return{get:s,remove:n,update:a}}var Zd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jd=`#ifdef USE_ALPHAHASH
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
#endif`,Qd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ep=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ip=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sp=`#ifdef USE_AOMAP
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
#endif`,np=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ap=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,op=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hp=`#ifdef USE_IRIDESCENCE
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
#endif`,up=`#ifdef USE_BUMPMAP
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
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Sp=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Mp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,bp=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,_p=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ap=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ep=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Pp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kp=`#ifdef USE_ENVMAP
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
#endif`,Dp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ip=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Up=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Np=`#ifdef USE_GRADIENTMAP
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
}`,Op=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gp=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Hp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Wp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,jp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,$p=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Zp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Jp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ef=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,af=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,of=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rf=`#if defined( USE_POINTS_UV )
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
#endif`,lf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,uf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,df=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pf=`#ifdef USE_MORPHTARGETS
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
#endif`,ff=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,gf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,vf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sf=`#ifdef USE_NORMALMAP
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
#endif`,Mf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_f=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Af=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Cf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ef=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Df=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,If=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Bf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Ff=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Uf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nf=`#ifdef USE_SKINNING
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
#endif`,Of=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zf=`#ifdef USE_SKINNING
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
#endif`,Vf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qf=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Xf=`#ifdef USE_TRANSMISSION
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
#endif`,Yf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$f=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Zf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jf=`uniform sampler2D t2D;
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
}`,Qf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,em=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,im=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sm=`#include <common>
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
}`,nm=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,am=`#define DISTANCE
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
}`,om=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cm=`uniform float scale;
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
}`,hm=`uniform vec3 diffuse;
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
}`,um=`#include <common>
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
}`,dm=`uniform vec3 diffuse;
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
}`,pm=`#define LAMBERT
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
}`,fm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,mm=`#define MATCAP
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
}`,gm=`#define MATCAP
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
}`,vm=`#define NORMAL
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
}`,xm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ym=`#define PHONG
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
}`,Sm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Mm=`#define STANDARD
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
}`,bm=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,_m=`#define TOON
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
}`,wm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Tm=`uniform float size;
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
}`,Am=`uniform vec3 diffuse;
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
}`,Cm=`#include <common>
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
}`,Em=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Rm=`uniform float rotation;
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
}`,Pm=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Zd,alphahash_pars_fragment:Jd,alphamap_fragment:Qd,alphamap_pars_fragment:ep,alphatest_fragment:tp,alphatest_pars_fragment:ip,aomap_fragment:sp,aomap_pars_fragment:np,batching_pars_vertex:ap,batching_vertex:op,begin_vertex:rp,beginnormal_vertex:lp,bsdfs:cp,iridescence_fragment:hp,bumpmap_pars_fragment:up,clipping_planes_fragment:dp,clipping_planes_pars_fragment:pp,clipping_planes_pars_vertex:fp,clipping_planes_vertex:mp,color_fragment:gp,color_pars_fragment:vp,color_pars_vertex:xp,color_vertex:yp,common:Sp,cube_uv_reflection_fragment:Mp,defaultnormal_vertex:bp,displacementmap_pars_vertex:_p,displacementmap_vertex:wp,emissivemap_fragment:Tp,emissivemap_pars_fragment:Ap,colorspace_fragment:Cp,colorspace_pars_fragment:Ep,envmap_fragment:Rp,envmap_common_pars_fragment:Pp,envmap_pars_fragment:kp,envmap_pars_vertex:Dp,envmap_physical_pars_fragment:Hp,envmap_vertex:Lp,fog_vertex:Ip,fog_pars_vertex:Bp,fog_fragment:Fp,fog_pars_fragment:Up,gradientmap_pars_fragment:Np,lightmap_pars_fragment:Op,lights_lambert_fragment:zp,lights_lambert_pars_fragment:Vp,lights_pars_begin:Gp,lights_toon_fragment:Wp,lights_toon_pars_fragment:qp,lights_phong_fragment:Xp,lights_phong_pars_fragment:Yp,lights_physical_fragment:Kp,lights_physical_pars_fragment:jp,lights_fragment_begin:$p,lights_fragment_maps:Zp,lights_fragment_end:Jp,logdepthbuf_fragment:Qp,logdepthbuf_pars_fragment:ef,logdepthbuf_pars_vertex:tf,logdepthbuf_vertex:sf,map_fragment:nf,map_pars_fragment:af,map_particle_fragment:of,map_particle_pars_fragment:rf,metalnessmap_fragment:lf,metalnessmap_pars_fragment:cf,morphinstance_vertex:hf,morphcolor_vertex:uf,morphnormal_vertex:df,morphtarget_pars_vertex:pf,morphtarget_vertex:ff,normal_fragment_begin:mf,normal_fragment_maps:gf,normal_pars_fragment:vf,normal_pars_vertex:xf,normal_vertex:yf,normalmap_pars_fragment:Sf,clearcoat_normal_fragment_begin:Mf,clearcoat_normal_fragment_maps:bf,clearcoat_pars_fragment:_f,iridescence_pars_fragment:wf,opaque_fragment:Tf,packing:Af,premultiplied_alpha_fragment:Cf,project_vertex:Ef,dithering_fragment:Rf,dithering_pars_fragment:Pf,roughnessmap_fragment:kf,roughnessmap_pars_fragment:Df,shadowmap_pars_fragment:Lf,shadowmap_pars_vertex:If,shadowmap_vertex:Bf,shadowmask_pars_fragment:Ff,skinbase_vertex:Uf,skinning_pars_vertex:Nf,skinning_vertex:Of,skinnormal_vertex:zf,specularmap_fragment:Vf,specularmap_pars_fragment:Gf,tonemapping_fragment:Hf,tonemapping_pars_fragment:Wf,transmission_fragment:qf,transmission_pars_fragment:Xf,uv_pars_fragment:Yf,uv_pars_vertex:Kf,uv_vertex:jf,worldpos_vertex:$f,background_vert:Zf,background_frag:Jf,backgroundCube_vert:Qf,backgroundCube_frag:em,cube_vert:tm,cube_frag:im,depth_vert:sm,depth_frag:nm,distanceRGBA_vert:am,distanceRGBA_frag:om,equirect_vert:rm,equirect_frag:lm,linedashed_vert:cm,linedashed_frag:hm,meshbasic_vert:um,meshbasic_frag:dm,meshlambert_vert:pm,meshlambert_frag:fm,meshmatcap_vert:mm,meshmatcap_frag:gm,meshnormal_vert:vm,meshnormal_frag:xm,meshphong_vert:ym,meshphong_frag:Sm,meshphysical_vert:Mm,meshphysical_frag:bm,meshtoon_vert:_m,meshtoon_frag:wm,points_vert:Tm,points_frag:Am,shadow_vert:Cm,shadow_frag:Em,sprite_vert:Rm,sprite_frag:Pm},ye={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},pi={basic:{uniforms:Vt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Vt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new xe(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Vt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Vt([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Vt([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new xe(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Vt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Vt([ye.points,ye.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Vt([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Vt([ye.common,ye.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Vt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Vt([ye.sprite,ye.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:Vt([ye.common,ye.displacementmap,{referencePosition:{value:new x},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:Vt([ye.lights,ye.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};pi.physical={uniforms:Vt([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const oa={r:0,b:0,g:0},Ji=new Tt,km=new qe;function Dm(o,e,t,i,s,n,a){const r=new xe(0);let l=n===!0?0:1,c,h,u=null,d=0,p=null;function m(S){let M=S.isScene===!0?S.background:null;return M&&M.isTexture&&(M=(S.backgroundBlurriness>0?t:e).get(M)),M}function v(S){let M=!1;const A=m(S);A===null?f(r,l):A&&A.isColor&&(f(A,1),M=!0);const w=o.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(o.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function g(S,M){const A=m(M);A&&(A.isCubeTexture||A.mapping===Da)?(h===void 0&&(h=new W(new _t(1,1,1),new Ue({name:"BackgroundCubeMaterial",uniforms:qs(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ji.copy(M.backgroundRotation),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(km.makeRotationFromEuler(Ji)),h.material.toneMapped=rt.getTransfer(A.colorSpace)!==pt,(u!==A||d!==A.version||p!==o.toneMapping)&&(h.material.needsUpdate=!0,u=A,d=A.version,p=o.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new W(new Je(2,2),new Ue({name:"BackgroundMaterial",uniforms:qs(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=rt.getTransfer(A.colorSpace)!==pt,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||p!==o.toneMapping)&&(c.material.needsUpdate=!0,u=A,d=A.version,p=o.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function f(S,M){S.getRGB(oa,uh(o)),i.buffers.color.setClear(oa.r,oa.g,oa.b,M,a)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return r},setClearColor:function(S,M=1){r.set(S),l=M,f(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,f(r,l)},render:v,addToRenderList:g,dispose:y}}function Lm(o,e){const t=o.getParameter(o.MAX_VERTEX_ATTRIBS),i={},s=d(null);let n=s,a=!1;function r(b,P,F,D,L){let V=!1;const H=u(D,F,P);n!==H&&(n=H,c(n.object)),V=p(b,D,F,L),V&&m(b,D,F,L),L!==null&&e.update(L,o.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,M(b,P,F,D),L!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return o.createVertexArray()}function c(b){return o.bindVertexArray(b)}function h(b){return o.deleteVertexArray(b)}function u(b,P,F){const D=F.wireframe===!0;let L=i[b.id];L===void 0&&(L={},i[b.id]=L);let V=L[P.id];V===void 0&&(V={},L[P.id]=V);let H=V[D];return H===void 0&&(H=d(l()),V[D]=H),H}function d(b){const P=[],F=[],D=[];for(let L=0;L<t;L++)P[L]=0,F[L]=0,D[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:D,object:b,attributes:{},index:null}}function p(b,P,F,D){const L=n.attributes,V=P.attributes;let H=0;const Y=F.getAttributes();for(const z in Y)if(Y[z].location>=0){const de=L[z];let Se=V[z];if(Se===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(Se=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(Se=b.instanceColor)),de===void 0||de.attribute!==Se||Se&&de.data!==Se.data)return!0;H++}return n.attributesNum!==H||n.index!==D}function m(b,P,F,D){const L={},V=P.attributes;let H=0;const Y=F.getAttributes();for(const z in Y)if(Y[z].location>=0){let de=V[z];de===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(de=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(de=b.instanceColor));const Se={};Se.attribute=de,de&&de.data&&(Se.data=de.data),L[z]=Se,H++}n.attributes=L,n.attributesNum=H,n.index=D}function v(){const b=n.newAttributes;for(let P=0,F=b.length;P<F;P++)b[P]=0}function g(b){f(b,0)}function f(b,P){const F=n.newAttributes,D=n.enabledAttributes,L=n.attributeDivisors;F[b]=1,D[b]===0&&(o.enableVertexAttribArray(b),D[b]=1),L[b]!==P&&(o.vertexAttribDivisor(b,P),L[b]=P)}function y(){const b=n.newAttributes,P=n.enabledAttributes;for(let F=0,D=P.length;F<D;F++)P[F]!==b[F]&&(o.disableVertexAttribArray(F),P[F]=0)}function S(b,P,F,D,L,V,H){H===!0?o.vertexAttribIPointer(b,P,F,L,V):o.vertexAttribPointer(b,P,F,D,L,V)}function M(b,P,F,D){v();const L=D.attributes,V=F.getAttributes(),H=P.defaultAttributeValues;for(const Y in V){const z=V[Y];if(z.location>=0){let ee=L[Y];if(ee===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(ee=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(ee=b.instanceColor)),ee!==void 0){const de=ee.normalized,Se=ee.itemSize,De=e.get(ee);if(De===void 0)continue;const He=De.buffer,J=De.type,se=De.bytesPerElement,be=J===o.INT||J===o.UNSIGNED_INT||ee.gpuType===Er;if(ee.isInterleavedBufferAttribute){const ue=ee.data,Re=ue.stride,Ie=ee.offset;if(ue.isInstancedInterleavedBuffer){for(let Ve=0;Ve<z.locationSize;Ve++)f(z.location+Ve,ue.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Ve=0;Ve<z.locationSize;Ve++)g(z.location+Ve);o.bindBuffer(o.ARRAY_BUFFER,He);for(let Ve=0;Ve<z.locationSize;Ve++)S(z.location+Ve,Se/z.locationSize,J,de,Re*se,(Ie+Se/z.locationSize*Ve)*se,be)}else{if(ee.isInstancedBufferAttribute){for(let ue=0;ue<z.locationSize;ue++)f(z.location+ue,ee.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ue=0;ue<z.locationSize;ue++)g(z.location+ue);o.bindBuffer(o.ARRAY_BUFFER,He);for(let ue=0;ue<z.locationSize;ue++)S(z.location+ue,Se/z.locationSize,J,de,Se*se,Se/z.locationSize*ue*se,be)}}else if(H!==void 0){const de=H[Y];if(de!==void 0)switch(de.length){case 2:o.vertexAttrib2fv(z.location,de);break;case 3:o.vertexAttrib3fv(z.location,de);break;case 4:o.vertexAttrib4fv(z.location,de);break;default:o.vertexAttrib1fv(z.location,de)}}}}y()}function A(){E();for(const b in i){const P=i[b];for(const F in P){const D=P[F];for(const L in D)h(D[L].object),delete D[L];delete P[F]}delete i[b]}}function w(b){if(i[b.id]===void 0)return;const P=i[b.id];for(const F in P){const D=P[F];for(const L in D)h(D[L].object),delete D[L];delete P[F]}delete i[b.id]}function T(b){for(const P in i){const F=i[P];if(F[b.id]===void 0)continue;const D=F[b.id];for(const L in D)h(D[L].object),delete D[L];delete F[b.id]}}function E(){_(),a=!0,n!==s&&(n=s,c(n.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:r,reset:E,resetDefaultState:_,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function Im(o,e,t){let i;function s(c){i=c}function n(c,h){o.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,u){u!==0&&(o.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function r(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let m=0;m<u;m++)p+=h[m];t.update(p,i,1)}function l(c,h,u,d){if(u===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)a(c[m],h[m],d[m]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let m=0;for(let v=0;v<u;v++)m+=h[v]*d[v];t.update(m,i,1)}}this.setMode=s,this.render=n,this.renderInstances=a,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function Bm(o,e,t,i){let s;function n(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");s=o.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==Qt&&i.convert(T)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(T){const E=T===Ks&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==vi&&i.convert(T)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==fi&&!E)}function l(T){if(T==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),m=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=o.getParameter(o.MAX_TEXTURE_SIZE),g=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),f=o.getParameter(o.MAX_VERTEX_ATTRIBS),y=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),S=o.getParameter(o.MAX_VARYING_VECTORS),M=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,w=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:A,maxSamples:w}}function Fm(o){const e=this;let t=null,i=0,s=!1,n=!1;const a=new ts,r=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){n=!0,h(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){const m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,f=o.get(u);if(!s||m===null||m.length===0||n&&!g)n?h(null):c();else{const y=n?0:i,S=y*4;let M=f.clippingState||null;l.value=M,M=h(m,d,S,p);for(let A=0;A!==S;++A)M[A]=t[A];f.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,p,m){const v=u!==null?u.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const f=p+v*4,y=d.matrixWorldInverse;r.getNormalMatrix(y),(g===null||g.length<f)&&(g=new Float32Array(f));for(let S=0,M=p;S!==v;++S,M+=4)a.copy(u[S]).applyMatrix4(y,r),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function Um(o){let e=new WeakMap;function t(a,r){return r===Fo?a.mapping=zs:r===Uo&&(a.mapping=Vs),a}function i(a){if(a&&a.isTexture){const r=a.mapping;if(r===Fo||r===Uo)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new bd(l.height);return c.fromEquirectangularTexture(o,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const r=a.target;r.removeEventListener("dispose",s);const l=e.get(r);l!==void 0&&(e.delete(r),l.dispose())}function n(){e=new WeakMap}return{get:i,dispose:n}}const Is=4,Zl=[.125,.215,.35,.446,.526,.582],ns=20,mo=new Xr,Jl=new xe;let go=null,vo=0,xo=0,yo=!1;const is=(1+Math.sqrt(5))/2,Es=1/is,Ql=[new x(-is,Es,0),new x(is,Es,0),new x(-Es,0,is),new x(Es,0,is),new x(0,is,-Es),new x(0,is,Es),new x(-1,1,-1),new x(1,1,-1),new x(-1,1,1),new x(1,1,1)];class ec{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){go=this._renderer.getRenderTarget(),vo=this._renderer.getActiveCubeFace(),xo=this._renderer.getActiveMipmapLevel(),yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const n=this._allocateTargets();return n.depthBuffer=!0,this._sceneToCubeUV(e,i,s,n),t>0&&this._blur(n,0,0,t),this._applyPMREM(n),this._cleanup(n),n}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ic(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(go,vo,xo),this._renderer.xr.enabled=yo,e.scissorTest=!1,ra(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===zs||e.mapping===Vs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),go=this._renderer.getRenderTarget(),vo=this._renderer.getActiveCubeFace(),xo=this._renderer.getActiveMipmapLevel(),yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Yt,minFilter:Yt,generateMipmaps:!1,type:Ks,format:Qt,colorSpace:Ws,depthBuffer:!1},s=tc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tc(e,t,i);const{_lodMax:n}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Nm(n)),this._blurMaterial=Om(n,e,t)}return s}_compileMaterial(e){const t=new W(this._lodPlanes[0],e);this._renderer.compile(t,mo)}_sceneToCubeUV(e,t,i,s){const r=new Jt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Jl),h.toneMapping=Gi,h.autoClear=!1;const p=new we({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1}),m=new W(new _t,p);let v=!1;const g=e.background;g?g.isColor&&(p.color.copy(g),e.background=null,v=!0):(p.color.copy(Jl),v=!0);for(let f=0;f<6;f++){const y=f%3;y===0?(r.up.set(0,l[f],0),r.lookAt(c[f],0,0)):y===1?(r.up.set(0,0,l[f]),r.lookAt(0,c[f],0)):(r.up.set(0,l[f],0),r.lookAt(0,0,c[f]));const S=this._cubeSize;ra(s,y*S,f>2?S:0,S,S),h.setRenderTarget(s),v&&h.render(m,r),h.render(e,r)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===zs||e.mapping===Vs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=sc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ic());const n=s?this._cubemapMaterial:this._equirectMaterial,a=new W(this._lodPlanes[0],n),r=n.uniforms;r.envMap.value=e;const l=this._cubeSize;ra(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,mo)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let n=1;n<s;n++){const a=Math.sqrt(this._sigmas[n]*this._sigmas[n]-this._sigmas[n-1]*this._sigmas[n-1]),r=Ql[(s-n-1)%Ql.length];this._blur(e,n-1,n,a,r)}t.autoClear=i}_blur(e,t,i,s,n){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",n),this._halfBlur(a,e,i,i,s,"longitudinal",n)}_halfBlur(e,t,i,s,n,a,r){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new W(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[i]-1,m=isFinite(n)?Math.PI/(2*p):2*Math.PI/(2*ns-1),v=n/m,g=isFinite(n)?1+Math.floor(h*v):ns;g>ns&&console.warn(`sigmaRadians, ${n}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ns}`);const f=[];let y=0;for(let T=0;T<ns;++T){const E=T/v,_=Math.exp(-E*E/2);f.push(_),T===0?y+=_:T<g&&(y+=2*_)}for(let T=0;T<f.length;T++)f[T]=f[T]/y;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=f,d.latitudinal.value=a==="latitudinal",r&&(d.poleAxis.value=r);const{_lodMax:S}=this;d.dTheta.value=m,d.mipInt.value=S-i;const M=this._sizeLods[s],A=3*M*(s>S-Is?s-S+Is:0),w=4*(this._cubeSize-M);ra(t,A,w,3*M,2*M),l.setRenderTarget(t),l.render(u,mo)}}function Nm(o){const e=[],t=[],i=[];let s=o;const n=o-Is+1+Zl.length;for(let a=0;a<n;a++){const r=Math.pow(2,s);t.push(r);let l=1/r;a>o-Is?l=Zl[a-o+Is-1]:a===0&&(l=0),i.push(l);const c=1/(r-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,m=6,v=3,g=2,f=1,y=new Float32Array(v*m*p),S=new Float32Array(g*m*p),M=new Float32Array(f*m*p);for(let w=0;w<p;w++){const T=w%3*2/3-1,E=w>2?0:-1,_=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];y.set(_,v*m*w),S.set(d,g*m*w);const b=[w,w,w,w,w,w];M.set(b,f*m*w)}const A=new it;A.setAttribute("position",new gt(y,v)),A.setAttribute("uv",new gt(S,g)),A.setAttribute("faceIndex",new gt(M,f)),e.push(A),s>Is&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function tc(o,e,t){const i=new mi(o,e,t);return i.texture.mapping=Da,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ra(o,e,t,i,s){o.viewport.set(e,t,i,s),o.scissor.set(e,t,i,s)}function Om(o,e,t){const i=new Float32Array(ns),s=new x(0,1,0);return new Ue({name:"SphericalGaussianBlur",defines:{n:ns,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function ic(){return new Ue({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function sc(){return new Ue({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Yr(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function zm(o){let e=new WeakMap,t=null;function i(r){if(r&&r.isTexture){const l=r.mapping,c=l===Fo||l===Uo,h=l===zs||l===Vs;if(c||h){let u=e.get(r);const d=u!==void 0?u.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==d)return t===null&&(t=new ec(o)),u=c?t.fromEquirectangular(r,u):t.fromCubemap(r,u),u.texture.pmremVersion=r.pmremVersion,e.set(r,u),u.texture;if(u!==void 0)return u.texture;{const p=r.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new ec(o)),u=c?t.fromEquirectangular(r):t.fromCubemap(r),u.texture.pmremVersion=r.pmremVersion,e.set(r,u),r.addEventListener("dispose",n),u.texture):null}}}return r}function s(r){let l=0;const c=6;for(let h=0;h<c;h++)r[h]!==void 0&&l++;return l===c}function n(r){const l=r.target;l.removeEventListener("dispose",n);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Vm(o){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=o.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Ds("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Gm(o,e,t,i){const s={},n=new WeakMap;function a(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id];const p=n.get(d);p&&(e.remove(p),n.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function r(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const p in d)e.update(d[p],o.ARRAY_BUFFER)}function c(u){const d=[],p=u.index,m=u.attributes.position;let v=0;if(p!==null){const y=p.array;v=p.version;for(let S=0,M=y.length;S<M;S+=3){const A=y[S+0],w=y[S+1],T=y[S+2];d.push(A,w,w,T,T,A)}}else if(m!==void 0){const y=m.array;v=m.version;for(let S=0,M=y.length/3-1;S<M;S+=3){const A=S+0,w=S+1,T=S+2;d.push(A,w,w,T,T,A)}}else return;const g=new(ah(d)?hh:ch)(d,1);g.version=v;const f=n.get(u);f&&e.remove(f),n.set(u,g)}function h(u){const d=n.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return n.get(u)}return{get:r,update:l,getWireframeAttribute:h}}function Hm(o,e,t){let i;function s(d){i=d}let n,a;function r(d){n=d.type,a=d.bytesPerElement}function l(d,p){o.drawElements(i,p,n,d*a),t.update(p,i,1)}function c(d,p,m){m!==0&&(o.drawElementsInstanced(i,p,n,d*a,m),t.update(p,i,m))}function h(d,p,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,n,d,0,m);let g=0;for(let f=0;f<m;f++)g+=p[f];t.update(g,i,1)}function u(d,p,m,v){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],v[f]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,n,d,0,v,0,m);let f=0;for(let y=0;y<m;y++)f+=p[y]*v[y];t.update(f,i,1)}}this.setMode=s,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Wm(o){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(n,a,r){switch(t.calls++,a){case o.TRIANGLES:t.triangles+=r*(n/3);break;case o.LINES:t.lines+=r*(n/2);break;case o.LINE_STRIP:t.lines+=r*(n-1);break;case o.LINE_LOOP:t.lines+=r*n;break;case o.POINTS:t.points+=r*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function qm(o,e,t){const i=new WeakMap,s=new ft;function n(a,r,l){const c=a.morphTargetInfluences,h=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(r);if(d===void 0||d.count!==u){let b=function(){E.dispose(),i.delete(r),r.removeEventListener("dispose",b)};var p=b;d!==void 0&&d.texture.dispose();const m=r.morphAttributes.position!==void 0,v=r.morphAttributes.normal!==void 0,g=r.morphAttributes.color!==void 0,f=r.morphAttributes.position||[],y=r.morphAttributes.normal||[],S=r.morphAttributes.color||[];let M=0;m===!0&&(M=1),v===!0&&(M=2),g===!0&&(M=3);let A=r.attributes.position.count*M,w=1;A>e.maxTextureSize&&(w=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const T=new Float32Array(A*w*4*u),E=new rh(T,A,w,u);E.type=fi,E.needsUpdate=!0;const _=M*4;for(let P=0;P<u;P++){const F=f[P],D=y[P],L=S[P],V=A*w*4*P;for(let H=0;H<F.count;H++){const Y=H*_;m===!0&&(s.fromBufferAttribute(F,H),T[V+Y+0]=s.x,T[V+Y+1]=s.y,T[V+Y+2]=s.z,T[V+Y+3]=0),v===!0&&(s.fromBufferAttribute(D,H),T[V+Y+4]=s.x,T[V+Y+5]=s.y,T[V+Y+6]=s.z,T[V+Y+7]=0),g===!0&&(s.fromBufferAttribute(L,H),T[V+Y+8]=s.x,T[V+Y+9]=s.y,T[V+Y+10]=s.z,T[V+Y+11]=L.itemSize===4?s.w:1)}}d={count:u,texture:E,size:new ge(A,w)},i.set(r,d),r.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(o,"morphTexture",a.morphTexture,t);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const v=r.morphTargetsRelative?1:1-m;l.getUniforms().setValue(o,"morphTargetBaseInfluence",v),l.getUniforms().setValue(o,"morphTargetInfluences",c)}l.getUniforms().setValue(o,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(o,"morphTargetsTextureSize",d.size)}return{update:n}}function Xm(o,e,t,i){let s=new WeakMap;function n(l){const c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),s.get(l)!==c&&(t.update(l.instanceMatrix,o.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,o.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:n,dispose:a}}const Ah=new Ut,nc=new xh(1,1),Ch=new rh,Eh=new od,Rh=new ph,ac=[],oc=[],rc=new Float32Array(16),lc=new Float32Array(9),cc=new Float32Array(4);function $s(o,e,t){const i=o[0];if(i<=0||i>0)return o;const s=e*t;let n=ac[s];if(n===void 0&&(n=new Float32Array(s),ac[s]=n),e!==0){i.toArray(n,0);for(let a=1,r=0;a!==e;++a)r+=t,o[a].toArray(n,r)}return n}function At(o,e){if(o.length!==e.length)return!1;for(let t=0,i=o.length;t<i;t++)if(o[t]!==e[t])return!1;return!0}function Ct(o,e){for(let t=0,i=e.length;t<i;t++)o[t]=e[t]}function Fa(o,e){let t=oc[e];t===void 0&&(t=new Int32Array(e),oc[e]=t);for(let i=0;i!==e;++i)t[i]=o.allocateTextureUnit();return t}function Ym(o,e){const t=this.cache;t[0]!==e&&(o.uniform1f(this.addr,e),t[0]=e)}function Km(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;o.uniform2fv(this.addr,e),Ct(t,e)}}function jm(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(At(t,e))return;o.uniform3fv(this.addr,e),Ct(t,e)}}function $m(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;o.uniform4fv(this.addr,e),Ct(t,e)}}function Zm(o,e){const t=this.cache,i=e.elements;if(i===void 0){if(At(t,e))return;o.uniformMatrix2fv(this.addr,!1,e),Ct(t,e)}else{if(At(t,i))return;cc.set(i),o.uniformMatrix2fv(this.addr,!1,cc),Ct(t,i)}}function Jm(o,e){const t=this.cache,i=e.elements;if(i===void 0){if(At(t,e))return;o.uniformMatrix3fv(this.addr,!1,e),Ct(t,e)}else{if(At(t,i))return;lc.set(i),o.uniformMatrix3fv(this.addr,!1,lc),Ct(t,i)}}function Qm(o,e){const t=this.cache,i=e.elements;if(i===void 0){if(At(t,e))return;o.uniformMatrix4fv(this.addr,!1,e),Ct(t,e)}else{if(At(t,i))return;rc.set(i),o.uniformMatrix4fv(this.addr,!1,rc),Ct(t,i)}}function e0(o,e){const t=this.cache;t[0]!==e&&(o.uniform1i(this.addr,e),t[0]=e)}function t0(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;o.uniform2iv(this.addr,e),Ct(t,e)}}function i0(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;o.uniform3iv(this.addr,e),Ct(t,e)}}function s0(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;o.uniform4iv(this.addr,e),Ct(t,e)}}function n0(o,e){const t=this.cache;t[0]!==e&&(o.uniform1ui(this.addr,e),t[0]=e)}function a0(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;o.uniform2uiv(this.addr,e),Ct(t,e)}}function o0(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;o.uniform3uiv(this.addr,e),Ct(t,e)}}function r0(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;o.uniform4uiv(this.addr,e),Ct(t,e)}}function l0(o,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(o.uniform1i(this.addr,s),i[0]=s);let n;this.type===o.SAMPLER_2D_SHADOW?(nc.compareFunction=nh,n=nc):n=Ah,t.setTexture2D(e||n,s)}function c0(o,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(o.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Eh,s)}function h0(o,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(o.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Rh,s)}function u0(o,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(o.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Ch,s)}function d0(o){switch(o){case 5126:return Ym;case 35664:return Km;case 35665:return jm;case 35666:return $m;case 35674:return Zm;case 35675:return Jm;case 35676:return Qm;case 5124:case 35670:return e0;case 35667:case 35671:return t0;case 35668:case 35672:return i0;case 35669:case 35673:return s0;case 5125:return n0;case 36294:return a0;case 36295:return o0;case 36296:return r0;case 35678:case 36198:case 36298:case 36306:case 35682:return l0;case 35679:case 36299:case 36307:return c0;case 35680:case 36300:case 36308:case 36293:return h0;case 36289:case 36303:case 36311:case 36292:return u0}}function p0(o,e){o.uniform1fv(this.addr,e)}function f0(o,e){const t=$s(e,this.size,2);o.uniform2fv(this.addr,t)}function m0(o,e){const t=$s(e,this.size,3);o.uniform3fv(this.addr,t)}function g0(o,e){const t=$s(e,this.size,4);o.uniform4fv(this.addr,t)}function v0(o,e){const t=$s(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,t)}function x0(o,e){const t=$s(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,t)}function y0(o,e){const t=$s(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,t)}function S0(o,e){o.uniform1iv(this.addr,e)}function M0(o,e){o.uniform2iv(this.addr,e)}function b0(o,e){o.uniform3iv(this.addr,e)}function _0(o,e){o.uniform4iv(this.addr,e)}function w0(o,e){o.uniform1uiv(this.addr,e)}function T0(o,e){o.uniform2uiv(this.addr,e)}function A0(o,e){o.uniform3uiv(this.addr,e)}function C0(o,e){o.uniform4uiv(this.addr,e)}function E0(o,e,t){const i=this.cache,s=e.length,n=Fa(t,s);At(i,n)||(o.uniform1iv(this.addr,n),Ct(i,n));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Ah,n[a])}function R0(o,e,t){const i=this.cache,s=e.length,n=Fa(t,s);At(i,n)||(o.uniform1iv(this.addr,n),Ct(i,n));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Eh,n[a])}function P0(o,e,t){const i=this.cache,s=e.length,n=Fa(t,s);At(i,n)||(o.uniform1iv(this.addr,n),Ct(i,n));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Rh,n[a])}function k0(o,e,t){const i=this.cache,s=e.length,n=Fa(t,s);At(i,n)||(o.uniform1iv(this.addr,n),Ct(i,n));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ch,n[a])}function D0(o){switch(o){case 5126:return p0;case 35664:return f0;case 35665:return m0;case 35666:return g0;case 35674:return v0;case 35675:return x0;case 35676:return y0;case 5124:case 35670:return S0;case 35667:case 35671:return M0;case 35668:case 35672:return b0;case 35669:case 35673:return _0;case 5125:return w0;case 36294:return T0;case 36295:return A0;case 36296:return C0;case 35678:case 36198:case 36298:case 36306:case 35682:return E0;case 35679:case 36299:case 36307:return R0;case 35680:case 36300:case 36308:case 36293:return P0;case 36289:case 36303:case 36311:case 36292:return k0}}class L0{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=d0(t.type)}}class I0{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=D0(t.type)}}class B0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let n=0,a=s.length;n!==a;++n){const r=s[n];r.setValue(e,t[r.id],i)}}}const So=/(\w+)(\])?(\[|\.)?/g;function hc(o,e){o.seq.push(e),o.map[e.id]=e}function F0(o,e,t){const i=o.name,s=i.length;for(So.lastIndex=0;;){const n=So.exec(i),a=So.lastIndex;let r=n[1];const l=n[2]==="]",c=n[3];if(l&&(r=r|0),c===void 0||c==="["&&a+2===s){hc(t,c===void 0?new L0(r,o,e):new I0(r,o,e));break}else{let u=t.map[r];u===void 0&&(u=new B0(r),hc(t,u)),t=u}}}class Ma{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const n=e.getActiveUniform(t,s),a=e.getUniformLocation(t,n.name);F0(n,a,this)}}setValue(e,t,i,s){const n=this.map[t];n!==void 0&&n.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let n=0,a=t.length;n!==a;++n){const r=t[n],l=i[r.id];l.needsUpdate!==!1&&r.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,n=e.length;s!==n;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function uc(o,e,t){const i=o.createShader(e);return o.shaderSource(i,t),o.compileShader(i),i}const U0=37297;let N0=0;function O0(o,e){const t=o.split(`
`),i=[],s=Math.max(e-6,0),n=Math.min(e+6,t.length);for(let a=s;a<n;a++){const r=a+1;i.push(`${r===e?">":" "} ${r}: ${t[a]}`)}return i.join(`
`)}const dc=new Xe;function z0(o){rt._getMatrix(dc,rt.workingColorSpace,o);const e=`mat3( ${dc.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(o)){case wa:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function pc(o,e,t){const i=o.getShaderParameter(e,o.COMPILE_STATUS),s=o.getShaderInfoLog(e).trim();if(i&&s==="")return"";const n=/ERROR: 0:(\d+)/.exec(s);if(n){const a=parseInt(n[1]);return t.toUpperCase()+`

`+s+`

`+O0(o.getShaderSource(e),a)}else return s}function V0(o,e){const t=z0(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function G0(o,e){let t;switch(e){case vu:t="Linear";break;case xu:t="Reinhard";break;case yu:t="Cineon";break;case Su:t="ACESFilmic";break;case bu:t="AgX";break;case _u:t="Neutral";break;case Mu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+o+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const la=new x;function H0(){rt.getLuminanceCoefficients(la);const o=la.x.toFixed(4),e=la.y.toFixed(4),t=la.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function W0(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pn).join(`
`)}function q0(o){const e=[];for(const t in o){const i=o[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function X0(o,e){const t={},i=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const n=o.getActiveAttrib(e,s),a=n.name;let r=1;n.type===o.FLOAT_MAT2&&(r=2),n.type===o.FLOAT_MAT3&&(r=3),n.type===o.FLOAT_MAT4&&(r=4),t[a]={type:n.type,location:o.getAttribLocation(e,a),locationSize:r}}return t}function pn(o){return o!==""}function fc(o,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function mc(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Y0=/^[ \t]*#include +<([\w\d./]+)>/gm;function vr(o){return o.replace(Y0,j0)}const K0=new Map;function j0(o,e){let t=je[e];if(t===void 0){const i=K0.get(e);if(i!==void 0)t=je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return vr(t)}const $0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gc(o){return o.replace($0,Z0)}function Z0(o,e,t,i){let s="";for(let n=parseInt(e);n<parseInt(t);n++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return s}function vc(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function J0(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Cr?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===qc?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ci&&(e="SHADOWMAP_TYPE_VSM"),e}function Q0(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case zs:case Vs:e="ENVMAP_TYPE_CUBE";break;case Da:e="ENVMAP_TYPE_CUBE_UV";break}return e}function eg(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case Vs:e="ENVMAP_MODE_REFRACTION";break}return e}function tg(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Xc:e="ENVMAP_BLENDING_MULTIPLY";break;case mu:e="ENVMAP_BLENDING_MIX";break;case gu:e="ENVMAP_BLENDING_ADD";break}return e}function ig(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function sg(o,e,t,i){const s=o.getContext(),n=t.defines;let a=t.vertexShader,r=t.fragmentShader;const l=J0(t),c=Q0(t),h=eg(t),u=tg(t),d=ig(t),p=W0(t),m=q0(n),v=s.createProgram();let g,f,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(pn).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(pn).join(`
`),f.length>0&&(f+=`
`)):(g=[vc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pn).join(`
`),f=[vc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gi?"#define TONE_MAPPING":"",t.toneMapping!==Gi?je.tonemapping_pars_fragment:"",t.toneMapping!==Gi?G0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,V0("linearToOutputTexel",t.outputColorSpace),H0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(pn).join(`
`)),a=vr(a),a=fc(a,t),a=mc(a,t),r=vr(r),r=fc(r,t),r=mc(r,t),a=gc(a),r=gc(r),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",t.glslVersion===pl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const S=y+g+a,M=y+f+r,A=uc(s,s.VERTEX_SHADER,S),w=uc(s,s.FRAGMENT_SHADER,M);s.attachShader(v,A),s.attachShader(v,w),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(P){if(o.debug.checkShaderErrors){const F=s.getProgramInfoLog(v).trim(),D=s.getShaderInfoLog(A).trim(),L=s.getShaderInfoLog(w).trim();let V=!0,H=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(V=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(s,v,A,w);else{const Y=pc(s,A,"vertex"),z=pc(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+F+`
`+Y+`
`+z)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(D===""||L==="")&&(H=!1);H&&(P.diagnostics={runnable:V,programLog:F,vertexShader:{log:D,prefix:g},fragmentShader:{log:L,prefix:f}})}s.deleteShader(A),s.deleteShader(w),E=new Ma(s,v),_=X0(s,v)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let _;this.getAttributes=function(){return _===void 0&&T(this),_};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,U0)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=N0++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=w,this}let ng=0;class ag{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),n=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(n)===!1&&(a.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new og(e),t.set(e,i)),i}}class og{constructor(e){this.id=ng++,this.code=e,this.usedTimes=0}}function rg(o,e,t,i,s,n,a){const r=new Fr,l=new ag,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let p=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,b,P,F,D){const L=F.fog,V=D.geometry,H=_.isMeshStandardMaterial?F.environment:null,Y=(_.isMeshStandardMaterial?t:e).get(_.envMap||H),z=Y&&Y.mapping===Da?Y.image.height:null,ee=m[_.type];_.precision!==null&&(p=s.getMaxPrecision(_.precision),p!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",p,"instead."));const de=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Se=de!==void 0?de.length:0;let De=0;V.morphAttributes.position!==void 0&&(De=1),V.morphAttributes.normal!==void 0&&(De=2),V.morphAttributes.color!==void 0&&(De=3);let He,J,se,be;if(ee){const nt=pi[ee];He=nt.vertexShader,J=nt.fragmentShader}else He=_.vertexShader,J=_.fragmentShader,l.update(_),se=l.getVertexShaderID(_),be=l.getFragmentShaderID(_);const ue=o.getRenderTarget(),Re=o.state.buffers.depth.getReversed(),Ie=D.isInstancedMesh===!0,Ve=D.isBatchedMesh===!0,ke=!!_.map,Ke=!!_.matcap,ht=!!Y,I=!!_.aoMap,wt=!!_.lightMap,Qe=!!_.bumpMap,Ze=!!_.normalMap,Be=!!_.displacementMap,dt=!!_.emissiveMap,Fe=!!_.metalnessMap,k=!!_.roughnessMap,C=_.anisotropy>0,X=_.clearcoat>0,te=_.dispersion>0,ne=_.iridescence>0,Q=_.sheen>0,Le=_.transmission>0,Me=C&&!!_.anisotropyMap,Ae=X&&!!_.clearcoatMap,et=X&&!!_.clearcoatNormalMap,re=X&&!!_.clearcoatRoughnessMap,Te=ne&&!!_.iridescenceMap,q=ne&&!!_.iridescenceThicknessMap,j=Q&&!!_.sheenColorMap,ie=Q&&!!_.sheenRoughnessMap,le=!!_.specularMap,fe=!!_.specularColorMap,Ce=!!_.specularIntensityMap,B=Le&&!!_.transmissionMap,ae=Le&&!!_.thicknessMap,G=!!_.gradientMap,Z=!!_.alphaMap,ce=_.alphaTest>0,he=!!_.alphaHash,Ne=!!_.extensions;let st=Gi;_.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(st=o.toneMapping);const yt={shaderID:ee,shaderType:_.type,shaderName:_.name,vertexShader:He,fragmentShader:J,defines:_.defines,customVertexShaderID:se,customFragmentShaderID:be,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:p,batching:Ve,batchingColor:Ve&&D._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&D.instanceColor!==null,instancingMorph:Ie&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ue===null?o.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:Ws,alphaToCoverage:!!_.alphaToCoverage,map:ke,matcap:Ke,envMap:ht,envMapMode:ht&&Y.mapping,envMapCubeUVHeight:z,aoMap:I,lightMap:wt,bumpMap:Qe,normalMap:Ze,displacementMap:d&&Be,emissiveMap:dt,normalMapObjectSpace:Ze&&_.normalMapType===Cu,normalMapTangentSpace:Ze&&_.normalMapType===sh,metalnessMap:Fe,roughnessMap:k,anisotropy:C,anisotropyMap:Me,clearcoat:X,clearcoatMap:Ae,clearcoatNormalMap:et,clearcoatRoughnessMap:re,dispersion:te,iridescence:ne,iridescenceMap:Te,iridescenceThicknessMap:q,sheen:Q,sheenColorMap:j,sheenRoughnessMap:ie,specularMap:le,specularColorMap:fe,specularIntensityMap:Ce,transmission:Le,transmissionMap:B,thicknessMap:ae,gradientMap:G,opaque:_.transparent===!1&&_.blending===Ft&&_.alphaToCoverage===!1,alphaMap:Z,alphaTest:ce,alphaHash:he,combine:_.combine,mapUv:ke&&v(_.map.channel),aoMapUv:I&&v(_.aoMap.channel),lightMapUv:wt&&v(_.lightMap.channel),bumpMapUv:Qe&&v(_.bumpMap.channel),normalMapUv:Ze&&v(_.normalMap.channel),displacementMapUv:Be&&v(_.displacementMap.channel),emissiveMapUv:dt&&v(_.emissiveMap.channel),metalnessMapUv:Fe&&v(_.metalnessMap.channel),roughnessMapUv:k&&v(_.roughnessMap.channel),anisotropyMapUv:Me&&v(_.anisotropyMap.channel),clearcoatMapUv:Ae&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:et&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:q&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:j&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:ie&&v(_.sheenRoughnessMap.channel),specularMapUv:le&&v(_.specularMap.channel),specularColorMapUv:fe&&v(_.specularColorMap.channel),specularIntensityMapUv:Ce&&v(_.specularIntensityMap.channel),transmissionMapUv:B&&v(_.transmissionMap.channel),thicknessMapUv:ae&&v(_.thicknessMap.channel),alphaMapUv:Z&&v(_.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Ze||C),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!V.attributes.uv&&(ke||Z),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Re,skinning:D.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:De,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:o.shadowMap.enabled&&P.length>0,shadowMapType:o.shadowMap.type,toneMapping:st,decodeVideoTexture:ke&&_.map.isVideoTexture===!0&&rt.getTransfer(_.map.colorSpace)===pt,decodeVideoTextureEmissive:dt&&_.emissiveMap.isVideoTexture===!0&&rt.getTransfer(_.emissiveMap.colorSpace)===pt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===me,flipSided:_.side===Gt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ne&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&_.extensions.multiDraw===!0||Ve)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return yt.vertexUv1s=c.has(1),yt.vertexUv2s=c.has(2),yt.vertexUv3s=c.has(3),c.clear(),yt}function f(_){const b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(const P in _.defines)b.push(P),b.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(y(b,_),S(b,_),b.push(o.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function y(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapCubeUVHeight),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.morphAttributeCount),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function S(_,b){r.disableAll(),b.supportsVertexTextures&&r.enable(0),b.instancing&&r.enable(1),b.instancingColor&&r.enable(2),b.instancingMorph&&r.enable(3),b.matcap&&r.enable(4),b.envMap&&r.enable(5),b.normalMapObjectSpace&&r.enable(6),b.normalMapTangentSpace&&r.enable(7),b.clearcoat&&r.enable(8),b.iridescence&&r.enable(9),b.alphaTest&&r.enable(10),b.vertexColors&&r.enable(11),b.vertexAlphas&&r.enable(12),b.vertexUv1s&&r.enable(13),b.vertexUv2s&&r.enable(14),b.vertexUv3s&&r.enable(15),b.vertexTangents&&r.enable(16),b.anisotropy&&r.enable(17),b.alphaHash&&r.enable(18),b.batching&&r.enable(19),b.dispersion&&r.enable(20),b.batchingColor&&r.enable(21),_.push(r.mask),r.disableAll(),b.fog&&r.enable(0),b.useFog&&r.enable(1),b.flatShading&&r.enable(2),b.logarithmicDepthBuffer&&r.enable(3),b.reverseDepthBuffer&&r.enable(4),b.skinning&&r.enable(5),b.morphTargets&&r.enable(6),b.morphNormals&&r.enable(7),b.morphColors&&r.enable(8),b.premultipliedAlpha&&r.enable(9),b.shadowMapEnabled&&r.enable(10),b.doubleSided&&r.enable(11),b.flipSided&&r.enable(12),b.useDepthPacking&&r.enable(13),b.dithering&&r.enable(14),b.transmission&&r.enable(15),b.sheen&&r.enable(16),b.opaque&&r.enable(17),b.pointsUvs&&r.enable(18),b.decodeVideoTexture&&r.enable(19),b.decodeVideoTextureEmissive&&r.enable(20),b.alphaToCoverage&&r.enable(21),_.push(r.mask)}function M(_){const b=m[_.type];let P;if(b){const F=pi[b];P=xd.clone(F.uniforms)}else P=_.uniforms;return P}function A(_,b){let P;for(let F=0,D=h.length;F<D;F++){const L=h[F];if(L.cacheKey===b){P=L,++P.usedTimes;break}}return P===void 0&&(P=new sg(o,b,_,n),h.push(P)),P}function w(_){if(--_.usedTimes===0){const b=h.indexOf(_);h[b]=h[h.length-1],h.pop(),_.destroy()}}function T(_){l.remove(_)}function E(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:M,acquireProgram:A,releaseProgram:w,releaseShaderCache:T,programs:h,dispose:E}}function lg(){let o=new WeakMap;function e(a){return o.has(a)}function t(a){let r=o.get(a);return r===void 0&&(r={},o.set(a,r)),r}function i(a){o.delete(a)}function s(a,r,l){o.get(a)[r]=l}function n(){o=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:n}}function cg(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function xc(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function yc(){const o=[];let e=0;const t=[],i=[],s=[];function n(){e=0,t.length=0,i.length=0,s.length=0}function a(u,d,p,m,v,g){let f=o[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:m,renderOrder:u.renderOrder,z:v,group:g},o[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=m,f.renderOrder=u.renderOrder,f.z=v,f.group=g),e++,f}function r(u,d,p,m,v,g){const f=a(u,d,p,m,v,g);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(u,d,p,m,v,g){const f=a(u,d,p,m,v,g);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(u,d){t.length>1&&t.sort(u||cg),i.length>1&&i.sort(d||xc),s.length>1&&s.sort(d||xc)}function h(){for(let u=e,d=o.length;u<d;u++){const p=o[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:n,push:r,unshift:l,finish:h,sort:c}}function hg(){let o=new WeakMap;function e(i,s){const n=o.get(i);let a;return n===void 0?(a=new yc,o.set(i,[a])):s>=n.length?(a=new yc,n.push(a)):a=n[s],a}function t(){o=new WeakMap}return{get:e,dispose:t}}function ug(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new x,color:new xe};break;case"SpotLight":t={position:new x,direction:new x,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new x,color:new xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new x,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":t={color:new xe,position:new x,halfWidth:new x,halfHeight:new x};break}return o[e.id]=t,t}}}function dg(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=t,t}}}let pg=0;function fg(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function mg(o){const e=new ug,t=dg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new x);const s=new x,n=new qe,a=new qe;function r(c){let h=0,u=0,d=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let p=0,m=0,v=0,g=0,f=0,y=0,S=0,M=0,A=0,w=0,T=0;c.sort(fg);for(let _=0,b=c.length;_<b;_++){const P=c[_],F=P.color,D=P.intensity,L=P.distance,V=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=F.r*D,u+=F.g*D,d+=F.b*D;else if(P.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(P.sh.coefficients[H],D);T++}else if(P.isDirectionalLight){const H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Y=P.shadow,z=t.get(P);z.shadowIntensity=Y.intensity,z.shadowBias=Y.bias,z.shadowNormalBias=Y.normalBias,z.shadowRadius=Y.radius,z.shadowMapSize=Y.mapSize,i.directionalShadow[p]=z,i.directionalShadowMap[p]=V,i.directionalShadowMatrix[p]=P.shadow.matrix,y++}i.directional[p]=H,p++}else if(P.isSpotLight){const H=e.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(F).multiplyScalar(D),H.distance=L,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,i.spot[v]=H;const Y=P.shadow;if(P.map&&(i.spotLightMap[A]=P.map,A++,Y.updateMatrices(P),P.castShadow&&w++),i.spotLightMatrix[v]=Y.matrix,P.castShadow){const z=t.get(P);z.shadowIntensity=Y.intensity,z.shadowBias=Y.bias,z.shadowNormalBias=Y.normalBias,z.shadowRadius=Y.radius,z.shadowMapSize=Y.mapSize,i.spotShadow[v]=z,i.spotShadowMap[v]=V,M++}v++}else if(P.isRectAreaLight){const H=e.get(P);H.color.copy(F).multiplyScalar(D),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),i.rectArea[g]=H,g++}else if(P.isPointLight){const H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),H.distance=P.distance,H.decay=P.decay,P.castShadow){const Y=P.shadow,z=t.get(P);z.shadowIntensity=Y.intensity,z.shadowBias=Y.bias,z.shadowNormalBias=Y.normalBias,z.shadowRadius=Y.radius,z.shadowMapSize=Y.mapSize,z.shadowCameraNear=Y.camera.near,z.shadowCameraFar=Y.camera.far,i.pointShadow[m]=z,i.pointShadowMap[m]=V,i.pointShadowMatrix[m]=P.shadow.matrix,S++}i.point[m]=H,m++}else if(P.isHemisphereLight){const H=e.get(P);H.skyColor.copy(P.color).multiplyScalar(D),H.groundColor.copy(P.groundColor).multiplyScalar(D),i.hemi[f]=H,f++}}g>0&&(o.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const E=i.hash;(E.directionalLength!==p||E.pointLength!==m||E.spotLength!==v||E.rectAreaLength!==g||E.hemiLength!==f||E.numDirectionalShadows!==y||E.numPointShadows!==S||E.numSpotShadows!==M||E.numSpotMaps!==A||E.numLightProbes!==T)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=g,i.point.length=m,i.hemi.length=f,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=M+A-w,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=T,E.directionalLength=p,E.pointLength=m,E.spotLength=v,E.rectAreaLength=g,E.hemiLength=f,E.numDirectionalShadows=y,E.numPointShadows=S,E.numSpotShadows=M,E.numSpotMaps=A,E.numLightProbes=T,i.version=pg++)}function l(c,h){let u=0,d=0,p=0,m=0,v=0;const g=h.matrixWorldInverse;for(let f=0,y=c.length;f<y;f++){const S=c[f];if(S.isDirectionalLight){const M=i.directional[u];M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),u++}else if(S.isSpotLight){const M=i.spot[p];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),p++}else if(S.isRectAreaLight){const M=i.rectArea[m];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(g),a.identity(),n.copy(S.matrixWorld),n.premultiply(g),a.extractRotation(n),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),m++}else if(S.isPointLight){const M=i.point[d];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){const M=i.hemi[v];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(g),v++}}}return{setup:r,setupView:l,state:i}}function Sc(o){const e=new mg(o),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function n(h){t.push(h)}function a(h){i.push(h)}function r(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:r,setupLightsView:l,pushLight:n,pushShadow:a}}function gg(o){let e=new WeakMap;function t(s,n=0){const a=e.get(s);let r;return a===void 0?(r=new Sc(o),e.set(s,[r])):n>=a.length?(r=new Sc(o),a.push(r)):r=a[n],r}function i(){e=new WeakMap}return{get:t,dispose:i}}const vg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function yg(o,e,t){let i=new Or;const s=new ge,n=new ge,a=new ft,r=new Vd({depthPacking:Au}),l=new Gd,c={},h=t.maxTextureSize,u={[gi]:Gt,[Gt]:gi,[me]:me},d=new Ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:vg,fragmentShader:xg}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const m=new it;m.setAttribute("position",new gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new W(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cr;let f=this.type;this.render=function(w,T,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;const _=o.getRenderTarget(),b=o.getActiveCubeFace(),P=o.getActiveMipmapLevel(),F=o.state;F.setBlending(Vi),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const D=f!==Ci&&this.type===Ci,L=f===Ci&&this.type!==Ci;for(let V=0,H=w.length;V<H;V++){const Y=w[V],z=Y.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const ee=z.getFrameExtents();if(s.multiply(ee),n.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(n.x=Math.floor(h/ee.x),s.x=n.x*ee.x,z.mapSize.x=n.x),s.y>h&&(n.y=Math.floor(h/ee.y),s.y=n.y*ee.y,z.mapSize.y=n.y)),z.map===null||D===!0||L===!0){const Se=this.type!==Ci?{minFilter:ei,magFilter:ei}:{};z.map!==null&&z.map.dispose(),z.map=new mi(s.x,s.y,Se),z.map.texture.name=Y.name+".shadowMap",z.camera.updateProjectionMatrix()}o.setRenderTarget(z.map),o.clear();const de=z.getViewportCount();for(let Se=0;Se<de;Se++){const De=z.getViewport(Se);a.set(n.x*De.x,n.y*De.y,n.x*De.z,n.y*De.w),F.viewport(a),z.updateMatrices(Y,Se),i=z.getFrustum(),M(T,E,z.camera,Y,this.type)}z.isPointLightShadow!==!0&&this.type===Ci&&y(z,E),z.needsUpdate=!1}f=this.type,g.needsUpdate=!1,o.setRenderTarget(_,b,P)};function y(w,T){const E=e.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new mi(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,o.setRenderTarget(w.mapPass),o.clear(),o.renderBufferDirect(T,null,E,d,v,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,o.setRenderTarget(w.map),o.clear(),o.renderBufferDirect(T,null,E,p,v,null)}function S(w,T,E,_){let b=null;const P=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)b=P;else if(b=E.isPointLight===!0?l:r,o.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const F=b.uuid,D=T.uuid;let L=c[F];L===void 0&&(L={},c[F]=L);let V=L[D];V===void 0&&(V=b.clone(),L[D]=V,T.addEventListener("dispose",A)),b=V}if(b.visible=T.visible,b.wireframe=T.wireframe,_===Ci?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:u[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,E.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const F=o.properties.get(b);F.light=E}return b}function M(w,T,E,_,b){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===Ci)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);const D=e.update(w),L=w.material;if(Array.isArray(L)){const V=D.groups;for(let H=0,Y=V.length;H<Y;H++){const z=V[H],ee=L[z.materialIndex];if(ee&&ee.visible){const de=S(w,ee,_,b);w.onBeforeShadow(o,w,T,E,D,de,z),o.renderBufferDirect(E,null,D,de,w,z),w.onAfterShadow(o,w,T,E,D,de,z)}}}else if(L.visible){const V=S(w,L,_,b);w.onBeforeShadow(o,w,T,E,D,V,null),o.renderBufferDirect(E,null,D,V,w,null),w.onAfterShadow(o,w,T,E,D,V,null)}}const F=w.children;for(let D=0,L=F.length;D<L;D++)M(F[D],T,E,_,b)}function A(w){w.target.removeEventListener("dispose",A);for(const E in c){const _=c[E],b=w.target.uuid;b in _&&(_[b].dispose(),delete _[b])}}}const Sg={[Ro]:Po,[ko]:Io,[Do]:Bo,[Os]:Lo,[Po]:Ro,[Io]:ko,[Bo]:Do,[Lo]:Os};function Mg(o,e){function t(){let B=!1;const ae=new ft;let G=null;const Z=new ft(0,0,0,0);return{setMask:function(ce){G!==ce&&!B&&(o.colorMask(ce,ce,ce,ce),G=ce)},setLocked:function(ce){B=ce},setClear:function(ce,he,Ne,st,yt){yt===!0&&(ce*=st,he*=st,Ne*=st),ae.set(ce,he,Ne,st),Z.equals(ae)===!1&&(o.clearColor(ce,he,Ne,st),Z.copy(ae))},reset:function(){B=!1,G=null,Z.set(-1,0,0,0)}}}function i(){let B=!1,ae=!1,G=null,Z=null,ce=null;return{setReversed:function(he){if(ae!==he){const Ne=e.get("EXT_clip_control");ae?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT);const st=ce;ce=null,this.setClear(st)}ae=he},getReversed:function(){return ae},setTest:function(he){he?ue(o.DEPTH_TEST):Re(o.DEPTH_TEST)},setMask:function(he){G!==he&&!B&&(o.depthMask(he),G=he)},setFunc:function(he){if(ae&&(he=Sg[he]),Z!==he){switch(he){case Ro:o.depthFunc(o.NEVER);break;case Po:o.depthFunc(o.ALWAYS);break;case ko:o.depthFunc(o.LESS);break;case Os:o.depthFunc(o.LEQUAL);break;case Do:o.depthFunc(o.EQUAL);break;case Lo:o.depthFunc(o.GEQUAL);break;case Io:o.depthFunc(o.GREATER);break;case Bo:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Z=he}},setLocked:function(he){B=he},setClear:function(he){ce!==he&&(ae&&(he=1-he),o.clearDepth(he),ce=he)},reset:function(){B=!1,G=null,Z=null,ce=null,ae=!1}}}function s(){let B=!1,ae=null,G=null,Z=null,ce=null,he=null,Ne=null,st=null,yt=null;return{setTest:function(nt){B||(nt?ue(o.STENCIL_TEST):Re(o.STENCIL_TEST))},setMask:function(nt){ae!==nt&&!B&&(o.stencilMask(nt),ae=nt)},setFunc:function(nt,Nt,Ht){(G!==nt||Z!==Nt||ce!==Ht)&&(o.stencilFunc(nt,Nt,Ht),G=nt,Z=Nt,ce=Ht)},setOp:function(nt,Nt,Ht){(he!==nt||Ne!==Nt||st!==Ht)&&(o.stencilOp(nt,Nt,Ht),he=nt,Ne=Nt,st=Ht)},setLocked:function(nt){B=nt},setClear:function(nt){yt!==nt&&(o.clearStencil(nt),yt=nt)},reset:function(){B=!1,ae=null,G=null,Z=null,ce=null,he=null,Ne=null,st=null,yt=null}}}const n=new t,a=new i,r=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,p=[],m=null,v=!1,g=null,f=null,y=null,S=null,M=null,A=null,w=null,T=new xe(0,0,0),E=0,_=!1,b=null,P=null,F=null,D=null,L=null;const V=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,Y=0;const z=o.getParameter(o.VERSION);z.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(z)[1]),H=Y>=1):z.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),H=Y>=2);let ee=null,de={};const Se=o.getParameter(o.SCISSOR_BOX),De=o.getParameter(o.VIEWPORT),He=new ft().fromArray(Se),J=new ft().fromArray(De);function se(B,ae,G,Z){const ce=new Uint8Array(4),he=o.createTexture();o.bindTexture(B,he),o.texParameteri(B,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(B,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Ne=0;Ne<G;Ne++)B===o.TEXTURE_3D||B===o.TEXTURE_2D_ARRAY?o.texImage3D(ae,0,o.RGBA,1,1,Z,0,o.RGBA,o.UNSIGNED_BYTE,ce):o.texImage2D(ae+Ne,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,ce);return he}const be={};be[o.TEXTURE_2D]=se(o.TEXTURE_2D,o.TEXTURE_2D,1),be[o.TEXTURE_CUBE_MAP]=se(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[o.TEXTURE_2D_ARRAY]=se(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),be[o.TEXTURE_3D]=se(o.TEXTURE_3D,o.TEXTURE_3D,1,1),n.setClear(0,0,0,1),a.setClear(1),r.setClear(0),ue(o.DEPTH_TEST),a.setFunc(Os),Qe(!1),Ze(cl),ue(o.CULL_FACE),I(Vi);function ue(B){h[B]!==!0&&(o.enable(B),h[B]=!0)}function Re(B){h[B]!==!1&&(o.disable(B),h[B]=!1)}function Ie(B,ae){return u[B]!==ae?(o.bindFramebuffer(B,ae),u[B]=ae,B===o.DRAW_FRAMEBUFFER&&(u[o.FRAMEBUFFER]=ae),B===o.FRAMEBUFFER&&(u[o.DRAW_FRAMEBUFFER]=ae),!0):!1}function Ve(B,ae){let G=p,Z=!1;if(B){G=d.get(ae),G===void 0&&(G=[],d.set(ae,G));const ce=B.textures;if(G.length!==ce.length||G[0]!==o.COLOR_ATTACHMENT0){for(let he=0,Ne=ce.length;he<Ne;he++)G[he]=o.COLOR_ATTACHMENT0+he;G.length=ce.length,Z=!0}}else G[0]!==o.BACK&&(G[0]=o.BACK,Z=!0);Z&&o.drawBuffers(G)}function ke(B){return m!==B?(o.useProgram(B),m=B,!0):!1}const Ke={[ss]:o.FUNC_ADD,[Jh]:o.FUNC_SUBTRACT,[Qh]:o.FUNC_REVERSE_SUBTRACT};Ke[eu]=o.MIN,Ke[tu]=o.MAX;const ht={[iu]:o.ZERO,[su]:o.ONE,[nu]:o.SRC_COLOR,[Co]:o.SRC_ALPHA,[hu]:o.SRC_ALPHA_SATURATE,[lu]:o.DST_COLOR,[ou]:o.DST_ALPHA,[au]:o.ONE_MINUS_SRC_COLOR,[Eo]:o.ONE_MINUS_SRC_ALPHA,[cu]:o.ONE_MINUS_DST_COLOR,[ru]:o.ONE_MINUS_DST_ALPHA,[uu]:o.CONSTANT_COLOR,[du]:o.ONE_MINUS_CONSTANT_COLOR,[pu]:o.CONSTANT_ALPHA,[fu]:o.ONE_MINUS_CONSTANT_ALPHA};function I(B,ae,G,Z,ce,he,Ne,st,yt,nt){if(B===Vi){v===!0&&(Re(o.BLEND),v=!1);return}if(v===!1&&(ue(o.BLEND),v=!0),B!==Zh){if(B!==g||nt!==_){if((f!==ss||M!==ss)&&(o.blendEquation(o.FUNC_ADD),f=ss,M=ss),nt)switch(B){case Ft:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case ve:o.blendFunc(o.ONE,o.ONE);break;case hl:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case ul:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Ft:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case ve:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case hl:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case ul:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}y=null,S=null,A=null,w=null,T.set(0,0,0),E=0,g=B,_=nt}return}ce=ce||ae,he=he||G,Ne=Ne||Z,(ae!==f||ce!==M)&&(o.blendEquationSeparate(Ke[ae],Ke[ce]),f=ae,M=ce),(G!==y||Z!==S||he!==A||Ne!==w)&&(o.blendFuncSeparate(ht[G],ht[Z],ht[he],ht[Ne]),y=G,S=Z,A=he,w=Ne),(st.equals(T)===!1||yt!==E)&&(o.blendColor(st.r,st.g,st.b,yt),T.copy(st),E=yt),g=B,_=!1}function wt(B,ae){B.side===me?Re(o.CULL_FACE):ue(o.CULL_FACE);let G=B.side===Gt;ae&&(G=!G),Qe(G),B.blending===Ft&&B.transparent===!1?I(Vi):I(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),n.setMask(B.colorWrite);const Z=B.stencilWrite;r.setTest(Z),Z&&(r.setMask(B.stencilWriteMask),r.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),r.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),dt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ue(o.SAMPLE_ALPHA_TO_COVERAGE):Re(o.SAMPLE_ALPHA_TO_COVERAGE)}function Qe(B){b!==B&&(B?o.frontFace(o.CW):o.frontFace(o.CCW),b=B)}function Ze(B){B!==jh?(ue(o.CULL_FACE),B!==P&&(B===cl?o.cullFace(o.BACK):B===$h?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Re(o.CULL_FACE),P=B}function Be(B){B!==F&&(H&&o.lineWidth(B),F=B)}function dt(B,ae,G){B?(ue(o.POLYGON_OFFSET_FILL),(D!==ae||L!==G)&&(o.polygonOffset(ae,G),D=ae,L=G)):Re(o.POLYGON_OFFSET_FILL)}function Fe(B){B?ue(o.SCISSOR_TEST):Re(o.SCISSOR_TEST)}function k(B){B===void 0&&(B=o.TEXTURE0+V-1),ee!==B&&(o.activeTexture(B),ee=B)}function C(B,ae,G){G===void 0&&(ee===null?G=o.TEXTURE0+V-1:G=ee);let Z=de[G];Z===void 0&&(Z={type:void 0,texture:void 0},de[G]=Z),(Z.type!==B||Z.texture!==ae)&&(ee!==G&&(o.activeTexture(G),ee=G),o.bindTexture(B,ae||be[B]),Z.type=B,Z.texture=ae)}function X(){const B=de[ee];B!==void 0&&B.type!==void 0&&(o.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function te(){try{o.compressedTexImage2D.apply(o,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ne(){try{o.compressedTexImage3D.apply(o,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Q(){try{o.texSubImage2D.apply(o,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Le(){try{o.texSubImage3D.apply(o,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Me(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ae(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function et(){try{o.texStorage2D.apply(o,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function re(){try{o.texStorage3D.apply(o,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Te(){try{o.texImage2D.apply(o,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function q(){try{o.texImage3D.apply(o,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function j(B){He.equals(B)===!1&&(o.scissor(B.x,B.y,B.z,B.w),He.copy(B))}function ie(B){J.equals(B)===!1&&(o.viewport(B.x,B.y,B.z,B.w),J.copy(B))}function le(B,ae){let G=c.get(ae);G===void 0&&(G=new WeakMap,c.set(ae,G));let Z=G.get(B);Z===void 0&&(Z=o.getUniformBlockIndex(ae,B.name),G.set(B,Z))}function fe(B,ae){const Z=c.get(ae).get(B);l.get(ae)!==Z&&(o.uniformBlockBinding(ae,Z,B.__bindingPointIndex),l.set(ae,Z))}function Ce(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),a.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),h={},ee=null,de={},u={},d=new WeakMap,p=[],m=null,v=!1,g=null,f=null,y=null,S=null,M=null,A=null,w=null,T=new xe(0,0,0),E=0,_=!1,b=null,P=null,F=null,D=null,L=null,He.set(0,0,o.canvas.width,o.canvas.height),J.set(0,0,o.canvas.width,o.canvas.height),n.reset(),a.reset(),r.reset()}return{buffers:{color:n,depth:a,stencil:r},enable:ue,disable:Re,bindFramebuffer:Ie,drawBuffers:Ve,useProgram:ke,setBlending:I,setMaterial:wt,setFlipSided:Qe,setCullFace:Ze,setLineWidth:Be,setPolygonOffset:dt,setScissorTest:Fe,activeTexture:k,bindTexture:C,unbindTexture:X,compressedTexImage2D:te,compressedTexImage3D:ne,texImage2D:Te,texImage3D:q,updateUBOMapping:le,uniformBlockBinding:fe,texStorage2D:et,texStorage3D:re,texSubImage2D:Q,texSubImage3D:Le,compressedTexSubImage2D:Me,compressedTexSubImage3D:Ae,scissor:j,viewport:ie,reset:Ce}}function bg(o,e,t,i,s,n,a){const r=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(k,C){return p?new OffscreenCanvas(k,C):Aa("canvas")}function v(k,C,X){let te=1;const ne=Fe(k);if((ne.width>X||ne.height>X)&&(te=X/Math.max(ne.width,ne.height)),te<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){const Q=Math.floor(te*ne.width),Le=Math.floor(te*ne.height);u===void 0&&(u=m(Q,Le));const Me=C?m(Q,Le):u;return Me.width=Q,Me.height=Le,Me.getContext("2d").drawImage(k,0,0,Q,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+Q+"x"+Le+")."),Me}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),k;return k}function g(k){return k.generateMipmaps}function f(k){o.generateMipmap(k)}function y(k){return k.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?o.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function S(k,C,X,te,ne=!1){if(k!==null){if(o[k]!==void 0)return o[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let Q=C;if(C===o.RED&&(X===o.FLOAT&&(Q=o.R32F),X===o.HALF_FLOAT&&(Q=o.R16F),X===o.UNSIGNED_BYTE&&(Q=o.R8)),C===o.RED_INTEGER&&(X===o.UNSIGNED_BYTE&&(Q=o.R8UI),X===o.UNSIGNED_SHORT&&(Q=o.R16UI),X===o.UNSIGNED_INT&&(Q=o.R32UI),X===o.BYTE&&(Q=o.R8I),X===o.SHORT&&(Q=o.R16I),X===o.INT&&(Q=o.R32I)),C===o.RG&&(X===o.FLOAT&&(Q=o.RG32F),X===o.HALF_FLOAT&&(Q=o.RG16F),X===o.UNSIGNED_BYTE&&(Q=o.RG8)),C===o.RG_INTEGER&&(X===o.UNSIGNED_BYTE&&(Q=o.RG8UI),X===o.UNSIGNED_SHORT&&(Q=o.RG16UI),X===o.UNSIGNED_INT&&(Q=o.RG32UI),X===o.BYTE&&(Q=o.RG8I),X===o.SHORT&&(Q=o.RG16I),X===o.INT&&(Q=o.RG32I)),C===o.RGB_INTEGER&&(X===o.UNSIGNED_BYTE&&(Q=o.RGB8UI),X===o.UNSIGNED_SHORT&&(Q=o.RGB16UI),X===o.UNSIGNED_INT&&(Q=o.RGB32UI),X===o.BYTE&&(Q=o.RGB8I),X===o.SHORT&&(Q=o.RGB16I),X===o.INT&&(Q=o.RGB32I)),C===o.RGBA_INTEGER&&(X===o.UNSIGNED_BYTE&&(Q=o.RGBA8UI),X===o.UNSIGNED_SHORT&&(Q=o.RGBA16UI),X===o.UNSIGNED_INT&&(Q=o.RGBA32UI),X===o.BYTE&&(Q=o.RGBA8I),X===o.SHORT&&(Q=o.RGBA16I),X===o.INT&&(Q=o.RGBA32I)),C===o.RGB&&X===o.UNSIGNED_INT_5_9_9_9_REV&&(Q=o.RGB9_E5),C===o.RGBA){const Le=ne?wa:rt.getTransfer(te);X===o.FLOAT&&(Q=o.RGBA32F),X===o.HALF_FLOAT&&(Q=o.RGBA16F),X===o.UNSIGNED_BYTE&&(Q=Le===pt?o.SRGB8_ALPHA8:o.RGBA8),X===o.UNSIGNED_SHORT_4_4_4_4&&(Q=o.RGBA4),X===o.UNSIGNED_SHORT_5_5_5_1&&(Q=o.RGB5_A1)}return(Q===o.R16F||Q===o.R32F||Q===o.RG16F||Q===o.RG32F||Q===o.RGBA16F||Q===o.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function M(k,C){let X;return k?C===null||C===rs||C===Gs?X=o.DEPTH24_STENCIL8:C===fi?X=o.DEPTH32F_STENCIL8:C===bn&&(X=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===rs||C===Gs?X=o.DEPTH_COMPONENT24:C===fi?X=o.DEPTH_COMPONENT32F:C===bn&&(X=o.DEPTH_COMPONENT16),X}function A(k,C){return g(k)===!0||k.isFramebufferTexture&&k.minFilter!==ei&&k.minFilter!==Yt?Math.log2(Math.max(C.width,C.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?C.mipmaps.length:1}function w(k){const C=k.target;C.removeEventListener("dispose",w),E(C),C.isVideoTexture&&h.delete(C)}function T(k){const C=k.target;C.removeEventListener("dispose",T),b(C)}function E(k){const C=i.get(k);if(C.__webglInit===void 0)return;const X=k.source,te=d.get(X);if(te){const ne=te[C.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&_(k),Object.keys(te).length===0&&d.delete(X)}i.remove(k)}function _(k){const C=i.get(k);o.deleteTexture(C.__webglTexture);const X=k.source,te=d.get(X);delete te[C.__cacheKey],a.memory.textures--}function b(k){const C=i.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),i.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(C.__webglFramebuffer[te]))for(let ne=0;ne<C.__webglFramebuffer[te].length;ne++)o.deleteFramebuffer(C.__webglFramebuffer[te][ne]);else o.deleteFramebuffer(C.__webglFramebuffer[te]);C.__webglDepthbuffer&&o.deleteRenderbuffer(C.__webglDepthbuffer[te])}else{if(Array.isArray(C.__webglFramebuffer))for(let te=0;te<C.__webglFramebuffer.length;te++)o.deleteFramebuffer(C.__webglFramebuffer[te]);else o.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&o.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&o.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let te=0;te<C.__webglColorRenderbuffer.length;te++)C.__webglColorRenderbuffer[te]&&o.deleteRenderbuffer(C.__webglColorRenderbuffer[te]);C.__webglDepthRenderbuffer&&o.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const X=k.textures;for(let te=0,ne=X.length;te<ne;te++){const Q=i.get(X[te]);Q.__webglTexture&&(o.deleteTexture(Q.__webglTexture),a.memory.textures--),i.remove(X[te])}i.remove(k)}let P=0;function F(){P=0}function D(){const k=P;return k>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+s.maxTextures),P+=1,k}function L(k){const C=[];return C.push(k.wrapS),C.push(k.wrapT),C.push(k.wrapR||0),C.push(k.magFilter),C.push(k.minFilter),C.push(k.anisotropy),C.push(k.internalFormat),C.push(k.format),C.push(k.type),C.push(k.generateMipmaps),C.push(k.premultiplyAlpha),C.push(k.flipY),C.push(k.unpackAlignment),C.push(k.colorSpace),C.join()}function V(k,C){const X=i.get(k);if(k.isVideoTexture&&Be(k),k.isRenderTargetTexture===!1&&k.version>0&&X.__version!==k.version){const te=k.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(X,k,C);return}}t.bindTexture(o.TEXTURE_2D,X.__webglTexture,o.TEXTURE0+C)}function H(k,C){const X=i.get(k);if(k.version>0&&X.__version!==k.version){J(X,k,C);return}t.bindTexture(o.TEXTURE_2D_ARRAY,X.__webglTexture,o.TEXTURE0+C)}function Y(k,C){const X=i.get(k);if(k.version>0&&X.__version!==k.version){J(X,k,C);return}t.bindTexture(o.TEXTURE_3D,X.__webglTexture,o.TEXTURE0+C)}function z(k,C){const X=i.get(k);if(k.version>0&&X.__version!==k.version){se(X,k,C);return}t.bindTexture(o.TEXTURE_CUBE_MAP,X.__webglTexture,o.TEXTURE0+C)}const ee={[Mn]:o.REPEAT,[as]:o.CLAMP_TO_EDGE,[No]:o.MIRRORED_REPEAT},de={[ei]:o.NEAREST,[wu]:o.NEAREST_MIPMAP_NEAREST,[Pn]:o.NEAREST_MIPMAP_LINEAR,[Yt]:o.LINEAR,[Oa]:o.LINEAR_MIPMAP_NEAREST,[os]:o.LINEAR_MIPMAP_LINEAR},Se={[Eu]:o.NEVER,[Iu]:o.ALWAYS,[Ru]:o.LESS,[nh]:o.LEQUAL,[Pu]:o.EQUAL,[Lu]:o.GEQUAL,[ku]:o.GREATER,[Du]:o.NOTEQUAL};function De(k,C){if(C.type===fi&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Yt||C.magFilter===Oa||C.magFilter===Pn||C.magFilter===os||C.minFilter===Yt||C.minFilter===Oa||C.minFilter===Pn||C.minFilter===os)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(k,o.TEXTURE_WRAP_S,ee[C.wrapS]),o.texParameteri(k,o.TEXTURE_WRAP_T,ee[C.wrapT]),(k===o.TEXTURE_3D||k===o.TEXTURE_2D_ARRAY)&&o.texParameteri(k,o.TEXTURE_WRAP_R,ee[C.wrapR]),o.texParameteri(k,o.TEXTURE_MAG_FILTER,de[C.magFilter]),o.texParameteri(k,o.TEXTURE_MIN_FILTER,de[C.minFilter]),C.compareFunction&&(o.texParameteri(k,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(k,o.TEXTURE_COMPARE_FUNC,Se[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===ei||C.minFilter!==Pn&&C.minFilter!==os||C.type===fi&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");o.texParameterf(k,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function He(k,C){let X=!1;k.__webglInit===void 0&&(k.__webglInit=!0,C.addEventListener("dispose",w));const te=C.source;let ne=d.get(te);ne===void 0&&(ne={},d.set(te,ne));const Q=L(C);if(Q!==k.__cacheKey){ne[Q]===void 0&&(ne[Q]={texture:o.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ne[Q].usedTimes++;const Le=ne[k.__cacheKey];Le!==void 0&&(ne[k.__cacheKey].usedTimes--,Le.usedTimes===0&&_(C)),k.__cacheKey=Q,k.__webglTexture=ne[Q].texture}return X}function J(k,C,X){let te=o.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(te=o.TEXTURE_2D_ARRAY),C.isData3DTexture&&(te=o.TEXTURE_3D);const ne=He(k,C),Q=C.source;t.bindTexture(te,k.__webglTexture,o.TEXTURE0+X);const Le=i.get(Q);if(Q.version!==Le.__version||ne===!0){t.activeTexture(o.TEXTURE0+X);const Me=rt.getPrimaries(rt.workingColorSpace),Ae=C.colorSpace===zi?null:rt.getPrimaries(C.colorSpace),et=C.colorSpace===zi||Me===Ae?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,C.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,C.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let re=v(C.image,!1,s.maxTextureSize);re=dt(C,re);const Te=n.convert(C.format,C.colorSpace),q=n.convert(C.type);let j=S(C.internalFormat,Te,q,C.colorSpace,C.isVideoTexture);De(te,C);let ie;const le=C.mipmaps,fe=C.isVideoTexture!==!0,Ce=Le.__version===void 0||ne===!0,B=Q.dataReady,ae=A(C,re);if(C.isDepthTexture)j=M(C.format===Hs,C.type),Ce&&(fe?t.texStorage2D(o.TEXTURE_2D,1,j,re.width,re.height):t.texImage2D(o.TEXTURE_2D,0,j,re.width,re.height,0,Te,q,null));else if(C.isDataTexture)if(le.length>0){fe&&Ce&&t.texStorage2D(o.TEXTURE_2D,ae,j,le[0].width,le[0].height);for(let G=0,Z=le.length;G<Z;G++)ie=le[G],fe?B&&t.texSubImage2D(o.TEXTURE_2D,G,0,0,ie.width,ie.height,Te,q,ie.data):t.texImage2D(o.TEXTURE_2D,G,j,ie.width,ie.height,0,Te,q,ie.data);C.generateMipmaps=!1}else fe?(Ce&&t.texStorage2D(o.TEXTURE_2D,ae,j,re.width,re.height),B&&t.texSubImage2D(o.TEXTURE_2D,0,0,0,re.width,re.height,Te,q,re.data)):t.texImage2D(o.TEXTURE_2D,0,j,re.width,re.height,0,Te,q,re.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){fe&&Ce&&t.texStorage3D(o.TEXTURE_2D_ARRAY,ae,j,le[0].width,le[0].height,re.depth);for(let G=0,Z=le.length;G<Z;G++)if(ie=le[G],C.format!==Qt)if(Te!==null)if(fe){if(B)if(C.layerUpdates.size>0){const ce=$l(ie.width,ie.height,C.format,C.type);for(const he of C.layerUpdates){const Ne=ie.data.subarray(he*ce/ie.data.BYTES_PER_ELEMENT,(he+1)*ce/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,G,0,0,he,ie.width,ie.height,1,Te,Ne)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,G,0,0,0,ie.width,ie.height,re.depth,Te,ie.data)}else t.compressedTexImage3D(o.TEXTURE_2D_ARRAY,G,j,ie.width,ie.height,re.depth,0,ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?B&&t.texSubImage3D(o.TEXTURE_2D_ARRAY,G,0,0,0,ie.width,ie.height,re.depth,Te,q,ie.data):t.texImage3D(o.TEXTURE_2D_ARRAY,G,j,ie.width,ie.height,re.depth,0,Te,q,ie.data)}else{fe&&Ce&&t.texStorage2D(o.TEXTURE_2D,ae,j,le[0].width,le[0].height);for(let G=0,Z=le.length;G<Z;G++)ie=le[G],C.format!==Qt?Te!==null?fe?B&&t.compressedTexSubImage2D(o.TEXTURE_2D,G,0,0,ie.width,ie.height,Te,ie.data):t.compressedTexImage2D(o.TEXTURE_2D,G,j,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?B&&t.texSubImage2D(o.TEXTURE_2D,G,0,0,ie.width,ie.height,Te,q,ie.data):t.texImage2D(o.TEXTURE_2D,G,j,ie.width,ie.height,0,Te,q,ie.data)}else if(C.isDataArrayTexture)if(fe){if(Ce&&t.texStorage3D(o.TEXTURE_2D_ARRAY,ae,j,re.width,re.height,re.depth),B)if(C.layerUpdates.size>0){const G=$l(re.width,re.height,C.format,C.type);for(const Z of C.layerUpdates){const ce=re.data.subarray(Z*G/re.data.BYTES_PER_ELEMENT,(Z+1)*G/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Z,re.width,re.height,1,Te,q,ce)}C.clearLayerUpdates()}else t.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Te,q,re.data)}else t.texImage3D(o.TEXTURE_2D_ARRAY,0,j,re.width,re.height,re.depth,0,Te,q,re.data);else if(C.isData3DTexture)fe?(Ce&&t.texStorage3D(o.TEXTURE_3D,ae,j,re.width,re.height,re.depth),B&&t.texSubImage3D(o.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Te,q,re.data)):t.texImage3D(o.TEXTURE_3D,0,j,re.width,re.height,re.depth,0,Te,q,re.data);else if(C.isFramebufferTexture){if(Ce)if(fe)t.texStorage2D(o.TEXTURE_2D,ae,j,re.width,re.height);else{let G=re.width,Z=re.height;for(let ce=0;ce<ae;ce++)t.texImage2D(o.TEXTURE_2D,ce,j,G,Z,0,Te,q,null),G>>=1,Z>>=1}}else if(le.length>0){if(fe&&Ce){const G=Fe(le[0]);t.texStorage2D(o.TEXTURE_2D,ae,j,G.width,G.height)}for(let G=0,Z=le.length;G<Z;G++)ie=le[G],fe?B&&t.texSubImage2D(o.TEXTURE_2D,G,0,0,Te,q,ie):t.texImage2D(o.TEXTURE_2D,G,j,Te,q,ie);C.generateMipmaps=!1}else if(fe){if(Ce){const G=Fe(re);t.texStorage2D(o.TEXTURE_2D,ae,j,G.width,G.height)}B&&t.texSubImage2D(o.TEXTURE_2D,0,0,0,Te,q,re)}else t.texImage2D(o.TEXTURE_2D,0,j,Te,q,re);g(C)&&f(te),Le.__version=Q.version,C.onUpdate&&C.onUpdate(C)}k.__version=C.version}function se(k,C,X){if(C.image.length!==6)return;const te=He(k,C),ne=C.source;t.bindTexture(o.TEXTURE_CUBE_MAP,k.__webglTexture,o.TEXTURE0+X);const Q=i.get(ne);if(ne.version!==Q.__version||te===!0){t.activeTexture(o.TEXTURE0+X);const Le=rt.getPrimaries(rt.workingColorSpace),Me=C.colorSpace===zi?null:rt.getPrimaries(C.colorSpace),Ae=C.colorSpace===zi||Le===Me?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,C.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,C.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);const et=C.isCompressedTexture||C.image[0].isCompressedTexture,re=C.image[0]&&C.image[0].isDataTexture,Te=[];for(let Z=0;Z<6;Z++)!et&&!re?Te[Z]=v(C.image[Z],!0,s.maxCubemapSize):Te[Z]=re?C.image[Z].image:C.image[Z],Te[Z]=dt(C,Te[Z]);const q=Te[0],j=n.convert(C.format,C.colorSpace),ie=n.convert(C.type),le=S(C.internalFormat,j,ie,C.colorSpace),fe=C.isVideoTexture!==!0,Ce=Q.__version===void 0||te===!0,B=ne.dataReady;let ae=A(C,q);De(o.TEXTURE_CUBE_MAP,C);let G;if(et){fe&&Ce&&t.texStorage2D(o.TEXTURE_CUBE_MAP,ae,le,q.width,q.height);for(let Z=0;Z<6;Z++){G=Te[Z].mipmaps;for(let ce=0;ce<G.length;ce++){const he=G[ce];C.format!==Qt?j!==null?fe?B&&t.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ce,0,0,he.width,he.height,j,he.data):t.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ce,le,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?B&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ce,0,0,he.width,he.height,j,ie,he.data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ce,le,he.width,he.height,0,j,ie,he.data)}}}else{if(G=C.mipmaps,fe&&Ce){G.length>0&&ae++;const Z=Fe(Te[0]);t.texStorage2D(o.TEXTURE_CUBE_MAP,ae,le,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(re){fe?B&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Te[Z].width,Te[Z].height,j,ie,Te[Z].data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,le,Te[Z].width,Te[Z].height,0,j,ie,Te[Z].data);for(let ce=0;ce<G.length;ce++){const Ne=G[ce].image[Z].image;fe?B&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ce+1,0,0,Ne.width,Ne.height,j,ie,Ne.data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ce+1,le,Ne.width,Ne.height,0,j,ie,Ne.data)}}else{fe?B&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,j,ie,Te[Z]):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,le,j,ie,Te[Z]);for(let ce=0;ce<G.length;ce++){const he=G[ce];fe?B&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ce+1,0,0,j,ie,he.image[Z]):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ce+1,le,j,ie,he.image[Z])}}}g(C)&&f(o.TEXTURE_CUBE_MAP),Q.__version=ne.version,C.onUpdate&&C.onUpdate(C)}k.__version=C.version}function be(k,C,X,te,ne,Q){const Le=n.convert(X.format,X.colorSpace),Me=n.convert(X.type),Ae=S(X.internalFormat,Le,Me,X.colorSpace),et=i.get(C),re=i.get(X);if(re.__renderTarget=C,!et.__hasExternalTextures){const Te=Math.max(1,C.width>>Q),q=Math.max(1,C.height>>Q);ne===o.TEXTURE_3D||ne===o.TEXTURE_2D_ARRAY?t.texImage3D(ne,Q,Ae,Te,q,C.depth,0,Le,Me,null):t.texImage2D(ne,Q,Ae,Te,q,0,Le,Me,null)}t.bindFramebuffer(o.FRAMEBUFFER,k),Ze(C)?r.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,te,ne,re.__webglTexture,0,Qe(C)):(ne===o.TEXTURE_2D||ne>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,te,ne,re.__webglTexture,Q),t.bindFramebuffer(o.FRAMEBUFFER,null)}function ue(k,C,X){if(o.bindRenderbuffer(o.RENDERBUFFER,k),C.depthBuffer){const te=C.depthTexture,ne=te&&te.isDepthTexture?te.type:null,Q=M(C.stencilBuffer,ne),Le=C.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Me=Qe(C);Ze(C)?r.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Me,Q,C.width,C.height):X?o.renderbufferStorageMultisample(o.RENDERBUFFER,Me,Q,C.width,C.height):o.renderbufferStorage(o.RENDERBUFFER,Q,C.width,C.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Le,o.RENDERBUFFER,k)}else{const te=C.textures;for(let ne=0;ne<te.length;ne++){const Q=te[ne],Le=n.convert(Q.format,Q.colorSpace),Me=n.convert(Q.type),Ae=S(Q.internalFormat,Le,Me,Q.colorSpace),et=Qe(C);X&&Ze(C)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,et,Ae,C.width,C.height):Ze(C)?r.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,et,Ae,C.width,C.height):o.renderbufferStorage(o.RENDERBUFFER,Ae,C.width,C.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Re(k,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(o.FRAMEBUFFER,k),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const te=i.get(C.depthTexture);te.__renderTarget=C,(!te.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),V(C.depthTexture,0);const ne=te.__webglTexture,Q=Qe(C);if(C.depthTexture.format===Bs)Ze(C)?r.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,ne,0,Q):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,ne,0);else if(C.depthTexture.format===Hs)Ze(C)?r.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,ne,0,Q):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function Ie(k){const C=i.get(k),X=k.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==k.depthTexture){const te=k.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),te){const ne=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,te.removeEventListener("dispose",ne)};te.addEventListener("dispose",ne),C.__depthDisposeCallback=ne}C.__boundDepthTexture=te}if(k.depthTexture&&!C.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Re(C.__webglFramebuffer,k)}else if(X){C.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(o.FRAMEBUFFER,C.__webglFramebuffer[te]),C.__webglDepthbuffer[te]===void 0)C.__webglDepthbuffer[te]=o.createRenderbuffer(),ue(C.__webglDepthbuffer[te],k,!1);else{const ne=k.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Q=C.__webglDepthbuffer[te];o.bindRenderbuffer(o.RENDERBUFFER,Q),o.framebufferRenderbuffer(o.FRAMEBUFFER,ne,o.RENDERBUFFER,Q)}}else if(t.bindFramebuffer(o.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=o.createRenderbuffer(),ue(C.__webglDepthbuffer,k,!1);else{const te=k.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ne=C.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,ne),o.framebufferRenderbuffer(o.FRAMEBUFFER,te,o.RENDERBUFFER,ne)}t.bindFramebuffer(o.FRAMEBUFFER,null)}function Ve(k,C,X){const te=i.get(k);C!==void 0&&be(te.__webglFramebuffer,k,k.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),X!==void 0&&Ie(k)}function ke(k){const C=k.texture,X=i.get(k),te=i.get(C);k.addEventListener("dispose",T);const ne=k.textures,Q=k.isWebGLCubeRenderTarget===!0,Le=ne.length>1;if(Le||(te.__webglTexture===void 0&&(te.__webglTexture=o.createTexture()),te.__version=C.version,a.memory.textures++),Q){X.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(C.mipmaps&&C.mipmaps.length>0){X.__webglFramebuffer[Me]=[];for(let Ae=0;Ae<C.mipmaps.length;Ae++)X.__webglFramebuffer[Me][Ae]=o.createFramebuffer()}else X.__webglFramebuffer[Me]=o.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){X.__webglFramebuffer=[];for(let Me=0;Me<C.mipmaps.length;Me++)X.__webglFramebuffer[Me]=o.createFramebuffer()}else X.__webglFramebuffer=o.createFramebuffer();if(Le)for(let Me=0,Ae=ne.length;Me<Ae;Me++){const et=i.get(ne[Me]);et.__webglTexture===void 0&&(et.__webglTexture=o.createTexture(),a.memory.textures++)}if(k.samples>0&&Ze(k)===!1){X.__webglMultisampledFramebuffer=o.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(o.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Me=0;Me<ne.length;Me++){const Ae=ne[Me];X.__webglColorRenderbuffer[Me]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,X.__webglColorRenderbuffer[Me]);const et=n.convert(Ae.format,Ae.colorSpace),re=n.convert(Ae.type),Te=S(Ae.internalFormat,et,re,Ae.colorSpace,k.isXRRenderTarget===!0),q=Qe(k);o.renderbufferStorageMultisample(o.RENDERBUFFER,q,Te,k.width,k.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Me,o.RENDERBUFFER,X.__webglColorRenderbuffer[Me])}o.bindRenderbuffer(o.RENDERBUFFER,null),k.depthBuffer&&(X.__webglDepthRenderbuffer=o.createRenderbuffer(),ue(X.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Q){t.bindTexture(o.TEXTURE_CUBE_MAP,te.__webglTexture),De(o.TEXTURE_CUBE_MAP,C);for(let Me=0;Me<6;Me++)if(C.mipmaps&&C.mipmaps.length>0)for(let Ae=0;Ae<C.mipmaps.length;Ae++)be(X.__webglFramebuffer[Me][Ae],k,C,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ae);else be(X.__webglFramebuffer[Me],k,C,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);g(C)&&f(o.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let Me=0,Ae=ne.length;Me<Ae;Me++){const et=ne[Me],re=i.get(et);t.bindTexture(o.TEXTURE_2D,re.__webglTexture),De(o.TEXTURE_2D,et),be(X.__webglFramebuffer,k,et,o.COLOR_ATTACHMENT0+Me,o.TEXTURE_2D,0),g(et)&&f(o.TEXTURE_2D)}t.unbindTexture()}else{let Me=o.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(Me=k.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),t.bindTexture(Me,te.__webglTexture),De(Me,C),C.mipmaps&&C.mipmaps.length>0)for(let Ae=0;Ae<C.mipmaps.length;Ae++)be(X.__webglFramebuffer[Ae],k,C,o.COLOR_ATTACHMENT0,Me,Ae);else be(X.__webglFramebuffer,k,C,o.COLOR_ATTACHMENT0,Me,0);g(C)&&f(Me),t.unbindTexture()}k.depthBuffer&&Ie(k)}function Ke(k){const C=k.textures;for(let X=0,te=C.length;X<te;X++){const ne=C[X];if(g(ne)){const Q=y(k),Le=i.get(ne).__webglTexture;t.bindTexture(Q,Le),f(Q),t.unbindTexture()}}}const ht=[],I=[];function wt(k){if(k.samples>0){if(Ze(k)===!1){const C=k.textures,X=k.width,te=k.height;let ne=o.COLOR_BUFFER_BIT;const Q=k.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Le=i.get(k),Me=C.length>1;if(Me)for(let Ae=0;Ae<C.length;Ae++)t.bindFramebuffer(o.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ae,o.RENDERBUFFER,null),t.bindFramebuffer(o.FRAMEBUFFER,Le.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ae,o.TEXTURE_2D,null,0);t.bindFramebuffer(o.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),t.bindFramebuffer(o.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Ae=0;Ae<C.length;Ae++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(ne|=o.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(ne|=o.STENCIL_BUFFER_BIT)),Me){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Le.__webglColorRenderbuffer[Ae]);const et=i.get(C[Ae]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,et,0)}o.blitFramebuffer(0,0,X,te,0,0,X,te,ne,o.NEAREST),l===!0&&(ht.length=0,I.length=0,ht.push(o.COLOR_ATTACHMENT0+Ae),k.depthBuffer&&k.resolveDepthBuffer===!1&&(ht.push(Q),I.push(Q),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,I)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,ht))}if(t.bindFramebuffer(o.READ_FRAMEBUFFER,null),t.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Me)for(let Ae=0;Ae<C.length;Ae++){t.bindFramebuffer(o.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ae,o.RENDERBUFFER,Le.__webglColorRenderbuffer[Ae]);const et=i.get(C[Ae]).__webglTexture;t.bindFramebuffer(o.FRAMEBUFFER,Le.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ae,o.TEXTURE_2D,et,0)}t.bindFramebuffer(o.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&l){const C=k.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[C])}}}function Qe(k){return Math.min(s.maxSamples,k.samples)}function Ze(k){const C=i.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Be(k){const C=a.render.frame;h.get(k)!==C&&(h.set(k,C),k.update())}function dt(k,C){const X=k.colorSpace,te=k.format,ne=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||X!==Ws&&X!==zi&&(rt.getTransfer(X)===pt?(te!==Qt||ne!==vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),C}function Fe(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=F,this.setTexture2D=V,this.setTexture2DArray=H,this.setTexture3D=Y,this.setTextureCube=z,this.rebindTextures=Ve,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=Ke,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Ze}function _g(o,e){function t(i,s=zi){let n;const a=rt.getTransfer(s);if(i===vi)return o.UNSIGNED_BYTE;if(i===Rr)return o.UNSIGNED_SHORT_4_4_4_4;if(i===Pr)return o.UNSIGNED_SHORT_5_5_5_1;if(i===$c)return o.UNSIGNED_INT_5_9_9_9_REV;if(i===Kc)return o.BYTE;if(i===jc)return o.SHORT;if(i===bn)return o.UNSIGNED_SHORT;if(i===Er)return o.INT;if(i===rs)return o.UNSIGNED_INT;if(i===fi)return o.FLOAT;if(i===Ks)return o.HALF_FLOAT;if(i===Zc)return o.ALPHA;if(i===Jc)return o.RGB;if(i===Qt)return o.RGBA;if(i===Qc)return o.LUMINANCE;if(i===eh)return o.LUMINANCE_ALPHA;if(i===Bs)return o.DEPTH_COMPONENT;if(i===Hs)return o.DEPTH_STENCIL;if(i===kr)return o.RED;if(i===Dr)return o.RED_INTEGER;if(i===th)return o.RG;if(i===Lr)return o.RG_INTEGER;if(i===Ir)return o.RGBA_INTEGER;if(i===ga||i===va||i===xa||i===ya)if(a===pt)if(n=e.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(i===ga)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===va)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xa)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ya)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=e.get("WEBGL_compressed_texture_s3tc"),n!==null){if(i===ga)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===va)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xa)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ya)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Oo||i===zo||i===Vo||i===Go)if(n=e.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(i===Oo)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===zo)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vo)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Go)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ho||i===Wo||i===qo)if(n=e.get("WEBGL_compressed_texture_etc"),n!==null){if(i===Ho||i===Wo)return a===pt?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(i===qo)return a===pt?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Xo||i===Yo||i===Ko||i===jo||i===$o||i===Zo||i===Jo||i===Qo||i===er||i===tr||i===ir||i===sr||i===nr||i===ar)if(n=e.get("WEBGL_compressed_texture_astc"),n!==null){if(i===Xo)return a===pt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yo)return a===pt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ko)return a===pt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===jo)return a===pt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$o)return a===pt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zo)return a===pt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Jo)return a===pt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qo)return a===pt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===er)return a===pt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===tr)return a===pt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ir)return a===pt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===sr)return a===pt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===nr)return a===pt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ar)return a===pt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Sa||i===or||i===rr)if(n=e.get("EXT_texture_compression_bptc"),n!==null){if(i===Sa)return a===pt?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===or)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===rr)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ih||i===lr||i===cr||i===hr)if(n=e.get("EXT_texture_compression_rgtc"),n!==null){if(i===Sa)return n.COMPRESSED_RED_RGTC1_EXT;if(i===lr)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===cr)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===hr)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gs?o.UNSIGNED_INT_24_8:o[i]!==void 0?o[i]:null}return{convert:t}}const wg={type:"move"};class Mo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new x,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new x),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new x,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new x),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,n=null,a=null;const r=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,i),f=this._getHandJoint(c,v);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(n=t.getPose(e.gripSpace,i),n!==null&&(l.matrix.fromArray(n.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,n.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(n.linearVelocity)):l.hasLinearVelocity=!1,n.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(n.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&n!==null&&(s=n),s!==null&&(r.matrix.fromArray(s.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,s.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(s.linearVelocity)):r.hasLinearVelocity=!1,s.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(s.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(wg)))}return r!==null&&(r.visible=s!==null),l!==null&&(l.visible=n!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Ye;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Tg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ag=`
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

}`;class Cg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const s=new Ut,n=e.properties.get(s);n.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Ue({vertexShader:Tg,fragmentShader:Ag,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new W(new Je(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Eg extends js{constructor(e,t){super();const i=this;let s=null,n=1,a=null,r="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,m=null;const v=new Cg,g=t.getContextAttributes();let f=null,y=null;const S=[],M=[],A=new ge;let w=null;const T=new Jt;T.viewport=new ft;const E=new Jt;E.viewport=new ft;const _=[T,E],b=new Yd;let P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let se=S[J];return se===void 0&&(se=new Mo,S[J]=se),se.getTargetRaySpace()},this.getControllerGrip=function(J){let se=S[J];return se===void 0&&(se=new Mo,S[J]=se),se.getGripSpace()},this.getHand=function(J){let se=S[J];return se===void 0&&(se=new Mo,S[J]=se),se.getHandSpace()};function D(J){const se=M.indexOf(J.inputSource);if(se===-1)return;const be=S[se];be!==void 0&&(be.update(J.inputSource,J.frame,c||a),be.dispatchEvent({type:J.type,data:J.inputSource}))}function L(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",V);for(let J=0;J<S.length;J++){const se=M[J];se!==null&&(M[J]=null,S[J].disconnect(se))}P=null,F=null,v.reset(),e.setRenderTarget(f),p=null,d=null,u=null,s=null,y=null,He.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){n=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",L),s.addEventListener("inputsourceschange",V),g.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(A),s.enabledFeatures!==void 0&&s.enabledFeatures.includes("layers")){let be=null,ue=null,Re=null;g.depth&&(Re=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=g.stencil?Hs:Bs,ue=g.stencil?Gs:rs);const Ie={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:n};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Ie),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new mi(d.textureWidth,d.textureHeight,{format:Qt,type:vi,depthTexture:new xh(d.textureWidth,d.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const be={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:n};p=new XRWebGLLayer(s,t,be),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new mi(p.framebufferWidth,p.framebufferHeight,{format:Qt,type:vi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(r),He.setContext(s),He.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function V(J){for(let se=0;se<J.removed.length;se++){const be=J.removed[se],ue=M.indexOf(be);ue>=0&&(M[ue]=null,S[ue].disconnect(be))}for(let se=0;se<J.added.length;se++){const be=J.added[se];let ue=M.indexOf(be);if(ue===-1){for(let Ie=0;Ie<S.length;Ie++)if(Ie>=M.length){M.push(be),ue=Ie;break}else if(M[Ie]===null){M[Ie]=be,ue=Ie;break}if(ue===-1)break}const Re=S[ue];Re&&Re.connect(be)}}const H=new x,Y=new x;function z(J,se,be){H.setFromMatrixPosition(se.matrixWorld),Y.setFromMatrixPosition(be.matrixWorld);const ue=H.distanceTo(Y),Re=se.projectionMatrix.elements,Ie=be.projectionMatrix.elements,Ve=Re[14]/(Re[10]-1),ke=Re[14]/(Re[10]+1),Ke=(Re[9]+1)/Re[5],ht=(Re[9]-1)/Re[5],I=(Re[8]-1)/Re[0],wt=(Ie[8]+1)/Ie[0],Qe=Ve*I,Ze=Ve*wt,Be=ue/(-I+wt),dt=Be*-I;if(se.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(dt),J.translateZ(Be),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Re[10]===-1)J.projectionMatrix.copy(se.projectionMatrix),J.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{const Fe=Ve+Be,k=ke+Be,C=Qe-dt,X=Ze+(ue-dt),te=Ke*ke/k*Fe,ne=ht*ke/k*Fe;J.projectionMatrix.makePerspective(C,X,te,ne,Fe,k),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ee(J,se){se===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(se.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let se=J.near,be=J.far;v.texture!==null&&(v.depthNear>0&&(se=v.depthNear),v.depthFar>0&&(be=v.depthFar)),b.near=E.near=T.near=se,b.far=E.far=T.far=be,(P!==b.near||F!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),P=b.near,F=b.far),T.layers.mask=J.layers.mask|2,E.layers.mask=J.layers.mask|4,b.layers.mask=T.layers.mask|E.layers.mask;const ue=J.parent,Re=b.cameras;ee(b,ue);for(let Ie=0;Ie<Re.length;Ie++)ee(Re[Ie],ue);Re.length===2?z(b,T,E):b.projectionMatrix.copy(T.projectionMatrix),de(J,b,ue)};function de(J,se,be){be===null?J.matrix.copy(se.matrixWorld):(J.matrix.copy(be.matrixWorld),J.matrix.invert(),J.matrix.multiply(se.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(se.projectionMatrix),J.projectionMatrixInverse.copy(se.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=_n*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let Se=null;function De(J,se){if(h=se.getViewerPose(c||a),m=se,h!==null){const be=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let ue=!1;be.length!==b.cameras.length&&(b.cameras.length=0,ue=!0);for(let Ie=0;Ie<be.length;Ie++){const Ve=be[Ie];let ke=null;if(p!==null)ke=p.getViewport(Ve);else{const ht=u.getViewSubImage(d,Ve);ke=ht.viewport,Ie===0&&(e.setRenderTargetTextures(y,ht.colorTexture,d.ignoreDepthValues?void 0:ht.depthStencilTexture),e.setRenderTarget(y))}let Ke=_[Ie];Ke===void 0&&(Ke=new Jt,Ke.layers.enable(Ie),Ke.viewport=new ft,_[Ie]=Ke),Ke.matrix.fromArray(Ve.transform.matrix),Ke.matrix.decompose(Ke.position,Ke.quaternion,Ke.scale),Ke.projectionMatrix.fromArray(Ve.projectionMatrix),Ke.projectionMatrixInverse.copy(Ke.projectionMatrix).invert(),Ke.viewport.set(ke.x,ke.y,ke.width,ke.height),Ie===0&&(b.matrix.copy(Ke.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ue===!0&&b.cameras.push(Ke)}const Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")){const Ie=u.getDepthInformation(be[0]);Ie&&Ie.isValid&&Ie.texture&&v.init(e,Ie,s.renderState)}}for(let be=0;be<S.length;be++){const ue=M[be],Re=S[be];ue!==null&&Re!==void 0&&Re.update(ue,se,c||a)}Se&&Se(J,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),m=null}const He=new Th;He.setAnimationLoop(De),this.setAnimationLoop=function(J){Se=J},this.dispose=function(){}}}const Qi=new Tt,Rg=new qe;function Pg(o,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,uh(o)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,y,S,M){f.isMeshBasicMaterial||f.isMeshLambertMaterial?n(g,f):f.isMeshToonMaterial?(n(g,f),u(g,f)):f.isMeshPhongMaterial?(n(g,f),h(g,f)):f.isMeshStandardMaterial?(n(g,f),d(g,f),f.isMeshPhysicalMaterial&&p(g,f,M)):f.isMeshMatcapMaterial?(n(g,f),m(g,f)):f.isMeshDepthMaterial?n(g,f):f.isMeshDistanceMaterial?(n(g,f),v(g,f)):f.isMeshNormalMaterial?n(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&r(g,f)):f.isPointsMaterial?l(g,f,y,S):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function n(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Gt&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Gt&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);const y=e.get(f),S=y.envMap,M=y.envMapRotation;S&&(g.envMap.value=S,Qi.copy(M),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),g.envMapRotation.value.setFromMatrix4(Rg.makeRotationFromEuler(Qi)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function r(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,y,S){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*y,g.scale.value=S*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,y){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Gt&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function v(g,f){const y=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function kg(o,e,t,i){let s={},n={},a=[];const r=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,S){const M=S.program;i.uniformBlockBinding(y,M)}function c(y,S){let M=s[y.id];M===void 0&&(m(y),M=h(y),s[y.id]=M,y.addEventListener("dispose",g));const A=S.program;i.updateUBOMapping(y,A);const w=e.render.frame;n[y.id]!==w&&(d(y),n[y.id]=w)}function h(y){const S=u();y.__bindingPointIndex=S;const M=o.createBuffer(),A=y.__size,w=y.usage;return o.bindBuffer(o.UNIFORM_BUFFER,M),o.bufferData(o.UNIFORM_BUFFER,A,w),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,S,M),M}function u(){for(let y=0;y<r;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const S=s[y.id],M=y.uniforms,A=y.__cache;o.bindBuffer(o.UNIFORM_BUFFER,S);for(let w=0,T=M.length;w<T;w++){const E=Array.isArray(M[w])?M[w]:[M[w]];for(let _=0,b=E.length;_<b;_++){const P=E[_];if(p(P,w,_,A)===!0){const F=P.__offset,D=Array.isArray(P.value)?P.value:[P.value];let L=0;for(let V=0;V<D.length;V++){const H=D[V],Y=v(H);typeof H=="number"||typeof H=="boolean"?(P.__data[0]=H,o.bufferSubData(o.UNIFORM_BUFFER,F+L,P.__data)):H.isMatrix3?(P.__data[0]=H.elements[0],P.__data[1]=H.elements[1],P.__data[2]=H.elements[2],P.__data[3]=0,P.__data[4]=H.elements[3],P.__data[5]=H.elements[4],P.__data[6]=H.elements[5],P.__data[7]=0,P.__data[8]=H.elements[6],P.__data[9]=H.elements[7],P.__data[10]=H.elements[8],P.__data[11]=0):(H.toArray(P.__data,L),L+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,F,P.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function p(y,S,M,A){const w=y.value,T=S+"_"+M;if(A[T]===void 0)return typeof w=="number"||typeof w=="boolean"?A[T]=w:A[T]=w.clone(),!0;{const E=A[T];if(typeof w=="number"||typeof w=="boolean"){if(E!==w)return A[T]=w,!0}else if(E.equals(w)===!1)return E.copy(w),!0}return!1}function m(y){const S=y.uniforms;let M=0;const A=16;for(let T=0,E=S.length;T<E;T++){const _=Array.isArray(S[T])?S[T]:[S[T]];for(let b=0,P=_.length;b<P;b++){const F=_[b],D=Array.isArray(F.value)?F.value:[F.value];for(let L=0,V=D.length;L<V;L++){const H=D[L],Y=v(H),z=M%A,ee=z%Y.boundary,de=z+ee;M+=ee,de!==0&&A-de<Y.storage&&(M+=A-de),F.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=M,M+=Y.storage}}}const w=M%A;return w>0&&(M+=A-w),y.__size=M,y.__cache={},this}function v(y){const S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=48,S.storage=48):y.isMatrix4?(S.boundary=64,S.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),S}function g(y){const S=y.target;S.removeEventListener("dispose",g);const M=a.indexOf(S.__bindingPointIndex);a.splice(M,1),o.deleteBuffer(s[S.id]),delete s[S.id],delete n[S.id]}function f(){for(const y in s)o.deleteBuffer(s[y]);a=[],s={},n={}}return{bind:l,update:c,dispose:f}}class Dg{constructor(e={}){const{canvas:t=Zu(),context:i=null,depth:s=!0,stencil:n=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,f=null;const y=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ai,this.toneMapping=Gi,this.toneMappingExposure=1;const M=this;let A=!1,w=0,T=0,E=null,_=-1,b=null;const P=new ft,F=new ft;let D=null;const L=new xe(0);let V=0,H=t.width,Y=t.height,z=1,ee=null,de=null;const Se=new ft(0,0,H,Y),De=new ft(0,0,H,Y);let He=!1;const J=new Or;let se=!1,be=!1;this.transmissionResolutionScale=1;const ue=new qe,Re=new qe,Ie=new x,Ve=new ft,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ke=!1;function ht(){return E===null?z:1}let I=i;function wt(R,N){return t.getContext(R,N)}try{const R={alpha:!0,depth:s,stencil:n,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ar}`),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",ce,!1),t.addEventListener("webglcontextcreationerror",he,!1),I===null){const N="webgl2";if(I=wt(N,R),I===null)throw wt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Qe,Ze,Be,dt,Fe,k,C,X,te,ne,Q,Le,Me,Ae,et,re,Te,q,j,ie,le,fe,Ce,B;function ae(){Qe=new Vm(I),Qe.init(),fe=new _g(I,Qe),Ze=new Bm(I,Qe,e,fe),Be=new Mg(I,Qe),Ze.reverseDepthBuffer&&d&&Be.buffers.depth.setReversed(!0),dt=new Wm(I),Fe=new lg,k=new bg(I,Qe,Be,Fe,Ze,fe,dt),C=new Um(M),X=new zm(M),te=new $d(I),Ce=new Lm(I,te),ne=new Gm(I,te,dt,Ce),Q=new Xm(I,ne,te,dt),j=new qm(I,Ze,k),re=new Fm(Fe),Le=new rg(M,C,X,Qe,Ze,Ce,re),Me=new Pg(M,Fe),Ae=new hg,et=new gg(Qe),q=new Dm(M,C,X,Be,Q,p,l),Te=new yg(M,Q,Ze),B=new kg(I,dt,Ze,Be),ie=new Im(I,Qe,dt),le=new Hm(I,Qe,dt),dt.programs=Le.programs,M.capabilities=Ze,M.extensions=Qe,M.properties=Fe,M.renderLists=Ae,M.shadowMap=Te,M.state=Be,M.info=dt}ae();const G=new Eg(M,I);this.xr=G,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const R=Qe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Qe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(R){R!==void 0&&(z=R,this.setSize(H,Y,!1))},this.getSize=function(R){return R.set(H,Y)},this.setSize=function(R,N,K=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=R,Y=N,t.width=Math.floor(R*z),t.height=Math.floor(N*z),K===!0&&(t.style.width=R+"px",t.style.height=N+"px"),this.setViewport(0,0,R,N)},this.getDrawingBufferSize=function(R){return R.set(H*z,Y*z).floor()},this.setDrawingBufferSize=function(R,N,K){H=R,Y=N,z=K,t.width=Math.floor(R*K),t.height=Math.floor(N*K),this.setViewport(0,0,R,N)},this.getCurrentViewport=function(R){return R.copy(P)},this.getViewport=function(R){return R.copy(Se)},this.setViewport=function(R,N,K,$){R.isVector4?Se.set(R.x,R.y,R.z,R.w):Se.set(R,N,K,$),Be.viewport(P.copy(Se).multiplyScalar(z).round())},this.getScissor=function(R){return R.copy(De)},this.setScissor=function(R,N,K,$){R.isVector4?De.set(R.x,R.y,R.z,R.w):De.set(R,N,K,$),Be.scissor(F.copy(De).multiplyScalar(z).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(R){Be.setScissorTest(He=R)},this.setOpaqueSort=function(R){ee=R},this.setTransparentSort=function(R){de=R},this.getClearColor=function(R){return R.copy(q.getClearColor())},this.setClearColor=function(){q.setClearColor.apply(q,arguments)},this.getClearAlpha=function(){return q.getClearAlpha()},this.setClearAlpha=function(){q.setClearAlpha.apply(q,arguments)},this.clear=function(R=!0,N=!0,K=!0){let $=0;if(R){let O=!1;if(E!==null){const oe=E.texture.format;O=oe===Ir||oe===Lr||oe===Dr}if(O){const oe=E.texture.type,_e=oe===vi||oe===rs||oe===bn||oe===Gs||oe===Rr||oe===Pr,Ee=q.getClearColor(),Pe=q.getClearAlpha(),Ge=Ee.r,We=Ee.g,Oe=Ee.b;_e?(m[0]=Ge,m[1]=We,m[2]=Oe,m[3]=Pe,I.clearBufferuiv(I.COLOR,0,m)):(v[0]=Ge,v[1]=We,v[2]=Oe,v[3]=Pe,I.clearBufferiv(I.COLOR,0,v))}else $|=I.COLOR_BUFFER_BIT}N&&($|=I.DEPTH_BUFFER_BIT),K&&($|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",ce,!1),t.removeEventListener("webglcontextcreationerror",he,!1),q.dispose(),Ae.dispose(),et.dispose(),Fe.dispose(),C.dispose(),X.dispose(),Q.dispose(),Ce.dispose(),B.dispose(),Le.dispose(),G.dispose(),G.removeEventListener("sessionstart",An),G.removeEventListener("sessionend",Cn),Xi.stop()};function Z(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function ce(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const R=dt.autoReset,N=Te.enabled,K=Te.autoUpdate,$=Te.needsUpdate,O=Te.type;ae(),dt.autoReset=R,Te.enabled=N,Te.autoUpdate=K,Te.needsUpdate=$,Te.type=O}function he(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ne(R){const N=R.target;N.removeEventListener("dispose",Ne),st(N)}function st(R){yt(R),Fe.remove(R)}function yt(R){const N=Fe.get(R).programs;N!==void 0&&(N.forEach(function(K){Le.releaseProgram(K)}),R.isShaderMaterial&&Le.releaseShaderCache(R))}this.renderBufferDirect=function(R,N,K,$,O,oe){N===null&&(N=ke);const _e=O.isMesh&&O.matrixWorld.determinant()<0,Ee=Hh(R,N,K,$,O);Be.setMaterial($,_e);let Pe=K.index,Ge=1;if($.wireframe===!0){if(Pe=ne.getWireframeAttribute(K),Pe===void 0)return;Ge=2}const We=K.drawRange,Oe=K.attributes.position;let at=We.start*Ge,lt=(We.start+We.count)*Ge;oe!==null&&(at=Math.max(at,oe.start*Ge),lt=Math.min(lt,(oe.start+oe.count)*Ge)),Pe!==null?(at=Math.max(at,0),lt=Math.min(lt,Pe.count)):Oe!=null&&(at=Math.max(at,0),lt=Math.min(lt,Oe.count));const Mt=lt-at;if(Mt<0||Mt===1/0)return;Ce.setup(O,$,Ee,K,Pe);let St,ot=ie;if(Pe!==null&&(St=te.get(Pe),ot=le,ot.setIndex(St)),O.isMesh)$.wireframe===!0?(Be.setLineWidth($.wireframeLinewidth*ht()),ot.setMode(I.LINES)):ot.setMode(I.TRIANGLES);else if(O.isLine){let ze=$.linewidth;ze===void 0&&(ze=1),Be.setLineWidth(ze*ht()),O.isLineSegments?ot.setMode(I.LINES):O.isLineLoop?ot.setMode(I.LINE_LOOP):ot.setMode(I.LINE_STRIP)}else O.isPoints?ot.setMode(I.POINTS):O.isSprite&&ot.setMode(I.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ot.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Qe.get("WEBGL_multi_draw"))ot.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const ze=O._multiDrawStarts,Pt=O._multiDrawCounts,ct=O._multiDrawCount,li=Pe?te.get(Pe).bytesPerElement:1,cs=Fe.get($).currentProgram.getUniforms();for(let Kt=0;Kt<ct;Kt++)cs.setValue(I,"_gl_DrawID",Kt),ot.render(ze[Kt]/li,Pt[Kt])}else if(O.isInstancedMesh)ot.renderInstances(at,Mt,O.count);else if(K.isInstancedBufferGeometry){const ze=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Pt=Math.min(K.instanceCount,ze);ot.renderInstances(at,Mt,Pt)}else ot.render(at,Mt)};function nt(R,N,K){R.transparent===!0&&R.side===me&&R.forceSinglePass===!1?(R.side=Gt,R.needsUpdate=!0,Rn(R,N,K),R.side=gi,R.needsUpdate=!0,Rn(R,N,K),R.side=me):Rn(R,N,K)}this.compile=function(R,N,K=null){K===null&&(K=R),f=et.get(K),f.init(N),S.push(f),K.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),R!==K&&R.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),f.setupLights();const $=new Set;return R.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const oe=O.material;if(oe)if(Array.isArray(oe))for(let _e=0;_e<oe.length;_e++){const Ee=oe[_e];nt(Ee,K,O),$.add(Ee)}else nt(oe,K,O),$.add(oe)}),S.pop(),f=null,$},this.compileAsync=function(R,N,K=null){const $=this.compile(R,N,K);return new Promise(O=>{function oe(){if($.forEach(function(_e){Fe.get(_e).currentProgram.isReady()&&$.delete(_e)}),$.size===0){O(R);return}setTimeout(oe,10)}Qe.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let Nt=null;function Ht(R){Nt&&Nt(R)}function An(){Xi.stop()}function Cn(){Xi.start()}const Xi=new Th;Xi.setAnimationLoop(Ht),typeof self<"u"&&Xi.setContext(self),this.setAnimationLoop=function(R){Nt=R,G.setAnimationLoop(R),R===null?Xi.stop():Xi.start()},G.addEventListener("sessionstart",An),G.addEventListener("sessionend",Cn),this.render=function(R,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(N),N=G.getCamera()),R.isScene===!0&&R.onBeforeRender(M,R,N,E),f=et.get(R,S.length),f.init(N),S.push(f),Re.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),J.setFromProjectionMatrix(Re),be=this.localClippingEnabled,se=re.init(this.clippingPlanes,be),g=Ae.get(R,y.length),g.init(),y.push(g),G.enabled===!0&&G.isPresenting===!0){const oe=M.xr.getDepthSensingMesh();oe!==null&&Ua(oe,N,-1/0,M.sortObjects)}Ua(R,N,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(ee,de),Ke=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,Ke&&q.addToRenderList(g,R),this.info.render.frame++,se===!0&&re.beginShadows();const K=f.state.shadowsArray;Te.render(K,R,N),se===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=g.opaque,O=g.transmissive;if(f.setupLights(),N.isArrayCamera){const oe=N.cameras;if(O.length>0)for(let _e=0,Ee=oe.length;_e<Ee;_e++){const Pe=oe[_e];al($,O,R,Pe)}Ke&&q.render(R);for(let _e=0,Ee=oe.length;_e<Ee;_e++){const Pe=oe[_e];nl(g,R,Pe,Pe.viewport)}}else O.length>0&&al($,O,R,N),Ke&&q.render(R),nl(g,R,N);E!==null&&T===0&&(k.updateMultisampleRenderTarget(E),k.updateRenderTargetMipmap(E)),R.isScene===!0&&R.onAfterRender(M,R,N),Ce.resetDefaultState(),_=-1,b=null,S.pop(),S.length>0?(f=S[S.length-1],se===!0&&re.setGlobalState(M.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Ua(R,N,K,$){if(R.visible===!1)return;if(R.layers.test(N.layers)){if(R.isGroup)K=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(N);else if(R.isLight)f.pushLight(R),R.castShadow&&f.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||J.intersectsSprite(R)){$&&Ve.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Re);const _e=Q.update(R),Ee=R.material;Ee.visible&&g.push(R,_e,Ee,K,Ve.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||J.intersectsObject(R))){const _e=Q.update(R),Ee=R.material;if($&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ve.copy(R.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Ve.copy(_e.boundingSphere.center)),Ve.applyMatrix4(R.matrixWorld).applyMatrix4(Re)),Array.isArray(Ee)){const Pe=_e.groups;for(let Ge=0,We=Pe.length;Ge<We;Ge++){const Oe=Pe[Ge],at=Ee[Oe.materialIndex];at&&at.visible&&g.push(R,_e,at,K,Ve.z,Oe)}}else Ee.visible&&g.push(R,_e,Ee,K,Ve.z,null)}}const oe=R.children;for(let _e=0,Ee=oe.length;_e<Ee;_e++)Ua(oe[_e],N,K,$)}function nl(R,N,K,$){const O=R.opaque,oe=R.transmissive,_e=R.transparent;f.setupLightsView(K),se===!0&&re.setGlobalState(M.clippingPlanes,K),$&&Be.viewport(P.copy($)),O.length>0&&En(O,N,K),oe.length>0&&En(oe,N,K),_e.length>0&&En(_e,N,K),Be.buffers.depth.setTest(!0),Be.buffers.depth.setMask(!0),Be.buffers.color.setMask(!0),Be.setPolygonOffset(!1)}function al(R,N,K,$){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[$.id]===void 0&&(f.state.transmissionRenderTarget[$.id]=new mi(1,1,{generateMipmaps:!0,type:Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float")?Ks:vi,minFilter:os,samples:4,stencilBuffer:n,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));const oe=f.state.transmissionRenderTarget[$.id],_e=$.viewport||P;oe.setSize(_e.z*M.transmissionResolutionScale,_e.w*M.transmissionResolutionScale);const Ee=M.getRenderTarget();M.setRenderTarget(oe),M.getClearColor(L),V=M.getClearAlpha(),V<1&&M.setClearColor(16777215,.5),M.clear(),Ke&&q.render(K);const Pe=M.toneMapping;M.toneMapping=Gi;const Ge=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),f.setupLightsView($),se===!0&&re.setGlobalState(M.clippingPlanes,$),En(R,K,$),k.updateMultisampleRenderTarget(oe),k.updateRenderTargetMipmap(oe),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let Oe=0,at=N.length;Oe<at;Oe++){const lt=N[Oe],Mt=lt.object,St=lt.geometry,ot=lt.material,ze=lt.group;if(ot.side===me&&Mt.layers.test($.layers)){const Pt=ot.side;ot.side=Gt,ot.needsUpdate=!0,ol(Mt,K,$,St,ot,ze),ot.side=Pt,ot.needsUpdate=!0,We=!0}}We===!0&&(k.updateMultisampleRenderTarget(oe),k.updateRenderTargetMipmap(oe))}M.setRenderTarget(Ee),M.setClearColor(L,V),Ge!==void 0&&($.viewport=Ge),M.toneMapping=Pe}function En(R,N,K){const $=N.isScene===!0?N.overrideMaterial:null;for(let O=0,oe=R.length;O<oe;O++){const _e=R[O],Ee=_e.object,Pe=_e.geometry,Ge=$===null?_e.material:$,We=_e.group;Ee.layers.test(K.layers)&&ol(Ee,N,K,Pe,Ge,We)}}function ol(R,N,K,$,O,oe){R.onBeforeRender(M,N,K,$,O,oe),R.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),O.onBeforeRender(M,N,K,$,R,oe),O.transparent===!0&&O.side===me&&O.forceSinglePass===!1?(O.side=Gt,O.needsUpdate=!0,M.renderBufferDirect(K,N,$,O,R,oe),O.side=gi,O.needsUpdate=!0,M.renderBufferDirect(K,N,$,O,R,oe),O.side=me):M.renderBufferDirect(K,N,$,O,R,oe),R.onAfterRender(M,N,K,$,O,oe)}function Rn(R,N,K){N.isScene!==!0&&(N=ke);const $=Fe.get(R),O=f.state.lights,oe=f.state.shadowsArray,_e=O.state.version,Ee=Le.getParameters(R,O.state,oe,N,K),Pe=Le.getProgramCacheKey(Ee);let Ge=$.programs;$.environment=R.isMeshStandardMaterial?N.environment:null,$.fog=N.fog,$.envMap=(R.isMeshStandardMaterial?X:C).get(R.envMap||$.environment),$.envMapRotation=$.environment!==null&&R.envMap===null?N.environmentRotation:R.envMapRotation,Ge===void 0&&(R.addEventListener("dispose",Ne),Ge=new Map,$.programs=Ge);let We=Ge.get(Pe);if(We!==void 0){if($.currentProgram===We&&$.lightsStateVersion===_e)return ll(R,Ee),We}else Ee.uniforms=Le.getUniforms(R),R.onBeforeCompile(Ee,M),We=Le.acquireProgram(Ee,Pe),Ge.set(Pe,We),$.uniforms=Ee.uniforms;const Oe=$.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Oe.clippingPlanes=re.uniform),ll(R,Ee),$.needsLights=qh(R),$.lightsStateVersion=_e,$.needsLights&&(Oe.ambientLightColor.value=O.state.ambient,Oe.lightProbe.value=O.state.probe,Oe.directionalLights.value=O.state.directional,Oe.directionalLightShadows.value=O.state.directionalShadow,Oe.spotLights.value=O.state.spot,Oe.spotLightShadows.value=O.state.spotShadow,Oe.rectAreaLights.value=O.state.rectArea,Oe.ltc_1.value=O.state.rectAreaLTC1,Oe.ltc_2.value=O.state.rectAreaLTC2,Oe.pointLights.value=O.state.point,Oe.pointLightShadows.value=O.state.pointShadow,Oe.hemisphereLights.value=O.state.hemi,Oe.directionalShadowMap.value=O.state.directionalShadowMap,Oe.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Oe.spotShadowMap.value=O.state.spotShadowMap,Oe.spotLightMatrix.value=O.state.spotLightMatrix,Oe.spotLightMap.value=O.state.spotLightMap,Oe.pointShadowMap.value=O.state.pointShadowMap,Oe.pointShadowMatrix.value=O.state.pointShadowMatrix),$.currentProgram=We,$.uniformsList=null,We}function rl(R){if(R.uniformsList===null){const N=R.currentProgram.getUniforms();R.uniformsList=Ma.seqWithValue(N.seq,R.uniforms)}return R.uniformsList}function ll(R,N){const K=Fe.get(R);K.outputColorSpace=N.outputColorSpace,K.batching=N.batching,K.batchingColor=N.batchingColor,K.instancing=N.instancing,K.instancingColor=N.instancingColor,K.instancingMorph=N.instancingMorph,K.skinning=N.skinning,K.morphTargets=N.morphTargets,K.morphNormals=N.morphNormals,K.morphColors=N.morphColors,K.morphTargetsCount=N.morphTargetsCount,K.numClippingPlanes=N.numClippingPlanes,K.numIntersection=N.numClipIntersection,K.vertexAlphas=N.vertexAlphas,K.vertexTangents=N.vertexTangents,K.toneMapping=N.toneMapping}function Hh(R,N,K,$,O){N.isScene!==!0&&(N=ke),k.resetTextureUnits();const oe=N.fog,_e=$.isMeshStandardMaterial?N.environment:null,Ee=E===null?M.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Ws,Pe=($.isMeshStandardMaterial?X:C).get($.envMap||_e),Ge=$.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,We=!!K.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Oe=!!K.morphAttributes.position,at=!!K.morphAttributes.normal,lt=!!K.morphAttributes.color;let Mt=Gi;$.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Mt=M.toneMapping);const St=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ot=St!==void 0?St.length:0,ze=Fe.get($),Pt=f.state.lights;if(se===!0&&(be===!0||R!==b)){const Ot=R===b&&$.id===_;re.setState($,R,Ot)}let ct=!1;$.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==Pt.state.version||ze.outputColorSpace!==Ee||O.isBatchedMesh&&ze.batching===!1||!O.isBatchedMesh&&ze.batching===!0||O.isBatchedMesh&&ze.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&ze.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&ze.instancing===!1||!O.isInstancedMesh&&ze.instancing===!0||O.isSkinnedMesh&&ze.skinning===!1||!O.isSkinnedMesh&&ze.skinning===!0||O.isInstancedMesh&&ze.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&ze.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&ze.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&ze.instancingMorph===!1&&O.morphTexture!==null||ze.envMap!==Pe||$.fog===!0&&ze.fog!==oe||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==re.numPlanes||ze.numIntersection!==re.numIntersection)||ze.vertexAlphas!==Ge||ze.vertexTangents!==We||ze.morphTargets!==Oe||ze.morphNormals!==at||ze.morphColors!==lt||ze.toneMapping!==Mt||ze.morphTargetsCount!==ot)&&(ct=!0):(ct=!0,ze.__version=$.version);let li=ze.currentProgram;ct===!0&&(li=Rn($,N,O));let cs=!1,Kt=!1,Zs=!1;const mt=li.getUniforms(),ti=ze.uniforms;if(Be.useProgram(li.program)&&(cs=!0,Kt=!0,Zs=!0),$.id!==_&&(_=$.id,Kt=!0),cs||b!==R){Be.buffers.depth.getReversed()?(ue.copy(R.projectionMatrix),Qu(ue),ed(ue),mt.setValue(I,"projectionMatrix",ue)):mt.setValue(I,"projectionMatrix",R.projectionMatrix),mt.setValue(I,"viewMatrix",R.matrixWorldInverse);const Wt=mt.map.cameraPosition;Wt!==void 0&&Wt.setValue(I,Ie.setFromMatrixPosition(R.matrixWorld)),Ze.logarithmicDepthBuffer&&mt.setValue(I,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&mt.setValue(I,"isOrthographic",R.isOrthographicCamera===!0),b!==R&&(b=R,Kt=!0,Zs=!0)}if(O.isSkinnedMesh){mt.setOptional(I,O,"bindMatrix"),mt.setOptional(I,O,"bindMatrixInverse");const Ot=O.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),mt.setValue(I,"boneTexture",Ot.boneTexture,k))}O.isBatchedMesh&&(mt.setOptional(I,O,"batchingTexture"),mt.setValue(I,"batchingTexture",O._matricesTexture,k),mt.setOptional(I,O,"batchingIdTexture"),mt.setValue(I,"batchingIdTexture",O._indirectTexture,k),mt.setOptional(I,O,"batchingColorTexture"),O._colorsTexture!==null&&mt.setValue(I,"batchingColorTexture",O._colorsTexture,k));const ii=K.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&j.update(O,K,li),(Kt||ze.receiveShadow!==O.receiveShadow)&&(ze.receiveShadow=O.receiveShadow,mt.setValue(I,"receiveShadow",O.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(ti.envMap.value=Pe,ti.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&N.environment!==null&&(ti.envMapIntensity.value=N.environmentIntensity),Kt&&(mt.setValue(I,"toneMappingExposure",M.toneMappingExposure),ze.needsLights&&Wh(ti,Zs),oe&&$.fog===!0&&Me.refreshFogUniforms(ti,oe),Me.refreshMaterialUniforms(ti,$,z,Y,f.state.transmissionRenderTarget[R.id]),Ma.upload(I,rl(ze),ti,k)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ma.upload(I,rl(ze),ti,k),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&mt.setValue(I,"center",O.center),mt.setValue(I,"modelViewMatrix",O.modelViewMatrix),mt.setValue(I,"normalMatrix",O.normalMatrix),mt.setValue(I,"modelMatrix",O.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Ot=$.uniformsGroups;for(let Wt=0,Na=Ot.length;Wt<Na;Wt++){const Yi=Ot[Wt];B.update(Yi,li),B.bind(Yi,li)}}return li}function Wh(R,N){R.ambientLightColor.needsUpdate=N,R.lightProbe.needsUpdate=N,R.directionalLights.needsUpdate=N,R.directionalLightShadows.needsUpdate=N,R.pointLights.needsUpdate=N,R.pointLightShadows.needsUpdate=N,R.spotLights.needsUpdate=N,R.spotLightShadows.needsUpdate=N,R.rectAreaLights.needsUpdate=N,R.hemisphereLights.needsUpdate=N}function qh(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(R,N,K){Fe.get(R.texture).__webglTexture=N,Fe.get(R.depthTexture).__webglTexture=K;const $=Fe.get(R);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=K===void 0,$.__autoAllocateDepthBuffer||Qe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,N){const K=Fe.get(R);K.__webglFramebuffer=N,K.__useDefaultFramebuffer=N===void 0};const Xh=I.createFramebuffer();this.setRenderTarget=function(R,N=0,K=0){E=R,w=N,T=K;let $=!0,O=null,oe=!1,_e=!1;if(R){const Pe=Fe.get(R);if(Pe.__useDefaultFramebuffer!==void 0)Be.bindFramebuffer(I.FRAMEBUFFER,null),$=!1;else if(Pe.__webglFramebuffer===void 0)k.setupRenderTarget(R);else if(Pe.__hasExternalTextures)k.rebindTextures(R,Fe.get(R.texture).__webglTexture,Fe.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Oe=R.depthTexture;if(Pe.__boundDepthTexture!==Oe){if(Oe!==null&&Fe.has(Oe)&&(R.width!==Oe.image.width||R.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");k.setupDepthRenderbuffer(R)}}const Ge=R.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(_e=!0);const We=Fe.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(We[N])?O=We[N][K]:O=We[N],oe=!0):R.samples>0&&k.useMultisampledRTT(R)===!1?O=Fe.get(R).__webglMultisampledFramebuffer:Array.isArray(We)?O=We[K]:O=We,P.copy(R.viewport),F.copy(R.scissor),D=R.scissorTest}else P.copy(Se).multiplyScalar(z).floor(),F.copy(De).multiplyScalar(z).floor(),D=He;if(K!==0&&(O=Xh),Be.bindFramebuffer(I.FRAMEBUFFER,O)&&$&&Be.drawBuffers(R,O),Be.viewport(P),Be.scissor(F),Be.setScissorTest(D),oe){const Pe=Fe.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+N,Pe.__webglTexture,K)}else if(_e){const Pe=Fe.get(R.texture),Ge=N;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Pe.__webglTexture,K,Ge)}else if(R!==null&&K!==0){const Pe=Fe.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Pe.__webglTexture,K)}_=-1},this.readRenderTargetPixels=function(R,N,K,$,O,oe,_e){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Fe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&_e!==void 0&&(Ee=Ee[_e]),Ee){Be.bindFramebuffer(I.FRAMEBUFFER,Ee);try{const Pe=R.texture,Ge=Pe.format,We=Pe.type;if(!Ze.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ze.textureTypeReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=R.width-$&&K>=0&&K<=R.height-O&&I.readPixels(N,K,$,O,fe.convert(Ge),fe.convert(We),oe)}finally{const Pe=E!==null?Fe.get(E).__webglFramebuffer:null;Be.bindFramebuffer(I.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(R,N,K,$,O,oe,_e){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Fe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&_e!==void 0&&(Ee=Ee[_e]),Ee){const Pe=R.texture,Ge=Pe.format,We=Pe.type;if(!Ze.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ze.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=R.width-$&&K>=0&&K<=R.height-O){Be.bindFramebuffer(I.FRAMEBUFFER,Ee);const Oe=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Oe),I.bufferData(I.PIXEL_PACK_BUFFER,oe.byteLength,I.STREAM_READ),I.readPixels(N,K,$,O,fe.convert(Ge),fe.convert(We),0);const at=E!==null?Fe.get(E).__webglFramebuffer:null;Be.bindFramebuffer(I.FRAMEBUFFER,at);const lt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Ju(I,lt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Oe),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,oe),I.deleteBuffer(Oe),I.deleteSync(lt),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,N=null,K=0){R.isTexture!==!0&&(Ds("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,R=arguments[1]);const $=Math.pow(2,-K),O=Math.floor(R.image.width*$),oe=Math.floor(R.image.height*$),_e=N!==null?N.x:0,Ee=N!==null?N.y:0;k.setTexture2D(R,0),I.copyTexSubImage2D(I.TEXTURE_2D,K,0,0,_e,Ee,O,oe),Be.unbindTexture()};const Yh=I.createFramebuffer(),Kh=I.createFramebuffer();this.copyTextureToTexture=function(R,N,K=null,$=null,O=0,oe=null){R.isTexture!==!0&&(Ds("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,R=arguments[1],N=arguments[2],oe=arguments[3]||0,K=null),oe===null&&(O!==0?(Ds("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=O,O=0):oe=0);let _e,Ee,Pe,Ge,We,Oe,at,lt,Mt;const St=R.isCompressedTexture?R.mipmaps[oe]:R.image;if(K!==null)_e=K.max.x-K.min.x,Ee=K.max.y-K.min.y,Pe=K.isBox3?K.max.z-K.min.z:1,Ge=K.min.x,We=K.min.y,Oe=K.isBox3?K.min.z:0;else{const ii=Math.pow(2,-O);_e=Math.floor(St.width*ii),Ee=Math.floor(St.height*ii),R.isDataArrayTexture?Pe=St.depth:R.isData3DTexture?Pe=Math.floor(St.depth*ii):Pe=1,Ge=0,We=0,Oe=0}$!==null?(at=$.x,lt=$.y,Mt=$.z):(at=0,lt=0,Mt=0);const ot=fe.convert(N.format),ze=fe.convert(N.type);let Pt;N.isData3DTexture?(k.setTexture3D(N,0),Pt=I.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(k.setTexture2DArray(N,0),Pt=I.TEXTURE_2D_ARRAY):(k.setTexture2D(N,0),Pt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,N.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,N.unpackAlignment);const ct=I.getParameter(I.UNPACK_ROW_LENGTH),li=I.getParameter(I.UNPACK_IMAGE_HEIGHT),cs=I.getParameter(I.UNPACK_SKIP_PIXELS),Kt=I.getParameter(I.UNPACK_SKIP_ROWS),Zs=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,St.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,St.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ge),I.pixelStorei(I.UNPACK_SKIP_ROWS,We),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Oe);const mt=R.isDataArrayTexture||R.isData3DTexture,ti=N.isDataArrayTexture||N.isData3DTexture;if(R.isDepthTexture){const ii=Fe.get(R),Ot=Fe.get(N),Wt=Fe.get(ii.__renderTarget),Na=Fe.get(Ot.__renderTarget);Be.bindFramebuffer(I.READ_FRAMEBUFFER,Wt.__webglFramebuffer),Be.bindFramebuffer(I.DRAW_FRAMEBUFFER,Na.__webglFramebuffer);for(let Yi=0;Yi<Pe;Yi++)mt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Fe.get(R).__webglTexture,O,Oe+Yi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Fe.get(N).__webglTexture,oe,Mt+Yi)),I.blitFramebuffer(Ge,We,_e,Ee,at,lt,_e,Ee,I.DEPTH_BUFFER_BIT,I.NEAREST);Be.bindFramebuffer(I.READ_FRAMEBUFFER,null),Be.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(O!==0||R.isRenderTargetTexture||Fe.has(R)){const ii=Fe.get(R),Ot=Fe.get(N);Be.bindFramebuffer(I.READ_FRAMEBUFFER,Yh),Be.bindFramebuffer(I.DRAW_FRAMEBUFFER,Kh);for(let Wt=0;Wt<Pe;Wt++)mt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ii.__webglTexture,O,Oe+Wt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ii.__webglTexture,O),ti?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ot.__webglTexture,oe,Mt+Wt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ot.__webglTexture,oe),O!==0?I.blitFramebuffer(Ge,We,_e,Ee,at,lt,_e,Ee,I.COLOR_BUFFER_BIT,I.NEAREST):ti?I.copyTexSubImage3D(Pt,oe,at,lt,Mt+Wt,Ge,We,_e,Ee):I.copyTexSubImage2D(Pt,oe,at,lt,Ge,We,_e,Ee);Be.bindFramebuffer(I.READ_FRAMEBUFFER,null),Be.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ti?R.isDataTexture||R.isData3DTexture?I.texSubImage3D(Pt,oe,at,lt,Mt,_e,Ee,Pe,ot,ze,St.data):N.isCompressedArrayTexture?I.compressedTexSubImage3D(Pt,oe,at,lt,Mt,_e,Ee,Pe,ot,St.data):I.texSubImage3D(Pt,oe,at,lt,Mt,_e,Ee,Pe,ot,ze,St):R.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,oe,at,lt,_e,Ee,ot,ze,St.data):R.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,oe,at,lt,St.width,St.height,ot,St.data):I.texSubImage2D(I.TEXTURE_2D,oe,at,lt,_e,Ee,ot,ze,St);I.pixelStorei(I.UNPACK_ROW_LENGTH,ct),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,li),I.pixelStorei(I.UNPACK_SKIP_PIXELS,cs),I.pixelStorei(I.UNPACK_SKIP_ROWS,Kt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Zs),oe===0&&N.generateMipmaps&&I.generateMipmap(Pt),Be.unbindTexture()},this.copyTextureToTexture3D=function(R,N,K=null,$=null,O=0){return R.isTexture!==!0&&(Ds("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,$=arguments[1]||null,R=arguments[2],N=arguments[3],O=arguments[4]||0),Ds('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,N,K,$,O)},this.initRenderTarget=function(R){Fe.get(R).__webglFramebuffer===void 0&&k.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?k.setTextureCube(R,0):R.isData3DTexture?k.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?k.setTexture2DArray(R,0):k.setTexture2D(R,0),Be.unbindTexture()},this.resetState=function(){w=0,T=0,E=null,Be.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}}function Ph(){return"ontouchstart"in window||navigator.maxTouchPoints>0||window.matchMedia?.("(pointer: coarse)").matches===!0}class Lg{keys=new Set;justPressedKeys=new Set;mouseButtons=new Set;justPressedButtons=new Set;mouseDeltaX=0;mouseDeltaY=0;isPointerLocked=!1;isPlayActive=!1;isTouchMode;sensitivity=.0021;touchSensitivity=.0052;virtualMoveX=0;virtualMoveY=0;virtualAltY=0;virtualFire=!1;virtualBeam=!1;virtualBlinkHeld=!1;virtualDashQueued=!1;virtualJumpQueued=!1;virtualSalvoQueued=!1;virtualBlinkQueued=!1;virtualDeckSwapQueued=!1;virtualClashTapQueued=!1;lastWheelSwapMs=0;lastClientX=null;lastClientY=null;lockFallbackTimer=null;canvas;onActiveChange;constructor(e,t){this.canvas=e,this.onActiveChange=t,this.isTouchMode=Ph(),window.addEventListener("keydown",this.handleKeyDown),window.addEventListener("keyup",this.handleKeyUp),window.addEventListener("mousedown",this.handleMouseDown),window.addEventListener("mouseup",this.handleMouseUp),window.addEventListener("mousemove",this.handleMouseMove),window.addEventListener("wheel",this.handleWheel,{passive:!0}),window.addEventListener("contextmenu",this.handleContextMenu),window.addEventListener("blur",this.handleBlur),document.addEventListener("pointerlockchange",this.handlePointerLockChange),document.addEventListener("pointerlockerror",this.handlePointerLockError)}startSession(e){const t=e??this.isTouchMode;if(this.lastClientX=null,this.lastClientY=null,t){this.isPlayActive=!0,this.onActiveChange?.(!0);return}this.requestPointerLock()}requestPointerLock(){if(this.lastClientX=null,this.lastClientY=null,this.lockFallbackTimer!==null&&(window.clearTimeout(this.lockFallbackTimer),this.lockFallbackTimer=null),document.pointerLockElement!==this.canvas&&this.canvas.requestPointerLock){try{const e=this.canvas.requestPointerLock();e&&typeof e.catch=="function"&&e.catch(()=>this.activateFallbackPlay())}catch{this.activateFallbackPlay()}this.lockFallbackTimer=window.setTimeout(()=>{!this.isPointerLocked&&!this.isPlayActive&&this.activateFallbackPlay()},220)}else this.activateFallbackPlay()}activateFallbackPlay(){this.isPlayActive=!0,this.lastClientX=null,this.lastClientY=null,this.onActiveChange?.(!0)}pauseSession(){this.exitPointerLock()}exitPointerLock(){this.lockFallbackTimer!==null&&(window.clearTimeout(this.lockFallbackTimer),this.lockFallbackTimer=null),this.isPlayActive=!1,this.keys.clear(),this.mouseButtons.clear(),this.resetVirtualInputs(),document.pointerLockElement===this.canvas&&document.exitPointerLock?.(),this.onActiveChange?.(!1)}resetVirtualInputs(){this.virtualMoveX=0,this.virtualMoveY=0,this.virtualAltY=0,this.virtualFire=!1,this.virtualBeam=!1,this.virtualBlinkHeld=!1,this.virtualDashQueued=!1,this.virtualJumpQueued=!1,this.virtualSalvoQueued=!1,this.virtualBlinkQueued=!1,this.virtualDeckSwapQueued=!1,this.virtualClashTapQueued=!1}addTouchLookDelta(e,t){if(!this.isPlayActive)return;const i=Math.max(-160,Math.min(160,e)),s=Math.max(-160,Math.min(160,t));this.mouseDeltaX+=i*this.touchSensitivity,this.mouseDeltaY+=s*this.touchSensitivity}triggerVirtualDash(){this.isPlayActive&&(this.virtualDashQueued=!0,this.virtualClashTapQueued=!0)}triggerVirtualJump(){this.isPlayActive&&(this.virtualJumpQueued=!0)}triggerVirtualSalvo(){this.isPlayActive&&(this.virtualSalvoQueued=!0)}triggerVirtualBlink(){this.isPlayActive&&(this.virtualBlinkQueued=!0)}triggerVirtualDeckSwap(){this.isPlayActive&&(this.virtualDeckSwapQueued=!0)}triggerVirtualClashTap(){this.isPlayActive&&(this.virtualClashTapQueued=!0)}isKeyDown(e){return this.keys.has(e)}wasKeyPressed(e){return this.justPressedKeys.has(e)}isMouseDown(e){return this.mouseButtons.has(e)}wasMousePressed(e){return this.justPressedButtons.has(e)}isFireHeld(){return this.mouseButtons.has(0)||this.virtualFire}isBeamChargeHeld(){return this.keys.has("KeyF")||this.keys.has("KeyQ")||this.mouseButtons.has(2)||this.virtualBeam}wasJumpPressed(){return this.justPressedKeys.has("Space")||this.virtualJumpQueued}isSprintHeld(){return this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")}isDescendHeld(){return this.keys.has("ControlLeft")||this.keys.has("ControlRight")||this.keys.has("KeyC")||this.virtualAltY<-.25}isAscendHeld(){return this.keys.has("Space")||this.virtualAltY>.25}wasDashPressed(){return this.justPressedKeys.has("ShiftLeft")||this.justPressedKeys.has("ShiftRight")||this.virtualDashQueued}wasSalvoPressed(){return this.justPressedKeys.has("KeyE")||this.justPressedKeys.has("Digit3")||this.virtualSalvoQueued}wasBlinkPressed(){return this.justPressedKeys.has("KeyX")||this.justPressedKeys.has("Digit2")||this.justPressedKeys.has("KeyB")||this.virtualBlinkQueued}isBlinkHeld(){return this.keys.has("KeyX")||this.keys.has("Digit2")||this.keys.has("KeyB")||this.virtualBlinkHeld}wasDeckSwapPressed(){return this.justPressedKeys.has("KeyZ")||this.justPressedKeys.has("Digit1")||this.virtualDeckSwapQueued}wasClashTapPressed(){return this.justPressedButtons.has(0)||this.justPressedButtons.has(2)||this.justPressedKeys.has("KeyF")||this.justPressedKeys.has("KeyQ")||this.justPressedKeys.has("Space")||this.virtualClashTapQueued}getMoveAxes(){let e=this.virtualMoveX,t=this.virtualMoveY,i=this.virtualAltY;return this.keys.has("KeyD")&&(e+=1),this.keys.has("KeyA")&&(e-=1),this.keys.has("KeyW")&&(t+=1),this.keys.has("KeyS")&&(t-=1),this.keys.has("Space")&&(i+=1),(this.keys.has("ControlLeft")||this.keys.has("ControlRight")||this.keys.has("KeyC"))&&(i-=1),{x:Math.max(-1,Math.min(1,e)),forward:Math.max(-1,Math.min(1,t)),vertical:Math.max(-1,Math.min(1,i))}}consumeMouseDelta(){const e=this.mouseDeltaX,t=this.mouseDeltaY;return this.mouseDeltaX=0,this.mouseDeltaY=0,{x:e,y:t}}endFrame(){this.justPressedKeys.clear(),this.justPressedButtons.clear(),this.virtualDashQueued=!1,this.virtualJumpQueued=!1,this.virtualSalvoQueued=!1,this.virtualBlinkQueued=!1,this.virtualDeckSwapQueued=!1,this.virtualClashTapQueued=!1}handleKeyDown=e=>{if(e.code==="Escape"&&this.isPlayActive&&!this.isPointerLocked){this.exitPointerLock();return}(e.code==="Space"||e.code==="Tab")&&this.isPlayActive&&e.preventDefault(),this.keys.has(e.code)||this.justPressedKeys.add(e.code),this.keys.add(e.code)};handleKeyUp=e=>{this.keys.delete(e.code)};handleMouseDown=e=>{!this.isPlayActive||this.isTouchMode||e.target?.closest(".touch-ui, .hud-top-actions, .menu-overlay")||(this.mouseButtons.has(e.button)||this.justPressedButtons.add(e.button),this.mouseButtons.add(e.button))};handleMouseUp=e=>{this.mouseButtons.delete(e.button)};handleMouseMove=e=>{if(!(!this.isPlayActive||this.isTouchMode))if(this.isPointerLocked){const t=Math.max(-180,Math.min(180,e.movementX)),i=Math.max(-180,Math.min(180,e.movementY));this.mouseDeltaX+=t*this.sensitivity,this.mouseDeltaY+=i*this.sensitivity}else{if(this.lastClientX!==null&&this.lastClientY!==null){const t=Math.max(-120,Math.min(120,e.clientX-this.lastClientX)),i=Math.max(-120,Math.min(120,e.clientY-this.lastClientY));this.mouseDeltaX+=t*this.sensitivity*1.35,this.mouseDeltaY+=i*this.sensitivity*1.35}this.lastClientX=e.clientX,this.lastClientY=e.clientY}};handleWheel=e=>{if(!this.isPlayActive||this.isTouchMode||Math.abs(e.deltaY)<4)return;const t=performance.now();t-this.lastWheelSwapMs<180||(this.lastWheelSwapMs=t,this.virtualDeckSwapQueued=!0)};handleContextMenu=e=>{this.isPlayActive&&e.preventDefault()};handleBlur=()=>{this.keys.clear(),this.mouseButtons.clear(),this.justPressedKeys.clear(),this.justPressedButtons.clear(),this.resetVirtualInputs(),this.lastClientX=null,this.lastClientY=null};handlePointerLockChange=()=>{this.isPointerLocked=document.pointerLockElement===this.canvas,this.isPointerLocked?(this.lockFallbackTimer!==null&&(window.clearTimeout(this.lockFallbackTimer),this.lockFallbackTimer=null),this.isPlayActive=!0):this.isTouchMode||(this.isPlayActive=!1,this.keys.clear(),this.mouseButtons.clear()),this.onActiveChange?.(this.isPlayActive)};handlePointerLockError=()=>{this.activateFallbackPlay()};dispose(){window.removeEventListener("keydown",this.handleKeyDown),window.removeEventListener("keyup",this.handleKeyUp),window.removeEventListener("mousedown",this.handleMouseDown),window.removeEventListener("mouseup",this.handleMouseUp),window.removeEventListener("mousemove",this.handleMouseMove),window.removeEventListener("contextmenu",this.handleContextMenu),window.removeEventListener("blur",this.handleBlur),document.removeEventListener("pointerlockchange",this.handlePointerLockChange),document.removeEventListener("pointerlockerror",this.handlePointerLockError)}}class Ig{ctx=null;masterGain=null;noiseBuffer=null;windGain=null;windFilter=null;muted=!1;deflectPitchIndex=0;lastDeflectTime=0;lastBoltTime=0;chimeScale=[1,1.125,1.25,1.5,1.667,2,2.25];unlock(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.muted?0:.45,this.masterGain.connect(this.ctx.destination),this.noiseBuffer=this.createNoiseBuffer(this.ctx,2),this.setupWindLoop()}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}setMuted(e){this.muted=e,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(e?0:.45,this.ctx.currentTime,.04)}isMuted(){return this.muted}createNoiseBuffer(e,t){const i=Math.floor(e.sampleRate*t),s=e.createBuffer(1,i,e.sampleRate),n=s.getChannelData(0);let a=0,r=0,l=0;for(let c=0;c<i;c++){const h=Math.random()*2-1;a=.997*a+h*.029,r=.985*r+h*.032,l=.95*l+h*.048,n[c]=Math.max(-1,Math.min(1,(a+r+l+h*.18)*1.4))}return s}setupWindLoop(){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer,e.loop=!0;const t=this.ctx.createBiquadFilter();t.type="bandpass",t.frequency.value=340,t.Q.value=1.6;const i=this.ctx.createGain();i.gain.value=0,e.connect(t),t.connect(i),i.connect(this.masterGain),e.start(),this.windFilter=t,this.windGain=i}updateWind(e){if(!this.ctx||!this.windGain||!this.windFilter)return;const t=this.ctx.currentTime,i=Math.max(0,Math.min(1,(e-12)/75));this.windGain.gain.setTargetAtTime(i*.22,t,.08),this.windFilter.frequency.setTargetAtTime(240+i*1450,t,.08)}playSonicDash(){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(210,e),t.frequency.exponentialRampToValueAtTime(38,e+.22),i.gain.setValueAtTime(.65,e),i.gain.exponentialRampToValueAtTime(.001,e+.24),t.connect(i),i.connect(this.masterGain),t.start(e),t.stop(e+.25);const s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="highpass",n.frequency.setValueAtTime(1800,e),n.frequency.exponentialRampToValueAtTime(260,e+.26);const a=this.ctx.createGain();a.gain.setValueAtTime(.45,e),a.gain.exponentialRampToValueAtTime(.001,e+.28),s.connect(n),n.connect(a),a.connect(this.masterGain),s.start(e),s.stop(e+.3)}playMagicBolt(e=!1){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime;if(t-this.lastBoltTime<.045)return;this.lastBoltTime=t;const i=this.ctx.createOscillator(),s=this.ctx.createOscillator(),n=this.ctx.createGain(),a=e?620+Math.random()*140:880+Math.random()*180;i.type="sawtooth",i.frequency.setValueAtTime(a,t),i.frequency.exponentialRampToValueAtTime(a*.24,t+.14),s.type="sine",s.frequency.setValueAtTime(a*1.5,t),s.frequency.exponentialRampToValueAtTime(a*.4,t+.12);const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(e?1400:2200,t),r.Q.value=1.4,n.gain.setValueAtTime(e?.15:.2,t),n.gain.exponentialRampToValueAtTime(.001,t+.15),i.connect(r),s.connect(r),r.connect(n),n.connect(this.masterGain),i.start(t),s.start(t),i.stop(t+.16),s.stop(t+.16)}playHexDeflect(e=!1){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime;t-this.lastDeflectTime>.7?this.deflectPitchIndex=0:this.deflectPitchIndex=(this.deflectPitchIndex+1)%this.chimeScale.length,this.lastDeflectTime=t;const i=this.chimeScale[this.deflectPitchIndex],s=(e?780:620)*i,n=this.ctx.createOscillator(),a=this.ctx.createOscillator(),r=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(s,t),n.frequency.exponentialRampToValueAtTime(s*1.18,t+.06),a.type="triangle",a.frequency.setValueAtTime(s*2.01,t),a.frequency.exponentialRampToValueAtTime(s*1.45,t+.18),r.gain.setValueAtTime(e?.34:.24,t),r.gain.exponentialRampToValueAtTime(.001,t+(e?.28:.2)),n.connect(r),a.connect(r),r.connect(this.masterGain),n.start(t),a.start(t),n.stop(t+.3),a.stop(t+.3)}playShieldBreak(){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const e=this.ctx.currentTime,t=this.ctx.createBufferSource();t.buffer=this.noiseBuffer;const i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(3400,e),i.frequency.exponentialRampToValueAtTime(700,e+.35),i.Q.value=2;const s=this.ctx.createGain();s.gain.setValueAtTime(.55,e),s.gain.exponentialRampToValueAtTime(.001,e+.38),t.connect(i),i.connect(s),s.connect(this.masterGain),t.start(e),t.stop(e+.4);for(let n=0;n<3;n++){const a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="triangle";const l=1600+n*520;a.frequency.setValueAtTime(l,e+n*.02),a.frequency.exponentialRampToValueAtTime(240+n*80,e+.32),r.gain.setValueAtTime(.16,e+n*.02),r.gain.exponentialRampToValueAtTime(.001,e+.34),a.connect(r),r.connect(this.masterGain),a.start(e+n*.02),a.stop(e+.36)}}playBeamCharge(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createOscillator(),s=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(160,e),t.frequency.exponentialRampToValueAtTime(680,e+.85),i.type="sawtooth",i.frequency.setValueAtTime(240,e),i.frequency.exponentialRampToValueAtTime(1020,e+.85);const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(400,e),n.frequency.exponentialRampToValueAtTime(3200,e+.85),s.gain.setValueAtTime(.02,e),s.gain.linearRampToValueAtTime(.24,e+.78),s.gain.exponentialRampToValueAtTime(.001,e+.92),t.connect(n),i.connect(n),n.connect(s),s.connect(this.masterGain),t.start(e),i.start(e),t.stop(e+.94),i.stop(e+.94)}playBeamFire(e=!1){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const t=this.ctx.currentTime,i=e?.95:.55,s=this.ctx.createOscillator(),n=this.ctx.createGain();s.type="sine",s.frequency.setValueAtTime(e?150:190,t),s.frequency.exponentialRampToValueAtTime(28,t+i),n.gain.setValueAtTime(e?.8:.55,t),n.gain.exponentialRampToValueAtTime(.001,t+i),s.connect(n),n.connect(this.masterGain),s.start(t),s.stop(t+i+.02);const a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="sawtooth",a.frequency.setValueAtTime(e?220:320,t),a.frequency.exponentialRampToValueAtTime(75,t+i);const l=this.ctx.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(2600,t),l.frequency.exponentialRampToValueAtTime(360,t+i),r.gain.setValueAtTime(e?.34:.22,t),r.gain.exponentialRampToValueAtTime(.001,t+i),a.connect(l),l.connect(r),r.connect(this.masterGain),a.start(t),a.stop(t+i+.02);const c=this.ctx.createBufferSource();c.buffer=this.noiseBuffer;const h=this.ctx.createGain();h.gain.setValueAtTime(e?.5:.3,t),h.gain.exponentialRampToValueAtTime(.001,t+i),c.connect(l),l.connect(h),h.connect(this.masterGain),c.start(t),c.stop(t+i+.02)}playExplosion(e=1){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const t=this.ctx.currentTime,i=Math.min(1.6,.55+e*.45),s=this.ctx.createOscillator(),n=this.ctx.createGain();s.type="sine",s.frequency.setValueAtTime(115+e*18,t),s.frequency.exponentialRampToValueAtTime(22,t+i*.85),n.gain.setValueAtTime(Math.min(.95,.45+e*.25),t),n.gain.exponentialRampToValueAtTime(.001,t+i),s.connect(n),n.connect(this.masterGain),s.start(t),s.stop(t+i+.02);const a=this.ctx.createBufferSource();a.buffer=this.noiseBuffer;const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(1500+e*500,t),r.frequency.exponentialRampToValueAtTime(120,t+i);const l=this.ctx.createGain();l.gain.setValueAtTime(Math.min(.75,.35+e*.2),t),l.gain.exponentialRampToValueAtTime(.001,t+i),a.connect(r),r.connect(l),l.connect(this.masterGain),a.start(t),a.stop(t+i+.02)}playImpactFrameSnap(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="square",t.frequency.setValueAtTime(92,e),t.frequency.exponentialRampToValueAtTime(26,e+.16),i.gain.setValueAtTime(.55,e),i.gain.exponentialRampToValueAtTime(.001,e+.18),t.connect(i),i.connect(this.masterGain),t.start(e),t.stop(e+.2)}playPerfectDodge(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(165,e),t.frequency.exponentialRampToValueAtTime(34,e+.34),i.gain.setValueAtTime(.55,e),i.gain.exponentialRampToValueAtTime(.001,e+.38),t.connect(i),i.connect(this.masterGain),t.start(e),t.stop(e+.4),[980,1480,1975].forEach((n,a)=>{if(!this.ctx||!this.masterGain)return;const r=this.ctx.createOscillator(),l=this.ctx.createGain();r.type=a===2?"sine":"triangle",r.frequency.setValueAtTime(n,e+a*.032),r.frequency.exponentialRampToValueAtTime(n*1.12,e+.38),l.gain.setValueAtTime(.001,e+a*.032),l.gain.linearRampToValueAtTime(.24-a*.04,e+a*.032+.015),l.gain.exponentialRampToValueAtTime(.001,e+.44),r.connect(l),l.connect(this.masterGain),r.start(e+a*.032),r.stop(e+.46)})}playWallKick(){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(145,e),t.frequency.exponentialRampToValueAtTime(42,e+.16),i.gain.setValueAtTime(.7,e),i.gain.exponentialRampToValueAtTime(.001,e+.18),t.connect(i),i.connect(this.masterGain),t.start(e),t.stop(e+.2);const s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(1400,e),n.frequency.exponentialRampToValueAtTime(420,e+.18),n.Q.value=1.2;const a=this.ctx.createGain();a.gain.setValueAtTime(.5,e),a.gain.exponentialRampToValueAtTime(.001,e+.2),s.connect(n),n.connect(a),a.connect(this.masterGain),s.start(e),s.stop(e+.22)}playBeamClashPulse(e){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const t=this.ctx.currentTime,i=210+Math.max(0,Math.min(1,e))*340,s=this.ctx.createOscillator(),n=this.ctx.createGain();s.type="sawtooth",s.frequency.setValueAtTime(i,t),s.frequency.exponentialRampToValueAtTime(i*1.32,t+.11);const a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.value=1900,n.gain.setValueAtTime(.24,t),n.gain.exponentialRampToValueAtTime(.001,t+.14),s.connect(a),a.connect(n),n.connect(this.masterGain),s.start(t),s.stop(t+.15)}playBeamClashFinish(e){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime;this.playExplosion(1.9);const i=this.ctx.createOscillator(),s=this.ctx.createGain();i.type=e?"triangle":"sawtooth",i.frequency.setValueAtTime(e?520:180,t),i.frequency.exponentialRampToValueAtTime(e?1240:38,t+.36),s.gain.setValueAtTime(.36,t),s.gain.exponentialRampToValueAtTime(.001,t+.42),i.connect(s),s.connect(this.masterGain),i.start(t),i.stop(t+.44)}playSalvoSummon(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime;[660,880,1100,1320,1760].forEach((i,s)=>{if(!this.ctx||!this.masterGain)return;const n=this.ctx.createOscillator(),a=this.ctx.createGain();n.type=s%2===0?"triangle":"sine";const r=e+s*.028;n.frequency.setValueAtTime(i,r),n.frequency.exponentialRampToValueAtTime(i*1.18,r+.22),a.gain.setValueAtTime(.001,r),a.gain.linearRampToValueAtTime(.16,r+.012),a.gain.exponentialRampToValueAtTime(.001,r+.28),n.connect(a),a.connect(this.masterGain),n.start(r),n.stop(r+.3)})}playCageLock(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime;for(let t=0;t<3;t++){const i=this.ctx.createOscillator(),s=this.ctx.createGain();i.type="sawtooth";const n=e+t*.09;i.frequency.setValueAtTime(420+t*190,n),i.frequency.exponentialRampToValueAtTime(860+t*240,n+.16);const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.value=1500,a.Q.value=2,s.gain.setValueAtTime(.18,n),s.gain.exponentialRampToValueAtTime(.001,n+.22),i.connect(a),a.connect(s),s.connect(this.masterGain),i.start(n),i.stop(n+.24)}}playSkyfallSummon(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(115,e),t.frequency.exponentialRampToValueAtTime(42,e+.85);const s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.setValueAtTime(680,e),s.frequency.exponentialRampToValueAtTime(180,e+.85),i.gain.setValueAtTime(.45,e),i.gain.exponentialRampToValueAtTime(.001,e+.9),t.connect(s),s.connect(i),i.connect(this.masterGain),t.start(e),t.stop(e+.92);const n=this.ctx.createOscillator(),a=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(740,e),n.frequency.exponentialRampToValueAtTime(520,e+.78),a.gain.setValueAtTime(.18,e),a.gain.exponentialRampToValueAtTime(.001,e+.82),n.connect(a),a.connect(this.masterGain),n.start(e),n.stop(e+.84)}playBlinkAimStart(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(520,e),t.frequency.exponentialRampToValueAtTime(340,e+.16),i.gain.setValueAtTime(.001,e),i.gain.linearRampToValueAtTime(.16,e+.03),i.gain.exponentialRampToValueAtTime(.001,e+.18),t.connect(i),i.connect(this.masterGain),t.start(e),t.stop(e+.2)}playArcaneBlink(e="warp"){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime,i=this.ctx.createOscillator(),s=this.ctx.createGain();if(i.type="sine",i.frequency.setValueAtTime(52,t),i.frequency.exponentialRampToValueAtTime(e==="ambush"?240:185,t+.045),i.frequency.exponentialRampToValueAtTime(34,t+.24),s.gain.setValueAtTime(.08,t),s.gain.linearRampToValueAtTime(.56,t+.048),s.gain.exponentialRampToValueAtTime(.001,t+.28),i.connect(s),s.connect(this.masterGain),i.start(t),i.stop(t+.3),this.noiseBuffer){const a=this.ctx.createBufferSource();a.buffer=this.noiseBuffer;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(e==="phase"?5400:4200,t+.03),r.frequency.exponentialRampToValueAtTime(920,t+.22),r.Q.value=3.6;const l=this.ctx.createGain();l.gain.setValueAtTime(.38,t+.03),l.gain.exponentialRampToValueAtTime(.001,t+.24),a.connect(r),r.connect(l),l.connect(this.masterGain),a.start(t+.03),a.stop(t+.25)}(e==="ambush"?[880,1318,1760,2637]:e==="phase"?[740,1174,1661,2217]:[659,987,1480,2093]).forEach((a,r)=>{if(!this.ctx||!this.masterGain)return;const l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=r===0?"sine":"triangle";const h=t+.038+r*.016;l.frequency.setValueAtTime(a,h),l.frequency.exponentialRampToValueAtTime(a*1.12,h+.22),c.gain.setValueAtTime(.15-r*.022,h),c.gain.exponentialRampToValueAtTime(.001,h+.28),l.connect(c),c.connect(this.masterGain),l.start(h),l.stop(h+.3)})}playDecoyShatter(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime;[1480,1980,2640,3120].forEach((i,s)=>{if(!this.ctx||!this.masterGain)return;const n=this.ctx.createOscillator(),a=this.ctx.createGain();n.type="triangle";const r=e+s*.02;n.frequency.setValueAtTime(i,r),n.frequency.exponentialRampToValueAtTime(i*.78,r+.2),a.gain.setValueAtTime(.12,r),a.gain.exponentialRampToValueAtTime(.001,r+.22),n.connect(a),a.connect(this.masterGain),n.start(r),n.stop(r+.24)})}playGrimoireSwap(e){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime;if(this.noiseBuffer){const s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(e?1600:1200,t),n.frequency.exponentialRampToValueAtTime(e?2800:3400,t+.14),n.Q.value=2.2;const a=this.ctx.createGain();a.gain.setValueAtTime(.001,t),a.gain.linearRampToValueAtTime(.18,t+.025),a.gain.exponentialRampToValueAtTime(.001,t+.16),s.connect(n),n.connect(a),a.connect(this.masterGain),s.start(t),s.stop(t+.18)}(e?[587.3,739.9,1174.6]:[523.25,783.99,1318.5]).forEach((s,n)=>{if(!this.ctx||!this.masterGain)return;const a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type=n===0?"triangle":"sine";const l=t+n*.032;a.frequency.setValueAtTime(s,l),a.frequency.exponentialRampToValueAtTime(s*1.03,l+.24),r.gain.setValueAtTime(.001,l),r.gain.linearRampToValueAtTime(.14-n*.02,l+.014),r.gain.exponentialRampToValueAtTime(.001,l+.28),a.connect(r),r.connect(this.masterGain),a.start(l),a.stop(l+.3)})}playDismantleCharge(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(340,e),t.frequency.exponentialRampToValueAtTime(1480,e+.44);const s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(1200,e),s.frequency.exponentialRampToValueAtTime(3600,e+.44),s.Q.value=5.5,i.gain.setValueAtTime(.001,e),i.gain.linearRampToValueAtTime(.16,e+.08),i.gain.exponentialRampToValueAtTime(.001,e+.48),t.connect(s),s.connect(i),i.connect(this.masterGain),t.start(e),t.stop(e+.5)}playDismantleRelease(e){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime;if(this.noiseBuffer){const r=this.ctx.createBufferSource();r.buffer=this.noiseBuffer;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(5200,t),l.frequency.exponentialRampToValueAtTime(1100,t+.22),l.Q.value=1.6;const c=this.ctx.createGain();c.gain.setValueAtTime(.52,t),c.gain.exponentialRampToValueAtTime(.001,t+.26),r.connect(l),l.connect(c),c.connect(this.masterGain),r.start(t),r.stop(t+.28)}const i=this.ctx.createOscillator(),s=this.ctx.createGain();i.type="triangle",i.frequency.setValueAtTime(2480,t),i.frequency.exponentialRampToValueAtTime(1320,t+.34),s.gain.setValueAtTime(.24,t),s.gain.exponentialRampToValueAtTime(.001,t+.36),i.connect(s),s.connect(this.masterGain),i.start(t),i.stop(t+.38);const n=this.ctx.createOscillator(),a=this.ctx.createGain();if(n.type="sine",n.frequency.setValueAtTime(145,t+.04),n.frequency.exponentialRampToValueAtTime(28,t+.52),a.gain.setValueAtTime(.001,t),a.gain.linearRampToValueAtTime(.62,t+.055),a.gain.exponentialRampToValueAtTime(.001,t+.56),n.connect(a),a.connect(this.masterGain),n.start(t),n.stop(t+.58),e>0&&this.noiseBuffer){const r=this.ctx.createBufferSource();r.buffer=this.noiseBuffer;const l=this.ctx.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(420,t+.14),l.frequency.exponentialRampToValueAtTime(95,t+.78);const c=this.ctx.createGain();c.gain.setValueAtTime(.001,t+.12),c.gain.linearRampToValueAtTime(.32,t+.22),c.gain.exponentialRampToValueAtTime(.001,t+.82),r.connect(l),l.connect(c),c.connect(this.masterGain),r.start(t+.12),r.stop(t+.85)}}playCleaveRazor(e=!1){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime;if(this.noiseBuffer){const a=this.ctx.createBufferSource();a.buffer=this.noiseBuffer;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(e?6400:5200,t),r.frequency.exponentialRampToValueAtTime(1400,t+.085),r.Q.value=2.4;const l=this.ctx.createGain();l.gain.setValueAtTime(e?.28:.2,t),l.gain.exponentialRampToValueAtTime(.001,t+.095),a.connect(r),r.connect(l),l.connect(this.masterGain),a.start(t),a.stop(t+.1)}const i=this.ctx.createOscillator(),s=this.ctx.createGain();i.type="triangle";const n=(e?2600:2100)+Math.random()*420;i.frequency.setValueAtTime(n,t),i.frequency.exponentialRampToValueAtTime(680,t+.075),s.gain.setValueAtTime(e?.13:.09,t),s.gain.exponentialRampToValueAtTime(.001,t+.08),i.connect(s),s.connect(this.masterGain),i.start(t),i.stop(t+.085)}playCleaveWebEtch(e=!1){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime,i=e?5:4;for(let s=0;s<i;s++){const n=s*.032,a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="sawtooth";const l=3200+s*380+(e?500:0);a.frequency.setValueAtTime(l,t+n),a.frequency.exponentialRampToValueAtTime(1150,t+n+.028),r.gain.setValueAtTime(.095,t+n),r.gain.exponentialRampToValueAtTime(.001,t+n+.032),a.connect(r),r.connect(this.masterGain),a.start(t+n),a.stop(t+n+.036)}if(this.noiseBuffer){const s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="highpass",n.frequency.setValueAtTime(3400,t);const a=this.ctx.createGain();a.gain.setValueAtTime(.18,t),a.gain.exponentialRampToValueAtTime(.001,t+.15),s.connect(n),n.connect(a),a.connect(this.masterGain),s.start(t),s.stop(t+.16)}}playCleaveShatter(e,t=!1){if(!this.ctx||!this.masterGain)return;const i=this.ctx.currentTime,s=this.ctx.createOscillator(),n=this.ctx.createGain();if(s.type="sine",s.frequency.setValueAtTime(e?210:165,i),s.frequency.exponentialRampToValueAtTime(38,i+.19),n.gain.setValueAtTime(t?.44:.34,i),n.gain.exponentialRampToValueAtTime(.001,i+.21),s.connect(n),n.connect(this.masterGain),s.start(i),s.stop(i+.22),this.noiseBuffer){const a=this.ctx.createBufferSource();a.buffer=this.noiseBuffer;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(e?3800:1600,i),r.frequency.exponentialRampToValueAtTime(e?1200:380,i+.24),r.Q.value=1.1;const l=this.ctx.createGain();l.gain.setValueAtTime(t?.38:.28,i),l.gain.exponentialRampToValueAtTime(.001,i+.26),a.connect(r),r.connect(l),l.connect(this.masterGain),a.start(i),a.stop(i+.28)}}playFugaOpen(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(520,e),t.frequency.exponentialRampToValueAtTime(340,e+.52),i.gain.setValueAtTime(.22,e),i.gain.exponentialRampToValueAtTime(.001,e+.56),t.connect(i),i.connect(this.masterGain),t.start(e),t.stop(e+.58);const s=this.ctx.createOscillator(),n=this.ctx.createGain();s.type="sawtooth",s.frequency.setValueAtTime(95,e),s.frequency.exponentialRampToValueAtTime(310,e+.6);const a=this.ctx.createBiquadFilter();if(a.type="lowpass",a.frequency.setValueAtTime(320,e),a.frequency.exponentialRampToValueAtTime(1650,e+.6),n.gain.setValueAtTime(.02,e),n.gain.linearRampToValueAtTime(.24,e+.54),n.gain.exponentialRampToValueAtTime(.001,e+.64),s.connect(a),a.connect(n),n.connect(this.masterGain),s.start(e),s.stop(e+.66),this.noiseBuffer){const r=this.ctx.createBufferSource();r.buffer=this.noiseBuffer;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(520,e),l.frequency.exponentialRampToValueAtTime(2400,e+.6),l.Q.value=1.4;const c=this.ctx.createGain();c.gain.setValueAtTime(.04,e),c.gain.linearRampToValueAtTime(.32,e+.52),c.gain.exponentialRampToValueAtTime(.001,e+.64),r.connect(l),l.connect(c),c.connect(this.masterGain),r.start(e),r.stop(e+.66)}}playFugaRelease(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();if(t.type="triangle",t.frequency.setValueAtTime(420,e),t.frequency.exponentialRampToValueAtTime(85,e+.24),i.gain.setValueAtTime(.45,e),i.gain.exponentialRampToValueAtTime(.001,e+.26),t.connect(i),i.connect(this.masterGain),t.start(e),t.stop(e+.28),this.noiseBuffer){const s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(2800,e),n.frequency.exponentialRampToValueAtTime(620,e+.42),n.Q.value=.9;const a=this.ctx.createGain();a.gain.setValueAtTime(.46,e),a.gain.exponentialRampToValueAtTime(.001,e+.46),s.connect(n),n.connect(a),a.connect(this.masterGain),s.start(e),s.stop(e+.48)}}playFugaDetonate(e){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime,i=1+Math.min(5,e)*.06,s=this.ctx.createOscillator(),n=this.ctx.createGain();s.type="sine",s.frequency.setValueAtTime(260,t),s.frequency.exponentialRampToValueAtTime(52,t+.06),n.gain.setValueAtTime(.28,t),n.gain.exponentialRampToValueAtTime(.001,t+.065),s.connect(n),n.connect(this.masterGain),s.start(t),s.stop(t+.07);const a=this.ctx.createOscillator(),r=this.ctx.createGain();if(a.type="sine",a.frequency.setValueAtTime(165,t+.055),a.frequency.exponentialRampToValueAtTime(24,t+.95),r.gain.setValueAtTime(.001,t),r.gain.linearRampToValueAtTime(Math.min(.88,.72*i),t+.075),r.gain.exponentialRampToValueAtTime(.001,t+1.15),a.connect(r),r.connect(this.masterGain),a.start(t+.05),a.stop(t+1.18),this.noiseBuffer){const l=this.ctx.createBufferSource();l.buffer=this.noiseBuffer;const c=this.ctx.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(2200,t+.055),c.frequency.exponentialRampToValueAtTime(340,t+1.65);const h=this.ctx.createGain();h.gain.setValueAtTime(.001,t),h.gain.linearRampToValueAtTime(Math.min(.68,.54*i),t+.09),h.gain.exponentialRampToValueAtTime(.001,t+1.8),l.connect(c),c.connect(h),h.connect(this.masterGain),l.start(t+.05),l.stop(t+1.85)}}playWcsChant(e){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime,i=this.ctx.createOscillator(),s=this.ctx.createGain();i.type="sawtooth";const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(110+e*35,t);const a=e===1?38:e===2?44:52;i.frequency.setValueAtTime(a,t),i.frequency.exponentialRampToValueAtTime(a*.78,t+.52),s.gain.setValueAtTime(.001,t),s.gain.linearRampToValueAtTime(.32+e*.06,t+.04),s.gain.exponentialRampToValueAtTime(.001,t+.56),i.connect(n),n.connect(s),s.connect(this.masterGain),i.start(t),i.stop(t+.58);const r=e===1?392:e===2?466:554,l=e===3?[r,r*1.414,r*.5]:[r,r*1.189];for(const c of l){const h=this.ctx.createOscillator(),u=this.ctx.createGain();h.type="triangle",h.frequency.setValueAtTime(c,t),h.frequency.exponentialRampToValueAtTime(c*.92,t+.44),u.gain.setValueAtTime(.001,t),u.gain.linearRampToValueAtTime(.14+e*.025,t+.014),u.gain.exponentialRampToValueAtTime(.001,t+.48),h.connect(u),u.connect(this.masterGain),h.start(t),h.stop(t+.5)}if(this.noiseBuffer){const c=this.ctx.createBufferSource();c.buffer=this.noiseBuffer;const h=this.ctx.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(1600*e,t),h.Q.value=3.8;const u=this.ctx.createGain();u.gain.setValueAtTime(.001,t),u.gain.linearRampToValueAtTime(.16+e*.05,t+.015),u.gain.exponentialRampToValueAtTime(.001,t+.28),c.connect(h),h.connect(u),u.connect(this.masterGain),c.start(t),c.stop(t+.3)}}playWcsRelease(e){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime,i=1+Math.min(.42,e*.09),s=this.ctx.createOscillator(),n=this.ctx.createGain();s.type="sine",s.frequency.setValueAtTime(2800,t),s.frequency.exponentialRampToValueAtTime(420,t+.045),n.gain.setValueAtTime(.28,t),n.gain.exponentialRampToValueAtTime(.001,t+.05),s.connect(n),n.connect(this.masterGain),s.start(t),s.stop(t+.055);const a=t+.072;for(const c of[3800,2680]){const h=this.ctx.createOscillator(),u=this.ctx.createGain();h.type="sawtooth",h.frequency.setValueAtTime(c,a),h.frequency.exponentialRampToValueAtTime(115,a+.62);const d=this.ctx.createBiquadFilter();d.type="bandpass",d.frequency.setValueAtTime(c*.75,a),d.frequency.exponentialRampToValueAtTime(320,a+.62),d.Q.value=2.6,u.gain.setValueAtTime(.001,t),u.gain.setValueAtTime(.001,a-.005),u.gain.linearRampToValueAtTime(.34*i,a+.012),u.gain.exponentialRampToValueAtTime(.001,a+.68),h.connect(d),d.connect(u),u.connect(this.masterGain),h.start(a),h.stop(a+.7)}const r=this.ctx.createOscillator(),l=this.ctx.createGain();if(r.type="sine",r.frequency.setValueAtTime(135,a),r.frequency.exponentialRampToValueAtTime(20,a+1.85),l.gain.setValueAtTime(.001,t),l.gain.setValueAtTime(.001,a-.005),l.gain.linearRampToValueAtTime(Math.min(.95,.86*i),a+.025),l.gain.exponentialRampToValueAtTime(.001,a+2.15),r.connect(l),l.connect(this.masterGain),r.start(a),r.stop(a+2.2),this.noiseBuffer){const c=this.ctx.createBufferSource();c.buffer=this.noiseBuffer;const h=this.ctx.createBiquadFilter();h.type="lowpass",h.frequency.setValueAtTime(5600,a),h.frequency.exponentialRampToValueAtTime(160,a+1.75);const u=this.ctx.createGain();u.gain.setValueAtTime(.001,t),u.gain.setValueAtTime(.001,a-.005),u.gain.linearRampToValueAtTime(Math.min(.78,.65*i),a+.022),u.gain.exponentialRampToValueAtTime(.001,a+1.85),c.connect(h),h.connect(u),u.connect(this.masterGain),c.start(a),c.stop(a+1.9)}}playBuildingCollapse(e=.75){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const t=this.ctx.currentTime,i=this.ctx.createBufferSource();i.buffer=this.noiseBuffer;const s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.setValueAtTime(290,t),s.frequency.exponentialRampToValueAtTime(68,t+.55);const n=this.ctx.createGain();n.gain.setValueAtTime(.38*e,t),n.gain.exponentialRampToValueAtTime(.001,t+.6),i.connect(s),s.connect(n),n.connect(this.masterGain),i.start(t),i.stop(t+.62)}}class Bg{renderer;sceneRT;bloomRT1;bloomRT2;quadScene;quadCamera;quadMesh;brightPassMat;blurPassMat;compositeMat;impactStyle="none";impactTimer=0;impactDuration=.16;impactCenter=new ge(.5,.5);impactSeed=0;chromaStrength=0;flashStrength=0;speedLinesStrength=0;impactDustStrength=0;spaceWarpTimer=0;spaceWarpDur=.36;slashAngle=0;blinkWarpTimer=0;blinkWarpDur=.34;blinkAimActive=0;worldSplitTimer=0;worldSplitDur=.9;wcsChantActive=0;wcsAftermathTimer=0;wcsAftermathDur=3.8;elapsedTime=0;bloomScale;constructor(e,t,i,s=!1){this.renderer=e,this.bloomScale=s?.32:.42;const a=e.capabilities.isWebGL2&&(e.extensions.has("EXT_color_buffer_float")||e.extensions.has("EXT_color_buffer_half_float"))?Ks:vi,r={minFilter:Yt,magFilter:Yt,format:Qt,type:a,depthBuffer:!0},l={minFilter:Yt,magFilter:Yt,format:Qt,type:a,depthBuffer:!1};this.sceneRT=new mi(t,i,r);const c=Math.max(2,Math.floor(t*this.bloomScale)),h=Math.max(2,Math.floor(i*this.bloomScale));this.bloomRT1=new mi(c,h,l),this.bloomRT2=new mi(c,h,l),this.quadScene=new fh,this.quadCamera=new Xr(-1,1,1,-1,0,1);const u=`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `;this.brightPassMat=new Ue({uniforms:{tDiffuse:{value:null},uThreshold:{value:.72}},vertexShader:u,fragmentShader:`
        uniform sampler2D tDiffuse;
        uniform float uThreshold;
        varying vec2 vUv;
        void main() {
          vec3 col = texture2D(tDiffuse, vUv).rgb;
          float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
          float maxC = max(col.r, max(col.g, col.b));
          float sat = maxC - min(col.r, min(col.g, col.b));
          // Let saturated bright cyan/gold magic & emissives bloom cleanly without blowing out the grey floor
          float metric = max(lum, maxC * 0.88 + sat * 0.25);
          float contrib = smoothstep(uThreshold, uThreshold + 0.30, metric);
          gl_FragColor = vec4(col * contrib, 1.0);
        }
      `,depthTest:!1,depthWrite:!1}),this.blurPassMat=new Ue({uniforms:{tDiffuse:{value:null},uDirection:{value:new ge(1/c,0)}},vertexShader:u,fragmentShader:`
        uniform sampler2D tDiffuse;
        uniform vec2 uDirection;
        varying vec2 vUv;
        void main() {
          vec3 sum = texture2D(tDiffuse, vUv).rgb * 0.227027;
          sum += texture2D(tDiffuse, vUv + uDirection * 1.384615).rgb * 0.316216;
          sum += texture2D(tDiffuse, vUv - uDirection * 1.384615).rgb * 0.316216;
          sum += texture2D(tDiffuse, vUv + uDirection * 3.230769).rgb * 0.070270;
          sum += texture2D(tDiffuse, vUv - uDirection * 3.230769).rgb * 0.070270;
          gl_FragColor = vec4(sum, 1.0);
        }
      `,depthTest:!1,depthWrite:!1}),this.compositeMat=new Ue({uniforms:{tScene:{value:null},tBloom:{value:null},uResolution:{value:new ge(t,i)},uTime:{value:0},uBloomStrength:{value:.78},uChroma:{value:0},uFlash:{value:0},uSpeedLines:{value:0},uImpactDust:{value:0},uSpaceWarp:{value:0},uSlashAngle:{value:0},uBlinkWarp:{value:0},uBlinkAim:{value:0},uWorldSplit:{value:0},uWcsChant:{value:0},uWcsAftermath:{value:0},uImpactMode:{value:0},uImpactFade:{value:1},uImpactCenter:{value:new ge(.5,.5)},uImpactSeed:{value:0}},vertexShader:u,fragmentShader:`
        uniform sampler2D tScene;
        uniform sampler2D tBloom;
        uniform vec2 uResolution;
        uniform float uTime;
        uniform float uBloomStrength;
        uniform float uChroma;
        uniform float uFlash;
        uniform float uSpeedLines;
        uniform float uImpactDust;
        uniform float uSpaceWarp;
        uniform float uSlashAngle;
        uniform float uBlinkWarp;
        uniform float uBlinkAim;
        uniform float uWorldSplit;
        uniform float uWcsChant;
        uniform float uWcsAftermath;
        uniform int uImpactMode;
        uniform float uImpactFade;
        uniform vec2 uImpactCenter;
        uniform float uImpactSeed;
        varying vec2 vUv;

        float hash12(vec2 p) {
          vec3 p3 = fract(vec3(p.xyx) * 0.1031);
          p3 += dot(p3, p3.yzx + 33.33);
          return fract((p3.x + p3.y) * p3.z);
        }

        float noise1D(float x) {
          float i = floor(x);
          float f = fract(x);
          float u = f * f * (3.0 - 2.0 * f);
          return mix(hash12(vec2(i, 1.7)), hash12(vec2(i + 1.0, 1.7)), u);
        }

        // Detect dark scene geometry (monolith towers, dark rocks, horizon band, cast shadows)
        // vs bright sky/concrete floor
        float sampleDarkGeo(vec2 p) {
          vec2 cp = clamp(p, vec2(0.001), vec2(0.999));
          vec3 s = texture2D(tScene, cp).rgb;
          float lum = dot(s, vec3(0.299, 0.587, 0.114));
          // Also catch vivid crimson player body / dark blue horizon band cleanly
          float isDark = 1.0 - smoothstep(0.41, 0.50, lum);
          // Exclude super-bright hot emissive fire/beams from dark silhouette
          float hot = step(0.85, s.r) * step(0.28, s.r - s.b);
          return clamp(isDark * (1.0 - hot), 0.0, 1.0);
        }

        // Detect pure-white ribbon trail / bright sparks / hot fiery emissives for Selective Color Pop (v1 f165-f168!)
        void detectEmissives(vec3 s, vec3 b, out float isWhiteTrail, out float isHotFire, out vec3 hotColor) {
          vec3 combined = s + b * 0.75;
          float maxC = max(s.r, max(s.g, s.b));
          float minC = min(s.r, min(s.g, s.b));
          float sat = maxC - minC;
          // Pure blazing white trail or flash core (high luma, very low saturation)
          isWhiteTrail = smoothstep(0.90, 0.97, minC) * (1.0 - smoothstep(0.08, 0.22, sat));

          // Selective Color Pop: fiery orange/red/gold magic (Boss sigil, fireballs, solar beams, hot blast cores!)
          float warmth = combined.r - combined.b;
          isHotFire = smoothstep(0.46, 0.82, combined.r) * smoothstep(0.16, 0.36, warmth);
          float heatCore = smoothstep(0.52, 1.05, combined.g);
          vec3 crimson = vec3(1.0, 0.16, 0.03);
          vec3 emberGold = vec3(1.0, 0.68, 0.12);
          vec3 whiteGold = vec3(1.0, 0.95, 0.56);
          hotColor = mix(crimson, emberGold, heatCore);
          hotColor = mix(hotColor, whiteGold, smoothstep(0.88, 1.35, combined.r + combined.g * 0.5));
        }

        void main() {
          vec2 uv = vUv;
          vec2 aspect = vec2(uResolution.x / max(1.0, uResolution.y), 1.0);
          vec2 fromCenter = (uv - 0.5) * aspect;
          float distCenter = length(fromCenter);

          // WORLD-CUTTING SLASH: REAL SCREEN-SPACE REALITY SPLIT (both halves of the screen shear & separate violently!)
          float wcsSeamMask = 0.0;
          float wcsSeamRim = 0.0;
          float wcsSeamVein = 0.0;
          if (uWorldSplit > 0.001) {
            float csW = cos(uSlashAngle);
            float snW = sin(uSlashAngle);
            vec2 rotW = vec2(fromCenter.x * csW + fromCenter.y * snW, -fromCenter.x * snW + fromCenter.y * csW);
            float splitSide = rotW.y >= 0.0 ? 1.0 : -1.0;
            float jagW = (noise1D(rotW.x * 36.0 + uImpactSeed * 3.1) - 0.5) * 0.0095 * uWorldSplit
                       + (noise1D(rotW.x * 114.0 - uImpactSeed * 7.4) - 0.5) * 0.0035 * uWorldSplit;
            float seamDist = abs(rotW.y + jagW);
            float splitAmt = pow(uWorldSplit, 0.62);
            // Violent tangential reality shear + perpendicular abyssal opening!
            vec2 cutTangent = vec2(csW, snW) / aspect;
            vec2 cutNormal  = vec2(-snW, csW) / aspect;
            uv += cutTangent * splitSide * (0.092 * splitAmt);
            uv -= cutNormal  * splitSide * (0.020 * splitAmt);
            uv = clamp(uv, vec2(0.001), vec2(0.999));

            float halfGap = 0.0035 + 0.026 * splitAmt;
            wcsSeamMask = 1.0 - smoothstep(halfGap * 0.50, halfGap * 1.02, seamDist);
            wcsSeamRim  = (1.0 - smoothstep(halfGap * 0.80, halfGap * 2.45, seamDist)) * (1.0 - wcsSeamMask * 0.85);
            wcsSeamVein = smoothstep(0.62, 0.90, noise1D(rotW.x * 86.0 + uTime * 18.0)) * wcsSeamMask;
          }

          // Dismantle Post-Cut Space-Warp Bubble Refraction Wave (exact reference4 f160-f161 & f336-f337!)
          float warpRingVis = 0.0;
          if (uSpaceWarp > 0.001 && uImpactMode == 0) {
            float prog = 1.0 - uSpaceWarp; // 0 -> 1 expanding outward
            float ringR = mix(0.08, 1.32, prog);
            float bandW = mix(0.16, 0.24, prog);
            float band = 1.0 - smoothstep(0.0, bandW, abs(distCenter - ringR));
            float ripple = sin((distCenter - ringR) * 34.0) * band * uSpaceWarp;
            vec2 warpDir = fromCenter / max(0.001, distCenter);
            uv += warpDir * ripple * 0.036;
            // Secondary subtle shockwave ring line highlight
            float crispRing = 1.0 - smoothstep(0.0, 0.022, abs(distCenter - ringR));
            float innerRing = 1.0 - smoothstep(0.0, 0.016, abs(distCenter - ringR * 0.72));
            warpRingVis = (crispRing * 0.55 + innerRing * 0.35) * uSpaceWarp;
          }

          // Arcane Blink Spatial Folding Lens Pull + Refractive Glass Ripple Ring!
          float blinkRingVis = 0.0;
          if (uBlinkWarp > 0.001 && uImpactMode == 0) {
            float prog = 1.0 - uBlinkWarp; // 0 -> 1
            float pull = sin(clamp(uBlinkWarp * 3.14159, 0.0, 3.14159)) * 0.095;
            float ringR = mix(0.06, 1.38, prog);
            float ringBand = 1.0 - smoothstep(0.0, 0.16, abs(distCenter - ringR));
            float ripple = sin((distCenter - ringR) * 42.0) * ringBand * uBlinkWarp * 0.032;
            vec2 warpDir = fromCenter / max(0.001, distCenter);
            uv -= warpDir * (pull * smoothstep(0.06, 0.85, distCenter) - ripple);
            blinkRingVis = (1.0 - smoothstep(0.0, 0.024, abs(distCenter - ringR))) * uBlinkWarp;
          }

          vec2 dir = normalize(uv - 0.5 + 1e-5);
          float ca = (uChroma + uSpaceWarp * 0.95 + uBlinkWarp * 2.2) * distCenter * 0.018;
          vec3 col;
          col.r = texture2D(tScene, uv + dir * ca).r;
          col.g = texture2D(tScene, uv).g;
          col.b = texture2D(tScene, uv - dir * ca).b;

          vec3 bloom = texture2D(tBloom, uv).rgb;
          col += bloom * uBloomStrength;
          if (warpRingVis > 0.005) {
            col = mix(col, vec3(0.88, 0.96, 1.0), clamp(warpRingVis * 0.42, 0.0, 0.42));
          }
          // Subtle violet-indigo spatial focus vignette while holding Slow-Mo Blink Beacon!
          if (uBlinkAim > 0.01 && uImpactMode == 0) {
            float vig = smoothstep(0.28, 0.96, distCenter) * uBlinkAim;
            col = mix(col, col * vec3(0.72, 0.68, 1.18) + vec3(0.16, 0.05, 0.30), vig * 0.62);
          }
          // KING OF CURSES — Villain Eclipse Pressure during 3-Stage Chant & Post-Bisection Aftermath!
          float dreadLvl = max(uWcsChant, uWcsAftermath * 0.68);
          if (dreadLvl > 0.01 && uImpactMode == 0) {
            float vigW = smoothstep(0.16, 1.05, distCenter) * dreadLvl;
            float lumaW = dot(col, vec3(0.299, 0.587, 0.114));
            // Strip cheerful daylight saturation -> cold obsidian-crimson villain atmosphere!
            vec3 coldDark = mix(col, vec3(lumaW) * vec3(0.76, 0.58, 0.64), dreadLvl * 0.68);
            // Darken bright sky heavily during chant so the world feels eclipsed by cursed pressure!
            float skyCrush = smoothstep(0.45, 0.95, lumaW) * uWcsChant * 0.56;
            coldDark *= (1.0 - skyCrush);
            // Pulsing dark-blood cursed aura creeping in from screen borders
            float edgePulse = 0.82 + 0.18 * sin(uTime * 14.0 + distCenter * 9.0);
            vec3 borderDread = mix(vec3(0.02, 0.004, 0.012), vec3(0.24, 0.012, 0.045), edgePulse * 0.45);
            col = mix(coldDark, borderDread, clamp(vigW * 0.86, 0.0, 0.88));
          }
          // World-Cutting Slash Post-Impact Lingering Void Seam across the split screen!
          if (uWorldSplit > 0.005 && uImpactMode == 0) {
            vec3 rimCol = mix(vec3(1.0, 0.06, 0.20), vec3(1.0, 0.98, 0.99), smoothstep(0.20, 0.82, uWorldSplit));
            col = mix(col, rimCol * 1.65, clamp(wcsSeamRim * uWorldSplit * 1.35, 0.0, 1.0));
            vec3 abyssVoid = vec3(0.006, 0.003, 0.014) + vec3(1.0, 0.08, 0.22) * wcsSeamVein * 1.15;
            col = mix(col, abyssVoid, clamp(wcsSeamMask * smoothstep(0.03, 0.26, uWorldSplit), 0.0, 1.0));
          }
          // 2-Frame Anime Dimensional Snap: brief high-contrast Void-Violet Inversion + Prism Ripple!
          if (uBlinkWarp > 0.01 && uImpactMode == 0) {
            float snapT = smoothstep(0.76, 0.96, uBlinkWarp);
            if (snapT > 0.01) {
              vec3 invCol = vec3(1.0) - col;
              vec3 voidTint = mix(invCol * vec3(0.78, 0.46, 1.15), vec3(0.12, 0.04, 0.26), 0.28);
              col = mix(col, voidTint, snapT * 0.72);
            }
            float edgeFlash = smoothstep(0.24, 0.96, distCenter) * uBlinkWarp;
            col += vec3(0.55, 0.25, 0.98) * edgeFlash * 0.55;
            if (blinkRingVis > 0.005) {
              col = mix(col, vec3(0.78, 0.55, 1.0) * 1.4, clamp(blinkRingVis * 0.65, 0.0, 0.65));
            }
          }

          // Subtle anime radial speed lines during supersonic dashes & knockback flights
          if (uSpeedLines > 0.02 && uImpactMode == 0) {
            float angle = atan(fromCenter.y, fromCenter.x);
            float rays = sin(angle * 46.0 + uTime * 34.0) * sin(angle * 23.0 - uTime * 21.0);
            float streak = smoothstep(0.76, 0.98, rays) * smoothstep(0.32, 0.85, distCenter);
            col = mix(col, vec3(1.0), streak * uSpeedLines * 0.42);
          }

          // =========================================================================
          // EXACT 4-STAGE VIDEO-FAITHFUL IMPACT FRAMES (reference.mp4 & reference2.mp4)
          // =========================================================================
          if (uImpactMode > 0) {
            vec2 rawDelta = uv - uImpactCenter;
            vec2 delta = rawDelta * aspect;
            float r = length(delta);
            float ang = atan(delta.y, delta.x);
            vec2 radDir = rawDelta / max(0.001, length(rawDelta));

            vec3 rawScene = texture2D(tScene, uv).rgb;
            float isWhiteTrail, isHotFire;
            vec3 hotColor;
            detectEmissives(rawScene, bloom, isWhiteTrail, isHotFire, hotColor);

            // Pixel-crisp stipple noise along radial rays
            float angBucketFine = floor(ang * 220.0);
            float angBucketMed  = floor(ang * 58.0);
            float angBucketWide = floor(ang * 19.0);
            float rayHashFine   = hash12(vec2(angBucketFine, uImpactSeed));
            float rayHashMed    = hash12(vec2(angBucketMed, uImpactSeed + 4.1));
            float rayHashWide   = hash12(vec2(angBucketWide, uImpactSeed + 9.3));
            float pxHash        = hash12(floor(gl_FragCoord.xy * 0.75) + uImpactSeed * 17.0);

            // -----------------------------------------------------------------------
            // STAGE 1: WHITE BG + RADIALLY-STIPPLED BLACK MONOLITHS + DENSE RADIAL
            // INK NEEDLE/STIPPLE STARBURST (Exact match to v1_f22 & v2_f287!)
            // -----------------------------------------------------------------------
            if (uImpactMode == 1) {
              // Sample actual scene geometry with radial shaggy ink-bristle jitter along rays!
              float jitterLen = (rayHashFine - 0.35) * 0.042 + (pxHash - 0.5) * 0.016;
              float darkMain = sampleDarkGeo(uv - radDir * jitterLen);
              // Second shorter sample thickens & stipples silhouette edges like real ink bristles
              float darkEdge = sampleDarkGeo(uv - radDir * (jitterLen * 1.9 + 0.012));
              float stippleMask = step(0.46, hash12(vec2(angBucketFine, floor(r * 190.0) + uImpactSeed)));
              float silhouette = max(darkMain, darkEdge * stippleMask);

              // Dense radial black ink needle / halftone starburst centered on uImpactCenter!
              // Tiny dark core dot -> brief white inner ring -> dense black grainy radial burst -> feathers out
              float needleFreq1 = sin(ang * 175.0 + uImpactSeed * 5.0);
              float needleFreq2 = sin(ang * 93.0 - uImpactSeed * 3.2);
              float needleVal = (needleFreq1 * 0.5 + 0.5) * 0.65 + (needleFreq2 * 0.5 + 0.5) * 0.35;
              // Radial dash/stipple breakup along each ink ray
              float dashBreak = hash12(vec2(floor(ang * 195.0), floor(r * 160.0 + uImpactSeed * 7.0)));
              float ringEnvelope = smoothstep(0.025, 0.14, r) * (1.0 - smoothstep(0.28, 0.78 + rayHashFine * 0.35, r));
              float innerCoreDot = 1.0 - smoothstep(0.012, 0.022, r);
              float radialInk = step(0.32, needleVal * (0.45 + 0.75 * dashBreak) * ringEnvelope * 1.85);

              // Also add crisp full-screen fine radial anime speed lines like v2_f287!
              float longLines = step(0.84, rayHashFine) * step(0.24, dashBreak) * smoothstep(0.08, 0.25, r);
              float burstMask = clamp(innerCoreDot + radialInk + longLines * 0.85, 0.0, 1.0);

              vec3 outCol = vec3(1.0);
              outCol = mix(outCol, vec3(0.0), clamp(silhouette + burstMask, 0.0, 1.0));

              // Crisp pure-white motion slash lines & white player trail cutting cleanly through black silhouettes!
              float whiteSlash = step(0.965, rayHashMed) * smoothstep(0.05, 0.15, r);
              outCol = mix(outCol, vec3(1.0), clamp(isWhiteTrail + whiteSlash, 0.0, 1.0));

              // Selective Color Pop: Boss sigil & flaming projectiles blaze vividly crimson-gold over stark B&W (v1 f165!)
              if (isHotFire > 0.14) {
                outCol = mix(outCol, hotColor, smoothstep(0.14, 0.55, isHotFire));
              }
              col = outCol;
            }
            // -----------------------------------------------------------------------
            // STAGE 2: PITCH-BLACK CENTER + MASSIVE JAGGED WHITE RADIAL EDGE SPIKES
            // + PURE WHITE TRAIL & SPARKS (Exact match to v1_f23!)
            // -----------------------------------------------------------------------
            else if (uImpactMode == 2) {
              // Huge angular jagged white manga spikes stabbing inward from all screen edges!
              float saw = 1.0 - abs(fract(ang * 7.5 / 3.14159 + uImpactSeed * 0.37) * 2.0 - 1.0);
              float saw2 = 1.0 - abs(fract(ang * 16.0 / 3.14159 - uImpactSeed * 0.61) * 2.0 - 1.0);
              float edgeThresh = 0.32 + saw * 0.34 + saw2 * 0.16 + rayHashWide * 0.12;
              float edgeSpikes = step(edgeThresh, r);

              // Thin razor white speed slashes radiating from impact
              float thinSlash = step(0.955, rayHashMed) * smoothstep(0.06, 0.20, r);

              // Crisp stippled white spark cluster right around impact point
              float hitSparks = (1.0 - smoothstep(0.02, 0.13, r)) * step(0.68, pxHash);

              vec3 outCol = vec3(0.0);
              outCol = mix(outCol, vec3(1.0), clamp(edgeSpikes + thinSlash + hitSparks + isWhiteTrail, 0.0, 1.0));
              if (isHotFire > 0.14) {
                outCol = mix(outCol, hotColor, smoothstep(0.14, 0.50, isHotFire));
              }
              col = outCol;
            }
            // -----------------------------------------------------------------------
            // STAGE 3: 100% PITCH-BLACK BG + ACTUAL SCENE MONOLITHS INVERTED TO PURE
            // WHITE WITH JAGGED RADIAL SPIKE-SMEAR DISPLACEMENT!
            // (Exact match to v1_f24, v1_imp2_f167-168, v2_f288, v2_f289!)
            // -----------------------------------------------------------------------
            else if (uImpactMode == 3) {
              // Jagged spiky displacement along radial rays from impact point so the actual
              // scene monolith towers stretch into dramatic sharp white anime silhouettes!
              float spikeTooth1 = 1.0 - abs(fract(ang * 14.0 / 3.14159 + uImpactSeed * 0.23) * 2.0 - 1.0);
              float spikeTooth2 = 1.0 - abs(fract(ang * 31.0 / 3.14159 - uImpactSeed * 0.51) * 2.0 - 1.0);
              float stretchAmt = (spikeTooth1 * 0.075 + spikeTooth2 * 0.045) * (0.35 + rayHashMed * 0.95);

              // Multi-tap radial smear of the real dark monolith geometry -> crisp jagged white spikes!
              float g0 = sampleDarkGeo(uv);
              float g1 = sampleDarkGeo(uv - radDir * (stretchAmt * 0.45));
              float g2 = sampleDarkGeo(uv - radDir * (stretchAmt * 0.95));
              float g3 = sampleDarkGeo(uv + radDir * (stretchAmt * 0.30));
              float smearedGeo = step(0.45, max(max(g0, g1), max(g2, g3)));

              // Carve sharp black radial slash-cuts right through the stretched white monoliths
              // (gives that exact sliced white-block look in v1_f24 & v2_f288-289!)
              float blackCut = step(0.84, rayHashMed) * step(0.35, spikeTooth2);
              float whiteGeo = smearedGeo * (1.0 - blackCut * 0.92);

              // Razor-thin white motion rays streaking cleanly across the pitch-black void
              float thinRay = step(0.968, rayHashFine) * smoothstep(0.18, 0.35, r);

              // Crisp white hit spark speck burst at center
              float centerSparks = (1.0 - smoothstep(0.015, 0.11, r)) * step(0.74, pxHash);

              vec3 outCol = vec3(0.0);
              outCol = mix(outCol, vec3(1.0), clamp(whiteGeo + isWhiteTrail + thinRay + centerSparks, 0.0, 1.0));

              // Selective Color Pop: blazing orange-red enemy shots & Boss sigil pop fiercely on the pitch-black frame (v1 f168!)
              if (isHotFire > 0.12) {
                outCol = mix(outCol, hotColor, smoothstep(0.12, 0.45, isHotFire));
              }
              col = outCol;
            }
            // -----------------------------------------------------------------------
            // STAGE 4: CRISP WHITE FLASH + RADIALLY-STIPPLED BLACK MONOLITH GHOST
            // RAPIDLY FADING BACK INTO NORMAL DAYLIGHT (Exact match to v1_f25-27 & v2_f290-291!)
            // -----------------------------------------------------------------------
            else if (uImpactMode == 4) {
              float jitterLen = (rayHashFine - 0.4) * 0.030 * uImpactFade;
              float darkMain = sampleDarkGeo(uv - radDir * jitterLen);
              float darkEdge = sampleDarkGeo(uv - radDir * (jitterLen * 2.0 + 0.010));
              float stipple = step(0.48, hash12(vec2(angBucketFine, floor(r * 160.0) + uImpactSeed)));
              float sil = max(darkMain, darkEdge * stipple);

              vec3 ghostCol = mix(vec3(1.0), vec3(0.0), sil);
              ghostCol = mix(ghostCol, vec3(1.0), isWhiteTrail);
              if (isHotFire > 0.16) {
                ghostCol = mix(ghostCol, hotColor, smoothstep(0.16, 0.55, isHotFire));
              }
              // Crisp snap-fade from ghost frame back to full daylight scene
              col = mix(col, ghostCol, uImpactFade);
            }
            // =======================================================================
            // KING OF CURSES — WORLD-CUTTING SLASH 4-STAGE VILLAIN MANGA IMPACT FRAME
            // =======================================================================
            else if (uImpactMode >= 21) {
              float cs = cos(uSlashAngle);
              float sn = sin(uSlashAngle);
              vec2 rotP = vec2(fromCenter.x * cs + fromCenter.y * sn, -fromCenter.x * sn + fromCenter.y * cs);
              float jagLine = (noise1D(rotP.x * 46.0 + uImpactSeed * 5.3) - 0.5) * 0.011;
              float lineDist = abs(rotP.y + jagLine);
              float parallelWave = abs(sin(rotP.x * 42.0 + uImpactSeed * 4.1));
              float perpStreaks = step(0.74, hash12(vec2(floor(rotP.x * 110.0), uImpactSeed))) *
                                  (1.0 - smoothstep(0.025, 0.46 + rayHashMed * 0.30, lineDist));

              // STAGE W1 (21): DEAD-SILENCE ABYSS — 100% PITCH-BLACK SCREEN + ONE RAZOR-THIN ABSOLUTE WHITE CUT LINE!
              if (uImpactMode == 21) {
                float razorLine = 1.0 - smoothstep(0.0018, 0.0068, abs(rotP.y));
                float centerFlare = (1.0 - smoothstep(0.0, 0.016, abs(rotP.y))) *
                                    (1.0 - smoothstep(0.06, 0.42, abs(rotP.x)));
                float faintRedEdge = (1.0 - smoothstep(0.005, 0.022, abs(rotP.y))) * 0.55;
                col = vec3(0.005, 0.002, 0.008);
                col += vec3(0.95, 0.04, 0.14) * faintRedEdge;
                col = mix(col, vec3(1.0), clamp(razorLine + centerFlare * 0.9, 0.0, 1.0));
              }
              // STAGE W2 (22): KING OF CURSES BLOOD-CRIMSON & INK SPLIT — Menacing Villain Red-Black Manga Panel!
              else if (uImpactMode == 22) {
                float darkGeo = sampleDarkGeo(uv);
                float inkSil = smoothstep(0.32, 0.72, darkGeo);
                // Blood-crimson sky with pitch-black towering monolith ink silhouettes!
                vec3 bloodSky = mix(vec3(0.74, 0.03, 0.10), vec3(1.0, 0.14, 0.22), smoothstep(0.15, 0.9, r));
                vec3 mangaPanel = mix(bloodSky, vec3(0.012, 0.005, 0.015), inkSil * 0.96);
                // Wide pitch-black severed rift with razor-white & lightning borders
                float voidTear = 1.0 - smoothstep(0.014, 0.030, lineDist);
                float tearEdge = (1.0 - smoothstep(0.024, 0.048, lineDist)) * (1.0 - voidTear);
                float blackBolt = step(0.66, parallelWave) * (1.0 - smoothstep(0.028, 0.18, lineDist));
                col = mix(mangaPanel, vec3(0.01, 0.004, 0.01), clamp(blackBolt * 0.85 + perpStreaks * 0.65, 0.0, 1.0));
                col = mix(col, vec3(1.0), clamp(tearEdge * 1.45, 0.0, 1.0));
                col = mix(col, vec3(0.0), voidTear);
              }
              // STAGE W3 (23): BLINDING WHITE MANGA DOUBLE-SPREAD + ONE BRUTAL BLACK INK-BRUSH TEAR!
              else if (uImpactMode == 23) {
                float inkCut = 1.0 - smoothstep(0.010, 0.032, lineDist);
                float bloodSplatter = (1.0 - smoothstep(0.026, 0.062, lineDist)) * (1.0 - inkCut);
                float inkSpray = perpStreaks * step(0.38, pxHash);
                vec3 paper = mix(vec3(1.0), vec3(0.96, 0.05, 0.16), bloodSplatter * 0.92);
                col = mix(paper, vec3(0.012, 0.005, 0.016), clamp(inkCut + inkSpray * 0.95, 0.0, 1.0));
              }
              // STAGE W4 (24): REALITY STITCH DISSOLVE — Snap back into Villain Eclipse Aftermath while screen stays sheared!
              else {
                float seamDark = (1.0 - smoothstep(0.006, 0.022, lineDist)) * uImpactFade;
                float seamRed = (1.0 - smoothstep(0.016, 0.042, lineDist)) * (1.0 - seamDark) * uImpactFade;
                vec3 ghost = mix(vec3(0.95, 0.92, 0.94), vec3(0.01, 0.004, 0.015), seamDark);
                ghost = mix(ghost, vec3(1.0, 0.08, 0.20), seamRed * 0.85);
                col = mix(col, ghost, clamp(uImpactFade * 0.84, 0.0, 1.0));
              }
            }
            // =======================================================================
            // DISMANTLE 4-STAGE SAKUGA IMPACT FRAME (reference4_Dismantle.mp4 f149-f157 & f324-f333!)
            // =======================================================================
            else if (uImpactMode >= 11) {
              // Signed distance to tilted razor cut line passing through screen center!
              float cs = cos(uSlashAngle);
              float sn = sin(uSlashAngle);
              vec2 rotP = vec2(fromCenter.x * cs + fromCenter.y * sn, -fromCenter.x * sn + fromCenter.y * cs);
              float lineDist = abs(rotP.y);
              float cutCore = 1.0 - smoothstep(0.0025, 0.011, lineDist);
              float cutHalo = 1.0 - smoothstep(0.006, 0.036, lineDist);

              // STAGE D1 (f149-f150 / f324-f325): BLUE-CYAN POSTERIZED + JAGGED WHITE EDGE LIGHTNING + BLAZING CUT LINE!
              if (uImpactMode == 11) {
                float lum = dot(rawScene, vec3(0.299, 0.587, 0.114));
                vec3 deepBlue = vec3(0.14, 0.44, 0.78);
                vec3 midCyan  = vec3(0.42, 0.72, 0.94);
                vec3 paleIce  = vec3(0.76, 0.90, 0.98);
                vec3 poster = lum < 0.36 ? deepBlue : (lum < 0.64 ? midCyan : paleIce);

                // Jagged white lightning corona along top & bottom edges (exact f149 & f324!)
                float jag1 = 1.0 - abs(fract(uv.x * 7.5 + uImpactSeed * 0.27) * 2.0 - 1.0);
                float jag2 = 1.0 - abs(fract(uv.x * 19.0 - uImpactSeed * 0.53) * 2.0 - 1.0);
                float edgeHeight = 0.08 + jag1 * 0.14 + jag2 * 0.05;
                float edgeMask = max(
                  1.0 - smoothstep(edgeHeight - 0.02, edgeHeight + 0.02, uv.y),
                  1.0 - smoothstep(edgeHeight - 0.02, edgeHeight + 0.02, 1.0 - uv.y)
                );
                // Crisp anticipation ring around center
                float focusRing = 1.0 - smoothstep(0.002, 0.008, abs(distCenter - 0.42));

                vec3 outCol = mix(poster, vec3(1.0), clamp(edgeMask * 0.96 + cutCore + cutHalo * 0.55 + focusRing * 0.6, 0.0, 1.0));
                col = outCol;
              }
              // STAGE D2 (f151-f152 / f326-f327): STARK PURE WHITE + DARK RAZOR SLASH LINE + JAGGED FOCUS RING!
              else if (uImpactMode == 12) {
                float darkLine = 1.0 - smoothstep(0.002, 0.009, lineDist);
                float ringNoise = (rayHashMed - 0.5) * 0.03;
                float ring = 1.0 - smoothstep(0.003, 0.012, abs(distCenter - (0.44 + ringNoise)));
                float slashDebris = step(0.84, rayHashMed) * step(0.48, pxHash) * smoothstep(0.14, 0.55, r) * (1.0 - smoothstep(0.55, 0.85, r));
                float ink = clamp(darkLine + ring * 0.85 + slashDebris * 0.85, 0.0, 1.0);
                col = mix(vec3(1.0), vec3(0.03, 0.04, 0.06), ink);
              }
              // STAGE D3 (f153-f155 / f328-f330): PITCH-BLACK 100% VOID + BLAZING WHITE CUT LINE + RADIAL STARBURST!
              else if (uImpactMode == 13) {
                // Intense white starburst spikes radiating outward from the cut center (exact f153-f155!)
                float raySpike1 = step(0.68, sin(ang * 28.0 + uImpactSeed * 3.1) * 0.5 + 0.5);
                float raySpike2 = step(0.74, rayHashMed);
                float burstR = (1.0 - smoothstep(0.08, 0.48 + rayHashWide * 0.36, r)) * smoothstep(0.02, 0.12, r);
                float edgeSpike = step(0.54 + (1.0 - abs(fract(ang * 9.0 / 3.14159 + uImpactSeed * 0.3) * 2.0 - 1.0)) * 0.34, r);
                float razorWhite = 1.0 - smoothstep(0.002, 0.012, lineDist);
                float centerFlare = (1.0 - smoothstep(0.0, 0.025, lineDist)) * (1.0 - smoothstep(0.05, 0.34, abs(rotP.x)));

                float whiteMask = clamp(
                  razorWhite +
                  centerFlare * 0.85 +
                  burstR * max(raySpike1 * 0.65, raySpike2) +
                  edgeSpike * 0.72,
                  0.0,
                  1.0
                );
                col = mix(vec3(0.0), vec3(1.0), whiteMask);
              }
              // STAGE D4 (f156-f157 / f331-f333): SNAP DISSOLVE BACK INTO WORLD!
              else {
                float darkLine = (1.0 - smoothstep(0.002, 0.008, lineDist)) * uImpactFade;
                float ghostWhite = clamp(uImpactFade * 0.88, 0.0, 1.0);
                vec3 ghost = mix(vec3(1.0), vec3(0.05, 0.06, 0.09), darkLine);
                col = mix(col, ghost, ghostWhite);
              }
            }
          } else {
            // Normal daylight: Filmic ACES tone mapping + clean anime contrast
            col = col / (col + vec3(0.84));
            col = pow(clamp(col, 0.0, 1.0), vec3(0.95));
            col = mix(col, vec3(1.0), clamp(uFlash, 0.0, 0.85));
            float vig = 1.0 - smoothstep(0.56, 1.38, distCenter);
            col *= mix(0.88, 1.0, vig);

            // Stage 9 (A2): Ragdoll Wall/Ground Physical Impact Dust & Concrete Vignette at screen edges!
            if (uImpactDust > 0.01) {
              float edgeZone = smoothstep(0.30, 1.08, distCenter);
              float angD = atan(fromCenter.y, fromCenter.x);
              float grain1 = hash12(floor(uv * vec2(84.0, 48.0)) + floor(uTime * 18.0));
              float grain2 = hash12(vec2(floor(angD * 28.0), floor(distCenter * 34.0 - uTime * 8.0)));
              float dustCloud = smoothstep(0.28, 0.86, grain1 * 0.55 + grain2 * 0.45);
              // Darken outer concussion rim slightly + billow pale concrete dust haze along screen edges!
              col *= 1.0 - edgeZone * uImpactDust * 0.34;
              vec3 dustCol = vec3(0.83, 0.80, 0.76);
              col = mix(col, dustCol, clamp(edgeZone * dustCloud * uImpactDust * 0.62, 0.0, 0.65));
            }
          }

          gl_FragColor = vec4(col, 1.0);
        }
      `,depthTest:!1,depthWrite:!1});const d=new Je(2,2);this.quadMesh=new W(d,this.compositeMat),this.quadScene.add(this.quadMesh)}triggerImpactFrame(e,t=.17,i,s){if(this.impactStyle=e,this.impactDuration=Math.max(.11,t),this.impactTimer=this.impactDuration,this.impactSeed=Math.random()*100,i&&s){const n=i.clone().project(s);this.impactCenter.set(U.clamp(n.x*.5+.5,.12,.88),U.clamp(n.y*.5+.5,.12,.88))}else this.impactCenter.set(.5,.5);this.chromaStrength=Math.max(this.chromaStrength,1.35)}triggerDismantleImpact(e=0,t=.24){this.impactStyle="dismantle",this.impactDuration=Math.max(.18,t),this.impactTimer=this.impactDuration,this.impactSeed=Math.random()*100,this.impactCenter.set(.5,.5),this.slashAngle=e,this.spaceWarpTimer=this.spaceWarpDur+this.impactDuration*.82,this.chromaStrength=Math.max(this.chromaStrength,1.85)}triggerFugaImpact(e,t){this.triggerImpactFrame("silhouette",.19,e,t),this.spaceWarpTimer=this.spaceWarpDur+.18,this.chromaStrength=Math.max(this.chromaStrength,1.9),this.flashStrength=Math.max(this.flashStrength,.34)}triggerWorldCuttingSlashImpact(e=0,t=.34){this.impactStyle="wcs",this.impactDuration=Math.max(.28,t),this.impactTimer=this.impactDuration,this.impactSeed=Math.random()*100,this.impactCenter.set(.5,.5),this.slashAngle=e,this.worldSplitTimer=this.worldSplitDur+this.impactDuration*.85,this.wcsAftermathTimer=this.wcsAftermathDur,this.spaceWarpTimer=this.spaceWarpDur+this.impactDuration*.9,this.chromaStrength=Math.max(this.chromaStrength,2)}setWcsChantTint(e){this.wcsChantActive=U.clamp(e,0,1)}triggerBlinkWarp(){this.blinkWarpTimer=this.blinkWarpDur,this.chromaStrength=Math.max(this.chromaStrength,1.35),this.flashStrength=Math.max(this.flashStrength,.14)}setBlinkAimTint(e){this.blinkAimActive=U.clamp(e,0,1)}addChromaPunch(e){this.chromaStrength=Math.min(2,Math.max(this.chromaStrength,e))}addFlash(e){this.flashStrength=Math.min(1,Math.max(this.flashStrength,e))}setSpeedLines(e){this.speedLinesStrength=U.clamp(e,0,1)}addImpactDust(e){this.impactDustStrength=Math.min(1,Math.max(this.impactDustStrength,e))}update(e){this.elapsedTime+=e,this.chromaStrength=Math.max(0,this.chromaStrength-e*5.2),this.flashStrength=Math.max(0,this.flashStrength-e*6.5),this.impactDustStrength=Math.max(0,this.impactDustStrength-e*1.75),this.spaceWarpTimer>0&&(this.spaceWarpTimer=Math.max(0,this.spaceWarpTimer-e)),this.blinkWarpTimer>0&&(this.blinkWarpTimer=Math.max(0,this.blinkWarpTimer-e)),this.worldSplitTimer>0&&(this.worldSplitTimer=Math.max(0,this.worldSplitTimer-e)),this.wcsAftermathTimer>0&&(this.wcsAftermathTimer=Math.max(0,this.wcsAftermathTimer-e)),this.impactTimer>0&&(this.impactTimer=Math.max(0,this.impactTimer-e),this.impactTimer<=0&&(this.impactStyle="none"))}setQuality(e,t,i){e==="high"?(this.bloomScale=.44,this.compositeMat.uniforms.uBloomStrength.value=.8):e==="balanced"?(this.bloomScale=.3,this.compositeMat.uniforms.uBloomStrength.value=.72):(this.bloomScale=.2,this.compositeMat.uniforms.uBloomStrength.value=.56),this.resize(t,i)}resize(e,t){this.sceneRT.setSize(e,t);const i=Math.max(2,Math.floor(e*this.bloomScale)),s=Math.max(2,Math.floor(t*this.bloomScale));this.bloomRT1.setSize(i,s),this.bloomRT2.setSize(i,s),this.compositeMat.uniforms.uResolution.value.set(e,t)}render(e,t){this.renderer.setRenderTarget(this.sceneRT),this.renderer.clear(),this.renderer.render(e,t),this.quadMesh.material=this.brightPassMat,this.brightPassMat.uniforms.tDiffuse.value=this.sceneRT.texture,this.renderer.setRenderTarget(this.bloomRT1),this.renderer.render(this.quadScene,this.quadCamera);const i=this.bloomRT1.width,s=this.bloomRT1.height;this.quadMesh.material=this.blurPassMat,this.blurPassMat.uniforms.tDiffuse.value=this.bloomRT1.texture,this.blurPassMat.uniforms.uDirection.value.set(1.6/i,0),this.renderer.setRenderTarget(this.bloomRT2),this.renderer.render(this.quadScene,this.quadCamera),this.blurPassMat.uniforms.tDiffuse.value=this.bloomRT2.texture,this.blurPassMat.uniforms.uDirection.value.set(0,1.6/s),this.renderer.setRenderTarget(this.bloomRT1),this.renderer.render(this.quadScene,this.quadCamera),this.quadMesh.material=this.compositeMat;const n=this.compositeMat.uniforms;n.tScene.value=this.sceneRT.texture,n.tBloom.value=this.bloomRT1.texture,n.uTime.value=this.elapsedTime,n.uChroma.value=this.chromaStrength,n.uFlash.value=this.flashStrength,n.uSpeedLines.value=this.speedLinesStrength,n.uImpactDust.value=this.impactDustStrength;const a=this.impactTimer<=0&&this.spaceWarpTimer>0?U.clamp(this.spaceWarpTimer/this.spaceWarpDur,0,1):0;n.uSpaceWarp.value=a,n.uSlashAngle.value=this.slashAngle,n.uBlinkWarp.value=this.blinkWarpTimer>0?U.clamp(this.blinkWarpTimer/this.blinkWarpDur,0,1):0,n.uBlinkAim.value=this.blinkAimActive,n.uWorldSplit.value=this.worldSplitTimer>0?U.clamp(this.worldSplitTimer/this.worldSplitDur,0,1):0,n.uWcsChant.value=this.wcsChantActive,n.uWcsAftermath.value=this.wcsAftermathTimer>0?U.clamp(this.wcsAftermathTimer/this.wcsAftermathDur,0,1):0,n.uImpactCenter.value.copy(this.impactCenter);let r=0,l=1,c=this.impactSeed;if(this.impactTimer>0&&this.impactStyle!=="none"){const h=1-this.impactTimer/Math.max(.001,this.impactDuration);this.impactStyle==="wcs"?h<.24?r=21:h<.56?(r=22,c+=h>.4?9.7:3.4):h<.8?(r=23,c+=14.2):(r=24,l=1-(h-.8)/.2):this.impactStyle==="dismantle"?h<.25?r=11:h<.43?(r=12,c+=4.2):h<.79?(r=13,c+=h>.62?12.1:7.4):(r=14,l=1-(h-.79)/.21):this.impactStyle==="halftone"?h<.25?r=1:h<.44?(r=2,c+=3.7):h<.78?(r=3,c+=h>.62?11.4:7.1):(r=4,l=1-(h-.78)/.22):h<.34?r=1:h<.76?(r=3,c+=6.3):(r=4,l=1-(h-.76)/.24)}n.uImpactMode.value=r,n.uImpactFade.value=U.clamp(l,0,1),n.uImpactSeed.value=c,this.renderer.setRenderTarget(null),this.renderer.render(this.quadScene,this.quadCamera)}dispose(){this.sceneRT.dispose(),this.bloomRT1.dispose(),this.bloomRT2.dispose(),this.brightPassMat.dispose(),this.blurPassMat.dispose(),this.compositeMat.dispose()}}class Fg{arenaHalfSize=560;maxAltitude=320;obstacles=[];skyMesh;skyMat;hemiLight;sunLight;fog;floorMat;ambientGeo;ambientMat;maxAmbientParticles=320;tmpInvMat=new qe;tmpLocalPos=new x;tmpLocalClosest=new x;tmpLocalDiff=new x;tmpWorldDiff=new x;tmpInvQuat=new vt;tmpRayOriginLocal=new x;tmpRayDirLocal=new x;tmpRayNormLocal=new x;meshRaycaster=new Kd;tmpNormMat=new Xe;tmpTriA=new x;tmpTriB=new x;tmpTriC=new x;tmpTriEdge1=new x;tmpTriEdge2=new x;tmpTriNormal=new x;tmpTriClosest=new x;tmpBestClosest=new x;tmpBestFaceNormal=new x;tmpBestInsideNormal=new x;tmpGeomCenter=new x;tmpTriObj=new Xt;tmpDownOrigin=new x;tmpDownDir=new x(0,-1,0);constructor(e,t=!1){this.hemiLight=new Hd(13624575,6778749,.96),e.add(this.hemiLight),this.sunLight=new Xd(16775148,1.65),this.sunLight.position.set(240,410,185),this.sunLight.castShadow=!0;const i=t?1024:2048;this.sunLight.shadow.mapSize.set(i,i),this.sunLight.shadow.camera.near=25,this.sunLight.shadow.camera.far=1280;const s=440;this.sunLight.shadow.camera.left=-s,this.sunLight.shadow.camera.right=s,this.sunLight.shadow.camera.top=s,this.sunLight.shadow.camera.bottom=-s,this.sunLight.shadow.bias=-5e-4,e.add(this.sunLight),this.fog=new Ur(10139092,52e-5),e.fog=this.fog,this.skyMat=new Ue({side:Gt,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uSeaCol:{value:new xe(.22,.36,.54)},uHorizonCol:{value:new xe(.72,.83,.95)},uMidSky:{value:new xe(.29,.49,.77)},uZenithCol:{value:new xe(.17,.35,.65)},uCloudShade:{value:new xe(.72,.8,.9)},uCloudLit:{value:new xe(.99,.99,1)},uSunDir:{value:new x(.48,.76,.38).normalize()},uSunCol:{value:new xe(1,.96,.86)},uSunStrength:{value:.32},uEclipse:{value:0}},vertexShader:`
        varying vec3 vWorldDir;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldDir = normalize(position);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform vec3 uSeaCol;
        uniform vec3 uHorizonCol;
        uniform vec3 uMidSky;
        uniform vec3 uZenithCol;
        uniform vec3 uCloudShade;
        uniform vec3 uCloudLit;
        uniform vec3 uSunDir;
        uniform vec3 uSunCol;
        uniform float uSunStrength;
        uniform float uEclipse;
        varying vec3 vWorldDir;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }

        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
            mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }

        float fbm(vec2 p) {
          float v = 0.0;
          float a = 0.5;
          mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
          for (int i = 0; i < 5; i++) {
            v += a * noise(p);
            p = rot * p * 2.03 + vec2(13.2, 7.7);
            a *= 0.5;
          }
          return v;
        }

        void main() {
          vec3 dir = normalize(vWorldDir);
          float y = dir.y;

          vec3 sky;
          if (y < 0.032) {
            sky = mix(uSeaCol * 0.84, uSeaCol, smoothstep(-0.22, 0.032, y));
          } else {
            float skyY = (y - 0.032) / 0.968;
            sky = mix(uHorizonCol, uMidSky, smoothstep(0.0, 0.24, skyY));
            sky = mix(sky, uZenithCol, smoothstep(0.24, 0.85, skyY));

            if (uEclipse > 0.5) {
              vec2 starCell = floor(dir.xz / (skyY + 0.22) * 42.0);
              float st = hash(starCell);
              float twinkle = 0.65 + 0.35 * sin(uTime * 3.5 + st * 40.0);
              sky += vec3(0.75, 0.88, 1.0) * smoothstep(0.985, 0.999, st) * smoothstep(0.08, 0.45, skyY) * twinkle * 0.9;
            }

            vec2 cloudUv = dir.xz / (skyY + 0.16) * 0.68 + vec2(uTime * 0.008, uTime * 0.004);
            float n1 = fbm(cloudUv * 1.45);
            float n2 = fbm(cloudUv * 2.9 - vec2(uTime * 0.012, 0.0));
            float cloudShape = n1 * 0.72 + n2 * 0.28;
            float cloudMask = smoothstep(0.48, 0.70, cloudShape) * smoothstep(0.01, 0.12, skyY);

            float shade = smoothstep(0.45, 0.80, n1);
            vec3 cloudCol = mix(uCloudShade, uCloudLit, shade);
            sky = mix(sky, cloudCol, cloudMask * (uEclipse > 0.5 ? 0.58 : 0.94));
          }

          float sunDot = max(0.0, dot(dir, normalize(uSunDir)));
          if (uEclipse > 0.5) {
            float angDist = acos(clamp(sunDot, -1.0, 1.0));
            float corona = exp(-abs(angDist - 0.068) * 52.0) * 1.45 + pow(sunDot, 16.0) * 0.35;
            float darkCore = 1.0 - smoothstep(0.048, 0.064, angDist);
            sky += vec3(0.95, 0.62, 1.0) * corona;
            sky = mix(sky, vec3(0.02, 0.02, 0.06), darkCore);
          } else {
            sky += uSunCol * pow(sunDot, 28.0) * uSunStrength;
          }

          gl_FragColor = vec4(sky, 1.0);
        }
      `}),this.skyMesh=new W(new kt(2250,32,20),this.skyMat),e.add(this.skyMesh);const n=this.createGridTexture(),a=new Je(this.arenaHalfSize*2,this.arenaHalfSize*2);this.floorMat=new Bt({map:n,roughness:.88,metalness:.04,color:14604754});const r=new W(a,this.floorMat);r.rotation.x=-Math.PI/2,r.receiveShadow=!0,e.add(r),this.buildMonoliths(e);const l=this.maxAmbientParticles,c=new Float32Array(l*3),h=new Float32Array(l*3);for(let d=0;d<l;d++)c[d*3+0]=(Math.random()-.5)*760,c[d*3+1]=Math.random()*210,c[d*3+2]=(Math.random()-.5)*760,h[d*3+0]=Math.random(),h[d*3+1]=.6+Math.random()*1.25,h[d*3+2]=Math.random()*Math.PI*2;this.ambientGeo=new it,this.ambientGeo.setAttribute("position",new gt(c,3)),this.ambientGeo.setAttribute("aSeed",new gt(h,3)),this.ambientMat=new Ue({transparent:!0,depthWrite:!1,blending:ve,uniforms:{uTime:{value:0},uColorA:{value:new xe(16777215)},uColorB:{value:new xe(16773576)},uRiseSpeed:{value:1.4},uDriftAmp:{value:3.4},uShape:{value:0},uAlpha:{value:.48}},vertexShader:`
        attribute vec3 aSeed;
        uniform float uTime;
        uniform float uRiseSpeed;
        uniform float uDriftAmp;
        varying float vMix;
        varying float vTwinkle;
        void main() {
          vec3 p = position;
          float t = uTime * aSeed.y;
          p.y = mod(p.y + t * uRiseSpeed, 210.0) + 1.5;
          p.x += sin(t * 0.65 + aSeed.z) * uDriftAmp;
          p.z += cos(t * 0.55 + aSeed.z * 1.3) * uDriftAmp;
          vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
          float dist = max(12.0, -mvPos.z);
          gl_PointSize = clamp((155.0 * aSeed.y) / dist, 2.0, 15.0);
          vMix = aSeed.x;
          vTwinkle = 0.58 + 0.42 * sin(uTime * (2.2 + aSeed.x * 3.4) + aSeed.z);
          gl_Position = projectionMatrix * mvPos;
        }
      `,fragmentShader:`
        uniform vec3 uColorA;
        uniform vec3 uColorB;
        uniform float uShape;
        uniform float uAlpha;
        varying float vMix;
        varying float vTwinkle;
        void main() {
          vec2 p = gl_PointCoord * 2.0 - 1.0;
          float circle = 1.0 - smoothstep(0.18, 1.0, length(p));
          float diamond = 1.0 - smoothstep(0.24, 1.0, abs(p.x) + abs(p.y));
          float mask = mix(circle, diamond, uShape);
          if (mask < 0.02) discard;
          vec3 col = mix(uColorA, uColorB, vMix);
          gl_FragColor = vec4(col, mask * vTwinkle * uAlpha);
        }
      `});const u=new pr(this.ambientGeo,this.ambientMat);u.frustumCulled=!1,e.add(u)}setQualityScale(e){const t=Math.max(80,Math.round(this.maxAmbientParticles*U.clamp(e,.35,1)));this.ambientGeo.setDrawRange(0,t)}setTheme(e){const t=this.skyMat.uniforms;e==="sunset"?(t.uSeaCol.value.setRGB(.28,.16,.24),t.uHorizonCol.value.setRGB(1,.56,.28),t.uMidSky.value.setRGB(.72,.28,.38),t.uZenithCol.value.setRGB(.16,.14,.34),t.uCloudShade.value.setRGB(.46,.24,.34),t.uCloudLit.value.setRGB(1,.78,.46),t.uSunDir.value.set(.68,.24,-.68).normalize(),t.uSunCol.value.setRGB(1,.78,.42),t.uSunStrength.value=.85,t.uEclipse.value=0,this.hemiLight.color.setHex(16758914),this.hemiLight.groundColor.setHex(4864070),this.hemiLight.intensity=.94,this.sunLight.color.setHex(16752726),this.sunLight.intensity=1.9,this.sunLight.position.set(340,155,-310),this.fog.color.setHex(12085340),this.fog.density=62e-5,this.floorMat.color.setHex(13216672),this.ambientMat&&(this.ambientMat.uniforms.uColorA.value.setHex(16747563),this.ambientMat.uniforms.uColorB.value.setHex(16769140),this.ambientMat.uniforms.uRiseSpeed.value=6.2,this.ambientMat.uniforms.uDriftAmp.value=4,this.ambientMat.uniforms.uShape.value=0,this.ambientMat.uniforms.uAlpha.value=.82)):e==="eclipse"?(t.uSeaCol.value.setRGB(.05,.06,.14),t.uHorizonCol.value.setRGB(.16,.12,.3),t.uMidSky.value.setRGB(.07,.07,.2),t.uZenithCol.value.setRGB(.02,.02,.09),t.uCloudShade.value.setRGB(.08,.07,.18),t.uCloudLit.value.setRGB(.28,.22,.46),t.uSunDir.value.set(.08,.42,-.9).normalize(),t.uSunCol.value.setRGB(.88,.65,1),t.uSunStrength.value=.45,t.uEclipse.value=1,this.hemiLight.color.setHex(7239864),this.hemiLight.groundColor.setHex(1777196),this.hemiLight.intensity=.76,this.sunLight.color.setHex(12568831),this.sunLight.intensity=1.15,this.sunLight.position.set(110,290,-340),this.fog.color.setHex(1775668),this.fog.density=72e-5,this.floorMat.color.setHex(7304328),this.ambientMat&&(this.ambientMat.uniforms.uColorA.value.setHex(10313471),this.ambientMat.uniforms.uColorB.value.setHex(6746367),this.ambientMat.uniforms.uRiseSpeed.value=2.8,this.ambientMat.uniforms.uDriftAmp.value=4.6,this.ambientMat.uniforms.uShape.value=1,this.ambientMat.uniforms.uAlpha.value=.88)):(t.uSeaCol.value.setRGB(.22,.36,.54),t.uHorizonCol.value.setRGB(.72,.83,.95),t.uMidSky.value.setRGB(.29,.49,.77),t.uZenithCol.value.setRGB(.17,.35,.65),t.uCloudShade.value.setRGB(.72,.8,.9),t.uCloudLit.value.setRGB(.99,.99,1),t.uSunDir.value.set(.48,.76,.38).normalize(),t.uSunCol.value.setRGB(1,.96,.86),t.uSunStrength.value=.32,t.uEclipse.value=0,this.hemiLight.color.setHex(13624575),this.hemiLight.groundColor.setHex(6778749),this.hemiLight.intensity=.96,this.sunLight.color.setHex(16775148),this.sunLight.intensity=1.65,this.sunLight.position.set(240,410,185),this.fog.color.setHex(10139092),this.fog.density=52e-5,this.floorMat.color.setHex(14604754),this.ambientMat&&(this.ambientMat.uniforms.uColorA.value.setHex(16777215),this.ambientMat.uniforms.uColorB.value.setHex(16773576),this.ambientMat.uniforms.uRiseSpeed.value=1.4,this.ambientMat.uniforms.uDriftAmp.value=3.4,this.ambientMat.uniforms.uShape.value=0,this.ambientMat.uniforms.uAlpha.value=.48))}createGridTexture(){const t=document.createElement("canvas");t.width=512,t.height=512;const i=t.getContext("2d");i.fillStyle="#d8d3cb",i.fillRect(0,0,512,512),i.fillStyle="rgba(0,0,0,0.018)";for(let a=0;a<600;a++)i.fillRect(Math.random()*512,Math.random()*512,2,2);i.strokeStyle="rgba(70, 76, 88, 0.22)",i.lineWidth=2;const s=512/4;for(let a=0;a<=4;a++){const r=a*s;i.beginPath(),i.moveTo(r,0),i.lineTo(r,512),i.stroke(),i.beginPath(),i.moveTo(0,r),i.lineTo(512,r),i.stroke()}i.strokeStyle="rgba(55, 62, 74, 0.34)",i.lineWidth=4,i.strokeRect(0,0,512,512);const n=new zr(t);return n.wrapS=Mn,n.wrapT=Mn,n.repeat.set(136,136),n.anisotropy=8,n}buildMonoliths(e){const t=new Bt({color:4541529,roughness:.78,metalness:.08,side:me}),i=new Bt({color:3357254,roughness:.84,metalness:.06,side:me}),s=new Bt({color:5660526,roughness:.74,metalness:.09,side:me}),n=(d,p,m,v,g,f,y=t,S=0,M=0)=>{const A=new _t(v,g,f);A.computeBoundingBox();const w=new W(A,y);w.position.set(d,p+g*.5,m),S!==0&&(w.rotation.z=S),M!==0&&(w.rotation.y=M),w.castShadow=!0,w.receiveShadow=!0,w.updateMatrixWorld(!0),e.add(w);const T=new xi().setFromObject(w),E=new x,_=new x;T.getCenter(E),T.getSize(_);const b=Math.abs(S)>.001||Math.abs(M)>.001;return this.obstacles.push({box:T,center:E,size:_,mesh:w,isRotated:b}),w};n(0,0,-210,96,142,72,t),n(-72,86,-210,76,54,72,i),n(168,0,-182,82,168,72,t),n(-172,0,-168,86,152,74,i);const a=[[-126,0,-56,68,86,58,1],[-126,0,6,68,26,48,2],[130,0,-64,64,82,56,0],[96,0,-132,54,48,52,1],[-96,0,-136,56,56,52,0],[108,0,48,58,44,54,1],[-114,0,74,62,52,56,0],[74,0,-34,38,22,36,2],[-76,0,32,42,24,38,1],[68,0,118,54,36,48,0],[-72,0,134,56,46,50,1]],r=[t,i,s];for(const[d,p,m,v,g,f,y]of a)n(d,p,m,v,g,f,r[y]);const l=new Bt({color:6121078,roughness:.74,metalness:.09,side:me}),c=[[-46,-6,14,52],[46,-6,14,56],[-64,-76,15,62],[64,-76,15,58],[-52,64,13.5,48],[52,64,13.5,50]];for(const[d,p,m,v]of c){const g=new _t(m,v,m);g.computeBoundingBox();const f=new W(g,l);f.position.set(d,v*.5,p),f.castShadow=!0,f.receiveShadow=!0,f.updateMatrixWorld(!0),e.add(f);const y=new xi().setFromObject(f);this.obstacles.push({box:y,center:new x(d,v*.5,p),size:new x(m,v,m),mesh:f,breakable:!0,intact:!0,hp:120,maxHp:120})}const h=[[-248,0,-148,102,162,82,0,0,0],[-268,0,38,96,138,84,1,0,0],[-218,0,206,108,154,86,0,0,0],[246,0,-124,98,168,84,1,0,0],[266,0,74,94,132,82,2,0,0],[216,0,224,106,174,86,1,0,0],[0,0,258,138,112,76,0,0,0],[-136,0,238,88,96,72,1,0,0],[138,0,230,86,88,70,2,0,0],[-204,0,-282,118,148,88,1,0,0],[208,0,-288,114,156,88,0,0,0],[-310,-18,-62,82,164,76,1,.18,.12],[314,-18,-176,86,182,78,0,-.16,-.08],[-142,-16,-328,94,142,80,1,.2,.14],[148,-16,326,92,148,78,1,-.18,-.1]];for(const[d,p,m,v,g,f,y,S,M]of h)n(d,p,m,v,g,f,r[y],S,M);const u=[[0,-445,188,258,118,1,0,0],[-245,-405,148,228,108,0,.07,.18],[255,-410,154,244,112,1,-.06,-.16],[-420,-260,138,212,106,2,0,.24],[425,-245,142,232,108,0,0,-.22],[-455,20,158,268,120,1,.05,0],[458,30,152,254,118,1,-.05,0],[-405,295,144,218,108,0,0,-.22],[410,305,148,238,112,2,0,.2],[-220,435,146,202,104,1,-.08,.12],[228,442,152,222,108,0,.07,-.14],[0,470,192,214,116,1,0,0]];for(const[d,p,m,v,g,f,y,S]of u)n(d,-8,p,m,v,g,r[f],y,S)}update(e){this.skyMat.uniforms.uTime.value+=e,this.ambientMat.uniforms.uTime.value+=e}sampleGroundSurfaceHeight(e,t=5.2){let i=-1,s=!1,n;e.y<=t&&(i=0,n=new x(0,1,0));const a=1.35;for(let r=0;r<this.obstacles.length;r++){const l=this.obstacles[r];if(l.intact===!1||!l.mesh.visible)continue;const c=l.box;if(e.x<c.min.x-a||e.x>c.max.x+a||e.z<c.min.z-a||e.z>c.max.z+a)continue;if(l.isSlicedChunk||(l.slicedCount??0)>0||l.isRotated){l.mesh.updateMatrixWorld();const p=1.05;this.tmpDownOrigin.set(e.x,e.y+p,e.z),this.meshRaycaster.set(this.tmpDownOrigin,this.tmpDownDir),this.meshRaycaster.near=0,this.meshRaycaster.far=p+t+.5;const m=this.meshRaycaster.intersectObject(l.mesh,!1);if(m.length>0){this.tmpNormMat.getNormalMatrix(l.mesh.matrixWorld);for(let v=0;v<m.length;v++){const g=m[v],f=g.point.y,y=e.y-f;if(y<-.95||y>t||f<=i)continue;let S=1,M;if(g.face&&(M=g.face.normal.clone().applyMatrix3(this.tmpNormMat).normalize(),M.y<0&&M.negate(),S=M.y),S>=.36){i=f,s=!0,n=M??new x(0,1,0);break}}}continue}const u=c.max.y,d=e.y-u;d>=-.75&&d<=t&&u>i&&(i=u,s=!0,n=new x(0,1,0))}return i<0?null:{y:i,onObstacleRoof:s,normal:n}}findNearestWall(e,t=4.4){let i=t,s=null,n=null;const a=new x;for(let r=0;r<this.obstacles.length;r++){const l=this.obstacles[r];if(l.intact===!1||!l.mesh.visible)continue;const c=l.box;if(e.y<c.min.y-.5||e.y>c.max.y+.8||e.x+i<c.min.x||e.x-i>c.max.x||e.z+i<c.min.z||e.z-i>c.max.z)continue;if(l.isSlicedChunk||(l.slicedCount??0)>0||l.isRotated){l.mesh.updateMatrixWorld();const v=l.mesh.geometry,g=v.attributes.position;if(!g)continue;v.boundingBox||v.computeBoundingBox(),v.boundingBox.getCenter(this.tmpGeomCenter),this.tmpInvMat.copy(l.mesh.matrixWorld).invert(),this.tmpLocalPos.copy(e).applyMatrix4(this.tmpInvMat);const f=v.index,y=Math.floor(f?f.count/3:g.count/3);for(let S=0;S<y;S++){const M=f?f.getX(S*3):S*3,A=f?f.getX(S*3+1):S*3+1,w=f?f.getX(S*3+2):S*3+2;if(this.tmpTriA.fromBufferAttribute(g,M),this.tmpTriB.fromBufferAttribute(g,A),this.tmpTriC.fromBufferAttribute(g,w),this.tmpTriEdge1.subVectors(this.tmpTriB,this.tmpTriA),this.tmpTriEdge2.subVectors(this.tmpTriC,this.tmpTriA),this.tmpTriNormal.crossVectors(this.tmpTriEdge1,this.tmpTriEdge2),this.tmpTriNormal.lengthSq()<1e-10||(this.tmpTriNormal.normalize(),this.tmpTriNormal.dot(this.tmpLocalDiff.subVectors(this.tmpTriA,this.tmpGeomCenter))<0&&this.tmpTriNormal.negate(),this.tmpWorldDiff.copy(this.tmpTriNormal).applyQuaternion(l.mesh.quaternion).normalize(),Math.abs(this.tmpWorldDiff.y)>.52))continue;this.tmpTriObj.set(this.tmpTriA,this.tmpTriB,this.tmpTriC),this.tmpTriObj.closestPointToPoint(this.tmpLocalPos,this.tmpTriClosest);const T=this.tmpLocalPos.distanceTo(this.tmpTriClosest);T>.001&&T<i&&(i=T,s=this.tmpTriClosest.clone().applyMatrix4(l.mesh.matrixWorld),n=this.tmpWorldDiff.clone())}continue}c.clampPoint(e,a);const u=e.x-a.x,d=e.z-a.z,p=Math.hypot(u,d);if(p<.001||p>=i||Math.abs(e.y-a.y)>1.8)continue;const m=new x;Math.abs(u)>=Math.abs(d)?m.set(u>0?1:-1,0,0):m.set(0,0,d>0?1:-1),i=p,s=a.clone(),n=m}return!s||!n?null:{point:s,normal:n,distance:i}}resolveSphereVsConvexMesh(e,t,i,s,n){const a=s.mesh.geometry,r=a.attributes.position;if(!r||r.count<3)return!1;s.mesh.updateMatrixWorld(),a.boundingBox||a.computeBoundingBox(),a.boundingBox.getCenter(this.tmpGeomCenter),this.tmpInvMat.copy(s.mesh.matrixWorld).invert(),this.tmpLocalPos.copy(e).applyMatrix4(this.tmpInvMat);const l=a.index,c=Math.floor(l?l.count/3:r.count/3);if(c<=0)return!1;let h=!0,u=-1/0,d=1/0,p=!1;for(let v=0;v<c;v++){const g=l?l.getX(v*3):v*3,f=l?l.getX(v*3+1):v*3+1,y=l?l.getX(v*3+2):v*3+2;if(this.tmpTriA.fromBufferAttribute(r,g),this.tmpTriB.fromBufferAttribute(r,f),this.tmpTriC.fromBufferAttribute(r,y),this.tmpTriEdge1.subVectors(this.tmpTriB,this.tmpTriA),this.tmpTriEdge2.subVectors(this.tmpTriC,this.tmpTriA),this.tmpTriNormal.crossVectors(this.tmpTriEdge1,this.tmpTriEdge2),this.tmpTriNormal.lengthSq()<1e-10)continue;this.tmpTriNormal.normalize(),this.tmpTriNormal.dot(this.tmpLocalDiff.subVectors(this.tmpTriA,this.tmpGeomCenter))<0&&this.tmpTriNormal.negate(),p=!0;const S=this.tmpLocalDiff.subVectors(this.tmpLocalPos,this.tmpTriA).dot(this.tmpTriNormal);S>5e-4?h=!1:S>u&&(u=S,this.tmpBestInsideNormal.copy(this.tmpTriNormal)),this.tmpTriObj.set(this.tmpTriA,this.tmpTriB,this.tmpTriC),this.tmpTriObj.closestPointToPoint(this.tmpLocalPos,this.tmpTriClosest);const M=this.tmpLocalPos.distanceToSquared(this.tmpTriClosest);M<d&&(d=M,this.tmpBestClosest.copy(this.tmpTriClosest),this.tmpBestFaceNormal.copy(this.tmpTriNormal))}if(!p)return!1;const m=i*i;if(h&&u>-1/0){const v=i-u;this.tmpLocalPos.addScaledVector(this.tmpBestInsideNormal,v),e.copy(this.tmpLocalPos).applyMatrix4(s.mesh.matrixWorld),this.tmpWorldDiff.copy(this.tmpBestInsideNormal).applyQuaternion(s.mesh.quaternion).normalize();const g=t.dot(this.tmpWorldDiff);return g<0&&t.addScaledVector(this.tmpWorldDiff,-g),n.copy(this.tmpWorldDiff),!0}if(d<m){if(d>1e-7){const g=Math.sqrt(d);this.tmpLocalDiff.subVectors(this.tmpLocalPos,this.tmpBestClosest).divideScalar(g),this.tmpLocalDiff.dot(this.tmpBestFaceNormal)<-.15&&this.tmpLocalDiff.copy(this.tmpBestFaceNormal),this.tmpLocalPos.addScaledVector(this.tmpLocalDiff,i-g),this.tmpWorldDiff.copy(this.tmpLocalDiff).applyQuaternion(s.mesh.quaternion).normalize()}else this.tmpLocalPos.addScaledVector(this.tmpBestFaceNormal,i),this.tmpWorldDiff.copy(this.tmpBestFaceNormal).applyQuaternion(s.mesh.quaternion).normalize();e.copy(this.tmpLocalPos).applyMatrix4(s.mesh.matrixWorld);const v=t.dot(this.tmpWorldDiff);return v<0&&t.addScaledVector(this.tmpWorldDiff,-v),n.copy(this.tmpWorldDiff),!0}return!1}resolveSphereCollision(e,t,i,s){let n=!1;const a=new x;e.y<i&&(e.y=i,t.y<0&&(t.y=0),a.set(0,1,0),n=!0);const r=this.arenaHalfSize-18;e.y>this.maxAltitude&&(e.y=this.maxAltitude,t.y>0&&(t.y=0)),e.x<-r?(e.x=-r,t.x<0&&(t.x=0),a.set(1,0,0),n=!0):e.x>r&&(e.x=r,t.x>0&&(t.x=0),a.set(-1,0,0),n=!0),e.z<-r?(e.z=-r,t.z<0&&(t.z=0),a.set(0,0,1),n=!0):e.z>r&&(e.z=r,t.z>0&&(t.z=0),a.set(0,0,-1),n=!0);const l=new x,c=new x,h=i*i,u=new x;for(let d=0;d<this.obstacles.length;d++){const p=this.obstacles[d];if(p.intact===!1||!p.mesh.visible)continue;const m=p.box;if(e.x+i<m.min.x||e.x-i>m.max.x||e.y+i<m.min.y||e.y-i>m.max.y||e.z+i<m.min.z||e.z-i>m.max.z)continue;if(p.isSlicedChunk||(p.slicedCount??0)>0){this.resolveSphereVsConvexMesh(e,t,i,p,u)&&((!n||u.y>a.y)&&a.copy(u),n=!0);continue}if(p.isRotated&&p.mesh.geometry.boundingBox){p.mesh.updateMatrixWorld(),this.tmpInvMat.copy(p.mesh.matrixWorld).invert(),this.tmpLocalPos.copy(e).applyMatrix4(this.tmpInvMat);const f=p.mesh.geometry.boundingBox;f.clampPoint(this.tmpLocalPos,this.tmpLocalClosest),this.tmpLocalDiff.subVectors(this.tmpLocalPos,this.tmpLocalClosest);const y=this.tmpLocalDiff.lengthSq();if(y<h){if(y>1e-6){const M=Math.sqrt(y);this.tmpLocalDiff.divideScalar(M),this.tmpLocalPos.addScaledVector(this.tmpLocalDiff,i-M),e.copy(this.tmpLocalPos).applyMatrix4(p.mesh.matrixWorld),this.tmpWorldDiff.copy(this.tmpLocalDiff).applyQuaternion(p.mesh.quaternion).normalize()}else{const M=Math.abs(this.tmpLocalPos.x-f.min.x),A=Math.abs(f.max.x-this.tmpLocalPos.x),w=Math.abs(this.tmpLocalPos.y-f.min.y),T=Math.abs(f.max.y-this.tmpLocalPos.y),E=Math.abs(this.tmpLocalPos.z-f.min.z),_=Math.abs(f.max.z-this.tmpLocalPos.z),b=Math.min(M,A,w,T,E,_);b===T?(this.tmpLocalPos.y=f.max.y+i,this.tmpLocalDiff.set(0,1,0)):b===w?(this.tmpLocalPos.y=f.min.y-i,this.tmpLocalDiff.set(0,-1,0)):b===M?(this.tmpLocalPos.x=f.min.x-i,this.tmpLocalDiff.set(-1,0,0)):b===A?(this.tmpLocalPos.x=f.max.x+i,this.tmpLocalDiff.set(1,0,0)):b===E?(this.tmpLocalPos.z=f.min.z-i,this.tmpLocalDiff.set(0,0,-1)):(this.tmpLocalPos.z=f.max.z+i,this.tmpLocalDiff.set(0,0,1)),e.copy(this.tmpLocalPos).applyMatrix4(p.mesh.matrixWorld),this.tmpWorldDiff.copy(this.tmpLocalDiff).applyQuaternion(p.mesh.quaternion).normalize()}const S=t.dot(this.tmpWorldDiff);S<0&&t.addScaledVector(this.tmpWorldDiff,-S),a.copy(this.tmpWorldDiff),n=!0}continue}m.clampPoint(e,l),c.subVectors(e,l);const g=c.lengthSq();if(g<h){if(g>1e-6){const f=Math.sqrt(g);c.divideScalar(f),e.addScaledVector(c,i-f);const y=t.dot(c);y<0&&t.addScaledVector(c,-y),a.copy(c)}else{const f=Math.abs(e.x-m.min.x),y=Math.abs(m.max.x-e.x),S=Math.abs(m.max.y-e.y),M=Math.abs(e.z-m.min.z),A=Math.abs(m.max.z-e.z),w=Math.min(f,y,S,M,A);w===S?(e.y=m.max.y+i,a.set(0,1,0)):w===f?(e.x=m.min.x-i,a.set(-1,0,0)):w===y?(e.x=m.max.x+i,a.set(1,0,0)):w===M?(e.z=m.min.z-i,a.set(0,0,-1)):(e.z=m.max.z+i,a.set(0,0,1));const T=t.dot(a);T<0&&t.addScaledVector(a,-T)}n=!0}}return n&&s&&s.copy(a),n}intersectBoxRay(e,t,i,s,n){const a=Math.abs(t.x)>1e-6?1/t.x:1e9,r=Math.abs(t.y)>1e-6?1/t.y:1e9,l=Math.abs(t.z)>1e-6?1/t.z:1e9,c=(i.min.x-e.x)*a,h=(i.max.x-e.x)*a,u=(i.min.y-e.y)*r,d=(i.max.y-e.y)*r,p=(i.min.z-e.z)*l,m=(i.max.z-e.z)*l,v=Math.min(c,h),g=Math.max(c,h),f=Math.min(u,d),y=Math.max(u,d),S=Math.min(p,m),M=Math.max(p,m),A=Math.max(v,f,S),w=Math.min(g,y,M);return w>=0&&A<=w&&A<s?A<0?(n.copy(t).negate().normalize(),0):(A===v?n.set(t.x>0?-1:1,0,0):A===f?n.set(0,t.y>0?-1:1,0):n.set(0,0,t.z>0?-1:1),A):-1}checkSphereHit(e,t){if(e.y<=t)return{point:new x(e.x,0,e.z),normal:new x(0,1,0),distance:Math.max(0,e.y),isGround:!0};const i=t*t,s=new x,n=new x;for(let a=0;a<this.obstacles.length;a++){const r=this.obstacles[a];if(r.intact===!1||!r.mesh.visible)continue;const l=r.box;if(e.x+t<l.min.x||e.x-t>l.max.x||e.y+t<l.min.y||e.y-t>l.max.y||e.z+t<l.min.z||e.z-t>l.max.z)continue;if(r.isSlicedChunk||(r.slicedCount??0)>0){r.mesh.updateMatrixWorld();const u=r.center.clone().sub(e),d=u.length();if(d<1e-4)return{point:e.clone(),normal:new x(0,1,0),distance:0,isGround:!1};const p=u.divideScalar(d);this.meshRaycaster.set(e,p),this.meshRaycaster.near=0,this.meshRaycaster.far=d;const m=this.meshRaycaster.intersectObject(r.mesh,!1);if(m.length===0)return{point:e.clone(),normal:p.clone().negate(),distance:0,isGround:!1};if(m[0].distance<=t){let v=p.clone().negate();return m[0].face&&(this.tmpNormMat.getNormalMatrix(r.mesh.matrixWorld),v=m[0].face.normal.clone().applyMatrix3(this.tmpNormMat).normalize(),v.dot(p)>0&&v.negate()),{point:m[0].point.clone(),normal:v,distance:m[0].distance,isGround:!1}}continue}if(r.isRotated&&r.mesh.geometry.boundingBox){r.mesh.updateMatrixWorld(),this.tmpInvMat.copy(r.mesh.matrixWorld).invert(),this.tmpLocalPos.copy(e).applyMatrix4(this.tmpInvMat),r.mesh.geometry.boundingBox.clampPoint(this.tmpLocalPos,this.tmpLocalClosest),this.tmpLocalDiff.subVectors(this.tmpLocalPos,this.tmpLocalClosest);const d=this.tmpLocalDiff.lengthSq();if(d<=i)return d>1e-6?this.tmpWorldDiff.copy(this.tmpLocalDiff).normalize().applyQuaternion(r.mesh.quaternion).normalize():this.tmpWorldDiff.set(0,1,0),{point:this.tmpLocalClosest.clone().applyMatrix4(r.mesh.matrixWorld),normal:this.tmpWorldDiff.clone(),distance:Math.sqrt(d),isGround:!1};continue}l.clampPoint(e,s),n.subVectors(e,s);const h=n.lengthSq();if(h<=i){const u=h>1e-6?n.clone().normalize():new x(0,1,0);return{point:s.clone(),normal:u,distance:Math.sqrt(h),isGround:!1}}}return null}raycast(e,t,i){let s=i,n=null,a=!1;if(t.y<-1e-5&&e.y>=0){const l=-e.y/t.y;l>=0&&l<s&&(s=l,n=new x(0,1,0),a=!0)}const r=new x;for(let l=0;l<this.obstacles.length;l++){const c=this.obstacles[l];if(c.intact===!1||!c.mesh.visible)continue;const h=this.intersectBoxRay(e,t,c.box,s,r);if(h<0)continue;if(c.isSlicedChunk||(c.slicedCount??0)>0){c.mesh.updateMatrixWorld(),this.meshRaycaster.set(e,t),this.meshRaycaster.near=0,this.meshRaycaster.far=s;const d=this.meshRaycaster.intersectObject(c.mesh,!1);if(d.length>0&&d[0].distance<s)if(s=d[0].distance,a=!1,d[0].face){this.tmpNormMat.getNormalMatrix(c.mesh.matrixWorld);const p=d[0].face.normal.clone().applyMatrix3(this.tmpNormMat).normalize();p.dot(t)>0&&p.negate(),n=p}else n=t.clone().negate();else h===0&&(this.tmpInvMat.copy(c.mesh.matrixWorld).invert(),this.tmpLocalPos.copy(e).applyMatrix4(this.tmpInvMat),c.mesh.geometry.boundingBox?.containsPoint(this.tmpLocalPos)&&(s=0,a=!1,n=t.clone().negate()));continue}if(c.isRotated&&c.mesh.geometry.boundingBox){c.mesh.updateMatrixWorld(),this.tmpInvMat.copy(c.mesh.matrixWorld).invert(),this.tmpRayOriginLocal.copy(e).applyMatrix4(this.tmpInvMat),this.tmpInvQuat.copy(c.mesh.quaternion).invert(),this.tmpRayDirLocal.copy(t).applyQuaternion(this.tmpInvQuat).normalize();const d=this.intersectBoxRay(this.tmpRayOriginLocal,this.tmpRayDirLocal,c.mesh.geometry.boundingBox,s,this.tmpRayNormLocal);d>=0&&d<s&&(s=d,a=!1,n=this.tmpRayNormLocal.clone().applyQuaternion(c.mesh.quaternion).normalize())}else h<s&&(s=h,a=!1,n=r.clone())}return n?{point:e.clone().addScaledVector(t,s),normal:n,distance:s,isGround:a}:null}damageBreakableNear(e,t,i){const s=[],n=new x,a=t*t;for(let r=0;r<this.obstacles.length;r++){const l=this.obstacles[r];!l.breakable||l.intact===!1||(l.box.clampPoint(e,n),n.distanceToSquared(e)<=a&&(l.hp=(l.hp??110)-i,l.hp<=0&&(l.intact=!1,l.mesh.visible=!1,s.push(l))))}return s}resetBreakables(){for(let e=0;e<this.obstacles.length;e++){const t=this.obstacles[e];t.breakable&&(t.intact=!0,t.hp=t.maxHp??110,t.mesh.visible=!0)}}}const Mc=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Ug=`
  uniform float uProgress;
  uniform float uSeed;
  varying vec2 vUv;

  float hash11(float p) {
    p = fract(p * 0.1031);
    p *= p + 33.33;
    p *= p + p;
    return fract(p);
  }

  float noise1D(float x) {
    float i = floor(x);
    float f = fract(x);
    float u = f * f * (3.0 - 2.0 * f);
    return mix(hash11(i), hash11(i + 1.0), u);
  }

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    if (r > 1.0) discard;

    float ang = atan(p.y, p.x);
    float n1 = noise1D(ang * 5.0 + uSeed * 4.0);
    float n2 = noise1D(ang * 11.0 - uSeed * 7.0 + uProgress * 2.5);
    float wobble = (n1 * 0.6 + n2 * 0.4 - 0.5) * 0.16;

    float innerR = mix(0.22, 0.64, uProgress) + wobble;
    float outerR = mix(0.76, 0.98, uProgress) + wobble * 0.7;
    float band = smoothstep(innerR, innerR + 0.16, r) * (1.0 - smoothstep(outerR - 0.14, outerR, r));

    // Soft smoky rim breakup so it reads as creeping pale concrete floor dust
    float cloud = 0.62 + 0.38 * sin(ang * 7.0 + r * 9.0 + uSeed);
    float fade = smoothstep(0.0, 0.14, uProgress) * (1.0 - smoothstep(0.32, 1.0, uProgress));
    float alpha = band * cloud * fade * 0.56;
    if (alpha < 0.015) discard;

    vec3 col = mix(vec3(0.68, 0.66, 0.63), vec3(0.84, 0.81, 0.78), smoothstep(innerR, max(innerR + 0.05, outerR), r));
    gl_FragColor = vec4(col, alpha);
  }
`,Ng=`
  uniform float uAge;
  uniform float uMaxAge;
  uniform float uSeed;
  varying vec2 vUv;

  float hash11(float p) {
    p = fract(p * 0.1031);
    p *= p + 33.33;
    p *= p + p;
    return fract(p);
  }

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    if (r > 1.0) discard;

    float ang = atan(p.y, p.x);
    float sector = (ang + 3.14159265) / 6.2831853 * 13.0;
    float idx = floor(sector);
    float rnd = hash11(idx + uSeed * 17.1);
    float jagged = sin(r * 16.0 + rnd * 6.28) * 0.09;
    float localA = abs(fract(sector) - 0.5 + jagged) * 2.0;

    // Jagged radial fracture veins radiating from center burn
    float crackLen = 0.55 + rnd * 0.42;
    float crackWidth = mix(0.24, 0.03, clamp(r / max(0.08, crackLen), 0.0, 1.0));
    float crack = (1.0 - smoothstep(crackWidth * 0.25, crackWidth, localA)) * (1.0 - smoothstep(crackLen * 0.7, crackLen, r));

    // Irregular dark charred scorch blotch
    float scorchEdge = 0.72 + 0.18 * sin(ang * 5.0 + uSeed) + 0.09 * cos(ang * 9.0 - uSeed * 2.0);
    float scorch = 1.0 - smoothstep(scorchEdge * 0.35, scorchEdge, r);
    float hotCenter = 1.0 - smoothstep(0.0, 0.36, r);

    float t = clamp(uAge / max(0.01, uMaxAge), 0.0, 1.0);
    float emberHeat = (1.0 - smoothstep(0.06, 0.68, t)) * (0.85 + 0.15 * sin(uAge * 9.0 + rnd * 10.0));
    float fadeOut = 1.0 - smoothstep(0.68, 1.0, t);

    vec3 charCol = vec3(0.06, 0.05, 0.06);
    vec3 emberCol = mix(vec3(1.35, 0.32, 0.04), vec3(1.88, 1.25, 0.34), clamp(hotCenter + crack * 0.6, 0.0, 1.0));
    float glowMask = clamp((crack * 0.95 + hotCenter * 0.72) * emberHeat, 0.0, 1.0);

    vec3 col = mix(charCol, emberCol, glowMask);
    float alpha = clamp(max(scorch * 0.84, glowMask * 0.96), 0.0, 0.96) * fadeOut;
    if (alpha < 0.015) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;function Og(){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d");t.clearRect(0,0,256,256);const i=[[128,126,98,.42],[84,118,72,.36],[172,122,74,.36],[126,86,66,.32],[112,164,70,.3],[158,158,62,.28],[82,154,56,.26],[128,128,56,.34]];for(const[n,a,r,l]of i){const c=t.createRadialGradient(n,a,r*.1,n,a,r);c.addColorStop(0,`rgba(255, 255, 255, ${l})`),c.addColorStop(.55,`rgba(232, 230, 226, ${l*.65})`),c.addColorStop(1,"rgba(205, 202, 198, 0)"),t.fillStyle=c,t.beginPath(),t.arc(n,a,r,0,Math.PI*2),t.fill()}const s=new zr(e);return s.needsUpdate=!0,s}class zg{maxStaticSlabs=960;maxFlyingChunks=380;maxEdgeBlocks=48;maxDustPuffs=240;scene;staticMesh;flyingMesh;edgeBlockMesh;dustSprites=[];dustTex;ringGeo;decalGeo;groundRings=[];scorchDecals=[];qualityScale=1;staticSlabs=[];flyingChunks=[];edgeBlocks=[];dustPuffs=[];dummy=new xt;zeroScaleMatrix=new qe().makeScale(0,0,0);constructor(e){this.scene=e;const t=typeof window<"u"&&(window.matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0),i=new _t(1.12,.96,1.12),s=new Bt({color:1777189,roughness:.86,metalness:.08,flatShading:!0});this.staticMesh=new Hi(i,s,this.maxStaticSlabs),this.staticMesh.castShadow=!t,this.staticMesh.receiveShadow=!0,this.staticMesh.frustumCulled=!1,e.add(this.staticMesh);const n=new _t(.94,.9,.94);this.flyingMesh=new Hi(n,s,this.maxFlyingChunks),this.flyingMesh.castShadow=!t,this.flyingMesh.receiveShadow=!1,this.flyingMesh.frustumCulled=!1,e.add(this.flyingMesh);const a=new _t(1.9,1.48,1.9),r=new Bt({color:3883599,roughness:.8,metalness:.08,flatShading:!0});this.edgeBlockMesh=new Hi(a,r,this.maxEdgeBlocks),this.edgeBlockMesh.castShadow=!t,this.edgeBlockMesh.receiveShadow=!0,this.edgeBlockMesh.frustumCulled=!1,e.add(this.edgeBlockMesh),this.ringGeo=new Je(2,2),this.ringGeo.rotateX(-Math.PI/2),this.decalGeo=new Je(2,2),this.dustTex=Og();for(let l=0;l<this.maxDustPuffs;l++){const c=new Nr({map:this.dustTex,transparent:!0,opacity:0,depthWrite:!1,color:13223100}),h=new gh(c);h.visible=!1,h.renderOrder=6,e.add(h),this.dustSprites.push(h),this.dustPuffs.push({active:!1,pos:new x,vel:new x,startScale:1,maxScale:4,rot:0,rotSpeed:0,age:0,maxAge:1,baseAlpha:.5,flatGround:!1,color:13223100})}for(let l=0;l<this.maxStaticSlabs;l++)this.staticMesh.setMatrixAt(l,this.zeroScaleMatrix);this.staticMesh.instanceMatrix.needsUpdate=!0;for(let l=0;l<this.maxFlyingChunks;l++)this.flyingChunks.push({active:!1,pos:new x,vel:new x,rot:new Tt,angVel:new x,scale:new x(1,1,1),age:0,maxAge:3}),this.flyingMesh.setMatrixAt(l,this.zeroScaleMatrix);this.flyingMesh.instanceMatrix.needsUpdate=!0;for(let l=0;l<this.maxEdgeBlocks;l++)this.edgeBlocks.push({active:!1,pos:new x,vel:new x,rot:new Tt,angVel:new x,scale:new x(1,1,1),age:0,maxAge:6}),this.edgeBlockMesh.setMatrixAt(l,this.zeroScaleMatrix);this.edgeBlockMesh.instanceMatrix.needsUpdate=!0}spawnCrater(e,t,i=7.5){const s=t.clone().normalize(),n=Math.abs(s.y)<.45,a=Math.abs(s.y)>.9?new x(1,0,0):new x(0,1,0),r=new x().crossVectors(s,a).normalize(),l=new x().crossVectors(s,r).normalize(),c=n?i*1.15:i*1.48,h=Math.min(48,Math.max(18,Math.floor(c*(n?2.6:3.4))));for(let p=0;p<h;p++){const m=p/h,v=m<.22,g=m>=.22&&m<.72,f=p/h*Math.PI*2+(Math.random()-.5)*.42,y=r.clone().multiplyScalar(Math.cos(f)).addScaledVector(l,Math.sin(f)),S=v?c*(.08+Math.random()*.34):g?c*(.46+Math.random()*.42):c*(.85+Math.random()*.48),M=n?.26+Math.random()*.85:g?.95+Math.random()*1.85:.42+Math.random()*.95,A=e.clone().addScaledVector(y,S).addScaledVector(s,M),w=new x().crossVectors(s,y).normalize(),T=new vt().setFromUnitVectors(new x(0,1,0),s),E=new vt().setFromAxisAngle(w,.28+Math.random()*.82),_=new vt().setFromAxisAngle(s,Math.random()*Math.PI*2);T.premultiply(E).multiply(_);const b=v?1.15+Math.random()*1.25:g?2.1+Math.random()*2.15:1.55+Math.random()*1.65,P=new x(b*(.85+Math.random()*.58),b*(n?.6+Math.random()*.48:.85+Math.random()*.56),b*(.85+Math.random()*.58));this.addStaticSlab({pos:A,quat:T,scale:P,age:0,maxAge:30+Math.random()*14})}const u=Math.min(44,Math.max(18,Math.floor(i*4)));for(let p=0;p<u;p++){const m=Math.random()*Math.PI*2;if(n){const v=.35+Math.random()*.65,g=s.clone().multiplyScalar(.85+Math.random()*.5).addScaledVector(r,Math.cos(m)*v).addScaledVector(l,Math.sin(m)*v).add(new x(0,.18+Math.random()*.5,0)).normalize(),f=16+Math.random()*30,S=p<u*.38?.55+Math.random()*.65:1.35+Math.random()*1.85;this.spawnFlyingChunk(e.clone().addScaledVector(s,.8+Math.random()*1.2),g.multiplyScalar(f),new x(S*(.85+Math.random()*.45),S*(.78+Math.random()*.45),S*(.85+Math.random()*.45)),2.6+Math.random()*1.5)}else{const v=p<u*.38,g=v?.16+Math.random()*.28:.45+Math.random()*.65,f=s.clone().multiplyScalar(v?1:.65+Math.random()*.45).addScaledVector(r,Math.cos(m)*g).addScaledVector(l,Math.sin(m)*g).normalize(),y=v?26+Math.random()*28:16+Math.random()*26,S=v?.65+Math.random()*.8:1.45+Math.random()*1.95;this.spawnFlyingChunk(e.clone().addScaledVector(s,.7+Math.random()*1.2),f.multiplyScalar(y),new x(S*(.85+Math.random()*.45),S*(.8+Math.random()*.45),S*(.85+Math.random()*.45)),2.8+Math.random()*1.8)}}const d=Math.max(4,Math.round(Math.min(22,Math.max(12,Math.floor(i*2.1)))*this.qualityScale));for(let p=0;p<d;p++){const m=p/d*Math.PI*2+(Math.random()-.5)*.25,v=r.clone().multiplyScalar(Math.cos(m)).addScaledVector(l,Math.sin(m)),g=e.clone().addScaledVector(v,i*(.28+Math.random()*.42)).addScaledVector(s,n?.9+Math.random()*1.4:.75+Math.random()*1),f=v.multiplyScalar((n?8:7.5)+Math.random()*11).addScaledVector(s,n?5.5+Math.random()*6.5:1.6+Math.random()*3.4);this.spawnDust(g,f,i*.48,i*(1.42+Math.random()*.85),1.15+Math.random()*.75,n?.52:.56,!n,n?14276046:14077893)}if(n||this.spawnGroundDustRing(e,Math.max(0,e.y),Math.max(16,i*3.1)),i>=4.5&&(n||e.y>=4)){const p=Math.max(2,Math.round(Math.min(7,Math.max(3,Math.floor(i*.72)))*this.qualityScale));this.spawnMonolithEdgeCollapse(e,s,p)}i>=4.2&&this.spawnScorchDecal(e,s,i*1.15)}spawnScorchDecal(e,t,i=6.5){const s=t.clone().normalize(),n=new Ue({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:me,uniforms:{uAge:{value:0},uMaxAge:{value:9.5+Math.random()*2.5},uSeed:{value:Math.random()*50}},vertexShader:Mc,fragmentShader:Ng}),a=new W(this.decalGeo,n);if(a.position.copy(e).addScaledVector(s,.16),a.quaternion.setFromUnitVectors(new x(0,0,1),s),a.rotateZ(Math.random()*Math.PI*2),a.scale.setScalar(i),a.renderOrder=4,this.scene.add(a),this.scorchDecals.push({mesh:a,mat:n,age:0,maxAge:n.uniforms.uMaxAge.value}),this.scorchDecals.length>22){const r=this.scorchDecals.shift();this.scene.remove(r.mesh),r.mat.dispose()}}shatterPillar(e,t){const i=new x(e.x,.2,e.z);this.spawnCrater(i,new x(0,1,0),Math.max(7.5,t.x*1.35));for(let s=0;s<32;s++){const n=Math.random(),a=e.x+(Math.random()-.5)*t.x,r=Math.max(1.2,n*t.y),l=e.z+(Math.random()-.5)*t.z,c=new x(a-e.x,.25+Math.random()*.65,l-e.z);c.lengthSq()<.01&&c.set(Math.random()-.5,.5,Math.random()-.5),c.normalize();const h=12+Math.random()*24,u=1.2+Math.random()*1.65;this.spawnFlyingChunk(new x(a,r,l),c.multiplyScalar(h),new x(u,u*(.8+Math.random()*.45),u),2.8+Math.random()*1.8)}for(let s=0;s<3;s++){const n=new x(e.x,t.y*(.28+s*.28),e.z),a=new x(Math.random()-.5,.25,Math.random()-.5).normalize();this.spawnMonolithEdgeCollapse(n,a,5)}for(let s=0;s<10;s++){const n=2+s/9*t.y*.92;this.spawnDust(new x(e.x+(Math.random()-.5)*t.x*.8,n,e.z+(Math.random()-.5)*t.z*.8),new x((Math.random()-.5)*14,3+Math.random()*6,(Math.random()-.5)*14),4.5,15.5,1.75+Math.random()*.7,.58,!1,14078408)}}spawnMonolithEdgeCollapse(e,t,i=5){const s=t.clone().normalize(),n=Math.abs(s.y)<.45,a=Math.abs(s.y)>.9?new x(1,0,0):new x(0,1,0),r=new x().crossVectors(s,a).normalize();for(let l=0;l<i;l++){let c=null,h=this.edgeBlocks[0];for(const v of this.edgeBlocks){if(!v.active){c=v;break}v.age>h.age&&(h=v)}const u=c??h,d=(Math.random()-.5)*6.5,p=n?(Math.random()-.35)*5:Math.random()*1.4;u.active=!0,u.pos.copy(e).addScaledVector(s,.9+Math.random()*1.1).addScaledVector(r,d).add(new x(0,p,0));const m=n?8+Math.random()*15:6+Math.random()*12;u.vel.copy(s).multiplyScalar(m).addScaledVector(r,(Math.random()-.5)*11).add(new x(0,n?2+Math.random()*8:8+Math.random()*10,0)),u.rot.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI),u.angVel.set((Math.random()-.5)*4.8,(Math.random()-.5)*4.8,(Math.random()-.5)*4.8),u.scale.set(.95+Math.random()*1.05,.78+Math.random()*.85,.95+Math.random()*1.05),u.age=0,u.maxAge=5.4+Math.random()*2.2}}spawnGroundDustRing(e,t=0,i=24){const s=new Ue({transparent:!0,depthWrite:!1,side:me,uniforms:{uProgress:{value:0},uSeed:{value:Math.random()*50}},vertexShader:Mc,fragmentShader:Ug}),n=new W(this.ringGeo,s);n.position.set(e.x,t+.22,e.z),n.rotation.y=Math.random()*Math.PI*2;const a=Math.max(2.8,i*.22);if(n.scale.setScalar(a),n.renderOrder=5,this.scene.add(n),this.groundRings.push({mesh:n,mat:s,age:0,maxAge:1.55,startScale:a,maxScale:i}),this.groundRings.length>10){const r=this.groundRings.shift();this.scene.remove(r.mesh),r.mat.dispose()}}spawnSkimDebris(e,t,i=1,s=0){const n=new x(t.x,0,t.z);if(n.lengthSq()<1)return;const a=n.normalize(),r=new x(-a.z,0,a.x),l=U.clamp(i,.5,2),c=s>.5;for(let d=0;d<(l>.9?2:1);d++){const p=new x(e.x+r.x*(Math.random()-.5)*4.4-a.x*(d*1.8+Math.random()*1.3),s+.38+Math.random()*.48,e.z+r.z*(Math.random()-.5)*4.4-a.z*(d*1.8+Math.random()*1.3)),m=new vt().setFromEuler(new Tt((Math.random()-.5)*1,Math.random()*Math.PI*2,(Math.random()-.5)*1)),v=(1.35+Math.random()*1.35)*(.82+l*.24);this.addStaticSlab({pos:p,quat:m,scale:new x(v*1.2,v*.62,v*1.2),age:0,maxAge:28+Math.random()*12})}const h=l>.95?2:1;for(let d=0;d<h;d++)for(const p of[-1,1]){const m=d===1,v=m?(4.8+Math.random()*3.8)*(.82+l*.26):(2.6+Math.random()*2.5)*(.82+l*.26),g=-d*1.9-Math.random()*1.8,f=m?.55+Math.random()*1.15:.95+Math.random()*(1.85*Math.min(1.4,l)),y=new x(e.x+r.x*p*v+a.x*g,s+f,e.z+r.z*p*v+a.z*g),S=new vt().setFromEuler(new Tt((Math.random()-.5)*1.4,Math.random()*Math.PI*2,p*(.35+Math.random()*.65))),M=(m?1.45+Math.random()*1.55:1.85+Math.random()*2.15)*(.82+l*.26),A=new x(M*(.88+Math.random()*.5),M*(.82+Math.random()*.52),M*(.88+Math.random()*.5));this.addStaticSlab({pos:y,quat:S,scale:A,age:0,maxAge:28+Math.random()*12})}const u=Math.max(5,Math.floor((c?7.5:5.8)*l));for(let d=0;d<u;d++){const p=d%2===0?1:-1,m=d>=u*.58,v=new x(e.x+r.x*p*(1.8+Math.random()*3),s+.8+Math.random()*1.4,e.z+r.z*p*(1.8+Math.random()*3)),g=c?6+Math.random()*16:-(2+Math.random()*8),f=r.clone().multiplyScalar(p*(11.5+Math.random()*18.5)*l).addScaledVector(a,g).add(new x(0,(m?9:13.5)+Math.random()*16*l,0)),y=m?.65+Math.random()*.72:1.35+Math.random()*1.85;this.spawnFlyingChunk(v,f,new x(y,y*(.85+Math.random()*.4),y*(.88+Math.random()*.4)),c?2.8+Math.random()*1.4:1.9+Math.random()*1.2)}this.spawnDust(new x(e.x,s+1.45,e.z),a.clone().multiplyScalar(-4.5).add(new x(0,1.4,0)),3.8*l,10.8*l,1.1+Math.random()*.4,.56,!c,14604495);for(const d of[-1,1]){const p=new x(e.x+r.x*d*(4.2+Math.random()*2.6),s+1.5+Math.random()*1.1,e.z+r.z*d*(4.2+Math.random()*2.6)),m=r.clone().multiplyScalar(d*(12.5+Math.random()*12.5)*l).addScaledVector(a,-(2+Math.random()*5.5)).add(new x(0,1.8+Math.random()*2.6,0));this.spawnDust(p,m,4.8*l,16.8*l,1.35+Math.random()*.7,.5,!c,13355202)}}spawnWallScrape(e,t,i,s=1){const n=t.clone().normalize(),a=U.clamp(s,.6,2),r=Math.abs(n.y)>.9?new x(1,0,0):new x(0,1,0),l=new x().crossVectors(n,r).normalize(),c=Math.max(4,Math.floor(6*a));for(let h=0;h<c;h++){const u=(Math.random()-.5)*2,d=n.clone().multiplyScalar((9+Math.random()*15)*a).addScaledVector(l,u*(6+Math.random()*10)).add(new x(0,(Math.random()-.35)*14+i.y*.25,0)),p=.88+Math.random()*1.45;this.spawnFlyingChunk(e.clone().addScaledVector(n,.55),d,new x(p,p*.88,p),2.3+Math.random()*1.3)}for(let h=0;h<3;h++){const u=n.clone().multiplyScalar(4.5+Math.random()*6.5).addScaledVector(l,(Math.random()-.5)*8).add(new x(0,1.5+Math.random()*3,0));this.spawnDust(e.clone().addScaledVector(n,.6),u,2.4*a,8.2*a,.95+Math.random()*.45,.52,!1,14210253)}}spawnDust(e,t,i,s,n,a=.5,r=!1,l=13223100){for(let c=0;c<this.dustPuffs.length;c++){const h=this.dustPuffs[c];if(!h.active){h.active=!0,h.pos.copy(e),h.vel.copy(t),h.startScale=i,h.maxScale=s,h.rot=Math.random()*Math.PI*2,h.rotSpeed=(Math.random()-.5)*1.15,h.age=0,h.maxAge=n,h.baseAlpha=a,h.flatGround=r,h.color=l;return}}}addStaticSlab(e){this.staticSlabs.length>=this.maxStaticSlabs&&this.staticSlabs.shift(),this.staticSlabs.push(e)}spawnFlyingChunk(e,t,i,s){for(let n=0;n<this.flyingChunks.length;n++){const a=this.flyingChunks[n];if(!a.active){a.active=!0,a.pos.copy(e),a.vel.copy(t),a.rot.set(Math.random()*6,Math.random()*6,Math.random()*6),a.angVel.set((Math.random()-.5)*11,(Math.random()-.5)*11,(Math.random()-.5)*11),a.scale.copy(i),a.age=0,a.maxAge=s;return}}}update(e){let t=!1;for(let n=this.staticSlabs.length-1;n>=0;n--){const a=this.staticSlabs[n];a.age+=e,a.age>=a.maxAge&&(this.staticSlabs.splice(n,1),t=!0)}if(t||this.staticSlabs.length>0){for(let n=0;n<this.staticSlabs.length;n++){const a=this.staticSlabs[n],r=a.age>a.maxAge-1.5?Math.max(0,(a.maxAge-a.age)/1.5):1,l=Math.min(1,a.age/.06),c=r*l;this.dummy.position.copy(a.pos),this.dummy.quaternion.copy(a.quat),this.dummy.scale.copy(a.scale).multiplyScalar(c),this.dummy.updateMatrix(),this.staticMesh.setMatrixAt(n,this.dummy.matrix)}for(let n=this.staticSlabs.length;n<this.maxStaticSlabs;n++)this.staticMesh.setMatrixAt(n,this.zeroScaleMatrix);this.staticMesh.instanceMatrix.needsUpdate=!0}let i=0;for(let n=0;n<this.flyingChunks.length;n++){const a=this.flyingChunks[n];if(!a.active)continue;if(a.age+=e,a.age>=a.maxAge){a.active=!1;continue}a.vel.y-=34*e,a.pos.addScaledVector(a.vel,e),a.pos.y<a.scale.y*.45&&(a.pos.y=a.scale.y*.45,a.vel.y=Math.abs(a.vel.y)*.28,a.vel.x*=.68,a.vel.z*=.68,a.angVel.multiplyScalar(.68)),a.rot.x+=a.angVel.x*e,a.rot.y+=a.angVel.y*e,a.rot.z+=a.angVel.z*e;const r=a.age>a.maxAge-.55?Math.max(0,(a.maxAge-a.age)/.55):1;this.dummy.position.copy(a.pos),this.dummy.rotation.copy(a.rot),this.dummy.scale.copy(a.scale).multiplyScalar(r),this.dummy.updateMatrix(),this.flyingMesh.setMatrixAt(i++,this.dummy.matrix)}for(let n=i;n<this.maxFlyingChunks;n++)this.flyingMesh.setMatrixAt(n,this.zeroScaleMatrix);this.flyingMesh.instanceMatrix.needsUpdate=!0;let s=0;for(let n=0;n<this.edgeBlocks.length;n++){const a=this.edgeBlocks[n];if(!a.active)continue;if(a.age+=e,a.age>=a.maxAge){a.active=!1;continue}const r=a.vel.y;a.vel.y-=42*e,a.pos.addScaledVector(a.vel,e);const l=a.scale.y*.74;a.pos.y<l&&(a.pos.y=l,r<-14&&this.spawnDust(new x(a.pos.x,.7,a.pos.z),new x((Math.random()-.5)*5,2.2,(Math.random()-.5)*5),1.8,5.8,.95,.46,!0,13157307),a.vel.y=Math.abs(a.vel.y)*.22,a.vel.y<1.8&&(a.vel.y=0),a.vel.x*=.58,a.vel.z*=.58,a.angVel.multiplyScalar(.55)),a.rot.x+=a.angVel.x*e,a.rot.y+=a.angVel.y*e,a.rot.z+=a.angVel.z*e;const c=a.age>a.maxAge-.8?Math.max(0,(a.maxAge-a.age)/.8):1;this.dummy.position.copy(a.pos),this.dummy.rotation.copy(a.rot),this.dummy.scale.copy(a.scale).multiplyScalar(c),this.dummy.updateMatrix(),this.edgeBlockMesh.setMatrixAt(s++,this.dummy.matrix)}for(let n=s;n<this.maxEdgeBlocks;n++)this.edgeBlockMesh.setMatrixAt(n,this.zeroScaleMatrix);this.edgeBlockMesh.instanceMatrix.needsUpdate=!0;for(let n=0;n<this.dustPuffs.length;n++){const a=this.dustPuffs[n],r=this.dustSprites[n];if(!a.active){r.visible=!1;continue}if(a.age+=e,a.age>=a.maxAge){a.active=!1,r.visible=!1;continue}a.vel.multiplyScalar(Math.exp(-2.6*e)),a.pos.addScaledVector(a.vel,e),a.flatGround&&a.pos.y<.7&&(a.pos.y=.7),a.rot+=a.rotSpeed*e;const l=a.age/a.maxAge,c=1-Math.pow(1-l,2.5),h=U.lerp(a.startScale,a.maxScale,c),u=l<.14?l/.14*a.baseAlpha:(1-(l-.14)/.86)*a.baseAlpha;r.visible=!0,r.position.copy(a.pos),r.scale.set(h*(a.flatGround?1.55:1),h*(a.flatGround?.72:1),1),r.material.rotation=a.rot,r.material.color.setHex(a.color),r.material.opacity=Math.max(0,u)}for(let n=this.groundRings.length-1;n>=0;n--){const a=this.groundRings[n];if(a.age+=e,a.age>=a.maxAge){this.scene.remove(a.mesh),a.mat.dispose(),this.groundRings.splice(n,1);continue}const r=a.age/a.maxAge,l=1-Math.pow(1-r,2.6);a.mesh.scale.setScalar(U.lerp(a.startScale,a.maxScale,l)),a.mat.uniforms.uProgress.value=r}for(let n=this.scorchDecals.length-1;n>=0;n--){const a=this.scorchDecals[n];if(a.age+=e,a.age>=a.maxAge){this.scene.remove(a.mesh),a.mat.dispose(),this.scorchDecals.splice(n,1);continue}a.mat.uniforms.uAge.value=a.age}}setQualityScale(e){this.qualityScale=U.clamp(e,.35,1)}reset(){for(const e of this.groundRings)this.scene.remove(e.mesh),e.mat.dispose();this.groundRings.length=0;for(const e of this.scorchDecals)this.scene.remove(e.mesh),e.mat.dispose();this.scorchDecals.length=0,this.staticSlabs.length=0;for(let e=0;e<this.maxStaticSlabs;e++)this.staticMesh.setMatrixAt(e,this.zeroScaleMatrix);this.staticMesh.instanceMatrix.needsUpdate=!0;for(let e=0;e<this.maxFlyingChunks;e++)this.flyingChunks[e].active=!1,this.flyingMesh.setMatrixAt(e,this.zeroScaleMatrix);this.flyingMesh.instanceMatrix.needsUpdate=!0;for(let e=0;e<this.maxEdgeBlocks;e++)this.edgeBlocks[e].active=!1,this.edgeBlockMesh.setMatrixAt(e,this.zeroScaleMatrix);this.edgeBlockMesh.instanceMatrix.needsUpdate=!0;for(let e=0;e<this.maxDustPuffs;e++)this.dustPuffs[e].active=!1,this.dustSprites[e].visible=!1}}const Ti=1e-4;function Vg(o,e,t){const i=t.clone().normalize(),s=i.dot(e),n=o.getAttribute("position");if(!n||n.count<3)return null;const a=o.getIndex(),r=a?a.count/3:n.count/3,l=[],c=[],h=[],u=new x,d=new x,p=new x,m=(E,_,b,P)=>{E.push(_.x,_.y,_.z,b.x,b.y,b.z,P.x,P.y,P.z)},v=(E,_,b,P)=>{const F=_-P,D=Math.abs(F)>1e-7?U.clamp(_/F,0,1):.5;return new x().lerpVectors(E,b,D)};for(let E=0;E<r;E++){const _=a?a.getX(E*3):E*3,b=a?a.getX(E*3+1):E*3+1,P=a?a.getX(E*3+2):E*3+2;u.fromBufferAttribute(n,_),d.fromBufferAttribute(n,b),p.fromBufferAttribute(n,P);const F=i.dot(u)-s,D=i.dot(d)-s,L=i.dot(p)-s,V=F>=-Ti,H=D>=-Ti,Y=L>=-Ti,z=F<=Ti,ee=D<=Ti,de=L<=Ti;if(V&&H&&Y){m(c,u,d,p);continue}if(z&&ee&&de){m(l,u,d,p);continue}const Se=[u.clone(),d.clone(),p.clone()],De=[F,D,L],He=[F>Ti,D>Ti,L>Ti],J=(He[0]?1:0)+(He[1]?1:0)+(He[2]?1:0);let se=0;const be=J===1;for(let wt=0;wt<3;wt++)if(He[wt]===be){se=wt;break}const ue=Se[se],Re=Se[(se+1)%3],Ie=Se[(se+2)%3],Ve=De[se],ke=De[(se+1)%3],Ke=De[(se+2)%3],ht=v(ue,Ve,Re,ke),I=v(ue,Ve,Ie,Ke);h.push(ht,I),be?(m(c,ue,ht,I),m(l,Re,Ie,I),m(l,Re,I,ht)):(m(l,ue,ht,I),m(c,Re,Ie,I),m(c,Re,I,ht))}if(l.length<9||c.length<9||h.length<3)return null;const g=[];for(let E=0;E<h.length;E++){const _=h[E];let b=!1;for(let P=0;P<g.length;P++)if(g[P].distanceToSquared(_)<1e-4){b=!0;break}b||g.push(_)}if(g.length<3)return null;const f=new x;for(const E of g)f.add(E);f.divideScalar(g.length);const y=Math.abs(i.y)<.9?new x(0,1,0):new x(1,0,0),S=new x().crossVectors(y,i).normalize(),M=new x().crossVectors(i,S).normalize();g.sort((E,_)=>{const b=Math.atan2(E.clone().sub(f).dot(M),E.clone().sub(f).dot(S)),P=Math.atan2(_.clone().sub(f).dot(M),_.clone().sub(f).dot(S));return b-P});const A=[],w=[];for(let E=0;E<g.length;E++){const _=g[E],b=g[(E+1)%g.length];m(A,f,_,b),m(w,f,b,_)}const T=(E,_)=>{const b=E.length/3,P=_.length/3,F=new Float32Array(E.length+_.length);F.set(E,0),F.set(_,E.length);const D=new it;return D.setAttribute("position",new gt(F,3)),D.computeVertexNormals(),D.addGroup(0,b,0),D.addGroup(b,P,1),D.computeBoundingBox(),D.computeBoundingSphere(),D};return{lowerGeo:T(l,A),upperGeo:T(c,w),capCenterLocal:f}}class Gg{scene;destruction;audio;chunks=[];activeGlowObstacles=[];maxDynamicChunks=140;constructor(e,t,i){this.scene=e,this.destruction=t,this.audio=i}createMoltenCutMaterial(){return new Bt({color:16765514,emissive:16752156,emissiveIntensity:2.45,roughness:.35,metalness:.08,side:me})}sliceObstaclesAlongBlade(e,t,i,s,n=440,a=60,r=12){const l=i.clone().normalize(),c=s.clone().normalize();c.y<0&&c.negate();const h=new x().crossVectors(l,c).normalize(),u=[];let d=0;const p=[],m=[new x,new x,new x,new x,new x,new x,new x,new x],v=e.length;for(let f=0;f<v;f++){const y=e[f];if(y.intact===!1||!y.mesh.visible||(y.slicedCount??0)>=6||Math.max(y.size.x,y.size.y,y.size.z)<4.2)continue;const S=y.center.clone().sub(t),M=S.dot(l),A=y.size.length()*.5;if(M+A<2||M-A>n||Math.abs(S.dot(h))-A>a)continue;const T=y.box;m[0].set(T.min.x,T.min.y,T.min.z),m[1].set(T.min.x,T.min.y,T.max.z),m[2].set(T.min.x,T.max.y,T.min.z),m[3].set(T.min.x,T.max.y,T.max.z),m[4].set(T.max.x,T.min.y,T.min.z),m[5].set(T.max.x,T.min.y,T.max.z),m[6].set(T.max.x,T.max.y,T.min.z),m[7].set(T.max.x,T.max.y,T.max.z);let E=1/0,_=-1/0;for(let b=0;b<8;b++){const P=m[b].clone().sub(t).dot(c);P<E&&(E=P),P>_&&(_=P)}E<-1.35&&_>1.35&&p.push({obs:y,forwardDist:M})}p.sort((f,y)=>f.forwardDist-y.forwardDist);const g=Math.min(p.length,r);for(let f=0;f<g;f++){const{obs:y,forwardDist:S}=p[f],M=y.mesh;M.updateMatrixWorld(!0);const A=new qe().copy(M.matrixWorld).invert(),w=t.clone().applyMatrix4(A),T=new Xe().getNormalMatrix(A),E=c.clone().applyMatrix3(T).normalize(),_=Vg(M.geometry,w,E);if(!_)continue;y.isSlicedChunk||y.originalGeo?M.geometry.dispose():(y.originalGeo=M.geometry,y.originalMat=M.material,y.originalBox=y.box.clone(),y.originalCenter=y.center.clone(),y.originalSize=y.size.clone());const b=y.originalMat??M.material,P=Array.isArray(b)?b[0]:b,F=this.createMoltenCutMaterial(),D=this.createMoltenCutMaterial();if(y.cutGlowMat&&y.cutGlowMat.dispose(),y.cutGlowMat=F,y.cutGlowAge=0,y.slicedCount=(y.slicedCount??0)+1,this.activeGlowObstacles.includes(y)||this.activeGlowObstacles.push(y),y.isSlicedChunk){const ke=this.chunks.find(Ke=>Ke.obs===y);ke&&(ke.cutMat=F,ke.age=0)}M.geometry=_.lowerGeo,M.material=[P,F],M.updateMatrixWorld(!0),y.box.setFromObject(M),y.box.getCenter(y.center),y.box.getSize(y.size);const L=_.upperGeo;L.computeBoundingBox();const V=L.boundingBox,H=new x;V.getCenter(H),L.translate(-H.x,-H.y,-H.z),L.computeBoundingBox(),L.computeBoundingSphere();const Y=H.clone().applyMatrix4(M.matrixWorld),z=_.capCenterLocal.clone().applyMatrix4(M.matrixWorld);u.push(z);const ee=new W(L,[P,D]);ee.position.copy(Y),ee.quaternion.copy(M.quaternion),ee.scale.copy(M.scale),ee.castShadow=!0,ee.receiveShadow=!0,ee.updateMatrixWorld(!0),this.scene.add(ee);const de=new xi().setFromObject(ee),Se=new x,De=new x;de.getCenter(Se),de.getSize(De);const He={box:de,center:Se,size:De,mesh:ee,intact:!0,isSlicedChunk:!0,isRotated:!0,slicedCount:y.slicedCount,originalMat:P,cutGlowMat:D,cutGlowAge:0};e.push(He);const J=f%2===0?1:-1,se=l.clone().multiplyScalar(.55).addScaledVector(h,J*(.65+Math.random()*.35)).projectOnPlane(c).normalize(),be=12+Math.random()*7.5,ue=se.multiplyScalar(be),Re=ue.clone().add(new x(0,2.5+Math.random()*2.5,0)),Ie=new x().crossVectors(new x(0,1,0),se);Ie.lengthSq()<.01&&Ie.set(1,0,0),Ie.normalize();const Ve=Ie.multiplyScalar(.36+Math.random()*.36);if(Ve.y+=(Math.random()-.5)*.22,this.chunks.length>=this.maxDynamicChunks){const ke=this.chunks.shift();ke&&this.disposeChunk(ke,e)}this.chunks.push({mesh:ee,obs:He,cutMat:D,vel:Re,slideVel:ue,angVel:Ve,pauseTimer:.14+Math.min(.46,Math.max(0,S)*28e-5+f*.008),age:0,hasLanded:!1,settled:!1,active:!0}),this.destruction.spawnSkimDebris(z,ue.clone().multiplyScalar(2.4),1.45,z.y),d++}return{slicedCount:d,slicePoints:u}}updateMoltenMaterial(e,t){const i=U.clamp(t/7,0,1),s=Math.pow(i,.72);if(s<.45){const n=s/.45;e.color.setRGB(U.lerp(1,.96,n),U.lerp(.88,.48,n),U.lerp(.28,.12,n)),e.emissive.setRGB(1,U.lerp(.72,.34,n),U.lerp(.14,.04,n)),e.emissiveIntensity=U.lerp(2.45,1.35,n)}else{const n=(s-.45)/.55;e.color.setRGB(U.lerp(.96,.28,n),U.lerp(.48,.31,n),U.lerp(.12,.35,n)),e.emissive.setRGB(U.lerp(1,.03,n),U.lerp(.34,.02,n),.02),e.emissiveIntensity=U.lerp(1.35,0,n)}}update(e){for(let t=this.activeGlowObstacles.length-1;t>=0;t--){const i=this.activeGlowObstacles[t];if(!i.cutGlowMat){this.activeGlowObstacles.splice(t,1);continue}i.cutGlowAge=(i.cutGlowAge??0)+e,this.updateMoltenMaterial(i.cutGlowMat,i.cutGlowAge),i.cutGlowAge>=7.2&&this.activeGlowObstacles.splice(t,1)}for(let t=this.chunks.length-1;t>=0;t--){const i=this.chunks[t];if(!i.active){this.chunks.splice(t,1);continue}if(i.age+=e,i.age<=7.4&&this.updateMoltenMaterial(i.cutMat,i.age),!i.settled){if(i.pauseTimer>0?(i.pauseTimer-=e,i.mesh.position.addScaledVector(i.slideVel,e*.16)):(i.vel.y-=30*e,i.mesh.position.addScaledVector(i.vel,e),i.mesh.rotation.x+=i.angVel.x*e,i.mesh.rotation.y+=i.angVel.y*e,i.mesh.rotation.z+=i.angVel.z*e),i.mesh.updateMatrixWorld(!0),i.obs.box.setFromObject(i.mesh),i.obs.box.min.y<0){const s=-i.obs.box.min.y;if(i.mesh.position.y+=s,i.mesh.updateMatrixWorld(!0),i.obs.box.setFromObject(i.mesh),!i.hasLanded&&Math.abs(i.vel.y)>7.5){i.hasLanded=!0;const n=new x(i.mesh.position.x,.25,i.mesh.position.z),a=U.clamp(i.obs.size.length()*.16,4.5,11.5);this.destruction.spawnCrater(n,new x(0,1,0),a),this.audio.playBuildingCollapse(.78)}i.vel.y=Math.abs(i.vel.y)*.14,i.vel.y<1.8&&(i.vel.y=0),i.vel.x*=Math.exp(-5.4*e),i.vel.z*=Math.exp(-5.4*e),i.angVel.multiplyScalar(Math.exp(-6.2*e)),i.vel.lengthSq()<.08&&i.angVel.lengthSq()<.008&&i.pauseTimer<=0&&(i.vel.set(0,0,0),i.angVel.set(0,0,0),i.settled=!0)}i.obs.box.getCenter(i.obs.center),i.obs.box.getSize(i.obs.size)}}}disposeChunk(e,t){if(e.active=!1,this.scene.remove(e.mesh),e.mesh.geometry.dispose(),e.cutMat.dispose(),t){const i=t.indexOf(e.obs);i!==-1&&t.splice(i,1)}}reset(e){for(let t=0;t<this.chunks.length;t++)this.disposeChunk(this.chunks[t],e);this.chunks=[],this.activeGlowObstacles=[];for(let t=e.length-1;t>=0;t--){const i=e[t];if(i.isSlicedChunk){this.scene.remove(i.mesh),i.mesh.geometry.dispose(),i.cutGlowMat&&i.cutGlowMat.dispose(),e.splice(t,1);continue}i.originalGeo&&(i.mesh.geometry.dispose(),i.mesh.geometry=i.originalGeo,i.originalMat&&(i.mesh.material=i.originalMat),i.cutGlowMat&&(i.cutGlowMat.dispose(),i.cutGlowMat=void 0),i.originalBox&&i.box.copy(i.originalBox),i.originalCenter&&i.center.copy(i.originalCenter),i.originalSize&&i.size.copy(i.originalSize),i.originalGeo=void 0,i.originalMat=void 0,i.originalBox=void 0,i.originalCenter=void 0,i.originalSize=void 0,i.slicedCount=0,i.cutGlowAge=0)}}}const bc=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Hg=`
  uniform float uAge;
  uniform float uMaxAge;
  uniform float uHitFlash;
  uniform float uShatter;
  uniform float uSeed;
  uniform float uPattern;
  uniform vec3 uColor;
  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 41.3);
    return fract(p.x * p.y);
  }

  void axialHex(vec2 p, out vec2 qr, out vec2 local) {
    const float SQRT3 = 1.7320508;
    float rf = p.y * (2.0 / SQRT3);
    float qf = p.x - rf * 0.5;
    float sf = -qf - rf;

    float q = floor(qf + 0.5);
    float r = floor(rf + 0.5);
    float s = floor(sf + 0.5);

    float dq = abs(q - qf);
    float dr = abs(r - rf);
    float ds = abs(s - sf);

    if (dq > dr && dq > ds) {
      q = -r - s;
    } else if (dr > ds) {
      r = -q - s;
    }

    qr = vec2(q, r);
    vec2 center = vec2(q + r * 0.5, r * (SQRT3 * 0.5));
    local = p - center;
  }

  float hexDist(vec2 p) {
    p = abs(p);
    return max(dot(p, vec2(0.5, 0.8660254)), p.x);
  }

  bool isCellInPattern(vec2 qr, float pat, float seed) {
    float q = qr.x;
    float r = qr.y;
    float s = -q - r;
    float hexRing = max(max(abs(q), abs(r)), abs(s));
    if (hexRing > 2.5) return false;

    float col = q + floor(r * 0.5);
    float row = r;
    float rnd = hash21(qr + vec2(seed * 7.3, pat * 19.1));

    if (pat < 0.5) {
      bool box = (col >= -1.5 && col <= 1.5 && row >= -1.5 && row <= 1.5);
      if (box && abs(col) > 0.9 && abs(row) > 0.9 && rnd < 0.35) return false;
      return box;
    } else if (pat < 1.5) {
      bool strip = (row >= -0.5 && row <= 1.5 && col >= -2.0 && col <= 1.5);
      if (row > 0.5 && col < -1.2) return false;
      if (row < 0.5 && col > 1.2) return false;
      return strip;
    } else if (pat < 2.5) {
      bool arm1 = (row >= -1.5 && row <= 0.5 && col >= -1.5 && col <= 0.5);
      bool arm2 = (row >= -0.5 && row <= 1.5 && col >= 0.0 && col <= 2.0);
      return (arm1 || arm2) && hexRing <= 2.1;
    } else if (pat < 3.5) {
      if (row < -1.5 || row > 1.5) return false;
      if (row > 0.5) return (col >= -1.5 && col <= 1.5);
      if (row > -0.5) return (col >= -1.0 && col <= 1.5);
      return (col >= -0.5 && col <= 1.5);
    } else if (pat < 4.5) {
      if (hexRing <= 0.5) return true;
      if (hexRing <= 1.5) return rnd > 0.16;
      return false;
    } else {
      bool tall = (col >= -1.0 && col <= 1.0 && row >= -2.0 && row <= 1.5);
      if (row < -1.5 && abs(col) > 0.5) return false;
      return tall;
    }
  }

  void main() {
    vec2 p = (vUv - 0.5) * 6.2;
    vec2 qr, local;
    axialHex(p, qr, local);

    if (!isCellInPattern(qr, uPattern, uSeed)) discard;

    vec2 cellCenter = p - local;
    float cellDist = length(cellCenter);
    float cellRand = hash21(qr + uSeed * 11.7);

    float spawnDuration = 0.11;
    float fadeDuration = 0.25;

    float spawnDelay = clamp(cellDist * 0.025 + cellRand * 0.02, 0.0, 0.062);
    float spawnT = clamp((uAge - spawnDelay) / spawnDuration, 0.0, 1.0);
    float spawnScale = smoothstep(0.0, 0.72, spawnT) * (1.0 + sin(spawnT * 3.14159) * 0.05);

    float timeLeft = uMaxAge - uAge;
    float fadeDelay = cellRand * 0.08;
    float despawnT = clamp((timeLeft - fadeDelay) / fadeDuration, 0.0, 1.0);
    float despawnScale = smoothstep(0.0, 1.0, despawnT);

    float cellScale = spawnScale * despawnScale;
    if (cellScale < 0.08) discard;

    vec2 localP = local / max(0.08, cellScale);
    if (uShatter > 0.5) {
      float t = clamp(uAge / max(0.01, uMaxAge), 0.0, 1.0);
      localP += normalize(cellCenter + vec2(0.001)) * t * 0.65;
    }

    float d = hexDist(localP);
    if (d > 0.495) discard;

    float outerCut = 1.0 - smoothstep(0.455, 0.490, d);
    float crispRim = smoothstep(0.355, 0.415, d) * outerCut;
    float interior = 1.0 - smoothstep(0.365, 0.415, d);
    float innerBevel = smoothstep(0.22, 0.37, d) * interior;
    float innerCore = 1.0 - smoothstep(0.0, 0.28, d);
    float outerHalo = smoothstep(0.28, 0.43, d) * (1.0 - smoothstep(0.45, 0.495, d));

    float diagSheen = smoothstep(0.48, 0.96, sin((cellCenter.x * 1.1 + cellCenter.y * 0.9) * 1.5 - uAge * 7.5 + uSeed));
    float cellGlow = 0.88 + 0.14 * sin(uAge * 13.0 + cellRand * 6.2831);

    vec3 rimCol = mix(vec3(1.18, 1.56, 1.85), vec3(2.05, 2.10, 2.15), uHitFlash);
    // Rich translucent sky-azure crystal fill stays vividly readable even against bright daylight sky!
    vec3 fillCol = mix(uColor * vec3(0.55, 0.92, 1.15), vec3(1.55, 1.82, 2.05), uHitFlash * 0.78);
    vec3 crystalCol = vec3(0.88, 1.18, 1.38);
    vec3 haloCol = uColor * 1.28;

    vec3 col =
      fillCol * interior * (0.68 + innerBevel * 0.48) +
      crystalCol * (innerCore * 0.24 + diagSheen * interior * 0.42) +
      rimCol * crispRim * (1.28 + uHitFlash * 0.85) +
      haloCol * outerHalo * 0.55;
    col *= cellGlow;

    float alpha = (interior * 0.34 + crispRim * 0.98 + outerHalo * 0.32) * smoothstep(0.08, 0.24, cellScale);
    if (uShatter > 0.5) {
      float t = clamp(uAge / max(0.01, uMaxAge), 0.0, 1.0);
      alpha *= (1.0 - t);
      col = mix(col, vec3(1.75, 1.9, 2.05), (1.0 - t) * 0.55);
    }

    if (alpha < 0.015) discard;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.99));
  }
`,Wg=`
  uniform float uProgress;
  uniform float uSeed;
  uniform float uMode;
  varying vec2 vUv;

  float hash11(float p) {
    p = fract(p * 0.1031);
    p *= p + 33.33;
    p *= p + p;
    return fract(p);
  }

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    if (r > 1.0) discard;

    float ang = atan(p.y, p.x);

    if (uMode < 0.5) {
      // MODE 0: SMOOTH PROGRESSIVE BOLT DISSIPATION ON SHIELD (matches reference2.mp4 f178-f220!)
      float ease = 1.0 - pow(1.0 - uProgress, 2.4);
      // Stage 1: Contact flare blooms quickly then softens smoothly as bolt melts into the shield
      float coreGrow = smoothstep(0.0, 0.18, uProgress);
      float coreFade = 1.0 - smoothstep(0.18, 0.88, uProgress);
      float coreRadius = mix(0.24, 0.52, ease);
      float core = (1.0 - smoothstep(0.0, coreRadius, r)) * (0.45 + coreGrow * 0.55) * coreFade;

      // Stage 2: Smooth primary & secondary energy ripple rings gliding across the hex glass
      float ring1R = mix(0.14, 0.92, ease);
      float ring1 = (1.0 - smoothstep(0.0, 0.055, abs(r - ring1R))) * (1.0 - smoothstep(0.25, 1.0, uProgress));
      float ring2R = mix(0.06, 0.66, ease);
      float ring2 = (1.0 - smoothstep(0.0, 0.045, abs(r - ring2R))) * (1.0 - smoothstep(0.15, 0.85, uProgress)) * 0.65;

      // Stage 3: Soft organic plasma splash tendrils fading smoothly outward
      float splashWobble = sin(ang * 6.0 + uSeed) * 0.07 + cos(ang * 4.0 - uSeed * 1.7) * 0.06;
      float plasmaSplash = (1.0 - smoothstep(0.12 + splashWobble, 0.48 + ease * 0.36 + splashWobble, r))
                         * smoothstep(0.0, 0.14, uProgress)
                         * (1.0 - smoothstep(0.32, 1.0, uProgress)) * 0.52;

      vec3 warmImpact = vec3(1.75, 1.48, 1.05);
      vec3 cyanShield = vec3(0.88, 1.42, 1.82);
      vec3 whiteHot = vec3(1.98, 1.96, 1.92);
      vec3 col = mix(cyanShield, warmImpact, clamp(plasmaSplash * 1.4 + ring2, 0.0, 1.0));
      col = mix(col, whiteHot, clamp(core * 1.15, 0.0, 1.0));

      float alpha = clamp(core * 0.94 + ring1 * 0.72 + ring2 * 0.58 + plasmaSplash, 0.0, 0.96);
      if (alpha < 0.015) discard;
      gl_FragColor = vec4(col, alpha);
      return;
    }

    if (uMode < 1.5) {
      // MODE 1: BEAM CLASH ON SHIELD (reference.mp4 f112, f114, f115, f117!)
      float core = (1.0 - smoothstep(0.0, 0.34, r)) * (1.0 - smoothstep(0.15, 1.0, uProgress));
      float outerHalo = (1.0 - smoothstep(0.12, 0.64, r)) * 0.45 * (1.0 - uProgress);

      float sectorCount = 12.0;
      float normA = (ang + 3.14159265) / 6.2831853 * sectorCount;
      float idx = floor(normA);
      float localA = abs(fract(normA) - 0.5) * 2.0;
      float rnd = hash11(idx + uSeed * 13.7);
      float rnd2 = hash11(idx * 3.1 + uSeed * 7.1);

      float rayStart = mix(0.06, 0.42, uProgress) * (0.6 + rnd2 * 0.6);
      float rayEnd = mix(0.45, 0.98, 1.0 - pow(1.0 - uProgress, 2.2)) * (0.55 + rnd * 0.45);
      float inLen = smoothstep(rayStart, rayStart + 0.05, r) * (1.0 - smoothstep(rayEnd - 0.08, rayEnd, r));
      float thinWidth = mix(0.16, 0.025, clamp(r / max(0.05, rayEnd), 0.0, 1.0));
      float streak = (1.0 - smoothstep(thinWidth * 0.4, thinWidth, localA)) * inLen * step(0.22, rnd);

      float ringR = mix(0.14, 0.76, 1.0 - pow(1.0 - uProgress, 2.5));
      float ring = (1.0 - smoothstep(0.0, 0.04, abs(r - ringR))) * (1.0 - uProgress) * 0.68;

      vec3 col = mix(vec3(0.55, 1.32, 1.95), vec3(1.95, 2.0, 2.1), clamp(core + streak * 0.75, 0.0, 1.0));
      float alpha = clamp(core * 0.96 + outerHalo + streak * 0.94 + ring, 0.0, 0.98);
      if (alpha < 0.015) discard;
      gl_FragColor = vec4(col, alpha);
      return;
    }

    // MODE 2: HEAVY GOLDEN ORB IMPACT ON SHIELD (reference.mp4 f153, f155, f157!)
    float ringR = mix(0.28, 0.94, 1.0 - pow(1.0 - uProgress, 2.6));
    float ring = (1.0 - smoothstep(0.0, 0.075, abs(r - ringR))) * (1.0 - smoothstep(0.35, 1.0, uProgress));
    float puffNoise = sin(ang * 5.0 + uSeed) * 0.08 + cos(ang * 3.0 - uSeed * 2.0) * 0.07;
    float innerCloud = (1.0 - smoothstep(0.26 + puffNoise, 0.72 + puffNoise, r)) * (1.0 - smoothstep(0.25, 1.0, uProgress));
    float brightCenter = (1.0 - smoothstep(0.0, 0.36, r)) * (1.0 - smoothstep(0.0, 0.65, uProgress));

    vec3 col = mix(vec3(1.55, 1.02, 0.32), vec3(1.98, 1.85, 1.38), clamp(brightCenter + ring * 0.65, 0.0, 1.0));
    float alpha = clamp(ring * 0.95 + innerCloud * 0.62 + brightCenter * 0.85, 0.0, 0.97);
    if (alpha < 0.015) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;function qg(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");t.clearRect(0,0,128,128);const i=[[64,64,46,.42],[46,58,32,.34],[82,62,34,.34],[62,46,28,.3],[58,80,30,.28]];for(const[n,a,r,l]of i){const c=t.createRadialGradient(n,a,r*.1,n,a,r);c.addColorStop(0,`rgba(255,255,255,${l})`),c.addColorStop(.55,`rgba(220,224,230,${l*.55})`),c.addColorStop(1,"rgba(200,205,212,0)"),t.fillStyle=c,t.beginPath(),t.arc(n,a,r,0,Math.PI*2),t.fill()}const s=new zr(e);return s.needsUpdate=!0,s}class Xg{scene;barriers=[];hitEffects=[];smokePuffs=[];smokeSprites=[];specks=[];quadGeo;wispTex;darkSpeckMesh;brightSpeckMesh;maxSpecks=160;maxSmokePuffs=96;maxPanelsPerTeam=6;dummy=new xt;zeroMat=new qe().makeScale(0,0,0);boltCheckCooldown=new Map;elapsedTime=0;lastPattern=-1;constructor(e){this.scene=e,this.quadGeo=new Je(1,1),this.wispTex=qg();for(let n=0;n<this.maxSmokePuffs;n++){const a=new Nr({map:this.wispTex,transparent:!0,opacity:0,depthWrite:!1,color:13949151}),r=new gh(a);r.visible=!1,r.renderOrder=13,e.add(r),this.smokeSprites.push(r),this.smokePuffs.push({active:!1,pos:new x,vel:new x,startScale:1,maxScale:3,rot:0,rotSpeed:0,age:0,maxAge:.45,baseAlpha:.45,color:13949151})}const t=new _t(.11,.11,.11),i=new we({color:1447966}),s=new we({color:16768926,blending:ve,depthWrite:!1});this.darkSpeckMesh=new Hi(t,i,this.maxSpecks),this.darkSpeckMesh.frustumCulled=!1,e.add(this.darkSpeckMesh),this.brightSpeckMesh=new Hi(t,s,this.maxSpecks),this.brightSpeckMesh.frustumCulled=!1,e.add(this.brightSpeckMesh);for(let n=0;n<this.maxSpecks;n++)this.specks.push({active:!1,pos:new x,vel:new x,age:0,maxAge:.35,size:1,bright:!1}),this.darkSpeckMesh.setMatrixAt(n,this.zeroMat),this.brightSpeckMesh.setMatrixAt(n,this.zeroMat);this.darkSpeckMesh.instanceMatrix.needsUpdate=!0,this.brightSpeckMesh.instanceMatrix.needsUpdate=!0}pickNextPattern(){let e=Math.floor(Math.random()*6);return e===this.lastPattern&&(e=(e+1+Math.floor(Math.random()*4))%6),this.lastPattern=e,e}planDefenseForThreat(e,t,i,s,n,a=7792895){const r=this.boltCheckCooldown.get(t)??0;if(this.elapsedTime<r)return!1;const l=s.length();if(l<1)return!1;const c=s.clone().divideScalar(l),h=e.clone().sub(i),u=h.length();if(u>78||u<2.4)return!1;const d=h.dot(c);if(d<=1.2)return!1;const m=i.clone().addScaledVector(c,d).distanceTo(e);if(m>15.5)return!1;let g=null;for(const D of this.barriers){if(D.shatter||D.team!==n)continue;const L=this.rayHitPanelInfo(i,c,d+2.5,D);if(L){if(L.radialDist<=D.radius*.52)return this.boltCheckCooldown.set(t,this.elapsedTime+(u<16?.12:.32)),D.maxAge=Math.max(D.maxAge,D.age+.62),!1;!g&&L.radialDist<=D.radius*1.22&&D.hitCount===0&&D.age<.45&&(g={barrier:D,hitPt:L.point})}}if(g){const D=g.barrier,L=g.hitPt.clone();if(L.y<2.5&&(L.y=2.5),this.isClearOfActivePanels(L,D.radius*1.45,n,D))return D.targetPos.copy(L),D.maxAge=Math.max(D.maxAge,D.age+.65),this.boltCheckCooldown.set(t,this.elapsedTime+.14),!0}const f=Math.max(3.6,Math.min(21.5,d-1.4));let y;d>=30?y=Math.min(f,14.5+Math.random()*6):d>=15?y=U.clamp(d*.64,9.5,f):y=U.clamp(d*.64,3.6,f);const S=y*y,M=Math.min(m*m,S*.72),A=Math.sqrt(Math.max(1.2,S-M)),w=Math.max(1.2,d-A),E=5.95+U.clamp((y-5.5)*.09,0,1.35)+(Math.random()-.5)*.6,_=E*.86,b=[0,3,-3,5.8,-5.4,8.6,-7.8];let P=null;for(const D of b){const L=w+D;if(L<1.1||L>d-1.1)continue;const V=i.clone().addScaledVector(c,L);V.y<2.6&&(V.y=2.6);const H=V.distanceTo(e);if(!(H<3.4||H>23)&&this.isClearOfActivePanels(V,_,n)){P=V;break}}if(!P){const D=Math.max(1,d-Math.min(5.6,d*.56)),L=i.clone().addScaledVector(c,D);L.y<2.5&&(L.y=2.5),P=L}const F=c.clone().negate();return this.createPanel(P,F,{team:n,scale:E,duration:1.12+Math.random()*.32,color:a,shatter:!1,pattern:this.pickNextPattern()}),this.boltCheckCooldown.set(t,this.elapsedTime+.16),!0}planDefenseForBeam(e,t,i,s,n,a,r,l=7792895){const c=i.clone().normalize(),u=e.clone().sub(t).dot(c);if(u<=2.5||u>s+6||t.clone().addScaledVector(c,u).distanceTo(e)>13.4+n)return null;const m=a?Math.max(10.6,n*3.15):U.clamp(n*3.45+1.6,6.2,9.2),v=m*.42,g=this.interceptBeam(t,c,u+1,r);if(g){const A=this.barriers[g.barrierIndex];if(A&&A.radius>=v*.85&&g.point.distanceTo(A.pos)<=A.radius*.65)return A.maxAge=Math.max(A.maxAge,A.age+.36),g}const f=U.clamp(u*.48,4.8,Math.min(18.5,u-2.2)),y=Math.max(2,u-f),S=t.clone().addScaledVector(c,y);S.y<m*.36&&(S.y=m*.36);const M=c.clone().negate();return this.createPanel(S,M,{team:r,scale:m,duration:a?.95:.88,color:l,shatter:!1,pattern:this.pickNextPattern()}),this.interceptBeam(t,c,u+1.5,r)}interceptBeam(e,t,i,s){let n=null,a=1/0;for(let r=0;r<this.barriers.length;r++){const l=this.barriers[r];if(l.shatter||l.team!==s||l.maxAge-l.age<.03)continue;const c=t.dot(l.normal);if(Math.abs(c)<.08)continue;const h=l.pos.clone().sub(e).dot(l.normal)/c;if(h<.5||h>i)continue;const u=e.clone().addScaledVector(t,h);u.distanceTo(l.pos)<=l.radius*.96&&h<a&&(a=h,n={point:u,normal:l.normal.clone(),panelPos:l.pos.clone(),distance:h,barrierIndex:r})}return n}pulseBarrierHit(e,t,i,s){const n=this.barriers[e];n&&!n.shatter&&(n.hitFlash=1,n.hitCount++,n.maxAge=Math.max(n.maxAge,n.age+.34)),this.spawnShieldHitVfx(t,i,s)}shatterBarrierAt(e){const t=this.barriers[e];!t||t.shatter||(t.shatter=!0,t.age=0,t.maxAge=.42,t.hitFlash=1,t.driftVel.copy(t.normal).multiplyScalar(-11),t.mat.uniforms.uShatter.value=1,this.spawnShieldHitVfx(t.pos,t.normal,"heavy"))}interceptBolt(e,t,i,s,n="bolt"){const a=t.clone().sub(e),r=a.length();if(r<1e-5)return null;const l=a.clone().divideScalar(r);let c=null,h=1/0,u=null;for(let d=0;d<this.barriers.length;d++){const p=this.barriers[d];if(p.shatter||p.team!==s||p.maxAge-p.age<.04)continue;const m=l.dot(p.normal);if(Math.abs(m)<.08)continue;const v=p.pos.clone().sub(e).dot(p.normal)/m;if(v<-i*1.1||v>r+i*1.1)continue;const g=e.clone().addScaledVector(l,U.clamp(v,0,r));g.distanceTo(p.pos)<=p.radius*.8+i*.25&&v<h&&(h=v,u=p,c={point:g,normal:p.normal.clone(),panelPos:p.pos.clone(),distance:Math.max(0,v),barrierIndex:d})}return u&&c?(u.hitFlash=1,u.hitCount++,u.maxAge=Math.max(u.maxAge,u.age+.48),this.spawnShieldHitVfx(c.point,c.normal,n),c):null}spawnCluster(e,t,i={}){const s=i.team??"player",n=i.scale??6.2,a=i.duration??.95,r=!!i.shatter,l=i.minSpacing??n*.88,c=t.clone().normalize();let h=e.clone();if(!r&&!this.isClearOfActivePanels(h,l,s)){const u=i.anchorCenter,d=i.shellRadius??(u?e.distanceTo(u):8.5),p=Math.abs(c.y)>.9?new x(1,0,0):new x(0,1,0),m=new x().crossVectors(c,p).normalize(),v=new x().crossVectors(c,m).normalize();for(let g=0;g<12;g++){const f=g/12*Math.PI*2,y=u?u.clone().add(c.clone().addScaledVector(m,Math.cos(f)*.58).addScaledVector(v,Math.sin(f)*.58).normalize().multiplyScalar(d)):e.clone().addScaledVector(m,Math.cos(f)*l).addScaledVector(v,Math.sin(f)*l);if(y.y<2.2&&(y.y=2.2),this.isClearOfActivePanels(y,l,s)){h=y;break}}}return this.createPanel(h,c,{team:s,scale:n,duration:a,color:i.color??7792895,shatter:r,pattern:i.pattern??this.pickNextPattern()}),r&&this.spawnShieldHitVfx(h,c,"heavy"),h}spawnShieldHitVfx(e,t,i="bolt"){const s=t.clone().normalize(),n=e.clone().addScaledVector(s,.14),a=i==="bolt"?0:i==="beam"?1:2,r=new Ue({transparent:!0,depthWrite:!1,side:me,blending:ve,uniforms:{uProgress:{value:0},uSeed:{value:Math.random()*50},uMode:{value:a}},vertexShader:bc,fragmentShader:Wg}),l=new Ye;l.position.copy(n),l.lookAt(n.clone().add(s)),l.renderOrder=14;const c=new W(this.quadGeo,r);c.rotation.z=Math.random()*Math.PI*2,l.add(c),this.scene.add(l);const h=i==="bolt"?1.45:i==="beam"?2.6:2.2,u=i==="bolt"?4.2:i==="beam"?7.6:6.2,d=i==="bolt"?.27:i==="beam"?.23:.3;c.scale.setScalar(h),this.hitEffects.push({group:l,kind:i,flashMesh:c,flashMat:r,age:0,maxAge:d,baseScale:h,maxScale:u});const p=Math.abs(s.y)>.9?new x(1,0,0):new x(0,1,0),m=new x().crossVectors(s,p).normalize(),v=new x().crossVectors(s,m).normalize(),g=i==="bolt"?3:i==="beam"?2:4,f=i==="beam"?12381951:i==="heavy"?16770226:13291736;for(let M=0;M<g;M++){const A=Math.random()*Math.PI*2,w=(i==="bolt"?3.2:5.6)+Math.random()*3.8,T=s.clone().multiplyScalar(1.8+Math.random()*2.4).addScaledVector(m,Math.cos(A)*w).addScaledVector(v,Math.sin(A)*w);this.spawnSmokeWisp(n.clone().addScaledVector(m,(Math.random()-.5)*.4).addScaledVector(v,(Math.random()-.5)*.4),T,i==="heavy"?1.35:.85,i==="heavy"?4.6:2.95,i==="bolt"?.48+Math.random()*.22:.54+Math.random()*.22,i==="bolt"?.44:.52,f)}const y=i==="bolt"?13:i==="beam"?16:22;let S=0;for(let M=0;M<this.specks.length&&S<y;M++){const A=this.specks[M];if(A.active)continue;const w=Math.random()*Math.PI*2,T=(i==="bolt"?6:10)+Math.random()*(i==="bolt"?10.5:15),E=(i==="bolt"?2.4:5.2)+Math.random()*5;A.active=!0,A.pos.copy(n).addScaledVector(m,(Math.random()-.5)*.35).addScaledVector(v,(Math.random()-.5)*.35),A.vel.copy(s).multiplyScalar(E).addScaledVector(m,Math.cos(w)*T).addScaledVector(v,Math.sin(w)*T),A.age=0,A.maxAge=.28+Math.random()*.28,A.bright=i==="beam"?S%2===0:S%3===0,A.size=A.bright?.58+Math.random()*.48:.62+Math.random()*.62,S++}}spawnSmokeWisp(e,t,i,s,n,a,r){for(let l=0;l<this.smokePuffs.length;l++){const c=this.smokePuffs[l];if(!c.active){c.active=!0,c.pos.copy(e),c.vel.copy(t),c.startScale=i,c.maxScale=s,c.rot=Math.random()*Math.PI*2,c.rotSpeed=(Math.random()-.5)*1.4,c.age=0,c.maxAge=n,c.baseAlpha=a,c.color=r;return}}}createPanel(e,t,i){if(!i.shatter){let r=0,l=-1;for(let c=0;c<this.barriers.length;c++){const h=this.barriers[c];!h.shatter&&h.team===i.team&&(r++,l===-1&&(l=c))}if(r>=this.maxPanelsPerTeam&&l!==-1){const c=this.barriers[l];c.maxAge=Math.min(c.maxAge,c.age+.24)}}const s=Math.random()*50,n=new Ue({transparent:!0,depthWrite:!1,side:me,blending:Ft,uniforms:{uAge:{value:0},uMaxAge:{value:i.duration},uHitFlash:{value:i.shatter?1:.26},uShatter:{value:i.shatter?1:0},uSeed:{value:s},uPattern:{value:i.pattern},uColor:{value:new xe(i.color)}},vertexShader:bc,fragmentShader:Hg}),a=new W(this.quadGeo,n);if(a.position.copy(e),a.scale.setScalar(i.scale*1.18),a.lookAt(e.clone().add(t)),a.rotateZ(Math.floor(Math.random()*6)*(Math.PI/3)),a.renderOrder=12,this.scene.add(a),this.barriers.push({mesh:a,mat:n,pos:e.clone(),targetPos:e.clone(),normal:t.clone().normalize(),radius:i.scale*.48,team:i.team,age:0,maxAge:i.duration,hitFlash:i.shatter?1:.26,hitCount:0,shatter:i.shatter,driftVel:i.shatter?t.clone().multiplyScalar(-9.5):new x,seed:s,pattern:i.pattern}),this.barriers.length>16){const r=this.barriers.shift();this.scene.remove(r.mesh),r.mat.dispose()}}rayHitPanelInfo(e,t,i,s){const n=t.dot(s.normal);if(Math.abs(n)<.08)return null;const a=s.pos.clone().sub(e).dot(s.normal)/n;if(a<0||a>i)return null;const r=e.clone().addScaledVector(t,a);return{point:r,radialDist:r.distanceTo(s.pos)}}isClearOfActivePanels(e,t,i,s){const n=t*t;for(const a of this.barriers)if(!(a===s||a.shatter||a.team!==i)&&a.pos.distanceToSquared(e)<n)return!1;return!0}update(e){this.elapsedTime+=e;const t=1-Math.exp(-16*e);for(let n=this.barriers.length-1;n>=0;n--){const a=this.barriers[n];if(a.age+=e,a.hitFlash=Math.max(0,a.hitFlash-e*6.5),a.age>=a.maxAge){this.scene.remove(a.mesh),a.mat.dispose(),this.barriers.splice(n,1);continue}a.mat.uniforms.uAge.value=a.age,a.mat.uniforms.uMaxAge.value=a.maxAge,a.mat.uniforms.uHitFlash.value=a.hitFlash,a.shatter?(a.mesh.position.addScaledVector(a.driftVel,e),a.pos.copy(a.mesh.position)):(a.pos.lerp(a.targetPos,t),a.mesh.position.copy(a.pos))}this.boltCheckCooldown.size>320&&this.boltCheckCooldown.clear();for(let n=this.hitEffects.length-1;n>=0;n--){const a=this.hitEffects[n];if(a.age+=e,a.age>=a.maxAge){this.scene.remove(a.group),a.flashMat.dispose(),this.hitEffects.splice(n,1);continue}const r=a.age/a.maxAge,l=1-Math.pow(1-r,2.8);a.flashMesh.scale.setScalar(U.lerp(a.baseScale,a.maxScale,l)),a.flashMat.uniforms.uProgress.value=r}for(let n=0;n<this.smokePuffs.length;n++){const a=this.smokePuffs[n],r=this.smokeSprites[n];if(!a.active){r.visible=!1;continue}if(a.age+=e,a.age>=a.maxAge){a.active=!1,r.visible=!1;continue}a.vel.multiplyScalar(Math.exp(-3.2*e)),a.pos.addScaledVector(a.vel,e),a.rot+=a.rotSpeed*e;const l=a.age/a.maxAge,c=1-Math.pow(1-l,2.4),h=U.lerp(a.startScale,a.maxScale,c),u=l<.16?l/.16*a.baseAlpha:(1-(l-.16)/.84)*a.baseAlpha;r.visible=!0,r.position.copy(a.pos),r.scale.set(h,h,1),r.material.rotation=a.rot,r.material.color.setHex(a.color),r.material.opacity=Math.max(0,u)}let i=0,s=0;for(let n=0;n<this.specks.length;n++){const a=this.specks[n];if(!a.active)continue;if(a.age+=e,a.age>=a.maxAge){a.active=!1;continue}a.vel.y-=8.5*e,a.vel.multiplyScalar(Math.exp(-3.4*e)),a.pos.addScaledVector(a.vel,e);const r=a.age/a.maxAge,l=a.size*(1-r);this.dummy.position.copy(a.pos),this.dummy.rotation.set(a.age*10,a.age*7,0),this.dummy.scale.setScalar(Math.max(.05,l)),this.dummy.updateMatrix(),a.bright?this.brightSpeckMesh.setMatrixAt(s++,this.dummy.matrix):this.darkSpeckMesh.setMatrixAt(i++,this.dummy.matrix)}for(let n=i;n<this.maxSpecks;n++)this.darkSpeckMesh.setMatrixAt(n,this.zeroMat);for(let n=s;n<this.maxSpecks;n++)this.brightSpeckMesh.setMatrixAt(n,this.zeroMat);this.darkSpeckMesh.instanceMatrix.needsUpdate=!0,this.brightSpeckMesh.instanceMatrix.needsUpdate=!0}reset(){for(const e of this.barriers)this.scene.remove(e.mesh),e.mat.dispose();this.barriers.length=0,this.boltCheckCooldown.clear();for(const e of this.hitEffects)this.scene.remove(e.group),e.flashMat.dispose();this.hitEffects.length=0;for(let e=0;e<this.smokePuffs.length;e++)this.smokePuffs[e].active=!1,this.smokeSprites[e].visible=!1;for(let e=0;e<this.specks.length;e++)this.specks[e].active=!1,this.darkSpeckMesh.setMatrixAt(e,this.zeroMat),this.brightSpeckMesh.setMatrixAt(e,this.zeroMat);this.darkSpeckMesh.instanceMatrix.needsUpdate=!0,this.brightSpeckMesh.instanceMatrix.needsUpdate=!0}}const Yg=`
  uniform float uProgress;
  uniform float uSeed;
  uniform float uEnergyStyle;
  varying vec3 vNormalView;
  varying vec3 vViewPos;
  varying float vDisp;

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
          mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
      f.z
    );
  }

  void main() {
    float n = noise(position * 2.1 + vec3(uSeed, uProgress * 3.8, uSeed * 0.5));
    vDisp = n;
    // Energy clash core stays crisply spherical (v1 f12-f18); classic fireball billows chunky (v2 f276-f282)
    float dispScale = mix(0.48 + uProgress * 0.32, 0.14 + uProgress * 0.12, uEnergyStyle);
    vec3 displaced = position + normal * (n - 0.35) * dispScale;
    vec4 mvPos = modelViewMatrix * vec4(displaced, 1.0);
    vNormalView = normalize(normalMatrix * normal);
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`,Kg=`
  uniform float uProgress;
  uniform float uEnergyStyle;
  varying vec3 vNormalView;
  varying vec3 vViewPos;
  varying float vDisp;

  void main() {
    vec3 V = normalize(vViewPos);
    vec3 N = normalize(vNormalView);
    float ndotv = clamp(dot(N, V), 0.0, 1.0);

    float dissolve = vDisp + (1.0 - uProgress) * 0.92;
    if (dissolve < 0.42) discard;

    vec3 col;
    if (uEnergyStyle > 0.5) {
      // Section B5: Blazing pale-yellow spherical energy core (reference.mp4 f12-f18!)
      vec3 hotCore = vec3(1.82, 1.78, 1.15);
      vec3 warmRim = vec3(1.45, 0.72, 0.48);
      vec3 violetEdge = vec3(0.48, 0.22, 0.58);
      if (ndotv < 0.20) {
        col = violetEdge;
      } else if (ndotv > 0.38) {
        col = hotCore;
      } else {
        col = warmRim;
      }
    } else {
      // Classic billowing cel explosion (reference2.mp4 f276-f282!)
      vec3 whiteCore = vec3(1.68, 1.62, 1.24);
      vec3 orangeMid = vec3(1.32, 0.36, 0.05);
      vec3 darkRim = vec3(0.10, 0.04, 0.06);

      float heat = ndotv * 0.78 + vDisp * 0.44 - uProgress * 0.42;
      if (ndotv < 0.22) {
        col = darkRim;
      } else if (heat > 0.46) {
        col = whiteCore;
      } else if (heat > 0.24) {
        col = orangeMid;
      } else {
        col = vec3(0.36, 0.20, 0.34);
      }
    }

    float alpha = smoothstep(0.42, 0.50, dissolve) * (1.0 - smoothstep(0.76, 1.0, uProgress));
    gl_FragColor = vec4(col, alpha);
  }
`,jg=`
  varying vec3 vNormalView;
  varying vec3 vViewPos;
  void main() {
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormalView = normalize(normalMatrix * normal);
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`,$g=`
  uniform float uOpacity;
  uniform vec3 uBaseCol;
  uniform vec3 uRimCol;
  varying vec3 vNormalView;
  varying vec3 vViewPos;
  void main() {
    float ndv = clamp(dot(normalize(vNormalView), normalize(vViewPos)), 0.0, 1.0);
    vec3 col = ndv < 0.30 ? uRimCol : mix(uBaseCol * 0.82, uBaseCol * 1.18, smoothstep(0.30, 0.85, ndv));
    if (uOpacity < 0.015) discard;
    gl_FragColor = vec4(col, uOpacity);
  }
`,Zg=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Jg=`
  uniform float uProgress;
  uniform float uSeed;
  uniform vec3 uTint;
  varying vec2 vUv;

  float hash11(float p) {
    p = fract(p * 0.1031);
    p *= p + 33.33;
    p *= p + p;
    return fract(p);
  }

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    if (r > 1.0) discard;

    float ang = atan(p.y, p.x);

    // 26 razor-sharp irregular blinding anime starburst rays shooting outward (v2 f274!)
    float sector = (ang + 3.14159265) / 6.2831853 * 26.0;
    float idx = floor(sector);
    float localA = abs(fract(sector) - 0.5) * 2.0;
    float rnd = hash11(idx + uSeed * 19.3);
    float rayLen = 0.42 + rnd * 0.58;
    float rayWidth = mix(0.46, 0.025, clamp(r / max(0.05, rayLen), 0.0, 1.0));
    float ray = (1.0 - smoothstep(rayWidth * 0.35, rayWidth, localA)) * (1.0 - smoothstep(rayLen * 0.72, rayLen, r));

    // Secondary bright cardinal flare cross
    float crossRay = (1.0 - smoothstep(0.0, 0.045, abs(p.x))) * (1.0 - smoothstep(0.0, 0.95, abs(p.y)))
                   + (1.0 - smoothstep(0.0, 0.045, abs(p.y))) * (1.0 - smoothstep(0.0, 0.95, abs(p.x)));

    float core = 1.0 - smoothstep(0.0, 0.38, r);
    float fade = (1.0 - smoothstep(0.12, 1.0, uProgress));
    float mask = clamp(core * 1.15 + ray * 0.95 + crossRay * 0.65, 0.0, 1.0) * fade;
    if (mask < 0.015) discard;

    vec3 col = mix(uTint * 1.45, vec3(2.1, 2.08, 1.98), clamp(core + ray * 0.55, 0.0, 1.0));
    gl_FragColor = vec4(col, mask);
  }
`;class Qg{scene;explosions=[];sphereGeo;ringGeo;spikeGeo;smokeGeo;quadGeo;constructor(e){this.scene=e,this.sphereGeo=new wn(1,2),this.ringGeo=new It(.76,1,28),this.spikeGeo=new qt(.055,1,4),this.spikeGeo.translate(0,.5,0),this.smokeGeo=new wn(.72,1),this.quadGeo=new Je(2,2)}spawn(e,t=4.5,i=.72,s="classic"){const n=s==="energy_clash",a=new Ye;a.position.copy(e);const r=new Ue({transparent:!0,depthWrite:!0,uniforms:{uProgress:{value:0},uSeed:{value:Math.random()*50},uEnergyStyle:{value:n?1:0}},vertexShader:Yg,fragmentShader:Kg}),l=new Ye,c=new W(this.sphereGeo,r);if(c.scale.setScalar(n?1.18:1.05),l.add(c),!n){const M=[[.65,.35,.2,.78],[-.62,.28,-.25,.74],[.18,.75,-.35,.72],[-.25,-.32,.58,.66],[.2,.15,-.62,.64]];for(const[A,w,T,E]of M){const _=new W(this.sphereGeo,r);_.position.set(A,w,T),_.scale.setScalar(E),l.add(_)}}a.add(l);let h=null,u=null;t>=3.2&&(u=new Ue({transparent:!0,depthWrite:!1,side:me,blending:ve,uniforms:{uProgress:{value:0},uSeed:{value:Math.random()*50},uTint:{value:new xe(n?13809919:16765562)}},vertexShader:Zg,fragmentShader:Jg}),h=new W(this.quadGeo,u),h.scale.setScalar(4.4),h.renderOrder=16,a.add(h));const d=new we({color:n?15258879:16770206,transparent:!0,opacity:.92,side:me,blending:ve,depthWrite:!1}),p=new W(this.ringGeo,d);p.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,0),a.add(p);const m=new Ye,v=new we({color:n?15919359:16776416,transparent:!0,opacity:.96,blending:ve,depthWrite:!1}),g=n?26:22;for(let M=0;M<g;M++){const A=new W(this.spikeGeo,v),w=new x(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize();A.quaternion.setFromUnitVectors(new x(0,1,0),w),M<(n?18:12)?A.scale.set(.6+Math.random()*.45,(n?3.8:3.2)+Math.random()*3,.6):(A.position.copy(w).multiplyScalar(1.3+Math.random()*1.1),A.scale.set(1.45,.65+Math.random()*.55,1.45)),m.add(A)}a.add(m);const f=new Ye,y=new Ue({transparent:!0,depthWrite:!1,uniforms:{uOpacity:{value:n?.92:.76},uBaseCol:{value:new xe(n?7030168:6046322)},uRimCol:{value:new xe(n?2232123:1970985)}},vertexShader:jg,fragmentShader:$g}),S=n?16:12;for(let M=0;M<S;M++){const A=new W(this.smokeGeo,y),w=M/S*Math.PI*2+Math.random()*.4,T=(Math.random()-.25)*1.15,E=n?1.28:1.15;A.position.set(Math.cos(w)*Math.cos(T)*E,Math.sin(T)*1,Math.sin(w)*Math.cos(T)*E),A.scale.setScalar((n?.64:.52)+Math.random()*.55),f.add(A)}a.add(f),a.scale.setScalar(t*.25),this.scene.add(a),this.explosions.push({group:a,style:s,coreMat:r,coreGroup:l,starburstMesh:h,starburstMat:u,ringMesh:p,ringMat:d,spikesMesh:m,smokeGroup:f,smokeMat:y,age:0,maxAge:i,scale:t})}update(e,t){for(let i=this.explosions.length-1;i>=0;i--){const s=this.explosions[i];if(s.age+=e,s.age>=s.maxAge){this.scene.remove(s.group),s.coreMat.dispose(),s.ringMat.dispose(),s.smokeMat.dispose(),s.starburstMat?.dispose();const c=s.spikesMesh.children[0];c&&c.material.dispose(),this.explosions.splice(i,1);continue}const n=s.age/s.maxAge,a=1-Math.pow(1-Math.min(1,n*1.6),4);if(s.group.scale.setScalar(s.scale*(.28+a*.95)),s.coreMat.uniforms.uProgress.value=n,s.starburstMesh&&s.starburstMat){const c=Math.min(1,n/.24);s.starburstMesh.visible=c<.99,s.starburstMesh.visible&&(t&&s.starburstMesh.lookAt(t),s.starburstMesh.scale.setScalar(3.2+c*3.8),s.starburstMat.uniforms.uProgress.value=c)}s.ringMesh.scale.setScalar(1+n*3.6),s.ringMat.opacity=Math.max(0,(1-n*1.55)*.9);const r=Math.min(1,n*2.45);s.spikesMesh.scale.setScalar(.5+r*1.75),s.spikesMesh.visible=r<.98;const l=s.spikesMesh.children[0].material;l.opacity=Math.max(0,1-r),s.smokeGroup.scale.setScalar(.85+n*(s.style==="energy_clash"?1.35:1.15)),s.smokeGroup.position.y=n*.85,s.smokeMat.uniforms.uOpacity.value=Math.max(0,(1-n)*(s.style==="energy_clash"?.92:.72))}}reset(){for(const e of this.explosions){this.scene.remove(e.group),e.coreMat.dispose(),e.ringMat.dispose(),e.smokeMat.dispose(),e.starburstMat?.dispose();const t=e.spikesMesh.children[0];t&&t.material.dispose()}this.explosions.length=0}}const _c=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,ev=`
  uniform float uProgress;
  uniform float uSeed;
  varying vec2 vUv;

  float hash11(float p) {
    p = fract(p * 0.1031);
    p *= p + 33.33;
    p *= p + p;
    return fract(p);
  }

  float noise1D(float x) {
    float i = floor(x);
    float f = fract(x);
    float u = f * f * (3.0 - 2.0 * f);
    return mix(hash11(i), hash11(i + 1.0), u);
  }

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    if (r > 1.0) discard;

    float ang = atan(p.y, p.x);
    float swirl = ang + r * 2.1 - uProgress * 2.2 + uSeed;
    float w1 = noise1D(swirl * 4.2 + uSeed * 4.0);
    float w2 = noise1D(swirl * 10.5 - uSeed * 7.0);
    float cloudWobble = (w1 * 0.65 + w2 * 0.35);

    // Stage 1 (f74, f125): Bold bright pure-white shock disc with subtle radial wind-rays
    // Stage 2 (f76, f128-f130): Hollows out and tears into jagged radial anime wind-slashes!
    float innerEdge = mix(0.04, 0.78, pow(uProgress, 0.85)) + (cloudWobble - 0.5) * 0.24;
    float outerEdge = mix(0.90, 0.99, uProgress) - (1.0 - cloudWobble) * 0.12;
    float ringMask = smoothstep(innerEdge, innerEdge + 0.04, r) * (1.0 - smoothstep(outerEdge - 0.035, outerEdge, r));

    // Radial jagged anime wind-shard cutouts (reference.mp4 f125 -> f128 -> f130!)
    float sector = (ang + 3.14159265) / 6.2831853 * 12.0;
    float idx = floor(sector);
    float localA = abs(fract(sector) - 0.5) * 2.0;
    float rnd = hash11(idx + uSeed * 17.3);
    float shardWidth = mix(0.92, 0.22 + rnd * 0.26, smoothstep(0.18, 0.88, uProgress));
    float shardMask = 1.0 - smoothstep(shardWidth * 0.65, shardWidth, localA);

    float cutoutNoise = sin(ang * 5.0 + r * 6.0 + uSeed) * cos(ang * 3.0 - r * 4.5 + uSeed * 2.0);
    float cutout = smoothstep(0.22 + uProgress * 0.30, 0.48 + uProgress * 0.30, cutoutNoise);
    float finalMask = ringMask * mix(1.0, shardMask, smoothstep(0.22, 0.75, uProgress)) * (1.0 - cutout * 0.72 * smoothstep(0.12, 0.6, uProgress));

    vec3 col = mix(vec3(0.86, 0.92, 0.99), vec3(1.24, 1.26, 1.28), smoothstep(innerEdge, max(innerEdge + 0.05, outerEdge), r));
    float alpha = finalMask * (1.0 - smoothstep(0.62, 1.0, uProgress));
    if (alpha < 0.02) discard;

    gl_FragColor = vec4(col, alpha);
  }
`,tv=`
  uniform float uProgress;
  uniform float uSeed;
  varying vec2 vUv;

  float hash11(float p) {
    p = fract(p * 0.1031);
    p *= p + 33.33;
    p *= p + p;
    return fract(p);
  }

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    if (r > 1.0) discard;

    float ang = atan(p.y, p.x);
    float sector = floor((ang + 3.14159) / 6.28318 * 14.0);
    float rnd = hash11(sector + uSeed * 19.0);
    float localA = fract((ang + 3.14159) / 6.28318 * 14.0) * 2.0 - 1.0;

    // Razor-sharp irregular anime star spikes
    float spikeLen = 0.35 + rnd * 0.62;
    float widthAtR = mix(0.75, 0.04, clamp(r / spikeLen, 0.0, 1.0));
    float spike = step(abs(localA), widthAtR) * step(r, spikeLen);
    float core = 1.0 - smoothstep(0.14, 0.28, r);

    float mask = clamp(spike + core, 0.0, 1.0);
    // Hollows out rapidly from center as it snaps away
    float dissolve = smoothstep(0.0, 0.45, r - uProgress * 0.75);
    float alpha = mask * mix(1.0, dissolve, smoothstep(0.25, 0.95, uProgress)) * (1.0 - uProgress);
    if (alpha < 0.02) discard;

    gl_FragColor = vec4(vec3(1.35, 1.38, 1.45), alpha);
  }
`;class iv{scene;rings=[];clashBursts=[];windStreaks=[];quadGeo;streakMesh;maxStreaks=48;dummy=new xt;zeroMat=new qe().makeScale(0,0,0);constructor(e){this.scene=e,this.quadGeo=new Je(2,2);const t=new _t(.055,.055,1),i=new we({color:16777215,transparent:!0,opacity:.68,depthWrite:!1});this.streakMesh=new Hi(t,i,this.maxStreaks),this.streakMesh.frustumCulled=!1,e.add(this.streakMesh);for(let s=0;s<this.maxStreaks;s++)this.windStreaks.push({active:!1,pos:new x,vel:new x,length:6,age:0,maxAge:.25}),this.streakMesh.setMatrixAt(s,this.zeroMat);this.streakMesh.instanceMatrix.needsUpdate=!0}spawn(e,t,i=10.5){const s=t.clone().normalize();for(let n=0;n<2;n++){const a=new Ue({transparent:!0,depthWrite:!1,side:me,uniforms:{uProgress:{value:0},uSeed:{value:Math.random()*50}},vertexShader:_c,fragmentShader:ev}),r=new W(this.quadGeo,a);r.position.copy(e).addScaledVector(s,n===0?.4:-2),r.lookAt(r.position.clone().add(s)),r.rotateZ(Math.random()*Math.PI*2),r.scale.setScalar(.8),r.renderOrder=10,this.scene.add(r),this.rings.push({mesh:r,material:a,age:0,maxAge:n===0?.32:.24,maxScale:n===0?i:i*.62})}}spawnClashStarburst(e,t,i=7.5){const s=new Ue({transparent:!0,depthWrite:!1,side:me,uniforms:{uProgress:{value:0},uSeed:{value:Math.random()*50}},vertexShader:_c,fragmentShader:tv}),n=new W(this.quadGeo,s);n.position.copy(e),n.lookAt(t),n.rotateZ(Math.random()*Math.PI*2),n.scale.setScalar(i*.45),n.renderOrder=15,this.scene.add(n),this.clashBursts.push({mesh:n,material:s,age:0,maxAge:.16,maxScale:i})}spawnWindStreak(e,t){const i=t.length();if(i<32)return;const s=t.clone().divideScalar(i),n=Math.abs(s.y)>.9?new x(1,0,0):new x(0,1,0),a=new x().crossVectors(s,n).normalize(),r=new x().crossVectors(a,s).normalize();for(let l=0;l<this.windStreaks.length;l++){const c=this.windStreaks[l];if(!c.active){c.active=!0;const h=Math.random()*Math.PI*2,u=4.5+Math.random()*16;c.pos.copy(e).addScaledVector(s,14+Math.random()*24).addScaledVector(a,Math.cos(h)*u).addScaledVector(r,Math.sin(h)*u*.7),c.vel.copy(s).multiplyScalar(-i*.65),c.length=5.5+Math.random()*9,c.age=0,c.maxAge=.18+Math.random()*.14;return}}}update(e){for(let i=this.rings.length-1;i>=0;i--){const s=this.rings[i];if(s.age+=e,s.age>=s.maxAge){this.scene.remove(s.mesh),s.material.dispose(),this.rings.splice(i,1);continue}const n=s.age/s.maxAge,r=.8+(1-Math.pow(1-n,3))*s.maxScale;s.mesh.scale.set(r,r,1),s.material.uniforms.uProgress.value=n}for(let i=this.clashBursts.length-1;i>=0;i--){const s=this.clashBursts[i];if(s.age+=e,s.age>=s.maxAge){this.scene.remove(s.mesh),s.material.dispose(),this.clashBursts.splice(i,1);continue}const n=s.age/s.maxAge,a=1-Math.pow(1-n,2.5);s.mesh.scale.setScalar(s.maxScale*(.4+a*.9)),s.material.uniforms.uProgress.value=n}let t=0;for(let i=0;i<this.windStreaks.length;i++){const s=this.windStreaks[i];if(!s.active)continue;if(s.age+=e,s.age>=s.maxAge){s.active=!1;continue}s.pos.addScaledVector(s.vel,e);const n=s.age/s.maxAge,a=Math.sin(n*Math.PI);this.dummy.position.copy(s.pos),this.dummy.lookAt(s.pos.clone().add(s.vel)),this.dummy.scale.set(a,a,s.length*a),this.dummy.updateMatrix(),this.streakMesh.setMatrixAt(t++,this.dummy.matrix)}for(let i=t;i<this.maxStreaks;i++)this.streakMesh.setMatrixAt(i,this.zeroMat);this.streakMesh.instanceMatrix.needsUpdate=!0}reset(){for(const e of this.rings)this.scene.remove(e.mesh),e.material.dispose();this.rings.length=0;for(const e of this.clashBursts)this.scene.remove(e.mesh),e.material.dispose();this.clashBursts.length=0;for(let e=0;e<this.windStreaks.length;e++)this.windStreaks[e].active=!1,this.streakMesh.setMatrixAt(e,this.zeroMat);this.streakMesh.instanceMatrix.needsUpdate=!0}}class sv{scene;chargeGroup;chargeLineMesh;chargeLineMat;chargeRingMesh;chargeRingMat;waves=[];rings=[];cutMarks=[];slashWaveGeo;shockRingGeo;cutMarkGeo;elapsed=0;constructor(e){this.scene=e,this.chargeGroup=new Ye,this.chargeGroup.visible=!1;const t=new Je(16,.56);this.chargeLineMat=new Ue({transparent:!0,depthWrite:!1,depthTest:!1,side:me,blending:ve,uniforms:{uTime:{value:0},uCharge:{value:0},uOvercharge:{value:0}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform float uCharge;
        uniform float uOvercharge;
        varying vec2 vUv;

        void main() {
          float x = abs(vUv.x * 2.0 - 1.0);
          float y = abs(vUv.y * 2.0 - 1.0);

          // Razor-sharp horizontal severance blade taper towards tips
          float lengthMask = 1.0 - smoothstep(0.18, 0.98, x / max(0.25, 0.35 + uCharge * 0.65));
          float coreThickness = mix(0.06, 0.14, uCharge);
          float core = 1.0 - smoothstep(0.0, coreThickness, y);
          float halo = (1.0 - smoothstep(0.04, 0.72, y)) * (0.45 + 0.55 * uCharge);

          // Reference4 f147-f148: Electrifying cyan surge racing along the cut line near full charge!
          float readyT = smoothstep(0.58, 0.96, uCharge);
          float wave = sin(vUv.x * 34.0 - uTime * 38.0) * 0.5 + 0.5;
          float crackle = sin(vUv.x * 86.0 + uTime * 52.0) * 0.5 + 0.5;
          float cyanArc = readyT * (1.0 - smoothstep(0.04, 0.42 + wave * 0.25, y)) * (0.55 + 0.45 * crackle);

          vec3 crimsonEdge = mix(vec3(1.0, 0.16, 0.34), vec3(1.0, 0.76, 0.22), uOvercharge);
          vec3 cyanSurge = vec3(0.24, 0.88, 1.0);
          vec3 col = crimsonEdge * halo * 1.15;
          col = mix(col, cyanSurge * 1.45, clamp(cyanArc * 0.85, 0.0, 1.0));
          col += vec3(1.0, 0.98, 0.98) * core * 1.65;

          float alpha = clamp((core + halo * 0.78 + cyanArc * 0.9) * lengthMask, 0.0, 1.0);
          if (alpha < 0.015) discard;
          gl_FragColor = vec4(col, alpha);
        }
      `}),this.chargeLineMesh=new W(t,this.chargeLineMat),this.chargeLineMesh.renderOrder=18,this.chargeGroup.add(this.chargeLineMesh);const i=new Je(5.8,5.8);this.chargeRingMat=new Ue({transparent:!0,depthWrite:!1,depthTest:!1,side:me,blending:ve,uniforms:{uTime:{value:0},uCharge:{value:0}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform float uCharge;
        varying vec2 vUv;

        void main() {
          vec2 p = vUv * 2.0 - 1.0;
          float r = length(p);
          float ang = atan(p.y, p.x);

          // Crisp geometric convergence ring (matches reference4 f146-f148 anticipation circle!)
          float targetR = mix(0.92, 0.62, uCharge);
          float ring = 1.0 - smoothstep(0.012, 0.036, abs(r - targetR));
          float innerTick = (1.0 - smoothstep(0.008, 0.022, abs(r - targetR * 0.84)))
            * step(0.45, sin(ang * 12.0 + uTime * 6.0));
          float readyGlow = smoothstep(0.62, 1.0, uCharge);

          vec3 col = mix(vec3(0.95, 0.25, 0.45), vec3(0.32, 0.92, 1.0), readyGlow);
          col = mix(col, vec3(1.0), ring * 0.55);

          float alpha = (ring * 0.85 + innerTick * 0.48) * smoothstep(0.08, 0.32, uCharge);
          if (alpha < 0.015) discard;
          gl_FragColor = vec4(col, alpha);
        }
      `}),this.chargeRingMesh=new W(i,this.chargeRingMat),this.chargeRingMesh.renderOrder=17,this.chargeGroup.add(this.chargeRingMesh),e.add(this.chargeGroup),this.slashWaveGeo=new Je(126,58),this.shockRingGeo=new Je(2,2),this.cutMarkGeo=new Je(26,1.15)}setChargePreview(e,t,i,s,n,a){if(this.chargeGroup.visible=e,!e)return;const r=i.clone().normalize(),l=s.clone().normalize(),c=new x().crossVectors(r,l).normalize(),h=new x().crossVectors(c,r).normalize(),u=new qe().makeBasis(c,h,r.clone().negate());this.chargeGroup.position.copy(t),this.chargeGroup.quaternion.setFromRotationMatrix(u),this.chargeLineMat.uniforms.uCharge.value=n,this.chargeLineMat.uniforms.uOvercharge.value=a?1:0,this.chargeRingMat.uniforms.uCharge.value=n}spawnReleaseSlash(e,t,i,s){const n=t.clone().normalize(),a=i.clone().normalize(),r=new x().crossVectors(n,a).normalize(),l=new x().crossVectors(r,n).normalize(),c=new Ue({transparent:!0,depthWrite:!1,side:me,blending:ve,uniforms:{uProgress:{value:0}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uProgress;
        varying vec2 vUv;

        void main() {
          vec2 p = vUv * 2.0 - 1.0; // x: width (-1..1), y: forward (-1..1)
          // Sharp swept anime crescent arc leading edge!
          float arcFront = 0.72 - p.x * p.x * 0.78;
          float distBehind = arcFront - p.y;
          float widthFade = 1.0 - smoothstep(0.65, 1.0, abs(p.x));

          float leadingEdge = (1.0 - smoothstep(0.0, 0.14, abs(distBehind))) * widthFade;
          float trailBody = smoothstep(-0.02, 0.08, distBehind) * (1.0 - smoothstep(0.08, 0.85, distBehind)) * widthFade;

          float fade = 1.0 - smoothstep(0.25, 1.0, uProgress);
          vec3 crimson = vec3(1.0, 0.2, 0.36);
          vec3 cyan = vec3(0.32, 0.92, 1.0);
          vec3 col = mix(crimson, cyan, smoothstep(0.05, 0.55, 1.0 - distBehind));
          col = mix(col, vec3(1.0, 1.0, 1.0), clamp(leadingEdge * 1.1, 0.0, 1.0));

          float alpha = clamp((leadingEdge * 1.25 + trailBody * 0.65) * fade, 0.0, 1.0);
          if (alpha < 0.015) discard;
          gl_FragColor = vec4(col * 1.35, alpha);
        }
      `}),h=new W(this.slashWaveGeo,c),u=new qe().makeBasis(r,n,l);h.quaternion.setFromRotationMatrix(u),h.position.copy(e).addScaledVector(n,14),this.scene.add(h),this.waves.push({mesh:h,mat:c,origin:e.clone(),dir:n,age:0,maxAge:.44});const d=e.clone().addScaledVector(n,16),p=new qe().makeBasis(r,n,l);for(let m=0;m<3;m++){const v=new Ue({transparent:!0,depthWrite:!1,side:me,blending:ve,uniforms:{uProgress:{value:0},uTint:{value:new xe(m===0?16777215:m===1?6482175:16734834)}},vertexShader:`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,fragmentShader:`
          uniform float uProgress;
          uniform vec3 uTint;
          varying vec2 vUv;

          void main() {
            vec2 p = vUv * 2.0 - 1.0;
            float r = length(p);
            float ringW = mix(0.065, 0.02, uProgress);
            float band = 1.0 - smoothstep(0.0, ringW, abs(r - 0.86));
            float inner = (1.0 - smoothstep(0.0, ringW * 0.7, abs(r - 0.74))) * 0.45;
            float fade = (1.0 - smoothstep(0.18, 1.0, uProgress)) * smoothstep(0.0, 0.08, uProgress);
            float alpha = (band + inner) * fade * 0.92;
            if (alpha < 0.015) discard;
            gl_FragColor = vec4(uTint * 1.25, alpha);
          }
        `}),g=new W(this.shockRingGeo,v);g.position.copy(d).addScaledVector(l,(m-1)*.75),g.quaternion.setFromRotationMatrix(p),g.visible=!1,this.scene.add(g),this.rings.push({mesh:g,mat:v,age:0,delay:m*.045,maxAge:.46+m*.06,startScale:5.5+m*2.5,endScale:128+m*32})}for(let m=0;m<s.length;m++)this.spawnSeveranceFlash(s[m],r,l,1.2)}spawnSeveranceFlash(e,t,i,s=1){const n=new we({color:16771205,transparent:!0,opacity:1,side:me,blending:ve,depthWrite:!1}),a=new W(this.cutMarkGeo,n),r=new x().crossVectors(t,i).normalize(),l=new qe().makeBasis(t,i,r);a.quaternion.setFromRotationMatrix(l),a.position.copy(e),a.scale.set(s*1.4,s,1),this.scene.add(a),this.cutMarks.push({mesh:a,mat:n,age:0,maxAge:.34})}update(e){this.elapsed+=e,this.chargeLineMat.uniforms.uTime.value=this.elapsed,this.chargeRingMat.uniforms.uTime.value=this.elapsed;for(let t=this.waves.length-1;t>=0;t--){const i=this.waves[t];i.age+=e;const s=U.clamp(i.age/i.maxAge,0,1),n=16+s*380;i.mesh.position.copy(i.origin).addScaledVector(i.dir,n),i.mesh.scale.set(1+s*1.15,1+s*.55,1),i.mat.uniforms.uProgress.value=s,i.age>=i.maxAge&&(this.scene.remove(i.mesh),i.mat.dispose(),this.waves.splice(t,1))}for(let t=this.rings.length-1;t>=0;t--){const i=this.rings[t];if(i.delay>0){i.delay-=e;continue}i.mesh.visible=!0,i.age+=e;const s=U.clamp(i.age/i.maxAge,0,1),n=1-Math.pow(1-s,3),a=U.lerp(i.startScale,i.endScale,n);i.mesh.scale.setScalar(a),i.mat.uniforms.uProgress.value=s,i.age>=i.maxAge&&(this.scene.remove(i.mesh),i.mat.dispose(),this.rings.splice(t,1))}for(let t=this.cutMarks.length-1;t>=0;t--){const i=this.cutMarks[t];i.age+=e;const s=U.clamp(i.age/i.maxAge,0,1);i.mat.opacity=1-s,i.mesh.scale.x*=1+e*3.8,i.mesh.scale.y=Math.max(.08,(1-s)*1.2),i.age>=i.maxAge&&(this.scene.remove(i.mesh),i.mat.dispose(),this.cutMarks.splice(t,1))}}reset(){this.chargeGroup.visible=!1;for(const e of this.waves)this.scene.remove(e.mesh),e.mat.dispose();this.waves=[];for(const e of this.rings)this.scene.remove(e.mesh),e.mat.dispose();this.rings=[];for(const e of this.cutMarks)this.scene.remove(e.mesh),e.mat.dispose();this.cutMarks=[]}}const wc=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,nv=`
uniform float uProgress;
uniform float uSeed;
uniform float uOvercharge;
varying vec2 vUv;

void main() {
  vec2 p = (vUv - 0.5) * 2.0;
  float r = length(p);
  if (r > 1.0) discard;

  float angle = atan(p.y, p.x);
  float jag = 0.86 + 0.12 * sin(angle * 7.0 + uSeed * 6.283) + 0.05 * cos(angle * 13.0 - uSeed * 9.0);
  float outerMask = 1.0 - smoothstep(jag - 0.14, jag, r);
  if (outerMask <= 0.001) discard;

  // Swift etching expansion from impact center outward (0.0 -> 0.34 of lifetime)
  float etchFront = clamp(uProgress / 0.30, 0.0, 1.0);
  float revealRadius = etchFront * 1.15;
  float revealMask = 1.0 - smoothstep(revealRadius - 0.14, revealRadius + 0.04, r);

  // Organic Sukuna spiderweb warp
  vec2 wp = p;
  wp.x += 0.055 * sin(p.y * 4.8 + uSeed * 6.0);
  wp.y += 0.055 * cos(p.x * 4.8 - uSeed * 4.7);

  // Thick dark-crimson carved shadow backing behind every lattice cut so it POPS in broad daylight!
  float rot = uSeed * 0.9 - 0.45;
  float cr = cos(rot);
  float sr = sin(rot);
  vec2 gp = mat2(cr, -sr, sr, cr) * wp * 3.0;
  vec2 gCell = abs(fract(gp - 0.5) - 0.5);
  float dGrid = min(gCell.x, gCell.y);
  float gridDark = 1.0 - smoothstep(0.03, mix(0.11, 0.14, uOvercharge), dGrid);

  float spokeAngle = abs(fract((angle / 6.2831853) * 8.0 + uSeed) - 0.5) * 2.0;
  float spokeDark = 1.0 - smoothstep(0.015, 0.072, spokeAngle * max(r, 0.08));

  float ring1 = 1.0 - smoothstep(0.02, 0.078, abs(r - (0.34 + 0.04 * sin(angle * 5.0 + uSeed * 3.0))));
  float ring2 = 1.0 - smoothstep(0.02, 0.082, abs(r - (0.68 + 0.05 * cos(angle * 6.0 - uSeed * 4.0))));

  float web = max(max(gridDark, spokeDark), max(ring1, ring2));
  float fadeOut = 1.0 - smoothstep(0.55, 1.0, uProgress);
  float alpha = web * revealMask * outerMask * fadeOut * 0.88;
  if (alpha <= 0.01) discard;

  // Deep crimson-obsidian fracture backing
  vec3 scorchCol = mix(vec3(0.12, 0.01, 0.04), vec3(0.55, 0.02, 0.14), web);
  gl_FragColor = vec4(scorchCol, alpha);
}
`,av=`
uniform float uProgress;
uniform float uSeed;
uniform float uOvercharge;
varying vec2 vUv;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

void main() {
  vec2 p = (vUv - 0.5) * 2.0;
  float r = length(p);
  if (r > 1.0) discard;

  float angle = atan(p.y, p.x);
  float jag = 0.86 + 0.12 * sin(angle * 7.0 + uSeed * 6.283) + 0.05 * cos(angle * 13.0 - uSeed * 9.0);
  float outerMask = 1.0 - smoothstep(jag - 0.14, jag, r);
  if (outerMask <= 0.001) discard;

  float etchFront = clamp(uProgress / 0.30, 0.0, 1.0);
  float revealRadius = etchFront * 1.15;
  float revealMask = 1.0 - smoothstep(revealRadius - 0.14, revealRadius + 0.04, r);

  vec2 wp = p;
  wp.x += 0.055 * sin(p.y * 4.8 + uSeed * 6.0);
  wp.y += 0.055 * cos(p.x * 4.8 - uSeed * 4.7);

  float rot = uSeed * 0.9 - 0.45;
  float cr = cos(rot);
  float sr = sin(rot);
  vec2 gp = mat2(cr, -sr, sr, cr) * wp * 3.0;
  vec2 gCell = abs(fract(gp - 0.5) - 0.5);
  float dGrid = min(gCell.x, gCell.y);
  float gridLine = 1.0 - smoothstep(0.012, mix(0.075, 0.105, uOvercharge), dGrid);

  float spokeAngle = abs(fract((angle / 6.2831853) * 8.0 + uSeed) - 0.5) * 2.0;
  float spokeLine = 1.0 - smoothstep(0.008, 0.048, spokeAngle * max(r, 0.08));

  float ring1 = 1.0 - smoothstep(0.012, 0.052, abs(r - (0.34 + 0.04 * sin(angle * 5.0 + uSeed * 3.0))));
  float ring2 = 1.0 - smoothstep(0.012, 0.056, abs(r - (0.68 + 0.05 * cos(angle * 6.0 - uSeed * 4.0))));

  float webCore = max(max(gridLine, spokeLine * 0.95), max(ring1, ring2) * 0.92);

  // Leading-edge white-hot etching spark
  float frontBand = (1.0 - smoothstep(0.0, 0.16, abs(r - revealRadius))) * (1.0 - smoothstep(0.28, 0.42, uProgress));

  // Violent SNAP Detonation flash around uProgress = 0.28..0.46!
  float snapIn = smoothstep(0.24, 0.32, uProgress);
  float snapOut = 1.0 - smoothstep(0.38, 0.62, uProgress);
  float snapPulse = snapIn * snapOut;

  float fadeOut = 1.0 - smoothstep(0.58, 1.0, uProgress);
  float cellFlash = hash21(floor(gp)) * snapPulse * outerMask * 0.55;

  float intensity = (webCore * (1.2 + snapPulse * 1.65) + frontBand * 1.4) * revealMask * outerMask * fadeOut + cellFlash;
  if (intensity <= 0.01) discard;

  vec3 crimson = vec3(1.0, 0.12, 0.32);
  vec3 cyanEdge = vec3(0.45, 0.96, 1.0);
  vec3 whiteHot = vec3(1.0, 0.97, 0.99);

  vec3 rimCol = mix(crimson, cyanEdge, uOvercharge * 0.38 + frontBand * 0.28);
  vec3 col = mix(rimCol, whiteHot, smoothstep(0.28, 0.82, webCore * 0.78 + snapPulse * 0.65 + frontBand * 0.8));

  gl_FragColor = vec4(col * (1.55 + snapPulse * 1.0), clamp(intensity, 0.0, 1.0));
}
`,ov=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,rv=`
uniform float uAlpha;
uniform float uOvercharge;
varying vec2 vUv;

void main() {
  vec2 p = (vUv - 0.5) * 2.0;
  float curve = p.x - (0.54 - p.y * p.y * 0.72);
  float dist = abs(curve);
  float taper = 1.0 - smoothstep(0.55, 0.99, abs(p.y));

  float core = (1.0 - smoothstep(0.015, 0.15, dist)) * taper;
  float glow = (1.0 - smoothstep(0.05, 0.44, dist)) * taper;
  float wake = (1.0 - smoothstep(0.0, 0.85, max(0.0, -curve))) * (1.0 - smoothstep(0.0, 0.1, max(0.0, curve))) * taper * 0.58;

  float a = (core * 1.35 + glow * 0.78 + wake) * uAlpha;
  if (a <= 0.01) discard;

  vec3 darkRim = vec3(0.75, 0.04, 0.2);
  vec3 crimson = vec3(1.0, 0.16, 0.36);
  vec3 cyanTip = vec3(0.42, 0.96, 1.0);
  vec3 whiteHot = vec3(1.0, 0.98, 1.0);

  vec3 outer = mix(darkRim, mix(crimson, cyanTip, uOvercharge * 0.42), smoothstep(0.1, 0.7, glow));
  vec3 col = mix(outer, whiteHot, smoothstep(0.18, 0.82, core));
  gl_FragColor = vec4(col * 1.45, clamp(a, 0.0, 1.0));
}
`;class lv{scene;webs=[];razors=[];flashes=[];shockRings=[];cubes=[];cubePoolIndex=0;webGeo=new Je(1,1);razorGeo=new Je(12.5,19.5);slashBarGeo=new Je(1,.095);ringGeo=new It(.78,1,36);cubeGeo=new _t(1,1,1);cubeMat;cubeHotMat;cubeGlowEdgeMat;tmpUp=new x(0,1,0);tmpZ=new x(0,0,1);tmpQuat=new vt;constructor(e,t=!1){this.scene=e,this.cubeMat=new Bt({color:2896446,roughness:.78,metalness:.12}),this.cubeHotMat=new Bt({color:2364956,emissive:new xe(16719944),emissiveIntensity:1.65,roughness:.48,metalness:.2}),this.cubeGlowEdgeMat=new Bt({color:3876124,emissive:new xe(16739108),emissiveIntensity:1.35,roughness:.55,metalness:.15});const i=t?84:144;for(let s=0;s<i;s++){const n=s%3===0?this.cubeHotMat:s%3===1?this.cubeGlowEdgeMat:this.cubeMat,a=new W(this.cubeGeo,n);a.visible=!1,a.castShadow=!1,a.receiveShadow=!0,e.add(a),this.cubes.push({mesh:a,vel:new x,angVel:new x,age:0,life:1,baseScale:new x(1,1,1),active:!1})}}spawnSpiderwebGrid(e){const t=new Ye,i=e.normal.clone().normalize();t.position.copy(e.point).addScaledVector(i,e.isBossWeb?.2:.35);const s=[],n=(c,h,u)=>{const d=new Ue({vertexShader:wc,fragmentShader:nv,transparent:!0,depthWrite:!1,blending:Ft,side:me,uniforms:{uProgress:{value:0},uSeed:{value:u},uOvercharge:{value:e.overcharge?1:0}}}),p=new W(this.webGeo,d);p.scale.setScalar(c*1.02),p.quaternion.copy(h),p.renderOrder=13,t.add(p),s.push(d);const m=new Ue({vertexShader:wc,fragmentShader:av,transparent:!0,depthWrite:!1,blending:ve,side:me,uniforms:{uProgress:{value:0},uSeed:{value:u},uOvercharge:{value:e.overcharge?1:0}}}),v=new W(this.webGeo,m);v.scale.setScalar(c),v.quaternion.copy(h),v.position.copy(new x(0,0,.06).applyQuaternion(h)),v.renderOrder=14,t.add(v),s.push(m)},a=new vt().setFromUnitVectors(this.tmpZ,i),r=new vt().setFromAxisAngle(i,Math.random()*Math.PI*2);if(a.premultiply(r),n(e.size,a,Math.random()),e.isBossWeb){const c=a.clone().multiply(new vt().setFromEuler(new Tt(.85,.65,.42))),h=a.clone().multiply(new vt().setFromEuler(new Tt(-.78,-.62,1.18)));n(e.size*.94,c,Math.random()+.37),n(e.size*.88,h,Math.random()+.71)}this.scene.add(t);const l=new x;if(e.trackTarget){const c=e.trackTarget();c&&l.copy(t.position).sub(c)}this.webs.push({group:t,mats:s,age:0,duration:e.duration??(e.overcharge?.9:.78),detonateAt:e.detonateDelay??.23,detonated:!1,isBossWeb:e.isBossWeb,onDetonate:e.onDetonate,trackTarget:e.trackTarget,offsetFromTarget:l})}spawnCubeShatter(e,t,i=!1,s){const n=t.clone().normalize(),a=new x().crossVectors(Math.abs(n.y)<.9?this.tmpUp:new x(1,0,0),n).normalize(),r=new x().crossVectors(n,a).normalize(),l=s??(i?38:26),c=i?18:13.5;for(let h=0;h<l;h++){const u=this.cubes[this.cubePoolIndex];this.cubePoolIndex=(this.cubePoolIndex+1)%this.cubes.length;const d=(Math.random()-.5)*c,p=(Math.random()-.5)*c;u.mesh.position.copy(e).addScaledVector(a,d).addScaledVector(r,p).addScaledVector(n,.5+Math.random()*1.4);const m=1.15+Math.random()*2.1,v=1.05+Math.random()*1.95,g=1.15+Math.random()*2.1;u.baseScale.set(m,v,g),u.mesh.scale.copy(u.baseScale),u.mesh.rotation.set(Math.random()*6.28,Math.random()*6.28,Math.random()*6.28),u.mesh.visible=!0;const f=16+Math.random()*(i?34:26);u.vel.copy(n).multiplyScalar(f).addScaledVector(a,d*1.7+(Math.random()-.5)*14).addScaledVector(r,p*1.7+(Math.random()-.5)*14),u.vel.y+=7+Math.random()*14,u.angVel.set((Math.random()-.5)*12,(Math.random()-.5)*12,(Math.random()-.5)*12),u.age=0,u.life=1.9+Math.random()*1.1,u.active=!0}}spawnRangedSlash(e,t,i,s=!1){const n=t.clone().sub(e),a=Math.max(4,n.length());n.divideScalar(a);const r=new Ye;r.position.copy(e);const l=new x().crossVectors(n,this.tmpUp);l.lengthSq()<1e-4&&l.set(1,0,0),l.normalize();const c=new x().crossVectors(l,n).normalize(),h=new qe().makeBasis(n,c,l);r.quaternion.setFromRotationMatrix(h),this.tmpQuat.setFromAxisAngle(n,i),r.quaternion.premultiply(this.tmpQuat);const u=[],d=(g,f)=>{const y=new Ue({vertexShader:ov,fragmentShader:rv,transparent:!0,depthWrite:!1,blending:ve,side:me,uniforms:{uAlpha:{value:1},uOvercharge:{value:s?1:0}}}),S=new W(this.razorGeo,y);S.rotation.x=g,S.scale.setScalar(f),S.renderOrder=14,r.add(S),u.push(y)};d(0,1),d(Math.PI*.42,.78);const p=s?.95:.72,m=s?1.75:1.38;r.scale.setScalar(p),this.scene.add(r);const v=U.clamp(a/250,.14,.42);this.razors.push({group:r,mats:u,start:e.clone(),end:t.clone(),age:0,duration:v,spinRate:(i>=0?1:-1)*1.6,startScale:p,endScale:m})}spawnMalevolentSlashBurst(e,t=18,i=!1,s=6){const n=new Ye;n.position.copy(e);const a=[];for(let r=0;r<s;r++){const l=new we({color:9046054,transparent:!0,opacity:.92,blending:Ft,depthWrite:!1,side:me}),c=new we({color:r%3===0&&i?10287359:r%2===0?16777215:16726888,transparent:!0,opacity:.98,blending:ve,depthWrite:!1,side:me}),h=new Ye;h.position.set((Math.random()-.5)*t*.32,(Math.random()-.5)*t*.32,(Math.random()-.5)*t*.32),h.rotation.set((Math.random()-.5)*Math.PI,Math.random()*Math.PI*2,(Math.random()-.5)*Math.PI);const u=new W(this.slashBarGeo,l);u.scale.set(1.06,2.2,1),u.renderOrder=14;const d=new W(this.slashBarGeo,c);d.scale.set(1,1,1),d.position.z=.04,d.renderOrder=15,h.add(u,d),n.add(h),a.push(l,c)}n.scale.setScalar(t*.4),this.scene.add(n),this.flashes.push({group:n,mats:a,age:0,duration:.28,baseScale:t,lookAtCam:!1})}spawnCrossSlashFlash(e,t=12.5,i=!1){const s=new Ye;s.position.copy(e);const n=new we({color:7013404,transparent:!0,opacity:.9,blending:Ft,depthWrite:!1,side:me}),a=new we({color:i?16772854:16726888,transparent:!0,opacity:.98,blending:ve,depthWrite:!1,side:me}),r=.65+(Math.random()-.5)*.35,l=-.65+(Math.random()-.5)*.35;for(const c of[r,l]){const h=new W(this.slashBarGeo,n);h.rotation.z=c,h.scale.set(1.08,2.1,1),h.renderOrder=14;const u=new W(this.slashBarGeo,a);u.rotation.z=c,u.position.z=.05,u.renderOrder=15,s.add(h,u)}s.scale.setScalar(t*.4),this.scene.add(s),this.flashes.push({group:s,mats:[n,a],age:0,duration:.24,baseScale:t,lookAtCam:!0})}spawnShockRing(e,t,i,s,n=!1){const a=new we({color:n?10286847:16724060,transparent:!0,opacity:.92,blending:ve,depthWrite:!1,side:me}),r=new W(this.ringGeo,a);r.position.copy(e).addScaledVector(t,.25),r.quaternion.setFromUnitVectors(this.tmpZ,t.clone().normalize()),r.scale.setScalar(i),r.renderOrder=14,this.scene.add(r),this.shockRings.push({mesh:r,mat:a,age:0,duration:.3,startScale:i,endScale:s})}update(e,t){for(let i=this.webs.length-1;i>=0;i--){const s=this.webs[i];if(s.age+=e,s.trackTarget){const a=s.trackTarget();a&&s.group.position.copy(a).add(s.offsetFromTarget)}!s.detonated&&s.age>=s.detonateAt&&(s.detonated=!0,s.onDetonate?.());const n=U.clamp(s.age/s.duration,0,1);for(let a=0;a<s.mats.length;a++)s.mats[a].uniforms.uProgress.value=n;if(s.age>=s.duration){this.scene.remove(s.group);for(const a of s.mats)a.dispose();this.webs.splice(i,1)}}for(let i=this.razors.length-1;i>=0;i--){const s=this.razors[i];s.age+=e;const n=U.clamp(s.age/s.duration,0,1);s.group.position.lerpVectors(s.start,s.end,n);const a=U.lerp(s.startScale,s.endScale,Math.sqrt(n));s.group.scale.setScalar(a);const r=n<.72?1:1-(n-.72)/.28;for(const l of s.mats)l.uniforms.uAlpha.value=r;if(s.group.rotateX(s.spinRate*e),s.age>=s.duration){this.scene.remove(s.group);for(const l of s.mats)l.dispose();this.razors.splice(i,1)}}for(let i=this.flashes.length-1;i>=0;i--){const s=this.flashes[i];s.age+=e;const n=U.clamp(s.age/s.duration,0,1);s.lookAtCam&&s.group.lookAt(t);const a=s.baseScale*(.45+.85*Math.sqrt(n));s.group.scale.set(a,a*(1.05-n*.45),a);const r=1-n;for(const l of s.mats)l.opacity=r*.96;if(s.age>=s.duration){this.scene.remove(s.group);for(const l of s.mats)l.dispose();this.flashes.splice(i,1)}}for(let i=this.shockRings.length-1;i>=0;i--){const s=this.shockRings[i];s.age+=e;const n=U.clamp(s.age/s.duration,0,1),a=1-Math.pow(1-n,3);s.mesh.scale.setScalar(U.lerp(s.startScale,s.endScale,a)),s.mat.opacity=(1-n)*.9,s.age>=s.duration&&(this.scene.remove(s.mesh),s.mat.dispose(),this.shockRings.splice(i,1))}for(let i=0;i<this.cubes.length;i++){const s=this.cubes[i];if(!s.active)continue;if(s.age+=e,s.age>=s.life){s.active=!1,s.mesh.visible=!1;continue}s.vel.y-=42*e,s.mesh.position.addScaledVector(s.vel,e),s.mesh.rotation.x+=s.angVel.x*e,s.mesh.rotation.y+=s.angVel.y*e,s.mesh.rotation.z+=s.angVel.z*e;const n=s.baseScale.y*.5;s.mesh.position.y<n&&(s.mesh.position.y=n,s.vel.y=Math.abs(s.vel.y)*.36,s.vel.x*=.74,s.vel.z*=.74,s.angVel.multiplyScalar(.76));const a=1-s.age/s.life;if(a<.25){const r=a/.25;s.mesh.scale.copy(s.baseScale).multiplyScalar(Math.max(.01,r))}}}reset(){for(const e of this.webs){this.scene.remove(e.group);for(const t of e.mats)t.dispose()}this.webs=[];for(const e of this.razors){this.scene.remove(e.group);for(const t of e.mats)t.dispose()}this.razors=[];for(const e of this.flashes){this.scene.remove(e.group);for(const t of e.mats)t.dispose()}this.flashes=[];for(const e of this.shockRings)this.scene.remove(e.mesh),e.mat.dispose();this.shockRings=[];for(const e of this.cubes)e.active=!1,e.mesh.visible=!1}}const es=`
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewDir;
void main() {
  vUv = uv;
  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  vNormal = normalize(normalMatrix * normal);
  vViewDir = normalize(-mvPos.xyz);
  gl_Position = projectionMatrix * mvPos;
}
`,cv=`
uniform float uTime;
uniform float uDraw;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewDir;

void main() {
  float wave = 0.5 + 0.5 * sin(vUv.x * 28.0 - uTime * 22.0 + sin(vUv.y * 12.0) * 1.4);
  float wave2 = 0.5 + 0.5 * cos(vUv.x * 42.0 + uTime * 31.0);
  float centerHot = 1.0 - smoothstep(0.0, 0.5, abs(vUv.x - 0.5));
  float ndotv = abs(dot(normalize(vNormal), normalize(vViewDir)));

  float heat = clamp(ndotv * 0.65 + wave * 0.35 + centerHot * 0.35 + uDraw * 0.25, 0.0, 1.0);
  vec3 crimson = vec3(0.95, 0.14, 0.04);
  vec3 orange = vec3(1.0, 0.48, 0.08);
  vec3 gold = vec3(1.0, 0.88, 0.42);
  vec3 whiteHot = vec3(1.0, 0.99, 0.95);

  vec3 col = mix(crimson, orange, smoothstep(0.1, 0.42, heat));
  col = mix(col, gold, smoothstep(0.38, 0.72, heat));
  col = mix(col, whiteHot, smoothstep(0.68, 0.94, heat));

  float alpha = clamp(0.65 + wave2 * 0.35, 0.0, 1.0);
  gl_FragColor = vec4(col * (1.45 + uDraw * 0.65), alpha);
}
`,Tc=`
uniform float uTime;
uniform float uProgress;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewDir;

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.5);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = p * 2.06 + vec2(1.3, -2.7);
    a *= 0.5;
  }
  return v;
}

void main() {
  float riseFront = clamp(uProgress / 0.14, 0.0, 1.0);
  float topMask = 1.0 - smoothstep(riseFront - 0.14, riseFront + 0.03, vUv.y);
  if (topMask <= 0.005) discard;

  vec2 uvFlow = vec2(vUv.x * 6.0, vUv.y * 3.8 - uTime * 2.6);
  float billow = fbm(uvFlow) * 0.65 + fbm(uvFlow * 2.1 + vec2(-uTime * 1.4, -uTime * 3.8)) * 0.35;

  float ndotv = abs(dot(normalize(vNormal), normalize(vViewDir)));
  float edgeSoft = smoothstep(0.06, 0.38, ndotv);
  float topSoft = 1.0 - smoothstep(0.78, 1.0, vUv.y);
  float lifeFade = 1.0 - smoothstep(0.58, 1.0, uProgress);

  float erode = smoothstep(0.42, 0.96, uProgress) * 0.68;
  float smokeMask = smoothstep(erode, erode + 0.25, billow);

  float alpha = smokeMask * edgeSoft * topMask * (0.4 + topSoft * 0.6) * lifeFade * 0.86;
  if (alpha <= 0.01) discard;

  // Deep obsidian ash billow lit from within by fierce furnace crimson-orange!
  vec3 obsidianAsh = vec3(0.08, 0.025, 0.02);
  vec3 emberRed = vec3(0.85, 0.14, 0.03);
  vec3 furnaceGlow = vec3(1.0, 0.56, 0.12);

  float innerLit = smoothstep(0.45, 0.88, billow) * (1.0 - smoothstep(0.2, 0.85, uProgress));
  float rimLit = (1.0 - smoothstep(0.15, 0.7, ndotv)) * 0.7;
  vec3 col = mix(obsidianAsh, emberRed, clamp(innerLit * 0.9 + rimLit * 0.65, 0.0, 1.0));
  col = mix(col, furnaceGlow, smoothstep(0.68, 0.95, billow) * (1.0 - smoothstep(0.15, 0.68, uProgress)));

  gl_FragColor = vec4(col, alpha);
}
`,Ac=`
uniform float uTime;
uniform float uProgress;
uniform float uLayer; // 0.0 = blinding white-gold core, 1.0 = roaring orange-crimson tongues
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewDir;

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.5);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = p * 2.04 + vec2(1.7, -3.1);
    a *= 0.5;
  }
  return v;
}

void main() {
  float riseFront = clamp(uProgress / 0.13, 0.0, 1.0);
  float topMask = 1.0 - smoothstep(riseFront - 0.12, riseFront + 0.03, vUv.y);
  if (topMask <= 0.005) discard;

  vec2 flowUv = vec2(vUv.x * 8.0 + sin(vUv.y * 6.5 - uTime * 5.2) * 0.42, vUv.y * 4.8 - uTime * 4.6);
  float n1 = fbm(flowUv);
  float n2 = fbm(flowUv * 2.1 + vec2(uTime * 2.0, -uTime * 6.0));
  float flames = n1 * 0.58 + n2 * 0.42;

  // Sharp cel-shaded fire streak contrast (gives iconic MAPPA anime look!)
  float celFlames = mix(flames, smoothstep(0.32, 0.76, flames), 0.55);

  float ndotv = abs(dot(normalize(vNormal), normalize(vViewDir)));
  float edgeFade = smoothstep(0.04, 0.36, ndotv);

  float topSoft = 1.0 - smoothstep(0.78, 1.0, vUv.y);
  float baseHot = 1.0 - smoothstep(0.0, 0.32, vUv.y);
  float lifeFade = 1.0 - smoothstep(0.55, 1.0, uProgress);

  float erodeThresh = smoothstep(0.42, 0.95, uProgress) * 0.74;
  float fireMask = smoothstep(erodeThresh, erodeThresh + 0.24, celFlames + baseHot * 0.38);

  float alpha = fireMask * edgeFade * topMask * (0.38 + topSoft * 0.62) * lifeFade;
  if (alpha <= 0.01) discard;

  vec3 deepRed = vec3(0.95, 0.08, 0.03);
  vec3 furnaceOrange = vec3(1.0, 0.42, 0.05);
  vec3 divineGold = vec3(1.0, 0.86, 0.32);
  vec3 blindingWhite = vec3(1.0, 0.99, 0.94);

  float heat = clamp(celFlames * 0.86 + baseHot * 0.42 + (1.0 - uLayer) * 0.48, 0.0, 1.0);
  vec3 col = mix(deepRed, furnaceOrange, smoothstep(0.10, 0.38, heat));
  col = mix(col, divineGold, smoothstep(0.35, 0.68, heat));
  col = mix(col, blindingWhite, smoothstep(0.64, 0.92, heat));

  float burstBoost = 1.0 + (1.0 - smoothstep(0.0, 0.22, uProgress)) * 0.85;
  gl_FragColor = vec4(col * mix(2.15, 1.5, uLayer) * burstBoost, clamp(alpha * mix(1.0, 0.88, uLayer), 0.0, 1.0));
}
`,hv=`
uniform float uTime;
uniform float uProgress;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewDir;

void main() {
  float ndotv = abs(dot(normalize(vNormal), normalize(vViewDir)));
  float rim = 1.0 - smoothstep(0.06, 0.76, ndotv);
  float bands = 0.5 + 0.5 * sin(vUv.y * 22.0 - uTime * 16.0 + sin(vUv.x * 18.0) * 1.5);
  float fade = 1.0 - smoothstep(0.24, 0.86, uProgress);

  float a = (rim * 0.95 + bands * 0.38) * fade;
  if (a <= 0.01) discard;

  vec3 col = mix(vec3(1.0, 0.32, 0.04), vec3(1.0, 0.95, 0.72), smoothstep(0.22, 0.86, rim + bands * 0.35 + (1.0 - uProgress) * 0.35));
  gl_FragColor = vec4(col * 1.8, clamp(a, 0.0, 0.96));
}
`,Cc=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,uv=`
uniform float uTime;
uniform float uProgress;
varying vec2 vUv;

void main() {
  vec2 p = (vUv - 0.5) * 2.0;
  float r = length(p);
  if (r > 1.0) discard;

  float ang = atan(p.y, p.x);
  float jagged = 0.86 + 0.1 * sin(ang * 11.0 + uTime * 1.5) + 0.04 * cos(ang * 19.0);
  float mask = 1.0 - smoothstep(jagged - 0.22, jagged, r);
  float ring = 1.0 - smoothstep(0.03, 0.22, abs(r - 0.66));
  float fade = 1.0 - smoothstep(0.64, 1.0, uProgress);

  float heat = (1.0 - smoothstep(0.0, 0.78, r)) * (1.0 - smoothstep(0.28, 0.96, uProgress));
  vec3 charCol = vec3(0.06, 0.02, 0.015);
  vec3 lavaCol = vec3(1.0, 0.42, 0.06);
  vec3 goldCol = vec3(1.0, 0.92, 0.58);

  vec3 col = mix(charCol, lavaCol, clamp(heat * 1.2 + ring * 0.75, 0.0, 1.0));
  col = mix(col, goldCol, smoothstep(0.52, 0.92, heat));

  float alpha = mask * fade * 0.94;
  if (alpha <= 0.01) discard;
  gl_FragColor = vec4(col * (1.0 + heat * 0.85), alpha);
}
`,dv=`
uniform float uTime;
uniform float uProgress;
varying vec2 vUv;

void main() {
  vec2 p = (vUv - 0.5) * 2.0;
  float r = length(p);
  if (r > 1.0) discard;

  float expand = clamp(uProgress / 0.22, 0.0, 1.0);
  float reachMask = 1.0 - smoothstep(expand - 0.14, expand + 0.02, r);
  if (reachMask <= 0.005) discard;

  float ang = atan(p.y, p.x);
  float rays = pow(abs(sin(ang * 6.0 + 0.35 * sin(r * 10.0))), 6.0);
  float rays2 = pow(abs(cos(ang * 10.0 - 0.25 * r * 8.0)), 8.0) * 0.65;
  float crack = clamp(rays + rays2, 0.0, 1.0);

  float radialFade = (1.0 - smoothstep(0.4, 1.0, r)) * smoothstep(0.04, 0.16, r);
  float lifeFade = 1.0 - smoothstep(0.45, 0.96, uProgress);
  float a = crack * radialFade * reachMask * lifeFade;
  if (a <= 0.01) discard;

  vec3 col = mix(vec3(1.0, 0.34, 0.04), vec3(1.0, 0.96, 0.72), smoothstep(0.35, 0.9, crack));
  gl_FragColor = vec4(col * 1.85, clamp(a, 0.0, 1.0));
}
`,pv=`
uniform float uTime;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewDir;

void main() {
  float spiral = 0.5 + 0.5 * sin(vUv.x * 25.13 + vUv.y * 26.0 - uTime * 34.0);
  float tipHot = smoothstep(0.35, 0.96, vUv.y);
  float tailFade = smoothstep(0.0, 0.22, vUv.y);
  float ndotv = abs(dot(normalize(vNormal), normalize(vViewDir)));
  float core = smoothstep(0.12, 0.7, ndotv);

  vec3 crimson = vec3(1.0, 0.18, 0.04);
  vec3 orange = vec3(1.0, 0.52, 0.08);
  vec3 gold = vec3(1.0, 0.88, 0.38);
  vec3 whiteHot = vec3(1.0, 0.99, 0.94);

  vec3 col = mix(crimson, orange, smoothstep(0.1, 0.5, spiral));
  col = mix(col, gold, spiral * 0.55 + tipHot * 0.45);
  col = mix(col, whiteHot, smoothstep(0.42, 0.92, core * 0.65 + tipHot * 0.55));

  float alpha = tailFade * (0.52 + spiral * 0.48);
  gl_FragColor = vec4(col * 1.9, clamp(alpha, 0.0, 1.0));
}
`;class fv{scene;bowGroup;bowFlameMat;forgeFireball;forgeSpiralGroup;forgeStarFlare;bowArrowGroup;bowCoreOrb;bowHaloOuter;bowHaloInner;bowLight;bowVortexTimer=0;arrows=[];pillars=[];embers=[];emberPoolIdx=0;pillarSmokeGeo=new oi(1.18,1.32,1,32,16,!0);pillarCoreGeo=new oi(.44,.62,1,28,12,!0);pillarOuterGeo=new oi(.96,1.14,1,32,16,!0);domeGeo=new kt(1,28,18,0,Math.PI*2,0,Math.PI*.56);crownGeo=new kt(1,28,18);ringGeo=new It(.72,1,48);wilsonGeo=new Wi(1,.14,12,48);scorchGeo=new Je(1,1);arrowSheathGeo=new qt(1.85,22,18,1,!0);arrowCoreGeo=new oi(.18,.34,18.5,10);arrowBladeGeo=new qt(1.25,5.8,4);arrowFletchGeo=new Je(2.6,5.2);machConeGeo=new qt(3.4,4.6,22,1,!0);emberGeo=new _t(1,1,1);emberGoldMat;emberCrimsonMat;emberCharMat;tmpUp=new x(0,1,0);tmpZ=new x(0,0,1);constructor(e,t=!1){this.scene=e,this.pillarSmokeGeo.translate(0,.5,0),this.pillarCoreGeo.translate(0,.5,0),this.pillarOuterGeo.translate(0,.5,0),this.wilsonGeo.rotateX(Math.PI*.5),this.arrowSheathGeo.rotateX(Math.PI*.5),this.arrowCoreGeo.rotateX(Math.PI*.5),this.arrowBladeGeo.rotateX(Math.PI*.5),this.machConeGeo.rotateX(Math.PI*.5),this.emberGoldMat=new we({color:16769146,transparent:!0,opacity:.96,blending:ve,depthWrite:!1}),this.emberCrimsonMat=new we({color:16726798,transparent:!0,opacity:.96,blending:ve,depthWrite:!1}),this.emberCharMat=new Bt({color:2101261,emissive:new xe(16730640),emissiveIntensity:2.1,roughness:.55});const i=t?96:168;for(let f=0;f<i;f++){const y=f%3===0?this.emberGoldMat:f%3===1?this.emberCrimsonMat:this.emberCharMat,S=new W(this.emberGeo,y);S.visible=!1,e.add(S),this.embers.push({mesh:S,vel:new x,angVel:new x,age:0,life:1,baseScale:new x(1,1,1),swirlCenter:new x,swirlStrength:0,active:!1})}this.bowGroup=new Ye,this.bowGroup.visible=!1,this.bowFlameMat=new Ue({vertexShader:es,fragmentShader:cv,transparent:!0,depthWrite:!1,blending:ve,side:me,fog:!1,uniforms:{uTime:{value:0},uDraw:{value:0}}}),this.forgeFireball=new W(new kt(.92,24,18),this.bowFlameMat),this.forgeFireball.position.z=.25,this.forgeFireball.renderOrder=15,this.bowGroup.add(this.forgeFireball);const s=new W(new It(.55,1.52,32),new we({color:1705474,transparent:!0,opacity:.48,side:me,depthWrite:!1}));s.position.z=.05,s.renderOrder=13,this.bowGroup.add(s),this.forgeSpiralGroup=new Ye;for(let f=0;f<2;f++){const y=[],S=f*Math.PI;for(let w=0;w<=24;w++){const T=w/24,E=S+T*Math.PI*5.2,_=.42*(1-T*.65)+.08;y.push(new x(Math.cos(E)*_,Math.sin(E)*_,-1.8+T*4.4))}const M=new fr(y),A=new W(new Pa(M,32,.075,6,!1),this.bowFlameMat);A.renderOrder=16,this.forgeSpiralGroup.add(A)}this.bowGroup.add(this.forgeSpiralGroup),this.bowArrowGroup=new Ye;const n=new we({color:16777215,transparent:!0,opacity:.99,blending:ve,depthWrite:!1,fog:!1}),a=new we({color:16734738,transparent:!0,opacity:.78,blending:ve,depthWrite:!1,fog:!1}),r=new we({color:16774600,transparent:!0,opacity:.99,blending:ve,depthWrite:!1,fog:!1}),l=new we({color:16739864,transparent:!0,opacity:.92,blending:ve,depthWrite:!1,side:me,fog:!1}),c=new W(new oi(.068,.105,4.6,10).rotateX(Math.PI*.5),n),h=new W(new oi(.2,.3,4.8,12).rotateX(Math.PI*.5),a),u=new W(new qt(.3,1.55,4).rotateX(Math.PI*.5),r);u.position.z=2.68;const d=new W(new qt(.52,1.72,4).rotateX(Math.PI*.5),a);d.scale.set(1.3,.24,1),d.position.z=2.52;const p=new W(new qt(.52,1.72,4).rotateX(Math.PI*.5),a);p.scale.set(.24,1.3,1),p.position.z=2.52;for(let f=0;f<3;f++){const y=new W(new Je(.68,1.3),l),S=f*Math.PI*2/3;y.position.set(Math.cos(S)*.3,Math.sin(S)*.3,-1.78),y.rotation.set(Math.PI*.5,0,S+Math.PI*.5),y.renderOrder=15,this.bowArrowGroup.add(y)}this.bowCoreOrb=new W(new kt(.38,12,10),new we({color:16771220,transparent:!0,opacity:.92,blending:ve,depthWrite:!1})),this.bowCoreOrb.position.z=2.42,this.forgeStarFlare=new Ye,this.forgeStarFlare.position.z=2.65;const m=new we({color:16775388,transparent:!0,opacity:.94,blending:ve,depthWrite:!1,side:me}),v=new W(new Je(2.6,.14),m),g=new W(new Je(.14,2.6),m);v.renderOrder=18,g.renderOrder=18,this.forgeStarFlare.add(v,g),c.renderOrder=16,h.renderOrder=15,u.renderOrder=17,d.renderOrder=16,p.renderOrder=16,this.bowCoreOrb.renderOrder=17,this.bowArrowGroup.add(c,h,u,d,p,this.bowCoreOrb,this.forgeStarFlare),this.bowGroup.add(this.bowArrowGroup),this.bowHaloOuter=new W(new It(1.42,1.62,40),new we({color:16739864,transparent:!0,opacity:.72,blending:ve,depthWrite:!1,side:me})),this.bowHaloOuter.position.z=.2,this.bowHaloOuter.renderOrder=14,this.bowHaloInner=new W(new It(.86,1,6),new we({color:16770698,transparent:!0,opacity:.8,blending:ve,depthWrite:!1,side:me})),this.bowHaloInner.position.z=.25,this.bowHaloInner.renderOrder=14,this.bowGroup.add(this.bowHaloOuter,this.bowHaloInner),this.bowLight=new Yl(16743968,0,34),this.bowGroup.add(this.bowLight),e.add(this.bowGroup)}setBowDraw(e,t,i,s,n,a){if(this.bowGroup.visible=e,!e){this.bowLight.intensity=0;return}const r=i.clone().normalize(),l=new x().crossVectors(this.tmpUp,r);l.lengthSq()<1e-4&&l.set(1,0,0),l.normalize();const c=new x().crossVectors(r,l).normalize();this.bowGroup.position.copy(t);const h=new qe().makeBasis(l,c,r);this.bowGroup.quaternion.setFromRotationMatrix(h);const u=n?.48:1.35,d=.78+.28*Math.sin(s*Math.PI*.5);this.bowGroup.scale.setScalar(u*d),this.bowFlameMat.uniforms.uTime.value+=a,this.bowFlameMat.uniforms.uDraw.value=s;const p=1+Math.sin(performance.now()*.032)*.08,m=U.lerp(1.18,.42,U.smoothstep(s,.22,.95));this.forgeFireball.scale.setScalar(m*p),this.forgeFireball.rotation.y+=a*4.2,this.forgeFireball.rotation.x+=a*2.6,this.forgeSpiralGroup.rotation.z+=a*(5.5+s*12);const v=U.lerp(.25,1.15,s),g=U.lerp(1.35,.65,s);this.forgeSpiralGroup.scale.set(g,g,v);const f=s>.66?(Math.random()-.5)*.04:0,y=U.lerp(.22,1.18,U.smoothstep(s,.06,.88)),S=.72+s*.42,M=U.lerp(.35,-.35,s);this.bowArrowGroup.position.set(f,f,M),this.bowArrowGroup.scale.set(S,S,y),this.bowCoreOrb.scale.setScalar(.55+s*1.1+Math.sin(performance.now()*.04)*.12);const A=U.smoothstep(s,.45,1);if(this.forgeStarFlare.visible=A>.01,this.forgeStarFlare.scale.setScalar(.25+A*1.15),this.forgeStarFlare.rotation.z+=a*3.8,this.bowHaloOuter.rotation.z+=a*4.5,this.bowHaloInner.rotation.z-=a*6.4,this.bowHaloOuter.scale.setScalar(.55+s*.68),this.bowHaloInner.scale.setScalar(.52+s*.62),this.bowLight.intensity=3.5+s*7.2,this.bowVortexTimer-=a,this.bowVortexTimer<=0){this.bowVortexTimer=.018;const w=t.clone().addScaledVector(r,n?1.05:2.6);for(let T=0;T<3;T++){const E=this.embers[this.emberPoolIdx];this.emberPoolIdx=(this.emberPoolIdx+1)%this.embers.length;const _=(n?2.4:6.2)+Math.random()*3.8,b=Math.random()*Math.PI*2;E.mesh.position.copy(w).addScaledVector(l,Math.cos(b)*_).addScaledVector(c,Math.sin(b)*_*.85).addScaledVector(r,(Math.random()-.5)*2.5);const P=w.clone().sub(E.mesh.position).normalize();E.vel.copy(P).multiplyScalar(15+s*18),E.angVel.set(9,11,7);const F=n?.1+Math.random()*.12:.24+Math.random()*.28;E.baseScale.set(F,F,F*2.6),E.mesh.scale.copy(E.baseScale),E.mesh.visible=!0,E.age=0,E.life=.24+Math.random()*.14,E.swirlCenter.copy(w),E.swirlStrength=0,E.active=!0}}}launchArrow(e){const t=new Ye;t.position.copy(e.origin);const i=new we({color:16777215,transparent:!0,opacity:.99,blending:ve,depthWrite:!1,fog:!1}),s=new we({color:16770170,transparent:!0,opacity:.97,blending:ve,depthWrite:!1,fog:!1}),n=new we({color:16734738,transparent:!0,opacity:.92,blending:ve,depthWrite:!1,side:me,fog:!1}),a=new W(this.arrowCoreGeo,i);a.renderOrder=16,t.add(a);const r=new W(this.arrowBladeGeo,i);r.position.z=10.6,r.renderOrder=17;const l=new W(this.arrowBladeGeo,s);l.position.z=9.8,l.scale.set(1.85,.28,1.25),l.renderOrder=16;const c=new W(this.arrowBladeGeo,s);c.position.z=9.8,c.scale.set(.28,1.85,1.25),c.renderOrder=16,t.add(r,l,c);for(let v=0;v<3;v++){const g=new W(this.arrowFletchGeo,n),f=v*Math.PI*2/3;g.position.set(Math.cos(f)*1.15,Math.sin(f)*1.15,-7.8),g.rotation.set(Math.PI*.5,0,f+Math.PI*.5),g.renderOrder=15,t.add(g)}const h=new Ue({vertexShader:es,fragmentShader:pv,transparent:!0,depthWrite:!1,blending:ve,side:me,fog:!1,uniforms:{uTime:{value:0}}}),u=new W(this.arrowSheathGeo,h);u.position.z=1.4,u.renderOrder=15,t.add(u);const d=[];for(let v=0;v<3;v++){const g=new we({color:v===0?16773280:v===1?16743196:16723470,transparent:!0,opacity:.75-v*.16,blending:ve,depthWrite:!1,side:me,fog:!1}),f=new W(this.machConeGeo,g);f.position.z=5.2-v*5.2;const y=.75+v*.45;f.scale.set(y,y,1.25),f.renderOrder=15,t.add(f),d.push(f)}const p=e.direction.clone().normalize();t.quaternion.setFromUnitVectors(this.tmpZ,p);const m=1.08+e.dustStacks*.09;t.scale.setScalar(m),this.scene.add(t),this.arrows.push({group:t,pos:e.origin.clone(),vel:p.multiplyScalar(295),age:0,maxAge:9,dustStacks:e.dustStacks,sheathMat:h,cones:d,fletchMats:[i,s,n],emberTimer:0,homingTarget:e.homingTarget,onTickFlight:e.onTickFlight})}spawnThermobaricPillar(e){const t=1+e.dustStacks*.085,i=31*t,s=Math.max(315*t,e.point.y+230),n=new Ye,a=new x(e.point.x,.05,e.point.z);n.position.copy(a);const r=new Ue({vertexShader:es,fragmentShader:Tc,transparent:!0,depthWrite:!1,blending:Ft,side:me,fog:!1,uniforms:{uTime:{value:0},uProgress:{value:0}}}),l=new W(this.pillarSmokeGeo,r);l.scale.set(i*1.08,s*.96,i*1.08),l.renderOrder=14,n.add(l);const c=new Ue({vertexShader:es,fragmentShader:Ac,transparent:!0,depthWrite:!1,blending:ve,side:me,fog:!1,uniforms:{uTime:{value:0},uProgress:{value:0},uLayer:{value:0}}}),h=new W(this.pillarCoreGeo,c);h.scale.set(i,s,i),h.renderOrder=16,n.add(h);const u=new Ue({vertexShader:es,fragmentShader:Ac,transparent:!0,depthWrite:!1,blending:ve,side:me,fog:!1,uniforms:{uTime:{value:0},uProgress:{value:0},uLayer:{value:1}}}),d=new W(this.pillarOuterGeo,u);d.scale.set(i*1.04,s*.95,i*1.04),d.renderOrder=15,n.add(d);const p=new Ue({vertexShader:es,fragmentShader:hv,transparent:!0,depthWrite:!1,blending:ve,side:me,fog:!1,uniforms:{uTime:{value:0},uProgress:{value:0}}}),m=new Ue({vertexShader:es,fragmentShader:Tc,transparent:!0,depthWrite:!1,blending:Ft,side:me,fog:!1,uniforms:{uTime:{value:0},uProgress:{value:0}}}),v=new W(this.domeGeo,p);v.scale.set(i*2.4,i*1.8,i*2.4),v.renderOrder=16,n.add(v);const g=new W(this.crownGeo,m);g.position.y=s*.74,g.scale.set(i*2.95,i*1.32,i*2.95),g.renderOrder=14,n.add(g);const f=new W(this.crownGeo,p);f.position.y=s*.72,f.scale.set(i*2.65,i*1.15,i*2.65),f.renderOrder=15,n.add(f);const y=new Ue({vertexShader:Cc,fragmentShader:uv,transparent:!0,depthWrite:!1,blending:Ft,side:me,fog:!1,uniforms:{uTime:{value:0},uProgress:{value:0}}}),S=new W(this.scorchGeo,y);S.rotation.x=-Math.PI*.5,S.position.y=.25,S.scale.setScalar(i*5.2),S.renderOrder=12,n.add(S);const M=new Ue({vertexShader:Cc,fragmentShader:dv,transparent:!0,depthWrite:!1,blending:ve,side:me,fog:!1,uniforms:{uTime:{value:0},uProgress:{value:0}}}),A=new W(this.scorchGeo,M);A.rotation.x=-Math.PI*.5,A.position.y=.42,A.scale.setScalar(i*6.8),A.renderOrder=15,n.add(A);const w=new Ye;for(let D=0;D<4;D++){const L=[],V=D*Math.PI*2/4;for(let z=0;z<=20;z++){const ee=z/20,de=V+ee*Math.PI*5,Se=i*(1.15+.42*Math.sin(ee*Math.PI));L.push(new x(Math.cos(de)*Se,ee*s*.88,Math.sin(de)*Se))}const H=new fr(L),Y=new W(new Pa(H,38,1.75*t,6,!1),new we({color:D%2===0?16771717:16728590,transparent:!0,opacity:.82,blending:ve,depthWrite:!1,fog:!1}));Y.renderOrder=16,w.add(Y)}n.add(w);const T=[],E=[{y:s*.24,maxScale:i*3.1,col:16771276},{y:s*.52,maxScale:i*3.6,col:16762516}];for(const D of E){const L=new we({color:D.col,transparent:!0,opacity:.54,blending:Ft,depthWrite:!1,fog:!1}),V=new W(this.wilsonGeo,L);V.position.y=D.y,V.scale.setScalar(i*.6),V.renderOrder=15,n.add(V),T.push({mesh:V,mat:L,baseY:D.y,maxScale:D.maxScale})}const _=[],b=[{col:16777215,delay:0,maxScale:i*4.8,dur:.8,y:1.6},{col:16765544,delay:.07,maxScale:i*5.8,dur:1.1,y:4.5},{col:16736788,delay:.14,maxScale:i*6.4,dur:1.35,y:8.5},{col:16720396,delay:.22,maxScale:i*4.6,dur:1.45,y:s*.4}];for(const D of b){const L=new we({color:D.col,transparent:!0,opacity:0,blending:ve,depthWrite:!1,side:me}),V=new W(this.ringGeo,L);V.rotation.x=-Math.PI*.5,V.position.y=D.y,V.scale.setScalar(3),V.renderOrder=16,n.add(V),_.push({mesh:V,mat:L,delay:D.delay,maxScale:D.maxScale,duration:D.dur})}const P=new Yl(16741400,16*t,i*10,1.3);P.position.y=32,n.add(P),this.scene.add(n);const F=72;for(let D=0;D<F;D++){const L=this.embers[this.emberPoolIdx];this.emberPoolIdx=(this.emberPoolIdx+1)%this.embers.length;const V=Math.random()*Math.PI*2,H=Math.random()*i*1.65;L.mesh.position.set(a.x+Math.cos(V)*H,a.y+1.5+Math.random()*18,a.z+Math.sin(V)*H);const Y=14+Math.random()*44;L.vel.set(Math.cos(V)*Y,42+Math.random()*92,Math.sin(V)*Y),L.angVel.set((Math.random()-.5)*12,(Math.random()-.5)*12,(Math.random()-.5)*12);const z=.85+Math.random()*2.4;L.baseScale.set(z,z*(.8+Math.random()*.9),z),L.mesh.scale.copy(L.baseScale),L.mesh.visible=!0,L.age=0,L.life=1.8+Math.random()*1.5,L.swirlCenter.copy(a),L.swirlStrength=28+Math.random()*22,L.active=!0}this.pillars.push({group:n,origin:a,smokeMat:r,coreMat:c,outerMat:u,domeMat:p,crownSmokeMat:m,scorchMat:y,fissureMat:M,rings:_,wilsonRings:T,helixGroup:w,pointLight:P,age:0,duration:3.35,radius:i,height:s,dustStacks:e.dustStacks,burnTimer:.35,onBurnTick:e.onBurnTick})}update(e){for(let t=this.arrows.length-1;t>=0;t--){const i=this.arrows[t];if(i.age+=e,i.sheathMat.uniforms.uTime.value+=e,i.homingTarget){const r=i.homingTarget();if(r){const l=r.clone().sub(i.pos);if(l.lengthSq()>4){const c=i.vel.length(),h=i.vel.clone().divideScalar(c),u=l.normalize();h.dot(u)>.35&&(h.lerp(u,1-Math.exp(-3.6*e)).normalize(),i.vel.copy(h).multiplyScalar(c))}}}const s=i.pos.clone();i.pos.addScaledVector(i.vel,e),i.group.position.copy(i.pos);const n=i.vel.clone().normalize();if(i.group.quaternion.setFromUnitVectors(this.tmpZ,n),i.group.rotateZ(i.age*14),i.emberTimer-=e,i.emberTimer<=0){i.emberTimer=.012;for(let r=0;r<2;r++){const l=this.embers[this.emberPoolIdx];this.emberPoolIdx=(this.emberPoolIdx+1)%this.embers.length,l.mesh.position.copy(i.pos).addScaledVector(n,-4).add(new x((Math.random()-.5)*3.2,(Math.random()-.5)*3.2,(Math.random()-.5)*3.2)),l.vel.copy(n).multiplyScalar(-22).add(new x((Math.random()-.5)*16,Math.random()*9,(Math.random()-.5)*16)),l.angVel.set(9,9,9);const c=.5+Math.random()*.8;l.baseScale.set(c,c,c),l.mesh.scale.copy(l.baseScale),l.mesh.visible=!0,l.age=0,l.life=.42+Math.random()*.28,l.swirlStrength=0,l.active=!0}}if(i.onTickFlight(i.pos,s,i.dustStacks)||i.age>=i.maxAge){this.scene.remove(i.group),i.sheathMat.dispose();for(const r of i.cones)r.material.dispose();for(const r of i.fletchMats)r.dispose();this.arrows.splice(t,1)}}for(let t=this.pillars.length-1;t>=0;t--){const i=this.pillars[t];i.age+=e;const s=U.clamp(i.age/i.duration,0,1);i.smokeMat.uniforms.uTime.value+=e,i.smokeMat.uniforms.uProgress.value=s,i.coreMat.uniforms.uTime.value+=e,i.coreMat.uniforms.uProgress.value=s,i.outerMat.uniforms.uTime.value+=e,i.outerMat.uniforms.uProgress.value=s,i.domeMat.uniforms.uTime.value+=e,i.domeMat.uniforms.uProgress.value=s,i.crownSmokeMat.uniforms.uTime.value+=e,i.crownSmokeMat.uniforms.uProgress.value=s,i.scorchMat.uniforms.uTime.value+=e,i.scorchMat.uniforms.uProgress.value=s,i.fissureMat.uniforms.uTime.value+=e,i.fissureMat.uniforms.uProgress.value=s,i.helixGroup.rotation.y+=e*4.8;const n=1-U.smoothstep(s,.45,.95);i.helixGroup.scale.set(1+s*.34,Math.min(1,s/.14),1+s*.34);for(const a of i.helixGroup.children){const r=a.material;r.opacity=.78*n}for(const a of i.wilsonRings){const r=U.clamp((i.age-.06)/1.85,0,1),l=1-Math.pow(1-r,3);a.mesh.scale.setScalar(U.lerp(i.radius*.8,a.maxScale,l)),a.mesh.position.y=a.baseY+r*22,a.mat.opacity=(1-r)*.58}for(const a of i.rings){const r=i.age-a.delay;if(r<=0){a.mat.opacity=0;continue}const l=U.clamp(r/a.duration,0,1),c=1-Math.pow(1-l,3);a.mesh.scale.setScalar(U.lerp(5,a.maxScale,c)),a.mat.opacity=(1-l)*.94}if(i.pointLight.intensity=16*(1+i.dustStacks*.12)*Math.max(0,1-s*1.1),i.onBurnTick&&s<.74&&(i.burnTimer-=e,i.burnTimer<=0&&(i.burnTimer=.36,i.onBurnTick(i.origin,i.radius*1.6,i.height))),i.age>=i.duration){this.scene.remove(i.group),i.smokeMat.dispose(),i.coreMat.dispose(),i.outerMat.dispose(),i.domeMat.dispose(),i.crownSmokeMat.dispose(),i.scorchMat.dispose(),i.fissureMat.dispose();for(const a of i.rings)a.mat.dispose();for(const a of i.wilsonRings)a.mat.dispose();for(const a of i.helixGroup.children){const r=a;r.geometry.dispose(),r.material.dispose()}this.pillars.splice(t,1)}}for(let t=0;t<this.embers.length;t++){const i=this.embers[t];if(!i.active)continue;if(i.age+=e,i.age>=i.life){i.active=!1,i.mesh.visible=!1;continue}if(i.swirlStrength>0){const n=i.mesh.position.x-i.swirlCenter.x,a=i.mesh.position.z-i.swirlCenter.z,r=Math.max(2,Math.hypot(n,a)),l=-a/r,c=n/r;i.vel.x+=l*i.swirlStrength*e,i.vel.z+=c*i.swirlStrength*e,i.vel.y-=16*e}i.mesh.position.addScaledVector(i.vel,e),i.mesh.rotation.x+=i.angVel.x*e,i.mesh.rotation.y+=i.angVel.y*e,i.mesh.rotation.z+=i.angVel.z*e;const s=1-i.age/i.life;s<.35&&i.mesh.scale.copy(i.baseScale).multiplyScalar(Math.max(.01,s/.35))}}reset(){this.bowGroup.visible=!1,this.bowLight.intensity=0;for(const e of this.arrows){this.scene.remove(e.group),e.sheathMat.dispose();for(const t of e.cones)t.material.dispose();for(const t of e.fletchMats)t.dispose()}this.arrows=[];for(const e of this.pillars){this.scene.remove(e.group),e.smokeMat.dispose(),e.coreMat.dispose(),e.outerMat.dispose(),e.domeMat.dispose(),e.crownSmokeMat.dispose(),e.scorchMat.dispose(),e.fissureMat.dispose();for(const t of e.rings)t.mat.dispose();for(const t of e.wilsonRings)t.mat.dispose();for(const t of e.helixGroup.children){const i=t;i.geometry.dispose(),i.material.dispose()}}this.pillars=[];for(const e of this.embers)e.active=!1,e.mesh.visible=!1}}const ca=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Ec=`
  uniform float uTime;
  uniform float uLife;
  uniform float uPass;
  varying vec2 vUv;

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  float noise2(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash12(i);
    float b = hash12(i + vec2(1.0, 0.0));
    float c = hash12(i + vec2(0.0, 1.0));
    float d = hash12(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise2(p);
      p = p * 2.25 + vec2(4.1, 2.3);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    // vUv.x = across blade width (0..1, center = 0.5), vUv.y = trailing back (0) -> leading razor tip (1)
    float xDist = abs(vUv.x - 0.5) * 2.0; // 0 at center, 1 at outer horns
    // Sweeping anime scythe crescent: sharply bowed forward at center, razor-tapered horns at sides!
    float archLead = 1.0 - pow(xDist, 1.75) * 0.44;

    float behind = archLead - vUv.y;
    if (behind < 0.0) discard;

    float turb = fbm(vec2(vUv.x * 24.0, vUv.y * 12.0 - uTime * 22.0));
    float crack = fbm(vec2(vUv.x * 64.0 + turb * 1.8, vUv.y * 28.0 - uTime * 34.0));
    // Sumi-e ink-brush longitudinal slash streaks trailing behind the blade
    float brush = noise2(vec2(vUv.x * 96.0, vUv.y * 3.2 - uTime * 18.0));
    float fineStreak = noise2(vec2(vUv.x * 160.0, vUv.y * 5.0 - uTime * 26.0));

    float tailLen = (0.86 * (1.0 - xDist * 0.52)) + (turb - 0.5) * 0.18 + (brush - 0.5) * 0.14;
    float xFade = 1.0 - smoothstep(0.84, 1.0, xDist);
    float body = (1.0 - smoothstep(tailLen * 0.28, tailLen, behind)) * xFade;
    float streakTail = smoothstep(0.42, 0.85, brush * 0.65 + fineStreak * 0.35) *
                       (1.0 - smoothstep(tailLen * 0.18, tailLen * 1.12, behind)) * xFade;

    float razor = (1.0 - smoothstep(0.0, 0.036 + turb * 0.016, behind)) * xFade;
    float hotLip = (1.0 - smoothstep(0.015, 0.11, behind)) * xFade;
    float centerStar = (1.0 - smoothstep(0.0, 0.18, xDist)) * (1.0 - smoothstep(0.0, 0.14, behind));
    float lifeFade = smoothstep(0.0, 0.20, uLife);

    if (uPass < 0.5) {
      float alpha = clamp(max(body * 0.98, streakTail * 0.85), 0.0, 1.0) * lifeFade;
      if (alpha < 0.02) discard;

      float vein = smoothstep(0.55, 0.80, crack) * smoothstep(0.015, 0.12, behind);
      float tailFrac = clamp(behind / max(0.08, tailLen), 0.0, 1.0);
      float outerSmoke = smoothstep(0.55, 0.95, tailFrac);

      vec3 pitchVoid = vec3(0.005, 0.002, 0.010);
      vec3 darkWine  = vec3(0.28, 0.008, 0.06);
      vec3 bloodCrim = vec3(1.0, 0.04, 0.16);
      vec3 iceWhite  = vec3(1.0, 0.97, 0.99);

      vec3 col = mix(pitchVoid, darkWine, outerSmoke * 0.7);
      col = mix(col, bloodCrim, vein * 0.96 + hotLip * 0.45);
      col = mix(col, iceWhite, clamp(razor * 1.05 + centerStar * 0.85, 0.0, 1.0));
      gl_FragColor = vec4(col, alpha);
    } else {
      float lightning = smoothstep(0.60, 0.84, crack) * max(body, streakTail);
      float energy = clamp(razor * 2.1 + hotLip * 0.75 + lightning * 1.1 + centerStar * 1.4, 0.0, 2.2) * lifeFade;
      if (energy < 0.02) discard;

      vec3 cursedRed = vec3(1.0, 0.06, 0.20);
      vec3 whiteHot  = vec3(1.0, 0.99, 1.0);
      vec3 col = mix(cursedRed, whiteHot, clamp(razor * 1.35 + centerStar * 0.9, 0.0, 1.0));
      gl_FragColor = vec4(col * 2.0, clamp(energy, 0.0, 1.0));
    }
  }
`,mv=`
  uniform float uTime;
  uniform float uLife; // 1 -> 0
  varying vec2 vUv;

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  float noise2(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash12(i);
    float b = hash12(i + vec2(1.0, 0.0));
    float c = hash12(i + vec2(0.0, 1.0));
    float d = hash12(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise2(p);
      p = p * 2.15 + vec2(2.7, 5.1);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    float endTaper = smoothstep(0.0, 0.10, vUv.x) * (1.0 - smoothstep(0.90, 1.0, vUv.x));
    float centerSwell = 0.38 + 0.62 * pow(1.0 - abs(vUv.x - 0.5) * 2.0, 0.6);

    // Sharp crystalline glass-tear zig-zag profile
    float jag1 = (noise2(vec2(vUv.x * 24.0, uTime * 1.1)) - 0.5) * 0.12;
    float jag2 = (noise2(vec2(vUv.x * 84.0, uTime * 6.5)) - 0.5) * 0.042;
    float bolt = fbm(vec2(vUv.x * 74.0 - uTime * 8.0, vUv.y * 18.0));
    float nebula = fbm(vec2(vUv.x * 28.0 + uTime * 1.6, vUv.y * 10.0 - uTime * 2.4));
    float stars = noise2(vec2(vUv.x * 220.0, vUv.y * 64.0));

    float openPulse = pow(clamp(uLife, 0.0, 1.0), 0.50);
    float openHalf = (0.016 + 0.34 * openPulse) * endTaper * centerSwell;
    float d = abs(vUv.y - 0.5 + (jag1 + jag2) * openHalf * 1.6);

    float voidCore  = 1.0 - smoothstep(openHalf * 0.44, openHalf * 0.72, d);
    float whiteEdge = (1.0 - smoothstep(openHalf * 0.62, openHalf * 0.90, d)) * (1.0 - voidCore * 0.92);
    float bloodRim  = (1.0 - smoothstep(openHalf * 0.76, openHalf * 1.72, d)) * (1.0 - voidCore * 0.94);
    float dreadHalo = (1.0 - smoothstep(openHalf * 1.12, openHalf * 2.80, d)) * 0.58;

    // Sharp branching glass-shatter cracks shooting off both lips of the sky rift
    float glassFacet = abs(fract(vUv.x * 38.0 + (vUv.y - 0.5) * 9.0) - 0.5);
    float glassCrack = (1.0 - smoothstep(0.02, 0.08, glassFacet)) *
                       smoothstep(0.52, 0.84, bolt) *
                       (1.0 - smoothstep(openHalf * 0.55, openHalf * 2.9, d)) *
                       smoothstep(0.15, 0.85, uLife);

    float alpha = clamp(voidCore * 0.99 + whiteEdge * 0.97 + bloodRim * 0.90 + dreadHalo + glassCrack * 0.95, 0.0, 1.0);
    alpha *= smoothstep(0.0, 0.12, uLife) * endTaper;
    if (alpha < 0.02) discard;

    // Deep pitch-black cosmic void inside with swirling blood nebula & pinpoint cold stars
    float vein = smoothstep(0.58, 0.84, nebula) * voidCore;
    float starPt = smoothstep(0.88, 0.97, stars) * voidCore;
    vec3 abyssCol = vec3(0.004, 0.002, 0.010)
      + vec3(0.72, 0.02, 0.14) * vein * 0.92
      + vec3(0.32, 0.04, 0.58) * smoothstep(0.70, 0.92, bolt) * voidCore * 0.55
      + vec3(1.0, 0.95, 0.98) * starPt * 1.1;

    vec3 crimsonAura = mix(vec3(0.48, 0.01, 0.06), vec3(1.0, 0.10, 0.22), smoothstep(0.30, 0.84, bolt));
    vec3 col = mix(vec3(0.02, 0.004, 0.014), crimsonAura, clamp(bloodRim * 1.3 + glassCrack * 0.8, 0.0, 1.0));
    col = mix(col, vec3(1.0, 0.98, 0.99), clamp(whiteEdge * 1.5 + glassCrack * 0.65, 0.0, 1.0));
    col = mix(col, abyssCol, voidCore);

    gl_FragColor = vec4(col, alpha);
  }
`,gv=`
  uniform float uTime;
  uniform float uAge;
  uniform float uSeed;
  uniform float uRevealMode; // 0 = center-outward (transverse hit), 1 = start-to-end (diagonal ray-sweep)
  varying vec2 vUv;

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  float noise2(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash12(i);
    float b = hash12(i + vec2(1.0, 0.0));
    float c = hash12(i + vec2(0.0, 1.0));
    float d = hash12(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise2(p);
      p = p * 2.15 + vec2(3.1, 1.7);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    float fromCenterX = abs(vUv.x - 0.5) * 2.0;
    float capMask = uRevealMode < 0.5
      ? (1.0 - smoothstep(0.90, 1.0, fromCenterX))
      : (smoothstep(0.0, 0.02, vUv.x) * (1.0 - smoothstep(0.94, 1.0, vUv.x)));

    float revealCoord = uRevealMode < 0.5 ? fromCenterX : vUv.x;
    float revealFront = clamp(uAge * 2.4, 0.0, 1.08);
    float revealMask  = 1.0 - smoothstep(revealFront - 0.06, revealFront + 0.02, revealCoord);
    if (revealMask < 0.01) discard;

    // Jagged tectonic canyon wall & branching cracks along the entire scar
    float jag1   = (noise2(vec2(vUv.x * 84.0 + uSeed, 1.9)) - 0.5) * 0.13;
    float jag2   = (noise2(vec2(vUv.x * 260.0 - uSeed, 5.3)) - 0.5) * 0.045;
    float crag   = fbm(vec2(vUv.x * 140.0 + uSeed, vUv.y * 12.0));
    float sideCracks = fbm(vec2(vUv.x * 210.0 - uSeed, vUv.y * 24.0));

    float d = abs(vUv.y - 0.5 + jag1 + jag2);

    // Deep pitch-black canyon abyss core + shattered rock lip + wide charred scorch apron
    float chasmCore  = 1.0 - smoothstep(0.055, 0.145 + crag * 0.04, d);
    float innerFloor = 1.0 - smoothstep(0.012, 0.068, d);
    float rockRim    = (1.0 - smoothstep(0.12, 0.24, d)) * (1.0 - chasmCore * 0.85);
    float scorchBand = (1.0 - smoothstep(0.18, 0.48, d)) * (0.52 + 0.48 * crag);
    float branchCrack = smoothstep(0.68, 0.88, sideCracks) * (1.0 - smoothstep(0.10, 0.44, d));

    float alpha = clamp(chasmCore * 0.99 + rockRim * 0.92 + scorchBand * 0.72 + branchCrack * 0.85, 0.0, 1.0);
    alpha *= capMask * revealMask;
    if (alpha < 0.02) discard;

    // Cooling curve: fierce white-crimson molten heat at uAge=0 -> cools over 6.5s to permanent smoldering dark chasm!
    float heat = exp(-uAge * 0.34);
    float emberPulse = 0.65 + 0.35 * sin(uTime * 2.8 + vUv.x * 65.0 + uSeed);
    float permanentEmber = (0.28 + 0.72 * heat) * emberPulse;

    vec3 deepAbyss   = vec3(0.008, 0.004, 0.012);
    vec3 charredRock = vec3(0.065, 0.055, 0.072);
    vec3 rimHighlight = vec3(0.18, 0.14, 0.16);
    vec3 darkCrimson = vec3(0.75, 0.05, 0.12);
    vec3 moltenRed   = vec3(1.0, 0.18, 0.22);
    vec3 whiteHot    = vec3(1.0, 0.94, 0.95);

    vec3 col = mix(charredRock, rimHighlight, rockRim * 0.65);
    col = mix(col, deepAbyss, chasmCore);
    // Glowing fractures along the rim & side cracks while fresh, fading into dark charcoal fissures
    col = mix(col, darkCrimson, branchCrack * (0.22 + heat * 0.78));
    // Abyssal inner trench ember seam (stays subtly smoldering forever!)
    vec3 seamCol = mix(darkCrimson * 0.85, moltenRed * 1.45, heat);
    col = mix(col, seamCol, innerFloor * permanentEmber);
    col = mix(col, whiteHot, smoothstep(0.55, 0.95, innerFloor) * heat * 0.95);

    gl_FragColor = vec4(col, alpha);
  }
`;function bo(o,e,t,i,s,n){const a=o.clone().normalize(),r=e.clone().normalize(),l=new x().crossVectors(r,a);l.lengthSq()<1e-5?l.set(1,0,0):l.normalize();const c=new x().crossVectors(a,l).normalize();t.makeBasis(l,c,a),i.setFromRotationMatrix(t),s?.copy(l),n?.copy(c)}class vv{scene;isMobile;chantGroup;darkAuraDisc;outerSealRing;midSealRing;innerRuneRing;sealTicks;meteorA;meteorB;cutLineDark;cutLineCrimson;cutLineWhite;cursedLightning;lightningPosAttr;blackLightning;blackLightningPosAttr;chantTime=0;activeSlashes=[];activeRifts=[];sonicRings=[];persistentGroundScars=[];maxPersistentScars=16;elapsedTime=0;tmpMat=new qe;tmpQuat=new vt;sharedShardGeo;sharedRidgeGeo;sharedShockRingGeo;constructor(e,t=!1){this.scene=e,this.isMobile=t;const i=new Float32Array([0,1.75,0,-.8,-1,.18,.9,-.72,-.18]);this.sharedShardGeo=new it,this.sharedShardGeo.setAttribute("position",new gt(i,3)),this.sharedShardGeo.computeVertexNormals(),this.sharedRidgeGeo=new qt(2.6,4.4,5),this.sharedRidgeGeo.scale(1.8,.65,1),this.sharedShockRingGeo=new It(48,62,48),this.sharedShockRingGeo.scale(2.8,.58,1),this.chantGroup=new Ye,this.chantGroup.visible=!1,this.darkAuraDisc=new W(new Wr(1.45,36),new we({color:327944,transparent:!0,opacity:.68,side:me,depthWrite:!1})),this.darkAuraDisc.position.z=-.08,this.chantGroup.add(this.darkAuraDisc),this.outerSealRing=new W(new It(1.75,2.08,56),new we({color:393736,transparent:!0,opacity:.95,side:me,depthWrite:!1})),this.chantGroup.add(this.outerSealRing),this.midSealRing=new W(new It(1.22,1.38,48),new we({color:15076392,transparent:!0,opacity:.96,side:me,depthWrite:!1})),this.chantGroup.add(this.midSealRing),this.innerRuneRing=new W(new It(.72,.8,36),new we({color:16777215,transparent:!0,opacity:.98,side:me,depthWrite:!1})),this.chantGroup.add(this.innerRuneRing);const s=[];for(let d=0;d<32;d++){const p=d/32*Math.PI*2,m=d%4===0?.95:1.42,v=d%4===0?2.38:1.98;s.push(Math.cos(p)*m,Math.sin(p)*m,0,Math.cos(p)*v,Math.sin(p)*v,0)}const n=new it;n.setAttribute("position",new tt(s,3)),this.sealTicks=new Oi(n,new ri({color:16716852,transparent:!0,opacity:.94})),this.chantGroup.add(this.sealTicks);const a=d=>{const p=new Ye,m=new W(new kt(.28,16,12),new we({color:262407})),v=new W(new kt(.44,16,12),new we({color:d,transparent:!0,opacity:.88,blending:ve,depthWrite:!1})),g=new W(new It(.38,.72,24),new we({color:16777215,transparent:!0,opacity:.95,side:me,blending:ve,depthWrite:!1}));return p.add(m,v,g),p};this.meteorA=a(16715822),this.meteorB=a(12064840),this.chantGroup.add(this.meteorA,this.meteorB),this.cutLineDark=new W(new Je(58,.28),new we({color:327944,transparent:!0,opacity:.96,side:me,depthWrite:!1})),this.cutLineCrimson=new W(new Je(56,.16),new we({color:16715822,transparent:!0,opacity:.94,side:me,blending:ve,depthWrite:!1})),this.cutLineCrimson.position.z=.02,this.cutLineWhite=new W(new Je(54,.055),new we({color:16777215,transparent:!0,opacity:.99,side:me,blending:ve,depthWrite:!1})),this.cutLineWhite.position.z=.04,this.chantGroup.add(this.cutLineDark,this.cutLineCrimson,this.cutLineWhite);const r=36,l=new Float32Array(r*2*3),c=new it;this.lightningPosAttr=new gt(l,3),c.setAttribute("position",this.lightningPosAttr),this.cursedLightning=new Oi(c,new ri({color:16716338,transparent:!0,opacity:.96}));const h=new Float32Array(r*2*3),u=new it;this.blackLightningPosAttr=new gt(h,3),u.setAttribute("position",this.blackLightningPosAttr),this.blackLightning=new Oi(u,new ri({color:327944,transparent:!0,opacity:.96})),this.chantGroup.add(this.blackLightning,this.cursedLightning),this.scene.add(this.chantGroup)}setChantState(e,t,i,s,n,a,r){if(this.chantGroup.visible=e,!e)return;this.chantTime+=r;const l=U.clamp(n,0,1);bo(i,s,this.tmpMat,this.tmpQuat),this.chantGroup.position.copy(t),this.chantGroup.quaternion.copy(this.tmpQuat);const c=a?.56:1.15,h=U.smoothstep(l,0,.12),u=l>.88?1-(l-.88)/.12*.35:1;this.chantGroup.scale.setScalar(c*(.42+.58*h)*u),this.darkAuraDisc.material.opacity=.35+l*.52;const d=2.2+l*11;this.outerSealRing.rotation.z+=r*d,this.midSealRing.rotation.z-=r*d*1.6,this.innerRuneRing.rotation.z+=r*d*2.4,this.sealTicks.rotation.z=this.outerSealRing.rotation.z*.7;const p=U.smoothstep(l,.2,.55);if(this.cutLineDark.visible=p>.01,this.cutLineCrimson.visible=p>.01,this.cutLineWhite.visible=p>.01,p>.01){const g=l>.72?U.lerp(1.4,.45,(l-.72)/.28):1+l*.5,f=1+Math.sin(this.chantTime*56)*.16;this.cutLineDark.scale.set(p,g*f*1.35,1),this.cutLineCrimson.scale.set(p,g*f*1.15,1),this.cutLineWhite.scale.set(p,g*f,1)}const m=l>=.44;if(this.meteorA.visible=m,this.meteorB.visible=m,m){const g=U.clamp((l-.44)/.56,0,1),f=U.lerp(5.2,.08,g*g),y=Math.sin(g*Math.PI*5)*(1-g)*.65,S=U.lerp(-.2,.55,g);this.meteorA.position.set(-f,y,S),this.meteorB.position.set(f,-y,S);const M=.8+g*1.15;this.meteorA.scale.setScalar(M),this.meteorB.scale.setScalar(M)}const v=(g,f)=>{const y=g.array,S=y.length/6,M=1.8+l*8.5;for(let A=0;A<S;A++){const w=(Math.random()-.5)*2*M,T=w+(Math.random()-.5)*2.8,E=(Math.random()-.5)*(f+(1-l)*1.6),_=(Math.random()-.5)*(f*.8+(1-l)*1.2),b=(Math.random()-.5)*.5,P=b+(Math.random()-.5)*.65;y[A*6+0]=w,y[A*6+1]=E,y[A*6+2]=b,y[A*6+3]=T,y[A*6+4]=_,y[A*6+5]=P}g.needsUpdate=!0};v(this.lightningPosAttr,.55),v(this.blackLightningPosAttr,.72)}spawnWorldCuttingSlash(e,t,i,s=[],n){const a=t.clone().normalize(),r=new x,l=new x;bo(a,i,this.tmpMat,this.tmpQuat,r,l);const c=new Ye;c.position.copy(e).addScaledVector(a,12),c.quaternion.copy(this.tmpQuat);const h=new Je(460,210,1,1);h.rotateX(Math.PI*.5);const u=new Ue({uniforms:{uTime:{value:0},uLife:{value:1},uPass:{value:0}},vertexShader:ca,fragmentShader:Ec,transparent:!0,depthWrite:!1,side:me,fog:!1}),d=new Ue({uniforms:{uTime:{value:0},uLife:{value:1},uPass:{value:1}},vertexShader:ca,fragmentShader:Ec,transparent:!0,depthWrite:!1,blending:ve,side:me,fog:!1}),p=new W(h,u),m=new W(h,u);m.rotation.x=.075;const v=new W(h,u);v.rotation.x=-.075;const g=new W(h,d);g.position.y=.35;const f=new W(h,d);f.position.y=-.35;const y=new Je(440,22),S=new we({color:16772850,transparent:!0,opacity:.86,side:me,blending:ve,depthWrite:!1,fog:!1}),M=S.clone(),A=new W(y,S);A.position.set(0,6,48);const w=new W(y,M);w.position.set(0,-6,48);const T=this.isMobile?22:42,E=new Float32Array(T*2*3),_=new it,b=new gt(E,3);_.setAttribute("position",b);const P=new Oi(_,new ri({color:16717368,transparent:!0,opacity:.98,fog:!1}));c.add(p,m,v,g,f,A,w,P),this.scene.add(c),this.activeSlashes.push({group:c,voidMat:u,edgeMat:d,shockTop:A,shockBot:w,bladeLightning:P,bladeLightningAttr:b,origin:e.clone(),direction:a,rightAxis:r.clone(),planeNormal:l.clone(),speed:2150,maxDist:2550,traveled:0,nextRingDist:140,age:0,maxAge:1.28,active:!0});const F=a.y<-.012&&e.y>.2,D=F?-e.y/a.y:1/0,L=F&&D<320?Math.max(14,D):260;this.spawnSingleAbyssalRift(e,a,r,l,s,n??null,L),this.spawnPersistentGroundChasm(e,a,r,l,D)}spawnSonicCleaveRing(e,t,i){const s=new we({color:16720452,transparent:!0,opacity:.78,side:me,blending:ve,depthWrite:!1,fog:!1}),n=new W(this.sharedShockRingGeo,s);n.position.copy(e),n.quaternion.copy(t),n.scale.setScalar(i),this.scene.add(n),this.sonicRings.push({mesh:n,age:0,maxAge:.42})}spawnSingleAbyssalRift(e,t,i,s,n,a,r){const l=new Ye,c=e.clone().addScaledVector(t,r),h=U.clamp(r/240,.35,1.25),u=1080*h,d=56*h,p=new Ue({uniforms:{uTime:{value:0},uLife:{value:1}},vertexShader:ca,fragmentShader:mv,transparent:!0,depthWrite:!1,side:me,fog:!1}),m=new Ye;m.position.copy(c),bo(t,s,this.tmpMat,this.tmpQuat),m.quaternion.copy(this.tmpQuat);const v=new W(new Je(u,d),p);m.add(v),l.add(m);let g=null;if(a){g=p.clone();const L=new Ye;L.position.copy(a),L.quaternion.copy(this.tmpQuat);const V=new W(new Je(78,12.5),g);L.add(V),l.add(L)}const f=this.isMobile?28:54,y=L=>{const V=new Float32Array(f*2*3),H=new it,Y=new gt(V,3);return H.setAttribute("position",Y),{segs:new Oi(H,new ri({color:L,transparent:!0,opacity:.96,fog:!1})),attr:Y}},S=y(16716852),M=y(327944);l.add(M.segs,S.segs);const A=this.isMobile?38:76,w=[];for(let L=0;L<A;L++){const V=L%3===0,H=L%6===0,Y=new we({color:H?16777215:V?16715822:328201,transparent:!0,opacity:.96,side:me,fog:!1}),z=new W(this.sharedShardGeo,Y),ee=40+Math.random()*480,de=(Math.random()-.5)*(ee*1.4+90),Se=e.clone().addScaledVector(t,ee).addScaledVector(i,de).addScaledVector(s,(Math.random()-.5)*6);Se.y=Math.max(1.5,Se.y),z.position.copy(Se),z.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI);const De=1.6+Math.random()*4.6;z.scale.set(De,De*(1.25+Math.random()*.95),De);const He=Math.random()<.5?-1:1,J=s.clone().multiplyScalar(He*(18+Math.random()*48)).addScaledVector(i,(Math.random()-.5)*24).addScaledVector(t,12+Math.random()*34),se=new x((Math.random()-.5)*11,(Math.random()-.5)*11,(Math.random()-.5)*11);l.add(z),w.push({mesh:z,vel:J,rotVel:se})}const T=this.isMobile?120:240,E=new Float32Array(T*3),_=new Float32Array(T*3),b=new Float32Array(T*3);for(let L=0;L<T;L++){let V;if(n.length>0&&L<T*.36)V=n[L%n.length].clone().addScaledVector(i,(Math.random()-.5)*58);else{const ee=30+Math.random()*920,de=(Math.random()-.5)*(ee*.9+90);V=e.clone().addScaledVector(t,ee).addScaledVector(i,de).addScaledVector(s,(Math.random()-.5)*8)}E[L*3+0]=V.x,E[L*3+1]=Math.max(.8,V.y),E[L*3+2]=V.z;const H=Math.random()<.5?-1:1,Y=s.clone().multiplyScalar(H*(12+Math.random()*36)).addScaledVector(i,(Math.random()-.5)*24);Y.y+=2+Math.random()*14,_[L*3+0]=Y.x,_[L*3+1]=Y.y,_[L*3+2]=Y.z;const z=Math.random();z<.42?(b[L*3+0]=.02,b[L*3+1]=.01,b[L*3+2]=.03):z<.8?(b[L*3+0]=1,b[L*3+1]=.06,b[L*3+2]=.18):(b[L*3+0]=1,b[L*3+1]=.96,b[L*3+2]=.98)}const P=new it;P.setAttribute("position",new gt(E,3)),P.setAttribute("color",new gt(b,3));const F=new vh({size:this.isMobile?3.5:4.4,vertexColors:!0,transparent:!0,opacity:.98,depthWrite:!1,fog:!1}),D=new pr(P,F);l.add(D),this.scene.add(l),this.activeRifts.push({group:l,riftMat:p,bossCutMat:g,lightningRed:S.segs,lightningRedAttr:S.attr,lightningBlack:M.segs,lightningBlackAttr:M.attr,riftCenter:c,rightAxis:i.clone(),planeNormal:s.clone(),riftSpan:u,shards:w,sparks:D,sparkMat:F,sparkVel:_,age:0,maxAge:5,active:!0})}spawnPersistentGroundChasm(e,t,i,s,n){const a=new x(t.x,0,t.z);a.lengthSq()<.01?a.set(0,0,-1):a.normalize();const r=new x(i.x,0,i.z);r.lengthSq()<.01?r.set(-a.z,0,a.x):r.normalize();const l=s.clone().normalize();l.y<0&&l.negate();const c=Math.hypot(l.x,l.z);let h=0,u=0,d=new x,p=2200,m=0;if(c>.015)if(d.set(-l.z/c,0,l.x/c),Number.isFinite(n)&&n>1&&n<1600)h=e.x+t.x*n,u=e.z+t.z*n,p=2400,m=0;else{const P=l.y*e.y/(c*c),F=e.x+l.x*P,D=e.z+l.z*P;d.dot(a)<0&&d.negate(),p=2200,h=F+d.x*(p*.45),u=D+d.z*(p*.45),m=1}else{const P=U.clamp(e.y*4.2,26,115);h=e.x+a.x*P,u=e.z+a.z*P,d.copy(r),p=2200,m=0}const v=new x(-d.z,0,d.x).normalize();if(this.persistentGroundScars.length>=this.maxPersistentScars){const P=this.persistentGroundScars.shift();P&&this.disposePersistentScar(P)}const g=new Ye,f=24,y=.24+this.persistentGroundScars.length%16*.018,S=new Ue({uniforms:{uTime:{value:this.elapsedTime},uAge:{value:0},uSeed:{value:Math.random()*80+1},uRevealMode:{value:m}},vertexShader:ca,fragmentShader:gv,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),M=new Je(p,f);M.rotateX(-Math.PI*.5);const A=new W(M,S);A.position.set(h,y,u);const w=Math.atan2(-d.z,d.x);A.rotation.y=w,g.add(A);const T=this.isMobile?40:80,E=new Bt({color:1512476,roughness:.92,metalness:.08,emissive:2753546,emissiveIntensity:.38}),_=new Hi(this.sharedRidgeGeo,E,T),b=new xt;for(let P=0;P<T;P++){const D=((P+.5)/T-.5)*(p*.86),L=P%2===0?1:-1,V=L*(5.4+Math.random()*5.8);b.position.set(h+d.x*D+v.x*V,.5+Math.random()*.9,u+d.z*D+v.z*V),b.rotation.set((Math.random()-.5)*.55,w+(Math.random()-.5)*.75,L*(.28+Math.random()*.35));const H=.78+Math.random()*1.48;b.scale.set(H*1.25,H*(.65+Math.random()*.75),H),b.updateMatrix(),_.setMatrixAt(P,b.matrix)}_.instanceMatrix.needsUpdate=!0,g.add(_),this.scene.add(g),this.persistentGroundScars.push({group:g,chasmMat:S,age:0})}update(e){this.elapsedTime+=e;for(let t=this.activeSlashes.length-1;t>=0;t--){const i=this.activeSlashes[t];if(!i.active)continue;i.age+=e;const s=i.age/i.maxAge;if(s>=1){this.disposeSlash(i),this.activeSlashes.splice(t,1);continue}const n=Math.min(i.maxDist-i.traveled,i.speed*e);i.traveled+=n,i.group.position.copy(i.origin).addScaledVector(i.direction,12+i.traveled);const a=1+s*1.12;i.group.scale.set(a,1,1+s*.65),i.traveled>=i.nextRingDist&&i.traveled<i.maxDist-120&&(this.spawnSonicCleaveRing(i.group.position,i.group.quaternion,.85+s*1.65),i.nextRingDist+=190);const r=i.bladeLightningAttr.array,l=r.length/6;for(let u=0;u<l;u++){const d=(Math.random()-.5)*2,p=d*215,m=(1-Math.pow(Math.abs(d),1.75)*.44)*102-20,v=(Math.random()-.5)*18;r[u*6+0]=p,r[u*6+1]=v,r[u*6+2]=m,r[u*6+3]=p+(Math.random()-.5)*42,r[u*6+4]=v+(Math.random()-.5)*26,r[u*6+5]=m-Math.random()*44}i.bladeLightningAttr.needsUpdate=!0;const c=1-s;i.voidMat.uniforms.uTime.value=i.age,i.voidMat.uniforms.uLife.value=c,i.edgeMat.uniforms.uTime.value=i.age,i.edgeMat.uniforms.uLife.value=c,i.bladeLightning.material.opacity=Math.min(1,c*1.5);const h=6+s*92;i.shockTop.position.y=h,i.shockBot.position.y=-h,i.shockTop.scale.set(1+s*2.1,1+s*2.4,1),i.shockBot.scale.set(1+s*2.1,1+s*2.4,1),i.shockTop.material.opacity=(1-s)*.82,i.shockBot.material.opacity=(1-s)*.82}for(let t=this.sonicRings.length-1;t>=0;t--){const i=this.sonicRings[t];i.age+=e;const s=i.age/i.maxAge;if(s>=1){this.scene.remove(i.mesh),i.mesh.material.dispose(),this.sonicRings.splice(t,1);continue}i.mesh.scale.multiplyScalar(1+e*2.6),i.mesh.material.opacity=(1-s)*.72}for(let t=this.activeRifts.length-1;t>=0;t--){const i=this.activeRifts[t];if(!i.active)continue;i.age+=e;const s=i.age/i.maxAge;if(s>=1){this.disposeRift(i),this.activeRifts.splice(t,1);continue}const n=1-s;i.riftMat.uniforms.uTime.value=i.age,i.riftMat.uniforms.uLife.value=n,i.bossCutMat&&(i.bossCutMat.uniforms.uTime.value=i.age,i.bossCutMat.uniforms.uLife.value=n);const a=(m,v)=>{const g=m.array,f=g.length/6,y=i.riftSpan*.44,S=(6+34*n)*v;for(let M=0;M<f;M++){const A=(Math.random()-.5)*2*y,w=A+(Math.random()-.5)*62,T=(Math.random()-.5)*S,E=(Math.random()-.5)*S*1.4;g[M*6+0]=i.riftCenter.x+i.rightAxis.x*A+i.planeNormal.x*T,g[M*6+1]=i.riftCenter.y+i.rightAxis.y*A+i.planeNormal.y*T,g[M*6+2]=i.riftCenter.z+i.rightAxis.z*A+i.planeNormal.z*T,g[M*6+3]=i.riftCenter.x+i.rightAxis.x*w+i.planeNormal.x*E,g[M*6+4]=i.riftCenter.y+i.rightAxis.y*w+i.planeNormal.y*E,g[M*6+5]=i.riftCenter.z+i.rightAxis.z*w+i.planeNormal.z*E}m.needsUpdate=!0};a(i.lightningRedAttr,1),a(i.lightningBlackAttr,1.25),i.lightningRed.material.opacity=Math.min(1,n*1.65),i.lightningBlack.material.opacity=Math.min(1,n*1.65);const r=Math.exp(-1.7*e),l=U.clamp(n*1.55,0,1);for(const m of i.shards)m.vel.multiplyScalar(r),m.mesh.position.addScaledVector(m.vel,e),m.mesh.rotation.x+=m.rotVel.x*e,m.mesh.rotation.y+=m.rotVel.y*e,m.mesh.rotation.z+=m.rotVel.z*e,m.mesh.material.opacity=l*.96;const c=i.sparks.geometry.getAttribute("position"),h=c.array,u=i.sparkVel,d=h.length/3,p=Math.exp(-1.4*e);for(let m=0;m<d;m++)u[m*3+0]*=p,u[m*3+1]=u[m*3+1]*p+2.2*e,u[m*3+2]*=p,h[m*3+0]+=u[m*3+0]*e,h[m*3+1]+=u[m*3+1]*e,h[m*3+2]+=u[m*3+2]*e;c.needsUpdate=!0,i.sparkMat.opacity=Math.min(1,n*1.5)}for(const t of this.persistentGroundScars)t.age+=e,t.chasmMat.uniforms.uTime.value=this.elapsedTime,t.chasmMat.uniforms.uAge.value=t.age}disposeSlash(e){e.active=!1,this.scene.remove(e.group),e.group.traverse(t=>{(t instanceof W||t instanceof Oi)&&(t.geometry.dispose(),Array.isArray(t.material)?t.material.forEach(i=>i.dispose()):t.material.dispose())})}disposeRift(e){e.active=!1,this.scene.remove(e.group),e.group.traverse(t=>{(t instanceof W||t instanceof pr||t instanceof Oi)&&(t.geometry!==this.sharedShardGeo&&t.geometry.dispose(),Array.isArray(t.material)?t.material.forEach(i=>i.dispose()):t.material.dispose())})}disposePersistentScar(e){this.scene.remove(e.group),e.group.traverse(t=>{(t instanceof W||t instanceof Hi)&&(t.geometry!==this.sharedRidgeGeo&&t.geometry.dispose(),Array.isArray(t.material)?t.material.forEach(i=>i.dispose()):t.material.dispose())})}reset(){this.chantGroup.visible=!1;for(const e of this.activeSlashes)this.disposeSlash(e);this.activeSlashes.length=0;for(const e of this.activeRifts)this.disposeRift(e);this.activeRifts.length=0;for(const e of this.sonicRings)this.scene.remove(e.mesh),e.mesh.material.dispose();this.sonicRings.length=0;for(const e of this.persistentGroundScars)this.disposePersistentScar(e);this.persistentGroundScars.length=0}}class xv{scene;elapsed=0;rifts=[];threads=[];ghosts=[];sparks=[];riftPlaneGeo;ringPlaneGeo;shardGeo;shardMatViolet;shardMatCyan;ghostRobeGeo;ghostTorsoGeo;ghostHeadGeo;beaconGroup;beaconRingMat;beaconPillarMat;beaconLineMesh;beaconLineMat;decoyGroup;decoyMat;decoyRingMat;decoyActive=!1;decoyTimer=0;decoyMaxLife=2.8;decoyPos=new x;constructor(e){this.scene=e,this.riftPlaneGeo=new Je(18,26),this.ringPlaneGeo=new Je(34,34),this.shardGeo=new Xs(.55,0),this.shardMatViolet=new we({color:14264063,transparent:!0,opacity:.95,blending:ve,depthWrite:!1}),this.shardMatCyan=new we({color:7534335,transparent:!0,opacity:.95,blending:ve,depthWrite:!1}),this.ghostRobeGeo=new qt(1.05,2.55,10,1,!0),this.ghostTorsoGeo=new Hr(.46,.95,4,8),this.ghostHeadGeo=new kt(.36,10,8),this.beaconGroup=new Ye,this.beaconGroup.visible=!1;const t=new Je(14,14);this.beaconRingMat=new Ue({transparent:!0,depthWrite:!1,depthTest:!1,side:me,blending:ve,uniforms:{uTime:{value:0},uColorA:{value:new xe(12088831)},uColorB:{value:new xe(6221567)}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform vec3 uColorA;
        uniform vec3 uColorB;
        varying vec2 vUv;

        void main() {
          vec2 p = vUv * 2.0 - 1.0;
          float r = length(p);
          float ang = atan(p.y, p.x);

          float outer = 1.0 - smoothstep(0.014, 0.055, abs(r - 0.84));
          float ticks = (1.0 - smoothstep(0.01, 0.04, abs(r - 0.68))) * smoothstep(0.2, 0.85, sin(ang * 10.0 - uTime * 9.0) * 0.5 + 0.5);
          float inner = 1.0 - smoothstep(0.01, 0.045, abs(r - 0.42));
          float diamond = 1.0 - smoothstep(0.01, 0.038, abs((abs(p.x) + abs(p.y)) - 0.58));
          float core = (1.0 - smoothstep(0.0, 0.3, r)) * 0.62;

          vec3 col = mix(uColorA, uColorB, 0.5 + 0.5 * sin(ang * 3.0 + uTime * 6.0));
          col = mix(col, vec3(1.0), clamp(outer * 0.6 + inner * 0.7 + diamond * 0.45, 0.0, 1.0));
          float alpha = clamp(outer + ticks * 0.85 + inner * 0.9 + diamond * 0.65 + core, 0.0, 1.0);
          if (alpha < 0.02) discard;
          gl_FragColor = vec4(col * 1.45, alpha);
        }
      `});const i=new W(t,this.beaconRingMat);i.renderOrder=21,this.beaconGroup.add(i);const s=new W(t,this.beaconRingMat);s.rotation.x=Math.PI*.5,s.scale.setScalar(.92),s.renderOrder=21,this.beaconGroup.add(s);const n=new oi(.22,.55,24,10,1,!0);this.beaconPillarMat=new we({color:12088831,transparent:!0,opacity:.48,side:me,blending:ve,depthWrite:!1,depthTest:!1});const a=new W(n,this.beaconPillarMat);a.renderOrder=20,this.beaconGroup.add(a),e.add(this.beaconGroup);const r=new oi(.22,.22,1,8,1,!0);r.rotateX(Math.PI*.5),this.beaconLineMat=new we({color:12088831,transparent:!0,opacity:.44,blending:ve,depthWrite:!1,depthTest:!1}),this.beaconLineMesh=new W(r,this.beaconLineMat),this.beaconLineMesh.visible=!1,this.beaconLineMesh.renderOrder=19,e.add(this.beaconLineMesh),this.decoyGroup=new Ye,this.decoyGroup.visible=!1,this.decoyMat=this.createHologramMat(11955199,5436159);const l=new W(this.ghostRobeGeo,this.decoyMat);l.position.y=-.35;const c=new W(this.ghostTorsoGeo,this.decoyMat);c.position.y=.28;const h=new W(this.ghostHeadGeo,this.decoyMat);h.position.y=1.22,this.decoyGroup.add(l,c,h),this.decoyRingMat=new Ue({transparent:!0,depthWrite:!1,side:me,blending:ve,uniforms:{uTime:{value:0},uFade:{value:1}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform float uFade;
        varying vec2 vUv;
        void main() {
          vec2 p = vUv * 2.0 - 1.0;
          float r = length(p);
          float ang = atan(p.y, p.x);
          float r1 = 1.0 - smoothstep(0.012, 0.052, abs(r - 0.84));
          float r2 = 1.0 - smoothstep(0.01, 0.04, abs(r - 0.56));
          float seg = smoothstep(0.18, 0.86, sin(ang * 8.0 + uTime * 7.5) * 0.5 + 0.5);
          float alpha = (r1 * (0.5 + 0.5 * seg) + r2 * 0.65) * uFade * 0.95;
          if (alpha < 0.02) discard;
          vec3 col = mix(vec3(0.76, 0.45, 1.0), vec3(0.42, 0.96, 1.0), seg);
          gl_FragColor = vec4(col * 1.5, alpha);
        }
      `});const u=new W(new Je(5.6,5.6),this.decoyRingMat);u.rotation.x=Math.PI*.5,u.position.y=-1.25,this.decoyGroup.add(u),e.add(this.decoyGroup)}createHologramMat(e,t){return new Ue({transparent:!0,depthWrite:!1,side:me,blending:ve,uniforms:{uTime:{value:0},uFade:{value:1},uColorA:{value:new xe(e)},uColorB:{value:new xe(t)}},vertexShader:`
        varying vec3 vNormal;
        varying vec3 vViewDir;
        varying float vY;
        void main() {
          vY = position.y;
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vViewDir = normalize(-mvPos.xyz);
          gl_Position = projectionMatrix * mvPos;
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform float uFade;
        uniform vec3 uColorA;
        uniform vec3 uColorB;
        varying vec3 vNormal;
        varying vec3 vViewDir;
        varying float vY;

        void main() {
          float fresnel = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewDir))), 1.55);
          float scan = 0.72 + 0.28 * sin(vY * 16.0 - uTime * 22.0);
          vec3 col = mix(uColorA, uColorB, clamp(fresnel * 0.95, 0.0, 1.0)) + vec3(0.65) * pow(fresnel, 2.6);
          float alpha = clamp((0.32 + fresnel * 0.9) * scan * uFade, 0.0, 0.96);
          if (alpha < 0.02) discard;
          gl_FragColor = vec4(col * 1.45, alpha);
        }
      `})}setBeaconPreview(e,t,i,s,n){if(this.beaconGroup.visible=e,this.beaconLineMesh.visible=e,!e)return;this.beaconGroup.position.copy(i);const a=this.beaconGroup.children[0];a&&a.lookAt(n),s==="ambush"?(this.beaconRingMat.uniforms.uColorA.value.setHex(16724064),this.beaconRingMat.uniforms.uColorB.value.setHex(16766538),this.beaconPillarMat.color.setHex(16728682),this.beaconLineMat.color.setHex(16739208)):s==="phase"?(this.beaconRingMat.uniforms.uColorA.value.setHex(2683647),this.beaconRingMat.uniforms.uColorB.value.setHex(13667071),this.beaconPillarMat.color.setHex(4650239),this.beaconLineMat.color.setHex(5436159)):(this.beaconRingMat.uniforms.uColorA.value.setHex(12613887),this.beaconRingMat.uniforms.uColorB.value.setHex(6221567),this.beaconPillarMat.color.setHex(12613887),this.beaconLineMat.color.setHex(12613887));const r=1+Math.sin(this.elapsed*16)*.1;this.beaconGroup.scale.setScalar(r);const l=t.distanceTo(i);l>1.5?(this.beaconLineMesh.position.copy(t).lerp(i,.5),this.beaconLineMesh.lookAt(i),this.beaconLineMesh.scale.set(.85,.85,l)):this.beaconLineMesh.visible=!1}spawnWarp(e,t,i,s){const n=s==="ambush"?16723554:s==="phase"?2552063:11821823,a=s==="ambush"?16765514:6485247,r=t.clone().sub(e),l=r.length(),c=l>.1?r.clone().divideScalar(l):new x(0,0,-1);if(this.spawnFracturePortal(e,n,a,1.05),this.spawnFracturePortal(t,a,n,s==="ambush"?1.4:1.25),l>2){const h=new x().crossVectors(c,new x(0,1,0));h.lengthSq()<.01&&h.set(1,0,0),h.normalize();const u=new x().crossVectors(h,c).normalize(),d=[16777215,n,a];for(let p=0;p<3;p++){const v=[];for(let S=0;S<=14;S++){const M=S/14,A=e.clone().lerp(t,M);if(S>0&&S<14){const w=(p===0?1.1:2.8)*Math.sin(M*Math.PI);A.addScaledVector(h,(Math.random()-.5)*2*w),A.addScaledVector(u,(Math.random()-.5)*2*w)}v.push(A)}const g=new it().setFromPoints(v),f=new ri({color:d[p],transparent:!0,opacity:p===0?1:.85,blending:ve,depthWrite:!1}),y=new Ls(g,f);y.renderOrder=17,this.scene.add(y),this.threads.push({line:y,mat:f,age:0,maxAge:.34+p*.07})}}if(l>8){const h=[.18,.36,.54,.72,.88],u=new vt().setFromUnitVectors(new x(0,1,0),new x(c.x*.35,1,c.z*.35).normalize());for(let d=0;d<h.length;d++){const p=this.createHologramMat(n,a),m=new Ye,v=new W(this.ghostRobeGeo,p);v.position.y=-.35;const g=new W(this.ghostTorsoGeo,p);g.position.y=.28;const f=new W(this.ghostHeadGeo,p);f.position.y=1.22,m.add(v,g,f),m.position.copy(e).lerp(t,h[d]),m.quaternion.copy(u),m.rotateY(i),m.scale.setScalar(1.05+d*.04),m.visible=!1,this.scene.add(m),this.ghosts.push({group:m,mat:p,delay:d*.022,age:0,maxAge:.42+d*.04})}}this.spawnSpaceShardBurst(e,c,14,n),this.spawnSpaceShardBurst(t,c.clone().negate(),18,a),this.decoyActive=!0,this.decoyTimer=this.decoyMaxLife,this.decoyPos.copy(e),this.decoyGroup.position.copy(e),this.decoyGroup.rotation.set(0,i,0),this.decoyGroup.scale.setScalar(1.12),this.decoyGroup.visible=!0,this.decoyMat.uniforms.uColorA.value.setHex(n),this.decoyMat.uniforms.uColorB.value.setHex(a),this.decoyMat.uniforms.uFade.value=1,this.decoyRingMat.uniforms.uFade.value=1}spawnFracturePortal(e,t,i,s){const n=new Ye;n.position.copy(e);const a=new Ue({transparent:!0,depthWrite:!1,side:me,blending:ve,uniforms:{uProgress:{value:0},uTime:{value:0},uColorA:{value:new xe(t)},uColorB:{value:new xe(i)}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uProgress;
        uniform float uTime;
        uniform vec3 uColorA;
        uniform vec3 uColorB;
        varying vec2 vUv;

        void main() {
          vec2 p = vUv * 2.0 - 1.0;
          // Rapidly rip open wide then pinch violently shut like shattered reality!
          float openW = sin(clamp(pow(uProgress, 0.72) * 3.14159, 0.0, 3.14159));
          float jag = sin(p.y * 26.0 + uTime * 28.0) * 0.055 + sin(p.y * 54.0 - uTime * 36.0) * 0.028;
          float tearX = abs(p.x + jag) / max(0.035, 0.1 + openW * 0.48);
          float tearY = abs(p.y);
          float shape = sqrt(tearX * tearX + tearY * tearY * 1.08);

          float coreBlaze = 1.0 - smoothstep(0.05, 0.42, shape);
          float elecRim = (1.0 - smoothstep(0.0, 0.22, abs(shape - 0.56))) * (1.0 - smoothstep(0.55, 1.0, tearY));
          float halo = (1.0 - smoothstep(0.2, 0.98, shape)) * 0.65;

          // Starburst flare rays at center of the tear
          float ang = atan(p.y, p.x);
          float rays = pow(max(0.0, sin(ang * 6.0 + uTime * 8.0) * 0.5 + 0.5), 4.0) * (1.0 - smoothstep(0.1, 0.92, length(p)));

          float fade = 1.0 - smoothstep(0.45, 1.0, uProgress);
          vec3 col = mix(uColorA, uColorB, clamp(tearY * 0.75 + 0.25, 0.0, 1.0));
          col = mix(col, vec3(1.0, 0.98, 1.0), clamp(coreBlaze * 1.2 + elecRim * 0.55, 0.0, 1.0));

          float alpha = clamp((coreBlaze * 1.25 + elecRim * 1.05 + halo + rays * 0.75) * fade, 0.0, 1.0);
          if (alpha < 0.015) discard;
          gl_FragColor = vec4(col * 1.6, alpha);
        }
      `}),r=new W(this.riftPlaneGeo,a);r.renderOrder=18,n.add(r);const l=new Ue({transparent:!0,depthWrite:!1,side:me,blending:ve,uniforms:{uProgress:{value:0},uTime:{value:0},uColorA:{value:new xe(t)},uColorB:{value:new xe(i)}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uProgress;
        uniform float uTime;
        uniform vec3 uColorA;
        uniform vec3 uColorB;
        varying vec2 vUv;

        void main() {
          vec2 p = vUv * 2.0 - 1.0;
          float r = length(p);
          float ang = atan(p.y, p.x);

          float expR = mix(0.12, 0.94, 1.0 - pow(1.0 - uProgress, 2.5));
          float ring1 = 1.0 - smoothstep(0.0, mix(0.06, 0.022, uProgress), abs(r - expR));
          float ring2 = (1.0 - smoothstep(0.0, 0.028, abs(r - expR * 0.76))) * 0.6;
          float shardArc = smoothstep(0.25, 0.9, sin(ang * 12.0 - uTime * 16.0) * 0.5 + 0.5);

          float fade = (1.0 - smoothstep(0.22, 1.0, uProgress)) * smoothstep(0.0, 0.08, uProgress);
          vec3 col = mix(uColorA, uColorB, shardArc);
          col = mix(col, vec3(1.0), ring1 * 0.45);
          float alpha = clamp((ring1 * (0.65 + 0.35 * shardArc) + ring2) * fade, 0.0, 1.0);
          if (alpha < 0.015) discard;
          gl_FragColor = vec4(col * 1.45, alpha);
        }
      `}),c=new W(this.ringPlaneGeo,l);c.renderOrder=17,n.add(c),this.scene.add(n),this.rifts.push({group:n,coreMesh:r,coreMat:a,ringMesh:c,ringMat:l,age:0,maxAge:.62,baseScale:s})}spawnSpaceShardBurst(e,t,i,s){const a=(s&255)>224&&(s>>8&255)>176?this.shardMatCyan:this.shardMatViolet;for(let r=0;r<i;r++){const l=new W(this.shardGeo,a);l.position.copy(e).add(new x((Math.random()-.5)*4.2,(Math.random()-.5)*5.2,(Math.random()-.5)*4.2));const c=.55+Math.random()*1.25;l.scale.set(c*.42,c*1.85,c*.32),this.scene.add(l);const h=new x(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize().addScaledVector(t,.55).normalize();this.sparks.push({mesh:l,vel:h.multiplyScalar(18+Math.random()*28),angVel:new x((Math.random()-.5)*15,(Math.random()-.5)*15,(Math.random()-.5)*15),age:0,maxAge:.48+Math.random()*.34,startScale:c})}}getActiveDecoyPosition(){return this.decoyActive?this.decoyPos:null}shatterDecoy(){if(!this.decoyActive)return;const e=this.decoyPos.clone();this.decoyActive=!1,this.decoyTimer=0,this.decoyGroup.visible=!1,this.spawnFracturePortal(e,13934335,6616319,.9),this.spawnSpaceShardBurst(e,new x(0,1,0),22,13934335)}update(e,t){this.elapsed+=e,this.beaconRingMat.uniforms.uTime.value=this.elapsed;for(let i=this.rifts.length-1;i>=0;i--){const s=this.rifts[i];s.age+=e;const n=U.clamp(s.age/s.maxAge,0,1);s.group.lookAt(t),s.coreMat.uniforms.uProgress.value=n,s.coreMat.uniforms.uTime.value=this.elapsed,s.ringMat.uniforms.uProgress.value=n,s.ringMat.uniforms.uTime.value=this.elapsed,s.group.scale.setScalar(s.baseScale*(.85+Math.sin(n*Math.PI)*.38)),s.age>=s.maxAge&&(this.scene.remove(s.group),s.coreMat.dispose(),s.ringMat.dispose(),this.rifts.splice(i,1))}for(let i=this.threads.length-1;i>=0;i--){const s=this.threads[i];s.age+=e;const n=U.clamp(s.age/s.maxAge,0,1);s.mat.opacity=(1-n)*(.65+.35*Math.sin(this.elapsed*90+i*3)),s.age>=s.maxAge&&(this.scene.remove(s.line),s.line.geometry.dispose(),s.mat.dispose(),this.threads.splice(i,1))}for(let i=this.ghosts.length-1;i>=0;i--){const s=this.ghosts[i];if(s.delay>0){s.delay-=e;continue}s.group.visible=!0,s.age+=e;const n=U.clamp(s.age/s.maxAge,0,1);s.mat.uniforms.uTime.value=this.elapsed,s.mat.uniforms.uFade.value=Math.pow(1-n,1.35),s.group.position.y+=e*1.4,n>=1&&(this.scene.remove(s.group),s.mat.dispose(),this.ghosts.splice(i,1))}if(this.decoyActive){this.decoyTimer-=e;const i=U.clamp(this.decoyTimer/.65,0,1);this.decoyMat.uniforms.uTime.value=this.elapsed,this.decoyMat.uniforms.uFade.value=i,this.decoyRingMat.uniforms.uTime.value=this.elapsed,this.decoyRingMat.uniforms.uFade.value=i,this.decoyGroup.position.y=this.decoyPos.y+Math.sin(this.elapsed*5.4)*.2,this.decoyTimer<=0&&(this.decoyActive=!1,this.decoyGroup.visible=!1)}for(let i=this.sparks.length-1;i>=0;i--){const s=this.sparks[i];s.age+=e;const n=U.clamp(s.age/s.maxAge,0,1);s.mesh.position.addScaledVector(s.vel,e),s.vel.multiplyScalar(Math.exp(-3.8*e)),s.mesh.rotation.x+=s.angVel.x*e,s.mesh.rotation.y+=s.angVel.y*e,s.mesh.rotation.z+=s.angVel.z*e;const a=s.startScale*(1-n*.88);s.mesh.scale.set(a*.42,a*1.85,a*.32),n>=1&&(this.scene.remove(s.mesh),this.sparks.splice(i,1))}}reset(){this.beaconGroup.visible=!1,this.beaconLineMesh.visible=!1,this.decoyActive=!1,this.decoyTimer=0,this.decoyGroup.visible=!1;for(const e of this.rifts)this.scene.remove(e.group),e.coreMat.dispose(),e.ringMat.dispose();this.rifts=[];for(const e of this.threads)this.scene.remove(e.line),e.line.geometry.dispose(),e.mat.dispose();this.threads=[];for(const e of this.ghosts)this.scene.remove(e.group),e.mat.dispose();this.ghosts=[];for(const e of this.sparks)this.scene.remove(e.mesh);this.sparks=[]}}class Kr{maxPoints;baseWidth;points=[];ages=[];maxAge;geometry;positions;uvs;material;mesh;lastEmitPos=new x;hasEmitted=!1;minSpacing;constructor(e,t){this.maxPoints=t?.maxPoints??56,this.baseWidth=t?.width??.42,this.maxAge=t?.maxAge??.58,this.minSpacing=t?.minSpacing??.42;const i=this.maxPoints*2;this.positions=new Float32Array(i*3),this.uvs=new Float32Array(i*2);const s=[];for(let a=0;a<this.maxPoints-1;a++){const r=a*2,l=r+1,c=r+2,h=r+3;s.push(r,l,c,l,h,c)}this.geometry=new it,this.geometry.setAttribute("position",new gt(this.positions,3)),this.geometry.setAttribute("uv",new gt(this.uvs,2)),this.geometry.setIndex(s),this.geometry.setDrawRange(0,0);const n=new xe(t?.color??16777215);this.material=new Ue({transparent:!0,depthWrite:!1,side:me,blending:Ft,uniforms:{uColor:{value:n},uIntensity:{value:1.45},uFade:{value:1}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uColor;
        uniform float uIntensity;
        uniform float uFade;
        varying vec2 vUv;
        void main() {
          float along = 1.0 - vUv.x; // 1 at head, 0 at tail
          float edge = 1.0 - abs(vUv.y * 2.0 - 1.0);
          float core = smoothstep(0.0, 0.25, edge);
          float alpha = smoothstep(0.0, 0.35, along) * core * uFade;
          if (alpha < 0.01) discard;
          gl_FragColor = vec4(uColor * uIntensity, alpha * 0.96);
        }
      `}),this.mesh=new W(this.geometry,this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,e.add(this.mesh)}addPoint(e){if(!this.hasEmitted){this.points.unshift(e.clone()),this.ages.unshift(0),this.lastEmitPos.copy(e),this.hasEmitted=!0;return}e.distanceToSquared(this.lastEmitPos)>=this.minSpacing*this.minSpacing?(this.points.unshift(e.clone()),this.ages.unshift(0),this.lastEmitPos.copy(e),this.points.length>this.maxPoints&&(this.points.pop(),this.ages.pop())):this.points.length>0&&(this.points[0].copy(e),this.ages[0]=0)}update(e,t){for(let r=this.ages.length-1;r>=0;r--)this.ages[r]+=e,this.ages[r]>=this.maxAge&&r>0&&(this.ages.splice(r,1),this.points.splice(r,1));const i=this.points.length;if(i<2){this.geometry.setDrawRange(0,0);return}const s=new x,n=new x,a=new x;for(let r=0;r<i;r++){const l=this.points[r];r===0?s.subVectors(this.points[0],this.points[1]):r===i-1?s.subVectors(this.points[r-1],this.points[r]):s.subVectors(this.points[r-1],this.points[r+1]),s.lengthSq()<1e-6&&s.set(0,0,1),s.normalize(),n.subVectors(t,l).normalize(),a.crossVectors(s,n),a.lengthSq()<1e-6&&a.set(0,1,0),a.normalize();const c=r/(i-1),h=Math.min(1,this.ages[r]/this.maxAge),u=Math.max(0,1-Math.max(c,h)),d=this.baseWidth*(.12+.88*Math.pow(u,.72)),p=r*2;this.positions[p*3]=l.x+a.x*d,this.positions[p*3+1]=l.y+a.y*d,this.positions[p*3+2]=l.z+a.z*d,this.positions[(p+1)*3]=l.x-a.x*d,this.positions[(p+1)*3+1]=l.y-a.y*d,this.positions[(p+1)*3+2]=l.z-a.z*d,this.uvs[p*2]=Math.max(c,h),this.uvs[p*2+1]=0,this.uvs[(p+1)*2]=Math.max(c,h),this.uvs[(p+1)*2+1]=1}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.uv.needsUpdate=!0,this.geometry.setDrawRange(0,(i-1)*6)}setFade(e){this.material.uniforms.uFade.value=U.clamp(e,0,1)}clear(){this.points.length=0,this.ages.length=0,this.hasEmitted=!1,this.geometry.setDrawRange(0,0)}dispose(e){e.remove(this.mesh),this.geometry.dispose(),this.material.dispose()}}const yv=`
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  void main() {
    vUv = uv;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormalView = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`,Sv=`
  uniform float uTime;
  uniform float uOpacity;
  uniform vec3 uColor;
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewDir;

  void main() {
    float fresnel = pow(abs(dot(normalize(vNormalView), normalize(vViewDir))), 0.65);
    float spiral1 = sin(vUv.y * 44.0 - uTime * 42.0 + vUv.x * 12.566);
    float spiral2 = sin(vUv.y * 24.0 - uTime * 28.0 - vUv.x * 18.849);
    float bands = smoothstep(0.12, 0.92, spiral1 * 0.6 + spiral2 * 0.4);

    vec3 col = mix(uColor * 1.25, vec3(1.75, 1.85, 2.0), bands * 0.62 + fresnel * 0.34);
    float alpha = (0.42 + bands * 0.52) * fresnel * uOpacity;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
  }
`,Rs=`
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;
  void main() {
    vLocalPos = position;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormalView = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`,Mv=`
  uniform float uTime;
  uniform vec3 uCoreColor;
  uniform vec3 uMidColor;
  uniform vec3 uRimColor;
  uniform float uSpeed;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;

  void main() {
    float ndv = clamp(abs(dot(normalize(vNormalView), normalize(vViewDir))), 0.0, 1.0);
    float ang = atan(vLocalPos.y, vLocalPos.x);

    // Animated anime flame tongues licking back along the tapered teardrop tail
    float w1 = sin(vLocalPos.z * 5.2 + uTime * uSpeed + ang * 3.0);
    float w2 = cos(vLocalPos.z * 9.5 + uTime * (uSpeed * 1.35) - ang * 2.0);
    float flame = (w1 * 0.6 + w2 * 0.4) * 0.5 + 0.5;

    float noseFactor = smoothstep(-2.6, 0.75, vLocalPos.z);
    float heat = ndv * 0.90 + noseFactor * 0.34 - (1.0 - flame) * (1.0 - noseFactor) * 0.26;

    // Crisp 3-band anime cel shading: blazing white-yellow core -> fiery orange mid -> bold crimson rim!
    vec3 col;
    if (ndv < 0.28) {
      col = uRimColor * 1.18;
    } else if (heat < 0.64) {
      col = mix(uRimColor * 1.24, uMidColor * 1.44, smoothstep(0.28, 0.44, ndv));
    } else {
      col = mix(uMidColor * 1.52, uCoreColor * 1.92, smoothstep(0.64, 0.78, heat));
    }

    // Dynamic fiery tail taper so rear tip flickers cleanly like hand-drawn anime fire
    float tailAlpha = smoothstep(-3.1, -1.75, vLocalPos.z + flame * 0.65);
    if (tailAlpha < 0.04) discard;

    gl_FragColor = vec4(col, clamp(tailAlpha, 0.0, 0.98));
  }
`,bv=`
  uniform float uTime;
  uniform vec3 uCoreColor;
  uniform vec3 uMidColor;
  uniform vec3 uRimColor;
  uniform float uSpeed;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;

  void main() {
    float ndv = clamp(abs(dot(normalize(vNormalView), normalize(vViewDir))), 0.0, 1.0);
    float fresnel = pow(1.0 - ndv, 1.8);

    float ang = atan(vLocalPos.y, vLocalPos.x);
    float w1 = sin(vLocalPos.z * 6.5 + uTime * uSpeed + ang * 3.0);
    float w2 = cos(vLocalPos.z * 11.5 + uTime * (uSpeed * 1.4) - ang * 2.0);
    float ripple = smoothstep(-0.3, 0.85, w1 * 0.55 + w2 * 0.45);
    float nose = smoothstep(-2.0, 1.1, vLocalPos.z);

    // Crisp multi-band anime plasma heat gradient: incandescent core -> saturated mid -> glowing rim
    vec3 col = mix(uRimColor * 1.35, uMidColor * 1.45, smoothstep(0.15, 0.68, ndv + ripple * 0.25));
    col = mix(col, uCoreColor * 1.85, smoothstep(0.55, 0.92, ndv * 0.85 + nose * 0.35));
    col += uRimColor * fresnel * 1.05;

    float alpha = clamp((0.52 + ripple * 0.38 + fresnel * 0.28) * (0.32 + nose * 0.68), 0.0, 0.98);
    gl_FragColor = vec4(col, alpha);
  }
`,_v=`
  uniform float uTime;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;

  void main() {
    float ndv = clamp(abs(dot(normalize(vNormalView), normalize(vViewDir))), 0.0, 1.0);
    float swirl = sin(vLocalPos.x * 6.0 + uTime * 9.0) * cos(vLocalPos.y * 6.0 - uTime * 7.5) * sin(vLocalPos.z * 6.0 + uTime * 8.0);
    float hot = clamp(ndv * 0.78 + swirl * 0.28 + 0.24, 0.0, 1.0);
    vec3 rimCol = vec3(1.4, 0.4, 0.08);
    vec3 midCol = vec3(1.6, 1.08, 0.25);
    vec3 coreCol = vec3(1.9, 1.85, 1.5);
    vec3 col = mix(rimCol, midCol, smoothstep(0.05, 0.55, hot));
    col = mix(col, coreCol, smoothstep(0.48, 0.92, hot));
    gl_FragColor = vec4(col, 1.0);
  }
`,wv=`
  uniform vec3 uRimColor;
  uniform float uTime;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  void main() {
    float ndv = clamp(abs(dot(normalize(vNormalView), normalize(vViewDir))), 0.0, 1.0);
    float rim = pow(1.0 - ndv, 2.0);
    float pulse = 0.88 + 0.12 * sin(uTime * 34.0);
    vec3 col = mix(uRimColor * 0.9, vec3(1.6, 1.02, 1.35), rim) * pulse;
    float alpha = clamp(0.18 + rim * 0.8, 0.0, 0.94);
    gl_FragColor = vec4(col, alpha);
  }
`,Tv=`
  uniform float uTime;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;

  void main() {
    float ndv = clamp(abs(dot(normalize(vNormalView), normalize(vViewDir))), 0.0, 1.0);
    float f1 = abs(sin(vLocalPos.x * 5.2 + vLocalPos.y * 3.8) + cos(vLocalPos.z * 5.6 - vLocalPos.x * 2.9));
    float f2 = abs(sin(vLocalPos.y * 7.4 - vLocalPos.z * 4.6 + 1.2));
    float crack = (1.0 - smoothstep(0.06, 0.32, f1)) * 0.85 + (1.0 - smoothstep(0.05, 0.24, f2)) * 0.65;
    float pulse = 0.88 + 0.12 * sin(uTime * 22.0 + vLocalPos.y * 4.0);

    vec3 darkCrust = vec3(0.11, 0.07, 0.07) + vec3(0.18, 0.06, 0.03) * (1.0 - ndv);
    vec3 magma = mix(vec3(1.55, 0.36, 0.05), vec3(1.98, 1.52, 0.42), smoothstep(0.35, 0.92, crack)) * pulse;
    float heatRim = pow(1.0 - ndv, 2.2) * 1.15;

    vec3 col = mix(darkCrust, magma, clamp(crack, 0.0, 1.0));
    col += vec3(1.45, 0.48, 0.08) * heatRim;
    gl_FragColor = vec4(col, 1.0);
  }
`,Av=`
  uniform float uTime;
  uniform float uProgress;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;

  void main() {
    float ndv = clamp(abs(dot(normalize(vNormalView), normalize(vViewDir))), 0.0, 1.0);
    float rim = pow(1.0 - ndv, 1.65);
    float swirl = sin(vLocalPos.x * 7.0 + uTime * 18.0) * cos(vLocalPos.y * 7.0 - uTime * 15.0) * sin(vLocalPos.z * 7.0 + uTime * 16.0);
    float band = smoothstep(-0.35, 0.65, swirl);

    vec3 violetRim = vec3(0.72, 0.28, 1.48);
    vec3 cyanGold = mix(vec3(1.65, 0.72, 0.24), vec3(0.45, 1.55, 1.95), uProgress);
    vec3 hotCore = vec3(1.95, 1.90, 1.25);

    vec3 col = mix(violetRim, cyanGold, band * 0.6 + rim * 0.35);
    col = mix(col, hotCore, smoothstep(0.42, 0.88, ndv));
    float alpha = clamp(0.32 + rim * 0.65 + band * 0.25, 0.0, 0.96);
    gl_FragColor = vec4(col, alpha);
  }
`;class Cv{scene;world;destruction;explosions;audio;bolts=[];beams=[];nextId=1;globalTime=0;teardropCoreGeo;teardropSheathGeo;lanceCoreGeo;lanceSheathGeo;wakeConeGeo;collarRingGeo;pinkOrbCoreGeo;pinkOrbHaloGeo;orbCoreGeo;orbShellGeo;meteorRockGeo;meteorFlameConeGeo;meteorMachRingGeo;beamCylGeo;flareGeo;muzzleRingGeo;sharedShaderMats=[];matFireCore;matFireCel;matFireSheath;matArcaneCore;matArcaneCel;matArcaneSheath;matArcaneRing;matPinkCore;matPinkSheath;matPinkRing;matCurvedCore;matCurvedCel;matCurvedSheath;matOrbCore;matOrbShell;matMeteorRock;matMeteorRing;onBeamImpact;hexShields;clashActive=!1;clashPlayerBeam=null;clashBossBeam=null;clashProgress=.5;clashElapsed=0;clashMaxDuration=2.6;clashPulseTimer=0;clashPoint=new x;clashGroup;clashAuraMat;clashRing1;clashRing2;clashSpikes;constructor(e,t,i,s,n,a,r){this.scene=e,this.world=t,this.destruction=i,this.explosions=s,this.audio=n,this.onBeamImpact=a,this.hexShields=r,this.teardropCoreGeo=this.buildTeardropGeometry(.42,.72,1.95,14),this.teardropSheathGeo=this.buildTeardropGeometry(.84,1.05,3.05,18),this.lanceCoreGeo=new Xs(.44,1),this.lanceCoreGeo.scale(.48,.48,3.4),this.lanceSheathGeo=new qt(.68,4.4,8,1,!0),this.lanceSheathGeo.rotateX(Math.PI/2),this.lanceSheathGeo.translate(0,0,-.4),this.wakeConeGeo=new qt(.68,4.5,8,1,!0),this.wakeConeGeo.rotateX(-Math.PI/2),this.wakeConeGeo.translate(0,0,-1.9),this.collarRingGeo=new Wi(.72,.065,6,18),this.pinkOrbCoreGeo=new kt(.55,12,10),this.pinkOrbHaloGeo=new kt(1.05,12,10),this.orbCoreGeo=new kt(1,20,14),this.orbShellGeo=new kt(1.56,20,14),this.meteorRockGeo=new wn(.92,1),this.meteorFlameConeGeo=this.buildTeardropGeometry(1.36,1.48,5.1,18),this.meteorMachRingGeo=new Wi(1.52,.11,8,24),this.beamCylGeo=new oi(1,1,1,16,1,!0),this.beamCylGeo.rotateX(Math.PI/2),this.beamCylGeo.translate(0,0,.5),this.flareGeo=new kt(1,12,10),this.muzzleRingGeo=new It(.75,1.05,24),this.matFireCore=new we({color:16777192}),this.matFireCel=this.makeCelFireMat(16777183,16743944,14162692,26),this.matFireSheath=this.makePlasmaMat(16776416,16755238,16729364,24),this.matArcaneCore=new we({color:16777215}),this.matArcaneCel=this.makeCelFireMat(16056319,2541311,739540,34),this.matArcaneSheath=this.makePlasmaMat(15793919,3858687,1602815,34),this.matArcaneRing=new we({color:11991807,transparent:!0,opacity:.85,blending:ve,depthWrite:!1}),this.matPinkCore=new we({color:16773375}),this.matPinkSheath=this.makePlasmaMat(16766719,15224063,7284991,26),this.matPinkRing=new we({color:16744682,transparent:!0,opacity:.85,blending:ve,depthWrite:!1}),this.matCurvedCore=new we({color:16776416}),this.matCurvedCel=this.makeCelFireMat(16775368,16739084,13112838,30),this.matCurvedSheath=this.makePlasmaMat(16774840,16746524,16723984,28),this.matOrbCore=new Ue({uniforms:{uTime:{value:0}},vertexShader:Rs,fragmentShader:_v}),this.matOrbShell=new Ue({transparent:!0,depthWrite:!1,blending:ve,side:gi,uniforms:{uRimColor:{value:new xe(16736168)},uTime:{value:0}},vertexShader:Rs,fragmentShader:wv}),this.sharedShaderMats.push(this.matOrbCore,this.matOrbShell),this.matMeteorRock=new Ue({uniforms:{uTime:{value:0}},vertexShader:Rs,fragmentShader:Tv}),this.matMeteorRing=new we({color:16765562,transparent:!0,opacity:.9,blending:ve,depthWrite:!1}),this.sharedShaderMats.push(this.matMeteorRock),this.clashGroup=new Ye,this.clashGroup.visible=!1,this.clashGroup.renderOrder=15;const l=new W(new kt(2.1,18,14),new we({color:16775334}));this.clashGroup.add(l),this.clashAuraMat=new Ue({transparent:!0,depthWrite:!1,blending:ve,side:me,uniforms:{uTime:{value:0},uProgress:{value:.5}},vertexShader:Rs,fragmentShader:Av});const c=new W(new kt(3.75,20,14),this.clashAuraMat);this.clashGroup.add(c);const h=new Wi(4.4,.2,8,32);this.clashRing1=new W(h,new we({color:15125503,transparent:!0,opacity:.92,blending:ve,depthWrite:!1})),this.clashRing2=new W(h,new we({color:16770168,transparent:!0,opacity:.88,blending:ve,depthWrite:!1})),this.clashRing2.rotation.x=Math.PI*.5,this.clashGroup.add(this.clashRing1,this.clashRing2),this.clashSpikes=new Ye;const u=new qt(.16,8.8,4);u.translate(0,4.4,0);const d=new we({color:16051199,transparent:!0,opacity:.92,blending:ve,depthWrite:!1});for(let p=0;p<16;p++){const m=new W(u,d),v=new x(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize();m.quaternion.setFromUnitVectors(new x(0,1,0),v),m.scale.set(.8+Math.random()*.6,.75+Math.random()*.75,.8+Math.random()*.6),this.clashSpikes.add(m)}this.clashGroup.add(this.clashSpikes),e.add(this.clashGroup)}buildTeardropGeometry(e,t,i,s){const n=[];for(let c=0;c<=10;c++){const h=c/10,u=e*Math.pow(h,1.38),d=-i*(1-h);n.push(new ge(Math.max(5e-4,u),d))}const r=8;for(let c=1;c<=r;c++){const h=c/r*(Math.PI*.5),u=Math.max(5e-4,Math.cos(h)*e),d=Math.sin(h)*t;n.push(new ge(u,d))}const l=new Ia(n,s);return l.rotateX(Math.PI/2),l}makeCelFireMat(e,t,i,s){const n=new Ue({transparent:!0,depthWrite:!0,blending:Ft,side:gi,uniforms:{uTime:{value:0},uCoreColor:{value:new xe(e)},uMidColor:{value:new xe(t)},uRimColor:{value:new xe(i)},uSpeed:{value:s}},vertexShader:Rs,fragmentShader:Mv});return this.sharedShaderMats.push(n),n}makePlasmaMat(e,t,i,s){const n=new Ue({transparent:!0,depthWrite:!1,blending:ve,side:me,uniforms:{uTime:{value:0},uCoreColor:{value:new xe(e)},uMidColor:{value:new xe(t)},uRimColor:{value:new xe(i)},uSpeed:{value:s}},vertexShader:Rs,fragmentShader:bv});return this.sharedShaderMats.push(n),n}spawnBolt(e){const t=e.direction.clone().normalize(),i=e.speed??100,s=e.radius??.72,n=!!e.heavyOrb,a=e.style??(n?"cataclysm_orb":e.team==="player"?"arcane_lance":"fireball"),r=new Ye;let l=e.colorGlow??(e.team==="player"?3528447:16743202),c=s*.62,h=.34,u=26;if(a==="cataclysm_orb")r.add(new W(this.orbCoreGeo,this.matOrbCore)),r.add(new W(this.orbShellGeo,this.matOrbShell)),l=16762954,c=s*.85,h=.52,u=36;else if(a==="sky_meteor"){const v=new W(this.meteorRockGeo,this.matMeteorRock);v.name="meteor_rock",r.add(v);const g=new W(this.meteorFlameConeGeo,this.matFireCel);g.scale.set(.95,.95,1),r.add(g);const f=new W(this.meteorFlameConeGeo,this.matFireSheath);f.scale.set(1.22,1.22,1.24),r.add(f);const y=new W(this.meteorMachRingGeo,this.matMeteorRing);y.position.z=.35,y.name="mach_ring",r.add(y);const S=new W(this.meteorMachRingGeo,this.matMeteorRing);S.position.z=-1.2,S.scale.setScalar(.82),r.add(S),l=16742940,c=s*1.48,h=.72,u=48}else if(a==="arcane_lance"){r.add(new W(this.lanceCoreGeo,this.matArcaneCore));const v=new W(this.teardropSheathGeo,this.matArcaneCel);v.scale.set(.68,.68,1.05),r.add(v),r.add(new W(this.lanceSheathGeo,this.matArcaneSheath)),r.add(new W(this.wakeConeGeo,this.matArcaneSheath));const g=new W(this.collarRingGeo,this.matArcaneRing);g.position.z=.35;const f=new W(this.collarRingGeo,this.matArcaneRing);f.position.z=-.55,f.scale.setScalar(.75),r.add(g,f),l=5694719,c=s*.68,h=.32}else if(a==="pink_orb"){r.add(new W(this.pinkOrbCoreGeo,this.matPinkCore)),r.add(new W(this.pinkOrbHaloGeo,this.matPinkSheath));const v=new W(this.collarRingGeo,this.matPinkRing);v.scale.setScalar(1.35),v.rotation.x=Math.PI*.35;const g=new W(this.collarRingGeo,this.matPinkRing);g.scale.setScalar(1.15),g.rotation.y=Math.PI*.45,r.add(v,g),l=15359231,c=s*.72,h=.45,u=32}else a==="curved_arc"?(r.add(new W(this.teardropCoreGeo,this.matCurvedCore)),r.add(new W(this.teardropSheathGeo,this.matCurvedCel)),r.add(new W(this.wakeConeGeo,this.matCurvedSheath)),l=16736788,c=s*1.15,h=.75,u=48):(r.add(new W(this.teardropCoreGeo,this.matFireCore)),r.add(new W(this.teardropSheathGeo,this.matFireCel)),r.add(new W(this.wakeConeGeo,this.matFireSheath)),l=16734742,c=s*.68,h=.36);r.position.copy(e.origin),r.scale.setScalar(n?s:s/.62),r.lookAt(e.origin.clone().add(t)),this.scene.add(r),e.trailWidth!==void 0&&(c=e.trailWidth),e.trailAge!==void 0&&(h=e.trailAge,u=Math.max(u,Math.min(54,Math.round(h*68))));let d=null;e.withTrail!==!1&&(d=new Kr(this.scene,{maxPoints:u,width:c,maxAge:h,color:l,minSpacing:n?.85:.6}),d.addPoint(e.origin));let p;if(e.curveAxis&&e.curveAxis.lengthSq()>.001)p=e.curveAxis.clone().normalize();else{const v=new x(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize();p=new x().crossVectors(t,v).normalize(),p.lengthSq()<.01&&p.set(0,1,0)}const m={active:!0,id:this.nextId++,team:e.team,style:a,pos:e.origin.clone(),vel:t.multiplyScalar(i),speed:i,damage:e.damage??(n?26:9),knockbackForce:e.knockbackForce??(n?195:118),radius:s,age:0,maxAge:18,homingStrength:e.homingStrength??0,curveAxis:p,curveStrength:e.curveStrength??0,dispersed:!1,disperseAge:0,disperseDuration:a==="curved_arc"||a==="pink_orb"?.25:.21,disperseBaseScale:r.scale.clone(),piercesDefense:!!e.piercesDefense||n,heavyOrb:n,explosiveScale:e.explosiveScale??(n?13:1.9),mesh:r,trail:d};return this.bolts.length>180&&this.removeBoltAt(0),this.bolts.push(m),m}spawnBeam(e){const t=e.direction.clone().normalize(),i=e.maxLength??380,s=this.world.raycast(e.origin,t,i),n=s?s.distance:i,a=e.team==="boss"?"player":"boss",r=this.hexShields?.interceptBeam(e.origin,t,n,a)??null,l=r?r.distance:n,c=e.origin.clone().addScaledVector(t,l),h=e.radius??(e.massive?2.8:1.35),u=e.duration??(e.massive?.88:.56),d=e.colorCore??(e.team==="player"?16777215:16775388),p=e.colorOuter??(e.team==="player"?2939135:16736792),m=new we({color:d,transparent:!0,opacity:.99,blending:ve,depthWrite:!1,side:me}),v=new Ue({transparent:!0,depthWrite:!1,blending:ve,side:me,uniforms:{uTime:{value:0},uOpacity:{value:.94},uColor:{value:new xe(p)}},vertexShader:yv,fragmentShader:Sv}),g=new we({color:d,transparent:!0,opacity:.95,blending:ve,depthWrite:!1}),f=new we({color:p,transparent:!0,opacity:.9,blending:ve,depthWrite:!1,side:me}),y=new Ye,S=new W(this.beamCylGeo,m),M=new W(this.beamCylGeo,v),A=new W(this.flareGeo,g),w=new W(this.flareGeo,g),T=new W(this.muzzleRingGeo,f);if(S.scale.set(h*.54,h*.54,l),M.scale.set(h*1.65,h*1.65,l),A.scale.setScalar(h*2),w.scale.setScalar(h*(r?2.6:1.7)),w.position.z=l,T.scale.setScalar(h*2.5),T.position.z=.6,y.add(S,M,A,w,T),y.position.copy(e.origin),y.lookAt(c),y.renderOrder=11,this.scene.add(y),this.audio.playBeamFire(e.massive),r&&this.hexShields)this.hexShields.pulseBarrierHit(r.barrierIndex,r.point,r.normal,"beam"),this.audio.playHexDeflect(!1);else if(s){const _=e.massive?12.5:5.6;this.explosions.spawn(s.point,_,e.massive?.98:.62,"energy_clash"),this.destruction.spawnCrater(s.point,s.normal,e.massive?9.5:4.8);const b=this.world.damageBreakableNear(s.point,e.massive?9:4.5,e.massive?120:55);for(const P of b)this.destruction.shatterPillar(P.center,P.size),this.explosions.spawn(P.center,8.5,.72);this.audio.playExplosion(e.massive?1.7:.95),this.onBeamImpact?.(s.point,s.normal,_,!!e.massive)}const E={active:!0,team:e.team,origin:e.origin.clone(),dir:t,length:l,fullLength:n,maxLength:i,radius:h,damagePerSecond:e.damagePerSecond??(e.massive?56:34),knockbackForce:e.knockbackForce??(e.massive?195:145),age:0,maxAge:u,massive:!!e.massive,group:y,coreMesh:S,outerMesh:M,flareMesh:A,endFlareMesh:w,muzzleRingMesh:T,coreMat:m,outerMat:v,flareMat:g,muzzleMat:f,endPoint:c,hitGroundOrWall:!!s&&!r,hasTriggeredImpact:!1,blockedByShield:!!r,shieldBlockAge:0,shieldImpactTick:.08,inClash:!1};return this.beams.push(E),E}isBeamClashActive(){return this.clashActive}getBeamClashProgress(){return this.clashProgress}closestBetweenSegments(e,t,i,s){const n=t.clone().sub(e),a=s.clone().sub(i),r=e.clone().sub(i),l=n.dot(n),c=n.dot(a),h=a.dot(a),u=n.dot(r),d=a.dot(r),p=l*h-c*c;let m=0,v=0;p<1e-5?(m=0,v=c>h?u/c:d/h):(m=(c*d-h*u)/p,v=(l*d-c*u)/p),m=U.clamp(m,0,1),v=U.clamp(v,0,1);const g=e.clone().addScaledVector(n,m),f=i.clone().addScaledVector(a,v);return{dist:g.distanceTo(f),mid:g.add(f).multiplyScalar(.5)}}stepBeamClash(e,t,i,s,n,a,r=1){let l=!1;if(!this.clashActive){let E=null,_=null,b=null;for(const P of this.beams){if(!P.active||P.team!=="player"||P.inClash)continue;const F=P.origin.clone().addScaledVector(P.dir,P.fullLength);for(const D of this.beams){if(!D.active||D.team!=="boss"||D.inClash||P.dir.dot(D.dir)>-.38)continue;const L=D.origin.clone().addScaledVector(D.dir,D.fullLength),{dist:V,mid:H}=this.closestBetweenSegments(P.origin,F,D.origin,L),Y=P.radius+D.radius+6.5;if(V<=Y){E=P,_=D,b=H;break}}if(E)break}if(E&&_&&b)this.clashActive=!0,this.clashPlayerBeam=E,this.clashBossBeam=_,E.inClash=!0,_.inClash=!0,E.blockedByShield=!1,_.blockedByShield=!1,this.clashProgress=.5,this.clashElapsed=0,this.clashPulseTimer=0,this.clashPoint.copy(b),this.clashGroup.visible=!0,this.clashGroup.position.copy(b),this.explosions.spawn(b,7.2,.55,"energy_clash"),this.audio.playBeamClashPulse(.5),l=!0;else return{active:!1,justStarted:!1,outcome:"none",clashPoint:this.clashPoint,progress:.5}}const c=this.clashPlayerBeam,h=this.clashBossBeam;if(!c||!h||!this.beams.includes(c)||!this.beams.includes(h))return this.endBeamClash(),{active:!1,justStarted:!1,outcome:"draw",clashPoint:this.clashPoint.clone(),progress:this.clashProgress};this.clashElapsed+=e;const u=t?.44:.04,d=i?.095:0,p=(.25+(s-1)*.08)*r+Math.sin(this.clashElapsed*7.5)*.045;this.clashProgress=U.clamp(this.clashProgress+(u-p)*e+d,0,1);const m=a.clone().sub(n),v=Math.max(10,m.length()),g=m.divideScalar(v),f=n.clone().addScaledVector(g,2.8),y=a.clone().addScaledVector(g,-3.2),S=U.clamp(this.clashProgress,.08,.92);this.clashPoint.lerpVectors(f,y,S);const M=Math.max(1.5,f.distanceTo(this.clashPoint)),A=Math.max(1.5,y.distanceTo(this.clashPoint));c.origin.copy(f),c.dir.copy(g),c.length=M,c.endPoint.copy(this.clashPoint),c.group.position.copy(f),c.group.lookAt(this.clashPoint),c.age=Math.min(c.age,c.maxAge*.16),h.origin.copy(y),h.dir.copy(g).negate(),h.length=A,h.endPoint.copy(this.clashPoint),h.group.position.copy(y),h.group.lookAt(this.clashPoint),h.age=Math.min(h.age,h.maxAge*.16),this.clashGroup.visible=!0,this.clashGroup.position.copy(this.clashPoint);const w=.92+Math.sin(this.clashElapsed*38)*.14+Math.abs(this.clashProgress-.5)*.55;this.clashGroup.scale.setScalar(w),this.clashAuraMat.uniforms.uTime.value=this.globalTime,this.clashAuraMat.uniforms.uProgress.value=this.clashProgress,this.clashRing1.rotation.z+=e*9.5,this.clashRing1.rotation.x+=e*4.2,this.clashRing2.rotation.y-=e*11.2,this.clashSpikes.rotation.y+=e*14,this.clashSpikes.rotation.z-=e*8.5,this.clashPulseTimer-=e,this.clashPulseTimer<=0&&(this.audio.playBeamClashPulse(this.clashProgress),this.clashPulseTimer=.16);let T="none";if(this.clashProgress>=.98?T="player_win":this.clashProgress<=.02?T="boss_win":this.clashElapsed>=this.clashMaxDuration&&(this.clashProgress>=.58?T="player_win":this.clashProgress<=.42?T="boss_win":T="draw"),T!=="none"){const E=this.clashPoint.clone(),_=this.clashProgress;return this.endBeamClash(),{active:!1,justStarted:l,outcome:T,clashPoint:E,progress:_}}return{active:!0,justStarted:l,outcome:"none",clashPoint:this.clashPoint,progress:this.clashProgress}}endBeamClash(){const e=t=>{if(!t)return;const i=this.beams.indexOf(t);i!==-1&&(this.scene.remove(t.group),t.coreMat.dispose(),t.outerMat.dispose(),t.flareMat.dispose(),t.muzzleMat.dispose(),this.beams.splice(i,1))};e(this.clashPlayerBeam),e(this.clashBossBeam),this.clashPlayerBeam=null,this.clashBossBeam=null,this.clashActive=!1,this.clashGroup.visible=!1}truncateBeamAtShield(e,t,i){const s=Math.max(.5,Math.min(e.fullLength,t));e.length=s,e.endPoint.copy(i),e.blockedByShield=!0,e.coreMesh.scale.z=s,e.outerMesh.scale.z=s,e.endFlareMesh.position.z=s}absorbBoltOnShield(e,t,i){if(e.dispersed)return;e.dispersed=!0,e.disperseAge=0,e.vel.set(0,0,0);const s=i.clone().normalize();e.pos.copy(t).addScaledVector(s,.14),e.mesh.position.copy(e.pos),e.mesh.lookAt(e.pos.clone().add(s)),e.disperseBaseScale.copy(e.mesh.scale)}update(e,t,i,s,n,a){this.globalTime+=e;for(const r of this.sharedShaderMats)r.uniforms.uTime.value=this.globalTime;for(let r=this.bolts.length-1;r>=0;r--){const l=this.bolts[r];if(!l.active){this.removeBoltAt(r);continue}if(l.dispersed){l.disperseAge+=e;const d=Math.min(1,l.disperseAge/Math.max(.01,l.disperseDuration)),p=1-Math.pow(1-d,2.4),m=(1+Math.sin(d*Math.PI)*1.15)*(1-Math.pow(d,1.85)*.94),v=Math.max(.04,1-p*.94);l.mesh.scale.set(Math.max(.02,l.disperseBaseScale.x*m),Math.max(.02,l.disperseBaseScale.y*m),Math.max(.02,l.disperseBaseScale.z*v)),l.trail&&(l.trail.addPoint(l.pos),l.trail.setFade(Math.max(0,1-Math.pow(d,1.4))),l.trail.update(e*1.4,t)),d>=1&&this.removeBoltAt(r);continue}if(l.age+=e,l.age>=l.maxAge||l.pos.lengthSq()>1400*1400){this.removeBoltAt(r);continue}if((l.homingStrength>0||l.curveStrength>0)&&!l.dispersed){const d=l.vel.clone().normalize(),p=l.team==="player"?.26:.75;if(l.curveStrength>0&&l.age<p&&d.applyAxisAngle(l.curveAxis,l.curveStrength*e).normalize(),l.homingStrength>0){const m=l.team==="boss"&&n!=null&&l.pos.distanceToSquared(n)<15625,g=(l.team==="boss"?m?n:i:s).clone().sub(l.pos).normalize(),f=l.team==="player"&&l.age>.16?l.homingStrength*1.65:l.homingStrength,y=1-Math.exp(-f*e);d.lerp(g,y).normalize()}l.vel.copy(d).multiplyScalar(l.speed)}if(l.team==="boss"&&n&&l.pos.distanceTo(n)<=3.8+l.radius){this.explosions.spawn(n,Math.min(5.2,l.explosiveScale+1.8),.55),this.removeBoltAt(r),a?.();continue}const c=l.vel.length()*e,h=l.vel.clone().normalize();let u=this.world.raycast(l.pos,h,c+l.radius*.9);if(!u){const d=l.pos.clone().addScaledVector(l.vel,e);u=this.world.checkSphereHit(d,Math.max(.35,l.radius*.85))}if(u){this.explosions.spawn(u.point,l.explosiveScale,l.heavyOrb?1:.4);const d=this.world.damageBreakableNear(u.point,l.heavyOrb?10.5:3.2,l.heavyOrb?140:28);for(const p of d)this.destruction.shatterPillar(p.center,p.size),this.explosions.spawn(p.center,8.2,.7),this.audio.playExplosion(1.4);l.heavyOrb?(this.destruction.spawnCrater(u.point,u.normal,10.5),this.audio.playExplosion(1.85),this.onBeamImpact?.(u.point,u.normal,l.explosiveScale,!0)):l.explosiveScale>=1.8?(this.destruction.spawnCrater(u.point,u.normal,l.explosiveScale*1.55),this.audio.playExplosion(.5)):this.destruction.spawnDust(u.point.clone().addScaledVector(u.normal,.5),u.normal.clone().multiplyScalar(4),1.4,4.2,.65),this.removeBoltAt(r);continue}if(l.pos.addScaledVector(l.vel,e),l.mesh.position.copy(l.pos),l.style==="pink_orb")l.mesh.rotation.y+=e*7,l.mesh.rotation.x+=e*4.5;else if(l.style==="sky_meteor"){l.mesh.lookAt(l.pos.clone().add(l.vel));const d=l.mesh.children[0];d&&(d.rotation.x+=e*5.2,d.rotation.y+=e*7.4);const p=1+Math.sin(l.age*34)*.06;l.mesh.scale.setScalar(l.radius*p)}else if(!l.heavyOrb)l.mesh.lookAt(l.pos.clone().add(l.vel));else{const d=1+Math.sin(l.age*38)*.08;l.mesh.scale.setScalar(l.radius*d)}l.trail&&(l.trail.addPoint(l.pos),l.trail.update(e,t))}for(let r=this.beams.length-1;r>=0;r--){const l=this.beams[r];if(!l.inClash){if(l.age+=e,l.age>=l.maxAge){this.scene.remove(l.group),l.coreMat.dispose(),l.outerMat.dispose(),l.flareMat.dispose(),l.muzzleMat.dispose(),this.beams.splice(r,1);continue}const p=this.world.raycast(l.origin,l.dir,l.maxLength);if(l.fullLength=p?p.distance:l.maxLength,this.hexShields){const m=l.team==="boss"?"player":"boss",v=this.hexShields.interceptBeam(l.origin,l.dir,l.fullLength,m);v?(l.length=v.distance,l.endPoint.copy(v.point),l.blockedByShield=!0,l.shieldBlockAge+=e,l.shieldImpactTick-=e,l.shieldImpactTick<=0&&(this.hexShields.pulseBarrierHit(v.barrierIndex,v.point,v.normal,"beam"),l.shieldImpactTick=.085)):(l.length=l.fullLength,l.endPoint.copy(l.origin).addScaledVector(l.dir,l.fullLength),l.blockedByShield=!1)}else l.length=l.fullLength,l.endPoint.copy(l.origin).addScaledVector(l.dir,l.fullLength)}const c=l.inClash?.14:l.age/l.maxAge,h=l.inClash?1.48:c<.12?.55+c/.12*.95:1.5-(c-.12)*1.55,u=1+Math.sin((l.inClash?this.globalTime:l.age)*78)*.11,d=Math.max(.02,h*u);l.coreMesh.scale.set(l.radius*.54*d,l.radius*.54*d,l.length),l.outerMesh.scale.set(l.radius*1.68*d,l.radius*1.68*d,l.length),l.flareMesh.scale.setScalar(l.radius*2*d),l.endFlareMesh.position.z=l.length,l.endFlareMesh.scale.setScalar(l.radius*(l.blockedByShield||l.inClash?2.65:1.75)*d),l.muzzleRingMesh.scale.setScalar(l.radius*(2+c*3.2)),l.coreMat.opacity=l.inClash?1:Math.max(0,1-Math.pow(c,2.2)),l.flareMat.opacity=l.inClash?.98:Math.max(0,(1-c)*.95),l.muzzleMat.opacity=l.inClash?.9:Math.max(0,(1-c)*.88),l.outerMat.uniforms.uTime.value=l.inClash?this.globalTime:l.age,l.outerMat.uniforms.uOpacity.value=l.inClash?.96:Math.max(0,(1-c)*.94)}}removeBoltAt(e){const t=this.bolts[e];t&&(this.scene.remove(t.mesh),t.trail&&t.trail.dispose(this.scene),this.bolts.splice(e,1))}removeBoltByRef(e){const t=this.bolts.indexOf(e);t!==-1&&this.removeBoltAt(t)}deflectEnemyProjectilesInSphere(e,t=18){let i=0;const s=t*t;for(let n=this.bolts.length-1;n>=0;n--){const a=this.bolts[n];!a.active||a.team!=="boss"||a.dispersed||a.pos.distanceToSquared(e)<=s&&(this.explosions.spawn(a.pos,2.4+a.radius*.6,.34),this.removeBoltAt(n),i++)}return i}severEnemyProjectilesAlongPlane(e,t,i,s=260,n=44){const a=t.clone().normalize(),r=i.clone().normalize(),l=new x().crossVectors(a,r).normalize();let c=0;for(let h=this.bolts.length-1;h>=0;h--){const u=this.bolts[h];if(!u.active||u.team!=="boss")continue;const d=u.pos.clone().sub(e),p=d.dot(a);if(p<0||p>s||Math.abs(d.dot(l))>n)continue;Math.abs(d.dot(r))<=7.5+u.radius&&(this.explosions.spawn(u.pos,2.2+u.radius*.8,.36),this.removeBoltAt(h),c++)}return c}reset(){for(this.clashActive=!1,this.clashPlayerBeam=null,this.clashBossBeam=null,this.clashGroup.visible=!1;this.bolts.length>0;)this.removeBoltAt(0);for(const e of this.beams)this.scene.remove(e.group),e.coreMat.dispose(),e.outerMat.dispose(),e.flareMat.dispose(),e.muzzleMat.dispose();this.beams.length=0}}const Rc={gold:{primary:16770186,secondary:16736794,accent:16736168},cyan:{primary:10287103,secondary:2004735,accent:16777215},crimson:{primary:16739906,secondary:16762954,accent:16727178},violet:{primary:13999359,secondary:7026943,accent:9369087}},Ev=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Rv=`
  uniform float uTime;
  uniform float uOpacity;
  uniform float uCharge;
  uniform vec3 uPrimary;
  uniform vec3 uSecondary;
  uniform vec3 uAccent;
  varying vec2 vUv;

  const float PI = 3.14159265359;
  const float TAU = 6.28318530718;

  mat2 rot2(float a) {
    float s = sin(a), c = cos(a);
    return mat2(c, -s, s, c);
  }

  float hash11(float p) {
    p = fract(p * 0.1031);
    p *= p + 33.33;
    p *= p + p;
    return fract(p);
  }

  float ring(float r, float radius, float width) {
    return 1.0 - smoothstep(width * 0.15, width, abs(r - radius));
  }

  float polygonDist(vec2 p, int n) {
    float a = atan(p.y, p.x) + PI;
    float seg = TAU / float(n);
    return cos(floor(0.5 + a / seg) * seg - a) * length(p);
  }

  // Crisp procedural calligraphic rune glyph inside each angular cell (mobile-safe smoothstep!)
  float runeGlyph(vec2 cellUv, float id) {
    float h1 = hash11(id * 1.37 + 3.1);
    float h2 = hash11(id * 2.91 + 7.7);
    float h3 = hash11(id * 5.13 + 1.9);

    vec2 c = cellUv * 2.0 - 1.0; // -1..1
    float g = 0.0;
    // Vertical spine stroke
    g = max(g, (1.0 - smoothstep(0.05, 0.16, abs(c.x - (h1 - 0.5) * 0.5))) * step(abs(c.y), 0.78));
    // Diagonal slash
    float d1 = abs((c.x * (h2 > 0.5 ? 1.0 : -1.0)) + c.y * 0.85 - (h3 - 0.5) * 0.45);
    g = max(g, (1.0 - smoothstep(0.05, 0.16, d1)) * step(length(c), 0.84));
    // Horizontal cross-bar or serif
    float barY = (h2 - 0.5) * 0.9;
    g = max(g, (1.0 - smoothstep(0.05, 0.15, abs(c.y - barY))) * step(abs(c.x), 0.65));
    // Secondary arc/dot accent
    if (h3 > 0.45) {
      g = max(g, 1.0 - smoothstep(0.06, 0.18, abs(length(c - vec2(0.0, (h1 - 0.5) * 0.6)) - 0.34)));
    }
    return g;
  }

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    if (r > 1.0) discard;

    float spin = uTime * (0.95 + uCharge * 2.6);
    vec2 p1 = rot2(spin) * p;
    vec2 p2 = rot2(-spin * 0.68) * p;
    vec2 p3 = rot2(spin * 1.45) * p;

    float ang1 = atan(p1.y, p1.x);
    float ang2 = atan(p2.y, p2.x);

    // 1. Crisp multi-ring concentric arcane frame
    float frame = 0.0;
    frame += ring(r, 0.92, 0.018) * 1.35;
    frame += ring(r, 0.86, 0.011) * 0.95;
    frame += ring(r, 0.69, 0.016) * 1.25;
    frame += ring(r, 0.63, 0.010) * 0.85;
    frame += ring(r, 0.41, 0.014) * 1.15;
    frame += ring(r, 0.24, 0.010) * 0.9;

    // 2. Outer ornate calligraphic rune band (r: 0.71..0.84, 24 distinct runes!)
    float outerBand = smoothstep(0.70, 0.72, r) * (1.0 - smoothstep(0.83, 0.85, r));
    if (outerBand > 0.01) {
      float normA = (ang1 + PI) / TAU * 24.0;
      float id = floor(normA);
      vec2 cell = vec2(fract(normA), (r - 0.71) / 0.13);
      frame += outerBand * runeGlyph(cell, id) * 1.15;
    }

    // 3. Inner counter-rotating arcane glyph band (r: 0.44..0.59, 12 runes!)
    float innerBand = smoothstep(0.43, 0.45, r) * (1.0 - smoothstep(0.58, 0.60, r));
    if (innerBand > 0.01) {
      float normA2 = (ang2 + PI) / TAU * 12.0;
      float id2 = floor(normA2) + 40.0;
      vec2 cell2 = vec2(fract(normA2), (r - 0.44) / 0.15);
      frame += innerBand * runeGlyph(cell2, id2) * 0.85;
    }

    // 4. Interlocking Double Hexagram + 12-point Celestial Star (mobile-safe ascending smoothsteps!)
    float tri1 = 1.0 - smoothstep(0.003, 0.016, abs(polygonDist(p1, 3) - 0.34));
    float tri2 = 1.0 - smoothstep(0.003, 0.016, abs(polygonDist(rot2(PI) * p1, 3) - 0.34));
    float sq1  = 1.0 - smoothstep(0.003, 0.013, abs(polygonDist(p2, 4) - 0.47));
    float sq2  = 1.0 - smoothstep(0.003, 0.013, abs(polygonDist(rot2(PI * 0.25) * p2, 4) - 0.47));
    float hex  = 1.0 - smoothstep(0.003, 0.014, abs(polygonDist(p3, 6) - 0.56));
    frame += (tri1 + tri2) * 1.1 * step(r, 0.70);
    frame += (sq1 + sq2) * 0.75 * step(r, 0.68);
    frame += hex * 0.65 * step(r, 0.68);

    // 5. Six glowing orbiting vertex mini-sigil nodes along r=0.66!
    float nodeSector = floor((ang2 + PI) / TAU * 6.0 + 0.5);
    float nodeAngle = nodeSector * (TAU / 6.0) - PI;
    vec2 nodeCenter = vec2(cos(nodeAngle), sin(nodeAngle)) * 0.66;
    float dNode = length(p2 - nodeCenter);
    float miniRing = 1.0 - smoothstep(0.003, 0.014, abs(dNode - 0.055));
    float miniDot = 1.0 - smoothstep(0.005, 0.028, dNode);
    frame += (miniRing * 1.2 + miniDot * 1.4);

    // 6. Outer compass degree ticks (r: 0.87..0.91)
    float tickBand = smoothstep(0.865, 0.875, r) * (1.0 - smoothstep(0.905, 0.915, r));
    float tickSpokes = smoothstep(0.78, 0.96, abs(cos(ang2 * 24.0)));
    frame += tickBand * tickSpokes * 1.1;

    // 7. Blazing luminous arcane core + radial charge energy rays + compression pulse ring!
    float pulse = 1.0 + sin(uTime * 16.0) * 0.08 * (0.4 + uCharge);
    float coreGlow = exp(-r * (5.6 - uCharge * 2.8)) * (0.55 + uCharge * 2.0) * pulse;
    float softHalo = exp(-abs(r - 0.76) * 9.5) * 0.42;

    // Compression shock ring closing inward during high charge (matches reference2.mp4 f267-f273!)
    float compR = mix(0.96, 0.35, fract(uTime * 1.8));
    float compRing = ring(r, compR, 0.025) * smoothstep(0.45, 0.95, uCharge) * 1.1;

    vec3 col = mix(uSecondary, uPrimary, clamp(frame * 0.72 + coreGlow * 0.55, 0.0, 1.0));
    col += uAccent * compRing * 1.2;
    col += vec3(1.0, 0.99, 0.94) * (coreGlow * 1.05 + smoothstep(1.1, 2.2, frame) * 0.85);

    float intensity = 1.25 + uCharge * 1.45;
    float alpha = clamp((frame + coreGlow + softHalo + compRing) * uOpacity, 0.0, 1.0);
    alpha *= (1.0 - smoothstep(0.93, 1.0, r));

    gl_FragColor = vec4(col * intensity, alpha);
  }
`;class Zt{mesh;frontMesh;backMesh;frontMat;backMat;time=0;constructor(e="gold",t=4.5){const i=Rc[e];this.frontMat=new Ue({transparent:!0,depthWrite:!1,side:me,blending:ve,uniforms:{uTime:{value:0},uOpacity:{value:1},uCharge:{value:0},uPrimary:{value:new xe(i.primary)},uSecondary:{value:new xe(i.secondary)},uAccent:{value:new xe(i.accent)}},vertexShader:Ev,fragmentShader:Rv}),this.backMat=this.frontMat.clone(),this.backMat.uniforms={uTime:{value:0},uOpacity:{value:.45},uCharge:{value:0},uPrimary:{value:new xe(i.secondary)},uSecondary:{value:new xe(i.accent)},uAccent:{value:new xe(i.primary)}};const s=new Je(t*2,t*2);this.frontMesh=new W(s,this.frontMat),this.frontMesh.renderOrder=9,this.backMesh=new W(s,this.backMat),this.backMesh.position.z=-.35,this.backMesh.scale.setScalar(1.16),this.backMesh.renderOrder=8,this.mesh=new Ye,this.mesh.add(this.backMesh),this.mesh.add(this.frontMesh)}setPalette(e){const t=Rc[e];this.frontMat.uniforms.uPrimary.value.setHex(t.primary),this.frontMat.uniforms.uSecondary.value.setHex(t.secondary),this.frontMat.uniforms.uAccent.value.setHex(t.accent),this.backMat.uniforms.uPrimary.value.setHex(t.secondary),this.backMat.uniforms.uSecondary.value.setHex(t.accent),this.backMat.uniforms.uAccent.value.setHex(t.primary)}setCharge(e){const t=U.clamp(e,0,1);this.frontMat.uniforms.uCharge.value=t,this.backMat.uniforms.uCharge.value=t,this.backMesh.position.z=-.35-t*.55}setOpacity(e){const t=U.clamp(e,0,1);this.frontMat.uniforms.uOpacity.value=t,this.backMat.uniforms.uOpacity.value=t*.42,this.mesh.visible=t>.01}getOpacity(){return this.frontMat.uniforms.uOpacity.value}update(e){this.time+=e,this.frontMat.uniforms.uTime.value=this.time,this.backMat.uniforms.uTime.value=-this.time*.65}dispose(){this.frontMesh.geometry.dispose(),this.frontMat.dispose(),this.backMat.dispose()}}class Pv{pos=new x(0,6.5,48);vel=new x;radius=1.25;yaw=0;pitch=.08;hp=100;maxHp=100;mana=100;maxMana=100;autoDeflectCount=0;perfectDodgeCount=0;wallKickCount=0;dashCooldown=0;dashMaxCooldown=.72;dashBurstTimer=0;boltFireTimer=0;blinkCharges=2;blinkMaxCharges=2;blinkRechargeTimer=0;blinkRechargeDur=1.1;isHoldingBlink=!1;blinkHoldTime=0;blinkAimSoundPlayed=!1;blinkHoldThreshold=.14;blinkMaxHoldTime=1.35;blinkCleaveBoostTimer=0;cleaveSlashIndex=0;movementMode="ground";isGrounded=!0;isSprinting=!1;slideTimer=0;slideCooldown=0;slideDir=new x(0,0,-1);coyoteTimer=0;jumpBufferTimer=0;doubleTapSpaceTimer=0;airUpHoldTime=0;walkCycle=0;smoothBobY=0;smoothSlideDropY=0;visualScale=new x(1,1,1);targetScale=new x(1,1,1);jumpStretchTimer=0;landingDip=0;squashTimer=0;fpCameraOffsetY=0;salvoCooldown=0;salvoMaxCooldown=5;salvoCurrentMaxCd=5;salvoShotsLeft=0;salvoShotIndex=0;salvoFireTimer=0;salvoVisTimer=0;isDrawingFuga=!1;fugaDrawTimer=0;fugaDrawDuration=.62;isChantingWcs=!1;wcsChantTimer=0;wcsChantStage=0;wcsSlashIndex=0;wcsTiltRad=.24;wcsChantDuration=.96;salvoSigilOffsets=[{x:-5.2,y:2.6,z:-1.8,fanX:-.95,fanY:.52},{x:5.2,y:2.6,z:-1.8,fanX:.95,fanY:.52},{x:-4.4,y:4.5,z:-1.4,fanX:-.72,fanY:.85},{x:4.4,y:4.5,z:-1.4,fanX:.72,fanY:.85},{x:-3.2,y:.9,z:-1.5,fanX:-.88,fanY:.14},{x:3.2,y:.9,z:-1.5,fanX:.88,fanY:.14},{x:-2.2,y:5.6,z:-1.1,fanX:-.38,fanY:.98},{x:2.2,y:5.6,z:-1.1,fanX:.38,fanY:.98}];salvoSigils=[];salvoPulse=[];perfectDodgeTimer=0;perfectDodgeCooldown=0;nearWallForKick=!1;isChargingBeam=!1;beamCharge=0;beamChargeTime=.65;beamChargeSoundPlayed=!1;dismantleCharge=0;isChargingDismantle=!1;dismantleChargeSoundPlayed=!1;dismantleTiltRad=.05;dismantleChargeTime=.45;launchTimer=0;launchElapsed=0;launchHeavy=!1;launchOriginPos=new x;slamCooldown=0;wasWallSlammed=!1;wallScrapeTimer=0;tumbleSpin=new x;pendingLaunchVel=null;skimTimer=0;beamShieldTick=0;hurtInvuln=0;manualLookCooldown=0;group;bodyMesh;bodyMat;energyBarMesh;energyBarMat;energyStripFlash=0;energyPulseTime=0;ribbon;castSigil;fpVisualActive=!1;fpRightFocusSigil;fpLeftFocusSigil;grimoireSwapSigil;grimoireSwapTimer=0;grimoireSwapDur=.46;grimoireSwapDeck="A";fpRightRecoil=0;fpSwayX=0;fpSwayY=0;fpPitchKick=0;ragdollQuat=new vt;ragdollAngVel=new x;ragdollBlend=0;ragdollDeltaQuat=new vt;ragdollAxisTmp=new x;world;destruction;audio;hexShields;sonicBooms;explosions;projectiles;grimoire;hooks;constructor(e,t,i,s,n,a,r,l,c,h){this.world=t,this.destruction=i,this.audio=s,this.hexShields=n,this.sonicBooms=a,this.explosions=r,this.projectiles=l,this.grimoire=c,this.hooks=h,this.group=new Ye;const u=new _t(1.15,2.5,.95);this.bodyMat=new Bt({color:15218708,emissive:4590594,roughness:.34,metalness:.12}),this.bodyMesh=new W(u,this.bodyMat),this.bodyMesh.castShadow=!0,this.bodyMesh.receiveShadow=!0,this.group.add(this.bodyMesh);const d=new _t(.22,1.98,.024),p=new we({color:1836805}),m=new W(d,p);m.position.set(0,0,.476),this.group.add(m);const v=new _t(.145,.045,.03),g=new we({color:7223858}),f=new W(v,g);f.position.set(0,.945,.482),this.group.add(f);const y=new _t(.148,1.88,.034);y.translate(0,.94,0),this.energyBarMat=new we({color:16777215}),this.energyBarMesh=new W(y,this.energyBarMat),this.energyBarMesh.position.set(0,-.94,.485),this.group.add(this.energyBarMesh),this.group.position.copy(this.pos),e.add(this.group),this.ribbon=new Kr(e,{maxPoints:120,width:.56,maxAge:1.32,color:16777215,minSpacing:.44}),this.castSigil=new Zt("cyan",2.4),this.castSigil.setOpacity(0),e.add(this.castSigil.mesh),this.fpRightFocusSigil=new Zt("cyan",.56),this.fpRightFocusSigil.setOpacity(0),this.fpRightFocusSigil.mesh.visible=!1,e.add(this.fpRightFocusSigil.mesh),this.fpLeftFocusSigil=new Zt("cyan",.46),this.fpLeftFocusSigil.setOpacity(0),this.fpLeftFocusSigil.mesh.visible=!1,e.add(this.fpLeftFocusSigil.mesh),this.grimoireSwapSigil=new Zt("cyan",3.4),this.grimoireSwapSigil.setOpacity(0),this.grimoireSwapSigil.mesh.visible=!1,e.add(this.grimoireSwapSigil.mesh);for(let S=0;S<this.salvoSigilOffsets.length;S++){const M=new Zt("cyan",1.48);M.setOpacity(0),M.mesh.visible=!1,e.add(M.mesh),this.salvoSigils.push(M),this.salvoPulse.push(0)}}reset(){this.pos.set(0,this.radius,76),this.vel.set(0,0,0),this.yaw=0,this.pitch=.12,this.hp=this.maxHp,this.mana=this.maxMana,this.movementMode="ground",this.isGrounded=!0,this.isSprinting=!1,this.slideTimer=0,this.slideCooldown=0,this.coyoteTimer=0,this.jumpBufferTimer=0,this.doubleTapSpaceTimer=0,this.airUpHoldTime=0,this.walkCycle=0,this.smoothBobY=0,this.smoothSlideDropY=0,this.visualScale.set(1,1,1),this.jumpStretchTimer=0,this.landingDip=0,this.squashTimer=0,this.fpCameraOffsetY=0,this.dashCooldown=0,this.dashBurstTimer=0,this.boltFireTimer=0,this.salvoCooldown=0,this.salvoCurrentMaxCd=this.salvoMaxCooldown,this.salvoShotsLeft=0,this.salvoShotIndex=0,this.salvoFireTimer=0,this.salvoVisTimer=0,this.isDrawingFuga=!1,this.fugaDrawTimer=0,this.isChantingWcs=!1,this.wcsChantTimer=0,this.wcsChantStage=0;for(let e=0;e<this.salvoSigils.length;e++)this.salvoSigils[e].setOpacity(0),this.salvoSigils[e].mesh.visible=!1,this.salvoPulse[e]=0;this.perfectDodgeTimer=0,this.perfectDodgeCooldown=0,this.nearWallForKick=!1,this.isChargingBeam=!1,this.beamCharge=0,this.beamChargeSoundPlayed=!1,this.hurtInvuln=0,this.launchTimer=0,this.launchElapsed=0,this.launchHeavy=!1,this.slamCooldown=0,this.wasWallSlammed=!1,this.wallScrapeTimer=0,this.pendingLaunchVel=null,this.energyStripFlash=0,this.energyPulseTime=0,this.energyBarMesh.scale.set(1,1,1),this.energyBarMat.color.setHex(16777215),this.autoDeflectCount=0,this.perfectDodgeCount=0,this.wallKickCount=0,this.ribbon.clear(),this.castSigil.setOpacity(0),this.fpRightRecoil=0,this.fpSwayX=0,this.fpSwayY=0,this.fpPitchKick=0,this.ragdollQuat.identity(),this.ragdollAngVel.set(0,0,0),this.ragdollBlend=0,this.blinkCharges=this.blinkMaxCharges,this.blinkRechargeTimer=0,this.isHoldingBlink=!1,this.blinkHoldTime=0,this.blinkAimSoundPlayed=!1,this.blinkCleaveBoostTimer=0,this.cleaveSlashIndex=0,this.grimoireSwapTimer=0,this.grimoireSwapSigil.setOpacity(0),this.grimoireSwapSigil.mesh.visible=!1,this.isChargingDismantle=!1,this.dismantleCharge=0,this.dismantleChargeSoundPlayed=!1,this.dismantleTiltRad=.06,this.fpRightFocusSigil.setOpacity(0),this.fpRightFocusSigil.mesh.visible=!1,this.fpLeftFocusSigil.setOpacity(0),this.fpLeftFocusSigil.mesh.visible=!1,this.group.position.copy(this.pos),this.group.rotation.set(0,0,0)}setFirstPersonVisualMode(e){this.fpVisualActive=e,this.group.visible=!e,this.ribbon.mesh.visible=!e,e||(this.fpRightFocusSigil.mesh.visible=!1,this.fpLeftFocusSigil.mesh.visible=!1)}getFirstPersonPitchKick(){return this.fpPitchKick}triggerGrimoireSwapVfx(e){this.grimoireSwapDeck=e,this.grimoireSwapTimer=this.grimoireSwapDur,this.grimoireSwapSigil.setPalette(e==="B"?"violet":"cyan"),this.grimoireSwapSigil.mesh.visible=!0,this.fpRightRecoil=Math.max(this.fpRightRecoil,.72);const t=this.grimoire.getActiveSlotSpellId("heavy");this.isChargingBeam&&t!=="giant_zoltraak_beam"&&(this.isChargingBeam=!1,this.beamCharge=0),this.isChargingDismantle&&t!=="dismantle"&&(this.isChargingDismantle=!1,this.dismantleCharge=0,this.dismantleChargeSoundPlayed=!1,this.hooks.onDismantlePreview(!1,this.pos,new x(0,0,-1),new x(0,1,0),0,!1))}getHeavyChargeRatio(){return Math.max(this.beamCharge,this.dismantleCharge)}isLaunched(){return this.launchTimer>0}interceptIncomingBeamsImmediate(e){if(e.autoDefense&&this.launchTimer<=0&&(this.mana>=4||e.infiniteMana))for(const i of this.projectiles.beams){if(!i.active||i.team!=="boss"||i.blockedByShield||i.inClash)continue;const s=this.hexShields.planDefenseForBeam(this.pos,i.origin,i.dir,i.fullLength,i.radius,i.massive,"player",7792895);s&&(this.projectiles.truncateBeamAtShield(i,s.distance,s.point),this.hexShields.pulseBarrierHit(s.barrierIndex,s.point,s.normal,"beam"))}}releaseQueuedLaunch(){if(!this.pendingLaunchVel)return;this.vel.copy(this.pendingLaunchVel);const e=this.pendingLaunchVel.clone().normalize();this.sonicBooms.spawn(this.pos.clone(),e,12),this.audio.playSonicDash(),this.pendingLaunchVel=null}getCameraForward(){const e=new x(0,0,-1),t=new Tt(this.pitch,this.yaw,0,"YXZ");return e.applyEuler(t).normalize(),e}getCameraRight(){return new x(Math.cos(this.yaw),0,-Math.sin(this.yaw)).normalize()}getDashCooldownRatio(){return Math.max(0,Math.min(1,this.dashCooldown/this.dashMaxCooldown))}getSalvoCooldownRatio(){return Math.max(0,Math.min(1,this.salvoCooldown/Math.max(.1,this.salvoCurrentMaxCd)))}getBlinkCooldownRatio(){return this.blinkCharges>=this.blinkMaxCharges?0:Math.max(0,Math.min(1,this.blinkRechargeTimer/this.blinkRechargeDur))}getBlinkCharges(){return this.blinkCharges}getBlinkMaxCharges(){return this.blinkMaxCharges}isBlinkAiming(){return this.isHoldingBlink&&this.blinkHoldTime>=this.blinkHoldThreshold}isFlying(){return this.movementMode==="flight"}isSliding(){return this.slideTimer>0}getFirstPersonCameraOffsetY(){return this.fpCameraOffsetY}isSalvoActive(){return this.salvoShotsLeft>0||this.isDrawingFuga||this.isChantingWcs}getFugaDrawProgress(){return this.isDrawingFuga?U.clamp(this.fugaDrawTimer/this.fugaDrawDuration,0,1):0}getWcsChantProgress(){return this.isChantingWcs?U.clamp(this.wcsChantTimer/this.wcsChantDuration,0,1):0}getWcsChantStage(){return this.isChantingWcs?this.wcsChantStage:0}computeBlinkDestination(e,t,i,s){const n=t.clone().normalize(),a=this.world.arenaHalfSize-22,r=u=>(u.y=U.clamp(u.y,2.6,this.world.maxAltitude-12),u.x=U.clamp(u.x,-a,a),u.z=U.clamp(u.z,-a,a),u);if(s){const u=i.clone().sub(e),d=u.length();if(d>12&&d<=155){const p=u.divideScalar(d);if(p.dot(n)>=.962){const m=new x(p.x,0,p.z);m.lengthSq()<.01&&m.set(0,0,-1),m.normalize();const v=r(i.clone().addScaledVector(m,15.5).add(new x(0,3.2,0)));if(!this.world.checkSphereHit(v,2.2))return{dest:v,mode:"ambush"};const g=r(i.clone().add(new x(0,14.5,0)));if(!this.world.checkSphereHit(g,2.2))return{dest:g,mode:"ambush"}}}}const l=105,c=this.world.raycast(e,n,l);if(c&&!c.isGround){const u=new x,d=122;for(let v=c.distance+4.5;v<=d&&(u.copy(e).addScaledVector(n,v),!(u.y<2.6||Math.abs(u.x)>a||Math.abs(u.z)>a));v+=3.5)if(!this.world.checkSphereHit(u,2.2))return{dest:r(u.clone()),mode:"phase"};const p=this.world.sampleGroundSurfaceHeight(c.point.clone().addScaledVector(n,4).add(new x(0,38,0)),44);if(p&&p.onObstacleRoof){const v=r(new x(c.point.x+n.x*4,p.y+3.2,c.point.z+n.z*4));if(!this.world.checkSphereHit(v,2))return{dest:v,mode:"rooftop"}}const m=Math.max(3,c.distance-3.2);return{dest:r(e.clone().addScaledVector(n,m)),mode:"warp"}}const h=c?Math.max(3.5,c.distance-3):l;return{dest:r(e.clone().addScaledVector(n,h)),mode:"warp"}}update(e,t,i,s,n,a,r){const l=i.consumeMouseDelta();Math.abs(l.x)>5e-4||Math.abs(l.y)>5e-4?(this.yaw-=l.x,this.pitch=U.clamp(this.pitch-l.y,-1.25,1.25),this.manualLookCooldown=.42,this.fpSwayX=U.clamp(this.fpSwayX-l.x*1.15,-.22,.22),this.fpSwayY=U.clamp(this.fpSwayY+l.y*1.15,-.18,.18)):this.manualLookCooldown=Math.max(0,this.manualLookCooldown-e);const c=Math.exp(-9.5*e);if(this.fpSwayX*=c,this.fpSwayY*=c,this.fpRightRecoil=Math.max(0,this.fpRightRecoil-e*5.8),this.fpPitchKick*=Math.exp(-14*e),r.targetLock&&this.manualLookCooldown<=0){const q=n.clone().sub(this.pos),j=Math.hypot(q.x,q.z);if(j>1.5){const ie=Math.atan2(-q.x,-q.z),le=U.clamp(Math.atan2(q.y-.8,j),-1.05,1.05);let fe=ie-this.yaw;for(;fe>Math.PI;)fe-=Math.PI*2;for(;fe<-Math.PI;)fe+=Math.PI*2;const Ce=1-Math.exp(-6.5*e);this.yaw+=fe*Ce,this.pitch=U.lerp(this.pitch,le,Ce)}}this.dashCooldown=Math.max(0,this.dashCooldown-e),this.dashBurstTimer=Math.max(0,this.dashBurstTimer-e),this.boltFireTimer=Math.max(0,this.boltFireTimer-e),this.salvoCooldown=Math.max(0,this.salvoCooldown-e),this.salvoVisTimer=Math.max(0,this.salvoVisTimer-e),this.hurtInvuln=Math.max(0,this.hurtInvuln-e),this.beamShieldTick=Math.max(0,this.beamShieldTick-e),this.slamCooldown=Math.max(0,this.slamCooldown-e),this.wallScrapeTimer=Math.max(0,this.wallScrapeTimer-e),this.perfectDodgeTimer=Math.max(0,this.perfectDodgeTimer-e),this.perfectDodgeCooldown=Math.max(0,this.perfectDodgeCooldown-e),this.blinkCleaveBoostTimer=Math.max(0,this.blinkCleaveBoostTimer-e),this.slideCooldown=Math.max(0,this.slideCooldown-e),this.jumpBufferTimer=Math.max(0,this.jumpBufferTimer-t),this.doubleTapSpaceTimer=Math.max(0,this.doubleTapSpaceTimer-t),this.landingDip=Math.max(0,this.landingDip-e*3.8),this.squashTimer=Math.max(0,this.squashTimer-e*4.5),this.jumpStretchTimer=Math.max(0,this.jumpStretchTimer-e*5),this.blinkCharges<this.blinkMaxCharges&&(this.blinkRechargeTimer-=e,this.blinkRechargeTimer<=0&&(this.blinkCharges++,this.blinkRechargeTimer=this.blinkCharges<this.blinkMaxCharges?this.blinkRechargeDur:0));const h=this.getCameraForward(),u=this.getCameraRight(),d=i.getMoveAxes(),p=new x;p.addScaledVector(h,d.forward),p.addScaledVector(u,d.x),p.y+=d.vertical;const m=Math.min(1,p.length());m>1e-4&&p.normalize();const v=this.world.sampleGroundSurfaceHeight(this.pos,5.2),g=this.world.findNearestWall(this.pos,4);this.nearWallForKick=g!==null;const f=this.projectiles.isBeamClashActive(),y=this.grimoire.getActiveSlotSpellId("utility"),S=10,M=y==="arcane_blink"&&!f&&this.blinkCharges>0&&(this.mana>=S||r.infiniteMana),A=i.isBlinkHeld(),w=i.wasBlinkPressed(),T=q=>m>.08?p.clone().normalize():!q&&this.launchTimer<=0&&this.vel.lengthSq()>144?this.vel.clone().normalize():h.clone().normalize(),E=(q,j,ie)=>{const le=this.launchTimer>0,fe=this.perfectDodgeCooldown<=0&&this.checkPerfectDodgeThreat(),Ce=this.pos.clone(),B=q.clone().sub(Ce),ae=B.lengthSq()>.01?B.normalize():ie.clone();if(this.pos.copy(q),this.world.resolveSphereCollision(this.pos,this.vel,this.radius),this.launchTimer=0,this.wasWallSlammed=!1,this.ragdollBlend=0,this.ragdollAngVel.set(0,0,0),j==="ambush"&&a){const Z=n.clone().sub(this.pos),ce=Math.hypot(Z.x,Z.z);ce>.5&&(this.yaw=Math.atan2(-Z.x,-Z.z),this.pitch=U.clamp(Math.atan2(Z.y-.6,ce),-1.1,1.1)),this.vel.copy(Z.normalize()).multiplyScalar(32)}else{const Z=Math.max(this.vel.length()*.85,j==="rooftop"?24:68);this.vel.copy(ae).multiplyScalar(Math.min(115,Z))}j==="rooftop"?this.movementMode="ground":this.pos.y>14&&j==="ambush"&&(this.movementMode="flight"),this.hurtInvuln=Math.max(this.hurtInvuln,.38),this.fpRightRecoil=Math.max(this.fpRightRecoil,.72),this.blinkCharges=Math.max(0,this.blinkCharges-1),this.blinkRechargeTimer<=0&&(this.blinkRechargeTimer=this.blinkRechargeDur),r.infiniteMana||(this.mana=Math.max(0,this.mana-S)),this.blinkCleaveBoostTimer=1.65;const G=this.projectiles.deflectEnemyProjectilesInSphere(this.pos,18.5);G>0&&(this.mana=Math.min(this.maxMana,this.mana+G*10),this.autoDeflectCount+=G),this.hooks.onBlinkPreview(!1,Ce,this.pos,j),this.hooks.onExecuteBlinkWarp(Ce,this.pos.clone(),this.yaw,j),this.audio.playArcaneBlink(j),this.hooks.onCameraShake(j==="ambush"?.78:.52),fe?(this.perfectDodgeTimer=3.4,this.perfectDodgeCooldown=1.25,this.mana=Math.min(this.maxMana,this.mana+30),this.perfectDodgeCount++,this.audio.playPerfectDodge(),this.hooks.onPerfectDodge(this.pos.clone()),this.hooks.onEpicNotice("BLINK PERFECT DODGE!","cyan")):G>0?this.hooks.onEpicNotice(`SPATIAL PARRY ×${G}!`,"cyan"):le?this.hooks.onEpicNotice("SPATIAL ESCAPE!","violet"):j==="ambush"?this.hooks.onEpicNotice("AMBUSH BLINK!","crimson"):j==="phase"?this.hooks.onEpicNotice("PHASE BLINK!","cyan"):j==="rooftop"&&this.hooks.onEpicNotice("PERCH BLINK","violet")};if(M&&!this.isHoldingBlink&&(w||A)&&(this.isHoldingBlink=!0,this.blinkHoldTime=0,this.blinkAimSoundPlayed=!1),this.isHoldingBlink)if(y!=="arcane_blink"||f)this.isHoldingBlink=!1,this.blinkHoldTime=0,this.hooks.onBlinkPreview(!1,this.pos,this.pos,"warp");else{this.blinkHoldTime+=t;const q=this.blinkHoldTime>=this.blinkHoldThreshold&&A,j=T(q),ie=this.fpVisualActive?this.pos.clone().add(new x(0,.85,0)):this.pos.clone(),le=this.computeBlinkDestination(ie,j,n,a);q&&(this.blinkAimSoundPlayed||(this.audio.playBlinkAimStart(),this.blinkAimSoundPlayed=!0),this.hooks.onBlinkPreview(!0,this.pos,le.dest,le.mode)),(!A||this.blinkHoldTime>=this.blinkMaxHoldTime)&&(this.isHoldingBlink=!1,this.blinkHoldTime=0,this.blinkAimSoundPlayed=!1,E(le.dest,le.mode,j))}else this.hooks.onBlinkPreview(!1,this.pos,this.pos,"warp");if(f){this.vel.multiplyScalar(Math.exp(-9*e));const q=n.clone().sub(this.pos),j=Math.hypot(q.x,q.z);if(j>1){const ie=Math.atan2(-q.x,-q.z),le=U.clamp(Math.atan2(q.y-.5,j),-1,1);let fe=ie-this.yaw;for(;fe>Math.PI;)fe-=Math.PI*2;for(;fe<-Math.PI;)fe+=Math.PI*2;const Ce=1-Math.exp(-12*e);this.yaw+=fe*Ce,this.pitch=U.lerp(this.pitch,le,Ce)}}else if(this.launchTimer>0){this.launchTimer=Math.max(0,this.launchTimer-e),this.launchElapsed+=e,this.vel.y-=46*e;const q=i.wasDashPressed();if(g&&this.launchElapsed>.14&&q){this.launchTimer=0,this.wasWallSlammed=!1;const j=g.normal.clone().multiplyScalar(.82).add(new x(0,.44,0)).addScaledVector(m>.08?p:h,.36).normalize();this.vel.copy(j).multiplyScalar(144),this.dashCooldown=this.dashMaxCooldown*.58,this.dashBurstTimer=.32,this.hurtInvuln=Math.max(this.hurtInvuln,.36),this.energyStripFlash=1,this.wallKickCount++,this.destruction.spawnCrater(g.point,g.normal,3.4),this.sonicBooms.spawn(this.pos.clone(),j,11.6),this.audio.playWallKick(),this.hooks.onCameraShake(.62),this.hooks.onChroma(.9),this.hooks.onEpicNotice("WALL-KICK RECOVERY!","cyan")}else if(this.launchElapsed>.42&&q&&this.dashCooldown<=0){this.launchTimer=0,this.wasWallSlammed=!1;const j=m>.08?p.clone():h.clone();this.vel.copy(j).multiplyScalar(126),this.dashCooldown=this.dashMaxCooldown,this.dashBurstTimer=.28,this.sonicBooms.spawn(this.pos.clone(),j,10.8),this.audio.playSonicDash(),this.hooks.onCameraShake(.55),this.hooks.onChroma(.75)}else{const ie=v!==null&&this.pos.y-v.y<=this.radius+1.1?1.85:.24;this.vel.multiplyScalar(Math.exp(-ie*e))}}else{const q=i.wasJumpPressed(),j=i.isAscendHeld(),ie=i.isDescendHeld(),le=new x(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),fe=new x(Math.cos(this.yaw),0,-Math.sin(this.yaw)),Ce=new x().addScaledVector(le,d.forward).addScaledVector(fe,d.x),B=Math.min(1,Ce.length());B>1e-4&&Ce.normalize();const ae=(G=14)=>{this.movementMode="flight",this.isGrounded=!1,this.isSprinting=!1,this.slideTimer=0,this.airUpHoldTime=0,this.doubleTapSpaceTimer=0,this.vel.y=Math.max(this.vel.y,G),this.sonicBooms.spawn(this.pos.clone().add(new x(0,-1,0)),new x(0,1,0),7.6),this.hooks.onEpicNotice("FLIGHT MODE","cyan")};if(i.wasDashPressed()&&this.dashCooldown<=0){let G=this.movementMode==="ground"?B>.08?Ce.clone():le.clone():m>.08?p.clone():h.clone(),Z=this.movementMode==="ground"?118:148,ce=!1;g&&g.distance<3.5&&G.dot(g.normal)>-.35?(ce=!0,G=G.clone().addScaledVector(g.normal,.58).add(new x(0,.24,0)).normalize(),Z=154,this.wallKickCount++,this.destruction.spawnCrater(g.point,g.normal,3),this.audio.playWallKick()):this.audio.playSonicDash(),this.vel.copy(G).multiplyScalar(Z),this.dashCooldown=ce?this.dashMaxCooldown*.65:this.dashMaxCooldown,this.dashBurstTimer=.28,this.slideTimer=0,this.sonicBooms.spawn(this.pos.clone(),G,ce?12.2:10.6),this.hooks.onCameraShake(ce?.64:.48),this.hooks.onChroma(.75),this.perfectDodgeCooldown<=0&&this.checkPerfectDodgeThreat()&&(this.perfectDodgeTimer=3.4,this.perfectDodgeCooldown=1.25,this.hurtInvuln=Math.max(this.hurtInvuln,.45),this.mana=Math.min(this.maxMana,this.mana+35),this.energyStripFlash=1,this.perfectDodgeCount++,this.sonicBooms.spawn(this.pos.clone(),G.clone().negate(),13.8),this.audio.playPerfectDodge(),this.hooks.onPerfectDodge(this.pos.clone()),this.hooks.onChroma(1.3),this.hooks.onFlash(.22)),v!==null&&this.destruction.spawnSkimDebris(this.pos,this.vel,1.45,v.y)}if(this.movementMode==="ground"){const G=this.world.sampleGroundSurfaceHeight(this.pos,3);G!==null&&this.pos.y-G.y<=this.radius+.65&&this.vel.y<=3.5?(this.isGrounded=!0,this.coyoteTimer=.16,this.airUpHoldTime=0):(this.isGrounded=!1,this.coyoteTimer=Math.max(0,this.coyoteTimer-e));const ce=()=>{this.vel.y=26.8,this.isGrounded=!1,this.coyoteTimer=0,this.jumpBufferTimer=0,this.slideTimer=0,this.jumpStretchTimer=.24,this.squashTimer=0};q?this.doubleTapSpaceTimer>0&&!this.isGrounded?(this.jumpBufferTimer=0,ae(18)):(this.doubleTapSpaceTimer=.34,this.isGrounded||this.coyoteTimer>0?ce():g&&g.distance<4.2?(this.vel.x=g.normal.x*34+Ce.x*16,this.vel.z=g.normal.z*34+Ce.z*16,this.vel.y=26.2,this.jumpBufferTimer=0,this.jumpStretchTimer=.26):this.vel.y<-8&&G!==null&&this.pos.y-G.y<this.radius+3.2?this.jumpBufferTimer=.15:ae(16)):this.jumpBufferTimer>0&&this.isGrounded&&ce(),this.movementMode==="ground"&&!this.isGrounded&&j&&this.vel.y<10?(this.airUpHoldTime+=t,this.airUpHoldTime>=.28&&ae(14)):this.airUpHoldTime=0}if(this.movementMode==="ground"){const G=new x(this.vel.x,0,this.vel.z),Z=G.length(),ce=B>.2&&(i.isSprintHeld()||i.isTouchMode&&B>=.84);if(this.isSprinting=ce&&this.slideTimer<=0,this.isGrounded&&ie&&this.slideTimer<=0&&this.slideCooldown<=0&&Z>20&&(this.slideTimer=.64,this.slideCooldown=.42,this.slideDir.copy(G).normalize(),this.vel.x=this.slideDir.x*Math.min(58,Z+14),this.vel.z=this.slideDir.z*Math.min(58,Z+14)),this.slideTimer>0)if(this.slideTimer=Math.max(0,this.slideTimer-e),!this.isGrounded||!ie&&this.slideTimer<.3)this.slideTimer=0;else{const Ne=Math.exp(-1.75*e);this.vel.x*=Ne,this.vel.z*=Ne,B>.1&&(this.vel.x+=Ce.x*22*e,this.vel.z+=Ce.z*22*e)}else if(this.dashBurstTimer>.05)this.vel.x*=Math.exp(-2.2*e),this.vel.z*=Math.exp(-2.2*e);else{const Ne=this.isSprinting?44:23,st=B>.05,yt=this.isGrounded?st?9.8:8.6:st?5.6:1.8,nt=Ce.x*Ne*B,Nt=Ce.z*Ne*B,Ht=1-Math.exp(-yt*e);if(this.vel.x=U.lerp(this.vel.x,nt,Ht),this.vel.z=U.lerp(this.vel.z,Nt,Ht),this.isGrounded&&Z>1.5){const An=this.isSprinting?12.2:8.6,Cn=U.clamp(Z/22,.25,1.35);this.walkCycle+=e*An*Cn}}let he=48;this.isGrounded||(Math.abs(this.vel.y)<7.5?he=30:this.vel.y>0&&!j?he=64:this.vel.y<0&&(he=54)),this.vel.y-=he*e,this.vel.y<-120&&(this.vel.y=-120)}else{this.isGrounded=!1,this.isSprinting=!1,this.slideTimer=0;const G=66;if(this.dashBurstTimer>.05){if(this.vel.multiplyScalar(Math.exp(-1.45*e)),m>.06){const he=this.vel.length();if(he>8){const Ne=this.vel.clone().divideScalar(he),st=1-Math.exp(-3.8*e);Ne.lerp(p,st).normalize(),this.vel.copy(Ne).multiplyScalar(he)}}}else if(m>.04){const he=this.vel.length(),Ne=G*m;if(he>14){const st=this.vel.clone().divideScalar(he),yt=1-Math.exp(-7.4*e),nt=st.lerp(p,yt).normalize(),Nt=1-Math.exp(-6.2*e),Ht=U.lerp(he,Math.max(Ne,he*.94),Nt);this.vel.copy(nt).multiplyScalar(Ht)}else{const st=p.clone().multiplyScalar(Ne);this.vel.lerp(st,1-Math.exp(-9*e))}}else this.vel.multiplyScalar(Math.exp(-5.2*e));const Z=this.dashBurstTimer>0?156:G,ce=this.vel.length();if(ce>Z){const he=U.lerp(ce,Z,1-Math.exp(-7.8*e));this.vel.multiplyScalar(he/ce)}}}const _=this.vel.length(),b=this.vel.clone(),P=this.isGrounded;this.pos.addScaledVector(this.vel,e);const F=new x,D=this.world.resolveSphereCollision(this.pos,this.vel,this.radius,F);if(D&&F.y>.42&&this.launchTimer<=0){const q=-b.y;this.movementMode==="flight"&&(i.isDescendHeld()||q>6.5)&&!i.isAscendHeld()?(this.movementMode="ground",this.isGrounded=!0,this.landingDip=U.clamp(q/38,.18,.85),this.squashTimer=.28):this.movementMode==="ground"&&!P&&q>10&&(this.isGrounded=!0,this.landingDip=U.clamp(q/46,.16,.82),this.squashTimer=.26,q>34&&this.hooks.onCameraShake(U.clamp(q/105,.14,.38)))}else if(this.movementMode==="ground"&&P&&this.launchTimer<=0&&this.vel.y<=.5){const q=this.world.sampleGroundSurfaceHeight(this.pos,this.radius+1.35);if(q!==null){const j=q.y+this.radius,ie=this.pos.y-j;ie>.01&&ie<=1.15&&(this.pos.y=U.lerp(this.pos.y,j,1-Math.exp(-26*e)),this.vel.y=Math.min(this.vel.y,0),this.isGrounded=!0)}}if(D&&this.launchTimer>0){const q=Math.abs(F.y)<.45,j=-b.dot(F);if(q)if(j>18&&this.slamCooldown<=0){this.slamCooldown=.28,this.wasWallSlammed=!0;const ie=U.clamp(j*.14,5.8,10.6),le=this.pos.clone().addScaledVector(F,-this.radius*.65),fe=this.world.damageBreakableNear(le,4.5,j>34?120:60);for(const G of fe)this.destruction.shatterPillar(G.center,G.size),this.explosions.spawn(G.center,8.5,.75);fe.length>0&&this.hooks.onEpicNotice("MONOLITH SHATTERED!","gold"),this.destruction.spawnCrater(le,F,ie),this.destruction.spawnWallScrape(le,F,b,1.65),this.audio.playExplosion(1.55),this.hooks.onCameraShake(1.85),this.hooks.onChroma(1.3),this.hooks.onImpactDust(U.clamp(j/42,.58,1)),j>38&&(this.hooks.onImpactFrame("silhouette",.135,le),this.hooks.onHitstop(.095));const Ce=b.clone().addScaledVector(F,j),B=U.clamp(j*.24,11,24);this.vel.set(F.x*B+Ce.x*.32,Math.min(Ce.y*.3,-22),F.z*B+Ce.z*.32);const ae=U.clamp(j*.14,3.4,9);this.ragdollAngVel.set(-Math.sign(this.ragdollAngVel.x||1)*ae*.78+(Math.random()-.5)*2.2,(Math.random()-.5)*ae*.6,-Math.sign(this.ragdollAngVel.z||1)*ae*.94)}else _>16&&this.wallScrapeTimer<=0&&(this.destruction.spawnWallScrape(this.pos,F,b,1),this.wallScrapeTimer=.065);else if(j>20&&this.slamCooldown<=0){this.slamCooldown=.28;const ie=U.clamp(j*.14,6,11.2),le=this.pos.clone().addScaledVector(F,-this.radius*.65);this.destruction.spawnCrater(le,F,ie),this.audio.playExplosion(1.5),this.hooks.onCameraShake(1.75),this.hooks.onChroma(1.2),this.hooks.onImpactDust(U.clamp(j/45,.5,.95)),j>42&&!this.wasWallSlammed&&(this.hooks.onImpactFrame("silhouette",.14,le),this.hooks.onHitstop(.1));const fe=b.clone().addScaledVector(F,j);if(this.wasWallSlammed)this.vel.copy(fe.multiplyScalar(.42)),this.vel.y=0,this.wasWallSlammed=!1,this.ragdollAngVel.multiplyScalar(.32);else{this.vel.copy(fe.multiplyScalar(.88)).addScaledVector(F,Math.min(18,j*.18));const Ce=U.clamp(j*.11,1.4,5.2);j>12&&(this.ragdollAngVel.x=-Math.sign(this.ragdollAngVel.x||1)*Ce*.85,this.ragdollAngVel.z*=.72)}}else _>18&&F.y>.7&&(this.vel.y=Math.max(0,this.vel.y))}const L=this.world.sampleGroundSurfaceHeight(this.pos,5.2),V=Math.hypot(this.vel.x,this.vel.z),H=this.launchTimer>0&&V>15||this.movementMode==="flight"&&V>44||this.dashBurstTimer>.06&&V>52;if(L!==null&&H&&(this.skimTimer-=e,this.skimTimer<=0)){const q=this.launchTimer>0,j=q?U.clamp(V/46,1,2):U.clamp(V/68,.75,1.5);this.destruction.spawnSkimDebris(this.pos,this.vel,j,L.y),q&&V>24&&this.hooks.onImpactDust(U.clamp(V/120,.22,.44)),this.skimTimer=q?.022:this.dashBurstTimer>0?.03:.055}if(r.infiniteMana)this.mana=this.maxMana;else{const q=this.movementMode==="ground"&&this.isGrounded?27:18;this.mana=Math.min(this.maxMana,this.mana+q*e)}this.processAutoDefenseAndDamage(e,r);const Y=new x().crossVectors(u,h).normalize(),z=this.pos.clone().add(new x(0,.85,0)),ee=this.computeAimPoint(s,n,r.targetLock),de=this.fpVisualActive?z.clone().addScaledVector(h,2.25).addScaledVector(u,.92).addScaledVector(Y,-.54):this.pos.clone().addScaledVector(u,1.2).addScaledVector(h,1.6),Se=ee.clone().sub(de).normalize(),De=this.launchTimer<=.15&&!f,He=this.grimoire.getActiveSlotSpellId("primary"),J=this.grimoire.getActiveSlotSpellId("heavy"),se=this.grimoire.getActiveSlotSpellId("signature"),be=this.perfectDodgeTimer>0?18:34;if(se==="fuga")if(De&&i.wasSalvoPressed()&&this.salvoCooldown<=0&&!this.isDrawingFuga&&(this.mana>=be||r.infiniteMana))this.isDrawingFuga=!0,this.fugaDrawTimer=0,r.infiniteMana||(this.mana=Math.max(0,this.mana-be)),this.energyStripFlash=1,this.audio.playFugaOpen(),this.hooks.onEpicNotice("「開」 FUGA · OPEN!","gold");else if(this.isDrawingFuga){this.fugaDrawTimer+=e;const q=U.clamp(this.fugaDrawTimer/this.fugaDrawDuration,0,1),j=this.fpVisualActive?z.clone().addScaledVector(h,2.65).addScaledVector(u,.22).addScaledVector(Y,-.24):this.pos.clone().addScaledVector(h,3.1).add(new x(0,.65,0));this.hooks.onFugaBowDraw(!0,j,h,q,this.fpVisualActive,e);const ie=i.wasSalvoPressed()&&this.fugaDrawTimer>=.3;if(this.fugaDrawTimer>=this.fugaDrawDuration||ie){this.isDrawingFuga=!1,this.fugaDrawTimer=0,this.salvoCurrentMaxCd=7.5,this.salvoCooldown=7.5,this.hooks.onFugaBowDraw(!1,j,h,0,this.fpVisualActive,e);const le=this.fpVisualActive?z.clone().addScaledVector(h,3):this.pos.clone().addScaledVector(h,3.8).add(new x(0,.65,0)),fe=ee.clone().sub(le).normalize();this.fpRightRecoil=1.6,this.fpPitchKick=Math.min(.085,this.fpPitchKick+.05),this.vel.addScaledVector(fe,-18),this.hooks.onExecuteFuga({origin:le,direction:fe,aimPoint:ee.clone()})}}else this.hooks.onFugaBowDraw(!1,this.pos,h,0,this.fpVisualActive,e);else this.isDrawingFuga&&(this.isDrawingFuga=!1,this.fugaDrawTimer=0,this.hooks.onFugaBowDraw(!1,this.pos,h,0,this.fpVisualActive,e));const ue=this.perfectDodgeTimer>0?18:38,Re=[0,-.24,.24,-.08];if(se==="world_cutting_slash")if(De&&i.wasSalvoPressed()&&this.salvoCooldown<=0&&!this.isChantingWcs&&(this.mana>=ue||r.infiniteMana))this.isChantingWcs=!0,this.wcsChantTimer=0,this.wcsChantStage=1,this.wcsTiltRad=Re[this.wcsSlashIndex%Re.length],this.wcsSlashIndex++,r.infiniteMana||(this.mana=Math.max(0,this.mana-ue)),this.energyStripFlash=1,this.audio.playWcsChant(1),this.hooks.onCameraShake(.22),this.hooks.onEpicNotice("「龍鱗」 DRAGON SCALES","crimson");else if(this.isChantingWcs){const q=this.wcsTiltRad,j=Y.clone().multiplyScalar(Math.cos(q)).addScaledVector(u,Math.sin(q)).normalize();this.wcsChantTimer+=t;const ie=U.clamp(this.wcsChantTimer/this.wcsChantDuration,0,1);this.wcsChantStage===1&&this.wcsChantTimer>=.31&&(this.wcsChantStage=2,this.audio.playWcsChant(2),this.hooks.onCameraShake(.32),this.hooks.onChroma(.45),this.hooks.onEpicNotice("「反発」 RECOIL","crimson")),this.wcsChantStage===2&&this.wcsChantTimer>=.62&&(this.wcsChantStage=3,this.audio.playWcsChant(3),this.hooks.onCameraShake(.42),this.hooks.onChroma(.75),this.hooks.onEpicNotice("「番の流星」 TWIN METEORS","violet"));const le=this.fpVisualActive?z.clone().addScaledVector(h,3.15).addScaledVector(Y,-.14):this.pos.clone().addScaledVector(h,3.6).add(new x(0,.75,0));this.hooks.onWcsChant(!0,le,h,j,ie,this.fpVisualActive,t);const fe=i.wasSalvoPressed()&&this.wcsChantTimer>=.68;if(this.wcsChantTimer>=this.wcsChantDuration||fe){const Ce=this.perfectDodgeTimer>0;this.isChantingWcs=!1,this.wcsChantTimer=0,this.wcsChantStage=0,this.salvoCurrentMaxCd=8.5,this.salvoCooldown=8.5,this.hooks.onWcsChant(!1,le,h,j,0,this.fpVisualActive,e);const B=this.fpVisualActive?z.clone().addScaledVector(h,2.2):this.pos.clone().addScaledVector(h,2.6).add(new x(0,.6,0)),ae=ee.clone().sub(B).normalize(),G=new x().crossVectors(ae,j);G.lengthSq()>1e-4?G.normalize():G.copy(u);const Z=new x().crossVectors(G,ae).normalize();this.fpRightRecoil=1.9,this.fpPitchKick=Math.min(.095,this.fpPitchKick+.062),this.vel.addScaledVector(ae,-24),this.hooks.onExecuteWorldCuttingSlash({origin:B,direction:ae,planeNormal:Z,tiltRad:this.wcsTiltRad,isOvercharge:Ce})}}else this.hooks.onWcsChant(!1,this.pos,h,Y,0,this.fpVisualActive,e);else this.isChantingWcs&&(this.isChantingWcs=!1,this.wcsChantTimer=0,this.wcsChantStage=0,this.hooks.onWcsChant(!1,this.pos,h,Y,0,this.fpVisualActive,e));const Ie=this.perfectDodgeTimer>0?12:24;if(se==="homing_zoltraak_barrage"&&De&&i.wasSalvoPressed()&&this.salvoCooldown<=0&&this.salvoShotsLeft<=0&&(this.mana>=Ie||r.infiniteMana)&&(this.salvoCurrentMaxCd=this.salvoMaxCooldown,this.salvoCooldown=this.salvoMaxCooldown,this.salvoShotsLeft=12,this.salvoShotIndex=0,this.salvoFireTimer=.08,this.salvoVisTimer=1.25,r.infiniteMana||(this.mana=Math.max(0,this.mana-Ie)),this.energyStripFlash=1,this.audio.playSalvoSummon(),this.hooks.onCameraShake(.36),this.hooks.onChroma(.42)),this.salvoShotsLeft>0||this.salvoVisTimer>0){const q=U.clamp((1.25-this.salvoVisTimer)/.14,0,1),j=this.salvoShotsLeft>0?1:U.clamp(this.salvoVisTimer/.42,0,1),ie=Math.min(q,j)*.96;for(let le=0;le<this.salvoSigils.length;le++){const fe=this.salvoSigilOffsets[le],Ce=this.salvoSigils[le];this.salvoPulse[le]=Math.max(0,this.salvoPulse[le]-e*5.2);const B=.72+q*.28+this.salvoPulse[le]*.12,ae=Math.sin(this.energyPulseTime*7+le*.9)*.18,G=this.fpVisualActive?z.clone().addScaledVector(u,fe.x*.96*B).addScaledVector(Y,(fe.y-3)*.72*B+ae).addScaledVector(h,3.6+le%4*.35):this.pos.clone().addScaledVector(u,fe.x*B).addScaledVector(Y,(fe.y-1.2)*B+ae).addScaledVector(h,fe.z);Ce.mesh.visible=ie>.02,Ce.mesh.position.copy(G),Ce.mesh.lookAt(n),Ce.setOpacity(ie),Ce.setCharge(.55+this.salvoPulse[le]*.45),Ce.mesh.scale.setScalar((.55+q*.45)*(1+this.salvoPulse[le]*.36)),Ce.update(e)}if(this.salvoShotsLeft>0&&(this.salvoFireTimer-=e,this.salvoFireTimer<=0)){const le=this.salvoShotIndex%this.salvoSigils.length,fe=this.salvoSigilOffsets[le],Ce=this.salvoSigils[le].mesh.position.clone(),B=h.clone().multiplyScalar(.56).addScaledVector(u,fe.fanX*.72).addScaledVector(Y,fe.fanY*.56).normalize(),ae=new x().crossVectors(B,h).normalize();ae.lengthSq()<.01&&ae.copy(Y),this.projectiles.spawnBolt({team:"player",style:"arcane_lance",origin:Ce,direction:B,speed:136,damage:20,knockbackForce:54,radius:.78,homingStrength:5.5,curveAxis:ae,curveStrength:1.5,explosiveScale:2.15,withTrail:!0,trailAge:.58,trailWidth:.62,colorCore:16056319,colorGlow:3990271}),this.salvoPulse[le]=1,this.audio.playMagicBolt(!1),this.salvoShotsLeft--,this.salvoShotIndex++,this.salvoFireTimer=.052,this.salvoShotsLeft===0&&(this.salvoVisTimer=Math.max(this.salvoVisTimer,.42))}}else for(let q=0;q<this.salvoSigils.length;q++)this.salvoSigils[q].mesh.visible&&(this.salvoSigils[q].mesh.visible=!1);if(He==="cleave"&&De&&i.isFireHeld()&&!this.isChargingBeam&&!this.isChargingDismantle&&this.boltFireTimer<=0){const q=this.perfectDodgeTimer>0||this.blinkCleaveBoostTimer>0,j=this.hooks.onExecuteCleave({origin:de,direction:Se,aimPoint:ee,slashIndex:this.cleaveSlashIndex++,isOvercharge:q});this.boltFireTimer=j?.24:.145,this.fpRightRecoil=Math.min(1.35,this.fpRightRecoil+(j?.92:.52)),this.fpPitchKick=Math.min(.055,this.fpPitchKick+(j?.022:.01)),this.castSigil.setPalette("crimson"),this.castSigil.setOpacity(j?.92:.62),this.castSigil.mesh.scale.setScalar(j?1.15:.72)}else He==="zoltraak_rapid"&&De&&i.isFireHeld()&&!this.isChargingBeam&&!this.isChargingDismantle&&this.boltFireTimer<=0&&(this.projectiles.spawnBolt({team:"player",style:"arcane_lance",origin:de,direction:Se,speed:162,damage:11,knockbackForce:32,radius:.72,homingStrength:r.targetLock?3.5:2.4,explosiveScale:1.75,withTrail:!0,colorCore:16056063,colorGlow:3526911}),this.audio.playMagicBolt(!1),this.boltFireTimer=.135,this.fpRightRecoil=1,this.fpPitchKick=Math.min(.032,this.fpPitchKick+.011),this.castSigil.setPalette("cyan"),this.castSigil.setOpacity(.84),this.castSigil.setCharge(.35),this.castSigil.mesh.scale.setScalar(.56));const Ve=J==="giant_zoltraak_beam"&&De&&i.isBeamChargeHeld(),ke=this.perfectDodgeTimer>0,Ke=ke?12:30;if(Ve&&(this.mana>=(ke?10:24)||r.infiniteMana||this.isChargingBeam)){this.isChargingBeam||(this.isChargingBeam=!0,this.beamCharge=0,this.beamChargeSoundPlayed=!1),this.beamChargeSoundPlayed||(this.audio.playBeamCharge(),this.beamChargeSoundPlayed=!0);const q=ke?.12:this.beamChargeTime;if(this.beamCharge=Math.min(1,this.beamCharge+e/q),this.castSigil.setPalette("cyan"),this.castSigil.setOpacity(.96),this.castSigil.setCharge(this.beamCharge),this.castSigil.mesh.scale.setScalar(.65+this.beamCharge*(ke?1.55:1.2)),this.beamCharge>=1){const j=this.fpVisualActive?z.clone().addScaledVector(h,2.75).addScaledVector(Y,-.34):this.pos.clone().addScaledVector(h,2.8),ie=ee.clone().sub(j).normalize();this.projectiles.spawnBeam({team:"player",origin:j,direction:ie,maxLength:520,radius:ke?2.85:2.3,duration:ke?.82:.65,damagePerSecond:ke?195:155,knockbackForce:ke?185:155,massive:!0,colorCore:16777215,colorOuter:ke?7272703:3528447}),r.infiniteMana||(this.mana=Math.max(0,this.mana-Ke)),ke&&(this.perfectDodgeTimer=0),this.fpRightRecoil=1.4,this.fpPitchKick=Math.min(.085,this.fpPitchKick+.055),this.vel.addScaledVector(ie,-22),this.hooks.onCameraShake(ke?1.28:1.05),this.hooks.onChroma(ke?1.25:1),this.hooks.onFlash(ke?.3:.24),this.isChargingBeam=!1,this.beamCharge=0}}else this.isChargingBeam&&(this.isChargingBeam=!1,this.beamCharge=0);const ht=J==="dismantle"&&De&&i.isBeamChargeHeld(),I=ke?12:28,wt=this.mana>=(ke?10:22)||r.infiniteMana||this.isChargingDismantle,Qe=this.vel.dot(u),Ze=U.clamp(-Qe*.0022+.045,-.22,.22);this.isChargingDismantle?this.dismantleTiltRad=U.lerp(this.dismantleTiltRad,Ze,1-Math.exp(-5*e)):this.dismantleTiltRad=Ze;const Be=Y.clone().multiplyScalar(Math.cos(this.dismantleTiltRad)).addScaledVector(u,Math.sin(this.dismantleTiltRad)).normalize(),dt=()=>{const q=this.fpVisualActive?z.clone().addScaledVector(h,1.5):this.pos.clone().add(new x(0,.8,0)),j=ee.clone().sub(q).normalize();r.infiniteMana||(this.mana=Math.max(0,this.mana-I)),ke&&(this.perfectDodgeTimer=0),this.fpRightRecoil=1.55,this.fpPitchKick=Math.min(.09,this.fpPitchKick+.055),this.vel.addScaledVector(j,-14),this.hooks.onDismantlePreview(!1,q,j,Be,0,!1),this.hooks.onExecuteDismantle({origin:q,direction:j,planeNormal:Be.clone(),tiltRad:this.dismantleTiltRad,isOvercharge:ke}),this.isChargingDismantle=!1,this.dismantleCharge=0,this.dismantleChargeSoundPlayed=!1};if(ht&&wt){this.isChargingDismantle||(this.isChargingDismantle=!0,this.dismantleCharge=0,this.dismantleChargeSoundPlayed=!1),this.dismantleChargeSoundPlayed||(this.audio.playDismantleCharge(),this.dismantleChargeSoundPlayed=!0);const q=ke?.11:this.dismantleChargeTime;this.dismantleCharge=Math.min(1,this.dismantleCharge+e/q);const j=this.fpVisualActive?z.clone().addScaledVector(h,6.2).addScaledVector(Y,-.15):this.pos.clone().addScaledVector(h,7.5).add(new x(0,.8,0));this.hooks.onDismantlePreview(!0,j,h,Be,this.dismantleCharge,ke),this.castSigil.setPalette("crimson"),this.castSigil.setOpacity(.88),this.castSigil.setCharge(this.dismantleCharge),this.castSigil.mesh.scale.setScalar(.55+this.dismantleCharge*.9),ke&&this.dismantleCharge>=1&&dt()}else this.isChargingDismantle?this.dismantleCharge>=.42&&De?dt():(this.isChargingDismantle=!1,this.dismantleCharge=0,this.dismantleChargeSoundPlayed=!1,this.hooks.onDismantlePreview(!1,this.pos,h,Be,0,!1)):this.hooks.onDismantlePreview(!1,this.pos,h,Be,0,!1);const Fe=Math.hypot(this.vel.x,this.vel.z),k=U.clamp((Fe-2)/24,0,1),C=this.movementMode==="ground"&&this.isGrounded&&this.slideTimer<=0?(.5-.5*Math.cos(this.walkCycle*2))*(this.isSprinting?.22:.13)*k:0,X=this.slideTimer>0?-.56:0,te=1-Math.exp(-15*e);this.smoothBobY=U.lerp(this.smoothBobY,C,te),this.smoothSlideDropY=U.lerp(this.smoothSlideDropY,X,te);const ne=(this.slideTimer>0?-.7:0)-this.landingDip*.36+this.smoothBobY*.55;this.fpCameraOffsetY=U.lerp(this.fpCameraOffsetY,ne,1-Math.exp(-14*e)),this.group.position.copy(this.pos),this.group.position.y+=this.smoothBobY+this.smoothSlideDropY;const Q=this.squashTimer*.42,Le=this.jumpStretchTimer*.45;if(this.slideTimer>0?this.targetScale.set(1.08,.72,1.14):Le>.01?this.targetScale.set(1-Le*.18,1+Le*.28,1-Le*.18):Q>.01?this.targetScale.set(1+Q*.32,1-Q*.26,1+Q*.32):this.targetScale.set(1,1,1),this.visualScale.lerp(this.targetScale,1-Math.exp(-18*e)),this.group.scale.copy(this.visualScale),this.launchTimer>0){this.group.rotation.x+=this.tumbleSpin.x*e,this.group.rotation.y+=this.tumbleSpin.y*e,this.group.rotation.z+=this.tumbleSpin.z*e;const q=L!==null&&this.pos.y-L.y<=this.radius+1.1,j=Math.exp(-(q?2.6:.52)*e);this.ragdollAngVel.multiplyScalar(j);const ie=this.ragdollAngVel.length();ie>.01&&(this.ragdollAxisTmp.copy(this.ragdollAngVel).divideScalar(ie),this.ragdollDeltaQuat.setFromAxisAngle(this.ragdollAxisTmp,ie*e),this.ragdollQuat.multiply(this.ragdollDeltaQuat).normalize()),this.ragdollBlend=Math.min(1,this.ragdollBlend+e*12)}else{const q=this.vel.dot(u),j=this.vel.dot(h);let ie=U.clamp(-q*.012,-.48,.48),le=U.clamp(-j*.008,-.34,.34);this.movementMode==="ground"&&(this.slideTimer>0?(le=.66,ie=U.clamp(-q*.016,-.32,.32)):this.isGrounded?(le=U.clamp(-j*(this.isSprinting?.008:.005),-.3,.14),ie+=Math.sin(this.walkCycle)*(this.isSprinting?.06:.032)*k):le=U.clamp(-j*.0055+this.vel.y*.004,-.26,.22)),this.group.rotation.order="YXZ",this.group.rotation.y=this.yaw;const fe=1-Math.exp(-11.5*e);this.group.rotation.z=U.lerp(this.group.rotation.z,ie,fe),this.group.rotation.x=U.lerp(this.group.rotation.x,le,fe),this.ragdollBlend>.001&&(this.ragdollBlend*=Math.exp(-10.5*e),this.ragdollBlend<.005&&(this.ragdollBlend=0))}this.bodyMat.emissive.setHex(this.hurtInvuln>0?16777215:3868672),this.energyPulseTime+=e,this.energyStripFlash=Math.max(0,this.energyStripFlash-e*5.2);const Me=r.infiniteMana?1:U.clamp(this.mana/this.maxMana,0,1),Ae=Math.max(.03,Me),et=1-Math.exp(-16*e);if(this.energyBarMesh.scale.y=U.lerp(this.energyBarMesh.scale.y,Ae,et),this.energyBarMesh.scale.x=1+this.energyStripFlash*.28+(this.isChargingBeam?this.beamCharge*.22:0),this.perfectDodgeTimer>0){const q=.5+.5*Math.sin(this.energyPulseTime*22);this.energyBarMat.color.setRGB(.62+.38*q,.96,.72+.28*(1-q))}else if(this.isChargingBeam){const q=.5+.5*Math.sin(this.energyPulseTime*28);this.energyBarMat.color.setRGB(.68+.32*q,.96,1)}else if(this.energyStripFlash>.05)this.energyBarMat.color.setRGB(.76+.24*(1-this.energyStripFlash),.96,1);else if(!r.infiniteMana&&Me<.25){const q=.5+.5*Math.sin(this.energyPulseTime*18);this.energyBarMat.color.setRGB(1,.52+.48*q,.38+.62*q)}else this.energyBarMat.color.setHex(16777215);if(this.ribbon.addPoint(this.pos),this.ribbon.update(e,s.position),this.castSigil.update(e),this.grimoireSwapTimer>0){this.grimoireSwapTimer=Math.max(0,this.grimoireSwapTimer-e);const q=1-this.grimoireSwapTimer/this.grimoireSwapDur,j=Math.sin(q*Math.PI)*.94;this.grimoireSwapSigil.mesh.visible=j>.02,this.grimoireSwapSigil.setOpacity(j),this.grimoireSwapSigil.setCharge(.55+(1-q)*.45),this.fpVisualActive?(this.grimoireSwapSigil.mesh.position.copy(z).addScaledVector(h,2.35+q*1.45).addScaledVector(Y,-.18),this.grimoireSwapSigil.mesh.lookAt(ee),this.grimoireSwapSigil.mesh.scale.setScalar(.32+q*.72)):(this.grimoireSwapSigil.mesh.position.copy(this.pos),this.grimoireSwapSigil.mesh.rotation.set(Math.PI/2,0,q*4.5),this.grimoireSwapSigil.mesh.scale.setScalar(.55+q*1.35)),this.grimoireSwapSigil.update(e*(this.grimoireSwapDeck==="B"?-3.4:3.4))}else this.grimoireSwapSigil.mesh.visible&&(this.grimoireSwapSigil.mesh.visible=!1);const re=this.grimoire.getActiveDeckId()==="B"?"violet":"cyan";if(this.fpVisualActive){this.castSigil.setOpacity(0),this.castSigil.mesh.visible=!1;const q=this.isChargingBeam?this.beamCharge:this.isChargingDismantle?this.dismantleCharge:0,j=this.isChargingBeam||this.isChargingDismantle,ie=Math.sin(this.energyPulseTime*3.2)*.032,le=Math.cos(this.energyPulseTime*2.1)*.022,fe=U.clamp(this.vel.length()/120,0,1),Ce=this.isChargingDismantle?U.lerp(.96,1.38,q)+this.fpSwayX+le:U.lerp(.96,.04,q)+this.fpSwayX+le,B=U.lerp(-.56,-.24,q)+this.fpSwayY+ie,ae=U.lerp(2.28,2.55,q)-this.fpRightRecoil*.28-fe*.14,G=z.clone().addScaledVector(h,ae).addScaledVector(u,Ce).addScaledVector(Y,B),Z=this.isChargingDismantle?"crimson":this.perfectDodgeTimer>0?"gold":re;this.fpRightFocusSigil.mesh.visible=this.launchTimer<=.1,this.fpRightFocusSigil.mesh.position.copy(G),this.fpRightFocusSigil.mesh.lookAt(ee),this.fpRightFocusSigil.setPalette(Z),this.fpRightFocusSigil.setOpacity(j?.95:.42+this.fpRightRecoil*.54+(this.perfectDodgeTimer>0?.22:0)),this.fpRightFocusSigil.setCharge(j?q:.22+this.fpRightRecoil*.65+(this.perfectDodgeTimer>0?.35:0)),this.fpRightFocusSigil.mesh.scale.setScalar(j?.92+q*(this.perfectDodgeTimer>0?1.25:.95):.76+this.fpRightRecoil*.28),this.fpRightFocusSigil.update(e*(1.2+q*2.2+this.fpRightRecoil*1.8));const ce=this.isChargingDismantle?U.lerp(-1.04,-1.38,q)+this.fpSwayX*.85-le:U.lerp(-1.04,-.04,q)+this.fpSwayX*.85-le,he=U.lerp(-.66,-.24,q)+this.fpSwayY*.85-ie*.8,Ne=U.lerp(2.18,2.88,q)-fe*.12,st=z.clone().addScaledVector(h,Ne).addScaledVector(u,ce).addScaledVector(Y,he),yt=this.launchTimer<=.1&&(j||this.perfectDodgeTimer>0||this.salvoShotsLeft>0);this.fpLeftFocusSigil.mesh.visible=yt,yt&&(this.fpLeftFocusSigil.mesh.position.copy(st),this.fpLeftFocusSigil.mesh.lookAt(ee),this.fpLeftFocusSigil.setPalette(Z),this.fpLeftFocusSigil.setOpacity(j?.84:.48),this.fpLeftFocusSigil.setCharge(j?q*.9:.35),this.fpLeftFocusSigil.mesh.scale.setScalar(j?.72+q*.88:.68),this.fpLeftFocusSigil.update(-e*(1.1+q*2)))}else{this.castSigil.mesh.visible=!0;const q=this.pos.clone().addScaledVector(h,2.5).addScaledVector(u,this.isChargingBeam||this.isChargingDismantle?0:.9);if(this.castSigil.mesh.position.copy(q),this.castSigil.mesh.lookAt(ee),!this.isChargingBeam&&!this.isChargingDismantle&&this.boltFireTimer<=0){const j=this.castSigil.getOpacity();this.castSigil.setOpacity(Math.max(0,j-e*4.5))}}const Te=this.vel.length();Te>44&&Math.random()<Math.min(.85,(Te-38)*.015)&&this.sonicBooms.spawnWindStreak(this.pos,this.vel),this.audio.updateWind(Te)}computeAimPoint(e,t,i){const s=new x(0,0,-1).applyQuaternion(e.quaternion).normalize(),n=t.clone().sub(e.position),a=n.length();if(a>3&&a<380&&s.dot(n.clone().divideScalar(a))>(i?.955:.99))return t.clone();const r=this.world.raycast(e.position,s,380);return r?r.point:e.position.clone().addScaledVector(s,240)}processAutoDefenseAndDamage(e,t){const i=t.autoDefense&&this.launchTimer<=0&&(this.mana>=3||t.infiniteMana);for(let s=this.projectiles.bolts.length-1;s>=0;s--){const n=this.projectiles.bolts[s];if(!n.active||n.team!=="boss"||n.dispersed)continue;const a=n.pos.clone().addScaledVector(n.vel,e);if(!n.piercesDefense){i&&this.hexShields.planDefenseForThreat(this.pos,n.id,n.pos,n.vel,"player",7792383);const u=n.style==="curved_arc"?"heavy":"bolt",d=this.hexShields.interceptBolt(n.pos,a,n.radius,"player",u);if(d){this.projectiles.absorbBoltOnShield(n,d.point,d.normal),this.audio.playHexDeflect(!1),this.autoDeflectCount++,this.energyStripFlash=1,t.infiniteMana||(this.mana=Math.max(0,this.mana-1.8)),this.hooks.onCameraShake(.08);continue}}const r=a.clone().sub(n.pos),l=r.lengthSq();let c=n.pos;if(l>1e-6){const u=U.clamp(this.pos.clone().sub(n.pos).dot(r)/l,0,1);c=n.pos.clone().addScaledVector(r,u)}if(this.pos.distanceTo(c)<this.radius+n.radius+(n.heavyOrb?2.4:.45)){const u=n.vel.clone().normalize();if(n.heavyOrb){const d=u.clone().negate();this.hexShields.spawnCluster(this.pos.clone().addScaledVector(d,3.6),d,{team:"player",scale:4.2,duration:.45,shatter:!0,sparkCount:24}),this.sonicBooms.spawnClashStarburst(this.pos,this.pos.clone().addScaledVector(d,20),9.5),this.audio.playShieldBreak(),this.explosions.spawn(this.pos,13.5,1.05),this.audio.playExplosion(2),this.hooks.onImpactFrame("halftone",.17,this.pos),this.hooks.onHitstop(.145);const p=u.clone().multiplyScalar(n.knockbackForce);p.y=Math.min(p.y,-38),this.launchPlayer(n.damage,p,1.55,!0,t,!0)}else{this.explosions.spawn(c,3.6,.48),this.audio.playExplosion(.95),this.hooks.onImpactFrame("silhouette",.125,c),this.hooks.onHitstop(.105);const d=u.clone().multiplyScalar(Math.max(125,n.knockbackForce));d.y+=10,this.launchPlayer(n.damage,d,.95,!1,t,!0)}this.projectiles.removeBoltAt(s)}}for(const s of this.projectiles.beams){if(!s.active||s.team!=="boss"||s.inClash)continue;i&&this.hexShields.planDefenseForBeam(this.pos,s.origin,s.dir,s.fullLength,s.radius,s.massive,"player",7792895);const n=this.hexShields.interceptBeam(s.origin,s.dir,s.fullLength,"player");if(n){this.projectiles.truncateBeamAtShield(s,n.distance,n.point),t.infiniteMana||(this.mana=Math.max(0,this.mana-(s.massive?44:24)*e)),this.beamShieldTick<=0&&(this.hexShields.pulseBarrierHit(n.barrierIndex,n.point,n.normal,"beam"),this.audio.playHexDeflect(!1),this.autoDeflectCount++,this.energyStripFlash=1,this.hooks.onCameraShake(s.massive?.38:.2),this.beamShieldTick=.13),this.vel.addScaledVector(s.dir,(s.massive?26:14)*e);const u=!t.infiniteMana&&this.mana<=1,d=s.massive&&s.shieldBlockAge>.28&&!(t.infiniteMana&&t.godMode);if(u||d)this.hexShields.shatterBarrierAt(n.barrierIndex),this.audio.playShieldBreak(),s.blockedByShield=!1,s.length=s.fullLength;else continue}const a=this.pos.clone().sub(s.origin),r=U.clamp(a.dot(s.dir),0,s.length),c=s.origin.clone().addScaledVector(s.dir,r).distanceTo(this.pos),h=s.radius*1.15+this.radius;if(c<h){s.hasTriggeredImpact||(s.hasTriggeredImpact=!0,this.audio.playShieldBreak(),this.hexShields.spawnCluster(this.pos.clone().addScaledVector(s.dir,-4.4),s.dir.clone().negate(),{team:"player",scale:4.8,duration:.45,shatter:!0,sparkCount:22}),this.explosions.spawn(this.pos,s.massive?12.5:8.5,.95,"energy_clash"),this.audio.playExplosion(1.9),this.hooks.onImpactFrame("halftone",.175,this.pos),this.hooks.onHitstop(.15));const u=s.dir.clone().multiplyScalar(s.knockbackForce);u.y=Math.min(u.y+2,-16),this.launchPlayer(s.damagePerSecond*.42,u,s.massive?1.55:1.15,!0,t,!0)}}}launchPlayer(e,t,i,s,n,a=!1){if(this.hurtInvuln>0)return;n.godMode||(this.hp=Math.max(0,this.hp-e)),this.hurtInvuln=s?.65:.35,this.launchTimer=Math.max(this.launchTimer,i),this.launchElapsed=0,this.launchHeavy=s,this.launchOriginPos.copy(this.pos),this.slamCooldown=0,this.wasWallSlammed=!1,this.isChargingBeam=!1,this.beamCharge=0,a?(this.vel.set(0,0,0),this.pendingLaunchVel=t.clone()):(this.vel.copy(t),this.pendingLaunchVel=null),this.tumbleSpin.set((Math.random()-.5)*16+8,(Math.random()-.5)*14,(Math.random()-.5)*16+7),this.ragdollBlend<.25&&this.ragdollQuat.setFromEuler(new Tt(this.pitch,this.yaw,0,"YXZ"));const r=t.clone().normalize(),l=this.getCameraForward(),c=this.getCameraRight(),h=-r.dot(l),u=r.dot(c),d=s?6.8:4.6,p=(Math.abs(h)>.25?Math.sign(h):1)*d*(.72+Math.random()*.38),m=(Math.abs(u)>.2?-Math.sign(u):Math.random()<.5?1:-1)*d*(.62+Math.random()*.42),v=(Math.random()-.5)*d*.55;this.ragdollAngVel.set(p,v,m),this.ragdollBlend=1,this.hooks.onCameraShake(s?1.75:.85),this.hooks.onChroma(s?1.65:.85),this.hooks.onFlash(s?.36:.16)}checkPerfectDodgeThreat(){for(const e of this.projectiles.bolts){if(!e.active||e.team!=="boss"||e.dispersed)continue;const t=e.heavyOrb?20:12;if(e.pos.distanceTo(this.pos)<=t)return!0}for(const e of this.projectiles.beams){if(!e.active||e.team!=="boss"||e.inClash)continue;const t=this.pos.clone().sub(e.origin),i=U.clamp(t.dot(e.dir),0,e.length);if(e.origin.clone().addScaledVector(e.dir,i).distanceTo(this.pos)<=e.radius+8)return!0}return!1}onBeamClashOutcome(e,t,i,s){const n=this.pos.clone().sub(i);if(n.lengthSq()<.01&&n.set(0,0,1),n.normalize(),e==="player_win")this.mana=Math.min(this.maxMana,this.mana+25),this.energyStripFlash=1,this.vel.copy(n).multiplyScalar(28),this.hurtInvuln=Math.max(this.hurtInvuln,.5);else if(e==="boss_win"){const a=n.clone().negate();this.hexShields.spawnCluster(this.pos.clone().addScaledVector(a,3.6),a,{team:"player",scale:4.8,duration:.45,shatter:!0,sparkCount:24}),this.audio.playShieldBreak(),this.explosions.spawn(this.pos,13,1.05,"energy_clash"),this.hooks.onImpactFrame("halftone",.175,this.pos),this.hooks.onHitstop(.145);const r=n.multiplyScalar(175);r.y=Math.min(r.y,-18),this.launchPlayer(24,r,1.45,!0,s,!0)}else this.explosions.spawn(t,10.5,.92,"energy_clash"),this.vel.copy(n).multiplyScalar(58).add(new x(0,10,0)),this.hooks.onCameraShake(1.1),this.hooks.onFlash(.28)}}class kv{pos=new x(0,34,-52);vel=new x;radius=3.2;hp=2400;maxHp=2400;phase=1;stateLabel="ARCANE SOVEREIGN";isTelegraphingBigAttack=!1;targetPos=new x(0,34,-52);smoothTarget=new x(0,34,-52);repositionTimer=3.2;elapsedTime=0;attackMode="idle";attackTimer=.85;subTimer=0;shotsRemaining=0;lastAttack="idle";queuedSignatureAttack=null;beamAimPoint=new x;beamIsCyan=!1;hurtFlash=0;shieldCooldown=0;beamDamageTick=0;cageNodes=[];cagePhase="inactive";cageTimer=0;cageTelegraphDur=.85;cageFadeDur=.52;cageCenter=new x;cageBaseAngle=0;skySigilMain;skySigilInner;skySigilCore;skySlots=[];skyPhase="inactive";skyTimer=0;skyDropTimer=0;skyDropsRemaining=0;skyAscendDur=.88;skyFadeDur=.85;skySigilCenter=new x;skySlantDir=new ge(1,0);launchTimer=0;staggerMeter=0;hasSlammedThisLaunch=!1;tumbleSpin=new x;pendingLaunchVel=null;lookMatrix=new qe;targetQuat=new vt;upVec=new x(0,1,0);group;bodyMesh;bodyMat;phase2CrackMesh;phase2CrackMat;phase2Halo;phase2HaloMat;phase3Halo;phase3HaloMat;phase3Wings;mainSigil;outerSigil;trail;telegraphLine;telegraphMat;funnels=[];world;destruction;audio;hexShields;explosions;projectiles;hooks;vantagePoints=[new x(0,36,-54),new x(-54,34,-34),new x(56,42,-48),new x(0,50,-86),new x(-68,32,14),new x(70,36,12),new x(0,40,-18)];constructor(e,t,i,s,n,a,r,l){this.world=t,this.destruction=i,this.audio=s,this.hexShields=n,this.explosions=a,this.projectiles=r,this.hooks=l,this.group=new Ye;const c=new _t(4.4,4.4,4.4);this.bodyMat=new Bt({color:1973542,emissive:2757640,roughness:.42,metalness:.32}),this.bodyMesh=new W(c,this.bodyMat),this.bodyMesh.castShadow=!0,this.group.add(this.bodyMesh);const h=new zd(new _t(4.52,4.52,4.52));this.phase2CrackMat=new ri({color:16752690,transparent:!0,opacity:.92,blending:ve}),this.phase2CrackMesh=new Oi(h,this.phase2CrackMat),this.phase2CrackMesh.visible=!1,this.bodyMesh.add(this.phase2CrackMesh),this.phase2HaloMat=new we({color:16755256,transparent:!0,opacity:.78,blending:ve,depthWrite:!1}),this.phase2Halo=new W(new Wi(4.95,.13,8,40),this.phase2HaloMat),this.phase2Halo.rotation.x=Math.PI*.38,this.phase2Halo.visible=!1,this.group.add(this.phase2Halo),this.phase3HaloMat=new we({color:16723044,transparent:!0,opacity:.86,blending:ve,depthWrite:!1}),this.phase3Halo=new W(new Wi(6.45,.16,8,48),this.phase3HaloMat),this.phase3Halo.rotation.x=-Math.PI*.28,this.phase3Halo.visible=!1,this.group.add(this.phase3Halo),this.phase3Wings=new Ye;const u=new Xs(1,0),d=new we({color:16726904,transparent:!0,opacity:.85,blending:ve,depthWrite:!1}),p=[[-4.6,2.2,-1.6,.55],[4.6,2.2,-1.6,-.55],[-4.2,-2,-1.8,1.05],[4.2,-2,-1.8,-1.05]];for(const[y,S,M,A]of p){const w=new W(u,d);w.position.set(y,S,M),w.scale.set(.55,3.6,.28),w.rotation.z=A,this.phase3Wings.add(w)}this.phase3Wings.visible=!1,this.group.add(this.phase3Wings),this.group.position.copy(this.pos),e.add(this.group),this.mainSigil=new Zt("gold",5.8),e.add(this.mainSigil.mesh),this.outerSigil=new Zt("crimson",9.6),this.outerSigil.setOpacity(.32),e.add(this.outerSigil.mesh),this.trail=new Kr(e,{maxPoints:34,width:.62,maxAge:.65,color:16751421,minSpacing:.85});const m=new it().setFromPoints([new x,new x(0,0,-1)]);this.telegraphMat=new ri({color:16755251,transparent:!0,opacity:.85}),this.telegraphLine=new Ls(m,this.telegraphMat),this.telegraphLine.visible=!1,e.add(this.telegraphLine);const v=new Xs(1,0);for(let y=0;y<6;y++){const S=y%2===0?"blue_beam":"pink_orb",M=S==="pink_orb",A=new Bt({color:M?16743400:5691647,emissive:M?14235903:1476863,emissiveIntensity:1.85,roughness:.18}),w=new W(v,A);e.add(w);const T=new Zt(M?"violet":"cyan",M?2.8:3.5);T.setOpacity(1),T.setCharge(.65),e.add(T.mesh);const E=new it().setFromPoints([new x,new x]),_=new ri({color:M?16731816:16739115,transparent:!0,opacity:.72}),b=new Ls(E,_);e.add(b),this.funnels.push({mesh:w,sigil:T,tether:b,kind:S,angle:y/6*Math.PI*2,orbitRadius:11+y%3*3.8,heightOffset:(y%2===0?1:-1)*(3.2+y%3*1.1),fireTimer:.9+y*.42,beamCooldown:2.2+y*.7,active:y<4})}for(let y=0;y<6;y++){const S=new Zt("crimson",3.4);S.setOpacity(0),S.mesh.visible=!1,e.add(S.mesh);const M=new it().setFromPoints([new x,new x(0,0,-1)]),A=new ri({color:16734754,transparent:!0,opacity:.9}),w=new Ls(M,A);w.visible=!1,e.add(w),this.cageNodes.push({sigil:S,line:w,lineMat:A,origin:new x,dir:new x(0,0,-1)})}this.skySigilMain=new Zt("crimson",34),this.skySigilMain.mesh.rotation.x=Math.PI/2,this.skySigilMain.setOpacity(0),this.skySigilMain.mesh.visible=!1,e.add(this.skySigilMain.mesh),this.skySigilInner=new Zt("violet",22),this.skySigilInner.mesh.rotation.x=Math.PI/2,this.skySigilInner.setOpacity(0),this.skySigilInner.mesh.visible=!1,e.add(this.skySigilInner.mesh),this.skySigilCore=new Zt("gold",12.5),this.skySigilCore.mesh.rotation.x=Math.PI/2,this.skySigilCore.setOpacity(0),this.skySigilCore.mesh.visible=!1,e.add(this.skySigilCore.mesh);const g=new It(2.8,4.6,30);g.rotateX(-Math.PI/2);const f=new It(2.2,3.2,28);for(let y=0;y<7;y++){const S=new Zt("gold",4.6);S.setOpacity(0),S.mesh.visible=!1,e.add(S.mesh);const M=new we({color:16762954,transparent:!0,opacity:0,side:me,blending:ve,depthWrite:!1}),A=new W(f,M);A.visible=!1,A.renderOrder=9,e.add(A);const w=new we({color:16729626,transparent:!0,opacity:0,side:me,blending:ve,depthWrite:!1}),T=new W(g,w);T.visible=!1,T.renderOrder=8,e.add(T);const E=new it().setFromPoints([new x,new x(0,50,0)]),_=new ri({color:16755256,transparent:!0,opacity:0}),b=new Ls(E,_);b.visible=!1,e.add(b),this.skySlots.push({portalSigil:S,airRing:A,airRingMat:M,groundRing:T,groundRingMat:w,beam:b,beamMat:_,spawnPos:new x,interceptPt:new x,impactPt:new x,dir:new x(0,-1,0),age:0,telegraphDur:.34,totalDur:1.05,fired:!1,isGrand:!1,active:!1})}}reset(){this.pos.set(0,36,-54),this.vel.set(0,0,0),this.targetPos.copy(this.pos),this.smoothTarget.copy(this.pos),this.elapsedTime=0,this.hp=this.maxHp,this.phase=1,this.stateLabel="ARCANE SOVEREIGN",this.attackMode="idle",this.lastAttack="idle",this.queuedSignatureAttack=null,this.attackTimer=.75,this.subTimer=0,this.shotsRemaining=0,this.clearSpecialVfx(),this.repositionTimer=3.2,this.isTelegraphingBigAttack=!1,this.hurtFlash=0,this.shieldCooldown=0,this.launchTimer=0,this.staggerMeter=0,this.hasSlammedThisLaunch=!1,this.pendingLaunchVel=null,this.telegraphLine.visible=!1,this.outerSigil.setOpacity(.28),this.outerSigil.setCharge(.35),this.mainSigil.setPalette("gold"),this.mainSigil.setCharge(.25),this.mainSigil.mesh.scale.setScalar(1),this.phase2CrackMesh.visible=!1,this.phase2CrackMat.color.setHex(16752690),this.phase2Halo.visible=!1,this.phase2HaloMat.color.setHex(16755256),this.phase3Halo.visible=!1,this.phase3Wings.visible=!1,this.trail.clear(),this.group.visible=!0,this.mainSigil.setOpacity(1),this.mainSigil.mesh.visible=!0;for(let e=0;e<this.funnels.length;e++){const t=this.funnels[e],i=e<4;t.active=i,t.angle=e/4*Math.PI*2,t.fireTimer=.85+e*.45,t.beamCooldown=1.9+e*.75;const s=new x(this.pos.x+Math.cos(t.angle)*t.orbitRadius,this.pos.y+t.heightOffset,this.pos.z+Math.sin(t.angle)*t.orbitRadius);t.mesh.position.copy(s),t.sigil.mesh.position.copy(s),t.mesh.visible=i,t.sigil.mesh.visible=i,t.tether.visible=i}this.syncIdleVisuals(.016,new x(0,6.5,48))}syncIdleVisuals(e,t){if(this.hp<=0)return;this.elapsedTime+=e,this.group.position.copy(this.pos),this.group.lookAt(t),this.bodyMesh.rotation.z+=e*.45;const i=t.clone().sub(this.pos).normalize();this.mainSigil.update(e),this.mainSigil.mesh.position.copy(this.pos).addScaledVector(i,3.3),this.mainSigil.mesh.lookAt(t),this.outerSigil.update(e),this.outerSigil.mesh.position.copy(this.pos).addScaledVector(i,2.2),this.outerSigil.mesh.lookAt(t);for(const s of this.funnels){if(!s.active)continue;s.angle+=e*.85;const n=new x(this.pos.x+Math.cos(s.angle)*s.orbitRadius,this.pos.y+s.heightOffset+Math.sin(s.angle*2)*1.8,this.pos.z+Math.sin(s.angle)*s.orbitRadius);s.mesh.position.lerp(n,1-Math.exp(-7*e)),s.sigil.update(e),s.sigil.mesh.position.copy(s.mesh.position),s.sigil.mesh.lookAt(t);const a=s.tether.geometry.attributes.position;a.setXYZ(0,this.pos.x,this.pos.y,this.pos.z),a.setXYZ(1,s.mesh.position.x,s.mesh.position.y,s.mesh.position.z),a.needsUpdate=!0}}isDefeated(){return this.hp<=0}releaseQueuedLaunch(){this.pendingLaunchVel&&(this.vel.copy(this.pendingLaunchVel),this.pendingLaunchVel=null)}update(e,t,i,s,n){if(this.hp<=0){this.group.visible=!1,this.mainSigil.setOpacity(0),this.outerSigil.setOpacity(0),this.telegraphLine.visible=!1,this.clearSpecialVfx();for(const l of this.funnels)l.mesh.visible=!1,l.sigil.mesh.visible=!1,l.tether.visible=!1;return}if(this.elapsedTime+=e,this.hurtFlash=Math.max(0,this.hurtFlash-e),this.shieldCooldown=Math.max(0,this.shieldCooldown-e),this.beamDamageTick=Math.max(0,this.beamDamageTick-e),this.staggerMeter=Math.max(0,this.staggerMeter-8*e),this.processIncomingHits(e,i),this.hp<=0)return;this.updateSpecialVfx(e);const a=this.hp/this.maxHp;if(this.phase===1&&a<=.65?this.enterPhase(2):this.phase===2&&a<=.32&&this.enterPhase(3),this.projectiles.isBeamClashActive())this.vel.multiplyScalar(Math.exp(-8.5*e)),this.telegraphLine.visible=!1,this.isTelegraphingBigAttack=!1,this.stateLabel="BEAM CLASH!";else if(this.launchTimer>0){this.launchTimer=Math.max(0,this.launchTimer-e),this.stateLabel="STAGGERED / LAUNCHED!",this.telegraphLine.visible=!1,this.isTelegraphingBigAttack=!1,this.vel.y-=32*e,this.vel.multiplyScalar(Math.exp(-.34*e));const l=this.vel.clone();this.pos.addScaledVector(this.vel,e);const c=new x;if(this.world.resolveSphereCollision(this.pos,this.vel,this.radius,c)){const d=-l.dot(c);if(d>18&&!this.hasSlammedThisLaunch){this.hasSlammedThisLaunch=!0;const p=this.pos.clone().addScaledVector(c,-this.radius*.7),m=U.clamp(d*.14,6.5,11.5),v=this.world.damageBreakableNear(p,5.5,130);for(const g of v)this.destruction.shatterPillar(g.center,g.size),this.explosions.spawn(g.center,9.2,.8);this.destruction.spawnCrater(p,c,m),this.explosions.spawn(p,9.5,.85),this.audio.playExplosion(1.65),this.hooks.onCameraShake(1.65),this.hooks.onImpactFrame("halftone",.11,p),this.hooks.onHitstop(.07),this.vel.copy(l.reflect(c).multiplyScalar(.36))}}const u=this.world.sampleGroundSurfaceHeight(this.pos,8.5);u!==null&&this.vel.length()>16&&this.destruction.spawnSkimDebris(this.pos,this.vel,1.75,u.y),this.bodyMesh.rotation.x+=this.tumbleSpin.x*e,this.bodyMesh.rotation.y+=this.tumbleSpin.y*e,this.bodyMesh.rotation.z+=this.tumbleSpin.z*e}else if(n.bossActive){if(this.repositionTimer-=e,this.repositionTimer<=0&&this.attackMode!=="beam_charge"&&this.attackMode!=="heavy_orb_charge"&&this.attackMode!=="skyfall_meteor_rain"){const y=this.vantagePoints[Math.floor(Math.random()*this.vantagePoints.length)];this.targetPos.copy(y),this.phase===3&&(this.targetPos.y+=7),this.repositionTimer=this.phase===3?3.5:4.8}const l=Math.cos(this.elapsedTime*.85)*3.6,c=Math.sin(this.elapsedTime*1.45)*2.2,h=new x(this.targetPos.x+l,this.targetPos.y+c,this.targetPos.z),u=this.phase===1?.9:this.phase===2?1.16:1.36,d=this.phase===1?.94:this.phase===2?1.14:1.32;this.smoothTarget.lerp(h,1-Math.exp(-2.8*d*e));const p=(n.bossDifficulty==="hyper"?1.42:n.bossDifficulty==="zen"?.68:1)*u,m=(n.bossDifficulty==="hyper"?1.24:n.bossDifficulty==="zen"?.82:1)*d,v=this.smoothTarget.clone().sub(this.pos).multiplyScalar(2.35*m),g=(this.phase===3?44:this.phase===2?38:32)*m;v.length()>g&&v.setLength(g);const f=1-Math.exp(-5.5*e);this.vel.lerp(v,f),this.pos.addScaledVector(this.vel,e),this.world.resolveSphereCollision(this.pos,this.vel,this.radius),this.updateAttacks(e*p,i,s),this.updateFunnels(e*p,i,s)}else this.telegraphLine.visible=!1,this.isTelegraphingBigAttack=!1,this.stateLabel="STANDBY (SANDBOX)";if(this.group.position.copy(this.pos),this.launchTimer<=0){this.lookMatrix.lookAt(i,this.pos,this.upVec),this.targetQuat.setFromRotationMatrix(this.lookMatrix),this.group.quaternion.slerp(this.targetQuat,1-Math.exp(-8.5*e));const l=1-Math.exp(-7.5*e);this.bodyMesh.rotation.x=U.lerp(this.bodyMesh.rotation.x,0,l),this.bodyMesh.rotation.y=U.lerp(this.bodyMesh.rotation.y,0,l),this.bodyMesh.rotation.z+=e*(.45+this.phase*.28)}if(this.bodyMat.emissive.setHex(this.hurtFlash>0?16759671:this.phase===3?6035464:this.phase===2?4332809:2757640),this.phase2Halo.visible){this.phase2Halo.rotation.z-=e*(this.phase===3?2.4:1.35),this.phase2Halo.rotation.y+=e*.7;const l=1+Math.sin(this.elapsedTime*6.5)*.04;this.phase2Halo.scale.setScalar(l)}if(this.phase3Halo.visible){this.phase3Halo.rotation.z+=e*2.1,this.phase3Halo.rotation.x=-Math.PI*.28+Math.sin(this.elapsedTime*2.4)*.22;const l=1+Math.sin(this.elapsedTime*9)*.06;this.phase3Halo.scale.setScalar(l)}if(this.phase3Wings.visible){const l=1+Math.sin(this.elapsedTime*7.5)*.09;this.phase3Wings.scale.set(l,1+Math.cos(this.elapsedTime*5.2)*.06,1),this.phase3Wings.rotation.z=Math.sin(this.elapsedTime*3.1)*.14}const r=i.clone().sub(this.pos).normalize();this.mainSigil.update(e),this.mainSigil.mesh.position.copy(this.pos).addScaledVector(r,3.3),this.mainSigil.mesh.lookAt(i),this.outerSigil.update(e),this.outerSigil.mesh.position.copy(this.pos).addScaledVector(r,2.2),this.outerSigil.mesh.lookAt(i),this.trail.addPoint(this.pos),this.trail.update(e,t)}enterPhase(e){if(this.phase=e,this.attackMode="idle",this.attackTimer=.75,this.telegraphLine.visible=!1,this.isTelegraphingBigAttack=!1,this.explosions.spawn(this.pos,e===3?11.5:8,.9,"energy_clash"),this.audio.playExplosion(1.45),this.hooks.onImpactFrame("halftone",.11,this.pos),this.hooks.onHitstop(.085),this.hooks.onCameraShake(1.45),this.hooks.onFlash(.42),e===2){this.stateLabel="SIX-CIRCLE FUNNEL STORM",this.hooks.onEpicNotice("PHASE II · FUNNEL STORM","gold"),this.phase2CrackMesh.visible=!0,this.phase2CrackMat.color.setHex(16753720),this.phase2Halo.visible=!0,this.phase2HaloMat.color.setHex(16755256),this.queuedSignatureAttack="cross_laser_cage";for(let t=0;t<this.funnels.length;t++){const i=this.funnels[t];i.active=!0,i.angle=t/this.funnels.length*Math.PI*2,i.mesh.visible=!0,i.sigil.mesh.visible=!0,i.tether.visible=!0}this.outerSigil.setOpacity(.58)}else this.stateLabel="CATACLYSM OVERDRIVE",this.hooks.onEpicNotice("PHASE III · CATACLYSM OVERDRIVE","crimson"),this.phase2CrackMesh.visible=!0,this.phase2CrackMat.color.setHex(16723048),this.phase2Halo.visible=!0,this.phase2HaloMat.color.setHex(16732728),this.phase3Halo.visible=!0,this.phase3Wings.visible=!0,this.queuedSignatureAttack="skyfall_meteor_rain",this.mainSigil.setPalette("crimson"),this.outerSigil.setOpacity(.92),this.outerSigil.setCharge(.9)}updateAttacks(e,t,i){const s=t.clone().sub(this.pos),n=Math.max(1,s.length());if(this.attackMode==="idle"){this.isTelegraphingBigAttack=!1,this.telegraphLine.visible=!1,this.mainSigil.setCharge(.25);const a=1-Math.exp(-7*e);if(this.mainSigil.mesh.scale.lerp(new x(1,1,1),a),this.attackTimer-=e,this.attackTimer<=0){let r;if(this.queuedSignatureAttack)r=this.queuedSignatureAttack,this.queuedSignatureAttack=null;else{const l=["barrage","curved_homing_volley","funnel_beam_salvo","beam_charge","heavy_orb_charge"];this.phase>=2&&l.push("cross_laser_cage","cross_laser_cage"),this.phase===3&&l.push("skyfall_meteor_rain","skyfall_meteor_rain");const c=l.filter(h=>h!==this.lastAttack);r=c[Math.floor(Math.random()*c.length)]}this.lastAttack=r,r==="barrage"?this.startBarrage(this.phase===1?14:this.phase===2?18:22):r==="curved_homing_volley"?this.startCurvedHomingVolley(this.phase===1?8:this.phase===2?11:14):r==="funnel_beam_salvo"?this.startFunnelBeamSalvo(this.phase===1?4:this.phase===2?6:8):r==="beam_charge"?this.startBeamCharge(this.phase===3):r==="cross_laser_cage"?this.startCrossLaserCage(t):r==="skyfall_meteor_rain"?this.startSkyfallMeteorRain(t):this.startHeavyOrbCharge()}return}if(this.attackMode==="cross_laser_cage"){this.isTelegraphingBigAttack=!0,this.mainSigil.setCharge(.88),this.cageTimer-=e;const a=U.clamp(1-this.cageTimer/this.cageTelegraphDur,0,1);a<.28&&this.cageCenter.lerp(t,1-Math.exp(-5*e));const r=Math.sin(this.elapsedTime*(a>.68?55:24))>-.35;for(let l=0;l<this.cageNodes.length;l++){const c=this.cageNodes[l],h=this.cageBaseAngle+l/6*Math.PI*2,u=l%2===0?5.6:-3.4,d=22.5;c.origin.set(this.cageCenter.x+Math.cos(h)*d,Math.max(4.5,this.cageCenter.y+u),this.cageCenter.z+Math.sin(h)*d);const p=h+(l%2===0?.14:-.14),m=new x(-Math.sin(p)*2.2,l%2===0?-.9:1.1,Math.cos(p)*2.2),v=this.cageCenter.clone().add(m);c.dir.copy(v).sub(c.origin).normalize(),c.sigil.mesh.visible=!0,c.sigil.mesh.position.copy(c.origin),c.sigil.mesh.lookAt(v);const g=.42+U.clamp(a*2.4,0,.58)+a*.28;c.sigil.mesh.scale.setScalar(g),c.sigil.setOpacity(Math.min(1,a*3)*.96),c.sigil.setCharge(.35+a*.65),c.sigil.update(e),c.line.visible=r;const f=c.origin.clone().addScaledVector(c.dir,66),y=c.line.geometry.attributes.position;y.setXYZ(0,c.origin.x,c.origin.y,c.origin.z),y.setXYZ(1,f.x,f.y,f.z),y.needsUpdate=!0,c.lineMat.color.setHex(a>.68?16720404:16755251),c.lineMat.opacity=.45+a*.55}if(this.cageTimer<=0){for(const l of this.cageNodes)l.line.visible=!1,this.projectiles.spawnBeam({team:"boss",origin:l.origin.clone(),direction:l.dir.clone(),maxLength:220,radius:1.55,duration:.62,damagePerSecond:44,knockbackForce:155,massive:!1,colorCore:16777215,colorOuter:16725540});this.hooks.onCameraShake(1.35),this.hooks.onFlash(.24),this.cagePhase="fade",this.cageTimer=this.cageFadeDur,this.isTelegraphingBigAttack=!1,this.attackMode="idle",this.attackTimer=this.phase===3?1.05:1.35}return}if(this.attackMode==="skyfall_meteor_rain"){this.isTelegraphingBigAttack=!0,this.mainSigil.setCharge(.95);const a=U.clamp(t.x,-380,380),r=U.clamp(t.z,-380,380),l=Math.max(76,t.y+46),c=1-Math.exp(-(this.skyPhase==="ascend"?5.2:3.6)*e),h=1-Math.exp(-7.5*e);if(this.skySigilCenter.x=U.lerp(this.skySigilCenter.x,a,c),this.skySigilCenter.z=U.lerp(this.skySigilCenter.z,r,c),this.skySigilCenter.y=Math.max(t.y+36,U.lerp(this.skySigilCenter.y,l,h)),this.targetPos.set(U.clamp(this.skySigilCenter.x-this.skySlantDir.x*26,-380,380),Math.min(265,Math.max(66,t.y+28)),U.clamp(this.skySigilCenter.z-this.skySlantDir.y*26,-380,380)),this.skyPhase==="ascend"){this.skyTimer-=e;const u=U.clamp(1-this.skyTimer/this.skyAscendDur,0,1),d=.14+Math.pow(u,.7)*.86,p=Math.min(1,u*1.9);this.syncSkySigilTransforms(d,p,.45+u*.55,e*1.5),this.skyTimer<=0&&(this.skyPhase="rain",this.skyDropTimer=.04)}else if(this.skyPhase==="rain"){const u=1+Math.sin(this.elapsedTime*11)*.03;if(this.syncSkySigilTransforms(u,1,1,e*2.1),this.skyDropTimer-=e,this.skyDropTimer<=0&&this.skyDropsRemaining>0){const d=this.skyDropsRemaining===1,p=d||this.skyDropsRemaining===7||this.skyDropsRemaining===4;this.scheduleSkyfallMeteor(t,i,p,d),this.skyDropsRemaining--,this.skyDropTimer=this.skyDropsRemaining===1?.52:.34}this.skyDropsRemaining<=0&&(this.skyPhase="fade",this.skyTimer=this.skyFadeDur,this.isTelegraphingBigAttack=!1,this.attackMode="idle",this.attackTimer=1.35)}return}if(this.attackMode==="barrage"){if(this.subTimer-=e,this.mainSigil.setCharge(.58),this.subTimer<=0&&this.shotsRemaining>0){const a=Math.min(.55,n/100),r=t.clone().addScaledVector(i,a*.42),l=new x((Math.random()-.5)*8.5,(Math.random()-.5)*6.5,(Math.random()-.5)*3),c=this.pos.clone().add(l),h=Math.random()<.25,u=h?24:12,d=h?16:8.8,p=new x((Math.random()-.5)*u,(Math.random()-.5)*d,(Math.random()-.5)*4),m=r.add(p).sub(c).normalize();this.projectiles.spawnBolt({team:"boss",style:"fireball",origin:c,direction:m,speed:this.phase===3?132:114,damage:9,knockbackForce:118,radius:.85,homingStrength:.38,explosiveScale:1.9,withTrail:!0}),this.audio.playMagicBolt(!0),this.shotsRemaining--,this.subTimer=this.phase===3?.08:.11}this.shotsRemaining<=0&&(this.attackMode="idle",this.attackTimer=this.phase===3?.85:1.15);return}if(this.attackMode==="curved_homing_volley"){if(this.subTimer-=e,this.mainSigil.setCharge(.75),this.subTimer<=0&&this.shotsRemaining>0){const a=this.shotsRemaining/8*Math.PI*2+this.elapsedTime,r=s.clone().normalize(),l=Math.abs(r.y)>.9?new x(1,0,0):new x(0,1,0),c=new x().crossVectors(r,l).normalize(),h=new x().crossVectors(c,r).normalize(),u=c.clone().multiplyScalar(Math.cos(a)).addScaledVector(h,Math.sin(a)*.85+.25).normalize(),d=r.clone().multiplyScalar(.42).addScaledVector(u,.9).normalize(),p=this.pos.clone().addScaledVector(u,4.8);this.projectiles.spawnBolt({team:"boss",style:"curved_arc",origin:p,direction:d,speed:this.phase===3?102:88,damage:11,knockbackForce:92,radius:.88,homingStrength:3.4,curveAxis:u,curveStrength:24,explosiveScale:2.2,withTrail:!0,colorCore:16775388,colorGlow:16748068}),this.audio.playMagicBolt(!0),this.shotsRemaining--,this.subTimer=this.phase===3?.095:.13}this.shotsRemaining<=0&&(this.attackMode="idle",this.attackTimer=this.phase===3?.9:1.2);return}if(this.attackMode==="funnel_beam_salvo"){if(this.subTimer-=e,this.mainSigil.setCharge(.72),this.subTimer<=0&&this.shotsRemaining>0){const a=this.funnels.filter(l=>l.active),r=a[this.shotsRemaining%a.length];if(r){const l=t.clone().addScaledVector(i,.24),c=new x((Math.random()-.5)*7,(Math.random()-.5)*4.5,(Math.random()-.5)*4),h=l.add(c).sub(r.mesh.position).normalize();r.kind==="blue_beam"?this.projectiles.spawnBeam({team:"boss",origin:r.mesh.position.clone(),direction:h,maxLength:320,radius:1.45,duration:.44,damagePerSecond:32,knockbackForce:135,massive:!1,colorCore:16777215,colorOuter:1878271}):(this.projectiles.spawnBolt({team:"boss",style:"pink_orb",origin:r.mesh.position.clone(),direction:h,speed:96,damage:10,knockbackForce:85,radius:.92,homingStrength:1.5,explosiveScale:2,withTrail:!0,colorCore:16773375,colorGlow:16729800}),this.audio.playMagicBolt(!0))}this.shotsRemaining--,this.subTimer=this.phase===3?.16:.22}this.shotsRemaining<=0&&(this.attackMode="idle",this.attackTimer=this.phase===3?.9:1.2);return}if(this.attackMode==="heavy_orb_charge"||this.attackMode==="beam_charge"){const a=this.attackMode==="heavy_orb_charge",r=this.phase===3||a,l=a?1.15:r?1.25:.98;this.attackTimer-=e;const c=U.clamp(1-this.attackTimer/l,0,1);this.isTelegraphingBigAttack=!0,this.mainSigil.setCharge(c),this.mainSigil.mesh.scale.setScalar(1+c*(a?1.25:1.45)),c<.76&&this.beamAimPoint.lerp(t,1-Math.exp(-9*e));const h=this.pos.clone().addScaledVector(this.beamAimPoint.clone().sub(this.pos).normalize(),3.6);this.telegraphLine.visible=!0;const u=this.telegraphLine.geometry.attributes.position;u.setXYZ(0,h.x,h.y,h.z);const d=h.clone().addScaledVector(this.beamAimPoint.clone().sub(h).normalize(),180);if(u.setXYZ(1,d.x,d.y,d.z),u.needsUpdate=!0,this.telegraphMat.color.setHex(this.beamIsCyan&&!a?c>.75?6482175:2531071:c>.75?16722452:16760379),this.attackTimer<=0){const p=this.beamAimPoint.clone().sub(h).normalize();a?(this.projectiles.spawnBolt({team:"boss",style:"cataclysm_orb",origin:h,direction:p,speed:172,damage:24,knockbackForce:195,radius:3.4,heavyOrb:!0,piercesDefense:!0,explosiveScale:13,withTrail:!0}),this.audio.playBeamFire(!0)):this.projectiles.spawnBeam({team:"boss",origin:h,direction:p,maxLength:520,radius:r?3.5:2.35,duration:r?.95:.68,damagePerSecond:r?58:38,knockbackForce:r?205:160,massive:r,colorCore:16777215,colorOuter:this.beamIsCyan?2009855:r?16726804:16743194}),this.hooks.onCameraShake(r?1.25:.8),this.telegraphLine.visible=!1,this.isTelegraphingBigAttack=!1,this.attackMode="idle",this.attackTimer=this.phase===3?1:1.3}}}startBarrage(e){this.attackMode="barrage",this.shotsRemaining=e,this.subTimer=.05,this.stateLabel="ZOLTRAAK BARRAGE"}startCurvedHomingVolley(e){this.attackMode="curved_homing_volley",this.shotsRemaining=e,this.subTimer=.06,this.stateLabel="CURVED SOLAR ARCS"}startFunnelBeamSalvo(e){this.attackMode="funnel_beam_salvo",this.shotsRemaining=e,this.subTimer=.08,this.stateLabel="BLUE & PINK FUNNEL BARRAGE"}startHeavyOrbCharge(){this.attackMode="heavy_orb_charge",this.attackTimer=1.15,this.beamAimPoint.copy(this.pos).add(new x(0,-8,40)),this.audio.playBeamCharge(),this.stateLabel="CATACLYSM BLAST!"}startBeamCharge(e){this.attackMode="beam_charge",this.beamIsCyan=!e&&Math.random()<.65,this.attackTimer=e?1.25:.98,this.beamAimPoint.copy(this.pos).add(new x(0,-8,40)),this.audio.playBeamCharge(),this.stateLabel=e?"CATACLYSM SOLAR BEAM!":this.beamIsCyan?"AZURE ZOLTRAAK BEAM!":"SOLAR ZOLTRAAK BEAM!"}startCrossLaserCage(e){this.attackMode="cross_laser_cage",this.cagePhase="telegraph",this.cageTimer=this.cageTelegraphDur,this.cageCenter.copy(e),this.cageBaseAngle=Math.random()*Math.PI*2,this.audio.playCageLock(),this.stateLabel="ORBITAL CROSS-LASER CAGE!"}startSkyfallMeteorRain(e){this.attackMode="skyfall_meteor_rain",this.skyPhase="ascend",this.skyTimer=this.skyAscendDur,this.skyDropsRemaining=7,this.skyDropTimer=.08;const t=Math.random()*Math.PI*2;this.skySlantDir.set(Math.cos(t),Math.sin(t)),this.skySigilCenter.set(U.clamp(e.x,-380,380),Math.max(76,e.y+46),U.clamp(e.z,-380,380)),this.targetPos.set(U.clamp(this.skySigilCenter.x-this.skySlantDir.x*26,-380,380),Math.min(265,Math.max(66,e.y+28)),U.clamp(this.skySigilCenter.z-this.skySlantDir.y*26,-380,380)),this.audio.playSkyfallSummon(),this.hooks.onCameraShake(.65),this.stateLabel="SKYFALL METEOR RAIN!"}syncSkySigilTransforms(e,t,i,s){this.skySigilMain.mesh.visible=t>.01,this.skySigilMain.mesh.position.copy(this.skySigilCenter),this.skySigilMain.mesh.scale.setScalar(e),this.skySigilMain.setOpacity(t*.94),this.skySigilMain.setCharge(i),this.skySigilMain.update(s),this.skySigilInner.mesh.visible=t>.01,this.skySigilInner.mesh.position.set(this.skySigilCenter.x,this.skySigilCenter.y-3.6,this.skySigilCenter.z),this.skySigilInner.mesh.scale.setScalar(e*1.04),this.skySigilInner.setOpacity(t*.85),this.skySigilInner.setCharge(i),this.skySigilInner.update(-s*1.25),this.skySigilCore.mesh.visible=t>.01,this.skySigilCore.mesh.position.set(this.skySigilCenter.x,this.skySigilCenter.y-6.8,this.skySigilCenter.z),this.skySigilCore.mesh.scale.setScalar(e*.98),this.skySigilCore.setOpacity(t*.92),this.skySigilCore.setCharge(Math.min(1,i+.15)),this.skySigilCore.update(s*1.8)}scheduleSkyfallMeteor(e,t,i,s){const n=this.skySlots.find(T=>!T.active)??this.skySlots[0],a=s?.48:.34,r=s?136:154,c=Math.max(36,this.skySigilCenter.y-2-e.y)/r,h=Math.min(.45,(a+c)*.55),u=s?1.5:i?3:8.5+Math.random()*8.5,d=Math.random()*Math.PI*2,p=U.clamp(e.x+t.x*h+Math.cos(d)*u,-122,122),m=U.clamp(e.z+t.z*h+Math.sin(d)*u,-122,122),v=Math.max(1.8,Math.min(this.skySigilCenter.y-30,e.y+t.y*h*.35));n.interceptPt.set(p,v,m);const g=s?5.5:9+Math.random()*4.5;let f=n.interceptPt.x+this.skySlantDir.x*g-this.skySigilCenter.x,y=n.interceptPt.z+this.skySlantDir.y*g-this.skySigilCenter.z;const S=s?10:25,M=Math.hypot(f,y);M>S&&(f=f/M*S,y=y/M*S),n.spawnPos.set(this.skySigilCenter.x+f,Math.max(n.interceptPt.y+34,this.skySigilCenter.y-2.2),this.skySigilCenter.z+y),n.dir.copy(n.interceptPt).sub(n.spawnPos).normalize();const A=this.world.raycast(n.spawnPos,n.dir,360);if(A)n.impactPt.copy(A.point);else{const T=n.dir.y<-.05?-n.spawnPos.y/n.dir.y:220;n.impactPt.copy(n.spawnPos).addScaledVector(n.dir,Math.min(320,Math.max(40,T))),n.impactPt.y=Math.max(0,n.impactPt.y)}n.active=!0,n.fired=!1,n.isGrand=s,n.age=0,n.telegraphDur=a,n.totalDur=a+.72,n.portalSigil.mesh.visible=!0,n.portalSigil.mesh.position.copy(n.spawnPos),n.portalSigil.mesh.lookAt(n.interceptPt),n.portalSigil.mesh.scale.setScalar(s?1.55:.95),n.portalSigil.setOpacity(.95),n.portalSigil.setCharge(.5),n.airRing.visible=n.interceptPt.y>n.impactPt.y+4.5,n.airRing.position.copy(n.interceptPt),n.airRing.lookAt(n.spawnPos),n.airRing.scale.setScalar(s?2.4:1.65),n.airRingMat.color.setHex(s?16730146:16763976),n.airRingMat.opacity=.88,n.groundRing.visible=!0,n.groundRing.position.set(n.impactPt.x,n.impactPt.y+.24,n.impactPt.z),n.groundRing.scale.setScalar(s?2.6:1.85),n.groundRingMat.color.setHex(s?16720404:16734754),n.groundRingMat.opacity=.94,n.beam.visible=!0;const w=n.beam.geometry.attributes.position;w.setXYZ(0,n.spawnPos.x,n.spawnPos.y,n.spawnPos.z),w.setXYZ(1,n.impactPt.x,n.impactPt.y+.2,n.impactPt.z),w.needsUpdate=!0,n.beamMat.color.setHex(s?16726808:16755256),n.beamMat.opacity=.78}updateSpecialVfx(e){if(this.cagePhase==="fade"){this.cageTimer-=e;const t=U.clamp(this.cageTimer/this.cageFadeDur,0,1);for(const i of this.cageNodes)i.line.visible=!1,i.sigil.setOpacity(t*.9),i.sigil.mesh.scale.setScalar(1+(1-t)*.35),i.sigil.update(e),t<=.01&&(i.sigil.mesh.visible=!1);this.cageTimer<=0&&(this.cagePhase="inactive")}if(this.skyPhase==="fade"){this.skyTimer-=e;const t=U.clamp(this.skyTimer/this.skyFadeDur,0,1);this.syncSkySigilTransforms(1+(1-t)*.14,t,t*.85,e),this.skyTimer<=0&&(this.skySigilMain.mesh.visible=!1,this.skySigilInner.mesh.visible=!1,this.skySigilCore.mesh.visible=!1,this.skyPhase="inactive")}for(const t of this.skySlots)if(t.active)if(t.age+=e,t.fired){const i=Math.min(1,(t.age-t.telegraphDur)/Math.max(.01,t.totalDur-t.telegraphDur)),s=1-i;t.portalSigil.setOpacity(s*.9),t.portalSigil.mesh.scale.setScalar((t.isGrand?1.85:1.15)*(1+i*.35)),t.portalSigil.update(e*1.4),t.groundRing.scale.setScalar((t.isGrand?1.15:.85)*(1-i*.45)),t.groundRing.rotation.y+=e*7,t.groundRingMat.opacity=s*.9,t.airRing.visible&&(t.airRing.scale.setScalar((t.isGrand?1.05:.75)*(1+i*.4)),t.airRingMat.opacity=Math.max(0,(1-i*1.8)*.85)),t.beamMat.opacity=Math.max(0,(1-i*2.2)*.8),i>=1&&(t.active=!1,t.portalSigil.mesh.visible=!1,t.airRing.visible=!1,t.groundRing.visible=!1,t.beam.visible=!1)}else{const i=Math.min(1,t.age/t.telegraphDur),s=(t.isGrand?1.55:.95)*(.45+i*.72);t.portalSigil.mesh.scale.setScalar(s),t.portalSigil.setCharge(.4+i*.6),t.portalSigil.setOpacity(.96),t.portalSigil.update(e*2.4);const n=U.lerp(t.isGrand?2.6:1.9,t.isGrand?1.15:.85,i);t.groundRing.scale.setScalar(n),t.groundRing.rotation.y+=e*5.2,t.groundRingMat.opacity=.65+i*.35,t.airRing.visible&&(t.airRing.scale.setScalar(U.lerp(t.isGrand?2.4:1.7,t.isGrand?1.05:.75,i)),t.airRing.rotation.z+=e*6,t.airRingMat.opacity=.55+i*.42);const a=.55+.45*Math.sin(this.elapsedTime*52);t.beamMat.opacity=(.42+i*.56)*a,i>.72&&t.beamMat.color.setHex(16722452),t.age>=t.telegraphDur&&(t.fired=!0,this.explosions.spawn(t.spawnPos,t.isGrand?7.8:4.6,.36,"energy_clash"),this.projectiles.spawnBolt({team:"boss",style:"sky_meteor",origin:t.spawnPos.clone(),direction:t.dir.clone(),speed:t.isGrand?136:154,damage:t.isGrand?26:18,knockbackForce:t.isGrand?210:172,radius:t.isGrand?3.35:2.25,heavyOrb:!0,piercesDefense:!0,explosiveScale:t.isGrand?15:10.8,withTrail:!0}),this.audio.playBeamFire(t.isGrand),this.hooks.onCameraShake(t.isGrand?.95:.48),t.isGrand&&this.hooks.onFlash(.24))}}clearSpecialVfx(){this.cagePhase="inactive",this.cageTimer=0;for(const e of this.cageNodes)e.sigil.setOpacity(0),e.sigil.mesh.visible=!1,e.line.visible=!1;this.skyPhase="inactive",this.skyTimer=0,this.skyDropsRemaining=0,this.skySigilMain.setOpacity(0),this.skySigilMain.mesh.visible=!1,this.skySigilInner.setOpacity(0),this.skySigilInner.mesh.visible=!1,this.skySigilCore.setOpacity(0),this.skySigilCore.mesh.visible=!1;for(const e of this.skySlots)e.active=!1,e.fired=!1,e.portalSigil.setOpacity(0),e.portalSigil.mesh.visible=!1,e.airRing.visible=!1,e.groundRing.visible=!1,e.beam.visible=!1}updateFunnels(e,t,i){const s=1-Math.exp(-7.5*e);for(let n=0;n<this.funnels.length;n++){const a=this.funnels[n];if(!a.active)continue;a.angle+=e*(1.28+(this.phase-1)*.25);const r=new x(this.pos.x+Math.cos(a.angle)*a.orbitRadius,this.pos.y+a.heightOffset+Math.sin(a.angle*2)*2.1,this.pos.z+Math.sin(a.angle)*a.orbitRadius);a.mesh.position.lerp(r,s),a.mesh.rotation.y+=e*4,a.mesh.rotation.x+=e*2.4,a.sigil.update(e),a.sigil.mesh.position.copy(a.mesh.position),a.sigil.mesh.lookAt(t);const l=a.tether.geometry.attributes.position;if(l.setXYZ(0,this.pos.x,this.pos.y,this.pos.z),l.setXYZ(1,a.mesh.position.x,a.mesh.position.y,a.mesh.position.z),l.needsUpdate=!0,a.fireTimer-=e,a.beamCooldown-=e,a.kind==="blue_beam"&&a.beamCooldown<=0&&this.attackMode!=="funnel_beam_salvo"){const h=t.clone().addScaledVector(i,.2).sub(a.mesh.position).normalize();this.projectiles.spawnBeam({team:"boss",origin:a.mesh.position.clone(),direction:h,maxLength:310,radius:1.35,duration:.42,damagePerSecond:30,knockbackForce:130,massive:!1,colorCore:16777215,colorOuter:2009343}),a.beamCooldown=this.phase===3?3.2:4.4+Math.random()*1.4,a.fireTimer=Math.max(a.fireTimer,1.3)}else if(a.fireTimer<=0){const c=t.clone().add(new x((Math.random()-.5)*6,(Math.random()-.5)*4,0)).sub(a.mesh.position).normalize();this.projectiles.spawnBolt({team:"boss",style:a.kind==="pink_orb"?"pink_orb":"arcane_lance",origin:a.mesh.position.clone(),direction:c,speed:a.kind==="pink_orb"?88:104,damage:8,knockbackForce:68,radius:a.kind==="pink_orb"?.88:.72,homingStrength:a.kind==="pink_orb"?1.45:.55,explosiveScale:1.6,withTrail:!0,colorCore:a.kind==="pink_orb"?16773375:16777215,colorGlow:a.kind==="pink_orb"?16729800:2536703}),a.fireTimer=this.phase===3?1.55:2.25+Math.random()*.75}}}processIncomingHits(e,t){const i=this.launchTimer<=0&&this.shieldCooldown<=0&&this.attackMode==="idle";for(let s=this.projectiles.bolts.length-1;s>=0;s--){const n=this.projectiles.bolts[s];if(!n.active||n.team!=="player"||n.dispersed)continue;const a=n.pos.clone().addScaledVector(n.vel,e);i&&this.hexShields.planDefenseForThreat(this.pos,n.id,n.pos,n.vel,"boss",16765030);const r=this.hexShields.interceptBolt(n.pos,a,n.radius,"boss");if(r){this.projectiles.absorbBoltOnShield(n,r.point,r.normal),this.audio.playHexDeflect(!1),this.shieldCooldown=.72;continue}if(n.pos.distanceTo(this.pos)<this.radius+n.radius+1.2){const c=n.vel.clone().normalize();this.applyDamage(n.damage,!1),this.staggerMeter+=16,this.vel.addScaledVector(c,24),this.staggerMeter>=52&&this.launchTimer<=0&&(this.staggerMeter=0,this.hooks.onImpactFrame("silhouette",.145,this.pos),this.hooks.onHitstop(.125),this.launchBoss(c.multiplyScalar(155).add(new x(0,14,0)),1.35,!0)),this.explosions.spawn(n.pos,2.4,.42),this.audio.playExplosion(.45),this.projectiles.removeBoltAt(s)}}for(const s of this.projectiles.beams){if(!s.active||s.team!=="player"||s.inClash)continue;const n=this.pos.clone().sub(s.origin),a=U.clamp(n.dot(s.dir),0,s.length);if(s.origin.clone().addScaledVector(s.dir,a).distanceTo(this.pos)<s.radius+this.radius+.8&&this.beamDamageTick<=0&&(this.applyDamage(s.damagePerSecond*.16,!0),this.beamDamageTick=.085,!s.hasTriggeredImpact)){s.hasTriggeredImpact=!0,this.explosions.spawn(this.pos,10.5,.92,"energy_clash"),this.hooks.onImpactFrame("halftone",.17,this.pos),this.hooks.onHitstop(.145),this.hooks.onCameraShake(1.7);const l=this.pos.clone().sub(t).normalize();this.launchBoss(l.multiplyScalar(s.knockbackForce).add(new x(0,14,0)),1.55,!0)}}}launchBoss(e,t,i=!1){if(this.launchTimer=Math.max(this.launchTimer,t),this.hasSlammedThisLaunch=!1,this.attackMode="idle",this.attackTimer=.9,this.telegraphLine.visible=!1,this.isTelegraphingBigAttack=!1,this.cagePhase==="telegraph"){this.cagePhase="fade",this.cageTimer=this.cageFadeDur*.6;for(const s of this.cageNodes)s.line.visible=!1}if(this.skyPhase==="ascend"||this.skyPhase==="rain"){this.skyPhase="fade",this.skyTimer=this.skyFadeDur*.6,this.skyDropsRemaining=0;for(const s of this.skySlots)s.active&&!s.fired&&(s.fired=!0,s.age=s.telegraphDur)}i?(this.vel.set(0,0,0),this.pendingLaunchVel=e.clone()):(this.vel.copy(e),this.pendingLaunchVel=null),this.tumbleSpin.set((Math.random()-.5)*10+5,(Math.random()-.5)*10,(Math.random()-.5)*10+5)}applyDamage(e,t){this.hp=Math.max(0,this.hp-e),this.hurtFlash=.14,t&&this.hooks.onCameraShake(.55),this.hp<=0&&(this.explosions.spawn(this.pos,14.5,1.35),this.destruction.spawnCrater(new x(this.pos.x,0,this.pos.z),new x(0,1,0),9.5),this.audio.playExplosion(2),this.audio.playImpactFrameSnap(),this.hooks.onImpactFrame("halftone",.16,this.pos),this.hooks.onHitstop(.12),this.hooks.onCameraShake(2.2),this.hooks.onFlash(.65))}onBeamClashOutcome(e,t,i){const s=this.pos.clone().sub(i);s.lengthSq()<.01&&s.set(0,0,-1),s.normalize(),e==="player_win"?(this.explosions.spawn(this.pos,15.5,1.15,"energy_clash"),this.hooks.onImpactFrame("halftone",.185,this.pos),this.hooks.onHitstop(.16),this.hooks.onCameraShake(2.2),this.hooks.onFlash(.5),this.applyDamage(185,!0),this.hp>0&&this.launchBoss(s.multiplyScalar(195).add(new x(0,18,0)),1.7,!0)):e==="draw"?(this.vel.copy(s).multiplyScalar(55).add(new x(0,8,0)),this.attackMode="idle",this.attackTimer=.8):(this.vel.copy(s).multiplyScalar(20),this.attackMode="idle",this.attackTimer=.7)}takeDismantleHit(e,t){if(this.hp<=0)return!1;if(this.applyDamage(e,!0),this.explosions.spawn(this.pos,11.5,.92,"energy_clash"),this.staggerMeter=0,this.hp>0){const i=t.clone().normalize();this.launchBoss(i.multiplyScalar(172).add(new x(0,16,0)),1.5,!0)}return!0}takeCleaveHit(e,t,i,s){if(this.hp<=0)return{hit:!1,finalDamage:0,staggered:!1};const n=this.phase===3?1.52:this.phase===2?1.26:1,a=1+this.hp/this.maxHp*(i?.34:.14),r=s?1.25:1,l=Math.round(e*n*a*r);this.applyDamage(l,i);const c=i?s?28:20:7;this.staggerMeter+=c;let h=!1;if(this.staggerMeter>=100&&this.hp>0){this.staggerMeter=0,h=!0;const u=t.clone().normalize().multiplyScalar(i?115:68);u.y+=14,this.launchBoss(u,i?1.05:.72,!1)}else i&&this.hp>0&&this.vel.addScaledVector(t,10);return{hit:!0,finalDamage:l,staggered:h}}takeFugaHit(e,t,i=!1){if(this.hp<=0)return!1;if(this.applyDamage(e,!i),i)return this.explosions.spawn(this.pos,7.2,.45,"classic"),this.hp>0&&(this.vel.y+=14),!0;if(this.explosions.spawn(this.pos,15.5,1.05,"classic"),this.staggerMeter=0,this.hp>0){const s=t.clone().normalize().multiplyScalar(155);s.y=Math.max(s.y,48),this.launchBoss(s,1.6,!0)}return!0}takeWorldCuttingSlashHit(e,t,i){if(this.hp<=0)return{hit:!1,finalDamage:0,executed:!1};const s=Math.round(this.maxHp*.18),n=i?1.25:1;let a=Math.round((e+s)*n),r=!1;if((this.hp<=this.maxHp*.22||this.hp-a<=this.maxHp*.1)&&(a=Math.max(a,this.hp),r=!0),this.applyDamage(a,!0),this.explosions.spawn(this.pos,21,1.35,"energy_clash"),this.staggerMeter=0,this.hp>0){const l=t.clone().normalize().multiplyScalar(245);l.y+=38,this.launchBoss(l,2.1,!0)}return{hit:!0,finalDamage:a,executed:r}}}const Ns=["primary","heavy","signature","utility"],fn={primary:{roman:"I",label:"PRIMARY",pcKey:"KLIK KIRI",mobileBtn:"FIRE",roleDesc:"Sihir tembak utama berulang",accentHex:"#4be4ff"},heavy:{roman:"II",label:"HEAVY",pcKey:"KLIK KANAN / F / Q",mobileBtn:"BEAM",roleDesc:"Sihir charge berat & Beam Clash",accentHex:"#ffbe48"},signature:{roman:"III",label:"SIGNATURE",pcKey:"E / 3",mobileBtn:"SALVO",roleDesc:"Jurus ikonik burst / salvo",accentHex:"#7ef3ff"},utility:{roman:"IV",label:"UTILITY",pcKey:"X / 2 / B",mobileBtn:"BLINK",roleDesc:"Manuver ruang, escape & utilitas",accentHex:"#c682ff"}},Rt={zoltraak_rapid:{id:"zoltraak_rapid",name:"Zoltraak: Rapid Lance",arcaneTitle:"ORDINARY OFFENSIVE MAGIC · RAPID ARRAY",shortLabel:"FIRE",slot:"primary",element:"Aether Cyan",castType:"TAHAN · RAPID",manaCostLabel:"0 MANA",cooldownLabel:"0.13s / SHOT",colorHex:"#46e2ff",accentHex:"#bff7ff",sigilPalette:"cyan",sigilVariant:"lance",stats:{power:46,speed:96,control:90,impact:58},summary:"Menembakkan rentetan tombak sihir Zoltraak berkecepatan tinggi dengan cincin akselerasi ganda dan sedikit pelacakan otomatis ke arah target.",guide:{pc:"Tahan KLIK KIRI sambil terbang untuk menembak terus-menerus. Otomatis lebih akurat saat CAM: LOCK aktif.",mobile:"Tahan tombol FIRE lalu GESER jempol di atas tombol untuk membidik sambil menembak tanpa melepas jari.",mechanics:["Tanpa biaya Mana — ideal untuk menekan Boss secara konstan sambil menjaga regenerasi Barrier Mana.","Setiap proyektil membangun Stagger Meter Boss; rentetan tembakan beruntun dapat menghempaskan Boss!","Otomatis membantu mendorong balik saat terjadi adu energi (Beam Clash)."],proTip:"Kombinasikan dengan terbang melingkar (strafe) berkecepatan tinggi untuk menghujani Boss sembari menghindari barrage oranye."}},cleave:{id:"cleave",name:"Cleave",arcaneTitle:"ADAPTIVE SPIDERWEB SEVERANCE · HYBRID PRIMARY",shortLabel:"CLEAVE",slot:"primary",element:"Spatial Crimson",castType:"TAP / TAHAN · HYBRID",manaCostLabel:"0 MANA",cooldownLabel:"0.15s / 0.25s",colorHex:"#ff3660",accentHex:"#7ef3ff",sigilPalette:"crimson",sigilVariant:"cleave",stats:{power:84,speed:92,control:88,impact:90},summary:"Tebasan adaptif bergaya JJK bervisibilitas tinggi: di jarak dekat-menengah (≤58m) langsung mengukir Jaring Spiderweb 3D raksasa (24-32m) yang meledakkan 26-38 kubus batu membara & mencincang Boss dengan Malevolent Slash Cage; dari jauh meluncurkan Twin Cross-Slash X-Wave raksasa!",guide:{pc:"Tahan KLIK KIRI untuk menebas. ≤58m (atau ≤74m setelah Arcane Blink) memicu TRUE CLEAVE Spiderweb 3D raksasa; >58m meluncurkan Twin Cross-Slash X-Wave + Mini Spiderweb!",mobile:"Tahan tombol CLEAVE lalu geser jempol untuk membidik. Dekati target atau tekan BLINK Ambush untuk langsung memasang Jaring Spiderweb 3D raksasa!",mechanics:["HYBRID ADAPTIVE RANGE: ≤58m memicu TRUE CLEAVE (jaring Spiderweb 3D kontras tinggi 24-32m); >58m melepaskan Twin Cross-Slash X-Wave raksasa yang memotong peluru Boss + Mini Spiderweb!","MALEVOLENT SLASH CAGE & ADAPTIVE DAMAGE (BOSS): Jaring 3D membungkus Boss lalu meledak jadi 6-8 sayatan silang 3D dengan Adaptive Damage hingga +85% mengikuti ketahanan Boss!","SPIDERWEB SHATTER (BATU & LANTAI): Garis kisi-kisi gelap-merah menyala menggores cepat lalu MELEDAK menjadi 26-38 bongkahan kubus batu 3D bertepi merah membara!","SINERGI BLINK AMBUSH: Setelah Arcane Blink, jangkauan True Cleave melebar ke 74m dalam kondisi OVERCHARGED (+25% damage, jaring 32m, & pecahan kubus lebih masif)!"],proTip:"Kombo maut Deck B: tekan BLINK (X) ke punggung Boss → tahan CLEAVE (LMB) untuk mencacah Boss dengan Overcharged Spiderweb → akhiri dengan DISMANTLE (RMB)!"}},giant_zoltraak_beam:{id:"giant_zoltraak_beam",name:"Grand Zoltraak Beam",arcaneTitle:"HIGH-OUTPUT ANNIHILATION RAY · CLASH GRADE",shortLabel:"BEAM",slot:"heavy",element:"Solar-Cyan",castType:"CHARGE · CLASH",manaCostLabel:"30 MANA (12 OVERCHARGE)",cooldownLabel:"CHARGE 0.55s",colorHex:"#ffbe44",accentHex:"#7ef3ff",sigilPalette:"gold",sigilVariant:"beam",stats:{power:96,speed:82,control:74,impact:100},summary:"Memusatkan energi pada lingkaran sihir raksasa lalu melepaskan sinar penghancur kolosal yang membelah arena, memicu Impact Frame, dan mampu beradu langsung dalam Beam Clash.",guide:{pc:"Tahan KLIK KANAN (atau F / Q) hingga cincin reticle penuh, lalu LEPASKAN untuk menembak. Saat Beam Clash, tap/tahan FIRE untuk menang!",mobile:"Tahan tombol BEAM sampai reticle melingkar penuh, lalu lepas. Saat menyala emas (Overcharge), cukup tap cepat!",mechanics:["Memicu Freeze Hitstop + 4-Stage Anime Impact Frame dan melontarkan Boss keras menabrak monolit.","Jika berbenturan dengan Giant Beam milik Boss, memicu adu kekuatan sinematik BEAM CLASH.","Setelah PERFECT DODGE, biaya Mana turun drastis (12 Mana) dan charge selesai secara INSTAN!"],proTip:"Tunggu Boss melakukan telegraph beam raksasa, lalu lepaskan Grand Zoltraak Beam tepat ke arahnya untuk memaksa Beam Clash yang menguntungkan."}},dismantle:{id:"dismantle",name:"Dismantle",arcaneTitle:"WORLD-SLICING SEVERANCE · SPATIAL CLEAVE",shortLabel:"SLICE",slot:"heavy",element:"Crimson-Cyan",castType:"CHARGE · WORLD SLICE",manaCostLabel:"28 MANA (12 OVERCHARGE)",cooldownLabel:"CHARGE 0.45s",colorHex:"#ff3b5c",accentHex:"#66f0ff",sigilPalette:"crimson",sigilVariant:"dismantle",stats:{power:98,speed:92,control:86,impact:100},summary:"Mengunci bidang potong ruang di cakrawala lalu melepaskan tebasan pemisah absolut yang benar-benar membelah menara monolit menjadi dua dengan penampang menyala emas, menghancurkan proyektil di jalurnya, dan merobek tubuh Boss.",guide:{pc:"Tahan KLIK KANAN (atau F / Q) hingga garis tebasan spasial berkilat cyan, lalu LEPASKAN untuk membelah seluruh bangunan & target di depanmu!",mobile:"Tahan tombol SLICE sampai garis potong menyala terang, lalu lepas. Saat Overcharge (Perfect Dodge), tap singkat langsung menebas!",mechanics:["REAL 3D BUILDING SLICING: Seluruh menara & pilar monolit di jalur tebasan benar-benar terbelah dua — bagian atas sempat jeda lalu meluncur miring & runtuh dengan penampang menyala kuning-emas!","Memotong dan melenyapkan seluruh proyektil & meteor Boss yang melintas di bidang tebasan.","Memicu 4-Stage Sakuga Impact Frame (Blue Lightning → White Slash → Black Starburst) + Space-Warp Lens Distortion & Triple Shockwave Rings!"],proTip:"Terbang menyamping sedikit saat men-charge agar sudut tebasan miring secara sinematik — kamu bahkan bisa membelah menara yang sama berkali-kali!"}},homing_zoltraak_barrage:{id:"homing_zoltraak_barrage",name:"Octa-Halo Homing Barrage",arcaneTitle:"MULTI-CIRCLE TRACKING ART · 8 HALOS",shortLabel:"SALVO",slot:"signature",element:"Prism Aether",castType:"BURST · 12 LANCES",manaCostLabel:"24 MANA (12 OVERCHARGE)",cooldownLabel:"5.0s CD",colorHex:"#5ef0ff",accentHex:"#8d9bff",sigilPalette:"cyan",sigilVariant:"barrage",stats:{power:84,speed:86,control:98,impact:78},summary:"Memanggil 8 lingkaran sihir melayang membentuk sayap di sekeliling penyihir, lalu meluncurkan 12 tombak pelacak melengkung bergaya anime secara beruntun ke arah Boss.",guide:{pc:"Tekan E (atau tombol angka 3) kapan saja saat terbang bebas untuk langsung memanggil 8 lingkaran sihir.",mobile:"Tap tombol SALVO di busur kanan. Kamu tetap bebas terbang, dash, dan menghindar selagi ke-12 tombak meluncur.",mechanics:["Setiap tombak melesat melebar ke samping sebelum melengkung tajam mengejar Boss (homing 5.5x).","Tetap menembak otomatis walaupun kamu terus bermanuver mengelilingi monolit atau menghindar.","Biaya Mana dipotong setengah (12 Mana) bila diaktifkan dalam kondisi Perfect Dodge Overcharge."],proTip:"Aktifkan tepat saat Boss mulai berputar cepat di Phase II/III — lengkungan homing-nya mampu mematahkan ritme Boss sambil terus memberi damage."}},fuga:{id:"fuga",name:"Fuga · Divine Flame",arcaneTitle:"FURNACE OPEN 「竈 開」 · THERMOBARIC ARROW",shortLabel:"FUGA",slot:"signature",element:"Divine Flame",castType:"TAP · OPEN → FLAME ARROW",manaCostLabel:"34 MANA",cooldownLabel:"7.5s CD",colorHex:"#ff7b24",accentHex:"#fff0a8",sigilPalette:"gold",sigilVariant:"fuga",stats:{power:99,speed:88,control:84,impact:100},summary:"「竈 開」 Open — Tanpa busur fisik! Langsung menyalakan bola api tungku dan menarik Anak Panah Api Ilahi 4-Sayap di udara, lalu melesatkannya sejauh 2.650m hingga menghantam target dan meledakkan Pilar Api Thermobaric 315m+ langsung dari permukaan tanah!",guide:{pc:"Tekan E (atau 3) untuk membuka 「開」 dan langsung membentuk Anak Panah Api Fuga (0.62s) sambil membidik — anak panah terus melesat jauh sampai menghantam target lalu meledakkan Pilar Api raksasa dari tanah!",mobile:"Tap tombol FUGA lalu arahkan bidikan saat bola api memanjang menjadi Anak Panah Api Ilahi — begitu menghantam target, Pilar Api Thermobaric meledak menjulang dari tanah ke langit!",mechanics:["CANON DIRECT FLAME ARROW (TANPA BUSUR): Membuka Bola Api Tungku lalu langsung memanjangkan Anak Panah Api 4-Sayap berheliks plasma di antara tangan!","LONG-RANGE IMPACT & GROUNDED INFERNO: Anak panah terus melesat sejauh 2.650m sampai menabrak Boss/monolit/tanah — dan ledakan Pilar Api 315m+, awan jamur, serta retakan lava SELALU mengakar di permukaan tanah (tidak pernah melayang)!","SHRINE DUST SYNERGY (LORE JJK): Tebasan Cleave, Dismantle, & World-Cutting Slash sebelumnya mengumpulkan hingga 5 Shrine Dust Stack — memperbesar pilar api & menambah damage hingga +45%!"],proTip:"Tebas Boss atau batu berkali-kali dengan Cleave & Dismantle terlebih dulu untuk mengisi Shrine Dust, lalu tekan E (FUGA) sebagai jurus pamungkas pembakar arena!"}},world_cutting_slash:{id:"world_cutting_slash",name:"World-Cutting Slash",arcaneTitle:"世界を断つ斬撃 · DRAGON SCALES · RECOIL · TWIN METEORS",shortLabel:"WCS",slot:"signature",element:"Spatial Void",castType:"3-CHANT RITUAL → WORLD BISECT",manaCostLabel:"38 MANA (18 OVERCHARGE)",cooldownLabel:"8.5s CD",colorHex:"#ff1e42",accentHex:"#ffffff",sigilPalette:"crimson",sigilVariant:"wcs",stats:{power:100,speed:98,control:84,impact:100},summary:"「龍鱗 · 反発 · 番の流星」 — Jurus pamungkas Raja Kutukan yang membelah RUANG & DUNIA itu sendiri! Menggelapkan langit dalam tekanan kutukan & memperlambat waktu, lalu melepas SATU tebasan mutlak yang membelah layar, langit, seluruh monolit 860m, dan mengeksekusi Boss!",guide:{pc:"Tekan E (atau 3) untuk memulai 3 bait mantra Shinjuku (0.96s) — langit menggelap & waktu melambat saat membidik, lalu SATU tebasan mutlak membelah dunia!",mobile:"Tap tombol WCS untuk mengaktifkan tekanan kutukan & mantra 3-bait — arahkan crosshair pada Boss & deretan monolit, lalu saksikan seluruh dunia terbelah dua!",mechanics:["VILLAIN ECLIPSE CHANT (TIME FREEZE): Dragon Scales → Recoil (waktu melambat 0.56x) → Twin Meteors (dunia hampir membeku 0.30x di bawah langit gelap kutukan) → jeda hening hitam-putih → DUNIA TERBELAH!","INFINITE HORIZON CUT & PERMANENT CHASM: Bilah sabit 5-lapis melesat sejauh 2.550m dengan gelombang kejut Mach beruntun, membelah hingga 60 monolit sampai ujung cakrawala, dan mengukir PARIT LUKA TANAH 1.950m PERMANEN sampai arena di-reset!","OVERPOWERED INFINITY BYPASS & EXECUTION: Menembus pertahanan Boss hingga jarak 2.500m dengan damage mutlak (520 + 18% Max HP), dan LANGSUNG MENGEKSEKUSI Boss jika HP ≤ 22%!"],proTip:"Sejajarkan Boss di depan deretan Monolith Titanic lalu tekan E (WCS) — satu tebasan akan membelah Boss sekaligus meruntuhkan seluruh barisan menara batu di belakangnya!"}},arcane_blink:{id:"arcane_blink",name:"Arcane Blink",arcaneTitle:"SPATIAL FOLDING · PHASE-THROUGH & AMBUSH WARP",shortLabel:"BLINK",slot:"utility",element:"Astral-Violet",castType:"2 CHARGES · FLIGHT WARP",manaCostLabel:"10 MANA (+30 ON DODGE)",cooldownLabel:"1.1s / CHARGE",colorHex:"#c47dff",accentHex:"#7ef3ff",sigilPalette:"violet",sigilVariant:"blink",stats:{power:35,speed:100,control:99,impact:88},summary:"Melipat ruang sejauh ~105m menembus monolit padat, menyergap tepat di belakang punggung Boss, dan meninggalkan Astral Afterimage Decoy yang mengecoh proyektil homing musuh.",guide:{pc:"TAP X (atau 2 / B) untuk Warp instan SEARAH TERBANGMU (WASD/Space/C) — atau bidik Boss untuk AMBUSH! TAHAN tombol untuk Slow-Mo Portal Beacon 3D. Punya 2 Charge!",mobile:"Arahkan joystick ke arah terbangmu lalu TAP BLINK (punya 2 Charge!), atau TAHAN untuk membidik Portal Beacon dalam slow-mo!",mechanics:["FLIGHT-DIRECTION WARP & 2-CHARGE STACK: Warp mengikuti arah terbang/gerakmu (kiri, kanan, mundur, naik, turun) dengan 2 Charge super cepat (1,1 detik/charge)!","PHASE-THROUGH, AMBUSH & SPATIAL PARRY: Menembus dinding monolit Titanic, menyergap punggung Boss, dan gelombang kedatangannya otomatis memusnahkan peluru Boss di sekitar titik mendarat!","5-GHOST AFTERIMAGE DECOY & CHARGE COMBO: Meninggalkan 5 bayangan astral + Decoy yang mengecoh homing Boss, serta TIDAK membatalkan charge Dismantle / Beam!"],proTip:"Tahan Dismantle sampai hampir penuh, lalu TAP X sambil membidik Boss untuk muncul tepat di punggungnya dan langsung melepas tebasan!"}}},hn=[Rt.zoltraak_rapid,Rt.cleave,Rt.giant_zoltraak_beam,Rt.dismantle,Rt.homing_zoltraak_barrage,Rt.fuga,Rt.world_cutting_slash,Rt.arcane_blink];function _o(){return{A:{id:"A",name:"DECK A · AETHER",subtitle:"Grand Zoltraak Beam Loadout (4 Slot Aktif)",accentHex:"#5eeeff",sigilPalette:"cyan",slots:{primary:"zoltraak_rapid",heavy:"giant_zoltraak_beam",signature:"homing_zoltraak_barrage",utility:"arcane_blink"}},B:{id:"B",name:"DECK B · SHRINE",subtitle:"Cleave + Dismantle + World-Cutting Slash (Fuga di Grimoire)",accentHex:"#ff5248",sigilPalette:"violet",slots:{primary:"cleave",heavy:"dismantle",signature:"world_cutting_slash",utility:"arcane_blink"}}}}function ha(o,e,t="#ffffff"){return o==="empty"?`<svg viewBox="0 0 100 100" class="grimoire-sigil-svg empty" aria-hidden="true">
      <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(160,185,220,0.28)" stroke-width="1.5" stroke-dasharray="5 6"/>
      <circle cx="50" cy="50" r="24" fill="none" stroke="rgba(160,185,220,0.2)" stroke-width="1.2"/>
      <line x1="36" y1="50" x2="64" y2="50" stroke="rgba(160,185,220,0.32)" stroke-width="1.5"/>
      <line x1="50" y1="36" x2="50" y2="64" stroke="rgba(160,185,220,0.32)" stroke-width="1.5"/>
    </svg>`:o==="lance"?`<svg viewBox="0 0 100 100" class="grimoire-sigil-svg" aria-hidden="true">
      <circle cx="50" cy="50" r="45" fill="none" stroke="${e}" stroke-width="1.8" opacity="0.9"/>
      <circle cx="50" cy="50" r="37" fill="none" stroke="${t}" stroke-width="1" stroke-dasharray="4 4" opacity="0.7"/>
      <polygon points="50,10 61,40 90,50 61,60 50,90 39,60 10,50 39,40" fill="none" stroke="${e}" stroke-width="1.6" opacity="0.88"/>
      <polygon points="50,21 71,50 50,79 29,50" fill="none" stroke="${t}" stroke-width="1.4" opacity="0.95"/>
      <circle cx="50" cy="50" r="7" fill="${t}" opacity="0.85"/>
    </svg>`:o==="cleave"?`<svg viewBox="0 0 100 100" class="grimoire-sigil-svg" aria-hidden="true">
      <circle cx="50" cy="50" r="44" fill="none" stroke="${e}" stroke-width="1.7" stroke-dasharray="10 4"/>
      <!-- 3x3 Cross-Grid Spiderweb Lattice -->
      <line x1="20" y1="34" x2="80" y2="34" stroke="${e}" stroke-width="1.7"/>
      <line x1="20" y1="50" x2="80" y2="50" stroke="#ffffff" stroke-width="1.9"/>
      <line x1="20" y1="66" x2="80" y2="66" stroke="${e}" stroke-width="1.7"/>
      <line x1="34" y1="20" x2="34" y2="80" stroke="${e}" stroke-width="1.7"/>
      <line x1="50" y1="20" x2="50" y2="80" stroke="#ffffff" stroke-width="1.9"/>
      <line x1="66" y1="20" x2="66" y2="80" stroke="${e}" stroke-width="1.7"/>
      <!-- Diagonal Spiderweb Sever Lines -->
      <line x1="14" y1="14" x2="86" y2="86" stroke="${t}" stroke-width="1.4" opacity="0.9"/>
      <line x1="86" y1="14" x2="14" y2="86" stroke="${t}" stroke-width="1.4" opacity="0.9"/>
      <polygon points="50,24 76,50 50,76 24,50" fill="none" stroke="#ffffff" stroke-width="1.2" opacity="0.78"/>
      <circle cx="50" cy="50" r="4.8" fill="#ffffff"/>
    </svg>`:o==="beam"?`<svg viewBox="0 0 100 100" class="grimoire-sigil-svg" aria-hidden="true">
      <circle cx="50" cy="50" r="46" fill="none" stroke="${e}" stroke-width="2.2"/>
      <circle cx="50" cy="50" r="38" fill="none" stroke="${t}" stroke-width="1.2" stroke-dasharray="7 3"/>
      <circle cx="50" cy="50" r="24" fill="none" stroke="${e}" stroke-width="1.8"/>
      <polygon points="50,6 88,72 12,72" fill="none" stroke="${e}" stroke-width="1.5" opacity="0.9"/>
      <polygon points="50,94 12,28 88,28" fill="none" stroke="${t}" stroke-width="1.5" opacity="0.9"/>
      <circle cx="50" cy="50" r="10" fill="${e}" opacity="0.9"/>
      <circle cx="50" cy="50" r="5" fill="#ffffff"/>
    </svg>`:o==="dismantle"?`<svg viewBox="0 0 100 100" class="grimoire-sigil-svg" aria-hidden="true">
      <circle cx="50" cy="50" r="44" fill="none" stroke="${e}" stroke-width="1.8" stroke-dasharray="18 5 4 5"/>
      <circle cx="50" cy="50" r="28" fill="none" stroke="${t}" stroke-width="1.3" opacity="0.85"/>
      <!-- Primary world-slicing severance blade -->
      <polygon points="4,52 44,47 50,41 56,47 96,48 56,53 50,59 44,53" fill="${e}" opacity="0.9"/>
      <line x1="6" y1="50" x2="94" y2="50" stroke="#ffffff" stroke-width="2.2"/>
      <!-- Secondary diagonal cleave lines -->
      <line x1="22" y1="22" x2="78" y2="78" stroke="${t}" stroke-width="1.3" opacity="0.82"/>
      <line x1="78" y1="22" x2="22" y2="78" stroke="${e}" stroke-width="1.3" opacity="0.82"/>
      <circle cx="50" cy="50" r="4.5" fill="#ffffff"/>
    </svg>`:o==="barrage"?`<svg viewBox="0 0 100 100" class="grimoire-sigil-svg" aria-hidden="true">
      <circle cx="50" cy="50" r="44" fill="none" stroke="${e}" stroke-width="1.6" stroke-dasharray="10 4"/>
      <circle cx="50" cy="50" r="30" fill="none" stroke="${t}" stroke-width="1.4"/>
      <rect x="23" y="23" width="54" height="54" fill="none" stroke="${e}" stroke-width="1.3" opacity="0.85"/>
      <rect x="23" y="23" width="54" height="54" transform="rotate(45 50 50)" fill="none" stroke="${t}" stroke-width="1.3" opacity="0.85"/>
      <circle cx="50" cy="11" r="3.4" fill="${e}"/>
      <circle cx="89" cy="50" r="3.4" fill="${e}"/>
      <circle cx="50" cy="89" r="3.4" fill="${e}"/>
      <circle cx="11" cy="50" r="3.4" fill="${e}"/>
      <circle cx="77" cy="23" r="2.8" fill="${t}"/>
      <circle cx="77" cy="77" r="2.8" fill="${t}"/>
      <circle cx="23" cy="77" r="2.8" fill="${t}"/>
      <circle cx="23" cy="23" r="2.8" fill="${t}"/>
      <circle cx="50" cy="50" r="6" fill="#ffffff" opacity="0.9"/>
    </svg>`:o==="fuga"?`<svg viewBox="0 0 100 100" class="grimoire-sigil-svg" aria-hidden="true">
      <circle cx="50" cy="50" r="45" fill="none" stroke="${e}" stroke-width="1.8" stroke-dasharray="14 4"/>
      <!-- Hexagonal Furnace Open Seal -->
      <polygon points="50,18 78,34 78,66 50,82 22,66 22,34" fill="none" stroke="${t}" stroke-width="1.2" opacity="0.72"/>
      <!-- Pure Direct-Forged Divine Flame Arrow (NO bow!) -->
      <line x1="12" y1="50" x2="84" y2="50" stroke="${e}" stroke-width="5.2" opacity="0.55" stroke-linecap="round"/>
      <line x1="14" y1="50" x2="86" y2="50" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/>
      <!-- Swept Flame Fletching Tail -->
      <polyline points="28,38 14,50 28,62" fill="none" stroke="${e}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- 4-Winged Broadhead Flame Spearhead -->
      <polygon points="94,50 70,37 76,50 70,63" fill="${e}"/>
      <polygon points="91,50 75,43 78,50 75,57" fill="#ffffff"/>
      <!-- Open Furnace Core Orb -->
      <circle cx="48" cy="50" r="7.5" fill="${e}" opacity="0.88"/>
      <circle cx="48" cy="50" r="4" fill="#ffffff"/>
    </svg>`:o==="wcs"?`<svg viewBox="0 0 100 100" class="grimoire-sigil-svg" aria-hidden="true">
      <!-- Severed upper half of the world circle (shifted up-left) -->
      <path d="M 12 64 A 42 42 0 0 1 78 14" fill="none" stroke="${e}" stroke-width="2.1"/>
      <path d="M 22 58 A 28 28 0 0 1 68 22" fill="none" stroke="${t}" stroke-width="1.2" opacity="0.8"/>
      <!-- Severed lower half of the world circle (shifted down-right) -->
      <path d="M 88 36 A 42 42 0 0 1 22 86" fill="none" stroke="${e}" stroke-width="2.1"/>
      <path d="M 78 42 A 28 28 0 0 1 32 78" fill="none" stroke="${t}" stroke-width="1.2" opacity="0.8"/>
      <!-- Twin Meteors flanking the spatial tear -->
      <circle cx="32" cy="28" r="4.5" fill="#09050e" stroke="${t}" stroke-width="1.8"/>
      <circle cx="68" cy="72" r="4.5" fill="#09050e" stroke="${e}" stroke-width="1.8"/>
      <!-- Pitch-black Void Seam + Blazing Razor World-Cutting Slash -->
      <polygon points="4,76 48,43 96,14 96,24 52,57 4,86" fill="#07030a" stroke="${e}" stroke-width="1.4"/>
      <line x1="2" y1="81" x2="98" y2="19" stroke="#ffffff" stroke-width="2.6"/>
    </svg>`:`<svg viewBox="0 0 100 100" class="grimoire-sigil-svg" aria-hidden="true">
    <circle cx="50" cy="50" r="45" fill="none" stroke="${e}" stroke-width="1.8" stroke-dasharray="14 5"/>
    <ellipse cx="50" cy="50" rx="40" ry="18" transform="rotate(30 50 50)" fill="none" stroke="${t}" stroke-width="1.3" opacity="0.85"/>
    <ellipse cx="50" cy="50" rx="40" ry="18" transform="rotate(-30 50 50)" fill="none" stroke="${e}" stroke-width="1.3" opacity="0.85"/>
    <polygon points="50,16 66,50 50,84 34,50" fill="none" stroke="#ffffff" stroke-width="1.6"/>
    <circle cx="50" cy="50" r="6.5" fill="${e}"/>
  </svg>`}const Pc="hean_grimoire_v5";class Dv{state;listeners=new Set;constructor(){this.state=this.loadState()}loadState(){const e={activeDeck:"A",decks:_o()};try{const t=window.localStorage.getItem(Pc);if(!t)return e;const i=JSON.parse(t),s=i.activeDeck==="B"?"B":"A",n=_o();for(const a of["A","B"]){const r=i.decks?.[a];if(!(!r||!r.slots))for(const l of Ns){const c=r.slots[l];c===null?n[a].slots[l]=null:typeof c=="string"&&c in Rt&&Rt[c].slot===l&&(n[a].slots[l]=c)}}return{activeDeck:s,decks:n}}catch{return e}}persist(){try{window.localStorage.setItem(Pc,JSON.stringify(this.state))}catch{}}emit(){this.persist();for(const e of this.listeners)e(this.state)}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}getState(){return this.state}getActiveDeckId(){return this.state.activeDeck}getDeck(e){return this.state.decks[e]}getActiveDeck(){return this.state.decks[this.state.activeDeck]}getActiveSlotSpellId(e){return this.state.decks[this.state.activeDeck].slots[e]}getActiveSlotSpell(e){const t=this.getActiveSlotSpellId(e);return t?Rt[t]:null}setActiveDeck(e){return this.state.activeDeck===e?!1:(this.state.activeDeck=e,this.emit(),!0)}swapActiveDeck(){return this.state.activeDeck=this.state.activeDeck==="A"?"B":"A",this.emit(),this.state.activeDeck}equipSpell(e,t){const i=Rt[t];if(!i)return!1;const s=this.state.decks[e];return s.slots[i.slot]===t?!1:(s.slots[i.slot]=t,this.emit(),!0)}clearSlot(e,t){const i=this.state.decks[e];return i.slots[t]===null?!1:(i.slots[t]=null,this.emit(),!0)}toggleSpellInDeck(e,t){const i=Rt[t];if(!i)return!1;const s=this.state.decks[e];return s.slots[i.slot]===t?(s.slots[i.slot]=null,this.emit(),!1):(s.slots[i.slot]=t,this.emit(),!0)}copyDeck(e,t){if(e===t)return;const i=this.state.decks[e].slots,s=this.state.decks[t].slots;for(const n of Ns)s[n]=i[n];this.emit()}resetDeck(e){const t=_o()[e];this.state.decks[e].slots={...t.slots},this.emit()}buildActiveHudSnapshot(){const e=this.getActiveDeck(),t={};for(const i of Ns){const s=e.slots[i],n=s?Rt[s]:null;t[i]={slot:i,spellId:s,shortLabel:n?n.shortLabel:"SEALED",name:n?n.name:"Slot Kosong",colorHex:n?n.colorHex:fn[i].accentHex,equipped:n!==null}}return{activeDeck:e.id,activeDeckName:e.name,activeDeckAccent:e.accentHex,slots:t}}}class Lv{renderer;scene;camera;post;input;audio;grimoire;world;destruction;monolithSlicer;hexShields;explosions;sonicBooms;dismantleVfx;cleaveVfx;fugaVfx;worldCuttingSlashVfx;blinkVfx;shrineDustStacks=0;projectiles;player;boss;isMobile;sandbox;rafId=0;lastTime=0;hitstopTimer=0;perfectDodgeSlowTimer=0;blinkFovPunch=0;cameraShake=0;currentFov=72;currentCamPos=new x(0,12,70);currentLookTarget=new x(0,12,0);currentCamDist=22;fpCurrentRoll=0;fpBobTime=0;fpBaseQuat=new vt;fpShakeQuat=new vt;fpRagdollQuat=new vt;fpEulerTmp=new Tt(0,0,0,"YXZ");matchStatus="playing";duelTime=0;beamClashWins=0;demoOrbitTime=0;epicNotice=null;epicNoticeTimer=0;epicNoticeSeq=0;fpsFrames=0;fpsAccum=0;currentFps=60;onHudUpdate;onLockChange;constructor(e,t,i){this.onHudUpdate=t,this.onLockChange=i,this.isMobile=Ph(),this.sandbox={autoDefense:!0,infiniteMana:!1,godMode:!1,bossActive:!0,bossDifficulty:"normal",arenaTheme:"daylight",graphicsQuality:this.isMobile?"balanced":"high",cameraSensitivity:1,baseFov:74,impactFrames:!0,slowMo:!1,targetLock:this.isMobile,firstPerson:!1,ragdollCamera:!0,showTouchControls:this.isMobile};const s=e.clientWidth||window.innerWidth,n=e.clientHeight||window.innerHeight;this.renderer=new Dg({antialias:!1,powerPreference:"high-performance"}),this.renderer.setSize(s,n);const a=this.isMobile?1.15:2;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,a)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=this.isMobile?Cr:qc,this.renderer.autoClear=!1,e.appendChild(this.renderer.domElement),this.scene=new fh,this.camera=new Jt(72,s/n,.3,3200),this.post=new Bg(this.renderer,Math.floor(s*this.renderer.getPixelRatio()),Math.floor(n*this.renderer.getPixelRatio()),this.isMobile),this.audio=new Ig,this.grimoire=new Dv,this.input=new Lg(this.renderer.domElement,r=>{r&&this.audio.unlock(),this.onLockChange?.(r)}),this.world=new Fg(this.scene,this.isMobile),this.destruction=new zg(this.scene),this.monolithSlicer=new Gg(this.scene,this.destruction,this.audio),this.hexShields=new Xg(this.scene),this.explosions=new Qg(this.scene),this.sonicBooms=new iv(this.scene),this.dismantleVfx=new sv(this.scene),this.cleaveVfx=new lv(this.scene,this.isMobile),this.fugaVfx=new fv(this.scene,this.isMobile),this.worldCuttingSlashVfx=new vv(this.scene,this.isMobile),this.blinkVfx=new xv(this.scene),this.projectiles=new Cv(this.scene,this.world,this.destruction,this.explosions,this.audio,(r,l,c,h)=>{h&&(this.triggerImpactFrame("halftone",.085,r),this.triggerHitstop(.055),this.addCameraShake(1.1),this.post.addFlash(.26))},this.hexShields),this.player=new Pv(this.scene,this.world,this.destruction,this.audio,this.hexShields,this.sonicBooms,this.explosions,this.projectiles,this.grimoire,{onCameraShake:r=>this.addCameraShake(r),onImpactFrame:(r,l,c)=>this.triggerImpactFrame(r,l,c),onHitstop:r=>this.triggerHitstop(r),onChroma:r=>this.post.addChromaPunch(r),onFlash:r=>this.post.addFlash(r),onImpactDust:r=>this.post.addImpactDust(r),onPerfectDodge:()=>{this.perfectDodgeSlowTimer=.38},onEpicNotice:(r,l)=>this.pushEpicNotice(r,l),onDismantlePreview:(r,l,c,h,u,d)=>{this.dismantleVfx.setChargePreview(r,l,c,h,u,d)},onExecuteDismantle:r=>this.executeDismantle(r),onExecuteCleave:r=>this.executeCleave(r),onFugaBowDraw:(r,l,c,h,u,d)=>{this.fugaVfx.setBowDraw(r,l,c,h,u,d)},onExecuteFuga:r=>this.executeFuga(r),onWcsChant:(r,l,c,h,u,d,p)=>{this.worldCuttingSlashVfx.setChantState(r,l,c,h,u,d,p)},onExecuteWorldCuttingSlash:r=>this.executeWorldCuttingSlash(r),onBlinkPreview:(r,l,c,h)=>{this.blinkVfx.setBeaconPreview(r,l,c,h,this.camera.position)},onExecuteBlinkWarp:(r,l,c,h)=>{this.blinkVfx.spawnWarp(r,l,c,h),this.post.triggerBlinkWarp(),this.blinkFovPunch=h==="ambush"?24:20,this.currentCamPos.lerp(l,.34)}}),this.boss=new kv(this.scene,this.world,this.destruction,this.audio,this.hexShields,this.explosions,this.projectiles,{onCameraShake:r=>this.addCameraShake(r),onImpactFrame:(r,l,c)=>this.triggerImpactFrame(r,l,c),onHitstop:r=>this.triggerHitstop(r),onFlash:r=>this.post.addFlash(r),onEpicNotice:(r,l)=>this.pushEpicNotice(r,l)}),this.resetMatch(),this.setGraphicsQuality(this.sandbox.graphicsQuality),this.setCameraSensitivity(this.sandbox.cameraSensitivity),window.addEventListener("resize",this.handleResize),this.lastTime=performance.now(),this.rafId=requestAnimationFrame(this.loop)}startPlay(){this.audio.unlock(),this.input.startSession(this.sandbox.showTouchControls||this.isMobile)}pausePlay(){this.input.pauseSession()}resetMatch(){this.matchStatus="playing",this.duelTime=0,this.beamClashWins=0,this.hitstopTimer=0,this.perfectDodgeSlowTimer=0,this.cameraShake=0,this.epicNotice=null,this.epicNoticeTimer=0,this.monolithSlicer.reset(this.world.obstacles),this.dismantleVfx.reset(),this.cleaveVfx.reset(),this.fugaVfx.reset(),this.worldCuttingSlashVfx.reset(),this.blinkVfx.reset(),this.shrineDustStacks=0,this.blinkFovPunch=0,this.post.setBlinkAimTint(0),this.post.setWcsChantTint(0),this.world.resetBreakables(),this.destruction.reset(),this.hexShields.reset(),this.explosions.reset(),this.sonicBooms.reset(),this.projectiles.reset(),this.player.reset(),this.boss.reset(),this.currentCamDist=this.camera.aspect<1?25:21.5,this.currentCamPos.set(0,13.5,this.player.pos.z+this.currentCamDist),this.updateCamera(.016,!1,!0)}setArenaTheme(e){this.sandbox.arenaTheme=e,this.world.setTheme(e)}getEffectiveDpr(e){const t=window.devicePixelRatio||1;return e==="high"?Math.min(t,this.isMobile?1.35:2):e==="balanced"?Math.min(t,this.isMobile?1.05:1.5):Math.min(t,this.isMobile?.82:1)}setGraphicsQuality(e){this.sandbox.graphicsQuality=e;const t=this.getEffectiveDpr(e),i=this.renderer.domElement.parentElement,s=i?.clientWidth||window.innerWidth,n=i?.clientHeight||window.innerHeight;this.renderer.setPixelRatio(t),this.renderer.setSize(s,n),this.renderer.shadowMap.enabled=e!=="lite",this.renderer.shadowMap.needsUpdate=!0,this.post.setQuality(e,Math.floor(s*t),Math.floor(n*t));const a=e==="high"?1:e==="balanced"?.72:.45;this.destruction.setQualityScale(a),this.world.setQualityScale(a)}setCameraSensitivity(e){const t=U.clamp(e,.4,2.2);this.sandbox.cameraSensitivity=t,this.input.sensitivity=.0021*t,this.input.touchSensitivity=.0052*t}setBaseFov(e){this.sandbox.baseFov=U.clamp(Math.round(e),60,105)}setFirstPerson(e){this.sandbox.firstPerson=e;const t=e&&this.input.isPlayActive&&!this.projectiles.isBeamClashActive();this.player.setFirstPersonVisualMode(t),e||(this.fpCurrentRoll=0),this.updateCamera(.016,!1,!0)}toggleFirstPerson(){this.setFirstPerson(!this.sandbox.firstPerson)}swapGrimoireDeck(){const e=this.grimoire.swapActiveDeck(),t=this.grimoire.getDeck(e);return this.player.triggerGrimoireSwapVfx(e),this.audio.playGrimoireSwap(e==="B"),this.post.addChromaPunch(.45),this.pushEpicNotice(`GRIMOIRE · ${t.name}`,e==="B"?"violet":"cyan",1.35),e}setActiveGrimoireDeck(e){if(!this.grimoire.setActiveDeck(e))return;const i=this.grimoire.getDeck(e);this.player.triggerGrimoireSwapVfx(e),this.audio.playGrimoireSwap(e==="B"),this.post.addChromaPunch(.45),this.pushEpicNotice(`GRIMOIRE · ${i.name}`,e==="B"?"violet":"cyan",1.35)}triggerImpactFrame(e,t,i){this.sandbox.impactFrames&&(this.post.triggerImpactFrame(e,t,i,this.camera),this.audio.playImpactFrameSnap())}executeDismantle(e){const{origin:t,direction:i,planeNormal:s,tiltRad:n,isOvercharge:a}=e,r=this.monolithSlicer.sliceObstaclesAlongBlade(this.world.obstacles,t,i,s,520,a?96:80);this.projectiles.severEnemyProjectilesAlongPlane(t,i,s,420,a?68:54);let l=!1;if(!this.boss.isDefeated()){const c=this.boss.pos.clone().sub(t),h=c.dot(i),u=new x().crossVectors(i,s).normalize(),d=Math.abs(c.dot(u)),p=Math.abs(c.dot(s));h>0&&h<440&&d<=(a?64:52)&&p<=this.boss.radius+8.5&&(l=this.boss.takeDismantleHit(a?215:180,i),l&&this.dismantleVfx.spawnSeveranceFlash(this.boss.pos,u,s,1.85))}this.dismantleVfx.spawnReleaseSlash(t,i,s,r.slicePoints),(r.slicedCount>0||l)&&(this.shrineDustStacks=Math.min(5,this.shrineDustStacks+2)),this.sandbox.impactFrames?this.post.triggerDismantleImpact(n,.24):(this.post.addChromaPunch(1.55),this.post.addFlash(.28)),this.triggerHitstop(.115),this.addCameraShake(r.slicedCount>0||l?1.85:1.35),this.audio.playDismantleRelease(r.slicedCount),l&&r.slicedCount>0?this.pushEpicNotice(`DISMANTLE · BOSS & ${r.slicedCount} MONOLITHS!`,"crimson",1.9):r.slicedCount>=2?this.pushEpicNotice(`DISMANTLE · ${r.slicedCount} MONOLITHS SEVERED!`,"crimson",1.8):l?this.pushEpicNotice("DISMANTLE · SEVERED!","crimson",1.7):r.slicedCount===1?this.pushEpicNotice("DISMANTLE · MONOLITH SPLIT!","crimson",1.65):this.pushEpicNotice("DISMANTLE","crimson",1.3)}executeCleave(e){const{origin:t,direction:i,slashIndex:s,isOvercharge:n}=e,a=n?74:58,r=280,l=t.clone().addScaledVector(i,2.4);this.cleaveVfx.spawnShockRing(l,i,.8,n?4.8:3.4,n);let c=1/0,h=null;if(!this.boss.isDefeated()){const A=this.boss.pos.clone().sub(t),w=A.dot(i),T=this.boss.radius+4.2;if(w>0&&w<r){const _=A.lengthSq()-w*w;_<=T*T&&(c=Math.max(1.5,w-Math.sqrt(Math.max(0,T*T-_))),h=t.clone().addScaledVector(i,c))}const E=this.player.pos.distanceTo(this.boss.pos);E<=a*.65&&A.normalize().dot(i)>.5&&(c=Math.min(c,E),h=this.boss.pos.clone())}const u=this.world.raycast(t,i,r),d=u?u.distance:1/0,p=h!==null&&c<=d;if((p?c:d)<=a){this.audio.playCleaveWebEtch(n);const A=p&&h?h:u.point,w=[.62,-.62,.16,-.88];if(this.cleaveVfx.spawnRangedSlash(t,A,w[s%w.length],n),p&&h){const T=t.clone().sub(this.boss.pos).normalize(),E=i.clone();return this.cleaveVfx.spawnSpiderwebGrid({point:this.boss.pos.clone(),normal:T,size:n?26:21,isBossWeb:!0,overcharge:n,detonateDelay:.22,duration:n?.92:.8,trackTarget:()=>this.boss.isDefeated()?null:this.boss.pos,onDetonate:()=>{if(this.boss.isDefeated())return;const _=this.boss.takeCleaveHit(30,E,!0,n);_.hit&&(this.shrineDustStacks=Math.min(5,this.shrineDustStacks+1),this.cleaveVfx.spawnMalevolentSlashBurst(this.boss.pos.clone(),n?24:19,n,n?8:6),this.cleaveVfx.spawnShockRing(this.boss.pos.clone(),T,3.5,n?24:18,n),this.projectiles.deflectEnemyProjectilesInSphere(this.boss.pos,13.5),this.audio.playCleaveShatter(!0,n),this.addCameraShake(_.staggered?1.05:n?.62:.44),this.post.addChromaPunch(_.staggered?1.15:n?.72:.48),this.post.addFlash(n?.14:.08),_.staggered?(this.triggerHitstop(.06),this.pushEpicNotice("TRUE CLEAVE · STAGGER BREAK!","crimson",1.45)):n&&(this.triggerHitstop(.028),s%2===0&&this.pushEpicNotice("OVERCHARGED CLEAVE · SPIDERWEB!","crimson",1.15)))}}),!0}if(u){const T=u.point.clone(),E=u.normal.clone().normalize();return this.cleaveVfx.spawnSpiderwebGrid({point:T,normal:E,size:n?32:24,isBossWeb:!1,overcharge:n,detonateDelay:.23,duration:n?.96:.84,onDetonate:()=>{this.shrineDustStacks=Math.min(5,this.shrineDustStacks+1),this.cleaveVfx.spawnCubeShatter(T,E,n),this.cleaveVfx.spawnMalevolentSlashBurst(T,n?22:17,n,5),this.cleaveVfx.spawnShockRing(T,E,3,n?25:19,n),this.destruction.spawnCrater(T,E,n?6.5:4.8),this.explosions.spawn(T,n?7.5:5.4,.38,"energy_clash"),this.projectiles.deflectEnemyProjectilesInSphere(T,12),this.audio.playCleaveShatter(!1,n),this.addCameraShake(n?.48:.34),this.post.addChromaPunch(n?.5:.32)}}),!0}}const v=p&&h?h:u?u.point.clone():t.clone().addScaledVector(i,185),g=[.6,-.6,.14,-.92,.92,-.18],f=g[s%g.length];this.cleaveVfx.spawnRangedSlash(t,v,f,n),this.audio.playCleaveRazor(n);const y=Math.abs(i.y)<.9?new x(0,1,0):new x(1,0,0),S=new x().crossVectors(i,y).normalize(),M=new x().crossVectors(S,i).normalize().applyAxisAngle(i,f);if(this.projectiles.severEnemyProjectilesAlongPlane(t,i,M,Math.min(r,t.distanceTo(v)+8),n?9.5:7),p&&h){const A=t.clone().sub(this.boss.pos).normalize(),w=this.boss.takeCleaveHit(15,i,!1,n);w.hit&&(this.cleaveVfx.spawnMalevolentSlashBurst(h,n?16:12.5,n,4),this.cleaveVfx.spawnSpiderwebGrid({point:this.boss.pos.clone(),normal:A,size:13,isBossWeb:!1,overcharge:n,detonateDelay:.12,duration:.48,trackTarget:()=>this.boss.isDefeated()?null:this.boss.pos}),this.addCameraShake(w.staggered?.72:.18),w.staggered&&this.pushEpicNotice("CLEAVE · BOSS STAGGERED!","crimson",1.35))}else if(u){const A=u.point.clone(),w=u.normal.clone().normalize();this.cleaveVfx.spawnSpiderwebGrid({point:A,normal:w,size:14.5,isBossWeb:!1,overcharge:n,detonateDelay:.14,duration:.56,onDetonate:()=>{this.cleaveVfx.spawnCubeShatter(A,w,n,10),this.cleaveVfx.spawnCrossSlashFlash(A,11.5,n),this.destruction.spawnCrater(A,w,2.8)}})}return!1}executeFuga(e){const t=this.shrineDustStacks;this.shrineDustStacks=0,this.audio.playFugaRelease(),this.addCameraShake(.68),this.post.addChromaPunch(.75),this.blinkFovPunch=Math.max(this.blinkFovPunch,14),this.fugaVfx.launchArrow({origin:e.origin,direction:e.direction,dustStacks:t,homingTarget:()=>this.boss.isDefeated()?null:this.boss.pos,onTickFlight:(i,s,n)=>{if(this.projectiles.deflectEnemyProjectilesInSphere(i,13.5),!this.boss.isDefeated()&&i.distanceTo(this.boss.pos)<=this.boss.radius+7.5)return this.detonateFuga(this.boss.pos.clone(),n),!0;const a=i.clone().sub(s),r=a.length();if(r>.01){const l=this.world.raycast(s,a.divideScalar(r),r+2.5);if(l)return this.detonateFuga(l.point.clone(),n),!0}return!1}})}detonateFuga(e,t){const i=50+t*7.5,s=new x(e.x,0,e.z);this.fugaVfx.spawnThermobaricPillar({point:s,dustStacks:t,onBurnTick:(a,r,l)=>{if(this.boss.isDefeated())return;Math.hypot(this.boss.pos.x-a.x,this.boss.pos.z-a.z)<=r+this.boss.radius&&this.boss.pos.y<=a.y+l&&this.boss.takeFugaHit(26+t*4,new x(0,1,0),!0)}}),this.projectiles.deflectEnemyProjectilesInSphere(s,110),e.y>8&&this.projectiles.deflectEnemyProjectilesInSphere(e,90);let n=!1;if(!this.boss.isDefeated()){const a=Math.hypot(this.boss.pos.x-s.x,this.boss.pos.z-s.z),r=this.boss.pos.distanceTo(e);if(a<=i+this.boss.radius||r<=i+this.boss.radius){const l=this.boss.pos.clone().sub(s);l.lengthSq()<.01&&l.set(0,1,0);const c=Math.round(215*(1+t*.09));n=this.boss.takeFugaHit(c,l,!1)}}this.destruction.spawnCrater(s,new x(0,1,0),14+t*1.6),this.cleaveVfx.spawnCubeShatter(s,new x(0,1,0),!0,36),this.explosions.spawn(s,30+t*4,1.45,"classic"),e.y>10&&this.explosions.spawn(e,20+t*2.5,1.15,"classic"),this.sandbox.impactFrames?this.post.triggerFugaImpact(s,this.camera):(this.post.addChromaPunch(1.85),this.post.addFlash(.36)),this.triggerHitstop(.115),this.addCameraShake(2.35),this.audio.playFugaDetonate(t),t>=3?this.pushEpicNotice(n?"「開」 FUGA · THERMOBARIC INFERNO!":"「開」 FUGA · FURNACE IGNITED!","gold",2.1):this.pushEpicNotice(n?"「開」 FUGA · DIRECT HIT!":"「開」 FUGA · DIVINE FLAME!","gold",1.85)}executeWorldCuttingSlash(e){const{origin:t,direction:i,planeNormal:s,tiltRad:n,isOvercharge:a}=e,r=this.monolithSlicer.sliceObstaclesAlongBlade(this.world.obstacles,t,i,s,2600,a?440:360,60);this.projectiles.severEnemyProjectilesAlongPlane(t,i,s,2500,a?320:260);let l=!1,c=0,h=!1,u=null;const d=new x().crossVectors(i,s).normalize();if(!this.boss.isDefeated()){const p=this.boss.pos.clone().sub(t),m=p.dot(i),v=Math.abs(p.dot(d)),g=Math.abs(p.dot(s));if(m>0&&m<2500&&v<=(a?320:260)&&g<=this.boss.radius+28){u=this.boss.pos.clone();const f=this.boss.takeWorldCuttingSlashHit(520,i,a);l=f.hit,c=f.finalDamage,h=f.executed,l&&(this.dismantleVfx.spawnSeveranceFlash(this.boss.pos,d,s,3.4),this.cleaveVfx.spawnCubeShatter(this.boss.pos,s,!0,36))}}this.worldCuttingSlashVfx.spawnWorldCuttingSlash(t,i,s,r.slicePoints,u),this.shrineDustStacks=Math.min(5,this.shrineDustStacks+4),this.sandbox.impactFrames?this.post.triggerWorldCuttingSlashImpact(-n,.34):(this.post.addChromaPunch(2),this.post.addFlash(.45)),this.triggerHitstop(.18),this.addCameraShake(2.6),this.blinkFovPunch=Math.max(this.blinkFovPunch,24),this.audio.playWcsRelease(r.slicedCount+(l?3:0)),h?this.pushEpicNotice("「世界を断つ斬撃」 ABSOLUTE BISECTION · EXECUTED!","crimson",2.8):l&&r.slicedCount>0?this.pushEpicNotice(`「世界を断つ斬撃」 BOSS -${c} & ${r.slicedCount} MONOLITHS SEVERED!`,"crimson",2.5):l?this.pushEpicNotice(`「世界を断つ斬撃」 INFINITY SEVERED · -${c}!`,"crimson",2.4):r.slicedCount>=2?this.pushEpicNotice(`「世界を断つ斬撃」 ${r.slicedCount} MONOLITHS BISECTED!`,"crimson",2.25):this.pushEpicNotice("「世界を断つ斬撃」 WORLD-CUTTING SLASH!","crimson",2)}triggerHitstop(e){this.hitstopTimer=Math.max(this.hitstopTimer,e)}addCameraShake(e){this.cameraShake=Math.min(2.6,this.cameraShake+e)}pushEpicNotice(e,t="cyan",i=1.65){this.epicNoticeSeq++,this.epicNotice={id:this.epicNoticeSeq,text:e,tone:t},this.epicNoticeTimer=i}handleResize=()=>{const e=this.renderer.domElement.parentElement,t=e?.clientWidth||window.innerWidth,i=e?.clientHeight||window.innerHeight,s=this.getEffectiveDpr(this.sandbox.graphicsQuality);this.camera.aspect=t/i,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(s),this.renderer.setSize(t,i),this.post.resize(Math.floor(t*s),Math.floor(i*s))};loop=e=>{this.rafId=requestAnimationFrame(this.loop);const t=Math.min(.04,Math.max(5e-4,(e-this.lastTime)/1e3));this.lastTime=e,this.fpsFrames++,this.fpsAccum+=t,this.fpsAccum>=.4&&(this.currentFps=Math.round(this.fpsFrames/this.fpsAccum),this.fpsFrames=0,this.fpsAccum=0),this.input.wasKeyPressed("KeyR")&&this.resetMatch(),this.input.wasKeyPressed("KeyT")&&this.input.isPlayActive&&(this.sandbox.slowMo=!this.sandbox.slowMo),this.input.wasKeyPressed("Tab")&&this.input.isPlayActive&&(this.sandbox.targetLock=!this.sandbox.targetLock),this.input.wasKeyPressed("KeyV")&&this.input.isPlayActive&&this.toggleFirstPerson(),this.input.wasDeckSwapPressed()&&this.input.isPlayActive&&this.swapGrimoireDeck(),this.post.update(t),this.cameraShake=Math.max(0,this.cameraShake-t*4.2),this.epicNoticeTimer>0&&(this.epicNoticeTimer=Math.max(0,this.epicNoticeTimer-t),this.epicNoticeTimer<=0&&(this.epicNotice=null));let i=t;if(this.hitstopTimer>0?(this.hitstopTimer=Math.max(0,this.hitstopTimer-t),i=0,this.hitstopTimer<=0&&(this.player.releaseQueuedLaunch(),this.boss.releaseQueuedLaunch(),i=t)):this.perfectDodgeSlowTimer>0?(this.perfectDodgeSlowTimer=Math.max(0,this.perfectDodgeSlowTimer-t),i=t*.28):this.player.isBlinkAiming()?i=t*.22:this.player.getWcsChantStage()===3?i=t*.3:this.player.getWcsChantStage()===2?i=t*.56:this.sandbox.slowMo&&(i=t*.34),this.post.setBlinkAimTint(this.player.isBlinkAiming()?1:0),this.post.setWcsChantTint(this.player.getWcsChantProgress()),this.blinkFovPunch=Math.max(0,this.blinkFovPunch-t*72),i>0&&this.world.update(i),this.input.isPlayActive){const s=this.sandbox.firstPerson&&!this.projectiles.isBeamClashActive();if(this.player.setFirstPersonVisualMode(s),this.matchStatus==="playing"){if(this.duelTime+=t,i>0){this.player.update(i,t,this.input,this.camera,this.boss.pos,!this.boss.isDefeated(),this.sandbox),this.boss.update(i,this.camera.position,this.player.pos,this.player.vel,this.sandbox);const n=this.input.isFireHeld()||this.input.isBeamChargeHeld(),a=this.input.wasClashTapPressed(),r=this.sandbox.bossDifficulty==="hyper"?1.24:this.sandbox.bossDifficulty==="zen"?.78:1,l=this.projectiles.stepBeamClash(i,n,a,this.boss.phase,this.player.pos,this.boss.pos,r);l.justStarted&&(this.addCameraShake(1.15),this.post.addChromaPunch(1.1),this.post.addFlash(.24)),l.active&&(this.cameraShake=Math.max(this.cameraShake,.32)),l.outcome!=="none"&&(l.outcome==="player_win"?(this.beamClashWins++,this.pushEpicNotice("CLASH VICTORY!","gold",1.85)):l.outcome==="draw"&&this.pushEpicNotice("BEAM CLASH DRAW!","cyan",1.5),this.audio.playBeamClashFinish(l.outcome==="player_win"),this.player.onBeamClashOutcome(l.outcome,l.clashPoint,this.boss.pos,this.sandbox),this.boss.onBeamClashOutcome(l.outcome,l.clashPoint,this.player.pos)),this.player.interceptIncomingBeamsImmediate(this.sandbox),this.projectiles.update(i,this.camera.position,this.player.pos,this.boss.pos,this.blinkVfx.getActiveDecoyPosition(),()=>{this.blinkVfx.shatterDecoy(),this.audio.playDecoyShatter(),this.pushEpicNotice("DECOY BAITED!","violet",1.25)})}this.boss.isDefeated()?this.matchStatus="victory":this.player.hp<=0&&(this.matchStatus="defeat",this.explosions.spawn(this.player.pos,9.5,1),this.audio.playExplosion(1.6),this.triggerImpactFrame("halftone",.17,this.player.pos))}else i>0&&(this.projectiles.update(i*.45,this.camera.position,this.player.pos,this.boss.pos),this.audio.updateWind(0));i>0&&(this.destruction.update(i),this.monolithSlicer.update(i),this.hexShields.update(i),this.explosions.update(i,this.camera.position),this.sonicBooms.update(i),this.dismantleVfx.update(i),this.cleaveVfx.update(i,this.camera.position),this.fugaVfx.update(i),this.worldCuttingSlashVfx.update(i),this.blinkVfx.update(t,this.camera.position)),this.updateCamera(t,!0)}else{this.player.setFirstPersonVisualMode(!1),this.demoOrbitTime+=t,this.boss.syncIdleVisuals(t,this.player.pos),this.destruction.update(t),this.monolithSlicer.update(t),this.hexShields.update(t),this.explosions.update(t,this.camera.position),this.sonicBooms.update(t),this.dismantleVfx.update(t),this.cleaveVfx.update(t,this.camera.position),this.fugaVfx.update(t),this.worldCuttingSlashVfx.update(t),this.blinkVfx.update(t,this.camera.position),this.audio.updateWind(0);const s=Math.sin(this.demoOrbitTime*.25)*.24,n=this.camera.aspect<1?24:21;this.camera.position.set(this.player.pos.x+Math.sin(s)*n,this.player.pos.y+6.8+Math.sin(this.demoOrbitTime*.5)*.6,this.player.pos.z+Math.cos(s)*n),this.camera.lookAt(0,17,-28),this.post.setSpeedLines(0)}this.post.render(this.scene,this.camera),this.input.endFrame(),this.onHudUpdate?.({playerHp:this.player.hp,playerMaxHp:this.player.maxHp,playerMana:this.player.mana,playerMaxMana:this.player.maxMana,dashCooldownRatio:this.player.getDashCooldownRatio(),salvoCooldownRatio:this.player.getSalvoCooldownRatio(),salvoActive:this.player.isSalvoActive(),wcsChantStage:this.player.getWcsChantStage(),blinkCooldownRatio:this.player.getBlinkCooldownRatio(),blinkCharges:this.player.getBlinkCharges(),blinkMaxCharges:this.player.getBlinkMaxCharges(),isFlying:this.player.isFlying(),isSliding:this.player.isSliding(),beamChargeRatio:this.player.getHeavyChargeRatio(),playerLaunched:this.player.isLaunched(),nearWallForKick:this.player.nearWallForKick,perfectDodgeTimer:this.player.perfectDodgeTimer,beamClashActive:this.projectiles.isBeamClashActive(),beamClashProgress:this.projectiles.getBeamClashProgress(),autoDeflectCount:this.player.autoDeflectCount,perfectDodgeCount:this.player.perfectDodgeCount,wallKickCount:this.player.wallKickCount,beamClashWins:this.beamClashWins,duelTime:this.duelTime,bossDifficulty:this.sandbox.bossDifficulty,speed:Math.round(this.player.vel.length()),bossHp:this.boss.hp,bossMaxHp:this.boss.maxHp,bossPhase:this.boss.phase,bossStateLabel:this.boss.stateLabel,bossTelegraphWarning:this.boss.isTelegraphingBigAttack,matchStatus:this.matchStatus,fps:this.currentFps,locked:this.input.isPlayActive,targetLock:this.sandbox.targetLock,firstPerson:this.sandbox.firstPerson,ragdollCamera:this.sandbox.ragdollCamera,slowMo:this.sandbox.slowMo,autoDefense:this.sandbox.autoDefense,epicNotice:this.epicNotice,grimoire:this.grimoire.buildActiveHudSnapshot()})};updateCamera(e,t,i=!1){const s=this.player.getCameraForward(),n=this.player.getCameraRight(),a=this.player.vel.length(),r=this.player.isLaunched(),l=this.projectiles.isBeamClashActive(),c=this.camera.aspect<.95,h=this.sandbox.firstPerson&&!l,u=this.sandbox.baseFov,d=h?Math.min(112,u+(c?12:8)):Math.min(108,u+(c?4:0)),p=r?(this.player.launchHeavy?14:8)*Math.max(0,1-this.player.launchElapsed*.9):0,m=l?6:0,v=h?U.clamp((a-22)*.26,0,22):U.clamp((a-28)*.3,0,18),g=-this.player.getFugaDrawProgress()*8.5,f=-this.player.getWcsChantProgress()*11.5,y=d+v+p+m+this.blinkFovPunch+g+f,S=U.lerp(this.currentFov,y,1-Math.exp(-9*e));Math.abs(S-this.currentFov)>.01&&(this.currentFov=S,this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix());const M=l?.62:U.clamp((a-(h?32:36))/48,0,1);if(this.post.setSpeedLines(M),h){this.fpBobTime+=e;const H=this.sandbox.ragdollCamera&&this.player.ragdollBlend>.005,Y=H?this.player.ragdollBlend:0,z=U.clamp(1-a/42,0,1)*(1-Y),ee=Math.sin(this.fpBobTime*2.6)*.055*z,de=Math.cos(this.fpBobTime*1.3)*.03*z,Se=this.player.getFirstPersonCameraOffsetY()*(1-Y),De=U.lerp(.85,.28,Y)+Se,He=this.player.pos.clone().add(new x(0,De+ee,0)).addScaledVector(n,de),J=this.player.vel.dot(n);let se=U.clamp(-J*.0021,-.105,.105);if(r&&!this.sandbox.ragdollCamera){const ke=Math.max(0,1-this.player.launchElapsed*.65);se=(J>=0?1:-1)*(this.player.launchHeavy?.28:.18)*ke}this.fpCurrentRoll=i?se:U.lerp(this.fpCurrentRoll,se,1-Math.exp(-10.5*e)),this.currentCamPos.copy(He),this.currentLookTarget.copy(He).addScaledVector(s,58);const be=He.clone();let ue=0,Re=0,Ie=0;if(t&&this.cameraShake>.005){const ke=this.cameraShake*this.cameraShake;be.x+=(Math.random()-.5)*ke*.24,be.y+=(Math.random()-.5)*ke*.24,be.z+=(Math.random()-.5)*ke*.24,ue=(Math.random()-.5)*ke*.022,Re=(Math.random()-.5)*ke*.022,Ie=(Math.random()-.5)*ke*.036}const Ve=this.player.getFirstPersonPitchKick();this.camera.position.copy(be),this.fpEulerTmp.set(U.clamp(this.player.pitch+Ve+Re,-1.42,1.42),this.player.yaw+ue,this.fpCurrentRoll+Ie,"YXZ"),this.fpBaseQuat.setFromEuler(this.fpEulerTmp),H?(this.fpEulerTmp.set(Re*1.4,ue*1.4,Ie*1.6,"YXZ"),this.fpShakeQuat.setFromEuler(this.fpEulerTmp),this.fpRagdollQuat.copy(this.player.ragdollQuat).multiply(this.fpShakeQuat),this.camera.quaternion.copy(this.fpBaseQuat).slerp(this.fpRagdollQuat,Y)):this.camera.quaternion.copy(this.fpBaseQuat);return}this.fpCurrentRoll=0;const A=c?25:21.5,w=U.clamp((a-42)*.14,0,11.5),T=r?U.clamp(this.player.launchElapsed/.72,0,1):1,E=r?(this.player.launchHeavy?36:22)*(1-T*.25):0,_=A+w+E;this.currentCamDist=i?_:U.lerp(this.currentCamDist,_,1-Math.exp(-(r?4.2:5.4)*e));const b=r?4.8+(1-T)*4.2:4.4,P=this.player.pos.clone().add(new x(0,b,0)).addScaledVector(n,.35),F=s.clone().negate();let D,L;if(l){const H=this.boss.pos.clone().sub(this.player.pos),Y=Math.max(12,H.length());H.divideScalar(Y);const z=new x().crossVectors(H,new x(0,1,0));z.lengthSq()<.01&&z.set(1,0,0),z.normalize();const ee=this.projectiles.clashPoint.clone(),de=this.player.pos.clone().lerp(ee,.36),Se=U.clamp(Y*.36,18,34),De=c?20:16;D=de.clone().addScaledVector(z,Se).addScaledVector(H,-De).add(new x(0,6.5,0)),D.y<3.5&&(D.y=3.5),L=ee.clone()}else{const H=this.world.raycast(P,F,this.currentCamDist),Y=H?Math.max(5.5,H.distance-.85):this.currentCamDist;D=P.clone().addScaledVector(F,Y),D.y<2.6&&(D.y=2.6),L=r?this.player.pos.clone().add(new x(0,1.4,0)).lerp(P.clone().addScaledVector(s,32),T*.22):P.clone().addScaledVector(s,58)}if(i)this.currentCamPos.copy(D),this.currentLookTarget.copy(L);else{let H=l?7.5:18;if(r){const z=this.player.launchHeavy?1.55:2.6;H=U.lerp(z,6.8,T*T)}const Y=l?14:r?18:22;this.currentCamPos.lerp(D,1-Math.exp(-H*e)),this.currentLookTarget.lerp(L,1-Math.exp(-Y*e))}const V=this.currentCamPos.clone();if(t&&this.cameraShake>.005){const H=this.cameraShake*this.cameraShake*.48;V.x+=(Math.random()-.5)*H,V.y+=(Math.random()-.5)*H,V.z+=(Math.random()-.5)*H}this.camera.position.copy(V),this.camera.lookAt(this.currentLookTarget)}dispose(){cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.handleResize),this.input.dispose(),this.post.dispose(),this.renderer.dispose()}}class Iv{container;grimoire;onActivateDeck;onPlaySfx;editingDeck="A";filterSlot="all";selectedSpellId="zoltraak_rapid";constructor(e,t,i,s){this.container=e,this.grimoire=t,this.onActivateDeck=i,this.onPlaySfx=s,this.editingDeck=t.getActiveDeckId(),this.grimoire.subscribe(()=>this.render()),this.container.addEventListener("click",this.handleClick),this.render()}syncEditingDeckToActive(){this.editingDeck=this.grimoire.getActiveDeckId(),this.render()}handleClick=e=>{const t=e.target?.closest("[data-g-action]");if(!t)return;const i=t.dataset.gAction;if(i==="select-deck"){const s=t.dataset.deck==="B"?"B":"A";this.editingDeck=s,this.onPlaySfx(s==="B"),this.render();return}if(i==="activate-deck"){const s=t.dataset.deck==="B"?"B":"A";this.editingDeck=s,this.onActivateDeck(s),this.render();return}if(i==="copy-deck"){const s=this.editingDeck==="A"?"B":"A";this.grimoire.copyDeck(this.editingDeck,s),this.onPlaySfx(s==="B");return}if(i==="reset-deck"){this.grimoire.resetDeck(this.editingDeck),this.onPlaySfx(this.editingDeck==="B");return}if(i==="focus-slot"){const s=t.dataset.slot;if(!s)return;this.filterSlot=this.filterSlot===s?"all":s;const a=this.grimoire.getDeck(this.editingDeck).slots[s];if(a)this.selectedSpellId=a;else{const r=hn.find(l=>l.slot===s);r&&(this.selectedSpellId=r.id)}this.render();return}if(i==="clear-slot"){e.stopPropagation();const s=t.dataset.slot;if(!s)return;this.grimoire.clearSlot(this.editingDeck,s),this.onPlaySfx(this.editingDeck==="B");return}if(i==="filter-slot"){const s=t.dataset.slot;if(!s)return;this.filterSlot=s;const n=this.getFilteredSpells();n.length>0&&!n.some(a=>a.id===this.selectedSpellId)&&(this.selectedSpellId=n[0].id),this.render();return}if(i==="select-spell"){const s=t.dataset.spell;if(!s||!(s in Rt))return;this.selectedSpellId=s,this.render();return}if(i==="toggle-equip"){const s=t.dataset.deck==="B"?"B":"A",n=t.dataset.spell;if(!n||!(n in Rt))return;this.grimoire.toggleSpellInDeck(s,n),this.onPlaySfx(s==="B")}};getFilteredSpells(){return this.filterSlot==="all"?hn:hn.filter(e=>e.slot===this.filterSlot)}render(){const e=this.grimoire.getState(),t=e.decks[this.editingDeck],i=this.editingDeck==="A"?"B":"A",s=e.activeDeck===this.editingDeck,n=this.getFilteredSpells(),a=Rt[this.selectedSpellId]??hn[0],r=e.decks.A,l=e.decks.B,c=r.slots[a.slot]===a.id,h=l.slots[a.slot]===a.id,u=["A","B"].map(S=>{const M=e.decks[S],A=Ns.filter(E=>M.slots[E]!==null).length,w=this.editingDeck===S,T=e.activeDeck===S;return`
          <button
            type="button"
            class="g-deck-tab ${w?"editing":""} ${S==="B"?"deck-b":"deck-a"}"
            data-g-action="select-deck"
            data-deck="${S}"
          >
            <div class="g-deck-tab-top">
              <span class="g-deck-name">${M.name}</span>
              ${T?'<span class="g-live-badge">● AKTIF</span>':'<span class="g-standby-badge">QUICK-SWAP</span>'}
            </div>
            <div class="g-deck-tab-sub">
              <span>${A}/4 Slot Terisi</span>
              <span class="g-deck-swap-hint">${S==="A"?"Cyan Resonance":"Eclipse Resonance"}</span>
            </div>
          </button>
        `}).join(""),d=Ns.map(S=>{const M=fn[S],A=t.slots[S],w=A?Rt[A]:null,T=this.filterSlot===S,E=w!==null&&w.id===a.id;return`
        <div
          class="g-slot-card ${w?"filled":"empty"} ${T?"filtered":""} ${E?"viewing":""}"
          style="--slot-accent:${w?w.colorHex:M.accentHex}"
          data-g-action="focus-slot"
          data-slot="${S}"
          role="button"
          tabindex="0"
        >
          <div class="g-slot-head">
            <span class="g-slot-roman">${M.roman} · ${M.label}</span>
            ${w?`<button type="button" class="g-slot-clear" title="Kosongkan slot ini" data-g-action="clear-slot" data-slot="${S}">×</button>`:`<span class="g-slot-key">${M.mobileBtn}</span>`}
          </div>
          <div class="g-slot-body">
            <div class="g-slot-sigil">
              ${w?ha(w.sigilVariant,w.colorHex,w.accentHex):ha("empty",M.accentHex)}
            </div>
            <div class="g-slot-info">
              <div class="g-slot-spell-name">${w?w.name:"Slot Kosong"}</div>
              <div class="g-slot-bind">${M.mobileBtn} · ${M.pcKey}</div>
            </div>
          </div>
        </div>
      `}).join(""),p=[{id:"all",label:"SEMUA"},...Ns.map(S=>({id:S,label:fn[S].label}))].map(S=>`
        <button
          type="button"
          class="g-filter-pill ${this.filterSlot===S.id?"active":""}"
          data-g-action="filter-slot"
          data-slot="${S.id}"
        >${S.label}</button>`).join(""),m=n.map(S=>{const M=fn[S.slot],A=r.slots[S.slot]===S.id,w=l.slots[S.slot]===S.id;return`
          <button
            type="button"
            class="g-spell-item ${S.id===a.id?"selected":""}"
            style="--spell-col:${S.colorHex};--spell-acc:${S.accentHex}"
            data-g-action="select-spell"
            data-spell="${S.id}"
          >
            <div class="g-spell-item-sigil">
              ${ha(S.sigilVariant,S.colorHex,S.accentHex)}
            </div>
            <div class="g-spell-item-main">
              <div class="g-spell-item-top">
                <span class="g-spell-item-name">${S.name}</span>
                <span class="g-spell-item-slot">${M.label}</span>
              </div>
              <div class="g-spell-item-meta">
                <span>${S.element}</span>
                <span>·</span>
                <span>${S.castType}</span>
              </div>
              <div class="g-spell-item-badges">
                ${A?'<span class="g-deck-pip pip-a">DECK A</span>':""}
                ${w?'<span class="g-deck-pip pip-b">DECK B</span>':""}
                ${!A&&!w?'<span class="g-deck-pip pip-none">TERBUKA</span>':""}
              </div>
            </div>
          </button>
        `}).join(""),v=fn[a.slot],f=[{label:"DAYA HANCUR",value:a.stats.power},{label:"KECEPATAN",value:a.stats.speed},{label:"KONTROL",value:a.stats.control},{label:"STAGGER",value:a.stats.impact}].map(S=>`
        <div class="g-stat-row">
          <span class="g-stat-label">${S.label}</span>
          <div class="g-stat-track">
            <div class="g-stat-fill" style="width:${S.value}%"></div>
          </div>
          <span class="g-stat-num">${S.value}</span>
        </div>
      `).join(""),y=a.guide.mechanics.map(S=>`<li><span class="g-rune-bullet">✦</span><span>${S}</span></li>`).join("");this.container.innerHTML=`
      <div class="grimoire-shell">
        <!-- Header Dual-Deck Bar -->
        <div class="g-topbar">
          <div class="g-deck-tabs">${u}</div>
          <div class="g-deck-tools">
            ${s?'<span class="g-quickswap-chip">QUICK-SWAP: Z / 1 / SCROLL · HP: DECK</span>':`<button type="button" class="g-tool-btn primary" data-g-action="activate-deck" data-deck="${this.editingDeck}">AKTIFKAN DECK ${this.editingDeck}</button>`}
            <button type="button" class="g-tool-btn" data-g-action="copy-deck">SALIN → DECK ${i}</button>
            <button type="button" class="g-tool-btn" data-g-action="reset-deck">RESET</button>
          </div>
        </div>

        <!-- 4-Slot Interactive Deck Rack -->
        <div class="g-rack-wrap">
          <div class="g-rack-header">
            <span class="g-rack-title">SUSUNAN ${t.name}</span>
            <span class="g-rack-note">Klik slot untuk filter · Klik × untuk lepas</span>
          </div>
          <div class="g-slot-rack">${d}</div>
        </div>

        <!-- Split-View Arcane Codex -->
        <div class="g-codex-grid">
          <!-- Left: Catalog Index -->
          <div class="g-catalog-col">
            <div class="g-codex-head">
              <h3>ARCANUM INDEX <span class="g-count-pill">${hn.length} TERBUKA</span></h3>
              <div class="g-filter-bar">${p}</div>
            </div>
            <div class="g-spell-list">${m}</div>
          </div>

          <!-- Right: Illuminated Spell Folio -->
          <div class="g-folio-col" style="--spell-col:${a.colorHex};--spell-acc:${a.accentHex}">
            <div class="g-folio-hero">
              <div class="g-folio-emblem">
                <div class="g-folio-halo"></div>
                ${ha(a.sigilVariant,a.colorHex,a.accentHex)}
              </div>
              <div class="g-folio-title-block">
                <div class="g-folio-kicker">${a.arcaneTitle}</div>
                <h2 class="g-folio-title">${a.name}</h2>
                <div class="g-folio-tags">
                  <span class="g-tag g-tag-slot">SLOT ${v.roman} · ${v.label}</span>
                  <span class="g-tag">${a.element}</span>
                  <span class="g-tag">${a.manaCostLabel}</span>
                  <span class="g-tag">${a.cooldownLabel}</span>
                </div>
              </div>
            </div>

            <p class="g-folio-summary">${a.summary}</p>

            <div class="g-folio-stats">${f}</div>

            <div class="g-folio-section">
              <h4>CARA MENGGUNAKAN</h4>
              <div class="g-usage-grid">
                <div class="g-usage-box">
                  <span class="g-usage-plat">PC · KEYBOARD / MOUSE</span>
                  <p>${a.guide.pc}</p>
                </div>
                <div class="g-usage-box">
                  <span class="g-usage-plat">HP · TOUCHSCREEN</span>
                  <p>${a.guide.mobile}</p>
                </div>
              </div>
            </div>

            <div class="g-folio-section">
              <h4>MEKANIK &amp; INTERAKSI PERTARUNGAN</h4>
              <ul class="g-mechanics-list">${y}</ul>
            </div>

            <div class="g-protip-box">
              <span class="g-protip-label">✦ TIPS DUEL</span>
              <span>${a.guide.proTip}</span>
            </div>

            <div class="g-equip-bar">
              <button
                type="button"
                class="g-equip-btn deck-a ${c?"equipped":""}"
                data-g-action="toggle-equip"
                data-deck="A"
                data-spell="${a.id}"
              >
                ${c?"✓ TERPASANG DI DECK A (LEPAS)":"+ PASANG KE DECK A"}
              </button>
              <button
                type="button"
                class="g-equip-btn deck-b ${h?"equipped":""}"
                data-g-action="toggle-equip"
                data-deck="B"
                data-spell="${a.id}"
              >
                ${h?"✓ TERPASANG DI DECK B (LEPAS)":"+ PASANG KE DECK B"}
              </button>
            </div>
          </div>
        </div>
      </div>
    `}}const Bv=document.getElementById("game-root"),kh=document.getElementById("menu-overlay"),Fv=kh.querySelector(".menu-card"),Uv=document.getElementById("grimoire-root"),Dh=document.getElementById("btn-play"),Nv=document.getElementById("btn-reset"),Ov=document.getElementById("btn-fullscreen"),zv=document.getElementById("btn-rematch"),Vv=document.getElementById("boss-hp-fill"),Gv=document.getElementById("boss-phase"),Hv=document.getElementById("boss-state"),ua=document.getElementById("beam-warning"),kc=document.getElementById("launch-warning"),Wv=document.getElementById("perfect-dodge-badge"),wo=document.getElementById("epic-notify"),qv=document.getElementById("clash-bar-wrap"),Xv=document.getElementById("clash-fill-player"),Yv=document.getElementById("reticle-charge"),Kv=document.getElementById("player-hp-fill"),jv=document.getElementById("player-hp-text"),$v=document.getElementById("player-mana-fill"),Zv=document.getElementById("player-mana-text"),Ps=document.getElementById("pill-mode"),Dc=document.getElementById("pill-autodef"),xr=document.getElementById("btn-hud-pov"),yr=document.getElementById("btn-hud-lock"),Jv=document.getElementById("btn-hud-reset"),Qv=document.getElementById("btn-hud-menu"),Sr=document.getElementById("hud-dock-deck-btn"),e1=document.getElementById("hud-dock-deck-label"),t1=document.getElementById("gdock-slot-primary"),i1=document.getElementById("gdock-slot-heavy"),s1=document.getElementById("gdock-slot-signature"),n1=document.getElementById("gdock-slot-utility"),a1=document.getElementById("gdock-label-primary"),o1=document.getElementById("gdock-label-heavy"),r1=document.getElementById("gdock-label-signature"),l1=document.getElementById("gdock-label-utility"),Ni=document.getElementById("gdock-stat-salvo"),ks=document.getElementById("gdock-stat-blink"),da=document.getElementById("gdock-stat-dash"),Lc=document.getElementById("match-banner"),Ic=document.getElementById("banner-rank"),pa=document.getElementById("banner-title"),Bc=document.getElementById("banner-sub"),c1=document.getElementById("stat-end-time"),h1=document.getElementById("stat-end-deflects"),u1=document.getElementById("stat-end-dodges"),d1=document.getElementById("stat-end-wallkicks"),p1=document.getElementById("stat-end-clashes"),f1=document.getElementById("stat-end-hp"),Lh=document.getElementById("diff-zen"),Ih=document.getElementById("diff-normal"),Bh=document.getElementById("diff-hyper"),Fh=document.getElementById("theme-daylight"),Uh=document.getElementById("theme-sunset"),Nh=document.getElementById("theme-eclipse"),jr=document.getElementById("pov-third"),$r=document.getElementById("pov-first"),Zr=document.getElementById("gfx-high"),Jr=document.getElementById("gfx-balanced"),Qr=document.getElementById("gfx-lite"),Mr=document.getElementById("tab-btn-visual"),br=document.getElementById("tab-btn-grimoire"),_r=document.getElementById("tab-btn-controls"),m1=document.getElementById("tab-panel-visual"),g1=document.getElementById("tab-panel-grimoire"),v1=document.getElementById("tab-panel-controls"),wr=document.getElementById("slider-sens"),Oh=document.getElementById("val-sens"),Tr=document.getElementById("slider-fov"),zh=document.getElementById("val-fov"),x1=document.getElementById("touch-ui"),un=document.getElementById("touch-left-zone"),dn=document.getElementById("touch-look-zone"),Ai=document.getElementById("joy-base"),To=document.getElementById("joy-knob"),Ei=document.getElementById("tbtn-fire"),y1=document.getElementById("tbtn-fire-label"),yn=document.getElementById("tbtn-dash"),Fc=document.getElementById("tbtn-dash-label"),ni=document.getElementById("tbtn-salvo"),fa=document.getElementById("tbtn-salvo-label"),mn=document.getElementById("tbtn-blink"),Ao=document.getElementById("tbtn-blink-label"),Sn=document.getElementById("tbtn-deck"),S1=document.getElementById("tbtn-deck-sub"),ba=document.getElementById("tbtn-beam"),M1=document.getElementById("tbtn-beam-label"),b1=document.getElementById("tbtn-up"),_1=document.getElementById("tbtn-down"),w1=document.getElementById("tbtn-up-label"),T1=document.getElementById("tbtn-down-label"),_a=document.getElementById("opt-touch"),Ys=document.getElementById("opt-fpv"),ka=document.getElementById("opt-ragdoll"),Tn=document.getElementById("opt-lock"),Uc=document.getElementById("opt-autodef"),Nc=document.getElementById("opt-infmana"),Oc=document.getElementById("opt-godmode"),zc=document.getElementById("opt-boss"),Vc=document.getElementById("opt-impact"),Gc=document.getElementById("opt-mute"),Hc=["","PHASE I","PHASE II","PHASE III"],A1=138.2;let Wc=0;function Vh(o){const e=o&&pe.sandbox.showTouchControls;x1.classList.toggle("hidden",!e)}function C1(o){const e=Math.max(0,Math.min(100,o.bossHp/o.bossMaxHp*100));Vv.style.width=`${e.toFixed(1)}%`,Gv.textContent=Hc[o.bossPhase],Hv.textContent=o.bossStateLabel,ua.classList.toggle("hidden",!o.bossTelegraphWarning||o.beamClashActive||o.matchStatus!=="playing"),o.bossTelegraphWarning&&(o.bossStateLabel.includes("CAGE")?ua.textContent="⚠ CROSS-LASER CAGE — DASH KELUAR!":o.bossStateLabel.includes("SKYFALL")?ua.textContent="⚠ SKYFALL METEOR RAIN — HINDARI LANGIT!":ua.textContent="⚠ CATACLYSM BLAST — AIR-DASH!"),kc.classList.toggle("hidden",!o.playerLaunched||o.matchStatus!=="playing"),o.playerLaunched&&(kc.textContent=o.nearWallForKick?"DEKAT DINDING — TEKAN DASH UNTUK WALL-KICK!":"TERHEMPAS — TEKAN DASH UNTUK RECOVERY!"),Wv.classList.toggle("hidden",o.perfectDodgeTimer<=0||o.beamClashActive||o.matchStatus!=="playing");const t=o.epicNotice!==null&&o.matchStatus==="playing";if(wo.classList.toggle("hidden",!t),o.epicNotice&&o.epicNotice.id!==Wc&&(Wc=o.epicNotice.id,wo.textContent=o.epicNotice.text,wo.className=`epic-notify tone-${o.epicNotice.tone}`),ba.classList.toggle("overcharged",o.perfectDodgeTimer>0),qv.classList.toggle("hidden",!o.beamClashActive||o.matchStatus!=="playing"),o.beamClashActive){const p=Math.max(0,Math.min(100,o.beamClashProgress*100));Xv.style.width=`${p.toFixed(1)}%`}const i=Math.max(0,Math.min(100,o.playerHp/o.playerMaxHp*100));Kv.style.width=`${i.toFixed(1)}%`,jv.textContent=`${Math.ceil(o.playerHp)}`;const s=Math.max(0,Math.min(100,o.playerMana/o.playerMaxMana*100));$v.style.width=`${s.toFixed(1)}%`,Zv.textContent=`${Math.round(o.playerMana)}`;const n=A1*(1-o.beamChargeRatio);Yv.setAttribute("stroke-dashoffset",n.toFixed(1)),o.isFlying?(Ps.textContent="FLIGHT",Ps.className="pill pill-flight"):o.isSliding?(Ps.textContent="SLIDE",Ps.className="pill pill-slide"):(Ps.textContent="GROUND · +50% MP",Ps.className="pill pill-ground"),Dc.textContent=o.autoDefense?"HEX ON":"HEX OFF",Dc.className=o.autoDefense?"pill pill-cyan":"pill pill-dim",w1.textContent=o.isFlying?"NAIK":"JUMP",T1.textContent=o.isFlying?"TURUN":"SLIDE",xr.classList.toggle("active",o.firstPerson),xr.textContent=o.firstPerson?"1ST":"3RD",Ys.checked=o.firstPerson,ka.checked=o.ragdollCamera,jr.classList.toggle("active",!o.firstPerson),$r.classList.toggle("active",o.firstPerson),yr.classList.toggle("active",o.targetLock),yr.textContent=o.targetLock?"LOCK":"FREE",Tn.checked=o.targetLock;const a=o.grimoire,r=a.activeDeck==="B";Sr.classList.toggle("deck-a",!r),Sr.classList.toggle("deck-b",r),e1.textContent=`DECK ${a.activeDeck}`,Sn.classList.toggle("deck-a",!r),Sn.classList.toggle("deck-b",r),S1.textContent=a.activeDeck;const l=(p,m,v)=>{p.classList.toggle("sealed",!v.equipped),p.style.setProperty("--slot-col",v.colorHex),m.textContent=v.shortLabel};l(t1,a1,a.slots.primary),l(i1,o1,a.slots.heavy),l(s1,r1,a.slots.signature),l(n1,l1,a.slots.utility),Ei.classList.toggle("sealed",!a.slots.primary.equipped),Ei.classList.toggle("cleave-mode",a.slots.primary.spellId==="cleave"),y1.textContent=a.slots.primary.shortLabel,ba.classList.toggle("sealed",!a.slots.heavy.equipped),ba.classList.toggle("dismantle-mode",a.slots.heavy.spellId==="dismantle"),M1.textContent=a.slots.heavy.shortLabel;const c=a.slots.signature.equipped,h=a.slots.signature.spellId==="fuga",u=a.slots.signature.spellId==="world_cutting_slash";if(ni.classList.toggle("sealed",!c),ni.classList.toggle("fuga-mode",h),ni.classList.toggle("wcs-mode",u),!c)Ni.textContent="--",Ni.className="gdock-badge on-cd",ni.classList.remove("cooldown","active-salvo"),fa.textContent="SEALED";else if(o.salvoActive){const p=o.wcsChantStage===3?"METEOR":o.wcsChantStage===2?"RECOIL":"SCALES";Ni.textContent=u?p:h?"OPEN":"FIRE",Ni.className="gdock-badge active-hot",ni.classList.remove("cooldown"),ni.classList.add("active-salvo"),fa.textContent=u?`${p}!`:h?"OPEN!":"FIRE!"}else if(o.salvoCooldownRatio<=.01)Ni.textContent="RDY",Ni.className="gdock-badge",ni.classList.remove("cooldown","active-salvo"),fa.textContent=a.slots.signature.shortLabel;else{const p=Math.round((1-o.salvoCooldownRatio)*100);Ni.textContent=`${p}%`,Ni.className="gdock-badge on-cd",ni.classList.add("cooldown"),ni.classList.remove("active-salvo"),fa.textContent=`${p}%`}const d=a.slots.utility.equipped;if(mn.classList.toggle("sealed",!d),!d)ks.textContent="--",ks.className="gdock-badge on-cd",mn.classList.remove("cooldown"),Ao.textContent="SEALED";else if(o.blinkCharges>0)ks.textContent=`${o.blinkCharges}/${o.blinkMaxCharges}`,ks.className="gdock-badge",mn.classList.remove("cooldown"),Ao.textContent=`${a.slots.utility.shortLabel} ${o.blinkCharges}`;else{const p=Math.round((1-o.blinkCooldownRatio)*100);ks.textContent=`${p}%`,ks.className="gdock-badge on-cd",mn.classList.add("cooldown"),Ao.textContent=`${p}%`}if(o.dashCooldownRatio<=.01)da.textContent="RDY",da.className="gdock-badge",yn.classList.remove("cooldown"),Fc.textContent="DASH";else{const p=Math.round((1-o.dashCooldownRatio)*100);da.textContent=`${p}%`,da.className="gdock-badge on-cd",yn.classList.add("cooldown"),Fc.textContent=`${p}%`}if(o.matchStatus==="playing")Lc.classList.add("hidden");else{Lc.classList.remove("hidden");const p=Math.floor(o.duelTime/60),m=Math.floor(o.duelTime%60),v=Math.floor(o.duelTime%1*10),g=`${String(p).padStart(2,"0")}:${String(m).padStart(2,"0")}.${v}`,f=Math.round(i);c1.textContent=g,h1.textContent=`${o.autoDeflectCount}`,u1.textContent=`${o.perfectDodgeCount}`,d1.textContent=`${o.wallKickCount}`,p1.textContent=`${o.beamClashWins}`,f1.textContent=`${f}%`;const y=o.perfectDodgeCount*8+o.beamClashWins*14+o.wallKickCount*5+Math.min(15,o.autoDeflectCount*.4),S=o.bossDifficulty==="hyper"?10:o.bossDifficulty==="zen"?-6:0;let M="C";if(o.matchStatus==="victory"){const A=Math.max(0,Math.min(25,25-Math.max(0,o.duelTime-35)*.25)),w=f*.45+A+y+S;M=w>=82?"S":w>=64?"A":w>=46?"B":"C",pa.textContent="VICTORY",pa.className="banner-title",Bc.textContent=`Archmage dikalahkan · Mode ${o.bossDifficulty.toUpperCase()}`}else M=o.bossPhase===3&&y>=22?"B":"C",pa.textContent="SHATTERED",pa.className="banner-title defeat",Bc.textContent=`Gugur di ${Hc[o.bossPhase]} · Ketuk REMATCH atau tekan R`;Ic.textContent=M,Ic.className=`banner-rank rank-${M.toLowerCase()}`}}const pe=new Lv(Bv,C1,o=>{kh.classList.toggle("hidden",o),Dh.textContent=o?"LANJUTKAN DUEL":"LANJUTKAN / MULAI DUEL",Vh(o)});_a.checked=pe.sandbox.showTouchControls;Ys.checked=pe.sandbox.firstPerson;ka.checked=pe.sandbox.ragdollCamera;Tn.checked=pe.sandbox.targetLock;const E1=new Iv(Uv,pe.grimoire,o=>{pe.audio.unlock(),pe.setActiveGrimoireDeck(o)},o=>{pe.audio.unlock(),pe.audio.playGrimoireSwap(o)}),el=o=>{const e=o==="visual",t=o==="grimoire",i=o==="controls";Mr.classList.toggle("active",e),Mr.setAttribute("aria-selected",String(e)),m1.classList.toggle("active",e),br.classList.toggle("active",t),br.setAttribute("aria-selected",String(t)),g1.classList.toggle("active",t),_r.classList.toggle("active",i),_r.setAttribute("aria-selected",String(i)),v1.classList.toggle("active",i),Fv.classList.toggle("grimoire-wide",t),t&&E1.syncEditingDeckToActive()};Mr.addEventListener("click",()=>el("visual"));br.addEventListener("click",()=>el("grimoire"));_r.addEventListener("click",()=>el("controls"));Dh.addEventListener("click",()=>{pe.startPlay()});Nv.addEventListener("click",()=>{pe.resetMatch(),pe.startPlay()});zv.addEventListener("click",()=>{pe.resetMatch()});Ov.addEventListener("click",()=>{const o=document.documentElement;document.fullscreenElement?document.exitFullscreen?.().catch?.(()=>{}):(o.requestFullscreen?.()??o.webkitRequestFullscreen?.())?.catch?.(()=>{})});Sr.addEventListener("click",o=>{o.stopPropagation(),pe.audio.unlock(),pe.swapGrimoireDeck()});xr.addEventListener("click",o=>{o.stopPropagation(),pe.toggleFirstPerson(),Ys.checked=pe.sandbox.firstPerson});yr.addEventListener("click",o=>{o.stopPropagation(),pe.sandbox.targetLock=!pe.sandbox.targetLock,Tn.checked=pe.sandbox.targetLock});Jv.addEventListener("click",o=>{o.stopPropagation(),pe.resetMatch()});Qv.addEventListener("click",o=>{o.stopPropagation(),pe.pausePlay()});_a.addEventListener("change",()=>{pe.sandbox.showTouchControls=_a.checked,pe.input.isTouchMode=_a.checked,Vh(pe.input.isPlayActive)});Ys.addEventListener("change",()=>{pe.setFirstPerson(Ys.checked)});ka.addEventListener("change",()=>{pe.sandbox.ragdollCamera=ka.checked});Tn.addEventListener("change",()=>{pe.sandbox.targetLock=Tn.checked});Uc.addEventListener("change",()=>{pe.sandbox.autoDefense=Uc.checked});Nc.addEventListener("change",()=>{pe.sandbox.infiniteMana=Nc.checked});Oc.addEventListener("change",()=>{pe.sandbox.godMode=Oc.checked});zc.addEventListener("change",()=>{pe.sandbox.bossActive=zc.checked});Vc.addEventListener("change",()=>{pe.sandbox.impactFrames=Vc.checked});Gc.addEventListener("change",()=>{pe.audio.setMuted(Gc.checked)});const tl=o=>{pe.sandbox.bossDifficulty=o,Lh.classList.toggle("active",o==="zen"),Ih.classList.toggle("active",o==="normal"),Bh.classList.toggle("active",o==="hyper")};Lh.addEventListener("click",()=>tl("zen"));Ih.addEventListener("click",()=>tl("normal"));Bh.addEventListener("click",()=>tl("hyper"));const il=o=>{pe.setArenaTheme(o),Fh.classList.toggle("active",o==="daylight"),Uh.classList.toggle("active",o==="sunset"),Nh.classList.toggle("active",o==="eclipse")};Fh.addEventListener("click",()=>il("daylight"));Uh.addEventListener("click",()=>il("sunset"));Nh.addEventListener("click",()=>il("eclipse"));const Gh=o=>{pe.setFirstPerson(o),Ys.checked=o,jr.classList.toggle("active",!o),$r.classList.toggle("active",o)};jr.addEventListener("click",()=>Gh(!1));$r.addEventListener("click",()=>Gh(!0));const sl=o=>{pe.setGraphicsQuality(o),Zr.classList.toggle("active",o==="high"),Jr.classList.toggle("active",o==="balanced"),Qr.classList.toggle("active",o==="lite")};Zr.addEventListener("click",()=>sl("high"));Jr.addEventListener("click",()=>sl("balanced"));Qr.addEventListener("click",()=>sl("lite"));Zr.classList.toggle("active",pe.sandbox.graphicsQuality==="high");Jr.classList.toggle("active",pe.sandbox.graphicsQuality==="balanced");Qr.classList.toggle("active",pe.sandbox.graphicsQuality==="lite");wr.value=pe.sandbox.cameraSensitivity.toFixed(1);Oh.textContent=`${pe.sandbox.cameraSensitivity.toFixed(1)}x`;wr.addEventListener("input",()=>{const o=parseFloat(wr.value);pe.setCameraSensitivity(o),Oh.textContent=`${o.toFixed(1)}x`});Tr.value=String(pe.sandbox.baseFov);zh.textContent=`${pe.sandbox.baseFov}°`;Tr.addEventListener("input",()=>{const o=Math.round(parseFloat(Tr.value));pe.setBaseFov(o),zh.textContent=`${o}°`});function ma(o,e){try{o.setPointerCapture(e)}catch{}}function R1(){let o=null,e=0,t=0;const i=46,s=()=>{o=null,pe.input.virtualMoveX=0,pe.input.virtualMoveY=0,Ai.classList.remove("active"),Ai.style.left="",Ai.style.top="",Ai.style.bottom="",To.style.transform="translate(0px, 0px)"};un.addEventListener("pointerdown",m=>{if(o!==null)return;m.preventDefault(),pe.audio.unlock(),ma(un,m.pointerId),o=m.pointerId,e=m.clientX,t=m.clientY;const v=Ai.offsetWidth*.5||58,g=Math.max(v+8,Math.min(window.innerWidth*.45,e)),f=Math.max(v+80,Math.min(window.innerHeight-v-10,t));e=g,t=f,Ai.style.left=`${g-v}px`,Ai.style.top=`${f-v}px`,Ai.style.bottom="auto",Ai.classList.add("active"),To.style.transform="translate(0px, 0px)"}),un.addEventListener("pointermove",m=>{if(m.pointerId!==o)return;m.preventDefault();const v=m.clientX-e,g=m.clientY-t,f=Math.hypot(v,g),y=Math.min(f,i),S=Math.atan2(g,v),M=Math.cos(S)*y,A=Math.sin(S)*y;To.style.transform=`translate(${M.toFixed(1)}px, ${A.toFixed(1)}px)`,y/i<.08?(pe.input.virtualMoveX=0,pe.input.virtualMoveY=0):(pe.input.virtualMoveX=M/i,pe.input.virtualMoveY=-A/i)}),un.addEventListener("pointerup",m=>{m.pointerId===o&&s()}),un.addEventListener("pointercancel",m=>{m.pointerId===o&&s()});let n=null,a=0,r=0;dn.addEventListener("pointerdown",m=>{n===null&&(m.preventDefault(),pe.audio.unlock(),ma(dn,m.pointerId),n=m.pointerId,a=m.clientX,r=m.clientY)}),dn.addEventListener("pointermove",m=>{if(m.pointerId!==n)return;m.preventDefault();const v=m.clientX-a,g=m.clientY-r;a=m.clientX,r=m.clientY,pe.input.addTouchLookDelta(v,g)});const l=m=>{m.pointerId===n&&(n=null)};dn.addEventListener("pointerup",l),dn.addEventListener("pointercancel",l);let c=null,h=0,u=0;Ei.addEventListener("pointerdown",m=>{m.preventDefault(),m.stopPropagation(),pe.audio.unlock(),ma(Ei,m.pointerId),c=m.pointerId,h=m.clientX,u=m.clientY,pe.input.virtualFire=!0,pe.input.triggerVirtualClashTap(),Ei.classList.add("pressed")}),Ei.addEventListener("pointermove",m=>{if(m.pointerId!==c)return;m.preventDefault();const v=m.clientX-h,g=m.clientY-u;h=m.clientX,u=m.clientY,pe.input.addTouchLookDelta(v*.85,g*.85)});const d=m=>{m.pointerId===c&&(c=null,pe.input.virtualFire=!1,Ei.classList.remove("pressed"))};Ei.addEventListener("pointerup",d),Ei.addEventListener("pointercancel",d);const p=(m,v,g)=>{let f=null;m.addEventListener("pointerdown",S=>{S.preventDefault(),S.stopPropagation(),pe.audio.unlock(),ma(m,S.pointerId),f=S.pointerId,m.classList.add("pressed"),v()});const y=S=>{S.pointerId===f&&(f=null,m.classList.remove("pressed"),g())};m.addEventListener("pointerup",y),m.addEventListener("pointercancel",y)};p(ba,()=>{pe.input.virtualBeam=!0,pe.input.triggerVirtualClashTap()},()=>{pe.input.virtualBeam=!1}),p(b1,()=>{pe.input.virtualAltY=1,pe.input.triggerVirtualJump()},()=>{pe.input.virtualAltY>0&&(pe.input.virtualAltY=0)}),p(_1,()=>{pe.input.virtualAltY=-1},()=>{pe.input.virtualAltY<0&&(pe.input.virtualAltY=0)}),yn.addEventListener("pointerdown",m=>{m.preventDefault(),m.stopPropagation(),pe.audio.unlock(),yn.classList.add("pressed"),pe.input.triggerVirtualDash(),window.setTimeout(()=>yn.classList.remove("pressed"),120)}),ni.addEventListener("pointerdown",m=>{m.preventDefault(),m.stopPropagation(),pe.audio.unlock(),ni.classList.add("pressed"),pe.input.triggerVirtualSalvo(),window.setTimeout(()=>ni.classList.remove("pressed"),140)}),p(mn,()=>{pe.input.virtualBlinkHeld=!0,pe.input.triggerVirtualBlink()},()=>{pe.input.virtualBlinkHeld=!1}),Sn.addEventListener("pointerdown",m=>{m.preventDefault(),m.stopPropagation(),pe.audio.unlock(),Sn.classList.add("pressed"),pe.input.triggerVirtualDeckSwap(),window.setTimeout(()=>Sn.classList.remove("pressed"),140)})}R1();window.__hean=pe;
