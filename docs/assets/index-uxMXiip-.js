(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=t(n);fetch(n.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ar="172",ph=0,zr=1,mh=2,or=1,mc=2,Si=3,hi=0,Ut=1,Ke=2,Ii=0,bi=1,Je=2,Vr=3,Gr=4,gh=5,Yi=100,vh=101,xh=102,yh=103,Mh=104,Sh=200,_h=201,bh=202,wh=203,lo=204,co=205,Th=206,Eh=207,Ah=208,Ch=209,Rh=210,Ph=211,Dh=212,Lh=213,kh=214,ho=0,uo=1,fo=2,Ln=3,po=4,mo=5,go=6,vo=7,gc=0,Ih=1,Bh=2,Bi=0,Fh=1,Uh=2,Nh=3,Oh=4,zh=5,Vh=6,Gh=7,vc=300,kn=301,In=302,xo=303,yo=304,xa=306,hs=1e3,$i=1001,Mo=1002,qt=1003,Hh=1004,xs=1005,Ot=1006,Ta=1007,ji=1008,ui=1009,xc=1010,yc=1011,us=1012,rr=1013,Ji=1014,li=1015,Vn=1016,lr=1017,cr=1018,Bn=1020,Mc=35902,Sc=1021,_c=1022,Xt=1023,bc=1024,wc=1025,En=1026,Fn=1027,hr=1028,ur=1029,Tc=1030,dr=1031,fr=1033,ia=33776,na=33777,sa=33778,aa=33779,So=35840,_o=35841,bo=35842,wo=35843,To=36196,Eo=37492,Ao=37496,Co=37808,Ro=37809,Po=37810,Do=37811,Lo=37812,ko=37813,Io=37814,Bo=37815,Fo=37816,Uo=37817,No=37818,Oo=37819,zo=37820,Vo=37821,oa=36492,Go=36494,Ho=36495,Ec=36283,Wo=36284,Xo=36285,qo=36286,Wh=3200,Xh=3201,Ac=0,qh=1,ki="",jt="srgb",Un="srgb-linear",ua="linear",rt="srgb",nn=7680,Hr=519,Yh=512,Kh=513,$h=514,Cc=515,jh=516,Zh=517,Qh=518,Jh=519,Yo=35044,Wr="300 es",_i=2e3,da=2001;class Gn{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const n=this._listeners[e];if(n!==void 0){const s=n.indexOf(t);s!==-1&&n.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,e);e.target=null}}}const Pt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Xr=1234567;const An=Math.PI/180,ds=180/Math.PI;function wi(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Pt[o&255]+Pt[o>>8&255]+Pt[o>>16&255]+Pt[o>>24&255]+"-"+Pt[e&255]+Pt[e>>8&255]+"-"+Pt[e>>16&15|64]+Pt[e>>24&255]+"-"+Pt[t&63|128]+Pt[t>>8&255]+"-"+Pt[t>>16&255]+Pt[t>>24&255]+Pt[i&255]+Pt[i>>8&255]+Pt[i>>16&255]+Pt[i>>24&255]).toLowerCase()}function Ye(o,e,t){return Math.max(e,Math.min(t,o))}function pr(o,e){return(o%e+e)%e}function eu(o,e,t,i,n){return i+(o-e)*(n-i)/(t-e)}function tu(o,e,t){return o!==e?(t-o)/(e-o):0}function rs(o,e,t){return(1-t)*o+t*e}function iu(o,e,t,i){return rs(o,e,1-Math.exp(-t*i))}function nu(o,e=1){return e-Math.abs(pr(o,e*2)-e)}function su(o,e,t){return o<=e?0:o>=t?1:(o=(o-e)/(t-e),o*o*(3-2*o))}function au(o,e,t){return o<=e?0:o>=t?1:(o=(o-e)/(t-e),o*o*o*(o*(o*6-15)+10))}function ou(o,e){return o+Math.floor(Math.random()*(e-o+1))}function ru(o,e){return o+Math.random()*(e-o)}function lu(o){return o*(.5-Math.random())}function cu(o){o!==void 0&&(Xr=o);let e=Xr+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function hu(o){return o*An}function uu(o){return o*ds}function du(o){return(o&o-1)===0&&o!==0}function fu(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function pu(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function mu(o,e,t,i,n){const s=Math.cos,a=Math.sin,r=s(t/2),l=a(t/2),c=s((e+i)/2),h=a((e+i)/2),u=s((e-i)/2),d=a((e-i)/2),p=s((i-e)/2),g=a((i-e)/2);switch(n){case"XYX":o.set(r*h,l*u,l*d,r*c);break;case"YZY":o.set(l*d,r*h,l*u,r*c);break;case"ZXZ":o.set(l*u,l*d,r*h,r*c);break;case"XZX":o.set(r*h,l*g,l*p,r*c);break;case"YXY":o.set(l*p,r*h,l*g,r*c);break;case"ZYZ":o.set(l*g,l*p,r*h,r*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function ni(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function ot(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const X={DEG2RAD:An,RAD2DEG:ds,generateUUID:wi,clamp:Ye,euclideanModulo:pr,mapLinear:eu,inverseLerp:tu,lerp:rs,damp:iu,pingpong:nu,smoothstep:su,smootherstep:au,randInt:ou,randFloat:ru,randFloatSpread:lu,seededRandom:cu,degToRad:hu,radToDeg:uu,isPowerOfTwo:du,ceilPowerOfTwo:fu,floorPowerOfTwo:pu,setQuaternionFromProperEuler:mu,normalize:ot,denormalize:ni};class Re{constructor(e=0,t=0){Re.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ye(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*n+e.x,this.y=s*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Oe{constructor(e,t,i,n,s,a,r,l,c){Oe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,r,l,c)}set(e,t,i,n,s,a,r,l,c){const h=this.elements;return h[0]=e,h[1]=n,h[2]=r,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,s=this.elements,a=i[0],r=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],g=i[8],v=n[0],m=n[3],f=n[6],y=n[1],M=n[4],x=n[7],A=n[2],w=n[5],C=n[8];return s[0]=a*v+r*y+l*A,s[3]=a*m+r*M+l*w,s[6]=a*f+r*x+l*C,s[1]=c*v+h*y+u*A,s[4]=c*m+h*M+u*w,s[7]=c*f+h*x+u*C,s[2]=d*v+p*y+g*A,s[5]=d*m+p*M+g*w,s[8]=d*f+p*x+g*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],r=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*r*c-i*s*h+i*r*l+n*s*c-n*a*l}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],r=e[5],l=e[6],c=e[7],h=e[8],u=h*a-r*c,d=r*l-h*s,p=c*s-a*l,g=t*u+i*d+n*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=u*v,e[1]=(n*c-h*i)*v,e[2]=(r*i-n*a)*v,e[3]=d*v,e[4]=(h*t-n*l)*v,e[5]=(n*s-r*t)*v,e[6]=p*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,a,r){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*r)+a+e,-n*c,n*l,-n*(-c*a+l*r)+r+t,0,0,1),this}scale(e,t){return this.premultiply(Ea.makeScale(e,t)),this}rotate(e){return this.premultiply(Ea.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ea.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ea=new Oe;function Rc(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function fa(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function gu(){const o=fa("canvas");return o.style.display="block",o}const qr={};function bn(o){o in qr||(qr[o]=!0,console.warn(o))}function vu(o,e,t){return new Promise(function(i,n){function s(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:n();break;case o.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function xu(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function yu(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Yr=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kr=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mu(){const o={enabled:!0,workingColorSpace:Un,spaces:{},convert:function(n,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===rt&&(n.r=Ti(n.r),n.g=Ti(n.g),n.b=Ti(n.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===rt&&(n.r=Cn(n.r),n.g=Cn(n.g),n.b=Cn(n.b))),n},fromWorkingColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},toWorkingColorSpace:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ki?ua:this.spaces[n].transfer},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,a){return n.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return o.define({[Un]:{primaries:e,whitePoint:i,transfer:ua,toXYZ:Yr,fromXYZ:Kr,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:e,whitePoint:i,transfer:rt,toXYZ:Yr,fromXYZ:Kr,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}}),o}const tt=Mu();function Ti(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Cn(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let sn;class Su{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{sn===void 0&&(sn=fa("canvas")),sn.width=e.width,sn.height=e.height;const i=sn.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=sn}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=fa("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=Ti(s[a]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ti(t[i]/255)*255):t[i]=Ti(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let _u=0;class Pc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=wi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,r=n.length;a<r;a++)n[a].isDataTexture?s.push(Aa(n[a].image)):s.push(Aa(n[a]))}else s=Aa(n);i.url=s}return t||(e.images[this.uuid]=i),i}}function Aa(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?Su.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let bu=0;class Lt extends Gn{constructor(e=Lt.DEFAULT_IMAGE,t=Lt.DEFAULT_MAPPING,i=$i,n=$i,s=Ot,a=ji,r=Xt,l=ui,c=Lt.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=wi(),this.name="",this.source=new Pc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hs:e.x=e.x-Math.floor(e.x);break;case $i:e.x=e.x<0?0:1;break;case Mo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hs:e.y=e.y-Math.floor(e.y);break;case $i:e.y=e.y<0?0:1;break;case Mo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Lt.DEFAULT_IMAGE=null;Lt.DEFAULT_MAPPING=vc;Lt.DEFAULT_ANISOTROPY=1;class gt{constructor(e=0,t=0,i=0,n=1){gt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,x=(p+1)/2,A=(f+1)/2,w=(h+d)/4,C=(u+v)/4,R=(g+m)/4;return M>x&&M>A?M<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(M),n=w/i,s=C/i):x>A?x<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(x),i=w/n,s=R/n):A<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(A),i=C/s,n=R/s),this.set(i,n,s,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class wu extends Gn{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);const n={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ot,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Lt(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let r=0;r<a;r++)this.textures[r]=s.clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,n=e.textures.length;i<n;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new Pc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ci extends wu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Dc extends Lt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=qt,this.minFilter=qt,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Tu extends Lt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=qt,this.minFilter=qt,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Tt{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,a,r){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3];const d=s[a+0],p=s[a+1],g=s[a+2],v=s[a+3];if(r===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(r===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==d||c!==p||h!==g){let m=1-r;const f=l*d+c*p+h*g+u*v,y=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){const A=Math.sqrt(M),w=Math.atan2(A,f*y);m=Math.sin(m*w)/A,r=Math.sin(r*w)/A}const x=r*y;if(l=l*m+d*x,c=c*m+p*x,h=h*m+g*x,u=u*m+v*x,m===1-r){const A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,s,a){const r=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=s[a],d=s[a+1],p=s[a+2],g=s[a+3];return e[t]=r*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-r*p,e[t+2]=c*g+h*p+r*d-l*u,e[t+3]=h*g-r*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,n=e._y,s=e._z,a=e._order,r=Math.cos,l=Math.sin,c=r(i/2),h=r(n/2),u=r(s/2),d=l(i/2),p=l(n/2),g=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],n=t[4],s=t[8],a=t[1],r=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+r+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-n)*p}else if(i>r&&i>u){const p=2*Math.sqrt(1+i-r-u);this._w=(h-l)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(s+c)/p}else if(r>u){const p=2*Math.sqrt(1+r-i-u);this._w=(s-c)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-i-r);this._w=(a-n)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,n=e._y,s=e._z,a=e._w,r=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*r+n*c-s*l,this._y=n*h+a*l+s*r-i*c,this._z=s*h+a*c+i*l-n*r,this._w=a*h-i*r-n*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,n=this._y,s=this._z,a=this._w;let r=a*e._w+i*e._x+n*e._y+s*e._z;if(r<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,r=-r):this.copy(e),r>=1)return this._w=a,this._x=i,this._y=n,this._z=s,this;const l=1-r*r;if(l<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*n+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,r),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class S{constructor(e=0,t=0,i=0){S.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($r.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($r.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,n=this.z,s=e.x,a=e.y,r=e.z,l=e.w,c=2*(a*n-r*i),h=2*(r*t-s*n),u=2*(s*i-a*t);return this.x=t+l*c+a*u-r*h,this.y=i+l*h+r*c-s*u,this.z=n+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,n=e.y,s=e.z,a=t.x,r=t.y,l=t.z;return this.x=n*l-s*r,this.y=s*a-i*l,this.z=i*r-n*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ca.copy(this).projectOnVector(e),this.sub(Ca)}reflect(e){return this.sub(Ca.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ye(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ca=new S,$r=new Tt;class di{constructor(e=new S(1/0,1/0,1/0),t=new S(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,r=s.count;a<r;a++)e.isMesh===!0?e.getVertexPosition(a,ei):ei.fromBufferAttribute(s,a),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ys.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ys.copy(i.boundingBox)),ys.applyMatrix4(e.matrixWorld),this.union(ys)}const n=e.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xn),Ms.subVectors(this.max,Xn),an.subVectors(e.a,Xn),on.subVectors(e.b,Xn),rn.subVectors(e.c,Xn),Ei.subVectors(on,an),Ai.subVectors(rn,on),Oi.subVectors(an,rn);let t=[0,-Ei.z,Ei.y,0,-Ai.z,Ai.y,0,-Oi.z,Oi.y,Ei.z,0,-Ei.x,Ai.z,0,-Ai.x,Oi.z,0,-Oi.x,-Ei.y,Ei.x,0,-Ai.y,Ai.x,0,-Oi.y,Oi.x,0];return!Ra(t,an,on,rn,Ms)||(t=[1,0,0,0,1,0,0,0,1],!Ra(t,an,on,rn,Ms))?!1:(Ss.crossVectors(Ei,Ai),t=[Ss.x,Ss.y,Ss.z],Ra(t,an,on,rn,Ms))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const pi=[new S,new S,new S,new S,new S,new S,new S,new S],ei=new S,ys=new di,an=new S,on=new S,rn=new S,Ei=new S,Ai=new S,Oi=new S,Xn=new S,Ms=new S,Ss=new S,zi=new S;function Ra(o,e,t,i,n){for(let s=0,a=o.length-3;s<=a;s+=3){zi.fromArray(o,s);const r=n.x*Math.abs(zi.x)+n.y*Math.abs(zi.y)+n.z*Math.abs(zi.z),l=e.dot(zi),c=t.dot(zi),h=i.dot(zi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>r)return!1}return!0}const Eu=new di,qn=new S,Pa=new S;class en{constructor(e=new S,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Eu.setFromPoints(e).getCenter(i);let n=0;for(let s=0,a=e.length;s<a;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qn.subVectors(e,this.center);const t=qn.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(qn,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qn.copy(e.center).add(Pa)),this.expandByPoint(qn.copy(e.center).sub(Pa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const mi=new S,Da=new S,_s=new S,Ci=new S,La=new S,bs=new S,ka=new S;class ya{constructor(e=new S,t=new S(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mi.copy(this.origin).addScaledVector(this.direction,t),mi.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Da.copy(e).add(t).multiplyScalar(.5),_s.copy(t).sub(e).normalize(),Ci.copy(this.origin).sub(Da);const s=e.distanceTo(t)*.5,a=-this.direction.dot(_s),r=Ci.dot(this.direction),l=-Ci.dot(_s),c=Ci.lengthSq(),h=Math.abs(1-a*a);let u,d,p,g;if(h>0)if(u=a*l-r,d=a*r-l,g=s*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,p=u*(u+a*d+2*r)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+r)),p=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+r)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*s+r)),d=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(u=Math.max(0,-(a*s+r)),d=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+r)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Da).addScaledVector(_s,d),p}intersectSphere(e,t){mi.subVectors(e.center,this.origin);const i=mi.dot(this.direction),n=mi.dot(mi)-i*i,s=e.radius*e.radius;if(n>s)return null;const a=Math.sqrt(s-n),r=i-a,l=i+a;return l<0?null:r<0?this.at(l,t):this.at(r,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,a,r,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,n=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,n=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||s>n||((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),u>=0?(r=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(r=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||r>n)||((r>i||i!==i)&&(i=r),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,mi)!==null}intersectTriangle(e,t,i,n,s){La.subVectors(t,e),bs.subVectors(i,e),ka.crossVectors(La,bs);let a=this.direction.dot(ka),r;if(a>0){if(n)return null;r=1}else if(a<0)r=-1,a=-a;else return null;Ci.subVectors(this.origin,e);const l=r*this.direction.dot(bs.crossVectors(Ci,bs));if(l<0)return null;const c=r*this.direction.dot(La.cross(Ci));if(c<0||l+c>a)return null;const h=-r*Ci.dot(ka);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qe{constructor(e,t,i,n,s,a,r,l,c,h,u,d,p,g,v,m){qe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,r,l,c,h,u,d,p,g,v,m)}set(e,t,i,n,s,a,r,l,c,h,u,d,p,g,v,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=n,f[1]=s,f[5]=a,f[9]=r,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qe().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,n=1/ln.setFromMatrixColumn(e,0).length(),s=1/ln.setFromMatrixColumn(e,1).length(),a=1/ln.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,n=e.y,s=e.z,a=Math.cos(i),r=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const d=a*h,p=a*u,g=r*h,v=r*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-v*c,t[9]=-r*l,t[2]=v-d*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*h,p=l*u,g=c*h,v=c*u;t[0]=d+v*r,t[4]=g*r-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-r,t[2]=p*r-g,t[6]=v+d*r,t[10]=a*l}else if(e.order==="ZXY"){const d=l*h,p=l*u,g=c*h,v=c*u;t[0]=d-v*r,t[4]=-a*u,t[8]=g+p*r,t[1]=p+g*r,t[5]=a*h,t[9]=v-d*r,t[2]=-a*c,t[6]=r,t[10]=a*l}else if(e.order==="ZYX"){const d=a*h,p=a*u,g=r*h,v=r*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=p*c-g,t[2]=-c,t[6]=r*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,p=a*c,g=r*l,v=r*c;t[0]=l*h,t[4]=v-d*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-r*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-v*u}else if(e.order==="XZY"){const d=a*l,p=a*c,g=r*l,v=r*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=r*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Au,e,Cu)}lookAt(e,t,i){const n=this.elements;return Vt.subVectors(e,t),Vt.lengthSq()===0&&(Vt.z=1),Vt.normalize(),Ri.crossVectors(i,Vt),Ri.lengthSq()===0&&(Math.abs(i.z)===1?Vt.x+=1e-4:Vt.z+=1e-4,Vt.normalize(),Ri.crossVectors(i,Vt)),Ri.normalize(),ws.crossVectors(Vt,Ri),n[0]=Ri.x,n[4]=ws.x,n[8]=Vt.x,n[1]=Ri.y,n[5]=ws.y,n[9]=Vt.y,n[2]=Ri.z,n[6]=ws.z,n[10]=Vt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,s=this.elements,a=i[0],r=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],g=i[2],v=i[6],m=i[10],f=i[14],y=i[3],M=i[7],x=i[11],A=i[15],w=n[0],C=n[4],R=n[8],b=n[12],_=n[1],L=n[5],U=n[9],k=n[13],N=n[2],W=n[6],G=n[10],K=n[14],H=n[3],J=n[7],he=n[11],Me=n[15];return s[0]=a*w+r*_+l*N+c*H,s[4]=a*C+r*L+l*W+c*J,s[8]=a*R+r*U+l*G+c*he,s[12]=a*b+r*k+l*K+c*Me,s[1]=h*w+u*_+d*N+p*H,s[5]=h*C+u*L+d*W+p*J,s[9]=h*R+u*U+d*G+p*he,s[13]=h*b+u*k+d*K+p*Me,s[2]=g*w+v*_+m*N+f*H,s[6]=g*C+v*L+m*W+f*J,s[10]=g*R+v*U+m*G+f*he,s[14]=g*b+v*k+m*K+f*Me,s[3]=y*w+M*_+x*N+A*H,s[7]=y*C+M*L+x*W+A*J,s[11]=y*R+M*U+x*G+A*he,s[15]=y*b+M*k+x*K+A*Me,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],a=e[1],r=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],v=e[7],m=e[11],f=e[15];return g*(+s*l*u-n*c*u-s*r*d+i*c*d+n*r*p-i*l*p)+v*(+t*l*p-t*c*d+s*a*d-n*a*p+n*c*h-s*l*h)+m*(+t*c*u-t*r*p-s*a*u+i*a*p+s*r*h-i*c*h)+f*(-n*r*h-t*l*u+t*r*d+n*a*u-i*a*d+i*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],r=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],v=e[13],m=e[14],f=e[15],y=u*m*c-v*d*c+v*l*p-r*m*p-u*l*f+r*d*f,M=g*d*c-h*m*c-g*l*p+a*m*p+h*l*f-a*d*f,x=h*v*c-g*u*c+g*r*p-a*v*p-h*r*f+a*u*f,A=g*u*l-h*v*l-g*r*d+a*v*d+h*r*m-a*u*m,w=t*y+i*M+n*x+s*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/w;return e[0]=y*C,e[1]=(v*d*s-u*m*s-v*n*p+i*m*p+u*n*f-i*d*f)*C,e[2]=(r*m*s-v*l*s+v*n*c-i*m*c-r*n*f+i*l*f)*C,e[3]=(u*l*s-r*d*s-u*n*c+i*d*c+r*n*p-i*l*p)*C,e[4]=M*C,e[5]=(h*m*s-g*d*s+g*n*p-t*m*p-h*n*f+t*d*f)*C,e[6]=(g*l*s-a*m*s-g*n*c+t*m*c+a*n*f-t*l*f)*C,e[7]=(a*d*s-h*l*s+h*n*c-t*d*c-a*n*p+t*l*p)*C,e[8]=x*C,e[9]=(g*u*s-h*v*s-g*i*p+t*v*p+h*i*f-t*u*f)*C,e[10]=(a*v*s-g*r*s+g*i*c-t*v*c-a*i*f+t*r*f)*C,e[11]=(h*r*s-a*u*s-h*i*c+t*u*c+a*i*p-t*r*p)*C,e[12]=A*C,e[13]=(h*v*n-g*u*n+g*i*d-t*v*d-h*i*m+t*u*m)*C,e[14]=(g*r*n-a*v*n-g*i*l+t*v*l+a*i*m-t*r*m)*C,e[15]=(a*u*n-h*r*n+h*i*l-t*u*l-a*i*d+t*r*d)*C,this}scale(e){const t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),n=Math.sin(t),s=1-i,a=e.x,r=e.y,l=e.z,c=s*a,h=s*r;return this.set(c*a+i,c*r-n*l,c*l+n*r,0,c*r+n*l,h*r+i,h*l-n*a,0,c*l-n*r,h*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,a){return this.set(1,i,s,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){const n=this.elements,s=t._x,a=t._y,r=t._z,l=t._w,c=s+s,h=a+a,u=r+r,d=s*c,p=s*h,g=s*u,v=a*h,m=a*u,f=r*u,y=l*c,M=l*h,x=l*u,A=i.x,w=i.y,C=i.z;return n[0]=(1-(v+f))*A,n[1]=(p+x)*A,n[2]=(g-M)*A,n[3]=0,n[4]=(p-x)*w,n[5]=(1-(d+f))*w,n[6]=(m+y)*w,n[7]=0,n[8]=(g+M)*C,n[9]=(m-y)*C,n[10]=(1-(d+v))*C,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){const n=this.elements;let s=ln.set(n[0],n[1],n[2]).length();const a=ln.set(n[4],n[5],n[6]).length(),r=ln.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),e.x=n[12],e.y=n[13],e.z=n[14],ti.copy(this);const c=1/s,h=1/a,u=1/r;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=u,ti.elements[9]*=u,ti.elements[10]*=u,t.setFromRotationMatrix(ti),i.x=s,i.y=a,i.z=r,this}makePerspective(e,t,i,n,s,a,r=_i){const l=this.elements,c=2*s/(t-e),h=2*s/(i-n),u=(t+e)/(t-e),d=(i+n)/(i-n);let p,g;if(r===_i)p=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(r===da)p=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,s,a,r=_i){const l=this.elements,c=1/(t-e),h=1/(i-n),u=1/(a-s),d=(t+e)*c,p=(i+n)*h;let g,v;if(r===_i)g=(a+s)*u,v=-2*u;else if(r===da)g=s*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const ln=new S,ti=new qe,Au=new S(0,0,0),Cu=new S(1,1,1),Ri=new S,ws=new S,Vt=new S,jr=new qe,Zr=new Tt;class At{constructor(e=0,t=0,i=0,n=At.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const n=e.elements,s=n[0],a=n[4],r=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],p=n[10];switch(t){case"XYZ":this._y=Math.asin(Ye(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(r,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(r,p));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(r,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return jr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(jr,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zr.setFromEuler(this),this.setFromQuaternion(Zr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}At.DEFAULT_ORDER="XYZ";class mr{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ru=0;const Qr=new S,cn=new Tt,gi=new qe,Ts=new S,Yn=new S,Pu=new S,Du=new Tt,Jr=new S(1,0,0),el=new S(0,1,0),tl=new S(0,0,1),il={type:"added"},Lu={type:"removed"},hn={type:"childadded",child:null},Ia={type:"childremoved",child:null};class ft extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ru++}),this.uuid=wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ft.DEFAULT_UP.clone();const e=new S,t=new At,i=new Tt,n=new S(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new qe},normalMatrix:{value:new Oe}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=ft.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return cn.setFromAxisAngle(e,t),this.quaternion.multiply(cn),this}rotateOnWorldAxis(e,t){return cn.setFromAxisAngle(e,t),this.quaternion.premultiply(cn),this}rotateX(e){return this.rotateOnAxis(Jr,e)}rotateY(e){return this.rotateOnAxis(el,e)}rotateZ(e){return this.rotateOnAxis(tl,e)}translateOnAxis(e,t){return Qr.copy(e).applyQuaternion(this.quaternion),this.position.add(Qr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jr,e)}translateY(e){return this.translateOnAxis(el,e)}translateZ(e){return this.translateOnAxis(tl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ts.copy(e):Ts.set(e,t,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Yn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(Yn,Ts,this.up):gi.lookAt(Ts,Yn,this.up),this.quaternion.setFromRotationMatrix(gi),n&&(gi.extractRotation(n.matrixWorld),cn.setFromRotationMatrix(gi),this.quaternion.premultiply(cn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(il),hn.child=e,this.dispatchEvent(hn),hn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lu),Ia.child=e,this.dispatchEvent(Ia),Ia.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(il),hn.child=e,this.dispatchEvent(hn),hn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yn,e,Pu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yn,Du,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(s(e.materials,this.material[l]));n.material=r}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let r=0;r<this.children.length;r++)n.children.push(this.children[r].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];n.animations.push(s(e.animations,l))}}if(t){const r=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);r.length>0&&(i.geometries=r),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(r){const l=[];for(const c in r){const h=r[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const n=e.children[i];this.add(n.clone())}return this}}ft.DEFAULT_UP=new S(0,1,0);ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ii=new S,vi=new S,Ba=new S,xi=new S,un=new S,dn=new S,nl=new S,Fa=new S,Ua=new S,Na=new S,Oa=new gt,za=new gt,Va=new gt;class Wt{constructor(e=new S,t=new S,i=new S){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),ii.subVectors(e,t),n.cross(ii);const s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){ii.subVectors(n,t),vi.subVectors(i,t),Ba.subVectors(e,t);const a=ii.dot(ii),r=ii.dot(vi),l=ii.dot(Ba),c=vi.dot(vi),h=vi.dot(Ba),u=a*c-r*r;if(u===0)return s.set(0,0,0),null;const d=1/u,p=(c*l-r*h)*d,g=(a*h-r*l)*d;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,i,n,s,a,r,l){return this.getBarycoord(e,t,i,n,xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,xi.x),l.addScaledVector(a,xi.y),l.addScaledVector(r,xi.z),l)}static getInterpolatedAttribute(e,t,i,n,s,a){return Oa.setScalar(0),za.setScalar(0),Va.setScalar(0),Oa.fromBufferAttribute(e,t),za.fromBufferAttribute(e,i),Va.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(Oa,s.x),a.addScaledVector(za,s.y),a.addScaledVector(Va,s.z),a}static isFrontFacing(e,t,i,n){return ii.subVectors(i,t),vi.subVectors(e,t),ii.cross(vi).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),ii.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Wt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Wt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,s){return Wt.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return Wt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Wt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,n=this.b,s=this.c;let a,r;un.subVectors(n,i),dn.subVectors(s,i),Fa.subVectors(e,i);const l=un.dot(Fa),c=dn.dot(Fa);if(l<=0&&c<=0)return t.copy(i);Ua.subVectors(e,n);const h=un.dot(Ua),u=dn.dot(Ua);if(h>=0&&u<=h)return t.copy(n);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(un,a);Na.subVectors(e,s);const p=un.dot(Na),g=dn.dot(Na);if(g>=0&&p<=g)return t.copy(s);const v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return r=c/(c-g),t.copy(i).addScaledVector(dn,r);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return nl.subVectors(s,n),r=(u-h)/(u-h+(p-g)),t.copy(n).addScaledVector(nl,r);const f=1/(m+v+d);return a=v*f,r=d*f,t.copy(i).addScaledVector(un,a).addScaledVector(dn,r)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Lc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},Es={h:0,s:0,l:0};function Ga(o,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?o+(e-o)*6*t:t<1/2?e:t<2/3?o+(e-o)*6*(2/3-t):o}class _e{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,n=tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,tt.toWorkingColorSpace(this,n),this}setHSL(e,t,i,n=tt.workingColorSpace){if(e=pr(e,1),t=Ye(t,0,1),i=Ye(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Ga(a,s,e+1/3),this.g=Ga(a,s,e),this.b=Ga(a,s,e-1/3)}return tt.toWorkingColorSpace(this,n),this}setStyle(e,t=jt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=n[1],r=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jt){const i=Lc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ti(e.r),this.g=Ti(e.g),this.b=Ti(e.b),this}copyLinearToSRGB(e){return this.r=Cn(e.r),this.g=Cn(e.g),this.b=Cn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jt){return tt.fromWorkingColorSpace(Dt.copy(this),e),Math.round(Ye(Dt.r*255,0,255))*65536+Math.round(Ye(Dt.g*255,0,255))*256+Math.round(Ye(Dt.b*255,0,255))}getHexString(e=jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.fromWorkingColorSpace(Dt.copy(this),t);const i=Dt.r,n=Dt.g,s=Dt.b,a=Math.max(i,n,s),r=Math.min(i,n,s);let l,c;const h=(r+a)/2;if(r===a)l=0,c=0;else{const u=a-r;switch(c=h<=.5?u/(a+r):u/(2-a-r),a){case i:l=(n-s)/u+(n<s?6:0);break;case n:l=(s-i)/u+2;break;case s:l=(i-n)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.fromWorkingColorSpace(Dt.copy(this),t),e.r=Dt.r,e.g=Dt.g,e.b=Dt.b,e}getStyle(e=jt){tt.fromWorkingColorSpace(Dt.copy(this),e);const t=Dt.r,i=Dt.g,n=Dt.b;return e!==jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(Pi),this.setHSL(Pi.h+e,Pi.s+t,Pi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Pi),e.getHSL(Es);const i=rs(Pi.h,Es.h,t),n=rs(Pi.s,Es.s,t),s=rs(Pi.l,Es.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Dt=new _e;_e.NAMES=Lc;let ku=0;class Fi extends Gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=wi(),this.name="",this.type="Material",this.blending=bi,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lo,this.blendDst=co,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=Ln,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hr,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nn,this.stencilZFail=nn,this.stencilZPass=nn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==bi&&(i.blending=this.blending),this.side!==hi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==lo&&(i.blendSrc=this.blendSrc),this.blendDst!==co&&(i.blendDst=this.blendDst),this.blendEquation!==Yi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ln&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hr&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==nn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==nn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==nn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){const a=[];for(const r in s){const l=s[r];delete l.metadata,a.push(l)}return a}if(t){const s=n(e.textures),a=n(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class st extends Fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new At,this.combine=gc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const xt=new S,As=new Re;class Ct{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Yo,this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)As.fromBufferAttribute(this,t),As.applyMatrix3(e),this.setXY(t,As.x,As.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix3(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ni(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ot(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ni(t,this.array)),t}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ni(t,this.array)),t}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ni(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ni(t,this.array)),t}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array),n=ot(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array),n=ot(n,this.array),s=ot(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Yo&&(e.usage=this.usage),e}}class kc extends Ct{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Ic extends Ct{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class lt extends Ct{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Iu=0;const $t=new qe,Ha=new ft,fn=new S,Gt=new di,Kn=new di,St=new S;class dt extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rc(e)?Ic:kc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Oe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return $t.makeRotationFromQuaternion(e),this.applyMatrix4($t),this}rotateX(e){return $t.makeRotationX(e),this.applyMatrix4($t),this}rotateY(e){return $t.makeRotationY(e),this.applyMatrix4($t),this}rotateZ(e){return $t.makeRotationZ(e),this.applyMatrix4($t),this}translate(e,t,i){return $t.makeTranslation(e,t,i),this.applyMatrix4($t),this}scale(e,t,i){return $t.makeScale(e,t,i),this.applyMatrix4($t),this}lookAt(e){return Ha.lookAt(e),Ha.updateMatrix(),this.applyMatrix4(Ha.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fn).negate(),this.translate(fn.x,fn.y,fn.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let n=0,s=e.length;n<s;n++){const a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new lt(i,3))}else{const i=Math.min(e.length,t.count);for(let n=0;n<i;n++){const s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new S(-1/0,-1/0,-1/0),new S(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){const s=t[i];Gt.setFromBufferAttribute(s),this.morphTargetsRelative?(St.addVectors(this.boundingBox.min,Gt.min),this.boundingBox.expandByPoint(St),St.addVectors(this.boundingBox.max,Gt.max),this.boundingBox.expandByPoint(St)):(this.boundingBox.expandByPoint(Gt.min),this.boundingBox.expandByPoint(Gt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new en);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new S,1/0);return}if(e){const i=this.boundingSphere.center;if(Gt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const r=t[s];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(St.addVectors(Gt.min,Kn.min),Gt.expandByPoint(St),St.addVectors(Gt.max,Kn.max),Gt.expandByPoint(St)):(Gt.expandByPoint(Kn.min),Gt.expandByPoint(Kn.max))}Gt.getCenter(i);let n=0;for(let s=0,a=e.count;s<a;s++)St.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(St));if(t)for(let s=0,a=t.length;s<a;s++){const r=t[s],l=this.morphTargetsRelative;for(let c=0,h=r.count;c<h;c++)St.fromBufferAttribute(r,c),l&&(fn.fromBufferAttribute(e,c),St.add(fn)),n=Math.max(n,i.distanceToSquared(St))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,n=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ct(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),r=[],l=[];for(let R=0;R<i.count;R++)r[R]=new S,l[R]=new S;const c=new S,h=new S,u=new S,d=new Re,p=new Re,g=new Re,v=new S,m=new S;function f(R,b,_){c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,_),d.fromBufferAttribute(s,R),p.fromBufferAttribute(s,b),g.fromBufferAttribute(s,_),h.sub(c),u.sub(c),p.sub(d),g.sub(d);const L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(L),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(L),r[R].add(v),r[b].add(v),r[_].add(v),l[R].add(m),l[b].add(m),l[_].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,b=y.length;R<b;++R){const _=y[R],L=_.start,U=_.count;for(let k=L,N=L+U;k<N;k+=3)f(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const M=new S,x=new S,A=new S,w=new S;function C(R){A.fromBufferAttribute(n,R),w.copy(A);const b=r[R];M.copy(b),M.sub(A.multiplyScalar(A.dot(b))).normalize(),x.crossVectors(w,b);const L=x.dot(l[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,L)}for(let R=0,b=y.length;R<b;++R){const _=y[R],L=_.start,U=_.count;for(let k=L,N=L+U;k<N;k+=3)C(e.getX(k+0)),C(e.getX(k+1)),C(e.getX(k+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const n=new S,s=new S,a=new S,r=new S,l=new S,c=new S,h=new S,u=new S;if(e)for(let d=0,p=e.count;d<p;d+=3){const g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);n.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),r.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),r.add(h),l.add(h),c.add(h),i.setXYZ(g,r.x,r.y,r.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)n.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)St.fromBufferAttribute(e,t),St.normalize(),e.setXYZ(t,St.x,St.y,St.z)}toNonIndexed(){function e(r,l){const c=r.array,h=r.itemSize,u=r.normalized,d=new c.constructor(l.length*h);let p=0,g=0;for(let v=0,m=l.length;v<m;v++){r.isInterleavedBufferAttribute?p=l[v]*r.data.stride+r.offset:p=l[v]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new Ct(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new dt,i=this.index.array,n=this.attributes;for(const r in n){const l=n[r],c=e(l,i);t.setAttribute(r,c)}const s=this.morphAttributes;for(const r in s){const l=[],c=s[r];for(let h=0,u=c.length;h<u;h++){const d=c[h],p=e(d,i);l.push(p)}t.morphAttributes[r]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let r=0,l=a.length;r<l;r++){const c=a[r];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const n={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(n[l]=h,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const r=this.boundingSphere;return r!==null&&(e.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const n=e.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const r=e.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const sl=new qe,Vi=new ya,Cs=new en,al=new S,Rs=new S,Ps=new S,Ds=new S,Wa=new S,Ls=new S,ol=new S,ks=new S;class le extends ft{constructor(e=new dt,t=new st){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){const r=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}getVertexPosition(e,t){const i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);const r=this.morphTargetInfluences;if(s&&r){Ls.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=r[l],u=s[l];h!==0&&(Wa.fromBufferAttribute(u,e),a?Ls.addScaledVector(Wa,h):Ls.addScaledVector(Wa.sub(t),h))}t.add(Ls)}return t}raycast(e,t){const i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Cs.copy(i.boundingSphere),Cs.applyMatrix4(s),Vi.copy(e.ray).recast(e.near),!(Cs.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(Cs,al)===null||Vi.origin.distanceToSquared(al)>(e.far-e.near)**2))&&(sl.copy(s).invert(),Vi.copy(e.ray).applyMatrix4(sl),!(i.boundingBox!==null&&Vi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Vi)))}_computeIntersections(e,t,i){let n;const s=this.geometry,a=this.material,r=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(r!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],f=a[m.materialIndex],y=Math.max(m.start,p.start),M=Math.min(r.count,Math.min(m.start+m.count,p.start+p.count));for(let x=y,A=M;x<A;x+=3){const w=r.getX(x),C=r.getX(x+1),R=r.getX(x+2);n=Is(this,f,e,i,c,h,u,w,C,R),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{const g=Math.max(0,p.start),v=Math.min(r.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){const y=r.getX(m),M=r.getX(m+1),x=r.getX(m+2);n=Is(this,a,e,i,c,h,u,y,M,x),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],f=a[m.materialIndex],y=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=y,A=M;x<A;x+=3){const w=x,C=x+1,R=x+2;n=Is(this,f,e,i,c,h,u,w,C,R),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{const g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){const y=m,M=m+1,x=m+2;n=Is(this,a,e,i,c,h,u,y,M,x),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}}}function Bu(o,e,t,i,n,s,a,r){let l;if(e.side===Ut?l=i.intersectTriangle(a,s,n,!0,r):l=i.intersectTriangle(n,s,a,e.side===hi,r),l===null)return null;ks.copy(r),ks.applyMatrix4(o.matrixWorld);const c=t.ray.origin.distanceTo(ks);return c<t.near||c>t.far?null:{distance:c,point:ks.clone(),object:o}}function Is(o,e,t,i,n,s,a,r,l,c){o.getVertexPosition(r,Rs),o.getVertexPosition(l,Ps),o.getVertexPosition(c,Ds);const h=Bu(o,e,t,i,Rs,Ps,Ds,ol);if(h){const u=new S;Wt.getBarycoord(ol,Rs,Ps,Ds,u),n&&(h.uv=Wt.getInterpolatedAttribute(n,r,l,c,u,new Re)),s&&(h.uv1=Wt.getInterpolatedAttribute(s,r,l,c,u,new Re)),a&&(h.normal=Wt.getInterpolatedAttribute(a,r,l,c,u,new S),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:r,b:l,c,normal:new S,materialIndex:0};Wt.getNormal(Rs,Ps,Ds,d.normal),h.face=d,h.barycoord=u}return h}class _t extends dt{constructor(e=1,t=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};const r=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,n,a,2),g("x","z","y",1,-1,e,i,-t,n,a,3),g("x","y","z",1,-1,e,t,i,n,s,4),g("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(u,2));function g(v,m,f,y,M,x,A,w,C,R,b){const _=x/C,L=A/R,U=x/2,k=A/2,N=w/2,W=C+1,G=R+1;let K=0,H=0;const J=new S;for(let he=0;he<G;he++){const Me=he*L-k;for(let ke=0;ke<W;ke++){const ze=ke*_-U;J[v]=ze*y,J[m]=Me*M,J[f]=N,c.push(J.x,J.y,J.z),J[v]=0,J[m]=0,J[f]=w>0?1:-1,h.push(J.x,J.y,J.z),u.push(ke/C),u.push(1-he/R),K+=1}}for(let he=0;he<R;he++)for(let Me=0;Me<C;Me++){const ke=d+Me+W*he,ze=d+Me+W*(he+1),Y=d+(Me+1)+W*(he+1),te=d+(Me+1)+W*he;l.push(ke,ze,te),l.push(ze,Y,te),H+=6}r.addGroup(p,H,b),p+=H,d+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Nn(o){const e={};for(const t in o){e[t]={};for(const i in o[t]){const n=o[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function Bt(o){const e={};for(let t=0;t<o.length;t++){const i=Nn(o[t]);for(const n in i)e[n]=i[n]}return e}function Fu(o){const e=[];for(let t=0;t<o.length;t++)e.push(o[t].clone());return e}function Bc(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}const Uu={clone:Nn,merge:Bt};var Nu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ou=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $e extends Fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nu,this.fragmentShader=Ou,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Nn(e.uniforms),this.uniformsGroups=Fu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Fc extends ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=_i}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Di=new S,rl=new Re,ll=new Re;class Zt extends Fc{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ds*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(An*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ds*2*Math.atan(Math.tan(An*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Di.x,Di.y).multiplyScalar(-e/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Di.x,Di.y).multiplyScalar(-e/Di.z)}getViewSize(e,t){return this.getViewBounds(e,rl,ll),t.subVectors(ll,rl)}setViewOffset(e,t,i,n,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(An*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/l,t-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}const r=this.filmOffset;r!==0&&(s+=e*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const pn=-90,mn=1;class zu extends ft{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Zt(pn,mn,e,t);n.layers=this.layers,this.add(n);const s=new Zt(pn,mn,e,t);s.layers=this.layers,this.add(s);const a=new Zt(pn,mn,e,t);a.layers=this.layers,this.add(a);const r=new Zt(pn,mn,e,t);r.layers=this.layers,this.add(r);const l=new Zt(pn,mn,e,t);l.layers=this.layers,this.add(l);const c=new Zt(pn,mn,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,n,s,a,r,l]=t;for(const c of t)this.remove(c);if(e===_i)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===da)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,r,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,s),e.setRenderTarget(i,1,n),e.render(t,a),e.setRenderTarget(i,2,n),e.render(t,r),e.setRenderTarget(i,3,n),e.render(t,l),e.setRenderTarget(i,4,n),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,n),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Uc extends Lt{constructor(e,t,i,n,s,a,r,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:kn,super(e,t,i,n,s,a,r,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Vu extends ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new Uc(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ot}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new _t(5,5,5),s=new $e({name:"CubemapFromEquirect",uniforms:Nn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ut,blending:Ii});s.uniforms.tEquirect.value=t;const a=new le(n,s),r=t.minFilter;return t.minFilter===ji&&(t.minFilter=Ot),new zu(1,10,this).update(e,a),t.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,n){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(s)}}class gr{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new _e(e),this.density=t}clone(){return new gr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Nc extends ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new At,this.environmentIntensity=1,this.environmentRotation=new At,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Gu{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Yo,this.updateRanges=[],this.version=0,this.uuid=wi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,s=this.stride;n<s;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const It=new S;class pa{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=ni(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ot(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ni(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ni(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ni(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ni(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array),n=ot(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array),n=ot(n,this.array),s=ot(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return new Ct(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new pa(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class vr extends Fi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let gn;const $n=new S,vn=new S,xn=new S,yn=new Re,jn=new Re,Oc=new qe,Bs=new S,Zn=new S,Fs=new S,cl=new Re,Xa=new Re,hl=new Re;class zc extends ft{constructor(e=new vr){if(super(),this.isSprite=!0,this.type="Sprite",gn===void 0){gn=new dt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Gu(t,5);gn.setIndex([0,1,2,0,2,3]),gn.setAttribute("position",new pa(i,3,0,!1)),gn.setAttribute("uv",new pa(i,2,3,!1))}this.geometry=gn,this.material=e,this.center=new Re(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),vn.setFromMatrixScale(this.matrixWorld),Oc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),xn.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&vn.multiplyScalar(-xn.z);const i=this.material.rotation;let n,s;i!==0&&(s=Math.cos(i),n=Math.sin(i));const a=this.center;Us(Bs.set(-.5,-.5,0),xn,a,vn,n,s),Us(Zn.set(.5,-.5,0),xn,a,vn,n,s),Us(Fs.set(.5,.5,0),xn,a,vn,n,s),cl.set(0,0),Xa.set(1,0),hl.set(1,1);let r=e.ray.intersectTriangle(Bs,Zn,Fs,!1,$n);if(r===null&&(Us(Zn.set(-.5,.5,0),xn,a,vn,n,s),Xa.set(0,1),r=e.ray.intersectTriangle(Bs,Fs,Zn,!1,$n),r===null))return;const l=e.ray.origin.distanceTo($n);l<e.near||l>e.far||t.push({distance:l,point:$n.clone(),uv:Wt.getInterpolation($n,Bs,Zn,Fs,cl,Xa,hl,new Re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Us(o,e,t,i,n,s){yn.subVectors(o,t).addScalar(.5).multiply(i),n!==void 0?(jn.x=s*yn.x-n*yn.y,jn.y=n*yn.x+s*yn.y):jn.copy(yn),o.copy(e),o.x+=jn.x,o.y+=jn.y,o.applyMatrix4(Oc)}class Hu extends Lt{constructor(e=null,t=1,i=1,n,s,a,r,l,c=qt,h=qt,u,d){super(null,a,r,l,c,h,n,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ul extends Ct{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Mn=new qe,dl=new qe,Ns=[],fl=new di,Wu=new qe,Qn=new le,Jn=new en;class Rn extends le{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ul(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Wu)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new di),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Mn),fl.copy(e.boundingBox).applyMatrix4(Mn),this.boundingBox.union(fl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new en),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Mn),Jn.copy(e.boundingSphere).applyMatrix4(Mn),this.boundingSphere.union(Jn)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let r=0;r<i.length;r++)i[r]=n[a+r]}raycast(e,t){const i=this.matrixWorld,n=this.count;if(Qn.geometry=this.geometry,Qn.material=this.material,Qn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jn.copy(this.boundingSphere),Jn.applyMatrix4(i),e.ray.intersectsSphere(Jn)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Mn),dl.multiplyMatrices(i,Mn),Qn.matrixWorld=dl,Qn.raycast(e,Ns);for(let a=0,r=Ns.length;a<r;a++){const l=Ns[a];l.instanceId=s,l.object=this,t.push(l)}Ns.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ul(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Hu(new Float32Array(n*this.count),n,this.count,hr,li));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const r=this.geometry.morphTargetsRelative?1:1-a,l=n*e;s[l]=r,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const qa=new S,Xu=new S,qu=new Oe;class Xi{constructor(e=new S(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const n=qa.subVectors(i,t).cross(Xu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(qa),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||qu.getNormalMatrix(e),n=this.coplanarPoint(qa).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Gi=new en,Os=new S;class xr{constructor(e=new Xi,t=new Xi,i=new Xi,n=new Xi,s=new Xi,a=new Xi){this.planes=[e,t,i,n,s,a]}set(e,t,i,n,s,a){const r=this.planes;return r[0].copy(e),r[1].copy(t),r[2].copy(i),r[3].copy(n),r[4].copy(s),r[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=_i){const i=this.planes,n=e.elements,s=n[0],a=n[1],r=n[2],l=n[3],c=n[4],h=n[5],u=n[6],d=n[7],p=n[8],g=n[9],v=n[10],m=n[11],f=n[12],y=n[13],M=n[14],x=n[15];if(i[0].setComponents(l-s,d-c,m-p,x-f).normalize(),i[1].setComponents(l+s,d+c,m+p,x+f).normalize(),i[2].setComponents(l+a,d+h,m+g,x+y).normalize(),i[3].setComponents(l-a,d-h,m-g,x-y).normalize(),i[4].setComponents(l-r,d-u,m-v,x-M).normalize(),t===_i)i[5].setComponents(l+r,d+u,m+v,x+M).normalize();else if(t===da)i[5].setComponents(r,u,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(e){return Gi.center.set(0,0,0),Gi.radius=.7071067811865476,Gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(e){const t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const n=t[i];if(Os.x=n.normal.x>0?e.max.x:e.min.x,Os.y=n.normal.y>0?e.max.y:e.min.y,Os.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Os)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class wn extends Fi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ma=new S,ga=new S,pl=new qe,es=new ya,zs=new en,Ya=new S,ml=new S;class ss extends ft{constructor(e=new dt,t=new wn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let n=1,s=t.count;n<s;n++)ma.fromBufferAttribute(t,n-1),ga.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=ma.distanceTo(ga);e.setAttribute("lineDistance",new lt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,n=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),zs.copy(i.boundingSphere),zs.applyMatrix4(n),zs.radius+=s,e.ray.intersectsSphere(zs)===!1)return;pl.copy(n).invert(),es.copy(e.ray).applyMatrix4(pl);const r=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=c){const f=h.getX(v),y=h.getX(v+1),M=Vs(this,e,es,l,f,y);M&&t.push(M)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(p),f=Vs(this,e,es,l,v,m);f&&t.push(f)}}else{const p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=c){const f=Vs(this,e,es,l,v,v+1);f&&t.push(f)}if(this.isLineLoop){const v=Vs(this,e,es,l,g-1,p);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){const r=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function Vs(o,e,t,i,n,s){const a=o.geometry.attributes.position;if(ma.fromBufferAttribute(a,n),ga.fromBufferAttribute(a,s),t.distanceSqToSegment(ma,ga,Ya,ml)>i)return;Ya.applyMatrix4(o.matrixWorld);const l=e.ray.origin.distanceTo(Ya);if(!(l<e.near||l>e.far))return{distance:l,point:ml.clone().applyMatrix4(o.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:o}}const gl=new S,vl=new S;class Yu extends ss{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let n=0,s=t.count;n<s;n+=2)gl.fromBufferAttribute(t,n),vl.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+gl.distanceTo(vl);e.setAttribute("lineDistance",new lt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ku extends Fi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const xl=new qe,Ko=new ya,Gs=new en,Hs=new S;class $u extends ft{constructor(e=new dt,t=new Ku){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,n=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Gs.copy(i.boundingSphere),Gs.applyMatrix4(n),Gs.radius+=s,e.ray.intersectsSphere(Gs)===!1)return;xl.copy(n).invert(),Ko.copy(e.ray).applyMatrix4(xl);const r=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=d,v=p;g<v;g++){const m=c.getX(g);Hs.fromBufferAttribute(u,m),yl(Hs,m,l,n,e,t,this)}}else{const d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=d,v=p;g<v;g++)Hs.fromBufferAttribute(u,g),yl(Hs,g,l,n,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){const r=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function yl(o,e,t,i,n,s,a){const r=Ko.distanceSqToPoint(o);if(r<t){const l=new S;Ko.closestPointToPoint(o,l),l.applyMatrix4(i);const c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(r),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class bt extends ft{constructor(){super(),this.isGroup=!0,this.type="Group"}}class yr extends Lt{constructor(e,t,i,n,s,a,r,l,c){super(e,t,i,n,s,a,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Vc extends Lt{constructor(e,t,i,n,s,a,r,l,c,h=En){if(h!==En&&h!==Fn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===En&&(i=Ji),i===void 0&&h===Fn&&(i=Bn),super(null,n,s,a,r,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=r!==void 0?r:qt,this.minFilter=l!==void 0?l:qt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Mr extends dt{constructor(e=[new Re(0,-.5),new Re(.5,0),new Re(0,.5)],t=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=Ye(n,0,Math.PI*2);const s=[],a=[],r=[],l=[],c=[],h=1/t,u=new S,d=new Re,p=new S,g=new S,v=new S;let m=0,f=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,f=e[y+1].y-e[y].y,p.x=f*1,p.y=-m,p.z=f*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[y+1].x-e[y].x,f=e[y+1].y-e[y].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(g)}for(let y=0;y<=t;y++){const M=i+y*h*n,x=Math.sin(M),A=Math.cos(M);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*x,u.y=e[w].y,u.z=e[w].x*A,a.push(u.x,u.y,u.z),d.x=y/t,d.y=w/(e.length-1),r.push(d.x,d.y);const C=l[3*w+0]*x,R=l[3*w+1],b=l[3*w+0]*A;c.push(C,R,b)}}for(let y=0;y<t;y++)for(let M=0;M<e.length-1;M++){const x=M+y*e.length,A=x,w=x+e.length,C=x+e.length+1,R=x+1;s.push(A,w,R),s.push(C,R,w)}this.setIndex(s),this.setAttribute("position",new lt(a,3)),this.setAttribute("uv",new lt(r,2)),this.setAttribute("normal",new lt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mr(e.points,e.segments,e.phiStart,e.phiLength)}}class Ma extends dt{constructor(e=1,t=1,i=1,n=32,s=1,a=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:l};const c=this;n=Math.floor(n),s=Math.floor(s);const h=[],u=[],d=[],p=[];let g=0;const v=[],m=i/2;let f=0;y(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(p,2));function y(){const x=new S,A=new S;let w=0;const C=(t-e)/i;for(let R=0;R<=s;R++){const b=[],_=R/s,L=_*(t-e)+e;for(let U=0;U<=n;U++){const k=U/n,N=k*l+r,W=Math.sin(N),G=Math.cos(N);A.x=L*W,A.y=-_*i+m,A.z=L*G,u.push(A.x,A.y,A.z),x.set(W,C,G).normalize(),d.push(x.x,x.y,x.z),p.push(k,1-_),b.push(g++)}v.push(b)}for(let R=0;R<n;R++)for(let b=0;b<s;b++){const _=v[b][R],L=v[b+1][R],U=v[b+1][R+1],k=v[b][R+1];(e>0||b!==0)&&(h.push(_,L,k),w+=3),(t>0||b!==s-1)&&(h.push(L,U,k),w+=3)}c.addGroup(f,w,0),f+=w}function M(x){const A=g,w=new Re,C=new S;let R=0;const b=x===!0?e:t,_=x===!0?1:-1;for(let U=1;U<=n;U++)u.push(0,m*_,0),d.push(0,_,0),p.push(.5,.5),g++;const L=g;for(let U=0;U<=n;U++){const N=U/n*l+r,W=Math.cos(N),G=Math.sin(N);C.x=b*G,C.y=m*_,C.z=b*W,u.push(C.x,C.y,C.z),d.push(0,_,0),w.x=W*.5+.5,w.y=G*.5*_+.5,p.push(w.x,w.y),g++}for(let U=0;U<n;U++){const k=A+U,N=L+U;x===!0?h.push(N,N+1,k):h.push(N+1,N,k),R+=3}c.addGroup(f,R,x===!0?1:2),f+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ma(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Pn extends Ma{constructor(e=1,t=1,i=32,n=1,s=!1,a=0,r=Math.PI*2){super(0,e,t,i,n,s,a,r),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:a,thetaLength:r}}static fromJSON(e){return new Pn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Sa extends dt{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};const s=[],a=[];r(n),c(i),h(),this.setAttribute("position",new lt(s,3)),this.setAttribute("normal",new lt(s.slice(),3)),this.setAttribute("uv",new lt(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function r(y){const M=new S,x=new S,A=new S;for(let w=0;w<t.length;w+=3)p(t[w+0],M),p(t[w+1],x),p(t[w+2],A),l(M,x,A,y)}function l(y,M,x,A){const w=A+1,C=[];for(let R=0;R<=w;R++){C[R]=[];const b=y.clone().lerp(x,R/w),_=M.clone().lerp(x,R/w),L=w-R;for(let U=0;U<=L;U++)U===0&&R===w?C[R][U]=b:C[R][U]=b.clone().lerp(_,U/L)}for(let R=0;R<w;R++)for(let b=0;b<2*(w-R)-1;b++){const _=Math.floor(b/2);b%2===0?(d(C[R][_+1]),d(C[R+1][_]),d(C[R][_])):(d(C[R][_+1]),d(C[R+1][_+1]),d(C[R+1][_]))}}function c(y){const M=new S;for(let x=0;x<s.length;x+=3)M.x=s[x+0],M.y=s[x+1],M.z=s[x+2],M.normalize().multiplyScalar(y),s[x+0]=M.x,s[x+1]=M.y,s[x+2]=M.z}function h(){const y=new S;for(let M=0;M<s.length;M+=3){y.x=s[M+0],y.y=s[M+1],y.z=s[M+2];const x=m(y)/2/Math.PI+.5,A=f(y)/Math.PI+.5;a.push(x,1-A)}g(),u()}function u(){for(let y=0;y<a.length;y+=6){const M=a[y+0],x=a[y+2],A=a[y+4],w=Math.max(M,x,A),C=Math.min(M,x,A);w>.9&&C<.1&&(M<.2&&(a[y+0]+=1),x<.2&&(a[y+2]+=1),A<.2&&(a[y+4]+=1))}}function d(y){s.push(y.x,y.y,y.z)}function p(y,M){const x=y*3;M.x=e[x+0],M.y=e[x+1],M.z=e[x+2]}function g(){const y=new S,M=new S,x=new S,A=new S,w=new Re,C=new Re,R=new Re;for(let b=0,_=0;b<s.length;b+=9,_+=6){y.set(s[b+0],s[b+1],s[b+2]),M.set(s[b+3],s[b+4],s[b+5]),x.set(s[b+6],s[b+7],s[b+8]),w.set(a[_+0],a[_+1]),C.set(a[_+2],a[_+3]),R.set(a[_+4],a[_+5]),A.copy(y).add(M).add(x).divideScalar(3);const L=m(A);v(w,_+0,y,L),v(C,_+2,M,L),v(R,_+4,x,L)}}function v(y,M,x,A){A<0&&y.x===1&&(a[M]=y.x-1),x.x===0&&x.z===0&&(a[M]=A/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sa(e.vertices,e.indices,e.radius,e.details)}}const Ws=new S,Xs=new S,Ka=new S,qs=new Wt;class ju extends dt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const n=Math.pow(10,4),s=Math.cos(An*t),a=e.getIndex(),r=e.getAttribute("position"),l=a?a.count:r.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);const{a:v,b:m,c:f}=qs;if(v.fromBufferAttribute(r,c[0]),m.fromBufferAttribute(r,c[1]),f.fromBufferAttribute(r,c[2]),qs.getNormal(Ka),u[0]=`${Math.round(v.x*n)},${Math.round(v.y*n)},${Math.round(v.z*n)}`,u[1]=`${Math.round(m.x*n)},${Math.round(m.y*n)},${Math.round(m.z*n)}`,u[2]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let y=0;y<3;y++){const M=(y+1)%3,x=u[y],A=u[M],w=qs[h[y]],C=qs[h[M]],R=`${x}_${A}`,b=`${A}_${x}`;b in d&&d[b]?(Ka.dot(d[b].normal)<=s&&(p.push(w.x,w.y,w.z),p.push(C.x,C.y,C.z)),d[b]=null):R in d||(d[R]={index0:c[y],index1:c[M],normal:Ka.clone()})}}for(const g in d)if(d[g]){const{index0:v,index1:m}=d[g];Ws.fromBufferAttribute(r,v),Xs.fromBufferAttribute(r,m),p.push(Ws.x,Ws.y,Ws.z),p.push(Xs.x,Xs.y,Xs.z)}this.setAttribute("position",new lt(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class fs extends Sa{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new fs(e.radius,e.detail)}}class ps extends Sa{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ps(e.radius,e.detail)}}class Et extends dt{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};const s=e/2,a=t/2,r=Math.floor(i),l=Math.floor(n),c=r+1,h=l+1,u=e/r,d=t/l,p=[],g=[],v=[],m=[];for(let f=0;f<h;f++){const y=f*d-a;for(let M=0;M<c;M++){const x=M*u-s;g.push(x,-y,0),v.push(0,0,1),m.push(M/r),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<r;y++){const M=y+c*f,x=y+c*(f+1),A=y+1+c*(f+1),w=y+1+c*f;p.push(M,x,w),p.push(x,A,w)}this.setIndex(p),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(v,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Et(e.width,e.height,e.widthSegments,e.heightSegments)}}class On extends dt{constructor(e=.5,t=1,i=32,n=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);const r=[],l=[],c=[],h=[];let u=e;const d=(t-e)/n,p=new S,g=new Re;for(let v=0;v<=n;v++){for(let m=0;m<=i;m++){const f=s+m/i*a;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<n;v++){const m=v*(i+1);for(let f=0;f<i;f++){const y=f+m,M=y,x=y+i+1,A=y+i+2,w=y+1;r.push(M,x,w),r.push(x,A,w)}}this.setIndex(r),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new On(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ai extends dt{constructor(e=1,t=32,i=16,n=0,s=Math.PI*2,a=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:r},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+r,Math.PI);let c=0;const h=[],u=new S,d=new S,p=[],g=[],v=[],m=[];for(let f=0;f<=i;f++){const y=[],M=f/i;let x=0;f===0&&a===0?x=.5/t:f===i&&l===Math.PI&&(x=-.5/t);for(let A=0;A<=t;A++){const w=A/t;u.x=-e*Math.cos(n+w*s)*Math.sin(a+M*r),u.y=e*Math.cos(a+M*r),u.z=e*Math.sin(n+w*s)*Math.sin(a+M*r),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(w+x,1-M),y.push(c++)}h.push(y)}for(let f=0;f<i;f++)for(let y=0;y<t;y++){const M=h[f][y+1],x=h[f][y],A=h[f+1][y],w=h[f+1][y+1];(f!==0||a>0)&&p.push(M,x,w),(f!==i-1||l<Math.PI)&&p.push(x,A,w)}this.setIndex(p),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(v,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ai(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Qi extends dt{constructor(e=1,t=.4,i=12,n=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);const a=[],r=[],l=[],c=[],h=new S,u=new S,d=new S;for(let p=0;p<=i;p++)for(let g=0;g<=n;g++){const v=g/n*s,m=p/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),r.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/n),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=n;g++){const v=(n+1)*p+g-1,m=(n+1)*(p-1)+g-1,f=(n+1)*(p-1)+g,y=(n+1)*p+g;a.push(v,m,y),a.push(m,f,y)}this.setIndex(a),this.setAttribute("position",new lt(r,3)),this.setAttribute("normal",new lt(l,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class si extends Fi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ac,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new At,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Zu extends Fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Qu extends Fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Gc extends ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Ju extends Gc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const $a=new qe,Ml=new S,Sl=new S;class ed{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xr,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Ml.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ml),Sl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sl),t.updateMatrixWorld(),$a.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix($a),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply($a)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Sr extends Fc{constructor(e=-1,t=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let s=i-e,a=i+e,r=n+t,l=n-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,r-=h*this.view.offsetY,l=r-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class td extends ed{constructor(){super(new Sr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class id extends Gc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.shadow=new td}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class nd extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}const _l=new qe;class sd{constructor(e,t,i=0,n=1/0){this.ray=new ya(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new mr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return _l.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_l),this}intersectObject(e,t=!0,i=[]){return $o(e,this,i,t),i.sort(bl),i}intersectObjects(e,t=!0,i=[]){for(let n=0,s=e.length;n<s;n++)$o(e[n],this,i,t);return i.sort(bl),i}}function bl(o,e){return o.distance-e.distance}function $o(o,e,t,i){let n=!0;if(o.layers.test(e.layers)&&o.raycast(e,t)===!1&&(n=!1),n===!0&&i===!0){const s=o.children;for(let a=0,r=s.length;a<r;a++)$o(s[a],e,t,!0)}}function wl(o,e,t,i){const n=ad(i);switch(t){case Sc:return o*e;case bc:return o*e;case wc:return o*e*2;case hr:return o*e/n.components*n.byteLength;case ur:return o*e/n.components*n.byteLength;case Tc:return o*e*2/n.components*n.byteLength;case dr:return o*e*2/n.components*n.byteLength;case _c:return o*e*3/n.components*n.byteLength;case Xt:return o*e*4/n.components*n.byteLength;case fr:return o*e*4/n.components*n.byteLength;case ia:case na:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case sa:case aa:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case _o:case wo:return Math.max(o,16)*Math.max(e,8)/4;case So:case bo:return Math.max(o,8)*Math.max(e,8)/2;case To:case Eo:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Ao:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Co:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Ro:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Po:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Do:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Lo:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case ko:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Io:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Bo:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Fo:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Uo:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case No:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Oo:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case zo:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Vo:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case oa:case Go:case Ho:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Ec:case Wo:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Xo:case qo:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ad(o){switch(o){case ui:case xc:return{byteLength:1,components:1};case us:case yc:case Vn:return{byteLength:2,components:1};case lr:case cr:return{byteLength:2,components:4};case Ji:case rr:case li:return{byteLength:4,components:1};case Mc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ar}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ar);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Hc(){let o=null,e=!1,t=null,i=null;function n(s,a){t(s,a),i=o.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=o.requestAnimationFrame(n),e=!0)},stop:function(){o.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){o=s}}}function od(o){const e=new WeakMap;function t(r,l){const c=r.array,h=r.usage,u=c.byteLength,d=o.createBuffer();o.bindBuffer(l,d),o.bufferData(l,c,h),r.onUploadCallback();let p;if(c instanceof Float32Array)p=o.FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?p=o.HALF_FLOAT:p=o.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=o.SHORT;else if(c instanceof Uint32Array)p=o.UNSIGNED_INT;else if(c instanceof Int32Array)p=o.INT;else if(c instanceof Int8Array)p=o.BYTE;else if(c instanceof Uint8Array)p=o.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:u}}function i(r,l,c){const h=l.array,u=l.updateRanges;if(o.bindBuffer(c,r),u.length===0)o.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){const g=u[d],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){const v=u[p];o.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(r){return r.isInterleavedBufferAttribute&&(r=r.data),e.get(r)}function s(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=e.get(r);l&&(o.deleteBuffer(l.buffer),e.delete(r))}function a(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const h=e.get(r);(!h||h.version<r.version)&&e.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=e.get(r);if(c===void 0)e.set(r,t(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,r,l),c.version=r.version}}return{get:n,remove:s,update:a}}var rd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ld=`#ifdef USE_ALPHAHASH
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
#endif`,cd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ud=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fd=`#ifdef USE_AOMAP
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
#endif`,pd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,md=`#ifdef USE_BATCHING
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
#endif`,gd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Md=`#ifdef USE_IRIDESCENCE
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
#endif`,Sd=`#ifdef USE_BUMPMAP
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
#endif`,_d=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ed=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ad=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Cd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Rd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Pd=`#define PI 3.141592653589793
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
} // validated`,Dd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ld=`vec3 transformedNormal = objectNormal;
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
#endif`,kd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Id=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ud="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Od=`#ifdef USE_ENVMAP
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
#endif`,zd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vd=`#ifdef USE_ENVMAP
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
#endif`,Gd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hd=`#ifdef USE_ENVMAP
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
#endif`,Wd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kd=`#ifdef USE_GRADIENTMAP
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
}`,$d=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qd=`uniform bool receiveShadow;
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
#endif`,Jd=`#ifdef USE_ENVMAP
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
#endif`,ef=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,af=`PhysicalMaterial material;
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
#endif`,of=`struct PhysicalMaterial {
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
}`,rf=`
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
#endif`,lf=`#if defined( RE_IndirectDiffuse )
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
#endif`,cf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,uf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,df=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ff=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vf=`#if defined( USE_POINTS_UV )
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
#endif`,xf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_f=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bf=`#ifdef USE_MORPHTARGETS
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
#endif`,wf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ef=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Af=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Pf=`#ifdef USE_NORMALMAP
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
#endif`,Df=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,If=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ff=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Uf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Of=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qf=`float getShadowMask() {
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
}`,Yf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kf=`#ifdef USE_SKINNING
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
#endif`,$f=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jf=`#ifdef USE_SKINNING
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
#endif`,Zf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ep=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tp=`#ifdef USE_TRANSMISSION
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
#endif`,ip=`#ifdef USE_TRANSMISSION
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
#endif`,np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,op=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const rp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lp=`uniform sampler2D t2D;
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
}`,cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fp=`#include <common>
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
}`,pp=`#if DEPTH_PACKING == 3200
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
}`,mp=`#define DISTANCE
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
}`,gp=`#define DISTANCE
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
}`,vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yp=`uniform float scale;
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
}`,Mp=`uniform vec3 diffuse;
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
}`,Sp=`#include <common>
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
}`,_p=`uniform vec3 diffuse;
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
}`,bp=`#define LAMBERT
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
}`,wp=`#define LAMBERT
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
}`,Tp=`#define MATCAP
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
}`,Ep=`#define MATCAP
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
}`,Ap=`#define NORMAL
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
}`,Cp=`#define NORMAL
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
}`,Rp=`#define PHONG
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
}`,Pp=`#define PHONG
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
}`,Dp=`#define STANDARD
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
}`,Lp=`#define STANDARD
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
}`,kp=`#define TOON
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
}`,Ip=`#define TOON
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
}`,Bp=`uniform float size;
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
}`,Fp=`uniform vec3 diffuse;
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
}`,Up=`#include <common>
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
}`,Np=`uniform vec3 color;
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
}`,Op=`uniform float rotation;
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
}`,zp=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:rd,alphahash_pars_fragment:ld,alphamap_fragment:cd,alphamap_pars_fragment:hd,alphatest_fragment:ud,alphatest_pars_fragment:dd,aomap_fragment:fd,aomap_pars_fragment:pd,batching_pars_vertex:md,batching_vertex:gd,begin_vertex:vd,beginnormal_vertex:xd,bsdfs:yd,iridescence_fragment:Md,bumpmap_pars_fragment:Sd,clipping_planes_fragment:_d,clipping_planes_pars_fragment:bd,clipping_planes_pars_vertex:wd,clipping_planes_vertex:Td,color_fragment:Ed,color_pars_fragment:Ad,color_pars_vertex:Cd,color_vertex:Rd,common:Pd,cube_uv_reflection_fragment:Dd,defaultnormal_vertex:Ld,displacementmap_pars_vertex:kd,displacementmap_vertex:Id,emissivemap_fragment:Bd,emissivemap_pars_fragment:Fd,colorspace_fragment:Ud,colorspace_pars_fragment:Nd,envmap_fragment:Od,envmap_common_pars_fragment:zd,envmap_pars_fragment:Vd,envmap_pars_vertex:Gd,envmap_physical_pars_fragment:Jd,envmap_vertex:Hd,fog_vertex:Wd,fog_pars_vertex:Xd,fog_fragment:qd,fog_pars_fragment:Yd,gradientmap_pars_fragment:Kd,lightmap_pars_fragment:$d,lights_lambert_fragment:jd,lights_lambert_pars_fragment:Zd,lights_pars_begin:Qd,lights_toon_fragment:ef,lights_toon_pars_fragment:tf,lights_phong_fragment:nf,lights_phong_pars_fragment:sf,lights_physical_fragment:af,lights_physical_pars_fragment:of,lights_fragment_begin:rf,lights_fragment_maps:lf,lights_fragment_end:cf,logdepthbuf_fragment:hf,logdepthbuf_pars_fragment:uf,logdepthbuf_pars_vertex:df,logdepthbuf_vertex:ff,map_fragment:pf,map_pars_fragment:mf,map_particle_fragment:gf,map_particle_pars_fragment:vf,metalnessmap_fragment:xf,metalnessmap_pars_fragment:yf,morphinstance_vertex:Mf,morphcolor_vertex:Sf,morphnormal_vertex:_f,morphtarget_pars_vertex:bf,morphtarget_vertex:wf,normal_fragment_begin:Tf,normal_fragment_maps:Ef,normal_pars_fragment:Af,normal_pars_vertex:Cf,normal_vertex:Rf,normalmap_pars_fragment:Pf,clearcoat_normal_fragment_begin:Df,clearcoat_normal_fragment_maps:Lf,clearcoat_pars_fragment:kf,iridescence_pars_fragment:If,opaque_fragment:Bf,packing:Ff,premultiplied_alpha_fragment:Uf,project_vertex:Nf,dithering_fragment:Of,dithering_pars_fragment:zf,roughnessmap_fragment:Vf,roughnessmap_pars_fragment:Gf,shadowmap_pars_fragment:Hf,shadowmap_pars_vertex:Wf,shadowmap_vertex:Xf,shadowmask_pars_fragment:qf,skinbase_vertex:Yf,skinning_pars_vertex:Kf,skinning_vertex:$f,skinnormal_vertex:jf,specularmap_fragment:Zf,specularmap_pars_fragment:Qf,tonemapping_fragment:Jf,tonemapping_pars_fragment:ep,transmission_fragment:tp,transmission_pars_fragment:ip,uv_pars_fragment:np,uv_pars_vertex:sp,uv_vertex:ap,worldpos_vertex:op,background_vert:rp,background_frag:lp,backgroundCube_vert:cp,backgroundCube_frag:hp,cube_vert:up,cube_frag:dp,depth_vert:fp,depth_frag:pp,distanceRGBA_vert:mp,distanceRGBA_frag:gp,equirect_vert:vp,equirect_frag:xp,linedashed_vert:yp,linedashed_frag:Mp,meshbasic_vert:Sp,meshbasic_frag:_p,meshlambert_vert:bp,meshlambert_frag:wp,meshmatcap_vert:Tp,meshmatcap_frag:Ep,meshnormal_vert:Ap,meshnormal_frag:Cp,meshphong_vert:Rp,meshphong_frag:Pp,meshphysical_vert:Dp,meshphysical_frag:Lp,meshtoon_vert:kp,meshtoon_frag:Ip,points_vert:Bp,points_frag:Fp,shadow_vert:Up,shadow_frag:Np,sprite_vert:Op,sprite_frag:zp},de={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},ri={basic:{uniforms:Bt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Bt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new _e(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Bt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Bt([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Bt([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new _e(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Bt([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Bt([de.points,de.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Bt([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Bt([de.common,de.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Bt([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Bt([de.sprite,de.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:Bt([de.common,de.displacementmap,{referencePosition:{value:new S},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:Bt([de.lights,de.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};ri.physical={uniforms:Bt([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};const Ys={r:0,b:0,g:0},Hi=new At,Vp=new qe;function Gp(o,e,t,i,n,s,a){const r=new _e(0);let l=s===!0?0:1,c,h,u=null,d=0,p=null;function g(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?t:e).get(x)),x}function v(M){let x=!1;const A=g(M);A===null?f(r,l):A&&A.isColor&&(f(A,1),x=!0);const w=o.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(o.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function m(M,x){const A=g(x);A&&(A.isCubeTexture||A.mapping===xa)?(h===void 0&&(h=new le(new _t(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:Nn(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:Ut,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),Hi.copy(x.backgroundRotation),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Vp.makeRotationFromEuler(Hi)),h.material.toneMapped=tt.getTransfer(A.colorSpace)!==rt,(u!==A||d!==A.version||p!==o.toneMapping)&&(h.material.needsUpdate=!0,u=A,d=A.version,p=o.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new le(new Et(2,2),new $e({name:"BackgroundMaterial",uniforms:Nn(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=tt.getTransfer(A.colorSpace)!==rt,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||p!==o.toneMapping)&&(c.material.needsUpdate=!0,u=A,d=A.version,p=o.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function f(M,x){M.getRGB(Ys,Bc(o)),i.buffers.color.setClear(Ys.r,Ys.g,Ys.b,x,a)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return r},setClearColor:function(M,x=1){r.set(M),l=x,f(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,f(r,l)},render:v,addToRenderList:m,dispose:y}}function Hp(o,e){const t=o.getParameter(o.MAX_VERTEX_ATTRIBS),i={},n=d(null);let s=n,a=!1;function r(_,L,U,k,N){let W=!1;const G=u(k,U,L);s!==G&&(s=G,c(s.object)),W=p(_,k,U,N),W&&g(_,k,U,N),N!==null&&e.update(N,o.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,x(_,L,U,k),N!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return o.createVertexArray()}function c(_){return o.bindVertexArray(_)}function h(_){return o.deleteVertexArray(_)}function u(_,L,U){const k=U.wireframe===!0;let N=i[_.id];N===void 0&&(N={},i[_.id]=N);let W=N[L.id];W===void 0&&(W={},N[L.id]=W);let G=W[k];return G===void 0&&(G=d(l()),W[k]=G),G}function d(_){const L=[],U=[],k=[];for(let N=0;N<t;N++)L[N]=0,U[N]=0,k[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:U,attributeDivisors:k,object:_,attributes:{},index:null}}function p(_,L,U,k){const N=s.attributes,W=L.attributes;let G=0;const K=U.getAttributes();for(const H in K)if(K[H].location>=0){const he=N[H];let Me=W[H];if(Me===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(Me=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(Me=_.instanceColor)),he===void 0||he.attribute!==Me||Me&&he.data!==Me.data)return!0;G++}return s.attributesNum!==G||s.index!==k}function g(_,L,U,k){const N={},W=L.attributes;let G=0;const K=U.getAttributes();for(const H in K)if(K[H].location>=0){let he=W[H];he===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(he=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(he=_.instanceColor));const Me={};Me.attribute=he,he&&he.data&&(Me.data=he.data),N[H]=Me,G++}s.attributes=N,s.attributesNum=G,s.index=k}function v(){const _=s.newAttributes;for(let L=0,U=_.length;L<U;L++)_[L]=0}function m(_){f(_,0)}function f(_,L){const U=s.newAttributes,k=s.enabledAttributes,N=s.attributeDivisors;U[_]=1,k[_]===0&&(o.enableVertexAttribArray(_),k[_]=1),N[_]!==L&&(o.vertexAttribDivisor(_,L),N[_]=L)}function y(){const _=s.newAttributes,L=s.enabledAttributes;for(let U=0,k=L.length;U<k;U++)L[U]!==_[U]&&(o.disableVertexAttribArray(U),L[U]=0)}function M(_,L,U,k,N,W,G){G===!0?o.vertexAttribIPointer(_,L,U,N,W):o.vertexAttribPointer(_,L,U,k,N,W)}function x(_,L,U,k){v();const N=k.attributes,W=U.getAttributes(),G=L.defaultAttributeValues;for(const K in W){const H=W[K];if(H.location>=0){let J=N[K];if(J===void 0&&(K==="instanceMatrix"&&_.instanceMatrix&&(J=_.instanceMatrix),K==="instanceColor"&&_.instanceColor&&(J=_.instanceColor)),J!==void 0){const he=J.normalized,Me=J.itemSize,ke=e.get(J);if(ke===void 0)continue;const ze=ke.buffer,Y=ke.type,te=ke.bytesPerElement,fe=Y===o.INT||Y===o.UNSIGNED_INT||J.gpuType===rr;if(J.isInterleavedBufferAttribute){const ae=J.data,xe=ae.stride,Ce=J.offset;if(ae.isInstancedInterleavedBuffer){for(let Ue=0;Ue<H.locationSize;Ue++)f(H.location+Ue,ae.meshPerAttribute);_.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Ue=0;Ue<H.locationSize;Ue++)m(H.location+Ue);o.bindBuffer(o.ARRAY_BUFFER,ze);for(let Ue=0;Ue<H.locationSize;Ue++)M(H.location+Ue,Me/H.locationSize,Y,he,xe*te,(Ce+Me/H.locationSize*Ue)*te,fe)}else{if(J.isInstancedBufferAttribute){for(let ae=0;ae<H.locationSize;ae++)f(H.location+ae,J.meshPerAttribute);_.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ae=0;ae<H.locationSize;ae++)m(H.location+ae);o.bindBuffer(o.ARRAY_BUFFER,ze);for(let ae=0;ae<H.locationSize;ae++)M(H.location+ae,Me/H.locationSize,Y,he,Me*te,Me/H.locationSize*ae*te,fe)}}else if(G!==void 0){const he=G[K];if(he!==void 0)switch(he.length){case 2:o.vertexAttrib2fv(H.location,he);break;case 3:o.vertexAttrib3fv(H.location,he);break;case 4:o.vertexAttrib4fv(H.location,he);break;default:o.vertexAttrib1fv(H.location,he)}}}}y()}function A(){R();for(const _ in i){const L=i[_];for(const U in L){const k=L[U];for(const N in k)h(k[N].object),delete k[N];delete L[U]}delete i[_]}}function w(_){if(i[_.id]===void 0)return;const L=i[_.id];for(const U in L){const k=L[U];for(const N in k)h(k[N].object),delete k[N];delete L[U]}delete i[_.id]}function C(_){for(const L in i){const U=i[L];if(U[_.id]===void 0)continue;const k=U[_.id];for(const N in k)h(k[N].object),delete k[N];delete U[_.id]}}function R(){b(),a=!0,s!==n&&(s=n,c(s.object))}function b(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:r,reset:R,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function Wp(o,e,t){let i;function n(c){i=c}function s(c,h){o.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,u){u!==0&&(o.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function r(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,i,1)}function l(c,h,u,d){if(u===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];t.update(g,i,1)}}this.setMode=n,this.render=s,this.renderInstances=a,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function Xp(o,e,t,i){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");n=o.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(C){return!(C!==Xt&&i.convert(C)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(C){const R=C===Vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==ui&&i.convert(C)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==li&&!R)}function l(C){if(C==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),g=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=o.getParameter(o.MAX_TEXTURE_SIZE),m=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),f=o.getParameter(o.MAX_VERTEX_ATTRIBS),y=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),M=o.getParameter(o.MAX_VARYING_VECTORS),x=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,w=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:A,maxSamples:w}}function qp(o){const e=this;let t=null,i=0,n=!1,s=!1;const a=new Xi,r=new Oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||i!==0||n;return n=d,i=u.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,f=o.get(u);if(!n||g===null||g.length===0||s&&!m)s?h(null):c();else{const y=s?0:i,M=y*4;let x=f.clippingState||null;l.value=x,x=h(g,d,M,p);for(let A=0;A!==M;++A)x[A]=t[A];f.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,p,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const f=p+v*4,y=d.matrixWorldInverse;r.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let M=0,x=p;M!==v;++M,x+=4)a.copy(u[M]).applyMatrix4(y,r),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Yp(o){let e=new WeakMap;function t(a,r){return r===xo?a.mapping=kn:r===yo&&(a.mapping=In),a}function i(a){if(a&&a.isTexture){const r=a.mapping;if(r===xo||r===yo)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Vu(l.height);return c.fromEquirectangularTexture(o,a),e.set(a,c),a.addEventListener("dispose",n),t(c.texture,a.mapping)}else return null}}return a}function n(a){const r=a.target;r.removeEventListener("dispose",n);const l=e.get(r);l!==void 0&&(e.delete(r),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const Tn=4,Tl=[.125,.215,.35,.446,.526,.582],Ki=20,ja=new Sr,El=new _e;let Za=null,Qa=0,Ja=0,eo=!1;const qi=(1+Math.sqrt(5))/2,Sn=1/qi,Al=[new S(-qi,Sn,0),new S(qi,Sn,0),new S(-Sn,0,qi),new S(Sn,0,qi),new S(0,qi,-Sn),new S(0,qi,Sn),new S(-1,1,-1),new S(1,1,-1),new S(-1,1,1),new S(1,1,1)];class Cl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100){Za=this._renderer.getRenderTarget(),Qa=this._renderer.getActiveCubeFace(),Ja=this._renderer.getActiveMipmapLevel(),eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,n,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Za,Qa,Ja),this._renderer.xr.enabled=eo,e.scissorTest=!1,Ks(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===kn||e.mapping===In?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Za=this._renderer.getRenderTarget(),Qa=this._renderer.getActiveCubeFace(),Ja=this._renderer.getActiveMipmapLevel(),eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ot,minFilter:Ot,generateMipmaps:!1,type:Vn,format:Xt,colorSpace:Un,depthBuffer:!1},n=Rl(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rl(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kp(s)),this._blurMaterial=$p(s,e,t)}return n}_compileMaterial(e){const t=new le(this._lodPlanes[0],e);this._renderer.compile(t,ja)}_sceneToCubeUV(e,t,i,n){const r=new Zt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(El),h.toneMapping=Bi,h.autoClear=!1;const p=new st({name:"PMREM.Background",side:Ut,depthWrite:!1,depthTest:!1}),g=new le(new _t,p);let v=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,v=!0):(p.color.copy(El),v=!0);for(let f=0;f<6;f++){const y=f%3;y===0?(r.up.set(0,l[f],0),r.lookAt(c[f],0,0)):y===1?(r.up.set(0,0,l[f]),r.lookAt(0,c[f],0)):(r.up.set(0,l[f],0),r.lookAt(0,0,c[f]));const M=this._cubeSize;Ks(n,y*M,f>2?M:0,M,M),h.setRenderTarget(n),v&&h.render(g,r),h.render(e,r)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,n=e.mapping===kn||e.mapping===In;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pl());const s=n?this._cubemapMaterial:this._equirectMaterial,a=new le(this._lodPlanes[0],s),r=s.uniforms;r.envMap.value=e;const l=this._cubeSize;Ks(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,ja)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const n=this._lodPlanes.length;for(let s=1;s<n;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),r=Al[(n-s-1)%Al.length];this._blur(e,s-1,s,a,r)}t.autoClear=i}_blur(e,t,i,n,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,n,"latitudinal",s),this._halfBlur(a,e,i,i,n,"longitudinal",s)}_halfBlur(e,t,i,n,s,a,r){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new le(this._lodPlanes[n],c),d=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Ki-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):Ki;m>Ki&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ki}`);const f=[];let y=0;for(let C=0;C<Ki;++C){const R=C/v,b=Math.exp(-R*R/2);f.push(b),C===0?y+=b:C<m&&(y+=2*b)}for(let C=0;C<f.length;C++)f[C]=f[C]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",r&&(d.poleAxis.value=r);const{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-i;const x=this._sizeLods[n],A=3*x*(n>M-Tn?n-M+Tn:0),w=4*(this._cubeSize-x);Ks(t,A,w,3*x,2*x),l.setRenderTarget(t),l.render(u,ja)}}function Kp(o){const e=[],t=[],i=[];let n=o;const s=o-Tn+1+Tl.length;for(let a=0;a<s;a++){const r=Math.pow(2,n);t.push(r);let l=1/r;a>o-Tn?l=Tl[a-o+Tn-1]:a===0&&(l=0),i.push(l);const c=1/(r-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,v=3,m=2,f=1,y=new Float32Array(v*g*p),M=new Float32Array(m*g*p),x=new Float32Array(f*g*p);for(let w=0;w<p;w++){const C=w%3*2/3-1,R=w>2?0:-1,b=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];y.set(b,v*g*w),M.set(d,m*g*w);const _=[w,w,w,w,w,w];x.set(_,f*g*w)}const A=new dt;A.setAttribute("position",new Ct(y,v)),A.setAttribute("uv",new Ct(M,m)),A.setAttribute("faceIndex",new Ct(x,f)),e.push(A),n>Tn&&n--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Rl(o,e,t){const i=new ci(o,e,t);return i.texture.mapping=xa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ks(o,e,t,i,n){o.viewport.set(e,t,i,n),o.scissor.set(e,t,i,n)}function $p(o,e,t){const i=new Float32Array(Ki),n=new S(0,1,0);return new $e({name:"SphericalGaussianBlur",defines:{n:Ki,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:_r(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Pl(){return new $e({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_r(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Dl(){return new $e({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_r(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function _r(){return`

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
	`}function jp(o){let e=new WeakMap,t=null;function i(r){if(r&&r.isTexture){const l=r.mapping,c=l===xo||l===yo,h=l===kn||l===In;if(c||h){let u=e.get(r);const d=u!==void 0?u.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==d)return t===null&&(t=new Cl(o)),u=c?t.fromEquirectangular(r,u):t.fromCubemap(r,u),u.texture.pmremVersion=r.pmremVersion,e.set(r,u),u.texture;if(u!==void 0)return u.texture;{const p=r.image;return c&&p&&p.height>0||h&&p&&n(p)?(t===null&&(t=new Cl(o)),u=c?t.fromEquirectangular(r):t.fromCubemap(r),u.texture.pmremVersion=r.pmremVersion,e.set(r,u),r.addEventListener("dispose",s),u.texture):null}}}return r}function n(r){let l=0;const c=6;for(let h=0;h<c;h++)r[h]!==void 0&&l++;return l===c}function s(r){const l=r.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Zp(o){const e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=o.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const n=t(i);return n===null&&bn("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Qp(o,e,t,i){const n={},s=new WeakMap;function a(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete n[d.id];const p=s.get(d);p&&(e.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function r(u,d){return n[d.id]===!0||(d.addEventListener("dispose",a),n[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const p in d)e.update(d[p],o.ARRAY_BUFFER)}function c(u){const d=[],p=u.index,g=u.attributes.position;let v=0;if(p!==null){const y=p.array;v=p.version;for(let M=0,x=y.length;M<x;M+=3){const A=y[M+0],w=y[M+1],C=y[M+2];d.push(A,w,w,C,C,A)}}else if(g!==void 0){const y=g.array;v=g.version;for(let M=0,x=y.length/3-1;M<x;M+=3){const A=M+0,w=M+1,C=M+2;d.push(A,w,w,C,C,A)}}else return;const m=new(Rc(d)?Ic:kc)(d,1);m.version=v;const f=s.get(u);f&&e.remove(f),s.set(u,m)}function h(u){const d=s.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return s.get(u)}return{get:r,update:l,getWireframeAttribute:h}}function Jp(o,e,t){let i;function n(d){i=d}let s,a;function r(d){s=d.type,a=d.bytesPerElement}function l(d,p){o.drawElements(i,p,s,d*a),t.update(p,i,1)}function c(d,p,g){g!==0&&(o.drawElementsInstanced(i,p,s,d*a,g),t.update(p,i,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,i,1)}function u(d,p,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,d,0,v,0,g);let f=0;for(let y=0;y<g;y++)f+=p[y]*v[y];t.update(f,i,1)}}this.setMode=n,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function em(o){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,r){switch(t.calls++,a){case o.TRIANGLES:t.triangles+=r*(s/3);break;case o.LINES:t.lines+=r*(s/2);break;case o.LINE_STRIP:t.lines+=r*(s-1);break;case o.LINE_LOOP:t.lines+=r*s;break;case o.POINTS:t.points+=r*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function tm(o,e,t){const i=new WeakMap,n=new gt;function s(a,r,l){const c=a.morphTargetInfluences,h=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(r);if(d===void 0||d.count!==u){let _=function(){R.dispose(),i.delete(r),r.removeEventListener("dispose",_)};var p=_;d!==void 0&&d.texture.dispose();const g=r.morphAttributes.position!==void 0,v=r.morphAttributes.normal!==void 0,m=r.morphAttributes.color!==void 0,f=r.morphAttributes.position||[],y=r.morphAttributes.normal||[],M=r.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let A=r.attributes.position.count*x,w=1;A>e.maxTextureSize&&(w=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const C=new Float32Array(A*w*4*u),R=new Dc(C,A,w,u);R.type=li,R.needsUpdate=!0;const b=x*4;for(let L=0;L<u;L++){const U=f[L],k=y[L],N=M[L],W=A*w*4*L;for(let G=0;G<U.count;G++){const K=G*b;g===!0&&(n.fromBufferAttribute(U,G),C[W+K+0]=n.x,C[W+K+1]=n.y,C[W+K+2]=n.z,C[W+K+3]=0),v===!0&&(n.fromBufferAttribute(k,G),C[W+K+4]=n.x,C[W+K+5]=n.y,C[W+K+6]=n.z,C[W+K+7]=0),m===!0&&(n.fromBufferAttribute(N,G),C[W+K+8]=n.x,C[W+K+9]=n.y,C[W+K+10]=n.z,C[W+K+11]=N.itemSize===4?n.w:1)}}d={count:u,texture:R,size:new Re(A,w)},i.set(r,d),r.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(o,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=r.morphTargetsRelative?1:1-g;l.getUniforms().setValue(o,"morphTargetBaseInfluence",v),l.getUniforms().setValue(o,"morphTargetInfluences",c)}l.getUniforms().setValue(o,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(o,"morphTargetsTextureSize",d.size)}return{update:s}}function im(o,e,t,i){let n=new WeakMap;function s(l){const c=i.render.frame,h=l.geometry,u=e.get(l,h);if(n.get(u)!==c&&(e.update(u),n.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),n.get(l)!==c&&(t.update(l.instanceMatrix,o.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,o.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;n.get(d)!==c&&(d.update(),n.set(d,c))}return u}function a(){n=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}const Wc=new Lt,Ll=new Vc(1,1),Xc=new Dc,qc=new Tu,Yc=new Uc,kl=[],Il=[],Bl=new Float32Array(16),Fl=new Float32Array(9),Ul=new Float32Array(4);function Hn(o,e,t){const i=o[0];if(i<=0||i>0)return o;const n=e*t;let s=kl[n];if(s===void 0&&(s=new Float32Array(n),kl[n]=s),e!==0){i.toArray(s,0);for(let a=1,r=0;a!==e;++a)r+=t,o[a].toArray(s,r)}return s}function yt(o,e){if(o.length!==e.length)return!1;for(let t=0,i=o.length;t<i;t++)if(o[t]!==e[t])return!1;return!0}function Mt(o,e){for(let t=0,i=e.length;t<i;t++)o[t]=e[t]}function _a(o,e){let t=Il[e];t===void 0&&(t=new Int32Array(e),Il[e]=t);for(let i=0;i!==e;++i)t[i]=o.allocateTextureUnit();return t}function nm(o,e){const t=this.cache;t[0]!==e&&(o.uniform1f(this.addr,e),t[0]=e)}function sm(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;o.uniform2fv(this.addr,e),Mt(t,e)}}function am(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yt(t,e))return;o.uniform3fv(this.addr,e),Mt(t,e)}}function om(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;o.uniform4fv(this.addr,e),Mt(t,e)}}function rm(o,e){const t=this.cache,i=e.elements;if(i===void 0){if(yt(t,e))return;o.uniformMatrix2fv(this.addr,!1,e),Mt(t,e)}else{if(yt(t,i))return;Ul.set(i),o.uniformMatrix2fv(this.addr,!1,Ul),Mt(t,i)}}function lm(o,e){const t=this.cache,i=e.elements;if(i===void 0){if(yt(t,e))return;o.uniformMatrix3fv(this.addr,!1,e),Mt(t,e)}else{if(yt(t,i))return;Fl.set(i),o.uniformMatrix3fv(this.addr,!1,Fl),Mt(t,i)}}function cm(o,e){const t=this.cache,i=e.elements;if(i===void 0){if(yt(t,e))return;o.uniformMatrix4fv(this.addr,!1,e),Mt(t,e)}else{if(yt(t,i))return;Bl.set(i),o.uniformMatrix4fv(this.addr,!1,Bl),Mt(t,i)}}function hm(o,e){const t=this.cache;t[0]!==e&&(o.uniform1i(this.addr,e),t[0]=e)}function um(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;o.uniform2iv(this.addr,e),Mt(t,e)}}function dm(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;o.uniform3iv(this.addr,e),Mt(t,e)}}function fm(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;o.uniform4iv(this.addr,e),Mt(t,e)}}function pm(o,e){const t=this.cache;t[0]!==e&&(o.uniform1ui(this.addr,e),t[0]=e)}function mm(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;o.uniform2uiv(this.addr,e),Mt(t,e)}}function gm(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;o.uniform3uiv(this.addr,e),Mt(t,e)}}function vm(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;o.uniform4uiv(this.addr,e),Mt(t,e)}}function xm(o,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(o.uniform1i(this.addr,n),i[0]=n);let s;this.type===o.SAMPLER_2D_SHADOW?(Ll.compareFunction=Cc,s=Ll):s=Wc,t.setTexture2D(e||s,n)}function ym(o,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(o.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||qc,n)}function Mm(o,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(o.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||Yc,n)}function Sm(o,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(o.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||Xc,n)}function _m(o){switch(o){case 5126:return nm;case 35664:return sm;case 35665:return am;case 35666:return om;case 35674:return rm;case 35675:return lm;case 35676:return cm;case 5124:case 35670:return hm;case 35667:case 35671:return um;case 35668:case 35672:return dm;case 35669:case 35673:return fm;case 5125:return pm;case 36294:return mm;case 36295:return gm;case 36296:return vm;case 35678:case 36198:case 36298:case 36306:case 35682:return xm;case 35679:case 36299:case 36307:return ym;case 35680:case 36300:case 36308:case 36293:return Mm;case 36289:case 36303:case 36311:case 36292:return Sm}}function bm(o,e){o.uniform1fv(this.addr,e)}function wm(o,e){const t=Hn(e,this.size,2);o.uniform2fv(this.addr,t)}function Tm(o,e){const t=Hn(e,this.size,3);o.uniform3fv(this.addr,t)}function Em(o,e){const t=Hn(e,this.size,4);o.uniform4fv(this.addr,t)}function Am(o,e){const t=Hn(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,t)}function Cm(o,e){const t=Hn(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,t)}function Rm(o,e){const t=Hn(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,t)}function Pm(o,e){o.uniform1iv(this.addr,e)}function Dm(o,e){o.uniform2iv(this.addr,e)}function Lm(o,e){o.uniform3iv(this.addr,e)}function km(o,e){o.uniform4iv(this.addr,e)}function Im(o,e){o.uniform1uiv(this.addr,e)}function Bm(o,e){o.uniform2uiv(this.addr,e)}function Fm(o,e){o.uniform3uiv(this.addr,e)}function Um(o,e){o.uniform4uiv(this.addr,e)}function Nm(o,e,t){const i=this.cache,n=e.length,s=_a(t,n);yt(i,s)||(o.uniform1iv(this.addr,s),Mt(i,s));for(let a=0;a!==n;++a)t.setTexture2D(e[a]||Wc,s[a])}function Om(o,e,t){const i=this.cache,n=e.length,s=_a(t,n);yt(i,s)||(o.uniform1iv(this.addr,s),Mt(i,s));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||qc,s[a])}function zm(o,e,t){const i=this.cache,n=e.length,s=_a(t,n);yt(i,s)||(o.uniform1iv(this.addr,s),Mt(i,s));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||Yc,s[a])}function Vm(o,e,t){const i=this.cache,n=e.length,s=_a(t,n);yt(i,s)||(o.uniform1iv(this.addr,s),Mt(i,s));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||Xc,s[a])}function Gm(o){switch(o){case 5126:return bm;case 35664:return wm;case 35665:return Tm;case 35666:return Em;case 35674:return Am;case 35675:return Cm;case 35676:return Rm;case 5124:case 35670:return Pm;case 35667:case 35671:return Dm;case 35668:case 35672:return Lm;case 35669:case 35673:return km;case 5125:return Im;case 36294:return Bm;case 36295:return Fm;case 36296:return Um;case 35678:case 36198:case 36298:case 36306:case 35682:return Nm;case 35679:case 36299:case 36307:return Om;case 35680:case 36300:case 36308:case 36293:return zm;case 36289:case 36303:case 36311:case 36292:return Vm}}class Hm{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=_m(t.type)}}class Wm{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Gm(t.type)}}class Xm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const n=this.seq;for(let s=0,a=n.length;s!==a;++s){const r=n[s];r.setValue(e,t[r.id],i)}}}const to=/(\w+)(\])?(\[|\.)?/g;function Nl(o,e){o.seq.push(e),o.map[e.id]=e}function qm(o,e,t){const i=o.name,n=i.length;for(to.lastIndex=0;;){const s=to.exec(i),a=to.lastIndex;let r=s[1];const l=s[2]==="]",c=s[3];if(l&&(r=r|0),c===void 0||c==="["&&a+2===n){Nl(t,c===void 0?new Hm(r,o,e):new Wm(r,o,e));break}else{let u=t.map[r];u===void 0&&(u=new Xm(r),Nl(t,u)),t=u}}}class ra{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const s=e.getActiveUniform(t,n),a=e.getUniformLocation(t,s.name);qm(s,a,this)}}setValue(e,t,i,n){const s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){const n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,a=t.length;s!==a;++s){const r=t[s],l=i[r.id];l.needsUpdate!==!1&&r.setValue(e,l.value,n)}}static seqWithValue(e,t){const i=[];for(let n=0,s=e.length;n!==s;++n){const a=e[n];a.id in t&&i.push(a)}return i}}function Ol(o,e,t){const i=o.createShader(e);return o.shaderSource(i,t),o.compileShader(i),i}const Ym=37297;let Km=0;function $m(o,e){const t=o.split(`
`),i=[],n=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=n;a<s;a++){const r=a+1;i.push(`${r===e?">":" "} ${r}: ${t[a]}`)}return i.join(`
`)}const zl=new Oe;function jm(o){tt._getMatrix(zl,tt.workingColorSpace,o);const e=`mat3( ${zl.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(o)){case ua:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function Vl(o,e,t){const i=o.getShaderParameter(e,o.COMPILE_STATUS),n=o.getShaderInfoLog(e).trim();if(i&&n==="")return"";const s=/ERROR: 0:(\d+)/.exec(n);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+n+`

`+$m(o.getShaderSource(e),a)}else return n}function Zm(o,e){const t=jm(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Qm(o,e){let t;switch(e){case Fh:t="Linear";break;case Uh:t="Reinhard";break;case Nh:t="Cineon";break;case Oh:t="ACESFilmic";break;case Vh:t="AgX";break;case Gh:t="Neutral";break;case zh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+o+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const $s=new S;function Jm(){tt.getLuminanceCoefficients($s);const o=$s.x.toFixed(4),e=$s.y.toFixed(4),t=$s.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e0(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(as).join(`
`)}function t0(o){const e=[];for(const t in o){const i=o[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function i0(o,e){const t={},i=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const s=o.getActiveAttrib(e,n),a=s.name;let r=1;s.type===o.FLOAT_MAT2&&(r=2),s.type===o.FLOAT_MAT3&&(r=3),s.type===o.FLOAT_MAT4&&(r=4),t[a]={type:s.type,location:o.getAttribLocation(e,a),locationSize:r}}return t}function as(o){return o!==""}function Gl(o,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Hl(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const n0=/^[ \t]*#include +<([\w\d./]+)>/gm;function jo(o){return o.replace(n0,a0)}const s0=new Map;function a0(o,e){let t=We[e];if(t===void 0){const i=s0.get(e);if(i!==void 0)t=We[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return jo(t)}const o0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wl(o){return o.replace(o0,r0)}function r0(o,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Xl(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}function l0(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===or?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===mc?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Si&&(e="SHADOWMAP_TYPE_VSM"),e}function c0(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case kn:case In:e="ENVMAP_TYPE_CUBE";break;case xa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function h0(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case In:e="ENVMAP_MODE_REFRACTION";break}return e}function u0(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case gc:e="ENVMAP_BLENDING_MULTIPLY";break;case Ih:e="ENVMAP_BLENDING_MIX";break;case Bh:e="ENVMAP_BLENDING_ADD";break}return e}function d0(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function f0(o,e,t,i){const n=o.getContext(),s=t.defines;let a=t.vertexShader,r=t.fragmentShader;const l=l0(t),c=c0(t),h=h0(t),u=u0(t),d=d0(t),p=e0(t),g=t0(s),v=n.createProgram();let m,f,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(as).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(as).join(`
`),f.length>0&&(f+=`
`)):(m=[Xl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(as).join(`
`),f=[Xl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bi?"#define TONE_MAPPING":"",t.toneMapping!==Bi?We.tonemapping_pars_fragment:"",t.toneMapping!==Bi?Qm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,Zm("linearToOutputTexel",t.outputColorSpace),Jm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(as).join(`
`)),a=jo(a),a=Gl(a,t),a=Hl(a,t),r=jo(r),r=Gl(r,t),r=Hl(r,t),a=Wl(a),r=Wl(r),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Wr?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const M=y+m+a,x=y+f+r,A=Ol(n,n.VERTEX_SHADER,M),w=Ol(n,n.FRAGMENT_SHADER,x);n.attachShader(v,A),n.attachShader(v,w),t.index0AttributeName!==void 0?n.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function C(L){if(o.debug.checkShaderErrors){const U=n.getProgramInfoLog(v).trim(),k=n.getShaderInfoLog(A).trim(),N=n.getShaderInfoLog(w).trim();let W=!0,G=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(W=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(n,v,A,w);else{const K=Vl(n,A,"vertex"),H=Vl(n,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+U+`
`+K+`
`+H)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(k===""||N==="")&&(G=!1);G&&(L.diagnostics={runnable:W,programLog:U,vertexShader:{log:k,prefix:m},fragmentShader:{log:N,prefix:f}})}n.deleteShader(A),n.deleteShader(w),R=new ra(n,v),b=i0(n,v)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=n.getProgramParameter(v,Ym)),_},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Km++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=w,this}let p0=0;class m0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new g0(e),t.set(e,i)),i}}class g0{constructor(e){this.id=p0++,this.code=e,this.usedTimes=0}}function v0(o,e,t,i,n,s,a){const r=new mr,l=new m0,c=new Set,h=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures;let p=n.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,_,L,U,k){const N=U.fog,W=k.geometry,G=b.isMeshStandardMaterial?U.environment:null,K=(b.isMeshStandardMaterial?t:e).get(b.envMap||G),H=K&&K.mapping===xa?K.image.height:null,J=g[b.type];b.precision!==null&&(p=n.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));const he=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Me=he!==void 0?he.length:0;let ke=0;W.morphAttributes.position!==void 0&&(ke=1),W.morphAttributes.normal!==void 0&&(ke=2),W.morphAttributes.color!==void 0&&(ke=3);let ze,Y,te,fe;if(J){const at=ri[J];ze=at.vertexShader,Y=at.fragmentShader}else ze=b.vertexShader,Y=b.fragmentShader,l.update(b),te=l.getVertexShaderID(b),fe=l.getFragmentShaderID(b);const ae=o.getRenderTarget(),xe=o.state.buffers.depth.getReversed(),Ce=k.isInstancedMesh===!0,Ue=k.isBatchedMesh===!0,ct=!!b.map,Xe=!!b.matcap,Z=!!K,P=!!b.aoMap,Pe=!!b.lightMap,se=!!b.bumpMap,ce=!!b.normalMap,ie=!!b.displacementMap,Ve=!!b.emissiveMap,ue=!!b.metalnessMap,D=!!b.roughnessMap,T=b.anisotropy>0,O=b.clearcoat>0,j=b.dispersion>0,ee=b.iridescence>0,$=b.sheen>0,Ae=b.transmission>0,ge=T&&!!b.anisotropyMap,be=O&&!!b.clearcoatMap,Ze=O&&!!b.clearcoatNormalMap,oe=O&&!!b.clearcoatRoughnessMap,we=ee&&!!b.iridescenceMap,Ie=ee&&!!b.iridescenceThicknessMap,Be=$&&!!b.sheenColorMap,Te=$&&!!b.sheenRoughnessMap,je=!!b.specularMap,He=!!b.specularColorMap,ht=!!b.specularIntensityMap,I=Ae&&!!b.transmissionMap,pe=Ae&&!!b.thicknessMap,q=!!b.gradientMap,Q=!!b.alphaMap,ye=b.alphaTest>0,ve=!!b.alphaHash,Ge=!!b.extensions;let pt=Bi;b.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(pt=o.toneMapping);const Rt={shaderID:J,shaderType:b.type,shaderName:b.name,vertexShader:ze,fragmentShader:Y,defines:b.defines,customVertexShaderID:te,customFragmentShaderID:fe,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Ue,batchingColor:Ue&&k._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&k.instanceColor!==null,instancingMorph:Ce&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ae===null?o.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Un,alphaToCoverage:!!b.alphaToCoverage,map:ct,matcap:Xe,envMap:Z,envMapMode:Z&&K.mapping,envMapCubeUVHeight:H,aoMap:P,lightMap:Pe,bumpMap:se,normalMap:ce,displacementMap:d&&ie,emissiveMap:Ve,normalMapObjectSpace:ce&&b.normalMapType===qh,normalMapTangentSpace:ce&&b.normalMapType===Ac,metalnessMap:ue,roughnessMap:D,anisotropy:T,anisotropyMap:ge,clearcoat:O,clearcoatMap:be,clearcoatNormalMap:Ze,clearcoatRoughnessMap:oe,dispersion:j,iridescence:ee,iridescenceMap:we,iridescenceThicknessMap:Ie,sheen:$,sheenColorMap:Be,sheenRoughnessMap:Te,specularMap:je,specularColorMap:He,specularIntensityMap:ht,transmission:Ae,transmissionMap:I,thicknessMap:pe,gradientMap:q,opaque:b.transparent===!1&&b.blending===bi&&b.alphaToCoverage===!1,alphaMap:Q,alphaTest:ye,alphaHash:ve,combine:b.combine,mapUv:ct&&v(b.map.channel),aoMapUv:P&&v(b.aoMap.channel),lightMapUv:Pe&&v(b.lightMap.channel),bumpMapUv:se&&v(b.bumpMap.channel),normalMapUv:ce&&v(b.normalMap.channel),displacementMapUv:ie&&v(b.displacementMap.channel),emissiveMapUv:Ve&&v(b.emissiveMap.channel),metalnessMapUv:ue&&v(b.metalnessMap.channel),roughnessMapUv:D&&v(b.roughnessMap.channel),anisotropyMapUv:ge&&v(b.anisotropyMap.channel),clearcoatMapUv:be&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:Ze&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Te&&v(b.sheenRoughnessMap.channel),specularMapUv:je&&v(b.specularMap.channel),specularColorMapUv:He&&v(b.specularColorMap.channel),specularIntensityMapUv:ht&&v(b.specularIntensityMap.channel),transmissionMapUv:I&&v(b.transmissionMap.channel),thicknessMapUv:pe&&v(b.thicknessMap.channel),alphaMapUv:Q&&v(b.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(ce||T),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!W.attributes.uv&&(ct||Q),fog:!!N,useFog:b.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:xe,skinning:k.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:ke,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:o.shadowMap.enabled&&L.length>0,shadowMapType:o.shadowMap.type,toneMapping:pt,decodeVideoTexture:ct&&b.map.isVideoTexture===!0&&tt.getTransfer(b.map.colorSpace)===rt,decodeVideoTextureEmissive:Ve&&b.emissiveMap.isVideoTexture===!0&&tt.getTransfer(b.emissiveMap.colorSpace)===rt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ke,flipSided:b.side===Ut,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ge&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&b.extensions.multiDraw===!0||Ue)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Rt.vertexUv1s=c.has(1),Rt.vertexUv2s=c.has(2),Rt.vertexUv3s=c.has(3),c.clear(),Rt}function f(b){const _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(const L in b.defines)_.push(L),_.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(y(_,b),M(_,b),_.push(o.outputColorSpace)),_.push(b.customProgramCacheKey),_.join()}function y(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function M(b,_){r.disableAll(),_.supportsVertexTextures&&r.enable(0),_.instancing&&r.enable(1),_.instancingColor&&r.enable(2),_.instancingMorph&&r.enable(3),_.matcap&&r.enable(4),_.envMap&&r.enable(5),_.normalMapObjectSpace&&r.enable(6),_.normalMapTangentSpace&&r.enable(7),_.clearcoat&&r.enable(8),_.iridescence&&r.enable(9),_.alphaTest&&r.enable(10),_.vertexColors&&r.enable(11),_.vertexAlphas&&r.enable(12),_.vertexUv1s&&r.enable(13),_.vertexUv2s&&r.enable(14),_.vertexUv3s&&r.enable(15),_.vertexTangents&&r.enable(16),_.anisotropy&&r.enable(17),_.alphaHash&&r.enable(18),_.batching&&r.enable(19),_.dispersion&&r.enable(20),_.batchingColor&&r.enable(21),b.push(r.mask),r.disableAll(),_.fog&&r.enable(0),_.useFog&&r.enable(1),_.flatShading&&r.enable(2),_.logarithmicDepthBuffer&&r.enable(3),_.reverseDepthBuffer&&r.enable(4),_.skinning&&r.enable(5),_.morphTargets&&r.enable(6),_.morphNormals&&r.enable(7),_.morphColors&&r.enable(8),_.premultipliedAlpha&&r.enable(9),_.shadowMapEnabled&&r.enable(10),_.doubleSided&&r.enable(11),_.flipSided&&r.enable(12),_.useDepthPacking&&r.enable(13),_.dithering&&r.enable(14),_.transmission&&r.enable(15),_.sheen&&r.enable(16),_.opaque&&r.enable(17),_.pointsUvs&&r.enable(18),_.decodeVideoTexture&&r.enable(19),_.decodeVideoTextureEmissive&&r.enable(20),_.alphaToCoverage&&r.enable(21),b.push(r.mask)}function x(b){const _=g[b.type];let L;if(_){const U=ri[_];L=Uu.clone(U.uniforms)}else L=b.uniforms;return L}function A(b,_){let L;for(let U=0,k=h.length;U<k;U++){const N=h[U];if(N.cacheKey===_){L=N,++L.usedTimes;break}}return L===void 0&&(L=new f0(o,_,b,s),h.push(L)),L}function w(b){if(--b.usedTimes===0){const _=h.indexOf(b);h[_]=h[h.length-1],h.pop(),b.destroy()}}function C(b){l.remove(b)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:A,releaseProgram:w,releaseShaderCache:C,programs:h,dispose:R}}function x0(){let o=new WeakMap;function e(a){return o.has(a)}function t(a){let r=o.get(a);return r===void 0&&(r={},o.set(a,r)),r}function i(a){o.delete(a)}function n(a,r,l){o.get(a)[r]=l}function s(){o=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:s}}function y0(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function ql(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function Yl(){const o=[];let e=0;const t=[],i=[],n=[];function s(){e=0,t.length=0,i.length=0,n.length=0}function a(u,d,p,g,v,m){let f=o[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},o[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=v,f.group=m),e++,f}function r(u,d,p,g,v,m){const f=a(u,d,p,g,v,m);p.transmission>0?i.push(f):p.transparent===!0?n.push(f):t.push(f)}function l(u,d,p,g,v,m){const f=a(u,d,p,g,v,m);p.transmission>0?i.unshift(f):p.transparent===!0?n.unshift(f):t.unshift(f)}function c(u,d){t.length>1&&t.sort(u||y0),i.length>1&&i.sort(d||ql),n.length>1&&n.sort(d||ql)}function h(){for(let u=e,d=o.length;u<d;u++){const p=o[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:n,init:s,push:r,unshift:l,finish:h,sort:c}}function M0(){let o=new WeakMap;function e(i,n){const s=o.get(i);let a;return s===void 0?(a=new Yl,o.set(i,[a])):n>=s.length?(a=new Yl,s.push(a)):a=s[n],a}function t(){o=new WeakMap}return{get:e,dispose:t}}function S0(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new S,color:new _e};break;case"SpotLight":t={position:new S,direction:new S,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new S,color:new _e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new S,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":t={color:new _e,position:new S,halfWidth:new S,halfHeight:new S};break}return o[e.id]=t,t}}}function _0(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=t,t}}}let b0=0;function w0(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function T0(o){const e=new S0,t=_0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new S);const n=new S,s=new qe,a=new qe;function r(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,g=0,v=0,m=0,f=0,y=0,M=0,x=0,A=0,w=0,C=0;c.sort(w0);for(let b=0,_=c.length;b<_;b++){const L=c[b],U=L.color,k=L.intensity,N=L.distance,W=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=U.r*k,u+=U.g*k,d+=U.b*k;else if(L.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(L.sh.coefficients[G],k);C++}else if(L.isDirectionalLight){const G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const K=L.shadow,H=t.get(L);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,i.directionalShadow[p]=H,i.directionalShadowMap[p]=W,i.directionalShadowMatrix[p]=L.shadow.matrix,y++}i.directional[p]=G,p++}else if(L.isSpotLight){const G=e.get(L);G.position.setFromMatrixPosition(L.matrixWorld),G.color.copy(U).multiplyScalar(k),G.distance=N,G.coneCos=Math.cos(L.angle),G.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),G.decay=L.decay,i.spot[v]=G;const K=L.shadow;if(L.map&&(i.spotLightMap[A]=L.map,A++,K.updateMatrices(L),L.castShadow&&w++),i.spotLightMatrix[v]=K.matrix,L.castShadow){const H=t.get(L);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,i.spotShadow[v]=H,i.spotShadowMap[v]=W,x++}v++}else if(L.isRectAreaLight){const G=e.get(L);G.color.copy(U).multiplyScalar(k),G.halfWidth.set(L.width*.5,0,0),G.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=G,m++}else if(L.isPointLight){const G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),G.distance=L.distance,G.decay=L.decay,L.castShadow){const K=L.shadow,H=t.get(L);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,H.shadowCameraNear=K.camera.near,H.shadowCameraFar=K.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=W,i.pointShadowMatrix[g]=L.shadow.matrix,M++}i.point[g]=G,g++}else if(L.isHemisphereLight){const G=e.get(L);G.skyColor.copy(L.color).multiplyScalar(k),G.groundColor.copy(L.groundColor).multiplyScalar(k),i.hemi[f]=G,f++}}m>0&&(o.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=de.LTC_FLOAT_1,i.rectAreaLTC2=de.LTC_FLOAT_2):(i.rectAreaLTC1=de.LTC_HALF_1,i.rectAreaLTC2=de.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const R=i.hash;(R.directionalLength!==p||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==f||R.numDirectionalShadows!==y||R.numPointShadows!==M||R.numSpotShadows!==x||R.numSpotMaps!==A||R.numLightProbes!==C)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=x+A-w,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=C,R.directionalLength=p,R.pointLength=g,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=f,R.numDirectionalShadows=y,R.numPointShadows=M,R.numSpotShadows=x,R.numSpotMaps=A,R.numLightProbes=C,i.version=b0++)}function l(c,h){let u=0,d=0,p=0,g=0,v=0;const m=h.matrixWorldInverse;for(let f=0,y=c.length;f<y;f++){const M=c[f];if(M.isDirectionalLight){const x=i.directional[u];x.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(m),u++}else if(M.isSpotLight){const x=i.spot[p];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(m),p++}else if(M.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),a.identity(),s.copy(M.matrixWorld),s.premultiply(m),a.extractRotation(s),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){const x=i.point[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){const x=i.hemi[v];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:r,setupView:l,state:i}}function Kl(o){const e=new T0(o),t=[],i=[];function n(h){c.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function a(h){i.push(h)}function r(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:r,setupLightsView:l,pushLight:s,pushShadow:a}}function E0(o){let e=new WeakMap;function t(n,s=0){const a=e.get(n);let r;return a===void 0?(r=new Kl(o),e.set(n,[r])):s>=a.length?(r=new Kl(o),a.push(r)):r=a[s],r}function i(){e=new WeakMap}return{get:t,dispose:i}}const A0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C0=`uniform sampler2D shadow_pass;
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
}`;function R0(o,e,t){let i=new xr;const n=new Re,s=new Re,a=new gt,r=new Zu({depthPacking:Xh}),l=new Qu,c={},h=t.maxTextureSize,u={[hi]:Ut,[Ut]:hi,[Ke]:Ke},d=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:A0,fragmentShader:C0}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new dt;g.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new le(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=or;let f=this.type;this.render=function(w,C,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const b=o.getRenderTarget(),_=o.getActiveCubeFace(),L=o.getActiveMipmapLevel(),U=o.state;U.setBlending(Ii),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const k=f!==Si&&this.type===Si,N=f===Si&&this.type!==Si;for(let W=0,G=w.length;W<G;W++){const K=w[W],H=K.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;n.copy(H.mapSize);const J=H.getFrameExtents();if(n.multiply(J),s.copy(H.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/J.x),n.x=s.x*J.x,H.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/J.y),n.y=s.y*J.y,H.mapSize.y=s.y)),H.map===null||k===!0||N===!0){const Me=this.type!==Si?{minFilter:qt,magFilter:qt}:{};H.map!==null&&H.map.dispose(),H.map=new ci(n.x,n.y,Me),H.map.texture.name=K.name+".shadowMap",H.camera.updateProjectionMatrix()}o.setRenderTarget(H.map),o.clear();const he=H.getViewportCount();for(let Me=0;Me<he;Me++){const ke=H.getViewport(Me);a.set(s.x*ke.x,s.y*ke.y,s.x*ke.z,s.y*ke.w),U.viewport(a),H.updateMatrices(K,Me),i=H.getFrustum(),x(C,R,H.camera,K,this.type)}H.isPointLightShadow!==!0&&this.type===Si&&y(H,R),H.needsUpdate=!1}f=this.type,m.needsUpdate=!1,o.setRenderTarget(b,_,L)};function y(w,C){const R=e.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ci(n.x,n.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,o.setRenderTarget(w.mapPass),o.clear(),o.renderBufferDirect(C,null,R,d,v,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,o.setRenderTarget(w.map),o.clear(),o.renderBufferDirect(C,null,R,p,v,null)}function M(w,C,R,b){let _=null;const L=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)_=L;else if(_=R.isPointLight===!0?l:r,o.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const U=_.uuid,k=C.uuid;let N=c[U];N===void 0&&(N={},c[U]=N);let W=N[k];W===void 0&&(W=_.clone(),N[k]=W,C.addEventListener("dispose",A)),_=W}if(_.visible=C.visible,_.wireframe=C.wireframe,b===Si?_.side=C.shadowSide!==null?C.shadowSide:C.side:_.side=C.shadowSide!==null?C.shadowSide:u[C.side],_.alphaMap=C.alphaMap,_.alphaTest=C.alphaTest,_.map=C.map,_.clipShadows=C.clipShadows,_.clippingPlanes=C.clippingPlanes,_.clipIntersection=C.clipIntersection,_.displacementMap=C.displacementMap,_.displacementScale=C.displacementScale,_.displacementBias=C.displacementBias,_.wireframeLinewidth=C.wireframeLinewidth,_.linewidth=C.linewidth,R.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const U=o.properties.get(_);U.light=R}return _}function x(w,C,R,b,_){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&_===Si)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);const k=e.update(w),N=w.material;if(Array.isArray(N)){const W=k.groups;for(let G=0,K=W.length;G<K;G++){const H=W[G],J=N[H.materialIndex];if(J&&J.visible){const he=M(w,J,b,_);w.onBeforeShadow(o,w,C,R,k,he,H),o.renderBufferDirect(R,null,k,he,w,H),w.onAfterShadow(o,w,C,R,k,he,H)}}}else if(N.visible){const W=M(w,N,b,_);w.onBeforeShadow(o,w,C,R,k,W,null),o.renderBufferDirect(R,null,k,W,w,null),w.onAfterShadow(o,w,C,R,k,W,null)}}const U=w.children;for(let k=0,N=U.length;k<N;k++)x(U[k],C,R,b,_)}function A(w){w.target.removeEventListener("dispose",A);for(const R in c){const b=c[R],_=w.target.uuid;_ in b&&(b[_].dispose(),delete b[_])}}}const P0={[ho]:uo,[fo]:go,[po]:vo,[Ln]:mo,[uo]:ho,[go]:fo,[vo]:po,[mo]:Ln};function D0(o,e){function t(){let I=!1;const pe=new gt;let q=null;const Q=new gt(0,0,0,0);return{setMask:function(ye){q!==ye&&!I&&(o.colorMask(ye,ye,ye,ye),q=ye)},setLocked:function(ye){I=ye},setClear:function(ye,ve,Ge,pt,Rt){Rt===!0&&(ye*=pt,ve*=pt,Ge*=pt),pe.set(ye,ve,Ge,pt),Q.equals(pe)===!1&&(o.clearColor(ye,ve,Ge,pt),Q.copy(pe))},reset:function(){I=!1,q=null,Q.set(-1,0,0,0)}}}function i(){let I=!1,pe=!1,q=null,Q=null,ye=null;return{setReversed:function(ve){if(pe!==ve){const Ge=e.get("EXT_clip_control");pe?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT);const pt=ye;ye=null,this.setClear(pt)}pe=ve},getReversed:function(){return pe},setTest:function(ve){ve?ae(o.DEPTH_TEST):xe(o.DEPTH_TEST)},setMask:function(ve){q!==ve&&!I&&(o.depthMask(ve),q=ve)},setFunc:function(ve){if(pe&&(ve=P0[ve]),Q!==ve){switch(ve){case ho:o.depthFunc(o.NEVER);break;case uo:o.depthFunc(o.ALWAYS);break;case fo:o.depthFunc(o.LESS);break;case Ln:o.depthFunc(o.LEQUAL);break;case po:o.depthFunc(o.EQUAL);break;case mo:o.depthFunc(o.GEQUAL);break;case go:o.depthFunc(o.GREATER);break;case vo:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Q=ve}},setLocked:function(ve){I=ve},setClear:function(ve){ye!==ve&&(pe&&(ve=1-ve),o.clearDepth(ve),ye=ve)},reset:function(){I=!1,q=null,Q=null,ye=null,pe=!1}}}function n(){let I=!1,pe=null,q=null,Q=null,ye=null,ve=null,Ge=null,pt=null,Rt=null;return{setTest:function(at){I||(at?ae(o.STENCIL_TEST):xe(o.STENCIL_TEST))},setMask:function(at){pe!==at&&!I&&(o.stencilMask(at),pe=at)},setFunc:function(at,Qt,fi){(q!==at||Q!==Qt||ye!==fi)&&(o.stencilFunc(at,Qt,fi),q=at,Q=Qt,ye=fi)},setOp:function(at,Qt,fi){(ve!==at||Ge!==Qt||pt!==fi)&&(o.stencilOp(at,Qt,fi),ve=at,Ge=Qt,pt=fi)},setLocked:function(at){I=at},setClear:function(at){Rt!==at&&(o.clearStencil(at),Rt=at)},reset:function(){I=!1,pe=null,q=null,Q=null,ye=null,ve=null,Ge=null,pt=null,Rt=null}}}const s=new t,a=new i,r=new n,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,y=null,M=null,x=null,A=null,w=null,C=new _e(0,0,0),R=0,b=!1,_=null,L=null,U=null,k=null,N=null;const W=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,K=0;const H=o.getParameter(o.VERSION);H.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(H)[1]),G=K>=1):H.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),G=K>=2);let J=null,he={};const Me=o.getParameter(o.SCISSOR_BOX),ke=o.getParameter(o.VIEWPORT),ze=new gt().fromArray(Me),Y=new gt().fromArray(ke);function te(I,pe,q,Q){const ye=new Uint8Array(4),ve=o.createTexture();o.bindTexture(I,ve),o.texParameteri(I,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(I,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Ge=0;Ge<q;Ge++)I===o.TEXTURE_3D||I===o.TEXTURE_2D_ARRAY?o.texImage3D(pe,0,o.RGBA,1,1,Q,0,o.RGBA,o.UNSIGNED_BYTE,ye):o.texImage2D(pe+Ge,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,ye);return ve}const fe={};fe[o.TEXTURE_2D]=te(o.TEXTURE_2D,o.TEXTURE_2D,1),fe[o.TEXTURE_CUBE_MAP]=te(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[o.TEXTURE_2D_ARRAY]=te(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),fe[o.TEXTURE_3D]=te(o.TEXTURE_3D,o.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),r.setClear(0),ae(o.DEPTH_TEST),a.setFunc(Ln),se(!1),ce(zr),ae(o.CULL_FACE),P(Ii);function ae(I){h[I]!==!0&&(o.enable(I),h[I]=!0)}function xe(I){h[I]!==!1&&(o.disable(I),h[I]=!1)}function Ce(I,pe){return u[I]!==pe?(o.bindFramebuffer(I,pe),u[I]=pe,I===o.DRAW_FRAMEBUFFER&&(u[o.FRAMEBUFFER]=pe),I===o.FRAMEBUFFER&&(u[o.DRAW_FRAMEBUFFER]=pe),!0):!1}function Ue(I,pe){let q=p,Q=!1;if(I){q=d.get(pe),q===void 0&&(q=[],d.set(pe,q));const ye=I.textures;if(q.length!==ye.length||q[0]!==o.COLOR_ATTACHMENT0){for(let ve=0,Ge=ye.length;ve<Ge;ve++)q[ve]=o.COLOR_ATTACHMENT0+ve;q.length=ye.length,Q=!0}}else q[0]!==o.BACK&&(q[0]=o.BACK,Q=!0);Q&&o.drawBuffers(q)}function ct(I){return g!==I?(o.useProgram(I),g=I,!0):!1}const Xe={[Yi]:o.FUNC_ADD,[vh]:o.FUNC_SUBTRACT,[xh]:o.FUNC_REVERSE_SUBTRACT};Xe[yh]=o.MIN,Xe[Mh]=o.MAX;const Z={[Sh]:o.ZERO,[_h]:o.ONE,[bh]:o.SRC_COLOR,[lo]:o.SRC_ALPHA,[Rh]:o.SRC_ALPHA_SATURATE,[Ah]:o.DST_COLOR,[Th]:o.DST_ALPHA,[wh]:o.ONE_MINUS_SRC_COLOR,[co]:o.ONE_MINUS_SRC_ALPHA,[Ch]:o.ONE_MINUS_DST_COLOR,[Eh]:o.ONE_MINUS_DST_ALPHA,[Ph]:o.CONSTANT_COLOR,[Dh]:o.ONE_MINUS_CONSTANT_COLOR,[Lh]:o.CONSTANT_ALPHA,[kh]:o.ONE_MINUS_CONSTANT_ALPHA};function P(I,pe,q,Q,ye,ve,Ge,pt,Rt,at){if(I===Ii){v===!0&&(xe(o.BLEND),v=!1);return}if(v===!1&&(ae(o.BLEND),v=!0),I!==gh){if(I!==m||at!==b){if((f!==Yi||x!==Yi)&&(o.blendEquation(o.FUNC_ADD),f=Yi,x=Yi),at)switch(I){case bi:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Je:o.blendFunc(o.ONE,o.ONE);break;case Vr:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Gr:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case bi:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Je:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Vr:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Gr:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}y=null,M=null,A=null,w=null,C.set(0,0,0),R=0,m=I,b=at}return}ye=ye||pe,ve=ve||q,Ge=Ge||Q,(pe!==f||ye!==x)&&(o.blendEquationSeparate(Xe[pe],Xe[ye]),f=pe,x=ye),(q!==y||Q!==M||ve!==A||Ge!==w)&&(o.blendFuncSeparate(Z[q],Z[Q],Z[ve],Z[Ge]),y=q,M=Q,A=ve,w=Ge),(pt.equals(C)===!1||Rt!==R)&&(o.blendColor(pt.r,pt.g,pt.b,Rt),C.copy(pt),R=Rt),m=I,b=!1}function Pe(I,pe){I.side===Ke?xe(o.CULL_FACE):ae(o.CULL_FACE);let q=I.side===Ut;pe&&(q=!q),se(q),I.blending===bi&&I.transparent===!1?P(Ii):P(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);const Q=I.stencilWrite;r.setTest(Q),Q&&(r.setMask(I.stencilWriteMask),r.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),r.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Ve(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ae(o.SAMPLE_ALPHA_TO_COVERAGE):xe(o.SAMPLE_ALPHA_TO_COVERAGE)}function se(I){_!==I&&(I?o.frontFace(o.CW):o.frontFace(o.CCW),_=I)}function ce(I){I!==ph?(ae(o.CULL_FACE),I!==L&&(I===zr?o.cullFace(o.BACK):I===mh?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):xe(o.CULL_FACE),L=I}function ie(I){I!==U&&(G&&o.lineWidth(I),U=I)}function Ve(I,pe,q){I?(ae(o.POLYGON_OFFSET_FILL),(k!==pe||N!==q)&&(o.polygonOffset(pe,q),k=pe,N=q)):xe(o.POLYGON_OFFSET_FILL)}function ue(I){I?ae(o.SCISSOR_TEST):xe(o.SCISSOR_TEST)}function D(I){I===void 0&&(I=o.TEXTURE0+W-1),J!==I&&(o.activeTexture(I),J=I)}function T(I,pe,q){q===void 0&&(J===null?q=o.TEXTURE0+W-1:q=J);let Q=he[q];Q===void 0&&(Q={type:void 0,texture:void 0},he[q]=Q),(Q.type!==I||Q.texture!==pe)&&(J!==q&&(o.activeTexture(q),J=q),o.bindTexture(I,pe||fe[I]),Q.type=I,Q.texture=pe)}function O(){const I=he[J];I!==void 0&&I.type!==void 0&&(o.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function j(){try{o.compressedTexImage2D.apply(o,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ee(){try{o.compressedTexImage3D.apply(o,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function $(){try{o.texSubImage2D.apply(o,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ae(){try{o.texSubImage3D.apply(o,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ge(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function be(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ze(){try{o.texStorage2D.apply(o,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function oe(){try{o.texStorage3D.apply(o,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function we(){try{o.texImage2D.apply(o,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ie(){try{o.texImage3D.apply(o,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Be(I){ze.equals(I)===!1&&(o.scissor(I.x,I.y,I.z,I.w),ze.copy(I))}function Te(I){Y.equals(I)===!1&&(o.viewport(I.x,I.y,I.z,I.w),Y.copy(I))}function je(I,pe){let q=c.get(pe);q===void 0&&(q=new WeakMap,c.set(pe,q));let Q=q.get(I);Q===void 0&&(Q=o.getUniformBlockIndex(pe,I.name),q.set(I,Q))}function He(I,pe){const Q=c.get(pe).get(I);l.get(pe)!==Q&&(o.uniformBlockBinding(pe,Q,I.__bindingPointIndex),l.set(pe,Q))}function ht(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),a.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),h={},J=null,he={},u={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,y=null,M=null,x=null,A=null,w=null,C=new _e(0,0,0),R=0,b=!1,_=null,L=null,U=null,k=null,N=null,ze.set(0,0,o.canvas.width,o.canvas.height),Y.set(0,0,o.canvas.width,o.canvas.height),s.reset(),a.reset(),r.reset()}return{buffers:{color:s,depth:a,stencil:r},enable:ae,disable:xe,bindFramebuffer:Ce,drawBuffers:Ue,useProgram:ct,setBlending:P,setMaterial:Pe,setFlipSided:se,setCullFace:ce,setLineWidth:ie,setPolygonOffset:Ve,setScissorTest:ue,activeTexture:D,bindTexture:T,unbindTexture:O,compressedTexImage2D:j,compressedTexImage3D:ee,texImage2D:we,texImage3D:Ie,updateUBOMapping:je,uniformBlockBinding:He,texStorage2D:Ze,texStorage3D:oe,texSubImage2D:$,texSubImage3D:Ae,compressedTexSubImage2D:ge,compressedTexSubImage3D:be,scissor:Be,viewport:Te,reset:ht}}function L0(o,e,t,i,n,s,a){const r=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Re,h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,T){return p?new OffscreenCanvas(D,T):fa("canvas")}function v(D,T,O){let j=1;const ee=ue(D);if((ee.width>O||ee.height>O)&&(j=O/Math.max(ee.width,ee.height)),j<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const $=Math.floor(j*ee.width),Ae=Math.floor(j*ee.height);u===void 0&&(u=g($,Ae));const ge=T?g($,Ae):u;return ge.width=$,ge.height=Ae,ge.getContext("2d").drawImage(D,0,0,$,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+$+"x"+Ae+")."),ge}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),D;return D}function m(D){return D.generateMipmaps}function f(D){o.generateMipmap(D)}function y(D){return D.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?o.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function M(D,T,O,j,ee=!1){if(D!==null){if(o[D]!==void 0)return o[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let $=T;if(T===o.RED&&(O===o.FLOAT&&($=o.R32F),O===o.HALF_FLOAT&&($=o.R16F),O===o.UNSIGNED_BYTE&&($=o.R8)),T===o.RED_INTEGER&&(O===o.UNSIGNED_BYTE&&($=o.R8UI),O===o.UNSIGNED_SHORT&&($=o.R16UI),O===o.UNSIGNED_INT&&($=o.R32UI),O===o.BYTE&&($=o.R8I),O===o.SHORT&&($=o.R16I),O===o.INT&&($=o.R32I)),T===o.RG&&(O===o.FLOAT&&($=o.RG32F),O===o.HALF_FLOAT&&($=o.RG16F),O===o.UNSIGNED_BYTE&&($=o.RG8)),T===o.RG_INTEGER&&(O===o.UNSIGNED_BYTE&&($=o.RG8UI),O===o.UNSIGNED_SHORT&&($=o.RG16UI),O===o.UNSIGNED_INT&&($=o.RG32UI),O===o.BYTE&&($=o.RG8I),O===o.SHORT&&($=o.RG16I),O===o.INT&&($=o.RG32I)),T===o.RGB_INTEGER&&(O===o.UNSIGNED_BYTE&&($=o.RGB8UI),O===o.UNSIGNED_SHORT&&($=o.RGB16UI),O===o.UNSIGNED_INT&&($=o.RGB32UI),O===o.BYTE&&($=o.RGB8I),O===o.SHORT&&($=o.RGB16I),O===o.INT&&($=o.RGB32I)),T===o.RGBA_INTEGER&&(O===o.UNSIGNED_BYTE&&($=o.RGBA8UI),O===o.UNSIGNED_SHORT&&($=o.RGBA16UI),O===o.UNSIGNED_INT&&($=o.RGBA32UI),O===o.BYTE&&($=o.RGBA8I),O===o.SHORT&&($=o.RGBA16I),O===o.INT&&($=o.RGBA32I)),T===o.RGB&&O===o.UNSIGNED_INT_5_9_9_9_REV&&($=o.RGB9_E5),T===o.RGBA){const Ae=ee?ua:tt.getTransfer(j);O===o.FLOAT&&($=o.RGBA32F),O===o.HALF_FLOAT&&($=o.RGBA16F),O===o.UNSIGNED_BYTE&&($=Ae===rt?o.SRGB8_ALPHA8:o.RGBA8),O===o.UNSIGNED_SHORT_4_4_4_4&&($=o.RGBA4),O===o.UNSIGNED_SHORT_5_5_5_1&&($=o.RGB5_A1)}return($===o.R16F||$===o.R32F||$===o.RG16F||$===o.RG32F||$===o.RGBA16F||$===o.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function x(D,T){let O;return D?T===null||T===Ji||T===Bn?O=o.DEPTH24_STENCIL8:T===li?O=o.DEPTH32F_STENCIL8:T===us&&(O=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ji||T===Bn?O=o.DEPTH_COMPONENT24:T===li?O=o.DEPTH_COMPONENT32F:T===us&&(O=o.DEPTH_COMPONENT16),O}function A(D,T){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==qt&&D.minFilter!==Ot?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function w(D){const T=D.target;T.removeEventListener("dispose",w),R(T),T.isVideoTexture&&h.delete(T)}function C(D){const T=D.target;T.removeEventListener("dispose",C),_(T)}function R(D){const T=i.get(D);if(T.__webglInit===void 0)return;const O=D.source,j=d.get(O);if(j){const ee=j[T.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&b(D),Object.keys(j).length===0&&d.delete(O)}i.remove(D)}function b(D){const T=i.get(D);o.deleteTexture(T.__webglTexture);const O=D.source,j=d.get(O);delete j[T.__cacheKey],a.memory.textures--}function _(D){const T=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(T.__webglFramebuffer[j]))for(let ee=0;ee<T.__webglFramebuffer[j].length;ee++)o.deleteFramebuffer(T.__webglFramebuffer[j][ee]);else o.deleteFramebuffer(T.__webglFramebuffer[j]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[j])}else{if(Array.isArray(T.__webglFramebuffer))for(let j=0;j<T.__webglFramebuffer.length;j++)o.deleteFramebuffer(T.__webglFramebuffer[j]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let j=0;j<T.__webglColorRenderbuffer.length;j++)T.__webglColorRenderbuffer[j]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[j]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const O=D.textures;for(let j=0,ee=O.length;j<ee;j++){const $=i.get(O[j]);$.__webglTexture&&(o.deleteTexture($.__webglTexture),a.memory.textures--),i.remove(O[j])}i.remove(D)}let L=0;function U(){L=0}function k(){const D=L;return D>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+n.maxTextures),L+=1,D}function N(D){const T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function W(D,T){const O=i.get(D);if(D.isVideoTexture&&ie(D),D.isRenderTargetTexture===!1&&D.version>0&&O.__version!==D.version){const j=D.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(O,D,T);return}}t.bindTexture(o.TEXTURE_2D,O.__webglTexture,o.TEXTURE0+T)}function G(D,T){const O=i.get(D);if(D.version>0&&O.__version!==D.version){Y(O,D,T);return}t.bindTexture(o.TEXTURE_2D_ARRAY,O.__webglTexture,o.TEXTURE0+T)}function K(D,T){const O=i.get(D);if(D.version>0&&O.__version!==D.version){Y(O,D,T);return}t.bindTexture(o.TEXTURE_3D,O.__webglTexture,o.TEXTURE0+T)}function H(D,T){const O=i.get(D);if(D.version>0&&O.__version!==D.version){te(O,D,T);return}t.bindTexture(o.TEXTURE_CUBE_MAP,O.__webglTexture,o.TEXTURE0+T)}const J={[hs]:o.REPEAT,[$i]:o.CLAMP_TO_EDGE,[Mo]:o.MIRRORED_REPEAT},he={[qt]:o.NEAREST,[Hh]:o.NEAREST_MIPMAP_NEAREST,[xs]:o.NEAREST_MIPMAP_LINEAR,[Ot]:o.LINEAR,[Ta]:o.LINEAR_MIPMAP_NEAREST,[ji]:o.LINEAR_MIPMAP_LINEAR},Me={[Yh]:o.NEVER,[Jh]:o.ALWAYS,[Kh]:o.LESS,[Cc]:o.LEQUAL,[$h]:o.EQUAL,[Qh]:o.GEQUAL,[jh]:o.GREATER,[Zh]:o.NOTEQUAL};function ke(D,T){if(T.type===li&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Ot||T.magFilter===Ta||T.magFilter===xs||T.magFilter===ji||T.minFilter===Ot||T.minFilter===Ta||T.minFilter===xs||T.minFilter===ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(D,o.TEXTURE_WRAP_S,J[T.wrapS]),o.texParameteri(D,o.TEXTURE_WRAP_T,J[T.wrapT]),(D===o.TEXTURE_3D||D===o.TEXTURE_2D_ARRAY)&&o.texParameteri(D,o.TEXTURE_WRAP_R,J[T.wrapR]),o.texParameteri(D,o.TEXTURE_MAG_FILTER,he[T.magFilter]),o.texParameteri(D,o.TEXTURE_MIN_FILTER,he[T.minFilter]),T.compareFunction&&(o.texParameteri(D,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(D,o.TEXTURE_COMPARE_FUNC,Me[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===qt||T.minFilter!==xs&&T.minFilter!==ji||T.type===li&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");o.texParameterf(D,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ze(D,T){let O=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",w));const j=T.source;let ee=d.get(j);ee===void 0&&(ee={},d.set(j,ee));const $=N(T);if($!==D.__cacheKey){ee[$]===void 0&&(ee[$]={texture:o.createTexture(),usedTimes:0},a.memory.textures++,O=!0),ee[$].usedTimes++;const Ae=ee[D.__cacheKey];Ae!==void 0&&(ee[D.__cacheKey].usedTimes--,Ae.usedTimes===0&&b(T)),D.__cacheKey=$,D.__webglTexture=ee[$].texture}return O}function Y(D,T,O){let j=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(j=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(j=o.TEXTURE_3D);const ee=ze(D,T),$=T.source;t.bindTexture(j,D.__webglTexture,o.TEXTURE0+O);const Ae=i.get($);if($.version!==Ae.__version||ee===!0){t.activeTexture(o.TEXTURE0+O);const ge=tt.getPrimaries(tt.workingColorSpace),be=T.colorSpace===ki?null:tt.getPrimaries(T.colorSpace),Ze=T.colorSpace===ki||ge===be?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze);let oe=v(T.image,!1,n.maxTextureSize);oe=Ve(T,oe);const we=s.convert(T.format,T.colorSpace),Ie=s.convert(T.type);let Be=M(T.internalFormat,we,Ie,T.colorSpace,T.isVideoTexture);ke(j,T);let Te;const je=T.mipmaps,He=T.isVideoTexture!==!0,ht=Ae.__version===void 0||ee===!0,I=$.dataReady,pe=A(T,oe);if(T.isDepthTexture)Be=x(T.format===Fn,T.type),ht&&(He?t.texStorage2D(o.TEXTURE_2D,1,Be,oe.width,oe.height):t.texImage2D(o.TEXTURE_2D,0,Be,oe.width,oe.height,0,we,Ie,null));else if(T.isDataTexture)if(je.length>0){He&&ht&&t.texStorage2D(o.TEXTURE_2D,pe,Be,je[0].width,je[0].height);for(let q=0,Q=je.length;q<Q;q++)Te=je[q],He?I&&t.texSubImage2D(o.TEXTURE_2D,q,0,0,Te.width,Te.height,we,Ie,Te.data):t.texImage2D(o.TEXTURE_2D,q,Be,Te.width,Te.height,0,we,Ie,Te.data);T.generateMipmaps=!1}else He?(ht&&t.texStorage2D(o.TEXTURE_2D,pe,Be,oe.width,oe.height),I&&t.texSubImage2D(o.TEXTURE_2D,0,0,0,oe.width,oe.height,we,Ie,oe.data)):t.texImage2D(o.TEXTURE_2D,0,Be,oe.width,oe.height,0,we,Ie,oe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){He&&ht&&t.texStorage3D(o.TEXTURE_2D_ARRAY,pe,Be,je[0].width,je[0].height,oe.depth);for(let q=0,Q=je.length;q<Q;q++)if(Te=je[q],T.format!==Xt)if(we!==null)if(He){if(I)if(T.layerUpdates.size>0){const ye=wl(Te.width,Te.height,T.format,T.type);for(const ve of T.layerUpdates){const Ge=Te.data.subarray(ve*ye/Te.data.BYTES_PER_ELEMENT,(ve+1)*ye/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,q,0,0,ve,Te.width,Te.height,1,we,Ge)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,q,0,0,0,Te.width,Te.height,oe.depth,we,Te.data)}else t.compressedTexImage3D(o.TEXTURE_2D_ARRAY,q,Be,Te.width,Te.height,oe.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else He?I&&t.texSubImage3D(o.TEXTURE_2D_ARRAY,q,0,0,0,Te.width,Te.height,oe.depth,we,Ie,Te.data):t.texImage3D(o.TEXTURE_2D_ARRAY,q,Be,Te.width,Te.height,oe.depth,0,we,Ie,Te.data)}else{He&&ht&&t.texStorage2D(o.TEXTURE_2D,pe,Be,je[0].width,je[0].height);for(let q=0,Q=je.length;q<Q;q++)Te=je[q],T.format!==Xt?we!==null?He?I&&t.compressedTexSubImage2D(o.TEXTURE_2D,q,0,0,Te.width,Te.height,we,Te.data):t.compressedTexImage2D(o.TEXTURE_2D,q,Be,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):He?I&&t.texSubImage2D(o.TEXTURE_2D,q,0,0,Te.width,Te.height,we,Ie,Te.data):t.texImage2D(o.TEXTURE_2D,q,Be,Te.width,Te.height,0,we,Ie,Te.data)}else if(T.isDataArrayTexture)if(He){if(ht&&t.texStorage3D(o.TEXTURE_2D_ARRAY,pe,Be,oe.width,oe.height,oe.depth),I)if(T.layerUpdates.size>0){const q=wl(oe.width,oe.height,T.format,T.type);for(const Q of T.layerUpdates){const ye=oe.data.subarray(Q*q/oe.data.BYTES_PER_ELEMENT,(Q+1)*q/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Q,oe.width,oe.height,1,we,Ie,ye)}T.clearLayerUpdates()}else t.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,we,Ie,oe.data)}else t.texImage3D(o.TEXTURE_2D_ARRAY,0,Be,oe.width,oe.height,oe.depth,0,we,Ie,oe.data);else if(T.isData3DTexture)He?(ht&&t.texStorage3D(o.TEXTURE_3D,pe,Be,oe.width,oe.height,oe.depth),I&&t.texSubImage3D(o.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,we,Ie,oe.data)):t.texImage3D(o.TEXTURE_3D,0,Be,oe.width,oe.height,oe.depth,0,we,Ie,oe.data);else if(T.isFramebufferTexture){if(ht)if(He)t.texStorage2D(o.TEXTURE_2D,pe,Be,oe.width,oe.height);else{let q=oe.width,Q=oe.height;for(let ye=0;ye<pe;ye++)t.texImage2D(o.TEXTURE_2D,ye,Be,q,Q,0,we,Ie,null),q>>=1,Q>>=1}}else if(je.length>0){if(He&&ht){const q=ue(je[0]);t.texStorage2D(o.TEXTURE_2D,pe,Be,q.width,q.height)}for(let q=0,Q=je.length;q<Q;q++)Te=je[q],He?I&&t.texSubImage2D(o.TEXTURE_2D,q,0,0,we,Ie,Te):t.texImage2D(o.TEXTURE_2D,q,Be,we,Ie,Te);T.generateMipmaps=!1}else if(He){if(ht){const q=ue(oe);t.texStorage2D(o.TEXTURE_2D,pe,Be,q.width,q.height)}I&&t.texSubImage2D(o.TEXTURE_2D,0,0,0,we,Ie,oe)}else t.texImage2D(o.TEXTURE_2D,0,Be,we,Ie,oe);m(T)&&f(j),Ae.__version=$.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function te(D,T,O){if(T.image.length!==6)return;const j=ze(D,T),ee=T.source;t.bindTexture(o.TEXTURE_CUBE_MAP,D.__webglTexture,o.TEXTURE0+O);const $=i.get(ee);if(ee.version!==$.__version||j===!0){t.activeTexture(o.TEXTURE0+O);const Ae=tt.getPrimaries(tt.workingColorSpace),ge=T.colorSpace===ki?null:tt.getPrimaries(T.colorSpace),be=T.colorSpace===ki||Ae===ge?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);const Ze=T.isCompressedTexture||T.image[0].isCompressedTexture,oe=T.image[0]&&T.image[0].isDataTexture,we=[];for(let Q=0;Q<6;Q++)!Ze&&!oe?we[Q]=v(T.image[Q],!0,n.maxCubemapSize):we[Q]=oe?T.image[Q].image:T.image[Q],we[Q]=Ve(T,we[Q]);const Ie=we[0],Be=s.convert(T.format,T.colorSpace),Te=s.convert(T.type),je=M(T.internalFormat,Be,Te,T.colorSpace),He=T.isVideoTexture!==!0,ht=$.__version===void 0||j===!0,I=ee.dataReady;let pe=A(T,Ie);ke(o.TEXTURE_CUBE_MAP,T);let q;if(Ze){He&&ht&&t.texStorage2D(o.TEXTURE_CUBE_MAP,pe,je,Ie.width,Ie.height);for(let Q=0;Q<6;Q++){q=we[Q].mipmaps;for(let ye=0;ye<q.length;ye++){const ve=q[ye];T.format!==Xt?Be!==null?He?I&&t.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye,0,0,ve.width,ve.height,Be,ve.data):t.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye,je,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?I&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye,0,0,ve.width,ve.height,Be,Te,ve.data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye,je,ve.width,ve.height,0,Be,Te,ve.data)}}}else{if(q=T.mipmaps,He&&ht){q.length>0&&pe++;const Q=ue(we[0]);t.texStorage2D(o.TEXTURE_CUBE_MAP,pe,je,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(oe){He?I&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,we[Q].width,we[Q].height,Be,Te,we[Q].data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,je,we[Q].width,we[Q].height,0,Be,Te,we[Q].data);for(let ye=0;ye<q.length;ye++){const Ge=q[ye].image[Q].image;He?I&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye+1,0,0,Ge.width,Ge.height,Be,Te,Ge.data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye+1,je,Ge.width,Ge.height,0,Be,Te,Ge.data)}}else{He?I&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Be,Te,we[Q]):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,je,Be,Te,we[Q]);for(let ye=0;ye<q.length;ye++){const ve=q[ye];He?I&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye+1,0,0,Be,Te,ve.image[Q]):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye+1,je,Be,Te,ve.image[Q])}}}m(T)&&f(o.TEXTURE_CUBE_MAP),$.__version=ee.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function fe(D,T,O,j,ee,$){const Ae=s.convert(O.format,O.colorSpace),ge=s.convert(O.type),be=M(O.internalFormat,Ae,ge,O.colorSpace),Ze=i.get(T),oe=i.get(O);if(oe.__renderTarget=T,!Ze.__hasExternalTextures){const we=Math.max(1,T.width>>$),Ie=Math.max(1,T.height>>$);ee===o.TEXTURE_3D||ee===o.TEXTURE_2D_ARRAY?t.texImage3D(ee,$,be,we,Ie,T.depth,0,Ae,ge,null):t.texImage2D(ee,$,be,we,Ie,0,Ae,ge,null)}t.bindFramebuffer(o.FRAMEBUFFER,D),ce(T)?r.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,j,ee,oe.__webglTexture,0,se(T)):(ee===o.TEXTURE_2D||ee>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,j,ee,oe.__webglTexture,$),t.bindFramebuffer(o.FRAMEBUFFER,null)}function ae(D,T,O){if(o.bindRenderbuffer(o.RENDERBUFFER,D),T.depthBuffer){const j=T.depthTexture,ee=j&&j.isDepthTexture?j.type:null,$=x(T.stencilBuffer,ee),Ae=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ge=se(T);ce(T)?r.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ge,$,T.width,T.height):O?o.renderbufferStorageMultisample(o.RENDERBUFFER,ge,$,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,$,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ae,o.RENDERBUFFER,D)}else{const j=T.textures;for(let ee=0;ee<j.length;ee++){const $=j[ee],Ae=s.convert($.format,$.colorSpace),ge=s.convert($.type),be=M($.internalFormat,Ae,ge,$.colorSpace),Ze=se(T);O&&ce(T)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ze,be,T.width,T.height):ce(T)?r.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ze,be,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,be,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function xe(D,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(o.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=i.get(T.depthTexture);j.__renderTarget=T,(!j.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),W(T.depthTexture,0);const ee=j.__webglTexture,$=se(T);if(T.depthTexture.format===En)ce(T)?r.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,ee,0,$):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,ee,0);else if(T.depthTexture.format===Fn)ce(T)?r.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,ee,0,$):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function Ce(D){const T=i.get(D),O=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){const j=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),j){const ee=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,j.removeEventListener("dispose",ee)};j.addEventListener("dispose",ee),T.__depthDisposeCallback=ee}T.__boundDepthTexture=j}if(D.depthTexture&&!T.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");xe(T.__webglFramebuffer,D)}else if(O){T.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[j]),T.__webglDepthbuffer[j]===void 0)T.__webglDepthbuffer[j]=o.createRenderbuffer(),ae(T.__webglDepthbuffer[j],D,!1);else{const ee=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,$=T.__webglDepthbuffer[j];o.bindRenderbuffer(o.RENDERBUFFER,$),o.framebufferRenderbuffer(o.FRAMEBUFFER,ee,o.RENDERBUFFER,$)}}else if(t.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),ae(T.__webglDepthbuffer,D,!1);else{const j=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ee=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,ee),o.framebufferRenderbuffer(o.FRAMEBUFFER,j,o.RENDERBUFFER,ee)}t.bindFramebuffer(o.FRAMEBUFFER,null)}function Ue(D,T,O){const j=i.get(D);T!==void 0&&fe(j.__webglFramebuffer,D,D.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),O!==void 0&&Ce(D)}function ct(D){const T=D.texture,O=i.get(D),j=i.get(T);D.addEventListener("dispose",C);const ee=D.textures,$=D.isWebGLCubeRenderTarget===!0,Ae=ee.length>1;if(Ae||(j.__webglTexture===void 0&&(j.__webglTexture=o.createTexture()),j.__version=T.version,a.memory.textures++),$){O.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(T.mipmaps&&T.mipmaps.length>0){O.__webglFramebuffer[ge]=[];for(let be=0;be<T.mipmaps.length;be++)O.__webglFramebuffer[ge][be]=o.createFramebuffer()}else O.__webglFramebuffer[ge]=o.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){O.__webglFramebuffer=[];for(let ge=0;ge<T.mipmaps.length;ge++)O.__webglFramebuffer[ge]=o.createFramebuffer()}else O.__webglFramebuffer=o.createFramebuffer();if(Ae)for(let ge=0,be=ee.length;ge<be;ge++){const Ze=i.get(ee[ge]);Ze.__webglTexture===void 0&&(Ze.__webglTexture=o.createTexture(),a.memory.textures++)}if(D.samples>0&&ce(D)===!1){O.__webglMultisampledFramebuffer=o.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(o.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ge=0;ge<ee.length;ge++){const be=ee[ge];O.__webglColorRenderbuffer[ge]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,O.__webglColorRenderbuffer[ge]);const Ze=s.convert(be.format,be.colorSpace),oe=s.convert(be.type),we=M(be.internalFormat,Ze,oe,be.colorSpace,D.isXRRenderTarget===!0),Ie=se(D);o.renderbufferStorageMultisample(o.RENDERBUFFER,Ie,we,D.width,D.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ge,o.RENDERBUFFER,O.__webglColorRenderbuffer[ge])}o.bindRenderbuffer(o.RENDERBUFFER,null),D.depthBuffer&&(O.__webglDepthRenderbuffer=o.createRenderbuffer(),ae(O.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(o.FRAMEBUFFER,null)}}if($){t.bindTexture(o.TEXTURE_CUBE_MAP,j.__webglTexture),ke(o.TEXTURE_CUBE_MAP,T);for(let ge=0;ge<6;ge++)if(T.mipmaps&&T.mipmaps.length>0)for(let be=0;be<T.mipmaps.length;be++)fe(O.__webglFramebuffer[ge][be],D,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+ge,be);else fe(O.__webglFramebuffer[ge],D,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);m(T)&&f(o.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let ge=0,be=ee.length;ge<be;ge++){const Ze=ee[ge],oe=i.get(Ze);t.bindTexture(o.TEXTURE_2D,oe.__webglTexture),ke(o.TEXTURE_2D,Ze),fe(O.__webglFramebuffer,D,Ze,o.COLOR_ATTACHMENT0+ge,o.TEXTURE_2D,0),m(Ze)&&f(o.TEXTURE_2D)}t.unbindTexture()}else{let ge=o.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ge=D.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),t.bindTexture(ge,j.__webglTexture),ke(ge,T),T.mipmaps&&T.mipmaps.length>0)for(let be=0;be<T.mipmaps.length;be++)fe(O.__webglFramebuffer[be],D,T,o.COLOR_ATTACHMENT0,ge,be);else fe(O.__webglFramebuffer,D,T,o.COLOR_ATTACHMENT0,ge,0);m(T)&&f(ge),t.unbindTexture()}D.depthBuffer&&Ce(D)}function Xe(D){const T=D.textures;for(let O=0,j=T.length;O<j;O++){const ee=T[O];if(m(ee)){const $=y(D),Ae=i.get(ee).__webglTexture;t.bindTexture($,Ae),f($),t.unbindTexture()}}}const Z=[],P=[];function Pe(D){if(D.samples>0){if(ce(D)===!1){const T=D.textures,O=D.width,j=D.height;let ee=o.COLOR_BUFFER_BIT;const $=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ae=i.get(D),ge=T.length>1;if(ge)for(let be=0;be<T.length;be++)t.bindFramebuffer(o.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+be,o.RENDERBUFFER,null),t.bindFramebuffer(o.FRAMEBUFFER,Ae.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+be,o.TEXTURE_2D,null,0);t.bindFramebuffer(o.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),t.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let be=0;be<T.length;be++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ee|=o.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ee|=o.STENCIL_BUFFER_BIT)),ge){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Ae.__webglColorRenderbuffer[be]);const Ze=i.get(T[be]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Ze,0)}o.blitFramebuffer(0,0,O,j,0,0,O,j,ee,o.NEAREST),l===!0&&(Z.length=0,P.length=0,Z.push(o.COLOR_ATTACHMENT0+be),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Z.push($),P.push($),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,P)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Z))}if(t.bindFramebuffer(o.READ_FRAMEBUFFER,null),t.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),ge)for(let be=0;be<T.length;be++){t.bindFramebuffer(o.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+be,o.RENDERBUFFER,Ae.__webglColorRenderbuffer[be]);const Ze=i.get(T[be]).__webglTexture;t.bindFramebuffer(o.FRAMEBUFFER,Ae.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+be,o.TEXTURE_2D,Ze,0)}t.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const T=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function se(D){return Math.min(n.maxSamples,D.samples)}function ce(D){const T=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ie(D){const T=a.render.frame;h.get(D)!==T&&(h.set(D,T),D.update())}function Ve(D,T){const O=D.colorSpace,j=D.format,ee=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||O!==Un&&O!==ki&&(tt.getTransfer(O)===rt?(j!==Xt||ee!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),T}function ue(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=U,this.setTexture2D=W,this.setTexture2DArray=G,this.setTexture3D=K,this.setTextureCube=H,this.rebindTextures=Ue,this.setupRenderTarget=ct,this.updateRenderTargetMipmap=Xe,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ce}function k0(o,e){function t(i,n=ki){let s;const a=tt.getTransfer(n);if(i===ui)return o.UNSIGNED_BYTE;if(i===lr)return o.UNSIGNED_SHORT_4_4_4_4;if(i===cr)return o.UNSIGNED_SHORT_5_5_5_1;if(i===Mc)return o.UNSIGNED_INT_5_9_9_9_REV;if(i===xc)return o.BYTE;if(i===yc)return o.SHORT;if(i===us)return o.UNSIGNED_SHORT;if(i===rr)return o.INT;if(i===Ji)return o.UNSIGNED_INT;if(i===li)return o.FLOAT;if(i===Vn)return o.HALF_FLOAT;if(i===Sc)return o.ALPHA;if(i===_c)return o.RGB;if(i===Xt)return o.RGBA;if(i===bc)return o.LUMINANCE;if(i===wc)return o.LUMINANCE_ALPHA;if(i===En)return o.DEPTH_COMPONENT;if(i===Fn)return o.DEPTH_STENCIL;if(i===hr)return o.RED;if(i===ur)return o.RED_INTEGER;if(i===Tc)return o.RG;if(i===dr)return o.RG_INTEGER;if(i===fr)return o.RGBA_INTEGER;if(i===ia||i===na||i===sa||i===aa)if(a===rt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ia)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===na)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===aa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ia)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===na)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===sa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===aa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===So||i===_o||i===bo||i===wo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===So)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_o)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===bo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===To||i===Eo||i===Ao)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===To||i===Eo)return a===rt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ao)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Co||i===Ro||i===Po||i===Do||i===Lo||i===ko||i===Io||i===Bo||i===Fo||i===Uo||i===No||i===Oo||i===zo||i===Vo)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Co)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ro)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Po)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Do)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Lo)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ko)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Io)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Bo)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fo)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Uo)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===No)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Oo)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zo)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vo)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===oa||i===Go||i===Ho)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===oa)return a===rt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Go)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ho)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ec||i===Wo||i===Xo||i===qo)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===oa)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Wo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===qo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Bn?o.UNSIGNED_INT_24_8:o[i]!==void 0?o[i]:null}return{convert:t}}const I0={type:"move"};class io{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new S,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new S),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new S,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new S),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,a=null;const r=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,i),f=this._getHandJoint(c,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(r.matrix.fromArray(n.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,n.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(n.linearVelocity)):r.hasLinearVelocity=!1,n.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(n.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(I0)))}return r!==null&&(r.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new bt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const B0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,F0=`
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

}`;class U0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const n=new Lt,s=e.properties.get(n);s.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new $e({vertexShader:B0,fragmentShader:F0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new le(new Et(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class N0 extends Gn{constructor(e,t){super();const i=this;let n=null,s=1,a=null,r="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null;const v=new U0,m=t.getContextAttributes();let f=null,y=null;const M=[],x=[],A=new Re;let w=null;const C=new Zt;C.viewport=new gt;const R=new Zt;R.viewport=new gt;const b=[C,R],_=new nd;let L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let te=M[Y];return te===void 0&&(te=new io,M[Y]=te),te.getTargetRaySpace()},this.getControllerGrip=function(Y){let te=M[Y];return te===void 0&&(te=new io,M[Y]=te),te.getGripSpace()},this.getHand=function(Y){let te=M[Y];return te===void 0&&(te=new io,M[Y]=te),te.getHandSpace()};function k(Y){const te=x.indexOf(Y.inputSource);if(te===-1)return;const fe=M[te];fe!==void 0&&(fe.update(Y.inputSource,Y.frame,c||a),fe.dispatchEvent({type:Y.type,data:Y.inputSource}))}function N(){n.removeEventListener("select",k),n.removeEventListener("selectstart",k),n.removeEventListener("selectend",k),n.removeEventListener("squeeze",k),n.removeEventListener("squeezestart",k),n.removeEventListener("squeezeend",k),n.removeEventListener("end",N),n.removeEventListener("inputsourceschange",W);for(let Y=0;Y<M.length;Y++){const te=x[Y];te!==null&&(x[Y]=null,M[Y].disconnect(te))}L=null,U=null,v.reset(),e.setRenderTarget(f),p=null,d=null,u=null,n=null,y=null,ze.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(Y){if(n=Y,n!==null){if(f=e.getRenderTarget(),n.addEventListener("select",k),n.addEventListener("selectstart",k),n.addEventListener("selectend",k),n.addEventListener("squeeze",k),n.addEventListener("squeezestart",k),n.addEventListener("squeezeend",k),n.addEventListener("end",N),n.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(A),n.enabledFeatures!==void 0&&n.enabledFeatures.includes("layers")){let fe=null,ae=null,xe=null;m.depth&&(xe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=m.stencil?Fn:En,ae=m.stencil?Bn:Ji);const Ce={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:s};u=new XRWebGLBinding(n,t),d=u.createProjectionLayer(Ce),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ci(d.textureWidth,d.textureHeight,{format:Xt,type:ui,depthTexture:new Vc(d.textureWidth,d.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const fe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(n,t,fe),n.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new ci(p.framebufferWidth,p.framebufferHeight,{format:Xt,type:ui,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(r),ze.setContext(n),ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function W(Y){for(let te=0;te<Y.removed.length;te++){const fe=Y.removed[te],ae=x.indexOf(fe);ae>=0&&(x[ae]=null,M[ae].disconnect(fe))}for(let te=0;te<Y.added.length;te++){const fe=Y.added[te];let ae=x.indexOf(fe);if(ae===-1){for(let Ce=0;Ce<M.length;Ce++)if(Ce>=x.length){x.push(fe),ae=Ce;break}else if(x[Ce]===null){x[Ce]=fe,ae=Ce;break}if(ae===-1)break}const xe=M[ae];xe&&xe.connect(fe)}}const G=new S,K=new S;function H(Y,te,fe){G.setFromMatrixPosition(te.matrixWorld),K.setFromMatrixPosition(fe.matrixWorld);const ae=G.distanceTo(K),xe=te.projectionMatrix.elements,Ce=fe.projectionMatrix.elements,Ue=xe[14]/(xe[10]-1),ct=xe[14]/(xe[10]+1),Xe=(xe[9]+1)/xe[5],Z=(xe[9]-1)/xe[5],P=(xe[8]-1)/xe[0],Pe=(Ce[8]+1)/Ce[0],se=Ue*P,ce=Ue*Pe,ie=ae/(-P+Pe),Ve=ie*-P;if(te.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ve),Y.translateZ(ie),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),xe[10]===-1)Y.projectionMatrix.copy(te.projectionMatrix),Y.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const ue=Ue+ie,D=ct+ie,T=se-Ve,O=ce+(ae-Ve),j=Xe*ct/D*ue,ee=Z*ct/D*ue;Y.projectionMatrix.makePerspective(T,O,j,ee,ue,D),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function J(Y,te){te===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(te.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(n===null)return;let te=Y.near,fe=Y.far;v.texture!==null&&(v.depthNear>0&&(te=v.depthNear),v.depthFar>0&&(fe=v.depthFar)),_.near=R.near=C.near=te,_.far=R.far=C.far=fe,(L!==_.near||U!==_.far)&&(n.updateRenderState({depthNear:_.near,depthFar:_.far}),L=_.near,U=_.far),C.layers.mask=Y.layers.mask|2,R.layers.mask=Y.layers.mask|4,_.layers.mask=C.layers.mask|R.layers.mask;const ae=Y.parent,xe=_.cameras;J(_,ae);for(let Ce=0;Ce<xe.length;Ce++)J(xe[Ce],ae);xe.length===2?H(_,C,R):_.projectionMatrix.copy(C.projectionMatrix),he(Y,_,ae)};function he(Y,te,fe){fe===null?Y.matrix.copy(te.matrixWorld):(Y.matrix.copy(fe.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(te.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(te.projectionMatrix),Y.projectionMatrixInverse.copy(te.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ds*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let Me=null;function ke(Y,te){if(h=te.getViewerPose(c||a),g=te,h!==null){const fe=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let ae=!1;fe.length!==_.cameras.length&&(_.cameras.length=0,ae=!0);for(let Ce=0;Ce<fe.length;Ce++){const Ue=fe[Ce];let ct=null;if(p!==null)ct=p.getViewport(Ue);else{const Z=u.getViewSubImage(d,Ue);ct=Z.viewport,Ce===0&&(e.setRenderTargetTextures(y,Z.colorTexture,d.ignoreDepthValues?void 0:Z.depthStencilTexture),e.setRenderTarget(y))}let Xe=b[Ce];Xe===void 0&&(Xe=new Zt,Xe.layers.enable(Ce),Xe.viewport=new gt,b[Ce]=Xe),Xe.matrix.fromArray(Ue.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(Ue.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(ct.x,ct.y,ct.width,ct.height),Ce===0&&(_.matrix.copy(Xe.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ae===!0&&_.cameras.push(Xe)}const xe=n.enabledFeatures;if(xe&&xe.includes("depth-sensing")){const Ce=u.getDepthInformation(fe[0]);Ce&&Ce.isValid&&Ce.texture&&v.init(e,Ce,n.renderState)}}for(let fe=0;fe<M.length;fe++){const ae=x[fe],xe=M[fe];ae!==null&&xe!==void 0&&xe.update(ae,te,c||a)}Me&&Me(Y,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),g=null}const ze=new Hc;ze.setAnimationLoop(ke),this.setAnimationLoop=function(Y){Me=Y},this.dispose=function(){}}}const Wi=new At,O0=new qe;function z0(o,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Bc(o)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function n(m,f,y,M,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),u(m,f)):f.isMeshPhongMaterial?(s(m,f),h(m,f)):f.isMeshStandardMaterial?(s(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,x)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),v(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&r(m,f)):f.isPointsMaterial?l(m,f,y,M):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ut&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ut&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const y=e.get(f),M=y.envMap,x=y.envMapRotation;M&&(m.envMap.value=M,Wi.copy(x),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),m.envMapRotation.value.setFromMatrix4(O0.makeRotationFromEuler(Wi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function r(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,y,M){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=M*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ut&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){const y=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function V0(o,e,t,i){let n={},s={},a=[];const r=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){const x=M.program;i.uniformBlockBinding(y,x)}function c(y,M){let x=n[y.id];x===void 0&&(g(y),x=h(y),n[y.id]=x,y.addEventListener("dispose",m));const A=M.program;i.updateUBOMapping(y,A);const w=e.render.frame;s[y.id]!==w&&(d(y),s[y.id]=w)}function h(y){const M=u();y.__bindingPointIndex=M;const x=o.createBuffer(),A=y.__size,w=y.usage;return o.bindBuffer(o.UNIFORM_BUFFER,x),o.bufferData(o.UNIFORM_BUFFER,A,w),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,M,x),x}function u(){for(let y=0;y<r;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const M=n[y.id],x=y.uniforms,A=y.__cache;o.bindBuffer(o.UNIFORM_BUFFER,M);for(let w=0,C=x.length;w<C;w++){const R=Array.isArray(x[w])?x[w]:[x[w]];for(let b=0,_=R.length;b<_;b++){const L=R[b];if(p(L,w,b,A)===!0){const U=L.__offset,k=Array.isArray(L.value)?L.value:[L.value];let N=0;for(let W=0;W<k.length;W++){const G=k[W],K=v(G);typeof G=="number"||typeof G=="boolean"?(L.__data[0]=G,o.bufferSubData(o.UNIFORM_BUFFER,U+N,L.__data)):G.isMatrix3?(L.__data[0]=G.elements[0],L.__data[1]=G.elements[1],L.__data[2]=G.elements[2],L.__data[3]=0,L.__data[4]=G.elements[3],L.__data[5]=G.elements[4],L.__data[6]=G.elements[5],L.__data[7]=0,L.__data[8]=G.elements[6],L.__data[9]=G.elements[7],L.__data[10]=G.elements[8],L.__data[11]=0):(G.toArray(L.__data,N),N+=K.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,U,L.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function p(y,M,x,A){const w=y.value,C=M+"_"+x;if(A[C]===void 0)return typeof w=="number"||typeof w=="boolean"?A[C]=w:A[C]=w.clone(),!0;{const R=A[C];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return A[C]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function g(y){const M=y.uniforms;let x=0;const A=16;for(let C=0,R=M.length;C<R;C++){const b=Array.isArray(M[C])?M[C]:[M[C]];for(let _=0,L=b.length;_<L;_++){const U=b[_],k=Array.isArray(U.value)?U.value:[U.value];for(let N=0,W=k.length;N<W;N++){const G=k[N],K=v(G),H=x%A,J=H%K.boundary,he=H+J;x+=J,he!==0&&A-he<K.storage&&(x+=A-he),U.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=x,x+=K.storage}}}const w=x%A;return w>0&&(x+=A-w),y.__size=x,y.__cache={},this}function v(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function m(y){const M=y.target;M.removeEventListener("dispose",m);const x=a.indexOf(M.__bindingPointIndex);a.splice(x,1),o.deleteBuffer(n[M.id]),delete n[M.id],delete s[M.id]}function f(){for(const y in n)o.deleteBuffer(n[y]);a=[],n={},s={}}return{bind:l,update:c,dispose:f}}class G0{constructor(e={}){const{canvas:t=gu(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,f=null;const y=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=jt,this.toneMapping=Bi,this.toneMappingExposure=1;const x=this;let A=!1,w=0,C=0,R=null,b=-1,_=null;const L=new gt,U=new gt;let k=null;const N=new _e(0);let W=0,G=t.width,K=t.height,H=1,J=null,he=null;const Me=new gt(0,0,G,K),ke=new gt(0,0,G,K);let ze=!1;const Y=new xr;let te=!1,fe=!1;this.transmissionResolutionScale=1;const ae=new qe,xe=new qe,Ce=new S,Ue=new gt,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xe=!1;function Z(){return R===null?H:1}let P=i;function Pe(E,B){return t.getContext(E,B)}try{const E={alpha:!0,depth:n,stencil:s,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ar}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",ve,!1),P===null){const B="webgl2";if(P=Pe(B,E),P===null)throw Pe(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let se,ce,ie,Ve,ue,D,T,O,j,ee,$,Ae,ge,be,Ze,oe,we,Ie,Be,Te,je,He,ht,I;function pe(){se=new Zp(P),se.init(),He=new k0(P,se),ce=new Xp(P,se,e,He),ie=new D0(P,se),ce.reverseDepthBuffer&&d&&ie.buffers.depth.setReversed(!0),Ve=new em(P),ue=new x0,D=new L0(P,se,ie,ue,ce,He,Ve),T=new Yp(x),O=new jp(x),j=new od(P),ht=new Hp(P,j),ee=new Qp(P,j,Ve,ht),$=new im(P,ee,j,Ve),Be=new tm(P,ce,D),oe=new qp(ue),Ae=new v0(x,T,O,se,ce,ht,oe),ge=new z0(x,ue),be=new M0,Ze=new E0(se),Ie=new Gp(x,T,O,ie,$,p,l),we=new R0(x,$,ce),I=new V0(P,Ve,ce,ie),Te=new Wp(P,se,Ve),je=new Jp(P,se,Ve),Ve.programs=Ae.programs,x.capabilities=ce,x.extensions=se,x.properties=ue,x.renderLists=be,x.shadowMap=we,x.state=ie,x.info=Ve}pe();const q=new N0(x,P);this.xr=q,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const E=se.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=se.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(E){E!==void 0&&(H=E,this.setSize(G,K,!1))},this.getSize=function(E){return E.set(G,K)},this.setSize=function(E,B,z=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=E,K=B,t.width=Math.floor(E*H),t.height=Math.floor(B*H),z===!0&&(t.style.width=E+"px",t.style.height=B+"px"),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(G*H,K*H).floor()},this.setDrawingBufferSize=function(E,B,z){G=E,K=B,H=z,t.width=Math.floor(E*z),t.height=Math.floor(B*z),this.setViewport(0,0,E,B)},this.getCurrentViewport=function(E){return E.copy(L)},this.getViewport=function(E){return E.copy(Me)},this.setViewport=function(E,B,z,V){E.isVector4?Me.set(E.x,E.y,E.z,E.w):Me.set(E,B,z,V),ie.viewport(L.copy(Me).multiplyScalar(H).round())},this.getScissor=function(E){return E.copy(ke)},this.setScissor=function(E,B,z,V){E.isVector4?ke.set(E.x,E.y,E.z,E.w):ke.set(E,B,z,V),ie.scissor(U.copy(ke).multiplyScalar(H).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(E){ie.setScissorTest(ze=E)},this.setOpaqueSort=function(E){J=E},this.setTransparentSort=function(E){he=E},this.getClearColor=function(E){return E.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor.apply(Ie,arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha.apply(Ie,arguments)},this.clear=function(E=!0,B=!0,z=!0){let V=0;if(E){let F=!1;if(R!==null){const ne=R.texture.format;F=ne===fr||ne===dr||ne===ur}if(F){const ne=R.texture.type,me=ne===ui||ne===Ji||ne===us||ne===Bn||ne===lr||ne===cr,Se=Ie.getClearColor(),Ee=Ie.getClearAlpha(),Fe=Se.r,Ne=Se.g,De=Se.b;me?(g[0]=Fe,g[1]=Ne,g[2]=De,g[3]=Ee,P.clearBufferuiv(P.COLOR,0,g)):(v[0]=Fe,v[1]=Ne,v[2]=De,v[3]=Ee,P.clearBufferiv(P.COLOR,0,v))}else V|=P.COLOR_BUFFER_BIT}B&&(V|=P.DEPTH_BUFFER_BIT),z&&(V|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Ie.dispose(),be.dispose(),Ze.dispose(),ue.dispose(),T.dispose(),O.dispose(),$.dispose(),ht.dispose(),I.dispose(),Ae.dispose(),q.dispose(),q.removeEventListener("sessionstart",kr),q.removeEventListener("sessionend",Ir),Ui.stop()};function Q(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const E=Ve.autoReset,B=we.enabled,z=we.autoUpdate,V=we.needsUpdate,F=we.type;pe(),Ve.autoReset=E,we.enabled=B,we.autoUpdate=z,we.needsUpdate=V,we.type=F}function ve(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ge(E){const B=E.target;B.removeEventListener("dispose",Ge),pt(B)}function pt(E){Rt(E),ue.remove(E)}function Rt(E){const B=ue.get(E).programs;B!==void 0&&(B.forEach(function(z){Ae.releaseProgram(z)}),E.isShaderMaterial&&Ae.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,z,V,F,ne){B===null&&(B=ct);const me=F.isMesh&&F.matrixWorld.determinant()<0,Se=lh(E,B,z,V,F);ie.setMaterial(V,me);let Ee=z.index,Fe=1;if(V.wireframe===!0){if(Ee=ee.getWireframeAttribute(z),Ee===void 0)return;Fe=2}const Ne=z.drawRange,De=z.attributes.position;let Qe=Ne.start*Fe,it=(Ne.start+Ne.count)*Fe;ne!==null&&(Qe=Math.max(Qe,ne.start*Fe),it=Math.min(it,(ne.start+ne.count)*Fe)),Ee!==null?(Qe=Math.max(Qe,0),it=Math.min(it,Ee.count)):De!=null&&(Qe=Math.max(Qe,0),it=Math.min(it,De.count));const vt=it-Qe;if(vt<0||vt===1/0)return;ht.setup(F,V,Se,z,Ee);let mt,et=Te;if(Ee!==null&&(mt=j.get(Ee),et=je,et.setIndex(mt)),F.isMesh)V.wireframe===!0?(ie.setLineWidth(V.wireframeLinewidth*Z()),et.setMode(P.LINES)):et.setMode(P.TRIANGLES);else if(F.isLine){let Le=V.linewidth;Le===void 0&&(Le=1),ie.setLineWidth(Le*Z()),F.isLineSegments?et.setMode(P.LINES):F.isLineLoop?et.setMode(P.LINE_LOOP):et.setMode(P.LINE_STRIP)}else F.isPoints?et.setMode(P.POINTS):F.isSprite&&et.setMode(P.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)et.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))et.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Le=F._multiDrawStarts,wt=F._multiDrawCounts,nt=F._multiDrawCount,Jt=Ee?j.get(Ee).bytesPerElement:1,tn=ue.get(V).currentProgram.getUniforms();for(let zt=0;zt<nt;zt++)tn.setValue(P,"_gl_DrawID",zt),et.render(Le[zt]/Jt,wt[zt])}else if(F.isInstancedMesh)et.renderInstances(Qe,vt,F.count);else if(z.isInstancedBufferGeometry){const Le=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,wt=Math.min(z.instanceCount,Le);et.renderInstances(Qe,vt,wt)}else et.render(Qe,vt)};function at(E,B,z){E.transparent===!0&&E.side===Ke&&E.forceSinglePass===!1?(E.side=Ut,E.needsUpdate=!0,vs(E,B,z),E.side=hi,E.needsUpdate=!0,vs(E,B,z),E.side=Ke):vs(E,B,z)}this.compile=function(E,B,z=null){z===null&&(z=E),f=Ze.get(z),f.init(B),M.push(f),z.traverseVisible(function(F){F.isLight&&F.layers.test(B.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),E!==z&&E.traverseVisible(function(F){F.isLight&&F.layers.test(B.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),f.setupLights();const V=new Set;return E.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const ne=F.material;if(ne)if(Array.isArray(ne))for(let me=0;me<ne.length;me++){const Se=ne[me];at(Se,z,F),V.add(Se)}else at(ne,z,F),V.add(ne)}),M.pop(),f=null,V},this.compileAsync=function(E,B,z=null){const V=this.compile(E,B,z);return new Promise(F=>{function ne(){if(V.forEach(function(me){ue.get(me).currentProgram.isReady()&&V.delete(me)}),V.size===0){F(E);return}setTimeout(ne,10)}se.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let Qt=null;function fi(E){Qt&&Qt(E)}function kr(){Ui.stop()}function Ir(){Ui.start()}const Ui=new Hc;Ui.setAnimationLoop(fi),typeof self<"u"&&Ui.setContext(self),this.setAnimationLoop=function(E){Qt=E,q.setAnimationLoop(E),E===null?Ui.stop():Ui.start()},q.addEventListener("sessionstart",kr),q.addEventListener("sessionend",Ir),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(B),B=q.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,B,R),f=Ze.get(E,M.length),f.init(B),M.push(f),xe.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Y.setFromProjectionMatrix(xe),fe=this.localClippingEnabled,te=oe.init(this.clippingPlanes,fe),m=be.get(E,y.length),m.init(),y.push(m),q.enabled===!0&&q.isPresenting===!0){const ne=x.xr.getDepthSensingMesh();ne!==null&&ba(ne,B,-1/0,x.sortObjects)}ba(E,B,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(J,he),Xe=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Xe&&Ie.addToRenderList(m,E),this.info.render.frame++,te===!0&&oe.beginShadows();const z=f.state.shadowsArray;we.render(z,E,B),te===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,F=m.transmissive;if(f.setupLights(),B.isArrayCamera){const ne=B.cameras;if(F.length>0)for(let me=0,Se=ne.length;me<Se;me++){const Ee=ne[me];Fr(V,F,E,Ee)}Xe&&Ie.render(E);for(let me=0,Se=ne.length;me<Se;me++){const Ee=ne[me];Br(m,E,Ee,Ee.viewport)}}else F.length>0&&Fr(V,F,E,B),Xe&&Ie.render(E),Br(m,E,B);R!==null&&C===0&&(D.updateMultisampleRenderTarget(R),D.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(x,E,B),ht.resetDefaultState(),b=-1,_=null,M.pop(),M.length>0?(f=M[M.length-1],te===!0&&oe.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function ba(E,B,z,V){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Y.intersectsSprite(E)){V&&Ue.setFromMatrixPosition(E.matrixWorld).applyMatrix4(xe);const me=$.update(E),Se=E.material;Se.visible&&m.push(E,me,Se,z,Ue.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Y.intersectsObject(E))){const me=$.update(E),Se=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ue.copy(E.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Ue.copy(me.boundingSphere.center)),Ue.applyMatrix4(E.matrixWorld).applyMatrix4(xe)),Array.isArray(Se)){const Ee=me.groups;for(let Fe=0,Ne=Ee.length;Fe<Ne;Fe++){const De=Ee[Fe],Qe=Se[De.materialIndex];Qe&&Qe.visible&&m.push(E,me,Qe,z,Ue.z,De)}}else Se.visible&&m.push(E,me,Se,z,Ue.z,null)}}const ne=E.children;for(let me=0,Se=ne.length;me<Se;me++)ba(ne[me],B,z,V)}function Br(E,B,z,V){const F=E.opaque,ne=E.transmissive,me=E.transparent;f.setupLightsView(z),te===!0&&oe.setGlobalState(x.clippingPlanes,z),V&&ie.viewport(L.copy(V)),F.length>0&&gs(F,B,z),ne.length>0&&gs(ne,B,z),me.length>0&&gs(me,B,z),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function Fr(E,B,z,V){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[V.id]===void 0&&(f.state.transmissionRenderTarget[V.id]=new ci(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?Vn:ui,minFilter:ji,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));const ne=f.state.transmissionRenderTarget[V.id],me=V.viewport||L;ne.setSize(me.z*x.transmissionResolutionScale,me.w*x.transmissionResolutionScale);const Se=x.getRenderTarget();x.setRenderTarget(ne),x.getClearColor(N),W=x.getClearAlpha(),W<1&&x.setClearColor(16777215,.5),x.clear(),Xe&&Ie.render(z);const Ee=x.toneMapping;x.toneMapping=Bi;const Fe=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),f.setupLightsView(V),te===!0&&oe.setGlobalState(x.clippingPlanes,V),gs(E,z,V),D.updateMultisampleRenderTarget(ne),D.updateRenderTargetMipmap(ne),se.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let De=0,Qe=B.length;De<Qe;De++){const it=B[De],vt=it.object,mt=it.geometry,et=it.material,Le=it.group;if(et.side===Ke&&vt.layers.test(V.layers)){const wt=et.side;et.side=Ut,et.needsUpdate=!0,Ur(vt,z,V,mt,et,Le),et.side=wt,et.needsUpdate=!0,Ne=!0}}Ne===!0&&(D.updateMultisampleRenderTarget(ne),D.updateRenderTargetMipmap(ne))}x.setRenderTarget(Se),x.setClearColor(N,W),Fe!==void 0&&(V.viewport=Fe),x.toneMapping=Ee}function gs(E,B,z){const V=B.isScene===!0?B.overrideMaterial:null;for(let F=0,ne=E.length;F<ne;F++){const me=E[F],Se=me.object,Ee=me.geometry,Fe=V===null?me.material:V,Ne=me.group;Se.layers.test(z.layers)&&Ur(Se,B,z,Ee,Fe,Ne)}}function Ur(E,B,z,V,F,ne){E.onBeforeRender(x,B,z,V,F,ne),E.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),F.onBeforeRender(x,B,z,V,E,ne),F.transparent===!0&&F.side===Ke&&F.forceSinglePass===!1?(F.side=Ut,F.needsUpdate=!0,x.renderBufferDirect(z,B,V,F,E,ne),F.side=hi,F.needsUpdate=!0,x.renderBufferDirect(z,B,V,F,E,ne),F.side=Ke):x.renderBufferDirect(z,B,V,F,E,ne),E.onAfterRender(x,B,z,V,F,ne)}function vs(E,B,z){B.isScene!==!0&&(B=ct);const V=ue.get(E),F=f.state.lights,ne=f.state.shadowsArray,me=F.state.version,Se=Ae.getParameters(E,F.state,ne,B,z),Ee=Ae.getProgramCacheKey(Se);let Fe=V.programs;V.environment=E.isMeshStandardMaterial?B.environment:null,V.fog=B.fog,V.envMap=(E.isMeshStandardMaterial?O:T).get(E.envMap||V.environment),V.envMapRotation=V.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Fe===void 0&&(E.addEventListener("dispose",Ge),Fe=new Map,V.programs=Fe);let Ne=Fe.get(Ee);if(Ne!==void 0){if(V.currentProgram===Ne&&V.lightsStateVersion===me)return Or(E,Se),Ne}else Se.uniforms=Ae.getUniforms(E),E.onBeforeCompile(Se,x),Ne=Ae.acquireProgram(Se,Ee),Fe.set(Ee,Ne),V.uniforms=Se.uniforms;const De=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(De.clippingPlanes=oe.uniform),Or(E,Se),V.needsLights=hh(E),V.lightsStateVersion=me,V.needsLights&&(De.ambientLightColor.value=F.state.ambient,De.lightProbe.value=F.state.probe,De.directionalLights.value=F.state.directional,De.directionalLightShadows.value=F.state.directionalShadow,De.spotLights.value=F.state.spot,De.spotLightShadows.value=F.state.spotShadow,De.rectAreaLights.value=F.state.rectArea,De.ltc_1.value=F.state.rectAreaLTC1,De.ltc_2.value=F.state.rectAreaLTC2,De.pointLights.value=F.state.point,De.pointLightShadows.value=F.state.pointShadow,De.hemisphereLights.value=F.state.hemi,De.directionalShadowMap.value=F.state.directionalShadowMap,De.directionalShadowMatrix.value=F.state.directionalShadowMatrix,De.spotShadowMap.value=F.state.spotShadowMap,De.spotLightMatrix.value=F.state.spotLightMatrix,De.spotLightMap.value=F.state.spotLightMap,De.pointShadowMap.value=F.state.pointShadowMap,De.pointShadowMatrix.value=F.state.pointShadowMatrix),V.currentProgram=Ne,V.uniformsList=null,Ne}function Nr(E){if(E.uniformsList===null){const B=E.currentProgram.getUniforms();E.uniformsList=ra.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function Or(E,B){const z=ue.get(E);z.outputColorSpace=B.outputColorSpace,z.batching=B.batching,z.batchingColor=B.batchingColor,z.instancing=B.instancing,z.instancingColor=B.instancingColor,z.instancingMorph=B.instancingMorph,z.skinning=B.skinning,z.morphTargets=B.morphTargets,z.morphNormals=B.morphNormals,z.morphColors=B.morphColors,z.morphTargetsCount=B.morphTargetsCount,z.numClippingPlanes=B.numClippingPlanes,z.numIntersection=B.numClipIntersection,z.vertexAlphas=B.vertexAlphas,z.vertexTangents=B.vertexTangents,z.toneMapping=B.toneMapping}function lh(E,B,z,V,F){B.isScene!==!0&&(B=ct),D.resetTextureUnits();const ne=B.fog,me=V.isMeshStandardMaterial?B.environment:null,Se=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Un,Ee=(V.isMeshStandardMaterial?O:T).get(V.envMap||me),Fe=V.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Ne=!!z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),De=!!z.morphAttributes.position,Qe=!!z.morphAttributes.normal,it=!!z.morphAttributes.color;let vt=Bi;V.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(vt=x.toneMapping);const mt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,et=mt!==void 0?mt.length:0,Le=ue.get(V),wt=f.state.lights;if(te===!0&&(fe===!0||E!==_)){const kt=E===_&&V.id===b;oe.setState(V,E,kt)}let nt=!1;V.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==wt.state.version||Le.outputColorSpace!==Se||F.isBatchedMesh&&Le.batching===!1||!F.isBatchedMesh&&Le.batching===!0||F.isBatchedMesh&&Le.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Le.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Le.instancing===!1||!F.isInstancedMesh&&Le.instancing===!0||F.isSkinnedMesh&&Le.skinning===!1||!F.isSkinnedMesh&&Le.skinning===!0||F.isInstancedMesh&&Le.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Le.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Le.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Le.instancingMorph===!1&&F.morphTexture!==null||Le.envMap!==Ee||V.fog===!0&&Le.fog!==ne||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==oe.numPlanes||Le.numIntersection!==oe.numIntersection)||Le.vertexAlphas!==Fe||Le.vertexTangents!==Ne||Le.morphTargets!==De||Le.morphNormals!==Qe||Le.morphColors!==it||Le.toneMapping!==vt||Le.morphTargetsCount!==et)&&(nt=!0):(nt=!0,Le.__version=V.version);let Jt=Le.currentProgram;nt===!0&&(Jt=vs(V,B,F));let tn=!1,zt=!1,Wn=!1;const ut=Jt.getUniforms(),Yt=Le.uniforms;if(ie.useProgram(Jt.program)&&(tn=!0,zt=!0,Wn=!0),V.id!==b&&(b=V.id,zt=!0),tn||_!==E){ie.buffers.depth.getReversed()?(ae.copy(E.projectionMatrix),xu(ae),yu(ae),ut.setValue(P,"projectionMatrix",ae)):ut.setValue(P,"projectionMatrix",E.projectionMatrix),ut.setValue(P,"viewMatrix",E.matrixWorldInverse);const Nt=ut.map.cameraPosition;Nt!==void 0&&Nt.setValue(P,Ce.setFromMatrixPosition(E.matrixWorld)),ce.logarithmicDepthBuffer&&ut.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ut.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),_!==E&&(_=E,zt=!0,Wn=!0)}if(F.isSkinnedMesh){ut.setOptional(P,F,"bindMatrix"),ut.setOptional(P,F,"bindMatrixInverse");const kt=F.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),ut.setValue(P,"boneTexture",kt.boneTexture,D))}F.isBatchedMesh&&(ut.setOptional(P,F,"batchingTexture"),ut.setValue(P,"batchingTexture",F._matricesTexture,D),ut.setOptional(P,F,"batchingIdTexture"),ut.setValue(P,"batchingIdTexture",F._indirectTexture,D),ut.setOptional(P,F,"batchingColorTexture"),F._colorsTexture!==null&&ut.setValue(P,"batchingColorTexture",F._colorsTexture,D));const Kt=z.morphAttributes;if((Kt.position!==void 0||Kt.normal!==void 0||Kt.color!==void 0)&&Be.update(F,z,Jt),(zt||Le.receiveShadow!==F.receiveShadow)&&(Le.receiveShadow=F.receiveShadow,ut.setValue(P,"receiveShadow",F.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Yt.envMap.value=Ee,Yt.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&B.environment!==null&&(Yt.envMapIntensity.value=B.environmentIntensity),zt&&(ut.setValue(P,"toneMappingExposure",x.toneMappingExposure),Le.needsLights&&ch(Yt,Wn),ne&&V.fog===!0&&ge.refreshFogUniforms(Yt,ne),ge.refreshMaterialUniforms(Yt,V,H,K,f.state.transmissionRenderTarget[E.id]),ra.upload(P,Nr(Le),Yt,D)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ra.upload(P,Nr(Le),Yt,D),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ut.setValue(P,"center",F.center),ut.setValue(P,"modelViewMatrix",F.modelViewMatrix),ut.setValue(P,"normalMatrix",F.normalMatrix),ut.setValue(P,"modelMatrix",F.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const kt=V.uniformsGroups;for(let Nt=0,wa=kt.length;Nt<wa;Nt++){const Ni=kt[Nt];I.update(Ni,Jt),I.bind(Ni,Jt)}}return Jt}function ch(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function hh(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,B,z){ue.get(E.texture).__webglTexture=B,ue.get(E.depthTexture).__webglTexture=z;const V=ue.get(E);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=z===void 0,V.__autoAllocateDepthBuffer||se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,B){const z=ue.get(E);z.__webglFramebuffer=B,z.__useDefaultFramebuffer=B===void 0};const uh=P.createFramebuffer();this.setRenderTarget=function(E,B=0,z=0){R=E,w=B,C=z;let V=!0,F=null,ne=!1,me=!1;if(E){const Ee=ue.get(E);if(Ee.__useDefaultFramebuffer!==void 0)ie.bindFramebuffer(P.FRAMEBUFFER,null),V=!1;else if(Ee.__webglFramebuffer===void 0)D.setupRenderTarget(E);else if(Ee.__hasExternalTextures)D.rebindTextures(E,ue.get(E.texture).__webglTexture,ue.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const De=E.depthTexture;if(Ee.__boundDepthTexture!==De){if(De!==null&&ue.has(De)&&(E.width!==De.image.width||E.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(E)}}const Fe=E.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(me=!0);const Ne=ue.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ne[B])?F=Ne[B][z]:F=Ne[B],ne=!0):E.samples>0&&D.useMultisampledRTT(E)===!1?F=ue.get(E).__webglMultisampledFramebuffer:Array.isArray(Ne)?F=Ne[z]:F=Ne,L.copy(E.viewport),U.copy(E.scissor),k=E.scissorTest}else L.copy(Me).multiplyScalar(H).floor(),U.copy(ke).multiplyScalar(H).floor(),k=ze;if(z!==0&&(F=uh),ie.bindFramebuffer(P.FRAMEBUFFER,F)&&V&&ie.drawBuffers(E,F),ie.viewport(L),ie.scissor(U),ie.setScissorTest(k),ne){const Ee=ue.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ee.__webglTexture,z)}else if(me){const Ee=ue.get(E.texture),Fe=B;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ee.__webglTexture,z,Fe)}else if(E!==null&&z!==0){const Ee=ue.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ee.__webglTexture,z)}b=-1},this.readRenderTargetPixels=function(E,B,z,V,F,ne,me){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=ue.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&me!==void 0&&(Se=Se[me]),Se){ie.bindFramebuffer(P.FRAMEBUFFER,Se);try{const Ee=E.texture,Fe=Ee.format,Ne=Ee.type;if(!ce.textureFormatReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ce.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-V&&z>=0&&z<=E.height-F&&P.readPixels(B,z,V,F,He.convert(Fe),He.convert(Ne),ne)}finally{const Ee=R!==null?ue.get(R).__webglFramebuffer:null;ie.bindFramebuffer(P.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(E,B,z,V,F,ne,me){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=ue.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&me!==void 0&&(Se=Se[me]),Se){const Ee=E.texture,Fe=Ee.format,Ne=Ee.type;if(!ce.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ce.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=E.width-V&&z>=0&&z<=E.height-F){ie.bindFramebuffer(P.FRAMEBUFFER,Se);const De=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,De),P.bufferData(P.PIXEL_PACK_BUFFER,ne.byteLength,P.STREAM_READ),P.readPixels(B,z,V,F,He.convert(Fe),He.convert(Ne),0);const Qe=R!==null?ue.get(R).__webglFramebuffer:null;ie.bindFramebuffer(P.FRAMEBUFFER,Qe);const it=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await vu(P,it,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,De),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ne),P.deleteBuffer(De),P.deleteSync(it),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,B=null,z=0){E.isTexture!==!0&&(bn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,E=arguments[1]);const V=Math.pow(2,-z),F=Math.floor(E.image.width*V),ne=Math.floor(E.image.height*V),me=B!==null?B.x:0,Se=B!==null?B.y:0;D.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,z,0,0,me,Se,F,ne),ie.unbindTexture()};const dh=P.createFramebuffer(),fh=P.createFramebuffer();this.copyTextureToTexture=function(E,B,z=null,V=null,F=0,ne=null){E.isTexture!==!0&&(bn("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,E=arguments[1],B=arguments[2],ne=arguments[3]||0,z=null),ne===null&&(F!==0?(bn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ne=F,F=0):ne=0);let me,Se,Ee,Fe,Ne,De,Qe,it,vt;const mt=E.isCompressedTexture?E.mipmaps[ne]:E.image;if(z!==null)me=z.max.x-z.min.x,Se=z.max.y-z.min.y,Ee=z.isBox3?z.max.z-z.min.z:1,Fe=z.min.x,Ne=z.min.y,De=z.isBox3?z.min.z:0;else{const Kt=Math.pow(2,-F);me=Math.floor(mt.width*Kt),Se=Math.floor(mt.height*Kt),E.isDataArrayTexture?Ee=mt.depth:E.isData3DTexture?Ee=Math.floor(mt.depth*Kt):Ee=1,Fe=0,Ne=0,De=0}V!==null?(Qe=V.x,it=V.y,vt=V.z):(Qe=0,it=0,vt=0);const et=He.convert(B.format),Le=He.convert(B.type);let wt;B.isData3DTexture?(D.setTexture3D(B,0),wt=P.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(D.setTexture2DArray(B,0),wt=P.TEXTURE_2D_ARRAY):(D.setTexture2D(B,0),wt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,B.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,B.unpackAlignment);const nt=P.getParameter(P.UNPACK_ROW_LENGTH),Jt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),tn=P.getParameter(P.UNPACK_SKIP_PIXELS),zt=P.getParameter(P.UNPACK_SKIP_ROWS),Wn=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,mt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,mt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Fe),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ne),P.pixelStorei(P.UNPACK_SKIP_IMAGES,De);const ut=E.isDataArrayTexture||E.isData3DTexture,Yt=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){const Kt=ue.get(E),kt=ue.get(B),Nt=ue.get(Kt.__renderTarget),wa=ue.get(kt.__renderTarget);ie.bindFramebuffer(P.READ_FRAMEBUFFER,Nt.__webglFramebuffer),ie.bindFramebuffer(P.DRAW_FRAMEBUFFER,wa.__webglFramebuffer);for(let Ni=0;Ni<Ee;Ni++)ut&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ue.get(E).__webglTexture,F,De+Ni),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ue.get(B).__webglTexture,ne,vt+Ni)),P.blitFramebuffer(Fe,Ne,me,Se,Qe,it,me,Se,P.DEPTH_BUFFER_BIT,P.NEAREST);ie.bindFramebuffer(P.READ_FRAMEBUFFER,null),ie.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(F!==0||E.isRenderTargetTexture||ue.has(E)){const Kt=ue.get(E),kt=ue.get(B);ie.bindFramebuffer(P.READ_FRAMEBUFFER,dh),ie.bindFramebuffer(P.DRAW_FRAMEBUFFER,fh);for(let Nt=0;Nt<Ee;Nt++)ut?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Kt.__webglTexture,F,De+Nt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Kt.__webglTexture,F),Yt?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,kt.__webglTexture,ne,vt+Nt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,kt.__webglTexture,ne),F!==0?P.blitFramebuffer(Fe,Ne,me,Se,Qe,it,me,Se,P.COLOR_BUFFER_BIT,P.NEAREST):Yt?P.copyTexSubImage3D(wt,ne,Qe,it,vt+Nt,Fe,Ne,me,Se):P.copyTexSubImage2D(wt,ne,Qe,it,Fe,Ne,me,Se);ie.bindFramebuffer(P.READ_FRAMEBUFFER,null),ie.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Yt?E.isDataTexture||E.isData3DTexture?P.texSubImage3D(wt,ne,Qe,it,vt,me,Se,Ee,et,Le,mt.data):B.isCompressedArrayTexture?P.compressedTexSubImage3D(wt,ne,Qe,it,vt,me,Se,Ee,et,mt.data):P.texSubImage3D(wt,ne,Qe,it,vt,me,Se,Ee,et,Le,mt):E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ne,Qe,it,me,Se,et,Le,mt.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ne,Qe,it,mt.width,mt.height,et,mt.data):P.texSubImage2D(P.TEXTURE_2D,ne,Qe,it,me,Se,et,Le,mt);P.pixelStorei(P.UNPACK_ROW_LENGTH,nt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Jt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,tn),P.pixelStorei(P.UNPACK_SKIP_ROWS,zt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Wn),ne===0&&B.generateMipmaps&&P.generateMipmap(wt),ie.unbindTexture()},this.copyTextureToTexture3D=function(E,B,z=null,V=null,F=0){return E.isTexture!==!0&&(bn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,V=arguments[1]||null,E=arguments[2],B=arguments[3],F=arguments[4]||0),bn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,B,z,V,F)},this.initRenderTarget=function(E){ue.get(E).__webglFramebuffer===void 0&&D.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?D.setTextureCube(E,0):E.isData3DTexture?D.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?D.setTexture2DArray(E,0):D.setTexture2D(E,0),ie.unbindTexture()},this.resetState=function(){w=0,C=0,R=null,ie.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}}function Kc(){return"ontouchstart"in window||navigator.maxTouchPoints>0||window.matchMedia?.("(pointer: coarse)").matches===!0}class H0{keys=new Set;justPressedKeys=new Set;mouseButtons=new Set;justPressedButtons=new Set;mouseDeltaX=0;mouseDeltaY=0;isPointerLocked=!1;isPlayActive=!1;isTouchMode;sensitivity=.0021;touchSensitivity=.0052;virtualMoveX=0;virtualMoveY=0;virtualAltY=0;virtualFire=!1;virtualBeam=!1;virtualDashQueued=!1;virtualSalvoQueued=!1;virtualBlinkQueued=!1;virtualDeckSwapQueued=!1;virtualClashTapQueued=!1;lastWheelSwapMs=0;lastClientX=null;lastClientY=null;lockFallbackTimer=null;canvas;onActiveChange;constructor(e,t){this.canvas=e,this.onActiveChange=t,this.isTouchMode=Kc(),window.addEventListener("keydown",this.handleKeyDown),window.addEventListener("keyup",this.handleKeyUp),window.addEventListener("mousedown",this.handleMouseDown),window.addEventListener("mouseup",this.handleMouseUp),window.addEventListener("mousemove",this.handleMouseMove),window.addEventListener("wheel",this.handleWheel,{passive:!0}),window.addEventListener("contextmenu",this.handleContextMenu),window.addEventListener("blur",this.handleBlur),document.addEventListener("pointerlockchange",this.handlePointerLockChange),document.addEventListener("pointerlockerror",this.handlePointerLockError)}startSession(e){const t=e??this.isTouchMode;if(this.lastClientX=null,this.lastClientY=null,t){this.isPlayActive=!0,this.onActiveChange?.(!0);return}this.requestPointerLock()}requestPointerLock(){if(this.lastClientX=null,this.lastClientY=null,this.lockFallbackTimer!==null&&(window.clearTimeout(this.lockFallbackTimer),this.lockFallbackTimer=null),document.pointerLockElement!==this.canvas&&this.canvas.requestPointerLock){try{const e=this.canvas.requestPointerLock();e&&typeof e.catch=="function"&&e.catch(()=>this.activateFallbackPlay())}catch{this.activateFallbackPlay()}this.lockFallbackTimer=window.setTimeout(()=>{!this.isPointerLocked&&!this.isPlayActive&&this.activateFallbackPlay()},220)}else this.activateFallbackPlay()}activateFallbackPlay(){this.isPlayActive=!0,this.lastClientX=null,this.lastClientY=null,this.onActiveChange?.(!0)}pauseSession(){this.exitPointerLock()}exitPointerLock(){this.lockFallbackTimer!==null&&(window.clearTimeout(this.lockFallbackTimer),this.lockFallbackTimer=null),this.isPlayActive=!1,this.keys.clear(),this.mouseButtons.clear(),this.resetVirtualInputs(),document.pointerLockElement===this.canvas&&document.exitPointerLock?.(),this.onActiveChange?.(!1)}resetVirtualInputs(){this.virtualMoveX=0,this.virtualMoveY=0,this.virtualAltY=0,this.virtualFire=!1,this.virtualBeam=!1,this.virtualDashQueued=!1,this.virtualSalvoQueued=!1,this.virtualBlinkQueued=!1,this.virtualDeckSwapQueued=!1,this.virtualClashTapQueued=!1}addTouchLookDelta(e,t){if(!this.isPlayActive)return;const i=Math.max(-160,Math.min(160,e)),n=Math.max(-160,Math.min(160,t));this.mouseDeltaX+=i*this.touchSensitivity,this.mouseDeltaY+=n*this.touchSensitivity}triggerVirtualDash(){this.isPlayActive&&(this.virtualDashQueued=!0,this.virtualClashTapQueued=!0)}triggerVirtualSalvo(){this.isPlayActive&&(this.virtualSalvoQueued=!0)}triggerVirtualBlink(){this.isPlayActive&&(this.virtualBlinkQueued=!0)}triggerVirtualDeckSwap(){this.isPlayActive&&(this.virtualDeckSwapQueued=!0)}triggerVirtualClashTap(){this.isPlayActive&&(this.virtualClashTapQueued=!0)}isKeyDown(e){return this.keys.has(e)}wasKeyPressed(e){return this.justPressedKeys.has(e)}isMouseDown(e){return this.mouseButtons.has(e)}wasMousePressed(e){return this.justPressedButtons.has(e)}isFireHeld(){return this.mouseButtons.has(0)||this.virtualFire}isBeamChargeHeld(){return this.keys.has("KeyF")||this.keys.has("KeyQ")||this.mouseButtons.has(2)||this.virtualBeam}wasDashPressed(){return this.justPressedKeys.has("ShiftLeft")||this.justPressedKeys.has("ShiftRight")||this.virtualDashQueued}wasSalvoPressed(){return this.justPressedKeys.has("KeyE")||this.justPressedKeys.has("Digit3")||this.virtualSalvoQueued}wasBlinkPressed(){return this.justPressedKeys.has("KeyX")||this.justPressedKeys.has("Digit2")||this.justPressedKeys.has("KeyB")||this.virtualBlinkQueued}wasDeckSwapPressed(){return this.justPressedKeys.has("KeyZ")||this.justPressedKeys.has("Digit1")||this.virtualDeckSwapQueued}wasClashTapPressed(){return this.justPressedButtons.has(0)||this.justPressedButtons.has(2)||this.justPressedKeys.has("KeyF")||this.justPressedKeys.has("KeyQ")||this.justPressedKeys.has("Space")||this.virtualClashTapQueued}getMoveAxes(){let e=this.virtualMoveX,t=this.virtualMoveY,i=this.virtualAltY;return this.keys.has("KeyD")&&(e+=1),this.keys.has("KeyA")&&(e-=1),this.keys.has("KeyW")&&(t+=1),this.keys.has("KeyS")&&(t-=1),this.keys.has("Space")&&(i+=1),(this.keys.has("ControlLeft")||this.keys.has("ControlRight")||this.keys.has("KeyC"))&&(i-=1),{x:Math.max(-1,Math.min(1,e)),forward:Math.max(-1,Math.min(1,t)),vertical:Math.max(-1,Math.min(1,i))}}consumeMouseDelta(){const e=this.mouseDeltaX,t=this.mouseDeltaY;return this.mouseDeltaX=0,this.mouseDeltaY=0,{x:e,y:t}}endFrame(){this.justPressedKeys.clear(),this.justPressedButtons.clear(),this.virtualDashQueued=!1,this.virtualSalvoQueued=!1,this.virtualBlinkQueued=!1,this.virtualDeckSwapQueued=!1,this.virtualClashTapQueued=!1}handleKeyDown=e=>{if(e.code==="Escape"&&this.isPlayActive&&!this.isPointerLocked){this.exitPointerLock();return}(e.code==="Space"||e.code==="Tab")&&this.isPlayActive&&e.preventDefault(),this.keys.has(e.code)||this.justPressedKeys.add(e.code),this.keys.add(e.code)};handleKeyUp=e=>{this.keys.delete(e.code)};handleMouseDown=e=>{!this.isPlayActive||this.isTouchMode||e.target?.closest(".touch-ui, .hud-top-actions, .menu-overlay")||(this.mouseButtons.has(e.button)||this.justPressedButtons.add(e.button),this.mouseButtons.add(e.button))};handleMouseUp=e=>{this.mouseButtons.delete(e.button)};handleMouseMove=e=>{if(!(!this.isPlayActive||this.isTouchMode))if(this.isPointerLocked){const t=Math.max(-180,Math.min(180,e.movementX)),i=Math.max(-180,Math.min(180,e.movementY));this.mouseDeltaX+=t*this.sensitivity,this.mouseDeltaY+=i*this.sensitivity}else{if(this.lastClientX!==null&&this.lastClientY!==null){const t=Math.max(-120,Math.min(120,e.clientX-this.lastClientX)),i=Math.max(-120,Math.min(120,e.clientY-this.lastClientY));this.mouseDeltaX+=t*this.sensitivity*1.35,this.mouseDeltaY+=i*this.sensitivity*1.35}this.lastClientX=e.clientX,this.lastClientY=e.clientY}};handleWheel=e=>{if(!this.isPlayActive||this.isTouchMode||Math.abs(e.deltaY)<4)return;const t=performance.now();t-this.lastWheelSwapMs<180||(this.lastWheelSwapMs=t,this.virtualDeckSwapQueued=!0)};handleContextMenu=e=>{this.isPlayActive&&e.preventDefault()};handleBlur=()=>{this.keys.clear(),this.mouseButtons.clear(),this.justPressedKeys.clear(),this.justPressedButtons.clear(),this.resetVirtualInputs(),this.lastClientX=null,this.lastClientY=null};handlePointerLockChange=()=>{this.isPointerLocked=document.pointerLockElement===this.canvas,this.isPointerLocked?(this.lockFallbackTimer!==null&&(window.clearTimeout(this.lockFallbackTimer),this.lockFallbackTimer=null),this.isPlayActive=!0):this.isTouchMode||(this.isPlayActive=!1,this.keys.clear(),this.mouseButtons.clear()),this.onActiveChange?.(this.isPlayActive)};handlePointerLockError=()=>{this.activateFallbackPlay()};dispose(){window.removeEventListener("keydown",this.handleKeyDown),window.removeEventListener("keyup",this.handleKeyUp),window.removeEventListener("mousedown",this.handleMouseDown),window.removeEventListener("mouseup",this.handleMouseUp),window.removeEventListener("mousemove",this.handleMouseMove),window.removeEventListener("contextmenu",this.handleContextMenu),window.removeEventListener("blur",this.handleBlur),document.removeEventListener("pointerlockchange",this.handlePointerLockChange),document.removeEventListener("pointerlockerror",this.handlePointerLockError)}}class W0{ctx=null;masterGain=null;noiseBuffer=null;windGain=null;windFilter=null;muted=!1;deflectPitchIndex=0;lastDeflectTime=0;lastBoltTime=0;chimeScale=[1,1.125,1.25,1.5,1.667,2,2.25];unlock(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.muted?0:.45,this.masterGain.connect(this.ctx.destination),this.noiseBuffer=this.createNoiseBuffer(this.ctx,2),this.setupWindLoop()}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}setMuted(e){this.muted=e,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(e?0:.45,this.ctx.currentTime,.04)}isMuted(){return this.muted}createNoiseBuffer(e,t){const i=Math.floor(e.sampleRate*t),n=e.createBuffer(1,i,e.sampleRate),s=n.getChannelData(0);let a=0,r=0,l=0;for(let c=0;c<i;c++){const h=Math.random()*2-1;a=.997*a+h*.029,r=.985*r+h*.032,l=.95*l+h*.048,s[c]=Math.max(-1,Math.min(1,(a+r+l+h*.18)*1.4))}return n}setupWindLoop(){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer,e.loop=!0;const t=this.ctx.createBiquadFilter();t.type="bandpass",t.frequency.value=340,t.Q.value=1.6;const i=this.ctx.createGain();i.gain.value=0,e.connect(t),t.connect(i),i.connect(this.masterGain),e.start(),this.windFilter=t,this.windGain=i}updateWind(e){if(!this.ctx||!this.windGain||!this.windFilter)return;const t=this.ctx.currentTime,i=Math.max(0,Math.min(1,(e-12)/75));this.windGain.gain.setTargetAtTime(i*.22,t,.08),this.windFilter.frequency.setTargetAtTime(240+i*1450,t,.08)}playSonicDash(){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(210,e),t.frequency.exponentialRampToValueAtTime(38,e+.22),i.gain.setValueAtTime(.65,e),i.gain.exponentialRampToValueAtTime(.001,e+.24),t.connect(i),i.connect(this.masterGain),t.start(e),t.stop(e+.25);const n=this.ctx.createBufferSource();n.buffer=this.noiseBuffer;const s=this.ctx.createBiquadFilter();s.type="highpass",s.frequency.setValueAtTime(1800,e),s.frequency.exponentialRampToValueAtTime(260,e+.26);const a=this.ctx.createGain();a.gain.setValueAtTime(.45,e),a.gain.exponentialRampToValueAtTime(.001,e+.28),n.connect(s),s.connect(a),a.connect(this.masterGain),n.start(e),n.stop(e+.3)}playMagicBolt(e=!1){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime;if(t-this.lastBoltTime<.045)return;this.lastBoltTime=t;const i=this.ctx.createOscillator(),n=this.ctx.createOscillator(),s=this.ctx.createGain(),a=e?620+Math.random()*140:880+Math.random()*180;i.type="sawtooth",i.frequency.setValueAtTime(a,t),i.frequency.exponentialRampToValueAtTime(a*.24,t+.14),n.type="sine",n.frequency.setValueAtTime(a*1.5,t),n.frequency.exponentialRampToValueAtTime(a*.4,t+.12);const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(e?1400:2200,t),r.Q.value=1.4,s.gain.setValueAtTime(e?.15:.2,t),s.gain.exponentialRampToValueAtTime(.001,t+.15),i.connect(r),n.connect(r),r.connect(s),s.connect(this.masterGain),i.start(t),n.start(t),i.stop(t+.16),n.stop(t+.16)}playHexDeflect(e=!1){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime;t-this.lastDeflectTime>.7?this.deflectPitchIndex=0:this.deflectPitchIndex=(this.deflectPitchIndex+1)%this.chimeScale.length,this.lastDeflectTime=t;const i=this.chimeScale[this.deflectPitchIndex],n=(e?780:620)*i,s=this.ctx.createOscillator(),a=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="sine",s.frequency.setValueAtTime(n,t),s.frequency.exponentialRampToValueAtTime(n*1.18,t+.06),a.type="triangle",a.frequency.setValueAtTime(n*2.01,t),a.frequency.exponentialRampToValueAtTime(n*1.45,t+.18),r.gain.setValueAtTime(e?.34:.24,t),r.gain.exponentialRampToValueAtTime(.001,t+(e?.28:.2)),s.connect(r),a.connect(r),r.connect(this.masterGain),s.start(t),a.start(t),s.stop(t+.3),a.stop(t+.3)}playShieldBreak(){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const e=this.ctx.currentTime,t=this.ctx.createBufferSource();t.buffer=this.noiseBuffer;const i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(3400,e),i.frequency.exponentialRampToValueAtTime(700,e+.35),i.Q.value=2;const n=this.ctx.createGain();n.gain.setValueAtTime(.55,e),n.gain.exponentialRampToValueAtTime(.001,e+.38),t.connect(i),i.connect(n),n.connect(this.masterGain),t.start(e),t.stop(e+.4);for(let s=0;s<3;s++){const a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="triangle";const l=1600+s*520;a.frequency.setValueAtTime(l,e+s*.02),a.frequency.exponentialRampToValueAtTime(240+s*80,e+.32),r.gain.setValueAtTime(.16,e+s*.02),r.gain.exponentialRampToValueAtTime(.001,e+.34),a.connect(r),r.connect(this.masterGain),a.start(e+s*.02),a.stop(e+.36)}}playBeamCharge(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(160,e),t.frequency.exponentialRampToValueAtTime(680,e+.85),i.type="sawtooth",i.frequency.setValueAtTime(240,e),i.frequency.exponentialRampToValueAtTime(1020,e+.85);const s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.setValueAtTime(400,e),s.frequency.exponentialRampToValueAtTime(3200,e+.85),n.gain.setValueAtTime(.02,e),n.gain.linearRampToValueAtTime(.24,e+.78),n.gain.exponentialRampToValueAtTime(.001,e+.92),t.connect(s),i.connect(s),s.connect(n),n.connect(this.masterGain),t.start(e),i.start(e),t.stop(e+.94),i.stop(e+.94)}playBeamFire(e=!1){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const t=this.ctx.currentTime,i=e?.95:.55,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(e?150:190,t),n.frequency.exponentialRampToValueAtTime(28,t+i),s.gain.setValueAtTime(e?.8:.55,t),s.gain.exponentialRampToValueAtTime(.001,t+i),n.connect(s),s.connect(this.masterGain),n.start(t),n.stop(t+i+.02);const a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="sawtooth",a.frequency.setValueAtTime(e?220:320,t),a.frequency.exponentialRampToValueAtTime(75,t+i);const l=this.ctx.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(2600,t),l.frequency.exponentialRampToValueAtTime(360,t+i),r.gain.setValueAtTime(e?.34:.22,t),r.gain.exponentialRampToValueAtTime(.001,t+i),a.connect(l),l.connect(r),r.connect(this.masterGain),a.start(t),a.stop(t+i+.02);const c=this.ctx.createBufferSource();c.buffer=this.noiseBuffer;const h=this.ctx.createGain();h.gain.setValueAtTime(e?.5:.3,t),h.gain.exponentialRampToValueAtTime(.001,t+i),c.connect(l),l.connect(h),h.connect(this.masterGain),c.start(t),c.stop(t+i+.02)}playExplosion(e=1){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const t=this.ctx.currentTime,i=Math.min(1.6,.55+e*.45),n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(115+e*18,t),n.frequency.exponentialRampToValueAtTime(22,t+i*.85),s.gain.setValueAtTime(Math.min(.95,.45+e*.25),t),s.gain.exponentialRampToValueAtTime(.001,t+i),n.connect(s),s.connect(this.masterGain),n.start(t),n.stop(t+i+.02);const a=this.ctx.createBufferSource();a.buffer=this.noiseBuffer;const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(1500+e*500,t),r.frequency.exponentialRampToValueAtTime(120,t+i);const l=this.ctx.createGain();l.gain.setValueAtTime(Math.min(.75,.35+e*.2),t),l.gain.exponentialRampToValueAtTime(.001,t+i),a.connect(r),r.connect(l),l.connect(this.masterGain),a.start(t),a.stop(t+i+.02)}playImpactFrameSnap(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="square",t.frequency.setValueAtTime(92,e),t.frequency.exponentialRampToValueAtTime(26,e+.16),i.gain.setValueAtTime(.55,e),i.gain.exponentialRampToValueAtTime(.001,e+.18),t.connect(i),i.connect(this.masterGain),t.start(e),t.stop(e+.2)}playPerfectDodge(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(165,e),t.frequency.exponentialRampToValueAtTime(34,e+.34),i.gain.setValueAtTime(.55,e),i.gain.exponentialRampToValueAtTime(.001,e+.38),t.connect(i),i.connect(this.masterGain),t.start(e),t.stop(e+.4),[980,1480,1975].forEach((s,a)=>{if(!this.ctx||!this.masterGain)return;const r=this.ctx.createOscillator(),l=this.ctx.createGain();r.type=a===2?"sine":"triangle",r.frequency.setValueAtTime(s,e+a*.032),r.frequency.exponentialRampToValueAtTime(s*1.12,e+.38),l.gain.setValueAtTime(.001,e+a*.032),l.gain.linearRampToValueAtTime(.24-a*.04,e+a*.032+.015),l.gain.exponentialRampToValueAtTime(.001,e+.44),r.connect(l),l.connect(this.masterGain),r.start(e+a*.032),r.stop(e+.46)})}playWallKick(){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(145,e),t.frequency.exponentialRampToValueAtTime(42,e+.16),i.gain.setValueAtTime(.7,e),i.gain.exponentialRampToValueAtTime(.001,e+.18),t.connect(i),i.connect(this.masterGain),t.start(e),t.stop(e+.2);const n=this.ctx.createBufferSource();n.buffer=this.noiseBuffer;const s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(1400,e),s.frequency.exponentialRampToValueAtTime(420,e+.18),s.Q.value=1.2;const a=this.ctx.createGain();a.gain.setValueAtTime(.5,e),a.gain.exponentialRampToValueAtTime(.001,e+.2),n.connect(s),s.connect(a),a.connect(this.masterGain),n.start(e),n.stop(e+.22)}playBeamClashPulse(e){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const t=this.ctx.currentTime,i=210+Math.max(0,Math.min(1,e))*340,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sawtooth",n.frequency.setValueAtTime(i,t),n.frequency.exponentialRampToValueAtTime(i*1.32,t+.11);const a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.value=1900,s.gain.setValueAtTime(.24,t),s.gain.exponentialRampToValueAtTime(.001,t+.14),n.connect(a),a.connect(s),s.connect(this.masterGain),n.start(t),n.stop(t+.15)}playBeamClashFinish(e){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime;this.playExplosion(1.9);const i=this.ctx.createOscillator(),n=this.ctx.createGain();i.type=e?"triangle":"sawtooth",i.frequency.setValueAtTime(e?520:180,t),i.frequency.exponentialRampToValueAtTime(e?1240:38,t+.36),n.gain.setValueAtTime(.36,t),n.gain.exponentialRampToValueAtTime(.001,t+.42),i.connect(n),n.connect(this.masterGain),i.start(t),i.stop(t+.44)}playSalvoSummon(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime;[660,880,1100,1320,1760].forEach((i,n)=>{if(!this.ctx||!this.masterGain)return;const s=this.ctx.createOscillator(),a=this.ctx.createGain();s.type=n%2===0?"triangle":"sine";const r=e+n*.028;s.frequency.setValueAtTime(i,r),s.frequency.exponentialRampToValueAtTime(i*1.18,r+.22),a.gain.setValueAtTime(.001,r),a.gain.linearRampToValueAtTime(.16,r+.012),a.gain.exponentialRampToValueAtTime(.001,r+.28),s.connect(a),a.connect(this.masterGain),s.start(r),s.stop(r+.3)})}playCageLock(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime;for(let t=0;t<3;t++){const i=this.ctx.createOscillator(),n=this.ctx.createGain();i.type="sawtooth";const s=e+t*.09;i.frequency.setValueAtTime(420+t*190,s),i.frequency.exponentialRampToValueAtTime(860+t*240,s+.16);const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.value=1500,a.Q.value=2,n.gain.setValueAtTime(.18,s),n.gain.exponentialRampToValueAtTime(.001,s+.22),i.connect(a),a.connect(n),n.connect(this.masterGain),i.start(s),i.stop(s+.24)}}playSkyfallSummon(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(115,e),t.frequency.exponentialRampToValueAtTime(42,e+.85);const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(680,e),n.frequency.exponentialRampToValueAtTime(180,e+.85),i.gain.setValueAtTime(.45,e),i.gain.exponentialRampToValueAtTime(.001,e+.9),t.connect(n),n.connect(i),i.connect(this.masterGain),t.start(e),t.stop(e+.92);const s=this.ctx.createOscillator(),a=this.ctx.createGain();s.type="sine",s.frequency.setValueAtTime(740,e),s.frequency.exponentialRampToValueAtTime(520,e+.78),a.gain.setValueAtTime(.18,e),a.gain.exponentialRampToValueAtTime(.001,e+.82),s.connect(a),a.connect(this.masterGain),s.start(e),s.stop(e+.84)}playArcaneBlink(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(240,e),t.frequency.exponentialRampToValueAtTime(58,e+.14),i.gain.setValueAtTime(.42,e),i.gain.exponentialRampToValueAtTime(.001,e+.16),t.connect(i),i.connect(this.masterGain),t.start(e),t.stop(e+.18);const n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(620,e),n.frequency.exponentialRampToValueAtTime(2150,e+.085),n.frequency.exponentialRampToValueAtTime(980,e+.22),s.gain.setValueAtTime(.22,e),s.gain.exponentialRampToValueAtTime(.001,e+.24),n.connect(s),s.connect(this.masterGain),n.start(e),n.stop(e+.26)}playGrimoireSwap(e){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime;if(this.noiseBuffer){const n=this.ctx.createBufferSource();n.buffer=this.noiseBuffer;const s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(e?1600:1200,t),s.frequency.exponentialRampToValueAtTime(e?2800:3400,t+.14),s.Q.value=2.2;const a=this.ctx.createGain();a.gain.setValueAtTime(.001,t),a.gain.linearRampToValueAtTime(.18,t+.025),a.gain.exponentialRampToValueAtTime(.001,t+.16),n.connect(s),s.connect(a),a.connect(this.masterGain),n.start(t),n.stop(t+.18)}(e?[587.3,739.9,1174.6]:[523.25,783.99,1318.5]).forEach((n,s)=>{if(!this.ctx||!this.masterGain)return;const a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type=s===0?"triangle":"sine";const l=t+s*.032;a.frequency.setValueAtTime(n,l),a.frequency.exponentialRampToValueAtTime(n*1.03,l+.24),r.gain.setValueAtTime(.001,l),r.gain.linearRampToValueAtTime(.14-s*.02,l+.014),r.gain.exponentialRampToValueAtTime(.001,l+.28),a.connect(r),r.connect(this.masterGain),a.start(l),a.stop(l+.3)})}playDismantleCharge(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(340,e),t.frequency.exponentialRampToValueAtTime(1480,e+.44);const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(1200,e),n.frequency.exponentialRampToValueAtTime(3600,e+.44),n.Q.value=5.5,i.gain.setValueAtTime(.001,e),i.gain.linearRampToValueAtTime(.16,e+.08),i.gain.exponentialRampToValueAtTime(.001,e+.48),t.connect(n),n.connect(i),i.connect(this.masterGain),t.start(e),t.stop(e+.5)}playDismantleRelease(e){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime;if(this.noiseBuffer){const r=this.ctx.createBufferSource();r.buffer=this.noiseBuffer;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(5200,t),l.frequency.exponentialRampToValueAtTime(1100,t+.22),l.Q.value=1.6;const c=this.ctx.createGain();c.gain.setValueAtTime(.52,t),c.gain.exponentialRampToValueAtTime(.001,t+.26),r.connect(l),l.connect(c),c.connect(this.masterGain),r.start(t),r.stop(t+.28)}const i=this.ctx.createOscillator(),n=this.ctx.createGain();i.type="triangle",i.frequency.setValueAtTime(2480,t),i.frequency.exponentialRampToValueAtTime(1320,t+.34),n.gain.setValueAtTime(.24,t),n.gain.exponentialRampToValueAtTime(.001,t+.36),i.connect(n),n.connect(this.masterGain),i.start(t),i.stop(t+.38);const s=this.ctx.createOscillator(),a=this.ctx.createGain();if(s.type="sine",s.frequency.setValueAtTime(145,t+.04),s.frequency.exponentialRampToValueAtTime(28,t+.52),a.gain.setValueAtTime(.001,t),a.gain.linearRampToValueAtTime(.62,t+.055),a.gain.exponentialRampToValueAtTime(.001,t+.56),s.connect(a),a.connect(this.masterGain),s.start(t),s.stop(t+.58),e>0&&this.noiseBuffer){const r=this.ctx.createBufferSource();r.buffer=this.noiseBuffer;const l=this.ctx.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(420,t+.14),l.frequency.exponentialRampToValueAtTime(95,t+.78);const c=this.ctx.createGain();c.gain.setValueAtTime(.001,t+.12),c.gain.linearRampToValueAtTime(.32,t+.22),c.gain.exponentialRampToValueAtTime(.001,t+.82),r.connect(l),l.connect(c),c.connect(this.masterGain),r.start(t+.12),r.stop(t+.85)}}playBuildingCollapse(e=.75){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const t=this.ctx.currentTime,i=this.ctx.createBufferSource();i.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(290,t),n.frequency.exponentialRampToValueAtTime(68,t+.55);const s=this.ctx.createGain();s.gain.setValueAtTime(.38*e,t),s.gain.exponentialRampToValueAtTime(.001,t+.6),i.connect(n),n.connect(s),s.connect(this.masterGain),i.start(t),i.stop(t+.62)}}class X0{renderer;sceneRT;bloomRT1;bloomRT2;quadScene;quadCamera;quadMesh;brightPassMat;blurPassMat;compositeMat;impactStyle="none";impactTimer=0;impactDuration=.16;impactCenter=new Re(.5,.5);impactSeed=0;chromaStrength=0;flashStrength=0;speedLinesStrength=0;impactDustStrength=0;spaceWarpTimer=0;spaceWarpDur=.36;slashAngle=0;elapsedTime=0;bloomScale;constructor(e,t,i,n=!1){this.renderer=e,this.bloomScale=n?.32:.42;const a=e.capabilities.isWebGL2&&(e.extensions.has("EXT_color_buffer_float")||e.extensions.has("EXT_color_buffer_half_float"))?Vn:ui,r={minFilter:Ot,magFilter:Ot,format:Xt,type:a,depthBuffer:!0},l={minFilter:Ot,magFilter:Ot,format:Xt,type:a,depthBuffer:!1};this.sceneRT=new ci(t,i,r);const c=Math.max(2,Math.floor(t*this.bloomScale)),h=Math.max(2,Math.floor(i*this.bloomScale));this.bloomRT1=new ci(c,h,l),this.bloomRT2=new ci(c,h,l),this.quadScene=new Nc,this.quadCamera=new Sr(-1,1,1,-1,0,1);const u=`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `;this.brightPassMat=new $e({uniforms:{tDiffuse:{value:null},uThreshold:{value:.72}},vertexShader:u,fragmentShader:`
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
      `,depthTest:!1,depthWrite:!1}),this.blurPassMat=new $e({uniforms:{tDiffuse:{value:null},uDirection:{value:new Re(1/c,0)}},vertexShader:u,fragmentShader:`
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
      `,depthTest:!1,depthWrite:!1}),this.compositeMat=new $e({uniforms:{tScene:{value:null},tBloom:{value:null},uResolution:{value:new Re(t,i)},uTime:{value:0},uBloomStrength:{value:.78},uChroma:{value:0},uFlash:{value:0},uSpeedLines:{value:0},uImpactDust:{value:0},uSpaceWarp:{value:0},uSlashAngle:{value:0},uImpactMode:{value:0},uImpactFade:{value:1},uImpactCenter:{value:new Re(.5,.5)},uImpactSeed:{value:0}},vertexShader:u,fragmentShader:`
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

          vec2 dir = normalize(uv - 0.5 + 1e-5);
          float ca = (uChroma + uSpaceWarp * 0.95) * distCenter * 0.018;
          vec3 col;
          col.r = texture2D(tScene, uv + dir * ca).r;
          col.g = texture2D(tScene, uv).g;
          col.b = texture2D(tScene, uv - dir * ca).b;

          vec3 bloom = texture2D(tBloom, uv).rgb;
          col += bloom * uBloomStrength;
          if (warpRingVis > 0.005) {
            col = mix(col, vec3(0.88, 0.96, 1.0), clamp(warpRingVis * 0.42, 0.0, 0.42));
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
      `,depthTest:!1,depthWrite:!1});const d=new Et(2,2);this.quadMesh=new le(d,this.compositeMat),this.quadScene.add(this.quadMesh)}triggerImpactFrame(e,t=.17,i,n){if(this.impactStyle=e,this.impactDuration=Math.max(.11,t),this.impactTimer=this.impactDuration,this.impactSeed=Math.random()*100,i&&n){const s=i.clone().project(n);this.impactCenter.set(X.clamp(s.x*.5+.5,.12,.88),X.clamp(s.y*.5+.5,.12,.88))}else this.impactCenter.set(.5,.5);this.chromaStrength=Math.max(this.chromaStrength,1.35)}triggerDismantleImpact(e=0,t=.24){this.impactStyle="dismantle",this.impactDuration=Math.max(.18,t),this.impactTimer=this.impactDuration,this.impactSeed=Math.random()*100,this.impactCenter.set(.5,.5),this.slashAngle=e,this.spaceWarpTimer=this.spaceWarpDur+this.impactDuration*.82,this.chromaStrength=Math.max(this.chromaStrength,1.85)}addChromaPunch(e){this.chromaStrength=Math.min(2,Math.max(this.chromaStrength,e))}addFlash(e){this.flashStrength=Math.min(1,Math.max(this.flashStrength,e))}setSpeedLines(e){this.speedLinesStrength=X.clamp(e,0,1)}addImpactDust(e){this.impactDustStrength=Math.min(1,Math.max(this.impactDustStrength,e))}update(e){this.elapsedTime+=e,this.chromaStrength=Math.max(0,this.chromaStrength-e*5.2),this.flashStrength=Math.max(0,this.flashStrength-e*6.5),this.impactDustStrength=Math.max(0,this.impactDustStrength-e*1.75),this.spaceWarpTimer>0&&(this.spaceWarpTimer=Math.max(0,this.spaceWarpTimer-e)),this.impactTimer>0&&(this.impactTimer=Math.max(0,this.impactTimer-e),this.impactTimer<=0&&(this.impactStyle="none"))}setQuality(e,t,i){e==="high"?(this.bloomScale=.44,this.compositeMat.uniforms.uBloomStrength.value=.8):e==="balanced"?(this.bloomScale=.3,this.compositeMat.uniforms.uBloomStrength.value=.72):(this.bloomScale=.2,this.compositeMat.uniforms.uBloomStrength.value=.56),this.resize(t,i)}resize(e,t){this.sceneRT.setSize(e,t);const i=Math.max(2,Math.floor(e*this.bloomScale)),n=Math.max(2,Math.floor(t*this.bloomScale));this.bloomRT1.setSize(i,n),this.bloomRT2.setSize(i,n),this.compositeMat.uniforms.uResolution.value.set(e,t)}render(e,t){this.renderer.setRenderTarget(this.sceneRT),this.renderer.clear(),this.renderer.render(e,t),this.quadMesh.material=this.brightPassMat,this.brightPassMat.uniforms.tDiffuse.value=this.sceneRT.texture,this.renderer.setRenderTarget(this.bloomRT1),this.renderer.render(this.quadScene,this.quadCamera);const i=this.bloomRT1.width,n=this.bloomRT1.height;this.quadMesh.material=this.blurPassMat,this.blurPassMat.uniforms.tDiffuse.value=this.bloomRT1.texture,this.blurPassMat.uniforms.uDirection.value.set(1.6/i,0),this.renderer.setRenderTarget(this.bloomRT2),this.renderer.render(this.quadScene,this.quadCamera),this.blurPassMat.uniforms.tDiffuse.value=this.bloomRT2.texture,this.blurPassMat.uniforms.uDirection.value.set(0,1.6/n),this.renderer.setRenderTarget(this.bloomRT1),this.renderer.render(this.quadScene,this.quadCamera),this.quadMesh.material=this.compositeMat;const s=this.compositeMat.uniforms;s.tScene.value=this.sceneRT.texture,s.tBloom.value=this.bloomRT1.texture,s.uTime.value=this.elapsedTime,s.uChroma.value=this.chromaStrength,s.uFlash.value=this.flashStrength,s.uSpeedLines.value=this.speedLinesStrength,s.uImpactDust.value=this.impactDustStrength;const a=this.impactTimer<=0&&this.spaceWarpTimer>0?X.clamp(this.spaceWarpTimer/this.spaceWarpDur,0,1):0;s.uSpaceWarp.value=a,s.uSlashAngle.value=this.slashAngle,s.uImpactCenter.value.copy(this.impactCenter);let r=0,l=1,c=this.impactSeed;if(this.impactTimer>0&&this.impactStyle!=="none"){const h=1-this.impactTimer/Math.max(.001,this.impactDuration);this.impactStyle==="dismantle"?h<.25?r=11:h<.43?(r=12,c+=4.2):h<.79?(r=13,c+=h>.62?12.1:7.4):(r=14,l=1-(h-.79)/.21):this.impactStyle==="halftone"?h<.25?r=1:h<.44?(r=2,c+=3.7):h<.78?(r=3,c+=h>.62?11.4:7.1):(r=4,l=1-(h-.78)/.22):h<.34?r=1:h<.76?(r=3,c+=6.3):(r=4,l=1-(h-.76)/.24)}s.uImpactMode.value=r,s.uImpactFade.value=X.clamp(l,0,1),s.uImpactSeed.value=c,this.renderer.setRenderTarget(null),this.renderer.render(this.quadScene,this.quadCamera)}dispose(){this.sceneRT.dispose(),this.bloomRT1.dispose(),this.bloomRT2.dispose(),this.brightPassMat.dispose(),this.blurPassMat.dispose(),this.compositeMat.dispose()}}class q0{arenaHalfSize=560;maxAltitude=320;obstacles=[];skyMesh;skyMat;hemiLight;sunLight;fog;floorMat;ambientGeo;ambientMat;maxAmbientParticles=320;tmpInvMat=new qe;tmpLocalPos=new S;tmpLocalClosest=new S;tmpLocalDiff=new S;tmpWorldDiff=new S;tmpInvQuat=new Tt;tmpRayOriginLocal=new S;tmpRayDirLocal=new S;tmpRayNormLocal=new S;meshRaycaster=new sd;tmpNormMat=new Oe;constructor(e,t=!1){this.hemiLight=new Ju(13624575,6778749,.96),e.add(this.hemiLight),this.sunLight=new id(16775148,1.65),this.sunLight.position.set(240,410,185),this.sunLight.castShadow=!0;const i=t?1024:2048;this.sunLight.shadow.mapSize.set(i,i),this.sunLight.shadow.camera.near=25,this.sunLight.shadow.camera.far=1280;const n=440;this.sunLight.shadow.camera.left=-n,this.sunLight.shadow.camera.right=n,this.sunLight.shadow.camera.top=n,this.sunLight.shadow.camera.bottom=-n,this.sunLight.shadow.bias=-5e-4,e.add(this.sunLight),this.fog=new gr(10139092,52e-5),e.fog=this.fog,this.skyMat=new $e({side:Ut,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uSeaCol:{value:new _e(.22,.36,.54)},uHorizonCol:{value:new _e(.72,.83,.95)},uMidSky:{value:new _e(.29,.49,.77)},uZenithCol:{value:new _e(.17,.35,.65)},uCloudShade:{value:new _e(.72,.8,.9)},uCloudLit:{value:new _e(.99,.99,1)},uSunDir:{value:new S(.48,.76,.38).normalize()},uSunCol:{value:new _e(1,.96,.86)},uSunStrength:{value:.32},uEclipse:{value:0}},vertexShader:`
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
      `}),this.skyMesh=new le(new ai(2250,32,20),this.skyMat),e.add(this.skyMesh);const s=this.createGridTexture(),a=new Et(this.arenaHalfSize*2,this.arenaHalfSize*2);this.floorMat=new si({map:s,roughness:.88,metalness:.04,color:14604754});const r=new le(a,this.floorMat);r.rotation.x=-Math.PI/2,r.receiveShadow=!0,e.add(r),this.buildMonoliths(e);const l=this.maxAmbientParticles,c=new Float32Array(l*3),h=new Float32Array(l*3);for(let d=0;d<l;d++)c[d*3+0]=(Math.random()-.5)*760,c[d*3+1]=Math.random()*210,c[d*3+2]=(Math.random()-.5)*760,h[d*3+0]=Math.random(),h[d*3+1]=.6+Math.random()*1.25,h[d*3+2]=Math.random()*Math.PI*2;this.ambientGeo=new dt,this.ambientGeo.setAttribute("position",new Ct(c,3)),this.ambientGeo.setAttribute("aSeed",new Ct(h,3)),this.ambientMat=new $e({transparent:!0,depthWrite:!1,blending:Je,uniforms:{uTime:{value:0},uColorA:{value:new _e(16777215)},uColorB:{value:new _e(16773576)},uRiseSpeed:{value:1.4},uDriftAmp:{value:3.4},uShape:{value:0},uAlpha:{value:.48}},vertexShader:`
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
      `});const u=new $u(this.ambientGeo,this.ambientMat);u.frustumCulled=!1,e.add(u)}setQualityScale(e){const t=Math.max(80,Math.round(this.maxAmbientParticles*X.clamp(e,.35,1)));this.ambientGeo.setDrawRange(0,t)}setTheme(e){const t=this.skyMat.uniforms;e==="sunset"?(t.uSeaCol.value.setRGB(.28,.16,.24),t.uHorizonCol.value.setRGB(1,.56,.28),t.uMidSky.value.setRGB(.72,.28,.38),t.uZenithCol.value.setRGB(.16,.14,.34),t.uCloudShade.value.setRGB(.46,.24,.34),t.uCloudLit.value.setRGB(1,.78,.46),t.uSunDir.value.set(.68,.24,-.68).normalize(),t.uSunCol.value.setRGB(1,.78,.42),t.uSunStrength.value=.85,t.uEclipse.value=0,this.hemiLight.color.setHex(16758914),this.hemiLight.groundColor.setHex(4864070),this.hemiLight.intensity=.94,this.sunLight.color.setHex(16752726),this.sunLight.intensity=1.9,this.sunLight.position.set(340,155,-310),this.fog.color.setHex(12085340),this.fog.density=62e-5,this.floorMat.color.setHex(13216672),this.ambientMat&&(this.ambientMat.uniforms.uColorA.value.setHex(16747563),this.ambientMat.uniforms.uColorB.value.setHex(16769140),this.ambientMat.uniforms.uRiseSpeed.value=6.2,this.ambientMat.uniforms.uDriftAmp.value=4,this.ambientMat.uniforms.uShape.value=0,this.ambientMat.uniforms.uAlpha.value=.82)):e==="eclipse"?(t.uSeaCol.value.setRGB(.05,.06,.14),t.uHorizonCol.value.setRGB(.16,.12,.3),t.uMidSky.value.setRGB(.07,.07,.2),t.uZenithCol.value.setRGB(.02,.02,.09),t.uCloudShade.value.setRGB(.08,.07,.18),t.uCloudLit.value.setRGB(.28,.22,.46),t.uSunDir.value.set(.08,.42,-.9).normalize(),t.uSunCol.value.setRGB(.88,.65,1),t.uSunStrength.value=.45,t.uEclipse.value=1,this.hemiLight.color.setHex(7239864),this.hemiLight.groundColor.setHex(1777196),this.hemiLight.intensity=.76,this.sunLight.color.setHex(12568831),this.sunLight.intensity=1.15,this.sunLight.position.set(110,290,-340),this.fog.color.setHex(1775668),this.fog.density=72e-5,this.floorMat.color.setHex(7304328),this.ambientMat&&(this.ambientMat.uniforms.uColorA.value.setHex(10313471),this.ambientMat.uniforms.uColorB.value.setHex(6746367),this.ambientMat.uniforms.uRiseSpeed.value=2.8,this.ambientMat.uniforms.uDriftAmp.value=4.6,this.ambientMat.uniforms.uShape.value=1,this.ambientMat.uniforms.uAlpha.value=.88)):(t.uSeaCol.value.setRGB(.22,.36,.54),t.uHorizonCol.value.setRGB(.72,.83,.95),t.uMidSky.value.setRGB(.29,.49,.77),t.uZenithCol.value.setRGB(.17,.35,.65),t.uCloudShade.value.setRGB(.72,.8,.9),t.uCloudLit.value.setRGB(.99,.99,1),t.uSunDir.value.set(.48,.76,.38).normalize(),t.uSunCol.value.setRGB(1,.96,.86),t.uSunStrength.value=.32,t.uEclipse.value=0,this.hemiLight.color.setHex(13624575),this.hemiLight.groundColor.setHex(6778749),this.hemiLight.intensity=.96,this.sunLight.color.setHex(16775148),this.sunLight.intensity=1.65,this.sunLight.position.set(240,410,185),this.fog.color.setHex(10139092),this.fog.density=52e-5,this.floorMat.color.setHex(14604754),this.ambientMat&&(this.ambientMat.uniforms.uColorA.value.setHex(16777215),this.ambientMat.uniforms.uColorB.value.setHex(16773576),this.ambientMat.uniforms.uRiseSpeed.value=1.4,this.ambientMat.uniforms.uDriftAmp.value=3.4,this.ambientMat.uniforms.uShape.value=0,this.ambientMat.uniforms.uAlpha.value=.48))}createGridTexture(){const t=document.createElement("canvas");t.width=512,t.height=512;const i=t.getContext("2d");i.fillStyle="#d8d3cb",i.fillRect(0,0,512,512),i.fillStyle="rgba(0,0,0,0.018)";for(let a=0;a<600;a++)i.fillRect(Math.random()*512,Math.random()*512,2,2);i.strokeStyle="rgba(70, 76, 88, 0.22)",i.lineWidth=2;const n=512/4;for(let a=0;a<=4;a++){const r=a*n;i.beginPath(),i.moveTo(r,0),i.lineTo(r,512),i.stroke(),i.beginPath(),i.moveTo(0,r),i.lineTo(512,r),i.stroke()}i.strokeStyle="rgba(55, 62, 74, 0.34)",i.lineWidth=4,i.strokeRect(0,0,512,512);const s=new yr(t);return s.wrapS=hs,s.wrapT=hs,s.repeat.set(136,136),s.anisotropy=8,s}buildMonoliths(e){const t=new si({color:4541529,roughness:.78,metalness:.08,side:Ke}),i=new si({color:3357254,roughness:.84,metalness:.06,side:Ke}),n=new si({color:5660526,roughness:.74,metalness:.09,side:Ke}),s=(d,p,g,v,m,f,y=t,M=0,x=0)=>{const A=new _t(v,m,f);A.computeBoundingBox();const w=new le(A,y);w.position.set(d,p+m*.5,g),M!==0&&(w.rotation.z=M),x!==0&&(w.rotation.y=x),w.castShadow=!0,w.receiveShadow=!0,w.updateMatrixWorld(!0),e.add(w);const C=new di().setFromObject(w),R=new S,b=new S;C.getCenter(R),C.getSize(b);const _=Math.abs(M)>.001||Math.abs(x)>.001;return this.obstacles.push({box:C,center:R,size:b,mesh:w,isRotated:_}),w};s(0,0,-172,56,118,44,t),s(-42,74,-172,46,44,44,i),s(118,0,-152,48,162,44,t),s(-124,0,-138,52,138,48,i);const a=[[-92,0,-48,42,74,36,1],[-92,0,-12,42,22,30,2],[96,0,-56,38,68,36,0],[68,0,-106,32,36,32,1],[-68,0,-110,34,44,34,0],[74,0,34,34,34,34,1],[-82,0,56,38,42,36,0],[48,0,-34,22,18,22,2],[-52,0,24,24,20,24,1],[42,0,92,30,28,30,0],[-46,0,108,32,36,30,1]],r=[t,i,n];for(const[d,p,g,v,m,f,y]of a)s(d,p,g,v,m,f,r[y]);const l=new si({color:6121078,roughness:.74,metalness:.09,side:Ke}),c=[[-34,-4,9.2,46],[34,-4,9.2,50],[-48,-62,10,56],[48,-62,10,52],[-38,52,9,42],[38,52,9,44]];for(const[d,p,g,v]of c){const m=new _t(g,v,g);m.computeBoundingBox();const f=new le(m,l);f.position.set(d,v*.5,p),f.castShadow=!0,f.receiveShadow=!0,f.updateMatrixWorld(!0),e.add(f);const y=new di().setFromObject(f);this.obstacles.push({box:y,center:new S(d,v*.5,p),size:new S(g,v,g),mesh:f,breakable:!0,intact:!0,hp:110,maxHp:110})}const h=[[-210,0,-128,62,152,52,0,0,0],[-228,0,28,58,126,54,1,0,0],[-186,0,178,66,144,56,0,0,0],[208,0,-104,60,158,54,1,0,0],[226,0,62,56,118,52,2,0,0],[182,0,194,64,164,54,1,0,0],[0,0,224,82,98,48,0,0,0],[-104,0,206,52,82,46,1,0,0],[106,0,198,50,76,44,2,0,0],[-168,0,-242,72,134,56,1,0,0],[172,0,-248,68,142,58,0,0,0],[-262,-14,-52,48,146,48,1,.19,.12],[268,-14,-152,52,168,48,0,-.17,-.08],[-118,-12,-286,58,124,52,1,.22,.15],[126,-12,284,56,132,50,1,-.2,-.1]];for(const[d,p,g,v,m,f,y,M,x]of h)s(d,p,g,v,m,f,r[y],M,x);const u=[[0,-415,114,245,76,1,0,0],[-215,-375,92,215,72,0,.08,.18],[225,-380,96,232,74,1,-.07,-.16],[-385,-245,86,198,70,2,0,.25],[392,-230,88,218,72,0,0,-.22],[-430,15,98,256,78,1,.06,0],[435,25,94,242,76,1,-.06,0],[-375,270,90,204,72,0,0,-.24],[380,280,92,224,74,2,0,.22],[-195,405,88,188,68,1,-.09,.12],[205,412,94,208,70,0,.08,-.14],[0,445,118,196,74,1,0,0]];for(const[d,p,g,v,m,f,y,M]of u)s(d,-8,p,g,v,m,r[f],y,M)}update(e){this.skyMat.uniforms.uTime.value+=e,this.ambientMat.uniforms.uTime.value+=e}sampleGroundSurfaceHeight(e,t=5.2){let i=-1,n=!1;e.y<=t&&(i=0);const s=1.35;for(let a=0;a<this.obstacles.length;a++){const r=this.obstacles[a];if(r.intact===!1||!r.mesh.visible)continue;const l=r.box;if(e.x>=l.min.x-s&&e.x<=l.max.x+s&&e.z>=l.min.z-s&&e.z<=l.max.z+s){const c=l.max.y,h=e.y-c;h>=-.75&&h<=t&&c>i&&(i=c,n=!0)}}return i<0?null:{y:i,onObstacleRoof:n}}findNearestWall(e,t=4.4){let i=t,n=null,s=null;const a=new S;for(let r=0;r<this.obstacles.length;r++){const l=this.obstacles[r];if(l.intact===!1||!l.mesh.visible)continue;const c=l.box;if(e.y<c.min.y-.5||e.y>c.max.y+.8)continue;c.clampPoint(e,a);const h=e.x-a.x,u=e.z-a.z,d=Math.hypot(h,u);if(d<.001||d>=i||Math.abs(e.y-a.y)>1.8)continue;const p=new S;Math.abs(h)>=Math.abs(u)?p.set(h>0?1:-1,0,0):p.set(0,0,u>0?1:-1),i=d,n=a.clone(),s=p}return!n||!s?null:{point:n,normal:s,distance:i}}resolveSphereCollision(e,t,i,n){let s=!1;const a=new S;e.y<i&&(e.y=i,t.y<0&&(t.y=0),a.set(0,1,0),s=!0);const r=this.arenaHalfSize-18;e.y>this.maxAltitude&&(e.y=this.maxAltitude,t.y>0&&(t.y=0)),e.x<-r?(e.x=-r,t.x<0&&(t.x=0),a.set(1,0,0),s=!0):e.x>r&&(e.x=r,t.x>0&&(t.x=0),a.set(-1,0,0),s=!0),e.z<-r?(e.z=-r,t.z<0&&(t.z=0),a.set(0,0,1),s=!0):e.z>r&&(e.z=r,t.z>0&&(t.z=0),a.set(0,0,-1),s=!0);const l=new S,c=new S,h=i*i;for(let u=0;u<this.obstacles.length;u++){const d=this.obstacles[u];if(d.intact===!1||!d.mesh.visible)continue;const p=d.box;if(e.x+i<p.min.x||e.x-i>p.max.x||e.y+i<p.min.y||e.y-i>p.max.y||e.z+i<p.min.z||e.z-i>p.max.z)continue;if(d.isRotated&&d.mesh.geometry.boundingBox){d.mesh.updateMatrixWorld(),this.tmpInvMat.copy(d.mesh.matrixWorld).invert(),this.tmpLocalPos.copy(e).applyMatrix4(this.tmpInvMat);const v=d.mesh.geometry.boundingBox;v.clampPoint(this.tmpLocalPos,this.tmpLocalClosest),this.tmpLocalDiff.subVectors(this.tmpLocalPos,this.tmpLocalClosest);const m=this.tmpLocalDiff.lengthSq();if(m<h){if(m>1e-6){const y=Math.sqrt(m);this.tmpLocalDiff.divideScalar(y),this.tmpLocalPos.addScaledVector(this.tmpLocalDiff,i-y),e.copy(this.tmpLocalPos).applyMatrix4(d.mesh.matrixWorld),this.tmpWorldDiff.copy(this.tmpLocalDiff).applyQuaternion(d.mesh.quaternion).normalize()}else{const y=Math.abs(this.tmpLocalPos.x-v.min.x),M=Math.abs(v.max.x-this.tmpLocalPos.x),x=Math.abs(this.tmpLocalPos.y-v.min.y),A=Math.abs(v.max.y-this.tmpLocalPos.y),w=Math.abs(this.tmpLocalPos.z-v.min.z),C=Math.abs(v.max.z-this.tmpLocalPos.z),R=Math.min(y,M,x,A,w,C);R===A?(this.tmpLocalPos.y=v.max.y+i,this.tmpLocalDiff.set(0,1,0)):R===x?(this.tmpLocalPos.y=v.min.y-i,this.tmpLocalDiff.set(0,-1,0)):R===y?(this.tmpLocalPos.x=v.min.x-i,this.tmpLocalDiff.set(-1,0,0)):R===M?(this.tmpLocalPos.x=v.max.x+i,this.tmpLocalDiff.set(1,0,0)):R===w?(this.tmpLocalPos.z=v.min.z-i,this.tmpLocalDiff.set(0,0,-1)):(this.tmpLocalPos.z=v.max.z+i,this.tmpLocalDiff.set(0,0,1)),e.copy(this.tmpLocalPos).applyMatrix4(d.mesh.matrixWorld),this.tmpWorldDiff.copy(this.tmpLocalDiff).applyQuaternion(d.mesh.quaternion).normalize()}const f=t.dot(this.tmpWorldDiff);f<0&&t.addScaledVector(this.tmpWorldDiff,-f),a.copy(this.tmpWorldDiff),s=!0}continue}p.clampPoint(e,l),c.subVectors(e,l);const g=c.lengthSq();if(g<h){if(g>1e-6){const v=Math.sqrt(g);c.divideScalar(v),e.addScaledVector(c,i-v);const m=t.dot(c);m<0&&t.addScaledVector(c,-m),a.copy(c)}else{const v=Math.abs(e.x-p.min.x),m=Math.abs(p.max.x-e.x),f=Math.abs(p.max.y-e.y),y=Math.abs(e.z-p.min.z),M=Math.abs(p.max.z-e.z),x=Math.min(v,m,f,y,M);x===f?(e.y=p.max.y+i,a.set(0,1,0)):x===v?(e.x=p.min.x-i,a.set(-1,0,0)):x===m?(e.x=p.max.x+i,a.set(1,0,0)):x===y?(e.z=p.min.z-i,a.set(0,0,-1)):(e.z=p.max.z+i,a.set(0,0,1));const A=t.dot(a);A<0&&t.addScaledVector(a,-A)}s=!0}}return s&&n&&n.copy(a),s}intersectBoxRay(e,t,i,n,s){const a=Math.abs(t.x)>1e-6?1/t.x:1e9,r=Math.abs(t.y)>1e-6?1/t.y:1e9,l=Math.abs(t.z)>1e-6?1/t.z:1e9,c=(i.min.x-e.x)*a,h=(i.max.x-e.x)*a,u=(i.min.y-e.y)*r,d=(i.max.y-e.y)*r,p=(i.min.z-e.z)*l,g=(i.max.z-e.z)*l,v=Math.min(c,h),m=Math.max(c,h),f=Math.min(u,d),y=Math.max(u,d),M=Math.min(p,g),x=Math.max(p,g),A=Math.max(v,f,M),w=Math.min(m,y,x);return w>=0&&A<=w&&A<n?A<0?(s.copy(t).negate().normalize(),0):(A===v?s.set(t.x>0?-1:1,0,0):A===f?s.set(0,t.y>0?-1:1,0):s.set(0,0,t.z>0?-1:1),A):-1}checkSphereHit(e,t){if(e.y<=t)return{point:new S(e.x,0,e.z),normal:new S(0,1,0),distance:Math.max(0,e.y),isGround:!0};const i=t*t,n=new S,s=new S;for(let a=0;a<this.obstacles.length;a++){const r=this.obstacles[a];if(r.intact===!1||!r.mesh.visible)continue;const l=r.box;if(e.x+t<l.min.x||e.x-t>l.max.x||e.y+t<l.min.y||e.y-t>l.max.y||e.z+t<l.min.z||e.z-t>l.max.z)continue;if(r.isSlicedChunk||(r.slicedCount??0)>0){r.mesh.updateMatrixWorld();const u=r.center.clone().sub(e),d=u.length();if(d<1e-4)return{point:e.clone(),normal:new S(0,1,0),distance:0,isGround:!1};const p=u.divideScalar(d);this.meshRaycaster.set(e,p),this.meshRaycaster.near=0,this.meshRaycaster.far=d;const g=this.meshRaycaster.intersectObject(r.mesh,!1);if(g.length===0)return{point:e.clone(),normal:p.clone().negate(),distance:0,isGround:!1};if(g[0].distance<=t){let v=p.clone().negate();return g[0].face&&(this.tmpNormMat.getNormalMatrix(r.mesh.matrixWorld),v=g[0].face.normal.clone().applyMatrix3(this.tmpNormMat).normalize(),v.dot(p)>0&&v.negate()),{point:g[0].point.clone(),normal:v,distance:g[0].distance,isGround:!1}}continue}if(r.isRotated&&r.mesh.geometry.boundingBox){r.mesh.updateMatrixWorld(),this.tmpInvMat.copy(r.mesh.matrixWorld).invert(),this.tmpLocalPos.copy(e).applyMatrix4(this.tmpInvMat),r.mesh.geometry.boundingBox.clampPoint(this.tmpLocalPos,this.tmpLocalClosest),this.tmpLocalDiff.subVectors(this.tmpLocalPos,this.tmpLocalClosest);const d=this.tmpLocalDiff.lengthSq();if(d<=i)return d>1e-6?this.tmpWorldDiff.copy(this.tmpLocalDiff).normalize().applyQuaternion(r.mesh.quaternion).normalize():this.tmpWorldDiff.set(0,1,0),{point:this.tmpLocalClosest.clone().applyMatrix4(r.mesh.matrixWorld),normal:this.tmpWorldDiff.clone(),distance:Math.sqrt(d),isGround:!1};continue}l.clampPoint(e,n),s.subVectors(e,n);const h=s.lengthSq();if(h<=i){const u=h>1e-6?s.clone().normalize():new S(0,1,0);return{point:n.clone(),normal:u,distance:Math.sqrt(h),isGround:!1}}}return null}raycast(e,t,i){let n=i,s=null,a=!1;if(t.y<-1e-5&&e.y>=0){const l=-e.y/t.y;l>=0&&l<n&&(n=l,s=new S(0,1,0),a=!0)}const r=new S;for(let l=0;l<this.obstacles.length;l++){const c=this.obstacles[l];if(c.intact===!1||!c.mesh.visible)continue;const h=this.intersectBoxRay(e,t,c.box,n,r);if(h<0)continue;if(c.isSlicedChunk||(c.slicedCount??0)>0){c.mesh.updateMatrixWorld(),this.meshRaycaster.set(e,t),this.meshRaycaster.near=0,this.meshRaycaster.far=n;const d=this.meshRaycaster.intersectObject(c.mesh,!1);if(d.length>0&&d[0].distance<n)if(n=d[0].distance,a=!1,d[0].face){this.tmpNormMat.getNormalMatrix(c.mesh.matrixWorld);const p=d[0].face.normal.clone().applyMatrix3(this.tmpNormMat).normalize();p.dot(t)>0&&p.negate(),s=p}else s=t.clone().negate();else h===0&&(this.tmpInvMat.copy(c.mesh.matrixWorld).invert(),this.tmpLocalPos.copy(e).applyMatrix4(this.tmpInvMat),c.mesh.geometry.boundingBox?.containsPoint(this.tmpLocalPos)&&(n=0,a=!1,s=t.clone().negate()));continue}if(c.isRotated&&c.mesh.geometry.boundingBox){c.mesh.updateMatrixWorld(),this.tmpInvMat.copy(c.mesh.matrixWorld).invert(),this.tmpRayOriginLocal.copy(e).applyMatrix4(this.tmpInvMat),this.tmpInvQuat.copy(c.mesh.quaternion).invert(),this.tmpRayDirLocal.copy(t).applyQuaternion(this.tmpInvQuat).normalize();const d=this.intersectBoxRay(this.tmpRayOriginLocal,this.tmpRayDirLocal,c.mesh.geometry.boundingBox,n,this.tmpRayNormLocal);d>=0&&d<n&&(n=d,a=!1,s=this.tmpRayNormLocal.clone().applyQuaternion(c.mesh.quaternion).normalize())}else h<n&&(n=h,a=!1,s=r.clone())}return s?{point:e.clone().addScaledVector(t,n),normal:s,distance:n,isGround:a}:null}damageBreakableNear(e,t,i){const n=[],s=new S,a=t*t;for(let r=0;r<this.obstacles.length;r++){const l=this.obstacles[r];!l.breakable||l.intact===!1||(l.box.clampPoint(e,s),s.distanceToSquared(e)<=a&&(l.hp=(l.hp??110)-i,l.hp<=0&&(l.intact=!1,l.mesh.visible=!1,n.push(l))))}return n}resetBreakables(){for(let e=0;e<this.obstacles.length;e++){const t=this.obstacles[e];t.breakable&&(t.intact=!0,t.hp=t.maxHp??110,t.mesh.visible=!0)}}}const $l=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Y0=`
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
`,K0=`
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
`;function $0(){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d");t.clearRect(0,0,256,256);const i=[[128,126,98,.42],[84,118,72,.36],[172,122,74,.36],[126,86,66,.32],[112,164,70,.3],[158,158,62,.28],[82,154,56,.26],[128,128,56,.34]];for(const[s,a,r,l]of i){const c=t.createRadialGradient(s,a,r*.1,s,a,r);c.addColorStop(0,`rgba(255, 255, 255, ${l})`),c.addColorStop(.55,`rgba(232, 230, 226, ${l*.65})`),c.addColorStop(1,"rgba(205, 202, 198, 0)"),t.fillStyle=c,t.beginPath(),t.arc(s,a,r,0,Math.PI*2),t.fill()}const n=new yr(e);return n.needsUpdate=!0,n}class j0{maxStaticSlabs=960;maxFlyingChunks=380;maxEdgeBlocks=48;maxDustPuffs=240;scene;staticMesh;flyingMesh;edgeBlockMesh;dustSprites=[];dustTex;ringGeo;decalGeo;groundRings=[];scorchDecals=[];qualityScale=1;staticSlabs=[];flyingChunks=[];edgeBlocks=[];dustPuffs=[];dummy=new ft;zeroScaleMatrix=new qe().makeScale(0,0,0);constructor(e){this.scene=e;const t=typeof window<"u"&&(window.matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0),i=new _t(1.12,.96,1.12),n=new si({color:1777189,roughness:.86,metalness:.08,flatShading:!0});this.staticMesh=new Rn(i,n,this.maxStaticSlabs),this.staticMesh.castShadow=!t,this.staticMesh.receiveShadow=!0,this.staticMesh.frustumCulled=!1,e.add(this.staticMesh);const s=new _t(.94,.9,.94);this.flyingMesh=new Rn(s,n,this.maxFlyingChunks),this.flyingMesh.castShadow=!t,this.flyingMesh.receiveShadow=!1,this.flyingMesh.frustumCulled=!1,e.add(this.flyingMesh);const a=new _t(1.9,1.48,1.9),r=new si({color:3883599,roughness:.8,metalness:.08,flatShading:!0});this.edgeBlockMesh=new Rn(a,r,this.maxEdgeBlocks),this.edgeBlockMesh.castShadow=!t,this.edgeBlockMesh.receiveShadow=!0,this.edgeBlockMesh.frustumCulled=!1,e.add(this.edgeBlockMesh),this.ringGeo=new Et(2,2),this.ringGeo.rotateX(-Math.PI/2),this.decalGeo=new Et(2,2),this.dustTex=$0();for(let l=0;l<this.maxDustPuffs;l++){const c=new vr({map:this.dustTex,transparent:!0,opacity:0,depthWrite:!1,color:13223100}),h=new zc(c);h.visible=!1,h.renderOrder=6,e.add(h),this.dustSprites.push(h),this.dustPuffs.push({active:!1,pos:new S,vel:new S,startScale:1,maxScale:4,rot:0,rotSpeed:0,age:0,maxAge:1,baseAlpha:.5,flatGround:!1,color:13223100})}for(let l=0;l<this.maxStaticSlabs;l++)this.staticMesh.setMatrixAt(l,this.zeroScaleMatrix);this.staticMesh.instanceMatrix.needsUpdate=!0;for(let l=0;l<this.maxFlyingChunks;l++)this.flyingChunks.push({active:!1,pos:new S,vel:new S,rot:new At,angVel:new S,scale:new S(1,1,1),age:0,maxAge:3}),this.flyingMesh.setMatrixAt(l,this.zeroScaleMatrix);this.flyingMesh.instanceMatrix.needsUpdate=!0;for(let l=0;l<this.maxEdgeBlocks;l++)this.edgeBlocks.push({active:!1,pos:new S,vel:new S,rot:new At,angVel:new S,scale:new S(1,1,1),age:0,maxAge:6}),this.edgeBlockMesh.setMatrixAt(l,this.zeroScaleMatrix);this.edgeBlockMesh.instanceMatrix.needsUpdate=!0}spawnCrater(e,t,i=7.5){const n=t.clone().normalize(),s=Math.abs(n.y)<.45,a=Math.abs(n.y)>.9?new S(1,0,0):new S(0,1,0),r=new S().crossVectors(n,a).normalize(),l=new S().crossVectors(n,r).normalize(),c=s?i*1.15:i*1.48,h=Math.min(48,Math.max(18,Math.floor(c*(s?2.6:3.4))));for(let p=0;p<h;p++){const g=p/h,v=g<.22,m=g>=.22&&g<.72,f=p/h*Math.PI*2+(Math.random()-.5)*.42,y=r.clone().multiplyScalar(Math.cos(f)).addScaledVector(l,Math.sin(f)),M=v?c*(.08+Math.random()*.34):m?c*(.46+Math.random()*.42):c*(.85+Math.random()*.48),x=s?.26+Math.random()*.85:m?.95+Math.random()*1.85:.42+Math.random()*.95,A=e.clone().addScaledVector(y,M).addScaledVector(n,x),w=new S().crossVectors(n,y).normalize(),C=new Tt().setFromUnitVectors(new S(0,1,0),n),R=new Tt().setFromAxisAngle(w,.28+Math.random()*.82),b=new Tt().setFromAxisAngle(n,Math.random()*Math.PI*2);C.premultiply(R).multiply(b);const _=v?1.15+Math.random()*1.25:m?2.1+Math.random()*2.15:1.55+Math.random()*1.65,L=new S(_*(.85+Math.random()*.58),_*(s?.6+Math.random()*.48:.85+Math.random()*.56),_*(.85+Math.random()*.58));this.addStaticSlab({pos:A,quat:C,scale:L,age:0,maxAge:30+Math.random()*14})}const u=Math.min(44,Math.max(18,Math.floor(i*4)));for(let p=0;p<u;p++){const g=Math.random()*Math.PI*2;if(s){const v=.35+Math.random()*.65,m=n.clone().multiplyScalar(.85+Math.random()*.5).addScaledVector(r,Math.cos(g)*v).addScaledVector(l,Math.sin(g)*v).add(new S(0,.18+Math.random()*.5,0)).normalize(),f=16+Math.random()*30,M=p<u*.38?.55+Math.random()*.65:1.35+Math.random()*1.85;this.spawnFlyingChunk(e.clone().addScaledVector(n,.8+Math.random()*1.2),m.multiplyScalar(f),new S(M*(.85+Math.random()*.45),M*(.78+Math.random()*.45),M*(.85+Math.random()*.45)),2.6+Math.random()*1.5)}else{const v=p<u*.38,m=v?.16+Math.random()*.28:.45+Math.random()*.65,f=n.clone().multiplyScalar(v?1:.65+Math.random()*.45).addScaledVector(r,Math.cos(g)*m).addScaledVector(l,Math.sin(g)*m).normalize(),y=v?26+Math.random()*28:16+Math.random()*26,M=v?.65+Math.random()*.8:1.45+Math.random()*1.95;this.spawnFlyingChunk(e.clone().addScaledVector(n,.7+Math.random()*1.2),f.multiplyScalar(y),new S(M*(.85+Math.random()*.45),M*(.8+Math.random()*.45),M*(.85+Math.random()*.45)),2.8+Math.random()*1.8)}}const d=Math.max(4,Math.round(Math.min(22,Math.max(12,Math.floor(i*2.1)))*this.qualityScale));for(let p=0;p<d;p++){const g=p/d*Math.PI*2+(Math.random()-.5)*.25,v=r.clone().multiplyScalar(Math.cos(g)).addScaledVector(l,Math.sin(g)),m=e.clone().addScaledVector(v,i*(.28+Math.random()*.42)).addScaledVector(n,s?.9+Math.random()*1.4:.75+Math.random()*1),f=v.multiplyScalar((s?8:7.5)+Math.random()*11).addScaledVector(n,s?5.5+Math.random()*6.5:1.6+Math.random()*3.4);this.spawnDust(m,f,i*.48,i*(1.42+Math.random()*.85),1.15+Math.random()*.75,s?.52:.56,!s,s?14276046:14077893)}if(s||this.spawnGroundDustRing(e,Math.max(0,e.y),Math.max(16,i*3.1)),i>=4.5&&(s||e.y>=4)){const p=Math.max(2,Math.round(Math.min(7,Math.max(3,Math.floor(i*.72)))*this.qualityScale));this.spawnMonolithEdgeCollapse(e,n,p)}i>=4.2&&this.spawnScorchDecal(e,n,i*1.15)}spawnScorchDecal(e,t,i=6.5){const n=t.clone().normalize(),s=new $e({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:Ke,uniforms:{uAge:{value:0},uMaxAge:{value:9.5+Math.random()*2.5},uSeed:{value:Math.random()*50}},vertexShader:$l,fragmentShader:K0}),a=new le(this.decalGeo,s);if(a.position.copy(e).addScaledVector(n,.16),a.quaternion.setFromUnitVectors(new S(0,0,1),n),a.rotateZ(Math.random()*Math.PI*2),a.scale.setScalar(i),a.renderOrder=4,this.scene.add(a),this.scorchDecals.push({mesh:a,mat:s,age:0,maxAge:s.uniforms.uMaxAge.value}),this.scorchDecals.length>22){const r=this.scorchDecals.shift();this.scene.remove(r.mesh),r.mat.dispose()}}shatterPillar(e,t){const i=new S(e.x,.2,e.z);this.spawnCrater(i,new S(0,1,0),Math.max(7.5,t.x*1.35));for(let n=0;n<32;n++){const s=Math.random(),a=e.x+(Math.random()-.5)*t.x,r=Math.max(1.2,s*t.y),l=e.z+(Math.random()-.5)*t.z,c=new S(a-e.x,.25+Math.random()*.65,l-e.z);c.lengthSq()<.01&&c.set(Math.random()-.5,.5,Math.random()-.5),c.normalize();const h=12+Math.random()*24,u=1.2+Math.random()*1.65;this.spawnFlyingChunk(new S(a,r,l),c.multiplyScalar(h),new S(u,u*(.8+Math.random()*.45),u),2.8+Math.random()*1.8)}for(let n=0;n<3;n++){const s=new S(e.x,t.y*(.28+n*.28),e.z),a=new S(Math.random()-.5,.25,Math.random()-.5).normalize();this.spawnMonolithEdgeCollapse(s,a,5)}for(let n=0;n<10;n++){const s=2+n/9*t.y*.92;this.spawnDust(new S(e.x+(Math.random()-.5)*t.x*.8,s,e.z+(Math.random()-.5)*t.z*.8),new S((Math.random()-.5)*14,3+Math.random()*6,(Math.random()-.5)*14),4.5,15.5,1.75+Math.random()*.7,.58,!1,14078408)}}spawnMonolithEdgeCollapse(e,t,i=5){const n=t.clone().normalize(),s=Math.abs(n.y)<.45,a=Math.abs(n.y)>.9?new S(1,0,0):new S(0,1,0),r=new S().crossVectors(n,a).normalize();for(let l=0;l<i;l++){let c=null,h=this.edgeBlocks[0];for(const v of this.edgeBlocks){if(!v.active){c=v;break}v.age>h.age&&(h=v)}const u=c??h,d=(Math.random()-.5)*6.5,p=s?(Math.random()-.35)*5:Math.random()*1.4;u.active=!0,u.pos.copy(e).addScaledVector(n,.9+Math.random()*1.1).addScaledVector(r,d).add(new S(0,p,0));const g=s?8+Math.random()*15:6+Math.random()*12;u.vel.copy(n).multiplyScalar(g).addScaledVector(r,(Math.random()-.5)*11).add(new S(0,s?2+Math.random()*8:8+Math.random()*10,0)),u.rot.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI),u.angVel.set((Math.random()-.5)*4.8,(Math.random()-.5)*4.8,(Math.random()-.5)*4.8),u.scale.set(.95+Math.random()*1.05,.78+Math.random()*.85,.95+Math.random()*1.05),u.age=0,u.maxAge=5.4+Math.random()*2.2}}spawnGroundDustRing(e,t=0,i=24){const n=new $e({transparent:!0,depthWrite:!1,side:Ke,uniforms:{uProgress:{value:0},uSeed:{value:Math.random()*50}},vertexShader:$l,fragmentShader:Y0}),s=new le(this.ringGeo,n);s.position.set(e.x,t+.22,e.z),s.rotation.y=Math.random()*Math.PI*2;const a=Math.max(2.8,i*.22);if(s.scale.setScalar(a),s.renderOrder=5,this.scene.add(s),this.groundRings.push({mesh:s,mat:n,age:0,maxAge:1.55,startScale:a,maxScale:i}),this.groundRings.length>10){const r=this.groundRings.shift();this.scene.remove(r.mesh),r.mat.dispose()}}spawnSkimDebris(e,t,i=1,n=0){const s=new S(t.x,0,t.z);if(s.lengthSq()<1)return;const a=s.normalize(),r=new S(-a.z,0,a.x),l=X.clamp(i,.5,2),c=n>.5;for(let d=0;d<(l>.9?2:1);d++){const p=new S(e.x+r.x*(Math.random()-.5)*4.4-a.x*(d*1.8+Math.random()*1.3),n+.38+Math.random()*.48,e.z+r.z*(Math.random()-.5)*4.4-a.z*(d*1.8+Math.random()*1.3)),g=new Tt().setFromEuler(new At((Math.random()-.5)*1,Math.random()*Math.PI*2,(Math.random()-.5)*1)),v=(1.35+Math.random()*1.35)*(.82+l*.24);this.addStaticSlab({pos:p,quat:g,scale:new S(v*1.2,v*.62,v*1.2),age:0,maxAge:28+Math.random()*12})}const h=l>.95?2:1;for(let d=0;d<h;d++)for(const p of[-1,1]){const g=d===1,v=g?(4.8+Math.random()*3.8)*(.82+l*.26):(2.6+Math.random()*2.5)*(.82+l*.26),m=-d*1.9-Math.random()*1.8,f=g?.55+Math.random()*1.15:.95+Math.random()*(1.85*Math.min(1.4,l)),y=new S(e.x+r.x*p*v+a.x*m,n+f,e.z+r.z*p*v+a.z*m),M=new Tt().setFromEuler(new At((Math.random()-.5)*1.4,Math.random()*Math.PI*2,p*(.35+Math.random()*.65))),x=(g?1.45+Math.random()*1.55:1.85+Math.random()*2.15)*(.82+l*.26),A=new S(x*(.88+Math.random()*.5),x*(.82+Math.random()*.52),x*(.88+Math.random()*.5));this.addStaticSlab({pos:y,quat:M,scale:A,age:0,maxAge:28+Math.random()*12})}const u=Math.max(5,Math.floor((c?7.5:5.8)*l));for(let d=0;d<u;d++){const p=d%2===0?1:-1,g=d>=u*.58,v=new S(e.x+r.x*p*(1.8+Math.random()*3),n+.8+Math.random()*1.4,e.z+r.z*p*(1.8+Math.random()*3)),m=c?6+Math.random()*16:-(2+Math.random()*8),f=r.clone().multiplyScalar(p*(11.5+Math.random()*18.5)*l).addScaledVector(a,m).add(new S(0,(g?9:13.5)+Math.random()*16*l,0)),y=g?.65+Math.random()*.72:1.35+Math.random()*1.85;this.spawnFlyingChunk(v,f,new S(y,y*(.85+Math.random()*.4),y*(.88+Math.random()*.4)),c?2.8+Math.random()*1.4:1.9+Math.random()*1.2)}this.spawnDust(new S(e.x,n+1.45,e.z),a.clone().multiplyScalar(-4.5).add(new S(0,1.4,0)),3.8*l,10.8*l,1.1+Math.random()*.4,.56,!c,14604495);for(const d of[-1,1]){const p=new S(e.x+r.x*d*(4.2+Math.random()*2.6),n+1.5+Math.random()*1.1,e.z+r.z*d*(4.2+Math.random()*2.6)),g=r.clone().multiplyScalar(d*(12.5+Math.random()*12.5)*l).addScaledVector(a,-(2+Math.random()*5.5)).add(new S(0,1.8+Math.random()*2.6,0));this.spawnDust(p,g,4.8*l,16.8*l,1.35+Math.random()*.7,.5,!c,13355202)}}spawnWallScrape(e,t,i,n=1){const s=t.clone().normalize(),a=X.clamp(n,.6,2),r=Math.abs(s.y)>.9?new S(1,0,0):new S(0,1,0),l=new S().crossVectors(s,r).normalize(),c=Math.max(4,Math.floor(6*a));for(let h=0;h<c;h++){const u=(Math.random()-.5)*2,d=s.clone().multiplyScalar((9+Math.random()*15)*a).addScaledVector(l,u*(6+Math.random()*10)).add(new S(0,(Math.random()-.35)*14+i.y*.25,0)),p=.88+Math.random()*1.45;this.spawnFlyingChunk(e.clone().addScaledVector(s,.55),d,new S(p,p*.88,p),2.3+Math.random()*1.3)}for(let h=0;h<3;h++){const u=s.clone().multiplyScalar(4.5+Math.random()*6.5).addScaledVector(l,(Math.random()-.5)*8).add(new S(0,1.5+Math.random()*3,0));this.spawnDust(e.clone().addScaledVector(s,.6),u,2.4*a,8.2*a,.95+Math.random()*.45,.52,!1,14210253)}}spawnDust(e,t,i,n,s,a=.5,r=!1,l=13223100){for(let c=0;c<this.dustPuffs.length;c++){const h=this.dustPuffs[c];if(!h.active){h.active=!0,h.pos.copy(e),h.vel.copy(t),h.startScale=i,h.maxScale=n,h.rot=Math.random()*Math.PI*2,h.rotSpeed=(Math.random()-.5)*1.15,h.age=0,h.maxAge=s,h.baseAlpha=a,h.flatGround=r,h.color=l;return}}}addStaticSlab(e){this.staticSlabs.length>=this.maxStaticSlabs&&this.staticSlabs.shift(),this.staticSlabs.push(e)}spawnFlyingChunk(e,t,i,n){for(let s=0;s<this.flyingChunks.length;s++){const a=this.flyingChunks[s];if(!a.active){a.active=!0,a.pos.copy(e),a.vel.copy(t),a.rot.set(Math.random()*6,Math.random()*6,Math.random()*6),a.angVel.set((Math.random()-.5)*11,(Math.random()-.5)*11,(Math.random()-.5)*11),a.scale.copy(i),a.age=0,a.maxAge=n;return}}}update(e){let t=!1;for(let s=this.staticSlabs.length-1;s>=0;s--){const a=this.staticSlabs[s];a.age+=e,a.age>=a.maxAge&&(this.staticSlabs.splice(s,1),t=!0)}if(t||this.staticSlabs.length>0){for(let s=0;s<this.staticSlabs.length;s++){const a=this.staticSlabs[s],r=a.age>a.maxAge-1.5?Math.max(0,(a.maxAge-a.age)/1.5):1,l=Math.min(1,a.age/.06),c=r*l;this.dummy.position.copy(a.pos),this.dummy.quaternion.copy(a.quat),this.dummy.scale.copy(a.scale).multiplyScalar(c),this.dummy.updateMatrix(),this.staticMesh.setMatrixAt(s,this.dummy.matrix)}for(let s=this.staticSlabs.length;s<this.maxStaticSlabs;s++)this.staticMesh.setMatrixAt(s,this.zeroScaleMatrix);this.staticMesh.instanceMatrix.needsUpdate=!0}let i=0;for(let s=0;s<this.flyingChunks.length;s++){const a=this.flyingChunks[s];if(!a.active)continue;if(a.age+=e,a.age>=a.maxAge){a.active=!1;continue}a.vel.y-=34*e,a.pos.addScaledVector(a.vel,e),a.pos.y<a.scale.y*.45&&(a.pos.y=a.scale.y*.45,a.vel.y=Math.abs(a.vel.y)*.28,a.vel.x*=.68,a.vel.z*=.68,a.angVel.multiplyScalar(.68)),a.rot.x+=a.angVel.x*e,a.rot.y+=a.angVel.y*e,a.rot.z+=a.angVel.z*e;const r=a.age>a.maxAge-.55?Math.max(0,(a.maxAge-a.age)/.55):1;this.dummy.position.copy(a.pos),this.dummy.rotation.copy(a.rot),this.dummy.scale.copy(a.scale).multiplyScalar(r),this.dummy.updateMatrix(),this.flyingMesh.setMatrixAt(i++,this.dummy.matrix)}for(let s=i;s<this.maxFlyingChunks;s++)this.flyingMesh.setMatrixAt(s,this.zeroScaleMatrix);this.flyingMesh.instanceMatrix.needsUpdate=!0;let n=0;for(let s=0;s<this.edgeBlocks.length;s++){const a=this.edgeBlocks[s];if(!a.active)continue;if(a.age+=e,a.age>=a.maxAge){a.active=!1;continue}const r=a.vel.y;a.vel.y-=42*e,a.pos.addScaledVector(a.vel,e);const l=a.scale.y*.74;a.pos.y<l&&(a.pos.y=l,r<-14&&this.spawnDust(new S(a.pos.x,.7,a.pos.z),new S((Math.random()-.5)*5,2.2,(Math.random()-.5)*5),1.8,5.8,.95,.46,!0,13157307),a.vel.y=Math.abs(a.vel.y)*.22,a.vel.y<1.8&&(a.vel.y=0),a.vel.x*=.58,a.vel.z*=.58,a.angVel.multiplyScalar(.55)),a.rot.x+=a.angVel.x*e,a.rot.y+=a.angVel.y*e,a.rot.z+=a.angVel.z*e;const c=a.age>a.maxAge-.8?Math.max(0,(a.maxAge-a.age)/.8):1;this.dummy.position.copy(a.pos),this.dummy.rotation.copy(a.rot),this.dummy.scale.copy(a.scale).multiplyScalar(c),this.dummy.updateMatrix(),this.edgeBlockMesh.setMatrixAt(n++,this.dummy.matrix)}for(let s=n;s<this.maxEdgeBlocks;s++)this.edgeBlockMesh.setMatrixAt(s,this.zeroScaleMatrix);this.edgeBlockMesh.instanceMatrix.needsUpdate=!0;for(let s=0;s<this.dustPuffs.length;s++){const a=this.dustPuffs[s],r=this.dustSprites[s];if(!a.active){r.visible=!1;continue}if(a.age+=e,a.age>=a.maxAge){a.active=!1,r.visible=!1;continue}a.vel.multiplyScalar(Math.exp(-2.6*e)),a.pos.addScaledVector(a.vel,e),a.flatGround&&a.pos.y<.7&&(a.pos.y=.7),a.rot+=a.rotSpeed*e;const l=a.age/a.maxAge,c=1-Math.pow(1-l,2.5),h=X.lerp(a.startScale,a.maxScale,c),u=l<.14?l/.14*a.baseAlpha:(1-(l-.14)/.86)*a.baseAlpha;r.visible=!0,r.position.copy(a.pos),r.scale.set(h*(a.flatGround?1.55:1),h*(a.flatGround?.72:1),1),r.material.rotation=a.rot,r.material.color.setHex(a.color),r.material.opacity=Math.max(0,u)}for(let s=this.groundRings.length-1;s>=0;s--){const a=this.groundRings[s];if(a.age+=e,a.age>=a.maxAge){this.scene.remove(a.mesh),a.mat.dispose(),this.groundRings.splice(s,1);continue}const r=a.age/a.maxAge,l=1-Math.pow(1-r,2.6);a.mesh.scale.setScalar(X.lerp(a.startScale,a.maxScale,l)),a.mat.uniforms.uProgress.value=r}for(let s=this.scorchDecals.length-1;s>=0;s--){const a=this.scorchDecals[s];if(a.age+=e,a.age>=a.maxAge){this.scene.remove(a.mesh),a.mat.dispose(),this.scorchDecals.splice(s,1);continue}a.mat.uniforms.uAge.value=a.age}}setQualityScale(e){this.qualityScale=X.clamp(e,.35,1)}reset(){for(const e of this.groundRings)this.scene.remove(e.mesh),e.mat.dispose();this.groundRings.length=0;for(const e of this.scorchDecals)this.scene.remove(e.mesh),e.mat.dispose();this.scorchDecals.length=0,this.staticSlabs.length=0;for(let e=0;e<this.maxStaticSlabs;e++)this.staticMesh.setMatrixAt(e,this.zeroScaleMatrix);this.staticMesh.instanceMatrix.needsUpdate=!0;for(let e=0;e<this.maxFlyingChunks;e++)this.flyingChunks[e].active=!1,this.flyingMesh.setMatrixAt(e,this.zeroScaleMatrix);this.flyingMesh.instanceMatrix.needsUpdate=!0;for(let e=0;e<this.maxEdgeBlocks;e++)this.edgeBlocks[e].active=!1,this.edgeBlockMesh.setMatrixAt(e,this.zeroScaleMatrix);this.edgeBlockMesh.instanceMatrix.needsUpdate=!0;for(let e=0;e<this.maxDustPuffs;e++)this.dustPuffs[e].active=!1,this.dustSprites[e].visible=!1}}const yi=1e-4;function Z0(o,e,t){const i=t.clone().normalize(),n=i.dot(e),s=o.getAttribute("position");if(!s||s.count<3)return null;const a=o.getIndex(),r=a?a.count/3:s.count/3,l=[],c=[],h=[],u=new S,d=new S,p=new S,g=(R,b,_,L)=>{R.push(b.x,b.y,b.z,_.x,_.y,_.z,L.x,L.y,L.z)},v=(R,b,_,L)=>{const U=b-L,k=Math.abs(U)>1e-7?X.clamp(b/U,0,1):.5;return new S().lerpVectors(R,_,k)};for(let R=0;R<r;R++){const b=a?a.getX(R*3):R*3,_=a?a.getX(R*3+1):R*3+1,L=a?a.getX(R*3+2):R*3+2;u.fromBufferAttribute(s,b),d.fromBufferAttribute(s,_),p.fromBufferAttribute(s,L);const U=i.dot(u)-n,k=i.dot(d)-n,N=i.dot(p)-n,W=U>=-yi,G=k>=-yi,K=N>=-yi,H=U<=yi,J=k<=yi,he=N<=yi;if(W&&G&&K){g(c,u,d,p);continue}if(H&&J&&he){g(l,u,d,p);continue}const Me=[u.clone(),d.clone(),p.clone()],ke=[U,k,N],ze=[U>yi,k>yi,N>yi],Y=(ze[0]?1:0)+(ze[1]?1:0)+(ze[2]?1:0);let te=0;const fe=Y===1;for(let Pe=0;Pe<3;Pe++)if(ze[Pe]===fe){te=Pe;break}const ae=Me[te],xe=Me[(te+1)%3],Ce=Me[(te+2)%3],Ue=ke[te],ct=ke[(te+1)%3],Xe=ke[(te+2)%3],Z=v(ae,Ue,xe,ct),P=v(ae,Ue,Ce,Xe);h.push(Z,P),fe?(g(c,ae,Z,P),g(l,xe,Ce,P),g(l,xe,P,Z)):(g(l,ae,Z,P),g(c,xe,Ce,P),g(c,xe,P,Z))}if(l.length<9||c.length<9||h.length<3)return null;const m=[];for(let R=0;R<h.length;R++){const b=h[R];let _=!1;for(let L=0;L<m.length;L++)if(m[L].distanceToSquared(b)<1e-4){_=!0;break}_||m.push(b)}if(m.length<3)return null;const f=new S;for(const R of m)f.add(R);f.divideScalar(m.length);const y=Math.abs(i.y)<.9?new S(0,1,0):new S(1,0,0),M=new S().crossVectors(y,i).normalize(),x=new S().crossVectors(i,M).normalize();m.sort((R,b)=>{const _=Math.atan2(R.clone().sub(f).dot(x),R.clone().sub(f).dot(M)),L=Math.atan2(b.clone().sub(f).dot(x),b.clone().sub(f).dot(M));return _-L});const A=[],w=[];for(let R=0;R<m.length;R++){const b=m[R],_=m[(R+1)%m.length];g(A,f,b,_),g(w,f,_,b)}const C=(R,b)=>{const _=R.length/3,L=b.length/3,U=new Float32Array(R.length+b.length);U.set(R,0),U.set(b,R.length);const k=new dt;return k.setAttribute("position",new Ct(U,3)),k.computeVertexNormals(),k.addGroup(0,_,0),k.addGroup(_,L,1),k.computeBoundingBox(),k.computeBoundingSphere(),k};return{lowerGeo:C(l,A),upperGeo:C(c,w),capCenterLocal:f}}class Q0{scene;destruction;audio;chunks=[];activeGlowObstacles=[];maxDynamicChunks=44;constructor(e,t,i){this.scene=e,this.destruction=t,this.audio=i}createMoltenCutMaterial(){return new si({color:16765514,emissive:16752156,emissiveIntensity:2.45,roughness:.35,metalness:.08,side:Ke})}sliceObstaclesAlongBlade(e,t,i,n,s=440,a=60){const r=i.clone().normalize(),l=n.clone().normalize();l.y<0&&l.negate();const c=new S().crossVectors(r,l).normalize(),h=[];let u=0;const d=[],p=[new S,new S,new S,new S,new S,new S,new S,new S],g=e.length;for(let m=0;m<g;m++){const f=e[m];if(f.intact===!1||!f.mesh.visible||(f.slicedCount??0)>=6||Math.max(f.size.x,f.size.y,f.size.z)<4.2)continue;const y=f.center.clone().sub(t),M=y.dot(r),x=f.size.length()*.5;if(M+x<2||M-x>s||Math.abs(y.dot(c))-x>a)continue;const w=f.box;p[0].set(w.min.x,w.min.y,w.min.z),p[1].set(w.min.x,w.min.y,w.max.z),p[2].set(w.min.x,w.max.y,w.min.z),p[3].set(w.min.x,w.max.y,w.max.z),p[4].set(w.max.x,w.min.y,w.min.z),p[5].set(w.max.x,w.min.y,w.max.z),p[6].set(w.max.x,w.max.y,w.min.z),p[7].set(w.max.x,w.max.y,w.max.z);let C=1/0,R=-1/0;for(let b=0;b<8;b++){const _=p[b].clone().sub(t).dot(l);_<C&&(C=_),_>R&&(R=_)}C<-1.35&&R>1.35&&d.push({obs:f,forwardDist:M})}d.sort((m,f)=>m.forwardDist-f.forwardDist);const v=Math.min(d.length,12);for(let m=0;m<v;m++){const{obs:f}=d[m],y=f.mesh;y.updateMatrixWorld(!0);const M=new qe().copy(y.matrixWorld).invert(),x=t.clone().applyMatrix4(M),A=new Oe().getNormalMatrix(M),w=l.clone().applyMatrix3(A).normalize(),C=Z0(y.geometry,x,w);if(!C)continue;f.isSlicedChunk||f.originalGeo?y.geometry.dispose():(f.originalGeo=y.geometry,f.originalMat=y.material,f.originalBox=f.box.clone(),f.originalCenter=f.center.clone(),f.originalSize=f.size.clone());const R=f.originalMat??y.material,b=Array.isArray(R)?R[0]:R,_=this.createMoltenCutMaterial(),L=this.createMoltenCutMaterial();if(f.cutGlowMat&&f.cutGlowMat.dispose(),f.cutGlowMat=_,f.cutGlowAge=0,f.slicedCount=(f.slicedCount??0)+1,this.activeGlowObstacles.includes(f)||this.activeGlowObstacles.push(f),f.isSlicedChunk){const Ce=this.chunks.find(Ue=>Ue.obs===f);Ce&&(Ce.cutMat=_,Ce.age=0)}y.geometry=C.lowerGeo,y.material=[b,_],y.updateMatrixWorld(!0),f.box.setFromObject(y),f.box.getCenter(f.center),f.box.getSize(f.size);const U=C.upperGeo;U.computeBoundingBox();const k=U.boundingBox,N=new S;k.getCenter(N),U.translate(-N.x,-N.y,-N.z),U.computeBoundingBox(),U.computeBoundingSphere();const W=N.clone().applyMatrix4(y.matrixWorld),G=C.capCenterLocal.clone().applyMatrix4(y.matrixWorld);h.push(G);const K=new le(U,[b,L]);K.position.copy(W),K.quaternion.copy(y.quaternion),K.scale.copy(y.scale),K.castShadow=!0,K.receiveShadow=!0,K.updateMatrixWorld(!0),this.scene.add(K);const H=new di().setFromObject(K),J=new S,he=new S;H.getCenter(J),H.getSize(he);const Me={box:H,center:J,size:he,mesh:K,intact:!0,isSlicedChunk:!0,isRotated:!0,slicedCount:f.slicedCount,originalMat:b,cutGlowMat:L,cutGlowAge:0};e.push(Me);const ke=m%2===0?1:-1,ze=r.clone().multiplyScalar(.55).addScaledVector(c,ke*(.65+Math.random()*.35)).projectOnPlane(l).normalize(),Y=12+Math.random()*7.5,te=ze.multiplyScalar(Y),fe=te.clone().add(new S(0,2.5+Math.random()*2.5,0)),ae=new S().crossVectors(new S(0,1,0),ze);ae.lengthSq()<.01&&ae.set(1,0,0),ae.normalize();const xe=ae.multiplyScalar(.36+Math.random()*.36);if(xe.y+=(Math.random()-.5)*.22,this.chunks.length>=this.maxDynamicChunks){const Ce=this.chunks.shift();Ce&&this.disposeChunk(Ce,e)}this.chunks.push({mesh:K,obs:Me,cutMat:L,vel:fe,slideVel:te,angVel:xe,pauseTimer:.14+Math.min(.08,m*.015),age:0,hasLanded:!1,settled:!1,active:!0}),this.destruction.spawnSkimDebris(G,te.clone().multiplyScalar(2.4),1.45,G.y),u++}return{slicedCount:u,slicePoints:h}}updateMoltenMaterial(e,t){const i=X.clamp(t/7,0,1),n=Math.pow(i,.72);if(n<.45){const s=n/.45;e.color.setRGB(X.lerp(1,.96,s),X.lerp(.88,.48,s),X.lerp(.28,.12,s)),e.emissive.setRGB(1,X.lerp(.72,.34,s),X.lerp(.14,.04,s)),e.emissiveIntensity=X.lerp(2.45,1.35,s)}else{const s=(n-.45)/.55;e.color.setRGB(X.lerp(.96,.28,s),X.lerp(.48,.31,s),X.lerp(.12,.35,s)),e.emissive.setRGB(X.lerp(1,.03,s),X.lerp(.34,.02,s),.02),e.emissiveIntensity=X.lerp(1.35,0,s)}}update(e){for(let t=this.activeGlowObstacles.length-1;t>=0;t--){const i=this.activeGlowObstacles[t];if(!i.cutGlowMat){this.activeGlowObstacles.splice(t,1);continue}i.cutGlowAge=(i.cutGlowAge??0)+e,this.updateMoltenMaterial(i.cutGlowMat,i.cutGlowAge),i.cutGlowAge>=7.2&&this.activeGlowObstacles.splice(t,1)}for(let t=this.chunks.length-1;t>=0;t--){const i=this.chunks[t];if(!i.active){this.chunks.splice(t,1);continue}if(i.age+=e,i.age<=7.4&&this.updateMoltenMaterial(i.cutMat,i.age),!i.settled){if(i.pauseTimer>0?(i.pauseTimer-=e,i.mesh.position.addScaledVector(i.slideVel,e*.16)):(i.vel.y-=30*e,i.mesh.position.addScaledVector(i.vel,e),i.mesh.rotation.x+=i.angVel.x*e,i.mesh.rotation.y+=i.angVel.y*e,i.mesh.rotation.z+=i.angVel.z*e),i.mesh.updateMatrixWorld(!0),i.obs.box.setFromObject(i.mesh),i.obs.box.min.y<0){const n=-i.obs.box.min.y;if(i.mesh.position.y+=n,i.mesh.updateMatrixWorld(!0),i.obs.box.setFromObject(i.mesh),!i.hasLanded&&Math.abs(i.vel.y)>7.5){i.hasLanded=!0;const s=new S(i.mesh.position.x,.25,i.mesh.position.z),a=X.clamp(i.obs.size.length()*.16,4.5,11.5);this.destruction.spawnCrater(s,new S(0,1,0),a),this.audio.playBuildingCollapse(.78)}i.vel.y=Math.abs(i.vel.y)*.14,i.vel.y<1.8&&(i.vel.y=0),i.vel.x*=Math.exp(-5.4*e),i.vel.z*=Math.exp(-5.4*e),i.angVel.multiplyScalar(Math.exp(-6.2*e)),i.vel.lengthSq()<.08&&i.angVel.lengthSq()<.008&&i.pauseTimer<=0&&(i.vel.set(0,0,0),i.angVel.set(0,0,0),i.settled=!0)}i.obs.box.getCenter(i.obs.center),i.obs.box.getSize(i.obs.size)}}}disposeChunk(e,t){if(e.active=!1,this.scene.remove(e.mesh),e.mesh.geometry.dispose(),e.cutMat.dispose(),t){const i=t.indexOf(e.obs);i!==-1&&t.splice(i,1)}}reset(e){for(let t=0;t<this.chunks.length;t++)this.disposeChunk(this.chunks[t],e);this.chunks=[],this.activeGlowObstacles=[];for(let t=e.length-1;t>=0;t--){const i=e[t];if(i.isSlicedChunk){this.scene.remove(i.mesh),i.mesh.geometry.dispose(),i.cutGlowMat&&i.cutGlowMat.dispose(),e.splice(t,1);continue}i.originalGeo&&(i.mesh.geometry.dispose(),i.mesh.geometry=i.originalGeo,i.originalMat&&(i.mesh.material=i.originalMat),i.cutGlowMat&&(i.cutGlowMat.dispose(),i.cutGlowMat=void 0),i.originalBox&&i.box.copy(i.originalBox),i.originalCenter&&i.center.copy(i.originalCenter),i.originalSize&&i.size.copy(i.originalSize),i.originalGeo=void 0,i.originalMat=void 0,i.originalBox=void 0,i.originalCenter=void 0,i.originalSize=void 0,i.slicedCount=0,i.cutGlowAge=0)}}}const jl=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,J0=`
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
`,eg=`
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
`;function tg(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");t.clearRect(0,0,128,128);const i=[[64,64,46,.42],[46,58,32,.34],[82,62,34,.34],[62,46,28,.3],[58,80,30,.28]];for(const[s,a,r,l]of i){const c=t.createRadialGradient(s,a,r*.1,s,a,r);c.addColorStop(0,`rgba(255,255,255,${l})`),c.addColorStop(.55,`rgba(220,224,230,${l*.55})`),c.addColorStop(1,"rgba(200,205,212,0)"),t.fillStyle=c,t.beginPath(),t.arc(s,a,r,0,Math.PI*2),t.fill()}const n=new yr(e);return n.needsUpdate=!0,n}class ig{scene;barriers=[];hitEffects=[];smokePuffs=[];smokeSprites=[];specks=[];quadGeo;wispTex;darkSpeckMesh;brightSpeckMesh;maxSpecks=160;maxSmokePuffs=96;maxPanelsPerTeam=6;dummy=new ft;zeroMat=new qe().makeScale(0,0,0);boltCheckCooldown=new Map;elapsedTime=0;lastPattern=-1;constructor(e){this.scene=e,this.quadGeo=new Et(1,1),this.wispTex=tg();for(let s=0;s<this.maxSmokePuffs;s++){const a=new vr({map:this.wispTex,transparent:!0,opacity:0,depthWrite:!1,color:13949151}),r=new zc(a);r.visible=!1,r.renderOrder=13,e.add(r),this.smokeSprites.push(r),this.smokePuffs.push({active:!1,pos:new S,vel:new S,startScale:1,maxScale:3,rot:0,rotSpeed:0,age:0,maxAge:.45,baseAlpha:.45,color:13949151})}const t=new _t(.11,.11,.11),i=new st({color:1447966}),n=new st({color:16768926,blending:Je,depthWrite:!1});this.darkSpeckMesh=new Rn(t,i,this.maxSpecks),this.darkSpeckMesh.frustumCulled=!1,e.add(this.darkSpeckMesh),this.brightSpeckMesh=new Rn(t,n,this.maxSpecks),this.brightSpeckMesh.frustumCulled=!1,e.add(this.brightSpeckMesh);for(let s=0;s<this.maxSpecks;s++)this.specks.push({active:!1,pos:new S,vel:new S,age:0,maxAge:.35,size:1,bright:!1}),this.darkSpeckMesh.setMatrixAt(s,this.zeroMat),this.brightSpeckMesh.setMatrixAt(s,this.zeroMat);this.darkSpeckMesh.instanceMatrix.needsUpdate=!0,this.brightSpeckMesh.instanceMatrix.needsUpdate=!0}pickNextPattern(){let e=Math.floor(Math.random()*6);return e===this.lastPattern&&(e=(e+1+Math.floor(Math.random()*4))%6),this.lastPattern=e,e}planDefenseForThreat(e,t,i,n,s,a=7792895){const r=this.boltCheckCooldown.get(t)??0;if(this.elapsedTime<r)return!1;const l=n.length();if(l<1)return!1;const c=n.clone().divideScalar(l),h=e.clone().sub(i),u=h.length();if(u>78||u<2.4)return!1;const d=h.dot(c);if(d<=1.2)return!1;const g=i.clone().addScaledVector(c,d).distanceTo(e);if(g>15.5)return!1;let m=null;for(const k of this.barriers){if(k.shatter||k.team!==s)continue;const N=this.rayHitPanelInfo(i,c,d+2.5,k);if(N){if(N.radialDist<=k.radius*.52)return this.boltCheckCooldown.set(t,this.elapsedTime+(u<16?.12:.32)),k.maxAge=Math.max(k.maxAge,k.age+.62),!1;!m&&N.radialDist<=k.radius*1.22&&k.hitCount===0&&k.age<.45&&(m={barrier:k,hitPt:N.point})}}if(m){const k=m.barrier,N=m.hitPt.clone();if(N.y<2.5&&(N.y=2.5),this.isClearOfActivePanels(N,k.radius*1.45,s,k))return k.targetPos.copy(N),k.maxAge=Math.max(k.maxAge,k.age+.65),this.boltCheckCooldown.set(t,this.elapsedTime+.14),!0}const f=Math.max(3.6,Math.min(21.5,d-1.4));let y;d>=30?y=Math.min(f,14.5+Math.random()*6):d>=15?y=X.clamp(d*.64,9.5,f):y=X.clamp(d*.64,3.6,f);const M=y*y,x=Math.min(g*g,M*.72),A=Math.sqrt(Math.max(1.2,M-x)),w=Math.max(1.2,d-A),R=5.95+X.clamp((y-5.5)*.09,0,1.35)+(Math.random()-.5)*.6,b=R*.86,_=[0,3,-3,5.8,-5.4,8.6,-7.8];let L=null;for(const k of _){const N=w+k;if(N<1.1||N>d-1.1)continue;const W=i.clone().addScaledVector(c,N);W.y<2.6&&(W.y=2.6);const G=W.distanceTo(e);if(!(G<3.4||G>23)&&this.isClearOfActivePanels(W,b,s)){L=W;break}}if(!L){const k=Math.max(1,d-Math.min(5.6,d*.56)),N=i.clone().addScaledVector(c,k);N.y<2.5&&(N.y=2.5),L=N}const U=c.clone().negate();return this.createPanel(L,U,{team:s,scale:R,duration:1.12+Math.random()*.32,color:a,shatter:!1,pattern:this.pickNextPattern()}),this.boltCheckCooldown.set(t,this.elapsedTime+.16),!0}planDefenseForBeam(e,t,i,n,s,a,r,l=7792895){const c=i.clone().normalize(),u=e.clone().sub(t).dot(c);if(u<=2.5||u>n+6||t.clone().addScaledVector(c,u).distanceTo(e)>13.4+s)return null;const g=a?Math.max(10.6,s*3.15):X.clamp(s*3.45+1.6,6.2,9.2),v=g*.42,m=this.interceptBeam(t,c,u+1,r);if(m){const A=this.barriers[m.barrierIndex];if(A&&A.radius>=v*.85&&m.point.distanceTo(A.pos)<=A.radius*.65)return A.maxAge=Math.max(A.maxAge,A.age+.36),m}const f=X.clamp(u*.48,4.8,Math.min(18.5,u-2.2)),y=Math.max(2,u-f),M=t.clone().addScaledVector(c,y);M.y<g*.36&&(M.y=g*.36);const x=c.clone().negate();return this.createPanel(M,x,{team:r,scale:g,duration:a?.95:.88,color:l,shatter:!1,pattern:this.pickNextPattern()}),this.interceptBeam(t,c,u+1.5,r)}interceptBeam(e,t,i,n){let s=null,a=1/0;for(let r=0;r<this.barriers.length;r++){const l=this.barriers[r];if(l.shatter||l.team!==n||l.maxAge-l.age<.03)continue;const c=t.dot(l.normal);if(Math.abs(c)<.08)continue;const h=l.pos.clone().sub(e).dot(l.normal)/c;if(h<.5||h>i)continue;const u=e.clone().addScaledVector(t,h);u.distanceTo(l.pos)<=l.radius*.96&&h<a&&(a=h,s={point:u,normal:l.normal.clone(),panelPos:l.pos.clone(),distance:h,barrierIndex:r})}return s}pulseBarrierHit(e,t,i,n){const s=this.barriers[e];s&&!s.shatter&&(s.hitFlash=1,s.hitCount++,s.maxAge=Math.max(s.maxAge,s.age+.34)),this.spawnShieldHitVfx(t,i,n)}shatterBarrierAt(e){const t=this.barriers[e];!t||t.shatter||(t.shatter=!0,t.age=0,t.maxAge=.42,t.hitFlash=1,t.driftVel.copy(t.normal).multiplyScalar(-11),t.mat.uniforms.uShatter.value=1,this.spawnShieldHitVfx(t.pos,t.normal,"heavy"))}interceptBolt(e,t,i,n,s="bolt"){const a=t.clone().sub(e),r=a.length();if(r<1e-5)return null;const l=a.clone().divideScalar(r);let c=null,h=1/0,u=null;for(let d=0;d<this.barriers.length;d++){const p=this.barriers[d];if(p.shatter||p.team!==n||p.maxAge-p.age<.04)continue;const g=l.dot(p.normal);if(Math.abs(g)<.08)continue;const v=p.pos.clone().sub(e).dot(p.normal)/g;if(v<-i*1.1||v>r+i*1.1)continue;const m=e.clone().addScaledVector(l,X.clamp(v,0,r));m.distanceTo(p.pos)<=p.radius*.8+i*.25&&v<h&&(h=v,u=p,c={point:m,normal:p.normal.clone(),panelPos:p.pos.clone(),distance:Math.max(0,v),barrierIndex:d})}return u&&c?(u.hitFlash=1,u.hitCount++,u.maxAge=Math.max(u.maxAge,u.age+.48),this.spawnShieldHitVfx(c.point,c.normal,s),c):null}spawnCluster(e,t,i={}){const n=i.team??"player",s=i.scale??6.2,a=i.duration??.95,r=!!i.shatter,l=i.minSpacing??s*.88,c=t.clone().normalize();let h=e.clone();if(!r&&!this.isClearOfActivePanels(h,l,n)){const u=i.anchorCenter,d=i.shellRadius??(u?e.distanceTo(u):8.5),p=Math.abs(c.y)>.9?new S(1,0,0):new S(0,1,0),g=new S().crossVectors(c,p).normalize(),v=new S().crossVectors(c,g).normalize();for(let m=0;m<12;m++){const f=m/12*Math.PI*2,y=u?u.clone().add(c.clone().addScaledVector(g,Math.cos(f)*.58).addScaledVector(v,Math.sin(f)*.58).normalize().multiplyScalar(d)):e.clone().addScaledVector(g,Math.cos(f)*l).addScaledVector(v,Math.sin(f)*l);if(y.y<2.2&&(y.y=2.2),this.isClearOfActivePanels(y,l,n)){h=y;break}}}return this.createPanel(h,c,{team:n,scale:s,duration:a,color:i.color??7792895,shatter:r,pattern:i.pattern??this.pickNextPattern()}),r&&this.spawnShieldHitVfx(h,c,"heavy"),h}spawnShieldHitVfx(e,t,i="bolt"){const n=t.clone().normalize(),s=e.clone().addScaledVector(n,.14),a=i==="bolt"?0:i==="beam"?1:2,r=new $e({transparent:!0,depthWrite:!1,side:Ke,blending:Je,uniforms:{uProgress:{value:0},uSeed:{value:Math.random()*50},uMode:{value:a}},vertexShader:jl,fragmentShader:eg}),l=new bt;l.position.copy(s),l.lookAt(s.clone().add(n)),l.renderOrder=14;const c=new le(this.quadGeo,r);c.rotation.z=Math.random()*Math.PI*2,l.add(c),this.scene.add(l);const h=i==="bolt"?1.45:i==="beam"?2.6:2.2,u=i==="bolt"?4.2:i==="beam"?7.6:6.2,d=i==="bolt"?.27:i==="beam"?.23:.3;c.scale.setScalar(h),this.hitEffects.push({group:l,kind:i,flashMesh:c,flashMat:r,age:0,maxAge:d,baseScale:h,maxScale:u});const p=Math.abs(n.y)>.9?new S(1,0,0):new S(0,1,0),g=new S().crossVectors(n,p).normalize(),v=new S().crossVectors(n,g).normalize(),m=i==="bolt"?3:i==="beam"?2:4,f=i==="beam"?12381951:i==="heavy"?16770226:13291736;for(let x=0;x<m;x++){const A=Math.random()*Math.PI*2,w=(i==="bolt"?3.2:5.6)+Math.random()*3.8,C=n.clone().multiplyScalar(1.8+Math.random()*2.4).addScaledVector(g,Math.cos(A)*w).addScaledVector(v,Math.sin(A)*w);this.spawnSmokeWisp(s.clone().addScaledVector(g,(Math.random()-.5)*.4).addScaledVector(v,(Math.random()-.5)*.4),C,i==="heavy"?1.35:.85,i==="heavy"?4.6:2.95,i==="bolt"?.48+Math.random()*.22:.54+Math.random()*.22,i==="bolt"?.44:.52,f)}const y=i==="bolt"?13:i==="beam"?16:22;let M=0;for(let x=0;x<this.specks.length&&M<y;x++){const A=this.specks[x];if(A.active)continue;const w=Math.random()*Math.PI*2,C=(i==="bolt"?6:10)+Math.random()*(i==="bolt"?10.5:15),R=(i==="bolt"?2.4:5.2)+Math.random()*5;A.active=!0,A.pos.copy(s).addScaledVector(g,(Math.random()-.5)*.35).addScaledVector(v,(Math.random()-.5)*.35),A.vel.copy(n).multiplyScalar(R).addScaledVector(g,Math.cos(w)*C).addScaledVector(v,Math.sin(w)*C),A.age=0,A.maxAge=.28+Math.random()*.28,A.bright=i==="beam"?M%2===0:M%3===0,A.size=A.bright?.58+Math.random()*.48:.62+Math.random()*.62,M++}}spawnSmokeWisp(e,t,i,n,s,a,r){for(let l=0;l<this.smokePuffs.length;l++){const c=this.smokePuffs[l];if(!c.active){c.active=!0,c.pos.copy(e),c.vel.copy(t),c.startScale=i,c.maxScale=n,c.rot=Math.random()*Math.PI*2,c.rotSpeed=(Math.random()-.5)*1.4,c.age=0,c.maxAge=s,c.baseAlpha=a,c.color=r;return}}}createPanel(e,t,i){if(!i.shatter){let r=0,l=-1;for(let c=0;c<this.barriers.length;c++){const h=this.barriers[c];!h.shatter&&h.team===i.team&&(r++,l===-1&&(l=c))}if(r>=this.maxPanelsPerTeam&&l!==-1){const c=this.barriers[l];c.maxAge=Math.min(c.maxAge,c.age+.24)}}const n=Math.random()*50,s=new $e({transparent:!0,depthWrite:!1,side:Ke,blending:bi,uniforms:{uAge:{value:0},uMaxAge:{value:i.duration},uHitFlash:{value:i.shatter?1:.26},uShatter:{value:i.shatter?1:0},uSeed:{value:n},uPattern:{value:i.pattern},uColor:{value:new _e(i.color)}},vertexShader:jl,fragmentShader:J0}),a=new le(this.quadGeo,s);if(a.position.copy(e),a.scale.setScalar(i.scale*1.18),a.lookAt(e.clone().add(t)),a.rotateZ(Math.floor(Math.random()*6)*(Math.PI/3)),a.renderOrder=12,this.scene.add(a),this.barriers.push({mesh:a,mat:s,pos:e.clone(),targetPos:e.clone(),normal:t.clone().normalize(),radius:i.scale*.48,team:i.team,age:0,maxAge:i.duration,hitFlash:i.shatter?1:.26,hitCount:0,shatter:i.shatter,driftVel:i.shatter?t.clone().multiplyScalar(-9.5):new S,seed:n,pattern:i.pattern}),this.barriers.length>16){const r=this.barriers.shift();this.scene.remove(r.mesh),r.mat.dispose()}}rayHitPanelInfo(e,t,i,n){const s=t.dot(n.normal);if(Math.abs(s)<.08)return null;const a=n.pos.clone().sub(e).dot(n.normal)/s;if(a<0||a>i)return null;const r=e.clone().addScaledVector(t,a);return{point:r,radialDist:r.distanceTo(n.pos)}}isClearOfActivePanels(e,t,i,n){const s=t*t;for(const a of this.barriers)if(!(a===n||a.shatter||a.team!==i)&&a.pos.distanceToSquared(e)<s)return!1;return!0}update(e){this.elapsedTime+=e;const t=1-Math.exp(-16*e);for(let s=this.barriers.length-1;s>=0;s--){const a=this.barriers[s];if(a.age+=e,a.hitFlash=Math.max(0,a.hitFlash-e*6.5),a.age>=a.maxAge){this.scene.remove(a.mesh),a.mat.dispose(),this.barriers.splice(s,1);continue}a.mat.uniforms.uAge.value=a.age,a.mat.uniforms.uMaxAge.value=a.maxAge,a.mat.uniforms.uHitFlash.value=a.hitFlash,a.shatter?(a.mesh.position.addScaledVector(a.driftVel,e),a.pos.copy(a.mesh.position)):(a.pos.lerp(a.targetPos,t),a.mesh.position.copy(a.pos))}this.boltCheckCooldown.size>320&&this.boltCheckCooldown.clear();for(let s=this.hitEffects.length-1;s>=0;s--){const a=this.hitEffects[s];if(a.age+=e,a.age>=a.maxAge){this.scene.remove(a.group),a.flashMat.dispose(),this.hitEffects.splice(s,1);continue}const r=a.age/a.maxAge,l=1-Math.pow(1-r,2.8);a.flashMesh.scale.setScalar(X.lerp(a.baseScale,a.maxScale,l)),a.flashMat.uniforms.uProgress.value=r}for(let s=0;s<this.smokePuffs.length;s++){const a=this.smokePuffs[s],r=this.smokeSprites[s];if(!a.active){r.visible=!1;continue}if(a.age+=e,a.age>=a.maxAge){a.active=!1,r.visible=!1;continue}a.vel.multiplyScalar(Math.exp(-3.2*e)),a.pos.addScaledVector(a.vel,e),a.rot+=a.rotSpeed*e;const l=a.age/a.maxAge,c=1-Math.pow(1-l,2.4),h=X.lerp(a.startScale,a.maxScale,c),u=l<.16?l/.16*a.baseAlpha:(1-(l-.16)/.84)*a.baseAlpha;r.visible=!0,r.position.copy(a.pos),r.scale.set(h,h,1),r.material.rotation=a.rot,r.material.color.setHex(a.color),r.material.opacity=Math.max(0,u)}let i=0,n=0;for(let s=0;s<this.specks.length;s++){const a=this.specks[s];if(!a.active)continue;if(a.age+=e,a.age>=a.maxAge){a.active=!1;continue}a.vel.y-=8.5*e,a.vel.multiplyScalar(Math.exp(-3.4*e)),a.pos.addScaledVector(a.vel,e);const r=a.age/a.maxAge,l=a.size*(1-r);this.dummy.position.copy(a.pos),this.dummy.rotation.set(a.age*10,a.age*7,0),this.dummy.scale.setScalar(Math.max(.05,l)),this.dummy.updateMatrix(),a.bright?this.brightSpeckMesh.setMatrixAt(n++,this.dummy.matrix):this.darkSpeckMesh.setMatrixAt(i++,this.dummy.matrix)}for(let s=i;s<this.maxSpecks;s++)this.darkSpeckMesh.setMatrixAt(s,this.zeroMat);for(let s=n;s<this.maxSpecks;s++)this.brightSpeckMesh.setMatrixAt(s,this.zeroMat);this.darkSpeckMesh.instanceMatrix.needsUpdate=!0,this.brightSpeckMesh.instanceMatrix.needsUpdate=!0}reset(){for(const e of this.barriers)this.scene.remove(e.mesh),e.mat.dispose();this.barriers.length=0,this.boltCheckCooldown.clear();for(const e of this.hitEffects)this.scene.remove(e.group),e.flashMat.dispose();this.hitEffects.length=0;for(let e=0;e<this.smokePuffs.length;e++)this.smokePuffs[e].active=!1,this.smokeSprites[e].visible=!1;for(let e=0;e<this.specks.length;e++)this.specks[e].active=!1,this.darkSpeckMesh.setMatrixAt(e,this.zeroMat),this.brightSpeckMesh.setMatrixAt(e,this.zeroMat);this.darkSpeckMesh.instanceMatrix.needsUpdate=!0,this.brightSpeckMesh.instanceMatrix.needsUpdate=!0}}const ng=`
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
`,sg=`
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
`,ag=`
  varying vec3 vNormalView;
  varying vec3 vViewPos;
  void main() {
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormalView = normalize(normalMatrix * normal);
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`,og=`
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
`,rg=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,lg=`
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
`;class cg{scene;explosions=[];sphereGeo;ringGeo;spikeGeo;smokeGeo;quadGeo;constructor(e){this.scene=e,this.sphereGeo=new fs(1,2),this.ringGeo=new On(.76,1,28),this.spikeGeo=new Pn(.055,1,4),this.spikeGeo.translate(0,.5,0),this.smokeGeo=new fs(.72,1),this.quadGeo=new Et(2,2)}spawn(e,t=4.5,i=.72,n="classic"){const s=n==="energy_clash",a=new bt;a.position.copy(e);const r=new $e({transparent:!0,depthWrite:!0,uniforms:{uProgress:{value:0},uSeed:{value:Math.random()*50},uEnergyStyle:{value:s?1:0}},vertexShader:ng,fragmentShader:sg}),l=new bt,c=new le(this.sphereGeo,r);if(c.scale.setScalar(s?1.18:1.05),l.add(c),!s){const x=[[.65,.35,.2,.78],[-.62,.28,-.25,.74],[.18,.75,-.35,.72],[-.25,-.32,.58,.66],[.2,.15,-.62,.64]];for(const[A,w,C,R]of x){const b=new le(this.sphereGeo,r);b.position.set(A,w,C),b.scale.setScalar(R),l.add(b)}}a.add(l);let h=null,u=null;t>=3.2&&(u=new $e({transparent:!0,depthWrite:!1,side:Ke,blending:Je,uniforms:{uProgress:{value:0},uSeed:{value:Math.random()*50},uTint:{value:new _e(s?13809919:16765562)}},vertexShader:rg,fragmentShader:lg}),h=new le(this.quadGeo,u),h.scale.setScalar(4.4),h.renderOrder=16,a.add(h));const d=new st({color:s?15258879:16770206,transparent:!0,opacity:.92,side:Ke,blending:Je,depthWrite:!1}),p=new le(this.ringGeo,d);p.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,0),a.add(p);const g=new bt,v=new st({color:s?15919359:16776416,transparent:!0,opacity:.96,blending:Je,depthWrite:!1}),m=s?26:22;for(let x=0;x<m;x++){const A=new le(this.spikeGeo,v),w=new S(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize();A.quaternion.setFromUnitVectors(new S(0,1,0),w),x<(s?18:12)?A.scale.set(.6+Math.random()*.45,(s?3.8:3.2)+Math.random()*3,.6):(A.position.copy(w).multiplyScalar(1.3+Math.random()*1.1),A.scale.set(1.45,.65+Math.random()*.55,1.45)),g.add(A)}a.add(g);const f=new bt,y=new $e({transparent:!0,depthWrite:!1,uniforms:{uOpacity:{value:s?.92:.76},uBaseCol:{value:new _e(s?7030168:6046322)},uRimCol:{value:new _e(s?2232123:1970985)}},vertexShader:ag,fragmentShader:og}),M=s?16:12;for(let x=0;x<M;x++){const A=new le(this.smokeGeo,y),w=x/M*Math.PI*2+Math.random()*.4,C=(Math.random()-.25)*1.15,R=s?1.28:1.15;A.position.set(Math.cos(w)*Math.cos(C)*R,Math.sin(C)*1,Math.sin(w)*Math.cos(C)*R),A.scale.setScalar((s?.64:.52)+Math.random()*.55),f.add(A)}a.add(f),a.scale.setScalar(t*.25),this.scene.add(a),this.explosions.push({group:a,style:n,coreMat:r,coreGroup:l,starburstMesh:h,starburstMat:u,ringMesh:p,ringMat:d,spikesMesh:g,smokeGroup:f,smokeMat:y,age:0,maxAge:i,scale:t})}update(e,t){for(let i=this.explosions.length-1;i>=0;i--){const n=this.explosions[i];if(n.age+=e,n.age>=n.maxAge){this.scene.remove(n.group),n.coreMat.dispose(),n.ringMat.dispose(),n.smokeMat.dispose(),n.starburstMat?.dispose();const c=n.spikesMesh.children[0];c&&c.material.dispose(),this.explosions.splice(i,1);continue}const s=n.age/n.maxAge,a=1-Math.pow(1-Math.min(1,s*1.6),4);if(n.group.scale.setScalar(n.scale*(.28+a*.95)),n.coreMat.uniforms.uProgress.value=s,n.starburstMesh&&n.starburstMat){const c=Math.min(1,s/.24);n.starburstMesh.visible=c<.99,n.starburstMesh.visible&&(t&&n.starburstMesh.lookAt(t),n.starburstMesh.scale.setScalar(3.2+c*3.8),n.starburstMat.uniforms.uProgress.value=c)}n.ringMesh.scale.setScalar(1+s*3.6),n.ringMat.opacity=Math.max(0,(1-s*1.55)*.9);const r=Math.min(1,s*2.45);n.spikesMesh.scale.setScalar(.5+r*1.75),n.spikesMesh.visible=r<.98;const l=n.spikesMesh.children[0].material;l.opacity=Math.max(0,1-r),n.smokeGroup.scale.setScalar(.85+s*(n.style==="energy_clash"?1.35:1.15)),n.smokeGroup.position.y=s*.85,n.smokeMat.uniforms.uOpacity.value=Math.max(0,(1-s)*(n.style==="energy_clash"?.92:.72))}}reset(){for(const e of this.explosions){this.scene.remove(e.group),e.coreMat.dispose(),e.ringMat.dispose(),e.smokeMat.dispose(),e.starburstMat?.dispose();const t=e.spikesMesh.children[0];t&&t.material.dispose()}this.explosions.length=0}}const Zl=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,hg=`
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
`,ug=`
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
`;class dg{scene;rings=[];clashBursts=[];windStreaks=[];quadGeo;streakMesh;maxStreaks=48;dummy=new ft;zeroMat=new qe().makeScale(0,0,0);constructor(e){this.scene=e,this.quadGeo=new Et(2,2);const t=new _t(.055,.055,1),i=new st({color:16777215,transparent:!0,opacity:.68,depthWrite:!1});this.streakMesh=new Rn(t,i,this.maxStreaks),this.streakMesh.frustumCulled=!1,e.add(this.streakMesh);for(let n=0;n<this.maxStreaks;n++)this.windStreaks.push({active:!1,pos:new S,vel:new S,length:6,age:0,maxAge:.25}),this.streakMesh.setMatrixAt(n,this.zeroMat);this.streakMesh.instanceMatrix.needsUpdate=!0}spawn(e,t,i=10.5){const n=t.clone().normalize();for(let s=0;s<2;s++){const a=new $e({transparent:!0,depthWrite:!1,side:Ke,uniforms:{uProgress:{value:0},uSeed:{value:Math.random()*50}},vertexShader:Zl,fragmentShader:hg}),r=new le(this.quadGeo,a);r.position.copy(e).addScaledVector(n,s===0?.4:-2),r.lookAt(r.position.clone().add(n)),r.rotateZ(Math.random()*Math.PI*2),r.scale.setScalar(.8),r.renderOrder=10,this.scene.add(r),this.rings.push({mesh:r,material:a,age:0,maxAge:s===0?.32:.24,maxScale:s===0?i:i*.62})}}spawnClashStarburst(e,t,i=7.5){const n=new $e({transparent:!0,depthWrite:!1,side:Ke,uniforms:{uProgress:{value:0},uSeed:{value:Math.random()*50}},vertexShader:Zl,fragmentShader:ug}),s=new le(this.quadGeo,n);s.position.copy(e),s.lookAt(t),s.rotateZ(Math.random()*Math.PI*2),s.scale.setScalar(i*.45),s.renderOrder=15,this.scene.add(s),this.clashBursts.push({mesh:s,material:n,age:0,maxAge:.16,maxScale:i})}spawnWindStreak(e,t){const i=t.length();if(i<32)return;const n=t.clone().divideScalar(i),s=Math.abs(n.y)>.9?new S(1,0,0):new S(0,1,0),a=new S().crossVectors(n,s).normalize(),r=new S().crossVectors(a,n).normalize();for(let l=0;l<this.windStreaks.length;l++){const c=this.windStreaks[l];if(!c.active){c.active=!0;const h=Math.random()*Math.PI*2,u=4.5+Math.random()*16;c.pos.copy(e).addScaledVector(n,14+Math.random()*24).addScaledVector(a,Math.cos(h)*u).addScaledVector(r,Math.sin(h)*u*.7),c.vel.copy(n).multiplyScalar(-i*.65),c.length=5.5+Math.random()*9,c.age=0,c.maxAge=.18+Math.random()*.14;return}}}update(e){for(let i=this.rings.length-1;i>=0;i--){const n=this.rings[i];if(n.age+=e,n.age>=n.maxAge){this.scene.remove(n.mesh),n.material.dispose(),this.rings.splice(i,1);continue}const s=n.age/n.maxAge,r=.8+(1-Math.pow(1-s,3))*n.maxScale;n.mesh.scale.set(r,r,1),n.material.uniforms.uProgress.value=s}for(let i=this.clashBursts.length-1;i>=0;i--){const n=this.clashBursts[i];if(n.age+=e,n.age>=n.maxAge){this.scene.remove(n.mesh),n.material.dispose(),this.clashBursts.splice(i,1);continue}const s=n.age/n.maxAge,a=1-Math.pow(1-s,2.5);n.mesh.scale.setScalar(n.maxScale*(.4+a*.9)),n.material.uniforms.uProgress.value=s}let t=0;for(let i=0;i<this.windStreaks.length;i++){const n=this.windStreaks[i];if(!n.active)continue;if(n.age+=e,n.age>=n.maxAge){n.active=!1;continue}n.pos.addScaledVector(n.vel,e);const s=n.age/n.maxAge,a=Math.sin(s*Math.PI);this.dummy.position.copy(n.pos),this.dummy.lookAt(n.pos.clone().add(n.vel)),this.dummy.scale.set(a,a,n.length*a),this.dummy.updateMatrix(),this.streakMesh.setMatrixAt(t++,this.dummy.matrix)}for(let i=t;i<this.maxStreaks;i++)this.streakMesh.setMatrixAt(i,this.zeroMat);this.streakMesh.instanceMatrix.needsUpdate=!0}reset(){for(const e of this.rings)this.scene.remove(e.mesh),e.material.dispose();this.rings.length=0;for(const e of this.clashBursts)this.scene.remove(e.mesh),e.material.dispose();this.clashBursts.length=0;for(let e=0;e<this.windStreaks.length;e++)this.windStreaks[e].active=!1,this.streakMesh.setMatrixAt(e,this.zeroMat);this.streakMesh.instanceMatrix.needsUpdate=!0}}class fg{scene;chargeGroup;chargeLineMesh;chargeLineMat;chargeRingMesh;chargeRingMat;waves=[];rings=[];cutMarks=[];slashWaveGeo;shockRingGeo;cutMarkGeo;elapsed=0;constructor(e){this.scene=e,this.chargeGroup=new bt,this.chargeGroup.visible=!1;const t=new Et(16,.56);this.chargeLineMat=new $e({transparent:!0,depthWrite:!1,depthTest:!1,side:Ke,blending:Je,uniforms:{uTime:{value:0},uCharge:{value:0},uOvercharge:{value:0}},vertexShader:`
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
      `}),this.chargeLineMesh=new le(t,this.chargeLineMat),this.chargeLineMesh.renderOrder=18,this.chargeGroup.add(this.chargeLineMesh);const i=new Et(5.8,5.8);this.chargeRingMat=new $e({transparent:!0,depthWrite:!1,depthTest:!1,side:Ke,blending:Je,uniforms:{uTime:{value:0},uCharge:{value:0}},vertexShader:`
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
      `}),this.chargeRingMesh=new le(i,this.chargeRingMat),this.chargeRingMesh.renderOrder=17,this.chargeGroup.add(this.chargeRingMesh),e.add(this.chargeGroup),this.slashWaveGeo=new Et(126,58),this.shockRingGeo=new Et(2,2),this.cutMarkGeo=new Et(26,1.15)}setChargePreview(e,t,i,n,s,a){if(this.chargeGroup.visible=e,!e)return;const r=i.clone().normalize(),l=n.clone().normalize(),c=new S().crossVectors(r,l).normalize(),h=new S().crossVectors(c,r).normalize(),u=new qe().makeBasis(c,h,r.clone().negate());this.chargeGroup.position.copy(t),this.chargeGroup.quaternion.setFromRotationMatrix(u),this.chargeLineMat.uniforms.uCharge.value=s,this.chargeLineMat.uniforms.uOvercharge.value=a?1:0,this.chargeRingMat.uniforms.uCharge.value=s}spawnReleaseSlash(e,t,i,n){const s=t.clone().normalize(),a=i.clone().normalize(),r=new S().crossVectors(s,a).normalize(),l=new S().crossVectors(r,s).normalize(),c=new $e({transparent:!0,depthWrite:!1,side:Ke,blending:Je,uniforms:{uProgress:{value:0}},vertexShader:`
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
      `}),h=new le(this.slashWaveGeo,c),u=new qe().makeBasis(r,s,l);h.quaternion.setFromRotationMatrix(u),h.position.copy(e).addScaledVector(s,14),this.scene.add(h),this.waves.push({mesh:h,mat:c,origin:e.clone(),dir:s,age:0,maxAge:.44});const d=e.clone().addScaledVector(s,16),p=new qe().makeBasis(r,s,l);for(let g=0;g<3;g++){const v=new $e({transparent:!0,depthWrite:!1,side:Ke,blending:Je,uniforms:{uProgress:{value:0},uTint:{value:new _e(g===0?16777215:g===1?6482175:16734834)}},vertexShader:`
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
        `}),m=new le(this.shockRingGeo,v);m.position.copy(d).addScaledVector(l,(g-1)*.75),m.quaternion.setFromRotationMatrix(p),m.visible=!1,this.scene.add(m),this.rings.push({mesh:m,mat:v,age:0,delay:g*.045,maxAge:.46+g*.06,startScale:5.5+g*2.5,endScale:128+g*32})}for(let g=0;g<n.length;g++)this.spawnSeveranceFlash(n[g],r,l,1.2)}spawnSeveranceFlash(e,t,i,n=1){const s=new st({color:16771205,transparent:!0,opacity:1,side:Ke,blending:Je,depthWrite:!1}),a=new le(this.cutMarkGeo,s),r=new S().crossVectors(t,i).normalize(),l=new qe().makeBasis(t,i,r);a.quaternion.setFromRotationMatrix(l),a.position.copy(e),a.scale.set(n*1.4,n,1),this.scene.add(a),this.cutMarks.push({mesh:a,mat:s,age:0,maxAge:.34})}update(e){this.elapsed+=e,this.chargeLineMat.uniforms.uTime.value=this.elapsed,this.chargeRingMat.uniforms.uTime.value=this.elapsed;for(let t=this.waves.length-1;t>=0;t--){const i=this.waves[t];i.age+=e;const n=X.clamp(i.age/i.maxAge,0,1),s=16+n*380;i.mesh.position.copy(i.origin).addScaledVector(i.dir,s),i.mesh.scale.set(1+n*1.15,1+n*.55,1),i.mat.uniforms.uProgress.value=n,i.age>=i.maxAge&&(this.scene.remove(i.mesh),i.mat.dispose(),this.waves.splice(t,1))}for(let t=this.rings.length-1;t>=0;t--){const i=this.rings[t];if(i.delay>0){i.delay-=e;continue}i.mesh.visible=!0,i.age+=e;const n=X.clamp(i.age/i.maxAge,0,1),s=1-Math.pow(1-n,3),a=X.lerp(i.startScale,i.endScale,s);i.mesh.scale.setScalar(a),i.mat.uniforms.uProgress.value=n,i.age>=i.maxAge&&(this.scene.remove(i.mesh),i.mat.dispose(),this.rings.splice(t,1))}for(let t=this.cutMarks.length-1;t>=0;t--){const i=this.cutMarks[t];i.age+=e;const n=X.clamp(i.age/i.maxAge,0,1);i.mat.opacity=1-n,i.mesh.scale.x*=1+e*3.8,i.mesh.scale.y=Math.max(.08,(1-n)*1.2),i.age>=i.maxAge&&(this.scene.remove(i.mesh),i.mat.dispose(),this.cutMarks.splice(t,1))}}reset(){this.chargeGroup.visible=!1;for(const e of this.waves)this.scene.remove(e.mesh),e.mat.dispose();this.waves=[];for(const e of this.rings)this.scene.remove(e.mesh),e.mat.dispose();this.rings=[];for(const e of this.cutMarks)this.scene.remove(e.mesh),e.mat.dispose();this.cutMarks=[]}}class br{maxPoints;baseWidth;points=[];ages=[];maxAge;geometry;positions;uvs;material;mesh;lastEmitPos=new S;hasEmitted=!1;minSpacing;constructor(e,t){this.maxPoints=t?.maxPoints??56,this.baseWidth=t?.width??.42,this.maxAge=t?.maxAge??.58,this.minSpacing=t?.minSpacing??.42;const i=this.maxPoints*2;this.positions=new Float32Array(i*3),this.uvs=new Float32Array(i*2);const n=[];for(let a=0;a<this.maxPoints-1;a++){const r=a*2,l=r+1,c=r+2,h=r+3;n.push(r,l,c,l,h,c)}this.geometry=new dt,this.geometry.setAttribute("position",new Ct(this.positions,3)),this.geometry.setAttribute("uv",new Ct(this.uvs,2)),this.geometry.setIndex(n),this.geometry.setDrawRange(0,0);const s=new _e(t?.color??16777215);this.material=new $e({transparent:!0,depthWrite:!1,side:Ke,blending:bi,uniforms:{uColor:{value:s},uIntensity:{value:1.45},uFade:{value:1}},vertexShader:`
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
      `}),this.mesh=new le(this.geometry,this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,e.add(this.mesh)}addPoint(e){if(!this.hasEmitted){this.points.unshift(e.clone()),this.ages.unshift(0),this.lastEmitPos.copy(e),this.hasEmitted=!0;return}e.distanceToSquared(this.lastEmitPos)>=this.minSpacing*this.minSpacing?(this.points.unshift(e.clone()),this.ages.unshift(0),this.lastEmitPos.copy(e),this.points.length>this.maxPoints&&(this.points.pop(),this.ages.pop())):this.points.length>0&&(this.points[0].copy(e),this.ages[0]=0)}update(e,t){for(let r=this.ages.length-1;r>=0;r--)this.ages[r]+=e,this.ages[r]>=this.maxAge&&r>0&&(this.ages.splice(r,1),this.points.splice(r,1));const i=this.points.length;if(i<2){this.geometry.setDrawRange(0,0);return}const n=new S,s=new S,a=new S;for(let r=0;r<i;r++){const l=this.points[r];r===0?n.subVectors(this.points[0],this.points[1]):r===i-1?n.subVectors(this.points[r-1],this.points[r]):n.subVectors(this.points[r-1],this.points[r+1]),n.lengthSq()<1e-6&&n.set(0,0,1),n.normalize(),s.subVectors(t,l).normalize(),a.crossVectors(n,s),a.lengthSq()<1e-6&&a.set(0,1,0),a.normalize();const c=r/(i-1),h=Math.min(1,this.ages[r]/this.maxAge),u=Math.max(0,1-Math.max(c,h)),d=this.baseWidth*(.12+.88*Math.pow(u,.72)),p=r*2;this.positions[p*3]=l.x+a.x*d,this.positions[p*3+1]=l.y+a.y*d,this.positions[p*3+2]=l.z+a.z*d,this.positions[(p+1)*3]=l.x-a.x*d,this.positions[(p+1)*3+1]=l.y-a.y*d,this.positions[(p+1)*3+2]=l.z-a.z*d,this.uvs[p*2]=Math.max(c,h),this.uvs[p*2+1]=0,this.uvs[(p+1)*2]=Math.max(c,h),this.uvs[(p+1)*2+1]=1}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.uv.needsUpdate=!0,this.geometry.setDrawRange(0,(i-1)*6)}setFade(e){this.material.uniforms.uFade.value=X.clamp(e,0,1)}clear(){this.points.length=0,this.ages.length=0,this.hasEmitted=!1,this.geometry.setDrawRange(0,0)}dispose(e){e.remove(this.mesh),this.geometry.dispose(),this.material.dispose()}}const pg=`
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
`,mg=`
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
`,_n=`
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
`,gg=`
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
`,vg=`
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
`,xg=`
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
`,yg=`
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
`,Mg=`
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
`,Sg=`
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
`;class _g{scene;world;destruction;explosions;audio;bolts=[];beams=[];nextId=1;globalTime=0;teardropCoreGeo;teardropSheathGeo;lanceCoreGeo;lanceSheathGeo;wakeConeGeo;collarRingGeo;pinkOrbCoreGeo;pinkOrbHaloGeo;orbCoreGeo;orbShellGeo;meteorRockGeo;meteorFlameConeGeo;meteorMachRingGeo;beamCylGeo;flareGeo;muzzleRingGeo;sharedShaderMats=[];matFireCore;matFireCel;matFireSheath;matArcaneCore;matArcaneCel;matArcaneSheath;matArcaneRing;matPinkCore;matPinkSheath;matPinkRing;matCurvedCore;matCurvedCel;matCurvedSheath;matOrbCore;matOrbShell;matMeteorRock;matMeteorRing;onBeamImpact;hexShields;clashActive=!1;clashPlayerBeam=null;clashBossBeam=null;clashProgress=.5;clashElapsed=0;clashMaxDuration=2.6;clashPulseTimer=0;clashPoint=new S;clashGroup;clashAuraMat;clashRing1;clashRing2;clashSpikes;constructor(e,t,i,n,s,a,r){this.scene=e,this.world=t,this.destruction=i,this.explosions=n,this.audio=s,this.onBeamImpact=a,this.hexShields=r,this.teardropCoreGeo=this.buildTeardropGeometry(.42,.72,1.95,14),this.teardropSheathGeo=this.buildTeardropGeometry(.84,1.05,3.05,18),this.lanceCoreGeo=new ps(.44,1),this.lanceCoreGeo.scale(.48,.48,3.4),this.lanceSheathGeo=new Pn(.68,4.4,8,1,!0),this.lanceSheathGeo.rotateX(Math.PI/2),this.lanceSheathGeo.translate(0,0,-.4),this.wakeConeGeo=new Pn(.68,4.5,8,1,!0),this.wakeConeGeo.rotateX(-Math.PI/2),this.wakeConeGeo.translate(0,0,-1.9),this.collarRingGeo=new Qi(.72,.065,6,18),this.pinkOrbCoreGeo=new ai(.55,12,10),this.pinkOrbHaloGeo=new ai(1.05,12,10),this.orbCoreGeo=new ai(1,20,14),this.orbShellGeo=new ai(1.56,20,14),this.meteorRockGeo=new fs(.92,1),this.meteorFlameConeGeo=this.buildTeardropGeometry(1.36,1.48,5.1,18),this.meteorMachRingGeo=new Qi(1.52,.11,8,24),this.beamCylGeo=new Ma(1,1,1,16,1,!0),this.beamCylGeo.rotateX(Math.PI/2),this.beamCylGeo.translate(0,0,.5),this.flareGeo=new ai(1,12,10),this.muzzleRingGeo=new On(.75,1.05,24),this.matFireCore=new st({color:16777192}),this.matFireCel=this.makeCelFireMat(16777183,16743944,14162692,26),this.matFireSheath=this.makePlasmaMat(16776416,16755238,16729364,24),this.matArcaneCore=new st({color:16777215}),this.matArcaneCel=this.makeCelFireMat(16056319,2541311,739540,34),this.matArcaneSheath=this.makePlasmaMat(15793919,3858687,1602815,34),this.matArcaneRing=new st({color:11991807,transparent:!0,opacity:.85,blending:Je,depthWrite:!1}),this.matPinkCore=new st({color:16773375}),this.matPinkSheath=this.makePlasmaMat(16766719,15224063,7284991,26),this.matPinkRing=new st({color:16744682,transparent:!0,opacity:.85,blending:Je,depthWrite:!1}),this.matCurvedCore=new st({color:16776416}),this.matCurvedCel=this.makeCelFireMat(16775368,16739084,13112838,30),this.matCurvedSheath=this.makePlasmaMat(16774840,16746524,16723984,28),this.matOrbCore=new $e({uniforms:{uTime:{value:0}},vertexShader:_n,fragmentShader:xg}),this.matOrbShell=new $e({transparent:!0,depthWrite:!1,blending:Je,side:hi,uniforms:{uRimColor:{value:new _e(16736168)},uTime:{value:0}},vertexShader:_n,fragmentShader:yg}),this.sharedShaderMats.push(this.matOrbCore,this.matOrbShell),this.matMeteorRock=new $e({uniforms:{uTime:{value:0}},vertexShader:_n,fragmentShader:Mg}),this.matMeteorRing=new st({color:16765562,transparent:!0,opacity:.9,blending:Je,depthWrite:!1}),this.sharedShaderMats.push(this.matMeteorRock),this.clashGroup=new bt,this.clashGroup.visible=!1,this.clashGroup.renderOrder=15;const l=new le(new ai(2.1,18,14),new st({color:16775334}));this.clashGroup.add(l),this.clashAuraMat=new $e({transparent:!0,depthWrite:!1,blending:Je,side:Ke,uniforms:{uTime:{value:0},uProgress:{value:.5}},vertexShader:_n,fragmentShader:Sg});const c=new le(new ai(3.75,20,14),this.clashAuraMat);this.clashGroup.add(c);const h=new Qi(4.4,.2,8,32);this.clashRing1=new le(h,new st({color:15125503,transparent:!0,opacity:.92,blending:Je,depthWrite:!1})),this.clashRing2=new le(h,new st({color:16770168,transparent:!0,opacity:.88,blending:Je,depthWrite:!1})),this.clashRing2.rotation.x=Math.PI*.5,this.clashGroup.add(this.clashRing1,this.clashRing2),this.clashSpikes=new bt;const u=new Pn(.16,8.8,4);u.translate(0,4.4,0);const d=new st({color:16051199,transparent:!0,opacity:.92,blending:Je,depthWrite:!1});for(let p=0;p<16;p++){const g=new le(u,d),v=new S(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize();g.quaternion.setFromUnitVectors(new S(0,1,0),v),g.scale.set(.8+Math.random()*.6,.75+Math.random()*.75,.8+Math.random()*.6),this.clashSpikes.add(g)}this.clashGroup.add(this.clashSpikes),e.add(this.clashGroup)}buildTeardropGeometry(e,t,i,n){const s=[];for(let c=0;c<=10;c++){const h=c/10,u=e*Math.pow(h,1.38),d=-i*(1-h);s.push(new Re(Math.max(5e-4,u),d))}const r=8;for(let c=1;c<=r;c++){const h=c/r*(Math.PI*.5),u=Math.max(5e-4,Math.cos(h)*e),d=Math.sin(h)*t;s.push(new Re(u,d))}const l=new Mr(s,n);return l.rotateX(Math.PI/2),l}makeCelFireMat(e,t,i,n){const s=new $e({transparent:!0,depthWrite:!0,blending:bi,side:hi,uniforms:{uTime:{value:0},uCoreColor:{value:new _e(e)},uMidColor:{value:new _e(t)},uRimColor:{value:new _e(i)},uSpeed:{value:n}},vertexShader:_n,fragmentShader:gg});return this.sharedShaderMats.push(s),s}makePlasmaMat(e,t,i,n){const s=new $e({transparent:!0,depthWrite:!1,blending:Je,side:Ke,uniforms:{uTime:{value:0},uCoreColor:{value:new _e(e)},uMidColor:{value:new _e(t)},uRimColor:{value:new _e(i)},uSpeed:{value:n}},vertexShader:_n,fragmentShader:vg});return this.sharedShaderMats.push(s),s}spawnBolt(e){const t=e.direction.clone().normalize(),i=e.speed??100,n=e.radius??.72,s=!!e.heavyOrb,a=e.style??(s?"cataclysm_orb":e.team==="player"?"arcane_lance":"fireball"),r=new bt;let l=e.colorGlow??(e.team==="player"?3528447:16743202),c=n*.62,h=.34,u=26;if(a==="cataclysm_orb")r.add(new le(this.orbCoreGeo,this.matOrbCore)),r.add(new le(this.orbShellGeo,this.matOrbShell)),l=16762954,c=n*.85,h=.52,u=36;else if(a==="sky_meteor"){const v=new le(this.meteorRockGeo,this.matMeteorRock);v.name="meteor_rock",r.add(v);const m=new le(this.meteorFlameConeGeo,this.matFireCel);m.scale.set(.95,.95,1),r.add(m);const f=new le(this.meteorFlameConeGeo,this.matFireSheath);f.scale.set(1.22,1.22,1.24),r.add(f);const y=new le(this.meteorMachRingGeo,this.matMeteorRing);y.position.z=.35,y.name="mach_ring",r.add(y);const M=new le(this.meteorMachRingGeo,this.matMeteorRing);M.position.z=-1.2,M.scale.setScalar(.82),r.add(M),l=16742940,c=n*1.48,h=.72,u=48}else if(a==="arcane_lance"){r.add(new le(this.lanceCoreGeo,this.matArcaneCore));const v=new le(this.teardropSheathGeo,this.matArcaneCel);v.scale.set(.68,.68,1.05),r.add(v),r.add(new le(this.lanceSheathGeo,this.matArcaneSheath)),r.add(new le(this.wakeConeGeo,this.matArcaneSheath));const m=new le(this.collarRingGeo,this.matArcaneRing);m.position.z=.35;const f=new le(this.collarRingGeo,this.matArcaneRing);f.position.z=-.55,f.scale.setScalar(.75),r.add(m,f),l=5694719,c=n*.68,h=.32}else if(a==="pink_orb"){r.add(new le(this.pinkOrbCoreGeo,this.matPinkCore)),r.add(new le(this.pinkOrbHaloGeo,this.matPinkSheath));const v=new le(this.collarRingGeo,this.matPinkRing);v.scale.setScalar(1.35),v.rotation.x=Math.PI*.35;const m=new le(this.collarRingGeo,this.matPinkRing);m.scale.setScalar(1.15),m.rotation.y=Math.PI*.45,r.add(v,m),l=15359231,c=n*.72,h=.45,u=32}else a==="curved_arc"?(r.add(new le(this.teardropCoreGeo,this.matCurvedCore)),r.add(new le(this.teardropSheathGeo,this.matCurvedCel)),r.add(new le(this.wakeConeGeo,this.matCurvedSheath)),l=16736788,c=n*1.15,h=.75,u=48):(r.add(new le(this.teardropCoreGeo,this.matFireCore)),r.add(new le(this.teardropSheathGeo,this.matFireCel)),r.add(new le(this.wakeConeGeo,this.matFireSheath)),l=16734742,c=n*.68,h=.36);r.position.copy(e.origin),r.scale.setScalar(s?n:n/.62),r.lookAt(e.origin.clone().add(t)),this.scene.add(r),e.trailWidth!==void 0&&(c=e.trailWidth),e.trailAge!==void 0&&(h=e.trailAge,u=Math.max(u,Math.min(54,Math.round(h*68))));let d=null;e.withTrail!==!1&&(d=new br(this.scene,{maxPoints:u,width:c,maxAge:h,color:l,minSpacing:s?.85:.6}),d.addPoint(e.origin));let p;if(e.curveAxis&&e.curveAxis.lengthSq()>.001)p=e.curveAxis.clone().normalize();else{const v=new S(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize();p=new S().crossVectors(t,v).normalize(),p.lengthSq()<.01&&p.set(0,1,0)}const g={active:!0,id:this.nextId++,team:e.team,style:a,pos:e.origin.clone(),vel:t.multiplyScalar(i),speed:i,damage:e.damage??(s?26:9),knockbackForce:e.knockbackForce??(s?195:118),radius:n,age:0,maxAge:18,homingStrength:e.homingStrength??0,curveAxis:p,curveStrength:e.curveStrength??0,dispersed:!1,disperseAge:0,disperseDuration:a==="curved_arc"||a==="pink_orb"?.25:.21,disperseBaseScale:r.scale.clone(),piercesDefense:!!e.piercesDefense||s,heavyOrb:s,explosiveScale:e.explosiveScale??(s?13:1.9),mesh:r,trail:d};return this.bolts.length>180&&this.removeBoltAt(0),this.bolts.push(g),g}spawnBeam(e){const t=e.direction.clone().normalize(),i=e.maxLength??380,n=this.world.raycast(e.origin,t,i),s=n?n.distance:i,a=e.team==="boss"?"player":"boss",r=this.hexShields?.interceptBeam(e.origin,t,s,a)??null,l=r?r.distance:s,c=e.origin.clone().addScaledVector(t,l),h=e.radius??(e.massive?2.8:1.35),u=e.duration??(e.massive?.88:.56),d=e.colorCore??(e.team==="player"?16777215:16775388),p=e.colorOuter??(e.team==="player"?2939135:16736792),g=new st({color:d,transparent:!0,opacity:.99,blending:Je,depthWrite:!1,side:Ke}),v=new $e({transparent:!0,depthWrite:!1,blending:Je,side:Ke,uniforms:{uTime:{value:0},uOpacity:{value:.94},uColor:{value:new _e(p)}},vertexShader:pg,fragmentShader:mg}),m=new st({color:d,transparent:!0,opacity:.95,blending:Je,depthWrite:!1}),f=new st({color:p,transparent:!0,opacity:.9,blending:Je,depthWrite:!1,side:Ke}),y=new bt,M=new le(this.beamCylGeo,g),x=new le(this.beamCylGeo,v),A=new le(this.flareGeo,m),w=new le(this.flareGeo,m),C=new le(this.muzzleRingGeo,f);if(M.scale.set(h*.54,h*.54,l),x.scale.set(h*1.65,h*1.65,l),A.scale.setScalar(h*2),w.scale.setScalar(h*(r?2.6:1.7)),w.position.z=l,C.scale.setScalar(h*2.5),C.position.z=.6,y.add(M,x,A,w,C),y.position.copy(e.origin),y.lookAt(c),y.renderOrder=11,this.scene.add(y),this.audio.playBeamFire(e.massive),r&&this.hexShields)this.hexShields.pulseBarrierHit(r.barrierIndex,r.point,r.normal,"beam"),this.audio.playHexDeflect(!1);else if(n){const b=e.massive?12.5:5.6;this.explosions.spawn(n.point,b,e.massive?.98:.62,"energy_clash"),this.destruction.spawnCrater(n.point,n.normal,e.massive?9.5:4.8);const _=this.world.damageBreakableNear(n.point,e.massive?9:4.5,e.massive?120:55);for(const L of _)this.destruction.shatterPillar(L.center,L.size),this.explosions.spawn(L.center,8.5,.72);this.audio.playExplosion(e.massive?1.7:.95),this.onBeamImpact?.(n.point,n.normal,b,!!e.massive)}const R={active:!0,team:e.team,origin:e.origin.clone(),dir:t,length:l,fullLength:s,maxLength:i,radius:h,damagePerSecond:e.damagePerSecond??(e.massive?56:34),knockbackForce:e.knockbackForce??(e.massive?195:145),age:0,maxAge:u,massive:!!e.massive,group:y,coreMesh:M,outerMesh:x,flareMesh:A,endFlareMesh:w,muzzleRingMesh:C,coreMat:g,outerMat:v,flareMat:m,muzzleMat:f,endPoint:c,hitGroundOrWall:!!n&&!r,hasTriggeredImpact:!1,blockedByShield:!!r,shieldBlockAge:0,shieldImpactTick:.08,inClash:!1};return this.beams.push(R),R}isBeamClashActive(){return this.clashActive}getBeamClashProgress(){return this.clashProgress}closestBetweenSegments(e,t,i,n){const s=t.clone().sub(e),a=n.clone().sub(i),r=e.clone().sub(i),l=s.dot(s),c=s.dot(a),h=a.dot(a),u=s.dot(r),d=a.dot(r),p=l*h-c*c;let g=0,v=0;p<1e-5?(g=0,v=c>h?u/c:d/h):(g=(c*d-h*u)/p,v=(l*d-c*u)/p),g=X.clamp(g,0,1),v=X.clamp(v,0,1);const m=e.clone().addScaledVector(s,g),f=i.clone().addScaledVector(a,v);return{dist:m.distanceTo(f),mid:m.add(f).multiplyScalar(.5)}}stepBeamClash(e,t,i,n,s,a,r=1){let l=!1;if(!this.clashActive){let R=null,b=null,_=null;for(const L of this.beams){if(!L.active||L.team!=="player"||L.inClash)continue;const U=L.origin.clone().addScaledVector(L.dir,L.fullLength);for(const k of this.beams){if(!k.active||k.team!=="boss"||k.inClash||L.dir.dot(k.dir)>-.38)continue;const N=k.origin.clone().addScaledVector(k.dir,k.fullLength),{dist:W,mid:G}=this.closestBetweenSegments(L.origin,U,k.origin,N),K=L.radius+k.radius+6.5;if(W<=K){R=L,b=k,_=G;break}}if(R)break}if(R&&b&&_)this.clashActive=!0,this.clashPlayerBeam=R,this.clashBossBeam=b,R.inClash=!0,b.inClash=!0,R.blockedByShield=!1,b.blockedByShield=!1,this.clashProgress=.5,this.clashElapsed=0,this.clashPulseTimer=0,this.clashPoint.copy(_),this.clashGroup.visible=!0,this.clashGroup.position.copy(_),this.explosions.spawn(_,7.2,.55,"energy_clash"),this.audio.playBeamClashPulse(.5),l=!0;else return{active:!1,justStarted:!1,outcome:"none",clashPoint:this.clashPoint,progress:.5}}const c=this.clashPlayerBeam,h=this.clashBossBeam;if(!c||!h||!this.beams.includes(c)||!this.beams.includes(h))return this.endBeamClash(),{active:!1,justStarted:!1,outcome:"draw",clashPoint:this.clashPoint.clone(),progress:this.clashProgress};this.clashElapsed+=e;const u=t?.44:.04,d=i?.095:0,p=(.25+(n-1)*.08)*r+Math.sin(this.clashElapsed*7.5)*.045;this.clashProgress=X.clamp(this.clashProgress+(u-p)*e+d,0,1);const g=a.clone().sub(s),v=Math.max(10,g.length()),m=g.divideScalar(v),f=s.clone().addScaledVector(m,2.8),y=a.clone().addScaledVector(m,-3.2),M=X.clamp(this.clashProgress,.08,.92);this.clashPoint.lerpVectors(f,y,M);const x=Math.max(1.5,f.distanceTo(this.clashPoint)),A=Math.max(1.5,y.distanceTo(this.clashPoint));c.origin.copy(f),c.dir.copy(m),c.length=x,c.endPoint.copy(this.clashPoint),c.group.position.copy(f),c.group.lookAt(this.clashPoint),c.age=Math.min(c.age,c.maxAge*.16),h.origin.copy(y),h.dir.copy(m).negate(),h.length=A,h.endPoint.copy(this.clashPoint),h.group.position.copy(y),h.group.lookAt(this.clashPoint),h.age=Math.min(h.age,h.maxAge*.16),this.clashGroup.visible=!0,this.clashGroup.position.copy(this.clashPoint);const w=.92+Math.sin(this.clashElapsed*38)*.14+Math.abs(this.clashProgress-.5)*.55;this.clashGroup.scale.setScalar(w),this.clashAuraMat.uniforms.uTime.value=this.globalTime,this.clashAuraMat.uniforms.uProgress.value=this.clashProgress,this.clashRing1.rotation.z+=e*9.5,this.clashRing1.rotation.x+=e*4.2,this.clashRing2.rotation.y-=e*11.2,this.clashSpikes.rotation.y+=e*14,this.clashSpikes.rotation.z-=e*8.5,this.clashPulseTimer-=e,this.clashPulseTimer<=0&&(this.audio.playBeamClashPulse(this.clashProgress),this.clashPulseTimer=.16);let C="none";if(this.clashProgress>=.98?C="player_win":this.clashProgress<=.02?C="boss_win":this.clashElapsed>=this.clashMaxDuration&&(this.clashProgress>=.58?C="player_win":this.clashProgress<=.42?C="boss_win":C="draw"),C!=="none"){const R=this.clashPoint.clone(),b=this.clashProgress;return this.endBeamClash(),{active:!1,justStarted:l,outcome:C,clashPoint:R,progress:b}}return{active:!0,justStarted:l,outcome:"none",clashPoint:this.clashPoint,progress:this.clashProgress}}endBeamClash(){const e=t=>{if(!t)return;const i=this.beams.indexOf(t);i!==-1&&(this.scene.remove(t.group),t.coreMat.dispose(),t.outerMat.dispose(),t.flareMat.dispose(),t.muzzleMat.dispose(),this.beams.splice(i,1))};e(this.clashPlayerBeam),e(this.clashBossBeam),this.clashPlayerBeam=null,this.clashBossBeam=null,this.clashActive=!1,this.clashGroup.visible=!1}truncateBeamAtShield(e,t,i){const n=Math.max(.5,Math.min(e.fullLength,t));e.length=n,e.endPoint.copy(i),e.blockedByShield=!0,e.coreMesh.scale.z=n,e.outerMesh.scale.z=n,e.endFlareMesh.position.z=n}absorbBoltOnShield(e,t,i){if(e.dispersed)return;e.dispersed=!0,e.disperseAge=0,e.vel.set(0,0,0);const n=i.clone().normalize();e.pos.copy(t).addScaledVector(n,.14),e.mesh.position.copy(e.pos),e.mesh.lookAt(e.pos.clone().add(n)),e.disperseBaseScale.copy(e.mesh.scale)}update(e,t,i,n){this.globalTime+=e;for(const s of this.sharedShaderMats)s.uniforms.uTime.value=this.globalTime;for(let s=this.bolts.length-1;s>=0;s--){const a=this.bolts[s];if(!a.active){this.removeBoltAt(s);continue}if(a.dispersed){a.disperseAge+=e;const h=Math.min(1,a.disperseAge/Math.max(.01,a.disperseDuration)),u=1-Math.pow(1-h,2.4),d=(1+Math.sin(h*Math.PI)*1.15)*(1-Math.pow(h,1.85)*.94),p=Math.max(.04,1-u*.94);a.mesh.scale.set(Math.max(.02,a.disperseBaseScale.x*d),Math.max(.02,a.disperseBaseScale.y*d),Math.max(.02,a.disperseBaseScale.z*p)),a.trail&&(a.trail.addPoint(a.pos),a.trail.setFade(Math.max(0,1-Math.pow(h,1.4))),a.trail.update(e*1.4,t)),h>=1&&this.removeBoltAt(s);continue}if(a.age+=e,a.age>=a.maxAge||a.pos.lengthSq()>1400*1400){this.removeBoltAt(s);continue}if((a.homingStrength>0||a.curveStrength>0)&&!a.dispersed){const h=a.vel.clone().normalize(),u=a.team==="player"?.26:.75;if(a.curveStrength>0&&a.age<u&&h.applyAxisAngle(a.curveAxis,a.curveStrength*e).normalize(),a.homingStrength>0){const p=(a.team==="boss"?i:n).clone().sub(a.pos).normalize(),g=a.team==="player"&&a.age>.16?a.homingStrength*1.65:a.homingStrength,v=1-Math.exp(-g*e);h.lerp(p,v).normalize()}a.vel.copy(h).multiplyScalar(a.speed)}const r=a.vel.length()*e,l=a.vel.clone().normalize();let c=this.world.raycast(a.pos,l,r+a.radius*.9);if(!c){const h=a.pos.clone().addScaledVector(a.vel,e);c=this.world.checkSphereHit(h,Math.max(.35,a.radius*.85))}if(c){this.explosions.spawn(c.point,a.explosiveScale,a.heavyOrb?1:.4);const h=this.world.damageBreakableNear(c.point,a.heavyOrb?10.5:3.2,a.heavyOrb?140:28);for(const u of h)this.destruction.shatterPillar(u.center,u.size),this.explosions.spawn(u.center,8.2,.7),this.audio.playExplosion(1.4);a.heavyOrb?(this.destruction.spawnCrater(c.point,c.normal,10.5),this.audio.playExplosion(1.85),this.onBeamImpact?.(c.point,c.normal,a.explosiveScale,!0)):a.explosiveScale>=1.8?(this.destruction.spawnCrater(c.point,c.normal,a.explosiveScale*1.55),this.audio.playExplosion(.5)):this.destruction.spawnDust(c.point.clone().addScaledVector(c.normal,.5),c.normal.clone().multiplyScalar(4),1.4,4.2,.65),this.removeBoltAt(s);continue}if(a.pos.addScaledVector(a.vel,e),a.mesh.position.copy(a.pos),a.style==="pink_orb")a.mesh.rotation.y+=e*7,a.mesh.rotation.x+=e*4.5;else if(a.style==="sky_meteor"){a.mesh.lookAt(a.pos.clone().add(a.vel));const h=a.mesh.children[0];h&&(h.rotation.x+=e*5.2,h.rotation.y+=e*7.4);const u=1+Math.sin(a.age*34)*.06;a.mesh.scale.setScalar(a.radius*u)}else if(!a.heavyOrb)a.mesh.lookAt(a.pos.clone().add(a.vel));else{const h=1+Math.sin(a.age*38)*.08;a.mesh.scale.setScalar(a.radius*h)}a.trail&&(a.trail.addPoint(a.pos),a.trail.update(e,t))}for(let s=this.beams.length-1;s>=0;s--){const a=this.beams[s];if(!a.inClash){if(a.age+=e,a.age>=a.maxAge){this.scene.remove(a.group),a.coreMat.dispose(),a.outerMat.dispose(),a.flareMat.dispose(),a.muzzleMat.dispose(),this.beams.splice(s,1);continue}const u=this.world.raycast(a.origin,a.dir,a.maxLength);if(a.fullLength=u?u.distance:a.maxLength,this.hexShields){const d=a.team==="boss"?"player":"boss",p=this.hexShields.interceptBeam(a.origin,a.dir,a.fullLength,d);p?(a.length=p.distance,a.endPoint.copy(p.point),a.blockedByShield=!0,a.shieldBlockAge+=e,a.shieldImpactTick-=e,a.shieldImpactTick<=0&&(this.hexShields.pulseBarrierHit(p.barrierIndex,p.point,p.normal,"beam"),a.shieldImpactTick=.085)):(a.length=a.fullLength,a.endPoint.copy(a.origin).addScaledVector(a.dir,a.fullLength),a.blockedByShield=!1)}else a.length=a.fullLength,a.endPoint.copy(a.origin).addScaledVector(a.dir,a.fullLength)}const r=a.inClash?.14:a.age/a.maxAge,l=a.inClash?1.48:r<.12?.55+r/.12*.95:1.5-(r-.12)*1.55,c=1+Math.sin((a.inClash?this.globalTime:a.age)*78)*.11,h=Math.max(.02,l*c);a.coreMesh.scale.set(a.radius*.54*h,a.radius*.54*h,a.length),a.outerMesh.scale.set(a.radius*1.68*h,a.radius*1.68*h,a.length),a.flareMesh.scale.setScalar(a.radius*2*h),a.endFlareMesh.position.z=a.length,a.endFlareMesh.scale.setScalar(a.radius*(a.blockedByShield||a.inClash?2.65:1.75)*h),a.muzzleRingMesh.scale.setScalar(a.radius*(2+r*3.2)),a.coreMat.opacity=a.inClash?1:Math.max(0,1-Math.pow(r,2.2)),a.flareMat.opacity=a.inClash?.98:Math.max(0,(1-r)*.95),a.muzzleMat.opacity=a.inClash?.9:Math.max(0,(1-r)*.88),a.outerMat.uniforms.uTime.value=a.inClash?this.globalTime:a.age,a.outerMat.uniforms.uOpacity.value=a.inClash?.96:Math.max(0,(1-r)*.94)}}removeBoltAt(e){const t=this.bolts[e];t&&(this.scene.remove(t.mesh),t.trail&&t.trail.dispose(this.scene),this.bolts.splice(e,1))}removeBoltByRef(e){const t=this.bolts.indexOf(e);t!==-1&&this.removeBoltAt(t)}severEnemyProjectilesAlongPlane(e,t,i,n=260,s=44){const a=t.clone().normalize(),r=i.clone().normalize(),l=new S().crossVectors(a,r).normalize();let c=0;for(let h=this.bolts.length-1;h>=0;h--){const u=this.bolts[h];if(!u.active||u.team!=="boss")continue;const d=u.pos.clone().sub(e),p=d.dot(a);if(p<0||p>n||Math.abs(d.dot(l))>s)continue;Math.abs(d.dot(r))<=7.5+u.radius&&(this.explosions.spawn(u.pos,2.2+u.radius*.8,.36),this.removeBoltAt(h),c++)}return c}reset(){for(this.clashActive=!1,this.clashPlayerBeam=null,this.clashBossBeam=null,this.clashGroup.visible=!1;this.bolts.length>0;)this.removeBoltAt(0);for(const e of this.beams)this.scene.remove(e.group),e.coreMat.dispose(),e.outerMat.dispose(),e.flareMat.dispose(),e.muzzleMat.dispose();this.beams.length=0}}const Ql={gold:{primary:16770186,secondary:16736794,accent:16736168},cyan:{primary:10287103,secondary:2004735,accent:16777215},crimson:{primary:16739906,secondary:16762954,accent:16727178},violet:{primary:13999359,secondary:7026943,accent:9369087}},bg=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,wg=`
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
`;class Ht{mesh;frontMesh;backMesh;frontMat;backMat;time=0;constructor(e="gold",t=4.5){const i=Ql[e];this.frontMat=new $e({transparent:!0,depthWrite:!1,side:Ke,blending:Je,uniforms:{uTime:{value:0},uOpacity:{value:1},uCharge:{value:0},uPrimary:{value:new _e(i.primary)},uSecondary:{value:new _e(i.secondary)},uAccent:{value:new _e(i.accent)}},vertexShader:bg,fragmentShader:wg}),this.backMat=this.frontMat.clone(),this.backMat.uniforms={uTime:{value:0},uOpacity:{value:.45},uCharge:{value:0},uPrimary:{value:new _e(i.secondary)},uSecondary:{value:new _e(i.accent)},uAccent:{value:new _e(i.primary)}};const n=new Et(t*2,t*2);this.frontMesh=new le(n,this.frontMat),this.frontMesh.renderOrder=9,this.backMesh=new le(n,this.backMat),this.backMesh.position.z=-.35,this.backMesh.scale.setScalar(1.16),this.backMesh.renderOrder=8,this.mesh=new bt,this.mesh.add(this.backMesh),this.mesh.add(this.frontMesh)}setPalette(e){const t=Ql[e];this.frontMat.uniforms.uPrimary.value.setHex(t.primary),this.frontMat.uniforms.uSecondary.value.setHex(t.secondary),this.frontMat.uniforms.uAccent.value.setHex(t.accent),this.backMat.uniforms.uPrimary.value.setHex(t.secondary),this.backMat.uniforms.uSecondary.value.setHex(t.accent),this.backMat.uniforms.uAccent.value.setHex(t.primary)}setCharge(e){const t=X.clamp(e,0,1);this.frontMat.uniforms.uCharge.value=t,this.backMat.uniforms.uCharge.value=t,this.backMesh.position.z=-.35-t*.55}setOpacity(e){const t=X.clamp(e,0,1);this.frontMat.uniforms.uOpacity.value=t,this.backMat.uniforms.uOpacity.value=t*.42,this.mesh.visible=t>.01}getOpacity(){return this.frontMat.uniforms.uOpacity.value}update(e){this.time+=e,this.frontMat.uniforms.uTime.value=this.time,this.backMat.uniforms.uTime.value=-this.time*.65}dispose(){this.frontMesh.geometry.dispose(),this.frontMat.dispose(),this.backMat.dispose()}}class Tg{pos=new S(0,6.5,48);vel=new S;radius=1.25;yaw=0;pitch=.08;hp=100;maxHp=100;mana=100;maxMana=100;autoDeflectCount=0;perfectDodgeCount=0;wallKickCount=0;dashCooldown=0;dashMaxCooldown=.72;dashBurstTimer=0;boltFireTimer=0;blinkCooldown=0;blinkMaxCooldown=3.6;salvoCooldown=0;salvoMaxCooldown=5;salvoShotsLeft=0;salvoShotIndex=0;salvoFireTimer=0;salvoVisTimer=0;salvoSigilOffsets=[{x:-5.2,y:2.6,z:-1.8,fanX:-.95,fanY:.52},{x:5.2,y:2.6,z:-1.8,fanX:.95,fanY:.52},{x:-4.4,y:4.5,z:-1.4,fanX:-.72,fanY:.85},{x:4.4,y:4.5,z:-1.4,fanX:.72,fanY:.85},{x:-3.2,y:.9,z:-1.5,fanX:-.88,fanY:.14},{x:3.2,y:.9,z:-1.5,fanX:.88,fanY:.14},{x:-2.2,y:5.6,z:-1.1,fanX:-.38,fanY:.98},{x:2.2,y:5.6,z:-1.1,fanX:.38,fanY:.98}];salvoSigils=[];salvoPulse=[];perfectDodgeTimer=0;perfectDodgeCooldown=0;nearWallForKick=!1;isChargingBeam=!1;beamCharge=0;beamChargeTime=.65;beamChargeSoundPlayed=!1;dismantleCharge=0;isChargingDismantle=!1;dismantleChargeSoundPlayed=!1;dismantleTiltRad=.05;dismantleChargeTime=.45;launchTimer=0;launchElapsed=0;launchHeavy=!1;launchOriginPos=new S;slamCooldown=0;wasWallSlammed=!1;wallScrapeTimer=0;tumbleSpin=new S;pendingLaunchVel=null;skimTimer=0;beamShieldTick=0;hurtInvuln=0;manualLookCooldown=0;group;bodyMesh;bodyMat;energyBarMesh;energyBarMat;energyStripFlash=0;energyPulseTime=0;ribbon;castSigil;fpVisualActive=!1;fpRightFocusSigil;fpLeftFocusSigil;grimoireSwapSigil;grimoireSwapTimer=0;grimoireSwapDur=.46;grimoireSwapDeck="A";fpRightRecoil=0;fpSwayX=0;fpSwayY=0;fpPitchKick=0;ragdollQuat=new Tt;ragdollAngVel=new S;ragdollBlend=0;ragdollDeltaQuat=new Tt;ragdollAxisTmp=new S;world;destruction;audio;hexShields;sonicBooms;explosions;projectiles;grimoire;hooks;constructor(e,t,i,n,s,a,r,l,c,h){this.world=t,this.destruction=i,this.audio=n,this.hexShields=s,this.sonicBooms=a,this.explosions=r,this.projectiles=l,this.grimoire=c,this.hooks=h,this.group=new bt;const u=new _t(1.15,2.5,.95);this.bodyMat=new si({color:15218708,emissive:4590594,roughness:.34,metalness:.12}),this.bodyMesh=new le(u,this.bodyMat),this.bodyMesh.castShadow=!0,this.bodyMesh.receiveShadow=!0,this.group.add(this.bodyMesh);const d=new _t(.22,1.98,.024),p=new st({color:1836805}),g=new le(d,p);g.position.set(0,0,.476),this.group.add(g);const v=new _t(.145,.045,.03),m=new st({color:7223858}),f=new le(v,m);f.position.set(0,.945,.482),this.group.add(f);const y=new _t(.148,1.88,.034);y.translate(0,.94,0),this.energyBarMat=new st({color:16777215}),this.energyBarMesh=new le(y,this.energyBarMat),this.energyBarMesh.position.set(0,-.94,.485),this.group.add(this.energyBarMesh),this.group.position.copy(this.pos),e.add(this.group),this.ribbon=new br(e,{maxPoints:120,width:.56,maxAge:1.32,color:16777215,minSpacing:.44}),this.castSigil=new Ht("cyan",2.4),this.castSigil.setOpacity(0),e.add(this.castSigil.mesh),this.fpRightFocusSigil=new Ht("cyan",.56),this.fpRightFocusSigil.setOpacity(0),this.fpRightFocusSigil.mesh.visible=!1,e.add(this.fpRightFocusSigil.mesh),this.fpLeftFocusSigil=new Ht("cyan",.46),this.fpLeftFocusSigil.setOpacity(0),this.fpLeftFocusSigil.mesh.visible=!1,e.add(this.fpLeftFocusSigil.mesh),this.grimoireSwapSigil=new Ht("cyan",3.4),this.grimoireSwapSigil.setOpacity(0),this.grimoireSwapSigil.mesh.visible=!1,e.add(this.grimoireSwapSigil.mesh);for(let M=0;M<this.salvoSigilOffsets.length;M++){const x=new Ht("cyan",1.48);x.setOpacity(0),x.mesh.visible=!1,e.add(x.mesh),this.salvoSigils.push(x),this.salvoPulse.push(0)}}reset(){this.pos.set(0,8,72),this.vel.set(0,0,0),this.yaw=0,this.pitch=.14,this.hp=this.maxHp,this.mana=this.maxMana,this.dashCooldown=0,this.dashBurstTimer=0,this.boltFireTimer=0,this.salvoCooldown=0,this.salvoShotsLeft=0,this.salvoShotIndex=0,this.salvoFireTimer=0,this.salvoVisTimer=0;for(let e=0;e<this.salvoSigils.length;e++)this.salvoSigils[e].setOpacity(0),this.salvoSigils[e].mesh.visible=!1,this.salvoPulse[e]=0;this.perfectDodgeTimer=0,this.perfectDodgeCooldown=0,this.nearWallForKick=!1,this.isChargingBeam=!1,this.beamCharge=0,this.beamChargeSoundPlayed=!1,this.hurtInvuln=0,this.launchTimer=0,this.launchElapsed=0,this.launchHeavy=!1,this.slamCooldown=0,this.wasWallSlammed=!1,this.wallScrapeTimer=0,this.pendingLaunchVel=null,this.energyStripFlash=0,this.energyPulseTime=0,this.energyBarMesh.scale.set(1,1,1),this.energyBarMat.color.setHex(16777215),this.autoDeflectCount=0,this.perfectDodgeCount=0,this.wallKickCount=0,this.ribbon.clear(),this.castSigil.setOpacity(0),this.fpRightRecoil=0,this.fpSwayX=0,this.fpSwayY=0,this.fpPitchKick=0,this.ragdollQuat.identity(),this.ragdollAngVel.set(0,0,0),this.ragdollBlend=0,this.blinkCooldown=0,this.grimoireSwapTimer=0,this.grimoireSwapSigil.setOpacity(0),this.grimoireSwapSigil.mesh.visible=!1,this.isChargingDismantle=!1,this.dismantleCharge=0,this.dismantleChargeSoundPlayed=!1,this.dismantleTiltRad=.06,this.fpRightFocusSigil.setOpacity(0),this.fpRightFocusSigil.mesh.visible=!1,this.fpLeftFocusSigil.setOpacity(0),this.fpLeftFocusSigil.mesh.visible=!1,this.group.position.copy(this.pos),this.group.rotation.set(0,0,0)}setFirstPersonVisualMode(e){this.fpVisualActive=e,this.group.visible=!e,this.ribbon.mesh.visible=!e,e||(this.fpRightFocusSigil.mesh.visible=!1,this.fpLeftFocusSigil.mesh.visible=!1)}getFirstPersonPitchKick(){return this.fpPitchKick}triggerGrimoireSwapVfx(e){this.grimoireSwapDeck=e,this.grimoireSwapTimer=this.grimoireSwapDur,this.grimoireSwapSigil.setPalette(e==="B"?"violet":"cyan"),this.grimoireSwapSigil.mesh.visible=!0,this.fpRightRecoil=Math.max(this.fpRightRecoil,.72);const t=this.grimoire.getActiveSlotSpellId("heavy");this.isChargingBeam&&t!=="giant_zoltraak_beam"&&(this.isChargingBeam=!1,this.beamCharge=0),this.isChargingDismantle&&t!=="dismantle"&&(this.isChargingDismantle=!1,this.dismantleCharge=0,this.dismantleChargeSoundPlayed=!1,this.hooks.onDismantlePreview(!1,this.pos,new S(0,0,-1),new S(0,1,0),0,!1))}getHeavyChargeRatio(){return Math.max(this.beamCharge,this.dismantleCharge)}isLaunched(){return this.launchTimer>0}interceptIncomingBeamsImmediate(e){if(e.autoDefense&&this.launchTimer<=0&&(this.mana>=4||e.infiniteMana))for(const i of this.projectiles.beams){if(!i.active||i.team!=="boss"||i.blockedByShield||i.inClash)continue;const n=this.hexShields.planDefenseForBeam(this.pos,i.origin,i.dir,i.fullLength,i.radius,i.massive,"player",7792895);n&&(this.projectiles.truncateBeamAtShield(i,n.distance,n.point),this.hexShields.pulseBarrierHit(n.barrierIndex,n.point,n.normal,"beam"))}}releaseQueuedLaunch(){if(!this.pendingLaunchVel)return;this.vel.copy(this.pendingLaunchVel);const e=this.pendingLaunchVel.clone().normalize();this.sonicBooms.spawn(this.pos.clone(),e,12),this.audio.playSonicDash(),this.pendingLaunchVel=null}getCameraForward(){const e=new S(0,0,-1),t=new At(this.pitch,this.yaw,0,"YXZ");return e.applyEuler(t).normalize(),e}getCameraRight(){return new S(Math.cos(this.yaw),0,-Math.sin(this.yaw)).normalize()}getDashCooldownRatio(){return Math.max(0,Math.min(1,this.dashCooldown/this.dashMaxCooldown))}getSalvoCooldownRatio(){return Math.max(0,Math.min(1,this.salvoCooldown/this.salvoMaxCooldown))}getBlinkCooldownRatio(){return Math.max(0,Math.min(1,this.blinkCooldown/this.blinkMaxCooldown))}isSalvoActive(){return this.salvoShotsLeft>0}update(e,t,i,n,s){const a=t.consumeMouseDelta();Math.abs(a.x)>5e-4||Math.abs(a.y)>5e-4?(this.yaw-=a.x,this.pitch=X.clamp(this.pitch-a.y,-1.25,1.25),this.manualLookCooldown=.42,this.fpSwayX=X.clamp(this.fpSwayX-a.x*1.15,-.22,.22),this.fpSwayY=X.clamp(this.fpSwayY+a.y*1.15,-.18,.18)):this.manualLookCooldown=Math.max(0,this.manualLookCooldown-e);const r=Math.exp(-9.5*e);if(this.fpSwayX*=r,this.fpSwayY*=r,this.fpRightRecoil=Math.max(0,this.fpRightRecoil-e*5.8),this.fpPitchKick*=Math.exp(-14*e),s.targetLock&&this.manualLookCooldown<=0){const Z=n.clone().sub(this.pos),P=Math.hypot(Z.x,Z.z);if(P>1.5){const Pe=Math.atan2(-Z.x,-Z.z),se=X.clamp(Math.atan2(Z.y-.8,P),-1.05,1.05);let ce=Pe-this.yaw;for(;ce>Math.PI;)ce-=Math.PI*2;for(;ce<-Math.PI;)ce+=Math.PI*2;const ie=1-Math.exp(-6.5*e);this.yaw+=ce*ie,this.pitch=X.lerp(this.pitch,se,ie)}}this.dashCooldown=Math.max(0,this.dashCooldown-e),this.dashBurstTimer=Math.max(0,this.dashBurstTimer-e),this.boltFireTimer=Math.max(0,this.boltFireTimer-e),this.salvoCooldown=Math.max(0,this.salvoCooldown-e),this.salvoVisTimer=Math.max(0,this.salvoVisTimer-e),this.hurtInvuln=Math.max(0,this.hurtInvuln-e),this.beamShieldTick=Math.max(0,this.beamShieldTick-e),this.slamCooldown=Math.max(0,this.slamCooldown-e),this.wallScrapeTimer=Math.max(0,this.wallScrapeTimer-e),this.perfectDodgeTimer=Math.max(0,this.perfectDodgeTimer-e),this.perfectDodgeCooldown=Math.max(0,this.perfectDodgeCooldown-e),this.blinkCooldown=Math.max(0,this.blinkCooldown-e);const l=this.getCameraForward(),c=this.getCameraRight(),h=t.getMoveAxes(),u=new S;u.addScaledVector(l,h.forward),u.addScaledVector(c,h.x),u.y+=h.vertical;const d=Math.min(1,u.length());d>1e-4&&u.normalize();const p=this.world.sampleGroundSurfaceHeight(this.pos,5.2),g=this.world.findNearestWall(this.pos,4);this.nearWallForKick=g!==null;const v=this.projectiles.isBeamClashActive(),m=this.grimoire.getActiveSlotSpellId("utility"),f=14;if(m==="arcane_blink"&&!v&&t.wasBlinkPressed()&&this.blinkCooldown<=0&&(this.mana>=f||s.infiniteMana)){const Z=this.launchTimer>0,P=this.perfectDodgeCooldown<=0&&this.checkPerfectDodgeThreat(),Pe=d>.08?u.clone():l.clone(),se=35,ce=this.pos.clone(),ie=this.world.raycast(ce,Pe,se),Ve=ie?Math.max(3.5,ie.distance-2.4):se,ue=ce.clone().addScaledVector(Pe,Ve);ue.y=X.clamp(ue.y,2.2,285),ue.x=X.clamp(ue.x,-this.world.arenaHalfSize+12,this.world.arenaHalfSize-12),ue.z=X.clamp(ue.z,-this.world.arenaHalfSize+12,this.world.arenaHalfSize-12),this.sonicBooms.spawn(ce,Pe,11.5),this.pos.copy(ue),this.world.resolveSphereCollision(this.pos,this.vel,this.radius),this.sonicBooms.spawn(this.pos.clone(),Pe.clone().negate(),12.8),this.launchTimer=0,this.wasWallSlammed=!1,this.ragdollBlend=0,this.ragdollAngVel.set(0,0,0),this.vel.copy(Pe).multiplyScalar(78),this.hurtInvuln=Math.max(this.hurtInvuln,.34),this.blinkCooldown=this.blinkMaxCooldown,s.infiniteMana||(this.mana=Math.max(0,this.mana-f)),this.audio.playArcaneBlink(),this.hooks.onCameraShake(.45),this.hooks.onChroma(1.05),this.hooks.onFlash(.18),P?(this.perfectDodgeTimer=3.4,this.perfectDodgeCooldown=1.25,this.mana=Math.min(this.maxMana,this.mana+30),this.perfectDodgeCount++,this.audio.playPerfectDodge(),this.hooks.onPerfectDodge(this.pos.clone()),this.hooks.onEpicNotice("BLINK PERFECT DODGE!","cyan")):Z?this.hooks.onEpicNotice("ARCANE BLINK ESCAPE!","violet"):this.hooks.onEpicNotice("ARCANE BLINK","violet")}if(v){this.vel.multiplyScalar(Math.exp(-9*e));const Z=n.clone().sub(this.pos),P=Math.hypot(Z.x,Z.z);if(P>1){const Pe=Math.atan2(-Z.x,-Z.z),se=X.clamp(Math.atan2(Z.y-.5,P),-1,1);let ce=Pe-this.yaw;for(;ce>Math.PI;)ce-=Math.PI*2;for(;ce<-Math.PI;)ce+=Math.PI*2;const ie=1-Math.exp(-12*e);this.yaw+=ce*ie,this.pitch=X.lerp(this.pitch,se,ie)}}else if(this.launchTimer>0){this.launchTimer=Math.max(0,this.launchTimer-e),this.launchElapsed+=e,this.vel.y-=46*e;const Z=t.wasDashPressed();if(g&&this.launchElapsed>.14&&Z){this.launchTimer=0,this.wasWallSlammed=!1;const P=g.normal.clone().multiplyScalar(.82).add(new S(0,.44,0)).addScaledVector(d>.08?u:l,.36).normalize();this.vel.copy(P).multiplyScalar(144),this.dashCooldown=this.dashMaxCooldown*.58,this.dashBurstTimer=.32,this.hurtInvuln=Math.max(this.hurtInvuln,.36),this.energyStripFlash=1,this.wallKickCount++,this.destruction.spawnCrater(g.point,g.normal,3.4),this.sonicBooms.spawn(this.pos.clone(),P,11.6),this.audio.playWallKick(),this.hooks.onCameraShake(.62),this.hooks.onChroma(.9),this.hooks.onEpicNotice("WALL-KICK RECOVERY!","cyan")}else if(this.launchElapsed>.42&&Z&&this.dashCooldown<=0){this.launchTimer=0,this.wasWallSlammed=!1;const P=d>.08?u.clone():l.clone();this.vel.copy(P).multiplyScalar(126),this.dashCooldown=this.dashMaxCooldown,this.dashBurstTimer=.28,this.sonicBooms.spawn(this.pos.clone(),P,10.8),this.audio.playSonicDash(),this.hooks.onCameraShake(.55),this.hooks.onChroma(.75)}else{const Pe=p!==null&&this.pos.y-p.y<=this.radius+1.1?1.85:.24;this.vel.multiplyScalar(Math.exp(-Pe*e))}}else{if(t.wasDashPressed()&&this.dashCooldown<=0){let se=d>.08?u.clone():l.clone(),ce=148,ie=!1;g&&g.distance<3.5&&se.dot(g.normal)>-.35?(ie=!0,se=se.clone().addScaledVector(g.normal,.58).add(new S(0,.22,0)).normalize(),ce=158,this.wallKickCount++,this.destruction.spawnCrater(g.point,g.normal,3),this.audio.playWallKick()):this.audio.playSonicDash(),this.vel.copy(se).multiplyScalar(ce),this.dashCooldown=ie?this.dashMaxCooldown*.65:this.dashMaxCooldown,this.dashBurstTimer=.3,this.sonicBooms.spawn(this.pos.clone(),se,ie?12.2:11.4),this.hooks.onCameraShake(ie?.64:.55),this.hooks.onChroma(.8),this.perfectDodgeCooldown<=0&&this.checkPerfectDodgeThreat()&&(this.perfectDodgeTimer=3.4,this.perfectDodgeCooldown=1.25,this.hurtInvuln=Math.max(this.hurtInvuln,.45),this.mana=Math.min(this.maxMana,this.mana+35),this.energyStripFlash=1,this.perfectDodgeCount++,this.sonicBooms.spawn(this.pos.clone(),se.clone().negate(),13.8),this.audio.playPerfectDodge(),this.hooks.onPerfectDodge(this.pos.clone()),this.hooks.onChroma(1.3),this.hooks.onFlash(.22)),p!==null&&this.destruction.spawnSkimDebris(this.pos,this.vel,1.55,p.y)}const Z=66;if(this.dashBurstTimer>.05){if(this.vel.multiplyScalar(Math.exp(-1.45*e)),d>.06){const se=this.vel.length();if(se>8){const ce=this.vel.clone().divideScalar(se),ie=1-Math.exp(-3.8*e);ce.lerp(u,ie).normalize(),this.vel.copy(ce).multiplyScalar(se)}}}else if(d>.04){const se=this.vel.length(),ce=Z*d;if(se>14){const ie=this.vel.clone().divideScalar(se),Ve=1-Math.exp(-7.4*e),ue=ie.lerp(u,Ve).normalize(),D=1-Math.exp(-6.2*e),T=X.lerp(se,Math.max(ce,se*.94),D);this.vel.copy(ue).multiplyScalar(T)}else{const ie=u.clone().multiplyScalar(ce);this.vel.lerp(ie,1-Math.exp(-9*e))}}else this.vel.multiplyScalar(Math.exp(-5.2*e));const P=this.dashBurstTimer>0?156:Z,Pe=this.vel.length();if(Pe>P){const se=X.lerp(Pe,P,1-Math.exp(-7.8*e));this.vel.multiplyScalar(se/Pe)}}const y=this.vel.length(),M=this.vel.clone();this.pos.addScaledVector(this.vel,e);const x=new S;if(this.world.resolveSphereCollision(this.pos,this.vel,this.radius,x)&&this.launchTimer>0){const Z=Math.abs(x.y)<.45,P=-M.dot(x);if(Z)if(P>18&&this.slamCooldown<=0){this.slamCooldown=.28,this.wasWallSlammed=!0;const Pe=X.clamp(P*.14,5.8,10.6),se=this.pos.clone().addScaledVector(x,-this.radius*.65),ce=this.world.damageBreakableNear(se,4.5,P>34?120:60);for(const D of ce)this.destruction.shatterPillar(D.center,D.size),this.explosions.spawn(D.center,8.5,.75);ce.length>0&&this.hooks.onEpicNotice("MONOLITH SHATTERED!","gold"),this.destruction.spawnCrater(se,x,Pe),this.destruction.spawnWallScrape(se,x,M,1.65),this.audio.playExplosion(1.55),this.hooks.onCameraShake(1.85),this.hooks.onChroma(1.3),this.hooks.onImpactDust(X.clamp(P/42,.58,1)),P>38&&(this.hooks.onImpactFrame("silhouette",.135,se),this.hooks.onHitstop(.095));const ie=M.clone().addScaledVector(x,P),Ve=X.clamp(P*.24,11,24);this.vel.set(x.x*Ve+ie.x*.32,Math.min(ie.y*.3,-22),x.z*Ve+ie.z*.32);const ue=X.clamp(P*.14,3.4,9);this.ragdollAngVel.set(-Math.sign(this.ragdollAngVel.x||1)*ue*.78+(Math.random()-.5)*2.2,(Math.random()-.5)*ue*.6,-Math.sign(this.ragdollAngVel.z||1)*ue*.94)}else y>16&&this.wallScrapeTimer<=0&&(this.destruction.spawnWallScrape(this.pos,x,M,1),this.wallScrapeTimer=.065);else if(P>20&&this.slamCooldown<=0){this.slamCooldown=.28;const Pe=X.clamp(P*.14,6,11.2),se=this.pos.clone().addScaledVector(x,-this.radius*.65);this.destruction.spawnCrater(se,x,Pe),this.audio.playExplosion(1.5),this.hooks.onCameraShake(1.75),this.hooks.onChroma(1.2),this.hooks.onImpactDust(X.clamp(P/45,.5,.95)),P>42&&!this.wasWallSlammed&&(this.hooks.onImpactFrame("silhouette",.14,se),this.hooks.onHitstop(.1));const ce=M.clone().addScaledVector(x,P);if(this.wasWallSlammed)this.vel.copy(ce.multiplyScalar(.42)),this.vel.y=0,this.wasWallSlammed=!1,this.ragdollAngVel.multiplyScalar(.32);else{this.vel.copy(ce.multiplyScalar(.88)).addScaledVector(x,Math.min(18,P*.18));const ie=X.clamp(P*.11,1.4,5.2);P>12&&(this.ragdollAngVel.x=-Math.sign(this.ragdollAngVel.x||1)*ie*.85,this.ragdollAngVel.z*=.72)}}else y>18&&x.y>.7&&(this.vel.y=Math.max(0,this.vel.y))}const w=this.world.sampleGroundSurfaceHeight(this.pos,5.2),C=Math.hypot(this.vel.x,this.vel.z);if(w!==null&&(this.launchTimer>0&&C>15||C>40)&&(this.skimTimer-=e,this.skimTimer<=0)){const Z=this.launchTimer>0,P=Z?X.clamp(C/46,1,2):X.clamp(C/68,.75,1.5);this.destruction.spawnSkimDebris(this.pos,this.vel,P,w.y),Z&&C>24&&this.hooks.onImpactDust(X.clamp(C/120,.22,.44)),this.skimTimer=Z?.022:this.dashBurstTimer>0?.03:.055}s.infiniteMana?this.mana=this.maxMana:this.mana=Math.min(this.maxMana,this.mana+18*e),this.processAutoDefenseAndDamage(e,s);const R=new S().crossVectors(c,l).normalize(),b=this.pos.clone().add(new S(0,.85,0)),_=this.computeAimPoint(i,n,s.targetLock),L=this.fpVisualActive?b.clone().addScaledVector(l,2.25).addScaledVector(c,.92).addScaledVector(R,-.54):this.pos.clone().addScaledVector(c,1.2).addScaledVector(l,1.6),U=_.clone().sub(L).normalize(),k=this.launchTimer<=.15&&!v,N=this.grimoire.getActiveSlotSpellId("primary"),W=this.grimoire.getActiveSlotSpellId("heavy"),G=this.grimoire.getActiveSlotSpellId("signature"),K=this.perfectDodgeTimer>0?12:24;if(G==="homing_zoltraak_barrage"&&k&&t.wasSalvoPressed()&&this.salvoCooldown<=0&&this.salvoShotsLeft<=0&&(this.mana>=K||s.infiniteMana)&&(this.salvoCooldown=this.salvoMaxCooldown,this.salvoShotsLeft=12,this.salvoShotIndex=0,this.salvoFireTimer=.08,this.salvoVisTimer=1.25,s.infiniteMana||(this.mana=Math.max(0,this.mana-K)),this.energyStripFlash=1,this.audio.playSalvoSummon(),this.hooks.onCameraShake(.36),this.hooks.onChroma(.42)),this.salvoShotsLeft>0||this.salvoVisTimer>0){const Z=X.clamp((1.25-this.salvoVisTimer)/.14,0,1),P=this.salvoShotsLeft>0?1:X.clamp(this.salvoVisTimer/.42,0,1),Pe=Math.min(Z,P)*.96;for(let se=0;se<this.salvoSigils.length;se++){const ce=this.salvoSigilOffsets[se],ie=this.salvoSigils[se];this.salvoPulse[se]=Math.max(0,this.salvoPulse[se]-e*5.2);const Ve=.72+Z*.28+this.salvoPulse[se]*.12,ue=Math.sin(this.energyPulseTime*7+se*.9)*.18,D=this.fpVisualActive?b.clone().addScaledVector(c,ce.x*.96*Ve).addScaledVector(R,(ce.y-3)*.72*Ve+ue).addScaledVector(l,3.6+se%4*.35):this.pos.clone().addScaledVector(c,ce.x*Ve).addScaledVector(R,(ce.y-1.2)*Ve+ue).addScaledVector(l,ce.z);ie.mesh.visible=Pe>.02,ie.mesh.position.copy(D),ie.mesh.lookAt(n),ie.setOpacity(Pe),ie.setCharge(.55+this.salvoPulse[se]*.45),ie.mesh.scale.setScalar((.55+Z*.45)*(1+this.salvoPulse[se]*.36)),ie.update(e)}if(this.salvoShotsLeft>0&&(this.salvoFireTimer-=e,this.salvoFireTimer<=0)){const se=this.salvoShotIndex%this.salvoSigils.length,ce=this.salvoSigilOffsets[se],ie=this.salvoSigils[se].mesh.position.clone(),Ve=l.clone().multiplyScalar(.56).addScaledVector(c,ce.fanX*.72).addScaledVector(R,ce.fanY*.56).normalize(),ue=new S().crossVectors(Ve,l).normalize();ue.lengthSq()<.01&&ue.copy(R),this.projectiles.spawnBolt({team:"player",style:"arcane_lance",origin:ie,direction:Ve,speed:136,damage:20,knockbackForce:54,radius:.78,homingStrength:5.5,curveAxis:ue,curveStrength:1.5,explosiveScale:2.15,withTrail:!0,trailAge:.58,trailWidth:.62,colorCore:16056319,colorGlow:3990271}),this.salvoPulse[se]=1,this.audio.playMagicBolt(!1),this.salvoShotsLeft--,this.salvoShotIndex++,this.salvoFireTimer=.052,this.salvoShotsLeft===0&&(this.salvoVisTimer=Math.max(this.salvoVisTimer,.42))}}else for(let Z=0;Z<this.salvoSigils.length;Z++)this.salvoSigils[Z].mesh.visible&&(this.salvoSigils[Z].mesh.visible=!1);N==="zoltraak_rapid"&&k&&t.isFireHeld()&&!this.isChargingBeam&&!this.isChargingDismantle&&this.boltFireTimer<=0&&(this.projectiles.spawnBolt({team:"player",style:"arcane_lance",origin:L,direction:U,speed:162,damage:11,knockbackForce:32,radius:.72,homingStrength:s.targetLock?3.5:2.4,explosiveScale:1.75,withTrail:!0,colorCore:16056063,colorGlow:3526911}),this.audio.playMagicBolt(!1),this.boltFireTimer=.135,this.fpRightRecoil=1,this.fpPitchKick=Math.min(.032,this.fpPitchKick+.011),this.castSigil.setPalette("cyan"),this.castSigil.setOpacity(.84),this.castSigil.setCharge(.35),this.castSigil.mesh.scale.setScalar(.56));const H=W==="giant_zoltraak_beam"&&k&&t.isBeamChargeHeld(),J=this.perfectDodgeTimer>0,he=J?12:30;if(H&&(this.mana>=(J?10:24)||s.infiniteMana||this.isChargingBeam)){this.isChargingBeam||(this.isChargingBeam=!0,this.beamCharge=0,this.beamChargeSoundPlayed=!1),this.beamChargeSoundPlayed||(this.audio.playBeamCharge(),this.beamChargeSoundPlayed=!0);const Z=J?.12:this.beamChargeTime;if(this.beamCharge=Math.min(1,this.beamCharge+e/Z),this.castSigil.setPalette("cyan"),this.castSigil.setOpacity(.96),this.castSigil.setCharge(this.beamCharge),this.castSigil.mesh.scale.setScalar(.65+this.beamCharge*(J?1.55:1.2)),this.beamCharge>=1){const P=this.fpVisualActive?b.clone().addScaledVector(l,2.75).addScaledVector(R,-.34):this.pos.clone().addScaledVector(l,2.8),Pe=_.clone().sub(P).normalize();this.projectiles.spawnBeam({team:"player",origin:P,direction:Pe,maxLength:520,radius:J?2.85:2.3,duration:J?.82:.65,damagePerSecond:J?195:155,knockbackForce:J?185:155,massive:!0,colorCore:16777215,colorOuter:J?7272703:3528447}),s.infiniteMana||(this.mana=Math.max(0,this.mana-he)),J&&(this.perfectDodgeTimer=0),this.fpRightRecoil=1.4,this.fpPitchKick=Math.min(.085,this.fpPitchKick+.055),this.vel.addScaledVector(Pe,-22),this.hooks.onCameraShake(J?1.28:1.05),this.hooks.onChroma(J?1.25:1),this.hooks.onFlash(J?.3:.24),this.isChargingBeam=!1,this.beamCharge=0}}else this.isChargingBeam&&(this.isChargingBeam=!1,this.beamCharge=0);const Me=W==="dismantle"&&k&&t.isBeamChargeHeld(),ke=J?12:28,ze=this.mana>=(J?10:22)||s.infiniteMana||this.isChargingDismantle,Y=this.vel.dot(c),te=X.clamp(-Y*.0022+.045,-.22,.22);this.isChargingDismantle?this.dismantleTiltRad=X.lerp(this.dismantleTiltRad,te,1-Math.exp(-5*e)):this.dismantleTiltRad=te;const fe=R.clone().multiplyScalar(Math.cos(this.dismantleTiltRad)).addScaledVector(c,Math.sin(this.dismantleTiltRad)).normalize(),ae=()=>{const Z=this.fpVisualActive?b.clone().addScaledVector(l,1.5):this.pos.clone().add(new S(0,.8,0)),P=_.clone().sub(Z).normalize();s.infiniteMana||(this.mana=Math.max(0,this.mana-ke)),J&&(this.perfectDodgeTimer=0),this.fpRightRecoil=1.55,this.fpPitchKick=Math.min(.09,this.fpPitchKick+.055),this.vel.addScaledVector(P,-14),this.hooks.onDismantlePreview(!1,Z,P,fe,0,!1),this.hooks.onExecuteDismantle({origin:Z,direction:P,planeNormal:fe.clone(),tiltRad:this.dismantleTiltRad,isOvercharge:J}),this.isChargingDismantle=!1,this.dismantleCharge=0,this.dismantleChargeSoundPlayed=!1};if(Me&&ze){this.isChargingDismantle||(this.isChargingDismantle=!0,this.dismantleCharge=0,this.dismantleChargeSoundPlayed=!1),this.dismantleChargeSoundPlayed||(this.audio.playDismantleCharge(),this.dismantleChargeSoundPlayed=!0);const Z=J?.11:this.dismantleChargeTime;this.dismantleCharge=Math.min(1,this.dismantleCharge+e/Z);const P=this.fpVisualActive?b.clone().addScaledVector(l,6.2).addScaledVector(R,-.15):this.pos.clone().addScaledVector(l,7.5).add(new S(0,.8,0));this.hooks.onDismantlePreview(!0,P,l,fe,this.dismantleCharge,J),this.castSigil.setPalette("crimson"),this.castSigil.setOpacity(.88),this.castSigil.setCharge(this.dismantleCharge),this.castSigil.mesh.scale.setScalar(.55+this.dismantleCharge*.9),J&&this.dismantleCharge>=1&&ae()}else this.isChargingDismantle?this.dismantleCharge>=.42&&k?ae():(this.isChargingDismantle=!1,this.dismantleCharge=0,this.dismantleChargeSoundPlayed=!1,this.hooks.onDismantlePreview(!1,this.pos,l,fe,0,!1)):this.hooks.onDismantlePreview(!1,this.pos,l,fe,0,!1);if(this.group.position.copy(this.pos),this.launchTimer>0){this.group.rotation.x+=this.tumbleSpin.x*e,this.group.rotation.y+=this.tumbleSpin.y*e,this.group.rotation.z+=this.tumbleSpin.z*e;const Z=w!==null&&this.pos.y-w.y<=this.radius+1.1,P=Math.exp(-(Z?2.6:.52)*e);this.ragdollAngVel.multiplyScalar(P);const Pe=this.ragdollAngVel.length();Pe>.01&&(this.ragdollAxisTmp.copy(this.ragdollAngVel).divideScalar(Pe),this.ragdollDeltaQuat.setFromAxisAngle(this.ragdollAxisTmp,Pe*e),this.ragdollQuat.multiply(this.ragdollDeltaQuat).normalize()),this.ragdollBlend=Math.min(1,this.ragdollBlend+e*12)}else{const Z=this.vel.dot(c),P=this.vel.dot(l),Pe=X.clamp(-Z*.013,-.52,.52),se=X.clamp(-P*.0085,-.38,.38);this.group.rotation.order="YXZ",this.group.rotation.y=this.yaw;const ce=1-Math.exp(-11.5*e);this.group.rotation.z=X.lerp(this.group.rotation.z,Pe,ce),this.group.rotation.x=X.lerp(this.group.rotation.x,se,ce),this.ragdollBlend>.001&&(this.ragdollBlend*=Math.exp(-10.5*e),this.ragdollBlend<.005&&(this.ragdollBlend=0))}this.bodyMat.emissive.setHex(this.hurtInvuln>0?16777215:3868672),this.energyPulseTime+=e,this.energyStripFlash=Math.max(0,this.energyStripFlash-e*5.2);const xe=s.infiniteMana?1:X.clamp(this.mana/this.maxMana,0,1),Ce=Math.max(.03,xe),Ue=1-Math.exp(-16*e);if(this.energyBarMesh.scale.y=X.lerp(this.energyBarMesh.scale.y,Ce,Ue),this.energyBarMesh.scale.x=1+this.energyStripFlash*.28+(this.isChargingBeam?this.beamCharge*.22:0),this.perfectDodgeTimer>0){const Z=.5+.5*Math.sin(this.energyPulseTime*22);this.energyBarMat.color.setRGB(.62+.38*Z,.96,.72+.28*(1-Z))}else if(this.isChargingBeam){const Z=.5+.5*Math.sin(this.energyPulseTime*28);this.energyBarMat.color.setRGB(.68+.32*Z,.96,1)}else if(this.energyStripFlash>.05)this.energyBarMat.color.setRGB(.76+.24*(1-this.energyStripFlash),.96,1);else if(!s.infiniteMana&&xe<.25){const Z=.5+.5*Math.sin(this.energyPulseTime*18);this.energyBarMat.color.setRGB(1,.52+.48*Z,.38+.62*Z)}else this.energyBarMat.color.setHex(16777215);if(this.ribbon.addPoint(this.pos),this.ribbon.update(e,i.position),this.castSigil.update(e),this.grimoireSwapTimer>0){this.grimoireSwapTimer=Math.max(0,this.grimoireSwapTimer-e);const Z=1-this.grimoireSwapTimer/this.grimoireSwapDur,P=Math.sin(Z*Math.PI)*.94;this.grimoireSwapSigil.mesh.visible=P>.02,this.grimoireSwapSigil.setOpacity(P),this.grimoireSwapSigil.setCharge(.55+(1-Z)*.45),this.fpVisualActive?(this.grimoireSwapSigil.mesh.position.copy(b).addScaledVector(l,2.35+Z*1.45).addScaledVector(R,-.18),this.grimoireSwapSigil.mesh.lookAt(_),this.grimoireSwapSigil.mesh.scale.setScalar(.32+Z*.72)):(this.grimoireSwapSigil.mesh.position.copy(this.pos),this.grimoireSwapSigil.mesh.rotation.set(Math.PI/2,0,Z*4.5),this.grimoireSwapSigil.mesh.scale.setScalar(.55+Z*1.35)),this.grimoireSwapSigil.update(e*(this.grimoireSwapDeck==="B"?-3.4:3.4))}else this.grimoireSwapSigil.mesh.visible&&(this.grimoireSwapSigil.mesh.visible=!1);const ct=this.grimoire.getActiveDeckId()==="B"?"violet":"cyan";if(this.fpVisualActive){this.castSigil.setOpacity(0),this.castSigil.mesh.visible=!1;const Z=this.isChargingBeam?this.beamCharge:this.isChargingDismantle?this.dismantleCharge:0,P=this.isChargingBeam||this.isChargingDismantle,Pe=Math.sin(this.energyPulseTime*3.2)*.032,se=Math.cos(this.energyPulseTime*2.1)*.022,ce=X.clamp(this.vel.length()/120,0,1),ie=this.isChargingDismantle?X.lerp(.96,1.38,Z)+this.fpSwayX+se:X.lerp(.96,.04,Z)+this.fpSwayX+se,Ve=X.lerp(-.56,-.24,Z)+this.fpSwayY+Pe,ue=X.lerp(2.28,2.55,Z)-this.fpRightRecoil*.28-ce*.14,D=b.clone().addScaledVector(l,ue).addScaledVector(c,ie).addScaledVector(R,Ve),T=this.isChargingDismantle?"crimson":this.perfectDodgeTimer>0?"gold":ct;this.fpRightFocusSigil.mesh.visible=this.launchTimer<=.1,this.fpRightFocusSigil.mesh.position.copy(D),this.fpRightFocusSigil.mesh.lookAt(_),this.fpRightFocusSigil.setPalette(T),this.fpRightFocusSigil.setOpacity(P?.95:.42+this.fpRightRecoil*.54+(this.perfectDodgeTimer>0?.22:0)),this.fpRightFocusSigil.setCharge(P?Z:.22+this.fpRightRecoil*.65+(this.perfectDodgeTimer>0?.35:0)),this.fpRightFocusSigil.mesh.scale.setScalar(P?.92+Z*(this.perfectDodgeTimer>0?1.25:.95):.76+this.fpRightRecoil*.28),this.fpRightFocusSigil.update(e*(1.2+Z*2.2+this.fpRightRecoil*1.8));const O=this.isChargingDismantle?X.lerp(-1.04,-1.38,Z)+this.fpSwayX*.85-se:X.lerp(-1.04,-.04,Z)+this.fpSwayX*.85-se,j=X.lerp(-.66,-.24,Z)+this.fpSwayY*.85-Pe*.8,ee=X.lerp(2.18,2.88,Z)-ce*.12,$=b.clone().addScaledVector(l,ee).addScaledVector(c,O).addScaledVector(R,j),Ae=this.launchTimer<=.1&&(P||this.perfectDodgeTimer>0||this.salvoShotsLeft>0);this.fpLeftFocusSigil.mesh.visible=Ae,Ae&&(this.fpLeftFocusSigil.mesh.position.copy($),this.fpLeftFocusSigil.mesh.lookAt(_),this.fpLeftFocusSigil.setPalette(T),this.fpLeftFocusSigil.setOpacity(P?.84:.48),this.fpLeftFocusSigil.setCharge(P?Z*.9:.35),this.fpLeftFocusSigil.mesh.scale.setScalar(P?.72+Z*.88:.68),this.fpLeftFocusSigil.update(-e*(1.1+Z*2)))}else{this.castSigil.mesh.visible=!0;const Z=this.pos.clone().addScaledVector(l,2.5).addScaledVector(c,this.isChargingBeam||this.isChargingDismantle?0:.9);if(this.castSigil.mesh.position.copy(Z),this.castSigil.mesh.lookAt(_),!this.isChargingBeam&&!this.isChargingDismantle&&this.boltFireTimer<=0){const P=this.castSigil.getOpacity();this.castSigil.setOpacity(Math.max(0,P-e*4.5))}}const Xe=this.vel.length();Xe>44&&Math.random()<Math.min(.85,(Xe-38)*.015)&&this.sonicBooms.spawnWindStreak(this.pos,this.vel),this.audio.updateWind(Xe)}computeAimPoint(e,t,i){const n=new S(0,0,-1).applyQuaternion(e.quaternion).normalize(),s=t.clone().sub(e.position),a=s.length();if(a>3&&a<380&&n.dot(s.clone().divideScalar(a))>(i?.955:.99))return t.clone();const r=this.world.raycast(e.position,n,380);return r?r.point:e.position.clone().addScaledVector(n,240)}processAutoDefenseAndDamage(e,t){const i=t.autoDefense&&this.launchTimer<=0&&(this.mana>=3||t.infiniteMana);for(let n=this.projectiles.bolts.length-1;n>=0;n--){const s=this.projectiles.bolts[n];if(!s.active||s.team!=="boss"||s.dispersed)continue;const a=s.pos.clone().addScaledVector(s.vel,e);if(!s.piercesDefense){i&&this.hexShields.planDefenseForThreat(this.pos,s.id,s.pos,s.vel,"player",7792383);const u=s.style==="curved_arc"?"heavy":"bolt",d=this.hexShields.interceptBolt(s.pos,a,s.radius,"player",u);if(d){this.projectiles.absorbBoltOnShield(s,d.point,d.normal),this.audio.playHexDeflect(!1),this.autoDeflectCount++,this.energyStripFlash=1,t.infiniteMana||(this.mana=Math.max(0,this.mana-1.8)),this.hooks.onCameraShake(.08);continue}}const r=a.clone().sub(s.pos),l=r.lengthSq();let c=s.pos;if(l>1e-6){const u=X.clamp(this.pos.clone().sub(s.pos).dot(r)/l,0,1);c=s.pos.clone().addScaledVector(r,u)}if(this.pos.distanceTo(c)<this.radius+s.radius+(s.heavyOrb?2.4:.45)){const u=s.vel.clone().normalize();if(s.heavyOrb){const d=u.clone().negate();this.hexShields.spawnCluster(this.pos.clone().addScaledVector(d,3.6),d,{team:"player",scale:4.2,duration:.45,shatter:!0,sparkCount:24}),this.sonicBooms.spawnClashStarburst(this.pos,this.pos.clone().addScaledVector(d,20),9.5),this.audio.playShieldBreak(),this.explosions.spawn(this.pos,13.5,1.05),this.audio.playExplosion(2),this.hooks.onImpactFrame("halftone",.17,this.pos),this.hooks.onHitstop(.145);const p=u.clone().multiplyScalar(s.knockbackForce);p.y=Math.min(p.y,-38),this.launchPlayer(s.damage,p,1.55,!0,t,!0)}else{this.explosions.spawn(c,3.6,.48),this.audio.playExplosion(.95),this.hooks.onImpactFrame("silhouette",.125,c),this.hooks.onHitstop(.105);const d=u.clone().multiplyScalar(Math.max(125,s.knockbackForce));d.y+=10,this.launchPlayer(s.damage,d,.95,!1,t,!0)}this.projectiles.removeBoltAt(n)}}for(const n of this.projectiles.beams){if(!n.active||n.team!=="boss"||n.inClash)continue;i&&this.hexShields.planDefenseForBeam(this.pos,n.origin,n.dir,n.fullLength,n.radius,n.massive,"player",7792895);const s=this.hexShields.interceptBeam(n.origin,n.dir,n.fullLength,"player");if(s){this.projectiles.truncateBeamAtShield(n,s.distance,s.point),t.infiniteMana||(this.mana=Math.max(0,this.mana-(n.massive?44:24)*e)),this.beamShieldTick<=0&&(this.hexShields.pulseBarrierHit(s.barrierIndex,s.point,s.normal,"beam"),this.audio.playHexDeflect(!1),this.autoDeflectCount++,this.energyStripFlash=1,this.hooks.onCameraShake(n.massive?.38:.2),this.beamShieldTick=.13),this.vel.addScaledVector(n.dir,(n.massive?26:14)*e);const u=!t.infiniteMana&&this.mana<=1,d=n.massive&&n.shieldBlockAge>.28&&!(t.infiniteMana&&t.godMode);if(u||d)this.hexShields.shatterBarrierAt(s.barrierIndex),this.audio.playShieldBreak(),n.blockedByShield=!1,n.length=n.fullLength;else continue}const a=this.pos.clone().sub(n.origin),r=X.clamp(a.dot(n.dir),0,n.length),c=n.origin.clone().addScaledVector(n.dir,r).distanceTo(this.pos),h=n.radius*1.15+this.radius;if(c<h){n.hasTriggeredImpact||(n.hasTriggeredImpact=!0,this.audio.playShieldBreak(),this.hexShields.spawnCluster(this.pos.clone().addScaledVector(n.dir,-4.4),n.dir.clone().negate(),{team:"player",scale:4.8,duration:.45,shatter:!0,sparkCount:22}),this.explosions.spawn(this.pos,n.massive?12.5:8.5,.95,"energy_clash"),this.audio.playExplosion(1.9),this.hooks.onImpactFrame("halftone",.175,this.pos),this.hooks.onHitstop(.15));const u=n.dir.clone().multiplyScalar(n.knockbackForce);u.y=Math.min(u.y+2,-16),this.launchPlayer(n.damagePerSecond*.42,u,n.massive?1.55:1.15,!0,t,!0)}}}launchPlayer(e,t,i,n,s,a=!1){if(this.hurtInvuln>0)return;s.godMode||(this.hp=Math.max(0,this.hp-e)),this.hurtInvuln=n?.65:.35,this.launchTimer=Math.max(this.launchTimer,i),this.launchElapsed=0,this.launchHeavy=n,this.launchOriginPos.copy(this.pos),this.slamCooldown=0,this.wasWallSlammed=!1,this.isChargingBeam=!1,this.beamCharge=0,a?(this.vel.set(0,0,0),this.pendingLaunchVel=t.clone()):(this.vel.copy(t),this.pendingLaunchVel=null),this.tumbleSpin.set((Math.random()-.5)*16+8,(Math.random()-.5)*14,(Math.random()-.5)*16+7),this.ragdollBlend<.25&&this.ragdollQuat.setFromEuler(new At(this.pitch,this.yaw,0,"YXZ"));const r=t.clone().normalize(),l=this.getCameraForward(),c=this.getCameraRight(),h=-r.dot(l),u=r.dot(c),d=n?6.8:4.6,p=(Math.abs(h)>.25?Math.sign(h):1)*d*(.72+Math.random()*.38),g=(Math.abs(u)>.2?-Math.sign(u):Math.random()<.5?1:-1)*d*(.62+Math.random()*.42),v=(Math.random()-.5)*d*.55;this.ragdollAngVel.set(p,v,g),this.ragdollBlend=1,this.hooks.onCameraShake(n?1.75:.85),this.hooks.onChroma(n?1.65:.85),this.hooks.onFlash(n?.36:.16)}checkPerfectDodgeThreat(){for(const e of this.projectiles.bolts){if(!e.active||e.team!=="boss"||e.dispersed)continue;const t=e.heavyOrb?20:12;if(e.pos.distanceTo(this.pos)<=t)return!0}for(const e of this.projectiles.beams){if(!e.active||e.team!=="boss"||e.inClash)continue;const t=this.pos.clone().sub(e.origin),i=X.clamp(t.dot(e.dir),0,e.length);if(e.origin.clone().addScaledVector(e.dir,i).distanceTo(this.pos)<=e.radius+8)return!0}return!1}onBeamClashOutcome(e,t,i,n){const s=this.pos.clone().sub(i);if(s.lengthSq()<.01&&s.set(0,0,1),s.normalize(),e==="player_win")this.mana=Math.min(this.maxMana,this.mana+25),this.energyStripFlash=1,this.vel.copy(s).multiplyScalar(28),this.hurtInvuln=Math.max(this.hurtInvuln,.5);else if(e==="boss_win"){const a=s.clone().negate();this.hexShields.spawnCluster(this.pos.clone().addScaledVector(a,3.6),a,{team:"player",scale:4.8,duration:.45,shatter:!0,sparkCount:24}),this.audio.playShieldBreak(),this.explosions.spawn(this.pos,13,1.05,"energy_clash"),this.hooks.onImpactFrame("halftone",.175,this.pos),this.hooks.onHitstop(.145);const r=s.multiplyScalar(175);r.y=Math.min(r.y,-18),this.launchPlayer(24,r,1.45,!0,n,!0)}else this.explosions.spawn(t,10.5,.92,"energy_clash"),this.vel.copy(s).multiplyScalar(58).add(new S(0,10,0)),this.hooks.onCameraShake(1.1),this.hooks.onFlash(.28)}}class Eg{pos=new S(0,34,-52);vel=new S;radius=3.2;hp=2400;maxHp=2400;phase=1;stateLabel="ARCANE SOVEREIGN";isTelegraphingBigAttack=!1;targetPos=new S(0,34,-52);smoothTarget=new S(0,34,-52);repositionTimer=3.2;elapsedTime=0;attackMode="idle";attackTimer=.85;subTimer=0;shotsRemaining=0;lastAttack="idle";queuedSignatureAttack=null;beamAimPoint=new S;beamIsCyan=!1;hurtFlash=0;shieldCooldown=0;beamDamageTick=0;cageNodes=[];cagePhase="inactive";cageTimer=0;cageTelegraphDur=.85;cageFadeDur=.52;cageCenter=new S;cageBaseAngle=0;skySigilMain;skySigilInner;skySigilCore;skySlots=[];skyPhase="inactive";skyTimer=0;skyDropTimer=0;skyDropsRemaining=0;skyAscendDur=.88;skyFadeDur=.85;skySigilCenter=new S;skySlantDir=new Re(1,0);launchTimer=0;staggerMeter=0;hasSlammedThisLaunch=!1;tumbleSpin=new S;pendingLaunchVel=null;lookMatrix=new qe;targetQuat=new Tt;upVec=new S(0,1,0);group;bodyMesh;bodyMat;phase2CrackMesh;phase2CrackMat;phase2Halo;phase2HaloMat;phase3Halo;phase3HaloMat;phase3Wings;mainSigil;outerSigil;trail;telegraphLine;telegraphMat;funnels=[];world;destruction;audio;hexShields;explosions;projectiles;hooks;vantagePoints=[new S(0,36,-54),new S(-54,34,-34),new S(56,42,-48),new S(0,50,-86),new S(-68,32,14),new S(70,36,12),new S(0,40,-18)];constructor(e,t,i,n,s,a,r,l){this.world=t,this.destruction=i,this.audio=n,this.hexShields=s,this.explosions=a,this.projectiles=r,this.hooks=l,this.group=new bt;const c=new _t(4.4,4.4,4.4);this.bodyMat=new si({color:1973542,emissive:2757640,roughness:.42,metalness:.32}),this.bodyMesh=new le(c,this.bodyMat),this.bodyMesh.castShadow=!0,this.group.add(this.bodyMesh);const h=new ju(new _t(4.52,4.52,4.52));this.phase2CrackMat=new wn({color:16752690,transparent:!0,opacity:.92,blending:Je}),this.phase2CrackMesh=new Yu(h,this.phase2CrackMat),this.phase2CrackMesh.visible=!1,this.bodyMesh.add(this.phase2CrackMesh),this.phase2HaloMat=new st({color:16755256,transparent:!0,opacity:.78,blending:Je,depthWrite:!1}),this.phase2Halo=new le(new Qi(4.95,.13,8,40),this.phase2HaloMat),this.phase2Halo.rotation.x=Math.PI*.38,this.phase2Halo.visible=!1,this.group.add(this.phase2Halo),this.phase3HaloMat=new st({color:16723044,transparent:!0,opacity:.86,blending:Je,depthWrite:!1}),this.phase3Halo=new le(new Qi(6.45,.16,8,48),this.phase3HaloMat),this.phase3Halo.rotation.x=-Math.PI*.28,this.phase3Halo.visible=!1,this.group.add(this.phase3Halo),this.phase3Wings=new bt;const u=new ps(1,0),d=new st({color:16726904,transparent:!0,opacity:.85,blending:Je,depthWrite:!1}),p=[[-4.6,2.2,-1.6,.55],[4.6,2.2,-1.6,-.55],[-4.2,-2,-1.8,1.05],[4.2,-2,-1.8,-1.05]];for(const[y,M,x,A]of p){const w=new le(u,d);w.position.set(y,M,x),w.scale.set(.55,3.6,.28),w.rotation.z=A,this.phase3Wings.add(w)}this.phase3Wings.visible=!1,this.group.add(this.phase3Wings),this.group.position.copy(this.pos),e.add(this.group),this.mainSigil=new Ht("gold",5.8),e.add(this.mainSigil.mesh),this.outerSigil=new Ht("crimson",9.6),this.outerSigil.setOpacity(.32),e.add(this.outerSigil.mesh),this.trail=new br(e,{maxPoints:34,width:.62,maxAge:.65,color:16751421,minSpacing:.85});const g=new dt().setFromPoints([new S,new S(0,0,-1)]);this.telegraphMat=new wn({color:16755251,transparent:!0,opacity:.85}),this.telegraphLine=new ss(g,this.telegraphMat),this.telegraphLine.visible=!1,e.add(this.telegraphLine);const v=new ps(1,0);for(let y=0;y<6;y++){const M=y%2===0?"blue_beam":"pink_orb",x=M==="pink_orb",A=new si({color:x?16743400:5691647,emissive:x?14235903:1476863,emissiveIntensity:1.85,roughness:.18}),w=new le(v,A);e.add(w);const C=new Ht(x?"violet":"cyan",x?2.8:3.5);C.setOpacity(1),C.setCharge(.65),e.add(C.mesh);const R=new dt().setFromPoints([new S,new S]),b=new wn({color:x?16731816:16739115,transparent:!0,opacity:.72}),_=new ss(R,b);e.add(_),this.funnels.push({mesh:w,sigil:C,tether:_,kind:M,angle:y/6*Math.PI*2,orbitRadius:11+y%3*3.8,heightOffset:(y%2===0?1:-1)*(3.2+y%3*1.1),fireTimer:.9+y*.42,beamCooldown:2.2+y*.7,active:y<4})}for(let y=0;y<6;y++){const M=new Ht("crimson",3.4);M.setOpacity(0),M.mesh.visible=!1,e.add(M.mesh);const x=new dt().setFromPoints([new S,new S(0,0,-1)]),A=new wn({color:16734754,transparent:!0,opacity:.9}),w=new ss(x,A);w.visible=!1,e.add(w),this.cageNodes.push({sigil:M,line:w,lineMat:A,origin:new S,dir:new S(0,0,-1)})}this.skySigilMain=new Ht("crimson",34),this.skySigilMain.mesh.rotation.x=Math.PI/2,this.skySigilMain.setOpacity(0),this.skySigilMain.mesh.visible=!1,e.add(this.skySigilMain.mesh),this.skySigilInner=new Ht("violet",22),this.skySigilInner.mesh.rotation.x=Math.PI/2,this.skySigilInner.setOpacity(0),this.skySigilInner.mesh.visible=!1,e.add(this.skySigilInner.mesh),this.skySigilCore=new Ht("gold",12.5),this.skySigilCore.mesh.rotation.x=Math.PI/2,this.skySigilCore.setOpacity(0),this.skySigilCore.mesh.visible=!1,e.add(this.skySigilCore.mesh);const m=new On(2.8,4.6,30);m.rotateX(-Math.PI/2);const f=new On(2.2,3.2,28);for(let y=0;y<7;y++){const M=new Ht("gold",4.6);M.setOpacity(0),M.mesh.visible=!1,e.add(M.mesh);const x=new st({color:16762954,transparent:!0,opacity:0,side:Ke,blending:Je,depthWrite:!1}),A=new le(f,x);A.visible=!1,A.renderOrder=9,e.add(A);const w=new st({color:16729626,transparent:!0,opacity:0,side:Ke,blending:Je,depthWrite:!1}),C=new le(m,w);C.visible=!1,C.renderOrder=8,e.add(C);const R=new dt().setFromPoints([new S,new S(0,50,0)]),b=new wn({color:16755256,transparent:!0,opacity:0}),_=new ss(R,b);_.visible=!1,e.add(_),this.skySlots.push({portalSigil:M,airRing:A,airRingMat:x,groundRing:C,groundRingMat:w,beam:_,beamMat:b,spawnPos:new S,interceptPt:new S,impactPt:new S,dir:new S(0,-1,0),age:0,telegraphDur:.34,totalDur:1.05,fired:!1,isGrand:!1,active:!1})}}reset(){this.pos.set(0,36,-54),this.vel.set(0,0,0),this.targetPos.copy(this.pos),this.smoothTarget.copy(this.pos),this.elapsedTime=0,this.hp=this.maxHp,this.phase=1,this.stateLabel="ARCANE SOVEREIGN",this.attackMode="idle",this.lastAttack="idle",this.queuedSignatureAttack=null,this.attackTimer=.75,this.subTimer=0,this.shotsRemaining=0,this.clearSpecialVfx(),this.repositionTimer=3.2,this.isTelegraphingBigAttack=!1,this.hurtFlash=0,this.shieldCooldown=0,this.launchTimer=0,this.staggerMeter=0,this.hasSlammedThisLaunch=!1,this.pendingLaunchVel=null,this.telegraphLine.visible=!1,this.outerSigil.setOpacity(.28),this.outerSigil.setCharge(.35),this.mainSigil.setPalette("gold"),this.mainSigil.setCharge(.25),this.mainSigil.mesh.scale.setScalar(1),this.phase2CrackMesh.visible=!1,this.phase2CrackMat.color.setHex(16752690),this.phase2Halo.visible=!1,this.phase2HaloMat.color.setHex(16755256),this.phase3Halo.visible=!1,this.phase3Wings.visible=!1,this.trail.clear(),this.group.visible=!0,this.mainSigil.setOpacity(1),this.mainSigil.mesh.visible=!0;for(let e=0;e<this.funnels.length;e++){const t=this.funnels[e],i=e<4;t.active=i,t.angle=e/4*Math.PI*2,t.fireTimer=.85+e*.45,t.beamCooldown=1.9+e*.75;const n=new S(this.pos.x+Math.cos(t.angle)*t.orbitRadius,this.pos.y+t.heightOffset,this.pos.z+Math.sin(t.angle)*t.orbitRadius);t.mesh.position.copy(n),t.sigil.mesh.position.copy(n),t.mesh.visible=i,t.sigil.mesh.visible=i,t.tether.visible=i}this.syncIdleVisuals(.016,new S(0,6.5,48))}syncIdleVisuals(e,t){if(this.hp<=0)return;this.elapsedTime+=e,this.group.position.copy(this.pos),this.group.lookAt(t),this.bodyMesh.rotation.z+=e*.45;const i=t.clone().sub(this.pos).normalize();this.mainSigil.update(e),this.mainSigil.mesh.position.copy(this.pos).addScaledVector(i,3.3),this.mainSigil.mesh.lookAt(t),this.outerSigil.update(e),this.outerSigil.mesh.position.copy(this.pos).addScaledVector(i,2.2),this.outerSigil.mesh.lookAt(t);for(const n of this.funnels){if(!n.active)continue;n.angle+=e*.85;const s=new S(this.pos.x+Math.cos(n.angle)*n.orbitRadius,this.pos.y+n.heightOffset+Math.sin(n.angle*2)*1.8,this.pos.z+Math.sin(n.angle)*n.orbitRadius);n.mesh.position.lerp(s,1-Math.exp(-7*e)),n.sigil.update(e),n.sigil.mesh.position.copy(n.mesh.position),n.sigil.mesh.lookAt(t);const a=n.tether.geometry.attributes.position;a.setXYZ(0,this.pos.x,this.pos.y,this.pos.z),a.setXYZ(1,n.mesh.position.x,n.mesh.position.y,n.mesh.position.z),a.needsUpdate=!0}}isDefeated(){return this.hp<=0}releaseQueuedLaunch(){this.pendingLaunchVel&&(this.vel.copy(this.pendingLaunchVel),this.pendingLaunchVel=null)}update(e,t,i,n,s){if(this.hp<=0){this.group.visible=!1,this.mainSigil.setOpacity(0),this.outerSigil.setOpacity(0),this.telegraphLine.visible=!1,this.clearSpecialVfx();for(const l of this.funnels)l.mesh.visible=!1,l.sigil.mesh.visible=!1,l.tether.visible=!1;return}if(this.elapsedTime+=e,this.hurtFlash=Math.max(0,this.hurtFlash-e),this.shieldCooldown=Math.max(0,this.shieldCooldown-e),this.beamDamageTick=Math.max(0,this.beamDamageTick-e),this.staggerMeter=Math.max(0,this.staggerMeter-8*e),this.processIncomingHits(e,i),this.hp<=0)return;this.updateSpecialVfx(e);const a=this.hp/this.maxHp;if(this.phase===1&&a<=.65?this.enterPhase(2):this.phase===2&&a<=.32&&this.enterPhase(3),this.projectiles.isBeamClashActive())this.vel.multiplyScalar(Math.exp(-8.5*e)),this.telegraphLine.visible=!1,this.isTelegraphingBigAttack=!1,this.stateLabel="BEAM CLASH!";else if(this.launchTimer>0){this.launchTimer=Math.max(0,this.launchTimer-e),this.stateLabel="STAGGERED / LAUNCHED!",this.telegraphLine.visible=!1,this.isTelegraphingBigAttack=!1,this.vel.y-=32*e,this.vel.multiplyScalar(Math.exp(-.34*e));const l=this.vel.clone();this.pos.addScaledVector(this.vel,e);const c=new S;if(this.world.resolveSphereCollision(this.pos,this.vel,this.radius,c)){const d=-l.dot(c);if(d>18&&!this.hasSlammedThisLaunch){this.hasSlammedThisLaunch=!0;const p=this.pos.clone().addScaledVector(c,-this.radius*.7),g=X.clamp(d*.14,6.5,11.5),v=this.world.damageBreakableNear(p,5.5,130);for(const m of v)this.destruction.shatterPillar(m.center,m.size),this.explosions.spawn(m.center,9.2,.8);this.destruction.spawnCrater(p,c,g),this.explosions.spawn(p,9.5,.85),this.audio.playExplosion(1.65),this.hooks.onCameraShake(1.65),this.hooks.onImpactFrame("halftone",.11,p),this.hooks.onHitstop(.07),this.vel.copy(l.reflect(c).multiplyScalar(.36))}}const u=this.world.sampleGroundSurfaceHeight(this.pos,8.5);u!==null&&this.vel.length()>16&&this.destruction.spawnSkimDebris(this.pos,this.vel,1.75,u.y),this.bodyMesh.rotation.x+=this.tumbleSpin.x*e,this.bodyMesh.rotation.y+=this.tumbleSpin.y*e,this.bodyMesh.rotation.z+=this.tumbleSpin.z*e}else if(s.bossActive){if(this.repositionTimer-=e,this.repositionTimer<=0&&this.attackMode!=="beam_charge"&&this.attackMode!=="heavy_orb_charge"&&this.attackMode!=="skyfall_meteor_rain"){const y=this.vantagePoints[Math.floor(Math.random()*this.vantagePoints.length)];this.targetPos.copy(y),this.phase===3&&(this.targetPos.y+=7),this.repositionTimer=this.phase===3?3.5:4.8}const l=Math.cos(this.elapsedTime*.85)*3.6,c=Math.sin(this.elapsedTime*1.45)*2.2,h=new S(this.targetPos.x+l,this.targetPos.y+c,this.targetPos.z),u=this.phase===1?.9:this.phase===2?1.16:1.36,d=this.phase===1?.94:this.phase===2?1.14:1.32;this.smoothTarget.lerp(h,1-Math.exp(-2.8*d*e));const p=(s.bossDifficulty==="hyper"?1.42:s.bossDifficulty==="zen"?.68:1)*u,g=(s.bossDifficulty==="hyper"?1.24:s.bossDifficulty==="zen"?.82:1)*d,v=this.smoothTarget.clone().sub(this.pos).multiplyScalar(2.35*g),m=(this.phase===3?44:this.phase===2?38:32)*g;v.length()>m&&v.setLength(m);const f=1-Math.exp(-5.5*e);this.vel.lerp(v,f),this.pos.addScaledVector(this.vel,e),this.world.resolveSphereCollision(this.pos,this.vel,this.radius),this.updateAttacks(e*p,i,n),this.updateFunnels(e*p,i,n)}else this.telegraphLine.visible=!1,this.isTelegraphingBigAttack=!1,this.stateLabel="STANDBY (SANDBOX)";if(this.group.position.copy(this.pos),this.launchTimer<=0){this.lookMatrix.lookAt(i,this.pos,this.upVec),this.targetQuat.setFromRotationMatrix(this.lookMatrix),this.group.quaternion.slerp(this.targetQuat,1-Math.exp(-8.5*e));const l=1-Math.exp(-7.5*e);this.bodyMesh.rotation.x=X.lerp(this.bodyMesh.rotation.x,0,l),this.bodyMesh.rotation.y=X.lerp(this.bodyMesh.rotation.y,0,l),this.bodyMesh.rotation.z+=e*(.45+this.phase*.28)}if(this.bodyMat.emissive.setHex(this.hurtFlash>0?16759671:this.phase===3?6035464:this.phase===2?4332809:2757640),this.phase2Halo.visible){this.phase2Halo.rotation.z-=e*(this.phase===3?2.4:1.35),this.phase2Halo.rotation.y+=e*.7;const l=1+Math.sin(this.elapsedTime*6.5)*.04;this.phase2Halo.scale.setScalar(l)}if(this.phase3Halo.visible){this.phase3Halo.rotation.z+=e*2.1,this.phase3Halo.rotation.x=-Math.PI*.28+Math.sin(this.elapsedTime*2.4)*.22;const l=1+Math.sin(this.elapsedTime*9)*.06;this.phase3Halo.scale.setScalar(l)}if(this.phase3Wings.visible){const l=1+Math.sin(this.elapsedTime*7.5)*.09;this.phase3Wings.scale.set(l,1+Math.cos(this.elapsedTime*5.2)*.06,1),this.phase3Wings.rotation.z=Math.sin(this.elapsedTime*3.1)*.14}const r=i.clone().sub(this.pos).normalize();this.mainSigil.update(e),this.mainSigil.mesh.position.copy(this.pos).addScaledVector(r,3.3),this.mainSigil.mesh.lookAt(i),this.outerSigil.update(e),this.outerSigil.mesh.position.copy(this.pos).addScaledVector(r,2.2),this.outerSigil.mesh.lookAt(i),this.trail.addPoint(this.pos),this.trail.update(e,t)}enterPhase(e){if(this.phase=e,this.attackMode="idle",this.attackTimer=.75,this.telegraphLine.visible=!1,this.isTelegraphingBigAttack=!1,this.explosions.spawn(this.pos,e===3?11.5:8,.9,"energy_clash"),this.audio.playExplosion(1.45),this.hooks.onImpactFrame("halftone",.11,this.pos),this.hooks.onHitstop(.085),this.hooks.onCameraShake(1.45),this.hooks.onFlash(.42),e===2){this.stateLabel="SIX-CIRCLE FUNNEL STORM",this.hooks.onEpicNotice("PHASE II · FUNNEL STORM","gold"),this.phase2CrackMesh.visible=!0,this.phase2CrackMat.color.setHex(16753720),this.phase2Halo.visible=!0,this.phase2HaloMat.color.setHex(16755256),this.queuedSignatureAttack="cross_laser_cage";for(let t=0;t<this.funnels.length;t++){const i=this.funnels[t];i.active=!0,i.angle=t/this.funnels.length*Math.PI*2,i.mesh.visible=!0,i.sigil.mesh.visible=!0,i.tether.visible=!0}this.outerSigil.setOpacity(.58)}else this.stateLabel="CATACLYSM OVERDRIVE",this.hooks.onEpicNotice("PHASE III · CATACLYSM OVERDRIVE","crimson"),this.phase2CrackMesh.visible=!0,this.phase2CrackMat.color.setHex(16723048),this.phase2Halo.visible=!0,this.phase2HaloMat.color.setHex(16732728),this.phase3Halo.visible=!0,this.phase3Wings.visible=!0,this.queuedSignatureAttack="skyfall_meteor_rain",this.mainSigil.setPalette("crimson"),this.outerSigil.setOpacity(.92),this.outerSigil.setCharge(.9)}updateAttacks(e,t,i){const n=t.clone().sub(this.pos),s=Math.max(1,n.length());if(this.attackMode==="idle"){this.isTelegraphingBigAttack=!1,this.telegraphLine.visible=!1,this.mainSigil.setCharge(.25);const a=1-Math.exp(-7*e);if(this.mainSigil.mesh.scale.lerp(new S(1,1,1),a),this.attackTimer-=e,this.attackTimer<=0){let r;if(this.queuedSignatureAttack)r=this.queuedSignatureAttack,this.queuedSignatureAttack=null;else{const l=["barrage","curved_homing_volley","funnel_beam_salvo","beam_charge","heavy_orb_charge"];this.phase>=2&&l.push("cross_laser_cage","cross_laser_cage"),this.phase===3&&l.push("skyfall_meteor_rain","skyfall_meteor_rain");const c=l.filter(h=>h!==this.lastAttack);r=c[Math.floor(Math.random()*c.length)]}this.lastAttack=r,r==="barrage"?this.startBarrage(this.phase===1?14:this.phase===2?18:22):r==="curved_homing_volley"?this.startCurvedHomingVolley(this.phase===1?8:this.phase===2?11:14):r==="funnel_beam_salvo"?this.startFunnelBeamSalvo(this.phase===1?4:this.phase===2?6:8):r==="beam_charge"?this.startBeamCharge(this.phase===3):r==="cross_laser_cage"?this.startCrossLaserCage(t):r==="skyfall_meteor_rain"?this.startSkyfallMeteorRain(t):this.startHeavyOrbCharge()}return}if(this.attackMode==="cross_laser_cage"){this.isTelegraphingBigAttack=!0,this.mainSigil.setCharge(.88),this.cageTimer-=e;const a=X.clamp(1-this.cageTimer/this.cageTelegraphDur,0,1);a<.28&&this.cageCenter.lerp(t,1-Math.exp(-5*e));const r=Math.sin(this.elapsedTime*(a>.68?55:24))>-.35;for(let l=0;l<this.cageNodes.length;l++){const c=this.cageNodes[l],h=this.cageBaseAngle+l/6*Math.PI*2,u=l%2===0?5.6:-3.4,d=22.5;c.origin.set(this.cageCenter.x+Math.cos(h)*d,Math.max(4.5,this.cageCenter.y+u),this.cageCenter.z+Math.sin(h)*d);const p=h+(l%2===0?.14:-.14),g=new S(-Math.sin(p)*2.2,l%2===0?-.9:1.1,Math.cos(p)*2.2),v=this.cageCenter.clone().add(g);c.dir.copy(v).sub(c.origin).normalize(),c.sigil.mesh.visible=!0,c.sigil.mesh.position.copy(c.origin),c.sigil.mesh.lookAt(v);const m=.42+X.clamp(a*2.4,0,.58)+a*.28;c.sigil.mesh.scale.setScalar(m),c.sigil.setOpacity(Math.min(1,a*3)*.96),c.sigil.setCharge(.35+a*.65),c.sigil.update(e),c.line.visible=r;const f=c.origin.clone().addScaledVector(c.dir,66),y=c.line.geometry.attributes.position;y.setXYZ(0,c.origin.x,c.origin.y,c.origin.z),y.setXYZ(1,f.x,f.y,f.z),y.needsUpdate=!0,c.lineMat.color.setHex(a>.68?16720404:16755251),c.lineMat.opacity=.45+a*.55}if(this.cageTimer<=0){for(const l of this.cageNodes)l.line.visible=!1,this.projectiles.spawnBeam({team:"boss",origin:l.origin.clone(),direction:l.dir.clone(),maxLength:220,radius:1.55,duration:.62,damagePerSecond:44,knockbackForce:155,massive:!1,colorCore:16777215,colorOuter:16725540});this.hooks.onCameraShake(1.35),this.hooks.onFlash(.24),this.cagePhase="fade",this.cageTimer=this.cageFadeDur,this.isTelegraphingBigAttack=!1,this.attackMode="idle",this.attackTimer=this.phase===3?1.05:1.35}return}if(this.attackMode==="skyfall_meteor_rain"){this.isTelegraphingBigAttack=!0,this.mainSigil.setCharge(.95);const a=X.clamp(t.x,-380,380),r=X.clamp(t.z,-380,380),l=Math.max(76,t.y+46),c=1-Math.exp(-(this.skyPhase==="ascend"?5.2:3.6)*e),h=1-Math.exp(-7.5*e);if(this.skySigilCenter.x=X.lerp(this.skySigilCenter.x,a,c),this.skySigilCenter.z=X.lerp(this.skySigilCenter.z,r,c),this.skySigilCenter.y=Math.max(t.y+36,X.lerp(this.skySigilCenter.y,l,h)),this.targetPos.set(X.clamp(this.skySigilCenter.x-this.skySlantDir.x*26,-380,380),Math.min(265,Math.max(66,t.y+28)),X.clamp(this.skySigilCenter.z-this.skySlantDir.y*26,-380,380)),this.skyPhase==="ascend"){this.skyTimer-=e;const u=X.clamp(1-this.skyTimer/this.skyAscendDur,0,1),d=.14+Math.pow(u,.7)*.86,p=Math.min(1,u*1.9);this.syncSkySigilTransforms(d,p,.45+u*.55,e*1.5),this.skyTimer<=0&&(this.skyPhase="rain",this.skyDropTimer=.04)}else if(this.skyPhase==="rain"){const u=1+Math.sin(this.elapsedTime*11)*.03;if(this.syncSkySigilTransforms(u,1,1,e*2.1),this.skyDropTimer-=e,this.skyDropTimer<=0&&this.skyDropsRemaining>0){const d=this.skyDropsRemaining===1,p=d||this.skyDropsRemaining===7||this.skyDropsRemaining===4;this.scheduleSkyfallMeteor(t,i,p,d),this.skyDropsRemaining--,this.skyDropTimer=this.skyDropsRemaining===1?.52:.34}this.skyDropsRemaining<=0&&(this.skyPhase="fade",this.skyTimer=this.skyFadeDur,this.isTelegraphingBigAttack=!1,this.attackMode="idle",this.attackTimer=1.35)}return}if(this.attackMode==="barrage"){if(this.subTimer-=e,this.mainSigil.setCharge(.58),this.subTimer<=0&&this.shotsRemaining>0){const a=Math.min(.55,s/100),r=t.clone().addScaledVector(i,a*.42),l=new S((Math.random()-.5)*8.5,(Math.random()-.5)*6.5,(Math.random()-.5)*3),c=this.pos.clone().add(l),h=Math.random()<.25,u=h?24:12,d=h?16:8.8,p=new S((Math.random()-.5)*u,(Math.random()-.5)*d,(Math.random()-.5)*4),g=r.add(p).sub(c).normalize();this.projectiles.spawnBolt({team:"boss",style:"fireball",origin:c,direction:g,speed:this.phase===3?132:114,damage:9,knockbackForce:118,radius:.85,homingStrength:.38,explosiveScale:1.9,withTrail:!0}),this.audio.playMagicBolt(!0),this.shotsRemaining--,this.subTimer=this.phase===3?.08:.11}this.shotsRemaining<=0&&(this.attackMode="idle",this.attackTimer=this.phase===3?.85:1.15);return}if(this.attackMode==="curved_homing_volley"){if(this.subTimer-=e,this.mainSigil.setCharge(.75),this.subTimer<=0&&this.shotsRemaining>0){const a=this.shotsRemaining/8*Math.PI*2+this.elapsedTime,r=n.clone().normalize(),l=Math.abs(r.y)>.9?new S(1,0,0):new S(0,1,0),c=new S().crossVectors(r,l).normalize(),h=new S().crossVectors(c,r).normalize(),u=c.clone().multiplyScalar(Math.cos(a)).addScaledVector(h,Math.sin(a)*.85+.25).normalize(),d=r.clone().multiplyScalar(.42).addScaledVector(u,.9).normalize(),p=this.pos.clone().addScaledVector(u,4.8);this.projectiles.spawnBolt({team:"boss",style:"curved_arc",origin:p,direction:d,speed:this.phase===3?102:88,damage:11,knockbackForce:92,radius:.88,homingStrength:3.4,curveAxis:u,curveStrength:24,explosiveScale:2.2,withTrail:!0,colorCore:16775388,colorGlow:16748068}),this.audio.playMagicBolt(!0),this.shotsRemaining--,this.subTimer=this.phase===3?.095:.13}this.shotsRemaining<=0&&(this.attackMode="idle",this.attackTimer=this.phase===3?.9:1.2);return}if(this.attackMode==="funnel_beam_salvo"){if(this.subTimer-=e,this.mainSigil.setCharge(.72),this.subTimer<=0&&this.shotsRemaining>0){const a=this.funnels.filter(l=>l.active),r=a[this.shotsRemaining%a.length];if(r){const l=t.clone().addScaledVector(i,.24),c=new S((Math.random()-.5)*7,(Math.random()-.5)*4.5,(Math.random()-.5)*4),h=l.add(c).sub(r.mesh.position).normalize();r.kind==="blue_beam"?this.projectiles.spawnBeam({team:"boss",origin:r.mesh.position.clone(),direction:h,maxLength:320,radius:1.45,duration:.44,damagePerSecond:32,knockbackForce:135,massive:!1,colorCore:16777215,colorOuter:1878271}):(this.projectiles.spawnBolt({team:"boss",style:"pink_orb",origin:r.mesh.position.clone(),direction:h,speed:96,damage:10,knockbackForce:85,radius:.92,homingStrength:1.5,explosiveScale:2,withTrail:!0,colorCore:16773375,colorGlow:16729800}),this.audio.playMagicBolt(!0))}this.shotsRemaining--,this.subTimer=this.phase===3?.16:.22}this.shotsRemaining<=0&&(this.attackMode="idle",this.attackTimer=this.phase===3?.9:1.2);return}if(this.attackMode==="heavy_orb_charge"||this.attackMode==="beam_charge"){const a=this.attackMode==="heavy_orb_charge",r=this.phase===3||a,l=a?1.15:r?1.25:.98;this.attackTimer-=e;const c=X.clamp(1-this.attackTimer/l,0,1);this.isTelegraphingBigAttack=!0,this.mainSigil.setCharge(c),this.mainSigil.mesh.scale.setScalar(1+c*(a?1.25:1.45)),c<.76&&this.beamAimPoint.lerp(t,1-Math.exp(-9*e));const h=this.pos.clone().addScaledVector(this.beamAimPoint.clone().sub(this.pos).normalize(),3.6);this.telegraphLine.visible=!0;const u=this.telegraphLine.geometry.attributes.position;u.setXYZ(0,h.x,h.y,h.z);const d=h.clone().addScaledVector(this.beamAimPoint.clone().sub(h).normalize(),180);if(u.setXYZ(1,d.x,d.y,d.z),u.needsUpdate=!0,this.telegraphMat.color.setHex(this.beamIsCyan&&!a?c>.75?6482175:2531071:c>.75?16722452:16760379),this.attackTimer<=0){const p=this.beamAimPoint.clone().sub(h).normalize();a?(this.projectiles.spawnBolt({team:"boss",style:"cataclysm_orb",origin:h,direction:p,speed:172,damage:24,knockbackForce:195,radius:3.4,heavyOrb:!0,piercesDefense:!0,explosiveScale:13,withTrail:!0}),this.audio.playBeamFire(!0)):this.projectiles.spawnBeam({team:"boss",origin:h,direction:p,maxLength:520,radius:r?3.5:2.35,duration:r?.95:.68,damagePerSecond:r?58:38,knockbackForce:r?205:160,massive:r,colorCore:16777215,colorOuter:this.beamIsCyan?2009855:r?16726804:16743194}),this.hooks.onCameraShake(r?1.25:.8),this.telegraphLine.visible=!1,this.isTelegraphingBigAttack=!1,this.attackMode="idle",this.attackTimer=this.phase===3?1:1.3}}}startBarrage(e){this.attackMode="barrage",this.shotsRemaining=e,this.subTimer=.05,this.stateLabel="ZOLTRAAK BARRAGE"}startCurvedHomingVolley(e){this.attackMode="curved_homing_volley",this.shotsRemaining=e,this.subTimer=.06,this.stateLabel="CURVED SOLAR ARCS"}startFunnelBeamSalvo(e){this.attackMode="funnel_beam_salvo",this.shotsRemaining=e,this.subTimer=.08,this.stateLabel="BLUE & PINK FUNNEL BARRAGE"}startHeavyOrbCharge(){this.attackMode="heavy_orb_charge",this.attackTimer=1.15,this.beamAimPoint.copy(this.pos).add(new S(0,-8,40)),this.audio.playBeamCharge(),this.stateLabel="CATACLYSM BLAST!"}startBeamCharge(e){this.attackMode="beam_charge",this.beamIsCyan=!e&&Math.random()<.65,this.attackTimer=e?1.25:.98,this.beamAimPoint.copy(this.pos).add(new S(0,-8,40)),this.audio.playBeamCharge(),this.stateLabel=e?"CATACLYSM SOLAR BEAM!":this.beamIsCyan?"AZURE ZOLTRAAK BEAM!":"SOLAR ZOLTRAAK BEAM!"}startCrossLaserCage(e){this.attackMode="cross_laser_cage",this.cagePhase="telegraph",this.cageTimer=this.cageTelegraphDur,this.cageCenter.copy(e),this.cageBaseAngle=Math.random()*Math.PI*2,this.audio.playCageLock(),this.stateLabel="ORBITAL CROSS-LASER CAGE!"}startSkyfallMeteorRain(e){this.attackMode="skyfall_meteor_rain",this.skyPhase="ascend",this.skyTimer=this.skyAscendDur,this.skyDropsRemaining=7,this.skyDropTimer=.08;const t=Math.random()*Math.PI*2;this.skySlantDir.set(Math.cos(t),Math.sin(t)),this.skySigilCenter.set(X.clamp(e.x,-380,380),Math.max(76,e.y+46),X.clamp(e.z,-380,380)),this.targetPos.set(X.clamp(this.skySigilCenter.x-this.skySlantDir.x*26,-380,380),Math.min(265,Math.max(66,e.y+28)),X.clamp(this.skySigilCenter.z-this.skySlantDir.y*26,-380,380)),this.audio.playSkyfallSummon(),this.hooks.onCameraShake(.65),this.stateLabel="SKYFALL METEOR RAIN!"}syncSkySigilTransforms(e,t,i,n){this.skySigilMain.mesh.visible=t>.01,this.skySigilMain.mesh.position.copy(this.skySigilCenter),this.skySigilMain.mesh.scale.setScalar(e),this.skySigilMain.setOpacity(t*.94),this.skySigilMain.setCharge(i),this.skySigilMain.update(n),this.skySigilInner.mesh.visible=t>.01,this.skySigilInner.mesh.position.set(this.skySigilCenter.x,this.skySigilCenter.y-3.6,this.skySigilCenter.z),this.skySigilInner.mesh.scale.setScalar(e*1.04),this.skySigilInner.setOpacity(t*.85),this.skySigilInner.setCharge(i),this.skySigilInner.update(-n*1.25),this.skySigilCore.mesh.visible=t>.01,this.skySigilCore.mesh.position.set(this.skySigilCenter.x,this.skySigilCenter.y-6.8,this.skySigilCenter.z),this.skySigilCore.mesh.scale.setScalar(e*.98),this.skySigilCore.setOpacity(t*.92),this.skySigilCore.setCharge(Math.min(1,i+.15)),this.skySigilCore.update(n*1.8)}scheduleSkyfallMeteor(e,t,i,n){const s=this.skySlots.find(C=>!C.active)??this.skySlots[0],a=n?.48:.34,r=n?136:154,c=Math.max(36,this.skySigilCenter.y-2-e.y)/r,h=Math.min(.45,(a+c)*.55),u=n?1.5:i?3:8.5+Math.random()*8.5,d=Math.random()*Math.PI*2,p=X.clamp(e.x+t.x*h+Math.cos(d)*u,-122,122),g=X.clamp(e.z+t.z*h+Math.sin(d)*u,-122,122),v=Math.max(1.8,Math.min(this.skySigilCenter.y-30,e.y+t.y*h*.35));s.interceptPt.set(p,v,g);const m=n?5.5:9+Math.random()*4.5;let f=s.interceptPt.x+this.skySlantDir.x*m-this.skySigilCenter.x,y=s.interceptPt.z+this.skySlantDir.y*m-this.skySigilCenter.z;const M=n?10:25,x=Math.hypot(f,y);x>M&&(f=f/x*M,y=y/x*M),s.spawnPos.set(this.skySigilCenter.x+f,Math.max(s.interceptPt.y+34,this.skySigilCenter.y-2.2),this.skySigilCenter.z+y),s.dir.copy(s.interceptPt).sub(s.spawnPos).normalize();const A=this.world.raycast(s.spawnPos,s.dir,360);if(A)s.impactPt.copy(A.point);else{const C=s.dir.y<-.05?-s.spawnPos.y/s.dir.y:220;s.impactPt.copy(s.spawnPos).addScaledVector(s.dir,Math.min(320,Math.max(40,C))),s.impactPt.y=Math.max(0,s.impactPt.y)}s.active=!0,s.fired=!1,s.isGrand=n,s.age=0,s.telegraphDur=a,s.totalDur=a+.72,s.portalSigil.mesh.visible=!0,s.portalSigil.mesh.position.copy(s.spawnPos),s.portalSigil.mesh.lookAt(s.interceptPt),s.portalSigil.mesh.scale.setScalar(n?1.55:.95),s.portalSigil.setOpacity(.95),s.portalSigil.setCharge(.5),s.airRing.visible=s.interceptPt.y>s.impactPt.y+4.5,s.airRing.position.copy(s.interceptPt),s.airRing.lookAt(s.spawnPos),s.airRing.scale.setScalar(n?2.4:1.65),s.airRingMat.color.setHex(n?16730146:16763976),s.airRingMat.opacity=.88,s.groundRing.visible=!0,s.groundRing.position.set(s.impactPt.x,s.impactPt.y+.24,s.impactPt.z),s.groundRing.scale.setScalar(n?2.6:1.85),s.groundRingMat.color.setHex(n?16720404:16734754),s.groundRingMat.opacity=.94,s.beam.visible=!0;const w=s.beam.geometry.attributes.position;w.setXYZ(0,s.spawnPos.x,s.spawnPos.y,s.spawnPos.z),w.setXYZ(1,s.impactPt.x,s.impactPt.y+.2,s.impactPt.z),w.needsUpdate=!0,s.beamMat.color.setHex(n?16726808:16755256),s.beamMat.opacity=.78}updateSpecialVfx(e){if(this.cagePhase==="fade"){this.cageTimer-=e;const t=X.clamp(this.cageTimer/this.cageFadeDur,0,1);for(const i of this.cageNodes)i.line.visible=!1,i.sigil.setOpacity(t*.9),i.sigil.mesh.scale.setScalar(1+(1-t)*.35),i.sigil.update(e),t<=.01&&(i.sigil.mesh.visible=!1);this.cageTimer<=0&&(this.cagePhase="inactive")}if(this.skyPhase==="fade"){this.skyTimer-=e;const t=X.clamp(this.skyTimer/this.skyFadeDur,0,1);this.syncSkySigilTransforms(1+(1-t)*.14,t,t*.85,e),this.skyTimer<=0&&(this.skySigilMain.mesh.visible=!1,this.skySigilInner.mesh.visible=!1,this.skySigilCore.mesh.visible=!1,this.skyPhase="inactive")}for(const t of this.skySlots)if(t.active)if(t.age+=e,t.fired){const i=Math.min(1,(t.age-t.telegraphDur)/Math.max(.01,t.totalDur-t.telegraphDur)),n=1-i;t.portalSigil.setOpacity(n*.9),t.portalSigil.mesh.scale.setScalar((t.isGrand?1.85:1.15)*(1+i*.35)),t.portalSigil.update(e*1.4),t.groundRing.scale.setScalar((t.isGrand?1.15:.85)*(1-i*.45)),t.groundRing.rotation.y+=e*7,t.groundRingMat.opacity=n*.9,t.airRing.visible&&(t.airRing.scale.setScalar((t.isGrand?1.05:.75)*(1+i*.4)),t.airRingMat.opacity=Math.max(0,(1-i*1.8)*.85)),t.beamMat.opacity=Math.max(0,(1-i*2.2)*.8),i>=1&&(t.active=!1,t.portalSigil.mesh.visible=!1,t.airRing.visible=!1,t.groundRing.visible=!1,t.beam.visible=!1)}else{const i=Math.min(1,t.age/t.telegraphDur),n=(t.isGrand?1.55:.95)*(.45+i*.72);t.portalSigil.mesh.scale.setScalar(n),t.portalSigil.setCharge(.4+i*.6),t.portalSigil.setOpacity(.96),t.portalSigil.update(e*2.4);const s=X.lerp(t.isGrand?2.6:1.9,t.isGrand?1.15:.85,i);t.groundRing.scale.setScalar(s),t.groundRing.rotation.y+=e*5.2,t.groundRingMat.opacity=.65+i*.35,t.airRing.visible&&(t.airRing.scale.setScalar(X.lerp(t.isGrand?2.4:1.7,t.isGrand?1.05:.75,i)),t.airRing.rotation.z+=e*6,t.airRingMat.opacity=.55+i*.42);const a=.55+.45*Math.sin(this.elapsedTime*52);t.beamMat.opacity=(.42+i*.56)*a,i>.72&&t.beamMat.color.setHex(16722452),t.age>=t.telegraphDur&&(t.fired=!0,this.explosions.spawn(t.spawnPos,t.isGrand?7.8:4.6,.36,"energy_clash"),this.projectiles.spawnBolt({team:"boss",style:"sky_meteor",origin:t.spawnPos.clone(),direction:t.dir.clone(),speed:t.isGrand?136:154,damage:t.isGrand?26:18,knockbackForce:t.isGrand?210:172,radius:t.isGrand?3.35:2.25,heavyOrb:!0,piercesDefense:!0,explosiveScale:t.isGrand?15:10.8,withTrail:!0}),this.audio.playBeamFire(t.isGrand),this.hooks.onCameraShake(t.isGrand?.95:.48),t.isGrand&&this.hooks.onFlash(.24))}}clearSpecialVfx(){this.cagePhase="inactive",this.cageTimer=0;for(const e of this.cageNodes)e.sigil.setOpacity(0),e.sigil.mesh.visible=!1,e.line.visible=!1;this.skyPhase="inactive",this.skyTimer=0,this.skyDropsRemaining=0,this.skySigilMain.setOpacity(0),this.skySigilMain.mesh.visible=!1,this.skySigilInner.setOpacity(0),this.skySigilInner.mesh.visible=!1,this.skySigilCore.setOpacity(0),this.skySigilCore.mesh.visible=!1;for(const e of this.skySlots)e.active=!1,e.fired=!1,e.portalSigil.setOpacity(0),e.portalSigil.mesh.visible=!1,e.airRing.visible=!1,e.groundRing.visible=!1,e.beam.visible=!1}updateFunnels(e,t,i){const n=1-Math.exp(-7.5*e);for(let s=0;s<this.funnels.length;s++){const a=this.funnels[s];if(!a.active)continue;a.angle+=e*(1.28+(this.phase-1)*.25);const r=new S(this.pos.x+Math.cos(a.angle)*a.orbitRadius,this.pos.y+a.heightOffset+Math.sin(a.angle*2)*2.1,this.pos.z+Math.sin(a.angle)*a.orbitRadius);a.mesh.position.lerp(r,n),a.mesh.rotation.y+=e*4,a.mesh.rotation.x+=e*2.4,a.sigil.update(e),a.sigil.mesh.position.copy(a.mesh.position),a.sigil.mesh.lookAt(t);const l=a.tether.geometry.attributes.position;if(l.setXYZ(0,this.pos.x,this.pos.y,this.pos.z),l.setXYZ(1,a.mesh.position.x,a.mesh.position.y,a.mesh.position.z),l.needsUpdate=!0,a.fireTimer-=e,a.beamCooldown-=e,a.kind==="blue_beam"&&a.beamCooldown<=0&&this.attackMode!=="funnel_beam_salvo"){const h=t.clone().addScaledVector(i,.2).sub(a.mesh.position).normalize();this.projectiles.spawnBeam({team:"boss",origin:a.mesh.position.clone(),direction:h,maxLength:310,radius:1.35,duration:.42,damagePerSecond:30,knockbackForce:130,massive:!1,colorCore:16777215,colorOuter:2009343}),a.beamCooldown=this.phase===3?3.2:4.4+Math.random()*1.4,a.fireTimer=Math.max(a.fireTimer,1.3)}else if(a.fireTimer<=0){const c=t.clone().add(new S((Math.random()-.5)*6,(Math.random()-.5)*4,0)).sub(a.mesh.position).normalize();this.projectiles.spawnBolt({team:"boss",style:a.kind==="pink_orb"?"pink_orb":"arcane_lance",origin:a.mesh.position.clone(),direction:c,speed:a.kind==="pink_orb"?88:104,damage:8,knockbackForce:68,radius:a.kind==="pink_orb"?.88:.72,homingStrength:a.kind==="pink_orb"?1.45:.55,explosiveScale:1.6,withTrail:!0,colorCore:a.kind==="pink_orb"?16773375:16777215,colorGlow:a.kind==="pink_orb"?16729800:2536703}),a.fireTimer=this.phase===3?1.55:2.25+Math.random()*.75}}}processIncomingHits(e,t){const i=this.launchTimer<=0&&this.shieldCooldown<=0&&this.attackMode==="idle";for(let n=this.projectiles.bolts.length-1;n>=0;n--){const s=this.projectiles.bolts[n];if(!s.active||s.team!=="player"||s.dispersed)continue;const a=s.pos.clone().addScaledVector(s.vel,e);i&&this.hexShields.planDefenseForThreat(this.pos,s.id,s.pos,s.vel,"boss",16765030);const r=this.hexShields.interceptBolt(s.pos,a,s.radius,"boss");if(r){this.projectiles.absorbBoltOnShield(s,r.point,r.normal),this.audio.playHexDeflect(!1),this.shieldCooldown=.72;continue}if(s.pos.distanceTo(this.pos)<this.radius+s.radius+1.2){const c=s.vel.clone().normalize();this.applyDamage(s.damage,!1),this.staggerMeter+=16,this.vel.addScaledVector(c,24),this.staggerMeter>=52&&this.launchTimer<=0&&(this.staggerMeter=0,this.hooks.onImpactFrame("silhouette",.145,this.pos),this.hooks.onHitstop(.125),this.launchBoss(c.multiplyScalar(155).add(new S(0,14,0)),1.35,!0)),this.explosions.spawn(s.pos,2.4,.42),this.audio.playExplosion(.45),this.projectiles.removeBoltAt(n)}}for(const n of this.projectiles.beams){if(!n.active||n.team!=="player"||n.inClash)continue;const s=this.pos.clone().sub(n.origin),a=X.clamp(s.dot(n.dir),0,n.length);if(n.origin.clone().addScaledVector(n.dir,a).distanceTo(this.pos)<n.radius+this.radius+.8&&this.beamDamageTick<=0&&(this.applyDamage(n.damagePerSecond*.16,!0),this.beamDamageTick=.085,!n.hasTriggeredImpact)){n.hasTriggeredImpact=!0,this.explosions.spawn(this.pos,10.5,.92,"energy_clash"),this.hooks.onImpactFrame("halftone",.17,this.pos),this.hooks.onHitstop(.145),this.hooks.onCameraShake(1.7);const l=this.pos.clone().sub(t).normalize();this.launchBoss(l.multiplyScalar(n.knockbackForce).add(new S(0,14,0)),1.55,!0)}}}launchBoss(e,t,i=!1){if(this.launchTimer=Math.max(this.launchTimer,t),this.hasSlammedThisLaunch=!1,this.attackMode="idle",this.attackTimer=.9,this.telegraphLine.visible=!1,this.isTelegraphingBigAttack=!1,this.cagePhase==="telegraph"){this.cagePhase="fade",this.cageTimer=this.cageFadeDur*.6;for(const n of this.cageNodes)n.line.visible=!1}if(this.skyPhase==="ascend"||this.skyPhase==="rain"){this.skyPhase="fade",this.skyTimer=this.skyFadeDur*.6,this.skyDropsRemaining=0;for(const n of this.skySlots)n.active&&!n.fired&&(n.fired=!0,n.age=n.telegraphDur)}i?(this.vel.set(0,0,0),this.pendingLaunchVel=e.clone()):(this.vel.copy(e),this.pendingLaunchVel=null),this.tumbleSpin.set((Math.random()-.5)*10+5,(Math.random()-.5)*10,(Math.random()-.5)*10+5)}applyDamage(e,t){this.hp=Math.max(0,this.hp-e),this.hurtFlash=.14,t&&this.hooks.onCameraShake(.55),this.hp<=0&&(this.explosions.spawn(this.pos,14.5,1.35),this.destruction.spawnCrater(new S(this.pos.x,0,this.pos.z),new S(0,1,0),9.5),this.audio.playExplosion(2),this.audio.playImpactFrameSnap(),this.hooks.onImpactFrame("halftone",.16,this.pos),this.hooks.onHitstop(.12),this.hooks.onCameraShake(2.2),this.hooks.onFlash(.65))}onBeamClashOutcome(e,t,i){const n=this.pos.clone().sub(i);n.lengthSq()<.01&&n.set(0,0,-1),n.normalize(),e==="player_win"?(this.explosions.spawn(this.pos,15.5,1.15,"energy_clash"),this.hooks.onImpactFrame("halftone",.185,this.pos),this.hooks.onHitstop(.16),this.hooks.onCameraShake(2.2),this.hooks.onFlash(.5),this.applyDamage(185,!0),this.hp>0&&this.launchBoss(n.multiplyScalar(195).add(new S(0,18,0)),1.7,!0)):e==="draw"?(this.vel.copy(n).multiplyScalar(55).add(new S(0,8,0)),this.attackMode="idle",this.attackTimer=.8):(this.vel.copy(n).multiplyScalar(20),this.attackMode="idle",this.attackTimer=.7)}takeDismantleHit(e,t){if(this.hp<=0)return!1;if(this.applyDamage(e,!0),this.explosions.spawn(this.pos,11.5,.92,"energy_clash"),this.staggerMeter=0,this.hp>0){const i=t.clone().normalize();this.launchBoss(i.multiplyScalar(172).add(new S(0,16,0)),1.5,!0)}return!0}}const Dn=["primary","heavy","signature","utility"],os={primary:{roman:"I",label:"PRIMARY",pcKey:"KLIK KIRI",mobileBtn:"FIRE",roleDesc:"Sihir tembak utama berulang",accentHex:"#4be4ff"},heavy:{roman:"II",label:"HEAVY",pcKey:"KLIK KANAN / F / Q",mobileBtn:"BEAM",roleDesc:"Sihir charge berat & Beam Clash",accentHex:"#ffbe48"},signature:{roman:"III",label:"SIGNATURE",pcKey:"E / 3",mobileBtn:"SALVO",roleDesc:"Jurus ikonik burst / salvo",accentHex:"#7ef3ff"},utility:{roman:"IV",label:"UTILITY",pcKey:"X / 2 / B",mobileBtn:"BLINK",roleDesc:"Manuver ruang, escape & utilitas",accentHex:"#c682ff"}},Ft={zoltraak_rapid:{id:"zoltraak_rapid",name:"Zoltraak: Rapid Lance",arcaneTitle:"ORDINARY OFFENSIVE MAGIC · RAPID ARRAY",shortLabel:"FIRE",slot:"primary",element:"Aether Cyan",castType:"TAHAN · RAPID",manaCostLabel:"0 MANA",cooldownLabel:"0.13s / SHOT",colorHex:"#46e2ff",accentHex:"#bff7ff",sigilPalette:"cyan",sigilVariant:"lance",stats:{power:46,speed:96,control:90,impact:58},summary:"Menembakkan rentetan tombak sihir Zoltraak berkecepatan tinggi dengan cincin akselerasi ganda dan sedikit pelacakan otomatis ke arah target.",guide:{pc:"Tahan KLIK KIRI sambil terbang untuk menembak terus-menerus. Otomatis lebih akurat saat CAM: LOCK aktif.",mobile:"Tahan tombol FIRE lalu GESER jempol di atas tombol untuk membidik sambil menembak tanpa melepas jari.",mechanics:["Tanpa biaya Mana — ideal untuk menekan Boss secara konstan sambil menjaga regenerasi Barrier Mana.","Setiap proyektil membangun Stagger Meter Boss; rentetan tembakan beruntun dapat menghempaskan Boss!","Otomatis membantu mendorong balik saat terjadi adu energi (Beam Clash)."],proTip:"Kombinasikan dengan terbang melingkar (strafe) berkecepatan tinggi untuk menghujani Boss sembari menghindari barrage oranye."}},giant_zoltraak_beam:{id:"giant_zoltraak_beam",name:"Grand Zoltraak Beam",arcaneTitle:"HIGH-OUTPUT ANNIHILATION RAY · CLASH GRADE",shortLabel:"BEAM",slot:"heavy",element:"Solar-Cyan",castType:"CHARGE · CLASH",manaCostLabel:"30 MANA (12 OVERCHARGE)",cooldownLabel:"CHARGE 0.55s",colorHex:"#ffbe44",accentHex:"#7ef3ff",sigilPalette:"gold",sigilVariant:"beam",stats:{power:96,speed:82,control:74,impact:100},summary:"Memusatkan energi pada lingkaran sihir raksasa lalu melepaskan sinar penghancur kolosal yang membelah arena, memicu Impact Frame, dan mampu beradu langsung dalam Beam Clash.",guide:{pc:"Tahan KLIK KANAN (atau F / Q) hingga cincin reticle penuh, lalu LEPASKAN untuk menembak. Saat Beam Clash, tap/tahan FIRE untuk menang!",mobile:"Tahan tombol BEAM sampai reticle melingkar penuh, lalu lepas. Saat menyala emas (Overcharge), cukup tap cepat!",mechanics:["Memicu Freeze Hitstop + 4-Stage Anime Impact Frame dan melontarkan Boss keras menabrak monolit.","Jika berbenturan dengan Giant Beam milik Boss, memicu adu kekuatan sinematik BEAM CLASH.","Setelah PERFECT DODGE, biaya Mana turun drastis (12 Mana) dan charge selesai secara INSTAN!"],proTip:"Tunggu Boss melakukan telegraph beam raksasa, lalu lepaskan Grand Zoltraak Beam tepat ke arahnya untuk memaksa Beam Clash yang menguntungkan."}},dismantle:{id:"dismantle",name:"Dismantle",arcaneTitle:"WORLD-SLICING SEVERANCE · SPATIAL CLEAVE",shortLabel:"SLICE",slot:"heavy",element:"Crimson-Cyan",castType:"CHARGE · WORLD SLICE",manaCostLabel:"28 MANA (12 OVERCHARGE)",cooldownLabel:"CHARGE 0.45s",colorHex:"#ff3b5c",accentHex:"#66f0ff",sigilPalette:"crimson",sigilVariant:"dismantle",stats:{power:98,speed:92,control:86,impact:100},summary:"Mengunci bidang potong ruang di cakrawala lalu melepaskan tebasan pemisah absolut yang benar-benar membelah menara monolit menjadi dua dengan penampang menyala emas, menghancurkan proyektil di jalurnya, dan merobek tubuh Boss.",guide:{pc:"Tahan KLIK KANAN (atau F / Q) hingga garis tebasan spasial berkilat cyan, lalu LEPASKAN untuk membelah seluruh bangunan & target di depanmu!",mobile:"Tahan tombol SLICE sampai garis potong menyala terang, lalu lepas. Saat Overcharge (Perfect Dodge), tap singkat langsung menebas!",mechanics:["REAL 3D BUILDING SLICING: Seluruh menara & pilar monolit di jalur tebasan benar-benar terbelah dua — bagian atas sempat jeda lalu meluncur miring & runtuh dengan penampang menyala kuning-emas!","Memotong dan melenyapkan seluruh proyektil & meteor Boss yang melintas di bidang tebasan.","Memicu 4-Stage Sakuga Impact Frame (Blue Lightning → White Slash → Black Starburst) + Space-Warp Lens Distortion & Triple Shockwave Rings!"],proTip:"Terbang menyamping sedikit saat men-charge agar sudut tebasan miring secara sinematik — kamu bahkan bisa membelah menara yang sama berkali-kali!"}},homing_zoltraak_barrage:{id:"homing_zoltraak_barrage",name:"Octa-Halo Homing Barrage",arcaneTitle:"MULTI-CIRCLE TRACKING ART · 8 HALOS",shortLabel:"SALVO",slot:"signature",element:"Prism Aether",castType:"BURST · 12 LANCES",manaCostLabel:"24 MANA (12 OVERCHARGE)",cooldownLabel:"5.0s CD",colorHex:"#5ef0ff",accentHex:"#8d9bff",sigilPalette:"cyan",sigilVariant:"barrage",stats:{power:84,speed:86,control:98,impact:78},summary:"Memanggil 8 lingkaran sihir melayang membentuk sayap di sekeliling penyihir, lalu meluncurkan 12 tombak pelacak melengkung bergaya anime secara beruntun ke arah Boss.",guide:{pc:"Tekan E (atau tombol angka 3) kapan saja saat terbang bebas untuk langsung memanggil 8 lingkaran sihir.",mobile:"Tap tombol SALVO di busur kanan. Kamu tetap bebas terbang, dash, dan menghindar selagi ke-12 tombak meluncur.",mechanics:["Setiap tombak melesat melebar ke samping sebelum melengkung tajam mengejar Boss (homing 5.5x).","Tetap menembak otomatis walaupun kamu terus bermanuver mengelilingi monolit atau menghindar.","Biaya Mana dipotong setengah (12 Mana) bila diaktifkan dalam kondisi Perfect Dodge Overcharge."],proTip:"Aktifkan tepat saat Boss mulai berputar cepat di Phase II/III — lengkungan homing-nya mampu mematahkan ritme Boss sambil terus memberi damage."}},arcane_blink:{id:"arcane_blink",name:"Arcane Blink",arcaneTitle:"SPATIAL DISPLACEMENT · INSTANT 35M WARP",shortLabel:"BLINK",slot:"utility",element:"Void Violet",castType:"INSTANT · 35M",manaCostLabel:"14 MANA",cooldownLabel:"3.6s CD",colorHex:"#c47dff",accentHex:"#7ef3ff",sigilPalette:"violet",sigilVariant:"blink",stats:{power:28,speed:100,control:96,impact:64},summary:"Melipat ruang untuk berpindah seketika sejauh 35 meter ke arah gerakan atau bidikan kamera, memutus momentum hempasan, serta lolos instan dari jebakan serangan.",guide:{pc:"Tekan X (atau 2 / B) untuk teleportasi instan ke arah tombol WASD (atau arah pandang kamera jika sedang diam).",mobile:"Arahkan joystick kiri ke rute kabur yang diinginkan, lalu tap tombol ungu BLINK.",mechanics:["Raycast pelindung otomatis mencegah tubuh menembus atau tersangkut di dalam dinding monolit.","DAPAT DIGUNAKAN SAAT TERHEMPAS / RAGDOLL — langsung memutus knockback dan memulihkan keseimbangan kamera!","Menghindari proyektil/beam mematikan di detik terakhir dengan Blink akan memicu BLINK PERFECT DODGE!"],proTip:"Simpan Arcane Blink untuk keluar seketika dari Cross-Laser Cage (Phase II+) atau membatalkan hempasan keras sebelum menabrak tembok."}}},ts=[Ft.zoltraak_rapid,Ft.giant_zoltraak_beam,Ft.dismantle,Ft.homing_zoltraak_barrage,Ft.arcane_blink];function no(){return{A:{id:"A",name:"DECK A · AETHER",subtitle:"Grand Zoltraak Beam Loadout (4 Slot Aktif)",accentHex:"#5eeeff",sigilPalette:"cyan",slots:{primary:"zoltraak_rapid",heavy:"giant_zoltraak_beam",signature:"homing_zoltraak_barrage",utility:"arcane_blink"}},B:{id:"B",name:"DECK B · ECLIPSE",subtitle:"Dismantle World-Slicing Loadout (Quick-Swap)",accentHex:"#c98aff",sigilPalette:"violet",slots:{primary:"zoltraak_rapid",heavy:"dismantle",signature:"homing_zoltraak_barrage",utility:"arcane_blink"}}}}function js(o,e,t="#ffffff"){return o==="empty"?`<svg viewBox="0 0 100 100" class="grimoire-sigil-svg empty" aria-hidden="true">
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
  </svg>`}const Jl="hean_grimoire_v2";class Ag{state;listeners=new Set;constructor(){this.state=this.loadState()}loadState(){const e={activeDeck:"A",decks:no()};try{const t=window.localStorage.getItem(Jl);if(!t)return e;const i=JSON.parse(t),n=i.activeDeck==="B"?"B":"A",s=no();for(const a of["A","B"]){const r=i.decks?.[a];if(!(!r||!r.slots))for(const l of Dn){const c=r.slots[l];c===null?s[a].slots[l]=null:typeof c=="string"&&c in Ft&&Ft[c].slot===l&&(s[a].slots[l]=c)}}return{activeDeck:n,decks:s}}catch{return e}}persist(){try{window.localStorage.setItem(Jl,JSON.stringify(this.state))}catch{}}emit(){this.persist();for(const e of this.listeners)e(this.state)}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}getState(){return this.state}getActiveDeckId(){return this.state.activeDeck}getDeck(e){return this.state.decks[e]}getActiveDeck(){return this.state.decks[this.state.activeDeck]}getActiveSlotSpellId(e){return this.state.decks[this.state.activeDeck].slots[e]}getActiveSlotSpell(e){const t=this.getActiveSlotSpellId(e);return t?Ft[t]:null}setActiveDeck(e){return this.state.activeDeck===e?!1:(this.state.activeDeck=e,this.emit(),!0)}swapActiveDeck(){return this.state.activeDeck=this.state.activeDeck==="A"?"B":"A",this.emit(),this.state.activeDeck}equipSpell(e,t){const i=Ft[t];if(!i)return!1;const n=this.state.decks[e];return n.slots[i.slot]===t?!1:(n.slots[i.slot]=t,this.emit(),!0)}clearSlot(e,t){const i=this.state.decks[e];return i.slots[t]===null?!1:(i.slots[t]=null,this.emit(),!0)}toggleSpellInDeck(e,t){const i=Ft[t];if(!i)return!1;const n=this.state.decks[e];return n.slots[i.slot]===t?(n.slots[i.slot]=null,this.emit(),!1):(n.slots[i.slot]=t,this.emit(),!0)}copyDeck(e,t){if(e===t)return;const i=this.state.decks[e].slots,n=this.state.decks[t].slots;for(const s of Dn)n[s]=i[s];this.emit()}resetDeck(e){const t=no()[e];this.state.decks[e].slots={...t.slots},this.emit()}buildActiveHudSnapshot(){const e=this.getActiveDeck(),t={};for(const i of Dn){const n=e.slots[i],s=n?Ft[n]:null;t[i]={slot:i,spellId:n,shortLabel:s?s.shortLabel:"SEALED",name:s?s.name:"Slot Kosong",colorHex:s?s.colorHex:os[i].accentHex,equipped:s!==null}}return{activeDeck:e.id,activeDeckName:e.name,activeDeckAccent:e.accentHex,slots:t}}}class Cg{renderer;scene;camera;post;input;audio;grimoire;world;destruction;monolithSlicer;hexShields;explosions;sonicBooms;dismantleVfx;projectiles;player;boss;isMobile;sandbox;rafId=0;lastTime=0;hitstopTimer=0;perfectDodgeSlowTimer=0;cameraShake=0;currentFov=72;currentCamPos=new S(0,12,70);currentLookTarget=new S(0,12,0);currentCamDist=22;fpCurrentRoll=0;fpBobTime=0;fpBaseQuat=new Tt;fpShakeQuat=new Tt;fpRagdollQuat=new Tt;fpEulerTmp=new At(0,0,0,"YXZ");matchStatus="playing";duelTime=0;beamClashWins=0;demoOrbitTime=0;epicNotice=null;epicNoticeTimer=0;epicNoticeSeq=0;fpsFrames=0;fpsAccum=0;currentFps=60;onHudUpdate;onLockChange;constructor(e,t,i){this.onHudUpdate=t,this.onLockChange=i,this.isMobile=Kc(),this.sandbox={autoDefense:!0,infiniteMana:!1,godMode:!1,bossActive:!0,bossDifficulty:"normal",arenaTheme:"daylight",graphicsQuality:this.isMobile?"balanced":"high",cameraSensitivity:1,baseFov:74,impactFrames:!0,slowMo:!1,targetLock:this.isMobile,firstPerson:!1,ragdollCamera:!0,showTouchControls:this.isMobile};const n=e.clientWidth||window.innerWidth,s=e.clientHeight||window.innerHeight;this.renderer=new G0({antialias:!1,powerPreference:"high-performance"}),this.renderer.setSize(n,s);const a=this.isMobile?1.15:2;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,a)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=this.isMobile?or:mc,this.renderer.autoClear=!1,e.appendChild(this.renderer.domElement),this.scene=new Nc,this.camera=new Zt(72,n/s,.3,3200),this.post=new X0(this.renderer,Math.floor(n*this.renderer.getPixelRatio()),Math.floor(s*this.renderer.getPixelRatio()),this.isMobile),this.audio=new W0,this.grimoire=new Ag,this.input=new H0(this.renderer.domElement,r=>{r&&this.audio.unlock(),this.onLockChange?.(r)}),this.world=new q0(this.scene,this.isMobile),this.destruction=new j0(this.scene),this.monolithSlicer=new Q0(this.scene,this.destruction,this.audio),this.hexShields=new ig(this.scene),this.explosions=new cg(this.scene),this.sonicBooms=new dg(this.scene),this.dismantleVfx=new fg(this.scene),this.projectiles=new _g(this.scene,this.world,this.destruction,this.explosions,this.audio,(r,l,c,h)=>{h&&(this.triggerImpactFrame("halftone",.085,r),this.triggerHitstop(.055),this.addCameraShake(1.1),this.post.addFlash(.26))},this.hexShields),this.player=new Tg(this.scene,this.world,this.destruction,this.audio,this.hexShields,this.sonicBooms,this.explosions,this.projectiles,this.grimoire,{onCameraShake:r=>this.addCameraShake(r),onImpactFrame:(r,l,c)=>this.triggerImpactFrame(r,l,c),onHitstop:r=>this.triggerHitstop(r),onChroma:r=>this.post.addChromaPunch(r),onFlash:r=>this.post.addFlash(r),onImpactDust:r=>this.post.addImpactDust(r),onPerfectDodge:()=>{this.perfectDodgeSlowTimer=.38},onEpicNotice:(r,l)=>this.pushEpicNotice(r,l),onDismantlePreview:(r,l,c,h,u,d)=>{this.dismantleVfx.setChargePreview(r,l,c,h,u,d)},onExecuteDismantle:r=>this.executeDismantle(r)}),this.boss=new Eg(this.scene,this.world,this.destruction,this.audio,this.hexShields,this.explosions,this.projectiles,{onCameraShake:r=>this.addCameraShake(r),onImpactFrame:(r,l,c)=>this.triggerImpactFrame(r,l,c),onHitstop:r=>this.triggerHitstop(r),onFlash:r=>this.post.addFlash(r),onEpicNotice:(r,l)=>this.pushEpicNotice(r,l)}),this.resetMatch(),this.setGraphicsQuality(this.sandbox.graphicsQuality),this.setCameraSensitivity(this.sandbox.cameraSensitivity),window.addEventListener("resize",this.handleResize),this.lastTime=performance.now(),this.rafId=requestAnimationFrame(this.loop)}startPlay(){this.audio.unlock(),this.input.startSession(this.sandbox.showTouchControls||this.isMobile)}pausePlay(){this.input.pauseSession()}resetMatch(){this.matchStatus="playing",this.duelTime=0,this.beamClashWins=0,this.hitstopTimer=0,this.perfectDodgeSlowTimer=0,this.cameraShake=0,this.epicNotice=null,this.epicNoticeTimer=0,this.monolithSlicer.reset(this.world.obstacles),this.dismantleVfx.reset(),this.world.resetBreakables(),this.destruction.reset(),this.hexShields.reset(),this.explosions.reset(),this.sonicBooms.reset(),this.projectiles.reset(),this.player.reset(),this.boss.reset(),this.currentCamDist=this.camera.aspect<1?25:21.5,this.currentCamPos.set(0,13.5,this.player.pos.z+this.currentCamDist),this.updateCamera(.016,!1,!0)}setArenaTheme(e){this.sandbox.arenaTheme=e,this.world.setTheme(e)}getEffectiveDpr(e){const t=window.devicePixelRatio||1;return e==="high"?Math.min(t,this.isMobile?1.35:2):e==="balanced"?Math.min(t,this.isMobile?1.05:1.5):Math.min(t,this.isMobile?.82:1)}setGraphicsQuality(e){this.sandbox.graphicsQuality=e;const t=this.getEffectiveDpr(e),i=this.renderer.domElement.parentElement,n=i?.clientWidth||window.innerWidth,s=i?.clientHeight||window.innerHeight;this.renderer.setPixelRatio(t),this.renderer.setSize(n,s),this.renderer.shadowMap.enabled=e!=="lite",this.renderer.shadowMap.needsUpdate=!0,this.post.setQuality(e,Math.floor(n*t),Math.floor(s*t));const a=e==="high"?1:e==="balanced"?.72:.45;this.destruction.setQualityScale(a),this.world.setQualityScale(a)}setCameraSensitivity(e){const t=X.clamp(e,.4,2.2);this.sandbox.cameraSensitivity=t,this.input.sensitivity=.0021*t,this.input.touchSensitivity=.0052*t}setBaseFov(e){this.sandbox.baseFov=X.clamp(Math.round(e),60,105)}setFirstPerson(e){this.sandbox.firstPerson=e;const t=e&&this.input.isPlayActive&&!this.projectiles.isBeamClashActive();this.player.setFirstPersonVisualMode(t),e||(this.fpCurrentRoll=0),this.updateCamera(.016,!1,!0)}toggleFirstPerson(){this.setFirstPerson(!this.sandbox.firstPerson)}swapGrimoireDeck(){const e=this.grimoire.swapActiveDeck(),t=this.grimoire.getDeck(e);return this.player.triggerGrimoireSwapVfx(e),this.audio.playGrimoireSwap(e==="B"),this.post.addChromaPunch(.45),this.pushEpicNotice(`GRIMOIRE · ${t.name}`,e==="B"?"violet":"cyan",1.35),e}setActiveGrimoireDeck(e){if(!this.grimoire.setActiveDeck(e))return;const i=this.grimoire.getDeck(e);this.player.triggerGrimoireSwapVfx(e),this.audio.playGrimoireSwap(e==="B"),this.post.addChromaPunch(.45),this.pushEpicNotice(`GRIMOIRE · ${i.name}`,e==="B"?"violet":"cyan",1.35)}triggerImpactFrame(e,t,i){this.sandbox.impactFrames&&(this.post.triggerImpactFrame(e,t,i,this.camera),this.audio.playImpactFrameSnap())}executeDismantle(e){const{origin:t,direction:i,planeNormal:n,tiltRad:s,isOvercharge:a}=e,r=this.monolithSlicer.sliceObstaclesAlongBlade(this.world.obstacles,t,i,n,440,a?74:60);this.projectiles.severEnemyProjectilesAlongPlane(t,i,n,420,a?68:54);let l=!1;if(!this.boss.isDefeated()){const c=this.boss.pos.clone().sub(t),h=c.dot(i),u=new S().crossVectors(i,n).normalize(),d=Math.abs(c.dot(u)),p=Math.abs(c.dot(n));h>0&&h<440&&d<=(a?64:52)&&p<=this.boss.radius+8.5&&(l=this.boss.takeDismantleHit(a?215:180,i),l&&this.dismantleVfx.spawnSeveranceFlash(this.boss.pos,u,n,1.85))}this.dismantleVfx.spawnReleaseSlash(t,i,n,r.slicePoints),this.sandbox.impactFrames?this.post.triggerDismantleImpact(s,.24):(this.post.addChromaPunch(1.55),this.post.addFlash(.28)),this.triggerHitstop(.115),this.addCameraShake(r.slicedCount>0||l?1.85:1.35),this.audio.playDismantleRelease(r.slicedCount),l&&r.slicedCount>0?this.pushEpicNotice(`DISMANTLE · BOSS & ${r.slicedCount} MONOLITHS!`,"crimson",1.9):r.slicedCount>=2?this.pushEpicNotice(`DISMANTLE · ${r.slicedCount} MONOLITHS SEVERED!`,"crimson",1.8):l?this.pushEpicNotice("DISMANTLE · SEVERED!","crimson",1.7):r.slicedCount===1?this.pushEpicNotice("DISMANTLE · MONOLITH SPLIT!","crimson",1.65):this.pushEpicNotice("DISMANTLE","crimson",1.3)}triggerHitstop(e){this.hitstopTimer=Math.max(this.hitstopTimer,e)}addCameraShake(e){this.cameraShake=Math.min(2.6,this.cameraShake+e)}pushEpicNotice(e,t="cyan",i=1.65){this.epicNoticeSeq++,this.epicNotice={id:this.epicNoticeSeq,text:e,tone:t},this.epicNoticeTimer=i}handleResize=()=>{const e=this.renderer.domElement.parentElement,t=e?.clientWidth||window.innerWidth,i=e?.clientHeight||window.innerHeight,n=this.getEffectiveDpr(this.sandbox.graphicsQuality);this.camera.aspect=t/i,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(n),this.renderer.setSize(t,i),this.post.resize(Math.floor(t*n),Math.floor(i*n))};loop=e=>{this.rafId=requestAnimationFrame(this.loop);const t=Math.min(.04,Math.max(5e-4,(e-this.lastTime)/1e3));this.lastTime=e,this.fpsFrames++,this.fpsAccum+=t,this.fpsAccum>=.4&&(this.currentFps=Math.round(this.fpsFrames/this.fpsAccum),this.fpsFrames=0,this.fpsAccum=0),this.input.wasKeyPressed("KeyR")&&this.resetMatch(),this.input.wasKeyPressed("KeyT")&&this.input.isPlayActive&&(this.sandbox.slowMo=!this.sandbox.slowMo),this.input.wasKeyPressed("Tab")&&this.input.isPlayActive&&(this.sandbox.targetLock=!this.sandbox.targetLock),this.input.wasKeyPressed("KeyV")&&this.input.isPlayActive&&this.toggleFirstPerson(),this.input.wasDeckSwapPressed()&&this.input.isPlayActive&&this.swapGrimoireDeck(),this.post.update(t),this.cameraShake=Math.max(0,this.cameraShake-t*4.2),this.epicNoticeTimer>0&&(this.epicNoticeTimer=Math.max(0,this.epicNoticeTimer-t),this.epicNoticeTimer<=0&&(this.epicNotice=null));let i=t;if(this.hitstopTimer>0?(this.hitstopTimer=Math.max(0,this.hitstopTimer-t),i=0,this.hitstopTimer<=0&&(this.player.releaseQueuedLaunch(),this.boss.releaseQueuedLaunch(),i=t)):this.perfectDodgeSlowTimer>0?(this.perfectDodgeSlowTimer=Math.max(0,this.perfectDodgeSlowTimer-t),i=t*.28):this.sandbox.slowMo&&(i=t*.34),i>0&&this.world.update(i),this.input.isPlayActive){const n=this.sandbox.firstPerson&&!this.projectiles.isBeamClashActive();if(this.player.setFirstPersonVisualMode(n),this.matchStatus==="playing"){if(this.duelTime+=t,i>0){this.player.update(i,this.input,this.camera,this.boss.pos,this.sandbox),this.boss.update(i,this.camera.position,this.player.pos,this.player.vel,this.sandbox);const s=this.input.isFireHeld()||this.input.isBeamChargeHeld(),a=this.input.wasClashTapPressed(),r=this.sandbox.bossDifficulty==="hyper"?1.24:this.sandbox.bossDifficulty==="zen"?.78:1,l=this.projectiles.stepBeamClash(i,s,a,this.boss.phase,this.player.pos,this.boss.pos,r);l.justStarted&&(this.addCameraShake(1.15),this.post.addChromaPunch(1.1),this.post.addFlash(.24)),l.active&&(this.cameraShake=Math.max(this.cameraShake,.32)),l.outcome!=="none"&&(l.outcome==="player_win"?(this.beamClashWins++,this.pushEpicNotice("CLASH VICTORY!","gold",1.85)):l.outcome==="draw"&&this.pushEpicNotice("BEAM CLASH DRAW!","cyan",1.5),this.audio.playBeamClashFinish(l.outcome==="player_win"),this.player.onBeamClashOutcome(l.outcome,l.clashPoint,this.boss.pos,this.sandbox),this.boss.onBeamClashOutcome(l.outcome,l.clashPoint,this.player.pos)),this.player.interceptIncomingBeamsImmediate(this.sandbox),this.projectiles.update(i,this.camera.position,this.player.pos,this.boss.pos)}this.boss.isDefeated()?this.matchStatus="victory":this.player.hp<=0&&(this.matchStatus="defeat",this.explosions.spawn(this.player.pos,9.5,1),this.audio.playExplosion(1.6),this.triggerImpactFrame("halftone",.17,this.player.pos))}else i>0&&(this.projectiles.update(i*.45,this.camera.position,this.player.pos,this.boss.pos),this.audio.updateWind(0));i>0&&(this.destruction.update(i),this.monolithSlicer.update(i),this.hexShields.update(i),this.explosions.update(i,this.camera.position),this.sonicBooms.update(i),this.dismantleVfx.update(i)),this.updateCamera(t,!0)}else{this.player.setFirstPersonVisualMode(!1),this.demoOrbitTime+=t,this.boss.syncIdleVisuals(t,this.player.pos),this.destruction.update(t),this.monolithSlicer.update(t),this.hexShields.update(t),this.explosions.update(t,this.camera.position),this.sonicBooms.update(t),this.dismantleVfx.update(t),this.audio.updateWind(0);const n=Math.sin(this.demoOrbitTime*.25)*.24,s=this.camera.aspect<1?24:21;this.camera.position.set(this.player.pos.x+Math.sin(n)*s,this.player.pos.y+6.8+Math.sin(this.demoOrbitTime*.5)*.6,this.player.pos.z+Math.cos(n)*s),this.camera.lookAt(0,17,-28),this.post.setSpeedLines(0)}this.post.render(this.scene,this.camera),this.input.endFrame(),this.onHudUpdate?.({playerHp:this.player.hp,playerMaxHp:this.player.maxHp,playerMana:this.player.mana,playerMaxMana:this.player.maxMana,dashCooldownRatio:this.player.getDashCooldownRatio(),salvoCooldownRatio:this.player.getSalvoCooldownRatio(),salvoActive:this.player.isSalvoActive(),blinkCooldownRatio:this.player.getBlinkCooldownRatio(),beamChargeRatio:this.player.getHeavyChargeRatio(),playerLaunched:this.player.isLaunched(),nearWallForKick:this.player.nearWallForKick,perfectDodgeTimer:this.player.perfectDodgeTimer,beamClashActive:this.projectiles.isBeamClashActive(),beamClashProgress:this.projectiles.getBeamClashProgress(),autoDeflectCount:this.player.autoDeflectCount,perfectDodgeCount:this.player.perfectDodgeCount,wallKickCount:this.player.wallKickCount,beamClashWins:this.beamClashWins,duelTime:this.duelTime,bossDifficulty:this.sandbox.bossDifficulty,speed:Math.round(this.player.vel.length()),bossHp:this.boss.hp,bossMaxHp:this.boss.maxHp,bossPhase:this.boss.phase,bossStateLabel:this.boss.stateLabel,bossTelegraphWarning:this.boss.isTelegraphingBigAttack,matchStatus:this.matchStatus,fps:this.currentFps,locked:this.input.isPlayActive,targetLock:this.sandbox.targetLock,firstPerson:this.sandbox.firstPerson,ragdollCamera:this.sandbox.ragdollCamera,slowMo:this.sandbox.slowMo,autoDefense:this.sandbox.autoDefense,epicNotice:this.epicNotice,grimoire:this.grimoire.buildActiveHudSnapshot()})};updateCamera(e,t,i=!1){const n=this.player.getCameraForward(),s=this.player.getCameraRight(),a=this.player.vel.length(),r=this.player.isLaunched(),l=this.projectiles.isBeamClashActive(),c=this.camera.aspect<.95,h=this.sandbox.firstPerson&&!l,u=this.sandbox.baseFov,d=h?Math.min(112,u+(c?12:8)):Math.min(108,u+(c?4:0)),p=r?(this.player.launchHeavy?14:8)*Math.max(0,1-this.player.launchElapsed*.9):0,g=l?6:0,v=h?X.clamp((a-22)*.26,0,22):X.clamp((a-28)*.3,0,18),m=d+v+p+g,f=X.lerp(this.currentFov,m,1-Math.exp(-9*e));Math.abs(f-this.currentFov)>.01&&(this.currentFov=f,this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix());const y=l?.62:X.clamp((a-(h?32:36))/48,0,1);if(this.post.setSpeedLines(y),h){this.fpBobTime+=e;const N=this.sandbox.ragdollCamera&&this.player.ragdollBlend>.005,W=N?this.player.ragdollBlend:0,G=X.clamp(1-a/42,0,1)*(1-W),K=Math.sin(this.fpBobTime*2.6)*.055*G,H=Math.cos(this.fpBobTime*1.3)*.03*G,J=X.lerp(.85,.28,W),he=this.player.pos.clone().add(new S(0,J+K,0)).addScaledVector(s,H),Me=this.player.vel.dot(s);let ke=X.clamp(-Me*.0021,-.105,.105);if(r&&!this.sandbox.ragdollCamera){const xe=Math.max(0,1-this.player.launchElapsed*.65);ke=(Me>=0?1:-1)*(this.player.launchHeavy?.28:.18)*xe}this.fpCurrentRoll=i?ke:X.lerp(this.fpCurrentRoll,ke,1-Math.exp(-10.5*e)),this.currentCamPos.copy(he),this.currentLookTarget.copy(he).addScaledVector(n,58);const ze=he.clone();let Y=0,te=0,fe=0;if(t&&this.cameraShake>.005){const xe=this.cameraShake*this.cameraShake;ze.x+=(Math.random()-.5)*xe*.24,ze.y+=(Math.random()-.5)*xe*.24,ze.z+=(Math.random()-.5)*xe*.24,Y=(Math.random()-.5)*xe*.022,te=(Math.random()-.5)*xe*.022,fe=(Math.random()-.5)*xe*.036}const ae=this.player.getFirstPersonPitchKick();this.camera.position.copy(ze),this.fpEulerTmp.set(X.clamp(this.player.pitch+ae+te,-1.42,1.42),this.player.yaw+Y,this.fpCurrentRoll+fe,"YXZ"),this.fpBaseQuat.setFromEuler(this.fpEulerTmp),N?(this.fpEulerTmp.set(te*1.4,Y*1.4,fe*1.6,"YXZ"),this.fpShakeQuat.setFromEuler(this.fpEulerTmp),this.fpRagdollQuat.copy(this.player.ragdollQuat).multiply(this.fpShakeQuat),this.camera.quaternion.copy(this.fpBaseQuat).slerp(this.fpRagdollQuat,W)):this.camera.quaternion.copy(this.fpBaseQuat);return}this.fpCurrentRoll=0;const M=c?25:21.5,x=X.clamp((a-42)*.14,0,11.5),A=r?X.clamp(this.player.launchElapsed/.72,0,1):1,w=r?(this.player.launchHeavy?36:22)*(1-A*.25):0,C=M+x+w;this.currentCamDist=i?C:X.lerp(this.currentCamDist,C,1-Math.exp(-(r?4.2:5.4)*e));const R=r?4.8+(1-A)*4.2:4.4,b=this.player.pos.clone().add(new S(0,R,0)).addScaledVector(s,.35),_=n.clone().negate();let L,U;if(l){const N=this.boss.pos.clone().sub(this.player.pos),W=Math.max(12,N.length());N.divideScalar(W);const G=new S().crossVectors(N,new S(0,1,0));G.lengthSq()<.01&&G.set(1,0,0),G.normalize();const K=this.projectiles.clashPoint.clone(),H=this.player.pos.clone().lerp(K,.36),J=X.clamp(W*.36,18,34),he=c?20:16;L=H.clone().addScaledVector(G,J).addScaledVector(N,-he).add(new S(0,6.5,0)),L.y<3.5&&(L.y=3.5),U=K.clone()}else{const N=this.world.raycast(b,_,this.currentCamDist),W=N?Math.max(5.5,N.distance-.85):this.currentCamDist;L=b.clone().addScaledVector(_,W),L.y<2.6&&(L.y=2.6),U=r?this.player.pos.clone().add(new S(0,1.4,0)).lerp(b.clone().addScaledVector(n,32),A*.22):b.clone().addScaledVector(n,58)}if(i)this.currentCamPos.copy(L),this.currentLookTarget.copy(U);else{let N=l?7.5:18;if(r){const G=this.player.launchHeavy?1.55:2.6;N=X.lerp(G,6.8,A*A)}const W=l?14:r?18:22;this.currentCamPos.lerp(L,1-Math.exp(-N*e)),this.currentLookTarget.lerp(U,1-Math.exp(-W*e))}const k=this.currentCamPos.clone();if(t&&this.cameraShake>.005){const N=this.cameraShake*this.cameraShake*.48;k.x+=(Math.random()-.5)*N,k.y+=(Math.random()-.5)*N,k.z+=(Math.random()-.5)*N}this.camera.position.copy(k),this.camera.lookAt(this.currentLookTarget)}dispose(){cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.handleResize),this.input.dispose(),this.post.dispose(),this.renderer.dispose()}}class Rg{container;grimoire;onActivateDeck;onPlaySfx;editingDeck="A";filterSlot="all";selectedSpellId="zoltraak_rapid";constructor(e,t,i,n){this.container=e,this.grimoire=t,this.onActivateDeck=i,this.onPlaySfx=n,this.editingDeck=t.getActiveDeckId(),this.grimoire.subscribe(()=>this.render()),this.container.addEventListener("click",this.handleClick),this.render()}syncEditingDeckToActive(){this.editingDeck=this.grimoire.getActiveDeckId(),this.render()}handleClick=e=>{const t=e.target?.closest("[data-g-action]");if(!t)return;const i=t.dataset.gAction;if(i==="select-deck"){const n=t.dataset.deck==="B"?"B":"A";this.editingDeck=n,this.onPlaySfx(n==="B"),this.render();return}if(i==="activate-deck"){const n=t.dataset.deck==="B"?"B":"A";this.editingDeck=n,this.onActivateDeck(n),this.render();return}if(i==="copy-deck"){const n=this.editingDeck==="A"?"B":"A";this.grimoire.copyDeck(this.editingDeck,n),this.onPlaySfx(n==="B");return}if(i==="reset-deck"){this.grimoire.resetDeck(this.editingDeck),this.onPlaySfx(this.editingDeck==="B");return}if(i==="focus-slot"){const n=t.dataset.slot;if(!n)return;this.filterSlot=this.filterSlot===n?"all":n;const a=this.grimoire.getDeck(this.editingDeck).slots[n];if(a)this.selectedSpellId=a;else{const r=ts.find(l=>l.slot===n);r&&(this.selectedSpellId=r.id)}this.render();return}if(i==="clear-slot"){e.stopPropagation();const n=t.dataset.slot;if(!n)return;this.grimoire.clearSlot(this.editingDeck,n),this.onPlaySfx(this.editingDeck==="B");return}if(i==="filter-slot"){const n=t.dataset.slot;if(!n)return;this.filterSlot=n;const s=this.getFilteredSpells();s.length>0&&!s.some(a=>a.id===this.selectedSpellId)&&(this.selectedSpellId=s[0].id),this.render();return}if(i==="select-spell"){const n=t.dataset.spell;if(!n||!(n in Ft))return;this.selectedSpellId=n,this.render();return}if(i==="toggle-equip"){const n=t.dataset.deck==="B"?"B":"A",s=t.dataset.spell;if(!s||!(s in Ft))return;this.grimoire.toggleSpellInDeck(n,s),this.onPlaySfx(n==="B")}};getFilteredSpells(){return this.filterSlot==="all"?ts:ts.filter(e=>e.slot===this.filterSlot)}render(){const e=this.grimoire.getState(),t=e.decks[this.editingDeck],i=this.editingDeck==="A"?"B":"A",n=e.activeDeck===this.editingDeck,s=this.getFilteredSpells(),a=Ft[this.selectedSpellId]??ts[0],r=e.decks.A,l=e.decks.B,c=r.slots[a.slot]===a.id,h=l.slots[a.slot]===a.id,u=["A","B"].map(M=>{const x=e.decks[M],A=Dn.filter(R=>x.slots[R]!==null).length,w=this.editingDeck===M,C=e.activeDeck===M;return`
          <button
            type="button"
            class="g-deck-tab ${w?"editing":""} ${M==="B"?"deck-b":"deck-a"}"
            data-g-action="select-deck"
            data-deck="${M}"
          >
            <div class="g-deck-tab-top">
              <span class="g-deck-name">${x.name}</span>
              ${C?'<span class="g-live-badge">● AKTIF</span>':'<span class="g-standby-badge">QUICK-SWAP</span>'}
            </div>
            <div class="g-deck-tab-sub">
              <span>${A}/4 Slot Terisi</span>
              <span class="g-deck-swap-hint">${M==="A"?"Cyan Resonance":"Eclipse Resonance"}</span>
            </div>
          </button>
        `}).join(""),d=Dn.map(M=>{const x=os[M],A=t.slots[M],w=A?Ft[A]:null,C=this.filterSlot===M,R=w!==null&&w.id===a.id;return`
        <div
          class="g-slot-card ${w?"filled":"empty"} ${C?"filtered":""} ${R?"viewing":""}"
          style="--slot-accent:${w?w.colorHex:x.accentHex}"
          data-g-action="focus-slot"
          data-slot="${M}"
          role="button"
          tabindex="0"
        >
          <div class="g-slot-head">
            <span class="g-slot-roman">${x.roman} · ${x.label}</span>
            ${w?`<button type="button" class="g-slot-clear" title="Kosongkan slot ini" data-g-action="clear-slot" data-slot="${M}">×</button>`:`<span class="g-slot-key">${x.mobileBtn}</span>`}
          </div>
          <div class="g-slot-body">
            <div class="g-slot-sigil">
              ${w?js(w.sigilVariant,w.colorHex,w.accentHex):js("empty",x.accentHex)}
            </div>
            <div class="g-slot-info">
              <div class="g-slot-spell-name">${w?w.name:"Slot Kosong"}</div>
              <div class="g-slot-bind">${x.mobileBtn} · ${x.pcKey}</div>
            </div>
          </div>
        </div>
      `}).join(""),p=[{id:"all",label:"SEMUA"},...Dn.map(M=>({id:M,label:os[M].label}))].map(M=>`
        <button
          type="button"
          class="g-filter-pill ${this.filterSlot===M.id?"active":""}"
          data-g-action="filter-slot"
          data-slot="${M.id}"
        >${M.label}</button>`).join(""),g=s.map(M=>{const x=os[M.slot],A=r.slots[M.slot]===M.id,w=l.slots[M.slot]===M.id;return`
          <button
            type="button"
            class="g-spell-item ${M.id===a.id?"selected":""}"
            style="--spell-col:${M.colorHex};--spell-acc:${M.accentHex}"
            data-g-action="select-spell"
            data-spell="${M.id}"
          >
            <div class="g-spell-item-sigil">
              ${js(M.sigilVariant,M.colorHex,M.accentHex)}
            </div>
            <div class="g-spell-item-main">
              <div class="g-spell-item-top">
                <span class="g-spell-item-name">${M.name}</span>
                <span class="g-spell-item-slot">${x.label}</span>
              </div>
              <div class="g-spell-item-meta">
                <span>${M.element}</span>
                <span>·</span>
                <span>${M.castType}</span>
              </div>
              <div class="g-spell-item-badges">
                ${A?'<span class="g-deck-pip pip-a">DECK A</span>':""}
                ${w?'<span class="g-deck-pip pip-b">DECK B</span>':""}
                ${!A&&!w?'<span class="g-deck-pip pip-none">TERBUKA</span>':""}
              </div>
            </div>
          </button>
        `}).join(""),v=os[a.slot],f=[{label:"DAYA HANCUR",value:a.stats.power},{label:"KECEPATAN",value:a.stats.speed},{label:"KONTROL",value:a.stats.control},{label:"STAGGER",value:a.stats.impact}].map(M=>`
        <div class="g-stat-row">
          <span class="g-stat-label">${M.label}</span>
          <div class="g-stat-track">
            <div class="g-stat-fill" style="width:${M.value}%"></div>
          </div>
          <span class="g-stat-num">${M.value}</span>
        </div>
      `).join(""),y=a.guide.mechanics.map(M=>`<li><span class="g-rune-bullet">✦</span><span>${M}</span></li>`).join("");this.container.innerHTML=`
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
              <h3>ARCANUM INDEX <span class="g-count-pill">${ts.length} TERBUKA</span></h3>
              <div class="g-filter-bar">${p}</div>
            </div>
            <div class="g-spell-list">${g}</div>
          </div>

          <!-- Right: Illuminated Spell Folio -->
          <div class="g-folio-col" style="--spell-col:${a.colorHex};--spell-acc:${a.accentHex}">
            <div class="g-folio-hero">
              <div class="g-folio-emblem">
                <div class="g-folio-halo"></div>
                ${js(a.sigilVariant,a.colorHex,a.accentHex)}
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
    `}}const Pg=document.getElementById("game-root"),$c=document.getElementById("menu-overlay"),Dg=$c.querySelector(".menu-card"),Lg=document.getElementById("grimoire-root"),jc=document.getElementById("btn-play"),kg=document.getElementById("btn-reset"),Ig=document.getElementById("btn-fullscreen"),Bg=document.getElementById("btn-rematch"),Fg=document.getElementById("boss-hp-fill"),Ug=document.getElementById("boss-phase"),Ng=document.getElementById("boss-state"),Zs=document.getElementById("beam-warning"),ec=document.getElementById("launch-warning"),Og=document.getElementById("perfect-dodge-badge"),so=document.getElementById("epic-notify"),zg=document.getElementById("clash-bar-wrap"),Vg=document.getElementById("clash-fill-player"),Gg=document.getElementById("reticle-charge"),Hg=document.getElementById("player-hp-fill"),Wg=document.getElementById("player-hp-text"),Xg=document.getElementById("player-mana-fill"),qg=document.getElementById("player-mana-text"),tc=document.getElementById("pill-autodef"),Yg=document.getElementById("pill-deflect"),Kg=document.getElementById("pill-fps"),$g=document.getElementById("stat-deflects"),jg=document.getElementById("stat-speed"),Qs=document.getElementById("stat-salvo"),ao=document.getElementById("stat-blink"),ic=document.getElementById("stat-dash"),la=document.getElementById("btn-hud-deck"),Zo=document.getElementById("btn-hud-pov"),Qo=document.getElementById("btn-hud-lock"),Zc=document.getElementById("btn-hud-slow"),Zg=document.getElementById("btn-hud-reset"),Qg=document.getElementById("btn-hud-menu"),Jo=document.getElementById("hud-dock-deck-btn"),Jg=document.getElementById("hud-dock-deck-label"),ev=document.getElementById("gdock-slot-primary"),tv=document.getElementById("gdock-slot-heavy"),iv=document.getElementById("gdock-slot-signature"),nv=document.getElementById("gdock-slot-utility"),sv=document.getElementById("gdock-label-primary"),av=document.getElementById("gdock-label-heavy"),ov=document.getElementById("gdock-label-signature"),rv=document.getElementById("gdock-label-utility"),nc=document.getElementById("match-banner"),sc=document.getElementById("banner-rank"),Js=document.getElementById("banner-title"),ac=document.getElementById("banner-sub"),lv=document.getElementById("stat-end-time"),cv=document.getElementById("stat-end-deflects"),hv=document.getElementById("stat-end-dodges"),uv=document.getElementById("stat-end-wallkicks"),dv=document.getElementById("stat-end-clashes"),fv=document.getElementById("stat-end-hp"),Qc=document.getElementById("diff-zen"),Jc=document.getElementById("diff-normal"),eh=document.getElementById("diff-hyper"),th=document.getElementById("theme-daylight"),ih=document.getElementById("theme-sunset"),nh=document.getElementById("theme-eclipse"),wr=document.getElementById("pov-third"),Tr=document.getElementById("pov-first"),Er=document.getElementById("gfx-high"),Ar=document.getElementById("gfx-balanced"),Cr=document.getElementById("gfx-lite"),er=document.getElementById("tab-btn-visual"),tr=document.getElementById("tab-btn-grimoire"),ir=document.getElementById("tab-btn-controls"),pv=document.getElementById("tab-panel-visual"),mv=document.getElementById("tab-panel-grimoire"),gv=document.getElementById("tab-panel-controls"),nr=document.getElementById("slider-sens"),sh=document.getElementById("val-sens"),sr=document.getElementById("slider-fov"),ah=document.getElementById("val-fov"),vv=document.getElementById("touch-ui"),is=document.getElementById("touch-left-zone"),ns=document.getElementById("touch-look-zone"),Mi=document.getElementById("joy-base"),oo=document.getElementById("joy-knob"),Li=document.getElementById("tbtn-fire"),xv=document.getElementById("tbtn-fire-label"),ls=document.getElementById("tbtn-dash"),oc=document.getElementById("tbtn-dash-label"),oi=document.getElementById("tbtn-salvo"),ea=document.getElementById("tbtn-salvo-label"),Zi=document.getElementById("tbtn-blink"),ro=document.getElementById("tbtn-blink-label"),cs=document.getElementById("tbtn-deck"),yv=document.getElementById("tbtn-deck-sub"),ca=document.getElementById("tbtn-beam"),Mv=document.getElementById("tbtn-beam-label"),Sv=document.getElementById("tbtn-up"),_v=document.getElementById("tbtn-down"),ha=document.getElementById("opt-touch"),zn=document.getElementById("opt-fpv"),va=document.getElementById("opt-ragdoll"),ms=document.getElementById("opt-lock"),rc=document.getElementById("opt-autodef"),lc=document.getElementById("opt-infmana"),cc=document.getElementById("opt-godmode"),hc=document.getElementById("opt-boss"),uc=document.getElementById("opt-impact"),dc=document.getElementById("opt-mute"),fc=["","PHASE I","PHASE II","PHASE III"],bv=138.2;let pc=0;function oh(o){const e=o&&re.sandbox.showTouchControls;vv.classList.toggle("hidden",!e)}function wv(o){const e=Math.max(0,Math.min(100,o.bossHp/o.bossMaxHp*100));Fg.style.width=`${e.toFixed(1)}%`,Ug.textContent=fc[o.bossPhase],Ng.textContent=o.bossStateLabel,Zs.classList.toggle("hidden",!o.bossTelegraphWarning||o.beamClashActive||o.matchStatus!=="playing"),o.bossTelegraphWarning&&(o.bossStateLabel.includes("CAGE")?Zs.textContent="⚠ CROSS-LASER CAGE — DASH KELUAR!":o.bossStateLabel.includes("SKYFALL")?Zs.textContent="⚠ SKYFALL METEOR RAIN — HINDARI LANGIT!":Zs.textContent="⚠ CATACLYSM BLAST — AIR-DASH!"),ec.classList.toggle("hidden",!o.playerLaunched||o.matchStatus!=="playing"),o.playerLaunched&&(ec.textContent=o.nearWallForKick?"DEKAT DINDING — TEKAN DASH UNTUK WALL-KICK!":"TERHEMPAS — TEKAN DASH UNTUK RECOVERY!"),Og.classList.toggle("hidden",o.perfectDodgeTimer<=0||o.beamClashActive||o.matchStatus!=="playing");const t=o.epicNotice!==null&&o.matchStatus==="playing";if(so.classList.toggle("hidden",!t),o.epicNotice&&o.epicNotice.id!==pc&&(pc=o.epicNotice.id,so.textContent=o.epicNotice.text,so.className=`epic-notify tone-${o.epicNotice.tone}`),ca.classList.toggle("overcharged",o.perfectDodgeTimer>0),zg.classList.toggle("hidden",!o.beamClashActive||o.matchStatus!=="playing"),o.beamClashActive){const u=Math.max(0,Math.min(100,o.beamClashProgress*100));Vg.style.width=`${u.toFixed(1)}%`}const i=Math.max(0,Math.min(100,o.playerHp/o.playerMaxHp*100));Hg.style.width=`${i.toFixed(1)}%`,Wg.textContent=`${Math.ceil(o.playerHp)}`;const n=Math.max(0,Math.min(100,o.playerMana/o.playerMaxMana*100));Xg.style.width=`${n.toFixed(1)}%`,qg.textContent=`${Math.round(o.playerMana)}`;const s=bv*(1-o.beamChargeRatio);Gg.setAttribute("stroke-dashoffset",s.toFixed(1)),tc.textContent=o.autoDefense?"AUTO HEX: ON":"AUTO HEX: OFF",tc.className=o.autoDefense?"pill pill-cyan":"pill pill-dim",Yg.textContent=`DEFLECT: ${o.autoDeflectCount}`,Kg.textContent=`${o.fps} FPS`,Zo.classList.toggle("active",o.firstPerson),Zo.textContent=o.firstPerson?"POV: 1ST":"POV: 3RD",zn.checked=o.firstPerson,va.checked=o.ragdollCamera,wr.classList.toggle("active",!o.firstPerson),Tr.classList.toggle("active",o.firstPerson),Qo.classList.toggle("active",o.targetLock),Qo.textContent=o.targetLock?"CAM: LOCK":"FREE FLY",Zc.classList.toggle("active",o.slowMo),ms.checked=o.targetLock;const a=o.grimoire,r=a.activeDeck==="B";la.textContent=`DECK ${a.activeDeck}`,la.classList.toggle("deck-a",!r),la.classList.toggle("deck-b",r),Jo.classList.toggle("deck-a",!r),Jo.classList.toggle("deck-b",r),Jg.textContent=`DECK ${a.activeDeck}`,cs.classList.toggle("deck-a",!r),cs.classList.toggle("deck-b",r),yv.textContent=a.activeDeck;const l=(u,d,p)=>{u.classList.toggle("sealed",!p.equipped),u.style.setProperty("--slot-col",p.colorHex),d.textContent=p.shortLabel};l(ev,sv,a.slots.primary),l(tv,av,a.slots.heavy),l(iv,ov,a.slots.signature),l(nv,rv,a.slots.utility),Li.classList.toggle("sealed",!a.slots.primary.equipped),xv.textContent=a.slots.primary.shortLabel,ca.classList.toggle("sealed",!a.slots.heavy.equipped),ca.classList.toggle("dismantle-mode",a.slots.heavy.spellId==="dismantle"),Mv.textContent=a.slots.heavy.shortLabel,$g.textContent=`${o.autoDeflectCount}`,jg.textContent=`${o.speed}`;const c=a.slots.signature.equipped;if(oi.classList.toggle("sealed",!c),!c)Qs.textContent="--",oi.classList.remove("cooldown","active-salvo"),ea.textContent="SEALED";else if(o.salvoActive)Qs.textContent="FIRE!",oi.classList.remove("cooldown"),oi.classList.add("active-salvo"),ea.textContent="FIRE!";else if(o.salvoCooldownRatio<=.01)Qs.textContent="RDY",oi.classList.remove("cooldown","active-salvo"),ea.textContent=a.slots.signature.shortLabel;else{const u=Math.round((1-o.salvoCooldownRatio)*100);Qs.textContent=`${u}%`,oi.classList.add("cooldown"),oi.classList.remove("active-salvo"),ea.textContent=`${u}%`}const h=a.slots.utility.equipped;if(Zi.classList.toggle("sealed",!h),!h)ao.textContent="--",Zi.classList.remove("cooldown"),ro.textContent="SEALED";else if(o.blinkCooldownRatio<=.01)ao.textContent="RDY",Zi.classList.remove("cooldown"),ro.textContent=a.slots.utility.shortLabel;else{const u=Math.round((1-o.blinkCooldownRatio)*100);ao.textContent=`${u}%`,Zi.classList.add("cooldown"),ro.textContent=`${u}%`}if(o.dashCooldownRatio<=.01)ic.textContent="RDY",ls.classList.remove("cooldown"),oc.textContent="DASH";else{const u=Math.round((1-o.dashCooldownRatio)*100);ic.textContent=`${u}%`,ls.classList.add("cooldown"),oc.textContent=`${u}%`}if(o.matchStatus==="playing")nc.classList.add("hidden");else{nc.classList.remove("hidden");const u=Math.floor(o.duelTime/60),d=Math.floor(o.duelTime%60),p=Math.floor(o.duelTime%1*10),g=`${String(u).padStart(2,"0")}:${String(d).padStart(2,"0")}.${p}`,v=Math.round(i);lv.textContent=g,cv.textContent=`${o.autoDeflectCount}`,hv.textContent=`${o.perfectDodgeCount}`,uv.textContent=`${o.wallKickCount}`,dv.textContent=`${o.beamClashWins}`,fv.textContent=`${v}%`;const m=o.perfectDodgeCount*8+o.beamClashWins*14+o.wallKickCount*5+Math.min(15,o.autoDeflectCount*.4),f=o.bossDifficulty==="hyper"?10:o.bossDifficulty==="zen"?-6:0;let y="C";if(o.matchStatus==="victory"){const M=Math.max(0,Math.min(25,25-Math.max(0,o.duelTime-35)*.25)),x=v*.45+M+m+f;y=x>=82?"S":x>=64?"A":x>=46?"B":"C",Js.textContent="VICTORY",Js.className="banner-title",ac.textContent=`Archmage dikalahkan · Mode ${o.bossDifficulty.toUpperCase()}`}else y=o.bossPhase===3&&m>=22?"B":"C",Js.textContent="SHATTERED",Js.className="banner-title defeat",ac.textContent=`Gugur di ${fc[o.bossPhase]} · Ketuk REMATCH atau tekan R`;sc.textContent=y,sc.className=`banner-rank rank-${y.toLowerCase()}`}}const re=new Cg(Pg,wv,o=>{$c.classList.toggle("hidden",o),jc.textContent=o?"LANJUTKAN DUEL":"LANJUTKAN / MULAI DUEL",oh(o)});ha.checked=re.sandbox.showTouchControls;zn.checked=re.sandbox.firstPerson;va.checked=re.sandbox.ragdollCamera;ms.checked=re.sandbox.targetLock;const Tv=new Rg(Lg,re.grimoire,o=>{re.audio.unlock(),re.setActiveGrimoireDeck(o)},o=>{re.audio.unlock(),re.audio.playGrimoireSwap(o)}),Rr=o=>{const e=o==="visual",t=o==="grimoire",i=o==="controls";er.classList.toggle("active",e),er.setAttribute("aria-selected",String(e)),pv.classList.toggle("active",e),tr.classList.toggle("active",t),tr.setAttribute("aria-selected",String(t)),mv.classList.toggle("active",t),ir.classList.toggle("active",i),ir.setAttribute("aria-selected",String(i)),gv.classList.toggle("active",i),Dg.classList.toggle("grimoire-wide",t),t&&Tv.syncEditingDeckToActive()};er.addEventListener("click",()=>Rr("visual"));tr.addEventListener("click",()=>Rr("grimoire"));ir.addEventListener("click",()=>Rr("controls"));jc.addEventListener("click",()=>{re.startPlay()});kg.addEventListener("click",()=>{re.resetMatch(),re.startPlay()});Bg.addEventListener("click",()=>{re.resetMatch()});Ig.addEventListener("click",()=>{const o=document.documentElement;document.fullscreenElement?document.exitFullscreen?.().catch?.(()=>{}):(o.requestFullscreen?.()??o.webkitRequestFullscreen?.())?.catch?.(()=>{})});la.addEventListener("click",o=>{o.stopPropagation(),re.audio.unlock(),re.swapGrimoireDeck()});Jo.addEventListener("click",o=>{o.stopPropagation(),re.audio.unlock(),re.swapGrimoireDeck()});Zo.addEventListener("click",o=>{o.stopPropagation(),re.toggleFirstPerson(),zn.checked=re.sandbox.firstPerson});Qo.addEventListener("click",o=>{o.stopPropagation(),re.sandbox.targetLock=!re.sandbox.targetLock,ms.checked=re.sandbox.targetLock});Zc.addEventListener("click",o=>{o.stopPropagation(),re.sandbox.slowMo=!re.sandbox.slowMo});Zg.addEventListener("click",o=>{o.stopPropagation(),re.resetMatch()});Qg.addEventListener("click",o=>{o.stopPropagation(),re.pausePlay()});ha.addEventListener("change",()=>{re.sandbox.showTouchControls=ha.checked,re.input.isTouchMode=ha.checked,oh(re.input.isPlayActive)});zn.addEventListener("change",()=>{re.setFirstPerson(zn.checked)});va.addEventListener("change",()=>{re.sandbox.ragdollCamera=va.checked});ms.addEventListener("change",()=>{re.sandbox.targetLock=ms.checked});rc.addEventListener("change",()=>{re.sandbox.autoDefense=rc.checked});lc.addEventListener("change",()=>{re.sandbox.infiniteMana=lc.checked});cc.addEventListener("change",()=>{re.sandbox.godMode=cc.checked});hc.addEventListener("change",()=>{re.sandbox.bossActive=hc.checked});uc.addEventListener("change",()=>{re.sandbox.impactFrames=uc.checked});dc.addEventListener("change",()=>{re.audio.setMuted(dc.checked)});const Pr=o=>{re.sandbox.bossDifficulty=o,Qc.classList.toggle("active",o==="zen"),Jc.classList.toggle("active",o==="normal"),eh.classList.toggle("active",o==="hyper")};Qc.addEventListener("click",()=>Pr("zen"));Jc.addEventListener("click",()=>Pr("normal"));eh.addEventListener("click",()=>Pr("hyper"));const Dr=o=>{re.setArenaTheme(o),th.classList.toggle("active",o==="daylight"),ih.classList.toggle("active",o==="sunset"),nh.classList.toggle("active",o==="eclipse")};th.addEventListener("click",()=>Dr("daylight"));ih.addEventListener("click",()=>Dr("sunset"));nh.addEventListener("click",()=>Dr("eclipse"));const rh=o=>{re.setFirstPerson(o),zn.checked=o,wr.classList.toggle("active",!o),Tr.classList.toggle("active",o)};wr.addEventListener("click",()=>rh(!1));Tr.addEventListener("click",()=>rh(!0));const Lr=o=>{re.setGraphicsQuality(o),Er.classList.toggle("active",o==="high"),Ar.classList.toggle("active",o==="balanced"),Cr.classList.toggle("active",o==="lite")};Er.addEventListener("click",()=>Lr("high"));Ar.addEventListener("click",()=>Lr("balanced"));Cr.addEventListener("click",()=>Lr("lite"));Er.classList.toggle("active",re.sandbox.graphicsQuality==="high");Ar.classList.toggle("active",re.sandbox.graphicsQuality==="balanced");Cr.classList.toggle("active",re.sandbox.graphicsQuality==="lite");nr.value=re.sandbox.cameraSensitivity.toFixed(1);sh.textContent=`${re.sandbox.cameraSensitivity.toFixed(1)}x`;nr.addEventListener("input",()=>{const o=parseFloat(nr.value);re.setCameraSensitivity(o),sh.textContent=`${o.toFixed(1)}x`});sr.value=String(re.sandbox.baseFov);ah.textContent=`${re.sandbox.baseFov}°`;sr.addEventListener("input",()=>{const o=Math.round(parseFloat(sr.value));re.setBaseFov(o),ah.textContent=`${o}°`});function ta(o,e){try{o.setPointerCapture(e)}catch{}}function Ev(){let o=null,e=0,t=0;const i=46,n=()=>{o=null,re.input.virtualMoveX=0,re.input.virtualMoveY=0,Mi.classList.remove("active"),Mi.style.left="",Mi.style.top="",Mi.style.bottom="",oo.style.transform="translate(0px, 0px)"};is.addEventListener("pointerdown",g=>{if(o!==null)return;g.preventDefault(),re.audio.unlock(),ta(is,g.pointerId),o=g.pointerId,e=g.clientX,t=g.clientY;const v=Mi.offsetWidth*.5||58,m=Math.max(v+8,Math.min(window.innerWidth*.45,e)),f=Math.max(v+80,Math.min(window.innerHeight-v-10,t));e=m,t=f,Mi.style.left=`${m-v}px`,Mi.style.top=`${f-v}px`,Mi.style.bottom="auto",Mi.classList.add("active"),oo.style.transform="translate(0px, 0px)"}),is.addEventListener("pointermove",g=>{if(g.pointerId!==o)return;g.preventDefault();const v=g.clientX-e,m=g.clientY-t,f=Math.hypot(v,m),y=Math.min(f,i),M=Math.atan2(m,v),x=Math.cos(M)*y,A=Math.sin(M)*y;oo.style.transform=`translate(${x.toFixed(1)}px, ${A.toFixed(1)}px)`,y/i<.08?(re.input.virtualMoveX=0,re.input.virtualMoveY=0):(re.input.virtualMoveX=x/i,re.input.virtualMoveY=-A/i)}),is.addEventListener("pointerup",g=>{g.pointerId===o&&n()}),is.addEventListener("pointercancel",g=>{g.pointerId===o&&n()});let s=null,a=0,r=0;ns.addEventListener("pointerdown",g=>{s===null&&(g.preventDefault(),re.audio.unlock(),ta(ns,g.pointerId),s=g.pointerId,a=g.clientX,r=g.clientY)}),ns.addEventListener("pointermove",g=>{if(g.pointerId!==s)return;g.preventDefault();const v=g.clientX-a,m=g.clientY-r;a=g.clientX,r=g.clientY,re.input.addTouchLookDelta(v,m)});const l=g=>{g.pointerId===s&&(s=null)};ns.addEventListener("pointerup",l),ns.addEventListener("pointercancel",l);let c=null,h=0,u=0;Li.addEventListener("pointerdown",g=>{g.preventDefault(),g.stopPropagation(),re.audio.unlock(),ta(Li,g.pointerId),c=g.pointerId,h=g.clientX,u=g.clientY,re.input.virtualFire=!0,re.input.triggerVirtualClashTap(),Li.classList.add("pressed")}),Li.addEventListener("pointermove",g=>{if(g.pointerId!==c)return;g.preventDefault();const v=g.clientX-h,m=g.clientY-u;h=g.clientX,u=g.clientY,re.input.addTouchLookDelta(v*.85,m*.85)});const d=g=>{g.pointerId===c&&(c=null,re.input.virtualFire=!1,Li.classList.remove("pressed"))};Li.addEventListener("pointerup",d),Li.addEventListener("pointercancel",d);const p=(g,v,m)=>{let f=null;g.addEventListener("pointerdown",M=>{M.preventDefault(),M.stopPropagation(),re.audio.unlock(),ta(g,M.pointerId),f=M.pointerId,g.classList.add("pressed"),v()});const y=M=>{M.pointerId===f&&(f=null,g.classList.remove("pressed"),m())};g.addEventListener("pointerup",y),g.addEventListener("pointercancel",y)};p(ca,()=>{re.input.virtualBeam=!0,re.input.triggerVirtualClashTap()},()=>{re.input.virtualBeam=!1}),p(Sv,()=>{re.input.virtualAltY=1},()=>{re.input.virtualAltY>0&&(re.input.virtualAltY=0)}),p(_v,()=>{re.input.virtualAltY=-1},()=>{re.input.virtualAltY<0&&(re.input.virtualAltY=0)}),ls.addEventListener("pointerdown",g=>{g.preventDefault(),g.stopPropagation(),re.audio.unlock(),ls.classList.add("pressed"),re.input.triggerVirtualDash(),window.setTimeout(()=>ls.classList.remove("pressed"),120)}),oi.addEventListener("pointerdown",g=>{g.preventDefault(),g.stopPropagation(),re.audio.unlock(),oi.classList.add("pressed"),re.input.triggerVirtualSalvo(),window.setTimeout(()=>oi.classList.remove("pressed"),140)}),Zi.addEventListener("pointerdown",g=>{g.preventDefault(),g.stopPropagation(),re.audio.unlock(),Zi.classList.add("pressed"),re.input.triggerVirtualBlink(),window.setTimeout(()=>Zi.classList.remove("pressed"),140)}),cs.addEventListener("pointerdown",g=>{g.preventDefault(),g.stopPropagation(),re.audio.unlock(),cs.classList.add("pressed"),re.input.triggerVirtualDeckSwap(),window.setTimeout(()=>cs.classList.remove("pressed"),140)})}Ev();window.__hean=re;
