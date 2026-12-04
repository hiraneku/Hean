(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=t(n);fetch(n.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const pr="172",Ph=0,Zr=1,kh=2,mr=1,Cc=2,bi=3,ui=0,Ut=1,Fe=2,Fi=0,ei=1,Ue=2,Jr=3,Qr=4,Dh=5,ji=100,Lh=101,Ih=102,Bh=103,Fh=104,Uh=200,Nh=201,Oh=202,zh=203,xo=204,yo=205,Vh=206,Gh=207,Hh=208,Wh=209,qh=210,Xh=211,Yh=212,Kh=213,jh=214,Mo=0,So=1,_o=2,Un=3,bo=4,wo=5,To=6,Ao=7,Rc=0,$h=1,Zh=2,Ui=0,Jh=1,Qh=2,eu=3,tu=4,iu=5,nu=6,su=7,Pc=300,Nn=301,On=302,Eo=303,Co=304,Ta=306,xs=1e3,Ji=1001,Ro=1002,Kt=1003,au=1004,Ts=1005,Vt=1006,Da=1007,Qi=1008,di=1009,kc=1010,Dc=1011,ys=1012,gr=1013,nn=1014,ci=1015,Yn=1016,vr=1017,xr=1018,zn=1020,Lc=35902,Ic=1021,Bc=1022,Yt=1023,Fc=1024,Uc=1025,Dn=1026,Vn=1027,yr=1028,Mr=1029,Nc=1030,Sr=1031,_r=1033,ha=33776,ua=33777,da=33778,fa=33779,Po=35840,ko=35841,Do=35842,Lo=35843,Io=36196,Bo=37492,Fo=37496,Uo=37808,No=37809,Oo=37810,zo=37811,Vo=37812,Go=37813,Ho=37814,Wo=37815,qo=37816,Xo=37817,Yo=37818,Ko=37819,jo=37820,$o=37821,pa=36492,Zo=36494,Jo=36495,Oc=36283,Qo=36284,er=36285,tr=36286,ou=3200,ru=3201,zc=0,lu=1,Bi="",Jt="srgb",Gn="srgb-linear",xa="linear",ot="srgb",rn=7680,el=519,cu=512,hu=513,uu=514,Vc=515,du=516,fu=517,pu=518,mu=519,ir=35044,tl="300 es",Ti=2e3,ya=2001;class Kn{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const n=this._listeners[e];if(n!==void 0){const s=n.indexOf(t);s!==-1&&n.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,e);e.target=null}}}const Pt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let il=1234567;const Ln=Math.PI/180,Ms=180/Math.PI;function Ai(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Pt[o&255]+Pt[o>>8&255]+Pt[o>>16&255]+Pt[o>>24&255]+"-"+Pt[e&255]+Pt[e>>8&255]+"-"+Pt[e>>16&15|64]+Pt[e>>24&255]+"-"+Pt[t&63|128]+Pt[t>>8&255]+"-"+Pt[t>>16&255]+Pt[t>>24&255]+Pt[i&255]+Pt[i>>8&255]+Pt[i>>16&255]+Pt[i>>24&255]).toLowerCase()}function Ke(o,e,t){return Math.max(e,Math.min(t,o))}function br(o,e){return(o%e+e)%e}function gu(o,e,t,i,n){return i+(o-e)*(n-i)/(t-e)}function vu(o,e,t){return o!==e?(t-o)/(e-o):0}function fs(o,e,t){return(1-t)*o+t*e}function xu(o,e,t,i){return fs(o,e,1-Math.exp(-t*i))}function yu(o,e=1){return e-Math.abs(br(o,e*2)-e)}function Mu(o,e,t){return o<=e?0:o>=t?1:(o=(o-e)/(t-e),o*o*(3-2*o))}function Su(o,e,t){return o<=e?0:o>=t?1:(o=(o-e)/(t-e),o*o*o*(o*(o*6-15)+10))}function _u(o,e){return o+Math.floor(Math.random()*(e-o+1))}function bu(o,e){return o+Math.random()*(e-o)}function wu(o){return o*(.5-Math.random())}function Tu(o){o!==void 0&&(il=o);let e=il+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Au(o){return o*Ln}function Eu(o){return o*Ms}function Cu(o){return(o&o-1)===0&&o!==0}function Ru(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function Pu(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function ku(o,e,t,i,n){const s=Math.cos,a=Math.sin,r=s(t/2),l=a(t/2),c=s((e+i)/2),h=a((e+i)/2),u=s((e-i)/2),d=a((e-i)/2),f=s((i-e)/2),m=a((i-e)/2);switch(n){case"XYX":o.set(r*h,l*u,l*d,r*c);break;case"YZY":o.set(l*d,r*h,l*u,r*c);break;case"ZXZ":o.set(l*u,l*d,r*h,r*c);break;case"XZX":o.set(r*h,l*m,l*f,r*c);break;case"YXY":o.set(l*f,r*h,l*m,r*c);break;case"ZYZ":o.set(l*m,l*f,r*h,r*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function oi(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function at(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const z={DEG2RAD:Ln,RAD2DEG:Ms,generateUUID:Ai,clamp:Ke,euclideanModulo:br,mapLinear:gu,inverseLerp:vu,lerp:fs,damp:xu,pingpong:yu,smoothstep:Mu,smootherstep:Su,randInt:_u,randFloat:bu,randFloatSpread:wu,seededRandom:Tu,degToRad:Au,radToDeg:Eu,isPowerOfTwo:Cu,ceilPowerOfTwo:Ru,floorPowerOfTwo:Pu,setQuaternionFromProperEuler:ku,normalize:at,denormalize:oi};class ge{constructor(e=0,t=0){ge.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*n+e.x,this.y=s*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ge{constructor(e,t,i,n,s,a,r,l,c){Ge.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,r,l,c)}set(e,t,i,n,s,a,r,l,c){const h=this.elements;return h[0]=e,h[1]=n,h[2]=r,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,s=this.elements,a=i[0],r=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],v=n[0],g=n[3],p=n[6],M=n[1],y=n[4],S=n[7],E=n[2],w=n[5],C=n[8];return s[0]=a*v+r*M+l*E,s[3]=a*g+r*y+l*w,s[6]=a*p+r*S+l*C,s[1]=c*v+h*M+u*E,s[4]=c*g+h*y+u*w,s[7]=c*p+h*S+u*C,s[2]=d*v+f*M+m*E,s[5]=d*g+f*y+m*w,s[8]=d*p+f*S+m*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],r=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*r*c-i*s*h+i*r*l+n*s*c-n*a*l}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],r=e[5],l=e[6],c=e[7],h=e[8],u=h*a-r*c,d=r*l-h*s,f=c*s-a*l,m=t*u+i*d+n*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=u*v,e[1]=(n*c-h*i)*v,e[2]=(r*i-n*a)*v,e[3]=d*v,e[4]=(h*t-n*l)*v,e[5]=(n*s-r*t)*v,e[6]=f*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,a,r){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*r)+a+e,-n*c,n*l,-n*(-c*a+l*r)+r+t,0,0,1),this}scale(e,t){return this.premultiply(La.makeScale(e,t)),this}rotate(e){return this.premultiply(La.makeRotation(-e)),this}translate(e,t){return this.premultiply(La.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const La=new Ge;function Gc(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Ma(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function Du(){const o=Ma("canvas");return o.style.display="block",o}const nl={};function Rn(o){o in nl||(nl[o]=!0,console.warn(o))}function Lu(o,e,t){return new Promise(function(i,n){function s(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:n();break;case o.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Iu(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Bu(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const sl=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),al=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fu(){const o={enabled:!0,workingColorSpace:Gn,spaces:{},convert:function(n,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ot&&(n.r=Ei(n.r),n.g=Ei(n.g),n.b=Ei(n.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ot&&(n.r=In(n.r),n.g=In(n.g),n.b=In(n.b))),n},fromWorkingColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},toWorkingColorSpace:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Bi?xa:this.spaces[n].transfer},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,a){return n.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return o.define({[Gn]:{primaries:e,whitePoint:i,transfer:xa,toXYZ:sl,fromXYZ:al,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:e,whitePoint:i,transfer:ot,toXYZ:sl,fromXYZ:al,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}}),o}const et=Fu();function Ei(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function In(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let ln;class Uu{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ln===void 0&&(ln=Ma("canvas")),ln.width=e.width,ln.height=e.height;const i=ln.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=ln}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ma("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=Ei(s[a]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ei(t[i]/255)*255):t[i]=Ei(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Nu=0;class Hc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=Ai(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,r=n.length;a<r;a++)n[a].isDataTexture?s.push(Ia(n[a].image)):s.push(Ia(n[a]))}else s=Ia(n);i.url=s}return t||(e.images[this.uuid]=i),i}}function Ia(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?Uu.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ou=0;class Lt extends Kn{constructor(e=Lt.DEFAULT_IMAGE,t=Lt.DEFAULT_MAPPING,i=Ji,n=Ji,s=Vt,a=Qi,r=Yt,l=di,c=Lt.DEFAULT_ANISOTROPY,h=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=Ai(),this.name="",this.source=new Hc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xs:e.x=e.x-Math.floor(e.x);break;case Ji:e.x=e.x<0?0:1;break;case Ro:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xs:e.y=e.y-Math.floor(e.y);break;case Ji:e.y=e.y<0?0:1;break;case Ro:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Lt.DEFAULT_IMAGE=null;Lt.DEFAULT_MAPPING=Pc;Lt.DEFAULT_ANISOTROPY=1;class yt{constructor(e=0,t=0,i=0,n=1){yt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,S=(f+1)/2,E=(p+1)/2,w=(h+d)/4,C=(u+v)/4,R=(m+g)/4;return y>S&&y>E?y<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(y),n=w/i,s=C/i):S>E?S<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(S),i=w/n,s=R/n):E<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(E),i=C/s,n=R/s),this.set(i,n,s,t),this}let M=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(u-v)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class zu extends Kn{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t);const n={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Lt(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let r=0;r<a;r++)this.textures[r]=s.clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,n=e.textures.length;i<n;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new Hc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hi extends zu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Wc extends Lt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Vu extends Lt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class gt{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,a,r){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3];const d=s[a+0],f=s[a+1],m=s[a+2],v=s[a+3];if(r===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(r===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=v;return}if(u!==v||l!==d||c!==f||h!==m){let g=1-r;const p=l*d+c*f+h*m+u*v,M=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const E=Math.sqrt(y),w=Math.atan2(E,p*M);g=Math.sin(g*w)/E,r=Math.sin(r*w)/E}const S=r*M;if(l=l*g+d*S,c=c*g+f*S,h=h*g+m*S,u=u*g+v*S,g===1-r){const E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,s,a){const r=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=s[a],d=s[a+1],f=s[a+2],m=s[a+3];return e[t]=r*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-r*f,e[t+2]=c*m+h*f+r*d-l*u,e[t+3]=h*m-r*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,n=e._y,s=e._z,a=e._order,r=Math.cos,l=Math.sin,c=r(i/2),h=r(n/2),u=r(s/2),d=l(i/2),f=l(n/2),m=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],n=t[4],s=t[8],a=t[1],r=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+r+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-n)*f}else if(i>r&&i>u){const f=2*Math.sqrt(1+i-r-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(s+c)/f}else if(r>u){const f=2*Math.sqrt(1+r-i-u);this._w=(s-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-i-r);this._w=(a-n)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,n=e._y,s=e._z,a=e._w,r=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*r+n*c-s*l,this._y=n*h+a*l+s*r-i*c,this._z=s*h+a*c+i*l-n*r,this._w=a*h-i*r-n*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,n=this._y,s=this._z,a=this._w;let r=a*e._w+i*e._x+n*e._y+s*e._z;if(r<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,r=-r):this.copy(e),r>=1)return this._w=a,this._x=i,this._y=n,this._z=s,this;const l=1-r*r;if(l<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*n+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,r),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class x{constructor(e=0,t=0,i=0){x.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ol.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ol.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,n=this.z,s=e.x,a=e.y,r=e.z,l=e.w,c=2*(a*n-r*i),h=2*(r*t-s*n),u=2*(s*i-a*t);return this.x=t+l*c+a*u-r*h,this.y=i+l*h+r*c-s*u,this.z=n+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,n=e.y,s=e.z,a=t.x,r=t.y,l=t.z;return this.x=n*l-s*r,this.y=s*a-i*l,this.z=i*r-n*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ba.copy(this).projectOnVector(e),this.sub(Ba)}reflect(e){return this.sub(Ba.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ba=new x,ol=new gt;class fi{constructor(e=new x(1/0,1/0,1/0),t=new x(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,r=s.count;a<r;a++)e.isMesh===!0?e.getVertexPosition(a,ii):ii.fromBufferAttribute(s,a),ii.applyMatrix4(e.matrixWorld),this.expandByPoint(ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),As.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),As.copy(i.boundingBox)),As.applyMatrix4(e.matrixWorld),this.union(As)}const n=e.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ii),ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zn),Es.subVectors(this.max,Zn),cn.subVectors(e.a,Zn),hn.subVectors(e.b,Zn),un.subVectors(e.c,Zn),Ci.subVectors(hn,cn),Ri.subVectors(un,hn),Vi.subVectors(cn,un);let t=[0,-Ci.z,Ci.y,0,-Ri.z,Ri.y,0,-Vi.z,Vi.y,Ci.z,0,-Ci.x,Ri.z,0,-Ri.x,Vi.z,0,-Vi.x,-Ci.y,Ci.x,0,-Ri.y,Ri.x,0,-Vi.y,Vi.x,0];return!Fa(t,cn,hn,un,Es)||(t=[1,0,0,0,1,0,0,0,1],!Fa(t,cn,hn,un,Es))?!1:(Cs.crossVectors(Ci,Ri),t=[Cs.x,Cs.y,Cs.z],Fa(t,cn,hn,un,Es))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const gi=[new x,new x,new x,new x,new x,new x,new x,new x],ii=new x,As=new fi,cn=new x,hn=new x,un=new x,Ci=new x,Ri=new x,Vi=new x,Zn=new x,Es=new x,Cs=new x,Gi=new x;function Fa(o,e,t,i,n){for(let s=0,a=o.length-3;s<=a;s+=3){Gi.fromArray(o,s);const r=n.x*Math.abs(Gi.x)+n.y*Math.abs(Gi.y)+n.z*Math.abs(Gi.z),l=e.dot(Gi),c=t.dot(Gi),h=i.dot(Gi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>r)return!1}return!0}const Gu=new fi,Jn=new x,Ua=new x;class an{constructor(e=new x,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Gu.setFromPoints(e).getCenter(i);let n=0;for(let s=0,a=e.length;s<a;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Jn.subVectors(e,this.center);const t=Jn.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(Jn,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ua.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Jn.copy(e.center).add(Ua)),this.expandByPoint(Jn.copy(e.center).sub(Ua))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const vi=new x,Na=new x,Rs=new x,Pi=new x,Oa=new x,Ps=new x,za=new x;class Aa{constructor(e=new x,t=new x(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vi.copy(this.origin).addScaledVector(this.direction,t),vi.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Na.copy(e).add(t).multiplyScalar(.5),Rs.copy(t).sub(e).normalize(),Pi.copy(this.origin).sub(Na);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Rs),r=Pi.dot(this.direction),l=-Pi.dot(Rs),c=Pi.lengthSq(),h=Math.abs(1-a*a);let u,d,f,m;if(h>0)if(u=a*l-r,d=a*r-l,m=s*h,u>=0)if(d>=-m)if(d<=m){const v=1/h;u*=v,d*=v,f=u*(u+a*d+2*r)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+r)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+r)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*s+r)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(a*s+r)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+r)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Na).addScaledVector(Rs,d),f}intersectSphere(e,t){vi.subVectors(e.center,this.origin);const i=vi.dot(this.direction),n=vi.dot(vi)-i*i,s=e.radius*e.radius;if(n>s)return null;const a=Math.sqrt(s-n),r=i-a,l=i+a;return l<0?null:r<0?this.at(l,t):this.at(r,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,a,r,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,n=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,n=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||s>n||((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),u>=0?(r=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(r=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||r>n)||((r>i||i!==i)&&(i=r),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,vi)!==null}intersectTriangle(e,t,i,n,s){Oa.subVectors(t,e),Ps.subVectors(i,e),za.crossVectors(Oa,Ps);let a=this.direction.dot(za),r;if(a>0){if(n)return null;r=1}else if(a<0)r=-1,a=-a;else return null;Pi.subVectors(this.origin,e);const l=r*this.direction.dot(Ps.crossVectors(Pi,Ps));if(l<0)return null;const c=r*this.direction.dot(Oa.cross(Pi));if(c<0||l+c>a)return null;const h=-r*Pi.dot(za);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qe{constructor(e,t,i,n,s,a,r,l,c,h,u,d,f,m,v,g){qe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,r,l,c,h,u,d,f,m,v,g)}set(e,t,i,n,s,a,r,l,c,h,u,d,f,m,v,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=n,p[1]=s,p[5]=a,p[9]=r,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qe().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,n=1/dn.setFromMatrixColumn(e,0).length(),s=1/dn.setFromMatrixColumn(e,1).length(),a=1/dn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,n=e.y,s=e.z,a=Math.cos(i),r=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const d=a*h,f=a*u,m=r*h,v=r*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-v*c,t[9]=-r*l,t[2]=v-d*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,m=c*h,v=c*u;t[0]=d+v*r,t[4]=m*r-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-r,t[2]=f*r-m,t[6]=v+d*r,t[10]=a*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,m=c*h,v=c*u;t[0]=d-v*r,t[4]=-a*u,t[8]=m+f*r,t[1]=f+m*r,t[5]=a*h,t[9]=v-d*r,t[2]=-a*c,t[6]=r,t[10]=a*l}else if(e.order==="ZYX"){const d=a*h,f=a*u,m=r*h,v=r*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-m,t[2]=-c,t[6]=r*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,f=a*c,m=r*l,v=r*c;t[0]=l*h,t[4]=v-d*u,t[8]=m*u+f,t[1]=u,t[5]=a*h,t[9]=-r*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-v*u}else if(e.order==="XZY"){const d=a*l,f=a*c,m=r*l,v=r*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=a*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=r*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hu,e,Wu)}lookAt(e,t,i){const n=this.elements;return Wt.subVectors(e,t),Wt.lengthSq()===0&&(Wt.z=1),Wt.normalize(),ki.crossVectors(i,Wt),ki.lengthSq()===0&&(Math.abs(i.z)===1?Wt.x+=1e-4:Wt.z+=1e-4,Wt.normalize(),ki.crossVectors(i,Wt)),ki.normalize(),ks.crossVectors(Wt,ki),n[0]=ki.x,n[4]=ks.x,n[8]=Wt.x,n[1]=ki.y,n[5]=ks.y,n[9]=Wt.y,n[2]=ki.z,n[6]=ks.z,n[10]=Wt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,s=this.elements,a=i[0],r=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],v=i[6],g=i[10],p=i[14],M=i[3],y=i[7],S=i[11],E=i[15],w=n[0],C=n[4],R=n[8],b=n[12],_=n[1],k=n[5],B=n[9],I=n[13],O=n[2],X=n[6],Y=n[10],j=n[14],W=n[3],le=n[7],pe=n[11],be=n[15];return s[0]=a*w+r*_+l*O+c*W,s[4]=a*C+r*k+l*X+c*le,s[8]=a*R+r*B+l*Y+c*pe,s[12]=a*b+r*I+l*j+c*be,s[1]=h*w+u*_+d*O+f*W,s[5]=h*C+u*k+d*X+f*le,s[9]=h*R+u*B+d*Y+f*pe,s[13]=h*b+u*I+d*j+f*be,s[2]=m*w+v*_+g*O+p*W,s[6]=m*C+v*k+g*X+p*le,s[10]=m*R+v*B+g*Y+p*pe,s[14]=m*b+v*I+g*j+p*be,s[3]=M*w+y*_+S*O+E*W,s[7]=M*C+y*k+S*X+E*le,s[11]=M*R+y*B+S*Y+E*pe,s[15]=M*b+y*I+S*j+E*be,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],a=e[1],r=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],v=e[7],g=e[11],p=e[15];return m*(+s*l*u-n*c*u-s*r*d+i*c*d+n*r*f-i*l*f)+v*(+t*l*f-t*c*d+s*a*d-n*a*f+n*c*h-s*l*h)+g*(+t*c*u-t*r*f-s*a*u+i*a*f+s*r*h-i*c*h)+p*(-n*r*h-t*l*u+t*r*d+n*a*u-i*a*d+i*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],r=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],v=e[13],g=e[14],p=e[15],M=u*g*c-v*d*c+v*l*f-r*g*f-u*l*p+r*d*p,y=m*d*c-h*g*c-m*l*f+a*g*f+h*l*p-a*d*p,S=h*v*c-m*u*c+m*r*f-a*v*f-h*r*p+a*u*p,E=m*u*l-h*v*l-m*r*d+a*v*d+h*r*g-a*u*g,w=t*M+i*y+n*S+s*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/w;return e[0]=M*C,e[1]=(v*d*s-u*g*s-v*n*f+i*g*f+u*n*p-i*d*p)*C,e[2]=(r*g*s-v*l*s+v*n*c-i*g*c-r*n*p+i*l*p)*C,e[3]=(u*l*s-r*d*s-u*n*c+i*d*c+r*n*f-i*l*f)*C,e[4]=y*C,e[5]=(h*g*s-m*d*s+m*n*f-t*g*f-h*n*p+t*d*p)*C,e[6]=(m*l*s-a*g*s-m*n*c+t*g*c+a*n*p-t*l*p)*C,e[7]=(a*d*s-h*l*s+h*n*c-t*d*c-a*n*f+t*l*f)*C,e[8]=S*C,e[9]=(m*u*s-h*v*s-m*i*f+t*v*f+h*i*p-t*u*p)*C,e[10]=(a*v*s-m*r*s+m*i*c-t*v*c-a*i*p+t*r*p)*C,e[11]=(h*r*s-a*u*s-h*i*c+t*u*c+a*i*f-t*r*f)*C,e[12]=E*C,e[13]=(h*v*n-m*u*n+m*i*d-t*v*d-h*i*g+t*u*g)*C,e[14]=(m*r*n-a*v*n-m*i*l+t*v*l+a*i*g-t*r*g)*C,e[15]=(a*u*n-h*r*n+h*i*l-t*u*l-a*i*d+t*r*d)*C,this}scale(e){const t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),n=Math.sin(t),s=1-i,a=e.x,r=e.y,l=e.z,c=s*a,h=s*r;return this.set(c*a+i,c*r-n*l,c*l+n*r,0,c*r+n*l,h*r+i,h*l-n*a,0,c*l-n*r,h*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,a){return this.set(1,i,s,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){const n=this.elements,s=t._x,a=t._y,r=t._z,l=t._w,c=s+s,h=a+a,u=r+r,d=s*c,f=s*h,m=s*u,v=a*h,g=a*u,p=r*u,M=l*c,y=l*h,S=l*u,E=i.x,w=i.y,C=i.z;return n[0]=(1-(v+p))*E,n[1]=(f+S)*E,n[2]=(m-y)*E,n[3]=0,n[4]=(f-S)*w,n[5]=(1-(d+p))*w,n[6]=(g+M)*w,n[7]=0,n[8]=(m+y)*C,n[9]=(g-M)*C,n[10]=(1-(d+v))*C,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){const n=this.elements;let s=dn.set(n[0],n[1],n[2]).length();const a=dn.set(n[4],n[5],n[6]).length(),r=dn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),e.x=n[12],e.y=n[13],e.z=n[14],ni.copy(this);const c=1/s,h=1/a,u=1/r;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=u,ni.elements[9]*=u,ni.elements[10]*=u,t.setFromRotationMatrix(ni),i.x=s,i.y=a,i.z=r,this}makePerspective(e,t,i,n,s,a,r=Ti){const l=this.elements,c=2*s/(t-e),h=2*s/(i-n),u=(t+e)/(t-e),d=(i+n)/(i-n);let f,m;if(r===Ti)f=-(a+s)/(a-s),m=-2*a*s/(a-s);else if(r===ya)f=-a/(a-s),m=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,s,a,r=Ti){const l=this.elements,c=1/(t-e),h=1/(i-n),u=1/(a-s),d=(t+e)*c,f=(i+n)*h;let m,v;if(r===Ti)m=(a+s)*u,v=-2*u;else if(r===ya)m=s*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const dn=new x,ni=new qe,Hu=new x(0,0,0),Wu=new x(1,1,1),ki=new x,ks=new x,Wt=new x,rl=new qe,ll=new gt;class bt{constructor(e=0,t=0,i=0,n=bt.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const n=e.elements,s=n[0],a=n[4],r=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(t){case"XYZ":this._y=Math.asin(Ke(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(r,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(r,f));break;case"XZY":this._z=Math.asin(-Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(r,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return rl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ll.setFromEuler(this),this.setFromQuaternion(ll,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bt.DEFAULT_ORDER="XYZ";class wr{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let qu=0;const cl=new x,fn=new gt,xi=new qe,Ds=new x,Qn=new x,Xu=new x,Yu=new gt,hl=new x(1,0,0),ul=new x(0,1,0),dl=new x(0,0,1),fl={type:"added"},Ku={type:"removed"},pn={type:"childadded",child:null},Va={type:"childremoved",child:null};class vt extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=vt.DEFAULT_UP.clone();const e=new x,t=new bt,i=new gt,n=new x(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new qe},normalMatrix:{value:new Ge}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=vt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fn.setFromAxisAngle(e,t),this.quaternion.multiply(fn),this}rotateOnWorldAxis(e,t){return fn.setFromAxisAngle(e,t),this.quaternion.premultiply(fn),this}rotateX(e){return this.rotateOnAxis(hl,e)}rotateY(e){return this.rotateOnAxis(ul,e)}rotateZ(e){return this.rotateOnAxis(dl,e)}translateOnAxis(e,t){return cl.copy(e).applyQuaternion(this.quaternion),this.position.add(cl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hl,e)}translateY(e){return this.translateOnAxis(ul,e)}translateZ(e){return this.translateOnAxis(dl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ds.copy(e):Ds.set(e,t,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Qn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(Qn,Ds,this.up):xi.lookAt(Ds,Qn,this.up),this.quaternion.setFromRotationMatrix(xi),n&&(xi.extractRotation(n.matrixWorld),fn.setFromRotationMatrix(xi),this.quaternion.premultiply(fn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fl),pn.child=e,this.dispatchEvent(pn),pn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ku),Va.child=e,this.dispatchEvent(Va),Va.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fl),pn.child=e,this.dispatchEvent(pn),pn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qn,e,Xu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qn,Yu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(s(e.materials,this.material[l]));n.material=r}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let r=0;r<this.children.length;r++)n.children.push(this.children[r].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];n.animations.push(s(e.animations,l))}}if(t){const r=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);r.length>0&&(i.geometries=r),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=n,i;function a(r){const l=[];for(const c in r){const h=r[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const n=e.children[i];this.add(n.clone())}return this}}vt.DEFAULT_UP=new x(0,1,0);vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const si=new x,yi=new x,Ga=new x,Mi=new x,mn=new x,gn=new x,pl=new x,Ha=new x,Wa=new x,qa=new x,Xa=new yt,Ya=new yt,Ka=new yt;class Ot{constructor(e=new x,t=new x,i=new x){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),si.subVectors(e,t),n.cross(si);const s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){si.subVectors(n,t),yi.subVectors(i,t),Ga.subVectors(e,t);const a=si.dot(si),r=si.dot(yi),l=si.dot(Ga),c=yi.dot(yi),h=yi.dot(Ga),u=a*c-r*r;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(c*l-r*h)*d,m=(a*h-r*l)*d;return s.set(1-f-m,m,f)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(e,t,i,n,s,a,r,l){return this.getBarycoord(e,t,i,n,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Mi.x),l.addScaledVector(a,Mi.y),l.addScaledVector(r,Mi.z),l)}static getInterpolatedAttribute(e,t,i,n,s,a){return Xa.setScalar(0),Ya.setScalar(0),Ka.setScalar(0),Xa.fromBufferAttribute(e,t),Ya.fromBufferAttribute(e,i),Ka.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(Xa,s.x),a.addScaledVector(Ya,s.y),a.addScaledVector(Ka,s.z),a}static isFrontFacing(e,t,i,n){return si.subVectors(i,t),yi.subVectors(e,t),si.cross(yi).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),si.cross(yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ot.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ot.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,s){return Ot.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return Ot.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ot.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,n=this.b,s=this.c;let a,r;mn.subVectors(n,i),gn.subVectors(s,i),Ha.subVectors(e,i);const l=mn.dot(Ha),c=gn.dot(Ha);if(l<=0&&c<=0)return t.copy(i);Wa.subVectors(e,n);const h=mn.dot(Wa),u=gn.dot(Wa);if(h>=0&&u<=h)return t.copy(n);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(mn,a);qa.subVectors(e,s);const f=mn.dot(qa),m=gn.dot(qa);if(m>=0&&f<=m)return t.copy(s);const v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return r=c/(c-m),t.copy(i).addScaledVector(gn,r);const g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return pl.subVectors(s,n),r=(u-h)/(u-h+(f-m)),t.copy(n).addScaledVector(pl,r);const p=1/(g+v+d);return a=v*p,r=d*p,t.copy(i).addScaledVector(mn,a).addScaledVector(gn,r)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const qc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},Ls={h:0,s:0,l:0};function ja(o,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?o+(e-o)*6*t:t<1/2?e:t<2/3?o+(e-o)*6*(2/3-t):o}class xe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.toWorkingColorSpace(this,t),this}setRGB(e,t,i,n=et.workingColorSpace){return this.r=e,this.g=t,this.b=i,et.toWorkingColorSpace(this,n),this}setHSL(e,t,i,n=et.workingColorSpace){if(e=br(e,1),t=Ke(t,0,1),i=Ke(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=ja(a,s,e+1/3),this.g=ja(a,s,e),this.b=ja(a,s,e-1/3)}return et.toWorkingColorSpace(this,n),this}setStyle(e,t=Jt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=n[1],r=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){const i=qc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=In(e.r),this.g=In(e.g),this.b=In(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return et.fromWorkingColorSpace(kt.copy(this),e),Math.round(Ke(kt.r*255,0,255))*65536+Math.round(Ke(kt.g*255,0,255))*256+Math.round(Ke(kt.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.fromWorkingColorSpace(kt.copy(this),t);const i=kt.r,n=kt.g,s=kt.b,a=Math.max(i,n,s),r=Math.min(i,n,s);let l,c;const h=(r+a)/2;if(r===a)l=0,c=0;else{const u=a-r;switch(c=h<=.5?u/(a+r):u/(2-a-r),a){case i:l=(n-s)/u+(n<s?6:0);break;case n:l=(s-i)/u+2;break;case s:l=(i-n)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=et.workingColorSpace){return et.fromWorkingColorSpace(kt.copy(this),t),e.r=kt.r,e.g=kt.g,e.b=kt.b,e}getStyle(e=Jt){et.fromWorkingColorSpace(kt.copy(this),e);const t=kt.r,i=kt.g,n=kt.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(Di),this.setHSL(Di.h+e,Di.s+t,Di.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Di),e.getHSL(Ls);const i=fs(Di.h,Ls.h,t),n=fs(Di.s,Ls.s,t),s=fs(Di.l,Ls.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const kt=new xe;xe.NAMES=qc;let ju=0;class Ni extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=Ai(),this.name="",this.type="Material",this.blending=ei,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xo,this.blendDst=yo,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=Un,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=el,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rn,this.stencilZFail=rn,this.stencilZPass=rn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ei&&(i.blending=this.blending),this.side!==ui&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==xo&&(i.blendSrc=this.blendSrc),this.blendDst!==yo&&(i.blendDst=this.blendDst),this.blendEquation!==ji&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Un&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==el&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==rn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==rn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){const a=[];for(const r in s){const l=s[r];delete l.metadata,a.push(l)}return a}if(t){const s=n(e.textures),a=n(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ye extends Ni{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bt,this.combine=Rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const _t=new x,Is=new ge;class Rt{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ir,this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Is.fromBufferAttribute(this,t),Is.applyMatrix3(e),this.setXY(t,Is.x,Is.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=oi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=at(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=oi(t,this.array)),t}setX(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=oi(t,this.array)),t}setY(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=oi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=oi(t,this.array)),t}setW(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),i=at(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),i=at(i,this.array),n=at(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),i=at(i,this.array),n=at(n,this.array),s=at(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ir&&(e.usage=this.usage),e}}class Xc extends Rt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Yc extends Rt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class rt extends Rt{constructor(e,t,i){super(new Float32Array(e),t,i)}}let $u=0;const Zt=new qe,$a=new vt,vn=new x,qt=new fi,es=new fi,Et=new x;class dt extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gc(e)?Yc:Xc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ge().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Zt.makeRotationFromQuaternion(e),this.applyMatrix4(Zt),this}rotateX(e){return Zt.makeRotationX(e),this.applyMatrix4(Zt),this}rotateY(e){return Zt.makeRotationY(e),this.applyMatrix4(Zt),this}rotateZ(e){return Zt.makeRotationZ(e),this.applyMatrix4(Zt),this}translate(e,t,i){return Zt.makeTranslation(e,t,i),this.applyMatrix4(Zt),this}scale(e,t,i){return Zt.makeScale(e,t,i),this.applyMatrix4(Zt),this}lookAt(e){return $a.lookAt(e),$a.updateMatrix(),this.applyMatrix4($a.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vn).negate(),this.translate(vn.x,vn.y,vn.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let n=0,s=e.length;n<s;n++){const a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new rt(i,3))}else{const i=Math.min(e.length,t.count);for(let n=0;n<i;n++){const s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new x(-1/0,-1/0,-1/0),new x(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){const s=t[i];qt.setFromBufferAttribute(s),this.morphTargetsRelative?(Et.addVectors(this.boundingBox.min,qt.min),this.boundingBox.expandByPoint(Et),Et.addVectors(this.boundingBox.max,qt.max),this.boundingBox.expandByPoint(Et)):(this.boundingBox.expandByPoint(qt.min),this.boundingBox.expandByPoint(qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new an);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new x,1/0);return}if(e){const i=this.boundingSphere.center;if(qt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const r=t[s];es.setFromBufferAttribute(r),this.morphTargetsRelative?(Et.addVectors(qt.min,es.min),qt.expandByPoint(Et),Et.addVectors(qt.max,es.max),qt.expandByPoint(Et)):(qt.expandByPoint(es.min),qt.expandByPoint(es.max))}qt.getCenter(i);let n=0;for(let s=0,a=e.count;s<a;s++)Et.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(Et));if(t)for(let s=0,a=t.length;s<a;s++){const r=t[s],l=this.morphTargetsRelative;for(let c=0,h=r.count;c<h;c++)Et.fromBufferAttribute(r,c),l&&(vn.fromBufferAttribute(e,c),Et.add(vn)),n=Math.max(n,i.distanceToSquared(Et))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,n=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Rt(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),r=[],l=[];for(let R=0;R<i.count;R++)r[R]=new x,l[R]=new x;const c=new x,h=new x,u=new x,d=new ge,f=new ge,m=new ge,v=new x,g=new x;function p(R,b,_){c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,_),d.fromBufferAttribute(s,R),f.fromBufferAttribute(s,b),m.fromBufferAttribute(s,_),h.sub(c),u.sub(c),f.sub(d),m.sub(d);const k=1/(f.x*m.y-m.x*f.y);isFinite(k)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(k),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(k),r[R].add(v),r[b].add(v),r[_].add(v),l[R].add(g),l[b].add(g),l[_].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let R=0,b=M.length;R<b;++R){const _=M[R],k=_.start,B=_.count;for(let I=k,O=k+B;I<O;I+=3)p(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const y=new x,S=new x,E=new x,w=new x;function C(R){E.fromBufferAttribute(n,R),w.copy(E);const b=r[R];y.copy(b),y.sub(E.multiplyScalar(E.dot(b))).normalize(),S.crossVectors(w,b);const k=S.dot(l[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,k)}for(let R=0,b=M.length;R<b;++R){const _=M[R],k=_.start,B=_.count;for(let I=k,O=k+B;I<O;I+=3)C(e.getX(I+0)),C(e.getX(I+1)),C(e.getX(I+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Rt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const n=new x,s=new x,a=new x,r=new x,l=new x,c=new x,h=new x,u=new x;if(e)for(let d=0,f=e.count;d<f;d+=3){const m=e.getX(d+0),v=e.getX(d+1),g=e.getX(d+2);n.fromBufferAttribute(t,m),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),r.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),r.add(h),l.add(h),c.add(h),i.setXYZ(m,r.x,r.y,r.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)n.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Et.fromBufferAttribute(e,t),Et.normalize(),e.setXYZ(t,Et.x,Et.y,Et.z)}toNonIndexed(){function e(r,l){const c=r.array,h=r.itemSize,u=r.normalized,d=new c.constructor(l.length*h);let f=0,m=0;for(let v=0,g=l.length;v<g;v++){r.isInterleavedBufferAttribute?f=l[v]*r.data.stride+r.offset:f=l[v]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new Rt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new dt,i=this.index.array,n=this.attributes;for(const r in n){const l=n[r],c=e(l,i);t.setAttribute(r,c)}const s=this.morphAttributes;for(const r in s){const l=[],c=s[r];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[r]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let r=0,l=a.length;r<l;r++){const c=a[r];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const n={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(n[l]=h,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const r=this.boundingSphere;return r!==null&&(e.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const n=e.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const r=e.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ml=new qe,Hi=new Aa,Bs=new an,gl=new x,Fs=new x,Us=new x,Ns=new x,Za=new x,Os=new x,vl=new x,zs=new x;class ee extends vt{constructor(e=new dt,t=new Ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){const r=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}getVertexPosition(e,t){const i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);const r=this.morphTargetInfluences;if(s&&r){Os.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=r[l],u=s[l];h!==0&&(Za.fromBufferAttribute(u,e),a?Os.addScaledVector(Za,h):Os.addScaledVector(Za.sub(t),h))}t.add(Os)}return t}raycast(e,t){const i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Bs.copy(i.boundingSphere),Bs.applyMatrix4(s),Hi.copy(e.ray).recast(e.near),!(Bs.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(Bs,gl)===null||Hi.origin.distanceToSquared(gl)>(e.far-e.near)**2))&&(ml.copy(s).invert(),Hi.copy(e.ray).applyMatrix4(ml),!(i.boundingBox!==null&&Hi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Hi)))}_computeIntersections(e,t,i){let n;const s=this.geometry,a=this.material,r=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(r!==null)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){const g=d[m],p=a[g.materialIndex],M=Math.max(g.start,f.start),y=Math.min(r.count,Math.min(g.start+g.count,f.start+f.count));for(let S=M,E=y;S<E;S+=3){const w=r.getX(S),C=r.getX(S+1),R=r.getX(S+2);n=Vs(this,p,e,i,c,h,u,w,C,R),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=g.materialIndex,t.push(n))}}else{const m=Math.max(0,f.start),v=Math.min(r.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const M=r.getX(g),y=r.getX(g+1),S=r.getX(g+2);n=Vs(this,a,e,i,c,h,u,M,y,S),n&&(n.faceIndex=Math.floor(g/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){const g=d[m],p=a[g.materialIndex],M=Math.max(g.start,f.start),y=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let S=M,E=y;S<E;S+=3){const w=S,C=S+1,R=S+2;n=Vs(this,p,e,i,c,h,u,w,C,R),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=g.materialIndex,t.push(n))}}else{const m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const M=g,y=g+1,S=g+2;n=Vs(this,a,e,i,c,h,u,M,y,S),n&&(n.faceIndex=Math.floor(g/3),t.push(n))}}}}function Zu(o,e,t,i,n,s,a,r){let l;if(e.side===Ut?l=i.intersectTriangle(a,s,n,!0,r):l=i.intersectTriangle(n,s,a,e.side===ui,r),l===null)return null;zs.copy(r),zs.applyMatrix4(o.matrixWorld);const c=t.ray.origin.distanceTo(zs);return c<t.near||c>t.far?null:{distance:c,point:zs.clone(),object:o}}function Vs(o,e,t,i,n,s,a,r,l,c){o.getVertexPosition(r,Fs),o.getVertexPosition(l,Us),o.getVertexPosition(c,Ns);const h=Zu(o,e,t,i,Fs,Us,Ns,vl);if(h){const u=new x;Ot.getBarycoord(vl,Fs,Us,Ns,u),n&&(h.uv=Ot.getInterpolatedAttribute(n,r,l,c,u,new ge)),s&&(h.uv1=Ot.getInterpolatedAttribute(s,r,l,c,u,new ge)),a&&(h.normal=Ot.getInterpolatedAttribute(a,r,l,c,u,new x),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:r,b:l,c,normal:new x,materialIndex:0};Ot.getNormal(Fs,Us,Ns,d.normal),h.face=d,h.barycoord=u}return h}class wt extends dt{constructor(e=1,t=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};const r=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;m("z","y","x",-1,-1,i,t,e,a,s,0),m("z","y","x",1,-1,i,t,-e,a,s,1),m("x","z","y",1,1,e,i,t,n,a,2),m("x","z","y",1,-1,e,i,-t,n,a,3),m("x","y","z",1,-1,e,t,i,n,s,4),m("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(u,2));function m(v,g,p,M,y,S,E,w,C,R,b){const _=S/C,k=E/R,B=S/2,I=E/2,O=w/2,X=C+1,Y=R+1;let j=0,W=0;const le=new x;for(let pe=0;pe<Y;pe++){const be=pe*k-I;for(let Le=0;Le<X;Le++){const We=Le*_-B;le[v]=We*M,le[g]=be*y,le[p]=O,c.push(le.x,le.y,le.z),le[v]=0,le[g]=0,le[p]=w>0?1:-1,h.push(le.x,le.y,le.z),u.push(Le/C),u.push(1-pe/R),j+=1}}for(let pe=0;pe<R;pe++)for(let be=0;be<C;be++){const Le=d+be+X*pe,We=d+be+X*(pe+1),$=d+(be+1)+X*(pe+1),se=d+(be+1)+X*pe;l.push(Le,We,se),l.push(We,$,se),W+=6}r.addGroup(f,W,b),f+=W,d+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Hn(o){const e={};for(const t in o){e[t]={};for(const i in o[t]){const n=o[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function Ft(o){const e={};for(let t=0;t<o.length;t++){const i=Hn(o[t]);for(const n in i)e[n]=i[n]}return e}function Ju(o){const e=[];for(let t=0;t<o.length;t++)e.push(o[t].clone());return e}function Kc(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}const Qu={clone:Hn,merge:Ft};var ed=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,td=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class He extends Ni{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ed,this.fragmentShader=td,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hn(e.uniforms),this.uniformsGroups=Ju(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class jc extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=Ti}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Li=new x,xl=new ge,yl=new ge;class Qt extends jc{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ms*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ln*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ms*2*Math.atan(Math.tan(Ln*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Li.x,Li.y).multiplyScalar(-e/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Li.x,Li.y).multiplyScalar(-e/Li.z)}getViewSize(e,t){return this.getViewBounds(e,xl,yl),t.subVectors(yl,xl)}setViewOffset(e,t,i,n,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ln*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/l,t-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}const r=this.filmOffset;r!==0&&(s+=e*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const xn=-90,yn=1;class id extends vt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Qt(xn,yn,e,t);n.layers=this.layers,this.add(n);const s=new Qt(xn,yn,e,t);s.layers=this.layers,this.add(s);const a=new Qt(xn,yn,e,t);a.layers=this.layers,this.add(a);const r=new Qt(xn,yn,e,t);r.layers=this.layers,this.add(r);const l=new Qt(xn,yn,e,t);l.layers=this.layers,this.add(l);const c=new Qt(xn,yn,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,n,s,a,r,l]=t;for(const c of t)this.remove(c);if(e===Ti)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ya)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,r,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,s),e.setRenderTarget(i,1,n),e.render(t,a),e.setRenderTarget(i,2,n),e.render(t,r),e.setRenderTarget(i,3,n),e.render(t,l),e.setRenderTarget(i,4,n),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,n),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class $c extends Lt{constructor(e,t,i,n,s,a,r,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Nn,super(e,t,i,n,s,a,r,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class nd extends hi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new $c(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Vt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new wt(5,5,5),s=new He({name:"CubemapFromEquirect",uniforms:Hn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ut,blending:Fi});s.uniforms.tEquirect.value=t;const a=new ee(n,s),r=t.minFilter;return t.minFilter===Qi&&(t.minFilter=Vt),new id(1,10,this).update(e,a),t.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,n){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(s)}}class Tr{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new xe(e),this.density=t}clone(){return new Tr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Zc extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bt,this.environmentIntensity=1,this.environmentRotation=new bt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class sd{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ir,this.updateRanges=[],this.version=0,this.uuid=Ai()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,s=this.stride;n<s;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Bt=new x;class Sa{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=oi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=at(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=oi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=oi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=oi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=oi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),i=at(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),i=at(i,this.array),n=at(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),i=at(i,this.array),n=at(n,this.array),s=at(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return new Rt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Sa(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ar extends Ni{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Mn;const ts=new x,Sn=new x,_n=new x,bn=new ge,is=new ge,Jc=new qe,Gs=new x,ns=new x,Hs=new x,Ml=new ge,Ja=new ge,Sl=new ge;class Qc extends vt{constructor(e=new Ar){if(super(),this.isSprite=!0,this.type="Sprite",Mn===void 0){Mn=new dt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new sd(t,5);Mn.setIndex([0,1,2,0,2,3]),Mn.setAttribute("position",new Sa(i,3,0,!1)),Mn.setAttribute("uv",new Sa(i,2,3,!1))}this.geometry=Mn,this.material=e,this.center=new ge(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Sn.setFromMatrixScale(this.matrixWorld),Jc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),_n.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Sn.multiplyScalar(-_n.z);const i=this.material.rotation;let n,s;i!==0&&(s=Math.cos(i),n=Math.sin(i));const a=this.center;Ws(Gs.set(-.5,-.5,0),_n,a,Sn,n,s),Ws(ns.set(.5,-.5,0),_n,a,Sn,n,s),Ws(Hs.set(.5,.5,0),_n,a,Sn,n,s),Ml.set(0,0),Ja.set(1,0),Sl.set(1,1);let r=e.ray.intersectTriangle(Gs,ns,Hs,!1,ts);if(r===null&&(Ws(ns.set(-.5,.5,0),_n,a,Sn,n,s),Ja.set(0,1),r=e.ray.intersectTriangle(Gs,Hs,ns,!1,ts),r===null))return;const l=e.ray.origin.distanceTo(ts);l<e.near||l>e.far||t.push({distance:l,point:ts.clone(),uv:Ot.getInterpolation(ts,Gs,ns,Hs,Ml,Ja,Sl,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Ws(o,e,t,i,n,s){bn.subVectors(o,t).addScalar(.5).multiply(i),n!==void 0?(is.x=s*bn.x-n*bn.y,is.y=n*bn.x+s*bn.y):is.copy(bn),o.copy(e),o.x+=is.x,o.y+=is.y,o.applyMatrix4(Jc)}class ad extends Lt{constructor(e=null,t=1,i=1,n,s,a,r,l,c=Kt,h=Kt,u,d){super(null,a,r,l,c,h,n,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _l extends Rt{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const wn=new qe,bl=new qe,qs=[],wl=new fi,od=new qe,ss=new ee,as=new an;class Bn extends ee{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _l(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,od)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,wn),wl.copy(e.boundingBox).applyMatrix4(wn),this.boundingBox.union(wl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new an),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,wn),as.copy(e.boundingSphere).applyMatrix4(wn),this.boundingSphere.union(as)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let r=0;r<i.length;r++)i[r]=n[a+r]}raycast(e,t){const i=this.matrixWorld,n=this.count;if(ss.geometry=this.geometry,ss.material=this.material,ss.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),as.copy(this.boundingSphere),as.applyMatrix4(i),e.ray.intersectsSphere(as)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,wn),bl.multiplyMatrices(i,wn),ss.matrixWorld=bl,ss.raycast(e,qs);for(let a=0,r=qs.length;a<r;a++){const l=qs[a];l.instanceId=s,l.object=this,t.push(l)}qs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new _l(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new ad(new Float32Array(n*this.count),n,this.count,yr,ci));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const r=this.geometry.morphTargetsRelative?1:1-a,l=n*e;s[l]=r,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const Qa=new x,rd=new x,ld=new Ge;class Yi{constructor(e=new x(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const n=Qa.subVectors(i,t).cross(rd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Qa),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||ld.getNormalMatrix(e),n=this.coplanarPoint(Qa).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Wi=new an,Xs=new x;class Er{constructor(e=new Yi,t=new Yi,i=new Yi,n=new Yi,s=new Yi,a=new Yi){this.planes=[e,t,i,n,s,a]}set(e,t,i,n,s,a){const r=this.planes;return r[0].copy(e),r[1].copy(t),r[2].copy(i),r[3].copy(n),r[4].copy(s),r[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ti){const i=this.planes,n=e.elements,s=n[0],a=n[1],r=n[2],l=n[3],c=n[4],h=n[5],u=n[6],d=n[7],f=n[8],m=n[9],v=n[10],g=n[11],p=n[12],M=n[13],y=n[14],S=n[15];if(i[0].setComponents(l-s,d-c,g-f,S-p).normalize(),i[1].setComponents(l+s,d+c,g+f,S+p).normalize(),i[2].setComponents(l+a,d+h,g+m,S+M).normalize(),i[3].setComponents(l-a,d-h,g-m,S-M).normalize(),i[4].setComponents(l-r,d-u,g-v,S-y).normalize(),t===Ti)i[5].setComponents(l+r,d+u,g+v,S+y).normalize();else if(t===ya)i[5].setComponents(r,u,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(e){return Wi.center.set(0,0,0),Wi.radius=.7071067811865476,Wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(e){const t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const n=t[i];if(Xs.x=n.normal.x>0?e.max.x:e.min.x,Xs.y=n.normal.y>0?e.max.y:e.min.y,Xs.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Xs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class $i extends Ni{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const _a=new x,ba=new x,Tl=new qe,os=new Aa,Ys=new an,eo=new x,Al=new x;class Pn extends vt{constructor(e=new dt,t=new $i){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let n=1,s=t.count;n<s;n++)_a.fromBufferAttribute(t,n-1),ba.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=_a.distanceTo(ba);e.setAttribute("lineDistance",new rt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,n=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ys.copy(i.boundingSphere),Ys.applyMatrix4(n),Ys.radius+=s,e.ray.intersectsSphere(Ys)===!1)return;Tl.copy(n).invert(),os.copy(e.ray).applyMatrix4(Tl);const r=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let v=f,g=m-1;v<g;v+=c){const p=h.getX(v),M=h.getX(v+1),y=Ks(this,e,os,l,p,M);y&&t.push(y)}if(this.isLineLoop){const v=h.getX(m-1),g=h.getX(f),p=Ks(this,e,os,l,v,g);p&&t.push(p)}}else{const f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let v=f,g=m-1;v<g;v+=c){const p=Ks(this,e,os,l,v,v+1);p&&t.push(p)}if(this.isLineLoop){const v=Ks(this,e,os,l,m-1,f);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){const r=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function Ks(o,e,t,i,n,s){const a=o.geometry.attributes.position;if(_a.fromBufferAttribute(a,n),ba.fromBufferAttribute(a,s),t.distanceSqToSegment(_a,ba,eo,Al)>i)return;eo.applyMatrix4(o.matrixWorld);const l=e.ray.origin.distanceTo(eo);if(!(l<e.near||l>e.far))return{distance:l,point:Al.clone().applyMatrix4(o.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:o}}const El=new x,Cl=new x;class cd extends Pn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let n=0,s=t.count;n<s;n+=2)El.fromBufferAttribute(t,n),Cl.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+El.distanceTo(Cl);e.setAttribute("lineDistance",new rt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class hd extends Ni{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Rl=new qe,nr=new Aa,js=new an,$s=new x;class ud extends vt{constructor(e=new dt,t=new hd){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,n=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),js.copy(i.boundingSphere),js.applyMatrix4(n),js.radius+=s,e.ray.intersectsSphere(js)===!1)return;Rl.copy(n).invert(),nr.copy(e.ray).applyMatrix4(Rl);const r=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=d,v=f;m<v;m++){const g=c.getX(m);$s.fromBufferAttribute(u,g),Pl($s,g,l,n,e,t,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,v=f;m<v;m++)$s.fromBufferAttribute(u,m),Pl($s,m,l,n,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){const r=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function Pl(o,e,t,i,n,s,a){const r=nr.distanceSqToPoint(o);if(r<t){const l=new x;nr.closestPointToPoint(o,l),l.applyMatrix4(i);const c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(r),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class ht extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Cr extends Lt{constructor(e,t,i,n,s,a,r,l,c){super(e,t,i,n,s,a,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class eh extends Lt{constructor(e,t,i,n,s,a,r,l,c,h=Dn){if(h!==Dn&&h!==Vn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Dn&&(i=nn),i===void 0&&h===Vn&&(i=zn),super(null,n,s,a,r,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=r!==void 0?r:Kt,this.minFilter=l!==void 0?l:Kt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class pi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,n=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(n),t.push(s),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const i=this.getLengths();let n=0;const s=i.length;let a;t?a=t:a=e*i[s-1];let r=0,l=s-1,c;for(;r<=l;)if(n=Math.floor(r+(l-r)/2),c=i[n]-a,c<0)r=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(s-1);const h=i[n],d=i[n+1]-h,f=(a-h)/d;return(n+f)/(s-1)}getTangent(e,t){let n=e-1e-4,s=e+1e-4;n<0&&(n=0),s>1&&(s=1);const a=this.getPoint(n),r=this.getPoint(s),l=t||(a.isVector2?new ge:new x);return l.copy(r).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){const i=new x,n=[],s=[],a=[],r=new x,l=new qe;for(let f=0;f<=e;f++){const m=f/e;n[f]=this.getTangentAt(m,new x)}s[0]=new x,a[0]=new x;let c=Number.MAX_VALUE;const h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),r.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],r),a[0].crossVectors(n[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),r.crossVectors(n[f-1],n[f]),r.length()>Number.EPSILON){r.normalize();const m=Math.acos(Ke(n[f-1].dot(n[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(r,m))}a[f].crossVectors(n[f],s[f])}if(t===!0){let f=Math.acos(Ke(s[0].dot(s[e]),-1,1));f/=e,n[0].dot(r.crossVectors(s[0],s[e]))>0&&(f=-f);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(n[m],f*m)),a[m].crossVectors(n[m],s[m])}return{tangents:n,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Rr extends pi{constructor(e=0,t=0,i=1,n=1,s=0,a=Math.PI*2,r=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=r,this.aRotation=l}getPoint(e,t=new ge){const i=t,n=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(a?s=0:s=n),this.aClockwise===!0&&!a&&(s===n?s=-n:s=s-n);const r=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(r),c=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class dd extends Rr{constructor(e,t,i,n,s,a){super(e,t,i,i,n,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Pr(){let o=0,e=0,t=0,i=0;function n(s,a,r,l){o=s,e=r,t=-3*s+3*a-2*r-l,i=2*s-2*a+r+l}return{initCatmullRom:function(s,a,r,l,c){n(a,r,c*(r-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,r,l,c,h,u){let d=(a-s)/c-(r-s)/(c+h)+(r-a)/h,f=(r-a)/h-(l-a)/(h+u)+(l-r)/u;d*=h,f*=h,n(a,r,d,f)},calc:function(s){const a=s*s,r=a*s;return o+e*s+t*a+i*r}}}const Zs=new x,to=new Pr,io=new Pr,no=new Pr;class fd extends pi{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new x){const i=t,n=this.points,s=n.length,a=(s-(this.closed?0:1))*e;let r=Math.floor(a),l=a-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/s)+1)*s:l===0&&r===s-1&&(r=s-2,l=1);let c,h;this.closed||r>0?c=n[(r-1)%s]:(Zs.subVectors(n[0],n[1]).add(n[0]),c=Zs);const u=n[r%s],d=n[(r+1)%s];if(this.closed||r+2<s?h=n[(r+2)%s]:(Zs.subVectors(n[s-1],n[s-2]).add(n[s-1]),h=Zs),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),to.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,v,g),io.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,v,g),no.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(to.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),io.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),no.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(to.calc(l),io.calc(l),no.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const n=e.points[t];this.points.push(new x().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function kl(o,e,t,i,n){const s=(i-e)*.5,a=(n-t)*.5,r=o*o,l=o*r;return(2*t-2*i+s+a)*l+(-3*t+3*i-2*s-a)*r+s*o+t}function pd(o,e){const t=1-o;return t*t*e}function md(o,e){return 2*(1-o)*o*e}function gd(o,e){return o*o*e}function ps(o,e,t,i){return pd(o,e)+md(o,t)+gd(o,i)}function vd(o,e){const t=1-o;return t*t*t*e}function xd(o,e){const t=1-o;return 3*t*t*o*e}function yd(o,e){return 3*(1-o)*o*o*e}function Md(o,e){return o*o*o*e}function ms(o,e,t,i,n){return vd(o,e)+xd(o,t)+yd(o,i)+Md(o,n)}class th extends pi{constructor(e=new ge,t=new ge,i=new ge,n=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new ge){const i=t,n=this.v0,s=this.v1,a=this.v2,r=this.v3;return i.set(ms(e,n.x,s.x,a.x,r.x),ms(e,n.y,s.y,a.y,r.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Sd extends pi{constructor(e=new x,t=new x,i=new x,n=new x){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new x){const i=t,n=this.v0,s=this.v1,a=this.v2,r=this.v3;return i.set(ms(e,n.x,s.x,a.x,r.x),ms(e,n.y,s.y,a.y,r.y),ms(e,n.z,s.z,a.z,r.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ih extends pi{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class _d extends pi{constructor(e=new x,t=new x){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new x){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new x){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class nh extends pi{constructor(e=new ge,t=new ge,i=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ge){const i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(ps(e,n.x,s.x,a.x),ps(e,n.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bd extends pi{constructor(e=new x,t=new x,i=new x){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new x){const i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(ps(e,n.x,s.x,a.x),ps(e,n.y,s.y,a.y),ps(e,n.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class sh extends pi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){const i=t,n=this.points,s=(n.length-1)*e,a=Math.floor(s),r=s-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(kl(r,l.x,c.x,h.x,u.x),kl(r,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const n=e.points[t];this.points.push(n.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const n=e.points[t];this.points.push(new ge().fromArray(n))}return this}}var Dl=Object.freeze({__proto__:null,ArcCurve:dd,CatmullRomCurve3:fd,CubicBezierCurve:th,CubicBezierCurve3:Sd,EllipseCurve:Rr,LineCurve:ih,LineCurve3:_d,QuadraticBezierCurve:nh,QuadraticBezierCurve3:bd,SplineCurve:sh});class wd extends pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dl[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),n=this.getCurveLengths();let s=0;for(;s<n.length;){if(n[s]>=i){const a=n[s]-i,r=this.curves[s],l=r.getLength(),c=l===0?0:1-a/l;return r.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let n=0,s=this.curves;n<s.length;n++){const a=s[n],r=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(r);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const n=e.curves[t];this.curves.push(new Dl[n.type]().fromJSON(n))}return this}}class Td extends wd{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new ih(this.currentPoint.clone(),new ge(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){const s=new nh(this.currentPoint.clone(),new ge(e,t),new ge(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,s,a){const r=new th(this.currentPoint.clone(),new ge(e,t),new ge(i,n),new ge(s,a));return this.curves.push(r),this.currentPoint.set(s,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new sh(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,s,a){const r=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+r,t+l,i,n,s,a),this}absarc(e,t,i,n,s,a){return this.absellipse(e,t,i,i,n,s,a),this}ellipse(e,t,i,n,s,a,r,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,n,s,a,r,l),this}absellipse(e,t,i,n,s,a,r,l){const c=new Rr(e,t,i,n,s,a,r,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ea extends dt{constructor(e=[new ge(0,-.5),new ge(.5,0),new ge(0,.5)],t=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=Ke(n,0,Math.PI*2);const s=[],a=[],r=[],l=[],c=[],h=1/t,u=new x,d=new ge,f=new x,m=new x,v=new x;let g=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:g=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-g,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:g=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(m)}for(let M=0;M<=t;M++){const y=i+M*h*n,S=Math.sin(y),E=Math.cos(y);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*S,u.y=e[w].y,u.z=e[w].x*E,a.push(u.x,u.y,u.z),d.x=M/t,d.y=w/(e.length-1),r.push(d.x,d.y);const C=l[3*w+0]*S,R=l[3*w+1],b=l[3*w+0]*E;c.push(C,R,b)}}for(let M=0;M<t;M++)for(let y=0;y<e.length-1;y++){const S=y+M*e.length,E=S,w=S+e.length,C=S+e.length+1,R=S+1;s.push(E,w,R),s.push(C,R,w)}this.setIndex(s),this.setAttribute("position",new rt(a,3)),this.setAttribute("uv",new rt(r,2)),this.setAttribute("normal",new rt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ea(e.points,e.segments,e.phiStart,e.phiLength)}}class kr extends Ea{constructor(e=1,t=1,i=4,n=8){const s=new Td;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:n}}static fromJSON(e){return new kr(e.radius,e.length,e.capSegments,e.radialSegments)}}class Wn extends dt{constructor(e=1,t=1,i=1,n=32,s=1,a=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:l};const c=this;n=Math.floor(n),s=Math.floor(s);const h=[],u=[],d=[],f=[];let m=0;const v=[],g=i/2;let p=0;M(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(f,2));function M(){const S=new x,E=new x;let w=0;const C=(t-e)/i;for(let R=0;R<=s;R++){const b=[],_=R/s,k=_*(t-e)+e;for(let B=0;B<=n;B++){const I=B/n,O=I*l+r,X=Math.sin(O),Y=Math.cos(O);E.x=k*X,E.y=-_*i+g,E.z=k*Y,u.push(E.x,E.y,E.z),S.set(X,C,Y).normalize(),d.push(S.x,S.y,S.z),f.push(I,1-_),b.push(m++)}v.push(b)}for(let R=0;R<n;R++)for(let b=0;b<s;b++){const _=v[b][R],k=v[b+1][R],B=v[b+1][R+1],I=v[b][R+1];(e>0||b!==0)&&(h.push(_,k,I),w+=3),(t>0||b!==s-1)&&(h.push(k,B,I),w+=3)}c.addGroup(p,w,0),p+=w}function y(S){const E=m,w=new ge,C=new x;let R=0;const b=S===!0?e:t,_=S===!0?1:-1;for(let B=1;B<=n;B++)u.push(0,g*_,0),d.push(0,_,0),f.push(.5,.5),m++;const k=m;for(let B=0;B<=n;B++){const O=B/n*l+r,X=Math.cos(O),Y=Math.sin(O);C.x=b*Y,C.y=g*_,C.z=b*X,u.push(C.x,C.y,C.z),d.push(0,_,0),w.x=X*.5+.5,w.y=Y*.5*_+.5,f.push(w.x,w.y),m++}for(let B=0;B<n;B++){const I=E+B,O=k+B;S===!0?h.push(O,O+1,I):h.push(O+1,O,I),R+=3}c.addGroup(p,R,S===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class en extends Wn{constructor(e=1,t=1,i=32,n=1,s=!1,a=0,r=Math.PI*2){super(0,e,t,i,n,s,a,r),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:a,thetaLength:r}}static fromJSON(e){return new en(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ca extends dt{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};const s=[],a=[];r(n),c(i),h(),this.setAttribute("position",new rt(s,3)),this.setAttribute("normal",new rt(s.slice(),3)),this.setAttribute("uv",new rt(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function r(M){const y=new x,S=new x,E=new x;for(let w=0;w<t.length;w+=3)f(t[w+0],y),f(t[w+1],S),f(t[w+2],E),l(y,S,E,M)}function l(M,y,S,E){const w=E+1,C=[];for(let R=0;R<=w;R++){C[R]=[];const b=M.clone().lerp(S,R/w),_=y.clone().lerp(S,R/w),k=w-R;for(let B=0;B<=k;B++)B===0&&R===w?C[R][B]=b:C[R][B]=b.clone().lerp(_,B/k)}for(let R=0;R<w;R++)for(let b=0;b<2*(w-R)-1;b++){const _=Math.floor(b/2);b%2===0?(d(C[R][_+1]),d(C[R+1][_]),d(C[R][_])):(d(C[R][_+1]),d(C[R+1][_+1]),d(C[R+1][_]))}}function c(M){const y=new x;for(let S=0;S<s.length;S+=3)y.x=s[S+0],y.y=s[S+1],y.z=s[S+2],y.normalize().multiplyScalar(M),s[S+0]=y.x,s[S+1]=y.y,s[S+2]=y.z}function h(){const M=new x;for(let y=0;y<s.length;y+=3){M.x=s[y+0],M.y=s[y+1],M.z=s[y+2];const S=g(M)/2/Math.PI+.5,E=p(M)/Math.PI+.5;a.push(S,1-E)}m(),u()}function u(){for(let M=0;M<a.length;M+=6){const y=a[M+0],S=a[M+2],E=a[M+4],w=Math.max(y,S,E),C=Math.min(y,S,E);w>.9&&C<.1&&(y<.2&&(a[M+0]+=1),S<.2&&(a[M+2]+=1),E<.2&&(a[M+4]+=1))}}function d(M){s.push(M.x,M.y,M.z)}function f(M,y){const S=M*3;y.x=e[S+0],y.y=e[S+1],y.z=e[S+2]}function m(){const M=new x,y=new x,S=new x,E=new x,w=new ge,C=new ge,R=new ge;for(let b=0,_=0;b<s.length;b+=9,_+=6){M.set(s[b+0],s[b+1],s[b+2]),y.set(s[b+3],s[b+4],s[b+5]),S.set(s[b+6],s[b+7],s[b+8]),w.set(a[_+0],a[_+1]),C.set(a[_+2],a[_+3]),R.set(a[_+4],a[_+5]),E.copy(M).add(y).add(S).divideScalar(3);const k=g(E);v(w,_+0,M,k),v(C,_+2,y,k),v(R,_+4,S,k)}}function v(M,y,S,E){E<0&&M.x===1&&(a[y]=M.x-1),S.x===0&&S.z===0&&(a[y]=E/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ca(e.vertices,e.indices,e.radius,e.details)}}const Js=new x,Qs=new x,so=new x,ea=new Ot;class Ad extends dt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const n=Math.pow(10,4),s=Math.cos(Ln*t),a=e.getIndex(),r=e.getAttribute("position"),l=a?a.count:r.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let m=0;m<l;m+=3){a?(c[0]=a.getX(m),c[1]=a.getX(m+1),c[2]=a.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);const{a:v,b:g,c:p}=ea;if(v.fromBufferAttribute(r,c[0]),g.fromBufferAttribute(r,c[1]),p.fromBufferAttribute(r,c[2]),ea.getNormal(so),u[0]=`${Math.round(v.x*n)},${Math.round(v.y*n)},${Math.round(v.z*n)}`,u[1]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,u[2]=`${Math.round(p.x*n)},${Math.round(p.y*n)},${Math.round(p.z*n)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let M=0;M<3;M++){const y=(M+1)%3,S=u[M],E=u[y],w=ea[h[M]],C=ea[h[y]],R=`${S}_${E}`,b=`${E}_${S}`;b in d&&d[b]?(so.dot(d[b].normal)<=s&&(f.push(w.x,w.y,w.z),f.push(C.x,C.y,C.z)),d[b]=null):R in d||(d[R]={index0:c[M],index1:c[y],normal:so.clone()})}}for(const m in d)if(d[m]){const{index0:v,index1:g}=d[m];Js.fromBufferAttribute(r,v),Qs.fromBufferAttribute(r,g),f.push(Js.x,Js.y,Js.z),f.push(Qs.x,Qs.y,Qs.z)}this.setAttribute("position",new rt(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Ss extends Ca{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ss(e.radius,e.detail)}}class qn extends Ca{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new qn(e.radius,e.detail)}}class pt extends dt{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};const s=e/2,a=t/2,r=Math.floor(i),l=Math.floor(n),c=r+1,h=l+1,u=e/r,d=t/l,f=[],m=[],v=[],g=[];for(let p=0;p<h;p++){const M=p*d-a;for(let y=0;y<c;y++){const S=y*u-s;m.push(S,-M,0),v.push(0,0,1),g.push(y/r),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<r;M++){const y=M+c*p,S=M+c*(p+1),E=M+1+c*(p+1),w=M+1+c*p;f.push(y,S,w),f.push(S,E,w)}this.setIndex(f),this.setAttribute("position",new rt(m,3)),this.setAttribute("normal",new rt(v,3)),this.setAttribute("uv",new rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pt(e.width,e.height,e.widthSegments,e.heightSegments)}}class sn extends dt{constructor(e=.5,t=1,i=32,n=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);const r=[],l=[],c=[],h=[];let u=e;const d=(t-e)/n,f=new x,m=new ge;for(let v=0;v<=n;v++){for(let g=0;g<=i;g++){const p=s+g/i*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let v=0;v<n;v++){const g=v*(i+1);for(let p=0;p<i;p++){const M=p+g,y=M,S=M+i+1,E=M+i+2,w=M+1;r.push(y,S,w),r.push(S,E,w)}}this.setIndex(r),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sn(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ai extends dt{constructor(e=1,t=32,i=16,n=0,s=Math.PI*2,a=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:r},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+r,Math.PI);let c=0;const h=[],u=new x,d=new x,f=[],m=[],v=[],g=[];for(let p=0;p<=i;p++){const M=[],y=p/i;let S=0;p===0&&a===0?S=.5/t:p===i&&l===Math.PI&&(S=-.5/t);for(let E=0;E<=t;E++){const w=E/t;u.x=-e*Math.cos(n+w*s)*Math.sin(a+y*r),u.y=e*Math.cos(a+y*r),u.z=e*Math.sin(n+w*s)*Math.sin(a+y*r),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),g.push(w+S,1-y),M.push(c++)}h.push(M)}for(let p=0;p<i;p++)for(let M=0;M<t;M++){const y=h[p][M+1],S=h[p][M],E=h[p+1][M],w=h[p+1][M+1];(p!==0||a>0)&&f.push(y,S,w),(p!==i-1||l<Math.PI)&&f.push(S,E,w)}this.setIndex(f),this.setAttribute("position",new rt(m,3)),this.setAttribute("normal",new rt(v,3)),this.setAttribute("uv",new rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ai(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class tn extends dt{constructor(e=1,t=.4,i=12,n=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);const a=[],r=[],l=[],c=[],h=new x,u=new x,d=new x;for(let f=0;f<=i;f++)for(let m=0;m<=n;m++){const v=m/n*s,g=f/i*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(v),u.y=(e+t*Math.cos(g))*Math.sin(v),u.z=t*Math.sin(g),r.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/n),c.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=n;m++){const v=(n+1)*f+m-1,g=(n+1)*(f-1)+m-1,p=(n+1)*(f-1)+m,M=(n+1)*f+m;a.push(v,g,M),a.push(g,p,M)}this.setIndex(a),this.setAttribute("position",new rt(r,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class zt extends Ni{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zc,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ed extends Ni{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ou,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Cd extends Ni{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class ah extends vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Rd extends ah{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const ao=new qe,Ll=new x,Il=new x;class Pd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Er,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Ll.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ll),Il.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Il),t.updateMatrixWorld(),ao.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ao),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ao)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Dr extends jc{constructor(e=-1,t=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let s=i-e,a=i+e,r=n+t,l=n-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,r-=h*this.view.offsetY,l=r-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class kd extends Pd{constructor(){super(new Dr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Dd extends ah{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new kd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Ld extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}const Bl=new qe;class Id{constructor(e,t,i=0,n=1/0){this.ray=new Aa(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new wr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Bl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bl),this}intersectObject(e,t=!0,i=[]){return sr(e,this,i,t),i.sort(Fl),i}intersectObjects(e,t=!0,i=[]){for(let n=0,s=e.length;n<s;n++)sr(e[n],this,i,t);return i.sort(Fl),i}}function Fl(o,e){return o.distance-e.distance}function sr(o,e,t,i){let n=!0;if(o.layers.test(e.layers)&&o.raycast(e,t)===!1&&(n=!1),n===!0&&i===!0){const s=o.children;for(let a=0,r=s.length;a<r;a++)sr(s[a],e,t,!0)}}function Ul(o,e,t,i){const n=Bd(i);switch(t){case Ic:return o*e;case Fc:return o*e;case Uc:return o*e*2;case yr:return o*e/n.components*n.byteLength;case Mr:return o*e/n.components*n.byteLength;case Nc:return o*e*2/n.components*n.byteLength;case Sr:return o*e*2/n.components*n.byteLength;case Bc:return o*e*3/n.components*n.byteLength;case Yt:return o*e*4/n.components*n.byteLength;case _r:return o*e*4/n.components*n.byteLength;case ha:case ua:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case da:case fa:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case ko:case Lo:return Math.max(o,16)*Math.max(e,8)/4;case Po:case Do:return Math.max(o,8)*Math.max(e,8)/2;case Io:case Bo:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Fo:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Uo:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case No:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Oo:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case zo:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Vo:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Go:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Ho:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Wo:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case qo:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Xo:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Yo:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Ko:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case jo:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case $o:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case pa:case Zo:case Jo:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Oc:case Qo:return Math.ceil(o/4)*Math.ceil(e/4)*8;case er:case tr:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Bd(o){switch(o){case di:case kc:return{byteLength:1,components:1};case ys:case Dc:case Yn:return{byteLength:2,components:1};case vr:case xr:return{byteLength:2,components:4};case nn:case gr:case ci:return{byteLength:4,components:1};case Lc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:pr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=pr);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function oh(){let o=null,e=!1,t=null,i=null;function n(s,a){t(s,a),i=o.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=o.requestAnimationFrame(n),e=!0)},stop:function(){o.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){o=s}}}function Fd(o){const e=new WeakMap;function t(r,l){const c=r.array,h=r.usage,u=c.byteLength,d=o.createBuffer();o.bindBuffer(l,d),o.bufferData(l,c,h),r.onUploadCallback();let f;if(c instanceof Float32Array)f=o.FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?f=o.HALF_FLOAT:f=o.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=o.SHORT;else if(c instanceof Uint32Array)f=o.UNSIGNED_INT;else if(c instanceof Int32Array)f=o.INT;else if(c instanceof Int8Array)f=o.BYTE;else if(c instanceof Uint8Array)f=o.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:u}}function i(r,l,c){const h=l.array,u=l.updateRanges;if(o.bindBuffer(c,r),u.length===0)o.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){const m=u[d],v=u[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){const v=u[f];o.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(r){return r.isInterleavedBufferAttribute&&(r=r.data),e.get(r)}function s(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=e.get(r);l&&(o.deleteBuffer(l.buffer),e.delete(r))}function a(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const h=e.get(r);(!h||h.version<r.version)&&e.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=e.get(r);if(c===void 0)e.set(r,t(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,r,l),c.version=r.version}}return{get:n,remove:s,update:a}}var Ud=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nd=`#ifdef USE_ALPHAHASH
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
#endif`,Od=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hd=`#ifdef USE_AOMAP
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
#endif`,Wd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qd=`#ifdef USE_BATCHING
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
#endif`,Xd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$d=`#ifdef USE_IRIDESCENCE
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
#endif`,Zd=`#ifdef USE_BUMPMAP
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
#endif`,Jd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ef=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,af=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,of=`#if defined( USE_COLOR_ALPHA )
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
#endif`,rf=`#define PI 3.141592653589793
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
} // validated`,lf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cf=`vec3 transformedNormal = objectNormal;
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
#endif`,hf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,uf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,df=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ff=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pf="gl_FragColor = linearToOutputTexel( gl_FragColor );",mf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gf=`#ifdef USE_ENVMAP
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
#endif`,vf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xf=`#ifdef USE_ENVMAP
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
#endif`,yf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mf=`#ifdef USE_ENVMAP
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
#endif`,Sf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_f=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tf=`#ifdef USE_GRADIENTMAP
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
}`,Af=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ef=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rf=`uniform bool receiveShadow;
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
#endif`,Pf=`#ifdef USE_ENVMAP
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
#endif`,kf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Df=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,If=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bf=`PhysicalMaterial material;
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
#endif`,Ff=`struct PhysicalMaterial {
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
}`,Uf=`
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
#endif`,Nf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Of=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yf=`#if defined( USE_POINTS_UV )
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
#endif`,Kf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$f=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qf=`#ifdef USE_MORPHTARGETS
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
#endif`,ep=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ip=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ap=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,op=`#ifdef USE_NORMALMAP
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
#endif`,rp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,up=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_p=`float getShadowMask() {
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
}`,bp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wp=`#ifdef USE_SKINNING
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
#endif`,Tp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ap=`#ifdef USE_SKINNING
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
#endif`,Ep=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kp=`#ifdef USE_TRANSMISSION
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
#endif`,Dp=`#ifdef USE_TRANSMISSION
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
#endif`,Lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Up=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Np=`uniform sampler2D t2D;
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
}`,Op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hp=`#include <common>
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
}`,Wp=`#if DEPTH_PACKING == 3200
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
}`,qp=`#define DISTANCE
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
}`,Xp=`#define DISTANCE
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
}`,Yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jp=`uniform float scale;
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
}`,$p=`uniform vec3 diffuse;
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
}`,Zp=`#include <common>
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
}`,Jp=`uniform vec3 diffuse;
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
}`,Qp=`#define LAMBERT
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
}`,em=`#define LAMBERT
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
}`,tm=`#define MATCAP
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
}`,im=`#define MATCAP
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
}`,nm=`#define NORMAL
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
}`,sm=`#define NORMAL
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
}`,am=`#define PHONG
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
}`,om=`#define PHONG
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
}`,rm=`#define STANDARD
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
}`,lm=`#define STANDARD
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
}`,cm=`#define TOON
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
}`,hm=`#define TOON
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
}`,um=`uniform float size;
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
}`,dm=`uniform vec3 diffuse;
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
}`,fm=`#include <common>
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
}`,pm=`uniform vec3 color;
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
}`,mm=`uniform float rotation;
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
}`,gm=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:Ud,alphahash_pars_fragment:Nd,alphamap_fragment:Od,alphamap_pars_fragment:zd,alphatest_fragment:Vd,alphatest_pars_fragment:Gd,aomap_fragment:Hd,aomap_pars_fragment:Wd,batching_pars_vertex:qd,batching_vertex:Xd,begin_vertex:Yd,beginnormal_vertex:Kd,bsdfs:jd,iridescence_fragment:$d,bumpmap_pars_fragment:Zd,clipping_planes_fragment:Jd,clipping_planes_pars_fragment:Qd,clipping_planes_pars_vertex:ef,clipping_planes_vertex:tf,color_fragment:nf,color_pars_fragment:sf,color_pars_vertex:af,color_vertex:of,common:rf,cube_uv_reflection_fragment:lf,defaultnormal_vertex:cf,displacementmap_pars_vertex:hf,displacementmap_vertex:uf,emissivemap_fragment:df,emissivemap_pars_fragment:ff,colorspace_fragment:pf,colorspace_pars_fragment:mf,envmap_fragment:gf,envmap_common_pars_fragment:vf,envmap_pars_fragment:xf,envmap_pars_vertex:yf,envmap_physical_pars_fragment:Pf,envmap_vertex:Mf,fog_vertex:Sf,fog_pars_vertex:_f,fog_fragment:bf,fog_pars_fragment:wf,gradientmap_pars_fragment:Tf,lightmap_pars_fragment:Af,lights_lambert_fragment:Ef,lights_lambert_pars_fragment:Cf,lights_pars_begin:Rf,lights_toon_fragment:kf,lights_toon_pars_fragment:Df,lights_phong_fragment:Lf,lights_phong_pars_fragment:If,lights_physical_fragment:Bf,lights_physical_pars_fragment:Ff,lights_fragment_begin:Uf,lights_fragment_maps:Nf,lights_fragment_end:Of,logdepthbuf_fragment:zf,logdepthbuf_pars_fragment:Vf,logdepthbuf_pars_vertex:Gf,logdepthbuf_vertex:Hf,map_fragment:Wf,map_pars_fragment:qf,map_particle_fragment:Xf,map_particle_pars_fragment:Yf,metalnessmap_fragment:Kf,metalnessmap_pars_fragment:jf,morphinstance_vertex:$f,morphcolor_vertex:Zf,morphnormal_vertex:Jf,morphtarget_pars_vertex:Qf,morphtarget_vertex:ep,normal_fragment_begin:tp,normal_fragment_maps:ip,normal_pars_fragment:np,normal_pars_vertex:sp,normal_vertex:ap,normalmap_pars_fragment:op,clearcoat_normal_fragment_begin:rp,clearcoat_normal_fragment_maps:lp,clearcoat_pars_fragment:cp,iridescence_pars_fragment:hp,opaque_fragment:up,packing:dp,premultiplied_alpha_fragment:fp,project_vertex:pp,dithering_fragment:mp,dithering_pars_fragment:gp,roughnessmap_fragment:vp,roughnessmap_pars_fragment:xp,shadowmap_pars_fragment:yp,shadowmap_pars_vertex:Mp,shadowmap_vertex:Sp,shadowmask_pars_fragment:_p,skinbase_vertex:bp,skinning_pars_vertex:wp,skinning_vertex:Tp,skinnormal_vertex:Ap,specularmap_fragment:Ep,specularmap_pars_fragment:Cp,tonemapping_fragment:Rp,tonemapping_pars_fragment:Pp,transmission_fragment:kp,transmission_pars_fragment:Dp,uv_pars_fragment:Lp,uv_pars_vertex:Ip,uv_vertex:Bp,worldpos_vertex:Fp,background_vert:Up,background_frag:Np,backgroundCube_vert:Op,backgroundCube_frag:zp,cube_vert:Vp,cube_frag:Gp,depth_vert:Hp,depth_frag:Wp,distanceRGBA_vert:qp,distanceRGBA_frag:Xp,equirect_vert:Yp,equirect_frag:Kp,linedashed_vert:jp,linedashed_frag:$p,meshbasic_vert:Zp,meshbasic_frag:Jp,meshlambert_vert:Qp,meshlambert_frag:em,meshmatcap_vert:tm,meshmatcap_frag:im,meshnormal_vert:nm,meshnormal_frag:sm,meshphong_vert:am,meshphong_frag:om,meshphysical_vert:rm,meshphysical_frag:lm,meshtoon_vert:cm,meshtoon_frag:hm,points_vert:um,points_frag:dm,shadow_vert:fm,shadow_frag:pm,sprite_vert:mm,sprite_frag:gm},ve={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},li={basic:{uniforms:Ft([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:Ft([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new xe(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:Ft([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:Ft([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:Ft([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new xe(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:Ft([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:Ft([ve.points,ve.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:Ft([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:Ft([ve.common,ve.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:Ft([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:Ft([ve.sprite,ve.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:Ft([ve.common,ve.displacementmap,{referencePosition:{value:new x},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:Ft([ve.lights,ve.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};li.physical={uniforms:Ft([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};const ta={r:0,b:0,g:0},qi=new bt,vm=new qe;function xm(o,e,t,i,n,s,a){const r=new xe(0);let l=s===!0?0:1,c,h,u=null,d=0,f=null;function m(y){let S=y.isScene===!0?y.background:null;return S&&S.isTexture&&(S=(y.backgroundBlurriness>0?t:e).get(S)),S}function v(y){let S=!1;const E=m(y);E===null?p(r,l):E&&E.isColor&&(p(E,1),S=!0);const w=o.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(o.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function g(y,S){const E=m(S);E&&(E.isCubeTexture||E.mapping===Ta)?(h===void 0&&(h=new ee(new wt(1,1,1),new He({name:"BackgroundCubeMaterial",uniforms:Hn(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:Ut,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),qi.copy(S.backgroundRotation),qi.x*=-1,qi.y*=-1,qi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(vm.makeRotationFromEuler(qi)),h.material.toneMapped=et.getTransfer(E.colorSpace)!==ot,(u!==E||d!==E.version||f!==o.toneMapping)&&(h.material.needsUpdate=!0,u=E,d=E.version,f=o.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new ee(new pt(2,2),new He({name:"BackgroundMaterial",uniforms:Hn(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=et.getTransfer(E.colorSpace)!==ot,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||f!==o.toneMapping)&&(c.material.needsUpdate=!0,u=E,d=E.version,f=o.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,S){y.getRGB(ta,Kc(o)),i.buffers.color.setClear(ta.r,ta.g,ta.b,S,a)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return r},setClearColor:function(y,S=1){r.set(y),l=S,p(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(r,l)},render:v,addToRenderList:g,dispose:M}}function ym(o,e){const t=o.getParameter(o.MAX_VERTEX_ATTRIBS),i={},n=d(null);let s=n,a=!1;function r(_,k,B,I,O){let X=!1;const Y=u(I,B,k);s!==Y&&(s=Y,c(s.object)),X=f(_,I,B,O),X&&m(_,I,B,O),O!==null&&e.update(O,o.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,S(_,k,B,I),O!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return o.createVertexArray()}function c(_){return o.bindVertexArray(_)}function h(_){return o.deleteVertexArray(_)}function u(_,k,B){const I=B.wireframe===!0;let O=i[_.id];O===void 0&&(O={},i[_.id]=O);let X=O[k.id];X===void 0&&(X={},O[k.id]=X);let Y=X[I];return Y===void 0&&(Y=d(l()),X[I]=Y),Y}function d(_){const k=[],B=[],I=[];for(let O=0;O<t;O++)k[O]=0,B[O]=0,I[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:B,attributeDivisors:I,object:_,attributes:{},index:null}}function f(_,k,B,I){const O=s.attributes,X=k.attributes;let Y=0;const j=B.getAttributes();for(const W in j)if(j[W].location>=0){const pe=O[W];let be=X[W];if(be===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(be=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(be=_.instanceColor)),pe===void 0||pe.attribute!==be||be&&pe.data!==be.data)return!0;Y++}return s.attributesNum!==Y||s.index!==I}function m(_,k,B,I){const O={},X=k.attributes;let Y=0;const j=B.getAttributes();for(const W in j)if(j[W].location>=0){let pe=X[W];pe===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(pe=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(pe=_.instanceColor));const be={};be.attribute=pe,pe&&pe.data&&(be.data=pe.data),O[W]=be,Y++}s.attributes=O,s.attributesNum=Y,s.index=I}function v(){const _=s.newAttributes;for(let k=0,B=_.length;k<B;k++)_[k]=0}function g(_){p(_,0)}function p(_,k){const B=s.newAttributes,I=s.enabledAttributes,O=s.attributeDivisors;B[_]=1,I[_]===0&&(o.enableVertexAttribArray(_),I[_]=1),O[_]!==k&&(o.vertexAttribDivisor(_,k),O[_]=k)}function M(){const _=s.newAttributes,k=s.enabledAttributes;for(let B=0,I=k.length;B<I;B++)k[B]!==_[B]&&(o.disableVertexAttribArray(B),k[B]=0)}function y(_,k,B,I,O,X,Y){Y===!0?o.vertexAttribIPointer(_,k,B,O,X):o.vertexAttribPointer(_,k,B,I,O,X)}function S(_,k,B,I){v();const O=I.attributes,X=B.getAttributes(),Y=k.defaultAttributeValues;for(const j in X){const W=X[j];if(W.location>=0){let le=O[j];if(le===void 0&&(j==="instanceMatrix"&&_.instanceMatrix&&(le=_.instanceMatrix),j==="instanceColor"&&_.instanceColor&&(le=_.instanceColor)),le!==void 0){const pe=le.normalized,be=le.itemSize,Le=e.get(le);if(Le===void 0)continue;const We=Le.buffer,$=Le.type,se=Le.bytesPerElement,Se=$===o.INT||$===o.UNSIGNED_INT||le.gpuType===gr;if(le.isInterleavedBufferAttribute){const ce=le.data,de=ce.stride,we=le.offset;if(ce.isInstancedInterleavedBuffer){for(let Ne=0;Ne<W.locationSize;Ne++)p(W.location+Ne,ce.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Ne=0;Ne<W.locationSize;Ne++)g(W.location+Ne);o.bindBuffer(o.ARRAY_BUFFER,We);for(let Ne=0;Ne<W.locationSize;Ne++)y(W.location+Ne,be/W.locationSize,$,pe,de*se,(we+be/W.locationSize*Ne)*se,Se)}else{if(le.isInstancedBufferAttribute){for(let ce=0;ce<W.locationSize;ce++)p(W.location+ce,le.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let ce=0;ce<W.locationSize;ce++)g(W.location+ce);o.bindBuffer(o.ARRAY_BUFFER,We);for(let ce=0;ce<W.locationSize;ce++)y(W.location+ce,be/W.locationSize,$,pe,be*se,be/W.locationSize*ce*se,Se)}}else if(Y!==void 0){const pe=Y[j];if(pe!==void 0)switch(pe.length){case 2:o.vertexAttrib2fv(W.location,pe);break;case 3:o.vertexAttrib3fv(W.location,pe);break;case 4:o.vertexAttrib4fv(W.location,pe);break;default:o.vertexAttrib1fv(W.location,pe)}}}}M()}function E(){R();for(const _ in i){const k=i[_];for(const B in k){const I=k[B];for(const O in I)h(I[O].object),delete I[O];delete k[B]}delete i[_]}}function w(_){if(i[_.id]===void 0)return;const k=i[_.id];for(const B in k){const I=k[B];for(const O in I)h(I[O].object),delete I[O];delete k[B]}delete i[_.id]}function C(_){for(const k in i){const B=i[k];if(B[_.id]===void 0)continue;const I=B[_.id];for(const O in I)h(I[O].object),delete I[O];delete B[_.id]}}function R(){b(),a=!0,s!==n&&(s=n,c(s.object))}function b(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:r,reset:R,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:g,disableUnusedAttributes:M}}function Mm(o,e,t){let i;function n(c){i=c}function s(c,h){o.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,u){u!==0&&(o.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function r(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,i,1)}function l(c,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let m=0;for(let v=0;v<u;v++)m+=h[v]*d[v];t.update(m,i,1)}}this.setMode=n,this.render=s,this.renderInstances=a,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function Sm(o,e,t,i){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");n=o.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(C){return!(C!==Yt&&i.convert(C)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(C){const R=C===Yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==di&&i.convert(C)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==ci&&!R)}function l(C){if(C==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),m=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=o.getParameter(o.MAX_TEXTURE_SIZE),g=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),p=o.getParameter(o.MAX_VERTEX_ATTRIBS),M=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),y=o.getParameter(o.MAX_VARYING_VECTORS),S=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,w=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:S,vertexTextures:E,maxSamples:w}}function _m(o){const e=this;let t=null,i=0,n=!1,s=!1;const a=new Yi,r=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,p=o.get(u);if(!n||m===null||m.length===0||s&&!g)s?h(null):c();else{const M=s?0:i,y=M*4;let S=p.clippingState||null;l.value=S,S=h(m,d,y,f);for(let E=0;E!==y;++E)S[E]=t[E];p.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,m){const v=u!==null?u.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const p=f+v*4,M=d.matrixWorldInverse;r.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,S=f;y!==v;++y,S+=4)a.copy(u[y]).applyMatrix4(M,r),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function bm(o){let e=new WeakMap;function t(a,r){return r===Eo?a.mapping=Nn:r===Co&&(a.mapping=On),a}function i(a){if(a&&a.isTexture){const r=a.mapping;if(r===Eo||r===Co)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new nd(l.height);return c.fromEquirectangularTexture(o,a),e.set(a,c),a.addEventListener("dispose",n),t(c.texture,a.mapping)}else return null}}return a}function n(a){const r=a.target;r.removeEventListener("dispose",n);const l=e.get(r);l!==void 0&&(e.delete(r),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const kn=4,Nl=[.125,.215,.35,.446,.526,.582],Zi=20,oo=new Dr,Ol=new xe;let ro=null,lo=0,co=0,ho=!1;const Ki=(1+Math.sqrt(5))/2,Tn=1/Ki,zl=[new x(-Ki,Tn,0),new x(Ki,Tn,0),new x(-Tn,0,Ki),new x(Tn,0,Ki),new x(0,Ki,-Tn),new x(0,Ki,Tn),new x(-1,1,-1),new x(1,1,-1),new x(-1,1,1),new x(1,1,1)];class Vl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100){ro=this._renderer.getRenderTarget(),lo=this._renderer.getActiveCubeFace(),co=this._renderer.getActiveMipmapLevel(),ho=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,n,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ro,lo,co),this._renderer.xr.enabled=ho,e.scissorTest=!1,ia(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Nn||e.mapping===On?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ro=this._renderer.getRenderTarget(),lo=this._renderer.getActiveCubeFace(),co=this._renderer.getActiveMipmapLevel(),ho=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Vt,minFilter:Vt,generateMipmaps:!1,type:Yn,format:Yt,colorSpace:Gn,depthBuffer:!1},n=Gl(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gl(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wm(s)),this._blurMaterial=Tm(s,e,t)}return n}_compileMaterial(e){const t=new ee(this._lodPlanes[0],e);this._renderer.compile(t,oo)}_sceneToCubeUV(e,t,i,n){const r=new Qt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Ol),h.toneMapping=Ui,h.autoClear=!1;const f=new Ye({name:"PMREM.Background",side:Ut,depthWrite:!1,depthTest:!1}),m=new ee(new wt,f);let v=!1;const g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,v=!0):(f.color.copy(Ol),v=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(r.up.set(0,l[p],0),r.lookAt(c[p],0,0)):M===1?(r.up.set(0,0,l[p]),r.lookAt(0,c[p],0)):(r.up.set(0,l[p],0),r.lookAt(0,0,c[p]));const y=this._cubeSize;ia(n,M*y,p>2?y:0,y,y),h.setRenderTarget(n),v&&h.render(m,r),h.render(e,r)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){const i=this._renderer,n=e.mapping===Nn||e.mapping===On;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hl());const s=n?this._cubemapMaterial:this._equirectMaterial,a=new ee(this._lodPlanes[0],s),r=s.uniforms;r.envMap.value=e;const l=this._cubeSize;ia(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,oo)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const n=this._lodPlanes.length;for(let s=1;s<n;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),r=zl[(n-s-1)%zl.length];this._blur(e,s-1,s,a,r)}t.autoClear=i}_blur(e,t,i,n,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,n,"latitudinal",s),this._halfBlur(a,e,i,i,n,"longitudinal",s)}_halfBlur(e,t,i,n,s,a,r){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ee(this._lodPlanes[n],c),d=c.uniforms,f=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Zi-1),v=s/m,g=isFinite(s)?1+Math.floor(h*v):Zi;g>Zi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Zi}`);const p=[];let M=0;for(let C=0;C<Zi;++C){const R=C/v,b=Math.exp(-R*R/2);p.push(b),C===0?M+=b:C<g&&(M+=2*b)}for(let C=0;C<p.length;C++)p[C]=p[C]/M;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",r&&(d.poleAxis.value=r);const{_lodMax:y}=this;d.dTheta.value=m,d.mipInt.value=y-i;const S=this._sizeLods[n],E=3*S*(n>y-kn?n-y+kn:0),w=4*(this._cubeSize-S);ia(t,E,w,3*S,2*S),l.setRenderTarget(t),l.render(u,oo)}}function wm(o){const e=[],t=[],i=[];let n=o;const s=o-kn+1+Nl.length;for(let a=0;a<s;a++){const r=Math.pow(2,n);t.push(r);let l=1/r;a>o-kn?l=Nl[a-o+kn-1]:a===0&&(l=0),i.push(l);const c=1/(r-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,v=3,g=2,p=1,M=new Float32Array(v*m*f),y=new Float32Array(g*m*f),S=new Float32Array(p*m*f);for(let w=0;w<f;w++){const C=w%3*2/3-1,R=w>2?0:-1,b=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];M.set(b,v*m*w),y.set(d,g*m*w);const _=[w,w,w,w,w,w];S.set(_,p*m*w)}const E=new dt;E.setAttribute("position",new Rt(M,v)),E.setAttribute("uv",new Rt(y,g)),E.setAttribute("faceIndex",new Rt(S,p)),e.push(E),n>kn&&n--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Gl(o,e,t){const i=new hi(o,e,t);return i.texture.mapping=Ta,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ia(o,e,t,i,n){o.viewport.set(e,t,i,n),o.scissor.set(e,t,i,n)}function Tm(o,e,t){const i=new Float32Array(Zi),n=new x(0,1,0);return new He({name:"SphericalGaussianBlur",defines:{n:Zi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Lr(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Hl(){return new He({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lr(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Wl(){return new He({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Lr(){return`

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
	`}function Am(o){let e=new WeakMap,t=null;function i(r){if(r&&r.isTexture){const l=r.mapping,c=l===Eo||l===Co,h=l===Nn||l===On;if(c||h){let u=e.get(r);const d=u!==void 0?u.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==d)return t===null&&(t=new Vl(o)),u=c?t.fromEquirectangular(r,u):t.fromCubemap(r,u),u.texture.pmremVersion=r.pmremVersion,e.set(r,u),u.texture;if(u!==void 0)return u.texture;{const f=r.image;return c&&f&&f.height>0||h&&f&&n(f)?(t===null&&(t=new Vl(o)),u=c?t.fromEquirectangular(r):t.fromCubemap(r),u.texture.pmremVersion=r.pmremVersion,e.set(r,u),r.addEventListener("dispose",s),u.texture):null}}}return r}function n(r){let l=0;const c=6;for(let h=0;h<c;h++)r[h]!==void 0&&l++;return l===c}function s(r){const l=r.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Em(o){const e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=o.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const n=t(i);return n===null&&Rn("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Cm(o,e,t,i){const n={},s=new WeakMap;function a(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete n[d.id];const f=s.get(d);f&&(e.remove(f),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function r(u,d){return n[d.id]===!0||(d.addEventListener("dispose",a),n[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)e.update(d[f],o.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,m=u.attributes.position;let v=0;if(f!==null){const M=f.array;v=f.version;for(let y=0,S=M.length;y<S;y+=3){const E=M[y+0],w=M[y+1],C=M[y+2];d.push(E,w,w,C,C,E)}}else if(m!==void 0){const M=m.array;v=m.version;for(let y=0,S=M.length/3-1;y<S;y+=3){const E=y+0,w=y+1,C=y+2;d.push(E,w,w,C,C,E)}}else return;const g=new(Gc(d)?Yc:Xc)(d,1);g.version=v;const p=s.get(u);p&&e.remove(p),s.set(u,g)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:r,update:l,getWireframeAttribute:h}}function Rm(o,e,t){let i;function n(d){i=d}let s,a;function r(d){s=d.type,a=d.bytesPerElement}function l(d,f){o.drawElements(i,f,s,d*a),t.update(f,i,1)}function c(d,f,m){m!==0&&(o.drawElementsInstanced(i,f,s,d*a,m),t.update(f,i,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,i,1)}function u(d,f,m,v){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,s,d,0,v,0,m);let p=0;for(let M=0;M<m;M++)p+=f[M]*v[M];t.update(p,i,1)}}this.setMode=n,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Pm(o){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,r){switch(t.calls++,a){case o.TRIANGLES:t.triangles+=r*(s/3);break;case o.LINES:t.lines+=r*(s/2);break;case o.LINE_STRIP:t.lines+=r*(s-1);break;case o.LINE_LOOP:t.lines+=r*s;break;case o.POINTS:t.points+=r*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function km(o,e,t){const i=new WeakMap,n=new yt;function s(a,r,l){const c=a.morphTargetInfluences,h=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(r);if(d===void 0||d.count!==u){let _=function(){R.dispose(),i.delete(r),r.removeEventListener("dispose",_)};var f=_;d!==void 0&&d.texture.dispose();const m=r.morphAttributes.position!==void 0,v=r.morphAttributes.normal!==void 0,g=r.morphAttributes.color!==void 0,p=r.morphAttributes.position||[],M=r.morphAttributes.normal||[],y=r.morphAttributes.color||[];let S=0;m===!0&&(S=1),v===!0&&(S=2),g===!0&&(S=3);let E=r.attributes.position.count*S,w=1;E>e.maxTextureSize&&(w=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const C=new Float32Array(E*w*4*u),R=new Wc(C,E,w,u);R.type=ci,R.needsUpdate=!0;const b=S*4;for(let k=0;k<u;k++){const B=p[k],I=M[k],O=y[k],X=E*w*4*k;for(let Y=0;Y<B.count;Y++){const j=Y*b;m===!0&&(n.fromBufferAttribute(B,Y),C[X+j+0]=n.x,C[X+j+1]=n.y,C[X+j+2]=n.z,C[X+j+3]=0),v===!0&&(n.fromBufferAttribute(I,Y),C[X+j+4]=n.x,C[X+j+5]=n.y,C[X+j+6]=n.z,C[X+j+7]=0),g===!0&&(n.fromBufferAttribute(O,Y),C[X+j+8]=n.x,C[X+j+9]=n.y,C[X+j+10]=n.z,C[X+j+11]=O.itemSize===4?n.w:1)}}d={count:u,texture:R,size:new ge(E,w)},i.set(r,d),r.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(o,"morphTexture",a.morphTexture,t);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const v=r.morphTargetsRelative?1:1-m;l.getUniforms().setValue(o,"morphTargetBaseInfluence",v),l.getUniforms().setValue(o,"morphTargetInfluences",c)}l.getUniforms().setValue(o,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(o,"morphTargetsTextureSize",d.size)}return{update:s}}function Dm(o,e,t,i){let n=new WeakMap;function s(l){const c=i.render.frame,h=l.geometry,u=e.get(l,h);if(n.get(u)!==c&&(e.update(u),n.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),n.get(l)!==c&&(t.update(l.instanceMatrix,o.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,o.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;n.get(d)!==c&&(d.update(),n.set(d,c))}return u}function a(){n=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}const rh=new Lt,ql=new eh(1,1),lh=new Wc,ch=new Vu,hh=new $c,Xl=[],Yl=[],Kl=new Float32Array(16),jl=new Float32Array(9),$l=new Float32Array(4);function jn(o,e,t){const i=o[0];if(i<=0||i>0)return o;const n=e*t;let s=Xl[n];if(s===void 0&&(s=new Float32Array(n),Xl[n]=s),e!==0){i.toArray(s,0);for(let a=1,r=0;a!==e;++a)r+=t,o[a].toArray(s,r)}return s}function Tt(o,e){if(o.length!==e.length)return!1;for(let t=0,i=o.length;t<i;t++)if(o[t]!==e[t])return!1;return!0}function At(o,e){for(let t=0,i=e.length;t<i;t++)o[t]=e[t]}function Ra(o,e){let t=Yl[e];t===void 0&&(t=new Int32Array(e),Yl[e]=t);for(let i=0;i!==e;++i)t[i]=o.allocateTextureUnit();return t}function Lm(o,e){const t=this.cache;t[0]!==e&&(o.uniform1f(this.addr,e),t[0]=e)}function Im(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;o.uniform2fv(this.addr,e),At(t,e)}}function Bm(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tt(t,e))return;o.uniform3fv(this.addr,e),At(t,e)}}function Fm(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;o.uniform4fv(this.addr,e),At(t,e)}}function Um(o,e){const t=this.cache,i=e.elements;if(i===void 0){if(Tt(t,e))return;o.uniformMatrix2fv(this.addr,!1,e),At(t,e)}else{if(Tt(t,i))return;$l.set(i),o.uniformMatrix2fv(this.addr,!1,$l),At(t,i)}}function Nm(o,e){const t=this.cache,i=e.elements;if(i===void 0){if(Tt(t,e))return;o.uniformMatrix3fv(this.addr,!1,e),At(t,e)}else{if(Tt(t,i))return;jl.set(i),o.uniformMatrix3fv(this.addr,!1,jl),At(t,i)}}function Om(o,e){const t=this.cache,i=e.elements;if(i===void 0){if(Tt(t,e))return;o.uniformMatrix4fv(this.addr,!1,e),At(t,e)}else{if(Tt(t,i))return;Kl.set(i),o.uniformMatrix4fv(this.addr,!1,Kl),At(t,i)}}function zm(o,e){const t=this.cache;t[0]!==e&&(o.uniform1i(this.addr,e),t[0]=e)}function Vm(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;o.uniform2iv(this.addr,e),At(t,e)}}function Gm(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;o.uniform3iv(this.addr,e),At(t,e)}}function Hm(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;o.uniform4iv(this.addr,e),At(t,e)}}function Wm(o,e){const t=this.cache;t[0]!==e&&(o.uniform1ui(this.addr,e),t[0]=e)}function qm(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;o.uniform2uiv(this.addr,e),At(t,e)}}function Xm(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;o.uniform3uiv(this.addr,e),At(t,e)}}function Ym(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;o.uniform4uiv(this.addr,e),At(t,e)}}function Km(o,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(o.uniform1i(this.addr,n),i[0]=n);let s;this.type===o.SAMPLER_2D_SHADOW?(ql.compareFunction=Vc,s=ql):s=rh,t.setTexture2D(e||s,n)}function jm(o,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(o.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||ch,n)}function $m(o,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(o.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||hh,n)}function Zm(o,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(o.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||lh,n)}function Jm(o){switch(o){case 5126:return Lm;case 35664:return Im;case 35665:return Bm;case 35666:return Fm;case 35674:return Um;case 35675:return Nm;case 35676:return Om;case 5124:case 35670:return zm;case 35667:case 35671:return Vm;case 35668:case 35672:return Gm;case 35669:case 35673:return Hm;case 5125:return Wm;case 36294:return qm;case 36295:return Xm;case 36296:return Ym;case 35678:case 36198:case 36298:case 36306:case 35682:return Km;case 35679:case 36299:case 36307:return jm;case 35680:case 36300:case 36308:case 36293:return $m;case 36289:case 36303:case 36311:case 36292:return Zm}}function Qm(o,e){o.uniform1fv(this.addr,e)}function e0(o,e){const t=jn(e,this.size,2);o.uniform2fv(this.addr,t)}function t0(o,e){const t=jn(e,this.size,3);o.uniform3fv(this.addr,t)}function i0(o,e){const t=jn(e,this.size,4);o.uniform4fv(this.addr,t)}function n0(o,e){const t=jn(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,t)}function s0(o,e){const t=jn(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,t)}function a0(o,e){const t=jn(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,t)}function o0(o,e){o.uniform1iv(this.addr,e)}function r0(o,e){o.uniform2iv(this.addr,e)}function l0(o,e){o.uniform3iv(this.addr,e)}function c0(o,e){o.uniform4iv(this.addr,e)}function h0(o,e){o.uniform1uiv(this.addr,e)}function u0(o,e){o.uniform2uiv(this.addr,e)}function d0(o,e){o.uniform3uiv(this.addr,e)}function f0(o,e){o.uniform4uiv(this.addr,e)}function p0(o,e,t){const i=this.cache,n=e.length,s=Ra(t,n);Tt(i,s)||(o.uniform1iv(this.addr,s),At(i,s));for(let a=0;a!==n;++a)t.setTexture2D(e[a]||rh,s[a])}function m0(o,e,t){const i=this.cache,n=e.length,s=Ra(t,n);Tt(i,s)||(o.uniform1iv(this.addr,s),At(i,s));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||ch,s[a])}function g0(o,e,t){const i=this.cache,n=e.length,s=Ra(t,n);Tt(i,s)||(o.uniform1iv(this.addr,s),At(i,s));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||hh,s[a])}function v0(o,e,t){const i=this.cache,n=e.length,s=Ra(t,n);Tt(i,s)||(o.uniform1iv(this.addr,s),At(i,s));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||lh,s[a])}function x0(o){switch(o){case 5126:return Qm;case 35664:return e0;case 35665:return t0;case 35666:return i0;case 35674:return n0;case 35675:return s0;case 35676:return a0;case 5124:case 35670:return o0;case 35667:case 35671:return r0;case 35668:case 35672:return l0;case 35669:case 35673:return c0;case 5125:return h0;case 36294:return u0;case 36295:return d0;case 36296:return f0;case 35678:case 36198:case 36298:case 36306:case 35682:return p0;case 35679:case 36299:case 36307:return m0;case 35680:case 36300:case 36308:case 36293:return g0;case 36289:case 36303:case 36311:case 36292:return v0}}class y0{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Jm(t.type)}}class M0{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=x0(t.type)}}class S0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const n=this.seq;for(let s=0,a=n.length;s!==a;++s){const r=n[s];r.setValue(e,t[r.id],i)}}}const uo=/(\w+)(\])?(\[|\.)?/g;function Zl(o,e){o.seq.push(e),o.map[e.id]=e}function _0(o,e,t){const i=o.name,n=i.length;for(uo.lastIndex=0;;){const s=uo.exec(i),a=uo.lastIndex;let r=s[1];const l=s[2]==="]",c=s[3];if(l&&(r=r|0),c===void 0||c==="["&&a+2===n){Zl(t,c===void 0?new y0(r,o,e):new M0(r,o,e));break}else{let u=t.map[r];u===void 0&&(u=new S0(r),Zl(t,u)),t=u}}}class ma{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const s=e.getActiveUniform(t,n),a=e.getUniformLocation(t,s.name);_0(s,a,this)}}setValue(e,t,i,n){const s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){const n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,a=t.length;s!==a;++s){const r=t[s],l=i[r.id];l.needsUpdate!==!1&&r.setValue(e,l.value,n)}}static seqWithValue(e,t){const i=[];for(let n=0,s=e.length;n!==s;++n){const a=e[n];a.id in t&&i.push(a)}return i}}function Jl(o,e,t){const i=o.createShader(e);return o.shaderSource(i,t),o.compileShader(i),i}const b0=37297;let w0=0;function T0(o,e){const t=o.split(`
`),i=[],n=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=n;a<s;a++){const r=a+1;i.push(`${r===e?">":" "} ${r}: ${t[a]}`)}return i.join(`
`)}const Ql=new Ge;function A0(o){et._getMatrix(Ql,et.workingColorSpace,o);const e=`mat3( ${Ql.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(o)){case xa:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function ec(o,e,t){const i=o.getShaderParameter(e,o.COMPILE_STATUS),n=o.getShaderInfoLog(e).trim();if(i&&n==="")return"";const s=/ERROR: 0:(\d+)/.exec(n);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+n+`

`+T0(o.getShaderSource(e),a)}else return n}function E0(o,e){const t=A0(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function C0(o,e){let t;switch(e){case Jh:t="Linear";break;case Qh:t="Reinhard";break;case eu:t="Cineon";break;case tu:t="ACESFilmic";break;case nu:t="AgX";break;case su:t="Neutral";break;case iu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+o+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const na=new x;function R0(){et.getLuminanceCoefficients(na);const o=na.x.toFixed(4),e=na.y.toFixed(4),t=na.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function P0(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hs).join(`
`)}function k0(o){const e=[];for(const t in o){const i=o[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function D0(o,e){const t={},i=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const s=o.getActiveAttrib(e,n),a=s.name;let r=1;s.type===o.FLOAT_MAT2&&(r=2),s.type===o.FLOAT_MAT3&&(r=3),s.type===o.FLOAT_MAT4&&(r=4),t[a]={type:s.type,location:o.getAttribLocation(e,a),locationSize:r}}return t}function hs(o){return o!==""}function tc(o,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ic(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const L0=/^[ \t]*#include +<([\w\d./]+)>/gm;function ar(o){return o.replace(L0,B0)}const I0=new Map;function B0(o,e){let t=Xe[e];if(t===void 0){const i=I0.get(e);if(i!==void 0)t=Xe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ar(t)}const F0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nc(o){return o.replace(F0,U0)}function U0(o,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function sc(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}function N0(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===mr?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===Cc?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===bi&&(e="SHADOWMAP_TYPE_VSM"),e}function O0(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case Nn:case On:e="ENVMAP_TYPE_CUBE";break;case Ta:e="ENVMAP_TYPE_CUBE_UV";break}return e}function z0(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case On:e="ENVMAP_MODE_REFRACTION";break}return e}function V0(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Rc:e="ENVMAP_BLENDING_MULTIPLY";break;case $h:e="ENVMAP_BLENDING_MIX";break;case Zh:e="ENVMAP_BLENDING_ADD";break}return e}function G0(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function H0(o,e,t,i){const n=o.getContext(),s=t.defines;let a=t.vertexShader,r=t.fragmentShader;const l=N0(t),c=O0(t),h=z0(t),u=V0(t),d=G0(t),f=P0(t),m=k0(s),v=n.createProgram();let g,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(hs).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(hs).join(`
`),p.length>0&&(p+=`
`)):(g=[sc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hs).join(`
`),p=[sc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ui?"#define TONE_MAPPING":"",t.toneMapping!==Ui?Xe.tonemapping_pars_fragment:"",t.toneMapping!==Ui?C0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,E0("linearToOutputTexel",t.outputColorSpace),R0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(hs).join(`
`)),a=ar(a),a=tc(a,t),a=ic(a,t),r=ar(r),r=tc(r,t),r=ic(r,t),a=nc(a),r=nc(r),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===tl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=M+g+a,S=M+p+r,E=Jl(n,n.VERTEX_SHADER,y),w=Jl(n,n.FRAGMENT_SHADER,S);n.attachShader(v,E),n.attachShader(v,w),t.index0AttributeName!==void 0?n.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function C(k){if(o.debug.checkShaderErrors){const B=n.getProgramInfoLog(v).trim(),I=n.getShaderInfoLog(E).trim(),O=n.getShaderInfoLog(w).trim();let X=!0,Y=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(X=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(n,v,E,w);else{const j=ec(n,E,"vertex"),W=ec(n,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+B+`
`+j+`
`+W)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(I===""||O==="")&&(Y=!1);Y&&(k.diagnostics={runnable:X,programLog:B,vertexShader:{log:I,prefix:g},fragmentShader:{log:O,prefix:p}})}n.deleteShader(E),n.deleteShader(w),R=new ma(n,v),b=D0(n,v)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=n.getProgramParameter(v,b0)),_},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=w0++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=w,this}let W0=0;class q0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new X0(e),t.set(e,i)),i}}class X0{constructor(e){this.id=W0++,this.code=e,this.usedTimes=0}}function Y0(o,e,t,i,n,s,a){const r=new wr,l=new q0,c=new Set,h=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures;let f=n.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,_,k,B,I){const O=B.fog,X=I.geometry,Y=b.isMeshStandardMaterial?B.environment:null,j=(b.isMeshStandardMaterial?t:e).get(b.envMap||Y),W=j&&j.mapping===Ta?j.image.height:null,le=m[b.type];b.precision!==null&&(f=n.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const pe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,be=pe!==void 0?pe.length:0;let Le=0;X.morphAttributes.position!==void 0&&(Le=1),X.morphAttributes.normal!==void 0&&(Le=2),X.morphAttributes.color!==void 0&&(Le=3);let We,$,se,Se;if(le){const tt=li[le];We=tt.vertexShader,$=tt.fragmentShader}else We=b.vertexShader,$=b.fragmentShader,l.update(b),se=l.getVertexShaderID(b),Se=l.getFragmentShaderID(b);const ce=o.getRenderTarget(),de=o.state.buffers.depth.getReversed(),we=I.isInstancedMesh===!0,Ne=I.isBatchedMesh===!0,lt=!!b.map,je=!!b.matcap,st=!!j,D=!!b.aoMap,mt=!!b.lightMap,$e=!!b.bumpMap,Ze=!!b.normalMap,ke=!!b.displacementMap,ct=!!b.emissiveMap,De=!!b.metalnessMap,P=!!b.roughnessMap,T=b.anisotropy>0,V=b.clearcoat>0,Q=b.dispersion>0,te=b.iridescence>0,J=b.sheen>0,Pe=b.transmission>0,ye=T&&!!b.anisotropyMap,_e=V&&!!b.clearcoatMap,K=V&&!!b.clearcoatNormalMap,U=V&&!!b.clearcoatRoughnessMap,ne=te&&!!b.iridescenceMap,ae=te&&!!b.iridescenceThicknessMap,ue=J&&!!b.sheenColorMap,ie=J&&!!b.sheenRoughnessMap,Ce=!!b.specularMap,Re=!!b.specularColorMap,Ee=!!b.specularIntensityMap,L=Pe&&!!b.transmissionMap,oe=Pe&&!!b.thicknessMap,H=!!b.gradientMap,Z=!!b.alphaMap,fe=b.alphaTest>0,me=!!b.alphaHash,Oe=!!b.extensions;let ut=Ui;b.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(ut=o.toneMapping);const Mt={shaderID:le,shaderType:b.type,shaderName:b.name,vertexShader:We,fragmentShader:$,defines:b.defines,customVertexShaderID:se,customFragmentShaderID:Se,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Ne,batchingColor:Ne&&I._colorsTexture!==null,instancing:we,instancingColor:we&&I.instanceColor!==null,instancingMorph:we&&I.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ce===null?o.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Gn,alphaToCoverage:!!b.alphaToCoverage,map:lt,matcap:je,envMap:st,envMapMode:st&&j.mapping,envMapCubeUVHeight:W,aoMap:D,lightMap:mt,bumpMap:$e,normalMap:Ze,displacementMap:d&&ke,emissiveMap:ct,normalMapObjectSpace:Ze&&b.normalMapType===lu,normalMapTangentSpace:Ze&&b.normalMapType===zc,metalnessMap:De,roughnessMap:P,anisotropy:T,anisotropyMap:ye,clearcoat:V,clearcoatMap:_e,clearcoatNormalMap:K,clearcoatRoughnessMap:U,dispersion:Q,iridescence:te,iridescenceMap:ne,iridescenceThicknessMap:ae,sheen:J,sheenColorMap:ue,sheenRoughnessMap:ie,specularMap:Ce,specularColorMap:Re,specularIntensityMap:Ee,transmission:Pe,transmissionMap:L,thicknessMap:oe,gradientMap:H,opaque:b.transparent===!1&&b.blending===ei&&b.alphaToCoverage===!1,alphaMap:Z,alphaTest:fe,alphaHash:me,combine:b.combine,mapUv:lt&&v(b.map.channel),aoMapUv:D&&v(b.aoMap.channel),lightMapUv:mt&&v(b.lightMap.channel),bumpMapUv:$e&&v(b.bumpMap.channel),normalMapUv:Ze&&v(b.normalMap.channel),displacementMapUv:ke&&v(b.displacementMap.channel),emissiveMapUv:ct&&v(b.emissiveMap.channel),metalnessMapUv:De&&v(b.metalnessMap.channel),roughnessMapUv:P&&v(b.roughnessMap.channel),anisotropyMapUv:ye&&v(b.anisotropyMap.channel),clearcoatMapUv:_e&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:K&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ne&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:ie&&v(b.sheenRoughnessMap.channel),specularMapUv:Ce&&v(b.specularMap.channel),specularColorMapUv:Re&&v(b.specularColorMap.channel),specularIntensityMapUv:Ee&&v(b.specularIntensityMap.channel),transmissionMapUv:L&&v(b.transmissionMap.channel),thicknessMapUv:oe&&v(b.thicknessMap.channel),alphaMapUv:Z&&v(b.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Ze||T),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!X.attributes.uv&&(lt||Z),fog:!!O,useFog:b.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:de,skinning:I.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:Le,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:o.shadowMap.enabled&&k.length>0,shadowMapType:o.shadowMap.type,toneMapping:ut,decodeVideoTexture:lt&&b.map.isVideoTexture===!0&&et.getTransfer(b.map.colorSpace)===ot,decodeVideoTextureEmissive:ct&&b.emissiveMap.isVideoTexture===!0&&et.getTransfer(b.emissiveMap.colorSpace)===ot,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Fe,flipSided:b.side===Ut,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Oe&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&b.extensions.multiDraw===!0||Ne)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Mt.vertexUv1s=c.has(1),Mt.vertexUv2s=c.has(2),Mt.vertexUv3s=c.has(3),c.clear(),Mt}function p(b){const _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(const k in b.defines)_.push(k),_.push(b.defines[k]);return b.isRawShaderMaterial===!1&&(M(_,b),y(_,b),_.push(o.outputColorSpace)),_.push(b.customProgramCacheKey),_.join()}function M(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function y(b,_){r.disableAll(),_.supportsVertexTextures&&r.enable(0),_.instancing&&r.enable(1),_.instancingColor&&r.enable(2),_.instancingMorph&&r.enable(3),_.matcap&&r.enable(4),_.envMap&&r.enable(5),_.normalMapObjectSpace&&r.enable(6),_.normalMapTangentSpace&&r.enable(7),_.clearcoat&&r.enable(8),_.iridescence&&r.enable(9),_.alphaTest&&r.enable(10),_.vertexColors&&r.enable(11),_.vertexAlphas&&r.enable(12),_.vertexUv1s&&r.enable(13),_.vertexUv2s&&r.enable(14),_.vertexUv3s&&r.enable(15),_.vertexTangents&&r.enable(16),_.anisotropy&&r.enable(17),_.alphaHash&&r.enable(18),_.batching&&r.enable(19),_.dispersion&&r.enable(20),_.batchingColor&&r.enable(21),b.push(r.mask),r.disableAll(),_.fog&&r.enable(0),_.useFog&&r.enable(1),_.flatShading&&r.enable(2),_.logarithmicDepthBuffer&&r.enable(3),_.reverseDepthBuffer&&r.enable(4),_.skinning&&r.enable(5),_.morphTargets&&r.enable(6),_.morphNormals&&r.enable(7),_.morphColors&&r.enable(8),_.premultipliedAlpha&&r.enable(9),_.shadowMapEnabled&&r.enable(10),_.doubleSided&&r.enable(11),_.flipSided&&r.enable(12),_.useDepthPacking&&r.enable(13),_.dithering&&r.enable(14),_.transmission&&r.enable(15),_.sheen&&r.enable(16),_.opaque&&r.enable(17),_.pointsUvs&&r.enable(18),_.decodeVideoTexture&&r.enable(19),_.decodeVideoTextureEmissive&&r.enable(20),_.alphaToCoverage&&r.enable(21),b.push(r.mask)}function S(b){const _=m[b.type];let k;if(_){const B=li[_];k=Qu.clone(B.uniforms)}else k=b.uniforms;return k}function E(b,_){let k;for(let B=0,I=h.length;B<I;B++){const O=h[B];if(O.cacheKey===_){k=O,++k.usedTimes;break}}return k===void 0&&(k=new H0(o,_,b,s),h.push(k)),k}function w(b){if(--b.usedTimes===0){const _=h.indexOf(b);h[_]=h[h.length-1],h.pop(),b.destroy()}}function C(b){l.remove(b)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:S,acquireProgram:E,releaseProgram:w,releaseShaderCache:C,programs:h,dispose:R}}function K0(){let o=new WeakMap;function e(a){return o.has(a)}function t(a){let r=o.get(a);return r===void 0&&(r={},o.set(a,r)),r}function i(a){o.delete(a)}function n(a,r,l){o.get(a)[r]=l}function s(){o=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:s}}function j0(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function ac(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function oc(){const o=[];let e=0;const t=[],i=[],n=[];function s(){e=0,t.length=0,i.length=0,n.length=0}function a(u,d,f,m,v,g){let p=o[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:v,group:g},o[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=v,p.group=g),e++,p}function r(u,d,f,m,v,g){const p=a(u,d,f,m,v,g);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):t.push(p)}function l(u,d,f,m,v,g){const p=a(u,d,f,m,v,g);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||j0),i.length>1&&i.sort(d||ac),n.length>1&&n.sort(d||ac)}function h(){for(let u=e,d=o.length;u<d;u++){const f=o[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:n,init:s,push:r,unshift:l,finish:h,sort:c}}function $0(){let o=new WeakMap;function e(i,n){const s=o.get(i);let a;return s===void 0?(a=new oc,o.set(i,[a])):n>=s.length?(a=new oc,s.push(a)):a=s[n],a}function t(){o=new WeakMap}return{get:e,dispose:t}}function Z0(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new x,color:new xe};break;case"SpotLight":t={position:new x,direction:new x,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new x,color:new xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new x,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":t={color:new xe,position:new x,halfWidth:new x,halfHeight:new x};break}return o[e.id]=t,t}}}function J0(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=t,t}}}let Q0=0;function eg(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function tg(o){const e=new Z0,t=J0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new x);const n=new x,s=new qe,a=new qe;function r(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let f=0,m=0,v=0,g=0,p=0,M=0,y=0,S=0,E=0,w=0,C=0;c.sort(eg);for(let b=0,_=c.length;b<_;b++){const k=c[b],B=k.color,I=k.intensity,O=k.distance,X=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)h+=B.r*I,u+=B.g*I,d+=B.b*I;else if(k.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(k.sh.coefficients[Y],I);C++}else if(k.isDirectionalLight){const Y=e.get(k);if(Y.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const j=k.shadow,W=t.get(k);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,i.directionalShadow[f]=W,i.directionalShadowMap[f]=X,i.directionalShadowMatrix[f]=k.shadow.matrix,M++}i.directional[f]=Y,f++}else if(k.isSpotLight){const Y=e.get(k);Y.position.setFromMatrixPosition(k.matrixWorld),Y.color.copy(B).multiplyScalar(I),Y.distance=O,Y.coneCos=Math.cos(k.angle),Y.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),Y.decay=k.decay,i.spot[v]=Y;const j=k.shadow;if(k.map&&(i.spotLightMap[E]=k.map,E++,j.updateMatrices(k),k.castShadow&&w++),i.spotLightMatrix[v]=j.matrix,k.castShadow){const W=t.get(k);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,i.spotShadow[v]=W,i.spotShadowMap[v]=X,S++}v++}else if(k.isRectAreaLight){const Y=e.get(k);Y.color.copy(B).multiplyScalar(I),Y.halfWidth.set(k.width*.5,0,0),Y.halfHeight.set(0,k.height*.5,0),i.rectArea[g]=Y,g++}else if(k.isPointLight){const Y=e.get(k);if(Y.color.copy(k.color).multiplyScalar(k.intensity),Y.distance=k.distance,Y.decay=k.decay,k.castShadow){const j=k.shadow,W=t.get(k);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,W.shadowCameraNear=j.camera.near,W.shadowCameraFar=j.camera.far,i.pointShadow[m]=W,i.pointShadowMap[m]=X,i.pointShadowMatrix[m]=k.shadow.matrix,y++}i.point[m]=Y,m++}else if(k.isHemisphereLight){const Y=e.get(k);Y.skyColor.copy(k.color).multiplyScalar(I),Y.groundColor.copy(k.groundColor).multiplyScalar(I),i.hemi[p]=Y,p++}}g>0&&(o.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const R=i.hash;(R.directionalLength!==f||R.pointLength!==m||R.spotLength!==v||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==M||R.numPointShadows!==y||R.numSpotShadows!==S||R.numSpotMaps!==E||R.numLightProbes!==C)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=S+E-w,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=C,R.directionalLength=f,R.pointLength=m,R.spotLength=v,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=M,R.numPointShadows=y,R.numSpotShadows=S,R.numSpotMaps=E,R.numLightProbes=C,i.version=Q0++)}function l(c,h){let u=0,d=0,f=0,m=0,v=0;const g=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const y=c[p];if(y.isDirectionalLight){const S=i.directional[u];S.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(g),u++}else if(y.isSpotLight){const S=i.spot[f];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(g),f++}else if(y.isRectAreaLight){const S=i.rectArea[m];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),a.identity(),s.copy(y.matrixWorld),s.premultiply(g),a.extractRotation(s),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),m++}else if(y.isPointLight){const S=i.point[d];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){const S=i.hemi[v];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(g),v++}}}return{setup:r,setupView:l,state:i}}function rc(o){const e=new tg(o),t=[],i=[];function n(h){c.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function a(h){i.push(h)}function r(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:r,setupLightsView:l,pushLight:s,pushShadow:a}}function ig(o){let e=new WeakMap;function t(n,s=0){const a=e.get(n);let r;return a===void 0?(r=new rc(o),e.set(n,[r])):s>=a.length?(r=new rc(o),a.push(r)):r=a[s],r}function i(){e=new WeakMap}return{get:t,dispose:i}}const ng=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sg=`uniform sampler2D shadow_pass;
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
}`;function ag(o,e,t){let i=new Er;const n=new ge,s=new ge,a=new yt,r=new Ed({depthPacking:ru}),l=new Cd,c={},h=t.maxTextureSize,u={[ui]:Ut,[Ut]:ui,[Fe]:Fe},d=new He({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:ng,fragmentShader:sg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new dt;m.setAttribute("position",new Rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ee(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mr;let p=this.type;this.render=function(w,C,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;const b=o.getRenderTarget(),_=o.getActiveCubeFace(),k=o.getActiveMipmapLevel(),B=o.state;B.setBlending(Fi),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const I=p!==bi&&this.type===bi,O=p===bi&&this.type!==bi;for(let X=0,Y=w.length;X<Y;X++){const j=w[X],W=j.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;n.copy(W.mapSize);const le=W.getFrameExtents();if(n.multiply(le),s.copy(W.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/le.x),n.x=s.x*le.x,W.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/le.y),n.y=s.y*le.y,W.mapSize.y=s.y)),W.map===null||I===!0||O===!0){const be=this.type!==bi?{minFilter:Kt,magFilter:Kt}:{};W.map!==null&&W.map.dispose(),W.map=new hi(n.x,n.y,be),W.map.texture.name=j.name+".shadowMap",W.camera.updateProjectionMatrix()}o.setRenderTarget(W.map),o.clear();const pe=W.getViewportCount();for(let be=0;be<pe;be++){const Le=W.getViewport(be);a.set(s.x*Le.x,s.y*Le.y,s.x*Le.z,s.y*Le.w),B.viewport(a),W.updateMatrices(j,be),i=W.getFrustum(),S(C,R,W.camera,j,this.type)}W.isPointLightShadow!==!0&&this.type===bi&&M(W,R),W.needsUpdate=!1}p=this.type,g.needsUpdate=!1,o.setRenderTarget(b,_,k)};function M(w,C){const R=e.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new hi(n.x,n.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,o.setRenderTarget(w.mapPass),o.clear(),o.renderBufferDirect(C,null,R,d,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,o.setRenderTarget(w.map),o.clear(),o.renderBufferDirect(C,null,R,f,v,null)}function y(w,C,R,b){let _=null;const k=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(k!==void 0)_=k;else if(_=R.isPointLight===!0?l:r,o.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const B=_.uuid,I=C.uuid;let O=c[B];O===void 0&&(O={},c[B]=O);let X=O[I];X===void 0&&(X=_.clone(),O[I]=X,C.addEventListener("dispose",E)),_=X}if(_.visible=C.visible,_.wireframe=C.wireframe,b===bi?_.side=C.shadowSide!==null?C.shadowSide:C.side:_.side=C.shadowSide!==null?C.shadowSide:u[C.side],_.alphaMap=C.alphaMap,_.alphaTest=C.alphaTest,_.map=C.map,_.clipShadows=C.clipShadows,_.clippingPlanes=C.clippingPlanes,_.clipIntersection=C.clipIntersection,_.displacementMap=C.displacementMap,_.displacementScale=C.displacementScale,_.displacementBias=C.displacementBias,_.wireframeLinewidth=C.wireframeLinewidth,_.linewidth=C.linewidth,R.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const B=o.properties.get(_);B.light=R}return _}function S(w,C,R,b,_){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&_===bi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);const I=e.update(w),O=w.material;if(Array.isArray(O)){const X=I.groups;for(let Y=0,j=X.length;Y<j;Y++){const W=X[Y],le=O[W.materialIndex];if(le&&le.visible){const pe=y(w,le,b,_);w.onBeforeShadow(o,w,C,R,I,pe,W),o.renderBufferDirect(R,null,I,pe,w,W),w.onAfterShadow(o,w,C,R,I,pe,W)}}}else if(O.visible){const X=y(w,O,b,_);w.onBeforeShadow(o,w,C,R,I,X,null),o.renderBufferDirect(R,null,I,X,w,null),w.onAfterShadow(o,w,C,R,I,X,null)}}const B=w.children;for(let I=0,O=B.length;I<O;I++)S(B[I],C,R,b,_)}function E(w){w.target.removeEventListener("dispose",E);for(const R in c){const b=c[R],_=w.target.uuid;_ in b&&(b[_].dispose(),delete b[_])}}}const og={[Mo]:So,[_o]:To,[bo]:Ao,[Un]:wo,[So]:Mo,[To]:_o,[Ao]:bo,[wo]:Un};function rg(o,e){function t(){let L=!1;const oe=new yt;let H=null;const Z=new yt(0,0,0,0);return{setMask:function(fe){H!==fe&&!L&&(o.colorMask(fe,fe,fe,fe),H=fe)},setLocked:function(fe){L=fe},setClear:function(fe,me,Oe,ut,Mt){Mt===!0&&(fe*=ut,me*=ut,Oe*=ut),oe.set(fe,me,Oe,ut),Z.equals(oe)===!1&&(o.clearColor(fe,me,Oe,ut),Z.copy(oe))},reset:function(){L=!1,H=null,Z.set(-1,0,0,0)}}}function i(){let L=!1,oe=!1,H=null,Z=null,fe=null;return{setReversed:function(me){if(oe!==me){const Oe=e.get("EXT_clip_control");oe?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT);const ut=fe;fe=null,this.setClear(ut)}oe=me},getReversed:function(){return oe},setTest:function(me){me?ce(o.DEPTH_TEST):de(o.DEPTH_TEST)},setMask:function(me){H!==me&&!L&&(o.depthMask(me),H=me)},setFunc:function(me){if(oe&&(me=og[me]),Z!==me){switch(me){case Mo:o.depthFunc(o.NEVER);break;case So:o.depthFunc(o.ALWAYS);break;case _o:o.depthFunc(o.LESS);break;case Un:o.depthFunc(o.LEQUAL);break;case bo:o.depthFunc(o.EQUAL);break;case wo:o.depthFunc(o.GEQUAL);break;case To:o.depthFunc(o.GREATER);break;case Ao:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Z=me}},setLocked:function(me){L=me},setClear:function(me){fe!==me&&(oe&&(me=1-me),o.clearDepth(me),fe=me)},reset:function(){L=!1,H=null,Z=null,fe=null,oe=!1}}}function n(){let L=!1,oe=null,H=null,Z=null,fe=null,me=null,Oe=null,ut=null,Mt=null;return{setTest:function(tt){L||(tt?ce(o.STENCIL_TEST):de(o.STENCIL_TEST))},setMask:function(tt){oe!==tt&&!L&&(o.stencilMask(tt),oe=tt)},setFunc:function(tt,Gt,mi){(H!==tt||Z!==Gt||fe!==mi)&&(o.stencilFunc(tt,Gt,mi),H=tt,Z=Gt,fe=mi)},setOp:function(tt,Gt,mi){(me!==tt||Oe!==Gt||ut!==mi)&&(o.stencilOp(tt,Gt,mi),me=tt,Oe=Gt,ut=mi)},setLocked:function(tt){L=tt},setClear:function(tt){Mt!==tt&&(o.clearStencil(tt),Mt=tt)},reset:function(){L=!1,oe=null,H=null,Z=null,fe=null,me=null,Oe=null,ut=null,Mt=null}}}const s=new t,a=new i,r=new n,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],m=null,v=!1,g=null,p=null,M=null,y=null,S=null,E=null,w=null,C=new xe(0,0,0),R=0,b=!1,_=null,k=null,B=null,I=null,O=null;const X=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,j=0;const W=o.getParameter(o.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),Y=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),Y=j>=2);let le=null,pe={};const be=o.getParameter(o.SCISSOR_BOX),Le=o.getParameter(o.VIEWPORT),We=new yt().fromArray(be),$=new yt().fromArray(Le);function se(L,oe,H,Z){const fe=new Uint8Array(4),me=o.createTexture();o.bindTexture(L,me),o.texParameteri(L,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(L,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Oe=0;Oe<H;Oe++)L===o.TEXTURE_3D||L===o.TEXTURE_2D_ARRAY?o.texImage3D(oe,0,o.RGBA,1,1,Z,0,o.RGBA,o.UNSIGNED_BYTE,fe):o.texImage2D(oe+Oe,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,fe);return me}const Se={};Se[o.TEXTURE_2D]=se(o.TEXTURE_2D,o.TEXTURE_2D,1),Se[o.TEXTURE_CUBE_MAP]=se(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[o.TEXTURE_2D_ARRAY]=se(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Se[o.TEXTURE_3D]=se(o.TEXTURE_3D,o.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),r.setClear(0),ce(o.DEPTH_TEST),a.setFunc(Un),$e(!1),Ze(Zr),ce(o.CULL_FACE),D(Fi);function ce(L){h[L]!==!0&&(o.enable(L),h[L]=!0)}function de(L){h[L]!==!1&&(o.disable(L),h[L]=!1)}function we(L,oe){return u[L]!==oe?(o.bindFramebuffer(L,oe),u[L]=oe,L===o.DRAW_FRAMEBUFFER&&(u[o.FRAMEBUFFER]=oe),L===o.FRAMEBUFFER&&(u[o.DRAW_FRAMEBUFFER]=oe),!0):!1}function Ne(L,oe){let H=f,Z=!1;if(L){H=d.get(oe),H===void 0&&(H=[],d.set(oe,H));const fe=L.textures;if(H.length!==fe.length||H[0]!==o.COLOR_ATTACHMENT0){for(let me=0,Oe=fe.length;me<Oe;me++)H[me]=o.COLOR_ATTACHMENT0+me;H.length=fe.length,Z=!0}}else H[0]!==o.BACK&&(H[0]=o.BACK,Z=!0);Z&&o.drawBuffers(H)}function lt(L){return m!==L?(o.useProgram(L),m=L,!0):!1}const je={[ji]:o.FUNC_ADD,[Lh]:o.FUNC_SUBTRACT,[Ih]:o.FUNC_REVERSE_SUBTRACT};je[Bh]=o.MIN,je[Fh]=o.MAX;const st={[Uh]:o.ZERO,[Nh]:o.ONE,[Oh]:o.SRC_COLOR,[xo]:o.SRC_ALPHA,[qh]:o.SRC_ALPHA_SATURATE,[Hh]:o.DST_COLOR,[Vh]:o.DST_ALPHA,[zh]:o.ONE_MINUS_SRC_COLOR,[yo]:o.ONE_MINUS_SRC_ALPHA,[Wh]:o.ONE_MINUS_DST_COLOR,[Gh]:o.ONE_MINUS_DST_ALPHA,[Xh]:o.CONSTANT_COLOR,[Yh]:o.ONE_MINUS_CONSTANT_COLOR,[Kh]:o.CONSTANT_ALPHA,[jh]:o.ONE_MINUS_CONSTANT_ALPHA};function D(L,oe,H,Z,fe,me,Oe,ut,Mt,tt){if(L===Fi){v===!0&&(de(o.BLEND),v=!1);return}if(v===!1&&(ce(o.BLEND),v=!0),L!==Dh){if(L!==g||tt!==b){if((p!==ji||S!==ji)&&(o.blendEquation(o.FUNC_ADD),p=ji,S=ji),tt)switch(L){case ei:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Ue:o.blendFunc(o.ONE,o.ONE);break;case Jr:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Qr:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case ei:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Ue:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Jr:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Qr:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}M=null,y=null,E=null,w=null,C.set(0,0,0),R=0,g=L,b=tt}return}fe=fe||oe,me=me||H,Oe=Oe||Z,(oe!==p||fe!==S)&&(o.blendEquationSeparate(je[oe],je[fe]),p=oe,S=fe),(H!==M||Z!==y||me!==E||Oe!==w)&&(o.blendFuncSeparate(st[H],st[Z],st[me],st[Oe]),M=H,y=Z,E=me,w=Oe),(ut.equals(C)===!1||Mt!==R)&&(o.blendColor(ut.r,ut.g,ut.b,Mt),C.copy(ut),R=Mt),g=L,b=!1}function mt(L,oe){L.side===Fe?de(o.CULL_FACE):ce(o.CULL_FACE);let H=L.side===Ut;oe&&(H=!H),$e(H),L.blending===ei&&L.transparent===!1?D(Fi):D(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),s.setMask(L.colorWrite);const Z=L.stencilWrite;r.setTest(Z),Z&&(r.setMask(L.stencilWriteMask),r.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),r.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ct(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ce(o.SAMPLE_ALPHA_TO_COVERAGE):de(o.SAMPLE_ALPHA_TO_COVERAGE)}function $e(L){_!==L&&(L?o.frontFace(o.CW):o.frontFace(o.CCW),_=L)}function Ze(L){L!==Ph?(ce(o.CULL_FACE),L!==k&&(L===Zr?o.cullFace(o.BACK):L===kh?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):de(o.CULL_FACE),k=L}function ke(L){L!==B&&(Y&&o.lineWidth(L),B=L)}function ct(L,oe,H){L?(ce(o.POLYGON_OFFSET_FILL),(I!==oe||O!==H)&&(o.polygonOffset(oe,H),I=oe,O=H)):de(o.POLYGON_OFFSET_FILL)}function De(L){L?ce(o.SCISSOR_TEST):de(o.SCISSOR_TEST)}function P(L){L===void 0&&(L=o.TEXTURE0+X-1),le!==L&&(o.activeTexture(L),le=L)}function T(L,oe,H){H===void 0&&(le===null?H=o.TEXTURE0+X-1:H=le);let Z=pe[H];Z===void 0&&(Z={type:void 0,texture:void 0},pe[H]=Z),(Z.type!==L||Z.texture!==oe)&&(le!==H&&(o.activeTexture(H),le=H),o.bindTexture(L,oe||Se[L]),Z.type=L,Z.texture=oe)}function V(){const L=pe[le];L!==void 0&&L.type!==void 0&&(o.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Q(){try{o.compressedTexImage2D.apply(o,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function te(){try{o.compressedTexImage3D.apply(o,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function J(){try{o.texSubImage2D.apply(o,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Pe(){try{o.texSubImage3D.apply(o,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ye(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function _e(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function K(){try{o.texStorage2D.apply(o,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function U(){try{o.texStorage3D.apply(o,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ne(){try{o.texImage2D.apply(o,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ae(){try{o.texImage3D.apply(o,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ue(L){We.equals(L)===!1&&(o.scissor(L.x,L.y,L.z,L.w),We.copy(L))}function ie(L){$.equals(L)===!1&&(o.viewport(L.x,L.y,L.z,L.w),$.copy(L))}function Ce(L,oe){let H=c.get(oe);H===void 0&&(H=new WeakMap,c.set(oe,H));let Z=H.get(L);Z===void 0&&(Z=o.getUniformBlockIndex(oe,L.name),H.set(L,Z))}function Re(L,oe){const Z=c.get(oe).get(L);l.get(oe)!==Z&&(o.uniformBlockBinding(oe,Z,L.__bindingPointIndex),l.set(oe,Z))}function Ee(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),a.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),h={},le=null,pe={},u={},d=new WeakMap,f=[],m=null,v=!1,g=null,p=null,M=null,y=null,S=null,E=null,w=null,C=new xe(0,0,0),R=0,b=!1,_=null,k=null,B=null,I=null,O=null,We.set(0,0,o.canvas.width,o.canvas.height),$.set(0,0,o.canvas.width,o.canvas.height),s.reset(),a.reset(),r.reset()}return{buffers:{color:s,depth:a,stencil:r},enable:ce,disable:de,bindFramebuffer:we,drawBuffers:Ne,useProgram:lt,setBlending:D,setMaterial:mt,setFlipSided:$e,setCullFace:Ze,setLineWidth:ke,setPolygonOffset:ct,setScissorTest:De,activeTexture:P,bindTexture:T,unbindTexture:V,compressedTexImage2D:Q,compressedTexImage3D:te,texImage2D:ne,texImage3D:ae,updateUBOMapping:Ce,uniformBlockBinding:Re,texStorage2D:K,texStorage3D:U,texSubImage2D:J,texSubImage3D:Pe,compressedTexSubImage2D:ye,compressedTexSubImage3D:_e,scissor:ue,viewport:ie,reset:Ee}}function lg(o,e,t,i,n,s,a){const r=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,T){return f?new OffscreenCanvas(P,T):Ma("canvas")}function v(P,T,V){let Q=1;const te=De(P);if((te.width>V||te.height>V)&&(Q=V/Math.max(te.width,te.height)),Q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const J=Math.floor(Q*te.width),Pe=Math.floor(Q*te.height);u===void 0&&(u=m(J,Pe));const ye=T?m(J,Pe):u;return ye.width=J,ye.height=Pe,ye.getContext("2d").drawImage(P,0,0,J,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+J+"x"+Pe+")."),ye}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){o.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?o.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function y(P,T,V,Q,te=!1){if(P!==null){if(o[P]!==void 0)return o[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let J=T;if(T===o.RED&&(V===o.FLOAT&&(J=o.R32F),V===o.HALF_FLOAT&&(J=o.R16F),V===o.UNSIGNED_BYTE&&(J=o.R8)),T===o.RED_INTEGER&&(V===o.UNSIGNED_BYTE&&(J=o.R8UI),V===o.UNSIGNED_SHORT&&(J=o.R16UI),V===o.UNSIGNED_INT&&(J=o.R32UI),V===o.BYTE&&(J=o.R8I),V===o.SHORT&&(J=o.R16I),V===o.INT&&(J=o.R32I)),T===o.RG&&(V===o.FLOAT&&(J=o.RG32F),V===o.HALF_FLOAT&&(J=o.RG16F),V===o.UNSIGNED_BYTE&&(J=o.RG8)),T===o.RG_INTEGER&&(V===o.UNSIGNED_BYTE&&(J=o.RG8UI),V===o.UNSIGNED_SHORT&&(J=o.RG16UI),V===o.UNSIGNED_INT&&(J=o.RG32UI),V===o.BYTE&&(J=o.RG8I),V===o.SHORT&&(J=o.RG16I),V===o.INT&&(J=o.RG32I)),T===o.RGB_INTEGER&&(V===o.UNSIGNED_BYTE&&(J=o.RGB8UI),V===o.UNSIGNED_SHORT&&(J=o.RGB16UI),V===o.UNSIGNED_INT&&(J=o.RGB32UI),V===o.BYTE&&(J=o.RGB8I),V===o.SHORT&&(J=o.RGB16I),V===o.INT&&(J=o.RGB32I)),T===o.RGBA_INTEGER&&(V===o.UNSIGNED_BYTE&&(J=o.RGBA8UI),V===o.UNSIGNED_SHORT&&(J=o.RGBA16UI),V===o.UNSIGNED_INT&&(J=o.RGBA32UI),V===o.BYTE&&(J=o.RGBA8I),V===o.SHORT&&(J=o.RGBA16I),V===o.INT&&(J=o.RGBA32I)),T===o.RGB&&V===o.UNSIGNED_INT_5_9_9_9_REV&&(J=o.RGB9_E5),T===o.RGBA){const Pe=te?xa:et.getTransfer(Q);V===o.FLOAT&&(J=o.RGBA32F),V===o.HALF_FLOAT&&(J=o.RGBA16F),V===o.UNSIGNED_BYTE&&(J=Pe===ot?o.SRGB8_ALPHA8:o.RGBA8),V===o.UNSIGNED_SHORT_4_4_4_4&&(J=o.RGBA4),V===o.UNSIGNED_SHORT_5_5_5_1&&(J=o.RGB5_A1)}return(J===o.R16F||J===o.R32F||J===o.RG16F||J===o.RG32F||J===o.RGBA16F||J===o.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function S(P,T){let V;return P?T===null||T===nn||T===zn?V=o.DEPTH24_STENCIL8:T===ci?V=o.DEPTH32F_STENCIL8:T===ys&&(V=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===nn||T===zn?V=o.DEPTH_COMPONENT24:T===ci?V=o.DEPTH_COMPONENT32F:T===ys&&(V=o.DEPTH_COMPONENT16),V}function E(P,T){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==Kt&&P.minFilter!==Vt?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function w(P){const T=P.target;T.removeEventListener("dispose",w),R(T),T.isVideoTexture&&h.delete(T)}function C(P){const T=P.target;T.removeEventListener("dispose",C),_(T)}function R(P){const T=i.get(P);if(T.__webglInit===void 0)return;const V=P.source,Q=d.get(V);if(Q){const te=Q[T.__cacheKey];te.usedTimes--,te.usedTimes===0&&b(P),Object.keys(Q).length===0&&d.delete(V)}i.remove(P)}function b(P){const T=i.get(P);o.deleteTexture(T.__webglTexture);const V=P.source,Q=d.get(V);delete Q[T.__cacheKey],a.memory.textures--}function _(P){const T=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let te=0;te<T.__webglFramebuffer[Q].length;te++)o.deleteFramebuffer(T.__webglFramebuffer[Q][te]);else o.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)o.deleteFramebuffer(T.__webglFramebuffer[Q]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const V=P.textures;for(let Q=0,te=V.length;Q<te;Q++){const J=i.get(V[Q]);J.__webglTexture&&(o.deleteTexture(J.__webglTexture),a.memory.textures--),i.remove(V[Q])}i.remove(P)}let k=0;function B(){k=0}function I(){const P=k;return P>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+n.maxTextures),k+=1,P}function O(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function X(P,T){const V=i.get(P);if(P.isVideoTexture&&ke(P),P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){const Q=P.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(V,P,T);return}}t.bindTexture(o.TEXTURE_2D,V.__webglTexture,o.TEXTURE0+T)}function Y(P,T){const V=i.get(P);if(P.version>0&&V.__version!==P.version){$(V,P,T);return}t.bindTexture(o.TEXTURE_2D_ARRAY,V.__webglTexture,o.TEXTURE0+T)}function j(P,T){const V=i.get(P);if(P.version>0&&V.__version!==P.version){$(V,P,T);return}t.bindTexture(o.TEXTURE_3D,V.__webglTexture,o.TEXTURE0+T)}function W(P,T){const V=i.get(P);if(P.version>0&&V.__version!==P.version){se(V,P,T);return}t.bindTexture(o.TEXTURE_CUBE_MAP,V.__webglTexture,o.TEXTURE0+T)}const le={[xs]:o.REPEAT,[Ji]:o.CLAMP_TO_EDGE,[Ro]:o.MIRRORED_REPEAT},pe={[Kt]:o.NEAREST,[au]:o.NEAREST_MIPMAP_NEAREST,[Ts]:o.NEAREST_MIPMAP_LINEAR,[Vt]:o.LINEAR,[Da]:o.LINEAR_MIPMAP_NEAREST,[Qi]:o.LINEAR_MIPMAP_LINEAR},be={[cu]:o.NEVER,[mu]:o.ALWAYS,[hu]:o.LESS,[Vc]:o.LEQUAL,[uu]:o.EQUAL,[pu]:o.GEQUAL,[du]:o.GREATER,[fu]:o.NOTEQUAL};function Le(P,T){if(T.type===ci&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Vt||T.magFilter===Da||T.magFilter===Ts||T.magFilter===Qi||T.minFilter===Vt||T.minFilter===Da||T.minFilter===Ts||T.minFilter===Qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(P,o.TEXTURE_WRAP_S,le[T.wrapS]),o.texParameteri(P,o.TEXTURE_WRAP_T,le[T.wrapT]),(P===o.TEXTURE_3D||P===o.TEXTURE_2D_ARRAY)&&o.texParameteri(P,o.TEXTURE_WRAP_R,le[T.wrapR]),o.texParameteri(P,o.TEXTURE_MAG_FILTER,pe[T.magFilter]),o.texParameteri(P,o.TEXTURE_MIN_FILTER,pe[T.minFilter]),T.compareFunction&&(o.texParameteri(P,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(P,o.TEXTURE_COMPARE_FUNC,be[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Kt||T.minFilter!==Ts&&T.minFilter!==Qi||T.type===ci&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");o.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function We(P,T){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",w));const Q=T.source;let te=d.get(Q);te===void 0&&(te={},d.set(Q,te));const J=O(T);if(J!==P.__cacheKey){te[J]===void 0&&(te[J]={texture:o.createTexture(),usedTimes:0},a.memory.textures++,V=!0),te[J].usedTimes++;const Pe=te[P.__cacheKey];Pe!==void 0&&(te[P.__cacheKey].usedTimes--,Pe.usedTimes===0&&b(T)),P.__cacheKey=J,P.__webglTexture=te[J].texture}return V}function $(P,T,V){let Q=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Q=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Q=o.TEXTURE_3D);const te=We(P,T),J=T.source;t.bindTexture(Q,P.__webglTexture,o.TEXTURE0+V);const Pe=i.get(J);if(J.version!==Pe.__version||te===!0){t.activeTexture(o.TEXTURE0+V);const ye=et.getPrimaries(et.workingColorSpace),_e=T.colorSpace===Bi?null:et.getPrimaries(T.colorSpace),K=T.colorSpace===Bi||ye===_e?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let U=v(T.image,!1,n.maxTextureSize);U=ct(T,U);const ne=s.convert(T.format,T.colorSpace),ae=s.convert(T.type);let ue=y(T.internalFormat,ne,ae,T.colorSpace,T.isVideoTexture);Le(Q,T);let ie;const Ce=T.mipmaps,Re=T.isVideoTexture!==!0,Ee=Pe.__version===void 0||te===!0,L=J.dataReady,oe=E(T,U);if(T.isDepthTexture)ue=S(T.format===Vn,T.type),Ee&&(Re?t.texStorage2D(o.TEXTURE_2D,1,ue,U.width,U.height):t.texImage2D(o.TEXTURE_2D,0,ue,U.width,U.height,0,ne,ae,null));else if(T.isDataTexture)if(Ce.length>0){Re&&Ee&&t.texStorage2D(o.TEXTURE_2D,oe,ue,Ce[0].width,Ce[0].height);for(let H=0,Z=Ce.length;H<Z;H++)ie=Ce[H],Re?L&&t.texSubImage2D(o.TEXTURE_2D,H,0,0,ie.width,ie.height,ne,ae,ie.data):t.texImage2D(o.TEXTURE_2D,H,ue,ie.width,ie.height,0,ne,ae,ie.data);T.generateMipmaps=!1}else Re?(Ee&&t.texStorage2D(o.TEXTURE_2D,oe,ue,U.width,U.height),L&&t.texSubImage2D(o.TEXTURE_2D,0,0,0,U.width,U.height,ne,ae,U.data)):t.texImage2D(o.TEXTURE_2D,0,ue,U.width,U.height,0,ne,ae,U.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Re&&Ee&&t.texStorage3D(o.TEXTURE_2D_ARRAY,oe,ue,Ce[0].width,Ce[0].height,U.depth);for(let H=0,Z=Ce.length;H<Z;H++)if(ie=Ce[H],T.format!==Yt)if(ne!==null)if(Re){if(L)if(T.layerUpdates.size>0){const fe=Ul(ie.width,ie.height,T.format,T.type);for(const me of T.layerUpdates){const Oe=ie.data.subarray(me*fe/ie.data.BYTES_PER_ELEMENT,(me+1)*fe/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,H,0,0,me,ie.width,ie.height,1,ne,Oe)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,H,0,0,0,ie.width,ie.height,U.depth,ne,ie.data)}else t.compressedTexImage3D(o.TEXTURE_2D_ARRAY,H,ue,ie.width,ie.height,U.depth,0,ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?L&&t.texSubImage3D(o.TEXTURE_2D_ARRAY,H,0,0,0,ie.width,ie.height,U.depth,ne,ae,ie.data):t.texImage3D(o.TEXTURE_2D_ARRAY,H,ue,ie.width,ie.height,U.depth,0,ne,ae,ie.data)}else{Re&&Ee&&t.texStorage2D(o.TEXTURE_2D,oe,ue,Ce[0].width,Ce[0].height);for(let H=0,Z=Ce.length;H<Z;H++)ie=Ce[H],T.format!==Yt?ne!==null?Re?L&&t.compressedTexSubImage2D(o.TEXTURE_2D,H,0,0,ie.width,ie.height,ne,ie.data):t.compressedTexImage2D(o.TEXTURE_2D,H,ue,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?L&&t.texSubImage2D(o.TEXTURE_2D,H,0,0,ie.width,ie.height,ne,ae,ie.data):t.texImage2D(o.TEXTURE_2D,H,ue,ie.width,ie.height,0,ne,ae,ie.data)}else if(T.isDataArrayTexture)if(Re){if(Ee&&t.texStorage3D(o.TEXTURE_2D_ARRAY,oe,ue,U.width,U.height,U.depth),L)if(T.layerUpdates.size>0){const H=Ul(U.width,U.height,T.format,T.type);for(const Z of T.layerUpdates){const fe=U.data.subarray(Z*H/U.data.BYTES_PER_ELEMENT,(Z+1)*H/U.data.BYTES_PER_ELEMENT);t.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Z,U.width,U.height,1,ne,ae,fe)}T.clearLayerUpdates()}else t.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,U.width,U.height,U.depth,ne,ae,U.data)}else t.texImage3D(o.TEXTURE_2D_ARRAY,0,ue,U.width,U.height,U.depth,0,ne,ae,U.data);else if(T.isData3DTexture)Re?(Ee&&t.texStorage3D(o.TEXTURE_3D,oe,ue,U.width,U.height,U.depth),L&&t.texSubImage3D(o.TEXTURE_3D,0,0,0,0,U.width,U.height,U.depth,ne,ae,U.data)):t.texImage3D(o.TEXTURE_3D,0,ue,U.width,U.height,U.depth,0,ne,ae,U.data);else if(T.isFramebufferTexture){if(Ee)if(Re)t.texStorage2D(o.TEXTURE_2D,oe,ue,U.width,U.height);else{let H=U.width,Z=U.height;for(let fe=0;fe<oe;fe++)t.texImage2D(o.TEXTURE_2D,fe,ue,H,Z,0,ne,ae,null),H>>=1,Z>>=1}}else if(Ce.length>0){if(Re&&Ee){const H=De(Ce[0]);t.texStorage2D(o.TEXTURE_2D,oe,ue,H.width,H.height)}for(let H=0,Z=Ce.length;H<Z;H++)ie=Ce[H],Re?L&&t.texSubImage2D(o.TEXTURE_2D,H,0,0,ne,ae,ie):t.texImage2D(o.TEXTURE_2D,H,ue,ne,ae,ie);T.generateMipmaps=!1}else if(Re){if(Ee){const H=De(U);t.texStorage2D(o.TEXTURE_2D,oe,ue,H.width,H.height)}L&&t.texSubImage2D(o.TEXTURE_2D,0,0,0,ne,ae,U)}else t.texImage2D(o.TEXTURE_2D,0,ue,ne,ae,U);g(T)&&p(Q),Pe.__version=J.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function se(P,T,V){if(T.image.length!==6)return;const Q=We(P,T),te=T.source;t.bindTexture(o.TEXTURE_CUBE_MAP,P.__webglTexture,o.TEXTURE0+V);const J=i.get(te);if(te.version!==J.__version||Q===!0){t.activeTexture(o.TEXTURE0+V);const Pe=et.getPrimaries(et.workingColorSpace),ye=T.colorSpace===Bi?null:et.getPrimaries(T.colorSpace),_e=T.colorSpace===Bi||Pe===ye?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);const K=T.isCompressedTexture||T.image[0].isCompressedTexture,U=T.image[0]&&T.image[0].isDataTexture,ne=[];for(let Z=0;Z<6;Z++)!K&&!U?ne[Z]=v(T.image[Z],!0,n.maxCubemapSize):ne[Z]=U?T.image[Z].image:T.image[Z],ne[Z]=ct(T,ne[Z]);const ae=ne[0],ue=s.convert(T.format,T.colorSpace),ie=s.convert(T.type),Ce=y(T.internalFormat,ue,ie,T.colorSpace),Re=T.isVideoTexture!==!0,Ee=J.__version===void 0||Q===!0,L=te.dataReady;let oe=E(T,ae);Le(o.TEXTURE_CUBE_MAP,T);let H;if(K){Re&&Ee&&t.texStorage2D(o.TEXTURE_CUBE_MAP,oe,Ce,ae.width,ae.height);for(let Z=0;Z<6;Z++){H=ne[Z].mipmaps;for(let fe=0;fe<H.length;fe++){const me=H[fe];T.format!==Yt?ue!==null?Re?L&&t.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Z,fe,0,0,me.width,me.height,ue,me.data):t.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Z,fe,Ce,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?L&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Z,fe,0,0,me.width,me.height,ue,ie,me.data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Z,fe,Ce,me.width,me.height,0,ue,ie,me.data)}}}else{if(H=T.mipmaps,Re&&Ee){H.length>0&&oe++;const Z=De(ne[0]);t.texStorage2D(o.TEXTURE_CUBE_MAP,oe,Ce,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(U){Re?L&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ne[Z].width,ne[Z].height,ue,ie,ne[Z].data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ce,ne[Z].width,ne[Z].height,0,ue,ie,ne[Z].data);for(let fe=0;fe<H.length;fe++){const Oe=H[fe].image[Z].image;Re?L&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Z,fe+1,0,0,Oe.width,Oe.height,ue,ie,Oe.data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Z,fe+1,Ce,Oe.width,Oe.height,0,ue,ie,Oe.data)}}else{Re?L&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ue,ie,ne[Z]):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ce,ue,ie,ne[Z]);for(let fe=0;fe<H.length;fe++){const me=H[fe];Re?L&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Z,fe+1,0,0,ue,ie,me.image[Z]):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Z,fe+1,Ce,ue,ie,me.image[Z])}}}g(T)&&p(o.TEXTURE_CUBE_MAP),J.__version=te.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Se(P,T,V,Q,te,J){const Pe=s.convert(V.format,V.colorSpace),ye=s.convert(V.type),_e=y(V.internalFormat,Pe,ye,V.colorSpace),K=i.get(T),U=i.get(V);if(U.__renderTarget=T,!K.__hasExternalTextures){const ne=Math.max(1,T.width>>J),ae=Math.max(1,T.height>>J);te===o.TEXTURE_3D||te===o.TEXTURE_2D_ARRAY?t.texImage3D(te,J,_e,ne,ae,T.depth,0,Pe,ye,null):t.texImage2D(te,J,_e,ne,ae,0,Pe,ye,null)}t.bindFramebuffer(o.FRAMEBUFFER,P),Ze(T)?r.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Q,te,U.__webglTexture,0,$e(T)):(te===o.TEXTURE_2D||te>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,Q,te,U.__webglTexture,J),t.bindFramebuffer(o.FRAMEBUFFER,null)}function ce(P,T,V){if(o.bindRenderbuffer(o.RENDERBUFFER,P),T.depthBuffer){const Q=T.depthTexture,te=Q&&Q.isDepthTexture?Q.type:null,J=S(T.stencilBuffer,te),Pe=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ye=$e(T);Ze(T)?r.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ye,J,T.width,T.height):V?o.renderbufferStorageMultisample(o.RENDERBUFFER,ye,J,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,J,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Pe,o.RENDERBUFFER,P)}else{const Q=T.textures;for(let te=0;te<Q.length;te++){const J=Q[te],Pe=s.convert(J.format,J.colorSpace),ye=s.convert(J.type),_e=y(J.internalFormat,Pe,ye,J.colorSpace),K=$e(T);V&&Ze(T)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,K,_e,T.width,T.height):Ze(T)?r.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,K,_e,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,_e,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function de(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(o.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=i.get(T.depthTexture);Q.__renderTarget=T,(!Q.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),X(T.depthTexture,0);const te=Q.__webglTexture,J=$e(T);if(T.depthTexture.format===Dn)Ze(T)?r.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,te,0,J):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,te,0);else if(T.depthTexture.format===Vn)Ze(T)?r.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,te,0,J):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function we(P){const T=i.get(P),V=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const Q=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Q){const te=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Q.removeEventListener("dispose",te)};Q.addEventListener("dispose",te),T.__depthDisposeCallback=te}T.__boundDepthTexture=Q}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");de(T.__webglFramebuffer,P)}else if(V){T.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[Q]),T.__webglDepthbuffer[Q]===void 0)T.__webglDepthbuffer[Q]=o.createRenderbuffer(),ce(T.__webglDepthbuffer[Q],P,!1);else{const te=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,J=T.__webglDepthbuffer[Q];o.bindRenderbuffer(o.RENDERBUFFER,J),o.framebufferRenderbuffer(o.FRAMEBUFFER,te,o.RENDERBUFFER,J)}}else if(t.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),ce(T.__webglDepthbuffer,P,!1);else{const Q=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,te=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,te),o.framebufferRenderbuffer(o.FRAMEBUFFER,Q,o.RENDERBUFFER,te)}t.bindFramebuffer(o.FRAMEBUFFER,null)}function Ne(P,T,V){const Q=i.get(P);T!==void 0&&Se(Q.__webglFramebuffer,P,P.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),V!==void 0&&we(P)}function lt(P){const T=P.texture,V=i.get(P),Q=i.get(T);P.addEventListener("dispose",C);const te=P.textures,J=P.isWebGLCubeRenderTarget===!0,Pe=te.length>1;if(Pe||(Q.__webglTexture===void 0&&(Q.__webglTexture=o.createTexture()),Q.__version=T.version,a.memory.textures++),J){V.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer[ye]=[];for(let _e=0;_e<T.mipmaps.length;_e++)V.__webglFramebuffer[ye][_e]=o.createFramebuffer()}else V.__webglFramebuffer[ye]=o.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer=[];for(let ye=0;ye<T.mipmaps.length;ye++)V.__webglFramebuffer[ye]=o.createFramebuffer()}else V.__webglFramebuffer=o.createFramebuffer();if(Pe)for(let ye=0,_e=te.length;ye<_e;ye++){const K=i.get(te[ye]);K.__webglTexture===void 0&&(K.__webglTexture=o.createTexture(),a.memory.textures++)}if(P.samples>0&&Ze(P)===!1){V.__webglMultisampledFramebuffer=o.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(o.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ye=0;ye<te.length;ye++){const _e=te[ye];V.__webglColorRenderbuffer[ye]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,V.__webglColorRenderbuffer[ye]);const K=s.convert(_e.format,_e.colorSpace),U=s.convert(_e.type),ne=y(_e.internalFormat,K,U,_e.colorSpace,P.isXRRenderTarget===!0),ae=$e(P);o.renderbufferStorageMultisample(o.RENDERBUFFER,ae,ne,P.width,P.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ye,o.RENDERBUFFER,V.__webglColorRenderbuffer[ye])}o.bindRenderbuffer(o.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=o.createRenderbuffer(),ce(V.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(o.FRAMEBUFFER,null)}}if(J){t.bindTexture(o.TEXTURE_CUBE_MAP,Q.__webglTexture),Le(o.TEXTURE_CUBE_MAP,T);for(let ye=0;ye<6;ye++)if(T.mipmaps&&T.mipmaps.length>0)for(let _e=0;_e<T.mipmaps.length;_e++)Se(V.__webglFramebuffer[ye][_e],P,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+ye,_e);else Se(V.__webglFramebuffer[ye],P,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);g(T)&&p(o.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let ye=0,_e=te.length;ye<_e;ye++){const K=te[ye],U=i.get(K);t.bindTexture(o.TEXTURE_2D,U.__webglTexture),Le(o.TEXTURE_2D,K),Se(V.__webglFramebuffer,P,K,o.COLOR_ATTACHMENT0+ye,o.TEXTURE_2D,0),g(K)&&p(o.TEXTURE_2D)}t.unbindTexture()}else{let ye=o.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ye=P.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),t.bindTexture(ye,Q.__webglTexture),Le(ye,T),T.mipmaps&&T.mipmaps.length>0)for(let _e=0;_e<T.mipmaps.length;_e++)Se(V.__webglFramebuffer[_e],P,T,o.COLOR_ATTACHMENT0,ye,_e);else Se(V.__webglFramebuffer,P,T,o.COLOR_ATTACHMENT0,ye,0);g(T)&&p(ye),t.unbindTexture()}P.depthBuffer&&we(P)}function je(P){const T=P.textures;for(let V=0,Q=T.length;V<Q;V++){const te=T[V];if(g(te)){const J=M(P),Pe=i.get(te).__webglTexture;t.bindTexture(J,Pe),p(J),t.unbindTexture()}}}const st=[],D=[];function mt(P){if(P.samples>0){if(Ze(P)===!1){const T=P.textures,V=P.width,Q=P.height;let te=o.COLOR_BUFFER_BIT;const J=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Pe=i.get(P),ye=T.length>1;if(ye)for(let _e=0;_e<T.length;_e++)t.bindFramebuffer(o.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+_e,o.RENDERBUFFER,null),t.bindFramebuffer(o.FRAMEBUFFER,Pe.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+_e,o.TEXTURE_2D,null,0);t.bindFramebuffer(o.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),t.bindFramebuffer(o.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let _e=0;_e<T.length;_e++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(te|=o.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(te|=o.STENCIL_BUFFER_BIT)),ye){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Pe.__webglColorRenderbuffer[_e]);const K=i.get(T[_e]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,K,0)}o.blitFramebuffer(0,0,V,Q,0,0,V,Q,te,o.NEAREST),l===!0&&(st.length=0,D.length=0,st.push(o.COLOR_ATTACHMENT0+_e),P.depthBuffer&&P.resolveDepthBuffer===!1&&(st.push(J),D.push(J),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,D)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,st))}if(t.bindFramebuffer(o.READ_FRAMEBUFFER,null),t.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),ye)for(let _e=0;_e<T.length;_e++){t.bindFramebuffer(o.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+_e,o.RENDERBUFFER,Pe.__webglColorRenderbuffer[_e]);const K=i.get(T[_e]).__webglTexture;t.bindFramebuffer(o.FRAMEBUFFER,Pe.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+_e,o.TEXTURE_2D,K,0)}t.bindFramebuffer(o.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const T=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function $e(P){return Math.min(n.maxSamples,P.samples)}function Ze(P){const T=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ke(P){const T=a.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function ct(P,T){const V=P.colorSpace,Q=P.format,te=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==Gn&&V!==Bi&&(et.getTransfer(V)===ot?(Q!==Yt||te!==di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),T}function De(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=B,this.setTexture2D=X,this.setTexture2DArray=Y,this.setTexture3D=j,this.setTextureCube=W,this.rebindTextures=Ne,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=Ze}function cg(o,e){function t(i,n=Bi){let s;const a=et.getTransfer(n);if(i===di)return o.UNSIGNED_BYTE;if(i===vr)return o.UNSIGNED_SHORT_4_4_4_4;if(i===xr)return o.UNSIGNED_SHORT_5_5_5_1;if(i===Lc)return o.UNSIGNED_INT_5_9_9_9_REV;if(i===kc)return o.BYTE;if(i===Dc)return o.SHORT;if(i===ys)return o.UNSIGNED_SHORT;if(i===gr)return o.INT;if(i===nn)return o.UNSIGNED_INT;if(i===ci)return o.FLOAT;if(i===Yn)return o.HALF_FLOAT;if(i===Ic)return o.ALPHA;if(i===Bc)return o.RGB;if(i===Yt)return o.RGBA;if(i===Fc)return o.LUMINANCE;if(i===Uc)return o.LUMINANCE_ALPHA;if(i===Dn)return o.DEPTH_COMPONENT;if(i===Vn)return o.DEPTH_STENCIL;if(i===yr)return o.RED;if(i===Mr)return o.RED_INTEGER;if(i===Nc)return o.RG;if(i===Sr)return o.RG_INTEGER;if(i===_r)return o.RGBA_INTEGER;if(i===ha||i===ua||i===da||i===fa)if(a===ot)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ha)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ua)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===da)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ha)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ua)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===da)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Po||i===ko||i===Do||i===Lo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Po)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ko)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Do)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Lo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Io||i===Bo||i===Fo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Io||i===Bo)return a===ot?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Fo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Uo||i===No||i===Oo||i===zo||i===Vo||i===Go||i===Ho||i===Wo||i===qo||i===Xo||i===Yo||i===Ko||i===jo||i===$o)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Uo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===No)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Oo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===zo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Vo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Go)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ho)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Wo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===qo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Yo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ko)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===jo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===$o)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===pa||i===Zo||i===Jo)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===pa)return a===ot?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Zo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Jo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Oc||i===Qo||i===er||i===tr)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===pa)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Qo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===er)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===tr)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===zn?o.UNSIGNED_INT_24_8:o[i]!==void 0?o[i]:null}return{convert:t}}const hg={type:"move"};class fo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new x,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new x),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new x,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new x),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,a=null;const r=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,i),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(r.matrix.fromArray(n.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,n.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(n.linearVelocity)):r.hasLinearVelocity=!1,n.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(n.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(hg)))}return r!==null&&(r.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new ht;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const ug=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dg=`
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

}`;class fg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const n=new Lt,s=e.properties.get(n);s.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new He({vertexShader:ug,fragmentShader:dg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ee(new pt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class pg extends Kn{constructor(e,t){super();const i=this;let n=null,s=1,a=null,r="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null;const v=new fg,g=t.getContextAttributes();let p=null,M=null;const y=[],S=[],E=new ge;let w=null;const C=new Qt;C.viewport=new yt;const R=new Qt;R.viewport=new yt;const b=[C,R],_=new Ld;let k=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let se=y[$];return se===void 0&&(se=new fo,y[$]=se),se.getTargetRaySpace()},this.getControllerGrip=function($){let se=y[$];return se===void 0&&(se=new fo,y[$]=se),se.getGripSpace()},this.getHand=function($){let se=y[$];return se===void 0&&(se=new fo,y[$]=se),se.getHandSpace()};function I($){const se=S.indexOf($.inputSource);if(se===-1)return;const Se=y[se];Se!==void 0&&(Se.update($.inputSource,$.frame,c||a),Se.dispatchEvent({type:$.type,data:$.inputSource}))}function O(){n.removeEventListener("select",I),n.removeEventListener("selectstart",I),n.removeEventListener("selectend",I),n.removeEventListener("squeeze",I),n.removeEventListener("squeezestart",I),n.removeEventListener("squeezeend",I),n.removeEventListener("end",O),n.removeEventListener("inputsourceschange",X);for(let $=0;$<y.length;$++){const se=S[$];se!==null&&(S[$]=null,y[$].disconnect(se))}k=null,B=null,v.reset(),e.setRenderTarget(p),f=null,d=null,u=null,n=null,M=null,We.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function($){if(n=$,n!==null){if(p=e.getRenderTarget(),n.addEventListener("select",I),n.addEventListener("selectstart",I),n.addEventListener("selectend",I),n.addEventListener("squeeze",I),n.addEventListener("squeezestart",I),n.addEventListener("squeezeend",I),n.addEventListener("end",O),n.addEventListener("inputsourceschange",X),g.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(E),n.enabledFeatures!==void 0&&n.enabledFeatures.includes("layers")){let Se=null,ce=null,de=null;g.depth&&(de=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=g.stencil?Vn:Dn,ce=g.stencil?zn:nn);const we={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:s};u=new XRWebGLBinding(n,t),d=u.createProjectionLayer(we),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new hi(d.textureWidth,d.textureHeight,{format:Yt,type:di,depthTexture:new eh(d.textureWidth,d.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const Se={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,t,Se),n.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new hi(f.framebufferWidth,f.framebufferHeight,{format:Yt,type:di,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(r),We.setContext(n),We.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function X($){for(let se=0;se<$.removed.length;se++){const Se=$.removed[se],ce=S.indexOf(Se);ce>=0&&(S[ce]=null,y[ce].disconnect(Se))}for(let se=0;se<$.added.length;se++){const Se=$.added[se];let ce=S.indexOf(Se);if(ce===-1){for(let we=0;we<y.length;we++)if(we>=S.length){S.push(Se),ce=we;break}else if(S[we]===null){S[we]=Se,ce=we;break}if(ce===-1)break}const de=y[ce];de&&de.connect(Se)}}const Y=new x,j=new x;function W($,se,Se){Y.setFromMatrixPosition(se.matrixWorld),j.setFromMatrixPosition(Se.matrixWorld);const ce=Y.distanceTo(j),de=se.projectionMatrix.elements,we=Se.projectionMatrix.elements,Ne=de[14]/(de[10]-1),lt=de[14]/(de[10]+1),je=(de[9]+1)/de[5],st=(de[9]-1)/de[5],D=(de[8]-1)/de[0],mt=(we[8]+1)/we[0],$e=Ne*D,Ze=Ne*mt,ke=ce/(-D+mt),ct=ke*-D;if(se.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(ct),$.translateZ(ke),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),de[10]===-1)$.projectionMatrix.copy(se.projectionMatrix),$.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{const De=Ne+ke,P=lt+ke,T=$e-ct,V=Ze+(ce-ct),Q=je*lt/P*De,te=st*lt/P*De;$.projectionMatrix.makePerspective(T,V,Q,te,De,P),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function le($,se){se===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(se.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(n===null)return;let se=$.near,Se=$.far;v.texture!==null&&(v.depthNear>0&&(se=v.depthNear),v.depthFar>0&&(Se=v.depthFar)),_.near=R.near=C.near=se,_.far=R.far=C.far=Se,(k!==_.near||B!==_.far)&&(n.updateRenderState({depthNear:_.near,depthFar:_.far}),k=_.near,B=_.far),C.layers.mask=$.layers.mask|2,R.layers.mask=$.layers.mask|4,_.layers.mask=C.layers.mask|R.layers.mask;const ce=$.parent,de=_.cameras;le(_,ce);for(let we=0;we<de.length;we++)le(de[we],ce);de.length===2?W(_,C,R):_.projectionMatrix.copy(C.projectionMatrix),pe($,_,ce)};function pe($,se,Se){Se===null?$.matrix.copy(se.matrixWorld):($.matrix.copy(Se.matrixWorld),$.matrix.invert(),$.matrix.multiply(se.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(se.projectionMatrix),$.projectionMatrixInverse.copy(se.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ms*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let be=null;function Le($,se){if(h=se.getViewerPose(c||a),m=se,h!==null){const Se=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let ce=!1;Se.length!==_.cameras.length&&(_.cameras.length=0,ce=!0);for(let we=0;we<Se.length;we++){const Ne=Se[we];let lt=null;if(f!==null)lt=f.getViewport(Ne);else{const st=u.getViewSubImage(d,Ne);lt=st.viewport,we===0&&(e.setRenderTargetTextures(M,st.colorTexture,d.ignoreDepthValues?void 0:st.depthStencilTexture),e.setRenderTarget(M))}let je=b[we];je===void 0&&(je=new Qt,je.layers.enable(we),je.viewport=new yt,b[we]=je),je.matrix.fromArray(Ne.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray(Ne.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set(lt.x,lt.y,lt.width,lt.height),we===0&&(_.matrix.copy(je.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ce===!0&&_.cameras.push(je)}const de=n.enabledFeatures;if(de&&de.includes("depth-sensing")){const we=u.getDepthInformation(Se[0]);we&&we.isValid&&we.texture&&v.init(e,we,n.renderState)}}for(let Se=0;Se<y.length;Se++){const ce=S[Se],de=y[Se];ce!==null&&de!==void 0&&de.update(ce,se,c||a)}be&&be($,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),m=null}const We=new oh;We.setAnimationLoop(Le),this.setAnimationLoop=function($){be=$},this.dispose=function(){}}}const Xi=new bt,mg=new qe;function gg(o,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Kc(o)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function n(g,p,M,y,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),u(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,S)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),v(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&r(g,p)):p.isPointsMaterial?l(g,p,M,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ut&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ut&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const M=e.get(p),y=M.envMap,S=M.envMapRotation;y&&(g.envMap.value=y,Xi.copy(S),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),g.envMapRotation.value.setFromMatrix4(mg.makeRotationFromEuler(Xi)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function r(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,M,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ut&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const M=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function vg(o,e,t,i){let n={},s={},a=[];const r=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,y){const S=y.program;i.uniformBlockBinding(M,S)}function c(M,y){let S=n[M.id];S===void 0&&(m(M),S=h(M),n[M.id]=S,M.addEventListener("dispose",g));const E=y.program;i.updateUBOMapping(M,E);const w=e.render.frame;s[M.id]!==w&&(d(M),s[M.id]=w)}function h(M){const y=u();M.__bindingPointIndex=y;const S=o.createBuffer(),E=M.__size,w=M.usage;return o.bindBuffer(o.UNIFORM_BUFFER,S),o.bufferData(o.UNIFORM_BUFFER,E,w),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,y,S),S}function u(){for(let M=0;M<r;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const y=n[M.id],S=M.uniforms,E=M.__cache;o.bindBuffer(o.UNIFORM_BUFFER,y);for(let w=0,C=S.length;w<C;w++){const R=Array.isArray(S[w])?S[w]:[S[w]];for(let b=0,_=R.length;b<_;b++){const k=R[b];if(f(k,w,b,E)===!0){const B=k.__offset,I=Array.isArray(k.value)?k.value:[k.value];let O=0;for(let X=0;X<I.length;X++){const Y=I[X],j=v(Y);typeof Y=="number"||typeof Y=="boolean"?(k.__data[0]=Y,o.bufferSubData(o.UNIFORM_BUFFER,B+O,k.__data)):Y.isMatrix3?(k.__data[0]=Y.elements[0],k.__data[1]=Y.elements[1],k.__data[2]=Y.elements[2],k.__data[3]=0,k.__data[4]=Y.elements[3],k.__data[5]=Y.elements[4],k.__data[6]=Y.elements[5],k.__data[7]=0,k.__data[8]=Y.elements[6],k.__data[9]=Y.elements[7],k.__data[10]=Y.elements[8],k.__data[11]=0):(Y.toArray(k.__data,O),O+=j.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,B,k.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function f(M,y,S,E){const w=M.value,C=y+"_"+S;if(E[C]===void 0)return typeof w=="number"||typeof w=="boolean"?E[C]=w:E[C]=w.clone(),!0;{const R=E[C];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return E[C]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function m(M){const y=M.uniforms;let S=0;const E=16;for(let C=0,R=y.length;C<R;C++){const b=Array.isArray(y[C])?y[C]:[y[C]];for(let _=0,k=b.length;_<k;_++){const B=b[_],I=Array.isArray(B.value)?B.value:[B.value];for(let O=0,X=I.length;O<X;O++){const Y=I[O],j=v(Y),W=S%E,le=W%j.boundary,pe=W+le;S+=le,pe!==0&&E-pe<j.storage&&(S+=E-pe),B.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=S,S+=j.storage}}}const w=S%E;return w>0&&(S+=E-w),M.__size=S,M.__cache={},this}function v(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function g(M){const y=M.target;y.removeEventListener("dispose",g);const S=a.indexOf(y.__bindingPointIndex);a.splice(S,1),o.deleteBuffer(n[y.id]),delete n[y.id],delete s[y.id]}function p(){for(const M in n)o.deleteBuffer(n[M]);a=[],n={},s={}}return{bind:l,update:c,dispose:p}}class xg{constructor(e={}){const{canvas:t=Du(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const M=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Jt,this.toneMapping=Ui,this.toneMappingExposure=1;const S=this;let E=!1,w=0,C=0,R=null,b=-1,_=null;const k=new yt,B=new yt;let I=null;const O=new xe(0);let X=0,Y=t.width,j=t.height,W=1,le=null,pe=null;const be=new yt(0,0,Y,j),Le=new yt(0,0,Y,j);let We=!1;const $=new Er;let se=!1,Se=!1;this.transmissionResolutionScale=1;const ce=new qe,de=new qe,we=new x,Ne=new yt,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let je=!1;function st(){return R===null?W:1}let D=i;function mt(A,F){return t.getContext(A,F)}try{const A={alpha:!0,depth:n,stencil:s,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${pr}`),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",fe,!1),t.addEventListener("webglcontextcreationerror",me,!1),D===null){const F="webgl2";if(D=mt(F,A),D===null)throw mt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let $e,Ze,ke,ct,De,P,T,V,Q,te,J,Pe,ye,_e,K,U,ne,ae,ue,ie,Ce,Re,Ee,L;function oe(){$e=new Em(D),$e.init(),Re=new cg(D,$e),Ze=new Sm(D,$e,e,Re),ke=new rg(D,$e),Ze.reverseDepthBuffer&&d&&ke.buffers.depth.setReversed(!0),ct=new Pm(D),De=new K0,P=new lg(D,$e,ke,De,Ze,Re,ct),T=new bm(S),V=new Am(S),Q=new Fd(D),Ee=new ym(D,Q),te=new Cm(D,Q,ct,Ee),J=new Dm(D,te,Q,ct),ue=new km(D,Ze,P),U=new _m(De),Pe=new Y0(S,T,V,$e,Ze,Ee,U),ye=new gg(S,De),_e=new $0,K=new ig($e),ae=new xm(S,T,V,ke,J,f,l),ne=new ag(S,J,Ze),L=new vg(D,ct,Ze,ke),ie=new Mm(D,$e,ct),Ce=new Rm(D,$e,ct),ct.programs=Pe.programs,S.capabilities=Ze,S.extensions=$e,S.properties=De,S.renderLists=_e,S.shadowMap=ne,S.state=ke,S.info=ct}oe();const H=new pg(S,D);this.xr=H,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const A=$e.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=$e.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(A){A!==void 0&&(W=A,this.setSize(Y,j,!1))},this.getSize=function(A){return A.set(Y,j)},this.setSize=function(A,F,G=!0){if(H.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=A,j=F,t.width=Math.floor(A*W),t.height=Math.floor(F*W),G===!0&&(t.style.width=A+"px",t.style.height=F+"px"),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(Y*W,j*W).floor()},this.setDrawingBufferSize=function(A,F,G){Y=A,j=F,W=G,t.width=Math.floor(A*G),t.height=Math.floor(F*G),this.setViewport(0,0,A,F)},this.getCurrentViewport=function(A){return A.copy(k)},this.getViewport=function(A){return A.copy(be)},this.setViewport=function(A,F,G,q){A.isVector4?be.set(A.x,A.y,A.z,A.w):be.set(A,F,G,q),ke.viewport(k.copy(be).multiplyScalar(W).round())},this.getScissor=function(A){return A.copy(Le)},this.setScissor=function(A,F,G,q){A.isVector4?Le.set(A.x,A.y,A.z,A.w):Le.set(A,F,G,q),ke.scissor(B.copy(Le).multiplyScalar(W).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(A){ke.setScissorTest(We=A)},this.setOpaqueSort=function(A){le=A},this.setTransparentSort=function(A){pe=A},this.getClearColor=function(A){return A.copy(ae.getClearColor())},this.setClearColor=function(){ae.setClearColor.apply(ae,arguments)},this.getClearAlpha=function(){return ae.getClearAlpha()},this.setClearAlpha=function(){ae.setClearAlpha.apply(ae,arguments)},this.clear=function(A=!0,F=!0,G=!0){let q=0;if(A){let N=!1;if(R!==null){const re=R.texture.format;N=re===_r||re===Sr||re===Mr}if(N){const re=R.texture.type,Me=re===di||re===nn||re===ys||re===zn||re===vr||re===xr,Te=ae.getClearColor(),Ae=ae.getClearAlpha(),ze=Te.r,Ve=Te.g,Ie=Te.b;Me?(m[0]=ze,m[1]=Ve,m[2]=Ie,m[3]=Ae,D.clearBufferuiv(D.COLOR,0,m)):(v[0]=ze,v[1]=Ve,v[2]=Ie,v[3]=Ae,D.clearBufferiv(D.COLOR,0,v))}else q|=D.COLOR_BUFFER_BIT}F&&(q|=D.DEPTH_BUFFER_BIT),G&&(q|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",me,!1),ae.dispose(),_e.dispose(),K.dispose(),De.dispose(),T.dispose(),V.dispose(),J.dispose(),Ee.dispose(),L.dispose(),Pe.dispose(),H.dispose(),H.removeEventListener("sessionstart",Wr),H.removeEventListener("sessionend",qr),Oi.stop()};function Z(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function fe(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const A=ct.autoReset,F=ne.enabled,G=ne.autoUpdate,q=ne.needsUpdate,N=ne.type;oe(),ct.autoReset=A,ne.enabled=F,ne.autoUpdate=G,ne.needsUpdate=q,ne.type=N}function me(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Oe(A){const F=A.target;F.removeEventListener("dispose",Oe),ut(F)}function ut(A){Mt(A),De.remove(A)}function Mt(A){const F=De.get(A).programs;F!==void 0&&(F.forEach(function(G){Pe.releaseProgram(G)}),A.isShaderMaterial&&Pe.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,G,q,N,re){F===null&&(F=lt);const Me=N.isMesh&&N.matrixWorld.determinant()<0,Te=wh(A,F,G,q,N);ke.setMaterial(q,Me);let Ae=G.index,ze=1;if(q.wireframe===!0){if(Ae=te.getWireframeAttribute(G),Ae===void 0)return;ze=2}const Ve=G.drawRange,Ie=G.attributes.position;let Je=Ve.start*ze,it=(Ve.start+Ve.count)*ze;re!==null&&(Je=Math.max(Je,re.start*ze),it=Math.min(it,(re.start+re.count)*ze)),Ae!==null?(Je=Math.max(Je,0),it=Math.min(it,Ae.count)):Ie!=null&&(Je=Math.max(Je,0),it=Math.min(it,Ie.count));const St=it-Je;if(St<0||St===1/0)return;Ee.setup(N,q,Te,G,Ae);let xt,Qe=ie;if(Ae!==null&&(xt=Q.get(Ae),Qe=Ce,Qe.setIndex(xt)),N.isMesh)q.wireframe===!0?(ke.setLineWidth(q.wireframeLinewidth*st()),Qe.setMode(D.LINES)):Qe.setMode(D.TRIANGLES);else if(N.isLine){let Be=q.linewidth;Be===void 0&&(Be=1),ke.setLineWidth(Be*st()),N.isLineSegments?Qe.setMode(D.LINES):N.isLineLoop?Qe.setMode(D.LINE_LOOP):Qe.setMode(D.LINE_STRIP)}else N.isPoints?Qe.setMode(D.POINTS):N.isSprite&&Qe.setMode(D.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Qe.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if($e.get("WEBGL_multi_draw"))Qe.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Be=N._multiDrawStarts,Ct=N._multiDrawCounts,nt=N._multiDrawCount,ti=Ae?Q.get(Ae).bytesPerElement:1,on=De.get(q).currentProgram.getUniforms();for(let Ht=0;Ht<nt;Ht++)on.setValue(D,"_gl_DrawID",Ht),Qe.render(Be[Ht]/ti,Ct[Ht])}else if(N.isInstancedMesh)Qe.renderInstances(Je,St,N.count);else if(G.isInstancedBufferGeometry){const Be=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Ct=Math.min(G.instanceCount,Be);Qe.renderInstances(Je,St,Ct)}else Qe.render(Je,St)};function tt(A,F,G){A.transparent===!0&&A.side===Fe&&A.forceSinglePass===!1?(A.side=Ut,A.needsUpdate=!0,ws(A,F,G),A.side=ui,A.needsUpdate=!0,ws(A,F,G),A.side=Fe):ws(A,F,G)}this.compile=function(A,F,G=null){G===null&&(G=A),p=K.get(G),p.init(F),y.push(p),G.traverseVisible(function(N){N.isLight&&N.layers.test(F.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),A!==G&&A.traverseVisible(function(N){N.isLight&&N.layers.test(F.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const q=new Set;return A.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const re=N.material;if(re)if(Array.isArray(re))for(let Me=0;Me<re.length;Me++){const Te=re[Me];tt(Te,G,N),q.add(Te)}else tt(re,G,N),q.add(re)}),y.pop(),p=null,q},this.compileAsync=function(A,F,G=null){const q=this.compile(A,F,G);return new Promise(N=>{function re(){if(q.forEach(function(Me){De.get(Me).currentProgram.isReady()&&q.delete(Me)}),q.size===0){N(A);return}setTimeout(re,10)}$e.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let Gt=null;function mi(A){Gt&&Gt(A)}function Wr(){Oi.stop()}function qr(){Oi.start()}const Oi=new oh;Oi.setAnimationLoop(mi),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(A){Gt=A,H.setAnimationLoop(A),A===null?Oi.stop():Oi.start()},H.addEventListener("sessionstart",Wr),H.addEventListener("sessionend",qr),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),H.enabled===!0&&H.isPresenting===!0&&(H.cameraAutoUpdate===!0&&H.updateCamera(F),F=H.getCamera()),A.isScene===!0&&A.onBeforeRender(S,A,F,R),p=K.get(A,y.length),p.init(F),y.push(p),de.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),$.setFromProjectionMatrix(de),Se=this.localClippingEnabled,se=U.init(this.clippingPlanes,Se),g=_e.get(A,M.length),g.init(),M.push(g),H.enabled===!0&&H.isPresenting===!0){const re=S.xr.getDepthSensingMesh();re!==null&&Pa(re,F,-1/0,S.sortObjects)}Pa(A,F,0,S.sortObjects),g.finish(),S.sortObjects===!0&&g.sort(le,pe),je=H.enabled===!1||H.isPresenting===!1||H.hasDepthSensing()===!1,je&&ae.addToRenderList(g,A),this.info.render.frame++,se===!0&&U.beginShadows();const G=p.state.shadowsArray;ne.render(G,A,F),se===!0&&U.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=g.opaque,N=g.transmissive;if(p.setupLights(),F.isArrayCamera){const re=F.cameras;if(N.length>0)for(let Me=0,Te=re.length;Me<Te;Me++){const Ae=re[Me];Yr(q,N,A,Ae)}je&&ae.render(A);for(let Me=0,Te=re.length;Me<Te;Me++){const Ae=re[Me];Xr(g,A,Ae,Ae.viewport)}}else N.length>0&&Yr(q,N,A,F),je&&ae.render(A),Xr(g,A,F);R!==null&&C===0&&(P.updateMultisampleRenderTarget(R),P.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(S,A,F),Ee.resetDefaultState(),b=-1,_=null,y.pop(),y.length>0?(p=y[y.length-1],se===!0&&U.setGlobalState(S.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Pa(A,F,G,q){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)G=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||$.intersectsSprite(A)){q&&Ne.setFromMatrixPosition(A.matrixWorld).applyMatrix4(de);const Me=J.update(A),Te=A.material;Te.visible&&g.push(A,Me,Te,G,Ne.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||$.intersectsObject(A))){const Me=J.update(A),Te=A.material;if(q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ne.copy(A.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Ne.copy(Me.boundingSphere.center)),Ne.applyMatrix4(A.matrixWorld).applyMatrix4(de)),Array.isArray(Te)){const Ae=Me.groups;for(let ze=0,Ve=Ae.length;ze<Ve;ze++){const Ie=Ae[ze],Je=Te[Ie.materialIndex];Je&&Je.visible&&g.push(A,Me,Je,G,Ne.z,Ie)}}else Te.visible&&g.push(A,Me,Te,G,Ne.z,null)}}const re=A.children;for(let Me=0,Te=re.length;Me<Te;Me++)Pa(re[Me],F,G,q)}function Xr(A,F,G,q){const N=A.opaque,re=A.transmissive,Me=A.transparent;p.setupLightsView(G),se===!0&&U.setGlobalState(S.clippingPlanes,G),q&&ke.viewport(k.copy(q)),N.length>0&&bs(N,F,G),re.length>0&&bs(re,F,G),Me.length>0&&bs(Me,F,G),ke.buffers.depth.setTest(!0),ke.buffers.depth.setMask(!0),ke.buffers.color.setMask(!0),ke.setPolygonOffset(!1)}function Yr(A,F,G,q){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new hi(1,1,{generateMipmaps:!0,type:$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float")?Yn:di,minFilter:Qi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));const re=p.state.transmissionRenderTarget[q.id],Me=q.viewport||k;re.setSize(Me.z*S.transmissionResolutionScale,Me.w*S.transmissionResolutionScale);const Te=S.getRenderTarget();S.setRenderTarget(re),S.getClearColor(O),X=S.getClearAlpha(),X<1&&S.setClearColor(16777215,.5),S.clear(),je&&ae.render(G);const Ae=S.toneMapping;S.toneMapping=Ui;const ze=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),se===!0&&U.setGlobalState(S.clippingPlanes,q),bs(A,G,q),P.updateMultisampleRenderTarget(re),P.updateRenderTargetMipmap(re),$e.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let Ie=0,Je=F.length;Ie<Je;Ie++){const it=F[Ie],St=it.object,xt=it.geometry,Qe=it.material,Be=it.group;if(Qe.side===Fe&&St.layers.test(q.layers)){const Ct=Qe.side;Qe.side=Ut,Qe.needsUpdate=!0,Kr(St,G,q,xt,Qe,Be),Qe.side=Ct,Qe.needsUpdate=!0,Ve=!0}}Ve===!0&&(P.updateMultisampleRenderTarget(re),P.updateRenderTargetMipmap(re))}S.setRenderTarget(Te),S.setClearColor(O,X),ze!==void 0&&(q.viewport=ze),S.toneMapping=Ae}function bs(A,F,G){const q=F.isScene===!0?F.overrideMaterial:null;for(let N=0,re=A.length;N<re;N++){const Me=A[N],Te=Me.object,Ae=Me.geometry,ze=q===null?Me.material:q,Ve=Me.group;Te.layers.test(G.layers)&&Kr(Te,F,G,Ae,ze,Ve)}}function Kr(A,F,G,q,N,re){A.onBeforeRender(S,F,G,q,N,re),A.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),N.onBeforeRender(S,F,G,q,A,re),N.transparent===!0&&N.side===Fe&&N.forceSinglePass===!1?(N.side=Ut,N.needsUpdate=!0,S.renderBufferDirect(G,F,q,N,A,re),N.side=ui,N.needsUpdate=!0,S.renderBufferDirect(G,F,q,N,A,re),N.side=Fe):S.renderBufferDirect(G,F,q,N,A,re),A.onAfterRender(S,F,G,q,N,re)}function ws(A,F,G){F.isScene!==!0&&(F=lt);const q=De.get(A),N=p.state.lights,re=p.state.shadowsArray,Me=N.state.version,Te=Pe.getParameters(A,N.state,re,F,G),Ae=Pe.getProgramCacheKey(Te);let ze=q.programs;q.environment=A.isMeshStandardMaterial?F.environment:null,q.fog=F.fog,q.envMap=(A.isMeshStandardMaterial?V:T).get(A.envMap||q.environment),q.envMapRotation=q.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,ze===void 0&&(A.addEventListener("dispose",Oe),ze=new Map,q.programs=ze);let Ve=ze.get(Ae);if(Ve!==void 0){if(q.currentProgram===Ve&&q.lightsStateVersion===Me)return $r(A,Te),Ve}else Te.uniforms=Pe.getUniforms(A),A.onBeforeCompile(Te,S),Ve=Pe.acquireProgram(Te,Ae),ze.set(Ae,Ve),q.uniforms=Te.uniforms;const Ie=q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ie.clippingPlanes=U.uniform),$r(A,Te),q.needsLights=Ah(A),q.lightsStateVersion=Me,q.needsLights&&(Ie.ambientLightColor.value=N.state.ambient,Ie.lightProbe.value=N.state.probe,Ie.directionalLights.value=N.state.directional,Ie.directionalLightShadows.value=N.state.directionalShadow,Ie.spotLights.value=N.state.spot,Ie.spotLightShadows.value=N.state.spotShadow,Ie.rectAreaLights.value=N.state.rectArea,Ie.ltc_1.value=N.state.rectAreaLTC1,Ie.ltc_2.value=N.state.rectAreaLTC2,Ie.pointLights.value=N.state.point,Ie.pointLightShadows.value=N.state.pointShadow,Ie.hemisphereLights.value=N.state.hemi,Ie.directionalShadowMap.value=N.state.directionalShadowMap,Ie.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Ie.spotShadowMap.value=N.state.spotShadowMap,Ie.spotLightMatrix.value=N.state.spotLightMatrix,Ie.spotLightMap.value=N.state.spotLightMap,Ie.pointShadowMap.value=N.state.pointShadowMap,Ie.pointShadowMatrix.value=N.state.pointShadowMatrix),q.currentProgram=Ve,q.uniformsList=null,Ve}function jr(A){if(A.uniformsList===null){const F=A.currentProgram.getUniforms();A.uniformsList=ma.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function $r(A,F){const G=De.get(A);G.outputColorSpace=F.outputColorSpace,G.batching=F.batching,G.batchingColor=F.batchingColor,G.instancing=F.instancing,G.instancingColor=F.instancingColor,G.instancingMorph=F.instancingMorph,G.skinning=F.skinning,G.morphTargets=F.morphTargets,G.morphNormals=F.morphNormals,G.morphColors=F.morphColors,G.morphTargetsCount=F.morphTargetsCount,G.numClippingPlanes=F.numClippingPlanes,G.numIntersection=F.numClipIntersection,G.vertexAlphas=F.vertexAlphas,G.vertexTangents=F.vertexTangents,G.toneMapping=F.toneMapping}function wh(A,F,G,q,N){F.isScene!==!0&&(F=lt),P.resetTextureUnits();const re=F.fog,Me=q.isMeshStandardMaterial?F.environment:null,Te=R===null?S.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Gn,Ae=(q.isMeshStandardMaterial?V:T).get(q.envMap||Me),ze=q.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ve=!!G.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ie=!!G.morphAttributes.position,Je=!!G.morphAttributes.normal,it=!!G.morphAttributes.color;let St=Ui;q.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(St=S.toneMapping);const xt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Qe=xt!==void 0?xt.length:0,Be=De.get(q),Ct=p.state.lights;if(se===!0&&(Se===!0||A!==_)){const It=A===_&&q.id===b;U.setState(q,A,It)}let nt=!1;q.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==Ct.state.version||Be.outputColorSpace!==Te||N.isBatchedMesh&&Be.batching===!1||!N.isBatchedMesh&&Be.batching===!0||N.isBatchedMesh&&Be.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Be.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Be.instancing===!1||!N.isInstancedMesh&&Be.instancing===!0||N.isSkinnedMesh&&Be.skinning===!1||!N.isSkinnedMesh&&Be.skinning===!0||N.isInstancedMesh&&Be.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Be.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Be.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Be.instancingMorph===!1&&N.morphTexture!==null||Be.envMap!==Ae||q.fog===!0&&Be.fog!==re||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==U.numPlanes||Be.numIntersection!==U.numIntersection)||Be.vertexAlphas!==ze||Be.vertexTangents!==Ve||Be.morphTargets!==Ie||Be.morphNormals!==Je||Be.morphColors!==it||Be.toneMapping!==St||Be.morphTargetsCount!==Qe)&&(nt=!0):(nt=!0,Be.__version=q.version);let ti=Be.currentProgram;nt===!0&&(ti=ws(q,F,N));let on=!1,Ht=!1,$n=!1;const ft=ti.getUniforms(),jt=Be.uniforms;if(ke.useProgram(ti.program)&&(on=!0,Ht=!0,$n=!0),q.id!==b&&(b=q.id,Ht=!0),on||_!==A){ke.buffers.depth.getReversed()?(ce.copy(A.projectionMatrix),Iu(ce),Bu(ce),ft.setValue(D,"projectionMatrix",ce)):ft.setValue(D,"projectionMatrix",A.projectionMatrix),ft.setValue(D,"viewMatrix",A.matrixWorldInverse);const Nt=ft.map.cameraPosition;Nt!==void 0&&Nt.setValue(D,we.setFromMatrixPosition(A.matrixWorld)),Ze.logarithmicDepthBuffer&&ft.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ft.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),_!==A&&(_=A,Ht=!0,$n=!0)}if(N.isSkinnedMesh){ft.setOptional(D,N,"bindMatrix"),ft.setOptional(D,N,"bindMatrixInverse");const It=N.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),ft.setValue(D,"boneTexture",It.boneTexture,P))}N.isBatchedMesh&&(ft.setOptional(D,N,"batchingTexture"),ft.setValue(D,"batchingTexture",N._matricesTexture,P),ft.setOptional(D,N,"batchingIdTexture"),ft.setValue(D,"batchingIdTexture",N._indirectTexture,P),ft.setOptional(D,N,"batchingColorTexture"),N._colorsTexture!==null&&ft.setValue(D,"batchingColorTexture",N._colorsTexture,P));const $t=G.morphAttributes;if(($t.position!==void 0||$t.normal!==void 0||$t.color!==void 0)&&ue.update(N,G,ti),(Ht||Be.receiveShadow!==N.receiveShadow)&&(Be.receiveShadow=N.receiveShadow,ft.setValue(D,"receiveShadow",N.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(jt.envMap.value=Ae,jt.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&F.environment!==null&&(jt.envMapIntensity.value=F.environmentIntensity),Ht&&(ft.setValue(D,"toneMappingExposure",S.toneMappingExposure),Be.needsLights&&Th(jt,$n),re&&q.fog===!0&&ye.refreshFogUniforms(jt,re),ye.refreshMaterialUniforms(jt,q,W,j,p.state.transmissionRenderTarget[A.id]),ma.upload(D,jr(Be),jt,P)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ma.upload(D,jr(Be),jt,P),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ft.setValue(D,"center",N.center),ft.setValue(D,"modelViewMatrix",N.modelViewMatrix),ft.setValue(D,"normalMatrix",N.normalMatrix),ft.setValue(D,"modelMatrix",N.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const It=q.uniformsGroups;for(let Nt=0,ka=It.length;Nt<ka;Nt++){const zi=It[Nt];L.update(zi,ti),L.bind(zi,ti)}}return ti}function Th(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function Ah(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,F,G){De.get(A.texture).__webglTexture=F,De.get(A.depthTexture).__webglTexture=G;const q=De.get(A);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=G===void 0,q.__autoAllocateDepthBuffer||$e.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,F){const G=De.get(A);G.__webglFramebuffer=F,G.__useDefaultFramebuffer=F===void 0};const Eh=D.createFramebuffer();this.setRenderTarget=function(A,F=0,G=0){R=A,w=F,C=G;let q=!0,N=null,re=!1,Me=!1;if(A){const Ae=De.get(A);if(Ae.__useDefaultFramebuffer!==void 0)ke.bindFramebuffer(D.FRAMEBUFFER,null),q=!1;else if(Ae.__webglFramebuffer===void 0)P.setupRenderTarget(A);else if(Ae.__hasExternalTextures)P.rebindTextures(A,De.get(A.texture).__webglTexture,De.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ie=A.depthTexture;if(Ae.__boundDepthTexture!==Ie){if(Ie!==null&&De.has(Ie)&&(A.width!==Ie.image.width||A.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(A)}}const ze=A.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Me=!0);const Ve=De.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ve[F])?N=Ve[F][G]:N=Ve[F],re=!0):A.samples>0&&P.useMultisampledRTT(A)===!1?N=De.get(A).__webglMultisampledFramebuffer:Array.isArray(Ve)?N=Ve[G]:N=Ve,k.copy(A.viewport),B.copy(A.scissor),I=A.scissorTest}else k.copy(be).multiplyScalar(W).floor(),B.copy(Le).multiplyScalar(W).floor(),I=We;if(G!==0&&(N=Eh),ke.bindFramebuffer(D.FRAMEBUFFER,N)&&q&&ke.drawBuffers(A,N),ke.viewport(k),ke.scissor(B),ke.setScissorTest(I),re){const Ae=De.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ae.__webglTexture,G)}else if(Me){const Ae=De.get(A.texture),ze=F;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ae.__webglTexture,G,ze)}else if(A!==null&&G!==0){const Ae=De.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ae.__webglTexture,G)}b=-1},this.readRenderTargetPixels=function(A,F,G,q,N,re,Me){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=De.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Me!==void 0&&(Te=Te[Me]),Te){ke.bindFramebuffer(D.FRAMEBUFFER,Te);try{const Ae=A.texture,ze=Ae.format,Ve=Ae.type;if(!Ze.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ze.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-q&&G>=0&&G<=A.height-N&&D.readPixels(F,G,q,N,Re.convert(ze),Re.convert(Ve),re)}finally{const Ae=R!==null?De.get(R).__webglFramebuffer:null;ke.bindFramebuffer(D.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(A,F,G,q,N,re,Me){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=De.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Me!==void 0&&(Te=Te[Me]),Te){const Ae=A.texture,ze=Ae.format,Ve=Ae.type;if(!Ze.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ze.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=A.width-q&&G>=0&&G<=A.height-N){ke.bindFramebuffer(D.FRAMEBUFFER,Te);const Ie=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ie),D.bufferData(D.PIXEL_PACK_BUFFER,re.byteLength,D.STREAM_READ),D.readPixels(F,G,q,N,Re.convert(ze),Re.convert(Ve),0);const Je=R!==null?De.get(R).__webglFramebuffer:null;ke.bindFramebuffer(D.FRAMEBUFFER,Je);const it=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Lu(D,it,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ie),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,re),D.deleteBuffer(Ie),D.deleteSync(it),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,F=null,G=0){A.isTexture!==!0&&(Rn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,A=arguments[1]);const q=Math.pow(2,-G),N=Math.floor(A.image.width*q),re=Math.floor(A.image.height*q),Me=F!==null?F.x:0,Te=F!==null?F.y:0;P.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,G,0,0,Me,Te,N,re),ke.unbindTexture()};const Ch=D.createFramebuffer(),Rh=D.createFramebuffer();this.copyTextureToTexture=function(A,F,G=null,q=null,N=0,re=null){A.isTexture!==!0&&(Rn("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,A=arguments[1],F=arguments[2],re=arguments[3]||0,G=null),re===null&&(N!==0?(Rn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),re=N,N=0):re=0);let Me,Te,Ae,ze,Ve,Ie,Je,it,St;const xt=A.isCompressedTexture?A.mipmaps[re]:A.image;if(G!==null)Me=G.max.x-G.min.x,Te=G.max.y-G.min.y,Ae=G.isBox3?G.max.z-G.min.z:1,ze=G.min.x,Ve=G.min.y,Ie=G.isBox3?G.min.z:0;else{const $t=Math.pow(2,-N);Me=Math.floor(xt.width*$t),Te=Math.floor(xt.height*$t),A.isDataArrayTexture?Ae=xt.depth:A.isData3DTexture?Ae=Math.floor(xt.depth*$t):Ae=1,ze=0,Ve=0,Ie=0}q!==null?(Je=q.x,it=q.y,St=q.z):(Je=0,it=0,St=0);const Qe=Re.convert(F.format),Be=Re.convert(F.type);let Ct;F.isData3DTexture?(P.setTexture3D(F,0),Ct=D.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(P.setTexture2DArray(F,0),Ct=D.TEXTURE_2D_ARRAY):(P.setTexture2D(F,0),Ct=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);const nt=D.getParameter(D.UNPACK_ROW_LENGTH),ti=D.getParameter(D.UNPACK_IMAGE_HEIGHT),on=D.getParameter(D.UNPACK_SKIP_PIXELS),Ht=D.getParameter(D.UNPACK_SKIP_ROWS),$n=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,xt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,xt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ze),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ve),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ie);const ft=A.isDataArrayTexture||A.isData3DTexture,jt=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){const $t=De.get(A),It=De.get(F),Nt=De.get($t.__renderTarget),ka=De.get(It.__renderTarget);ke.bindFramebuffer(D.READ_FRAMEBUFFER,Nt.__webglFramebuffer),ke.bindFramebuffer(D.DRAW_FRAMEBUFFER,ka.__webglFramebuffer);for(let zi=0;zi<Ae;zi++)ft&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,De.get(A).__webglTexture,N,Ie+zi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,De.get(F).__webglTexture,re,St+zi)),D.blitFramebuffer(ze,Ve,Me,Te,Je,it,Me,Te,D.DEPTH_BUFFER_BIT,D.NEAREST);ke.bindFramebuffer(D.READ_FRAMEBUFFER,null),ke.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(N!==0||A.isRenderTargetTexture||De.has(A)){const $t=De.get(A),It=De.get(F);ke.bindFramebuffer(D.READ_FRAMEBUFFER,Ch),ke.bindFramebuffer(D.DRAW_FRAMEBUFFER,Rh);for(let Nt=0;Nt<Ae;Nt++)ft?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,$t.__webglTexture,N,Ie+Nt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,$t.__webglTexture,N),jt?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,It.__webglTexture,re,St+Nt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,It.__webglTexture,re),N!==0?D.blitFramebuffer(ze,Ve,Me,Te,Je,it,Me,Te,D.COLOR_BUFFER_BIT,D.NEAREST):jt?D.copyTexSubImage3D(Ct,re,Je,it,St+Nt,ze,Ve,Me,Te):D.copyTexSubImage2D(Ct,re,Je,it,ze,Ve,Me,Te);ke.bindFramebuffer(D.READ_FRAMEBUFFER,null),ke.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else jt?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(Ct,re,Je,it,St,Me,Te,Ae,Qe,Be,xt.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(Ct,re,Je,it,St,Me,Te,Ae,Qe,xt.data):D.texSubImage3D(Ct,re,Je,it,St,Me,Te,Ae,Qe,Be,xt):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,re,Je,it,Me,Te,Qe,Be,xt.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,re,Je,it,xt.width,xt.height,Qe,xt.data):D.texSubImage2D(D.TEXTURE_2D,re,Je,it,Me,Te,Qe,Be,xt);D.pixelStorei(D.UNPACK_ROW_LENGTH,nt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ti),D.pixelStorei(D.UNPACK_SKIP_PIXELS,on),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ht),D.pixelStorei(D.UNPACK_SKIP_IMAGES,$n),re===0&&F.generateMipmaps&&D.generateMipmap(Ct),ke.unbindTexture()},this.copyTextureToTexture3D=function(A,F,G=null,q=null,N=0){return A.isTexture!==!0&&(Rn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,q=arguments[1]||null,A=arguments[2],F=arguments[3],N=arguments[4]||0),Rn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,F,G,q,N)},this.initRenderTarget=function(A){De.get(A).__webglFramebuffer===void 0&&P.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?P.setTextureCube(A,0):A.isData3DTexture?P.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?P.setTexture2DArray(A,0):P.setTexture2D(A,0),ke.unbindTexture()},this.resetState=function(){w=0,C=0,R=null,ke.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}}function uh(){return"ontouchstart"in window||navigator.maxTouchPoints>0||window.matchMedia?.("(pointer: coarse)").matches===!0}class yg{keys=new Set;justPressedKeys=new Set;mouseButtons=new Set;justPressedButtons=new Set;mouseDeltaX=0;mouseDeltaY=0;isPointerLocked=!1;isPlayActive=!1;isTouchMode;sensitivity=.0021;touchSensitivity=.0052;virtualMoveX=0;virtualMoveY=0;virtualAltY=0;virtualFire=!1;virtualBeam=!1;virtualBlinkHeld=!1;virtualDashQueued=!1;virtualJumpQueued=!1;virtualSalvoQueued=!1;virtualBlinkQueued=!1;virtualDeckSwapQueued=!1;virtualClashTapQueued=!1;lastWheelSwapMs=0;lastClientX=null;lastClientY=null;lockFallbackTimer=null;canvas;onActiveChange;constructor(e,t){this.canvas=e,this.onActiveChange=t,this.isTouchMode=uh(),window.addEventListener("keydown",this.handleKeyDown),window.addEventListener("keyup",this.handleKeyUp),window.addEventListener("mousedown",this.handleMouseDown),window.addEventListener("mouseup",this.handleMouseUp),window.addEventListener("mousemove",this.handleMouseMove),window.addEventListener("wheel",this.handleWheel,{passive:!0}),window.addEventListener("contextmenu",this.handleContextMenu),window.addEventListener("blur",this.handleBlur),document.addEventListener("pointerlockchange",this.handlePointerLockChange),document.addEventListener("pointerlockerror",this.handlePointerLockError)}startSession(e){const t=e??this.isTouchMode;if(this.lastClientX=null,this.lastClientY=null,t){this.isPlayActive=!0,this.onActiveChange?.(!0);return}this.requestPointerLock()}requestPointerLock(){if(this.lastClientX=null,this.lastClientY=null,this.lockFallbackTimer!==null&&(window.clearTimeout(this.lockFallbackTimer),this.lockFallbackTimer=null),document.pointerLockElement!==this.canvas&&this.canvas.requestPointerLock){try{const e=this.canvas.requestPointerLock();e&&typeof e.catch=="function"&&e.catch(()=>this.activateFallbackPlay())}catch{this.activateFallbackPlay()}this.lockFallbackTimer=window.setTimeout(()=>{!this.isPointerLocked&&!this.isPlayActive&&this.activateFallbackPlay()},220)}else this.activateFallbackPlay()}activateFallbackPlay(){this.isPlayActive=!0,this.lastClientX=null,this.lastClientY=null,this.onActiveChange?.(!0)}pauseSession(){this.exitPointerLock()}exitPointerLock(){this.lockFallbackTimer!==null&&(window.clearTimeout(this.lockFallbackTimer),this.lockFallbackTimer=null),this.isPlayActive=!1,this.keys.clear(),this.mouseButtons.clear(),this.resetVirtualInputs(),document.pointerLockElement===this.canvas&&document.exitPointerLock?.(),this.onActiveChange?.(!1)}resetVirtualInputs(){this.virtualMoveX=0,this.virtualMoveY=0,this.virtualAltY=0,this.virtualFire=!1,this.virtualBeam=!1,this.virtualBlinkHeld=!1,this.virtualDashQueued=!1,this.virtualJumpQueued=!1,this.virtualSalvoQueued=!1,this.virtualBlinkQueued=!1,this.virtualDeckSwapQueued=!1,this.virtualClashTapQueued=!1}addTouchLookDelta(e,t){if(!this.isPlayActive)return;const i=Math.max(-160,Math.min(160,e)),n=Math.max(-160,Math.min(160,t));this.mouseDeltaX+=i*this.touchSensitivity,this.mouseDeltaY+=n*this.touchSensitivity}triggerVirtualDash(){this.isPlayActive&&(this.virtualDashQueued=!0,this.virtualClashTapQueued=!0)}triggerVirtualJump(){this.isPlayActive&&(this.virtualJumpQueued=!0)}triggerVirtualSalvo(){this.isPlayActive&&(this.virtualSalvoQueued=!0)}triggerVirtualBlink(){this.isPlayActive&&(this.virtualBlinkQueued=!0)}triggerVirtualDeckSwap(){this.isPlayActive&&(this.virtualDeckSwapQueued=!0)}triggerVirtualClashTap(){this.isPlayActive&&(this.virtualClashTapQueued=!0)}isKeyDown(e){return this.keys.has(e)}wasKeyPressed(e){return this.justPressedKeys.has(e)}isMouseDown(e){return this.mouseButtons.has(e)}wasMousePressed(e){return this.justPressedButtons.has(e)}isFireHeld(){return this.mouseButtons.has(0)||this.virtualFire}isBeamChargeHeld(){return this.keys.has("KeyF")||this.keys.has("KeyQ")||this.mouseButtons.has(2)||this.virtualBeam}wasJumpPressed(){return this.justPressedKeys.has("Space")||this.virtualJumpQueued}isSprintHeld(){return this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")}isDescendHeld(){return this.keys.has("ControlLeft")||this.keys.has("ControlRight")||this.keys.has("KeyC")||this.virtualAltY<-.25}isAscendHeld(){return this.keys.has("Space")||this.virtualAltY>.25}wasDashPressed(){return this.justPressedKeys.has("ShiftLeft")||this.justPressedKeys.has("ShiftRight")||this.virtualDashQueued}wasSalvoPressed(){return this.justPressedKeys.has("KeyE")||this.justPressedKeys.has("Digit3")||this.virtualSalvoQueued}wasBlinkPressed(){return this.justPressedKeys.has("KeyX")||this.justPressedKeys.has("Digit2")||this.justPressedKeys.has("KeyB")||this.virtualBlinkQueued}isBlinkHeld(){return this.keys.has("KeyX")||this.keys.has("Digit2")||this.keys.has("KeyB")||this.virtualBlinkHeld}wasDeckSwapPressed(){return this.justPressedKeys.has("KeyZ")||this.justPressedKeys.has("Digit1")||this.virtualDeckSwapQueued}wasClashTapPressed(){return this.justPressedButtons.has(0)||this.justPressedButtons.has(2)||this.justPressedKeys.has("KeyF")||this.justPressedKeys.has("KeyQ")||this.justPressedKeys.has("Space")||this.virtualClashTapQueued}getMoveAxes(){let e=this.virtualMoveX,t=this.virtualMoveY,i=this.virtualAltY;return this.keys.has("KeyD")&&(e+=1),this.keys.has("KeyA")&&(e-=1),this.keys.has("KeyW")&&(t+=1),this.keys.has("KeyS")&&(t-=1),this.keys.has("Space")&&(i+=1),(this.keys.has("ControlLeft")||this.keys.has("ControlRight")||this.keys.has("KeyC"))&&(i-=1),{x:Math.max(-1,Math.min(1,e)),forward:Math.max(-1,Math.min(1,t)),vertical:Math.max(-1,Math.min(1,i))}}consumeMouseDelta(){const e=this.mouseDeltaX,t=this.mouseDeltaY;return this.mouseDeltaX=0,this.mouseDeltaY=0,{x:e,y:t}}endFrame(){this.justPressedKeys.clear(),this.justPressedButtons.clear(),this.virtualDashQueued=!1,this.virtualJumpQueued=!1,this.virtualSalvoQueued=!1,this.virtualBlinkQueued=!1,this.virtualDeckSwapQueued=!1,this.virtualClashTapQueued=!1}handleKeyDown=e=>{if(e.code==="Escape"&&this.isPlayActive&&!this.isPointerLocked){this.exitPointerLock();return}(e.code==="Space"||e.code==="Tab")&&this.isPlayActive&&e.preventDefault(),this.keys.has(e.code)||this.justPressedKeys.add(e.code),this.keys.add(e.code)};handleKeyUp=e=>{this.keys.delete(e.code)};handleMouseDown=e=>{!this.isPlayActive||this.isTouchMode||e.target?.closest(".touch-ui, .hud-top-actions, .menu-overlay")||(this.mouseButtons.has(e.button)||this.justPressedButtons.add(e.button),this.mouseButtons.add(e.button))};handleMouseUp=e=>{this.mouseButtons.delete(e.button)};handleMouseMove=e=>{if(!(!this.isPlayActive||this.isTouchMode))if(this.isPointerLocked){const t=Math.max(-180,Math.min(180,e.movementX)),i=Math.max(-180,Math.min(180,e.movementY));this.mouseDeltaX+=t*this.sensitivity,this.mouseDeltaY+=i*this.sensitivity}else{if(this.lastClientX!==null&&this.lastClientY!==null){const t=Math.max(-120,Math.min(120,e.clientX-this.lastClientX)),i=Math.max(-120,Math.min(120,e.clientY-this.lastClientY));this.mouseDeltaX+=t*this.sensitivity*1.35,this.mouseDeltaY+=i*this.sensitivity*1.35}this.lastClientX=e.clientX,this.lastClientY=e.clientY}};handleWheel=e=>{if(!this.isPlayActive||this.isTouchMode||Math.abs(e.deltaY)<4)return;const t=performance.now();t-this.lastWheelSwapMs<180||(this.lastWheelSwapMs=t,this.virtualDeckSwapQueued=!0)};handleContextMenu=e=>{this.isPlayActive&&e.preventDefault()};handleBlur=()=>{this.keys.clear(),this.mouseButtons.clear(),this.justPressedKeys.clear(),this.justPressedButtons.clear(),this.resetVirtualInputs(),this.lastClientX=null,this.lastClientY=null};handlePointerLockChange=()=>{this.isPointerLocked=document.pointerLockElement===this.canvas,this.isPointerLocked?(this.lockFallbackTimer!==null&&(window.clearTimeout(this.lockFallbackTimer),this.lockFallbackTimer=null),this.isPlayActive=!0):this.isTouchMode||(this.isPlayActive=!1,this.keys.clear(),this.mouseButtons.clear()),this.onActiveChange?.(this.isPlayActive)};handlePointerLockError=()=>{this.activateFallbackPlay()};dispose(){window.removeEventListener("keydown",this.handleKeyDown),window.removeEventListener("keyup",this.handleKeyUp),window.removeEventListener("mousedown",this.handleMouseDown),window.removeEventListener("mouseup",this.handleMouseUp),window.removeEventListener("mousemove",this.handleMouseMove),window.removeEventListener("contextmenu",this.handleContextMenu),window.removeEventListener("blur",this.handleBlur),document.removeEventListener("pointerlockchange",this.handlePointerLockChange),document.removeEventListener("pointerlockerror",this.handlePointerLockError)}}class Mg{ctx=null;masterGain=null;noiseBuffer=null;windGain=null;windFilter=null;muted=!1;deflectPitchIndex=0;lastDeflectTime=0;lastBoltTime=0;chimeScale=[1,1.125,1.25,1.5,1.667,2,2.25];unlock(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.muted?0:.45,this.masterGain.connect(this.ctx.destination),this.noiseBuffer=this.createNoiseBuffer(this.ctx,2),this.setupWindLoop()}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}setMuted(e){this.muted=e,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(e?0:.45,this.ctx.currentTime,.04)}isMuted(){return this.muted}createNoiseBuffer(e,t){const i=Math.floor(e.sampleRate*t),n=e.createBuffer(1,i,e.sampleRate),s=n.getChannelData(0);let a=0,r=0,l=0;for(let c=0;c<i;c++){const h=Math.random()*2-1;a=.997*a+h*.029,r=.985*r+h*.032,l=.95*l+h*.048,s[c]=Math.max(-1,Math.min(1,(a+r+l+h*.18)*1.4))}return n}setupWindLoop(){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer,e.loop=!0;const t=this.ctx.createBiquadFilter();t.type="bandpass",t.frequency.value=340,t.Q.value=1.6;const i=this.ctx.createGain();i.gain.value=0,e.connect(t),t.connect(i),i.connect(this.masterGain),e.start(),this.windFilter=t,this.windGain=i}updateWind(e){if(!this.ctx||!this.windGain||!this.windFilter)return;const t=this.ctx.currentTime,i=Math.max(0,Math.min(1,(e-12)/75));this.windGain.gain.setTargetAtTime(i*.22,t,.08),this.windFilter.frequency.setTargetAtTime(240+i*1450,t,.08)}playSonicDash(){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(210,e),t.frequency.exponentialRampToValueAtTime(38,e+.22),i.gain.setValueAtTime(.65,e),i.gain.exponentialRampToValueAtTime(.001,e+.24),t.connect(i),i.connect(this.masterGain),t.start(e),t.stop(e+.25);const n=this.ctx.createBufferSource();n.buffer=this.noiseBuffer;const s=this.ctx.createBiquadFilter();s.type="highpass",s.frequency.setValueAtTime(1800,e),s.frequency.exponentialRampToValueAtTime(260,e+.26);const a=this.ctx.createGain();a.gain.setValueAtTime(.45,e),a.gain.exponentialRampToValueAtTime(.001,e+.28),n.connect(s),s.connect(a),a.connect(this.masterGain),n.start(e),n.stop(e+.3)}playMagicBolt(e=!1){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime;if(t-this.lastBoltTime<.045)return;this.lastBoltTime=t;const i=this.ctx.createOscillator(),n=this.ctx.createOscillator(),s=this.ctx.createGain(),a=e?620+Math.random()*140:880+Math.random()*180;i.type="sawtooth",i.frequency.setValueAtTime(a,t),i.frequency.exponentialRampToValueAtTime(a*.24,t+.14),n.type="sine",n.frequency.setValueAtTime(a*1.5,t),n.frequency.exponentialRampToValueAtTime(a*.4,t+.12);const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(e?1400:2200,t),r.Q.value=1.4,s.gain.setValueAtTime(e?.15:.2,t),s.gain.exponentialRampToValueAtTime(.001,t+.15),i.connect(r),n.connect(r),r.connect(s),s.connect(this.masterGain),i.start(t),n.start(t),i.stop(t+.16),n.stop(t+.16)}playHexDeflect(e=!1){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime;t-this.lastDeflectTime>.7?this.deflectPitchIndex=0:this.deflectPitchIndex=(this.deflectPitchIndex+1)%this.chimeScale.length,this.lastDeflectTime=t;const i=this.chimeScale[this.deflectPitchIndex],n=(e?780:620)*i,s=this.ctx.createOscillator(),a=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="sine",s.frequency.setValueAtTime(n,t),s.frequency.exponentialRampToValueAtTime(n*1.18,t+.06),a.type="triangle",a.frequency.setValueAtTime(n*2.01,t),a.frequency.exponentialRampToValueAtTime(n*1.45,t+.18),r.gain.setValueAtTime(e?.34:.24,t),r.gain.exponentialRampToValueAtTime(.001,t+(e?.28:.2)),s.connect(r),a.connect(r),r.connect(this.masterGain),s.start(t),a.start(t),s.stop(t+.3),a.stop(t+.3)}playShieldBreak(){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const e=this.ctx.currentTime,t=this.ctx.createBufferSource();t.buffer=this.noiseBuffer;const i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(3400,e),i.frequency.exponentialRampToValueAtTime(700,e+.35),i.Q.value=2;const n=this.ctx.createGain();n.gain.setValueAtTime(.55,e),n.gain.exponentialRampToValueAtTime(.001,e+.38),t.connect(i),i.connect(n),n.connect(this.masterGain),t.start(e),t.stop(e+.4);for(let s=0;s<3;s++){const a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="triangle";const l=1600+s*520;a.frequency.setValueAtTime(l,e+s*.02),a.frequency.exponentialRampToValueAtTime(240+s*80,e+.32),r.gain.setValueAtTime(.16,e+s*.02),r.gain.exponentialRampToValueAtTime(.001,e+.34),a.connect(r),r.connect(this.masterGain),a.start(e+s*.02),a.stop(e+.36)}}playBeamCharge(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(160,e),t.frequency.exponentialRampToValueAtTime(680,e+.85),i.type="sawtooth",i.frequency.setValueAtTime(240,e),i.frequency.exponentialRampToValueAtTime(1020,e+.85);const s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.setValueAtTime(400,e),s.frequency.exponentialRampToValueAtTime(3200,e+.85),n.gain.setValueAtTime(.02,e),n.gain.linearRampToValueAtTime(.24,e+.78),n.gain.exponentialRampToValueAtTime(.001,e+.92),t.connect(s),i.connect(s),s.connect(n),n.connect(this.masterGain),t.start(e),i.start(e),t.stop(e+.94),i.stop(e+.94)}playBeamFire(e=!1){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const t=this.ctx.currentTime,i=e?.95:.55,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(e?150:190,t),n.frequency.exponentialRampToValueAtTime(28,t+i),s.gain.setValueAtTime(e?.8:.55,t),s.gain.exponentialRampToValueAtTime(.001,t+i),n.connect(s),s.connect(this.masterGain),n.start(t),n.stop(t+i+.02);const a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="sawtooth",a.frequency.setValueAtTime(e?220:320,t),a.frequency.exponentialRampToValueAtTime(75,t+i);const l=this.ctx.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(2600,t),l.frequency.exponentialRampToValueAtTime(360,t+i),r.gain.setValueAtTime(e?.34:.22,t),r.gain.exponentialRampToValueAtTime(.001,t+i),a.connect(l),l.connect(r),r.connect(this.masterGain),a.start(t),a.stop(t+i+.02);const c=this.ctx.createBufferSource();c.buffer=this.noiseBuffer;const h=this.ctx.createGain();h.gain.setValueAtTime(e?.5:.3,t),h.gain.exponentialRampToValueAtTime(.001,t+i),c.connect(l),l.connect(h),h.connect(this.masterGain),c.start(t),c.stop(t+i+.02)}playExplosion(e=1){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const t=this.ctx.currentTime,i=Math.min(1.6,.55+e*.45),n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(115+e*18,t),n.frequency.exponentialRampToValueAtTime(22,t+i*.85),s.gain.setValueAtTime(Math.min(.95,.45+e*.25),t),s.gain.exponentialRampToValueAtTime(.001,t+i),n.connect(s),s.connect(this.masterGain),n.start(t),n.stop(t+i+.02);const a=this.ctx.createBufferSource();a.buffer=this.noiseBuffer;const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(1500+e*500,t),r.frequency.exponentialRampToValueAtTime(120,t+i);const l=this.ctx.createGain();l.gain.setValueAtTime(Math.min(.75,.35+e*.2),t),l.gain.exponentialRampToValueAtTime(.001,t+i),a.connect(r),r.connect(l),l.connect(this.masterGain),a.start(t),a.stop(t+i+.02)}playImpactFrameSnap(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="square",t.frequency.setValueAtTime(92,e),t.frequency.exponentialRampToValueAtTime(26,e+.16),i.gain.setValueAtTime(.55,e),i.gain.exponentialRampToValueAtTime(.001,e+.18),t.connect(i),i.connect(this.masterGain),t.start(e),t.stop(e+.2)}playPerfectDodge(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(165,e),t.frequency.exponentialRampToValueAtTime(34,e+.34),i.gain.setValueAtTime(.55,e),i.gain.exponentialRampToValueAtTime(.001,e+.38),t.connect(i),i.connect(this.masterGain),t.start(e),t.stop(e+.4),[980,1480,1975].forEach((s,a)=>{if(!this.ctx||!this.masterGain)return;const r=this.ctx.createOscillator(),l=this.ctx.createGain();r.type=a===2?"sine":"triangle",r.frequency.setValueAtTime(s,e+a*.032),r.frequency.exponentialRampToValueAtTime(s*1.12,e+.38),l.gain.setValueAtTime(.001,e+a*.032),l.gain.linearRampToValueAtTime(.24-a*.04,e+a*.032+.015),l.gain.exponentialRampToValueAtTime(.001,e+.44),r.connect(l),l.connect(this.masterGain),r.start(e+a*.032),r.stop(e+.46)})}playWallKick(){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(145,e),t.frequency.exponentialRampToValueAtTime(42,e+.16),i.gain.setValueAtTime(.7,e),i.gain.exponentialRampToValueAtTime(.001,e+.18),t.connect(i),i.connect(this.masterGain),t.start(e),t.stop(e+.2);const n=this.ctx.createBufferSource();n.buffer=this.noiseBuffer;const s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(1400,e),s.frequency.exponentialRampToValueAtTime(420,e+.18),s.Q.value=1.2;const a=this.ctx.createGain();a.gain.setValueAtTime(.5,e),a.gain.exponentialRampToValueAtTime(.001,e+.2),n.connect(s),s.connect(a),a.connect(this.masterGain),n.start(e),n.stop(e+.22)}playBeamClashPulse(e){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const t=this.ctx.currentTime,i=210+Math.max(0,Math.min(1,e))*340,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sawtooth",n.frequency.setValueAtTime(i,t),n.frequency.exponentialRampToValueAtTime(i*1.32,t+.11);const a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.value=1900,s.gain.setValueAtTime(.24,t),s.gain.exponentialRampToValueAtTime(.001,t+.14),n.connect(a),a.connect(s),s.connect(this.masterGain),n.start(t),n.stop(t+.15)}playBeamClashFinish(e){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime;this.playExplosion(1.9);const i=this.ctx.createOscillator(),n=this.ctx.createGain();i.type=e?"triangle":"sawtooth",i.frequency.setValueAtTime(e?520:180,t),i.frequency.exponentialRampToValueAtTime(e?1240:38,t+.36),n.gain.setValueAtTime(.36,t),n.gain.exponentialRampToValueAtTime(.001,t+.42),i.connect(n),n.connect(this.masterGain),i.start(t),i.stop(t+.44)}playSalvoSummon(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime;[660,880,1100,1320,1760].forEach((i,n)=>{if(!this.ctx||!this.masterGain)return;const s=this.ctx.createOscillator(),a=this.ctx.createGain();s.type=n%2===0?"triangle":"sine";const r=e+n*.028;s.frequency.setValueAtTime(i,r),s.frequency.exponentialRampToValueAtTime(i*1.18,r+.22),a.gain.setValueAtTime(.001,r),a.gain.linearRampToValueAtTime(.16,r+.012),a.gain.exponentialRampToValueAtTime(.001,r+.28),s.connect(a),a.connect(this.masterGain),s.start(r),s.stop(r+.3)})}playCageLock(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime;for(let t=0;t<3;t++){const i=this.ctx.createOscillator(),n=this.ctx.createGain();i.type="sawtooth";const s=e+t*.09;i.frequency.setValueAtTime(420+t*190,s),i.frequency.exponentialRampToValueAtTime(860+t*240,s+.16);const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.value=1500,a.Q.value=2,n.gain.setValueAtTime(.18,s),n.gain.exponentialRampToValueAtTime(.001,s+.22),i.connect(a),a.connect(n),n.connect(this.masterGain),i.start(s),i.stop(s+.24)}}playSkyfallSummon(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(115,e),t.frequency.exponentialRampToValueAtTime(42,e+.85);const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(680,e),n.frequency.exponentialRampToValueAtTime(180,e+.85),i.gain.setValueAtTime(.45,e),i.gain.exponentialRampToValueAtTime(.001,e+.9),t.connect(n),n.connect(i),i.connect(this.masterGain),t.start(e),t.stop(e+.92);const s=this.ctx.createOscillator(),a=this.ctx.createGain();s.type="sine",s.frequency.setValueAtTime(740,e),s.frequency.exponentialRampToValueAtTime(520,e+.78),a.gain.setValueAtTime(.18,e),a.gain.exponentialRampToValueAtTime(.001,e+.82),s.connect(a),a.connect(this.masterGain),s.start(e),s.stop(e+.84)}playBlinkAimStart(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(520,e),t.frequency.exponentialRampToValueAtTime(340,e+.16),i.gain.setValueAtTime(.001,e),i.gain.linearRampToValueAtTime(.16,e+.03),i.gain.exponentialRampToValueAtTime(.001,e+.18),t.connect(i),i.connect(this.masterGain),t.start(e),t.stop(e+.2)}playArcaneBlink(e="warp"){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime,i=this.ctx.createOscillator(),n=this.ctx.createGain();if(i.type="sine",i.frequency.setValueAtTime(52,t),i.frequency.exponentialRampToValueAtTime(e==="ambush"?240:185,t+.045),i.frequency.exponentialRampToValueAtTime(34,t+.24),n.gain.setValueAtTime(.08,t),n.gain.linearRampToValueAtTime(.56,t+.048),n.gain.exponentialRampToValueAtTime(.001,t+.28),i.connect(n),n.connect(this.masterGain),i.start(t),i.stop(t+.3),this.noiseBuffer){const a=this.ctx.createBufferSource();a.buffer=this.noiseBuffer;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(e==="phase"?5400:4200,t+.03),r.frequency.exponentialRampToValueAtTime(920,t+.22),r.Q.value=3.6;const l=this.ctx.createGain();l.gain.setValueAtTime(.38,t+.03),l.gain.exponentialRampToValueAtTime(.001,t+.24),a.connect(r),r.connect(l),l.connect(this.masterGain),a.start(t+.03),a.stop(t+.25)}(e==="ambush"?[880,1318,1760,2637]:e==="phase"?[740,1174,1661,2217]:[659,987,1480,2093]).forEach((a,r)=>{if(!this.ctx||!this.masterGain)return;const l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=r===0?"sine":"triangle";const h=t+.038+r*.016;l.frequency.setValueAtTime(a,h),l.frequency.exponentialRampToValueAtTime(a*1.12,h+.22),c.gain.setValueAtTime(.15-r*.022,h),c.gain.exponentialRampToValueAtTime(.001,h+.28),l.connect(c),c.connect(this.masterGain),l.start(h),l.stop(h+.3)})}playDecoyShatter(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime;[1480,1980,2640,3120].forEach((i,n)=>{if(!this.ctx||!this.masterGain)return;const s=this.ctx.createOscillator(),a=this.ctx.createGain();s.type="triangle";const r=e+n*.02;s.frequency.setValueAtTime(i,r),s.frequency.exponentialRampToValueAtTime(i*.78,r+.2),a.gain.setValueAtTime(.12,r),a.gain.exponentialRampToValueAtTime(.001,r+.22),s.connect(a),a.connect(this.masterGain),s.start(r),s.stop(r+.24)})}playGrimoireSwap(e){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime;if(this.noiseBuffer){const n=this.ctx.createBufferSource();n.buffer=this.noiseBuffer;const s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(e?1600:1200,t),s.frequency.exponentialRampToValueAtTime(e?2800:3400,t+.14),s.Q.value=2.2;const a=this.ctx.createGain();a.gain.setValueAtTime(.001,t),a.gain.linearRampToValueAtTime(.18,t+.025),a.gain.exponentialRampToValueAtTime(.001,t+.16),n.connect(s),s.connect(a),a.connect(this.masterGain),n.start(t),n.stop(t+.18)}(e?[587.3,739.9,1174.6]:[523.25,783.99,1318.5]).forEach((n,s)=>{if(!this.ctx||!this.masterGain)return;const a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type=s===0?"triangle":"sine";const l=t+s*.032;a.frequency.setValueAtTime(n,l),a.frequency.exponentialRampToValueAtTime(n*1.03,l+.24),r.gain.setValueAtTime(.001,l),r.gain.linearRampToValueAtTime(.14-s*.02,l+.014),r.gain.exponentialRampToValueAtTime(.001,l+.28),a.connect(r),r.connect(this.masterGain),a.start(l),a.stop(l+.3)})}playDismantleCharge(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(340,e),t.frequency.exponentialRampToValueAtTime(1480,e+.44);const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(1200,e),n.frequency.exponentialRampToValueAtTime(3600,e+.44),n.Q.value=5.5,i.gain.setValueAtTime(.001,e),i.gain.linearRampToValueAtTime(.16,e+.08),i.gain.exponentialRampToValueAtTime(.001,e+.48),t.connect(n),n.connect(i),i.connect(this.masterGain),t.start(e),t.stop(e+.5)}playDismantleRelease(e){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime;if(this.noiseBuffer){const r=this.ctx.createBufferSource();r.buffer=this.noiseBuffer;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(5200,t),l.frequency.exponentialRampToValueAtTime(1100,t+.22),l.Q.value=1.6;const c=this.ctx.createGain();c.gain.setValueAtTime(.52,t),c.gain.exponentialRampToValueAtTime(.001,t+.26),r.connect(l),l.connect(c),c.connect(this.masterGain),r.start(t),r.stop(t+.28)}const i=this.ctx.createOscillator(),n=this.ctx.createGain();i.type="triangle",i.frequency.setValueAtTime(2480,t),i.frequency.exponentialRampToValueAtTime(1320,t+.34),n.gain.setValueAtTime(.24,t),n.gain.exponentialRampToValueAtTime(.001,t+.36),i.connect(n),n.connect(this.masterGain),i.start(t),i.stop(t+.38);const s=this.ctx.createOscillator(),a=this.ctx.createGain();if(s.type="sine",s.frequency.setValueAtTime(145,t+.04),s.frequency.exponentialRampToValueAtTime(28,t+.52),a.gain.setValueAtTime(.001,t),a.gain.linearRampToValueAtTime(.62,t+.055),a.gain.exponentialRampToValueAtTime(.001,t+.56),s.connect(a),a.connect(this.masterGain),s.start(t),s.stop(t+.58),e>0&&this.noiseBuffer){const r=this.ctx.createBufferSource();r.buffer=this.noiseBuffer;const l=this.ctx.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(420,t+.14),l.frequency.exponentialRampToValueAtTime(95,t+.78);const c=this.ctx.createGain();c.gain.setValueAtTime(.001,t+.12),c.gain.linearRampToValueAtTime(.32,t+.22),c.gain.exponentialRampToValueAtTime(.001,t+.82),r.connect(l),l.connect(c),c.connect(this.masterGain),r.start(t+.12),r.stop(t+.85)}}playCleaveRazor(e=!1){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime;if(this.noiseBuffer){const a=this.ctx.createBufferSource();a.buffer=this.noiseBuffer;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(e?6400:5200,t),r.frequency.exponentialRampToValueAtTime(1400,t+.085),r.Q.value=2.4;const l=this.ctx.createGain();l.gain.setValueAtTime(e?.28:.2,t),l.gain.exponentialRampToValueAtTime(.001,t+.095),a.connect(r),r.connect(l),l.connect(this.masterGain),a.start(t),a.stop(t+.1)}const i=this.ctx.createOscillator(),n=this.ctx.createGain();i.type="triangle";const s=(e?2600:2100)+Math.random()*420;i.frequency.setValueAtTime(s,t),i.frequency.exponentialRampToValueAtTime(680,t+.075),n.gain.setValueAtTime(e?.13:.09,t),n.gain.exponentialRampToValueAtTime(.001,t+.08),i.connect(n),n.connect(this.masterGain),i.start(t),i.stop(t+.085)}playCleaveWebEtch(e=!1){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime,i=e?5:4;for(let n=0;n<i;n++){const s=n*.032,a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="sawtooth";const l=3200+n*380+(e?500:0);a.frequency.setValueAtTime(l,t+s),a.frequency.exponentialRampToValueAtTime(1150,t+s+.028),r.gain.setValueAtTime(.095,t+s),r.gain.exponentialRampToValueAtTime(.001,t+s+.032),a.connect(r),r.connect(this.masterGain),a.start(t+s),a.stop(t+s+.036)}if(this.noiseBuffer){const n=this.ctx.createBufferSource();n.buffer=this.noiseBuffer;const s=this.ctx.createBiquadFilter();s.type="highpass",s.frequency.setValueAtTime(3400,t);const a=this.ctx.createGain();a.gain.setValueAtTime(.18,t),a.gain.exponentialRampToValueAtTime(.001,t+.15),n.connect(s),s.connect(a),a.connect(this.masterGain),n.start(t),n.stop(t+.16)}}playCleaveShatter(e,t=!1){if(!this.ctx||!this.masterGain)return;const i=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();if(n.type="sine",n.frequency.setValueAtTime(e?210:165,i),n.frequency.exponentialRampToValueAtTime(38,i+.19),s.gain.setValueAtTime(t?.44:.34,i),s.gain.exponentialRampToValueAtTime(.001,i+.21),n.connect(s),s.connect(this.masterGain),n.start(i),n.stop(i+.22),this.noiseBuffer){const a=this.ctx.createBufferSource();a.buffer=this.noiseBuffer;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(e?3800:1600,i),r.frequency.exponentialRampToValueAtTime(e?1200:380,i+.24),r.Q.value=1.1;const l=this.ctx.createGain();l.gain.setValueAtTime(t?.38:.28,i),l.gain.exponentialRampToValueAtTime(.001,i+.26),a.connect(r),r.connect(l),l.connect(this.masterGain),a.start(i),a.stop(i+.28)}}playBuildingCollapse(e=.75){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const t=this.ctx.currentTime,i=this.ctx.createBufferSource();i.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(290,t),n.frequency.exponentialRampToValueAtTime(68,t+.55);const s=this.ctx.createGain();s.gain.setValueAtTime(.38*e,t),s.gain.exponentialRampToValueAtTime(.001,t+.6),i.connect(n),n.connect(s),s.connect(this.masterGain),i.start(t),i.stop(t+.62)}}class Sg{renderer;sceneRT;bloomRT1;bloomRT2;quadScene;quadCamera;quadMesh;brightPassMat;blurPassMat;compositeMat;impactStyle="none";impactTimer=0;impactDuration=.16;impactCenter=new ge(.5,.5);impactSeed=0;chromaStrength=0;flashStrength=0;speedLinesStrength=0;impactDustStrength=0;spaceWarpTimer=0;spaceWarpDur=.36;slashAngle=0;blinkWarpTimer=0;blinkWarpDur=.34;blinkAimActive=0;elapsedTime=0;bloomScale;constructor(e,t,i,n=!1){this.renderer=e,this.bloomScale=n?.32:.42;const a=e.capabilities.isWebGL2&&(e.extensions.has("EXT_color_buffer_float")||e.extensions.has("EXT_color_buffer_half_float"))?Yn:di,r={minFilter:Vt,magFilter:Vt,format:Yt,type:a,depthBuffer:!0},l={minFilter:Vt,magFilter:Vt,format:Yt,type:a,depthBuffer:!1};this.sceneRT=new hi(t,i,r);const c=Math.max(2,Math.floor(t*this.bloomScale)),h=Math.max(2,Math.floor(i*this.bloomScale));this.bloomRT1=new hi(c,h,l),this.bloomRT2=new hi(c,h,l),this.quadScene=new Zc,this.quadCamera=new Dr(-1,1,1,-1,0,1);const u=`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `;this.brightPassMat=new He({uniforms:{tDiffuse:{value:null},uThreshold:{value:.72}},vertexShader:u,fragmentShader:`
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
      `,depthTest:!1,depthWrite:!1}),this.blurPassMat=new He({uniforms:{tDiffuse:{value:null},uDirection:{value:new ge(1/c,0)}},vertexShader:u,fragmentShader:`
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
      `,depthTest:!1,depthWrite:!1}),this.compositeMat=new He({uniforms:{tScene:{value:null},tBloom:{value:null},uResolution:{value:new ge(t,i)},uTime:{value:0},uBloomStrength:{value:.78},uChroma:{value:0},uFlash:{value:0},uSpeedLines:{value:0},uImpactDust:{value:0},uSpaceWarp:{value:0},uSlashAngle:{value:0},uBlinkWarp:{value:0},uBlinkAim:{value:0},uImpactMode:{value:0},uImpactFade:{value:1},uImpactCenter:{value:new ge(.5,.5)},uImpactSeed:{value:0}},vertexShader:u,fragmentShader:`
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
      `,depthTest:!1,depthWrite:!1});const d=new pt(2,2);this.quadMesh=new ee(d,this.compositeMat),this.quadScene.add(this.quadMesh)}triggerImpactFrame(e,t=.17,i,n){if(this.impactStyle=e,this.impactDuration=Math.max(.11,t),this.impactTimer=this.impactDuration,this.impactSeed=Math.random()*100,i&&n){const s=i.clone().project(n);this.impactCenter.set(z.clamp(s.x*.5+.5,.12,.88),z.clamp(s.y*.5+.5,.12,.88))}else this.impactCenter.set(.5,.5);this.chromaStrength=Math.max(this.chromaStrength,1.35)}triggerDismantleImpact(e=0,t=.24){this.impactStyle="dismantle",this.impactDuration=Math.max(.18,t),this.impactTimer=this.impactDuration,this.impactSeed=Math.random()*100,this.impactCenter.set(.5,.5),this.slashAngle=e,this.spaceWarpTimer=this.spaceWarpDur+this.impactDuration*.82,this.chromaStrength=Math.max(this.chromaStrength,1.85)}triggerBlinkWarp(){this.blinkWarpTimer=this.blinkWarpDur,this.chromaStrength=Math.max(this.chromaStrength,1.35),this.flashStrength=Math.max(this.flashStrength,.14)}setBlinkAimTint(e){this.blinkAimActive=z.clamp(e,0,1)}addChromaPunch(e){this.chromaStrength=Math.min(2,Math.max(this.chromaStrength,e))}addFlash(e){this.flashStrength=Math.min(1,Math.max(this.flashStrength,e))}setSpeedLines(e){this.speedLinesStrength=z.clamp(e,0,1)}addImpactDust(e){this.impactDustStrength=Math.min(1,Math.max(this.impactDustStrength,e))}update(e){this.elapsedTime+=e,this.chromaStrength=Math.max(0,this.chromaStrength-e*5.2),this.flashStrength=Math.max(0,this.flashStrength-e*6.5),this.impactDustStrength=Math.max(0,this.impactDustStrength-e*1.75),this.spaceWarpTimer>0&&(this.spaceWarpTimer=Math.max(0,this.spaceWarpTimer-e)),this.blinkWarpTimer>0&&(this.blinkWarpTimer=Math.max(0,this.blinkWarpTimer-e)),this.impactTimer>0&&(this.impactTimer=Math.max(0,this.impactTimer-e),this.impactTimer<=0&&(this.impactStyle="none"))}setQuality(e,t,i){e==="high"?(this.bloomScale=.44,this.compositeMat.uniforms.uBloomStrength.value=.8):e==="balanced"?(this.bloomScale=.3,this.compositeMat.uniforms.uBloomStrength.value=.72):(this.bloomScale=.2,this.compositeMat.uniforms.uBloomStrength.value=.56),this.resize(t,i)}resize(e,t){this.sceneRT.setSize(e,t);const i=Math.max(2,Math.floor(e*this.bloomScale)),n=Math.max(2,Math.floor(t*this.bloomScale));this.bloomRT1.setSize(i,n),this.bloomRT2.setSize(i,n),this.compositeMat.uniforms.uResolution.value.set(e,t)}render(e,t){this.renderer.setRenderTarget(this.sceneRT),this.renderer.clear(),this.renderer.render(e,t),this.quadMesh.material=this.brightPassMat,this.brightPassMat.uniforms.tDiffuse.value=this.sceneRT.texture,this.renderer.setRenderTarget(this.bloomRT1),this.renderer.render(this.quadScene,this.quadCamera);const i=this.bloomRT1.width,n=this.bloomRT1.height;this.quadMesh.material=this.blurPassMat,this.blurPassMat.uniforms.tDiffuse.value=this.bloomRT1.texture,this.blurPassMat.uniforms.uDirection.value.set(1.6/i,0),this.renderer.setRenderTarget(this.bloomRT2),this.renderer.render(this.quadScene,this.quadCamera),this.blurPassMat.uniforms.tDiffuse.value=this.bloomRT2.texture,this.blurPassMat.uniforms.uDirection.value.set(0,1.6/n),this.renderer.setRenderTarget(this.bloomRT1),this.renderer.render(this.quadScene,this.quadCamera),this.quadMesh.material=this.compositeMat;const s=this.compositeMat.uniforms;s.tScene.value=this.sceneRT.texture,s.tBloom.value=this.bloomRT1.texture,s.uTime.value=this.elapsedTime,s.uChroma.value=this.chromaStrength,s.uFlash.value=this.flashStrength,s.uSpeedLines.value=this.speedLinesStrength,s.uImpactDust.value=this.impactDustStrength;const a=this.impactTimer<=0&&this.spaceWarpTimer>0?z.clamp(this.spaceWarpTimer/this.spaceWarpDur,0,1):0;s.uSpaceWarp.value=a,s.uSlashAngle.value=this.slashAngle,s.uBlinkWarp.value=this.blinkWarpTimer>0?z.clamp(this.blinkWarpTimer/this.blinkWarpDur,0,1):0,s.uBlinkAim.value=this.blinkAimActive,s.uImpactCenter.value.copy(this.impactCenter);let r=0,l=1,c=this.impactSeed;if(this.impactTimer>0&&this.impactStyle!=="none"){const h=1-this.impactTimer/Math.max(.001,this.impactDuration);this.impactStyle==="dismantle"?h<.25?r=11:h<.43?(r=12,c+=4.2):h<.79?(r=13,c+=h>.62?12.1:7.4):(r=14,l=1-(h-.79)/.21):this.impactStyle==="halftone"?h<.25?r=1:h<.44?(r=2,c+=3.7):h<.78?(r=3,c+=h>.62?11.4:7.1):(r=4,l=1-(h-.78)/.22):h<.34?r=1:h<.76?(r=3,c+=6.3):(r=4,l=1-(h-.76)/.24)}s.uImpactMode.value=r,s.uImpactFade.value=z.clamp(l,0,1),s.uImpactSeed.value=c,this.renderer.setRenderTarget(null),this.renderer.render(this.quadScene,this.quadCamera)}dispose(){this.sceneRT.dispose(),this.bloomRT1.dispose(),this.bloomRT2.dispose(),this.brightPassMat.dispose(),this.blurPassMat.dispose(),this.compositeMat.dispose()}}class _g{arenaHalfSize=560;maxAltitude=320;obstacles=[];skyMesh;skyMat;hemiLight;sunLight;fog;floorMat;ambientGeo;ambientMat;maxAmbientParticles=320;tmpInvMat=new qe;tmpLocalPos=new x;tmpLocalClosest=new x;tmpLocalDiff=new x;tmpWorldDiff=new x;tmpInvQuat=new gt;tmpRayOriginLocal=new x;tmpRayDirLocal=new x;tmpRayNormLocal=new x;meshRaycaster=new Id;tmpNormMat=new Ge;tmpTriA=new x;tmpTriB=new x;tmpTriC=new x;tmpTriEdge1=new x;tmpTriEdge2=new x;tmpTriNormal=new x;tmpTriClosest=new x;tmpBestClosest=new x;tmpBestFaceNormal=new x;tmpBestInsideNormal=new x;tmpGeomCenter=new x;tmpTriObj=new Ot;tmpDownOrigin=new x;tmpDownDir=new x(0,-1,0);constructor(e,t=!1){this.hemiLight=new Rd(13624575,6778749,.96),e.add(this.hemiLight),this.sunLight=new Dd(16775148,1.65),this.sunLight.position.set(240,410,185),this.sunLight.castShadow=!0;const i=t?1024:2048;this.sunLight.shadow.mapSize.set(i,i),this.sunLight.shadow.camera.near=25,this.sunLight.shadow.camera.far=1280;const n=440;this.sunLight.shadow.camera.left=-n,this.sunLight.shadow.camera.right=n,this.sunLight.shadow.camera.top=n,this.sunLight.shadow.camera.bottom=-n,this.sunLight.shadow.bias=-5e-4,e.add(this.sunLight),this.fog=new Tr(10139092,52e-5),e.fog=this.fog,this.skyMat=new He({side:Ut,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uSeaCol:{value:new xe(.22,.36,.54)},uHorizonCol:{value:new xe(.72,.83,.95)},uMidSky:{value:new xe(.29,.49,.77)},uZenithCol:{value:new xe(.17,.35,.65)},uCloudShade:{value:new xe(.72,.8,.9)},uCloudLit:{value:new xe(.99,.99,1)},uSunDir:{value:new x(.48,.76,.38).normalize()},uSunCol:{value:new xe(1,.96,.86)},uSunStrength:{value:.32},uEclipse:{value:0}},vertexShader:`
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
      `}),this.skyMesh=new ee(new ai(2250,32,20),this.skyMat),e.add(this.skyMesh);const s=this.createGridTexture(),a=new pt(this.arenaHalfSize*2,this.arenaHalfSize*2);this.floorMat=new zt({map:s,roughness:.88,metalness:.04,color:14604754});const r=new ee(a,this.floorMat);r.rotation.x=-Math.PI/2,r.receiveShadow=!0,e.add(r),this.buildMonoliths(e);const l=this.maxAmbientParticles,c=new Float32Array(l*3),h=new Float32Array(l*3);for(let d=0;d<l;d++)c[d*3+0]=(Math.random()-.5)*760,c[d*3+1]=Math.random()*210,c[d*3+2]=(Math.random()-.5)*760,h[d*3+0]=Math.random(),h[d*3+1]=.6+Math.random()*1.25,h[d*3+2]=Math.random()*Math.PI*2;this.ambientGeo=new dt,this.ambientGeo.setAttribute("position",new Rt(c,3)),this.ambientGeo.setAttribute("aSeed",new Rt(h,3)),this.ambientMat=new He({transparent:!0,depthWrite:!1,blending:Ue,uniforms:{uTime:{value:0},uColorA:{value:new xe(16777215)},uColorB:{value:new xe(16773576)},uRiseSpeed:{value:1.4},uDriftAmp:{value:3.4},uShape:{value:0},uAlpha:{value:.48}},vertexShader:`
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
      `});const u=new ud(this.ambientGeo,this.ambientMat);u.frustumCulled=!1,e.add(u)}setQualityScale(e){const t=Math.max(80,Math.round(this.maxAmbientParticles*z.clamp(e,.35,1)));this.ambientGeo.setDrawRange(0,t)}setTheme(e){const t=this.skyMat.uniforms;e==="sunset"?(t.uSeaCol.value.setRGB(.28,.16,.24),t.uHorizonCol.value.setRGB(1,.56,.28),t.uMidSky.value.setRGB(.72,.28,.38),t.uZenithCol.value.setRGB(.16,.14,.34),t.uCloudShade.value.setRGB(.46,.24,.34),t.uCloudLit.value.setRGB(1,.78,.46),t.uSunDir.value.set(.68,.24,-.68).normalize(),t.uSunCol.value.setRGB(1,.78,.42),t.uSunStrength.value=.85,t.uEclipse.value=0,this.hemiLight.color.setHex(16758914),this.hemiLight.groundColor.setHex(4864070),this.hemiLight.intensity=.94,this.sunLight.color.setHex(16752726),this.sunLight.intensity=1.9,this.sunLight.position.set(340,155,-310),this.fog.color.setHex(12085340),this.fog.density=62e-5,this.floorMat.color.setHex(13216672),this.ambientMat&&(this.ambientMat.uniforms.uColorA.value.setHex(16747563),this.ambientMat.uniforms.uColorB.value.setHex(16769140),this.ambientMat.uniforms.uRiseSpeed.value=6.2,this.ambientMat.uniforms.uDriftAmp.value=4,this.ambientMat.uniforms.uShape.value=0,this.ambientMat.uniforms.uAlpha.value=.82)):e==="eclipse"?(t.uSeaCol.value.setRGB(.05,.06,.14),t.uHorizonCol.value.setRGB(.16,.12,.3),t.uMidSky.value.setRGB(.07,.07,.2),t.uZenithCol.value.setRGB(.02,.02,.09),t.uCloudShade.value.setRGB(.08,.07,.18),t.uCloudLit.value.setRGB(.28,.22,.46),t.uSunDir.value.set(.08,.42,-.9).normalize(),t.uSunCol.value.setRGB(.88,.65,1),t.uSunStrength.value=.45,t.uEclipse.value=1,this.hemiLight.color.setHex(7239864),this.hemiLight.groundColor.setHex(1777196),this.hemiLight.intensity=.76,this.sunLight.color.setHex(12568831),this.sunLight.intensity=1.15,this.sunLight.position.set(110,290,-340),this.fog.color.setHex(1775668),this.fog.density=72e-5,this.floorMat.color.setHex(7304328),this.ambientMat&&(this.ambientMat.uniforms.uColorA.value.setHex(10313471),this.ambientMat.uniforms.uColorB.value.setHex(6746367),this.ambientMat.uniforms.uRiseSpeed.value=2.8,this.ambientMat.uniforms.uDriftAmp.value=4.6,this.ambientMat.uniforms.uShape.value=1,this.ambientMat.uniforms.uAlpha.value=.88)):(t.uSeaCol.value.setRGB(.22,.36,.54),t.uHorizonCol.value.setRGB(.72,.83,.95),t.uMidSky.value.setRGB(.29,.49,.77),t.uZenithCol.value.setRGB(.17,.35,.65),t.uCloudShade.value.setRGB(.72,.8,.9),t.uCloudLit.value.setRGB(.99,.99,1),t.uSunDir.value.set(.48,.76,.38).normalize(),t.uSunCol.value.setRGB(1,.96,.86),t.uSunStrength.value=.32,t.uEclipse.value=0,this.hemiLight.color.setHex(13624575),this.hemiLight.groundColor.setHex(6778749),this.hemiLight.intensity=.96,this.sunLight.color.setHex(16775148),this.sunLight.intensity=1.65,this.sunLight.position.set(240,410,185),this.fog.color.setHex(10139092),this.fog.density=52e-5,this.floorMat.color.setHex(14604754),this.ambientMat&&(this.ambientMat.uniforms.uColorA.value.setHex(16777215),this.ambientMat.uniforms.uColorB.value.setHex(16773576),this.ambientMat.uniforms.uRiseSpeed.value=1.4,this.ambientMat.uniforms.uDriftAmp.value=3.4,this.ambientMat.uniforms.uShape.value=0,this.ambientMat.uniforms.uAlpha.value=.48))}createGridTexture(){const t=document.createElement("canvas");t.width=512,t.height=512;const i=t.getContext("2d");i.fillStyle="#d8d3cb",i.fillRect(0,0,512,512),i.fillStyle="rgba(0,0,0,0.018)";for(let a=0;a<600;a++)i.fillRect(Math.random()*512,Math.random()*512,2,2);i.strokeStyle="rgba(70, 76, 88, 0.22)",i.lineWidth=2;const n=512/4;for(let a=0;a<=4;a++){const r=a*n;i.beginPath(),i.moveTo(r,0),i.lineTo(r,512),i.stroke(),i.beginPath(),i.moveTo(0,r),i.lineTo(512,r),i.stroke()}i.strokeStyle="rgba(55, 62, 74, 0.34)",i.lineWidth=4,i.strokeRect(0,0,512,512);const s=new Cr(t);return s.wrapS=xs,s.wrapT=xs,s.repeat.set(136,136),s.anisotropy=8,s}buildMonoliths(e){const t=new zt({color:4541529,roughness:.78,metalness:.08,side:Fe}),i=new zt({color:3357254,roughness:.84,metalness:.06,side:Fe}),n=new zt({color:5660526,roughness:.74,metalness:.09,side:Fe}),s=(d,f,m,v,g,p,M=t,y=0,S=0)=>{const E=new wt(v,g,p);E.computeBoundingBox();const w=new ee(E,M);w.position.set(d,f+g*.5,m),y!==0&&(w.rotation.z=y),S!==0&&(w.rotation.y=S),w.castShadow=!0,w.receiveShadow=!0,w.updateMatrixWorld(!0),e.add(w);const C=new fi().setFromObject(w),R=new x,b=new x;C.getCenter(R),C.getSize(b);const _=Math.abs(y)>.001||Math.abs(S)>.001;return this.obstacles.push({box:C,center:R,size:b,mesh:w,isRotated:_}),w};s(0,0,-210,96,142,72,t),s(-72,86,-210,76,54,72,i),s(168,0,-182,82,168,72,t),s(-172,0,-168,86,152,74,i);const a=[[-126,0,-56,68,86,58,1],[-126,0,6,68,26,48,2],[130,0,-64,64,82,56,0],[96,0,-132,54,48,52,1],[-96,0,-136,56,56,52,0],[108,0,48,58,44,54,1],[-114,0,74,62,52,56,0],[74,0,-34,38,22,36,2],[-76,0,32,42,24,38,1],[68,0,118,54,36,48,0],[-72,0,134,56,46,50,1]],r=[t,i,n];for(const[d,f,m,v,g,p,M]of a)s(d,f,m,v,g,p,r[M]);const l=new zt({color:6121078,roughness:.74,metalness:.09,side:Fe}),c=[[-46,-6,14,52],[46,-6,14,56],[-64,-76,15,62],[64,-76,15,58],[-52,64,13.5,48],[52,64,13.5,50]];for(const[d,f,m,v]of c){const g=new wt(m,v,m);g.computeBoundingBox();const p=new ee(g,l);p.position.set(d,v*.5,f),p.castShadow=!0,p.receiveShadow=!0,p.updateMatrixWorld(!0),e.add(p);const M=new fi().setFromObject(p);this.obstacles.push({box:M,center:new x(d,v*.5,f),size:new x(m,v,m),mesh:p,breakable:!0,intact:!0,hp:120,maxHp:120})}const h=[[-248,0,-148,102,162,82,0,0,0],[-268,0,38,96,138,84,1,0,0],[-218,0,206,108,154,86,0,0,0],[246,0,-124,98,168,84,1,0,0],[266,0,74,94,132,82,2,0,0],[216,0,224,106,174,86,1,0,0],[0,0,258,138,112,76,0,0,0],[-136,0,238,88,96,72,1,0,0],[138,0,230,86,88,70,2,0,0],[-204,0,-282,118,148,88,1,0,0],[208,0,-288,114,156,88,0,0,0],[-310,-18,-62,82,164,76,1,.18,.12],[314,-18,-176,86,182,78,0,-.16,-.08],[-142,-16,-328,94,142,80,1,.2,.14],[148,-16,326,92,148,78,1,-.18,-.1]];for(const[d,f,m,v,g,p,M,y,S]of h)s(d,f,m,v,g,p,r[M],y,S);const u=[[0,-445,188,258,118,1,0,0],[-245,-405,148,228,108,0,.07,.18],[255,-410,154,244,112,1,-.06,-.16],[-420,-260,138,212,106,2,0,.24],[425,-245,142,232,108,0,0,-.22],[-455,20,158,268,120,1,.05,0],[458,30,152,254,118,1,-.05,0],[-405,295,144,218,108,0,0,-.22],[410,305,148,238,112,2,0,.2],[-220,435,146,202,104,1,-.08,.12],[228,442,152,222,108,0,.07,-.14],[0,470,192,214,116,1,0,0]];for(const[d,f,m,v,g,p,M,y]of u)s(d,-8,f,m,v,g,r[p],M,y)}update(e){this.skyMat.uniforms.uTime.value+=e,this.ambientMat.uniforms.uTime.value+=e}sampleGroundSurfaceHeight(e,t=5.2){let i=-1,n=!1,s;e.y<=t&&(i=0,s=new x(0,1,0));const a=1.35;for(let r=0;r<this.obstacles.length;r++){const l=this.obstacles[r];if(l.intact===!1||!l.mesh.visible)continue;const c=l.box;if(e.x<c.min.x-a||e.x>c.max.x+a||e.z<c.min.z-a||e.z>c.max.z+a)continue;if(l.isSlicedChunk||(l.slicedCount??0)>0||l.isRotated){l.mesh.updateMatrixWorld();const f=1.05;this.tmpDownOrigin.set(e.x,e.y+f,e.z),this.meshRaycaster.set(this.tmpDownOrigin,this.tmpDownDir),this.meshRaycaster.near=0,this.meshRaycaster.far=f+t+.5;const m=this.meshRaycaster.intersectObject(l.mesh,!1);if(m.length>0){this.tmpNormMat.getNormalMatrix(l.mesh.matrixWorld);for(let v=0;v<m.length;v++){const g=m[v],p=g.point.y,M=e.y-p;if(M<-.95||M>t||p<=i)continue;let y=1,S;if(g.face&&(S=g.face.normal.clone().applyMatrix3(this.tmpNormMat).normalize(),S.y<0&&S.negate(),y=S.y),y>=.36){i=p,n=!0,s=S??new x(0,1,0);break}}}continue}const u=c.max.y,d=e.y-u;d>=-.75&&d<=t&&u>i&&(i=u,n=!0,s=new x(0,1,0))}return i<0?null:{y:i,onObstacleRoof:n,normal:s}}findNearestWall(e,t=4.4){let i=t,n=null,s=null;const a=new x;for(let r=0;r<this.obstacles.length;r++){const l=this.obstacles[r];if(l.intact===!1||!l.mesh.visible)continue;const c=l.box;if(e.y<c.min.y-.5||e.y>c.max.y+.8||e.x+i<c.min.x||e.x-i>c.max.x||e.z+i<c.min.z||e.z-i>c.max.z)continue;if(l.isSlicedChunk||(l.slicedCount??0)>0||l.isRotated){l.mesh.updateMatrixWorld();const v=l.mesh.geometry,g=v.attributes.position;if(!g)continue;v.boundingBox||v.computeBoundingBox(),v.boundingBox.getCenter(this.tmpGeomCenter),this.tmpInvMat.copy(l.mesh.matrixWorld).invert(),this.tmpLocalPos.copy(e).applyMatrix4(this.tmpInvMat);const p=v.index,M=Math.floor(p?p.count/3:g.count/3);for(let y=0;y<M;y++){const S=p?p.getX(y*3):y*3,E=p?p.getX(y*3+1):y*3+1,w=p?p.getX(y*3+2):y*3+2;if(this.tmpTriA.fromBufferAttribute(g,S),this.tmpTriB.fromBufferAttribute(g,E),this.tmpTriC.fromBufferAttribute(g,w),this.tmpTriEdge1.subVectors(this.tmpTriB,this.tmpTriA),this.tmpTriEdge2.subVectors(this.tmpTriC,this.tmpTriA),this.tmpTriNormal.crossVectors(this.tmpTriEdge1,this.tmpTriEdge2),this.tmpTriNormal.lengthSq()<1e-10||(this.tmpTriNormal.normalize(),this.tmpTriNormal.dot(this.tmpLocalDiff.subVectors(this.tmpTriA,this.tmpGeomCenter))<0&&this.tmpTriNormal.negate(),this.tmpWorldDiff.copy(this.tmpTriNormal).applyQuaternion(l.mesh.quaternion).normalize(),Math.abs(this.tmpWorldDiff.y)>.52))continue;this.tmpTriObj.set(this.tmpTriA,this.tmpTriB,this.tmpTriC),this.tmpTriObj.closestPointToPoint(this.tmpLocalPos,this.tmpTriClosest);const C=this.tmpLocalPos.distanceTo(this.tmpTriClosest);C>.001&&C<i&&(i=C,n=this.tmpTriClosest.clone().applyMatrix4(l.mesh.matrixWorld),s=this.tmpWorldDiff.clone())}continue}c.clampPoint(e,a);const u=e.x-a.x,d=e.z-a.z,f=Math.hypot(u,d);if(f<.001||f>=i||Math.abs(e.y-a.y)>1.8)continue;const m=new x;Math.abs(u)>=Math.abs(d)?m.set(u>0?1:-1,0,0):m.set(0,0,d>0?1:-1),i=f,n=a.clone(),s=m}return!n||!s?null:{point:n,normal:s,distance:i}}resolveSphereVsConvexMesh(e,t,i,n,s){const a=n.mesh.geometry,r=a.attributes.position;if(!r||r.count<3)return!1;n.mesh.updateMatrixWorld(),a.boundingBox||a.computeBoundingBox(),a.boundingBox.getCenter(this.tmpGeomCenter),this.tmpInvMat.copy(n.mesh.matrixWorld).invert(),this.tmpLocalPos.copy(e).applyMatrix4(this.tmpInvMat);const l=a.index,c=Math.floor(l?l.count/3:r.count/3);if(c<=0)return!1;let h=!0,u=-1/0,d=1/0,f=!1;for(let v=0;v<c;v++){const g=l?l.getX(v*3):v*3,p=l?l.getX(v*3+1):v*3+1,M=l?l.getX(v*3+2):v*3+2;if(this.tmpTriA.fromBufferAttribute(r,g),this.tmpTriB.fromBufferAttribute(r,p),this.tmpTriC.fromBufferAttribute(r,M),this.tmpTriEdge1.subVectors(this.tmpTriB,this.tmpTriA),this.tmpTriEdge2.subVectors(this.tmpTriC,this.tmpTriA),this.tmpTriNormal.crossVectors(this.tmpTriEdge1,this.tmpTriEdge2),this.tmpTriNormal.lengthSq()<1e-10)continue;this.tmpTriNormal.normalize(),this.tmpTriNormal.dot(this.tmpLocalDiff.subVectors(this.tmpTriA,this.tmpGeomCenter))<0&&this.tmpTriNormal.negate(),f=!0;const y=this.tmpLocalDiff.subVectors(this.tmpLocalPos,this.tmpTriA).dot(this.tmpTriNormal);y>5e-4?h=!1:y>u&&(u=y,this.tmpBestInsideNormal.copy(this.tmpTriNormal)),this.tmpTriObj.set(this.tmpTriA,this.tmpTriB,this.tmpTriC),this.tmpTriObj.closestPointToPoint(this.tmpLocalPos,this.tmpTriClosest);const S=this.tmpLocalPos.distanceToSquared(this.tmpTriClosest);S<d&&(d=S,this.tmpBestClosest.copy(this.tmpTriClosest),this.tmpBestFaceNormal.copy(this.tmpTriNormal))}if(!f)return!1;const m=i*i;if(h&&u>-1/0){const v=i-u;this.tmpLocalPos.addScaledVector(this.tmpBestInsideNormal,v),e.copy(this.tmpLocalPos).applyMatrix4(n.mesh.matrixWorld),this.tmpWorldDiff.copy(this.tmpBestInsideNormal).applyQuaternion(n.mesh.quaternion).normalize();const g=t.dot(this.tmpWorldDiff);return g<0&&t.addScaledVector(this.tmpWorldDiff,-g),s.copy(this.tmpWorldDiff),!0}if(d<m){if(d>1e-7){const g=Math.sqrt(d);this.tmpLocalDiff.subVectors(this.tmpLocalPos,this.tmpBestClosest).divideScalar(g),this.tmpLocalDiff.dot(this.tmpBestFaceNormal)<-.15&&this.tmpLocalDiff.copy(this.tmpBestFaceNormal),this.tmpLocalPos.addScaledVector(this.tmpLocalDiff,i-g),this.tmpWorldDiff.copy(this.tmpLocalDiff).applyQuaternion(n.mesh.quaternion).normalize()}else this.tmpLocalPos.addScaledVector(this.tmpBestFaceNormal,i),this.tmpWorldDiff.copy(this.tmpBestFaceNormal).applyQuaternion(n.mesh.quaternion).normalize();e.copy(this.tmpLocalPos).applyMatrix4(n.mesh.matrixWorld);const v=t.dot(this.tmpWorldDiff);return v<0&&t.addScaledVector(this.tmpWorldDiff,-v),s.copy(this.tmpWorldDiff),!0}return!1}resolveSphereCollision(e,t,i,n){let s=!1;const a=new x;e.y<i&&(e.y=i,t.y<0&&(t.y=0),a.set(0,1,0),s=!0);const r=this.arenaHalfSize-18;e.y>this.maxAltitude&&(e.y=this.maxAltitude,t.y>0&&(t.y=0)),e.x<-r?(e.x=-r,t.x<0&&(t.x=0),a.set(1,0,0),s=!0):e.x>r&&(e.x=r,t.x>0&&(t.x=0),a.set(-1,0,0),s=!0),e.z<-r?(e.z=-r,t.z<0&&(t.z=0),a.set(0,0,1),s=!0):e.z>r&&(e.z=r,t.z>0&&(t.z=0),a.set(0,0,-1),s=!0);const l=new x,c=new x,h=i*i,u=new x;for(let d=0;d<this.obstacles.length;d++){const f=this.obstacles[d];if(f.intact===!1||!f.mesh.visible)continue;const m=f.box;if(e.x+i<m.min.x||e.x-i>m.max.x||e.y+i<m.min.y||e.y-i>m.max.y||e.z+i<m.min.z||e.z-i>m.max.z)continue;if(f.isSlicedChunk||(f.slicedCount??0)>0){this.resolveSphereVsConvexMesh(e,t,i,f,u)&&((!s||u.y>a.y)&&a.copy(u),s=!0);continue}if(f.isRotated&&f.mesh.geometry.boundingBox){f.mesh.updateMatrixWorld(),this.tmpInvMat.copy(f.mesh.matrixWorld).invert(),this.tmpLocalPos.copy(e).applyMatrix4(this.tmpInvMat);const p=f.mesh.geometry.boundingBox;p.clampPoint(this.tmpLocalPos,this.tmpLocalClosest),this.tmpLocalDiff.subVectors(this.tmpLocalPos,this.tmpLocalClosest);const M=this.tmpLocalDiff.lengthSq();if(M<h){if(M>1e-6){const S=Math.sqrt(M);this.tmpLocalDiff.divideScalar(S),this.tmpLocalPos.addScaledVector(this.tmpLocalDiff,i-S),e.copy(this.tmpLocalPos).applyMatrix4(f.mesh.matrixWorld),this.tmpWorldDiff.copy(this.tmpLocalDiff).applyQuaternion(f.mesh.quaternion).normalize()}else{const S=Math.abs(this.tmpLocalPos.x-p.min.x),E=Math.abs(p.max.x-this.tmpLocalPos.x),w=Math.abs(this.tmpLocalPos.y-p.min.y),C=Math.abs(p.max.y-this.tmpLocalPos.y),R=Math.abs(this.tmpLocalPos.z-p.min.z),b=Math.abs(p.max.z-this.tmpLocalPos.z),_=Math.min(S,E,w,C,R,b);_===C?(this.tmpLocalPos.y=p.max.y+i,this.tmpLocalDiff.set(0,1,0)):_===w?(this.tmpLocalPos.y=p.min.y-i,this.tmpLocalDiff.set(0,-1,0)):_===S?(this.tmpLocalPos.x=p.min.x-i,this.tmpLocalDiff.set(-1,0,0)):_===E?(this.tmpLocalPos.x=p.max.x+i,this.tmpLocalDiff.set(1,0,0)):_===R?(this.tmpLocalPos.z=p.min.z-i,this.tmpLocalDiff.set(0,0,-1)):(this.tmpLocalPos.z=p.max.z+i,this.tmpLocalDiff.set(0,0,1)),e.copy(this.tmpLocalPos).applyMatrix4(f.mesh.matrixWorld),this.tmpWorldDiff.copy(this.tmpLocalDiff).applyQuaternion(f.mesh.quaternion).normalize()}const y=t.dot(this.tmpWorldDiff);y<0&&t.addScaledVector(this.tmpWorldDiff,-y),a.copy(this.tmpWorldDiff),s=!0}continue}m.clampPoint(e,l),c.subVectors(e,l);const g=c.lengthSq();if(g<h){if(g>1e-6){const p=Math.sqrt(g);c.divideScalar(p),e.addScaledVector(c,i-p);const M=t.dot(c);M<0&&t.addScaledVector(c,-M),a.copy(c)}else{const p=Math.abs(e.x-m.min.x),M=Math.abs(m.max.x-e.x),y=Math.abs(m.max.y-e.y),S=Math.abs(e.z-m.min.z),E=Math.abs(m.max.z-e.z),w=Math.min(p,M,y,S,E);w===y?(e.y=m.max.y+i,a.set(0,1,0)):w===p?(e.x=m.min.x-i,a.set(-1,0,0)):w===M?(e.x=m.max.x+i,a.set(1,0,0)):w===S?(e.z=m.min.z-i,a.set(0,0,-1)):(e.z=m.max.z+i,a.set(0,0,1));const C=t.dot(a);C<0&&t.addScaledVector(a,-C)}s=!0}}return s&&n&&n.copy(a),s}intersectBoxRay(e,t,i,n,s){const a=Math.abs(t.x)>1e-6?1/t.x:1e9,r=Math.abs(t.y)>1e-6?1/t.y:1e9,l=Math.abs(t.z)>1e-6?1/t.z:1e9,c=(i.min.x-e.x)*a,h=(i.max.x-e.x)*a,u=(i.min.y-e.y)*r,d=(i.max.y-e.y)*r,f=(i.min.z-e.z)*l,m=(i.max.z-e.z)*l,v=Math.min(c,h),g=Math.max(c,h),p=Math.min(u,d),M=Math.max(u,d),y=Math.min(f,m),S=Math.max(f,m),E=Math.max(v,p,y),w=Math.min(g,M,S);return w>=0&&E<=w&&E<n?E<0?(s.copy(t).negate().normalize(),0):(E===v?s.set(t.x>0?-1:1,0,0):E===p?s.set(0,t.y>0?-1:1,0):s.set(0,0,t.z>0?-1:1),E):-1}checkSphereHit(e,t){if(e.y<=t)return{point:new x(e.x,0,e.z),normal:new x(0,1,0),distance:Math.max(0,e.y),isGround:!0};const i=t*t,n=new x,s=new x;for(let a=0;a<this.obstacles.length;a++){const r=this.obstacles[a];if(r.intact===!1||!r.mesh.visible)continue;const l=r.box;if(e.x+t<l.min.x||e.x-t>l.max.x||e.y+t<l.min.y||e.y-t>l.max.y||e.z+t<l.min.z||e.z-t>l.max.z)continue;if(r.isSlicedChunk||(r.slicedCount??0)>0){r.mesh.updateMatrixWorld();const u=r.center.clone().sub(e),d=u.length();if(d<1e-4)return{point:e.clone(),normal:new x(0,1,0),distance:0,isGround:!1};const f=u.divideScalar(d);this.meshRaycaster.set(e,f),this.meshRaycaster.near=0,this.meshRaycaster.far=d;const m=this.meshRaycaster.intersectObject(r.mesh,!1);if(m.length===0)return{point:e.clone(),normal:f.clone().negate(),distance:0,isGround:!1};if(m[0].distance<=t){let v=f.clone().negate();return m[0].face&&(this.tmpNormMat.getNormalMatrix(r.mesh.matrixWorld),v=m[0].face.normal.clone().applyMatrix3(this.tmpNormMat).normalize(),v.dot(f)>0&&v.negate()),{point:m[0].point.clone(),normal:v,distance:m[0].distance,isGround:!1}}continue}if(r.isRotated&&r.mesh.geometry.boundingBox){r.mesh.updateMatrixWorld(),this.tmpInvMat.copy(r.mesh.matrixWorld).invert(),this.tmpLocalPos.copy(e).applyMatrix4(this.tmpInvMat),r.mesh.geometry.boundingBox.clampPoint(this.tmpLocalPos,this.tmpLocalClosest),this.tmpLocalDiff.subVectors(this.tmpLocalPos,this.tmpLocalClosest);const d=this.tmpLocalDiff.lengthSq();if(d<=i)return d>1e-6?this.tmpWorldDiff.copy(this.tmpLocalDiff).normalize().applyQuaternion(r.mesh.quaternion).normalize():this.tmpWorldDiff.set(0,1,0),{point:this.tmpLocalClosest.clone().applyMatrix4(r.mesh.matrixWorld),normal:this.tmpWorldDiff.clone(),distance:Math.sqrt(d),isGround:!1};continue}l.clampPoint(e,n),s.subVectors(e,n);const h=s.lengthSq();if(h<=i){const u=h>1e-6?s.clone().normalize():new x(0,1,0);return{point:n.clone(),normal:u,distance:Math.sqrt(h),isGround:!1}}}return null}raycast(e,t,i){let n=i,s=null,a=!1;if(t.y<-1e-5&&e.y>=0){const l=-e.y/t.y;l>=0&&l<n&&(n=l,s=new x(0,1,0),a=!0)}const r=new x;for(let l=0;l<this.obstacles.length;l++){const c=this.obstacles[l];if(c.intact===!1||!c.mesh.visible)continue;const h=this.intersectBoxRay(e,t,c.box,n,r);if(h<0)continue;if(c.isSlicedChunk||(c.slicedCount??0)>0){c.mesh.updateMatrixWorld(),this.meshRaycaster.set(e,t),this.meshRaycaster.near=0,this.meshRaycaster.far=n;const d=this.meshRaycaster.intersectObject(c.mesh,!1);if(d.length>0&&d[0].distance<n)if(n=d[0].distance,a=!1,d[0].face){this.tmpNormMat.getNormalMatrix(c.mesh.matrixWorld);const f=d[0].face.normal.clone().applyMatrix3(this.tmpNormMat).normalize();f.dot(t)>0&&f.negate(),s=f}else s=t.clone().negate();else h===0&&(this.tmpInvMat.copy(c.mesh.matrixWorld).invert(),this.tmpLocalPos.copy(e).applyMatrix4(this.tmpInvMat),c.mesh.geometry.boundingBox?.containsPoint(this.tmpLocalPos)&&(n=0,a=!1,s=t.clone().negate()));continue}if(c.isRotated&&c.mesh.geometry.boundingBox){c.mesh.updateMatrixWorld(),this.tmpInvMat.copy(c.mesh.matrixWorld).invert(),this.tmpRayOriginLocal.copy(e).applyMatrix4(this.tmpInvMat),this.tmpInvQuat.copy(c.mesh.quaternion).invert(),this.tmpRayDirLocal.copy(t).applyQuaternion(this.tmpInvQuat).normalize();const d=this.intersectBoxRay(this.tmpRayOriginLocal,this.tmpRayDirLocal,c.mesh.geometry.boundingBox,n,this.tmpRayNormLocal);d>=0&&d<n&&(n=d,a=!1,s=this.tmpRayNormLocal.clone().applyQuaternion(c.mesh.quaternion).normalize())}else h<n&&(n=h,a=!1,s=r.clone())}return s?{point:e.clone().addScaledVector(t,n),normal:s,distance:n,isGround:a}:null}damageBreakableNear(e,t,i){const n=[],s=new x,a=t*t;for(let r=0;r<this.obstacles.length;r++){const l=this.obstacles[r];!l.breakable||l.intact===!1||(l.box.clampPoint(e,s),s.distanceToSquared(e)<=a&&(l.hp=(l.hp??110)-i,l.hp<=0&&(l.intact=!1,l.mesh.visible=!1,n.push(l))))}return n}resetBreakables(){for(let e=0;e<this.obstacles.length;e++){const t=this.obstacles[e];t.breakable&&(t.intact=!0,t.hp=t.maxHp??110,t.mesh.visible=!0)}}}const lc=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,bg=`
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
`,wg=`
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
`;function Tg(){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d");t.clearRect(0,0,256,256);const i=[[128,126,98,.42],[84,118,72,.36],[172,122,74,.36],[126,86,66,.32],[112,164,70,.3],[158,158,62,.28],[82,154,56,.26],[128,128,56,.34]];for(const[s,a,r,l]of i){const c=t.createRadialGradient(s,a,r*.1,s,a,r);c.addColorStop(0,`rgba(255, 255, 255, ${l})`),c.addColorStop(.55,`rgba(232, 230, 226, ${l*.65})`),c.addColorStop(1,"rgba(205, 202, 198, 0)"),t.fillStyle=c,t.beginPath(),t.arc(s,a,r,0,Math.PI*2),t.fill()}const n=new Cr(e);return n.needsUpdate=!0,n}class Ag{maxStaticSlabs=960;maxFlyingChunks=380;maxEdgeBlocks=48;maxDustPuffs=240;scene;staticMesh;flyingMesh;edgeBlockMesh;dustSprites=[];dustTex;ringGeo;decalGeo;groundRings=[];scorchDecals=[];qualityScale=1;staticSlabs=[];flyingChunks=[];edgeBlocks=[];dustPuffs=[];dummy=new vt;zeroScaleMatrix=new qe().makeScale(0,0,0);constructor(e){this.scene=e;const t=typeof window<"u"&&(window.matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0),i=new wt(1.12,.96,1.12),n=new zt({color:1777189,roughness:.86,metalness:.08,flatShading:!0});this.staticMesh=new Bn(i,n,this.maxStaticSlabs),this.staticMesh.castShadow=!t,this.staticMesh.receiveShadow=!0,this.staticMesh.frustumCulled=!1,e.add(this.staticMesh);const s=new wt(.94,.9,.94);this.flyingMesh=new Bn(s,n,this.maxFlyingChunks),this.flyingMesh.castShadow=!t,this.flyingMesh.receiveShadow=!1,this.flyingMesh.frustumCulled=!1,e.add(this.flyingMesh);const a=new wt(1.9,1.48,1.9),r=new zt({color:3883599,roughness:.8,metalness:.08,flatShading:!0});this.edgeBlockMesh=new Bn(a,r,this.maxEdgeBlocks),this.edgeBlockMesh.castShadow=!t,this.edgeBlockMesh.receiveShadow=!0,this.edgeBlockMesh.frustumCulled=!1,e.add(this.edgeBlockMesh),this.ringGeo=new pt(2,2),this.ringGeo.rotateX(-Math.PI/2),this.decalGeo=new pt(2,2),this.dustTex=Tg();for(let l=0;l<this.maxDustPuffs;l++){const c=new Ar({map:this.dustTex,transparent:!0,opacity:0,depthWrite:!1,color:13223100}),h=new Qc(c);h.visible=!1,h.renderOrder=6,e.add(h),this.dustSprites.push(h),this.dustPuffs.push({active:!1,pos:new x,vel:new x,startScale:1,maxScale:4,rot:0,rotSpeed:0,age:0,maxAge:1,baseAlpha:.5,flatGround:!1,color:13223100})}for(let l=0;l<this.maxStaticSlabs;l++)this.staticMesh.setMatrixAt(l,this.zeroScaleMatrix);this.staticMesh.instanceMatrix.needsUpdate=!0;for(let l=0;l<this.maxFlyingChunks;l++)this.flyingChunks.push({active:!1,pos:new x,vel:new x,rot:new bt,angVel:new x,scale:new x(1,1,1),age:0,maxAge:3}),this.flyingMesh.setMatrixAt(l,this.zeroScaleMatrix);this.flyingMesh.instanceMatrix.needsUpdate=!0;for(let l=0;l<this.maxEdgeBlocks;l++)this.edgeBlocks.push({active:!1,pos:new x,vel:new x,rot:new bt,angVel:new x,scale:new x(1,1,1),age:0,maxAge:6}),this.edgeBlockMesh.setMatrixAt(l,this.zeroScaleMatrix);this.edgeBlockMesh.instanceMatrix.needsUpdate=!0}spawnCrater(e,t,i=7.5){const n=t.clone().normalize(),s=Math.abs(n.y)<.45,a=Math.abs(n.y)>.9?new x(1,0,0):new x(0,1,0),r=new x().crossVectors(n,a).normalize(),l=new x().crossVectors(n,r).normalize(),c=s?i*1.15:i*1.48,h=Math.min(48,Math.max(18,Math.floor(c*(s?2.6:3.4))));for(let f=0;f<h;f++){const m=f/h,v=m<.22,g=m>=.22&&m<.72,p=f/h*Math.PI*2+(Math.random()-.5)*.42,M=r.clone().multiplyScalar(Math.cos(p)).addScaledVector(l,Math.sin(p)),y=v?c*(.08+Math.random()*.34):g?c*(.46+Math.random()*.42):c*(.85+Math.random()*.48),S=s?.26+Math.random()*.85:g?.95+Math.random()*1.85:.42+Math.random()*.95,E=e.clone().addScaledVector(M,y).addScaledVector(n,S),w=new x().crossVectors(n,M).normalize(),C=new gt().setFromUnitVectors(new x(0,1,0),n),R=new gt().setFromAxisAngle(w,.28+Math.random()*.82),b=new gt().setFromAxisAngle(n,Math.random()*Math.PI*2);C.premultiply(R).multiply(b);const _=v?1.15+Math.random()*1.25:g?2.1+Math.random()*2.15:1.55+Math.random()*1.65,k=new x(_*(.85+Math.random()*.58),_*(s?.6+Math.random()*.48:.85+Math.random()*.56),_*(.85+Math.random()*.58));this.addStaticSlab({pos:E,quat:C,scale:k,age:0,maxAge:30+Math.random()*14})}const u=Math.min(44,Math.max(18,Math.floor(i*4)));for(let f=0;f<u;f++){const m=Math.random()*Math.PI*2;if(s){const v=.35+Math.random()*.65,g=n.clone().multiplyScalar(.85+Math.random()*.5).addScaledVector(r,Math.cos(m)*v).addScaledVector(l,Math.sin(m)*v).add(new x(0,.18+Math.random()*.5,0)).normalize(),p=16+Math.random()*30,y=f<u*.38?.55+Math.random()*.65:1.35+Math.random()*1.85;this.spawnFlyingChunk(e.clone().addScaledVector(n,.8+Math.random()*1.2),g.multiplyScalar(p),new x(y*(.85+Math.random()*.45),y*(.78+Math.random()*.45),y*(.85+Math.random()*.45)),2.6+Math.random()*1.5)}else{const v=f<u*.38,g=v?.16+Math.random()*.28:.45+Math.random()*.65,p=n.clone().multiplyScalar(v?1:.65+Math.random()*.45).addScaledVector(r,Math.cos(m)*g).addScaledVector(l,Math.sin(m)*g).normalize(),M=v?26+Math.random()*28:16+Math.random()*26,y=v?.65+Math.random()*.8:1.45+Math.random()*1.95;this.spawnFlyingChunk(e.clone().addScaledVector(n,.7+Math.random()*1.2),p.multiplyScalar(M),new x(y*(.85+Math.random()*.45),y*(.8+Math.random()*.45),y*(.85+Math.random()*.45)),2.8+Math.random()*1.8)}}const d=Math.max(4,Math.round(Math.min(22,Math.max(12,Math.floor(i*2.1)))*this.qualityScale));for(let f=0;f<d;f++){const m=f/d*Math.PI*2+(Math.random()-.5)*.25,v=r.clone().multiplyScalar(Math.cos(m)).addScaledVector(l,Math.sin(m)),g=e.clone().addScaledVector(v,i*(.28+Math.random()*.42)).addScaledVector(n,s?.9+Math.random()*1.4:.75+Math.random()*1),p=v.multiplyScalar((s?8:7.5)+Math.random()*11).addScaledVector(n,s?5.5+Math.random()*6.5:1.6+Math.random()*3.4);this.spawnDust(g,p,i*.48,i*(1.42+Math.random()*.85),1.15+Math.random()*.75,s?.52:.56,!s,s?14276046:14077893)}if(s||this.spawnGroundDustRing(e,Math.max(0,e.y),Math.max(16,i*3.1)),i>=4.5&&(s||e.y>=4)){const f=Math.max(2,Math.round(Math.min(7,Math.max(3,Math.floor(i*.72)))*this.qualityScale));this.spawnMonolithEdgeCollapse(e,n,f)}i>=4.2&&this.spawnScorchDecal(e,n,i*1.15)}spawnScorchDecal(e,t,i=6.5){const n=t.clone().normalize(),s=new He({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:Fe,uniforms:{uAge:{value:0},uMaxAge:{value:9.5+Math.random()*2.5},uSeed:{value:Math.random()*50}},vertexShader:lc,fragmentShader:wg}),a=new ee(this.decalGeo,s);if(a.position.copy(e).addScaledVector(n,.16),a.quaternion.setFromUnitVectors(new x(0,0,1),n),a.rotateZ(Math.random()*Math.PI*2),a.scale.setScalar(i),a.renderOrder=4,this.scene.add(a),this.scorchDecals.push({mesh:a,mat:s,age:0,maxAge:s.uniforms.uMaxAge.value}),this.scorchDecals.length>22){const r=this.scorchDecals.shift();this.scene.remove(r.mesh),r.mat.dispose()}}shatterPillar(e,t){const i=new x(e.x,.2,e.z);this.spawnCrater(i,new x(0,1,0),Math.max(7.5,t.x*1.35));for(let n=0;n<32;n++){const s=Math.random(),a=e.x+(Math.random()-.5)*t.x,r=Math.max(1.2,s*t.y),l=e.z+(Math.random()-.5)*t.z,c=new x(a-e.x,.25+Math.random()*.65,l-e.z);c.lengthSq()<.01&&c.set(Math.random()-.5,.5,Math.random()-.5),c.normalize();const h=12+Math.random()*24,u=1.2+Math.random()*1.65;this.spawnFlyingChunk(new x(a,r,l),c.multiplyScalar(h),new x(u,u*(.8+Math.random()*.45),u),2.8+Math.random()*1.8)}for(let n=0;n<3;n++){const s=new x(e.x,t.y*(.28+n*.28),e.z),a=new x(Math.random()-.5,.25,Math.random()-.5).normalize();this.spawnMonolithEdgeCollapse(s,a,5)}for(let n=0;n<10;n++){const s=2+n/9*t.y*.92;this.spawnDust(new x(e.x+(Math.random()-.5)*t.x*.8,s,e.z+(Math.random()-.5)*t.z*.8),new x((Math.random()-.5)*14,3+Math.random()*6,(Math.random()-.5)*14),4.5,15.5,1.75+Math.random()*.7,.58,!1,14078408)}}spawnMonolithEdgeCollapse(e,t,i=5){const n=t.clone().normalize(),s=Math.abs(n.y)<.45,a=Math.abs(n.y)>.9?new x(1,0,0):new x(0,1,0),r=new x().crossVectors(n,a).normalize();for(let l=0;l<i;l++){let c=null,h=this.edgeBlocks[0];for(const v of this.edgeBlocks){if(!v.active){c=v;break}v.age>h.age&&(h=v)}const u=c??h,d=(Math.random()-.5)*6.5,f=s?(Math.random()-.35)*5:Math.random()*1.4;u.active=!0,u.pos.copy(e).addScaledVector(n,.9+Math.random()*1.1).addScaledVector(r,d).add(new x(0,f,0));const m=s?8+Math.random()*15:6+Math.random()*12;u.vel.copy(n).multiplyScalar(m).addScaledVector(r,(Math.random()-.5)*11).add(new x(0,s?2+Math.random()*8:8+Math.random()*10,0)),u.rot.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI),u.angVel.set((Math.random()-.5)*4.8,(Math.random()-.5)*4.8,(Math.random()-.5)*4.8),u.scale.set(.95+Math.random()*1.05,.78+Math.random()*.85,.95+Math.random()*1.05),u.age=0,u.maxAge=5.4+Math.random()*2.2}}spawnGroundDustRing(e,t=0,i=24){const n=new He({transparent:!0,depthWrite:!1,side:Fe,uniforms:{uProgress:{value:0},uSeed:{value:Math.random()*50}},vertexShader:lc,fragmentShader:bg}),s=new ee(this.ringGeo,n);s.position.set(e.x,t+.22,e.z),s.rotation.y=Math.random()*Math.PI*2;const a=Math.max(2.8,i*.22);if(s.scale.setScalar(a),s.renderOrder=5,this.scene.add(s),this.groundRings.push({mesh:s,mat:n,age:0,maxAge:1.55,startScale:a,maxScale:i}),this.groundRings.length>10){const r=this.groundRings.shift();this.scene.remove(r.mesh),r.mat.dispose()}}spawnSkimDebris(e,t,i=1,n=0){const s=new x(t.x,0,t.z);if(s.lengthSq()<1)return;const a=s.normalize(),r=new x(-a.z,0,a.x),l=z.clamp(i,.5,2),c=n>.5;for(let d=0;d<(l>.9?2:1);d++){const f=new x(e.x+r.x*(Math.random()-.5)*4.4-a.x*(d*1.8+Math.random()*1.3),n+.38+Math.random()*.48,e.z+r.z*(Math.random()-.5)*4.4-a.z*(d*1.8+Math.random()*1.3)),m=new gt().setFromEuler(new bt((Math.random()-.5)*1,Math.random()*Math.PI*2,(Math.random()-.5)*1)),v=(1.35+Math.random()*1.35)*(.82+l*.24);this.addStaticSlab({pos:f,quat:m,scale:new x(v*1.2,v*.62,v*1.2),age:0,maxAge:28+Math.random()*12})}const h=l>.95?2:1;for(let d=0;d<h;d++)for(const f of[-1,1]){const m=d===1,v=m?(4.8+Math.random()*3.8)*(.82+l*.26):(2.6+Math.random()*2.5)*(.82+l*.26),g=-d*1.9-Math.random()*1.8,p=m?.55+Math.random()*1.15:.95+Math.random()*(1.85*Math.min(1.4,l)),M=new x(e.x+r.x*f*v+a.x*g,n+p,e.z+r.z*f*v+a.z*g),y=new gt().setFromEuler(new bt((Math.random()-.5)*1.4,Math.random()*Math.PI*2,f*(.35+Math.random()*.65))),S=(m?1.45+Math.random()*1.55:1.85+Math.random()*2.15)*(.82+l*.26),E=new x(S*(.88+Math.random()*.5),S*(.82+Math.random()*.52),S*(.88+Math.random()*.5));this.addStaticSlab({pos:M,quat:y,scale:E,age:0,maxAge:28+Math.random()*12})}const u=Math.max(5,Math.floor((c?7.5:5.8)*l));for(let d=0;d<u;d++){const f=d%2===0?1:-1,m=d>=u*.58,v=new x(e.x+r.x*f*(1.8+Math.random()*3),n+.8+Math.random()*1.4,e.z+r.z*f*(1.8+Math.random()*3)),g=c?6+Math.random()*16:-(2+Math.random()*8),p=r.clone().multiplyScalar(f*(11.5+Math.random()*18.5)*l).addScaledVector(a,g).add(new x(0,(m?9:13.5)+Math.random()*16*l,0)),M=m?.65+Math.random()*.72:1.35+Math.random()*1.85;this.spawnFlyingChunk(v,p,new x(M,M*(.85+Math.random()*.4),M*(.88+Math.random()*.4)),c?2.8+Math.random()*1.4:1.9+Math.random()*1.2)}this.spawnDust(new x(e.x,n+1.45,e.z),a.clone().multiplyScalar(-4.5).add(new x(0,1.4,0)),3.8*l,10.8*l,1.1+Math.random()*.4,.56,!c,14604495);for(const d of[-1,1]){const f=new x(e.x+r.x*d*(4.2+Math.random()*2.6),n+1.5+Math.random()*1.1,e.z+r.z*d*(4.2+Math.random()*2.6)),m=r.clone().multiplyScalar(d*(12.5+Math.random()*12.5)*l).addScaledVector(a,-(2+Math.random()*5.5)).add(new x(0,1.8+Math.random()*2.6,0));this.spawnDust(f,m,4.8*l,16.8*l,1.35+Math.random()*.7,.5,!c,13355202)}}spawnWallScrape(e,t,i,n=1){const s=t.clone().normalize(),a=z.clamp(n,.6,2),r=Math.abs(s.y)>.9?new x(1,0,0):new x(0,1,0),l=new x().crossVectors(s,r).normalize(),c=Math.max(4,Math.floor(6*a));for(let h=0;h<c;h++){const u=(Math.random()-.5)*2,d=s.clone().multiplyScalar((9+Math.random()*15)*a).addScaledVector(l,u*(6+Math.random()*10)).add(new x(0,(Math.random()-.35)*14+i.y*.25,0)),f=.88+Math.random()*1.45;this.spawnFlyingChunk(e.clone().addScaledVector(s,.55),d,new x(f,f*.88,f),2.3+Math.random()*1.3)}for(let h=0;h<3;h++){const u=s.clone().multiplyScalar(4.5+Math.random()*6.5).addScaledVector(l,(Math.random()-.5)*8).add(new x(0,1.5+Math.random()*3,0));this.spawnDust(e.clone().addScaledVector(s,.6),u,2.4*a,8.2*a,.95+Math.random()*.45,.52,!1,14210253)}}spawnDust(e,t,i,n,s,a=.5,r=!1,l=13223100){for(let c=0;c<this.dustPuffs.length;c++){const h=this.dustPuffs[c];if(!h.active){h.active=!0,h.pos.copy(e),h.vel.copy(t),h.startScale=i,h.maxScale=n,h.rot=Math.random()*Math.PI*2,h.rotSpeed=(Math.random()-.5)*1.15,h.age=0,h.maxAge=s,h.baseAlpha=a,h.flatGround=r,h.color=l;return}}}addStaticSlab(e){this.staticSlabs.length>=this.maxStaticSlabs&&this.staticSlabs.shift(),this.staticSlabs.push(e)}spawnFlyingChunk(e,t,i,n){for(let s=0;s<this.flyingChunks.length;s++){const a=this.flyingChunks[s];if(!a.active){a.active=!0,a.pos.copy(e),a.vel.copy(t),a.rot.set(Math.random()*6,Math.random()*6,Math.random()*6),a.angVel.set((Math.random()-.5)*11,(Math.random()-.5)*11,(Math.random()-.5)*11),a.scale.copy(i),a.age=0,a.maxAge=n;return}}}update(e){let t=!1;for(let s=this.staticSlabs.length-1;s>=0;s--){const a=this.staticSlabs[s];a.age+=e,a.age>=a.maxAge&&(this.staticSlabs.splice(s,1),t=!0)}if(t||this.staticSlabs.length>0){for(let s=0;s<this.staticSlabs.length;s++){const a=this.staticSlabs[s],r=a.age>a.maxAge-1.5?Math.max(0,(a.maxAge-a.age)/1.5):1,l=Math.min(1,a.age/.06),c=r*l;this.dummy.position.copy(a.pos),this.dummy.quaternion.copy(a.quat),this.dummy.scale.copy(a.scale).multiplyScalar(c),this.dummy.updateMatrix(),this.staticMesh.setMatrixAt(s,this.dummy.matrix)}for(let s=this.staticSlabs.length;s<this.maxStaticSlabs;s++)this.staticMesh.setMatrixAt(s,this.zeroScaleMatrix);this.staticMesh.instanceMatrix.needsUpdate=!0}let i=0;for(let s=0;s<this.flyingChunks.length;s++){const a=this.flyingChunks[s];if(!a.active)continue;if(a.age+=e,a.age>=a.maxAge){a.active=!1;continue}a.vel.y-=34*e,a.pos.addScaledVector(a.vel,e),a.pos.y<a.scale.y*.45&&(a.pos.y=a.scale.y*.45,a.vel.y=Math.abs(a.vel.y)*.28,a.vel.x*=.68,a.vel.z*=.68,a.angVel.multiplyScalar(.68)),a.rot.x+=a.angVel.x*e,a.rot.y+=a.angVel.y*e,a.rot.z+=a.angVel.z*e;const r=a.age>a.maxAge-.55?Math.max(0,(a.maxAge-a.age)/.55):1;this.dummy.position.copy(a.pos),this.dummy.rotation.copy(a.rot),this.dummy.scale.copy(a.scale).multiplyScalar(r),this.dummy.updateMatrix(),this.flyingMesh.setMatrixAt(i++,this.dummy.matrix)}for(let s=i;s<this.maxFlyingChunks;s++)this.flyingMesh.setMatrixAt(s,this.zeroScaleMatrix);this.flyingMesh.instanceMatrix.needsUpdate=!0;let n=0;for(let s=0;s<this.edgeBlocks.length;s++){const a=this.edgeBlocks[s];if(!a.active)continue;if(a.age+=e,a.age>=a.maxAge){a.active=!1;continue}const r=a.vel.y;a.vel.y-=42*e,a.pos.addScaledVector(a.vel,e);const l=a.scale.y*.74;a.pos.y<l&&(a.pos.y=l,r<-14&&this.spawnDust(new x(a.pos.x,.7,a.pos.z),new x((Math.random()-.5)*5,2.2,(Math.random()-.5)*5),1.8,5.8,.95,.46,!0,13157307),a.vel.y=Math.abs(a.vel.y)*.22,a.vel.y<1.8&&(a.vel.y=0),a.vel.x*=.58,a.vel.z*=.58,a.angVel.multiplyScalar(.55)),a.rot.x+=a.angVel.x*e,a.rot.y+=a.angVel.y*e,a.rot.z+=a.angVel.z*e;const c=a.age>a.maxAge-.8?Math.max(0,(a.maxAge-a.age)/.8):1;this.dummy.position.copy(a.pos),this.dummy.rotation.copy(a.rot),this.dummy.scale.copy(a.scale).multiplyScalar(c),this.dummy.updateMatrix(),this.edgeBlockMesh.setMatrixAt(n++,this.dummy.matrix)}for(let s=n;s<this.maxEdgeBlocks;s++)this.edgeBlockMesh.setMatrixAt(s,this.zeroScaleMatrix);this.edgeBlockMesh.instanceMatrix.needsUpdate=!0;for(let s=0;s<this.dustPuffs.length;s++){const a=this.dustPuffs[s],r=this.dustSprites[s];if(!a.active){r.visible=!1;continue}if(a.age+=e,a.age>=a.maxAge){a.active=!1,r.visible=!1;continue}a.vel.multiplyScalar(Math.exp(-2.6*e)),a.pos.addScaledVector(a.vel,e),a.flatGround&&a.pos.y<.7&&(a.pos.y=.7),a.rot+=a.rotSpeed*e;const l=a.age/a.maxAge,c=1-Math.pow(1-l,2.5),h=z.lerp(a.startScale,a.maxScale,c),u=l<.14?l/.14*a.baseAlpha:(1-(l-.14)/.86)*a.baseAlpha;r.visible=!0,r.position.copy(a.pos),r.scale.set(h*(a.flatGround?1.55:1),h*(a.flatGround?.72:1),1),r.material.rotation=a.rot,r.material.color.setHex(a.color),r.material.opacity=Math.max(0,u)}for(let s=this.groundRings.length-1;s>=0;s--){const a=this.groundRings[s];if(a.age+=e,a.age>=a.maxAge){this.scene.remove(a.mesh),a.mat.dispose(),this.groundRings.splice(s,1);continue}const r=a.age/a.maxAge,l=1-Math.pow(1-r,2.6);a.mesh.scale.setScalar(z.lerp(a.startScale,a.maxScale,l)),a.mat.uniforms.uProgress.value=r}for(let s=this.scorchDecals.length-1;s>=0;s--){const a=this.scorchDecals[s];if(a.age+=e,a.age>=a.maxAge){this.scene.remove(a.mesh),a.mat.dispose(),this.scorchDecals.splice(s,1);continue}a.mat.uniforms.uAge.value=a.age}}setQualityScale(e){this.qualityScale=z.clamp(e,.35,1)}reset(){for(const e of this.groundRings)this.scene.remove(e.mesh),e.mat.dispose();this.groundRings.length=0;for(const e of this.scorchDecals)this.scene.remove(e.mesh),e.mat.dispose();this.scorchDecals.length=0,this.staticSlabs.length=0;for(let e=0;e<this.maxStaticSlabs;e++)this.staticMesh.setMatrixAt(e,this.zeroScaleMatrix);this.staticMesh.instanceMatrix.needsUpdate=!0;for(let e=0;e<this.maxFlyingChunks;e++)this.flyingChunks[e].active=!1,this.flyingMesh.setMatrixAt(e,this.zeroScaleMatrix);this.flyingMesh.instanceMatrix.needsUpdate=!0;for(let e=0;e<this.maxEdgeBlocks;e++)this.edgeBlocks[e].active=!1,this.edgeBlockMesh.setMatrixAt(e,this.zeroScaleMatrix);this.edgeBlockMesh.instanceMatrix.needsUpdate=!0;for(let e=0;e<this.maxDustPuffs;e++)this.dustPuffs[e].active=!1,this.dustSprites[e].visible=!1}}const Si=1e-4;function Eg(o,e,t){const i=t.clone().normalize(),n=i.dot(e),s=o.getAttribute("position");if(!s||s.count<3)return null;const a=o.getIndex(),r=a?a.count/3:s.count/3,l=[],c=[],h=[],u=new x,d=new x,f=new x,m=(R,b,_,k)=>{R.push(b.x,b.y,b.z,_.x,_.y,_.z,k.x,k.y,k.z)},v=(R,b,_,k)=>{const B=b-k,I=Math.abs(B)>1e-7?z.clamp(b/B,0,1):.5;return new x().lerpVectors(R,_,I)};for(let R=0;R<r;R++){const b=a?a.getX(R*3):R*3,_=a?a.getX(R*3+1):R*3+1,k=a?a.getX(R*3+2):R*3+2;u.fromBufferAttribute(s,b),d.fromBufferAttribute(s,_),f.fromBufferAttribute(s,k);const B=i.dot(u)-n,I=i.dot(d)-n,O=i.dot(f)-n,X=B>=-Si,Y=I>=-Si,j=O>=-Si,W=B<=Si,le=I<=Si,pe=O<=Si;if(X&&Y&&j){m(c,u,d,f);continue}if(W&&le&&pe){m(l,u,d,f);continue}const be=[u.clone(),d.clone(),f.clone()],Le=[B,I,O],We=[B>Si,I>Si,O>Si],$=(We[0]?1:0)+(We[1]?1:0)+(We[2]?1:0);let se=0;const Se=$===1;for(let mt=0;mt<3;mt++)if(We[mt]===Se){se=mt;break}const ce=be[se],de=be[(se+1)%3],we=be[(se+2)%3],Ne=Le[se],lt=Le[(se+1)%3],je=Le[(se+2)%3],st=v(ce,Ne,de,lt),D=v(ce,Ne,we,je);h.push(st,D),Se?(m(c,ce,st,D),m(l,de,we,D),m(l,de,D,st)):(m(l,ce,st,D),m(c,de,we,D),m(c,de,D,st))}if(l.length<9||c.length<9||h.length<3)return null;const g=[];for(let R=0;R<h.length;R++){const b=h[R];let _=!1;for(let k=0;k<g.length;k++)if(g[k].distanceToSquared(b)<1e-4){_=!0;break}_||g.push(b)}if(g.length<3)return null;const p=new x;for(const R of g)p.add(R);p.divideScalar(g.length);const M=Math.abs(i.y)<.9?new x(0,1,0):new x(1,0,0),y=new x().crossVectors(M,i).normalize(),S=new x().crossVectors(i,y).normalize();g.sort((R,b)=>{const _=Math.atan2(R.clone().sub(p).dot(S),R.clone().sub(p).dot(y)),k=Math.atan2(b.clone().sub(p).dot(S),b.clone().sub(p).dot(y));return _-k});const E=[],w=[];for(let R=0;R<g.length;R++){const b=g[R],_=g[(R+1)%g.length];m(E,p,b,_),m(w,p,_,b)}const C=(R,b)=>{const _=R.length/3,k=b.length/3,B=new Float32Array(R.length+b.length);B.set(R,0),B.set(b,R.length);const I=new dt;return I.setAttribute("position",new Rt(B,3)),I.computeVertexNormals(),I.addGroup(0,_,0),I.addGroup(_,k,1),I.computeBoundingBox(),I.computeBoundingSphere(),I};return{lowerGeo:C(l,E),upperGeo:C(c,w),capCenterLocal:p}}class Cg{scene;destruction;audio;chunks=[];activeGlowObstacles=[];maxDynamicChunks=44;constructor(e,t,i){this.scene=e,this.destruction=t,this.audio=i}createMoltenCutMaterial(){return new zt({color:16765514,emissive:16752156,emissiveIntensity:2.45,roughness:.35,metalness:.08,side:Fe})}sliceObstaclesAlongBlade(e,t,i,n,s=440,a=60){const r=i.clone().normalize(),l=n.clone().normalize();l.y<0&&l.negate();const c=new x().crossVectors(r,l).normalize(),h=[];let u=0;const d=[],f=[new x,new x,new x,new x,new x,new x,new x,new x],m=e.length;for(let g=0;g<m;g++){const p=e[g];if(p.intact===!1||!p.mesh.visible||(p.slicedCount??0)>=6||Math.max(p.size.x,p.size.y,p.size.z)<4.2)continue;const M=p.center.clone().sub(t),y=M.dot(r),S=p.size.length()*.5;if(y+S<2||y-S>s||Math.abs(M.dot(c))-S>a)continue;const w=p.box;f[0].set(w.min.x,w.min.y,w.min.z),f[1].set(w.min.x,w.min.y,w.max.z),f[2].set(w.min.x,w.max.y,w.min.z),f[3].set(w.min.x,w.max.y,w.max.z),f[4].set(w.max.x,w.min.y,w.min.z),f[5].set(w.max.x,w.min.y,w.max.z),f[6].set(w.max.x,w.max.y,w.min.z),f[7].set(w.max.x,w.max.y,w.max.z);let C=1/0,R=-1/0;for(let b=0;b<8;b++){const _=f[b].clone().sub(t).dot(l);_<C&&(C=_),_>R&&(R=_)}C<-1.35&&R>1.35&&d.push({obs:p,forwardDist:y})}d.sort((g,p)=>g.forwardDist-p.forwardDist);const v=Math.min(d.length,12);for(let g=0;g<v;g++){const{obs:p}=d[g],M=p.mesh;M.updateMatrixWorld(!0);const y=new qe().copy(M.matrixWorld).invert(),S=t.clone().applyMatrix4(y),E=new Ge().getNormalMatrix(y),w=l.clone().applyMatrix3(E).normalize(),C=Eg(M.geometry,S,w);if(!C)continue;p.isSlicedChunk||p.originalGeo?M.geometry.dispose():(p.originalGeo=M.geometry,p.originalMat=M.material,p.originalBox=p.box.clone(),p.originalCenter=p.center.clone(),p.originalSize=p.size.clone());const R=p.originalMat??M.material,b=Array.isArray(R)?R[0]:R,_=this.createMoltenCutMaterial(),k=this.createMoltenCutMaterial();if(p.cutGlowMat&&p.cutGlowMat.dispose(),p.cutGlowMat=_,p.cutGlowAge=0,p.slicedCount=(p.slicedCount??0)+1,this.activeGlowObstacles.includes(p)||this.activeGlowObstacles.push(p),p.isSlicedChunk){const we=this.chunks.find(Ne=>Ne.obs===p);we&&(we.cutMat=_,we.age=0)}M.geometry=C.lowerGeo,M.material=[b,_],M.updateMatrixWorld(!0),p.box.setFromObject(M),p.box.getCenter(p.center),p.box.getSize(p.size);const B=C.upperGeo;B.computeBoundingBox();const I=B.boundingBox,O=new x;I.getCenter(O),B.translate(-O.x,-O.y,-O.z),B.computeBoundingBox(),B.computeBoundingSphere();const X=O.clone().applyMatrix4(M.matrixWorld),Y=C.capCenterLocal.clone().applyMatrix4(M.matrixWorld);h.push(Y);const j=new ee(B,[b,k]);j.position.copy(X),j.quaternion.copy(M.quaternion),j.scale.copy(M.scale),j.castShadow=!0,j.receiveShadow=!0,j.updateMatrixWorld(!0),this.scene.add(j);const W=new fi().setFromObject(j),le=new x,pe=new x;W.getCenter(le),W.getSize(pe);const be={box:W,center:le,size:pe,mesh:j,intact:!0,isSlicedChunk:!0,isRotated:!0,slicedCount:p.slicedCount,originalMat:b,cutGlowMat:k,cutGlowAge:0};e.push(be);const Le=g%2===0?1:-1,We=r.clone().multiplyScalar(.55).addScaledVector(c,Le*(.65+Math.random()*.35)).projectOnPlane(l).normalize(),$=12+Math.random()*7.5,se=We.multiplyScalar($),Se=se.clone().add(new x(0,2.5+Math.random()*2.5,0)),ce=new x().crossVectors(new x(0,1,0),We);ce.lengthSq()<.01&&ce.set(1,0,0),ce.normalize();const de=ce.multiplyScalar(.36+Math.random()*.36);if(de.y+=(Math.random()-.5)*.22,this.chunks.length>=this.maxDynamicChunks){const we=this.chunks.shift();we&&this.disposeChunk(we,e)}this.chunks.push({mesh:j,obs:be,cutMat:k,vel:Se,slideVel:se,angVel:de,pauseTimer:.14+Math.min(.08,g*.015),age:0,hasLanded:!1,settled:!1,active:!0}),this.destruction.spawnSkimDebris(Y,se.clone().multiplyScalar(2.4),1.45,Y.y),u++}return{slicedCount:u,slicePoints:h}}updateMoltenMaterial(e,t){const i=z.clamp(t/7,0,1),n=Math.pow(i,.72);if(n<.45){const s=n/.45;e.color.setRGB(z.lerp(1,.96,s),z.lerp(.88,.48,s),z.lerp(.28,.12,s)),e.emissive.setRGB(1,z.lerp(.72,.34,s),z.lerp(.14,.04,s)),e.emissiveIntensity=z.lerp(2.45,1.35,s)}else{const s=(n-.45)/.55;e.color.setRGB(z.lerp(.96,.28,s),z.lerp(.48,.31,s),z.lerp(.12,.35,s)),e.emissive.setRGB(z.lerp(1,.03,s),z.lerp(.34,.02,s),.02),e.emissiveIntensity=z.lerp(1.35,0,s)}}update(e){for(let t=this.activeGlowObstacles.length-1;t>=0;t--){const i=this.activeGlowObstacles[t];if(!i.cutGlowMat){this.activeGlowObstacles.splice(t,1);continue}i.cutGlowAge=(i.cutGlowAge??0)+e,this.updateMoltenMaterial(i.cutGlowMat,i.cutGlowAge),i.cutGlowAge>=7.2&&this.activeGlowObstacles.splice(t,1)}for(let t=this.chunks.length-1;t>=0;t--){const i=this.chunks[t];if(!i.active){this.chunks.splice(t,1);continue}if(i.age+=e,i.age<=7.4&&this.updateMoltenMaterial(i.cutMat,i.age),!i.settled){if(i.pauseTimer>0?(i.pauseTimer-=e,i.mesh.position.addScaledVector(i.slideVel,e*.16)):(i.vel.y-=30*e,i.mesh.position.addScaledVector(i.vel,e),i.mesh.rotation.x+=i.angVel.x*e,i.mesh.rotation.y+=i.angVel.y*e,i.mesh.rotation.z+=i.angVel.z*e),i.mesh.updateMatrixWorld(!0),i.obs.box.setFromObject(i.mesh),i.obs.box.min.y<0){const n=-i.obs.box.min.y;if(i.mesh.position.y+=n,i.mesh.updateMatrixWorld(!0),i.obs.box.setFromObject(i.mesh),!i.hasLanded&&Math.abs(i.vel.y)>7.5){i.hasLanded=!0;const s=new x(i.mesh.position.x,.25,i.mesh.position.z),a=z.clamp(i.obs.size.length()*.16,4.5,11.5);this.destruction.spawnCrater(s,new x(0,1,0),a),this.audio.playBuildingCollapse(.78)}i.vel.y=Math.abs(i.vel.y)*.14,i.vel.y<1.8&&(i.vel.y=0),i.vel.x*=Math.exp(-5.4*e),i.vel.z*=Math.exp(-5.4*e),i.angVel.multiplyScalar(Math.exp(-6.2*e)),i.vel.lengthSq()<.08&&i.angVel.lengthSq()<.008&&i.pauseTimer<=0&&(i.vel.set(0,0,0),i.angVel.set(0,0,0),i.settled=!0)}i.obs.box.getCenter(i.obs.center),i.obs.box.getSize(i.obs.size)}}}disposeChunk(e,t){if(e.active=!1,this.scene.remove(e.mesh),e.mesh.geometry.dispose(),e.cutMat.dispose(),t){const i=t.indexOf(e.obs);i!==-1&&t.splice(i,1)}}reset(e){for(let t=0;t<this.chunks.length;t++)this.disposeChunk(this.chunks[t],e);this.chunks=[],this.activeGlowObstacles=[];for(let t=e.length-1;t>=0;t--){const i=e[t];if(i.isSlicedChunk){this.scene.remove(i.mesh),i.mesh.geometry.dispose(),i.cutGlowMat&&i.cutGlowMat.dispose(),e.splice(t,1);continue}i.originalGeo&&(i.mesh.geometry.dispose(),i.mesh.geometry=i.originalGeo,i.originalMat&&(i.mesh.material=i.originalMat),i.cutGlowMat&&(i.cutGlowMat.dispose(),i.cutGlowMat=void 0),i.originalBox&&i.box.copy(i.originalBox),i.originalCenter&&i.center.copy(i.originalCenter),i.originalSize&&i.size.copy(i.originalSize),i.originalGeo=void 0,i.originalMat=void 0,i.originalBox=void 0,i.originalCenter=void 0,i.originalSize=void 0,i.slicedCount=0,i.cutGlowAge=0)}}}const cc=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Rg=`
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
`,Pg=`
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
`;function kg(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");t.clearRect(0,0,128,128);const i=[[64,64,46,.42],[46,58,32,.34],[82,62,34,.34],[62,46,28,.3],[58,80,30,.28]];for(const[s,a,r,l]of i){const c=t.createRadialGradient(s,a,r*.1,s,a,r);c.addColorStop(0,`rgba(255,255,255,${l})`),c.addColorStop(.55,`rgba(220,224,230,${l*.55})`),c.addColorStop(1,"rgba(200,205,212,0)"),t.fillStyle=c,t.beginPath(),t.arc(s,a,r,0,Math.PI*2),t.fill()}const n=new Cr(e);return n.needsUpdate=!0,n}class Dg{scene;barriers=[];hitEffects=[];smokePuffs=[];smokeSprites=[];specks=[];quadGeo;wispTex;darkSpeckMesh;brightSpeckMesh;maxSpecks=160;maxSmokePuffs=96;maxPanelsPerTeam=6;dummy=new vt;zeroMat=new qe().makeScale(0,0,0);boltCheckCooldown=new Map;elapsedTime=0;lastPattern=-1;constructor(e){this.scene=e,this.quadGeo=new pt(1,1),this.wispTex=kg();for(let s=0;s<this.maxSmokePuffs;s++){const a=new Ar({map:this.wispTex,transparent:!0,opacity:0,depthWrite:!1,color:13949151}),r=new Qc(a);r.visible=!1,r.renderOrder=13,e.add(r),this.smokeSprites.push(r),this.smokePuffs.push({active:!1,pos:new x,vel:new x,startScale:1,maxScale:3,rot:0,rotSpeed:0,age:0,maxAge:.45,baseAlpha:.45,color:13949151})}const t=new wt(.11,.11,.11),i=new Ye({color:1447966}),n=new Ye({color:16768926,blending:Ue,depthWrite:!1});this.darkSpeckMesh=new Bn(t,i,this.maxSpecks),this.darkSpeckMesh.frustumCulled=!1,e.add(this.darkSpeckMesh),this.brightSpeckMesh=new Bn(t,n,this.maxSpecks),this.brightSpeckMesh.frustumCulled=!1,e.add(this.brightSpeckMesh);for(let s=0;s<this.maxSpecks;s++)this.specks.push({active:!1,pos:new x,vel:new x,age:0,maxAge:.35,size:1,bright:!1}),this.darkSpeckMesh.setMatrixAt(s,this.zeroMat),this.brightSpeckMesh.setMatrixAt(s,this.zeroMat);this.darkSpeckMesh.instanceMatrix.needsUpdate=!0,this.brightSpeckMesh.instanceMatrix.needsUpdate=!0}pickNextPattern(){let e=Math.floor(Math.random()*6);return e===this.lastPattern&&(e=(e+1+Math.floor(Math.random()*4))%6),this.lastPattern=e,e}planDefenseForThreat(e,t,i,n,s,a=7792895){const r=this.boltCheckCooldown.get(t)??0;if(this.elapsedTime<r)return!1;const l=n.length();if(l<1)return!1;const c=n.clone().divideScalar(l),h=e.clone().sub(i),u=h.length();if(u>78||u<2.4)return!1;const d=h.dot(c);if(d<=1.2)return!1;const m=i.clone().addScaledVector(c,d).distanceTo(e);if(m>15.5)return!1;let g=null;for(const I of this.barriers){if(I.shatter||I.team!==s)continue;const O=this.rayHitPanelInfo(i,c,d+2.5,I);if(O){if(O.radialDist<=I.radius*.52)return this.boltCheckCooldown.set(t,this.elapsedTime+(u<16?.12:.32)),I.maxAge=Math.max(I.maxAge,I.age+.62),!1;!g&&O.radialDist<=I.radius*1.22&&I.hitCount===0&&I.age<.45&&(g={barrier:I,hitPt:O.point})}}if(g){const I=g.barrier,O=g.hitPt.clone();if(O.y<2.5&&(O.y=2.5),this.isClearOfActivePanels(O,I.radius*1.45,s,I))return I.targetPos.copy(O),I.maxAge=Math.max(I.maxAge,I.age+.65),this.boltCheckCooldown.set(t,this.elapsedTime+.14),!0}const p=Math.max(3.6,Math.min(21.5,d-1.4));let M;d>=30?M=Math.min(p,14.5+Math.random()*6):d>=15?M=z.clamp(d*.64,9.5,p):M=z.clamp(d*.64,3.6,p);const y=M*M,S=Math.min(m*m,y*.72),E=Math.sqrt(Math.max(1.2,y-S)),w=Math.max(1.2,d-E),R=5.95+z.clamp((M-5.5)*.09,0,1.35)+(Math.random()-.5)*.6,b=R*.86,_=[0,3,-3,5.8,-5.4,8.6,-7.8];let k=null;for(const I of _){const O=w+I;if(O<1.1||O>d-1.1)continue;const X=i.clone().addScaledVector(c,O);X.y<2.6&&(X.y=2.6);const Y=X.distanceTo(e);if(!(Y<3.4||Y>23)&&this.isClearOfActivePanels(X,b,s)){k=X;break}}if(!k){const I=Math.max(1,d-Math.min(5.6,d*.56)),O=i.clone().addScaledVector(c,I);O.y<2.5&&(O.y=2.5),k=O}const B=c.clone().negate();return this.createPanel(k,B,{team:s,scale:R,duration:1.12+Math.random()*.32,color:a,shatter:!1,pattern:this.pickNextPattern()}),this.boltCheckCooldown.set(t,this.elapsedTime+.16),!0}planDefenseForBeam(e,t,i,n,s,a,r,l=7792895){const c=i.clone().normalize(),u=e.clone().sub(t).dot(c);if(u<=2.5||u>n+6||t.clone().addScaledVector(c,u).distanceTo(e)>13.4+s)return null;const m=a?Math.max(10.6,s*3.15):z.clamp(s*3.45+1.6,6.2,9.2),v=m*.42,g=this.interceptBeam(t,c,u+1,r);if(g){const E=this.barriers[g.barrierIndex];if(E&&E.radius>=v*.85&&g.point.distanceTo(E.pos)<=E.radius*.65)return E.maxAge=Math.max(E.maxAge,E.age+.36),g}const p=z.clamp(u*.48,4.8,Math.min(18.5,u-2.2)),M=Math.max(2,u-p),y=t.clone().addScaledVector(c,M);y.y<m*.36&&(y.y=m*.36);const S=c.clone().negate();return this.createPanel(y,S,{team:r,scale:m,duration:a?.95:.88,color:l,shatter:!1,pattern:this.pickNextPattern()}),this.interceptBeam(t,c,u+1.5,r)}interceptBeam(e,t,i,n){let s=null,a=1/0;for(let r=0;r<this.barriers.length;r++){const l=this.barriers[r];if(l.shatter||l.team!==n||l.maxAge-l.age<.03)continue;const c=t.dot(l.normal);if(Math.abs(c)<.08)continue;const h=l.pos.clone().sub(e).dot(l.normal)/c;if(h<.5||h>i)continue;const u=e.clone().addScaledVector(t,h);u.distanceTo(l.pos)<=l.radius*.96&&h<a&&(a=h,s={point:u,normal:l.normal.clone(),panelPos:l.pos.clone(),distance:h,barrierIndex:r})}return s}pulseBarrierHit(e,t,i,n){const s=this.barriers[e];s&&!s.shatter&&(s.hitFlash=1,s.hitCount++,s.maxAge=Math.max(s.maxAge,s.age+.34)),this.spawnShieldHitVfx(t,i,n)}shatterBarrierAt(e){const t=this.barriers[e];!t||t.shatter||(t.shatter=!0,t.age=0,t.maxAge=.42,t.hitFlash=1,t.driftVel.copy(t.normal).multiplyScalar(-11),t.mat.uniforms.uShatter.value=1,this.spawnShieldHitVfx(t.pos,t.normal,"heavy"))}interceptBolt(e,t,i,n,s="bolt"){const a=t.clone().sub(e),r=a.length();if(r<1e-5)return null;const l=a.clone().divideScalar(r);let c=null,h=1/0,u=null;for(let d=0;d<this.barriers.length;d++){const f=this.barriers[d];if(f.shatter||f.team!==n||f.maxAge-f.age<.04)continue;const m=l.dot(f.normal);if(Math.abs(m)<.08)continue;const v=f.pos.clone().sub(e).dot(f.normal)/m;if(v<-i*1.1||v>r+i*1.1)continue;const g=e.clone().addScaledVector(l,z.clamp(v,0,r));g.distanceTo(f.pos)<=f.radius*.8+i*.25&&v<h&&(h=v,u=f,c={point:g,normal:f.normal.clone(),panelPos:f.pos.clone(),distance:Math.max(0,v),barrierIndex:d})}return u&&c?(u.hitFlash=1,u.hitCount++,u.maxAge=Math.max(u.maxAge,u.age+.48),this.spawnShieldHitVfx(c.point,c.normal,s),c):null}spawnCluster(e,t,i={}){const n=i.team??"player",s=i.scale??6.2,a=i.duration??.95,r=!!i.shatter,l=i.minSpacing??s*.88,c=t.clone().normalize();let h=e.clone();if(!r&&!this.isClearOfActivePanels(h,l,n)){const u=i.anchorCenter,d=i.shellRadius??(u?e.distanceTo(u):8.5),f=Math.abs(c.y)>.9?new x(1,0,0):new x(0,1,0),m=new x().crossVectors(c,f).normalize(),v=new x().crossVectors(c,m).normalize();for(let g=0;g<12;g++){const p=g/12*Math.PI*2,M=u?u.clone().add(c.clone().addScaledVector(m,Math.cos(p)*.58).addScaledVector(v,Math.sin(p)*.58).normalize().multiplyScalar(d)):e.clone().addScaledVector(m,Math.cos(p)*l).addScaledVector(v,Math.sin(p)*l);if(M.y<2.2&&(M.y=2.2),this.isClearOfActivePanels(M,l,n)){h=M;break}}}return this.createPanel(h,c,{team:n,scale:s,duration:a,color:i.color??7792895,shatter:r,pattern:i.pattern??this.pickNextPattern()}),r&&this.spawnShieldHitVfx(h,c,"heavy"),h}spawnShieldHitVfx(e,t,i="bolt"){const n=t.clone().normalize(),s=e.clone().addScaledVector(n,.14),a=i==="bolt"?0:i==="beam"?1:2,r=new He({transparent:!0,depthWrite:!1,side:Fe,blending:Ue,uniforms:{uProgress:{value:0},uSeed:{value:Math.random()*50},uMode:{value:a}},vertexShader:cc,fragmentShader:Pg}),l=new ht;l.position.copy(s),l.lookAt(s.clone().add(n)),l.renderOrder=14;const c=new ee(this.quadGeo,r);c.rotation.z=Math.random()*Math.PI*2,l.add(c),this.scene.add(l);const h=i==="bolt"?1.45:i==="beam"?2.6:2.2,u=i==="bolt"?4.2:i==="beam"?7.6:6.2,d=i==="bolt"?.27:i==="beam"?.23:.3;c.scale.setScalar(h),this.hitEffects.push({group:l,kind:i,flashMesh:c,flashMat:r,age:0,maxAge:d,baseScale:h,maxScale:u});const f=Math.abs(n.y)>.9?new x(1,0,0):new x(0,1,0),m=new x().crossVectors(n,f).normalize(),v=new x().crossVectors(n,m).normalize(),g=i==="bolt"?3:i==="beam"?2:4,p=i==="beam"?12381951:i==="heavy"?16770226:13291736;for(let S=0;S<g;S++){const E=Math.random()*Math.PI*2,w=(i==="bolt"?3.2:5.6)+Math.random()*3.8,C=n.clone().multiplyScalar(1.8+Math.random()*2.4).addScaledVector(m,Math.cos(E)*w).addScaledVector(v,Math.sin(E)*w);this.spawnSmokeWisp(s.clone().addScaledVector(m,(Math.random()-.5)*.4).addScaledVector(v,(Math.random()-.5)*.4),C,i==="heavy"?1.35:.85,i==="heavy"?4.6:2.95,i==="bolt"?.48+Math.random()*.22:.54+Math.random()*.22,i==="bolt"?.44:.52,p)}const M=i==="bolt"?13:i==="beam"?16:22;let y=0;for(let S=0;S<this.specks.length&&y<M;S++){const E=this.specks[S];if(E.active)continue;const w=Math.random()*Math.PI*2,C=(i==="bolt"?6:10)+Math.random()*(i==="bolt"?10.5:15),R=(i==="bolt"?2.4:5.2)+Math.random()*5;E.active=!0,E.pos.copy(s).addScaledVector(m,(Math.random()-.5)*.35).addScaledVector(v,(Math.random()-.5)*.35),E.vel.copy(n).multiplyScalar(R).addScaledVector(m,Math.cos(w)*C).addScaledVector(v,Math.sin(w)*C),E.age=0,E.maxAge=.28+Math.random()*.28,E.bright=i==="beam"?y%2===0:y%3===0,E.size=E.bright?.58+Math.random()*.48:.62+Math.random()*.62,y++}}spawnSmokeWisp(e,t,i,n,s,a,r){for(let l=0;l<this.smokePuffs.length;l++){const c=this.smokePuffs[l];if(!c.active){c.active=!0,c.pos.copy(e),c.vel.copy(t),c.startScale=i,c.maxScale=n,c.rot=Math.random()*Math.PI*2,c.rotSpeed=(Math.random()-.5)*1.4,c.age=0,c.maxAge=s,c.baseAlpha=a,c.color=r;return}}}createPanel(e,t,i){if(!i.shatter){let r=0,l=-1;for(let c=0;c<this.barriers.length;c++){const h=this.barriers[c];!h.shatter&&h.team===i.team&&(r++,l===-1&&(l=c))}if(r>=this.maxPanelsPerTeam&&l!==-1){const c=this.barriers[l];c.maxAge=Math.min(c.maxAge,c.age+.24)}}const n=Math.random()*50,s=new He({transparent:!0,depthWrite:!1,side:Fe,blending:ei,uniforms:{uAge:{value:0},uMaxAge:{value:i.duration},uHitFlash:{value:i.shatter?1:.26},uShatter:{value:i.shatter?1:0},uSeed:{value:n},uPattern:{value:i.pattern},uColor:{value:new xe(i.color)}},vertexShader:cc,fragmentShader:Rg}),a=new ee(this.quadGeo,s);if(a.position.copy(e),a.scale.setScalar(i.scale*1.18),a.lookAt(e.clone().add(t)),a.rotateZ(Math.floor(Math.random()*6)*(Math.PI/3)),a.renderOrder=12,this.scene.add(a),this.barriers.push({mesh:a,mat:s,pos:e.clone(),targetPos:e.clone(),normal:t.clone().normalize(),radius:i.scale*.48,team:i.team,age:0,maxAge:i.duration,hitFlash:i.shatter?1:.26,hitCount:0,shatter:i.shatter,driftVel:i.shatter?t.clone().multiplyScalar(-9.5):new x,seed:n,pattern:i.pattern}),this.barriers.length>16){const r=this.barriers.shift();this.scene.remove(r.mesh),r.mat.dispose()}}rayHitPanelInfo(e,t,i,n){const s=t.dot(n.normal);if(Math.abs(s)<.08)return null;const a=n.pos.clone().sub(e).dot(n.normal)/s;if(a<0||a>i)return null;const r=e.clone().addScaledVector(t,a);return{point:r,radialDist:r.distanceTo(n.pos)}}isClearOfActivePanels(e,t,i,n){const s=t*t;for(const a of this.barriers)if(!(a===n||a.shatter||a.team!==i)&&a.pos.distanceToSquared(e)<s)return!1;return!0}update(e){this.elapsedTime+=e;const t=1-Math.exp(-16*e);for(let s=this.barriers.length-1;s>=0;s--){const a=this.barriers[s];if(a.age+=e,a.hitFlash=Math.max(0,a.hitFlash-e*6.5),a.age>=a.maxAge){this.scene.remove(a.mesh),a.mat.dispose(),this.barriers.splice(s,1);continue}a.mat.uniforms.uAge.value=a.age,a.mat.uniforms.uMaxAge.value=a.maxAge,a.mat.uniforms.uHitFlash.value=a.hitFlash,a.shatter?(a.mesh.position.addScaledVector(a.driftVel,e),a.pos.copy(a.mesh.position)):(a.pos.lerp(a.targetPos,t),a.mesh.position.copy(a.pos))}this.boltCheckCooldown.size>320&&this.boltCheckCooldown.clear();for(let s=this.hitEffects.length-1;s>=0;s--){const a=this.hitEffects[s];if(a.age+=e,a.age>=a.maxAge){this.scene.remove(a.group),a.flashMat.dispose(),this.hitEffects.splice(s,1);continue}const r=a.age/a.maxAge,l=1-Math.pow(1-r,2.8);a.flashMesh.scale.setScalar(z.lerp(a.baseScale,a.maxScale,l)),a.flashMat.uniforms.uProgress.value=r}for(let s=0;s<this.smokePuffs.length;s++){const a=this.smokePuffs[s],r=this.smokeSprites[s];if(!a.active){r.visible=!1;continue}if(a.age+=e,a.age>=a.maxAge){a.active=!1,r.visible=!1;continue}a.vel.multiplyScalar(Math.exp(-3.2*e)),a.pos.addScaledVector(a.vel,e),a.rot+=a.rotSpeed*e;const l=a.age/a.maxAge,c=1-Math.pow(1-l,2.4),h=z.lerp(a.startScale,a.maxScale,c),u=l<.16?l/.16*a.baseAlpha:(1-(l-.16)/.84)*a.baseAlpha;r.visible=!0,r.position.copy(a.pos),r.scale.set(h,h,1),r.material.rotation=a.rot,r.material.color.setHex(a.color),r.material.opacity=Math.max(0,u)}let i=0,n=0;for(let s=0;s<this.specks.length;s++){const a=this.specks[s];if(!a.active)continue;if(a.age+=e,a.age>=a.maxAge){a.active=!1;continue}a.vel.y-=8.5*e,a.vel.multiplyScalar(Math.exp(-3.4*e)),a.pos.addScaledVector(a.vel,e);const r=a.age/a.maxAge,l=a.size*(1-r);this.dummy.position.copy(a.pos),this.dummy.rotation.set(a.age*10,a.age*7,0),this.dummy.scale.setScalar(Math.max(.05,l)),this.dummy.updateMatrix(),a.bright?this.brightSpeckMesh.setMatrixAt(n++,this.dummy.matrix):this.darkSpeckMesh.setMatrixAt(i++,this.dummy.matrix)}for(let s=i;s<this.maxSpecks;s++)this.darkSpeckMesh.setMatrixAt(s,this.zeroMat);for(let s=n;s<this.maxSpecks;s++)this.brightSpeckMesh.setMatrixAt(s,this.zeroMat);this.darkSpeckMesh.instanceMatrix.needsUpdate=!0,this.brightSpeckMesh.instanceMatrix.needsUpdate=!0}reset(){for(const e of this.barriers)this.scene.remove(e.mesh),e.mat.dispose();this.barriers.length=0,this.boltCheckCooldown.clear();for(const e of this.hitEffects)this.scene.remove(e.group),e.flashMat.dispose();this.hitEffects.length=0;for(let e=0;e<this.smokePuffs.length;e++)this.smokePuffs[e].active=!1,this.smokeSprites[e].visible=!1;for(let e=0;e<this.specks.length;e++)this.specks[e].active=!1,this.darkSpeckMesh.setMatrixAt(e,this.zeroMat),this.brightSpeckMesh.setMatrixAt(e,this.zeroMat);this.darkSpeckMesh.instanceMatrix.needsUpdate=!0,this.brightSpeckMesh.instanceMatrix.needsUpdate=!0}}const Lg=`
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
`,Ig=`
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
`,Bg=`
  varying vec3 vNormalView;
  varying vec3 vViewPos;
  void main() {
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormalView = normalize(normalMatrix * normal);
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`,Fg=`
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
`,Ug=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Ng=`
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
`;class Og{scene;explosions=[];sphereGeo;ringGeo;spikeGeo;smokeGeo;quadGeo;constructor(e){this.scene=e,this.sphereGeo=new Ss(1,2),this.ringGeo=new sn(.76,1,28),this.spikeGeo=new en(.055,1,4),this.spikeGeo.translate(0,.5,0),this.smokeGeo=new Ss(.72,1),this.quadGeo=new pt(2,2)}spawn(e,t=4.5,i=.72,n="classic"){const s=n==="energy_clash",a=new ht;a.position.copy(e);const r=new He({transparent:!0,depthWrite:!0,uniforms:{uProgress:{value:0},uSeed:{value:Math.random()*50},uEnergyStyle:{value:s?1:0}},vertexShader:Lg,fragmentShader:Ig}),l=new ht,c=new ee(this.sphereGeo,r);if(c.scale.setScalar(s?1.18:1.05),l.add(c),!s){const S=[[.65,.35,.2,.78],[-.62,.28,-.25,.74],[.18,.75,-.35,.72],[-.25,-.32,.58,.66],[.2,.15,-.62,.64]];for(const[E,w,C,R]of S){const b=new ee(this.sphereGeo,r);b.position.set(E,w,C),b.scale.setScalar(R),l.add(b)}}a.add(l);let h=null,u=null;t>=3.2&&(u=new He({transparent:!0,depthWrite:!1,side:Fe,blending:Ue,uniforms:{uProgress:{value:0},uSeed:{value:Math.random()*50},uTint:{value:new xe(s?13809919:16765562)}},vertexShader:Ug,fragmentShader:Ng}),h=new ee(this.quadGeo,u),h.scale.setScalar(4.4),h.renderOrder=16,a.add(h));const d=new Ye({color:s?15258879:16770206,transparent:!0,opacity:.92,side:Fe,blending:Ue,depthWrite:!1}),f=new ee(this.ringGeo,d);f.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,0),a.add(f);const m=new ht,v=new Ye({color:s?15919359:16776416,transparent:!0,opacity:.96,blending:Ue,depthWrite:!1}),g=s?26:22;for(let S=0;S<g;S++){const E=new ee(this.spikeGeo,v),w=new x(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize();E.quaternion.setFromUnitVectors(new x(0,1,0),w),S<(s?18:12)?E.scale.set(.6+Math.random()*.45,(s?3.8:3.2)+Math.random()*3,.6):(E.position.copy(w).multiplyScalar(1.3+Math.random()*1.1),E.scale.set(1.45,.65+Math.random()*.55,1.45)),m.add(E)}a.add(m);const p=new ht,M=new He({transparent:!0,depthWrite:!1,uniforms:{uOpacity:{value:s?.92:.76},uBaseCol:{value:new xe(s?7030168:6046322)},uRimCol:{value:new xe(s?2232123:1970985)}},vertexShader:Bg,fragmentShader:Fg}),y=s?16:12;for(let S=0;S<y;S++){const E=new ee(this.smokeGeo,M),w=S/y*Math.PI*2+Math.random()*.4,C=(Math.random()-.25)*1.15,R=s?1.28:1.15;E.position.set(Math.cos(w)*Math.cos(C)*R,Math.sin(C)*1,Math.sin(w)*Math.cos(C)*R),E.scale.setScalar((s?.64:.52)+Math.random()*.55),p.add(E)}a.add(p),a.scale.setScalar(t*.25),this.scene.add(a),this.explosions.push({group:a,style:n,coreMat:r,coreGroup:l,starburstMesh:h,starburstMat:u,ringMesh:f,ringMat:d,spikesMesh:m,smokeGroup:p,smokeMat:M,age:0,maxAge:i,scale:t})}update(e,t){for(let i=this.explosions.length-1;i>=0;i--){const n=this.explosions[i];if(n.age+=e,n.age>=n.maxAge){this.scene.remove(n.group),n.coreMat.dispose(),n.ringMat.dispose(),n.smokeMat.dispose(),n.starburstMat?.dispose();const c=n.spikesMesh.children[0];c&&c.material.dispose(),this.explosions.splice(i,1);continue}const s=n.age/n.maxAge,a=1-Math.pow(1-Math.min(1,s*1.6),4);if(n.group.scale.setScalar(n.scale*(.28+a*.95)),n.coreMat.uniforms.uProgress.value=s,n.starburstMesh&&n.starburstMat){const c=Math.min(1,s/.24);n.starburstMesh.visible=c<.99,n.starburstMesh.visible&&(t&&n.starburstMesh.lookAt(t),n.starburstMesh.scale.setScalar(3.2+c*3.8),n.starburstMat.uniforms.uProgress.value=c)}n.ringMesh.scale.setScalar(1+s*3.6),n.ringMat.opacity=Math.max(0,(1-s*1.55)*.9);const r=Math.min(1,s*2.45);n.spikesMesh.scale.setScalar(.5+r*1.75),n.spikesMesh.visible=r<.98;const l=n.spikesMesh.children[0].material;l.opacity=Math.max(0,1-r),n.smokeGroup.scale.setScalar(.85+s*(n.style==="energy_clash"?1.35:1.15)),n.smokeGroup.position.y=s*.85,n.smokeMat.uniforms.uOpacity.value=Math.max(0,(1-s)*(n.style==="energy_clash"?.92:.72))}}reset(){for(const e of this.explosions){this.scene.remove(e.group),e.coreMat.dispose(),e.ringMat.dispose(),e.smokeMat.dispose(),e.starburstMat?.dispose();const t=e.spikesMesh.children[0];t&&t.material.dispose()}this.explosions.length=0}}const hc=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,zg=`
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
`,Vg=`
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
`;class Gg{scene;rings=[];clashBursts=[];windStreaks=[];quadGeo;streakMesh;maxStreaks=48;dummy=new vt;zeroMat=new qe().makeScale(0,0,0);constructor(e){this.scene=e,this.quadGeo=new pt(2,2);const t=new wt(.055,.055,1),i=new Ye({color:16777215,transparent:!0,opacity:.68,depthWrite:!1});this.streakMesh=new Bn(t,i,this.maxStreaks),this.streakMesh.frustumCulled=!1,e.add(this.streakMesh);for(let n=0;n<this.maxStreaks;n++)this.windStreaks.push({active:!1,pos:new x,vel:new x,length:6,age:0,maxAge:.25}),this.streakMesh.setMatrixAt(n,this.zeroMat);this.streakMesh.instanceMatrix.needsUpdate=!0}spawn(e,t,i=10.5){const n=t.clone().normalize();for(let s=0;s<2;s++){const a=new He({transparent:!0,depthWrite:!1,side:Fe,uniforms:{uProgress:{value:0},uSeed:{value:Math.random()*50}},vertexShader:hc,fragmentShader:zg}),r=new ee(this.quadGeo,a);r.position.copy(e).addScaledVector(n,s===0?.4:-2),r.lookAt(r.position.clone().add(n)),r.rotateZ(Math.random()*Math.PI*2),r.scale.setScalar(.8),r.renderOrder=10,this.scene.add(r),this.rings.push({mesh:r,material:a,age:0,maxAge:s===0?.32:.24,maxScale:s===0?i:i*.62})}}spawnClashStarburst(e,t,i=7.5){const n=new He({transparent:!0,depthWrite:!1,side:Fe,uniforms:{uProgress:{value:0},uSeed:{value:Math.random()*50}},vertexShader:hc,fragmentShader:Vg}),s=new ee(this.quadGeo,n);s.position.copy(e),s.lookAt(t),s.rotateZ(Math.random()*Math.PI*2),s.scale.setScalar(i*.45),s.renderOrder=15,this.scene.add(s),this.clashBursts.push({mesh:s,material:n,age:0,maxAge:.16,maxScale:i})}spawnWindStreak(e,t){const i=t.length();if(i<32)return;const n=t.clone().divideScalar(i),s=Math.abs(n.y)>.9?new x(1,0,0):new x(0,1,0),a=new x().crossVectors(n,s).normalize(),r=new x().crossVectors(a,n).normalize();for(let l=0;l<this.windStreaks.length;l++){const c=this.windStreaks[l];if(!c.active){c.active=!0;const h=Math.random()*Math.PI*2,u=4.5+Math.random()*16;c.pos.copy(e).addScaledVector(n,14+Math.random()*24).addScaledVector(a,Math.cos(h)*u).addScaledVector(r,Math.sin(h)*u*.7),c.vel.copy(n).multiplyScalar(-i*.65),c.length=5.5+Math.random()*9,c.age=0,c.maxAge=.18+Math.random()*.14;return}}}update(e){for(let i=this.rings.length-1;i>=0;i--){const n=this.rings[i];if(n.age+=e,n.age>=n.maxAge){this.scene.remove(n.mesh),n.material.dispose(),this.rings.splice(i,1);continue}const s=n.age/n.maxAge,r=.8+(1-Math.pow(1-s,3))*n.maxScale;n.mesh.scale.set(r,r,1),n.material.uniforms.uProgress.value=s}for(let i=this.clashBursts.length-1;i>=0;i--){const n=this.clashBursts[i];if(n.age+=e,n.age>=n.maxAge){this.scene.remove(n.mesh),n.material.dispose(),this.clashBursts.splice(i,1);continue}const s=n.age/n.maxAge,a=1-Math.pow(1-s,2.5);n.mesh.scale.setScalar(n.maxScale*(.4+a*.9)),n.material.uniforms.uProgress.value=s}let t=0;for(let i=0;i<this.windStreaks.length;i++){const n=this.windStreaks[i];if(!n.active)continue;if(n.age+=e,n.age>=n.maxAge){n.active=!1;continue}n.pos.addScaledVector(n.vel,e);const s=n.age/n.maxAge,a=Math.sin(s*Math.PI);this.dummy.position.copy(n.pos),this.dummy.lookAt(n.pos.clone().add(n.vel)),this.dummy.scale.set(a,a,n.length*a),this.dummy.updateMatrix(),this.streakMesh.setMatrixAt(t++,this.dummy.matrix)}for(let i=t;i<this.maxStreaks;i++)this.streakMesh.setMatrixAt(i,this.zeroMat);this.streakMesh.instanceMatrix.needsUpdate=!0}reset(){for(const e of this.rings)this.scene.remove(e.mesh),e.material.dispose();this.rings.length=0;for(const e of this.clashBursts)this.scene.remove(e.mesh),e.material.dispose();this.clashBursts.length=0;for(let e=0;e<this.windStreaks.length;e++)this.windStreaks[e].active=!1,this.streakMesh.setMatrixAt(e,this.zeroMat);this.streakMesh.instanceMatrix.needsUpdate=!0}}class Hg{scene;chargeGroup;chargeLineMesh;chargeLineMat;chargeRingMesh;chargeRingMat;waves=[];rings=[];cutMarks=[];slashWaveGeo;shockRingGeo;cutMarkGeo;elapsed=0;constructor(e){this.scene=e,this.chargeGroup=new ht,this.chargeGroup.visible=!1;const t=new pt(16,.56);this.chargeLineMat=new He({transparent:!0,depthWrite:!1,depthTest:!1,side:Fe,blending:Ue,uniforms:{uTime:{value:0},uCharge:{value:0},uOvercharge:{value:0}},vertexShader:`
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
      `}),this.chargeLineMesh=new ee(t,this.chargeLineMat),this.chargeLineMesh.renderOrder=18,this.chargeGroup.add(this.chargeLineMesh);const i=new pt(5.8,5.8);this.chargeRingMat=new He({transparent:!0,depthWrite:!1,depthTest:!1,side:Fe,blending:Ue,uniforms:{uTime:{value:0},uCharge:{value:0}},vertexShader:`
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
      `}),this.chargeRingMesh=new ee(i,this.chargeRingMat),this.chargeRingMesh.renderOrder=17,this.chargeGroup.add(this.chargeRingMesh),e.add(this.chargeGroup),this.slashWaveGeo=new pt(126,58),this.shockRingGeo=new pt(2,2),this.cutMarkGeo=new pt(26,1.15)}setChargePreview(e,t,i,n,s,a){if(this.chargeGroup.visible=e,!e)return;const r=i.clone().normalize(),l=n.clone().normalize(),c=new x().crossVectors(r,l).normalize(),h=new x().crossVectors(c,r).normalize(),u=new qe().makeBasis(c,h,r.clone().negate());this.chargeGroup.position.copy(t),this.chargeGroup.quaternion.setFromRotationMatrix(u),this.chargeLineMat.uniforms.uCharge.value=s,this.chargeLineMat.uniforms.uOvercharge.value=a?1:0,this.chargeRingMat.uniforms.uCharge.value=s}spawnReleaseSlash(e,t,i,n){const s=t.clone().normalize(),a=i.clone().normalize(),r=new x().crossVectors(s,a).normalize(),l=new x().crossVectors(r,s).normalize(),c=new He({transparent:!0,depthWrite:!1,side:Fe,blending:Ue,uniforms:{uProgress:{value:0}},vertexShader:`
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
      `}),h=new ee(this.slashWaveGeo,c),u=new qe().makeBasis(r,s,l);h.quaternion.setFromRotationMatrix(u),h.position.copy(e).addScaledVector(s,14),this.scene.add(h),this.waves.push({mesh:h,mat:c,origin:e.clone(),dir:s,age:0,maxAge:.44});const d=e.clone().addScaledVector(s,16),f=new qe().makeBasis(r,s,l);for(let m=0;m<3;m++){const v=new He({transparent:!0,depthWrite:!1,side:Fe,blending:Ue,uniforms:{uProgress:{value:0},uTint:{value:new xe(m===0?16777215:m===1?6482175:16734834)}},vertexShader:`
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
        `}),g=new ee(this.shockRingGeo,v);g.position.copy(d).addScaledVector(l,(m-1)*.75),g.quaternion.setFromRotationMatrix(f),g.visible=!1,this.scene.add(g),this.rings.push({mesh:g,mat:v,age:0,delay:m*.045,maxAge:.46+m*.06,startScale:5.5+m*2.5,endScale:128+m*32})}for(let m=0;m<n.length;m++)this.spawnSeveranceFlash(n[m],r,l,1.2)}spawnSeveranceFlash(e,t,i,n=1){const s=new Ye({color:16771205,transparent:!0,opacity:1,side:Fe,blending:Ue,depthWrite:!1}),a=new ee(this.cutMarkGeo,s),r=new x().crossVectors(t,i).normalize(),l=new qe().makeBasis(t,i,r);a.quaternion.setFromRotationMatrix(l),a.position.copy(e),a.scale.set(n*1.4,n,1),this.scene.add(a),this.cutMarks.push({mesh:a,mat:s,age:0,maxAge:.34})}update(e){this.elapsed+=e,this.chargeLineMat.uniforms.uTime.value=this.elapsed,this.chargeRingMat.uniforms.uTime.value=this.elapsed;for(let t=this.waves.length-1;t>=0;t--){const i=this.waves[t];i.age+=e;const n=z.clamp(i.age/i.maxAge,0,1),s=16+n*380;i.mesh.position.copy(i.origin).addScaledVector(i.dir,s),i.mesh.scale.set(1+n*1.15,1+n*.55,1),i.mat.uniforms.uProgress.value=n,i.age>=i.maxAge&&(this.scene.remove(i.mesh),i.mat.dispose(),this.waves.splice(t,1))}for(let t=this.rings.length-1;t>=0;t--){const i=this.rings[t];if(i.delay>0){i.delay-=e;continue}i.mesh.visible=!0,i.age+=e;const n=z.clamp(i.age/i.maxAge,0,1),s=1-Math.pow(1-n,3),a=z.lerp(i.startScale,i.endScale,s);i.mesh.scale.setScalar(a),i.mat.uniforms.uProgress.value=n,i.age>=i.maxAge&&(this.scene.remove(i.mesh),i.mat.dispose(),this.rings.splice(t,1))}for(let t=this.cutMarks.length-1;t>=0;t--){const i=this.cutMarks[t];i.age+=e;const n=z.clamp(i.age/i.maxAge,0,1);i.mat.opacity=1-n,i.mesh.scale.x*=1+e*3.8,i.mesh.scale.y=Math.max(.08,(1-n)*1.2),i.age>=i.maxAge&&(this.scene.remove(i.mesh),i.mat.dispose(),this.cutMarks.splice(t,1))}}reset(){this.chargeGroup.visible=!1;for(const e of this.waves)this.scene.remove(e.mesh),e.mat.dispose();this.waves=[];for(const e of this.rings)this.scene.remove(e.mesh),e.mat.dispose();this.rings=[];for(const e of this.cutMarks)this.scene.remove(e.mesh),e.mat.dispose();this.cutMarks=[]}}const uc=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Wg=`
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
`,qg=`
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
`,Xg=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Yg=`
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
`;class Kg{scene;webs=[];razors=[];flashes=[];shockRings=[];cubes=[];cubePoolIndex=0;webGeo=new pt(1,1);razorGeo=new pt(12.5,19.5);slashBarGeo=new pt(1,.095);ringGeo=new sn(.78,1,36);cubeGeo=new wt(1,1,1);cubeMat;cubeHotMat;cubeGlowEdgeMat;tmpUp=new x(0,1,0);tmpZ=new x(0,0,1);tmpQuat=new gt;constructor(e,t=!1){this.scene=e,this.cubeMat=new zt({color:2896446,roughness:.78,metalness:.12}),this.cubeHotMat=new zt({color:2364956,emissive:new xe(16719944),emissiveIntensity:1.65,roughness:.48,metalness:.2}),this.cubeGlowEdgeMat=new zt({color:3876124,emissive:new xe(16739108),emissiveIntensity:1.35,roughness:.55,metalness:.15});const i=t?84:144;for(let n=0;n<i;n++){const s=n%3===0?this.cubeHotMat:n%3===1?this.cubeGlowEdgeMat:this.cubeMat,a=new ee(this.cubeGeo,s);a.visible=!1,a.castShadow=!1,a.receiveShadow=!0,e.add(a),this.cubes.push({mesh:a,vel:new x,angVel:new x,age:0,life:1,baseScale:new x(1,1,1),active:!1})}}spawnSpiderwebGrid(e){const t=new ht,i=e.normal.clone().normalize();t.position.copy(e.point).addScaledVector(i,e.isBossWeb?.2:.35);const n=[],s=(c,h,u)=>{const d=new He({vertexShader:uc,fragmentShader:Wg,transparent:!0,depthWrite:!1,blending:ei,side:Fe,uniforms:{uProgress:{value:0},uSeed:{value:u},uOvercharge:{value:e.overcharge?1:0}}}),f=new ee(this.webGeo,d);f.scale.setScalar(c*1.02),f.quaternion.copy(h),f.renderOrder=13,t.add(f),n.push(d);const m=new He({vertexShader:uc,fragmentShader:qg,transparent:!0,depthWrite:!1,blending:Ue,side:Fe,uniforms:{uProgress:{value:0},uSeed:{value:u},uOvercharge:{value:e.overcharge?1:0}}}),v=new ee(this.webGeo,m);v.scale.setScalar(c),v.quaternion.copy(h),v.position.copy(new x(0,0,.06).applyQuaternion(h)),v.renderOrder=14,t.add(v),n.push(m)},a=new gt().setFromUnitVectors(this.tmpZ,i),r=new gt().setFromAxisAngle(i,Math.random()*Math.PI*2);if(a.premultiply(r),s(e.size,a,Math.random()),e.isBossWeb){const c=a.clone().multiply(new gt().setFromEuler(new bt(.85,.65,.42))),h=a.clone().multiply(new gt().setFromEuler(new bt(-.78,-.62,1.18)));s(e.size*.94,c,Math.random()+.37),s(e.size*.88,h,Math.random()+.71)}this.scene.add(t);const l=new x;if(e.trackTarget){const c=e.trackTarget();c&&l.copy(t.position).sub(c)}this.webs.push({group:t,mats:n,age:0,duration:e.duration??(e.overcharge?.9:.78),detonateAt:e.detonateDelay??.23,detonated:!1,isBossWeb:e.isBossWeb,onDetonate:e.onDetonate,trackTarget:e.trackTarget,offsetFromTarget:l})}spawnCubeShatter(e,t,i=!1,n){const s=t.clone().normalize(),a=new x().crossVectors(Math.abs(s.y)<.9?this.tmpUp:new x(1,0,0),s).normalize(),r=new x().crossVectors(s,a).normalize(),l=n??(i?38:26),c=i?18:13.5;for(let h=0;h<l;h++){const u=this.cubes[this.cubePoolIndex];this.cubePoolIndex=(this.cubePoolIndex+1)%this.cubes.length;const d=(Math.random()-.5)*c,f=(Math.random()-.5)*c;u.mesh.position.copy(e).addScaledVector(a,d).addScaledVector(r,f).addScaledVector(s,.5+Math.random()*1.4);const m=1.15+Math.random()*2.1,v=1.05+Math.random()*1.95,g=1.15+Math.random()*2.1;u.baseScale.set(m,v,g),u.mesh.scale.copy(u.baseScale),u.mesh.rotation.set(Math.random()*6.28,Math.random()*6.28,Math.random()*6.28),u.mesh.visible=!0;const p=16+Math.random()*(i?34:26);u.vel.copy(s).multiplyScalar(p).addScaledVector(a,d*1.7+(Math.random()-.5)*14).addScaledVector(r,f*1.7+(Math.random()-.5)*14),u.vel.y+=7+Math.random()*14,u.angVel.set((Math.random()-.5)*12,(Math.random()-.5)*12,(Math.random()-.5)*12),u.age=0,u.life=1.9+Math.random()*1.1,u.active=!0}}spawnRangedSlash(e,t,i,n=!1){const s=t.clone().sub(e),a=Math.max(4,s.length());s.divideScalar(a);const r=new ht;r.position.copy(e);const l=new x().crossVectors(s,this.tmpUp);l.lengthSq()<1e-4&&l.set(1,0,0),l.normalize();const c=new x().crossVectors(l,s).normalize(),h=new qe().makeBasis(s,c,l);r.quaternion.setFromRotationMatrix(h),this.tmpQuat.setFromAxisAngle(s,i),r.quaternion.premultiply(this.tmpQuat);const u=[],d=(g,p)=>{const M=new He({vertexShader:Xg,fragmentShader:Yg,transparent:!0,depthWrite:!1,blending:Ue,side:Fe,uniforms:{uAlpha:{value:1},uOvercharge:{value:n?1:0}}}),y=new ee(this.razorGeo,M);y.rotation.x=g,y.scale.setScalar(p),y.renderOrder=14,r.add(y),u.push(M)};d(0,1),d(Math.PI*.42,.78);const f=n?.95:.72,m=n?1.75:1.38;r.scale.setScalar(f),this.scene.add(r);const v=z.clamp(a/250,.14,.42);this.razors.push({group:r,mats:u,start:e.clone(),end:t.clone(),age:0,duration:v,spinRate:(i>=0?1:-1)*1.6,startScale:f,endScale:m})}spawnMalevolentSlashBurst(e,t=18,i=!1,n=6){const s=new ht;s.position.copy(e);const a=[];for(let r=0;r<n;r++){const l=new Ye({color:9046054,transparent:!0,opacity:.92,blending:ei,depthWrite:!1,side:Fe}),c=new Ye({color:r%3===0&&i?10287359:r%2===0?16777215:16726888,transparent:!0,opacity:.98,blending:Ue,depthWrite:!1,side:Fe}),h=new ht;h.position.set((Math.random()-.5)*t*.32,(Math.random()-.5)*t*.32,(Math.random()-.5)*t*.32),h.rotation.set((Math.random()-.5)*Math.PI,Math.random()*Math.PI*2,(Math.random()-.5)*Math.PI);const u=new ee(this.slashBarGeo,l);u.scale.set(1.06,2.2,1),u.renderOrder=14;const d=new ee(this.slashBarGeo,c);d.scale.set(1,1,1),d.position.z=.04,d.renderOrder=15,h.add(u,d),s.add(h),a.push(l,c)}s.scale.setScalar(t*.4),this.scene.add(s),this.flashes.push({group:s,mats:a,age:0,duration:.28,baseScale:t,lookAtCam:!1})}spawnCrossSlashFlash(e,t=12.5,i=!1){const n=new ht;n.position.copy(e);const s=new Ye({color:7013404,transparent:!0,opacity:.9,blending:ei,depthWrite:!1,side:Fe}),a=new Ye({color:i?16772854:16726888,transparent:!0,opacity:.98,blending:Ue,depthWrite:!1,side:Fe}),r=.65+(Math.random()-.5)*.35,l=-.65+(Math.random()-.5)*.35;for(const c of[r,l]){const h=new ee(this.slashBarGeo,s);h.rotation.z=c,h.scale.set(1.08,2.1,1),h.renderOrder=14;const u=new ee(this.slashBarGeo,a);u.rotation.z=c,u.position.z=.05,u.renderOrder=15,n.add(h,u)}n.scale.setScalar(t*.4),this.scene.add(n),this.flashes.push({group:n,mats:[s,a],age:0,duration:.24,baseScale:t,lookAtCam:!0})}spawnShockRing(e,t,i,n,s=!1){const a=new Ye({color:s?10286847:16724060,transparent:!0,opacity:.92,blending:Ue,depthWrite:!1,side:Fe}),r=new ee(this.ringGeo,a);r.position.copy(e).addScaledVector(t,.25),r.quaternion.setFromUnitVectors(this.tmpZ,t.clone().normalize()),r.scale.setScalar(i),r.renderOrder=14,this.scene.add(r),this.shockRings.push({mesh:r,mat:a,age:0,duration:.3,startScale:i,endScale:n})}update(e,t){for(let i=this.webs.length-1;i>=0;i--){const n=this.webs[i];if(n.age+=e,n.trackTarget){const a=n.trackTarget();a&&n.group.position.copy(a).add(n.offsetFromTarget)}!n.detonated&&n.age>=n.detonateAt&&(n.detonated=!0,n.onDetonate?.());const s=z.clamp(n.age/n.duration,0,1);for(let a=0;a<n.mats.length;a++)n.mats[a].uniforms.uProgress.value=s;if(n.age>=n.duration){this.scene.remove(n.group);for(const a of n.mats)a.dispose();this.webs.splice(i,1)}}for(let i=this.razors.length-1;i>=0;i--){const n=this.razors[i];n.age+=e;const s=z.clamp(n.age/n.duration,0,1);n.group.position.lerpVectors(n.start,n.end,s);const a=z.lerp(n.startScale,n.endScale,Math.sqrt(s));n.group.scale.setScalar(a);const r=s<.72?1:1-(s-.72)/.28;for(const l of n.mats)l.uniforms.uAlpha.value=r;if(n.group.rotateX(n.spinRate*e),n.age>=n.duration){this.scene.remove(n.group);for(const l of n.mats)l.dispose();this.razors.splice(i,1)}}for(let i=this.flashes.length-1;i>=0;i--){const n=this.flashes[i];n.age+=e;const s=z.clamp(n.age/n.duration,0,1);n.lookAtCam&&n.group.lookAt(t);const a=n.baseScale*(.45+.85*Math.sqrt(s));n.group.scale.set(a,a*(1.05-s*.45),a);const r=1-s;for(const l of n.mats)l.opacity=r*.96;if(n.age>=n.duration){this.scene.remove(n.group);for(const l of n.mats)l.dispose();this.flashes.splice(i,1)}}for(let i=this.shockRings.length-1;i>=0;i--){const n=this.shockRings[i];n.age+=e;const s=z.clamp(n.age/n.duration,0,1),a=1-Math.pow(1-s,3);n.mesh.scale.setScalar(z.lerp(n.startScale,n.endScale,a)),n.mat.opacity=(1-s)*.9,n.age>=n.duration&&(this.scene.remove(n.mesh),n.mat.dispose(),this.shockRings.splice(i,1))}for(let i=0;i<this.cubes.length;i++){const n=this.cubes[i];if(!n.active)continue;if(n.age+=e,n.age>=n.life){n.active=!1,n.mesh.visible=!1;continue}n.vel.y-=42*e,n.mesh.position.addScaledVector(n.vel,e),n.mesh.rotation.x+=n.angVel.x*e,n.mesh.rotation.y+=n.angVel.y*e,n.mesh.rotation.z+=n.angVel.z*e;const s=n.baseScale.y*.5;n.mesh.position.y<s&&(n.mesh.position.y=s,n.vel.y=Math.abs(n.vel.y)*.36,n.vel.x*=.74,n.vel.z*=.74,n.angVel.multiplyScalar(.76));const a=1-n.age/n.life;if(a<.25){const r=a/.25;n.mesh.scale.copy(n.baseScale).multiplyScalar(Math.max(.01,r))}}}reset(){for(const e of this.webs){this.scene.remove(e.group);for(const t of e.mats)t.dispose()}this.webs=[];for(const e of this.razors){this.scene.remove(e.group);for(const t of e.mats)t.dispose()}this.razors=[];for(const e of this.flashes){this.scene.remove(e.group);for(const t of e.mats)t.dispose()}this.flashes=[];for(const e of this.shockRings)this.scene.remove(e.mesh),e.mat.dispose();this.shockRings=[];for(const e of this.cubes)e.active=!1,e.mesh.visible=!1}}class jg{scene;elapsed=0;rifts=[];threads=[];ghosts=[];sparks=[];riftPlaneGeo;ringPlaneGeo;shardGeo;shardMatViolet;shardMatCyan;ghostRobeGeo;ghostTorsoGeo;ghostHeadGeo;beaconGroup;beaconRingMat;beaconPillarMat;beaconLineMesh;beaconLineMat;decoyGroup;decoyMat;decoyRingMat;decoyActive=!1;decoyTimer=0;decoyMaxLife=2.8;decoyPos=new x;constructor(e){this.scene=e,this.riftPlaneGeo=new pt(18,26),this.ringPlaneGeo=new pt(34,34),this.shardGeo=new qn(.55,0),this.shardMatViolet=new Ye({color:14264063,transparent:!0,opacity:.95,blending:Ue,depthWrite:!1}),this.shardMatCyan=new Ye({color:7534335,transparent:!0,opacity:.95,blending:Ue,depthWrite:!1}),this.ghostRobeGeo=new en(1.05,2.55,10,1,!0),this.ghostTorsoGeo=new kr(.46,.95,4,8),this.ghostHeadGeo=new ai(.36,10,8),this.beaconGroup=new ht,this.beaconGroup.visible=!1;const t=new pt(14,14);this.beaconRingMat=new He({transparent:!0,depthWrite:!1,depthTest:!1,side:Fe,blending:Ue,uniforms:{uTime:{value:0},uColorA:{value:new xe(12088831)},uColorB:{value:new xe(6221567)}},vertexShader:`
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
      `});const i=new ee(t,this.beaconRingMat);i.renderOrder=21,this.beaconGroup.add(i);const n=new ee(t,this.beaconRingMat);n.rotation.x=Math.PI*.5,n.scale.setScalar(.92),n.renderOrder=21,this.beaconGroup.add(n);const s=new Wn(.22,.55,24,10,1,!0);this.beaconPillarMat=new Ye({color:12088831,transparent:!0,opacity:.48,side:Fe,blending:Ue,depthWrite:!1,depthTest:!1});const a=new ee(s,this.beaconPillarMat);a.renderOrder=20,this.beaconGroup.add(a),e.add(this.beaconGroup);const r=new Wn(.22,.22,1,8,1,!0);r.rotateX(Math.PI*.5),this.beaconLineMat=new Ye({color:12088831,transparent:!0,opacity:.44,blending:Ue,depthWrite:!1,depthTest:!1}),this.beaconLineMesh=new ee(r,this.beaconLineMat),this.beaconLineMesh.visible=!1,this.beaconLineMesh.renderOrder=19,e.add(this.beaconLineMesh),this.decoyGroup=new ht,this.decoyGroup.visible=!1,this.decoyMat=this.createHologramMat(11955199,5436159);const l=new ee(this.ghostRobeGeo,this.decoyMat);l.position.y=-.35;const c=new ee(this.ghostTorsoGeo,this.decoyMat);c.position.y=.28;const h=new ee(this.ghostHeadGeo,this.decoyMat);h.position.y=1.22,this.decoyGroup.add(l,c,h),this.decoyRingMat=new He({transparent:!0,depthWrite:!1,side:Fe,blending:Ue,uniforms:{uTime:{value:0},uFade:{value:1}},vertexShader:`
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
      `});const u=new ee(new pt(5.6,5.6),this.decoyRingMat);u.rotation.x=Math.PI*.5,u.position.y=-1.25,this.decoyGroup.add(u),e.add(this.decoyGroup)}createHologramMat(e,t){return new He({transparent:!0,depthWrite:!1,side:Fe,blending:Ue,uniforms:{uTime:{value:0},uFade:{value:1},uColorA:{value:new xe(e)},uColorB:{value:new xe(t)}},vertexShader:`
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
      `})}setBeaconPreview(e,t,i,n,s){if(this.beaconGroup.visible=e,this.beaconLineMesh.visible=e,!e)return;this.beaconGroup.position.copy(i);const a=this.beaconGroup.children[0];a&&a.lookAt(s),n==="ambush"?(this.beaconRingMat.uniforms.uColorA.value.setHex(16724064),this.beaconRingMat.uniforms.uColorB.value.setHex(16766538),this.beaconPillarMat.color.setHex(16728682),this.beaconLineMat.color.setHex(16739208)):n==="phase"?(this.beaconRingMat.uniforms.uColorA.value.setHex(2683647),this.beaconRingMat.uniforms.uColorB.value.setHex(13667071),this.beaconPillarMat.color.setHex(4650239),this.beaconLineMat.color.setHex(5436159)):(this.beaconRingMat.uniforms.uColorA.value.setHex(12613887),this.beaconRingMat.uniforms.uColorB.value.setHex(6221567),this.beaconPillarMat.color.setHex(12613887),this.beaconLineMat.color.setHex(12613887));const r=1+Math.sin(this.elapsed*16)*.1;this.beaconGroup.scale.setScalar(r);const l=t.distanceTo(i);l>1.5?(this.beaconLineMesh.position.copy(t).lerp(i,.5),this.beaconLineMesh.lookAt(i),this.beaconLineMesh.scale.set(.85,.85,l)):this.beaconLineMesh.visible=!1}spawnWarp(e,t,i,n){const s=n==="ambush"?16723554:n==="phase"?2552063:11821823,a=n==="ambush"?16765514:6485247,r=t.clone().sub(e),l=r.length(),c=l>.1?r.clone().divideScalar(l):new x(0,0,-1);if(this.spawnFracturePortal(e,s,a,1.05),this.spawnFracturePortal(t,a,s,n==="ambush"?1.4:1.25),l>2){const h=new x().crossVectors(c,new x(0,1,0));h.lengthSq()<.01&&h.set(1,0,0),h.normalize();const u=new x().crossVectors(h,c).normalize(),d=[16777215,s,a];for(let f=0;f<3;f++){const v=[];for(let y=0;y<=14;y++){const S=y/14,E=e.clone().lerp(t,S);if(y>0&&y<14){const w=(f===0?1.1:2.8)*Math.sin(S*Math.PI);E.addScaledVector(h,(Math.random()-.5)*2*w),E.addScaledVector(u,(Math.random()-.5)*2*w)}v.push(E)}const g=new dt().setFromPoints(v),p=new $i({color:d[f],transparent:!0,opacity:f===0?1:.85,blending:Ue,depthWrite:!1}),M=new Pn(g,p);M.renderOrder=17,this.scene.add(M),this.threads.push({line:M,mat:p,age:0,maxAge:.34+f*.07})}}if(l>8){const h=[.18,.36,.54,.72,.88],u=new gt().setFromUnitVectors(new x(0,1,0),new x(c.x*.35,1,c.z*.35).normalize());for(let d=0;d<h.length;d++){const f=this.createHologramMat(s,a),m=new ht,v=new ee(this.ghostRobeGeo,f);v.position.y=-.35;const g=new ee(this.ghostTorsoGeo,f);g.position.y=.28;const p=new ee(this.ghostHeadGeo,f);p.position.y=1.22,m.add(v,g,p),m.position.copy(e).lerp(t,h[d]),m.quaternion.copy(u),m.rotateY(i),m.scale.setScalar(1.05+d*.04),m.visible=!1,this.scene.add(m),this.ghosts.push({group:m,mat:f,delay:d*.022,age:0,maxAge:.42+d*.04})}}this.spawnSpaceShardBurst(e,c,14,s),this.spawnSpaceShardBurst(t,c.clone().negate(),18,a),this.decoyActive=!0,this.decoyTimer=this.decoyMaxLife,this.decoyPos.copy(e),this.decoyGroup.position.copy(e),this.decoyGroup.rotation.set(0,i,0),this.decoyGroup.scale.setScalar(1.12),this.decoyGroup.visible=!0,this.decoyMat.uniforms.uColorA.value.setHex(s),this.decoyMat.uniforms.uColorB.value.setHex(a),this.decoyMat.uniforms.uFade.value=1,this.decoyRingMat.uniforms.uFade.value=1}spawnFracturePortal(e,t,i,n){const s=new ht;s.position.copy(e);const a=new He({transparent:!0,depthWrite:!1,side:Fe,blending:Ue,uniforms:{uProgress:{value:0},uTime:{value:0},uColorA:{value:new xe(t)},uColorB:{value:new xe(i)}},vertexShader:`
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
      `}),r=new ee(this.riftPlaneGeo,a);r.renderOrder=18,s.add(r);const l=new He({transparent:!0,depthWrite:!1,side:Fe,blending:Ue,uniforms:{uProgress:{value:0},uTime:{value:0},uColorA:{value:new xe(t)},uColorB:{value:new xe(i)}},vertexShader:`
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
      `}),c=new ee(this.ringPlaneGeo,l);c.renderOrder=17,s.add(c),this.scene.add(s),this.rifts.push({group:s,coreMesh:r,coreMat:a,ringMesh:c,ringMat:l,age:0,maxAge:.62,baseScale:n})}spawnSpaceShardBurst(e,t,i,n){const a=(n&255)>224&&(n>>8&255)>176?this.shardMatCyan:this.shardMatViolet;for(let r=0;r<i;r++){const l=new ee(this.shardGeo,a);l.position.copy(e).add(new x((Math.random()-.5)*4.2,(Math.random()-.5)*5.2,(Math.random()-.5)*4.2));const c=.55+Math.random()*1.25;l.scale.set(c*.42,c*1.85,c*.32),this.scene.add(l);const h=new x(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize().addScaledVector(t,.55).normalize();this.sparks.push({mesh:l,vel:h.multiplyScalar(18+Math.random()*28),angVel:new x((Math.random()-.5)*15,(Math.random()-.5)*15,(Math.random()-.5)*15),age:0,maxAge:.48+Math.random()*.34,startScale:c})}}getActiveDecoyPosition(){return this.decoyActive?this.decoyPos:null}shatterDecoy(){if(!this.decoyActive)return;const e=this.decoyPos.clone();this.decoyActive=!1,this.decoyTimer=0,this.decoyGroup.visible=!1,this.spawnFracturePortal(e,13934335,6616319,.9),this.spawnSpaceShardBurst(e,new x(0,1,0),22,13934335)}update(e,t){this.elapsed+=e,this.beaconRingMat.uniforms.uTime.value=this.elapsed;for(let i=this.rifts.length-1;i>=0;i--){const n=this.rifts[i];n.age+=e;const s=z.clamp(n.age/n.maxAge,0,1);n.group.lookAt(t),n.coreMat.uniforms.uProgress.value=s,n.coreMat.uniforms.uTime.value=this.elapsed,n.ringMat.uniforms.uProgress.value=s,n.ringMat.uniforms.uTime.value=this.elapsed,n.group.scale.setScalar(n.baseScale*(.85+Math.sin(s*Math.PI)*.38)),n.age>=n.maxAge&&(this.scene.remove(n.group),n.coreMat.dispose(),n.ringMat.dispose(),this.rifts.splice(i,1))}for(let i=this.threads.length-1;i>=0;i--){const n=this.threads[i];n.age+=e;const s=z.clamp(n.age/n.maxAge,0,1);n.mat.opacity=(1-s)*(.65+.35*Math.sin(this.elapsed*90+i*3)),n.age>=n.maxAge&&(this.scene.remove(n.line),n.line.geometry.dispose(),n.mat.dispose(),this.threads.splice(i,1))}for(let i=this.ghosts.length-1;i>=0;i--){const n=this.ghosts[i];if(n.delay>0){n.delay-=e;continue}n.group.visible=!0,n.age+=e;const s=z.clamp(n.age/n.maxAge,0,1);n.mat.uniforms.uTime.value=this.elapsed,n.mat.uniforms.uFade.value=Math.pow(1-s,1.35),n.group.position.y+=e*1.4,s>=1&&(this.scene.remove(n.group),n.mat.dispose(),this.ghosts.splice(i,1))}if(this.decoyActive){this.decoyTimer-=e;const i=z.clamp(this.decoyTimer/.65,0,1);this.decoyMat.uniforms.uTime.value=this.elapsed,this.decoyMat.uniforms.uFade.value=i,this.decoyRingMat.uniforms.uTime.value=this.elapsed,this.decoyRingMat.uniforms.uFade.value=i,this.decoyGroup.position.y=this.decoyPos.y+Math.sin(this.elapsed*5.4)*.2,this.decoyTimer<=0&&(this.decoyActive=!1,this.decoyGroup.visible=!1)}for(let i=this.sparks.length-1;i>=0;i--){const n=this.sparks[i];n.age+=e;const s=z.clamp(n.age/n.maxAge,0,1);n.mesh.position.addScaledVector(n.vel,e),n.vel.multiplyScalar(Math.exp(-3.8*e)),n.mesh.rotation.x+=n.angVel.x*e,n.mesh.rotation.y+=n.angVel.y*e,n.mesh.rotation.z+=n.angVel.z*e;const a=n.startScale*(1-s*.88);n.mesh.scale.set(a*.42,a*1.85,a*.32),s>=1&&(this.scene.remove(n.mesh),this.sparks.splice(i,1))}}reset(){this.beaconGroup.visible=!1,this.beaconLineMesh.visible=!1,this.decoyActive=!1,this.decoyTimer=0,this.decoyGroup.visible=!1;for(const e of this.rifts)this.scene.remove(e.group),e.coreMat.dispose(),e.ringMat.dispose();this.rifts=[];for(const e of this.threads)this.scene.remove(e.line),e.line.geometry.dispose(),e.mat.dispose();this.threads=[];for(const e of this.ghosts)this.scene.remove(e.group),e.mat.dispose();this.ghosts=[];for(const e of this.sparks)this.scene.remove(e.mesh);this.sparks=[]}}class Ir{maxPoints;baseWidth;points=[];ages=[];maxAge;geometry;positions;uvs;material;mesh;lastEmitPos=new x;hasEmitted=!1;minSpacing;constructor(e,t){this.maxPoints=t?.maxPoints??56,this.baseWidth=t?.width??.42,this.maxAge=t?.maxAge??.58,this.minSpacing=t?.minSpacing??.42;const i=this.maxPoints*2;this.positions=new Float32Array(i*3),this.uvs=new Float32Array(i*2);const n=[];for(let a=0;a<this.maxPoints-1;a++){const r=a*2,l=r+1,c=r+2,h=r+3;n.push(r,l,c,l,h,c)}this.geometry=new dt,this.geometry.setAttribute("position",new Rt(this.positions,3)),this.geometry.setAttribute("uv",new Rt(this.uvs,2)),this.geometry.setIndex(n),this.geometry.setDrawRange(0,0);const s=new xe(t?.color??16777215);this.material=new He({transparent:!0,depthWrite:!1,side:Fe,blending:ei,uniforms:{uColor:{value:s},uIntensity:{value:1.45},uFade:{value:1}},vertexShader:`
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
      `}),this.mesh=new ee(this.geometry,this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,e.add(this.mesh)}addPoint(e){if(!this.hasEmitted){this.points.unshift(e.clone()),this.ages.unshift(0),this.lastEmitPos.copy(e),this.hasEmitted=!0;return}e.distanceToSquared(this.lastEmitPos)>=this.minSpacing*this.minSpacing?(this.points.unshift(e.clone()),this.ages.unshift(0),this.lastEmitPos.copy(e),this.points.length>this.maxPoints&&(this.points.pop(),this.ages.pop())):this.points.length>0&&(this.points[0].copy(e),this.ages[0]=0)}update(e,t){for(let r=this.ages.length-1;r>=0;r--)this.ages[r]+=e,this.ages[r]>=this.maxAge&&r>0&&(this.ages.splice(r,1),this.points.splice(r,1));const i=this.points.length;if(i<2){this.geometry.setDrawRange(0,0);return}const n=new x,s=new x,a=new x;for(let r=0;r<i;r++){const l=this.points[r];r===0?n.subVectors(this.points[0],this.points[1]):r===i-1?n.subVectors(this.points[r-1],this.points[r]):n.subVectors(this.points[r-1],this.points[r+1]),n.lengthSq()<1e-6&&n.set(0,0,1),n.normalize(),s.subVectors(t,l).normalize(),a.crossVectors(n,s),a.lengthSq()<1e-6&&a.set(0,1,0),a.normalize();const c=r/(i-1),h=Math.min(1,this.ages[r]/this.maxAge),u=Math.max(0,1-Math.max(c,h)),d=this.baseWidth*(.12+.88*Math.pow(u,.72)),f=r*2;this.positions[f*3]=l.x+a.x*d,this.positions[f*3+1]=l.y+a.y*d,this.positions[f*3+2]=l.z+a.z*d,this.positions[(f+1)*3]=l.x-a.x*d,this.positions[(f+1)*3+1]=l.y-a.y*d,this.positions[(f+1)*3+2]=l.z-a.z*d,this.uvs[f*2]=Math.max(c,h),this.uvs[f*2+1]=0,this.uvs[(f+1)*2]=Math.max(c,h),this.uvs[(f+1)*2+1]=1}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.uv.needsUpdate=!0,this.geometry.setDrawRange(0,(i-1)*6)}setFade(e){this.material.uniforms.uFade.value=z.clamp(e,0,1)}clear(){this.points.length=0,this.ages.length=0,this.hasEmitted=!1,this.geometry.setDrawRange(0,0)}dispose(e){e.remove(this.mesh),this.geometry.dispose(),this.material.dispose()}}const $g=`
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
`,Zg=`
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
`,An=`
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
`,Jg=`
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
`,Qg=`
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
`,ev=`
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
`,tv=`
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
`,iv=`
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
`,nv=`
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
`;class sv{scene;world;destruction;explosions;audio;bolts=[];beams=[];nextId=1;globalTime=0;teardropCoreGeo;teardropSheathGeo;lanceCoreGeo;lanceSheathGeo;wakeConeGeo;collarRingGeo;pinkOrbCoreGeo;pinkOrbHaloGeo;orbCoreGeo;orbShellGeo;meteorRockGeo;meteorFlameConeGeo;meteorMachRingGeo;beamCylGeo;flareGeo;muzzleRingGeo;sharedShaderMats=[];matFireCore;matFireCel;matFireSheath;matArcaneCore;matArcaneCel;matArcaneSheath;matArcaneRing;matPinkCore;matPinkSheath;matPinkRing;matCurvedCore;matCurvedCel;matCurvedSheath;matOrbCore;matOrbShell;matMeteorRock;matMeteorRing;onBeamImpact;hexShields;clashActive=!1;clashPlayerBeam=null;clashBossBeam=null;clashProgress=.5;clashElapsed=0;clashMaxDuration=2.6;clashPulseTimer=0;clashPoint=new x;clashGroup;clashAuraMat;clashRing1;clashRing2;clashSpikes;constructor(e,t,i,n,s,a,r){this.scene=e,this.world=t,this.destruction=i,this.explosions=n,this.audio=s,this.onBeamImpact=a,this.hexShields=r,this.teardropCoreGeo=this.buildTeardropGeometry(.42,.72,1.95,14),this.teardropSheathGeo=this.buildTeardropGeometry(.84,1.05,3.05,18),this.lanceCoreGeo=new qn(.44,1),this.lanceCoreGeo.scale(.48,.48,3.4),this.lanceSheathGeo=new en(.68,4.4,8,1,!0),this.lanceSheathGeo.rotateX(Math.PI/2),this.lanceSheathGeo.translate(0,0,-.4),this.wakeConeGeo=new en(.68,4.5,8,1,!0),this.wakeConeGeo.rotateX(-Math.PI/2),this.wakeConeGeo.translate(0,0,-1.9),this.collarRingGeo=new tn(.72,.065,6,18),this.pinkOrbCoreGeo=new ai(.55,12,10),this.pinkOrbHaloGeo=new ai(1.05,12,10),this.orbCoreGeo=new ai(1,20,14),this.orbShellGeo=new ai(1.56,20,14),this.meteorRockGeo=new Ss(.92,1),this.meteorFlameConeGeo=this.buildTeardropGeometry(1.36,1.48,5.1,18),this.meteorMachRingGeo=new tn(1.52,.11,8,24),this.beamCylGeo=new Wn(1,1,1,16,1,!0),this.beamCylGeo.rotateX(Math.PI/2),this.beamCylGeo.translate(0,0,.5),this.flareGeo=new ai(1,12,10),this.muzzleRingGeo=new sn(.75,1.05,24),this.matFireCore=new Ye({color:16777192}),this.matFireCel=this.makeCelFireMat(16777183,16743944,14162692,26),this.matFireSheath=this.makePlasmaMat(16776416,16755238,16729364,24),this.matArcaneCore=new Ye({color:16777215}),this.matArcaneCel=this.makeCelFireMat(16056319,2541311,739540,34),this.matArcaneSheath=this.makePlasmaMat(15793919,3858687,1602815,34),this.matArcaneRing=new Ye({color:11991807,transparent:!0,opacity:.85,blending:Ue,depthWrite:!1}),this.matPinkCore=new Ye({color:16773375}),this.matPinkSheath=this.makePlasmaMat(16766719,15224063,7284991,26),this.matPinkRing=new Ye({color:16744682,transparent:!0,opacity:.85,blending:Ue,depthWrite:!1}),this.matCurvedCore=new Ye({color:16776416}),this.matCurvedCel=this.makeCelFireMat(16775368,16739084,13112838,30),this.matCurvedSheath=this.makePlasmaMat(16774840,16746524,16723984,28),this.matOrbCore=new He({uniforms:{uTime:{value:0}},vertexShader:An,fragmentShader:ev}),this.matOrbShell=new He({transparent:!0,depthWrite:!1,blending:Ue,side:ui,uniforms:{uRimColor:{value:new xe(16736168)},uTime:{value:0}},vertexShader:An,fragmentShader:tv}),this.sharedShaderMats.push(this.matOrbCore,this.matOrbShell),this.matMeteorRock=new He({uniforms:{uTime:{value:0}},vertexShader:An,fragmentShader:iv}),this.matMeteorRing=new Ye({color:16765562,transparent:!0,opacity:.9,blending:Ue,depthWrite:!1}),this.sharedShaderMats.push(this.matMeteorRock),this.clashGroup=new ht,this.clashGroup.visible=!1,this.clashGroup.renderOrder=15;const l=new ee(new ai(2.1,18,14),new Ye({color:16775334}));this.clashGroup.add(l),this.clashAuraMat=new He({transparent:!0,depthWrite:!1,blending:Ue,side:Fe,uniforms:{uTime:{value:0},uProgress:{value:.5}},vertexShader:An,fragmentShader:nv});const c=new ee(new ai(3.75,20,14),this.clashAuraMat);this.clashGroup.add(c);const h=new tn(4.4,.2,8,32);this.clashRing1=new ee(h,new Ye({color:15125503,transparent:!0,opacity:.92,blending:Ue,depthWrite:!1})),this.clashRing2=new ee(h,new Ye({color:16770168,transparent:!0,opacity:.88,blending:Ue,depthWrite:!1})),this.clashRing2.rotation.x=Math.PI*.5,this.clashGroup.add(this.clashRing1,this.clashRing2),this.clashSpikes=new ht;const u=new en(.16,8.8,4);u.translate(0,4.4,0);const d=new Ye({color:16051199,transparent:!0,opacity:.92,blending:Ue,depthWrite:!1});for(let f=0;f<16;f++){const m=new ee(u,d),v=new x(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize();m.quaternion.setFromUnitVectors(new x(0,1,0),v),m.scale.set(.8+Math.random()*.6,.75+Math.random()*.75,.8+Math.random()*.6),this.clashSpikes.add(m)}this.clashGroup.add(this.clashSpikes),e.add(this.clashGroup)}buildTeardropGeometry(e,t,i,n){const s=[];for(let c=0;c<=10;c++){const h=c/10,u=e*Math.pow(h,1.38),d=-i*(1-h);s.push(new ge(Math.max(5e-4,u),d))}const r=8;for(let c=1;c<=r;c++){const h=c/r*(Math.PI*.5),u=Math.max(5e-4,Math.cos(h)*e),d=Math.sin(h)*t;s.push(new ge(u,d))}const l=new Ea(s,n);return l.rotateX(Math.PI/2),l}makeCelFireMat(e,t,i,n){const s=new He({transparent:!0,depthWrite:!0,blending:ei,side:ui,uniforms:{uTime:{value:0},uCoreColor:{value:new xe(e)},uMidColor:{value:new xe(t)},uRimColor:{value:new xe(i)},uSpeed:{value:n}},vertexShader:An,fragmentShader:Jg});return this.sharedShaderMats.push(s),s}makePlasmaMat(e,t,i,n){const s=new He({transparent:!0,depthWrite:!1,blending:Ue,side:Fe,uniforms:{uTime:{value:0},uCoreColor:{value:new xe(e)},uMidColor:{value:new xe(t)},uRimColor:{value:new xe(i)},uSpeed:{value:n}},vertexShader:An,fragmentShader:Qg});return this.sharedShaderMats.push(s),s}spawnBolt(e){const t=e.direction.clone().normalize(),i=e.speed??100,n=e.radius??.72,s=!!e.heavyOrb,a=e.style??(s?"cataclysm_orb":e.team==="player"?"arcane_lance":"fireball"),r=new ht;let l=e.colorGlow??(e.team==="player"?3528447:16743202),c=n*.62,h=.34,u=26;if(a==="cataclysm_orb")r.add(new ee(this.orbCoreGeo,this.matOrbCore)),r.add(new ee(this.orbShellGeo,this.matOrbShell)),l=16762954,c=n*.85,h=.52,u=36;else if(a==="sky_meteor"){const v=new ee(this.meteorRockGeo,this.matMeteorRock);v.name="meteor_rock",r.add(v);const g=new ee(this.meteorFlameConeGeo,this.matFireCel);g.scale.set(.95,.95,1),r.add(g);const p=new ee(this.meteorFlameConeGeo,this.matFireSheath);p.scale.set(1.22,1.22,1.24),r.add(p);const M=new ee(this.meteorMachRingGeo,this.matMeteorRing);M.position.z=.35,M.name="mach_ring",r.add(M);const y=new ee(this.meteorMachRingGeo,this.matMeteorRing);y.position.z=-1.2,y.scale.setScalar(.82),r.add(y),l=16742940,c=n*1.48,h=.72,u=48}else if(a==="arcane_lance"){r.add(new ee(this.lanceCoreGeo,this.matArcaneCore));const v=new ee(this.teardropSheathGeo,this.matArcaneCel);v.scale.set(.68,.68,1.05),r.add(v),r.add(new ee(this.lanceSheathGeo,this.matArcaneSheath)),r.add(new ee(this.wakeConeGeo,this.matArcaneSheath));const g=new ee(this.collarRingGeo,this.matArcaneRing);g.position.z=.35;const p=new ee(this.collarRingGeo,this.matArcaneRing);p.position.z=-.55,p.scale.setScalar(.75),r.add(g,p),l=5694719,c=n*.68,h=.32}else if(a==="pink_orb"){r.add(new ee(this.pinkOrbCoreGeo,this.matPinkCore)),r.add(new ee(this.pinkOrbHaloGeo,this.matPinkSheath));const v=new ee(this.collarRingGeo,this.matPinkRing);v.scale.setScalar(1.35),v.rotation.x=Math.PI*.35;const g=new ee(this.collarRingGeo,this.matPinkRing);g.scale.setScalar(1.15),g.rotation.y=Math.PI*.45,r.add(v,g),l=15359231,c=n*.72,h=.45,u=32}else a==="curved_arc"?(r.add(new ee(this.teardropCoreGeo,this.matCurvedCore)),r.add(new ee(this.teardropSheathGeo,this.matCurvedCel)),r.add(new ee(this.wakeConeGeo,this.matCurvedSheath)),l=16736788,c=n*1.15,h=.75,u=48):(r.add(new ee(this.teardropCoreGeo,this.matFireCore)),r.add(new ee(this.teardropSheathGeo,this.matFireCel)),r.add(new ee(this.wakeConeGeo,this.matFireSheath)),l=16734742,c=n*.68,h=.36);r.position.copy(e.origin),r.scale.setScalar(s?n:n/.62),r.lookAt(e.origin.clone().add(t)),this.scene.add(r),e.trailWidth!==void 0&&(c=e.trailWidth),e.trailAge!==void 0&&(h=e.trailAge,u=Math.max(u,Math.min(54,Math.round(h*68))));let d=null;e.withTrail!==!1&&(d=new Ir(this.scene,{maxPoints:u,width:c,maxAge:h,color:l,minSpacing:s?.85:.6}),d.addPoint(e.origin));let f;if(e.curveAxis&&e.curveAxis.lengthSq()>.001)f=e.curveAxis.clone().normalize();else{const v=new x(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize();f=new x().crossVectors(t,v).normalize(),f.lengthSq()<.01&&f.set(0,1,0)}const m={active:!0,id:this.nextId++,team:e.team,style:a,pos:e.origin.clone(),vel:t.multiplyScalar(i),speed:i,damage:e.damage??(s?26:9),knockbackForce:e.knockbackForce??(s?195:118),radius:n,age:0,maxAge:18,homingStrength:e.homingStrength??0,curveAxis:f,curveStrength:e.curveStrength??0,dispersed:!1,disperseAge:0,disperseDuration:a==="curved_arc"||a==="pink_orb"?.25:.21,disperseBaseScale:r.scale.clone(),piercesDefense:!!e.piercesDefense||s,heavyOrb:s,explosiveScale:e.explosiveScale??(s?13:1.9),mesh:r,trail:d};return this.bolts.length>180&&this.removeBoltAt(0),this.bolts.push(m),m}spawnBeam(e){const t=e.direction.clone().normalize(),i=e.maxLength??380,n=this.world.raycast(e.origin,t,i),s=n?n.distance:i,a=e.team==="boss"?"player":"boss",r=this.hexShields?.interceptBeam(e.origin,t,s,a)??null,l=r?r.distance:s,c=e.origin.clone().addScaledVector(t,l),h=e.radius??(e.massive?2.8:1.35),u=e.duration??(e.massive?.88:.56),d=e.colorCore??(e.team==="player"?16777215:16775388),f=e.colorOuter??(e.team==="player"?2939135:16736792),m=new Ye({color:d,transparent:!0,opacity:.99,blending:Ue,depthWrite:!1,side:Fe}),v=new He({transparent:!0,depthWrite:!1,blending:Ue,side:Fe,uniforms:{uTime:{value:0},uOpacity:{value:.94},uColor:{value:new xe(f)}},vertexShader:$g,fragmentShader:Zg}),g=new Ye({color:d,transparent:!0,opacity:.95,blending:Ue,depthWrite:!1}),p=new Ye({color:f,transparent:!0,opacity:.9,blending:Ue,depthWrite:!1,side:Fe}),M=new ht,y=new ee(this.beamCylGeo,m),S=new ee(this.beamCylGeo,v),E=new ee(this.flareGeo,g),w=new ee(this.flareGeo,g),C=new ee(this.muzzleRingGeo,p);if(y.scale.set(h*.54,h*.54,l),S.scale.set(h*1.65,h*1.65,l),E.scale.setScalar(h*2),w.scale.setScalar(h*(r?2.6:1.7)),w.position.z=l,C.scale.setScalar(h*2.5),C.position.z=.6,M.add(y,S,E,w,C),M.position.copy(e.origin),M.lookAt(c),M.renderOrder=11,this.scene.add(M),this.audio.playBeamFire(e.massive),r&&this.hexShields)this.hexShields.pulseBarrierHit(r.barrierIndex,r.point,r.normal,"beam"),this.audio.playHexDeflect(!1);else if(n){const b=e.massive?12.5:5.6;this.explosions.spawn(n.point,b,e.massive?.98:.62,"energy_clash"),this.destruction.spawnCrater(n.point,n.normal,e.massive?9.5:4.8);const _=this.world.damageBreakableNear(n.point,e.massive?9:4.5,e.massive?120:55);for(const k of _)this.destruction.shatterPillar(k.center,k.size),this.explosions.spawn(k.center,8.5,.72);this.audio.playExplosion(e.massive?1.7:.95),this.onBeamImpact?.(n.point,n.normal,b,!!e.massive)}const R={active:!0,team:e.team,origin:e.origin.clone(),dir:t,length:l,fullLength:s,maxLength:i,radius:h,damagePerSecond:e.damagePerSecond??(e.massive?56:34),knockbackForce:e.knockbackForce??(e.massive?195:145),age:0,maxAge:u,massive:!!e.massive,group:M,coreMesh:y,outerMesh:S,flareMesh:E,endFlareMesh:w,muzzleRingMesh:C,coreMat:m,outerMat:v,flareMat:g,muzzleMat:p,endPoint:c,hitGroundOrWall:!!n&&!r,hasTriggeredImpact:!1,blockedByShield:!!r,shieldBlockAge:0,shieldImpactTick:.08,inClash:!1};return this.beams.push(R),R}isBeamClashActive(){return this.clashActive}getBeamClashProgress(){return this.clashProgress}closestBetweenSegments(e,t,i,n){const s=t.clone().sub(e),a=n.clone().sub(i),r=e.clone().sub(i),l=s.dot(s),c=s.dot(a),h=a.dot(a),u=s.dot(r),d=a.dot(r),f=l*h-c*c;let m=0,v=0;f<1e-5?(m=0,v=c>h?u/c:d/h):(m=(c*d-h*u)/f,v=(l*d-c*u)/f),m=z.clamp(m,0,1),v=z.clamp(v,0,1);const g=e.clone().addScaledVector(s,m),p=i.clone().addScaledVector(a,v);return{dist:g.distanceTo(p),mid:g.add(p).multiplyScalar(.5)}}stepBeamClash(e,t,i,n,s,a,r=1){let l=!1;if(!this.clashActive){let R=null,b=null,_=null;for(const k of this.beams){if(!k.active||k.team!=="player"||k.inClash)continue;const B=k.origin.clone().addScaledVector(k.dir,k.fullLength);for(const I of this.beams){if(!I.active||I.team!=="boss"||I.inClash||k.dir.dot(I.dir)>-.38)continue;const O=I.origin.clone().addScaledVector(I.dir,I.fullLength),{dist:X,mid:Y}=this.closestBetweenSegments(k.origin,B,I.origin,O),j=k.radius+I.radius+6.5;if(X<=j){R=k,b=I,_=Y;break}}if(R)break}if(R&&b&&_)this.clashActive=!0,this.clashPlayerBeam=R,this.clashBossBeam=b,R.inClash=!0,b.inClash=!0,R.blockedByShield=!1,b.blockedByShield=!1,this.clashProgress=.5,this.clashElapsed=0,this.clashPulseTimer=0,this.clashPoint.copy(_),this.clashGroup.visible=!0,this.clashGroup.position.copy(_),this.explosions.spawn(_,7.2,.55,"energy_clash"),this.audio.playBeamClashPulse(.5),l=!0;else return{active:!1,justStarted:!1,outcome:"none",clashPoint:this.clashPoint,progress:.5}}const c=this.clashPlayerBeam,h=this.clashBossBeam;if(!c||!h||!this.beams.includes(c)||!this.beams.includes(h))return this.endBeamClash(),{active:!1,justStarted:!1,outcome:"draw",clashPoint:this.clashPoint.clone(),progress:this.clashProgress};this.clashElapsed+=e;const u=t?.44:.04,d=i?.095:0,f=(.25+(n-1)*.08)*r+Math.sin(this.clashElapsed*7.5)*.045;this.clashProgress=z.clamp(this.clashProgress+(u-f)*e+d,0,1);const m=a.clone().sub(s),v=Math.max(10,m.length()),g=m.divideScalar(v),p=s.clone().addScaledVector(g,2.8),M=a.clone().addScaledVector(g,-3.2),y=z.clamp(this.clashProgress,.08,.92);this.clashPoint.lerpVectors(p,M,y);const S=Math.max(1.5,p.distanceTo(this.clashPoint)),E=Math.max(1.5,M.distanceTo(this.clashPoint));c.origin.copy(p),c.dir.copy(g),c.length=S,c.endPoint.copy(this.clashPoint),c.group.position.copy(p),c.group.lookAt(this.clashPoint),c.age=Math.min(c.age,c.maxAge*.16),h.origin.copy(M),h.dir.copy(g).negate(),h.length=E,h.endPoint.copy(this.clashPoint),h.group.position.copy(M),h.group.lookAt(this.clashPoint),h.age=Math.min(h.age,h.maxAge*.16),this.clashGroup.visible=!0,this.clashGroup.position.copy(this.clashPoint);const w=.92+Math.sin(this.clashElapsed*38)*.14+Math.abs(this.clashProgress-.5)*.55;this.clashGroup.scale.setScalar(w),this.clashAuraMat.uniforms.uTime.value=this.globalTime,this.clashAuraMat.uniforms.uProgress.value=this.clashProgress,this.clashRing1.rotation.z+=e*9.5,this.clashRing1.rotation.x+=e*4.2,this.clashRing2.rotation.y-=e*11.2,this.clashSpikes.rotation.y+=e*14,this.clashSpikes.rotation.z-=e*8.5,this.clashPulseTimer-=e,this.clashPulseTimer<=0&&(this.audio.playBeamClashPulse(this.clashProgress),this.clashPulseTimer=.16);let C="none";if(this.clashProgress>=.98?C="player_win":this.clashProgress<=.02?C="boss_win":this.clashElapsed>=this.clashMaxDuration&&(this.clashProgress>=.58?C="player_win":this.clashProgress<=.42?C="boss_win":C="draw"),C!=="none"){const R=this.clashPoint.clone(),b=this.clashProgress;return this.endBeamClash(),{active:!1,justStarted:l,outcome:C,clashPoint:R,progress:b}}return{active:!0,justStarted:l,outcome:"none",clashPoint:this.clashPoint,progress:this.clashProgress}}endBeamClash(){const e=t=>{if(!t)return;const i=this.beams.indexOf(t);i!==-1&&(this.scene.remove(t.group),t.coreMat.dispose(),t.outerMat.dispose(),t.flareMat.dispose(),t.muzzleMat.dispose(),this.beams.splice(i,1))};e(this.clashPlayerBeam),e(this.clashBossBeam),this.clashPlayerBeam=null,this.clashBossBeam=null,this.clashActive=!1,this.clashGroup.visible=!1}truncateBeamAtShield(e,t,i){const n=Math.max(.5,Math.min(e.fullLength,t));e.length=n,e.endPoint.copy(i),e.blockedByShield=!0,e.coreMesh.scale.z=n,e.outerMesh.scale.z=n,e.endFlareMesh.position.z=n}absorbBoltOnShield(e,t,i){if(e.dispersed)return;e.dispersed=!0,e.disperseAge=0,e.vel.set(0,0,0);const n=i.clone().normalize();e.pos.copy(t).addScaledVector(n,.14),e.mesh.position.copy(e.pos),e.mesh.lookAt(e.pos.clone().add(n)),e.disperseBaseScale.copy(e.mesh.scale)}update(e,t,i,n,s,a){this.globalTime+=e;for(const r of this.sharedShaderMats)r.uniforms.uTime.value=this.globalTime;for(let r=this.bolts.length-1;r>=0;r--){const l=this.bolts[r];if(!l.active){this.removeBoltAt(r);continue}if(l.dispersed){l.disperseAge+=e;const d=Math.min(1,l.disperseAge/Math.max(.01,l.disperseDuration)),f=1-Math.pow(1-d,2.4),m=(1+Math.sin(d*Math.PI)*1.15)*(1-Math.pow(d,1.85)*.94),v=Math.max(.04,1-f*.94);l.mesh.scale.set(Math.max(.02,l.disperseBaseScale.x*m),Math.max(.02,l.disperseBaseScale.y*m),Math.max(.02,l.disperseBaseScale.z*v)),l.trail&&(l.trail.addPoint(l.pos),l.trail.setFade(Math.max(0,1-Math.pow(d,1.4))),l.trail.update(e*1.4,t)),d>=1&&this.removeBoltAt(r);continue}if(l.age+=e,l.age>=l.maxAge||l.pos.lengthSq()>1400*1400){this.removeBoltAt(r);continue}if((l.homingStrength>0||l.curveStrength>0)&&!l.dispersed){const d=l.vel.clone().normalize(),f=l.team==="player"?.26:.75;if(l.curveStrength>0&&l.age<f&&d.applyAxisAngle(l.curveAxis,l.curveStrength*e).normalize(),l.homingStrength>0){const m=l.team==="boss"&&s!=null&&l.pos.distanceToSquared(s)<15625,g=(l.team==="boss"?m?s:i:n).clone().sub(l.pos).normalize(),p=l.team==="player"&&l.age>.16?l.homingStrength*1.65:l.homingStrength,M=1-Math.exp(-p*e);d.lerp(g,M).normalize()}l.vel.copy(d).multiplyScalar(l.speed)}if(l.team==="boss"&&s&&l.pos.distanceTo(s)<=3.8+l.radius){this.explosions.spawn(s,Math.min(5.2,l.explosiveScale+1.8),.55),this.removeBoltAt(r),a?.();continue}const c=l.vel.length()*e,h=l.vel.clone().normalize();let u=this.world.raycast(l.pos,h,c+l.radius*.9);if(!u){const d=l.pos.clone().addScaledVector(l.vel,e);u=this.world.checkSphereHit(d,Math.max(.35,l.radius*.85))}if(u){this.explosions.spawn(u.point,l.explosiveScale,l.heavyOrb?1:.4);const d=this.world.damageBreakableNear(u.point,l.heavyOrb?10.5:3.2,l.heavyOrb?140:28);for(const f of d)this.destruction.shatterPillar(f.center,f.size),this.explosions.spawn(f.center,8.2,.7),this.audio.playExplosion(1.4);l.heavyOrb?(this.destruction.spawnCrater(u.point,u.normal,10.5),this.audio.playExplosion(1.85),this.onBeamImpact?.(u.point,u.normal,l.explosiveScale,!0)):l.explosiveScale>=1.8?(this.destruction.spawnCrater(u.point,u.normal,l.explosiveScale*1.55),this.audio.playExplosion(.5)):this.destruction.spawnDust(u.point.clone().addScaledVector(u.normal,.5),u.normal.clone().multiplyScalar(4),1.4,4.2,.65),this.removeBoltAt(r);continue}if(l.pos.addScaledVector(l.vel,e),l.mesh.position.copy(l.pos),l.style==="pink_orb")l.mesh.rotation.y+=e*7,l.mesh.rotation.x+=e*4.5;else if(l.style==="sky_meteor"){l.mesh.lookAt(l.pos.clone().add(l.vel));const d=l.mesh.children[0];d&&(d.rotation.x+=e*5.2,d.rotation.y+=e*7.4);const f=1+Math.sin(l.age*34)*.06;l.mesh.scale.setScalar(l.radius*f)}else if(!l.heavyOrb)l.mesh.lookAt(l.pos.clone().add(l.vel));else{const d=1+Math.sin(l.age*38)*.08;l.mesh.scale.setScalar(l.radius*d)}l.trail&&(l.trail.addPoint(l.pos),l.trail.update(e,t))}for(let r=this.beams.length-1;r>=0;r--){const l=this.beams[r];if(!l.inClash){if(l.age+=e,l.age>=l.maxAge){this.scene.remove(l.group),l.coreMat.dispose(),l.outerMat.dispose(),l.flareMat.dispose(),l.muzzleMat.dispose(),this.beams.splice(r,1);continue}const f=this.world.raycast(l.origin,l.dir,l.maxLength);if(l.fullLength=f?f.distance:l.maxLength,this.hexShields){const m=l.team==="boss"?"player":"boss",v=this.hexShields.interceptBeam(l.origin,l.dir,l.fullLength,m);v?(l.length=v.distance,l.endPoint.copy(v.point),l.blockedByShield=!0,l.shieldBlockAge+=e,l.shieldImpactTick-=e,l.shieldImpactTick<=0&&(this.hexShields.pulseBarrierHit(v.barrierIndex,v.point,v.normal,"beam"),l.shieldImpactTick=.085)):(l.length=l.fullLength,l.endPoint.copy(l.origin).addScaledVector(l.dir,l.fullLength),l.blockedByShield=!1)}else l.length=l.fullLength,l.endPoint.copy(l.origin).addScaledVector(l.dir,l.fullLength)}const c=l.inClash?.14:l.age/l.maxAge,h=l.inClash?1.48:c<.12?.55+c/.12*.95:1.5-(c-.12)*1.55,u=1+Math.sin((l.inClash?this.globalTime:l.age)*78)*.11,d=Math.max(.02,h*u);l.coreMesh.scale.set(l.radius*.54*d,l.radius*.54*d,l.length),l.outerMesh.scale.set(l.radius*1.68*d,l.radius*1.68*d,l.length),l.flareMesh.scale.setScalar(l.radius*2*d),l.endFlareMesh.position.z=l.length,l.endFlareMesh.scale.setScalar(l.radius*(l.blockedByShield||l.inClash?2.65:1.75)*d),l.muzzleRingMesh.scale.setScalar(l.radius*(2+c*3.2)),l.coreMat.opacity=l.inClash?1:Math.max(0,1-Math.pow(c,2.2)),l.flareMat.opacity=l.inClash?.98:Math.max(0,(1-c)*.95),l.muzzleMat.opacity=l.inClash?.9:Math.max(0,(1-c)*.88),l.outerMat.uniforms.uTime.value=l.inClash?this.globalTime:l.age,l.outerMat.uniforms.uOpacity.value=l.inClash?.96:Math.max(0,(1-c)*.94)}}removeBoltAt(e){const t=this.bolts[e];t&&(this.scene.remove(t.mesh),t.trail&&t.trail.dispose(this.scene),this.bolts.splice(e,1))}removeBoltByRef(e){const t=this.bolts.indexOf(e);t!==-1&&this.removeBoltAt(t)}deflectEnemyProjectilesInSphere(e,t=18){let i=0;const n=t*t;for(let s=this.bolts.length-1;s>=0;s--){const a=this.bolts[s];!a.active||a.team!=="boss"||a.dispersed||a.pos.distanceToSquared(e)<=n&&(this.explosions.spawn(a.pos,2.4+a.radius*.6,.34),this.removeBoltAt(s),i++)}return i}severEnemyProjectilesAlongPlane(e,t,i,n=260,s=44){const a=t.clone().normalize(),r=i.clone().normalize(),l=new x().crossVectors(a,r).normalize();let c=0;for(let h=this.bolts.length-1;h>=0;h--){const u=this.bolts[h];if(!u.active||u.team!=="boss")continue;const d=u.pos.clone().sub(e),f=d.dot(a);if(f<0||f>n||Math.abs(d.dot(l))>s)continue;Math.abs(d.dot(r))<=7.5+u.radius&&(this.explosions.spawn(u.pos,2.2+u.radius*.8,.36),this.removeBoltAt(h),c++)}return c}reset(){for(this.clashActive=!1,this.clashPlayerBeam=null,this.clashBossBeam=null,this.clashGroup.visible=!1;this.bolts.length>0;)this.removeBoltAt(0);for(const e of this.beams)this.scene.remove(e.group),e.coreMat.dispose(),e.outerMat.dispose(),e.flareMat.dispose(),e.muzzleMat.dispose();this.beams.length=0}}const dc={gold:{primary:16770186,secondary:16736794,accent:16736168},cyan:{primary:10287103,secondary:2004735,accent:16777215},crimson:{primary:16739906,secondary:16762954,accent:16727178},violet:{primary:13999359,secondary:7026943,accent:9369087}},av=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,ov=`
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
`;class Xt{mesh;frontMesh;backMesh;frontMat;backMat;time=0;constructor(e="gold",t=4.5){const i=dc[e];this.frontMat=new He({transparent:!0,depthWrite:!1,side:Fe,blending:Ue,uniforms:{uTime:{value:0},uOpacity:{value:1},uCharge:{value:0},uPrimary:{value:new xe(i.primary)},uSecondary:{value:new xe(i.secondary)},uAccent:{value:new xe(i.accent)}},vertexShader:av,fragmentShader:ov}),this.backMat=this.frontMat.clone(),this.backMat.uniforms={uTime:{value:0},uOpacity:{value:.45},uCharge:{value:0},uPrimary:{value:new xe(i.secondary)},uSecondary:{value:new xe(i.accent)},uAccent:{value:new xe(i.primary)}};const n=new pt(t*2,t*2);this.frontMesh=new ee(n,this.frontMat),this.frontMesh.renderOrder=9,this.backMesh=new ee(n,this.backMat),this.backMesh.position.z=-.35,this.backMesh.scale.setScalar(1.16),this.backMesh.renderOrder=8,this.mesh=new ht,this.mesh.add(this.backMesh),this.mesh.add(this.frontMesh)}setPalette(e){const t=dc[e];this.frontMat.uniforms.uPrimary.value.setHex(t.primary),this.frontMat.uniforms.uSecondary.value.setHex(t.secondary),this.frontMat.uniforms.uAccent.value.setHex(t.accent),this.backMat.uniforms.uPrimary.value.setHex(t.secondary),this.backMat.uniforms.uSecondary.value.setHex(t.accent),this.backMat.uniforms.uAccent.value.setHex(t.primary)}setCharge(e){const t=z.clamp(e,0,1);this.frontMat.uniforms.uCharge.value=t,this.backMat.uniforms.uCharge.value=t,this.backMesh.position.z=-.35-t*.55}setOpacity(e){const t=z.clamp(e,0,1);this.frontMat.uniforms.uOpacity.value=t,this.backMat.uniforms.uOpacity.value=t*.42,this.mesh.visible=t>.01}getOpacity(){return this.frontMat.uniforms.uOpacity.value}update(e){this.time+=e,this.frontMat.uniforms.uTime.value=this.time,this.backMat.uniforms.uTime.value=-this.time*.65}dispose(){this.frontMesh.geometry.dispose(),this.frontMat.dispose(),this.backMat.dispose()}}class rv{pos=new x(0,6.5,48);vel=new x;radius=1.25;yaw=0;pitch=.08;hp=100;maxHp=100;mana=100;maxMana=100;autoDeflectCount=0;perfectDodgeCount=0;wallKickCount=0;dashCooldown=0;dashMaxCooldown=.72;dashBurstTimer=0;boltFireTimer=0;blinkCharges=2;blinkMaxCharges=2;blinkRechargeTimer=0;blinkRechargeDur=1.1;isHoldingBlink=!1;blinkHoldTime=0;blinkAimSoundPlayed=!1;blinkHoldThreshold=.14;blinkMaxHoldTime=1.35;blinkCleaveBoostTimer=0;cleaveSlashIndex=0;movementMode="ground";isGrounded=!0;isSprinting=!1;slideTimer=0;slideCooldown=0;slideDir=new x(0,0,-1);coyoteTimer=0;jumpBufferTimer=0;doubleTapSpaceTimer=0;airUpHoldTime=0;walkCycle=0;smoothBobY=0;smoothSlideDropY=0;visualScale=new x(1,1,1);targetScale=new x(1,1,1);jumpStretchTimer=0;landingDip=0;squashTimer=0;fpCameraOffsetY=0;salvoCooldown=0;salvoMaxCooldown=5;salvoShotsLeft=0;salvoShotIndex=0;salvoFireTimer=0;salvoVisTimer=0;salvoSigilOffsets=[{x:-5.2,y:2.6,z:-1.8,fanX:-.95,fanY:.52},{x:5.2,y:2.6,z:-1.8,fanX:.95,fanY:.52},{x:-4.4,y:4.5,z:-1.4,fanX:-.72,fanY:.85},{x:4.4,y:4.5,z:-1.4,fanX:.72,fanY:.85},{x:-3.2,y:.9,z:-1.5,fanX:-.88,fanY:.14},{x:3.2,y:.9,z:-1.5,fanX:.88,fanY:.14},{x:-2.2,y:5.6,z:-1.1,fanX:-.38,fanY:.98},{x:2.2,y:5.6,z:-1.1,fanX:.38,fanY:.98}];salvoSigils=[];salvoPulse=[];perfectDodgeTimer=0;perfectDodgeCooldown=0;nearWallForKick=!1;isChargingBeam=!1;beamCharge=0;beamChargeTime=.65;beamChargeSoundPlayed=!1;dismantleCharge=0;isChargingDismantle=!1;dismantleChargeSoundPlayed=!1;dismantleTiltRad=.05;dismantleChargeTime=.45;launchTimer=0;launchElapsed=0;launchHeavy=!1;launchOriginPos=new x;slamCooldown=0;wasWallSlammed=!1;wallScrapeTimer=0;tumbleSpin=new x;pendingLaunchVel=null;skimTimer=0;beamShieldTick=0;hurtInvuln=0;manualLookCooldown=0;group;bodyMesh;bodyMat;energyBarMesh;energyBarMat;energyStripFlash=0;energyPulseTime=0;ribbon;castSigil;fpVisualActive=!1;fpRightFocusSigil;fpLeftFocusSigil;grimoireSwapSigil;grimoireSwapTimer=0;grimoireSwapDur=.46;grimoireSwapDeck="A";fpRightRecoil=0;fpSwayX=0;fpSwayY=0;fpPitchKick=0;ragdollQuat=new gt;ragdollAngVel=new x;ragdollBlend=0;ragdollDeltaQuat=new gt;ragdollAxisTmp=new x;world;destruction;audio;hexShields;sonicBooms;explosions;projectiles;grimoire;hooks;constructor(e,t,i,n,s,a,r,l,c,h){this.world=t,this.destruction=i,this.audio=n,this.hexShields=s,this.sonicBooms=a,this.explosions=r,this.projectiles=l,this.grimoire=c,this.hooks=h,this.group=new ht;const u=new wt(1.15,2.5,.95);this.bodyMat=new zt({color:15218708,emissive:4590594,roughness:.34,metalness:.12}),this.bodyMesh=new ee(u,this.bodyMat),this.bodyMesh.castShadow=!0,this.bodyMesh.receiveShadow=!0,this.group.add(this.bodyMesh);const d=new wt(.22,1.98,.024),f=new Ye({color:1836805}),m=new ee(d,f);m.position.set(0,0,.476),this.group.add(m);const v=new wt(.145,.045,.03),g=new Ye({color:7223858}),p=new ee(v,g);p.position.set(0,.945,.482),this.group.add(p);const M=new wt(.148,1.88,.034);M.translate(0,.94,0),this.energyBarMat=new Ye({color:16777215}),this.energyBarMesh=new ee(M,this.energyBarMat),this.energyBarMesh.position.set(0,-.94,.485),this.group.add(this.energyBarMesh),this.group.position.copy(this.pos),e.add(this.group),this.ribbon=new Ir(e,{maxPoints:120,width:.56,maxAge:1.32,color:16777215,minSpacing:.44}),this.castSigil=new Xt("cyan",2.4),this.castSigil.setOpacity(0),e.add(this.castSigil.mesh),this.fpRightFocusSigil=new Xt("cyan",.56),this.fpRightFocusSigil.setOpacity(0),this.fpRightFocusSigil.mesh.visible=!1,e.add(this.fpRightFocusSigil.mesh),this.fpLeftFocusSigil=new Xt("cyan",.46),this.fpLeftFocusSigil.setOpacity(0),this.fpLeftFocusSigil.mesh.visible=!1,e.add(this.fpLeftFocusSigil.mesh),this.grimoireSwapSigil=new Xt("cyan",3.4),this.grimoireSwapSigil.setOpacity(0),this.grimoireSwapSigil.mesh.visible=!1,e.add(this.grimoireSwapSigil.mesh);for(let y=0;y<this.salvoSigilOffsets.length;y++){const S=new Xt("cyan",1.48);S.setOpacity(0),S.mesh.visible=!1,e.add(S.mesh),this.salvoSigils.push(S),this.salvoPulse.push(0)}}reset(){this.pos.set(0,this.radius,76),this.vel.set(0,0,0),this.yaw=0,this.pitch=.12,this.hp=this.maxHp,this.mana=this.maxMana,this.movementMode="ground",this.isGrounded=!0,this.isSprinting=!1,this.slideTimer=0,this.slideCooldown=0,this.coyoteTimer=0,this.jumpBufferTimer=0,this.doubleTapSpaceTimer=0,this.airUpHoldTime=0,this.walkCycle=0,this.smoothBobY=0,this.smoothSlideDropY=0,this.visualScale.set(1,1,1),this.jumpStretchTimer=0,this.landingDip=0,this.squashTimer=0,this.fpCameraOffsetY=0,this.dashCooldown=0,this.dashBurstTimer=0,this.boltFireTimer=0,this.salvoCooldown=0,this.salvoShotsLeft=0,this.salvoShotIndex=0,this.salvoFireTimer=0,this.salvoVisTimer=0;for(let e=0;e<this.salvoSigils.length;e++)this.salvoSigils[e].setOpacity(0),this.salvoSigils[e].mesh.visible=!1,this.salvoPulse[e]=0;this.perfectDodgeTimer=0,this.perfectDodgeCooldown=0,this.nearWallForKick=!1,this.isChargingBeam=!1,this.beamCharge=0,this.beamChargeSoundPlayed=!1,this.hurtInvuln=0,this.launchTimer=0,this.launchElapsed=0,this.launchHeavy=!1,this.slamCooldown=0,this.wasWallSlammed=!1,this.wallScrapeTimer=0,this.pendingLaunchVel=null,this.energyStripFlash=0,this.energyPulseTime=0,this.energyBarMesh.scale.set(1,1,1),this.energyBarMat.color.setHex(16777215),this.autoDeflectCount=0,this.perfectDodgeCount=0,this.wallKickCount=0,this.ribbon.clear(),this.castSigil.setOpacity(0),this.fpRightRecoil=0,this.fpSwayX=0,this.fpSwayY=0,this.fpPitchKick=0,this.ragdollQuat.identity(),this.ragdollAngVel.set(0,0,0),this.ragdollBlend=0,this.blinkCharges=this.blinkMaxCharges,this.blinkRechargeTimer=0,this.isHoldingBlink=!1,this.blinkHoldTime=0,this.blinkAimSoundPlayed=!1,this.blinkCleaveBoostTimer=0,this.cleaveSlashIndex=0,this.grimoireSwapTimer=0,this.grimoireSwapSigil.setOpacity(0),this.grimoireSwapSigil.mesh.visible=!1,this.isChargingDismantle=!1,this.dismantleCharge=0,this.dismantleChargeSoundPlayed=!1,this.dismantleTiltRad=.06,this.fpRightFocusSigil.setOpacity(0),this.fpRightFocusSigil.mesh.visible=!1,this.fpLeftFocusSigil.setOpacity(0),this.fpLeftFocusSigil.mesh.visible=!1,this.group.position.copy(this.pos),this.group.rotation.set(0,0,0)}setFirstPersonVisualMode(e){this.fpVisualActive=e,this.group.visible=!e,this.ribbon.mesh.visible=!e,e||(this.fpRightFocusSigil.mesh.visible=!1,this.fpLeftFocusSigil.mesh.visible=!1)}getFirstPersonPitchKick(){return this.fpPitchKick}triggerGrimoireSwapVfx(e){this.grimoireSwapDeck=e,this.grimoireSwapTimer=this.grimoireSwapDur,this.grimoireSwapSigil.setPalette(e==="B"?"violet":"cyan"),this.grimoireSwapSigil.mesh.visible=!0,this.fpRightRecoil=Math.max(this.fpRightRecoil,.72);const t=this.grimoire.getActiveSlotSpellId("heavy");this.isChargingBeam&&t!=="giant_zoltraak_beam"&&(this.isChargingBeam=!1,this.beamCharge=0),this.isChargingDismantle&&t!=="dismantle"&&(this.isChargingDismantle=!1,this.dismantleCharge=0,this.dismantleChargeSoundPlayed=!1,this.hooks.onDismantlePreview(!1,this.pos,new x(0,0,-1),new x(0,1,0),0,!1))}getHeavyChargeRatio(){return Math.max(this.beamCharge,this.dismantleCharge)}isLaunched(){return this.launchTimer>0}interceptIncomingBeamsImmediate(e){if(e.autoDefense&&this.launchTimer<=0&&(this.mana>=4||e.infiniteMana))for(const i of this.projectiles.beams){if(!i.active||i.team!=="boss"||i.blockedByShield||i.inClash)continue;const n=this.hexShields.planDefenseForBeam(this.pos,i.origin,i.dir,i.fullLength,i.radius,i.massive,"player",7792895);n&&(this.projectiles.truncateBeamAtShield(i,n.distance,n.point),this.hexShields.pulseBarrierHit(n.barrierIndex,n.point,n.normal,"beam"))}}releaseQueuedLaunch(){if(!this.pendingLaunchVel)return;this.vel.copy(this.pendingLaunchVel);const e=this.pendingLaunchVel.clone().normalize();this.sonicBooms.spawn(this.pos.clone(),e,12),this.audio.playSonicDash(),this.pendingLaunchVel=null}getCameraForward(){const e=new x(0,0,-1),t=new bt(this.pitch,this.yaw,0,"YXZ");return e.applyEuler(t).normalize(),e}getCameraRight(){return new x(Math.cos(this.yaw),0,-Math.sin(this.yaw)).normalize()}getDashCooldownRatio(){return Math.max(0,Math.min(1,this.dashCooldown/this.dashMaxCooldown))}getSalvoCooldownRatio(){return Math.max(0,Math.min(1,this.salvoCooldown/this.salvoMaxCooldown))}getBlinkCooldownRatio(){return this.blinkCharges>=this.blinkMaxCharges?0:Math.max(0,Math.min(1,this.blinkRechargeTimer/this.blinkRechargeDur))}getBlinkCharges(){return this.blinkCharges}getBlinkMaxCharges(){return this.blinkMaxCharges}isBlinkAiming(){return this.isHoldingBlink&&this.blinkHoldTime>=this.blinkHoldThreshold}isFlying(){return this.movementMode==="flight"}isSliding(){return this.slideTimer>0}getFirstPersonCameraOffsetY(){return this.fpCameraOffsetY}isSalvoActive(){return this.salvoShotsLeft>0}computeBlinkDestination(e,t,i,n){const s=t.clone().normalize(),a=this.world.arenaHalfSize-22,r=u=>(u.y=z.clamp(u.y,2.6,this.world.maxAltitude-12),u.x=z.clamp(u.x,-a,a),u.z=z.clamp(u.z,-a,a),u);if(n){const u=i.clone().sub(e),d=u.length();if(d>12&&d<=155){const f=u.divideScalar(d);if(f.dot(s)>=.962){const m=new x(f.x,0,f.z);m.lengthSq()<.01&&m.set(0,0,-1),m.normalize();const v=r(i.clone().addScaledVector(m,15.5).add(new x(0,3.2,0)));if(!this.world.checkSphereHit(v,2.2))return{dest:v,mode:"ambush"};const g=r(i.clone().add(new x(0,14.5,0)));if(!this.world.checkSphereHit(g,2.2))return{dest:g,mode:"ambush"}}}}const l=105,c=this.world.raycast(e,s,l);if(c&&!c.isGround){const u=new x,d=122;for(let v=c.distance+4.5;v<=d&&(u.copy(e).addScaledVector(s,v),!(u.y<2.6||Math.abs(u.x)>a||Math.abs(u.z)>a));v+=3.5)if(!this.world.checkSphereHit(u,2.2))return{dest:r(u.clone()),mode:"phase"};const f=this.world.sampleGroundSurfaceHeight(c.point.clone().addScaledVector(s,4).add(new x(0,38,0)),44);if(f&&f.onObstacleRoof){const v=r(new x(c.point.x+s.x*4,f.y+3.2,c.point.z+s.z*4));if(!this.world.checkSphereHit(v,2))return{dest:v,mode:"rooftop"}}const m=Math.max(3,c.distance-3.2);return{dest:r(e.clone().addScaledVector(s,m)),mode:"warp"}}const h=c?Math.max(3.5,c.distance-3):l;return{dest:r(e.clone().addScaledVector(s,h)),mode:"warp"}}update(e,t,i,n,s,a,r){const l=i.consumeMouseDelta();Math.abs(l.x)>5e-4||Math.abs(l.y)>5e-4?(this.yaw-=l.x,this.pitch=z.clamp(this.pitch-l.y,-1.25,1.25),this.manualLookCooldown=.42,this.fpSwayX=z.clamp(this.fpSwayX-l.x*1.15,-.22,.22),this.fpSwayY=z.clamp(this.fpSwayY+l.y*1.15,-.18,.18)):this.manualLookCooldown=Math.max(0,this.manualLookCooldown-e);const c=Math.exp(-9.5*e);if(this.fpSwayX*=c,this.fpSwayY*=c,this.fpRightRecoil=Math.max(0,this.fpRightRecoil-e*5.8),this.fpPitchKick*=Math.exp(-14*e),r.targetLock&&this.manualLookCooldown<=0){const K=s.clone().sub(this.pos),U=Math.hypot(K.x,K.z);if(U>1.5){const ne=Math.atan2(-K.x,-K.z),ae=z.clamp(Math.atan2(K.y-.8,U),-1.05,1.05);let ue=ne-this.yaw;for(;ue>Math.PI;)ue-=Math.PI*2;for(;ue<-Math.PI;)ue+=Math.PI*2;const ie=1-Math.exp(-6.5*e);this.yaw+=ue*ie,this.pitch=z.lerp(this.pitch,ae,ie)}}this.dashCooldown=Math.max(0,this.dashCooldown-e),this.dashBurstTimer=Math.max(0,this.dashBurstTimer-e),this.boltFireTimer=Math.max(0,this.boltFireTimer-e),this.salvoCooldown=Math.max(0,this.salvoCooldown-e),this.salvoVisTimer=Math.max(0,this.salvoVisTimer-e),this.hurtInvuln=Math.max(0,this.hurtInvuln-e),this.beamShieldTick=Math.max(0,this.beamShieldTick-e),this.slamCooldown=Math.max(0,this.slamCooldown-e),this.wallScrapeTimer=Math.max(0,this.wallScrapeTimer-e),this.perfectDodgeTimer=Math.max(0,this.perfectDodgeTimer-e),this.perfectDodgeCooldown=Math.max(0,this.perfectDodgeCooldown-e),this.blinkCleaveBoostTimer=Math.max(0,this.blinkCleaveBoostTimer-e),this.slideCooldown=Math.max(0,this.slideCooldown-e),this.jumpBufferTimer=Math.max(0,this.jumpBufferTimer-t),this.doubleTapSpaceTimer=Math.max(0,this.doubleTapSpaceTimer-t),this.landingDip=Math.max(0,this.landingDip-e*3.8),this.squashTimer=Math.max(0,this.squashTimer-e*4.5),this.jumpStretchTimer=Math.max(0,this.jumpStretchTimer-e*5),this.blinkCharges<this.blinkMaxCharges&&(this.blinkRechargeTimer-=e,this.blinkRechargeTimer<=0&&(this.blinkCharges++,this.blinkRechargeTimer=this.blinkCharges<this.blinkMaxCharges?this.blinkRechargeDur:0));const h=this.getCameraForward(),u=this.getCameraRight(),d=i.getMoveAxes(),f=new x;f.addScaledVector(h,d.forward),f.addScaledVector(u,d.x),f.y+=d.vertical;const m=Math.min(1,f.length());m>1e-4&&f.normalize();const v=this.world.sampleGroundSurfaceHeight(this.pos,5.2),g=this.world.findNearestWall(this.pos,4);this.nearWallForKick=g!==null;const p=this.projectiles.isBeamClashActive(),M=this.grimoire.getActiveSlotSpellId("utility"),y=10,S=M==="arcane_blink"&&!p&&this.blinkCharges>0&&(this.mana>=y||r.infiniteMana),E=i.isBlinkHeld(),w=i.wasBlinkPressed(),C=K=>m>.08?f.clone().normalize():!K&&this.launchTimer<=0&&this.vel.lengthSq()>144?this.vel.clone().normalize():h.clone().normalize(),R=(K,U,ne)=>{const ae=this.launchTimer>0,ue=this.perfectDodgeCooldown<=0&&this.checkPerfectDodgeThreat(),ie=this.pos.clone(),Ce=K.clone().sub(ie),Re=Ce.lengthSq()>.01?Ce.normalize():ne.clone();if(this.pos.copy(K),this.world.resolveSphereCollision(this.pos,this.vel,this.radius),this.launchTimer=0,this.wasWallSlammed=!1,this.ragdollBlend=0,this.ragdollAngVel.set(0,0,0),U==="ambush"&&a){const L=s.clone().sub(this.pos),oe=Math.hypot(L.x,L.z);oe>.5&&(this.yaw=Math.atan2(-L.x,-L.z),this.pitch=z.clamp(Math.atan2(L.y-.6,oe),-1.1,1.1)),this.vel.copy(L.normalize()).multiplyScalar(32)}else{const L=Math.max(this.vel.length()*.85,U==="rooftop"?24:68);this.vel.copy(Re).multiplyScalar(Math.min(115,L))}U==="rooftop"?this.movementMode="ground":this.pos.y>14&&U==="ambush"&&(this.movementMode="flight"),this.hurtInvuln=Math.max(this.hurtInvuln,.38),this.fpRightRecoil=Math.max(this.fpRightRecoil,.72),this.blinkCharges=Math.max(0,this.blinkCharges-1),this.blinkRechargeTimer<=0&&(this.blinkRechargeTimer=this.blinkRechargeDur),r.infiniteMana||(this.mana=Math.max(0,this.mana-y)),this.blinkCleaveBoostTimer=1.65;const Ee=this.projectiles.deflectEnemyProjectilesInSphere(this.pos,18.5);Ee>0&&(this.mana=Math.min(this.maxMana,this.mana+Ee*10),this.autoDeflectCount+=Ee),this.hooks.onBlinkPreview(!1,ie,this.pos,U),this.hooks.onExecuteBlinkWarp(ie,this.pos.clone(),this.yaw,U),this.audio.playArcaneBlink(U),this.hooks.onCameraShake(U==="ambush"?.78:.52),ue?(this.perfectDodgeTimer=3.4,this.perfectDodgeCooldown=1.25,this.mana=Math.min(this.maxMana,this.mana+30),this.perfectDodgeCount++,this.audio.playPerfectDodge(),this.hooks.onPerfectDodge(this.pos.clone()),this.hooks.onEpicNotice("BLINK PERFECT DODGE!","cyan")):Ee>0?this.hooks.onEpicNotice(`SPATIAL PARRY ×${Ee}!`,"cyan"):ae?this.hooks.onEpicNotice("SPATIAL ESCAPE!","violet"):U==="ambush"?this.hooks.onEpicNotice("AMBUSH BLINK!","crimson"):U==="phase"?this.hooks.onEpicNotice("PHASE BLINK!","cyan"):U==="rooftop"&&this.hooks.onEpicNotice("PERCH BLINK","violet")};if(S&&!this.isHoldingBlink&&(w||E)&&(this.isHoldingBlink=!0,this.blinkHoldTime=0,this.blinkAimSoundPlayed=!1),this.isHoldingBlink)if(M!=="arcane_blink"||p)this.isHoldingBlink=!1,this.blinkHoldTime=0,this.hooks.onBlinkPreview(!1,this.pos,this.pos,"warp");else{this.blinkHoldTime+=t;const K=this.blinkHoldTime>=this.blinkHoldThreshold&&E,U=C(K),ne=this.fpVisualActive?this.pos.clone().add(new x(0,.85,0)):this.pos.clone(),ae=this.computeBlinkDestination(ne,U,s,a);K&&(this.blinkAimSoundPlayed||(this.audio.playBlinkAimStart(),this.blinkAimSoundPlayed=!0),this.hooks.onBlinkPreview(!0,this.pos,ae.dest,ae.mode)),(!E||this.blinkHoldTime>=this.blinkMaxHoldTime)&&(this.isHoldingBlink=!1,this.blinkHoldTime=0,this.blinkAimSoundPlayed=!1,R(ae.dest,ae.mode,U))}else this.hooks.onBlinkPreview(!1,this.pos,this.pos,"warp");if(p){this.vel.multiplyScalar(Math.exp(-9*e));const K=s.clone().sub(this.pos),U=Math.hypot(K.x,K.z);if(U>1){const ne=Math.atan2(-K.x,-K.z),ae=z.clamp(Math.atan2(K.y-.5,U),-1,1);let ue=ne-this.yaw;for(;ue>Math.PI;)ue-=Math.PI*2;for(;ue<-Math.PI;)ue+=Math.PI*2;const ie=1-Math.exp(-12*e);this.yaw+=ue*ie,this.pitch=z.lerp(this.pitch,ae,ie)}}else if(this.launchTimer>0){this.launchTimer=Math.max(0,this.launchTimer-e),this.launchElapsed+=e,this.vel.y-=46*e;const K=i.wasDashPressed();if(g&&this.launchElapsed>.14&&K){this.launchTimer=0,this.wasWallSlammed=!1;const U=g.normal.clone().multiplyScalar(.82).add(new x(0,.44,0)).addScaledVector(m>.08?f:h,.36).normalize();this.vel.copy(U).multiplyScalar(144),this.dashCooldown=this.dashMaxCooldown*.58,this.dashBurstTimer=.32,this.hurtInvuln=Math.max(this.hurtInvuln,.36),this.energyStripFlash=1,this.wallKickCount++,this.destruction.spawnCrater(g.point,g.normal,3.4),this.sonicBooms.spawn(this.pos.clone(),U,11.6),this.audio.playWallKick(),this.hooks.onCameraShake(.62),this.hooks.onChroma(.9),this.hooks.onEpicNotice("WALL-KICK RECOVERY!","cyan")}else if(this.launchElapsed>.42&&K&&this.dashCooldown<=0){this.launchTimer=0,this.wasWallSlammed=!1;const U=m>.08?f.clone():h.clone();this.vel.copy(U).multiplyScalar(126),this.dashCooldown=this.dashMaxCooldown,this.dashBurstTimer=.28,this.sonicBooms.spawn(this.pos.clone(),U,10.8),this.audio.playSonicDash(),this.hooks.onCameraShake(.55),this.hooks.onChroma(.75)}else{const ne=v!==null&&this.pos.y-v.y<=this.radius+1.1?1.85:.24;this.vel.multiplyScalar(Math.exp(-ne*e))}}else{const K=i.wasJumpPressed(),U=i.isAscendHeld(),ne=i.isDescendHeld(),ae=new x(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),ue=new x(Math.cos(this.yaw),0,-Math.sin(this.yaw)),ie=new x().addScaledVector(ae,d.forward).addScaledVector(ue,d.x),Ce=Math.min(1,ie.length());Ce>1e-4&&ie.normalize();const Re=(Ee=14)=>{this.movementMode="flight",this.isGrounded=!1,this.isSprinting=!1,this.slideTimer=0,this.airUpHoldTime=0,this.doubleTapSpaceTimer=0,this.vel.y=Math.max(this.vel.y,Ee),this.sonicBooms.spawn(this.pos.clone().add(new x(0,-1,0)),new x(0,1,0),7.6),this.hooks.onEpicNotice("FLIGHT MODE","cyan")};if(i.wasDashPressed()&&this.dashCooldown<=0){let Ee=this.movementMode==="ground"?Ce>.08?ie.clone():ae.clone():m>.08?f.clone():h.clone(),L=this.movementMode==="ground"?118:148,oe=!1;g&&g.distance<3.5&&Ee.dot(g.normal)>-.35?(oe=!0,Ee=Ee.clone().addScaledVector(g.normal,.58).add(new x(0,.24,0)).normalize(),L=154,this.wallKickCount++,this.destruction.spawnCrater(g.point,g.normal,3),this.audio.playWallKick()):this.audio.playSonicDash(),this.vel.copy(Ee).multiplyScalar(L),this.dashCooldown=oe?this.dashMaxCooldown*.65:this.dashMaxCooldown,this.dashBurstTimer=.28,this.slideTimer=0,this.sonicBooms.spawn(this.pos.clone(),Ee,oe?12.2:10.6),this.hooks.onCameraShake(oe?.64:.48),this.hooks.onChroma(.75),this.perfectDodgeCooldown<=0&&this.checkPerfectDodgeThreat()&&(this.perfectDodgeTimer=3.4,this.perfectDodgeCooldown=1.25,this.hurtInvuln=Math.max(this.hurtInvuln,.45),this.mana=Math.min(this.maxMana,this.mana+35),this.energyStripFlash=1,this.perfectDodgeCount++,this.sonicBooms.spawn(this.pos.clone(),Ee.clone().negate(),13.8),this.audio.playPerfectDodge(),this.hooks.onPerfectDodge(this.pos.clone()),this.hooks.onChroma(1.3),this.hooks.onFlash(.22)),v!==null&&this.destruction.spawnSkimDebris(this.pos,this.vel,1.45,v.y)}if(this.movementMode==="ground"){const Ee=this.world.sampleGroundSurfaceHeight(this.pos,3);Ee!==null&&this.pos.y-Ee.y<=this.radius+.65&&this.vel.y<=3.5?(this.isGrounded=!0,this.coyoteTimer=.16,this.airUpHoldTime=0):(this.isGrounded=!1,this.coyoteTimer=Math.max(0,this.coyoteTimer-e));const oe=()=>{this.vel.y=26.8,this.isGrounded=!1,this.coyoteTimer=0,this.jumpBufferTimer=0,this.slideTimer=0,this.jumpStretchTimer=.24,this.squashTimer=0};K?this.doubleTapSpaceTimer>0&&!this.isGrounded?(this.jumpBufferTimer=0,Re(18)):(this.doubleTapSpaceTimer=.34,this.isGrounded||this.coyoteTimer>0?oe():g&&g.distance<4.2?(this.vel.x=g.normal.x*34+ie.x*16,this.vel.z=g.normal.z*34+ie.z*16,this.vel.y=26.2,this.jumpBufferTimer=0,this.jumpStretchTimer=.26):this.vel.y<-8&&Ee!==null&&this.pos.y-Ee.y<this.radius+3.2?this.jumpBufferTimer=.15:Re(16)):this.jumpBufferTimer>0&&this.isGrounded&&oe(),this.movementMode==="ground"&&!this.isGrounded&&U&&this.vel.y<10?(this.airUpHoldTime+=t,this.airUpHoldTime>=.28&&Re(14)):this.airUpHoldTime=0}if(this.movementMode==="ground"){const Ee=new x(this.vel.x,0,this.vel.z),L=Ee.length(),oe=Ce>.2&&(i.isSprintHeld()||i.isTouchMode&&Ce>=.84);if(this.isSprinting=oe&&this.slideTimer<=0,this.isGrounded&&ne&&this.slideTimer<=0&&this.slideCooldown<=0&&L>20&&(this.slideTimer=.64,this.slideCooldown=.42,this.slideDir.copy(Ee).normalize(),this.vel.x=this.slideDir.x*Math.min(58,L+14),this.vel.z=this.slideDir.z*Math.min(58,L+14)),this.slideTimer>0)if(this.slideTimer=Math.max(0,this.slideTimer-e),!this.isGrounded||!ne&&this.slideTimer<.3)this.slideTimer=0;else{const Z=Math.exp(-1.75*e);this.vel.x*=Z,this.vel.z*=Z,Ce>.1&&(this.vel.x+=ie.x*22*e,this.vel.z+=ie.z*22*e)}else if(this.dashBurstTimer>.05)this.vel.x*=Math.exp(-2.2*e),this.vel.z*=Math.exp(-2.2*e);else{const Z=this.isSprinting?44:23,fe=Ce>.05,me=this.isGrounded?fe?9.8:8.6:fe?5.6:1.8,Oe=ie.x*Z*Ce,ut=ie.z*Z*Ce,Mt=1-Math.exp(-me*e);if(this.vel.x=z.lerp(this.vel.x,Oe,Mt),this.vel.z=z.lerp(this.vel.z,ut,Mt),this.isGrounded&&L>1.5){const tt=this.isSprinting?12.2:8.6,Gt=z.clamp(L/22,.25,1.35);this.walkCycle+=e*tt*Gt}}let H=48;this.isGrounded||(Math.abs(this.vel.y)<7.5?H=30:this.vel.y>0&&!U?H=64:this.vel.y<0&&(H=54)),this.vel.y-=H*e,this.vel.y<-120&&(this.vel.y=-120)}else{this.isGrounded=!1,this.isSprinting=!1,this.slideTimer=0;const Ee=66;if(this.dashBurstTimer>.05){if(this.vel.multiplyScalar(Math.exp(-1.45*e)),m>.06){const H=this.vel.length();if(H>8){const Z=this.vel.clone().divideScalar(H),fe=1-Math.exp(-3.8*e);Z.lerp(f,fe).normalize(),this.vel.copy(Z).multiplyScalar(H)}}}else if(m>.04){const H=this.vel.length(),Z=Ee*m;if(H>14){const fe=this.vel.clone().divideScalar(H),me=1-Math.exp(-7.4*e),Oe=fe.lerp(f,me).normalize(),ut=1-Math.exp(-6.2*e),Mt=z.lerp(H,Math.max(Z,H*.94),ut);this.vel.copy(Oe).multiplyScalar(Mt)}else{const fe=f.clone().multiplyScalar(Z);this.vel.lerp(fe,1-Math.exp(-9*e))}}else this.vel.multiplyScalar(Math.exp(-5.2*e));const L=this.dashBurstTimer>0?156:Ee,oe=this.vel.length();if(oe>L){const H=z.lerp(oe,L,1-Math.exp(-7.8*e));this.vel.multiplyScalar(H/oe)}}}const b=this.vel.length(),_=this.vel.clone(),k=this.isGrounded;this.pos.addScaledVector(this.vel,e);const B=new x,I=this.world.resolveSphereCollision(this.pos,this.vel,this.radius,B);if(I&&B.y>.42&&this.launchTimer<=0){const K=-_.y;this.movementMode==="flight"&&(i.isDescendHeld()||K>6.5)&&!i.isAscendHeld()?(this.movementMode="ground",this.isGrounded=!0,this.landingDip=z.clamp(K/38,.18,.85),this.squashTimer=.28):this.movementMode==="ground"&&!k&&K>10&&(this.isGrounded=!0,this.landingDip=z.clamp(K/46,.16,.82),this.squashTimer=.26,K>34&&this.hooks.onCameraShake(z.clamp(K/105,.14,.38)))}else if(this.movementMode==="ground"&&k&&this.launchTimer<=0&&this.vel.y<=.5){const K=this.world.sampleGroundSurfaceHeight(this.pos,this.radius+1.35);if(K!==null){const U=K.y+this.radius,ne=this.pos.y-U;ne>.01&&ne<=1.15&&(this.pos.y=z.lerp(this.pos.y,U,1-Math.exp(-26*e)),this.vel.y=Math.min(this.vel.y,0),this.isGrounded=!0)}}if(I&&this.launchTimer>0){const K=Math.abs(B.y)<.45,U=-_.dot(B);if(K)if(U>18&&this.slamCooldown<=0){this.slamCooldown=.28,this.wasWallSlammed=!0;const ne=z.clamp(U*.14,5.8,10.6),ae=this.pos.clone().addScaledVector(B,-this.radius*.65),ue=this.world.damageBreakableNear(ae,4.5,U>34?120:60);for(const Ee of ue)this.destruction.shatterPillar(Ee.center,Ee.size),this.explosions.spawn(Ee.center,8.5,.75);ue.length>0&&this.hooks.onEpicNotice("MONOLITH SHATTERED!","gold"),this.destruction.spawnCrater(ae,B,ne),this.destruction.spawnWallScrape(ae,B,_,1.65),this.audio.playExplosion(1.55),this.hooks.onCameraShake(1.85),this.hooks.onChroma(1.3),this.hooks.onImpactDust(z.clamp(U/42,.58,1)),U>38&&(this.hooks.onImpactFrame("silhouette",.135,ae),this.hooks.onHitstop(.095));const ie=_.clone().addScaledVector(B,U),Ce=z.clamp(U*.24,11,24);this.vel.set(B.x*Ce+ie.x*.32,Math.min(ie.y*.3,-22),B.z*Ce+ie.z*.32);const Re=z.clamp(U*.14,3.4,9);this.ragdollAngVel.set(-Math.sign(this.ragdollAngVel.x||1)*Re*.78+(Math.random()-.5)*2.2,(Math.random()-.5)*Re*.6,-Math.sign(this.ragdollAngVel.z||1)*Re*.94)}else b>16&&this.wallScrapeTimer<=0&&(this.destruction.spawnWallScrape(this.pos,B,_,1),this.wallScrapeTimer=.065);else if(U>20&&this.slamCooldown<=0){this.slamCooldown=.28;const ne=z.clamp(U*.14,6,11.2),ae=this.pos.clone().addScaledVector(B,-this.radius*.65);this.destruction.spawnCrater(ae,B,ne),this.audio.playExplosion(1.5),this.hooks.onCameraShake(1.75),this.hooks.onChroma(1.2),this.hooks.onImpactDust(z.clamp(U/45,.5,.95)),U>42&&!this.wasWallSlammed&&(this.hooks.onImpactFrame("silhouette",.14,ae),this.hooks.onHitstop(.1));const ue=_.clone().addScaledVector(B,U);if(this.wasWallSlammed)this.vel.copy(ue.multiplyScalar(.42)),this.vel.y=0,this.wasWallSlammed=!1,this.ragdollAngVel.multiplyScalar(.32);else{this.vel.copy(ue.multiplyScalar(.88)).addScaledVector(B,Math.min(18,U*.18));const ie=z.clamp(U*.11,1.4,5.2);U>12&&(this.ragdollAngVel.x=-Math.sign(this.ragdollAngVel.x||1)*ie*.85,this.ragdollAngVel.z*=.72)}}else b>18&&B.y>.7&&(this.vel.y=Math.max(0,this.vel.y))}const O=this.world.sampleGroundSurfaceHeight(this.pos,5.2),X=Math.hypot(this.vel.x,this.vel.z),Y=this.launchTimer>0&&X>15||this.movementMode==="flight"&&X>44||this.dashBurstTimer>.06&&X>52;if(O!==null&&Y&&(this.skimTimer-=e,this.skimTimer<=0)){const K=this.launchTimer>0,U=K?z.clamp(X/46,1,2):z.clamp(X/68,.75,1.5);this.destruction.spawnSkimDebris(this.pos,this.vel,U,O.y),K&&X>24&&this.hooks.onImpactDust(z.clamp(X/120,.22,.44)),this.skimTimer=K?.022:this.dashBurstTimer>0?.03:.055}if(r.infiniteMana)this.mana=this.maxMana;else{const K=this.movementMode==="ground"&&this.isGrounded?27:18;this.mana=Math.min(this.maxMana,this.mana+K*e)}this.processAutoDefenseAndDamage(e,r);const j=new x().crossVectors(u,h).normalize(),W=this.pos.clone().add(new x(0,.85,0)),le=this.computeAimPoint(n,s,r.targetLock),pe=this.fpVisualActive?W.clone().addScaledVector(h,2.25).addScaledVector(u,.92).addScaledVector(j,-.54):this.pos.clone().addScaledVector(u,1.2).addScaledVector(h,1.6),be=le.clone().sub(pe).normalize(),Le=this.launchTimer<=.15&&!p,We=this.grimoire.getActiveSlotSpellId("primary"),$=this.grimoire.getActiveSlotSpellId("heavy"),se=this.grimoire.getActiveSlotSpellId("signature"),Se=this.perfectDodgeTimer>0?12:24;if(se==="homing_zoltraak_barrage"&&Le&&i.wasSalvoPressed()&&this.salvoCooldown<=0&&this.salvoShotsLeft<=0&&(this.mana>=Se||r.infiniteMana)&&(this.salvoCooldown=this.salvoMaxCooldown,this.salvoShotsLeft=12,this.salvoShotIndex=0,this.salvoFireTimer=.08,this.salvoVisTimer=1.25,r.infiniteMana||(this.mana=Math.max(0,this.mana-Se)),this.energyStripFlash=1,this.audio.playSalvoSummon(),this.hooks.onCameraShake(.36),this.hooks.onChroma(.42)),this.salvoShotsLeft>0||this.salvoVisTimer>0){const K=z.clamp((1.25-this.salvoVisTimer)/.14,0,1),U=this.salvoShotsLeft>0?1:z.clamp(this.salvoVisTimer/.42,0,1),ne=Math.min(K,U)*.96;for(let ae=0;ae<this.salvoSigils.length;ae++){const ue=this.salvoSigilOffsets[ae],ie=this.salvoSigils[ae];this.salvoPulse[ae]=Math.max(0,this.salvoPulse[ae]-e*5.2);const Ce=.72+K*.28+this.salvoPulse[ae]*.12,Re=Math.sin(this.energyPulseTime*7+ae*.9)*.18,Ee=this.fpVisualActive?W.clone().addScaledVector(u,ue.x*.96*Ce).addScaledVector(j,(ue.y-3)*.72*Ce+Re).addScaledVector(h,3.6+ae%4*.35):this.pos.clone().addScaledVector(u,ue.x*Ce).addScaledVector(j,(ue.y-1.2)*Ce+Re).addScaledVector(h,ue.z);ie.mesh.visible=ne>.02,ie.mesh.position.copy(Ee),ie.mesh.lookAt(s),ie.setOpacity(ne),ie.setCharge(.55+this.salvoPulse[ae]*.45),ie.mesh.scale.setScalar((.55+K*.45)*(1+this.salvoPulse[ae]*.36)),ie.update(e)}if(this.salvoShotsLeft>0&&(this.salvoFireTimer-=e,this.salvoFireTimer<=0)){const ae=this.salvoShotIndex%this.salvoSigils.length,ue=this.salvoSigilOffsets[ae],ie=this.salvoSigils[ae].mesh.position.clone(),Ce=h.clone().multiplyScalar(.56).addScaledVector(u,ue.fanX*.72).addScaledVector(j,ue.fanY*.56).normalize(),Re=new x().crossVectors(Ce,h).normalize();Re.lengthSq()<.01&&Re.copy(j),this.projectiles.spawnBolt({team:"player",style:"arcane_lance",origin:ie,direction:Ce,speed:136,damage:20,knockbackForce:54,radius:.78,homingStrength:5.5,curveAxis:Re,curveStrength:1.5,explosiveScale:2.15,withTrail:!0,trailAge:.58,trailWidth:.62,colorCore:16056319,colorGlow:3990271}),this.salvoPulse[ae]=1,this.audio.playMagicBolt(!1),this.salvoShotsLeft--,this.salvoShotIndex++,this.salvoFireTimer=.052,this.salvoShotsLeft===0&&(this.salvoVisTimer=Math.max(this.salvoVisTimer,.42))}}else for(let K=0;K<this.salvoSigils.length;K++)this.salvoSigils[K].mesh.visible&&(this.salvoSigils[K].mesh.visible=!1);if(We==="cleave"&&Le&&i.isFireHeld()&&!this.isChargingBeam&&!this.isChargingDismantle&&this.boltFireTimer<=0){const K=this.perfectDodgeTimer>0||this.blinkCleaveBoostTimer>0,U=this.hooks.onExecuteCleave({origin:pe,direction:be,aimPoint:le,slashIndex:this.cleaveSlashIndex++,isOvercharge:K});this.boltFireTimer=U?.24:.145,this.fpRightRecoil=Math.min(1.35,this.fpRightRecoil+(U?.92:.52)),this.fpPitchKick=Math.min(.055,this.fpPitchKick+(U?.022:.01)),this.castSigil.setPalette("crimson"),this.castSigil.setOpacity(U?.92:.62),this.castSigil.mesh.scale.setScalar(U?1.15:.72)}else We==="zoltraak_rapid"&&Le&&i.isFireHeld()&&!this.isChargingBeam&&!this.isChargingDismantle&&this.boltFireTimer<=0&&(this.projectiles.spawnBolt({team:"player",style:"arcane_lance",origin:pe,direction:be,speed:162,damage:11,knockbackForce:32,radius:.72,homingStrength:r.targetLock?3.5:2.4,explosiveScale:1.75,withTrail:!0,colorCore:16056063,colorGlow:3526911}),this.audio.playMagicBolt(!1),this.boltFireTimer=.135,this.fpRightRecoil=1,this.fpPitchKick=Math.min(.032,this.fpPitchKick+.011),this.castSigil.setPalette("cyan"),this.castSigil.setOpacity(.84),this.castSigil.setCharge(.35),this.castSigil.mesh.scale.setScalar(.56));const ce=$==="giant_zoltraak_beam"&&Le&&i.isBeamChargeHeld(),de=this.perfectDodgeTimer>0,we=de?12:30;if(ce&&(this.mana>=(de?10:24)||r.infiniteMana||this.isChargingBeam)){this.isChargingBeam||(this.isChargingBeam=!0,this.beamCharge=0,this.beamChargeSoundPlayed=!1),this.beamChargeSoundPlayed||(this.audio.playBeamCharge(),this.beamChargeSoundPlayed=!0);const K=de?.12:this.beamChargeTime;if(this.beamCharge=Math.min(1,this.beamCharge+e/K),this.castSigil.setPalette("cyan"),this.castSigil.setOpacity(.96),this.castSigil.setCharge(this.beamCharge),this.castSigil.mesh.scale.setScalar(.65+this.beamCharge*(de?1.55:1.2)),this.beamCharge>=1){const U=this.fpVisualActive?W.clone().addScaledVector(h,2.75).addScaledVector(j,-.34):this.pos.clone().addScaledVector(h,2.8),ne=le.clone().sub(U).normalize();this.projectiles.spawnBeam({team:"player",origin:U,direction:ne,maxLength:520,radius:de?2.85:2.3,duration:de?.82:.65,damagePerSecond:de?195:155,knockbackForce:de?185:155,massive:!0,colorCore:16777215,colorOuter:de?7272703:3528447}),r.infiniteMana||(this.mana=Math.max(0,this.mana-we)),de&&(this.perfectDodgeTimer=0),this.fpRightRecoil=1.4,this.fpPitchKick=Math.min(.085,this.fpPitchKick+.055),this.vel.addScaledVector(ne,-22),this.hooks.onCameraShake(de?1.28:1.05),this.hooks.onChroma(de?1.25:1),this.hooks.onFlash(de?.3:.24),this.isChargingBeam=!1,this.beamCharge=0}}else this.isChargingBeam&&(this.isChargingBeam=!1,this.beamCharge=0);const Ne=$==="dismantle"&&Le&&i.isBeamChargeHeld(),lt=de?12:28,je=this.mana>=(de?10:22)||r.infiniteMana||this.isChargingDismantle,st=this.vel.dot(u),D=z.clamp(-st*.0022+.045,-.22,.22);this.isChargingDismantle?this.dismantleTiltRad=z.lerp(this.dismantleTiltRad,D,1-Math.exp(-5*e)):this.dismantleTiltRad=D;const mt=j.clone().multiplyScalar(Math.cos(this.dismantleTiltRad)).addScaledVector(u,Math.sin(this.dismantleTiltRad)).normalize(),$e=()=>{const K=this.fpVisualActive?W.clone().addScaledVector(h,1.5):this.pos.clone().add(new x(0,.8,0)),U=le.clone().sub(K).normalize();r.infiniteMana||(this.mana=Math.max(0,this.mana-lt)),de&&(this.perfectDodgeTimer=0),this.fpRightRecoil=1.55,this.fpPitchKick=Math.min(.09,this.fpPitchKick+.055),this.vel.addScaledVector(U,-14),this.hooks.onDismantlePreview(!1,K,U,mt,0,!1),this.hooks.onExecuteDismantle({origin:K,direction:U,planeNormal:mt.clone(),tiltRad:this.dismantleTiltRad,isOvercharge:de}),this.isChargingDismantle=!1,this.dismantleCharge=0,this.dismantleChargeSoundPlayed=!1};if(Ne&&je){this.isChargingDismantle||(this.isChargingDismantle=!0,this.dismantleCharge=0,this.dismantleChargeSoundPlayed=!1),this.dismantleChargeSoundPlayed||(this.audio.playDismantleCharge(),this.dismantleChargeSoundPlayed=!0);const K=de?.11:this.dismantleChargeTime;this.dismantleCharge=Math.min(1,this.dismantleCharge+e/K);const U=this.fpVisualActive?W.clone().addScaledVector(h,6.2).addScaledVector(j,-.15):this.pos.clone().addScaledVector(h,7.5).add(new x(0,.8,0));this.hooks.onDismantlePreview(!0,U,h,mt,this.dismantleCharge,de),this.castSigil.setPalette("crimson"),this.castSigil.setOpacity(.88),this.castSigil.setCharge(this.dismantleCharge),this.castSigil.mesh.scale.setScalar(.55+this.dismantleCharge*.9),de&&this.dismantleCharge>=1&&$e()}else this.isChargingDismantle?this.dismantleCharge>=.42&&Le?$e():(this.isChargingDismantle=!1,this.dismantleCharge=0,this.dismantleChargeSoundPlayed=!1,this.hooks.onDismantlePreview(!1,this.pos,h,mt,0,!1)):this.hooks.onDismantlePreview(!1,this.pos,h,mt,0,!1);const Ze=Math.hypot(this.vel.x,this.vel.z),ke=z.clamp((Ze-2)/24,0,1),ct=this.movementMode==="ground"&&this.isGrounded&&this.slideTimer<=0?(.5-.5*Math.cos(this.walkCycle*2))*(this.isSprinting?.22:.13)*ke:0,De=this.slideTimer>0?-.56:0,P=1-Math.exp(-15*e);this.smoothBobY=z.lerp(this.smoothBobY,ct,P),this.smoothSlideDropY=z.lerp(this.smoothSlideDropY,De,P);const T=(this.slideTimer>0?-.7:0)-this.landingDip*.36+this.smoothBobY*.55;this.fpCameraOffsetY=z.lerp(this.fpCameraOffsetY,T,1-Math.exp(-14*e)),this.group.position.copy(this.pos),this.group.position.y+=this.smoothBobY+this.smoothSlideDropY;const V=this.squashTimer*.42,Q=this.jumpStretchTimer*.45;if(this.slideTimer>0?this.targetScale.set(1.08,.72,1.14):Q>.01?this.targetScale.set(1-Q*.18,1+Q*.28,1-Q*.18):V>.01?this.targetScale.set(1+V*.32,1-V*.26,1+V*.32):this.targetScale.set(1,1,1),this.visualScale.lerp(this.targetScale,1-Math.exp(-18*e)),this.group.scale.copy(this.visualScale),this.launchTimer>0){this.group.rotation.x+=this.tumbleSpin.x*e,this.group.rotation.y+=this.tumbleSpin.y*e,this.group.rotation.z+=this.tumbleSpin.z*e;const K=O!==null&&this.pos.y-O.y<=this.radius+1.1,U=Math.exp(-(K?2.6:.52)*e);this.ragdollAngVel.multiplyScalar(U);const ne=this.ragdollAngVel.length();ne>.01&&(this.ragdollAxisTmp.copy(this.ragdollAngVel).divideScalar(ne),this.ragdollDeltaQuat.setFromAxisAngle(this.ragdollAxisTmp,ne*e),this.ragdollQuat.multiply(this.ragdollDeltaQuat).normalize()),this.ragdollBlend=Math.min(1,this.ragdollBlend+e*12)}else{const K=this.vel.dot(u),U=this.vel.dot(h);let ne=z.clamp(-K*.012,-.48,.48),ae=z.clamp(-U*.008,-.34,.34);this.movementMode==="ground"&&(this.slideTimer>0?(ae=.66,ne=z.clamp(-K*.016,-.32,.32)):this.isGrounded?(ae=z.clamp(-U*(this.isSprinting?.008:.005),-.3,.14),ne+=Math.sin(this.walkCycle)*(this.isSprinting?.06:.032)*ke):ae=z.clamp(-U*.0055+this.vel.y*.004,-.26,.22)),this.group.rotation.order="YXZ",this.group.rotation.y=this.yaw;const ue=1-Math.exp(-11.5*e);this.group.rotation.z=z.lerp(this.group.rotation.z,ne,ue),this.group.rotation.x=z.lerp(this.group.rotation.x,ae,ue),this.ragdollBlend>.001&&(this.ragdollBlend*=Math.exp(-10.5*e),this.ragdollBlend<.005&&(this.ragdollBlend=0))}this.bodyMat.emissive.setHex(this.hurtInvuln>0?16777215:3868672),this.energyPulseTime+=e,this.energyStripFlash=Math.max(0,this.energyStripFlash-e*5.2);const te=r.infiniteMana?1:z.clamp(this.mana/this.maxMana,0,1),J=Math.max(.03,te),Pe=1-Math.exp(-16*e);if(this.energyBarMesh.scale.y=z.lerp(this.energyBarMesh.scale.y,J,Pe),this.energyBarMesh.scale.x=1+this.energyStripFlash*.28+(this.isChargingBeam?this.beamCharge*.22:0),this.perfectDodgeTimer>0){const K=.5+.5*Math.sin(this.energyPulseTime*22);this.energyBarMat.color.setRGB(.62+.38*K,.96,.72+.28*(1-K))}else if(this.isChargingBeam){const K=.5+.5*Math.sin(this.energyPulseTime*28);this.energyBarMat.color.setRGB(.68+.32*K,.96,1)}else if(this.energyStripFlash>.05)this.energyBarMat.color.setRGB(.76+.24*(1-this.energyStripFlash),.96,1);else if(!r.infiniteMana&&te<.25){const K=.5+.5*Math.sin(this.energyPulseTime*18);this.energyBarMat.color.setRGB(1,.52+.48*K,.38+.62*K)}else this.energyBarMat.color.setHex(16777215);if(this.ribbon.addPoint(this.pos),this.ribbon.update(e,n.position),this.castSigil.update(e),this.grimoireSwapTimer>0){this.grimoireSwapTimer=Math.max(0,this.grimoireSwapTimer-e);const K=1-this.grimoireSwapTimer/this.grimoireSwapDur,U=Math.sin(K*Math.PI)*.94;this.grimoireSwapSigil.mesh.visible=U>.02,this.grimoireSwapSigil.setOpacity(U),this.grimoireSwapSigil.setCharge(.55+(1-K)*.45),this.fpVisualActive?(this.grimoireSwapSigil.mesh.position.copy(W).addScaledVector(h,2.35+K*1.45).addScaledVector(j,-.18),this.grimoireSwapSigil.mesh.lookAt(le),this.grimoireSwapSigil.mesh.scale.setScalar(.32+K*.72)):(this.grimoireSwapSigil.mesh.position.copy(this.pos),this.grimoireSwapSigil.mesh.rotation.set(Math.PI/2,0,K*4.5),this.grimoireSwapSigil.mesh.scale.setScalar(.55+K*1.35)),this.grimoireSwapSigil.update(e*(this.grimoireSwapDeck==="B"?-3.4:3.4))}else this.grimoireSwapSigil.mesh.visible&&(this.grimoireSwapSigil.mesh.visible=!1);const ye=this.grimoire.getActiveDeckId()==="B"?"violet":"cyan";if(this.fpVisualActive){this.castSigil.setOpacity(0),this.castSigil.mesh.visible=!1;const K=this.isChargingBeam?this.beamCharge:this.isChargingDismantle?this.dismantleCharge:0,U=this.isChargingBeam||this.isChargingDismantle,ne=Math.sin(this.energyPulseTime*3.2)*.032,ae=Math.cos(this.energyPulseTime*2.1)*.022,ue=z.clamp(this.vel.length()/120,0,1),ie=this.isChargingDismantle?z.lerp(.96,1.38,K)+this.fpSwayX+ae:z.lerp(.96,.04,K)+this.fpSwayX+ae,Ce=z.lerp(-.56,-.24,K)+this.fpSwayY+ne,Re=z.lerp(2.28,2.55,K)-this.fpRightRecoil*.28-ue*.14,Ee=W.clone().addScaledVector(h,Re).addScaledVector(u,ie).addScaledVector(j,Ce),L=this.isChargingDismantle?"crimson":this.perfectDodgeTimer>0?"gold":ye;this.fpRightFocusSigil.mesh.visible=this.launchTimer<=.1,this.fpRightFocusSigil.mesh.position.copy(Ee),this.fpRightFocusSigil.mesh.lookAt(le),this.fpRightFocusSigil.setPalette(L),this.fpRightFocusSigil.setOpacity(U?.95:.42+this.fpRightRecoil*.54+(this.perfectDodgeTimer>0?.22:0)),this.fpRightFocusSigil.setCharge(U?K:.22+this.fpRightRecoil*.65+(this.perfectDodgeTimer>0?.35:0)),this.fpRightFocusSigil.mesh.scale.setScalar(U?.92+K*(this.perfectDodgeTimer>0?1.25:.95):.76+this.fpRightRecoil*.28),this.fpRightFocusSigil.update(e*(1.2+K*2.2+this.fpRightRecoil*1.8));const oe=this.isChargingDismantle?z.lerp(-1.04,-1.38,K)+this.fpSwayX*.85-ae:z.lerp(-1.04,-.04,K)+this.fpSwayX*.85-ae,H=z.lerp(-.66,-.24,K)+this.fpSwayY*.85-ne*.8,Z=z.lerp(2.18,2.88,K)-ue*.12,fe=W.clone().addScaledVector(h,Z).addScaledVector(u,oe).addScaledVector(j,H),me=this.launchTimer<=.1&&(U||this.perfectDodgeTimer>0||this.salvoShotsLeft>0);this.fpLeftFocusSigil.mesh.visible=me,me&&(this.fpLeftFocusSigil.mesh.position.copy(fe),this.fpLeftFocusSigil.mesh.lookAt(le),this.fpLeftFocusSigil.setPalette(L),this.fpLeftFocusSigil.setOpacity(U?.84:.48),this.fpLeftFocusSigil.setCharge(U?K*.9:.35),this.fpLeftFocusSigil.mesh.scale.setScalar(U?.72+K*.88:.68),this.fpLeftFocusSigil.update(-e*(1.1+K*2)))}else{this.castSigil.mesh.visible=!0;const K=this.pos.clone().addScaledVector(h,2.5).addScaledVector(u,this.isChargingBeam||this.isChargingDismantle?0:.9);if(this.castSigil.mesh.position.copy(K),this.castSigil.mesh.lookAt(le),!this.isChargingBeam&&!this.isChargingDismantle&&this.boltFireTimer<=0){const U=this.castSigil.getOpacity();this.castSigil.setOpacity(Math.max(0,U-e*4.5))}}const _e=this.vel.length();_e>44&&Math.random()<Math.min(.85,(_e-38)*.015)&&this.sonicBooms.spawnWindStreak(this.pos,this.vel),this.audio.updateWind(_e)}computeAimPoint(e,t,i){const n=new x(0,0,-1).applyQuaternion(e.quaternion).normalize(),s=t.clone().sub(e.position),a=s.length();if(a>3&&a<380&&n.dot(s.clone().divideScalar(a))>(i?.955:.99))return t.clone();const r=this.world.raycast(e.position,n,380);return r?r.point:e.position.clone().addScaledVector(n,240)}processAutoDefenseAndDamage(e,t){const i=t.autoDefense&&this.launchTimer<=0&&(this.mana>=3||t.infiniteMana);for(let n=this.projectiles.bolts.length-1;n>=0;n--){const s=this.projectiles.bolts[n];if(!s.active||s.team!=="boss"||s.dispersed)continue;const a=s.pos.clone().addScaledVector(s.vel,e);if(!s.piercesDefense){i&&this.hexShields.planDefenseForThreat(this.pos,s.id,s.pos,s.vel,"player",7792383);const u=s.style==="curved_arc"?"heavy":"bolt",d=this.hexShields.interceptBolt(s.pos,a,s.radius,"player",u);if(d){this.projectiles.absorbBoltOnShield(s,d.point,d.normal),this.audio.playHexDeflect(!1),this.autoDeflectCount++,this.energyStripFlash=1,t.infiniteMana||(this.mana=Math.max(0,this.mana-1.8)),this.hooks.onCameraShake(.08);continue}}const r=a.clone().sub(s.pos),l=r.lengthSq();let c=s.pos;if(l>1e-6){const u=z.clamp(this.pos.clone().sub(s.pos).dot(r)/l,0,1);c=s.pos.clone().addScaledVector(r,u)}if(this.pos.distanceTo(c)<this.radius+s.radius+(s.heavyOrb?2.4:.45)){const u=s.vel.clone().normalize();if(s.heavyOrb){const d=u.clone().negate();this.hexShields.spawnCluster(this.pos.clone().addScaledVector(d,3.6),d,{team:"player",scale:4.2,duration:.45,shatter:!0,sparkCount:24}),this.sonicBooms.spawnClashStarburst(this.pos,this.pos.clone().addScaledVector(d,20),9.5),this.audio.playShieldBreak(),this.explosions.spawn(this.pos,13.5,1.05),this.audio.playExplosion(2),this.hooks.onImpactFrame("halftone",.17,this.pos),this.hooks.onHitstop(.145);const f=u.clone().multiplyScalar(s.knockbackForce);f.y=Math.min(f.y,-38),this.launchPlayer(s.damage,f,1.55,!0,t,!0)}else{this.explosions.spawn(c,3.6,.48),this.audio.playExplosion(.95),this.hooks.onImpactFrame("silhouette",.125,c),this.hooks.onHitstop(.105);const d=u.clone().multiplyScalar(Math.max(125,s.knockbackForce));d.y+=10,this.launchPlayer(s.damage,d,.95,!1,t,!0)}this.projectiles.removeBoltAt(n)}}for(const n of this.projectiles.beams){if(!n.active||n.team!=="boss"||n.inClash)continue;i&&this.hexShields.planDefenseForBeam(this.pos,n.origin,n.dir,n.fullLength,n.radius,n.massive,"player",7792895);const s=this.hexShields.interceptBeam(n.origin,n.dir,n.fullLength,"player");if(s){this.projectiles.truncateBeamAtShield(n,s.distance,s.point),t.infiniteMana||(this.mana=Math.max(0,this.mana-(n.massive?44:24)*e)),this.beamShieldTick<=0&&(this.hexShields.pulseBarrierHit(s.barrierIndex,s.point,s.normal,"beam"),this.audio.playHexDeflect(!1),this.autoDeflectCount++,this.energyStripFlash=1,this.hooks.onCameraShake(n.massive?.38:.2),this.beamShieldTick=.13),this.vel.addScaledVector(n.dir,(n.massive?26:14)*e);const u=!t.infiniteMana&&this.mana<=1,d=n.massive&&n.shieldBlockAge>.28&&!(t.infiniteMana&&t.godMode);if(u||d)this.hexShields.shatterBarrierAt(s.barrierIndex),this.audio.playShieldBreak(),n.blockedByShield=!1,n.length=n.fullLength;else continue}const a=this.pos.clone().sub(n.origin),r=z.clamp(a.dot(n.dir),0,n.length),c=n.origin.clone().addScaledVector(n.dir,r).distanceTo(this.pos),h=n.radius*1.15+this.radius;if(c<h){n.hasTriggeredImpact||(n.hasTriggeredImpact=!0,this.audio.playShieldBreak(),this.hexShields.spawnCluster(this.pos.clone().addScaledVector(n.dir,-4.4),n.dir.clone().negate(),{team:"player",scale:4.8,duration:.45,shatter:!0,sparkCount:22}),this.explosions.spawn(this.pos,n.massive?12.5:8.5,.95,"energy_clash"),this.audio.playExplosion(1.9),this.hooks.onImpactFrame("halftone",.175,this.pos),this.hooks.onHitstop(.15));const u=n.dir.clone().multiplyScalar(n.knockbackForce);u.y=Math.min(u.y+2,-16),this.launchPlayer(n.damagePerSecond*.42,u,n.massive?1.55:1.15,!0,t,!0)}}}launchPlayer(e,t,i,n,s,a=!1){if(this.hurtInvuln>0)return;s.godMode||(this.hp=Math.max(0,this.hp-e)),this.hurtInvuln=n?.65:.35,this.launchTimer=Math.max(this.launchTimer,i),this.launchElapsed=0,this.launchHeavy=n,this.launchOriginPos.copy(this.pos),this.slamCooldown=0,this.wasWallSlammed=!1,this.isChargingBeam=!1,this.beamCharge=0,a?(this.vel.set(0,0,0),this.pendingLaunchVel=t.clone()):(this.vel.copy(t),this.pendingLaunchVel=null),this.tumbleSpin.set((Math.random()-.5)*16+8,(Math.random()-.5)*14,(Math.random()-.5)*16+7),this.ragdollBlend<.25&&this.ragdollQuat.setFromEuler(new bt(this.pitch,this.yaw,0,"YXZ"));const r=t.clone().normalize(),l=this.getCameraForward(),c=this.getCameraRight(),h=-r.dot(l),u=r.dot(c),d=n?6.8:4.6,f=(Math.abs(h)>.25?Math.sign(h):1)*d*(.72+Math.random()*.38),m=(Math.abs(u)>.2?-Math.sign(u):Math.random()<.5?1:-1)*d*(.62+Math.random()*.42),v=(Math.random()-.5)*d*.55;this.ragdollAngVel.set(f,v,m),this.ragdollBlend=1,this.hooks.onCameraShake(n?1.75:.85),this.hooks.onChroma(n?1.65:.85),this.hooks.onFlash(n?.36:.16)}checkPerfectDodgeThreat(){for(const e of this.projectiles.bolts){if(!e.active||e.team!=="boss"||e.dispersed)continue;const t=e.heavyOrb?20:12;if(e.pos.distanceTo(this.pos)<=t)return!0}for(const e of this.projectiles.beams){if(!e.active||e.team!=="boss"||e.inClash)continue;const t=this.pos.clone().sub(e.origin),i=z.clamp(t.dot(e.dir),0,e.length);if(e.origin.clone().addScaledVector(e.dir,i).distanceTo(this.pos)<=e.radius+8)return!0}return!1}onBeamClashOutcome(e,t,i,n){const s=this.pos.clone().sub(i);if(s.lengthSq()<.01&&s.set(0,0,1),s.normalize(),e==="player_win")this.mana=Math.min(this.maxMana,this.mana+25),this.energyStripFlash=1,this.vel.copy(s).multiplyScalar(28),this.hurtInvuln=Math.max(this.hurtInvuln,.5);else if(e==="boss_win"){const a=s.clone().negate();this.hexShields.spawnCluster(this.pos.clone().addScaledVector(a,3.6),a,{team:"player",scale:4.8,duration:.45,shatter:!0,sparkCount:24}),this.audio.playShieldBreak(),this.explosions.spawn(this.pos,13,1.05,"energy_clash"),this.hooks.onImpactFrame("halftone",.175,this.pos),this.hooks.onHitstop(.145);const r=s.multiplyScalar(175);r.y=Math.min(r.y,-18),this.launchPlayer(24,r,1.45,!0,n,!0)}else this.explosions.spawn(t,10.5,.92,"energy_clash"),this.vel.copy(s).multiplyScalar(58).add(new x(0,10,0)),this.hooks.onCameraShake(1.1),this.hooks.onFlash(.28)}}class lv{pos=new x(0,34,-52);vel=new x;radius=3.2;hp=2400;maxHp=2400;phase=1;stateLabel="ARCANE SOVEREIGN";isTelegraphingBigAttack=!1;targetPos=new x(0,34,-52);smoothTarget=new x(0,34,-52);repositionTimer=3.2;elapsedTime=0;attackMode="idle";attackTimer=.85;subTimer=0;shotsRemaining=0;lastAttack="idle";queuedSignatureAttack=null;beamAimPoint=new x;beamIsCyan=!1;hurtFlash=0;shieldCooldown=0;beamDamageTick=0;cageNodes=[];cagePhase="inactive";cageTimer=0;cageTelegraphDur=.85;cageFadeDur=.52;cageCenter=new x;cageBaseAngle=0;skySigilMain;skySigilInner;skySigilCore;skySlots=[];skyPhase="inactive";skyTimer=0;skyDropTimer=0;skyDropsRemaining=0;skyAscendDur=.88;skyFadeDur=.85;skySigilCenter=new x;skySlantDir=new ge(1,0);launchTimer=0;staggerMeter=0;hasSlammedThisLaunch=!1;tumbleSpin=new x;pendingLaunchVel=null;lookMatrix=new qe;targetQuat=new gt;upVec=new x(0,1,0);group;bodyMesh;bodyMat;phase2CrackMesh;phase2CrackMat;phase2Halo;phase2HaloMat;phase3Halo;phase3HaloMat;phase3Wings;mainSigil;outerSigil;trail;telegraphLine;telegraphMat;funnels=[];world;destruction;audio;hexShields;explosions;projectiles;hooks;vantagePoints=[new x(0,36,-54),new x(-54,34,-34),new x(56,42,-48),new x(0,50,-86),new x(-68,32,14),new x(70,36,12),new x(0,40,-18)];constructor(e,t,i,n,s,a,r,l){this.world=t,this.destruction=i,this.audio=n,this.hexShields=s,this.explosions=a,this.projectiles=r,this.hooks=l,this.group=new ht;const c=new wt(4.4,4.4,4.4);this.bodyMat=new zt({color:1973542,emissive:2757640,roughness:.42,metalness:.32}),this.bodyMesh=new ee(c,this.bodyMat),this.bodyMesh.castShadow=!0,this.group.add(this.bodyMesh);const h=new Ad(new wt(4.52,4.52,4.52));this.phase2CrackMat=new $i({color:16752690,transparent:!0,opacity:.92,blending:Ue}),this.phase2CrackMesh=new cd(h,this.phase2CrackMat),this.phase2CrackMesh.visible=!1,this.bodyMesh.add(this.phase2CrackMesh),this.phase2HaloMat=new Ye({color:16755256,transparent:!0,opacity:.78,blending:Ue,depthWrite:!1}),this.phase2Halo=new ee(new tn(4.95,.13,8,40),this.phase2HaloMat),this.phase2Halo.rotation.x=Math.PI*.38,this.phase2Halo.visible=!1,this.group.add(this.phase2Halo),this.phase3HaloMat=new Ye({color:16723044,transparent:!0,opacity:.86,blending:Ue,depthWrite:!1}),this.phase3Halo=new ee(new tn(6.45,.16,8,48),this.phase3HaloMat),this.phase3Halo.rotation.x=-Math.PI*.28,this.phase3Halo.visible=!1,this.group.add(this.phase3Halo),this.phase3Wings=new ht;const u=new qn(1,0),d=new Ye({color:16726904,transparent:!0,opacity:.85,blending:Ue,depthWrite:!1}),f=[[-4.6,2.2,-1.6,.55],[4.6,2.2,-1.6,-.55],[-4.2,-2,-1.8,1.05],[4.2,-2,-1.8,-1.05]];for(const[M,y,S,E]of f){const w=new ee(u,d);w.position.set(M,y,S),w.scale.set(.55,3.6,.28),w.rotation.z=E,this.phase3Wings.add(w)}this.phase3Wings.visible=!1,this.group.add(this.phase3Wings),this.group.position.copy(this.pos),e.add(this.group),this.mainSigil=new Xt("gold",5.8),e.add(this.mainSigil.mesh),this.outerSigil=new Xt("crimson",9.6),this.outerSigil.setOpacity(.32),e.add(this.outerSigil.mesh),this.trail=new Ir(e,{maxPoints:34,width:.62,maxAge:.65,color:16751421,minSpacing:.85});const m=new dt().setFromPoints([new x,new x(0,0,-1)]);this.telegraphMat=new $i({color:16755251,transparent:!0,opacity:.85}),this.telegraphLine=new Pn(m,this.telegraphMat),this.telegraphLine.visible=!1,e.add(this.telegraphLine);const v=new qn(1,0);for(let M=0;M<6;M++){const y=M%2===0?"blue_beam":"pink_orb",S=y==="pink_orb",E=new zt({color:S?16743400:5691647,emissive:S?14235903:1476863,emissiveIntensity:1.85,roughness:.18}),w=new ee(v,E);e.add(w);const C=new Xt(S?"violet":"cyan",S?2.8:3.5);C.setOpacity(1),C.setCharge(.65),e.add(C.mesh);const R=new dt().setFromPoints([new x,new x]),b=new $i({color:S?16731816:16739115,transparent:!0,opacity:.72}),_=new Pn(R,b);e.add(_),this.funnels.push({mesh:w,sigil:C,tether:_,kind:y,angle:M/6*Math.PI*2,orbitRadius:11+M%3*3.8,heightOffset:(M%2===0?1:-1)*(3.2+M%3*1.1),fireTimer:.9+M*.42,beamCooldown:2.2+M*.7,active:M<4})}for(let M=0;M<6;M++){const y=new Xt("crimson",3.4);y.setOpacity(0),y.mesh.visible=!1,e.add(y.mesh);const S=new dt().setFromPoints([new x,new x(0,0,-1)]),E=new $i({color:16734754,transparent:!0,opacity:.9}),w=new Pn(S,E);w.visible=!1,e.add(w),this.cageNodes.push({sigil:y,line:w,lineMat:E,origin:new x,dir:new x(0,0,-1)})}this.skySigilMain=new Xt("crimson",34),this.skySigilMain.mesh.rotation.x=Math.PI/2,this.skySigilMain.setOpacity(0),this.skySigilMain.mesh.visible=!1,e.add(this.skySigilMain.mesh),this.skySigilInner=new Xt("violet",22),this.skySigilInner.mesh.rotation.x=Math.PI/2,this.skySigilInner.setOpacity(0),this.skySigilInner.mesh.visible=!1,e.add(this.skySigilInner.mesh),this.skySigilCore=new Xt("gold",12.5),this.skySigilCore.mesh.rotation.x=Math.PI/2,this.skySigilCore.setOpacity(0),this.skySigilCore.mesh.visible=!1,e.add(this.skySigilCore.mesh);const g=new sn(2.8,4.6,30);g.rotateX(-Math.PI/2);const p=new sn(2.2,3.2,28);for(let M=0;M<7;M++){const y=new Xt("gold",4.6);y.setOpacity(0),y.mesh.visible=!1,e.add(y.mesh);const S=new Ye({color:16762954,transparent:!0,opacity:0,side:Fe,blending:Ue,depthWrite:!1}),E=new ee(p,S);E.visible=!1,E.renderOrder=9,e.add(E);const w=new Ye({color:16729626,transparent:!0,opacity:0,side:Fe,blending:Ue,depthWrite:!1}),C=new ee(g,w);C.visible=!1,C.renderOrder=8,e.add(C);const R=new dt().setFromPoints([new x,new x(0,50,0)]),b=new $i({color:16755256,transparent:!0,opacity:0}),_=new Pn(R,b);_.visible=!1,e.add(_),this.skySlots.push({portalSigil:y,airRing:E,airRingMat:S,groundRing:C,groundRingMat:w,beam:_,beamMat:b,spawnPos:new x,interceptPt:new x,impactPt:new x,dir:new x(0,-1,0),age:0,telegraphDur:.34,totalDur:1.05,fired:!1,isGrand:!1,active:!1})}}reset(){this.pos.set(0,36,-54),this.vel.set(0,0,0),this.targetPos.copy(this.pos),this.smoothTarget.copy(this.pos),this.elapsedTime=0,this.hp=this.maxHp,this.phase=1,this.stateLabel="ARCANE SOVEREIGN",this.attackMode="idle",this.lastAttack="idle",this.queuedSignatureAttack=null,this.attackTimer=.75,this.subTimer=0,this.shotsRemaining=0,this.clearSpecialVfx(),this.repositionTimer=3.2,this.isTelegraphingBigAttack=!1,this.hurtFlash=0,this.shieldCooldown=0,this.launchTimer=0,this.staggerMeter=0,this.hasSlammedThisLaunch=!1,this.pendingLaunchVel=null,this.telegraphLine.visible=!1,this.outerSigil.setOpacity(.28),this.outerSigil.setCharge(.35),this.mainSigil.setPalette("gold"),this.mainSigil.setCharge(.25),this.mainSigil.mesh.scale.setScalar(1),this.phase2CrackMesh.visible=!1,this.phase2CrackMat.color.setHex(16752690),this.phase2Halo.visible=!1,this.phase2HaloMat.color.setHex(16755256),this.phase3Halo.visible=!1,this.phase3Wings.visible=!1,this.trail.clear(),this.group.visible=!0,this.mainSigil.setOpacity(1),this.mainSigil.mesh.visible=!0;for(let e=0;e<this.funnels.length;e++){const t=this.funnels[e],i=e<4;t.active=i,t.angle=e/4*Math.PI*2,t.fireTimer=.85+e*.45,t.beamCooldown=1.9+e*.75;const n=new x(this.pos.x+Math.cos(t.angle)*t.orbitRadius,this.pos.y+t.heightOffset,this.pos.z+Math.sin(t.angle)*t.orbitRadius);t.mesh.position.copy(n),t.sigil.mesh.position.copy(n),t.mesh.visible=i,t.sigil.mesh.visible=i,t.tether.visible=i}this.syncIdleVisuals(.016,new x(0,6.5,48))}syncIdleVisuals(e,t){if(this.hp<=0)return;this.elapsedTime+=e,this.group.position.copy(this.pos),this.group.lookAt(t),this.bodyMesh.rotation.z+=e*.45;const i=t.clone().sub(this.pos).normalize();this.mainSigil.update(e),this.mainSigil.mesh.position.copy(this.pos).addScaledVector(i,3.3),this.mainSigil.mesh.lookAt(t),this.outerSigil.update(e),this.outerSigil.mesh.position.copy(this.pos).addScaledVector(i,2.2),this.outerSigil.mesh.lookAt(t);for(const n of this.funnels){if(!n.active)continue;n.angle+=e*.85;const s=new x(this.pos.x+Math.cos(n.angle)*n.orbitRadius,this.pos.y+n.heightOffset+Math.sin(n.angle*2)*1.8,this.pos.z+Math.sin(n.angle)*n.orbitRadius);n.mesh.position.lerp(s,1-Math.exp(-7*e)),n.sigil.update(e),n.sigil.mesh.position.copy(n.mesh.position),n.sigil.mesh.lookAt(t);const a=n.tether.geometry.attributes.position;a.setXYZ(0,this.pos.x,this.pos.y,this.pos.z),a.setXYZ(1,n.mesh.position.x,n.mesh.position.y,n.mesh.position.z),a.needsUpdate=!0}}isDefeated(){return this.hp<=0}releaseQueuedLaunch(){this.pendingLaunchVel&&(this.vel.copy(this.pendingLaunchVel),this.pendingLaunchVel=null)}update(e,t,i,n,s){if(this.hp<=0){this.group.visible=!1,this.mainSigil.setOpacity(0),this.outerSigil.setOpacity(0),this.telegraphLine.visible=!1,this.clearSpecialVfx();for(const l of this.funnels)l.mesh.visible=!1,l.sigil.mesh.visible=!1,l.tether.visible=!1;return}if(this.elapsedTime+=e,this.hurtFlash=Math.max(0,this.hurtFlash-e),this.shieldCooldown=Math.max(0,this.shieldCooldown-e),this.beamDamageTick=Math.max(0,this.beamDamageTick-e),this.staggerMeter=Math.max(0,this.staggerMeter-8*e),this.processIncomingHits(e,i),this.hp<=0)return;this.updateSpecialVfx(e);const a=this.hp/this.maxHp;if(this.phase===1&&a<=.65?this.enterPhase(2):this.phase===2&&a<=.32&&this.enterPhase(3),this.projectiles.isBeamClashActive())this.vel.multiplyScalar(Math.exp(-8.5*e)),this.telegraphLine.visible=!1,this.isTelegraphingBigAttack=!1,this.stateLabel="BEAM CLASH!";else if(this.launchTimer>0){this.launchTimer=Math.max(0,this.launchTimer-e),this.stateLabel="STAGGERED / LAUNCHED!",this.telegraphLine.visible=!1,this.isTelegraphingBigAttack=!1,this.vel.y-=32*e,this.vel.multiplyScalar(Math.exp(-.34*e));const l=this.vel.clone();this.pos.addScaledVector(this.vel,e);const c=new x;if(this.world.resolveSphereCollision(this.pos,this.vel,this.radius,c)){const d=-l.dot(c);if(d>18&&!this.hasSlammedThisLaunch){this.hasSlammedThisLaunch=!0;const f=this.pos.clone().addScaledVector(c,-this.radius*.7),m=z.clamp(d*.14,6.5,11.5),v=this.world.damageBreakableNear(f,5.5,130);for(const g of v)this.destruction.shatterPillar(g.center,g.size),this.explosions.spawn(g.center,9.2,.8);this.destruction.spawnCrater(f,c,m),this.explosions.spawn(f,9.5,.85),this.audio.playExplosion(1.65),this.hooks.onCameraShake(1.65),this.hooks.onImpactFrame("halftone",.11,f),this.hooks.onHitstop(.07),this.vel.copy(l.reflect(c).multiplyScalar(.36))}}const u=this.world.sampleGroundSurfaceHeight(this.pos,8.5);u!==null&&this.vel.length()>16&&this.destruction.spawnSkimDebris(this.pos,this.vel,1.75,u.y),this.bodyMesh.rotation.x+=this.tumbleSpin.x*e,this.bodyMesh.rotation.y+=this.tumbleSpin.y*e,this.bodyMesh.rotation.z+=this.tumbleSpin.z*e}else if(s.bossActive){if(this.repositionTimer-=e,this.repositionTimer<=0&&this.attackMode!=="beam_charge"&&this.attackMode!=="heavy_orb_charge"&&this.attackMode!=="skyfall_meteor_rain"){const M=this.vantagePoints[Math.floor(Math.random()*this.vantagePoints.length)];this.targetPos.copy(M),this.phase===3&&(this.targetPos.y+=7),this.repositionTimer=this.phase===3?3.5:4.8}const l=Math.cos(this.elapsedTime*.85)*3.6,c=Math.sin(this.elapsedTime*1.45)*2.2,h=new x(this.targetPos.x+l,this.targetPos.y+c,this.targetPos.z),u=this.phase===1?.9:this.phase===2?1.16:1.36,d=this.phase===1?.94:this.phase===2?1.14:1.32;this.smoothTarget.lerp(h,1-Math.exp(-2.8*d*e));const f=(s.bossDifficulty==="hyper"?1.42:s.bossDifficulty==="zen"?.68:1)*u,m=(s.bossDifficulty==="hyper"?1.24:s.bossDifficulty==="zen"?.82:1)*d,v=this.smoothTarget.clone().sub(this.pos).multiplyScalar(2.35*m),g=(this.phase===3?44:this.phase===2?38:32)*m;v.length()>g&&v.setLength(g);const p=1-Math.exp(-5.5*e);this.vel.lerp(v,p),this.pos.addScaledVector(this.vel,e),this.world.resolveSphereCollision(this.pos,this.vel,this.radius),this.updateAttacks(e*f,i,n),this.updateFunnels(e*f,i,n)}else this.telegraphLine.visible=!1,this.isTelegraphingBigAttack=!1,this.stateLabel="STANDBY (SANDBOX)";if(this.group.position.copy(this.pos),this.launchTimer<=0){this.lookMatrix.lookAt(i,this.pos,this.upVec),this.targetQuat.setFromRotationMatrix(this.lookMatrix),this.group.quaternion.slerp(this.targetQuat,1-Math.exp(-8.5*e));const l=1-Math.exp(-7.5*e);this.bodyMesh.rotation.x=z.lerp(this.bodyMesh.rotation.x,0,l),this.bodyMesh.rotation.y=z.lerp(this.bodyMesh.rotation.y,0,l),this.bodyMesh.rotation.z+=e*(.45+this.phase*.28)}if(this.bodyMat.emissive.setHex(this.hurtFlash>0?16759671:this.phase===3?6035464:this.phase===2?4332809:2757640),this.phase2Halo.visible){this.phase2Halo.rotation.z-=e*(this.phase===3?2.4:1.35),this.phase2Halo.rotation.y+=e*.7;const l=1+Math.sin(this.elapsedTime*6.5)*.04;this.phase2Halo.scale.setScalar(l)}if(this.phase3Halo.visible){this.phase3Halo.rotation.z+=e*2.1,this.phase3Halo.rotation.x=-Math.PI*.28+Math.sin(this.elapsedTime*2.4)*.22;const l=1+Math.sin(this.elapsedTime*9)*.06;this.phase3Halo.scale.setScalar(l)}if(this.phase3Wings.visible){const l=1+Math.sin(this.elapsedTime*7.5)*.09;this.phase3Wings.scale.set(l,1+Math.cos(this.elapsedTime*5.2)*.06,1),this.phase3Wings.rotation.z=Math.sin(this.elapsedTime*3.1)*.14}const r=i.clone().sub(this.pos).normalize();this.mainSigil.update(e),this.mainSigil.mesh.position.copy(this.pos).addScaledVector(r,3.3),this.mainSigil.mesh.lookAt(i),this.outerSigil.update(e),this.outerSigil.mesh.position.copy(this.pos).addScaledVector(r,2.2),this.outerSigil.mesh.lookAt(i),this.trail.addPoint(this.pos),this.trail.update(e,t)}enterPhase(e){if(this.phase=e,this.attackMode="idle",this.attackTimer=.75,this.telegraphLine.visible=!1,this.isTelegraphingBigAttack=!1,this.explosions.spawn(this.pos,e===3?11.5:8,.9,"energy_clash"),this.audio.playExplosion(1.45),this.hooks.onImpactFrame("halftone",.11,this.pos),this.hooks.onHitstop(.085),this.hooks.onCameraShake(1.45),this.hooks.onFlash(.42),e===2){this.stateLabel="SIX-CIRCLE FUNNEL STORM",this.hooks.onEpicNotice("PHASE II · FUNNEL STORM","gold"),this.phase2CrackMesh.visible=!0,this.phase2CrackMat.color.setHex(16753720),this.phase2Halo.visible=!0,this.phase2HaloMat.color.setHex(16755256),this.queuedSignatureAttack="cross_laser_cage";for(let t=0;t<this.funnels.length;t++){const i=this.funnels[t];i.active=!0,i.angle=t/this.funnels.length*Math.PI*2,i.mesh.visible=!0,i.sigil.mesh.visible=!0,i.tether.visible=!0}this.outerSigil.setOpacity(.58)}else this.stateLabel="CATACLYSM OVERDRIVE",this.hooks.onEpicNotice("PHASE III · CATACLYSM OVERDRIVE","crimson"),this.phase2CrackMesh.visible=!0,this.phase2CrackMat.color.setHex(16723048),this.phase2Halo.visible=!0,this.phase2HaloMat.color.setHex(16732728),this.phase3Halo.visible=!0,this.phase3Wings.visible=!0,this.queuedSignatureAttack="skyfall_meteor_rain",this.mainSigil.setPalette("crimson"),this.outerSigil.setOpacity(.92),this.outerSigil.setCharge(.9)}updateAttacks(e,t,i){const n=t.clone().sub(this.pos),s=Math.max(1,n.length());if(this.attackMode==="idle"){this.isTelegraphingBigAttack=!1,this.telegraphLine.visible=!1,this.mainSigil.setCharge(.25);const a=1-Math.exp(-7*e);if(this.mainSigil.mesh.scale.lerp(new x(1,1,1),a),this.attackTimer-=e,this.attackTimer<=0){let r;if(this.queuedSignatureAttack)r=this.queuedSignatureAttack,this.queuedSignatureAttack=null;else{const l=["barrage","curved_homing_volley","funnel_beam_salvo","beam_charge","heavy_orb_charge"];this.phase>=2&&l.push("cross_laser_cage","cross_laser_cage"),this.phase===3&&l.push("skyfall_meteor_rain","skyfall_meteor_rain");const c=l.filter(h=>h!==this.lastAttack);r=c[Math.floor(Math.random()*c.length)]}this.lastAttack=r,r==="barrage"?this.startBarrage(this.phase===1?14:this.phase===2?18:22):r==="curved_homing_volley"?this.startCurvedHomingVolley(this.phase===1?8:this.phase===2?11:14):r==="funnel_beam_salvo"?this.startFunnelBeamSalvo(this.phase===1?4:this.phase===2?6:8):r==="beam_charge"?this.startBeamCharge(this.phase===3):r==="cross_laser_cage"?this.startCrossLaserCage(t):r==="skyfall_meteor_rain"?this.startSkyfallMeteorRain(t):this.startHeavyOrbCharge()}return}if(this.attackMode==="cross_laser_cage"){this.isTelegraphingBigAttack=!0,this.mainSigil.setCharge(.88),this.cageTimer-=e;const a=z.clamp(1-this.cageTimer/this.cageTelegraphDur,0,1);a<.28&&this.cageCenter.lerp(t,1-Math.exp(-5*e));const r=Math.sin(this.elapsedTime*(a>.68?55:24))>-.35;for(let l=0;l<this.cageNodes.length;l++){const c=this.cageNodes[l],h=this.cageBaseAngle+l/6*Math.PI*2,u=l%2===0?5.6:-3.4,d=22.5;c.origin.set(this.cageCenter.x+Math.cos(h)*d,Math.max(4.5,this.cageCenter.y+u),this.cageCenter.z+Math.sin(h)*d);const f=h+(l%2===0?.14:-.14),m=new x(-Math.sin(f)*2.2,l%2===0?-.9:1.1,Math.cos(f)*2.2),v=this.cageCenter.clone().add(m);c.dir.copy(v).sub(c.origin).normalize(),c.sigil.mesh.visible=!0,c.sigil.mesh.position.copy(c.origin),c.sigil.mesh.lookAt(v);const g=.42+z.clamp(a*2.4,0,.58)+a*.28;c.sigil.mesh.scale.setScalar(g),c.sigil.setOpacity(Math.min(1,a*3)*.96),c.sigil.setCharge(.35+a*.65),c.sigil.update(e),c.line.visible=r;const p=c.origin.clone().addScaledVector(c.dir,66),M=c.line.geometry.attributes.position;M.setXYZ(0,c.origin.x,c.origin.y,c.origin.z),M.setXYZ(1,p.x,p.y,p.z),M.needsUpdate=!0,c.lineMat.color.setHex(a>.68?16720404:16755251),c.lineMat.opacity=.45+a*.55}if(this.cageTimer<=0){for(const l of this.cageNodes)l.line.visible=!1,this.projectiles.spawnBeam({team:"boss",origin:l.origin.clone(),direction:l.dir.clone(),maxLength:220,radius:1.55,duration:.62,damagePerSecond:44,knockbackForce:155,massive:!1,colorCore:16777215,colorOuter:16725540});this.hooks.onCameraShake(1.35),this.hooks.onFlash(.24),this.cagePhase="fade",this.cageTimer=this.cageFadeDur,this.isTelegraphingBigAttack=!1,this.attackMode="idle",this.attackTimer=this.phase===3?1.05:1.35}return}if(this.attackMode==="skyfall_meteor_rain"){this.isTelegraphingBigAttack=!0,this.mainSigil.setCharge(.95);const a=z.clamp(t.x,-380,380),r=z.clamp(t.z,-380,380),l=Math.max(76,t.y+46),c=1-Math.exp(-(this.skyPhase==="ascend"?5.2:3.6)*e),h=1-Math.exp(-7.5*e);if(this.skySigilCenter.x=z.lerp(this.skySigilCenter.x,a,c),this.skySigilCenter.z=z.lerp(this.skySigilCenter.z,r,c),this.skySigilCenter.y=Math.max(t.y+36,z.lerp(this.skySigilCenter.y,l,h)),this.targetPos.set(z.clamp(this.skySigilCenter.x-this.skySlantDir.x*26,-380,380),Math.min(265,Math.max(66,t.y+28)),z.clamp(this.skySigilCenter.z-this.skySlantDir.y*26,-380,380)),this.skyPhase==="ascend"){this.skyTimer-=e;const u=z.clamp(1-this.skyTimer/this.skyAscendDur,0,1),d=.14+Math.pow(u,.7)*.86,f=Math.min(1,u*1.9);this.syncSkySigilTransforms(d,f,.45+u*.55,e*1.5),this.skyTimer<=0&&(this.skyPhase="rain",this.skyDropTimer=.04)}else if(this.skyPhase==="rain"){const u=1+Math.sin(this.elapsedTime*11)*.03;if(this.syncSkySigilTransforms(u,1,1,e*2.1),this.skyDropTimer-=e,this.skyDropTimer<=0&&this.skyDropsRemaining>0){const d=this.skyDropsRemaining===1,f=d||this.skyDropsRemaining===7||this.skyDropsRemaining===4;this.scheduleSkyfallMeteor(t,i,f,d),this.skyDropsRemaining--,this.skyDropTimer=this.skyDropsRemaining===1?.52:.34}this.skyDropsRemaining<=0&&(this.skyPhase="fade",this.skyTimer=this.skyFadeDur,this.isTelegraphingBigAttack=!1,this.attackMode="idle",this.attackTimer=1.35)}return}if(this.attackMode==="barrage"){if(this.subTimer-=e,this.mainSigil.setCharge(.58),this.subTimer<=0&&this.shotsRemaining>0){const a=Math.min(.55,s/100),r=t.clone().addScaledVector(i,a*.42),l=new x((Math.random()-.5)*8.5,(Math.random()-.5)*6.5,(Math.random()-.5)*3),c=this.pos.clone().add(l),h=Math.random()<.25,u=h?24:12,d=h?16:8.8,f=new x((Math.random()-.5)*u,(Math.random()-.5)*d,(Math.random()-.5)*4),m=r.add(f).sub(c).normalize();this.projectiles.spawnBolt({team:"boss",style:"fireball",origin:c,direction:m,speed:this.phase===3?132:114,damage:9,knockbackForce:118,radius:.85,homingStrength:.38,explosiveScale:1.9,withTrail:!0}),this.audio.playMagicBolt(!0),this.shotsRemaining--,this.subTimer=this.phase===3?.08:.11}this.shotsRemaining<=0&&(this.attackMode="idle",this.attackTimer=this.phase===3?.85:1.15);return}if(this.attackMode==="curved_homing_volley"){if(this.subTimer-=e,this.mainSigil.setCharge(.75),this.subTimer<=0&&this.shotsRemaining>0){const a=this.shotsRemaining/8*Math.PI*2+this.elapsedTime,r=n.clone().normalize(),l=Math.abs(r.y)>.9?new x(1,0,0):new x(0,1,0),c=new x().crossVectors(r,l).normalize(),h=new x().crossVectors(c,r).normalize(),u=c.clone().multiplyScalar(Math.cos(a)).addScaledVector(h,Math.sin(a)*.85+.25).normalize(),d=r.clone().multiplyScalar(.42).addScaledVector(u,.9).normalize(),f=this.pos.clone().addScaledVector(u,4.8);this.projectiles.spawnBolt({team:"boss",style:"curved_arc",origin:f,direction:d,speed:this.phase===3?102:88,damage:11,knockbackForce:92,radius:.88,homingStrength:3.4,curveAxis:u,curveStrength:24,explosiveScale:2.2,withTrail:!0,colorCore:16775388,colorGlow:16748068}),this.audio.playMagicBolt(!0),this.shotsRemaining--,this.subTimer=this.phase===3?.095:.13}this.shotsRemaining<=0&&(this.attackMode="idle",this.attackTimer=this.phase===3?.9:1.2);return}if(this.attackMode==="funnel_beam_salvo"){if(this.subTimer-=e,this.mainSigil.setCharge(.72),this.subTimer<=0&&this.shotsRemaining>0){const a=this.funnels.filter(l=>l.active),r=a[this.shotsRemaining%a.length];if(r){const l=t.clone().addScaledVector(i,.24),c=new x((Math.random()-.5)*7,(Math.random()-.5)*4.5,(Math.random()-.5)*4),h=l.add(c).sub(r.mesh.position).normalize();r.kind==="blue_beam"?this.projectiles.spawnBeam({team:"boss",origin:r.mesh.position.clone(),direction:h,maxLength:320,radius:1.45,duration:.44,damagePerSecond:32,knockbackForce:135,massive:!1,colorCore:16777215,colorOuter:1878271}):(this.projectiles.spawnBolt({team:"boss",style:"pink_orb",origin:r.mesh.position.clone(),direction:h,speed:96,damage:10,knockbackForce:85,radius:.92,homingStrength:1.5,explosiveScale:2,withTrail:!0,colorCore:16773375,colorGlow:16729800}),this.audio.playMagicBolt(!0))}this.shotsRemaining--,this.subTimer=this.phase===3?.16:.22}this.shotsRemaining<=0&&(this.attackMode="idle",this.attackTimer=this.phase===3?.9:1.2);return}if(this.attackMode==="heavy_orb_charge"||this.attackMode==="beam_charge"){const a=this.attackMode==="heavy_orb_charge",r=this.phase===3||a,l=a?1.15:r?1.25:.98;this.attackTimer-=e;const c=z.clamp(1-this.attackTimer/l,0,1);this.isTelegraphingBigAttack=!0,this.mainSigil.setCharge(c),this.mainSigil.mesh.scale.setScalar(1+c*(a?1.25:1.45)),c<.76&&this.beamAimPoint.lerp(t,1-Math.exp(-9*e));const h=this.pos.clone().addScaledVector(this.beamAimPoint.clone().sub(this.pos).normalize(),3.6);this.telegraphLine.visible=!0;const u=this.telegraphLine.geometry.attributes.position;u.setXYZ(0,h.x,h.y,h.z);const d=h.clone().addScaledVector(this.beamAimPoint.clone().sub(h).normalize(),180);if(u.setXYZ(1,d.x,d.y,d.z),u.needsUpdate=!0,this.telegraphMat.color.setHex(this.beamIsCyan&&!a?c>.75?6482175:2531071:c>.75?16722452:16760379),this.attackTimer<=0){const f=this.beamAimPoint.clone().sub(h).normalize();a?(this.projectiles.spawnBolt({team:"boss",style:"cataclysm_orb",origin:h,direction:f,speed:172,damage:24,knockbackForce:195,radius:3.4,heavyOrb:!0,piercesDefense:!0,explosiveScale:13,withTrail:!0}),this.audio.playBeamFire(!0)):this.projectiles.spawnBeam({team:"boss",origin:h,direction:f,maxLength:520,radius:r?3.5:2.35,duration:r?.95:.68,damagePerSecond:r?58:38,knockbackForce:r?205:160,massive:r,colorCore:16777215,colorOuter:this.beamIsCyan?2009855:r?16726804:16743194}),this.hooks.onCameraShake(r?1.25:.8),this.telegraphLine.visible=!1,this.isTelegraphingBigAttack=!1,this.attackMode="idle",this.attackTimer=this.phase===3?1:1.3}}}startBarrage(e){this.attackMode="barrage",this.shotsRemaining=e,this.subTimer=.05,this.stateLabel="ZOLTRAAK BARRAGE"}startCurvedHomingVolley(e){this.attackMode="curved_homing_volley",this.shotsRemaining=e,this.subTimer=.06,this.stateLabel="CURVED SOLAR ARCS"}startFunnelBeamSalvo(e){this.attackMode="funnel_beam_salvo",this.shotsRemaining=e,this.subTimer=.08,this.stateLabel="BLUE & PINK FUNNEL BARRAGE"}startHeavyOrbCharge(){this.attackMode="heavy_orb_charge",this.attackTimer=1.15,this.beamAimPoint.copy(this.pos).add(new x(0,-8,40)),this.audio.playBeamCharge(),this.stateLabel="CATACLYSM BLAST!"}startBeamCharge(e){this.attackMode="beam_charge",this.beamIsCyan=!e&&Math.random()<.65,this.attackTimer=e?1.25:.98,this.beamAimPoint.copy(this.pos).add(new x(0,-8,40)),this.audio.playBeamCharge(),this.stateLabel=e?"CATACLYSM SOLAR BEAM!":this.beamIsCyan?"AZURE ZOLTRAAK BEAM!":"SOLAR ZOLTRAAK BEAM!"}startCrossLaserCage(e){this.attackMode="cross_laser_cage",this.cagePhase="telegraph",this.cageTimer=this.cageTelegraphDur,this.cageCenter.copy(e),this.cageBaseAngle=Math.random()*Math.PI*2,this.audio.playCageLock(),this.stateLabel="ORBITAL CROSS-LASER CAGE!"}startSkyfallMeteorRain(e){this.attackMode="skyfall_meteor_rain",this.skyPhase="ascend",this.skyTimer=this.skyAscendDur,this.skyDropsRemaining=7,this.skyDropTimer=.08;const t=Math.random()*Math.PI*2;this.skySlantDir.set(Math.cos(t),Math.sin(t)),this.skySigilCenter.set(z.clamp(e.x,-380,380),Math.max(76,e.y+46),z.clamp(e.z,-380,380)),this.targetPos.set(z.clamp(this.skySigilCenter.x-this.skySlantDir.x*26,-380,380),Math.min(265,Math.max(66,e.y+28)),z.clamp(this.skySigilCenter.z-this.skySlantDir.y*26,-380,380)),this.audio.playSkyfallSummon(),this.hooks.onCameraShake(.65),this.stateLabel="SKYFALL METEOR RAIN!"}syncSkySigilTransforms(e,t,i,n){this.skySigilMain.mesh.visible=t>.01,this.skySigilMain.mesh.position.copy(this.skySigilCenter),this.skySigilMain.mesh.scale.setScalar(e),this.skySigilMain.setOpacity(t*.94),this.skySigilMain.setCharge(i),this.skySigilMain.update(n),this.skySigilInner.mesh.visible=t>.01,this.skySigilInner.mesh.position.set(this.skySigilCenter.x,this.skySigilCenter.y-3.6,this.skySigilCenter.z),this.skySigilInner.mesh.scale.setScalar(e*1.04),this.skySigilInner.setOpacity(t*.85),this.skySigilInner.setCharge(i),this.skySigilInner.update(-n*1.25),this.skySigilCore.mesh.visible=t>.01,this.skySigilCore.mesh.position.set(this.skySigilCenter.x,this.skySigilCenter.y-6.8,this.skySigilCenter.z),this.skySigilCore.mesh.scale.setScalar(e*.98),this.skySigilCore.setOpacity(t*.92),this.skySigilCore.setCharge(Math.min(1,i+.15)),this.skySigilCore.update(n*1.8)}scheduleSkyfallMeteor(e,t,i,n){const s=this.skySlots.find(C=>!C.active)??this.skySlots[0],a=n?.48:.34,r=n?136:154,c=Math.max(36,this.skySigilCenter.y-2-e.y)/r,h=Math.min(.45,(a+c)*.55),u=n?1.5:i?3:8.5+Math.random()*8.5,d=Math.random()*Math.PI*2,f=z.clamp(e.x+t.x*h+Math.cos(d)*u,-122,122),m=z.clamp(e.z+t.z*h+Math.sin(d)*u,-122,122),v=Math.max(1.8,Math.min(this.skySigilCenter.y-30,e.y+t.y*h*.35));s.interceptPt.set(f,v,m);const g=n?5.5:9+Math.random()*4.5;let p=s.interceptPt.x+this.skySlantDir.x*g-this.skySigilCenter.x,M=s.interceptPt.z+this.skySlantDir.y*g-this.skySigilCenter.z;const y=n?10:25,S=Math.hypot(p,M);S>y&&(p=p/S*y,M=M/S*y),s.spawnPos.set(this.skySigilCenter.x+p,Math.max(s.interceptPt.y+34,this.skySigilCenter.y-2.2),this.skySigilCenter.z+M),s.dir.copy(s.interceptPt).sub(s.spawnPos).normalize();const E=this.world.raycast(s.spawnPos,s.dir,360);if(E)s.impactPt.copy(E.point);else{const C=s.dir.y<-.05?-s.spawnPos.y/s.dir.y:220;s.impactPt.copy(s.spawnPos).addScaledVector(s.dir,Math.min(320,Math.max(40,C))),s.impactPt.y=Math.max(0,s.impactPt.y)}s.active=!0,s.fired=!1,s.isGrand=n,s.age=0,s.telegraphDur=a,s.totalDur=a+.72,s.portalSigil.mesh.visible=!0,s.portalSigil.mesh.position.copy(s.spawnPos),s.portalSigil.mesh.lookAt(s.interceptPt),s.portalSigil.mesh.scale.setScalar(n?1.55:.95),s.portalSigil.setOpacity(.95),s.portalSigil.setCharge(.5),s.airRing.visible=s.interceptPt.y>s.impactPt.y+4.5,s.airRing.position.copy(s.interceptPt),s.airRing.lookAt(s.spawnPos),s.airRing.scale.setScalar(n?2.4:1.65),s.airRingMat.color.setHex(n?16730146:16763976),s.airRingMat.opacity=.88,s.groundRing.visible=!0,s.groundRing.position.set(s.impactPt.x,s.impactPt.y+.24,s.impactPt.z),s.groundRing.scale.setScalar(n?2.6:1.85),s.groundRingMat.color.setHex(n?16720404:16734754),s.groundRingMat.opacity=.94,s.beam.visible=!0;const w=s.beam.geometry.attributes.position;w.setXYZ(0,s.spawnPos.x,s.spawnPos.y,s.spawnPos.z),w.setXYZ(1,s.impactPt.x,s.impactPt.y+.2,s.impactPt.z),w.needsUpdate=!0,s.beamMat.color.setHex(n?16726808:16755256),s.beamMat.opacity=.78}updateSpecialVfx(e){if(this.cagePhase==="fade"){this.cageTimer-=e;const t=z.clamp(this.cageTimer/this.cageFadeDur,0,1);for(const i of this.cageNodes)i.line.visible=!1,i.sigil.setOpacity(t*.9),i.sigil.mesh.scale.setScalar(1+(1-t)*.35),i.sigil.update(e),t<=.01&&(i.sigil.mesh.visible=!1);this.cageTimer<=0&&(this.cagePhase="inactive")}if(this.skyPhase==="fade"){this.skyTimer-=e;const t=z.clamp(this.skyTimer/this.skyFadeDur,0,1);this.syncSkySigilTransforms(1+(1-t)*.14,t,t*.85,e),this.skyTimer<=0&&(this.skySigilMain.mesh.visible=!1,this.skySigilInner.mesh.visible=!1,this.skySigilCore.mesh.visible=!1,this.skyPhase="inactive")}for(const t of this.skySlots)if(t.active)if(t.age+=e,t.fired){const i=Math.min(1,(t.age-t.telegraphDur)/Math.max(.01,t.totalDur-t.telegraphDur)),n=1-i;t.portalSigil.setOpacity(n*.9),t.portalSigil.mesh.scale.setScalar((t.isGrand?1.85:1.15)*(1+i*.35)),t.portalSigil.update(e*1.4),t.groundRing.scale.setScalar((t.isGrand?1.15:.85)*(1-i*.45)),t.groundRing.rotation.y+=e*7,t.groundRingMat.opacity=n*.9,t.airRing.visible&&(t.airRing.scale.setScalar((t.isGrand?1.05:.75)*(1+i*.4)),t.airRingMat.opacity=Math.max(0,(1-i*1.8)*.85)),t.beamMat.opacity=Math.max(0,(1-i*2.2)*.8),i>=1&&(t.active=!1,t.portalSigil.mesh.visible=!1,t.airRing.visible=!1,t.groundRing.visible=!1,t.beam.visible=!1)}else{const i=Math.min(1,t.age/t.telegraphDur),n=(t.isGrand?1.55:.95)*(.45+i*.72);t.portalSigil.mesh.scale.setScalar(n),t.portalSigil.setCharge(.4+i*.6),t.portalSigil.setOpacity(.96),t.portalSigil.update(e*2.4);const s=z.lerp(t.isGrand?2.6:1.9,t.isGrand?1.15:.85,i);t.groundRing.scale.setScalar(s),t.groundRing.rotation.y+=e*5.2,t.groundRingMat.opacity=.65+i*.35,t.airRing.visible&&(t.airRing.scale.setScalar(z.lerp(t.isGrand?2.4:1.7,t.isGrand?1.05:.75,i)),t.airRing.rotation.z+=e*6,t.airRingMat.opacity=.55+i*.42);const a=.55+.45*Math.sin(this.elapsedTime*52);t.beamMat.opacity=(.42+i*.56)*a,i>.72&&t.beamMat.color.setHex(16722452),t.age>=t.telegraphDur&&(t.fired=!0,this.explosions.spawn(t.spawnPos,t.isGrand?7.8:4.6,.36,"energy_clash"),this.projectiles.spawnBolt({team:"boss",style:"sky_meteor",origin:t.spawnPos.clone(),direction:t.dir.clone(),speed:t.isGrand?136:154,damage:t.isGrand?26:18,knockbackForce:t.isGrand?210:172,radius:t.isGrand?3.35:2.25,heavyOrb:!0,piercesDefense:!0,explosiveScale:t.isGrand?15:10.8,withTrail:!0}),this.audio.playBeamFire(t.isGrand),this.hooks.onCameraShake(t.isGrand?.95:.48),t.isGrand&&this.hooks.onFlash(.24))}}clearSpecialVfx(){this.cagePhase="inactive",this.cageTimer=0;for(const e of this.cageNodes)e.sigil.setOpacity(0),e.sigil.mesh.visible=!1,e.line.visible=!1;this.skyPhase="inactive",this.skyTimer=0,this.skyDropsRemaining=0,this.skySigilMain.setOpacity(0),this.skySigilMain.mesh.visible=!1,this.skySigilInner.setOpacity(0),this.skySigilInner.mesh.visible=!1,this.skySigilCore.setOpacity(0),this.skySigilCore.mesh.visible=!1;for(const e of this.skySlots)e.active=!1,e.fired=!1,e.portalSigil.setOpacity(0),e.portalSigil.mesh.visible=!1,e.airRing.visible=!1,e.groundRing.visible=!1,e.beam.visible=!1}updateFunnels(e,t,i){const n=1-Math.exp(-7.5*e);for(let s=0;s<this.funnels.length;s++){const a=this.funnels[s];if(!a.active)continue;a.angle+=e*(1.28+(this.phase-1)*.25);const r=new x(this.pos.x+Math.cos(a.angle)*a.orbitRadius,this.pos.y+a.heightOffset+Math.sin(a.angle*2)*2.1,this.pos.z+Math.sin(a.angle)*a.orbitRadius);a.mesh.position.lerp(r,n),a.mesh.rotation.y+=e*4,a.mesh.rotation.x+=e*2.4,a.sigil.update(e),a.sigil.mesh.position.copy(a.mesh.position),a.sigil.mesh.lookAt(t);const l=a.tether.geometry.attributes.position;if(l.setXYZ(0,this.pos.x,this.pos.y,this.pos.z),l.setXYZ(1,a.mesh.position.x,a.mesh.position.y,a.mesh.position.z),l.needsUpdate=!0,a.fireTimer-=e,a.beamCooldown-=e,a.kind==="blue_beam"&&a.beamCooldown<=0&&this.attackMode!=="funnel_beam_salvo"){const h=t.clone().addScaledVector(i,.2).sub(a.mesh.position).normalize();this.projectiles.spawnBeam({team:"boss",origin:a.mesh.position.clone(),direction:h,maxLength:310,radius:1.35,duration:.42,damagePerSecond:30,knockbackForce:130,massive:!1,colorCore:16777215,colorOuter:2009343}),a.beamCooldown=this.phase===3?3.2:4.4+Math.random()*1.4,a.fireTimer=Math.max(a.fireTimer,1.3)}else if(a.fireTimer<=0){const c=t.clone().add(new x((Math.random()-.5)*6,(Math.random()-.5)*4,0)).sub(a.mesh.position).normalize();this.projectiles.spawnBolt({team:"boss",style:a.kind==="pink_orb"?"pink_orb":"arcane_lance",origin:a.mesh.position.clone(),direction:c,speed:a.kind==="pink_orb"?88:104,damage:8,knockbackForce:68,radius:a.kind==="pink_orb"?.88:.72,homingStrength:a.kind==="pink_orb"?1.45:.55,explosiveScale:1.6,withTrail:!0,colorCore:a.kind==="pink_orb"?16773375:16777215,colorGlow:a.kind==="pink_orb"?16729800:2536703}),a.fireTimer=this.phase===3?1.55:2.25+Math.random()*.75}}}processIncomingHits(e,t){const i=this.launchTimer<=0&&this.shieldCooldown<=0&&this.attackMode==="idle";for(let n=this.projectiles.bolts.length-1;n>=0;n--){const s=this.projectiles.bolts[n];if(!s.active||s.team!=="player"||s.dispersed)continue;const a=s.pos.clone().addScaledVector(s.vel,e);i&&this.hexShields.planDefenseForThreat(this.pos,s.id,s.pos,s.vel,"boss",16765030);const r=this.hexShields.interceptBolt(s.pos,a,s.radius,"boss");if(r){this.projectiles.absorbBoltOnShield(s,r.point,r.normal),this.audio.playHexDeflect(!1),this.shieldCooldown=.72;continue}if(s.pos.distanceTo(this.pos)<this.radius+s.radius+1.2){const c=s.vel.clone().normalize();this.applyDamage(s.damage,!1),this.staggerMeter+=16,this.vel.addScaledVector(c,24),this.staggerMeter>=52&&this.launchTimer<=0&&(this.staggerMeter=0,this.hooks.onImpactFrame("silhouette",.145,this.pos),this.hooks.onHitstop(.125),this.launchBoss(c.multiplyScalar(155).add(new x(0,14,0)),1.35,!0)),this.explosions.spawn(s.pos,2.4,.42),this.audio.playExplosion(.45),this.projectiles.removeBoltAt(n)}}for(const n of this.projectiles.beams){if(!n.active||n.team!=="player"||n.inClash)continue;const s=this.pos.clone().sub(n.origin),a=z.clamp(s.dot(n.dir),0,n.length);if(n.origin.clone().addScaledVector(n.dir,a).distanceTo(this.pos)<n.radius+this.radius+.8&&this.beamDamageTick<=0&&(this.applyDamage(n.damagePerSecond*.16,!0),this.beamDamageTick=.085,!n.hasTriggeredImpact)){n.hasTriggeredImpact=!0,this.explosions.spawn(this.pos,10.5,.92,"energy_clash"),this.hooks.onImpactFrame("halftone",.17,this.pos),this.hooks.onHitstop(.145),this.hooks.onCameraShake(1.7);const l=this.pos.clone().sub(t).normalize();this.launchBoss(l.multiplyScalar(n.knockbackForce).add(new x(0,14,0)),1.55,!0)}}}launchBoss(e,t,i=!1){if(this.launchTimer=Math.max(this.launchTimer,t),this.hasSlammedThisLaunch=!1,this.attackMode="idle",this.attackTimer=.9,this.telegraphLine.visible=!1,this.isTelegraphingBigAttack=!1,this.cagePhase==="telegraph"){this.cagePhase="fade",this.cageTimer=this.cageFadeDur*.6;for(const n of this.cageNodes)n.line.visible=!1}if(this.skyPhase==="ascend"||this.skyPhase==="rain"){this.skyPhase="fade",this.skyTimer=this.skyFadeDur*.6,this.skyDropsRemaining=0;for(const n of this.skySlots)n.active&&!n.fired&&(n.fired=!0,n.age=n.telegraphDur)}i?(this.vel.set(0,0,0),this.pendingLaunchVel=e.clone()):(this.vel.copy(e),this.pendingLaunchVel=null),this.tumbleSpin.set((Math.random()-.5)*10+5,(Math.random()-.5)*10,(Math.random()-.5)*10+5)}applyDamage(e,t){this.hp=Math.max(0,this.hp-e),this.hurtFlash=.14,t&&this.hooks.onCameraShake(.55),this.hp<=0&&(this.explosions.spawn(this.pos,14.5,1.35),this.destruction.spawnCrater(new x(this.pos.x,0,this.pos.z),new x(0,1,0),9.5),this.audio.playExplosion(2),this.audio.playImpactFrameSnap(),this.hooks.onImpactFrame("halftone",.16,this.pos),this.hooks.onHitstop(.12),this.hooks.onCameraShake(2.2),this.hooks.onFlash(.65))}onBeamClashOutcome(e,t,i){const n=this.pos.clone().sub(i);n.lengthSq()<.01&&n.set(0,0,-1),n.normalize(),e==="player_win"?(this.explosions.spawn(this.pos,15.5,1.15,"energy_clash"),this.hooks.onImpactFrame("halftone",.185,this.pos),this.hooks.onHitstop(.16),this.hooks.onCameraShake(2.2),this.hooks.onFlash(.5),this.applyDamage(185,!0),this.hp>0&&this.launchBoss(n.multiplyScalar(195).add(new x(0,18,0)),1.7,!0)):e==="draw"?(this.vel.copy(n).multiplyScalar(55).add(new x(0,8,0)),this.attackMode="idle",this.attackTimer=.8):(this.vel.copy(n).multiplyScalar(20),this.attackMode="idle",this.attackTimer=.7)}takeDismantleHit(e,t){if(this.hp<=0)return!1;if(this.applyDamage(e,!0),this.explosions.spawn(this.pos,11.5,.92,"energy_clash"),this.staggerMeter=0,this.hp>0){const i=t.clone().normalize();this.launchBoss(i.multiplyScalar(172).add(new x(0,16,0)),1.5,!0)}return!0}takeCleaveHit(e,t,i,n){if(this.hp<=0)return{hit:!1,finalDamage:0,staggered:!1};const s=this.phase===3?1.52:this.phase===2?1.26:1,a=1+this.hp/this.maxHp*(i?.34:.14),r=n?1.25:1,l=Math.round(e*s*a*r);this.applyDamage(l,i);const c=i?n?28:20:7;this.staggerMeter+=c;let h=!1;if(this.staggerMeter>=100&&this.hp>0){this.staggerMeter=0,h=!0;const u=t.clone().normalize().multiplyScalar(i?115:68);u.y+=14,this.launchBoss(u,i?1.05:.72,!1)}else i&&this.hp>0&&this.vel.addScaledVector(t,10);return{hit:!0,finalDamage:l,staggered:h}}}const Fn=["primary","heavy","signature","utility"],us={primary:{roman:"I",label:"PRIMARY",pcKey:"KLIK KIRI",mobileBtn:"FIRE",roleDesc:"Sihir tembak utama berulang",accentHex:"#4be4ff"},heavy:{roman:"II",label:"HEAVY",pcKey:"KLIK KANAN / F / Q",mobileBtn:"BEAM",roleDesc:"Sihir charge berat & Beam Clash",accentHex:"#ffbe48"},signature:{roman:"III",label:"SIGNATURE",pcKey:"E / 3",mobileBtn:"SALVO",roleDesc:"Jurus ikonik burst / salvo",accentHex:"#7ef3ff"},utility:{roman:"IV",label:"UTILITY",pcKey:"X / 2 / B",mobileBtn:"BLINK",roleDesc:"Manuver ruang, escape & utilitas",accentHex:"#c682ff"}},Dt={zoltraak_rapid:{id:"zoltraak_rapid",name:"Zoltraak: Rapid Lance",arcaneTitle:"ORDINARY OFFENSIVE MAGIC · RAPID ARRAY",shortLabel:"FIRE",slot:"primary",element:"Aether Cyan",castType:"TAHAN · RAPID",manaCostLabel:"0 MANA",cooldownLabel:"0.13s / SHOT",colorHex:"#46e2ff",accentHex:"#bff7ff",sigilPalette:"cyan",sigilVariant:"lance",stats:{power:46,speed:96,control:90,impact:58},summary:"Menembakkan rentetan tombak sihir Zoltraak berkecepatan tinggi dengan cincin akselerasi ganda dan sedikit pelacakan otomatis ke arah target.",guide:{pc:"Tahan KLIK KIRI sambil terbang untuk menembak terus-menerus. Otomatis lebih akurat saat CAM: LOCK aktif.",mobile:"Tahan tombol FIRE lalu GESER jempol di atas tombol untuk membidik sambil menembak tanpa melepas jari.",mechanics:["Tanpa biaya Mana — ideal untuk menekan Boss secara konstan sambil menjaga regenerasi Barrier Mana.","Setiap proyektil membangun Stagger Meter Boss; rentetan tembakan beruntun dapat menghempaskan Boss!","Otomatis membantu mendorong balik saat terjadi adu energi (Beam Clash)."],proTip:"Kombinasikan dengan terbang melingkar (strafe) berkecepatan tinggi untuk menghujani Boss sembari menghindari barrage oranye."}},cleave:{id:"cleave",name:"Cleave",arcaneTitle:"ADAPTIVE SPIDERWEB SEVERANCE · HYBRID PRIMARY",shortLabel:"CLEAVE",slot:"primary",element:"Spatial Crimson",castType:"TAP / TAHAN · HYBRID",manaCostLabel:"0 MANA",cooldownLabel:"0.15s / 0.25s",colorHex:"#ff3660",accentHex:"#7ef3ff",sigilPalette:"crimson",sigilVariant:"cleave",stats:{power:84,speed:92,control:88,impact:90},summary:"Tebasan adaptif bergaya JJK bervisibilitas tinggi: di jarak dekat-menengah (≤58m) langsung mengukir Jaring Spiderweb 3D raksasa (24-32m) yang meledakkan 26-38 kubus batu membara & mencincang Boss dengan Malevolent Slash Cage; dari jauh meluncurkan Twin Cross-Slash X-Wave raksasa!",guide:{pc:"Tahan KLIK KIRI untuk menebas. ≤58m (atau ≤74m setelah Arcane Blink) memicu TRUE CLEAVE Spiderweb 3D raksasa; >58m meluncurkan Twin Cross-Slash X-Wave + Mini Spiderweb!",mobile:"Tahan tombol CLEAVE lalu geser jempol untuk membidik. Dekati target atau tekan BLINK Ambush untuk langsung memasang Jaring Spiderweb 3D raksasa!",mechanics:["HYBRID ADAPTIVE RANGE: ≤58m memicu TRUE CLEAVE (jaring Spiderweb 3D kontras tinggi 24-32m); >58m melepaskan Twin Cross-Slash X-Wave raksasa yang memotong peluru Boss + Mini Spiderweb!","MALEVOLENT SLASH CAGE & ADAPTIVE DAMAGE (BOSS): Jaring 3D membungkus Boss lalu meledak jadi 6-8 sayatan silang 3D dengan Adaptive Damage hingga +85% mengikuti ketahanan Boss!","SPIDERWEB SHATTER (BATU & LANTAI): Garis kisi-kisi gelap-merah menyala menggores cepat lalu MELEDAK menjadi 26-38 bongkahan kubus batu 3D bertepi merah membara!","SINERGI BLINK AMBUSH: Setelah Arcane Blink, jangkauan True Cleave melebar ke 74m dalam kondisi OVERCHARGED (+25% damage, jaring 32m, & pecahan kubus lebih masif)!"],proTip:"Kombo maut Deck B: tekan BLINK (X) ke punggung Boss → tahan CLEAVE (LMB) untuk mencacah Boss dengan Overcharged Spiderweb → akhiri dengan DISMANTLE (RMB)!"}},giant_zoltraak_beam:{id:"giant_zoltraak_beam",name:"Grand Zoltraak Beam",arcaneTitle:"HIGH-OUTPUT ANNIHILATION RAY · CLASH GRADE",shortLabel:"BEAM",slot:"heavy",element:"Solar-Cyan",castType:"CHARGE · CLASH",manaCostLabel:"30 MANA (12 OVERCHARGE)",cooldownLabel:"CHARGE 0.55s",colorHex:"#ffbe44",accentHex:"#7ef3ff",sigilPalette:"gold",sigilVariant:"beam",stats:{power:96,speed:82,control:74,impact:100},summary:"Memusatkan energi pada lingkaran sihir raksasa lalu melepaskan sinar penghancur kolosal yang membelah arena, memicu Impact Frame, dan mampu beradu langsung dalam Beam Clash.",guide:{pc:"Tahan KLIK KANAN (atau F / Q) hingga cincin reticle penuh, lalu LEPASKAN untuk menembak. Saat Beam Clash, tap/tahan FIRE untuk menang!",mobile:"Tahan tombol BEAM sampai reticle melingkar penuh, lalu lepas. Saat menyala emas (Overcharge), cukup tap cepat!",mechanics:["Memicu Freeze Hitstop + 4-Stage Anime Impact Frame dan melontarkan Boss keras menabrak monolit.","Jika berbenturan dengan Giant Beam milik Boss, memicu adu kekuatan sinematik BEAM CLASH.","Setelah PERFECT DODGE, biaya Mana turun drastis (12 Mana) dan charge selesai secara INSTAN!"],proTip:"Tunggu Boss melakukan telegraph beam raksasa, lalu lepaskan Grand Zoltraak Beam tepat ke arahnya untuk memaksa Beam Clash yang menguntungkan."}},dismantle:{id:"dismantle",name:"Dismantle",arcaneTitle:"WORLD-SLICING SEVERANCE · SPATIAL CLEAVE",shortLabel:"SLICE",slot:"heavy",element:"Crimson-Cyan",castType:"CHARGE · WORLD SLICE",manaCostLabel:"28 MANA (12 OVERCHARGE)",cooldownLabel:"CHARGE 0.45s",colorHex:"#ff3b5c",accentHex:"#66f0ff",sigilPalette:"crimson",sigilVariant:"dismantle",stats:{power:98,speed:92,control:86,impact:100},summary:"Mengunci bidang potong ruang di cakrawala lalu melepaskan tebasan pemisah absolut yang benar-benar membelah menara monolit menjadi dua dengan penampang menyala emas, menghancurkan proyektil di jalurnya, dan merobek tubuh Boss.",guide:{pc:"Tahan KLIK KANAN (atau F / Q) hingga garis tebasan spasial berkilat cyan, lalu LEPASKAN untuk membelah seluruh bangunan & target di depanmu!",mobile:"Tahan tombol SLICE sampai garis potong menyala terang, lalu lepas. Saat Overcharge (Perfect Dodge), tap singkat langsung menebas!",mechanics:["REAL 3D BUILDING SLICING: Seluruh menara & pilar monolit di jalur tebasan benar-benar terbelah dua — bagian atas sempat jeda lalu meluncur miring & runtuh dengan penampang menyala kuning-emas!","Memotong dan melenyapkan seluruh proyektil & meteor Boss yang melintas di bidang tebasan.","Memicu 4-Stage Sakuga Impact Frame (Blue Lightning → White Slash → Black Starburst) + Space-Warp Lens Distortion & Triple Shockwave Rings!"],proTip:"Terbang menyamping sedikit saat men-charge agar sudut tebasan miring secara sinematik — kamu bahkan bisa membelah menara yang sama berkali-kali!"}},homing_zoltraak_barrage:{id:"homing_zoltraak_barrage",name:"Octa-Halo Homing Barrage",arcaneTitle:"MULTI-CIRCLE TRACKING ART · 8 HALOS",shortLabel:"SALVO",slot:"signature",element:"Prism Aether",castType:"BURST · 12 LANCES",manaCostLabel:"24 MANA (12 OVERCHARGE)",cooldownLabel:"5.0s CD",colorHex:"#5ef0ff",accentHex:"#8d9bff",sigilPalette:"cyan",sigilVariant:"barrage",stats:{power:84,speed:86,control:98,impact:78},summary:"Memanggil 8 lingkaran sihir melayang membentuk sayap di sekeliling penyihir, lalu meluncurkan 12 tombak pelacak melengkung bergaya anime secara beruntun ke arah Boss.",guide:{pc:"Tekan E (atau tombol angka 3) kapan saja saat terbang bebas untuk langsung memanggil 8 lingkaran sihir.",mobile:"Tap tombol SALVO di busur kanan. Kamu tetap bebas terbang, dash, dan menghindar selagi ke-12 tombak meluncur.",mechanics:["Setiap tombak melesat melebar ke samping sebelum melengkung tajam mengejar Boss (homing 5.5x).","Tetap menembak otomatis walaupun kamu terus bermanuver mengelilingi monolit atau menghindar.","Biaya Mana dipotong setengah (12 Mana) bila diaktifkan dalam kondisi Perfect Dodge Overcharge."],proTip:"Aktifkan tepat saat Boss mulai berputar cepat di Phase II/III — lengkungan homing-nya mampu mematahkan ritme Boss sambil terus memberi damage."}},arcane_blink:{id:"arcane_blink",name:"Arcane Blink",arcaneTitle:"SPATIAL FOLDING · PHASE-THROUGH & AMBUSH WARP",shortLabel:"BLINK",slot:"utility",element:"Astral-Violet",castType:"2 CHARGES · FLIGHT WARP",manaCostLabel:"10 MANA (+30 ON DODGE)",cooldownLabel:"1.1s / CHARGE",colorHex:"#c47dff",accentHex:"#7ef3ff",sigilPalette:"violet",sigilVariant:"blink",stats:{power:35,speed:100,control:99,impact:88},summary:"Melipat ruang sejauh ~105m menembus monolit padat, menyergap tepat di belakang punggung Boss, dan meninggalkan Astral Afterimage Decoy yang mengecoh proyektil homing musuh.",guide:{pc:"TAP X (atau 2 / B) untuk Warp instan SEARAH TERBANGMU (WASD/Space/C) — atau bidik Boss untuk AMBUSH! TAHAN tombol untuk Slow-Mo Portal Beacon 3D. Punya 2 Charge!",mobile:"Arahkan joystick ke arah terbangmu lalu TAP BLINK (punya 2 Charge!), atau TAHAN untuk membidik Portal Beacon dalam slow-mo!",mechanics:["FLIGHT-DIRECTION WARP & 2-CHARGE STACK: Warp mengikuti arah terbang/gerakmu (kiri, kanan, mundur, naik, turun) dengan 2 Charge super cepat (1,1 detik/charge)!","PHASE-THROUGH, AMBUSH & SPATIAL PARRY: Menembus dinding monolit Titanic, menyergap punggung Boss, dan gelombang kedatangannya otomatis memusnahkan peluru Boss di sekitar titik mendarat!","5-GHOST AFTERIMAGE DECOY & CHARGE COMBO: Meninggalkan 5 bayangan astral + Decoy yang mengecoh homing Boss, serta TIDAK membatalkan charge Dismantle / Beam!"],proTip:"Tahan Dismantle sampai hampir penuh, lalu TAP X sambil membidik Boss untuk muncul tepat di punggungnya dan langsung melepas tebasan!"}}},rs=[Dt.zoltraak_rapid,Dt.cleave,Dt.giant_zoltraak_beam,Dt.dismantle,Dt.homing_zoltraak_barrage,Dt.arcane_blink];function po(){return{A:{id:"A",name:"DECK A · AETHER",subtitle:"Grand Zoltraak Beam Loadout (4 Slot Aktif)",accentHex:"#5eeeff",sigilPalette:"cyan",slots:{primary:"zoltraak_rapid",heavy:"giant_zoltraak_beam",signature:"homing_zoltraak_barrage",utility:"arcane_blink"}},B:{id:"B",name:"DECK B · SHRINE",subtitle:"Cleave Spiderweb + Dismantle World-Slicing Loadout",accentHex:"#ff4870",sigilPalette:"violet",slots:{primary:"cleave",heavy:"dismantle",signature:"homing_zoltraak_barrage",utility:"arcane_blink"}}}}function sa(o,e,t="#ffffff"){return o==="empty"?`<svg viewBox="0 0 100 100" class="grimoire-sigil-svg empty" aria-hidden="true">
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
    </svg>`:`<svg viewBox="0 0 100 100" class="grimoire-sigil-svg" aria-hidden="true">
    <circle cx="50" cy="50" r="45" fill="none" stroke="${e}" stroke-width="1.8" stroke-dasharray="14 5"/>
    <ellipse cx="50" cy="50" rx="40" ry="18" transform="rotate(30 50 50)" fill="none" stroke="${t}" stroke-width="1.3" opacity="0.85"/>
    <ellipse cx="50" cy="50" rx="40" ry="18" transform="rotate(-30 50 50)" fill="none" stroke="${e}" stroke-width="1.3" opacity="0.85"/>
    <polygon points="50,16 66,50 50,84 34,50" fill="none" stroke="#ffffff" stroke-width="1.6"/>
    <circle cx="50" cy="50" r="6.5" fill="${e}"/>
  </svg>`}const fc="hean_grimoire_v3";class cv{state;listeners=new Set;constructor(){this.state=this.loadState()}loadState(){const e={activeDeck:"A",decks:po()};try{const t=window.localStorage.getItem(fc);if(!t)return e;const i=JSON.parse(t),n=i.activeDeck==="B"?"B":"A",s=po();for(const a of["A","B"]){const r=i.decks?.[a];if(!(!r||!r.slots))for(const l of Fn){const c=r.slots[l];c===null?s[a].slots[l]=null:typeof c=="string"&&c in Dt&&Dt[c].slot===l&&(s[a].slots[l]=c)}}return{activeDeck:n,decks:s}}catch{return e}}persist(){try{window.localStorage.setItem(fc,JSON.stringify(this.state))}catch{}}emit(){this.persist();for(const e of this.listeners)e(this.state)}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}getState(){return this.state}getActiveDeckId(){return this.state.activeDeck}getDeck(e){return this.state.decks[e]}getActiveDeck(){return this.state.decks[this.state.activeDeck]}getActiveSlotSpellId(e){return this.state.decks[this.state.activeDeck].slots[e]}getActiveSlotSpell(e){const t=this.getActiveSlotSpellId(e);return t?Dt[t]:null}setActiveDeck(e){return this.state.activeDeck===e?!1:(this.state.activeDeck=e,this.emit(),!0)}swapActiveDeck(){return this.state.activeDeck=this.state.activeDeck==="A"?"B":"A",this.emit(),this.state.activeDeck}equipSpell(e,t){const i=Dt[t];if(!i)return!1;const n=this.state.decks[e];return n.slots[i.slot]===t?!1:(n.slots[i.slot]=t,this.emit(),!0)}clearSlot(e,t){const i=this.state.decks[e];return i.slots[t]===null?!1:(i.slots[t]=null,this.emit(),!0)}toggleSpellInDeck(e,t){const i=Dt[t];if(!i)return!1;const n=this.state.decks[e];return n.slots[i.slot]===t?(n.slots[i.slot]=null,this.emit(),!1):(n.slots[i.slot]=t,this.emit(),!0)}copyDeck(e,t){if(e===t)return;const i=this.state.decks[e].slots,n=this.state.decks[t].slots;for(const s of Fn)n[s]=i[s];this.emit()}resetDeck(e){const t=po()[e];this.state.decks[e].slots={...t.slots},this.emit()}buildActiveHudSnapshot(){const e=this.getActiveDeck(),t={};for(const i of Fn){const n=e.slots[i],s=n?Dt[n]:null;t[i]={slot:i,spellId:n,shortLabel:s?s.shortLabel:"SEALED",name:s?s.name:"Slot Kosong",colorHex:s?s.colorHex:us[i].accentHex,equipped:s!==null}}return{activeDeck:e.id,activeDeckName:e.name,activeDeckAccent:e.accentHex,slots:t}}}class hv{renderer;scene;camera;post;input;audio;grimoire;world;destruction;monolithSlicer;hexShields;explosions;sonicBooms;dismantleVfx;cleaveVfx;blinkVfx;projectiles;player;boss;isMobile;sandbox;rafId=0;lastTime=0;hitstopTimer=0;perfectDodgeSlowTimer=0;blinkFovPunch=0;cameraShake=0;currentFov=72;currentCamPos=new x(0,12,70);currentLookTarget=new x(0,12,0);currentCamDist=22;fpCurrentRoll=0;fpBobTime=0;fpBaseQuat=new gt;fpShakeQuat=new gt;fpRagdollQuat=new gt;fpEulerTmp=new bt(0,0,0,"YXZ");matchStatus="playing";duelTime=0;beamClashWins=0;demoOrbitTime=0;epicNotice=null;epicNoticeTimer=0;epicNoticeSeq=0;fpsFrames=0;fpsAccum=0;currentFps=60;onHudUpdate;onLockChange;constructor(e,t,i){this.onHudUpdate=t,this.onLockChange=i,this.isMobile=uh(),this.sandbox={autoDefense:!0,infiniteMana:!1,godMode:!1,bossActive:!0,bossDifficulty:"normal",arenaTheme:"daylight",graphicsQuality:this.isMobile?"balanced":"high",cameraSensitivity:1,baseFov:74,impactFrames:!0,slowMo:!1,targetLock:this.isMobile,firstPerson:!1,ragdollCamera:!0,showTouchControls:this.isMobile};const n=e.clientWidth||window.innerWidth,s=e.clientHeight||window.innerHeight;this.renderer=new xg({antialias:!1,powerPreference:"high-performance"}),this.renderer.setSize(n,s);const a=this.isMobile?1.15:2;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,a)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=this.isMobile?mr:Cc,this.renderer.autoClear=!1,e.appendChild(this.renderer.domElement),this.scene=new Zc,this.camera=new Qt(72,n/s,.3,3200),this.post=new Sg(this.renderer,Math.floor(n*this.renderer.getPixelRatio()),Math.floor(s*this.renderer.getPixelRatio()),this.isMobile),this.audio=new Mg,this.grimoire=new cv,this.input=new yg(this.renderer.domElement,r=>{r&&this.audio.unlock(),this.onLockChange?.(r)}),this.world=new _g(this.scene,this.isMobile),this.destruction=new Ag(this.scene),this.monolithSlicer=new Cg(this.scene,this.destruction,this.audio),this.hexShields=new Dg(this.scene),this.explosions=new Og(this.scene),this.sonicBooms=new Gg(this.scene),this.dismantleVfx=new Hg(this.scene),this.cleaveVfx=new Kg(this.scene,this.isMobile),this.blinkVfx=new jg(this.scene),this.projectiles=new sv(this.scene,this.world,this.destruction,this.explosions,this.audio,(r,l,c,h)=>{h&&(this.triggerImpactFrame("halftone",.085,r),this.triggerHitstop(.055),this.addCameraShake(1.1),this.post.addFlash(.26))},this.hexShields),this.player=new rv(this.scene,this.world,this.destruction,this.audio,this.hexShields,this.sonicBooms,this.explosions,this.projectiles,this.grimoire,{onCameraShake:r=>this.addCameraShake(r),onImpactFrame:(r,l,c)=>this.triggerImpactFrame(r,l,c),onHitstop:r=>this.triggerHitstop(r),onChroma:r=>this.post.addChromaPunch(r),onFlash:r=>this.post.addFlash(r),onImpactDust:r=>this.post.addImpactDust(r),onPerfectDodge:()=>{this.perfectDodgeSlowTimer=.38},onEpicNotice:(r,l)=>this.pushEpicNotice(r,l),onDismantlePreview:(r,l,c,h,u,d)=>{this.dismantleVfx.setChargePreview(r,l,c,h,u,d)},onExecuteDismantle:r=>this.executeDismantle(r),onExecuteCleave:r=>this.executeCleave(r),onBlinkPreview:(r,l,c,h)=>{this.blinkVfx.setBeaconPreview(r,l,c,h,this.camera.position)},onExecuteBlinkWarp:(r,l,c,h)=>{this.blinkVfx.spawnWarp(r,l,c,h),this.post.triggerBlinkWarp(),this.blinkFovPunch=h==="ambush"?24:20,this.currentCamPos.lerp(l,.34)}}),this.boss=new lv(this.scene,this.world,this.destruction,this.audio,this.hexShields,this.explosions,this.projectiles,{onCameraShake:r=>this.addCameraShake(r),onImpactFrame:(r,l,c)=>this.triggerImpactFrame(r,l,c),onHitstop:r=>this.triggerHitstop(r),onFlash:r=>this.post.addFlash(r),onEpicNotice:(r,l)=>this.pushEpicNotice(r,l)}),this.resetMatch(),this.setGraphicsQuality(this.sandbox.graphicsQuality),this.setCameraSensitivity(this.sandbox.cameraSensitivity),window.addEventListener("resize",this.handleResize),this.lastTime=performance.now(),this.rafId=requestAnimationFrame(this.loop)}startPlay(){this.audio.unlock(),this.input.startSession(this.sandbox.showTouchControls||this.isMobile)}pausePlay(){this.input.pauseSession()}resetMatch(){this.matchStatus="playing",this.duelTime=0,this.beamClashWins=0,this.hitstopTimer=0,this.perfectDodgeSlowTimer=0,this.cameraShake=0,this.epicNotice=null,this.epicNoticeTimer=0,this.monolithSlicer.reset(this.world.obstacles),this.dismantleVfx.reset(),this.cleaveVfx.reset(),this.blinkVfx.reset(),this.blinkFovPunch=0,this.post.setBlinkAimTint(0),this.world.resetBreakables(),this.destruction.reset(),this.hexShields.reset(),this.explosions.reset(),this.sonicBooms.reset(),this.projectiles.reset(),this.player.reset(),this.boss.reset(),this.currentCamDist=this.camera.aspect<1?25:21.5,this.currentCamPos.set(0,13.5,this.player.pos.z+this.currentCamDist),this.updateCamera(.016,!1,!0)}setArenaTheme(e){this.sandbox.arenaTheme=e,this.world.setTheme(e)}getEffectiveDpr(e){const t=window.devicePixelRatio||1;return e==="high"?Math.min(t,this.isMobile?1.35:2):e==="balanced"?Math.min(t,this.isMobile?1.05:1.5):Math.min(t,this.isMobile?.82:1)}setGraphicsQuality(e){this.sandbox.graphicsQuality=e;const t=this.getEffectiveDpr(e),i=this.renderer.domElement.parentElement,n=i?.clientWidth||window.innerWidth,s=i?.clientHeight||window.innerHeight;this.renderer.setPixelRatio(t),this.renderer.setSize(n,s),this.renderer.shadowMap.enabled=e!=="lite",this.renderer.shadowMap.needsUpdate=!0,this.post.setQuality(e,Math.floor(n*t),Math.floor(s*t));const a=e==="high"?1:e==="balanced"?.72:.45;this.destruction.setQualityScale(a),this.world.setQualityScale(a)}setCameraSensitivity(e){const t=z.clamp(e,.4,2.2);this.sandbox.cameraSensitivity=t,this.input.sensitivity=.0021*t,this.input.touchSensitivity=.0052*t}setBaseFov(e){this.sandbox.baseFov=z.clamp(Math.round(e),60,105)}setFirstPerson(e){this.sandbox.firstPerson=e;const t=e&&this.input.isPlayActive&&!this.projectiles.isBeamClashActive();this.player.setFirstPersonVisualMode(t),e||(this.fpCurrentRoll=0),this.updateCamera(.016,!1,!0)}toggleFirstPerson(){this.setFirstPerson(!this.sandbox.firstPerson)}swapGrimoireDeck(){const e=this.grimoire.swapActiveDeck(),t=this.grimoire.getDeck(e);return this.player.triggerGrimoireSwapVfx(e),this.audio.playGrimoireSwap(e==="B"),this.post.addChromaPunch(.45),this.pushEpicNotice(`GRIMOIRE · ${t.name}`,e==="B"?"violet":"cyan",1.35),e}setActiveGrimoireDeck(e){if(!this.grimoire.setActiveDeck(e))return;const i=this.grimoire.getDeck(e);this.player.triggerGrimoireSwapVfx(e),this.audio.playGrimoireSwap(e==="B"),this.post.addChromaPunch(.45),this.pushEpicNotice(`GRIMOIRE · ${i.name}`,e==="B"?"violet":"cyan",1.35)}triggerImpactFrame(e,t,i){this.sandbox.impactFrames&&(this.post.triggerImpactFrame(e,t,i,this.camera),this.audio.playImpactFrameSnap())}executeDismantle(e){const{origin:t,direction:i,planeNormal:n,tiltRad:s,isOvercharge:a}=e,r=this.monolithSlicer.sliceObstaclesAlongBlade(this.world.obstacles,t,i,n,520,a?96:80);this.projectiles.severEnemyProjectilesAlongPlane(t,i,n,420,a?68:54);let l=!1;if(!this.boss.isDefeated()){const c=this.boss.pos.clone().sub(t),h=c.dot(i),u=new x().crossVectors(i,n).normalize(),d=Math.abs(c.dot(u)),f=Math.abs(c.dot(n));h>0&&h<440&&d<=(a?64:52)&&f<=this.boss.radius+8.5&&(l=this.boss.takeDismantleHit(a?215:180,i),l&&this.dismantleVfx.spawnSeveranceFlash(this.boss.pos,u,n,1.85))}this.dismantleVfx.spawnReleaseSlash(t,i,n,r.slicePoints),this.sandbox.impactFrames?this.post.triggerDismantleImpact(s,.24):(this.post.addChromaPunch(1.55),this.post.addFlash(.28)),this.triggerHitstop(.115),this.addCameraShake(r.slicedCount>0||l?1.85:1.35),this.audio.playDismantleRelease(r.slicedCount),l&&r.slicedCount>0?this.pushEpicNotice(`DISMANTLE · BOSS & ${r.slicedCount} MONOLITHS!`,"crimson",1.9):r.slicedCount>=2?this.pushEpicNotice(`DISMANTLE · ${r.slicedCount} MONOLITHS SEVERED!`,"crimson",1.8):l?this.pushEpicNotice("DISMANTLE · SEVERED!","crimson",1.7):r.slicedCount===1?this.pushEpicNotice("DISMANTLE · MONOLITH SPLIT!","crimson",1.65):this.pushEpicNotice("DISMANTLE","crimson",1.3)}executeCleave(e){const{origin:t,direction:i,slashIndex:n,isOvercharge:s}=e,a=s?74:58,r=280,l=t.clone().addScaledVector(i,2.4);this.cleaveVfx.spawnShockRing(l,i,.8,s?4.8:3.4,s);let c=1/0,h=null;if(!this.boss.isDefeated()){const E=this.boss.pos.clone().sub(t),w=E.dot(i),C=this.boss.radius+4.2;if(w>0&&w<r){const b=E.lengthSq()-w*w;b<=C*C&&(c=Math.max(1.5,w-Math.sqrt(Math.max(0,C*C-b))),h=t.clone().addScaledVector(i,c))}const R=this.player.pos.distanceTo(this.boss.pos);R<=a*.65&&E.normalize().dot(i)>.5&&(c=Math.min(c,R),h=this.boss.pos.clone())}const u=this.world.raycast(t,i,r),d=u?u.distance:1/0,f=h!==null&&c<=d;if((f?c:d)<=a){this.audio.playCleaveWebEtch(s);const E=f&&h?h:u.point,w=[.62,-.62,.16,-.88];if(this.cleaveVfx.spawnRangedSlash(t,E,w[n%w.length],s),f&&h){const C=t.clone().sub(this.boss.pos).normalize(),R=i.clone();return this.cleaveVfx.spawnSpiderwebGrid({point:this.boss.pos.clone(),normal:C,size:s?26:21,isBossWeb:!0,overcharge:s,detonateDelay:.22,duration:s?.92:.8,trackTarget:()=>this.boss.isDefeated()?null:this.boss.pos,onDetonate:()=>{if(this.boss.isDefeated())return;const b=this.boss.takeCleaveHit(30,R,!0,s);b.hit&&(this.cleaveVfx.spawnMalevolentSlashBurst(this.boss.pos.clone(),s?24:19,s,s?8:6),this.cleaveVfx.spawnShockRing(this.boss.pos.clone(),C,3.5,s?24:18,s),this.projectiles.deflectEnemyProjectilesInSphere(this.boss.pos,13.5),this.audio.playCleaveShatter(!0,s),this.addCameraShake(b.staggered?1.05:s?.62:.44),this.post.addChromaPunch(b.staggered?1.15:s?.72:.48),this.post.addFlash(s?.14:.08),b.staggered?(this.triggerHitstop(.06),this.pushEpicNotice("TRUE CLEAVE · STAGGER BREAK!","crimson",1.45)):s&&(this.triggerHitstop(.028),n%2===0&&this.pushEpicNotice("OVERCHARGED CLEAVE · SPIDERWEB!","crimson",1.15)))}}),!0}if(u){const C=u.point.clone(),R=u.normal.clone().normalize();return this.cleaveVfx.spawnSpiderwebGrid({point:C,normal:R,size:s?32:24,isBossWeb:!1,overcharge:s,detonateDelay:.23,duration:s?.96:.84,onDetonate:()=>{this.cleaveVfx.spawnCubeShatter(C,R,s),this.cleaveVfx.spawnMalevolentSlashBurst(C,s?22:17,s,5),this.cleaveVfx.spawnShockRing(C,R,3,s?25:19,s),this.destruction.spawnCrater(C,R,s?6.5:4.8),this.explosions.spawn(C,s?7.5:5.4,.38,"energy_clash"),this.projectiles.deflectEnemyProjectilesInSphere(C,12),this.audio.playCleaveShatter(!1,s),this.addCameraShake(s?.48:.34),this.post.addChromaPunch(s?.5:.32)}}),!0}}const v=f&&h?h:u?u.point.clone():t.clone().addScaledVector(i,185),g=[.6,-.6,.14,-.92,.92,-.18],p=g[n%g.length];this.cleaveVfx.spawnRangedSlash(t,v,p,s),this.audio.playCleaveRazor(s);const M=Math.abs(i.y)<.9?new x(0,1,0):new x(1,0,0),y=new x().crossVectors(i,M).normalize(),S=new x().crossVectors(y,i).normalize().applyAxisAngle(i,p);if(this.projectiles.severEnemyProjectilesAlongPlane(t,i,S,Math.min(r,t.distanceTo(v)+8),s?9.5:7),f&&h){const E=t.clone().sub(this.boss.pos).normalize(),w=this.boss.takeCleaveHit(15,i,!1,s);w.hit&&(this.cleaveVfx.spawnMalevolentSlashBurst(h,s?16:12.5,s,4),this.cleaveVfx.spawnSpiderwebGrid({point:this.boss.pos.clone(),normal:E,size:13,isBossWeb:!1,overcharge:s,detonateDelay:.12,duration:.48,trackTarget:()=>this.boss.isDefeated()?null:this.boss.pos}),this.addCameraShake(w.staggered?.72:.18),w.staggered&&this.pushEpicNotice("CLEAVE · BOSS STAGGERED!","crimson",1.35))}else if(u){const E=u.point.clone(),w=u.normal.clone().normalize();this.cleaveVfx.spawnSpiderwebGrid({point:E,normal:w,size:14.5,isBossWeb:!1,overcharge:s,detonateDelay:.14,duration:.56,onDetonate:()=>{this.cleaveVfx.spawnCubeShatter(E,w,s,10),this.cleaveVfx.spawnCrossSlashFlash(E,11.5,s),this.destruction.spawnCrater(E,w,2.8)}})}return!1}triggerHitstop(e){this.hitstopTimer=Math.max(this.hitstopTimer,e)}addCameraShake(e){this.cameraShake=Math.min(2.6,this.cameraShake+e)}pushEpicNotice(e,t="cyan",i=1.65){this.epicNoticeSeq++,this.epicNotice={id:this.epicNoticeSeq,text:e,tone:t},this.epicNoticeTimer=i}handleResize=()=>{const e=this.renderer.domElement.parentElement,t=e?.clientWidth||window.innerWidth,i=e?.clientHeight||window.innerHeight,n=this.getEffectiveDpr(this.sandbox.graphicsQuality);this.camera.aspect=t/i,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(n),this.renderer.setSize(t,i),this.post.resize(Math.floor(t*n),Math.floor(i*n))};loop=e=>{this.rafId=requestAnimationFrame(this.loop);const t=Math.min(.04,Math.max(5e-4,(e-this.lastTime)/1e3));this.lastTime=e,this.fpsFrames++,this.fpsAccum+=t,this.fpsAccum>=.4&&(this.currentFps=Math.round(this.fpsFrames/this.fpsAccum),this.fpsFrames=0,this.fpsAccum=0),this.input.wasKeyPressed("KeyR")&&this.resetMatch(),this.input.wasKeyPressed("KeyT")&&this.input.isPlayActive&&(this.sandbox.slowMo=!this.sandbox.slowMo),this.input.wasKeyPressed("Tab")&&this.input.isPlayActive&&(this.sandbox.targetLock=!this.sandbox.targetLock),this.input.wasKeyPressed("KeyV")&&this.input.isPlayActive&&this.toggleFirstPerson(),this.input.wasDeckSwapPressed()&&this.input.isPlayActive&&this.swapGrimoireDeck(),this.post.update(t),this.cameraShake=Math.max(0,this.cameraShake-t*4.2),this.epicNoticeTimer>0&&(this.epicNoticeTimer=Math.max(0,this.epicNoticeTimer-t),this.epicNoticeTimer<=0&&(this.epicNotice=null));let i=t;if(this.hitstopTimer>0?(this.hitstopTimer=Math.max(0,this.hitstopTimer-t),i=0,this.hitstopTimer<=0&&(this.player.releaseQueuedLaunch(),this.boss.releaseQueuedLaunch(),i=t)):this.perfectDodgeSlowTimer>0?(this.perfectDodgeSlowTimer=Math.max(0,this.perfectDodgeSlowTimer-t),i=t*.28):this.player.isBlinkAiming()?i=t*.22:this.sandbox.slowMo&&(i=t*.34),this.post.setBlinkAimTint(this.player.isBlinkAiming()?1:0),this.blinkFovPunch=Math.max(0,this.blinkFovPunch-t*72),i>0&&this.world.update(i),this.input.isPlayActive){const n=this.sandbox.firstPerson&&!this.projectiles.isBeamClashActive();if(this.player.setFirstPersonVisualMode(n),this.matchStatus==="playing"){if(this.duelTime+=t,i>0){this.player.update(i,t,this.input,this.camera,this.boss.pos,!this.boss.isDefeated(),this.sandbox),this.boss.update(i,this.camera.position,this.player.pos,this.player.vel,this.sandbox);const s=this.input.isFireHeld()||this.input.isBeamChargeHeld(),a=this.input.wasClashTapPressed(),r=this.sandbox.bossDifficulty==="hyper"?1.24:this.sandbox.bossDifficulty==="zen"?.78:1,l=this.projectiles.stepBeamClash(i,s,a,this.boss.phase,this.player.pos,this.boss.pos,r);l.justStarted&&(this.addCameraShake(1.15),this.post.addChromaPunch(1.1),this.post.addFlash(.24)),l.active&&(this.cameraShake=Math.max(this.cameraShake,.32)),l.outcome!=="none"&&(l.outcome==="player_win"?(this.beamClashWins++,this.pushEpicNotice("CLASH VICTORY!","gold",1.85)):l.outcome==="draw"&&this.pushEpicNotice("BEAM CLASH DRAW!","cyan",1.5),this.audio.playBeamClashFinish(l.outcome==="player_win"),this.player.onBeamClashOutcome(l.outcome,l.clashPoint,this.boss.pos,this.sandbox),this.boss.onBeamClashOutcome(l.outcome,l.clashPoint,this.player.pos)),this.player.interceptIncomingBeamsImmediate(this.sandbox),this.projectiles.update(i,this.camera.position,this.player.pos,this.boss.pos,this.blinkVfx.getActiveDecoyPosition(),()=>{this.blinkVfx.shatterDecoy(),this.audio.playDecoyShatter(),this.pushEpicNotice("DECOY BAITED!","violet",1.25)})}this.boss.isDefeated()?this.matchStatus="victory":this.player.hp<=0&&(this.matchStatus="defeat",this.explosions.spawn(this.player.pos,9.5,1),this.audio.playExplosion(1.6),this.triggerImpactFrame("halftone",.17,this.player.pos))}else i>0&&(this.projectiles.update(i*.45,this.camera.position,this.player.pos,this.boss.pos),this.audio.updateWind(0));i>0&&(this.destruction.update(i),this.monolithSlicer.update(i),this.hexShields.update(i),this.explosions.update(i,this.camera.position),this.sonicBooms.update(i),this.dismantleVfx.update(i),this.cleaveVfx.update(i,this.camera.position),this.blinkVfx.update(t,this.camera.position)),this.updateCamera(t,!0)}else{this.player.setFirstPersonVisualMode(!1),this.demoOrbitTime+=t,this.boss.syncIdleVisuals(t,this.player.pos),this.destruction.update(t),this.monolithSlicer.update(t),this.hexShields.update(t),this.explosions.update(t,this.camera.position),this.sonicBooms.update(t),this.dismantleVfx.update(t),this.cleaveVfx.update(t,this.camera.position),this.blinkVfx.update(t,this.camera.position),this.audio.updateWind(0);const n=Math.sin(this.demoOrbitTime*.25)*.24,s=this.camera.aspect<1?24:21;this.camera.position.set(this.player.pos.x+Math.sin(n)*s,this.player.pos.y+6.8+Math.sin(this.demoOrbitTime*.5)*.6,this.player.pos.z+Math.cos(n)*s),this.camera.lookAt(0,17,-28),this.post.setSpeedLines(0)}this.post.render(this.scene,this.camera),this.input.endFrame(),this.onHudUpdate?.({playerHp:this.player.hp,playerMaxHp:this.player.maxHp,playerMana:this.player.mana,playerMaxMana:this.player.maxMana,dashCooldownRatio:this.player.getDashCooldownRatio(),salvoCooldownRatio:this.player.getSalvoCooldownRatio(),salvoActive:this.player.isSalvoActive(),blinkCooldownRatio:this.player.getBlinkCooldownRatio(),blinkCharges:this.player.getBlinkCharges(),blinkMaxCharges:this.player.getBlinkMaxCharges(),isFlying:this.player.isFlying(),isSliding:this.player.isSliding(),beamChargeRatio:this.player.getHeavyChargeRatio(),playerLaunched:this.player.isLaunched(),nearWallForKick:this.player.nearWallForKick,perfectDodgeTimer:this.player.perfectDodgeTimer,beamClashActive:this.projectiles.isBeamClashActive(),beamClashProgress:this.projectiles.getBeamClashProgress(),autoDeflectCount:this.player.autoDeflectCount,perfectDodgeCount:this.player.perfectDodgeCount,wallKickCount:this.player.wallKickCount,beamClashWins:this.beamClashWins,duelTime:this.duelTime,bossDifficulty:this.sandbox.bossDifficulty,speed:Math.round(this.player.vel.length()),bossHp:this.boss.hp,bossMaxHp:this.boss.maxHp,bossPhase:this.boss.phase,bossStateLabel:this.boss.stateLabel,bossTelegraphWarning:this.boss.isTelegraphingBigAttack,matchStatus:this.matchStatus,fps:this.currentFps,locked:this.input.isPlayActive,targetLock:this.sandbox.targetLock,firstPerson:this.sandbox.firstPerson,ragdollCamera:this.sandbox.ragdollCamera,slowMo:this.sandbox.slowMo,autoDefense:this.sandbox.autoDefense,epicNotice:this.epicNotice,grimoire:this.grimoire.buildActiveHudSnapshot()})};updateCamera(e,t,i=!1){const n=this.player.getCameraForward(),s=this.player.getCameraRight(),a=this.player.vel.length(),r=this.player.isLaunched(),l=this.projectiles.isBeamClashActive(),c=this.camera.aspect<.95,h=this.sandbox.firstPerson&&!l,u=this.sandbox.baseFov,d=h?Math.min(112,u+(c?12:8)):Math.min(108,u+(c?4:0)),f=r?(this.player.launchHeavy?14:8)*Math.max(0,1-this.player.launchElapsed*.9):0,m=l?6:0,v=h?z.clamp((a-22)*.26,0,22):z.clamp((a-28)*.3,0,18),g=d+v+f+m+this.blinkFovPunch,p=z.lerp(this.currentFov,g,1-Math.exp(-9*e));Math.abs(p-this.currentFov)>.01&&(this.currentFov=p,this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix());const M=l?.62:z.clamp((a-(h?32:36))/48,0,1);if(this.post.setSpeedLines(M),h){this.fpBobTime+=e;const O=this.sandbox.ragdollCamera&&this.player.ragdollBlend>.005,X=O?this.player.ragdollBlend:0,Y=z.clamp(1-a/42,0,1)*(1-X),j=Math.sin(this.fpBobTime*2.6)*.055*Y,W=Math.cos(this.fpBobTime*1.3)*.03*Y,le=this.player.getFirstPersonCameraOffsetY()*(1-X),pe=z.lerp(.85,.28,X)+le,be=this.player.pos.clone().add(new x(0,pe+j,0)).addScaledVector(s,W),Le=this.player.vel.dot(s);let We=z.clamp(-Le*.0021,-.105,.105);if(r&&!this.sandbox.ragdollCamera){const we=Math.max(0,1-this.player.launchElapsed*.65);We=(Le>=0?1:-1)*(this.player.launchHeavy?.28:.18)*we}this.fpCurrentRoll=i?We:z.lerp(this.fpCurrentRoll,We,1-Math.exp(-10.5*e)),this.currentCamPos.copy(be),this.currentLookTarget.copy(be).addScaledVector(n,58);const $=be.clone();let se=0,Se=0,ce=0;if(t&&this.cameraShake>.005){const we=this.cameraShake*this.cameraShake;$.x+=(Math.random()-.5)*we*.24,$.y+=(Math.random()-.5)*we*.24,$.z+=(Math.random()-.5)*we*.24,se=(Math.random()-.5)*we*.022,Se=(Math.random()-.5)*we*.022,ce=(Math.random()-.5)*we*.036}const de=this.player.getFirstPersonPitchKick();this.camera.position.copy($),this.fpEulerTmp.set(z.clamp(this.player.pitch+de+Se,-1.42,1.42),this.player.yaw+se,this.fpCurrentRoll+ce,"YXZ"),this.fpBaseQuat.setFromEuler(this.fpEulerTmp),O?(this.fpEulerTmp.set(Se*1.4,se*1.4,ce*1.6,"YXZ"),this.fpShakeQuat.setFromEuler(this.fpEulerTmp),this.fpRagdollQuat.copy(this.player.ragdollQuat).multiply(this.fpShakeQuat),this.camera.quaternion.copy(this.fpBaseQuat).slerp(this.fpRagdollQuat,X)):this.camera.quaternion.copy(this.fpBaseQuat);return}this.fpCurrentRoll=0;const y=c?25:21.5,S=z.clamp((a-42)*.14,0,11.5),E=r?z.clamp(this.player.launchElapsed/.72,0,1):1,w=r?(this.player.launchHeavy?36:22)*(1-E*.25):0,C=y+S+w;this.currentCamDist=i?C:z.lerp(this.currentCamDist,C,1-Math.exp(-(r?4.2:5.4)*e));const R=r?4.8+(1-E)*4.2:4.4,b=this.player.pos.clone().add(new x(0,R,0)).addScaledVector(s,.35),_=n.clone().negate();let k,B;if(l){const O=this.boss.pos.clone().sub(this.player.pos),X=Math.max(12,O.length());O.divideScalar(X);const Y=new x().crossVectors(O,new x(0,1,0));Y.lengthSq()<.01&&Y.set(1,0,0),Y.normalize();const j=this.projectiles.clashPoint.clone(),W=this.player.pos.clone().lerp(j,.36),le=z.clamp(X*.36,18,34),pe=c?20:16;k=W.clone().addScaledVector(Y,le).addScaledVector(O,-pe).add(new x(0,6.5,0)),k.y<3.5&&(k.y=3.5),B=j.clone()}else{const O=this.world.raycast(b,_,this.currentCamDist),X=O?Math.max(5.5,O.distance-.85):this.currentCamDist;k=b.clone().addScaledVector(_,X),k.y<2.6&&(k.y=2.6),B=r?this.player.pos.clone().add(new x(0,1.4,0)).lerp(b.clone().addScaledVector(n,32),E*.22):b.clone().addScaledVector(n,58)}if(i)this.currentCamPos.copy(k),this.currentLookTarget.copy(B);else{let O=l?7.5:18;if(r){const Y=this.player.launchHeavy?1.55:2.6;O=z.lerp(Y,6.8,E*E)}const X=l?14:r?18:22;this.currentCamPos.lerp(k,1-Math.exp(-O*e)),this.currentLookTarget.lerp(B,1-Math.exp(-X*e))}const I=this.currentCamPos.clone();if(t&&this.cameraShake>.005){const O=this.cameraShake*this.cameraShake*.48;I.x+=(Math.random()-.5)*O,I.y+=(Math.random()-.5)*O,I.z+=(Math.random()-.5)*O}this.camera.position.copy(I),this.camera.lookAt(this.currentLookTarget)}dispose(){cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.handleResize),this.input.dispose(),this.post.dispose(),this.renderer.dispose()}}class uv{container;grimoire;onActivateDeck;onPlaySfx;editingDeck="A";filterSlot="all";selectedSpellId="zoltraak_rapid";constructor(e,t,i,n){this.container=e,this.grimoire=t,this.onActivateDeck=i,this.onPlaySfx=n,this.editingDeck=t.getActiveDeckId(),this.grimoire.subscribe(()=>this.render()),this.container.addEventListener("click",this.handleClick),this.render()}syncEditingDeckToActive(){this.editingDeck=this.grimoire.getActiveDeckId(),this.render()}handleClick=e=>{const t=e.target?.closest("[data-g-action]");if(!t)return;const i=t.dataset.gAction;if(i==="select-deck"){const n=t.dataset.deck==="B"?"B":"A";this.editingDeck=n,this.onPlaySfx(n==="B"),this.render();return}if(i==="activate-deck"){const n=t.dataset.deck==="B"?"B":"A";this.editingDeck=n,this.onActivateDeck(n),this.render();return}if(i==="copy-deck"){const n=this.editingDeck==="A"?"B":"A";this.grimoire.copyDeck(this.editingDeck,n),this.onPlaySfx(n==="B");return}if(i==="reset-deck"){this.grimoire.resetDeck(this.editingDeck),this.onPlaySfx(this.editingDeck==="B");return}if(i==="focus-slot"){const n=t.dataset.slot;if(!n)return;this.filterSlot=this.filterSlot===n?"all":n;const a=this.grimoire.getDeck(this.editingDeck).slots[n];if(a)this.selectedSpellId=a;else{const r=rs.find(l=>l.slot===n);r&&(this.selectedSpellId=r.id)}this.render();return}if(i==="clear-slot"){e.stopPropagation();const n=t.dataset.slot;if(!n)return;this.grimoire.clearSlot(this.editingDeck,n),this.onPlaySfx(this.editingDeck==="B");return}if(i==="filter-slot"){const n=t.dataset.slot;if(!n)return;this.filterSlot=n;const s=this.getFilteredSpells();s.length>0&&!s.some(a=>a.id===this.selectedSpellId)&&(this.selectedSpellId=s[0].id),this.render();return}if(i==="select-spell"){const n=t.dataset.spell;if(!n||!(n in Dt))return;this.selectedSpellId=n,this.render();return}if(i==="toggle-equip"){const n=t.dataset.deck==="B"?"B":"A",s=t.dataset.spell;if(!s||!(s in Dt))return;this.grimoire.toggleSpellInDeck(n,s),this.onPlaySfx(n==="B")}};getFilteredSpells(){return this.filterSlot==="all"?rs:rs.filter(e=>e.slot===this.filterSlot)}render(){const e=this.grimoire.getState(),t=e.decks[this.editingDeck],i=this.editingDeck==="A"?"B":"A",n=e.activeDeck===this.editingDeck,s=this.getFilteredSpells(),a=Dt[this.selectedSpellId]??rs[0],r=e.decks.A,l=e.decks.B,c=r.slots[a.slot]===a.id,h=l.slots[a.slot]===a.id,u=["A","B"].map(y=>{const S=e.decks[y],E=Fn.filter(R=>S.slots[R]!==null).length,w=this.editingDeck===y,C=e.activeDeck===y;return`
          <button
            type="button"
            class="g-deck-tab ${w?"editing":""} ${y==="B"?"deck-b":"deck-a"}"
            data-g-action="select-deck"
            data-deck="${y}"
          >
            <div class="g-deck-tab-top">
              <span class="g-deck-name">${S.name}</span>
              ${C?'<span class="g-live-badge">● AKTIF</span>':'<span class="g-standby-badge">QUICK-SWAP</span>'}
            </div>
            <div class="g-deck-tab-sub">
              <span>${E}/4 Slot Terisi</span>
              <span class="g-deck-swap-hint">${y==="A"?"Cyan Resonance":"Eclipse Resonance"}</span>
            </div>
          </button>
        `}).join(""),d=Fn.map(y=>{const S=us[y],E=t.slots[y],w=E?Dt[E]:null,C=this.filterSlot===y,R=w!==null&&w.id===a.id;return`
        <div
          class="g-slot-card ${w?"filled":"empty"} ${C?"filtered":""} ${R?"viewing":""}"
          style="--slot-accent:${w?w.colorHex:S.accentHex}"
          data-g-action="focus-slot"
          data-slot="${y}"
          role="button"
          tabindex="0"
        >
          <div class="g-slot-head">
            <span class="g-slot-roman">${S.roman} · ${S.label}</span>
            ${w?`<button type="button" class="g-slot-clear" title="Kosongkan slot ini" data-g-action="clear-slot" data-slot="${y}">×</button>`:`<span class="g-slot-key">${S.mobileBtn}</span>`}
          </div>
          <div class="g-slot-body">
            <div class="g-slot-sigil">
              ${w?sa(w.sigilVariant,w.colorHex,w.accentHex):sa("empty",S.accentHex)}
            </div>
            <div class="g-slot-info">
              <div class="g-slot-spell-name">${w?w.name:"Slot Kosong"}</div>
              <div class="g-slot-bind">${S.mobileBtn} · ${S.pcKey}</div>
            </div>
          </div>
        </div>
      `}).join(""),f=[{id:"all",label:"SEMUA"},...Fn.map(y=>({id:y,label:us[y].label}))].map(y=>`
        <button
          type="button"
          class="g-filter-pill ${this.filterSlot===y.id?"active":""}"
          data-g-action="filter-slot"
          data-slot="${y.id}"
        >${y.label}</button>`).join(""),m=s.map(y=>{const S=us[y.slot],E=r.slots[y.slot]===y.id,w=l.slots[y.slot]===y.id;return`
          <button
            type="button"
            class="g-spell-item ${y.id===a.id?"selected":""}"
            style="--spell-col:${y.colorHex};--spell-acc:${y.accentHex}"
            data-g-action="select-spell"
            data-spell="${y.id}"
          >
            <div class="g-spell-item-sigil">
              ${sa(y.sigilVariant,y.colorHex,y.accentHex)}
            </div>
            <div class="g-spell-item-main">
              <div class="g-spell-item-top">
                <span class="g-spell-item-name">${y.name}</span>
                <span class="g-spell-item-slot">${S.label}</span>
              </div>
              <div class="g-spell-item-meta">
                <span>${y.element}</span>
                <span>·</span>
                <span>${y.castType}</span>
              </div>
              <div class="g-spell-item-badges">
                ${E?'<span class="g-deck-pip pip-a">DECK A</span>':""}
                ${w?'<span class="g-deck-pip pip-b">DECK B</span>':""}
                ${!E&&!w?'<span class="g-deck-pip pip-none">TERBUKA</span>':""}
              </div>
            </div>
          </button>
        `}).join(""),v=us[a.slot],p=[{label:"DAYA HANCUR",value:a.stats.power},{label:"KECEPATAN",value:a.stats.speed},{label:"KONTROL",value:a.stats.control},{label:"STAGGER",value:a.stats.impact}].map(y=>`
        <div class="g-stat-row">
          <span class="g-stat-label">${y.label}</span>
          <div class="g-stat-track">
            <div class="g-stat-fill" style="width:${y.value}%"></div>
          </div>
          <span class="g-stat-num">${y.value}</span>
        </div>
      `).join(""),M=a.guide.mechanics.map(y=>`<li><span class="g-rune-bullet">✦</span><span>${y}</span></li>`).join("");this.container.innerHTML=`
      <div class="grimoire-shell">
        <!-- Header Dual-Deck Bar -->
        <div class="g-topbar">
          <div class="g-deck-tabs">${u}</div>
          <div class="g-deck-tools">
            ${n?'<span class="g-quickswap-chip">QUICK-SWAP: Z / 1 / SCROLL · HP: DECK</span>':`<button type="button" class="g-tool-btn primary" data-g-action="activate-deck" data-deck="${this.editingDeck}">AKTIFKAN DECK ${this.editingDeck}</button>`}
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
              <h3>ARCANUM INDEX <span class="g-count-pill">${rs.length} TERBUKA</span></h3>
              <div class="g-filter-bar">${f}</div>
            </div>
            <div class="g-spell-list">${m}</div>
          </div>

          <!-- Right: Illuminated Spell Folio -->
          <div class="g-folio-col" style="--spell-col:${a.colorHex};--spell-acc:${a.accentHex}">
            <div class="g-folio-hero">
              <div class="g-folio-emblem">
                <div class="g-folio-halo"></div>
                ${sa(a.sigilVariant,a.colorHex,a.accentHex)}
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

            <div class="g-folio-stats">${p}</div>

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
              <ul class="g-mechanics-list">${M}</ul>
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
    `}}const dv=document.getElementById("game-root"),dh=document.getElementById("menu-overlay"),fv=dh.querySelector(".menu-card"),pv=document.getElementById("grimoire-root"),fh=document.getElementById("btn-play"),mv=document.getElementById("btn-reset"),gv=document.getElementById("btn-fullscreen"),vv=document.getElementById("btn-rematch"),xv=document.getElementById("boss-hp-fill"),yv=document.getElementById("boss-phase"),Mv=document.getElementById("boss-state"),aa=document.getElementById("beam-warning"),pc=document.getElementById("launch-warning"),Sv=document.getElementById("perfect-dodge-badge"),mo=document.getElementById("epic-notify"),_v=document.getElementById("clash-bar-wrap"),bv=document.getElementById("clash-fill-player"),wv=document.getElementById("reticle-charge"),Tv=document.getElementById("player-hp-fill"),Av=document.getElementById("player-hp-text"),Ev=document.getElementById("player-mana-fill"),Cv=document.getElementById("player-mana-text"),En=document.getElementById("pill-mode"),mc=document.getElementById("pill-autodef"),or=document.getElementById("btn-hud-pov"),rr=document.getElementById("btn-hud-lock"),Rv=document.getElementById("btn-hud-reset"),Pv=document.getElementById("btn-hud-menu"),lr=document.getElementById("hud-dock-deck-btn"),kv=document.getElementById("hud-dock-deck-label"),Dv=document.getElementById("gdock-slot-primary"),Lv=document.getElementById("gdock-slot-heavy"),Iv=document.getElementById("gdock-slot-signature"),Bv=document.getElementById("gdock-slot-utility"),Fv=document.getElementById("gdock-label-primary"),Uv=document.getElementById("gdock-label-heavy"),Nv=document.getElementById("gdock-label-signature"),Ov=document.getElementById("gdock-label-utility"),Ii=document.getElementById("gdock-stat-salvo"),Cn=document.getElementById("gdock-stat-blink"),oa=document.getElementById("gdock-stat-dash"),gc=document.getElementById("match-banner"),vc=document.getElementById("banner-rank"),ra=document.getElementById("banner-title"),xc=document.getElementById("banner-sub"),zv=document.getElementById("stat-end-time"),Vv=document.getElementById("stat-end-deflects"),Gv=document.getElementById("stat-end-dodges"),Hv=document.getElementById("stat-end-wallkicks"),Wv=document.getElementById("stat-end-clashes"),qv=document.getElementById("stat-end-hp"),ph=document.getElementById("diff-zen"),mh=document.getElementById("diff-normal"),gh=document.getElementById("diff-hyper"),vh=document.getElementById("theme-daylight"),xh=document.getElementById("theme-sunset"),yh=document.getElementById("theme-eclipse"),Br=document.getElementById("pov-third"),Fr=document.getElementById("pov-first"),Ur=document.getElementById("gfx-high"),Nr=document.getElementById("gfx-balanced"),Or=document.getElementById("gfx-lite"),cr=document.getElementById("tab-btn-visual"),hr=document.getElementById("tab-btn-grimoire"),ur=document.getElementById("tab-btn-controls"),Xv=document.getElementById("tab-panel-visual"),Yv=document.getElementById("tab-panel-grimoire"),Kv=document.getElementById("tab-panel-controls"),dr=document.getElementById("slider-sens"),Mh=document.getElementById("val-sens"),fr=document.getElementById("slider-fov"),Sh=document.getElementById("val-fov"),jv=document.getElementById("touch-ui"),ls=document.getElementById("touch-left-zone"),cs=document.getElementById("touch-look-zone"),_i=document.getElementById("joy-base"),go=document.getElementById("joy-knob"),wi=document.getElementById("tbtn-fire"),$v=document.getElementById("tbtn-fire-label"),gs=document.getElementById("tbtn-dash"),yc=document.getElementById("tbtn-dash-label"),ri=document.getElementById("tbtn-salvo"),la=document.getElementById("tbtn-salvo-label"),ds=document.getElementById("tbtn-blink"),vo=document.getElementById("tbtn-blink-label"),vs=document.getElementById("tbtn-deck"),Zv=document.getElementById("tbtn-deck-sub"),ga=document.getElementById("tbtn-beam"),Jv=document.getElementById("tbtn-beam-label"),Qv=document.getElementById("tbtn-up"),ex=document.getElementById("tbtn-down"),tx=document.getElementById("tbtn-up-label"),ix=document.getElementById("tbtn-down-label"),va=document.getElementById("opt-touch"),Xn=document.getElementById("opt-fpv"),wa=document.getElementById("opt-ragdoll"),_s=document.getElementById("opt-lock"),Mc=document.getElementById("opt-autodef"),Sc=document.getElementById("opt-infmana"),_c=document.getElementById("opt-godmode"),bc=document.getElementById("opt-boss"),wc=document.getElementById("opt-impact"),Tc=document.getElementById("opt-mute"),Ac=["","PHASE I","PHASE II","PHASE III"],nx=138.2;let Ec=0;function _h(o){const e=o&&he.sandbox.showTouchControls;jv.classList.toggle("hidden",!e)}function sx(o){const e=Math.max(0,Math.min(100,o.bossHp/o.bossMaxHp*100));xv.style.width=`${e.toFixed(1)}%`,yv.textContent=Ac[o.bossPhase],Mv.textContent=o.bossStateLabel,aa.classList.toggle("hidden",!o.bossTelegraphWarning||o.beamClashActive||o.matchStatus!=="playing"),o.bossTelegraphWarning&&(o.bossStateLabel.includes("CAGE")?aa.textContent="⚠ CROSS-LASER CAGE — DASH KELUAR!":o.bossStateLabel.includes("SKYFALL")?aa.textContent="⚠ SKYFALL METEOR RAIN — HINDARI LANGIT!":aa.textContent="⚠ CATACLYSM BLAST — AIR-DASH!"),pc.classList.toggle("hidden",!o.playerLaunched||o.matchStatus!=="playing"),o.playerLaunched&&(pc.textContent=o.nearWallForKick?"DEKAT DINDING — TEKAN DASH UNTUK WALL-KICK!":"TERHEMPAS — TEKAN DASH UNTUK RECOVERY!"),Sv.classList.toggle("hidden",o.perfectDodgeTimer<=0||o.beamClashActive||o.matchStatus!=="playing");const t=o.epicNotice!==null&&o.matchStatus==="playing";if(mo.classList.toggle("hidden",!t),o.epicNotice&&o.epicNotice.id!==Ec&&(Ec=o.epicNotice.id,mo.textContent=o.epicNotice.text,mo.className=`epic-notify tone-${o.epicNotice.tone}`),ga.classList.toggle("overcharged",o.perfectDodgeTimer>0),_v.classList.toggle("hidden",!o.beamClashActive||o.matchStatus!=="playing"),o.beamClashActive){const u=Math.max(0,Math.min(100,o.beamClashProgress*100));bv.style.width=`${u.toFixed(1)}%`}const i=Math.max(0,Math.min(100,o.playerHp/o.playerMaxHp*100));Tv.style.width=`${i.toFixed(1)}%`,Av.textContent=`${Math.ceil(o.playerHp)}`;const n=Math.max(0,Math.min(100,o.playerMana/o.playerMaxMana*100));Ev.style.width=`${n.toFixed(1)}%`,Cv.textContent=`${Math.round(o.playerMana)}`;const s=nx*(1-o.beamChargeRatio);wv.setAttribute("stroke-dashoffset",s.toFixed(1)),o.isFlying?(En.textContent="FLIGHT",En.className="pill pill-flight"):o.isSliding?(En.textContent="SLIDE",En.className="pill pill-slide"):(En.textContent="GROUND · +50% MP",En.className="pill pill-ground"),mc.textContent=o.autoDefense?"HEX ON":"HEX OFF",mc.className=o.autoDefense?"pill pill-cyan":"pill pill-dim",tx.textContent=o.isFlying?"NAIK":"JUMP",ix.textContent=o.isFlying?"TURUN":"SLIDE",or.classList.toggle("active",o.firstPerson),or.textContent=o.firstPerson?"1ST":"3RD",Xn.checked=o.firstPerson,wa.checked=o.ragdollCamera,Br.classList.toggle("active",!o.firstPerson),Fr.classList.toggle("active",o.firstPerson),rr.classList.toggle("active",o.targetLock),rr.textContent=o.targetLock?"LOCK":"FREE",_s.checked=o.targetLock;const a=o.grimoire,r=a.activeDeck==="B";lr.classList.toggle("deck-a",!r),lr.classList.toggle("deck-b",r),kv.textContent=`DECK ${a.activeDeck}`,vs.classList.toggle("deck-a",!r),vs.classList.toggle("deck-b",r),Zv.textContent=a.activeDeck;const l=(u,d,f)=>{u.classList.toggle("sealed",!f.equipped),u.style.setProperty("--slot-col",f.colorHex),d.textContent=f.shortLabel};l(Dv,Fv,a.slots.primary),l(Lv,Uv,a.slots.heavy),l(Iv,Nv,a.slots.signature),l(Bv,Ov,a.slots.utility),wi.classList.toggle("sealed",!a.slots.primary.equipped),wi.classList.toggle("cleave-mode",a.slots.primary.spellId==="cleave"),$v.textContent=a.slots.primary.shortLabel,ga.classList.toggle("sealed",!a.slots.heavy.equipped),ga.classList.toggle("dismantle-mode",a.slots.heavy.spellId==="dismantle"),Jv.textContent=a.slots.heavy.shortLabel;const c=a.slots.signature.equipped;if(ri.classList.toggle("sealed",!c),!c)Ii.textContent="--",Ii.className="gdock-badge on-cd",ri.classList.remove("cooldown","active-salvo"),la.textContent="SEALED";else if(o.salvoActive)Ii.textContent="FIRE",Ii.className="gdock-badge active-hot",ri.classList.remove("cooldown"),ri.classList.add("active-salvo"),la.textContent="FIRE!";else if(o.salvoCooldownRatio<=.01)Ii.textContent="RDY",Ii.className="gdock-badge",ri.classList.remove("cooldown","active-salvo"),la.textContent=a.slots.signature.shortLabel;else{const u=Math.round((1-o.salvoCooldownRatio)*100);Ii.textContent=`${u}%`,Ii.className="gdock-badge on-cd",ri.classList.add("cooldown"),ri.classList.remove("active-salvo"),la.textContent=`${u}%`}const h=a.slots.utility.equipped;if(ds.classList.toggle("sealed",!h),!h)Cn.textContent="--",Cn.className="gdock-badge on-cd",ds.classList.remove("cooldown"),vo.textContent="SEALED";else if(o.blinkCharges>0)Cn.textContent=`${o.blinkCharges}/${o.blinkMaxCharges}`,Cn.className="gdock-badge",ds.classList.remove("cooldown"),vo.textContent=`${a.slots.utility.shortLabel} ${o.blinkCharges}`;else{const u=Math.round((1-o.blinkCooldownRatio)*100);Cn.textContent=`${u}%`,Cn.className="gdock-badge on-cd",ds.classList.add("cooldown"),vo.textContent=`${u}%`}if(o.dashCooldownRatio<=.01)oa.textContent="RDY",oa.className="gdock-badge",gs.classList.remove("cooldown"),yc.textContent="DASH";else{const u=Math.round((1-o.dashCooldownRatio)*100);oa.textContent=`${u}%`,oa.className="gdock-badge on-cd",gs.classList.add("cooldown"),yc.textContent=`${u}%`}if(o.matchStatus==="playing")gc.classList.add("hidden");else{gc.classList.remove("hidden");const u=Math.floor(o.duelTime/60),d=Math.floor(o.duelTime%60),f=Math.floor(o.duelTime%1*10),m=`${String(u).padStart(2,"0")}:${String(d).padStart(2,"0")}.${f}`,v=Math.round(i);zv.textContent=m,Vv.textContent=`${o.autoDeflectCount}`,Gv.textContent=`${o.perfectDodgeCount}`,Hv.textContent=`${o.wallKickCount}`,Wv.textContent=`${o.beamClashWins}`,qv.textContent=`${v}%`;const g=o.perfectDodgeCount*8+o.beamClashWins*14+o.wallKickCount*5+Math.min(15,o.autoDeflectCount*.4),p=o.bossDifficulty==="hyper"?10:o.bossDifficulty==="zen"?-6:0;let M="C";if(o.matchStatus==="victory"){const y=Math.max(0,Math.min(25,25-Math.max(0,o.duelTime-35)*.25)),S=v*.45+y+g+p;M=S>=82?"S":S>=64?"A":S>=46?"B":"C",ra.textContent="VICTORY",ra.className="banner-title",xc.textContent=`Archmage dikalahkan · Mode ${o.bossDifficulty.toUpperCase()}`}else M=o.bossPhase===3&&g>=22?"B":"C",ra.textContent="SHATTERED",ra.className="banner-title defeat",xc.textContent=`Gugur di ${Ac[o.bossPhase]} · Ketuk REMATCH atau tekan R`;vc.textContent=M,vc.className=`banner-rank rank-${M.toLowerCase()}`}}const he=new hv(dv,sx,o=>{dh.classList.toggle("hidden",o),fh.textContent=o?"LANJUTKAN DUEL":"LANJUTKAN / MULAI DUEL",_h(o)});va.checked=he.sandbox.showTouchControls;Xn.checked=he.sandbox.firstPerson;wa.checked=he.sandbox.ragdollCamera;_s.checked=he.sandbox.targetLock;const ax=new uv(pv,he.grimoire,o=>{he.audio.unlock(),he.setActiveGrimoireDeck(o)},o=>{he.audio.unlock(),he.audio.playGrimoireSwap(o)}),zr=o=>{const e=o==="visual",t=o==="grimoire",i=o==="controls";cr.classList.toggle("active",e),cr.setAttribute("aria-selected",String(e)),Xv.classList.toggle("active",e),hr.classList.toggle("active",t),hr.setAttribute("aria-selected",String(t)),Yv.classList.toggle("active",t),ur.classList.toggle("active",i),ur.setAttribute("aria-selected",String(i)),Kv.classList.toggle("active",i),fv.classList.toggle("grimoire-wide",t),t&&ax.syncEditingDeckToActive()};cr.addEventListener("click",()=>zr("visual"));hr.addEventListener("click",()=>zr("grimoire"));ur.addEventListener("click",()=>zr("controls"));fh.addEventListener("click",()=>{he.startPlay()});mv.addEventListener("click",()=>{he.resetMatch(),he.startPlay()});vv.addEventListener("click",()=>{he.resetMatch()});gv.addEventListener("click",()=>{const o=document.documentElement;document.fullscreenElement?document.exitFullscreen?.().catch?.(()=>{}):(o.requestFullscreen?.()??o.webkitRequestFullscreen?.())?.catch?.(()=>{})});lr.addEventListener("click",o=>{o.stopPropagation(),he.audio.unlock(),he.swapGrimoireDeck()});or.addEventListener("click",o=>{o.stopPropagation(),he.toggleFirstPerson(),Xn.checked=he.sandbox.firstPerson});rr.addEventListener("click",o=>{o.stopPropagation(),he.sandbox.targetLock=!he.sandbox.targetLock,_s.checked=he.sandbox.targetLock});Rv.addEventListener("click",o=>{o.stopPropagation(),he.resetMatch()});Pv.addEventListener("click",o=>{o.stopPropagation(),he.pausePlay()});va.addEventListener("change",()=>{he.sandbox.showTouchControls=va.checked,he.input.isTouchMode=va.checked,_h(he.input.isPlayActive)});Xn.addEventListener("change",()=>{he.setFirstPerson(Xn.checked)});wa.addEventListener("change",()=>{he.sandbox.ragdollCamera=wa.checked});_s.addEventListener("change",()=>{he.sandbox.targetLock=_s.checked});Mc.addEventListener("change",()=>{he.sandbox.autoDefense=Mc.checked});Sc.addEventListener("change",()=>{he.sandbox.infiniteMana=Sc.checked});_c.addEventListener("change",()=>{he.sandbox.godMode=_c.checked});bc.addEventListener("change",()=>{he.sandbox.bossActive=bc.checked});wc.addEventListener("change",()=>{he.sandbox.impactFrames=wc.checked});Tc.addEventListener("change",()=>{he.audio.setMuted(Tc.checked)});const Vr=o=>{he.sandbox.bossDifficulty=o,ph.classList.toggle("active",o==="zen"),mh.classList.toggle("active",o==="normal"),gh.classList.toggle("active",o==="hyper")};ph.addEventListener("click",()=>Vr("zen"));mh.addEventListener("click",()=>Vr("normal"));gh.addEventListener("click",()=>Vr("hyper"));const Gr=o=>{he.setArenaTheme(o),vh.classList.toggle("active",o==="daylight"),xh.classList.toggle("active",o==="sunset"),yh.classList.toggle("active",o==="eclipse")};vh.addEventListener("click",()=>Gr("daylight"));xh.addEventListener("click",()=>Gr("sunset"));yh.addEventListener("click",()=>Gr("eclipse"));const bh=o=>{he.setFirstPerson(o),Xn.checked=o,Br.classList.toggle("active",!o),Fr.classList.toggle("active",o)};Br.addEventListener("click",()=>bh(!1));Fr.addEventListener("click",()=>bh(!0));const Hr=o=>{he.setGraphicsQuality(o),Ur.classList.toggle("active",o==="high"),Nr.classList.toggle("active",o==="balanced"),Or.classList.toggle("active",o==="lite")};Ur.addEventListener("click",()=>Hr("high"));Nr.addEventListener("click",()=>Hr("balanced"));Or.addEventListener("click",()=>Hr("lite"));Ur.classList.toggle("active",he.sandbox.graphicsQuality==="high");Nr.classList.toggle("active",he.sandbox.graphicsQuality==="balanced");Or.classList.toggle("active",he.sandbox.graphicsQuality==="lite");dr.value=he.sandbox.cameraSensitivity.toFixed(1);Mh.textContent=`${he.sandbox.cameraSensitivity.toFixed(1)}x`;dr.addEventListener("input",()=>{const o=parseFloat(dr.value);he.setCameraSensitivity(o),Mh.textContent=`${o.toFixed(1)}x`});fr.value=String(he.sandbox.baseFov);Sh.textContent=`${he.sandbox.baseFov}°`;fr.addEventListener("input",()=>{const o=Math.round(parseFloat(fr.value));he.setBaseFov(o),Sh.textContent=`${o}°`});function ca(o,e){try{o.setPointerCapture(e)}catch{}}function ox(){let o=null,e=0,t=0;const i=46,n=()=>{o=null,he.input.virtualMoveX=0,he.input.virtualMoveY=0,_i.classList.remove("active"),_i.style.left="",_i.style.top="",_i.style.bottom="",go.style.transform="translate(0px, 0px)"};ls.addEventListener("pointerdown",m=>{if(o!==null)return;m.preventDefault(),he.audio.unlock(),ca(ls,m.pointerId),o=m.pointerId,e=m.clientX,t=m.clientY;const v=_i.offsetWidth*.5||58,g=Math.max(v+8,Math.min(window.innerWidth*.45,e)),p=Math.max(v+80,Math.min(window.innerHeight-v-10,t));e=g,t=p,_i.style.left=`${g-v}px`,_i.style.top=`${p-v}px`,_i.style.bottom="auto",_i.classList.add("active"),go.style.transform="translate(0px, 0px)"}),ls.addEventListener("pointermove",m=>{if(m.pointerId!==o)return;m.preventDefault();const v=m.clientX-e,g=m.clientY-t,p=Math.hypot(v,g),M=Math.min(p,i),y=Math.atan2(g,v),S=Math.cos(y)*M,E=Math.sin(y)*M;go.style.transform=`translate(${S.toFixed(1)}px, ${E.toFixed(1)}px)`,M/i<.08?(he.input.virtualMoveX=0,he.input.virtualMoveY=0):(he.input.virtualMoveX=S/i,he.input.virtualMoveY=-E/i)}),ls.addEventListener("pointerup",m=>{m.pointerId===o&&n()}),ls.addEventListener("pointercancel",m=>{m.pointerId===o&&n()});let s=null,a=0,r=0;cs.addEventListener("pointerdown",m=>{s===null&&(m.preventDefault(),he.audio.unlock(),ca(cs,m.pointerId),s=m.pointerId,a=m.clientX,r=m.clientY)}),cs.addEventListener("pointermove",m=>{if(m.pointerId!==s)return;m.preventDefault();const v=m.clientX-a,g=m.clientY-r;a=m.clientX,r=m.clientY,he.input.addTouchLookDelta(v,g)});const l=m=>{m.pointerId===s&&(s=null)};cs.addEventListener("pointerup",l),cs.addEventListener("pointercancel",l);let c=null,h=0,u=0;wi.addEventListener("pointerdown",m=>{m.preventDefault(),m.stopPropagation(),he.audio.unlock(),ca(wi,m.pointerId),c=m.pointerId,h=m.clientX,u=m.clientY,he.input.virtualFire=!0,he.input.triggerVirtualClashTap(),wi.classList.add("pressed")}),wi.addEventListener("pointermove",m=>{if(m.pointerId!==c)return;m.preventDefault();const v=m.clientX-h,g=m.clientY-u;h=m.clientX,u=m.clientY,he.input.addTouchLookDelta(v*.85,g*.85)});const d=m=>{m.pointerId===c&&(c=null,he.input.virtualFire=!1,wi.classList.remove("pressed"))};wi.addEventListener("pointerup",d),wi.addEventListener("pointercancel",d);const f=(m,v,g)=>{let p=null;m.addEventListener("pointerdown",y=>{y.preventDefault(),y.stopPropagation(),he.audio.unlock(),ca(m,y.pointerId),p=y.pointerId,m.classList.add("pressed"),v()});const M=y=>{y.pointerId===p&&(p=null,m.classList.remove("pressed"),g())};m.addEventListener("pointerup",M),m.addEventListener("pointercancel",M)};f(ga,()=>{he.input.virtualBeam=!0,he.input.triggerVirtualClashTap()},()=>{he.input.virtualBeam=!1}),f(Qv,()=>{he.input.virtualAltY=1,he.input.triggerVirtualJump()},()=>{he.input.virtualAltY>0&&(he.input.virtualAltY=0)}),f(ex,()=>{he.input.virtualAltY=-1},()=>{he.input.virtualAltY<0&&(he.input.virtualAltY=0)}),gs.addEventListener("pointerdown",m=>{m.preventDefault(),m.stopPropagation(),he.audio.unlock(),gs.classList.add("pressed"),he.input.triggerVirtualDash(),window.setTimeout(()=>gs.classList.remove("pressed"),120)}),ri.addEventListener("pointerdown",m=>{m.preventDefault(),m.stopPropagation(),he.audio.unlock(),ri.classList.add("pressed"),he.input.triggerVirtualSalvo(),window.setTimeout(()=>ri.classList.remove("pressed"),140)}),f(ds,()=>{he.input.virtualBlinkHeld=!0,he.input.triggerVirtualBlink()},()=>{he.input.virtualBlinkHeld=!1}),vs.addEventListener("pointerdown",m=>{m.preventDefault(),m.stopPropagation(),he.audio.unlock(),vs.classList.add("pressed"),he.input.triggerVirtualDeckSwap(),window.setTimeout(()=>vs.classList.remove("pressed"),140)})}ox();window.__hean=he;
