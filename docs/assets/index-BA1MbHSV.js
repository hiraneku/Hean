(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function t(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=t(n);fetch(n.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Rr="172",wc=0,so=1,Ec=2,Pr=1,El=2,vi=3,li=0,It=1,st=2,Di=0,_i=1,ct=2,ao=3,ro=4,Ac=5,Wi=100,Cc=101,Rc=102,Pc=103,Dc=104,Lc=200,Ic=201,Fc=202,kc=203,Va=204,Ga=205,Uc=206,Bc=207,Nc=208,Oc=209,zc=210,Vc=211,Gc=212,Hc=213,Wc=214,Ha=0,Wa=1,Xa=2,Tn=3,qa=4,Ya=5,Ka=6,ja=7,Al=0,Xc=1,qc=2,Li=0,Yc=1,Kc=2,jc=3,Zc=4,$c=5,Jc=6,Qc=7,Cl=300,wn=301,En=302,Za=303,$a=304,ta=306,is=1e3,qi=1001,Ja=1002,Vt=1003,eh=1004,hs=1005,kt=1006,oa=1007,Yi=1008,ci=1009,Rl=1010,Pl=1011,ns=1012,Dr=1013,Ki=1014,ri=1015,In=1016,Lr=1017,Ir=1018,An=1020,Dl=35902,Ll=1021,Il=1022,zt=1023,Fl=1024,kl=1025,Mn=1026,Cn=1027,Fr=1028,kr=1029,Ul=1030,Ur=1031,Br=1033,Vs=33776,Gs=33777,Hs=33778,Ws=33779,Qa=35840,er=35841,tr=35842,ir=35843,nr=36196,sr=37492,ar=37496,rr=37808,or=37809,lr=37810,cr=37811,hr=37812,ur=37813,dr=37814,fr=37815,pr=37816,mr=37817,gr=37818,vr=37819,xr=37820,_r=37821,Xs=36492,Mr=36494,Sr=36495,Bl=36283,yr=36284,br=36285,Tr=36286,th=3200,ih=3201,Nl=0,nh=1,Ri="",Yt="srgb",Rn="srgb-linear",Ks="linear",tt="srgb",$i=7680,oo=519,sh=512,ah=513,rh=514,Ol=515,oh=516,lh=517,ch=518,hh=519,wr=35044,lo="300 es",xi=2e3,js=2001;class Fn{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const n=this._listeners[e];if(n!==void 0){const s=n.indexOf(t);s!==-1&&n.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const n=i.slice(0);for(let s=0,r=n.length;s<r;s++)n[s].call(this,e);e.target=null}}}const wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let co=1234567;const Jn=Math.PI/180,ss=180/Math.PI;function Mi(){const a=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(wt[a&255]+wt[a>>8&255]+wt[a>>16&255]+wt[a>>24&255]+"-"+wt[e&255]+wt[e>>8&255]+"-"+wt[e>>16&15|64]+wt[e>>24&255]+"-"+wt[t&63|128]+wt[t>>8&255]+"-"+wt[t>>16&255]+wt[t>>24&255]+wt[i&255]+wt[i>>8&255]+wt[i>>16&255]+wt[i>>24&255]).toLowerCase()}function ze(a,e,t){return Math.max(e,Math.min(t,a))}function Nr(a,e){return(a%e+e)%e}function uh(a,e,t,i,n){return i+(a-e)*(n-i)/(t-e)}function dh(a,e,t){return a!==e?(t-a)/(e-a):0}function Qn(a,e,t){return(1-t)*a+t*e}function fh(a,e,t,i){return Qn(a,e,1-Math.exp(-t*i))}function ph(a,e=1){return e-Math.abs(Nr(a,e*2)-e)}function mh(a,e,t){return a<=e?0:a>=t?1:(a=(a-e)/(t-e),a*a*(3-2*a))}function gh(a,e,t){return a<=e?0:a>=t?1:(a=(a-e)/(t-e),a*a*a*(a*(a*6-15)+10))}function vh(a,e){return a+Math.floor(Math.random()*(e-a+1))}function xh(a,e){return a+Math.random()*(e-a)}function _h(a){return a*(.5-Math.random())}function Mh(a){a!==void 0&&(co=a);let e=co+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Sh(a){return a*Jn}function yh(a){return a*ss}function bh(a){return(a&a-1)===0&&a!==0}function Th(a){return Math.pow(2,Math.ceil(Math.log(a)/Math.LN2))}function wh(a){return Math.pow(2,Math.floor(Math.log(a)/Math.LN2))}function Eh(a,e,t,i,n){const s=Math.cos,r=Math.sin,o=s(t/2),l=r(t/2),c=s((e+i)/2),h=r((e+i)/2),d=s((e-i)/2),u=r((e-i)/2),p=s((i-e)/2),g=r((i-e)/2);switch(n){case"XYX":a.set(o*h,l*d,l*u,o*c);break;case"YZY":a.set(l*u,o*h,l*d,o*c);break;case"ZXZ":a.set(l*d,l*u,o*h,o*c);break;case"XZX":a.set(o*h,l*g,l*p,o*c);break;case"YXY":a.set(l*p,o*h,l*g,o*c);break;case"ZYZ":a.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function ii(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function et(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}const te={DEG2RAD:Jn,RAD2DEG:ss,generateUUID:Mi,clamp:ze,euclideanModulo:Nr,mapLinear:uh,inverseLerp:dh,lerp:Qn,damp:fh,pingpong:ph,smoothstep:mh,smootherstep:gh,randInt:vh,randFloat:xh,randFloatSpread:_h,seededRandom:Mh,degToRad:Sh,radToDeg:yh,isPowerOfTwo:bh,ceilPowerOfTwo:Th,floorPowerOfTwo:wh,setQuaternionFromProperEuler:Eh,normalize:et,denormalize:ii};class Ae{constructor(e=0,t=0){Ae.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*i-r*n+e.x,this.y=s*n+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ue{constructor(e,t,i,n,s,r,o,l,c){Ue.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,r,o,l,c)}set(e,t,i,n,s,r,o,l,c){const h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,s=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],p=i[5],g=i[8],v=n[0],m=n[3],f=n[6],x=n[1],M=n[4],_=n[7],A=n[2],E=n[5],C=n[8];return s[0]=r*v+o*x+l*A,s[3]=r*m+o*M+l*E,s[6]=r*f+o*_+l*C,s[1]=c*v+h*x+d*A,s[4]=c*m+h*M+d*E,s[7]=c*f+h*_+d*C,s[2]=u*v+p*x+g*A,s[5]=u*m+p*M+g*E,s[8]=u*f+p*_+g*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*o*c-i*s*h+i*o*l+n*s*c-n*r*l}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*r-o*c,u=o*l-h*s,p=c*s-r*l,g=t*d+i*u+n*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=d*v,e[1]=(n*c-h*i)*v,e[2]=(o*i-n*r)*v,e[3]=u*v,e[4]=(h*t-n*l)*v,e[5]=(n*s-o*t)*v,e[6]=p*v,e[7]=(i*l-c*t)*v,e[8]=(r*t-i*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,r,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*r+c*o)+r+e,-n*c,n*l,-n*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(la.makeScale(e,t)),this}rotate(e){return this.premultiply(la.makeRotation(-e)),this}translate(e,t){return this.premultiply(la.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const la=new Ue;function zl(a){for(let e=a.length-1;e>=0;--e)if(a[e]>=65535)return!0;return!1}function Zs(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function Ah(){const a=Zs("canvas");return a.style.display="block",a}const ho={};function xn(a){a in ho||(ho[a]=!0,console.warn(a))}function Ch(a,e,t){return new Promise(function(i,n){function s(){switch(a.clientWaitSync(e,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:n();break;case a.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Rh(a){const e=a.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ph(a){const e=a.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const uo=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fo=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dh(){const a={enabled:!0,workingColorSpace:Rn,spaces:{},convert:function(n,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===tt&&(n.r=Si(n.r),n.g=Si(n.g),n.b=Si(n.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===tt&&(n.r=Sn(n.r),n.g=Sn(n.g),n.b=Sn(n.b))),n},fromWorkingColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},toWorkingColorSpace:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ri?Ks:this.spaces[n].transfer},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,r){return n.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return a.define({[Rn]:{primaries:e,whitePoint:i,transfer:Ks,toXYZ:uo,fromXYZ:fo,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yt},outputColorSpaceConfig:{drawingBufferColorSpace:Yt}},[Yt]:{primaries:e,whitePoint:i,transfer:tt,toXYZ:uo,fromXYZ:fo,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yt}}}),a}const Ke=Dh();function Si(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function Sn(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}let Ji;class Lh{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ji===void 0&&(Ji=Zs("canvas")),Ji.width=e.width,Ji.height=e.height;const i=Ji.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ji}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Zs("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let r=0;r<s.length;r++)s[r]=Si(s[r]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Si(t[i]/255)*255):t[i]=Si(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ih=0;class Vl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ih++}),this.uuid=Mi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let r=0,o=n.length;r<o;r++)n[r].isDataTexture?s.push(ca(n[r].image)):s.push(ca(n[r]))}else s=ca(n);i.url=s}return t||(e.images[this.uuid]=i),i}}function ca(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?Lh.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Fh=0;class Rt extends Fn{constructor(e=Rt.DEFAULT_IMAGE,t=Rt.DEFAULT_MAPPING,i=qi,n=qi,s=kt,r=Yi,o=zt,l=ci,c=Rt.DEFAULT_ANISOTROPY,h=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fh++}),this.uuid=Mi(),this.name="",this.source=new Vl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Cl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case is:e.x=e.x-Math.floor(e.x);break;case qi:e.x=e.x<0?0:1;break;case Ja:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case is:e.y=e.y-Math.floor(e.y);break;case qi:e.y=e.y<0?0:1;break;case Ja:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Rt.DEFAULT_IMAGE=null;Rt.DEFAULT_MAPPING=Cl;Rt.DEFAULT_ANISOTROPY=1;class dt{constructor(e=0,t=0,i=0,n=1){dt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n+r[12]*s,this.y=r[1]*t+r[5]*i+r[9]*n+r[13]*s,this.z=r[2]*t+r[6]*i+r[10]*n+r[14]*s,this.w=r[3]*t+r[7]*i+r[11]*n+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s;const l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],g=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,_=(p+1)/2,A=(f+1)/2,E=(h+u)/4,C=(d+v)/4,P=(g+m)/4;return M>_&&M>A?M<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(M),n=E/i,s=C/i):_>A?_<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(_),i=E/n,s=P/n):A<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(A),i=C/s,n=P/s),this.set(i,n,s,t),this}let x=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(d-v)/x,this.z=(u-h)/x,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this.w=ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this.w=ze(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class kh extends Fn{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);const n={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Rt(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const r=i.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,n=e.textures.length;i<n;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new Vl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class oi extends kh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Gl extends Rt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Uh extends Rt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class At{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,r,o){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3];const u=s[r+0],p=s[r+1],g=s[r+2],v=s[r+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=u,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(d!==v||l!==u||c!==p||h!==g){let m=1-o;const f=l*u+c*p+h*g+d*v,x=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){const A=Math.sqrt(M),E=Math.atan2(A,f*x);m=Math.sin(m*E)/A,o=Math.sin(o*E)/A}const _=o*x;if(l=l*m+u*_,c=c*m+p*_,h=h*m+g*_,d=d*m+v*_,m===1-o){const A=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=A,c*=A,h*=A,d*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,n,s,r){const o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=s[r],u=s[r+1],p=s[r+2],g=s[r+3];return e[t]=o*g+h*d+l*p-c*u,e[t+1]=l*g+h*u+c*d-o*p,e[t+2]=c*g+h*p+o*u-l*d,e[t+3]=h*g-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,n=e._y,s=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),d=o(s/2),u=l(i/2),p=l(n/2),g=l(s/2);switch(r){case"XYZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"YZX":this._x=u*h*d+c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d-u*p*g;break;case"XZY":this._x=u*h*d-c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],n=t[4],s=t[8],r=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(r-n)*p}else if(i>o&&i>d){const p=2*Math.sqrt(1+i-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(n+r)/p,this._z=(s+c)/p}else if(o>d){const p=2*Math.sqrt(1+o-i-d);this._w=(s-c)/p,this._x=(n+r)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+d-i-o);this._w=(r-n)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ze(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,n=e._y,s=e._z,r=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+r*o+n*c-s*l,this._y=n*h+r*l+s*o-i*c,this._z=s*h+r*c+i*l-n*o,this._w=r*h-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,n=this._y,s=this._z,r=this._w;let o=r*e._w+i*e._x+n*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=i,this._y=n,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-t;return this._w=p*r+t*this._w,this._x=p*i+t*this._x,this._y=p*n+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=r*d+this._w*u,this._x=i*d+this._x*u,this._y=n*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class y{constructor(e=0,t=0,i=0){y.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(po.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(po.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,s=e.elements,r=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*r,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*r,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*r,this}applyQuaternion(e){const t=this.x,i=this.y,n=this.z,s=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*n-o*i),h=2*(o*t-s*n),d=2*(s*i-r*t);return this.x=t+l*c+r*d-o*h,this.y=i+l*h+o*c-s*d,this.z=n+l*d+s*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,n=e.y,s=e.z,r=t.x,o=t.y,l=t.z;return this.x=n*l-s*o,this.y=s*r-i*l,this.z=i*o-n*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ha.copy(this).projectOnVector(e),this.sub(ha)}reflect(e){return this.sub(ha.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ha=new y,po=new At;class yi{constructor(e=new y(1/0,1/0,1/0),t=new y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Qt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Qt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Qt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Qt):Qt.fromBufferAttribute(s,r),Qt.applyMatrix4(e.matrixWorld),this.expandByPoint(Qt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),us.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),us.copy(i.boundingBox)),us.applyMatrix4(e.matrixWorld),this.union(us)}const n=e.children;for(let s=0,r=n.length;s<r;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qt),Qt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Nn),ds.subVectors(this.max,Nn),Qi.subVectors(e.a,Nn),en.subVectors(e.b,Nn),tn.subVectors(e.c,Nn),bi.subVectors(en,Qi),Ti.subVectors(tn,en),ki.subVectors(Qi,tn);let t=[0,-bi.z,bi.y,0,-Ti.z,Ti.y,0,-ki.z,ki.y,bi.z,0,-bi.x,Ti.z,0,-Ti.x,ki.z,0,-ki.x,-bi.y,bi.x,0,-Ti.y,Ti.x,0,-ki.y,ki.x,0];return!ua(t,Qi,en,tn,ds)||(t=[1,0,0,0,1,0,0,0,1],!ua(t,Qi,en,tn,ds))?!1:(fs.crossVectors(bi,Ti),t=[fs.x,fs.y,fs.z],ua(t,Qi,en,tn,ds))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ui=[new y,new y,new y,new y,new y,new y,new y,new y],Qt=new y,us=new yi,Qi=new y,en=new y,tn=new y,bi=new y,Ti=new y,ki=new y,Nn=new y,ds=new y,fs=new y,Ui=new y;function ua(a,e,t,i,n){for(let s=0,r=a.length-3;s<=r;s+=3){Ui.fromArray(a,s);const o=n.x*Math.abs(Ui.x)+n.y*Math.abs(Ui.y)+n.z*Math.abs(Ui.z),l=e.dot(Ui),c=t.dot(Ui),h=i.dot(Ui);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Bh=new yi,On=new y,da=new y;class kn{constructor(e=new y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Bh.setFromPoints(e).getCenter(i);let n=0;for(let s=0,r=e.length;s<r;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;On.subVectors(e,this.center);const t=On.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(On,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(da.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(On.copy(e.center).add(da)),this.expandByPoint(On.copy(e.center).sub(da))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const di=new y,fa=new y,ps=new y,wi=new y,pa=new y,ms=new y,ma=new y;class Hl{constructor(e=new y,t=new y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(di.copy(this.origin).addScaledVector(this.direction,t),di.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){fa.copy(e).add(t).multiplyScalar(.5),ps.copy(t).sub(e).normalize(),wi.copy(this.origin).sub(fa);const s=e.distanceTo(t)*.5,r=-this.direction.dot(ps),o=wi.dot(this.direction),l=-wi.dot(ps),c=wi.lengthSq(),h=Math.abs(1-r*r);let d,u,p,g;if(h>0)if(d=r*l-o,u=r*o-l,g=s*h,d>=0)if(u>=-g)if(u<=g){const v=1/h;d*=v,u*=v,p=d*(d+r*u+2*o)+u*(r*d+u+2*l)+c}else u=s,d=Math.max(0,-(r*u+o)),p=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(r*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-r*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(d=Math.max(0,-(r*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c);else u=r>0?-s:s,d=Math.max(0,-(r*u+o)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(fa).addScaledVector(ps,u),p}intersectSphere(e,t){di.subVectors(e.center,this.origin);const i=di.dot(this.direction),n=di.dot(di)-i*i,s=e.radius*e.radius;if(n>s)return null;const r=Math.sqrt(s-n),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,n=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,n=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,r=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,r=(e.min.y-u.y)*h),i>r||s>n||((s>i||isNaN(i))&&(i=s),(r<n||isNaN(n))&&(n=r),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,di)!==null}intersectTriangle(e,t,i,n,s){pa.subVectors(t,e),ms.subVectors(i,e),ma.crossVectors(pa,ms);let r=this.direction.dot(ma),o;if(r>0){if(n)return null;o=1}else if(r<0)o=-1,r=-r;else return null;wi.subVectors(this.origin,e);const l=o*this.direction.dot(ms.crossVectors(wi,ms));if(l<0)return null;const c=o*this.direction.dot(pa.cross(wi));if(c<0||l+c>r)return null;const h=-o*wi.dot(ma);return h<0?null:this.at(h/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class je{constructor(e,t,i,n,s,r,o,l,c,h,d,u,p,g,v,m){je.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,r,o,l,c,h,d,u,p,g,v,m)}set(e,t,i,n,s,r,o,l,c,h,d,u,p,g,v,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=n,f[1]=s,f[5]=r,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new je().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,n=1/nn.setFromMatrixColumn(e,0).length(),s=1/nn.setFromMatrixColumn(e,1).length(),r=1/nn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,n=e.y,s=e.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const u=r*h,p=r*d,g=o*h,v=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=u-v*c,t[9]=-o*l,t[2]=v-u*c,t[6]=g+p*c,t[10]=r*l}else if(e.order==="YXZ"){const u=l*h,p=l*d,g=c*h,v=c*d;t[0]=u+v*o,t[4]=g*o-p,t[8]=r*c,t[1]=r*d,t[5]=r*h,t[9]=-o,t[2]=p*o-g,t[6]=v+u*o,t[10]=r*l}else if(e.order==="ZXY"){const u=l*h,p=l*d,g=c*h,v=c*d;t[0]=u-v*o,t[4]=-r*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=r*h,t[9]=v-u*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){const u=r*h,p=r*d,g=o*h,v=o*d;t[0]=l*h,t[4]=g*c-p,t[8]=u*c+v,t[1]=l*d,t[5]=v*c+u,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){const u=r*l,p=r*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-u*d,t[8]=g*d+p,t[1]=d,t[5]=r*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+g,t[10]=u-v*d}else if(e.order==="XZY"){const u=r*l,p=r*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+v,t[5]=r*h,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nh,e,Oh)}lookAt(e,t,i){const n=this.elements;return Nt.subVectors(e,t),Nt.lengthSq()===0&&(Nt.z=1),Nt.normalize(),Ei.crossVectors(i,Nt),Ei.lengthSq()===0&&(Math.abs(i.z)===1?Nt.x+=1e-4:Nt.z+=1e-4,Nt.normalize(),Ei.crossVectors(i,Nt)),Ei.normalize(),gs.crossVectors(Nt,Ei),n[0]=Ei.x,n[4]=gs.x,n[8]=Nt.x,n[1]=Ei.y,n[5]=gs.y,n[9]=Nt.y,n[2]=Ei.z,n[6]=gs.z,n[10]=Nt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,s=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],p=i[13],g=i[2],v=i[6],m=i[10],f=i[14],x=i[3],M=i[7],_=i[11],A=i[15],E=n[0],C=n[4],P=n[8],T=n[12],S=n[1],D=n[5],z=n[9],I=n[13],B=n[2],Y=n[6],X=n[10],J=n[14],H=n[3],re=n[7],W=n[11],Q=n[15];return s[0]=r*E+o*S+l*B+c*H,s[4]=r*C+o*D+l*Y+c*re,s[8]=r*P+o*z+l*X+c*W,s[12]=r*T+o*I+l*J+c*Q,s[1]=h*E+d*S+u*B+p*H,s[5]=h*C+d*D+u*Y+p*re,s[9]=h*P+d*z+u*X+p*W,s[13]=h*T+d*I+u*J+p*Q,s[2]=g*E+v*S+m*B+f*H,s[6]=g*C+v*D+m*Y+f*re,s[10]=g*P+v*z+m*X+f*W,s[14]=g*T+v*I+m*J+f*Q,s[3]=x*E+M*S+_*B+A*H,s[7]=x*C+M*D+_*Y+A*re,s[11]=x*P+M*z+_*X+A*W,s[15]=x*T+M*I+_*J+A*Q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],r=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14],g=e[3],v=e[7],m=e[11],f=e[15];return g*(+s*l*d-n*c*d-s*o*u+i*c*u+n*o*p-i*l*p)+v*(+t*l*p-t*c*u+s*r*u-n*r*p+n*c*h-s*l*h)+m*(+t*c*d-t*o*p-s*r*d+i*r*p+s*o*h-i*c*h)+f*(-n*o*h-t*l*d+t*o*u+n*r*d-i*r*u+i*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],g=e[12],v=e[13],m=e[14],f=e[15],x=d*m*c-v*u*c+v*l*p-o*m*p-d*l*f+o*u*f,M=g*u*c-h*m*c-g*l*p+r*m*p+h*l*f-r*u*f,_=h*v*c-g*d*c+g*o*p-r*v*p-h*o*f+r*d*f,A=g*d*l-h*v*l-g*o*u+r*v*u+h*o*m-r*d*m,E=t*x+i*M+n*_+s*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/E;return e[0]=x*C,e[1]=(v*u*s-d*m*s-v*n*p+i*m*p+d*n*f-i*u*f)*C,e[2]=(o*m*s-v*l*s+v*n*c-i*m*c-o*n*f+i*l*f)*C,e[3]=(d*l*s-o*u*s-d*n*c+i*u*c+o*n*p-i*l*p)*C,e[4]=M*C,e[5]=(h*m*s-g*u*s+g*n*p-t*m*p-h*n*f+t*u*f)*C,e[6]=(g*l*s-r*m*s-g*n*c+t*m*c+r*n*f-t*l*f)*C,e[7]=(r*u*s-h*l*s+h*n*c-t*u*c-r*n*p+t*l*p)*C,e[8]=_*C,e[9]=(g*d*s-h*v*s-g*i*p+t*v*p+h*i*f-t*d*f)*C,e[10]=(r*v*s-g*o*s+g*i*c-t*v*c-r*i*f+t*o*f)*C,e[11]=(h*o*s-r*d*s-h*i*c+t*d*c+r*i*p-t*o*p)*C,e[12]=A*C,e[13]=(h*v*n-g*d*n+g*i*u-t*v*u-h*i*m+t*d*m)*C,e[14]=(g*o*n-r*v*n-g*i*l+t*v*l+r*i*m-t*o*m)*C,e[15]=(r*d*n-h*o*n+h*i*l-t*d*l-r*i*u+t*o*u)*C,this}scale(e){const t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),n=Math.sin(t),s=1-i,r=e.x,o=e.y,l=e.z,c=s*r,h=s*o;return this.set(c*r+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*r,0,c*l-n*o,h*l+n*r,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,r){return this.set(1,i,s,0,e,1,r,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){const n=this.elements,s=t._x,r=t._y,o=t._z,l=t._w,c=s+s,h=r+r,d=o+o,u=s*c,p=s*h,g=s*d,v=r*h,m=r*d,f=o*d,x=l*c,M=l*h,_=l*d,A=i.x,E=i.y,C=i.z;return n[0]=(1-(v+f))*A,n[1]=(p+_)*A,n[2]=(g-M)*A,n[3]=0,n[4]=(p-_)*E,n[5]=(1-(u+f))*E,n[6]=(m+x)*E,n[7]=0,n[8]=(g+M)*C,n[9]=(m-x)*C,n[10]=(1-(u+v))*C,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){const n=this.elements;let s=nn.set(n[0],n[1],n[2]).length();const r=nn.set(n[4],n[5],n[6]).length(),o=nn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),e.x=n[12],e.y=n[13],e.z=n[14],ei.copy(this);const c=1/s,h=1/r,d=1/o;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=h,ei.elements[5]*=h,ei.elements[6]*=h,ei.elements[8]*=d,ei.elements[9]*=d,ei.elements[10]*=d,t.setFromRotationMatrix(ei),i.x=s,i.y=r,i.z=o,this}makePerspective(e,t,i,n,s,r,o=xi){const l=this.elements,c=2*s/(t-e),h=2*s/(i-n),d=(t+e)/(t-e),u=(i+n)/(i-n);let p,g;if(o===xi)p=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(o===js)p=-r/(r-s),g=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,s,r,o=xi){const l=this.elements,c=1/(t-e),h=1/(i-n),d=1/(r-s),u=(t+e)*c,p=(i+n)*h;let g,v;if(o===xi)g=(r+s)*d,v=-2*d;else if(o===js)g=s*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const nn=new y,ei=new je,Nh=new y(0,0,0),Oh=new y(1,1,1),Ei=new y,gs=new y,Nt=new y,mo=new je,go=new At;class bt{constructor(e=0,t=0,i=0,n=bt.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const n=e.elements,s=n[0],r=n[4],o=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],p=n[10];switch(t){case"XYZ":this._y=Math.asin(ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ze(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ze(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return mo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mo,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return go.setFromEuler(this),this.setFromQuaternion(go,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bt.DEFAULT_ORDER="XYZ";class Wl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let zh=0;const vo=new y,sn=new At,fi=new je,vs=new y,zn=new y,Vh=new y,Gh=new At,xo=new y(1,0,0),_o=new y(0,1,0),Mo=new y(0,0,1),So={type:"added"},Hh={type:"removed"},an={type:"childadded",child:null},ga={type:"childremoved",child:null};class ft extends Fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zh++}),this.uuid=Mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ft.DEFAULT_UP.clone();const e=new y,t=new bt,i=new At,n=new y(1,1,1);function s(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new je},normalMatrix:{value:new Ue}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=ft.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return sn.setFromAxisAngle(e,t),this.quaternion.multiply(sn),this}rotateOnWorldAxis(e,t){return sn.setFromAxisAngle(e,t),this.quaternion.premultiply(sn),this}rotateX(e){return this.rotateOnAxis(xo,e)}rotateY(e){return this.rotateOnAxis(_o,e)}rotateZ(e){return this.rotateOnAxis(Mo,e)}translateOnAxis(e,t){return vo.copy(e).applyQuaternion(this.quaternion),this.position.add(vo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xo,e)}translateY(e){return this.translateOnAxis(_o,e)}translateZ(e){return this.translateOnAxis(Mo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?vs.copy(e):vs.set(e,t,i);const n=this.parent;this.updateWorldMatrix(!0,!1),zn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(zn,vs,this.up):fi.lookAt(vs,zn,this.up),this.quaternion.setFromRotationMatrix(fi),n&&(fi.extractRotation(n.matrixWorld),sn.setFromRotationMatrix(fi),this.quaternion.premultiply(sn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(So),an.child=e,this.dispatchEvent(an),an.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hh),ga.child=e,this.dispatchEvent(ga),ga.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(So),an.child=e,this.dispatchEvent(an),an.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){const r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zn,e,Vh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zn,Gh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));n.material=o}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(s(e.animations,l))}}if(t){const o=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),d=r(e.shapes),u=r(e.skeletons),p=r(e.animations),g=r(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=n,i;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const n=e.children[i];this.add(n.clone())}return this}}ft.DEFAULT_UP=new y(0,1,0);ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ti=new y,pi=new y,va=new y,mi=new y,rn=new y,on=new y,yo=new y,xa=new y,_a=new y,Ma=new y,Sa=new dt,ya=new dt,ba=new dt;class jt{constructor(e=new y,t=new y,i=new y){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),ti.subVectors(e,t),n.cross(ti);const s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){ti.subVectors(n,t),pi.subVectors(i,t),va.subVectors(e,t);const r=ti.dot(ti),o=ti.dot(pi),l=ti.dot(va),c=pi.dot(pi),h=pi.dot(va),d=r*c-o*o;if(d===0)return s.set(0,0,0),null;const u=1/d,p=(c*l-o*h)*u,g=(r*h-o*l)*u;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(e,t,i,n,s,r,o,l){return this.getBarycoord(e,t,i,n,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,mi.x),l.addScaledVector(r,mi.y),l.addScaledVector(o,mi.z),l)}static getInterpolatedAttribute(e,t,i,n,s,r){return Sa.setScalar(0),ya.setScalar(0),ba.setScalar(0),Sa.fromBufferAttribute(e,t),ya.fromBufferAttribute(e,i),ba.fromBufferAttribute(e,n),r.setScalar(0),r.addScaledVector(Sa,s.x),r.addScaledVector(ya,s.y),r.addScaledVector(ba,s.z),r}static isFrontFacing(e,t,i,n){return ti.subVectors(i,t),pi.subVectors(e,t),ti.cross(pi).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),ti.cross(pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return jt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return jt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,s){return jt.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return jt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return jt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,n=this.b,s=this.c;let r,o;rn.subVectors(n,i),on.subVectors(s,i),xa.subVectors(e,i);const l=rn.dot(xa),c=on.dot(xa);if(l<=0&&c<=0)return t.copy(i);_a.subVectors(e,n);const h=rn.dot(_a),d=on.dot(_a);if(h>=0&&d<=h)return t.copy(n);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return r=l/(l-h),t.copy(i).addScaledVector(rn,r);Ma.subVectors(e,s);const p=rn.dot(Ma),g=on.dot(Ma);if(g>=0&&p<=g)return t.copy(s);const v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(on,o);const m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return yo.subVectors(s,n),o=(d-h)/(d-h+(p-g)),t.copy(n).addScaledVector(yo,o);const f=1/(m+v+u);return r=v*f,o=u*f,t.copy(i).addScaledVector(rn,r).addScaledVector(on,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Xl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},xs={h:0,s:0,l:0};function Ta(a,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?a+(e-a)*6*t:t<1/2?e:t<2/3?a+(e-a)*6*(2/3-t):a}class ye{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.toWorkingColorSpace(this,t),this}setRGB(e,t,i,n=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ke.toWorkingColorSpace(this,n),this}setHSL(e,t,i,n=Ke.workingColorSpace){if(e=Nr(e,1),t=ze(t,0,1),i=ze(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,r=2*i-s;this.r=Ta(r,s,e+1/3),this.g=Ta(r,s,e),this.b=Ta(r,s,e-1/3)}return Ke.toWorkingColorSpace(this,n),this}setStyle(e,t=Yt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const r=n[1],o=n[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=n[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yt){const i=Xl[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=Sn(e.r),this.g=Sn(e.g),this.b=Sn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return Ke.fromWorkingColorSpace(Et.copy(this),e),Math.round(ze(Et.r*255,0,255))*65536+Math.round(ze(Et.g*255,0,255))*256+Math.round(ze(Et.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.fromWorkingColorSpace(Et.copy(this),t);const i=Et.r,n=Et.g,s=Et.b,r=Math.max(i,n,s),o=Math.min(i,n,s);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const d=r-o;switch(c=h<=.5?d/(r+o):d/(2-r-o),r){case i:l=(n-s)/d+(n<s?6:0);break;case n:l=(s-i)/d+2;break;case s:l=(i-n)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.fromWorkingColorSpace(Et.copy(this),t),e.r=Et.r,e.g=Et.g,e.b=Et.b,e}getStyle(e=Yt){Ke.fromWorkingColorSpace(Et.copy(this),e);const t=Et.r,i=Et.g,n=Et.b;return e!==Yt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(Ai),this.setHSL(Ai.h+e,Ai.s+t,Ai.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ai),e.getHSL(xs);const i=Qn(Ai.h,xs.h,t),n=Qn(Ai.s,xs.s,t),s=Qn(Ai.l,xs.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Et=new ye;ye.NAMES=Xl;let Wh=0;class ji extends Fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wh++}),this.uuid=Mi(),this.name="",this.type="Material",this.blending=_i,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Va,this.blendDst=Ga,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=Tn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$i,this.stencilZFail=$i,this.stencilZPass=$i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==_i&&(i.blending=this.blending),this.side!==li&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Va&&(i.blendSrc=this.blendSrc),this.blendDst!==Ga&&(i.blendDst=this.blendDst),this.blendEquation!==Wi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Tn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==oo&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$i&&(i.stencilFail=this.stencilFail),this.stencilZFail!==$i&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==$i&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){const r=[];for(const o in s){const l=s[o];delete l.metadata,r.push(l)}return r}if(t){const s=n(e.textures),r=n(e.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class nt extends ji{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bt,this.combine=Al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const gt=new y,_s=new Ae;class Ut{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=wr,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)_s.fromBufferAttribute(this,t),_s.applyMatrix3(e),this.setXY(t,_s.x,_s.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix3(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix4(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)gt.fromBufferAttribute(this,t),gt.applyNormalMatrix(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)gt.fromBufferAttribute(this,t),gt.transformDirection(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ii(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=et(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ii(t,this.array)),t}setX(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ii(t,this.array)),t}setY(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ii(t,this.array)),t}setZ(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ii(t,this.array)),t}setW(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),i=et(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),i=et(i,this.array),n=et(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),i=et(i,this.array),n=et(n,this.array),s=et(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==wr&&(e.usage=this.usage),e}}class ql extends Ut{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Yl extends Ut{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class at extends Ut{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Xh=0;const Xt=new je,wa=new ft,ln=new y,Ot=new yi,Vn=new yi,St=new y;class vt extends Fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xh++}),this.uuid=Mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zl(e)?Yl:ql)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ue().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xt.makeRotationFromQuaternion(e),this.applyMatrix4(Xt),this}rotateX(e){return Xt.makeRotationX(e),this.applyMatrix4(Xt),this}rotateY(e){return Xt.makeRotationY(e),this.applyMatrix4(Xt),this}rotateZ(e){return Xt.makeRotationZ(e),this.applyMatrix4(Xt),this}translate(e,t,i){return Xt.makeTranslation(e,t,i),this.applyMatrix4(Xt),this}scale(e,t,i){return Xt.makeScale(e,t,i),this.applyMatrix4(Xt),this}lookAt(e){return wa.lookAt(e),wa.updateMatrix(),this.applyMatrix4(wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ln).negate(),this.translate(ln.x,ln.y,ln.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let n=0,s=e.length;n<s;n++){const r=e[n];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new at(i,3))}else{const i=Math.min(e.length,t.count);for(let n=0;n<i;n++){const s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new y(-1/0,-1/0,-1/0),new y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){const s=t[i];Ot.setFromBufferAttribute(s),this.morphTargetsRelative?(St.addVectors(this.boundingBox.min,Ot.min),this.boundingBox.expandByPoint(St),St.addVectors(this.boundingBox.max,Ot.max),this.boundingBox.expandByPoint(St)):(this.boundingBox.expandByPoint(Ot.min),this.boundingBox.expandByPoint(Ot.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new y,1/0);return}if(e){const i=this.boundingSphere.center;if(Ot.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){const o=t[s];Vn.setFromBufferAttribute(o),this.morphTargetsRelative?(St.addVectors(Ot.min,Vn.min),Ot.expandByPoint(St),St.addVectors(Ot.max,Vn.max),Ot.expandByPoint(St)):(Ot.expandByPoint(Vn.min),Ot.expandByPoint(Vn.max))}Ot.getCenter(i);let n=0;for(let s=0,r=e.count;s<r;s++)St.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(St));if(t)for(let s=0,r=t.length;s<r;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)St.fromBufferAttribute(o,c),l&&(ln.fromBufferAttribute(e,c),St.add(ln)),n=Math.max(n,i.distanceToSquared(St))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,n=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ut(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<i.count;P++)o[P]=new y,l[P]=new y;const c=new y,h=new y,d=new y,u=new Ae,p=new Ae,g=new Ae,v=new y,m=new y;function f(P,T,S){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,T),d.fromBufferAttribute(i,S),u.fromBufferAttribute(s,P),p.fromBufferAttribute(s,T),g.fromBufferAttribute(s,S),h.sub(c),d.sub(c),p.sub(u),g.sub(u);const D=1/(p.x*g.y-g.x*p.y);isFinite(D)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(D),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(D),o[P].add(v),o[T].add(v),o[S].add(v),l[P].add(m),l[T].add(m),l[S].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let P=0,T=x.length;P<T;++P){const S=x[P],D=S.start,z=S.count;for(let I=D,B=D+z;I<B;I+=3)f(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const M=new y,_=new y,A=new y,E=new y;function C(P){A.fromBufferAttribute(n,P),E.copy(A);const T=o[P];M.copy(T),M.sub(A.multiplyScalar(A.dot(T))).normalize(),_.crossVectors(E,T);const D=_.dot(l[P])<0?-1:1;r.setXYZW(P,M.x,M.y,M.z,D)}for(let P=0,T=x.length;P<T;++P){const S=x[P],D=S.start,z=S.count;for(let I=D,B=D+z;I<B;I+=3)C(e.getX(I+0)),C(e.getX(I+1)),C(e.getX(I+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);const n=new y,s=new y,r=new y,o=new y,l=new y,c=new y,h=new y,d=new y;if(e)for(let u=0,p=e.count;u<p;u+=3){const g=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);n.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,m),h.subVectors(r,s),d.subVectors(n,s),h.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)n.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),h.subVectors(r,s),d.subVectors(n,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)St.fromBufferAttribute(e,t),St.normalize(),e.setXYZ(t,St.x,St.y,St.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let f=0;f<h;f++)u[g++]=c[p++]}return new Ut(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new vt,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],c=e(l,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],p=e(u,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const n={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(n[l]=h,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const n=e.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],d=s[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,h=r.length;c<h;c++){const d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bo=new je,Bi=new Hl,Ms=new kn,To=new y,Ss=new y,ys=new y,bs=new y,Ea=new y,Ts=new y,wo=new y,ws=new y;class le extends ft{constructor(e=new vt,t=new nt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(n,e);const o=this.morphTargetInfluences;if(s&&o){Ts.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],d=s[l];h!==0&&(Ea.fromBufferAttribute(d,e),r?Ts.addScaledVector(Ea,h):Ts.addScaledVector(Ea.sub(t),h))}t.add(Ts)}return t}raycast(e,t){const i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ms.copy(i.boundingSphere),Ms.applyMatrix4(s),Bi.copy(e.ray).recast(e.near),!(Ms.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(Ms,To)===null||Bi.origin.distanceToSquared(To)>(e.far-e.near)**2))&&(bo.copy(s).invert(),Bi.copy(e.ray).applyMatrix4(bo),!(i.boundingBox!==null&&Bi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Bi)))}_computeIntersections(e,t,i){let n;const s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,v=u.length;g<v;g++){const m=u[g],f=r[m.materialIndex],x=Math.max(m.start,p.start),M=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=x,A=M;_<A;_+=3){const E=o.getX(_),C=o.getX(_+1),P=o.getX(_+2);n=Es(this,f,e,i,c,h,d,E,C,P),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{const g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){const x=o.getX(m),M=o.getX(m+1),_=o.getX(m+2);n=Es(this,r,e,i,c,h,d,x,M,_),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,v=u.length;g<v;g++){const m=u[g],f=r[m.materialIndex],x=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=x,A=M;_<A;_+=3){const E=_,C=_+1,P=_+2;n=Es(this,f,e,i,c,h,d,E,C,P),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{const g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){const x=m,M=m+1,_=m+2;n=Es(this,r,e,i,c,h,d,x,M,_),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}}}function qh(a,e,t,i,n,s,r,o){let l;if(e.side===It?l=i.intersectTriangle(r,s,n,!0,o):l=i.intersectTriangle(n,s,r,e.side===li,o),l===null)return null;ws.copy(o),ws.applyMatrix4(a.matrixWorld);const c=t.ray.origin.distanceTo(ws);return c<t.near||c>t.far?null:{distance:c,point:ws.clone(),object:a}}function Es(a,e,t,i,n,s,r,o,l,c){a.getVertexPosition(o,Ss),a.getVertexPosition(l,ys),a.getVertexPosition(c,bs);const h=qh(a,e,t,i,Ss,ys,bs,wo);if(h){const d=new y;jt.getBarycoord(wo,Ss,ys,bs,d),n&&(h.uv=jt.getInterpolatedAttribute(n,o,l,c,d,new Ae)),s&&(h.uv1=jt.getInterpolatedAttribute(s,o,l,c,d,new Ae)),r&&(h.normal=jt.getInterpolatedAttribute(r,o,l,c,d,new y),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new y,materialIndex:0};jt.getNormal(Ss,ys,bs,u.normal),h.face=u,h.barycoord=d}return h}class xt extends vt{constructor(e=1,t=1,i=1,n=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:r};const o=this;n=Math.floor(n),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],h=[],d=[];let u=0,p=0;g("z","y","x",-1,-1,i,t,e,r,s,0),g("z","y","x",1,-1,i,t,-e,r,s,1),g("x","z","y",1,1,e,i,t,n,r,2),g("x","z","y",1,-1,e,i,-t,n,r,3),g("x","y","z",1,-1,e,t,i,n,s,4),g("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(d,2));function g(v,m,f,x,M,_,A,E,C,P,T){const S=_/C,D=A/P,z=_/2,I=A/2,B=E/2,Y=C+1,X=P+1;let J=0,H=0;const re=new y;for(let W=0;W<X;W++){const Q=W*D-I;for(let de=0;de<Y;de++){const ae=de*S-z;re[v]=ae*x,re[m]=Q*M,re[f]=B,c.push(re.x,re.y,re.z),re[v]=0,re[m]=0,re[f]=E>0?1:-1,h.push(re.x,re.y,re.z),d.push(de/C),d.push(1-W/P),J+=1}}for(let W=0;W<P;W++)for(let Q=0;Q<C;Q++){const de=u+Q+Y*W,ae=u+Q+Y*(W+1),N=u+(Q+1)+Y*(W+1),K=u+(Q+1)+Y*W;l.push(de,ae,K),l.push(ae,N,K),H+=6}o.addGroup(p,H,T),p+=H,u+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Pn(a){const e={};for(const t in a){e[t]={};for(const i in a[t]){const n=a[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function Lt(a){const e={};for(let t=0;t<a.length;t++){const i=Pn(a[t]);for(const n in i)e[n]=i[n]}return e}function Yh(a){const e=[];for(let t=0;t<a.length;t++)e.push(a[t].clone());return e}function Kl(a){const e=a.getRenderTarget();return e===null?a.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}const Kh={clone:Pn,merge:Lt};var jh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Je extends ji{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jh,this.fragmentShader=Zh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pn(e.uniforms),this.uniformsGroups=Yh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const n in this.uniforms){const r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:"m4",value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class jl extends ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=xi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ci=new y,Eo=new Ae,Ao=new Ae;class Kt extends jl{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ss*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Jn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ss*2*Math.atan(Math.tan(Jn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z)}getViewSize(e,t){return this.getViewBounds(e,Eo,Ao),t.subVectors(Ao,Eo)}setViewOffset(e,t,i,n,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Jn*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*n/l,t-=r.offsetY*i/c,n*=r.width/l,i*=r.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const cn=-90,hn=1;class $h extends ft{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Kt(cn,hn,e,t);n.layers=this.layers,this.add(n);const s=new Kt(cn,hn,e,t);s.layers=this.layers,this.add(s);const r=new Kt(cn,hn,e,t);r.layers=this.layers,this.add(r);const o=new Kt(cn,hn,e,t);o.layers=this.layers,this.add(o);const l=new Kt(cn,hn,e,t);l.layers=this.layers,this.add(l);const c=new Kt(cn,hn,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,n,s,r,o,l]=t;for(const c of t)this.remove(c);if(e===xi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===js)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,s),e.setRenderTarget(i,1,n),e.render(t,r),e.setRenderTarget(i,2,n),e.render(t,o),e.setRenderTarget(i,3,n),e.render(t,l),e.setRenderTarget(i,4,n),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,n),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Zl extends Rt{constructor(e,t,i,n,s,r,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:wn,super(e,t,i,n,s,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Jh extends oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new Zl(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:kt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new xt(5,5,5),s=new Je({name:"CubemapFromEquirect",uniforms:Pn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:It,blending:Di});s.uniforms.tEquirect.value=t;const r=new le(n,s),o=t.minFilter;return t.minFilter===Yi&&(t.minFilter=kt),new $h(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,i,n){const s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,n);e.setRenderTarget(s)}}class Or{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ye(e),this.density=t}clone(){return new Or(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class $l extends ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bt,this.environmentIntensity=1,this.environmentRotation=new bt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Qh{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=wr,this.updateRanges=[],this.version=0,this.uuid=Mi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,s=this.stride;n<s;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Dt=new y;class $s{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=ii(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=et(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ii(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ii(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ii(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ii(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=et(t,this.array),i=et(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=et(t,this.array),i=et(i,this.array),n=et(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=et(t,this.array),i=et(i,this.array),n=et(n,this.array),s=et(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return new Ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new $s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class zr extends ji{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let un;const Gn=new y,dn=new y,fn=new y,pn=new Ae,Hn=new Ae,Jl=new je,As=new y,Wn=new y,Cs=new y,Co=new Ae,Aa=new Ae,Ro=new Ae;class Ql extends ft{constructor(e=new zr){if(super(),this.isSprite=!0,this.type="Sprite",un===void 0){un=new vt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Qh(t,5);un.setIndex([0,1,2,0,2,3]),un.setAttribute("position",new $s(i,3,0,!1)),un.setAttribute("uv",new $s(i,2,3,!1))}this.geometry=un,this.material=e,this.center=new Ae(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),dn.setFromMatrixScale(this.matrixWorld),Jl.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),fn.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&dn.multiplyScalar(-fn.z);const i=this.material.rotation;let n,s;i!==0&&(s=Math.cos(i),n=Math.sin(i));const r=this.center;Rs(As.set(-.5,-.5,0),fn,r,dn,n,s),Rs(Wn.set(.5,-.5,0),fn,r,dn,n,s),Rs(Cs.set(.5,.5,0),fn,r,dn,n,s),Co.set(0,0),Aa.set(1,0),Ro.set(1,1);let o=e.ray.intersectTriangle(As,Wn,Cs,!1,Gn);if(o===null&&(Rs(Wn.set(-.5,.5,0),fn,r,dn,n,s),Aa.set(0,1),o=e.ray.intersectTriangle(As,Cs,Wn,!1,Gn),o===null))return;const l=e.ray.origin.distanceTo(Gn);l<e.near||l>e.far||t.push({distance:l,point:Gn.clone(),uv:jt.getInterpolation(Gn,As,Wn,Cs,Co,Aa,Ro,new Ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Rs(a,e,t,i,n,s){pn.subVectors(a,t).addScalar(.5).multiply(i),n!==void 0?(Hn.x=s*pn.x-n*pn.y,Hn.y=n*pn.x+s*pn.y):Hn.copy(pn),a.copy(e),a.x+=Hn.x,a.y+=Hn.y,a.applyMatrix4(Jl)}class eu extends Rt{constructor(e=null,t=1,i=1,n,s,r,o,l,c=Vt,h=Vt,d,u){super(null,r,o,l,c,h,n,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Po extends Ut{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const mn=new je,Do=new je,Ps=[],Lo=new yi,tu=new je,Xn=new le,qn=new kn;class yn extends le{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Po(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,tu)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new yi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,mn),Lo.copy(e.boundingBox).applyMatrix4(mn),this.boundingBox.union(Lo)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new kn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,mn),qn.copy(e.boundingSphere).applyMatrix4(mn),this.boundingSphere.union(qn)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,r=e*s+1;for(let o=0;o<i.length;o++)i[o]=n[r+o]}raycast(e,t){const i=this.matrixWorld,n=this.count;if(Xn.geometry=this.geometry,Xn.material=this.material,Xn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qn.copy(this.boundingSphere),qn.applyMatrix4(i),e.ray.intersectsSphere(qn)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,mn),Do.multiplyMatrices(i,mn),Xn.matrixWorld=Do,Xn.raycast(e,Ps);for(let r=0,o=Ps.length;r<o;r++){const l=Ps[r];l.instanceId=s,l.object=this,t.push(l)}Ps.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Po(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new eu(new Float32Array(n*this.count),n,this.count,Fr,ri));const s=this.morphTexture.source.data.data;let r=0;for(let c=0;c<i.length;c++)r+=i[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=n*e;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const Ca=new y,iu=new y,nu=new Ue;class Gi{constructor(e=new y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const n=Ca.subVectors(i,t).cross(iu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Ca),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||nu.getNormalMatrix(e),n=this.coplanarPoint(Ca).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ni=new kn,Ds=new y;class Vr{constructor(e=new Gi,t=new Gi,i=new Gi,n=new Gi,s=new Gi,r=new Gi){this.planes=[e,t,i,n,s,r]}set(e,t,i,n,s,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(r),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=xi){const i=this.planes,n=e.elements,s=n[0],r=n[1],o=n[2],l=n[3],c=n[4],h=n[5],d=n[6],u=n[7],p=n[8],g=n[9],v=n[10],m=n[11],f=n[12],x=n[13],M=n[14],_=n[15];if(i[0].setComponents(l-s,u-c,m-p,_-f).normalize(),i[1].setComponents(l+s,u+c,m+p,_+f).normalize(),i[2].setComponents(l+r,u+h,m+g,_+x).normalize(),i[3].setComponents(l-r,u-h,m-g,_-x).normalize(),i[4].setComponents(l-o,u-d,m-v,_-M).normalize(),t===xi)i[5].setComponents(l+o,u+d,m+v,_+M).normalize();else if(t===js)i[5].setComponents(o,d,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ni.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ni.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ni)}intersectsSprite(e){return Ni.center.set(0,0,0),Ni.radius=.7071067811865476,Ni.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ni)}intersectsSphere(e){const t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const n=t[i];if(Ds.x=n.normal.x>0?e.max.x:e.min.x,Ds.y=n.normal.y>0?e.max.y:e.min.y,Ds.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Ds)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Zn extends ji{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Js=new y,Qs=new y,Io=new je,Yn=new Hl,Ls=new kn,Ra=new y,Fo=new y;class Is extends ft{constructor(e=new vt,t=new Zn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let n=1,s=t.count;n<s;n++)Js.fromBufferAttribute(t,n-1),Qs.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=Js.distanceTo(Qs);e.setAttribute("lineDistance",new at(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,n=this.matrixWorld,s=e.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ls.copy(i.boundingSphere),Ls.applyMatrix4(n),Ls.radius+=s,e.ray.intersectsSphere(Ls)===!1)return;Io.copy(n).invert(),Yn.copy(e.ray).applyMatrix4(Io);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){const p=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let v=p,m=g-1;v<m;v+=c){const f=h.getX(v),x=h.getX(v+1),M=Fs(this,e,Yn,l,f,x);M&&t.push(M)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(p),f=Fs(this,e,Yn,l,v,m);f&&t.push(f)}}else{const p=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let v=p,m=g-1;v<m;v+=c){const f=Fs(this,e,Yn,l,v,v+1);f&&t.push(f)}if(this.isLineLoop){const v=Fs(this,e,Yn,l,g-1,p);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Fs(a,e,t,i,n,s){const r=a.geometry.attributes.position;if(Js.fromBufferAttribute(r,n),Qs.fromBufferAttribute(r,s),t.distanceSqToSegment(Js,Qs,Ra,Fo)>i)return;Ra.applyMatrix4(a.matrixWorld);const l=e.ray.origin.distanceTo(Ra);if(!(l<e.near||l>e.far))return{distance:l,point:Fo.clone().applyMatrix4(a.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:a}}class Ct extends ft{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Gr extends Rt{constructor(e,t,i,n,s,r,o,l,c){super(e,t,i,n,s,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ec extends Rt{constructor(e,t,i,n,s,r,o,l,c,h=Mn){if(h!==Mn&&h!==Cn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Mn&&(i=Ki),i===void 0&&h===Cn&&(i=An),super(null,n,s,r,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Vt,this.minFilter=l!==void 0?l:Vt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Hr extends vt{constructor(e=[new Ae(0,-.5),new Ae(.5,0),new Ae(0,.5)],t=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=ze(n,0,Math.PI*2);const s=[],r=[],o=[],l=[],c=[],h=1/t,d=new y,u=new Ae,p=new y,g=new y,v=new y;let m=0,f=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,f=e[x+1].y-e[x].y,p.x=f*1,p.y=-m,p.z=f*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[x+1].x-e[x].x,f=e[x+1].y-e[x].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(g)}for(let x=0;x<=t;x++){const M=i+x*h*n,_=Math.sin(M),A=Math.cos(M);for(let E=0;E<=e.length-1;E++){d.x=e[E].x*_,d.y=e[E].y,d.z=e[E].x*A,r.push(d.x,d.y,d.z),u.x=x/t,u.y=E/(e.length-1),o.push(u.x,u.y);const C=l[3*E+0]*_,P=l[3*E+1],T=l[3*E+0]*A;c.push(C,P,T)}}for(let x=0;x<t;x++)for(let M=0;M<e.length-1;M++){const _=M+x*e.length,A=_,E=_+e.length,C=_+e.length+1,P=_+1;s.push(A,E,P),s.push(C,P,E)}this.setIndex(s),this.setAttribute("position",new at(r,3)),this.setAttribute("uv",new at(o,2)),this.setAttribute("normal",new at(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hr(e.points,e.segments,e.phiStart,e.phiLength)}}class os extends vt{constructor(e=1,t=1,i=1,n=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};const c=this;n=Math.floor(n),s=Math.floor(s);const h=[],d=[],u=[],p=[];let g=0;const v=[],m=i/2;let f=0;x(),r===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new at(d,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(p,2));function x(){const _=new y,A=new y;let E=0;const C=(t-e)/i;for(let P=0;P<=s;P++){const T=[],S=P/s,D=S*(t-e)+e;for(let z=0;z<=n;z++){const I=z/n,B=I*l+o,Y=Math.sin(B),X=Math.cos(B);A.x=D*Y,A.y=-S*i+m,A.z=D*X,d.push(A.x,A.y,A.z),_.set(Y,C,X).normalize(),u.push(_.x,_.y,_.z),p.push(I,1-S),T.push(g++)}v.push(T)}for(let P=0;P<n;P++)for(let T=0;T<s;T++){const S=v[T][P],D=v[T+1][P],z=v[T+1][P+1],I=v[T][P+1];(e>0||T!==0)&&(h.push(S,D,I),E+=3),(t>0||T!==s-1)&&(h.push(D,z,I),E+=3)}c.addGroup(f,E,0),f+=E}function M(_){const A=g,E=new Ae,C=new y;let P=0;const T=_===!0?e:t,S=_===!0?1:-1;for(let z=1;z<=n;z++)d.push(0,m*S,0),u.push(0,S,0),p.push(.5,.5),g++;const D=g;for(let z=0;z<=n;z++){const B=z/n*l+o,Y=Math.cos(B),X=Math.sin(B);C.x=T*X,C.y=m*S,C.z=T*Y,d.push(C.x,C.y,C.z),u.push(0,S,0),E.x=Y*.5+.5,E.y=X*.5*S+.5,p.push(E.x,E.y),g++}for(let z=0;z<n;z++){const I=A+z,B=D+z;_===!0?h.push(B,B+1,I):h.push(B+1,B,I),P+=3}c.addGroup(f,P,_===!0?1:2),f+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new os(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class bn extends os{constructor(e=1,t=1,i=32,n=1,s=!1,r=0,o=Math.PI*2){super(0,e,t,i,n,s,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:r,thetaLength:o}}static fromJSON(e){return new bn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ia extends vt{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};const s=[],r=[];o(n),c(i),h(),this.setAttribute("position",new at(s,3)),this.setAttribute("normal",new at(s.slice(),3)),this.setAttribute("uv",new at(r,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const M=new y,_=new y,A=new y;for(let E=0;E<t.length;E+=3)p(t[E+0],M),p(t[E+1],_),p(t[E+2],A),l(M,_,A,x)}function l(x,M,_,A){const E=A+1,C=[];for(let P=0;P<=E;P++){C[P]=[];const T=x.clone().lerp(_,P/E),S=M.clone().lerp(_,P/E),D=E-P;for(let z=0;z<=D;z++)z===0&&P===E?C[P][z]=T:C[P][z]=T.clone().lerp(S,z/D)}for(let P=0;P<E;P++)for(let T=0;T<2*(E-P)-1;T++){const S=Math.floor(T/2);T%2===0?(u(C[P][S+1]),u(C[P+1][S]),u(C[P][S])):(u(C[P][S+1]),u(C[P+1][S+1]),u(C[P+1][S]))}}function c(x){const M=new y;for(let _=0;_<s.length;_+=3)M.x=s[_+0],M.y=s[_+1],M.z=s[_+2],M.normalize().multiplyScalar(x),s[_+0]=M.x,s[_+1]=M.y,s[_+2]=M.z}function h(){const x=new y;for(let M=0;M<s.length;M+=3){x.x=s[M+0],x.y=s[M+1],x.z=s[M+2];const _=m(x)/2/Math.PI+.5,A=f(x)/Math.PI+.5;r.push(_,1-A)}g(),d()}function d(){for(let x=0;x<r.length;x+=6){const M=r[x+0],_=r[x+2],A=r[x+4],E=Math.max(M,_,A),C=Math.min(M,_,A);E>.9&&C<.1&&(M<.2&&(r[x+0]+=1),_<.2&&(r[x+2]+=1),A<.2&&(r[x+4]+=1))}}function u(x){s.push(x.x,x.y,x.z)}function p(x,M){const _=x*3;M.x=e[_+0],M.y=e[_+1],M.z=e[_+2]}function g(){const x=new y,M=new y,_=new y,A=new y,E=new Ae,C=new Ae,P=new Ae;for(let T=0,S=0;T<s.length;T+=9,S+=6){x.set(s[T+0],s[T+1],s[T+2]),M.set(s[T+3],s[T+4],s[T+5]),_.set(s[T+6],s[T+7],s[T+8]),E.set(r[S+0],r[S+1]),C.set(r[S+2],r[S+3]),P.set(r[S+4],r[S+5]),A.copy(x).add(M).add(_).divideScalar(3);const D=m(A);v(E,S+0,x,D),v(C,S+2,M,D),v(P,S+4,_,D)}}function v(x,M,_,A){A<0&&x.x===1&&(r[M]=x.x-1),_.x===0&&_.z===0&&(r[M]=A/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function f(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ia(e.vertices,e.indices,e.radius,e.details)}}class as extends ia{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new as(e.radius,e.detail)}}class na extends ia{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new na(e.radius,e.detail)}}class Zt extends vt{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};const s=e/2,r=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,d=e/o,u=t/l,p=[],g=[],v=[],m=[];for(let f=0;f<h;f++){const x=f*u-r;for(let M=0;M<c;M++){const _=M*d-s;g.push(_,-x,0),v.push(0,0,1),m.push(M/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let x=0;x<o;x++){const M=x+c*f,_=x+c*(f+1),A=x+1+c*(f+1),E=x+1+c*f;p.push(M,_,E),p.push(_,A,E)}this.setIndex(p),this.setAttribute("position",new at(g,3)),this.setAttribute("normal",new at(v,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zt(e.width,e.height,e.widthSegments,e.heightSegments)}}class Dn extends vt{constructor(e=.5,t=1,i=32,n=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:r},i=Math.max(3,i),n=Math.max(1,n);const o=[],l=[],c=[],h=[];let d=e;const u=(t-e)/n,p=new y,g=new Ae;for(let v=0;v<=n;v++){for(let m=0;m<=i;m++){const f=s+m/i*r;p.x=d*Math.cos(f),p.y=d*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let v=0;v<n;v++){const m=v*(i+1);for(let f=0;f<i;f++){const x=f+m,M=x,_=x+i+1,A=x+i+2,E=x+1;o.push(M,_,E),o.push(_,A,E)}}this.setIndex(o),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dn(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ni extends vt{constructor(e=1,t=32,i=16,n=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let c=0;const h=[],d=new y,u=new y,p=[],g=[],v=[],m=[];for(let f=0;f<=i;f++){const x=[],M=f/i;let _=0;f===0&&r===0?_=.5/t:f===i&&l===Math.PI&&(_=-.5/t);for(let A=0;A<=t;A++){const E=A/t;d.x=-e*Math.cos(n+E*s)*Math.sin(r+M*o),d.y=e*Math.cos(r+M*o),d.z=e*Math.sin(n+E*s)*Math.sin(r+M*o),g.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(E+_,1-M),x.push(c++)}h.push(x)}for(let f=0;f<i;f++)for(let x=0;x<t;x++){const M=h[f][x+1],_=h[f][x],A=h[f+1][x],E=h[f+1][x+1];(f!==0||r>0)&&p.push(M,_,E),(f!==i-1||l<Math.PI)&&p.push(_,A,E)}this.setIndex(p),this.setAttribute("position",new at(g,3)),this.setAttribute("normal",new at(v,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ni(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class es extends vt{constructor(e=1,t=.4,i=12,n=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);const r=[],o=[],l=[],c=[],h=new y,d=new y,u=new y;for(let p=0;p<=i;p++)for(let g=0;g<=n;g++){const v=g/n*s,m=p/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),o.push(d.x,d.y,d.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/n),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=n;g++){const v=(n+1)*p+g-1,m=(n+1)*(p-1)+g-1,f=(n+1)*(p-1)+g,x=(n+1)*p+g;r.push(v,m,x),r.push(m,f,x)}this.setIndex(r),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new es(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class ai extends ji{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nl,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class su extends ji{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=th,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class au extends ji{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class tc extends ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class ru extends tc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Pa=new je,ko=new y,Uo=new y;class ou{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vr,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;ko.setFromMatrixPosition(e.matrixWorld),t.position.copy(ko),Uo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Uo),t.updateMatrixWorld(),Pa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pa),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Pa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Wr extends jl{constructor(e=-1,t=1,i=1,n=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let s=i-e,r=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class lu extends ou{constructor(){super(new Wr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class cu extends tc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.shadow=new lu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class hu extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}function Bo(a,e,t,i){const n=uu(i);switch(t){case Ll:return a*e;case Fl:return a*e;case kl:return a*e*2;case Fr:return a*e/n.components*n.byteLength;case kr:return a*e/n.components*n.byteLength;case Ul:return a*e*2/n.components*n.byteLength;case Ur:return a*e*2/n.components*n.byteLength;case Il:return a*e*3/n.components*n.byteLength;case zt:return a*e*4/n.components*n.byteLength;case Br:return a*e*4/n.components*n.byteLength;case Vs:case Gs:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case Hs:case Ws:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case er:case ir:return Math.max(a,16)*Math.max(e,8)/4;case Qa:case tr:return Math.max(a,8)*Math.max(e,8)/2;case nr:case sr:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case ar:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case rr:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case or:return Math.floor((a+4)/5)*Math.floor((e+3)/4)*16;case lr:return Math.floor((a+4)/5)*Math.floor((e+4)/5)*16;case cr:return Math.floor((a+5)/6)*Math.floor((e+4)/5)*16;case hr:return Math.floor((a+5)/6)*Math.floor((e+5)/6)*16;case ur:return Math.floor((a+7)/8)*Math.floor((e+4)/5)*16;case dr:return Math.floor((a+7)/8)*Math.floor((e+5)/6)*16;case fr:return Math.floor((a+7)/8)*Math.floor((e+7)/8)*16;case pr:return Math.floor((a+9)/10)*Math.floor((e+4)/5)*16;case mr:return Math.floor((a+9)/10)*Math.floor((e+5)/6)*16;case gr:return Math.floor((a+9)/10)*Math.floor((e+7)/8)*16;case vr:return Math.floor((a+9)/10)*Math.floor((e+9)/10)*16;case xr:return Math.floor((a+11)/12)*Math.floor((e+9)/10)*16;case _r:return Math.floor((a+11)/12)*Math.floor((e+11)/12)*16;case Xs:case Mr:case Sr:return Math.ceil(a/4)*Math.ceil(e/4)*16;case Bl:case yr:return Math.ceil(a/4)*Math.ceil(e/4)*8;case br:case Tr:return Math.ceil(a/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function uu(a){switch(a){case ci:case Rl:return{byteLength:1,components:1};case ns:case Pl:case In:return{byteLength:2,components:1};case Lr:case Ir:return{byteLength:2,components:4};case Ki:case Dr:case ri:return{byteLength:4,components:1};case Dl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Rr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Rr);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ic(){let a=null,e=!1,t=null,i=null;function n(s,r){t(s,r),i=a.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=a.requestAnimationFrame(n),e=!0)},stop:function(){a.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){a=s}}}function du(a){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=a.createBuffer();a.bindBuffer(l,u),a.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=a.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=a.HALF_FLOAT:p=a.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=a.SHORT;else if(c instanceof Uint32Array)p=a.UNSIGNED_INT;else if(c instanceof Int32Array)p=a.INT;else if(c instanceof Int8Array)p=a.BYTE;else if(c instanceof Uint8Array)p=a.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){const h=l.array,d=l.updateRanges;if(a.bindBuffer(c,o),d.length===0)a.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){const g=d[u],v=d[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,d[u]=v)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){const v=d[p];a.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(a.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:s,update:r}}var fu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pu=`#ifdef USE_ALPHAHASH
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
#endif`,mu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_u=`#ifdef USE_AOMAP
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
#endif`,Mu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Su=`#ifdef USE_BATCHING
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
#endif`,yu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Eu=`#ifdef USE_IRIDESCENCE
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
#endif`,Au=`#ifdef USE_BUMPMAP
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
#endif`,Cu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ru=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Du=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Iu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ku=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Uu=`#define PI 3.141592653589793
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
} // validated`,Bu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Nu=`vec3 transformedNormal = objectNormal;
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
#endif`,Ou=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xu=`#ifdef USE_ENVMAP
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
#endif`,qu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yu=`#ifdef USE_ENVMAP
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
#endif`,Ku=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ju=`#ifdef USE_ENVMAP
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
#endif`,Zu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$u=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ju=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ed=`#ifdef USE_GRADIENTMAP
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
}`,td=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,id=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sd=`uniform bool receiveShadow;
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
#endif`,ad=`#ifdef USE_ENVMAP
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
#endif`,rd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,od=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ld=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hd=`PhysicalMaterial material;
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
#endif`,ud=`struct PhysicalMaterial {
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
}`,dd=`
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
#endif`,fd=`#if defined( RE_IndirectDiffuse )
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
#endif`,pd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,md=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_d=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Md=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yd=`#if defined( USE_POINTS_UV )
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
#endif`,bd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Td=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ed=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ad=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cd=`#ifdef USE_MORPHTARGETS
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
#endif`,Rd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ld=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Id=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,kd=`#ifdef USE_NORMALMAP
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
#endif`,Ud=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Od=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$d=`float getShadowMask() {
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
}`,Jd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qd=`#ifdef USE_SKINNING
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
#endif`,ef=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tf=`#ifdef USE_SKINNING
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
#endif`,nf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,af=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,of=`#ifdef USE_TRANSMISSION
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
#endif`,lf=`#ifdef USE_TRANSMISSION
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
#endif`,cf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,df=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ff=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pf=`uniform sampler2D t2D;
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
}`,mf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_f=`#include <common>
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
}`,Mf=`#if DEPTH_PACKING == 3200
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
}`,Sf=`#define DISTANCE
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
}`,yf=`#define DISTANCE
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
}`,bf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wf=`uniform float scale;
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
}`,Ef=`uniform vec3 diffuse;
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
}`,Af=`#include <common>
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
}`,Cf=`uniform vec3 diffuse;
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
}`,Rf=`#define LAMBERT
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
}`,Pf=`#define LAMBERT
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
}`,Df=`#define MATCAP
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
}`,Lf=`#define MATCAP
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
}`,If=`#define NORMAL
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
}`,Ff=`#define NORMAL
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
}`,kf=`#define PHONG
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
}`,Uf=`#define PHONG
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
}`,Bf=`#define STANDARD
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
}`,Nf=`#define STANDARD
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
}`,Of=`#define TOON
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
}`,zf=`#define TOON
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
}`,Vf=`uniform float size;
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
}`,Gf=`uniform vec3 diffuse;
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
}`,Hf=`#include <common>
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
}`,Wf=`uniform vec3 color;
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
}`,Xf=`uniform float rotation;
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
}`,qf=`uniform vec3 diffuse;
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
}`,Ne={alphahash_fragment:fu,alphahash_pars_fragment:pu,alphamap_fragment:mu,alphamap_pars_fragment:gu,alphatest_fragment:vu,alphatest_pars_fragment:xu,aomap_fragment:_u,aomap_pars_fragment:Mu,batching_pars_vertex:Su,batching_vertex:yu,begin_vertex:bu,beginnormal_vertex:Tu,bsdfs:wu,iridescence_fragment:Eu,bumpmap_pars_fragment:Au,clipping_planes_fragment:Cu,clipping_planes_pars_fragment:Ru,clipping_planes_pars_vertex:Pu,clipping_planes_vertex:Du,color_fragment:Lu,color_pars_fragment:Iu,color_pars_vertex:Fu,color_vertex:ku,common:Uu,cube_uv_reflection_fragment:Bu,defaultnormal_vertex:Nu,displacementmap_pars_vertex:Ou,displacementmap_vertex:zu,emissivemap_fragment:Vu,emissivemap_pars_fragment:Gu,colorspace_fragment:Hu,colorspace_pars_fragment:Wu,envmap_fragment:Xu,envmap_common_pars_fragment:qu,envmap_pars_fragment:Yu,envmap_pars_vertex:Ku,envmap_physical_pars_fragment:ad,envmap_vertex:ju,fog_vertex:Zu,fog_pars_vertex:$u,fog_fragment:Ju,fog_pars_fragment:Qu,gradientmap_pars_fragment:ed,lightmap_pars_fragment:td,lights_lambert_fragment:id,lights_lambert_pars_fragment:nd,lights_pars_begin:sd,lights_toon_fragment:rd,lights_toon_pars_fragment:od,lights_phong_fragment:ld,lights_phong_pars_fragment:cd,lights_physical_fragment:hd,lights_physical_pars_fragment:ud,lights_fragment_begin:dd,lights_fragment_maps:fd,lights_fragment_end:pd,logdepthbuf_fragment:md,logdepthbuf_pars_fragment:gd,logdepthbuf_pars_vertex:vd,logdepthbuf_vertex:xd,map_fragment:_d,map_pars_fragment:Md,map_particle_fragment:Sd,map_particle_pars_fragment:yd,metalnessmap_fragment:bd,metalnessmap_pars_fragment:Td,morphinstance_vertex:wd,morphcolor_vertex:Ed,morphnormal_vertex:Ad,morphtarget_pars_vertex:Cd,morphtarget_vertex:Rd,normal_fragment_begin:Pd,normal_fragment_maps:Dd,normal_pars_fragment:Ld,normal_pars_vertex:Id,normal_vertex:Fd,normalmap_pars_fragment:kd,clearcoat_normal_fragment_begin:Ud,clearcoat_normal_fragment_maps:Bd,clearcoat_pars_fragment:Nd,iridescence_pars_fragment:Od,opaque_fragment:zd,packing:Vd,premultiplied_alpha_fragment:Gd,project_vertex:Hd,dithering_fragment:Wd,dithering_pars_fragment:Xd,roughnessmap_fragment:qd,roughnessmap_pars_fragment:Yd,shadowmap_pars_fragment:Kd,shadowmap_pars_vertex:jd,shadowmap_vertex:Zd,shadowmask_pars_fragment:$d,skinbase_vertex:Jd,skinning_pars_vertex:Qd,skinning_vertex:ef,skinnormal_vertex:tf,specularmap_fragment:nf,specularmap_pars_fragment:sf,tonemapping_fragment:af,tonemapping_pars_fragment:rf,transmission_fragment:of,transmission_pars_fragment:lf,uv_pars_fragment:cf,uv_pars_vertex:hf,uv_vertex:uf,worldpos_vertex:df,background_vert:ff,background_frag:pf,backgroundCube_vert:mf,backgroundCube_frag:gf,cube_vert:vf,cube_frag:xf,depth_vert:_f,depth_frag:Mf,distanceRGBA_vert:Sf,distanceRGBA_frag:yf,equirect_vert:bf,equirect_frag:Tf,linedashed_vert:wf,linedashed_frag:Ef,meshbasic_vert:Af,meshbasic_frag:Cf,meshlambert_vert:Rf,meshlambert_frag:Pf,meshmatcap_vert:Df,meshmatcap_frag:Lf,meshnormal_vert:If,meshnormal_frag:Ff,meshphong_vert:kf,meshphong_frag:Uf,meshphysical_vert:Bf,meshphysical_frag:Nf,meshtoon_vert:Of,meshtoon_frag:zf,points_vert:Vf,points_frag:Gf,shadow_vert:Hf,shadow_frag:Wf,sprite_vert:Xf,sprite_frag:qf},ce={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},si={basic:{uniforms:Lt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Ne.meshbasic_vert,fragmentShader:Ne.meshbasic_frag},lambert:{uniforms:Lt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new ye(0)}}]),vertexShader:Ne.meshlambert_vert,fragmentShader:Ne.meshlambert_frag},phong:{uniforms:Lt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30}}]),vertexShader:Ne.meshphong_vert,fragmentShader:Ne.meshphong_frag},standard:{uniforms:Lt([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag},toon:{uniforms:Lt([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new ye(0)}}]),vertexShader:Ne.meshtoon_vert,fragmentShader:Ne.meshtoon_frag},matcap:{uniforms:Lt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Ne.meshmatcap_vert,fragmentShader:Ne.meshmatcap_frag},points:{uniforms:Lt([ce.points,ce.fog]),vertexShader:Ne.points_vert,fragmentShader:Ne.points_frag},dashed:{uniforms:Lt([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ne.linedashed_vert,fragmentShader:Ne.linedashed_frag},depth:{uniforms:Lt([ce.common,ce.displacementmap]),vertexShader:Ne.depth_vert,fragmentShader:Ne.depth_frag},normal:{uniforms:Lt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Ne.meshnormal_vert,fragmentShader:Ne.meshnormal_frag},sprite:{uniforms:Lt([ce.sprite,ce.fog]),vertexShader:Ne.sprite_vert,fragmentShader:Ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ne.background_vert,fragmentShader:Ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:Ne.backgroundCube_vert,fragmentShader:Ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ne.cube_vert,fragmentShader:Ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ne.equirect_vert,fragmentShader:Ne.equirect_frag},distanceRGBA:{uniforms:Lt([ce.common,ce.displacementmap,{referencePosition:{value:new y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ne.distanceRGBA_vert,fragmentShader:Ne.distanceRGBA_frag},shadow:{uniforms:Lt([ce.lights,ce.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:Ne.shadow_vert,fragmentShader:Ne.shadow_frag}};si.physical={uniforms:Lt([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag};const ks={r:0,b:0,g:0},Oi=new bt,Yf=new je;function Kf(a,e,t,i,n,s,r){const o=new ye(0);let l=s===!0?0:1,c,h,d=null,u=0,p=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?t:e).get(_)),_}function v(M){let _=!1;const A=g(M);A===null?f(o,l):A&&A.isColor&&(f(A,1),_=!0);const E=a.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(a.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function m(M,_){const A=g(_);A&&(A.isCubeTexture||A.mapping===ta)?(h===void 0&&(h=new le(new xt(1,1,1),new Je({name:"BackgroundCubeMaterial",uniforms:Pn(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:It,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),Oi.copy(_.backgroundRotation),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Yf.makeRotationFromEuler(Oi)),h.material.toneMapped=Ke.getTransfer(A.colorSpace)!==tt,(d!==A||u!==A.version||p!==a.toneMapping)&&(h.material.needsUpdate=!0,d=A,u=A.version,p=a.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new le(new Zt(2,2),new Je({name:"BackgroundMaterial",uniforms:Pn(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Ke.getTransfer(A.colorSpace)!==tt,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(d!==A||u!==A.version||p!==a.toneMapping)&&(c.material.needsUpdate=!0,d=A,u=A.version,p=a.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function f(M,_){M.getRGB(ks,Kl(a)),i.buffers.color.setClear(ks.r,ks.g,ks.b,_,r)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(M,_=1){o.set(M),l=_,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,f(o,l)},render:v,addToRenderList:m,dispose:x}}function jf(a,e){const t=a.getParameter(a.MAX_VERTEX_ATTRIBS),i={},n=u(null);let s=n,r=!1;function o(S,D,z,I,B){let Y=!1;const X=d(I,z,D);s!==X&&(s=X,c(s.object)),Y=p(S,I,z,B),Y&&g(S,I,z,B),B!==null&&e.update(B,a.ELEMENT_ARRAY_BUFFER),(Y||r)&&(r=!1,_(S,D,z,I),B!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return a.createVertexArray()}function c(S){return a.bindVertexArray(S)}function h(S){return a.deleteVertexArray(S)}function d(S,D,z){const I=z.wireframe===!0;let B=i[S.id];B===void 0&&(B={},i[S.id]=B);let Y=B[D.id];Y===void 0&&(Y={},B[D.id]=Y);let X=Y[I];return X===void 0&&(X=u(l()),Y[I]=X),X}function u(S){const D=[],z=[],I=[];for(let B=0;B<t;B++)D[B]=0,z[B]=0,I[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:z,attributeDivisors:I,object:S,attributes:{},index:null}}function p(S,D,z,I){const B=s.attributes,Y=D.attributes;let X=0;const J=z.getAttributes();for(const H in J)if(J[H].location>=0){const W=B[H];let Q=Y[H];if(Q===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(Q=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(Q=S.instanceColor)),W===void 0||W.attribute!==Q||Q&&W.data!==Q.data)return!0;X++}return s.attributesNum!==X||s.index!==I}function g(S,D,z,I){const B={},Y=D.attributes;let X=0;const J=z.getAttributes();for(const H in J)if(J[H].location>=0){let W=Y[H];W===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(W=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(W=S.instanceColor));const Q={};Q.attribute=W,W&&W.data&&(Q.data=W.data),B[H]=Q,X++}s.attributes=B,s.attributesNum=X,s.index=I}function v(){const S=s.newAttributes;for(let D=0,z=S.length;D<z;D++)S[D]=0}function m(S){f(S,0)}function f(S,D){const z=s.newAttributes,I=s.enabledAttributes,B=s.attributeDivisors;z[S]=1,I[S]===0&&(a.enableVertexAttribArray(S),I[S]=1),B[S]!==D&&(a.vertexAttribDivisor(S,D),B[S]=D)}function x(){const S=s.newAttributes,D=s.enabledAttributes;for(let z=0,I=D.length;z<I;z++)D[z]!==S[z]&&(a.disableVertexAttribArray(z),D[z]=0)}function M(S,D,z,I,B,Y,X){X===!0?a.vertexAttribIPointer(S,D,z,B,Y):a.vertexAttribPointer(S,D,z,I,B,Y)}function _(S,D,z,I){v();const B=I.attributes,Y=z.getAttributes(),X=D.defaultAttributeValues;for(const J in Y){const H=Y[J];if(H.location>=0){let re=B[J];if(re===void 0&&(J==="instanceMatrix"&&S.instanceMatrix&&(re=S.instanceMatrix),J==="instanceColor"&&S.instanceColor&&(re=S.instanceColor)),re!==void 0){const W=re.normalized,Q=re.itemSize,de=e.get(re);if(de===void 0)continue;const ae=de.buffer,N=de.type,K=de.bytesPerElement,oe=N===a.INT||N===a.UNSIGNED_INT||re.gpuType===Dr;if(re.isInterleavedBufferAttribute){const ie=re.data,be=ie.stride,De=re.offset;if(ie.isInstancedInterleavedBuffer){for(let Oe=0;Oe<H.locationSize;Oe++)f(H.location+Oe,ie.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Oe=0;Oe<H.locationSize;Oe++)m(H.location+Oe);a.bindBuffer(a.ARRAY_BUFFER,ae);for(let Oe=0;Oe<H.locationSize;Oe++)M(H.location+Oe,Q/H.locationSize,N,W,be*K,(De+Q/H.locationSize*Oe)*K,oe)}else{if(re.isInstancedBufferAttribute){for(let ie=0;ie<H.locationSize;ie++)f(H.location+ie,re.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let ie=0;ie<H.locationSize;ie++)m(H.location+ie);a.bindBuffer(a.ARRAY_BUFFER,ae);for(let ie=0;ie<H.locationSize;ie++)M(H.location+ie,Q/H.locationSize,N,W,Q*K,Q/H.locationSize*ie*K,oe)}}else if(X!==void 0){const W=X[J];if(W!==void 0)switch(W.length){case 2:a.vertexAttrib2fv(H.location,W);break;case 3:a.vertexAttrib3fv(H.location,W);break;case 4:a.vertexAttrib4fv(H.location,W);break;default:a.vertexAttrib1fv(H.location,W)}}}}x()}function A(){P();for(const S in i){const D=i[S];for(const z in D){const I=D[z];for(const B in I)h(I[B].object),delete I[B];delete D[z]}delete i[S]}}function E(S){if(i[S.id]===void 0)return;const D=i[S.id];for(const z in D){const I=D[z];for(const B in I)h(I[B].object),delete I[B];delete D[z]}delete i[S.id]}function C(S){for(const D in i){const z=i[D];if(z[S.id]===void 0)continue;const I=z[S.id];for(const B in I)h(I[B].object),delete I[B];delete z[S.id]}}function P(){T(),r=!0,s!==n&&(s=n,c(s.object))}function T(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:P,resetDefaultState:T,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function Zf(a,e,t){let i;function n(c){i=c}function s(c,h){a.drawArrays(i,c,h),t.update(h,i,1)}function r(c,h,d){d!==0&&(a.drawArraysInstanced(i,c,h,d),t.update(h,i,d))}function o(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];t.update(p,i,1)}function l(c,h,d,u){if(d===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)r(c[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v]*u[v];t.update(g,i,1)}}this.setMode=n,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function $f(a,e,t,i){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");n=a.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(C){return!(C!==zt&&i.convert(C)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const P=C===In&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==ci&&i.convert(C)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==ri&&!P)}function l(C){if(C==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),g=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=a.getParameter(a.MAX_TEXTURE_SIZE),m=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),f=a.getParameter(a.MAX_VERTEX_ATTRIBS),x=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),M=a.getParameter(a.MAX_VARYING_VECTORS),_=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,E=a.getParameter(a.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:A,maxSamples:E}}function Jf(a){const e=this;let t=null,i=0,n=!1,s=!1;const r=new Gi,o=new Ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const p=d.length!==0||u||i!==0||n;return n=u,i=d.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){const g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,f=a.get(d);if(!n||g===null||g.length===0||s&&!m)s?h(null):c();else{const x=s?0:i,M=x*4;let _=f.clippingState||null;l.value=_,_=h(g,u,M,p);for(let A=0;A!==M;++A)_[A]=t[A];f.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,p,g){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const f=p+v*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<f)&&(m=new Float32Array(f));for(let M=0,_=p;M!==v;++M,_+=4)r.copy(d[M]).applyMatrix4(x,o),r.normal.toArray(m,_),m[_+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Qf(a){let e=new WeakMap;function t(r,o){return o===Za?r.mapping=wn:o===$a&&(r.mapping=En),r}function i(r){if(r&&r.isTexture){const o=r.mapping;if(o===Za||o===$a)if(e.has(r)){const l=e.get(r).texture;return t(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Jh(l.height);return c.fromEquirectangularTexture(a,r),e.set(r,c),r.addEventListener("dispose",n),t(c.texture,r.mapping)}else return null}}return r}function n(r){const o=r.target;o.removeEventListener("dispose",n);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const _n=4,No=[.125,.215,.35,.446,.526,.582],Xi=20,Da=new Wr,Oo=new ye;let La=null,Ia=0,Fa=0,ka=!1;const Hi=(1+Math.sqrt(5))/2,gn=1/Hi,zo=[new y(-Hi,gn,0),new y(Hi,gn,0),new y(-gn,0,Hi),new y(gn,0,Hi),new y(0,Hi,-gn),new y(0,Hi,gn),new y(-1,1,-1),new y(1,1,-1),new y(-1,1,1),new y(1,1,1)];class Vo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100){La=this._renderer.getRenderTarget(),Ia=this._renderer.getActiveCubeFace(),Fa=this._renderer.getActiveMipmapLevel(),ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,n,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ho(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(La,Ia,Fa),this._renderer.xr.enabled=ka,e.scissorTest=!1,Us(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===wn||e.mapping===En?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),La=this._renderer.getRenderTarget(),Ia=this._renderer.getActiveCubeFace(),Fa=this._renderer.getActiveMipmapLevel(),ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:kt,minFilter:kt,generateMipmaps:!1,type:In,format:zt,colorSpace:Rn,depthBuffer:!1},n=Go(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Go(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ep(s)),this._blurMaterial=tp(s,e,t)}return n}_compileMaterial(e){const t=new le(this._lodPlanes[0],e);this._renderer.compile(t,Da)}_sceneToCubeUV(e,t,i,n){const o=new Kt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Oo),h.toneMapping=Li,h.autoClear=!1;const p=new nt({name:"PMREM.Background",side:It,depthWrite:!1,depthTest:!1}),g=new le(new xt,p);let v=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,v=!0):(p.color.copy(Oo),v=!0);for(let f=0;f<6;f++){const x=f%3;x===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):x===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));const M=this._cubeSize;Us(n,x*M,f>2?M:0,M,M),h.setRenderTarget(n),v&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,n=e.mapping===wn||e.mapping===En;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wo()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ho());const s=n?this._cubemapMaterial:this._equirectMaterial,r=new le(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;Us(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(r,Da)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const n=this._lodPlanes.length;for(let s=1;s<n;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=zo[(n-s-1)%zo.length];this._blur(e,s-1,s,r,o)}t.autoClear=i}_blur(e,t,i,n,s){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,i,n,"latitudinal",s),this._halfBlur(r,e,i,i,n,"longitudinal",s)}_halfBlur(e,t,i,n,s,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new le(this._lodPlanes[n],c),u=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Xi-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):Xi;m>Xi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Xi}`);const f=[];let x=0;for(let C=0;C<Xi;++C){const P=C/v,T=Math.exp(-P*P/2);f.push(T),C===0?x+=T:C<m&&(x+=2*T)}for(let C=0;C<f.length;C++)f[C]=f[C]/x;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=r==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:M}=this;u.dTheta.value=g,u.mipInt.value=M-i;const _=this._sizeLods[n],A=3*_*(n>M-_n?n-M+_n:0),E=4*(this._cubeSize-_);Us(t,A,E,3*_,2*_),l.setRenderTarget(t),l.render(d,Da)}}function ep(a){const e=[],t=[],i=[];let n=a;const s=a-_n+1+No.length;for(let r=0;r<s;r++){const o=Math.pow(2,n);t.push(o);let l=1/o;r>a-_n?l=No[r-a+_n-1]:r===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,v=3,m=2,f=1,x=new Float32Array(v*g*p),M=new Float32Array(m*g*p),_=new Float32Array(f*g*p);for(let E=0;E<p;E++){const C=E%3*2/3-1,P=E>2?0:-1,T=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];x.set(T,v*g*E),M.set(u,m*g*E);const S=[E,E,E,E,E,E];_.set(S,f*g*E)}const A=new vt;A.setAttribute("position",new Ut(x,v)),A.setAttribute("uv",new Ut(M,m)),A.setAttribute("faceIndex",new Ut(_,f)),e.push(A),n>_n&&n--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Go(a,e,t){const i=new oi(a,e,t);return i.texture.mapping=ta,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Us(a,e,t,i,n){a.viewport.set(e,t,i,n),a.scissor.set(e,t,i,n)}function tp(a,e,t){const i=new Float32Array(Xi),n=new y(0,1,0);return new Je({name:"SphericalGaussianBlur",defines:{n:Xi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Xr(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Ho(){return new Je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xr(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Wo(){return new Je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Xr(){return`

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
	`}function ip(a){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Za||l===$a,h=l===wn||l===En;if(c||h){let d=e.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new Vo(a)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&n(p)?(t===null&&(t=new Vo(a)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function n(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:r}}function np(a){const e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=a.getExtension("WEBGL_depth_texture")||a.getExtension("MOZ_WEBGL_depth_texture")||a.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=a.getExtension("EXT_texture_filter_anisotropic")||a.getExtension("MOZ_EXT_texture_filter_anisotropic")||a.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=a.getExtension("WEBGL_compressed_texture_s3tc")||a.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=a.getExtension("WEBGL_compressed_texture_pvrtc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=a.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const n=t(i);return n===null&&xn("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function sp(a,e,t,i){const n={},s=new WeakMap;function r(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",r),delete n[u.id];const p=s.get(u);p&&(e.remove(p),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return n[u.id]===!0||(u.addEventListener("dispose",r),n[u.id]=!0,t.memory.geometries++),u}function l(d){const u=d.attributes;for(const p in u)e.update(u[p],a.ARRAY_BUFFER)}function c(d){const u=[],p=d.index,g=d.attributes.position;let v=0;if(p!==null){const x=p.array;v=p.version;for(let M=0,_=x.length;M<_;M+=3){const A=x[M+0],E=x[M+1],C=x[M+2];u.push(A,E,E,C,C,A)}}else if(g!==void 0){const x=g.array;v=g.version;for(let M=0,_=x.length/3-1;M<_;M+=3){const A=M+0,E=M+1,C=M+2;u.push(A,E,E,C,C,A)}}else return;const m=new(zl(u)?Yl:ql)(u,1);m.version=v;const f=s.get(d);f&&e.remove(f),s.set(d,m)}function h(d){const u=s.get(d);if(u){const p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return s.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function ap(a,e,t){let i;function n(u){i=u}let s,r;function o(u){s=u.type,r=u.bytesPerElement}function l(u,p){a.drawElements(i,p,s,u*r),t.update(p,i,1)}function c(u,p,g){g!==0&&(a.drawElementsInstanced(i,p,s,u*r,g),t.update(p,i,g))}function h(u,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,u,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,i,1)}function d(u,p,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)c(u[f]/r,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,u,0,v,0,g);let f=0;for(let x=0;x<g;x++)f+=p[x]*v[x];t.update(f,i,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function rp(a){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,o){switch(t.calls++,r){case a.TRIANGLES:t.triangles+=o*(s/3);break;case a.LINES:t.lines+=o*(s/2);break;case a.LINE_STRIP:t.lines+=o*(s-1);break;case a.LINE_LOOP:t.lines+=o*s;break;case a.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function op(a,e,t){const i=new WeakMap,n=new dt;function s(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(o);if(u===void 0||u.count!==d){let S=function(){P.dispose(),i.delete(o),o.removeEventListener("dispose",S)};var p=S;u!==void 0&&u.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let A=o.attributes.position.count*_,E=1;A>e.maxTextureSize&&(E=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const C=new Float32Array(A*E*4*d),P=new Gl(C,A,E,d);P.type=ri,P.needsUpdate=!0;const T=_*4;for(let D=0;D<d;D++){const z=f[D],I=x[D],B=M[D],Y=A*E*4*D;for(let X=0;X<z.count;X++){const J=X*T;g===!0&&(n.fromBufferAttribute(z,X),C[Y+J+0]=n.x,C[Y+J+1]=n.y,C[Y+J+2]=n.z,C[Y+J+3]=0),v===!0&&(n.fromBufferAttribute(I,X),C[Y+J+4]=n.x,C[Y+J+5]=n.y,C[Y+J+6]=n.z,C[Y+J+7]=0),m===!0&&(n.fromBufferAttribute(B,X),C[Y+J+8]=n.x,C[Y+J+9]=n.y,C[Y+J+10]=n.z,C[Y+J+11]=B.itemSize===4?n.w:1)}}u={count:d,texture:P,size:new Ae(A,E)},i.set(o,u),o.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(a,"morphTexture",r.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(a,"morphTargetBaseInfluence",v),l.getUniforms().setValue(a,"morphTargetInfluences",c)}l.getUniforms().setValue(a,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(a,"morphTargetsTextureSize",u.size)}return{update:s}}function lp(a,e,t,i){let n=new WeakMap;function s(l){const c=i.render.frame,h=l.geometry,d=e.get(l,h);if(n.get(d)!==c&&(e.update(d),n.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==c&&(t.update(l.instanceMatrix,a.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,a.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;n.get(u)!==c&&(u.update(),n.set(u,c))}return d}function r(){n=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:r}}const nc=new Rt,Xo=new ec(1,1),sc=new Gl,ac=new Uh,rc=new Zl,qo=[],Yo=[],Ko=new Float32Array(16),jo=new Float32Array(9),Zo=new Float32Array(4);function Un(a,e,t){const i=a[0];if(i<=0||i>0)return a;const n=e*t;let s=qo[n];if(s===void 0&&(s=new Float32Array(n),qo[n]=s),e!==0){i.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=t,a[r].toArray(s,o)}return s}function _t(a,e){if(a.length!==e.length)return!1;for(let t=0,i=a.length;t<i;t++)if(a[t]!==e[t])return!1;return!0}function Mt(a,e){for(let t=0,i=e.length;t<i;t++)a[t]=e[t]}function sa(a,e){let t=Yo[e];t===void 0&&(t=new Int32Array(e),Yo[e]=t);for(let i=0;i!==e;++i)t[i]=a.allocateTextureUnit();return t}function cp(a,e){const t=this.cache;t[0]!==e&&(a.uniform1f(this.addr,e),t[0]=e)}function hp(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;a.uniform2fv(this.addr,e),Mt(t,e)}}function up(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(a.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_t(t,e))return;a.uniform3fv(this.addr,e),Mt(t,e)}}function dp(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;a.uniform4fv(this.addr,e),Mt(t,e)}}function fp(a,e){const t=this.cache,i=e.elements;if(i===void 0){if(_t(t,e))return;a.uniformMatrix2fv(this.addr,!1,e),Mt(t,e)}else{if(_t(t,i))return;Zo.set(i),a.uniformMatrix2fv(this.addr,!1,Zo),Mt(t,i)}}function pp(a,e){const t=this.cache,i=e.elements;if(i===void 0){if(_t(t,e))return;a.uniformMatrix3fv(this.addr,!1,e),Mt(t,e)}else{if(_t(t,i))return;jo.set(i),a.uniformMatrix3fv(this.addr,!1,jo),Mt(t,i)}}function mp(a,e){const t=this.cache,i=e.elements;if(i===void 0){if(_t(t,e))return;a.uniformMatrix4fv(this.addr,!1,e),Mt(t,e)}else{if(_t(t,i))return;Ko.set(i),a.uniformMatrix4fv(this.addr,!1,Ko),Mt(t,i)}}function gp(a,e){const t=this.cache;t[0]!==e&&(a.uniform1i(this.addr,e),t[0]=e)}function vp(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;a.uniform2iv(this.addr,e),Mt(t,e)}}function xp(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;a.uniform3iv(this.addr,e),Mt(t,e)}}function _p(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;a.uniform4iv(this.addr,e),Mt(t,e)}}function Mp(a,e){const t=this.cache;t[0]!==e&&(a.uniform1ui(this.addr,e),t[0]=e)}function Sp(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;a.uniform2uiv(this.addr,e),Mt(t,e)}}function yp(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;a.uniform3uiv(this.addr,e),Mt(t,e)}}function bp(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;a.uniform4uiv(this.addr,e),Mt(t,e)}}function Tp(a,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n);let s;this.type===a.SAMPLER_2D_SHADOW?(Xo.compareFunction=Ol,s=Xo):s=nc,t.setTexture2D(e||s,n)}function wp(a,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||ac,n)}function Ep(a,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||rc,n)}function Ap(a,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||sc,n)}function Cp(a){switch(a){case 5126:return cp;case 35664:return hp;case 35665:return up;case 35666:return dp;case 35674:return fp;case 35675:return pp;case 35676:return mp;case 5124:case 35670:return gp;case 35667:case 35671:return vp;case 35668:case 35672:return xp;case 35669:case 35673:return _p;case 5125:return Mp;case 36294:return Sp;case 36295:return yp;case 36296:return bp;case 35678:case 36198:case 36298:case 36306:case 35682:return Tp;case 35679:case 36299:case 36307:return wp;case 35680:case 36300:case 36308:case 36293:return Ep;case 36289:case 36303:case 36311:case 36292:return Ap}}function Rp(a,e){a.uniform1fv(this.addr,e)}function Pp(a,e){const t=Un(e,this.size,2);a.uniform2fv(this.addr,t)}function Dp(a,e){const t=Un(e,this.size,3);a.uniform3fv(this.addr,t)}function Lp(a,e){const t=Un(e,this.size,4);a.uniform4fv(this.addr,t)}function Ip(a,e){const t=Un(e,this.size,4);a.uniformMatrix2fv(this.addr,!1,t)}function Fp(a,e){const t=Un(e,this.size,9);a.uniformMatrix3fv(this.addr,!1,t)}function kp(a,e){const t=Un(e,this.size,16);a.uniformMatrix4fv(this.addr,!1,t)}function Up(a,e){a.uniform1iv(this.addr,e)}function Bp(a,e){a.uniform2iv(this.addr,e)}function Np(a,e){a.uniform3iv(this.addr,e)}function Op(a,e){a.uniform4iv(this.addr,e)}function zp(a,e){a.uniform1uiv(this.addr,e)}function Vp(a,e){a.uniform2uiv(this.addr,e)}function Gp(a,e){a.uniform3uiv(this.addr,e)}function Hp(a,e){a.uniform4uiv(this.addr,e)}function Wp(a,e,t){const i=this.cache,n=e.length,s=sa(t,n);_t(i,s)||(a.uniform1iv(this.addr,s),Mt(i,s));for(let r=0;r!==n;++r)t.setTexture2D(e[r]||nc,s[r])}function Xp(a,e,t){const i=this.cache,n=e.length,s=sa(t,n);_t(i,s)||(a.uniform1iv(this.addr,s),Mt(i,s));for(let r=0;r!==n;++r)t.setTexture3D(e[r]||ac,s[r])}function qp(a,e,t){const i=this.cache,n=e.length,s=sa(t,n);_t(i,s)||(a.uniform1iv(this.addr,s),Mt(i,s));for(let r=0;r!==n;++r)t.setTextureCube(e[r]||rc,s[r])}function Yp(a,e,t){const i=this.cache,n=e.length,s=sa(t,n);_t(i,s)||(a.uniform1iv(this.addr,s),Mt(i,s));for(let r=0;r!==n;++r)t.setTexture2DArray(e[r]||sc,s[r])}function Kp(a){switch(a){case 5126:return Rp;case 35664:return Pp;case 35665:return Dp;case 35666:return Lp;case 35674:return Ip;case 35675:return Fp;case 35676:return kp;case 5124:case 35670:return Up;case 35667:case 35671:return Bp;case 35668:case 35672:return Np;case 35669:case 35673:return Op;case 5125:return zp;case 36294:return Vp;case 36295:return Gp;case 36296:return Hp;case 35678:case 36198:case 36298:case 36306:case 35682:return Wp;case 35679:case 36299:case 36307:return Xp;case 35680:case 36300:case 36308:case 36293:return qp;case 36289:case 36303:case 36311:case 36292:return Yp}}class jp{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Cp(t.type)}}class Zp{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Kp(t.type)}}class $p{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const n=this.seq;for(let s=0,r=n.length;s!==r;++s){const o=n[s];o.setValue(e,t[o.id],i)}}}const Ua=/(\w+)(\])?(\[|\.)?/g;function $o(a,e){a.seq.push(e),a.map[e.id]=e}function Jp(a,e,t){const i=a.name,n=i.length;for(Ua.lastIndex=0;;){const s=Ua.exec(i),r=Ua.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===n){$o(t,c===void 0?new jp(o,a,e):new Zp(o,a,e));break}else{let d=t.map[o];d===void 0&&(d=new $p(o),$o(t,d)),t=d}}}class qs{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const s=e.getActiveUniform(t,n),r=e.getUniformLocation(t,s.name);Jp(s,r,this)}}setValue(e,t,i,n){const s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){const n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,r=t.length;s!==r;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){const i=[];for(let n=0,s=e.length;n!==s;++n){const r=e[n];r.id in t&&i.push(r)}return i}}function Jo(a,e,t){const i=a.createShader(e);return a.shaderSource(i,t),a.compileShader(i),i}const Qp=37297;let em=0;function tm(a,e){const t=a.split(`
`),i=[],n=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=n;r<s;r++){const o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}const Qo=new Ue;function im(a){Ke._getMatrix(Qo,Ke.workingColorSpace,a);const e=`mat3( ${Qo.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(a)){case Ks:return[e,"LinearTransferOETF"];case tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",a),[e,"LinearTransferOETF"]}}function el(a,e,t){const i=a.getShaderParameter(e,a.COMPILE_STATUS),n=a.getShaderInfoLog(e).trim();if(i&&n==="")return"";const s=/ERROR: 0:(\d+)/.exec(n);if(s){const r=parseInt(s[1]);return t.toUpperCase()+`

`+n+`

`+tm(a.getShaderSource(e),r)}else return n}function nm(a,e){const t=im(e);return[`vec4 ${a}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function sm(a,e){let t;switch(e){case Yc:t="Linear";break;case Kc:t="Reinhard";break;case jc:t="Cineon";break;case Zc:t="ACESFilmic";break;case Jc:t="AgX";break;case Qc:t="Neutral";break;case $c:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+a+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Bs=new y;function am(){Ke.getLuminanceCoefficients(Bs);const a=Bs.x.toFixed(4),e=Bs.y.toFixed(4),t=Bs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rm(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($n).join(`
`)}function om(a){const e=[];for(const t in a){const i=a[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function lm(a,e){const t={},i=a.getProgramParameter(e,a.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const s=a.getActiveAttrib(e,n),r=s.name;let o=1;s.type===a.FLOAT_MAT2&&(o=2),s.type===a.FLOAT_MAT3&&(o=3),s.type===a.FLOAT_MAT4&&(o=4),t[r]={type:s.type,location:a.getAttribLocation(e,r),locationSize:o}}return t}function $n(a){return a!==""}function tl(a,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function il(a,e){return a.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const cm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Er(a){return a.replace(cm,um)}const hm=new Map;function um(a,e){let t=Ne[e];if(t===void 0){const i=hm.get(e);if(i!==void 0)t=Ne[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Er(t)}const dm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nl(a){return a.replace(dm,fm)}function fm(a,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function sl(a){let e=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return a.precision==="highp"?e+=`
#define HIGH_PRECISION`:a.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function pm(a){let e="SHADOWMAP_TYPE_BASIC";return a.shadowMapType===Pr?e="SHADOWMAP_TYPE_PCF":a.shadowMapType===El?e="SHADOWMAP_TYPE_PCF_SOFT":a.shadowMapType===vi&&(e="SHADOWMAP_TYPE_VSM"),e}function mm(a){let e="ENVMAP_TYPE_CUBE";if(a.envMap)switch(a.envMapMode){case wn:case En:e="ENVMAP_TYPE_CUBE";break;case ta:e="ENVMAP_TYPE_CUBE_UV";break}return e}function gm(a){let e="ENVMAP_MODE_REFLECTION";if(a.envMap)switch(a.envMapMode){case En:e="ENVMAP_MODE_REFRACTION";break}return e}function vm(a){let e="ENVMAP_BLENDING_NONE";if(a.envMap)switch(a.combine){case Al:e="ENVMAP_BLENDING_MULTIPLY";break;case Xc:e="ENVMAP_BLENDING_MIX";break;case qc:e="ENVMAP_BLENDING_ADD";break}return e}function xm(a){const e=a.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function _m(a,e,t,i){const n=a.getContext(),s=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=pm(t),c=mm(t),h=gm(t),d=vm(t),u=xm(t),p=rm(t),g=om(s),v=n.createProgram();let m,f,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($n).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($n).join(`
`),f.length>0&&(f+=`
`)):(m=[sl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($n).join(`
`),f=[sl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Li?"#define TONE_MAPPING":"",t.toneMapping!==Li?Ne.tonemapping_pars_fragment:"",t.toneMapping!==Li?sm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ne.colorspace_pars_fragment,nm("linearToOutputTexel",t.outputColorSpace),am(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($n).join(`
`)),r=Er(r),r=tl(r,t),r=il(r,t),o=Er(o),o=tl(o,t),o=il(o,t),r=nl(r),o=nl(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===lo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const M=x+m+r,_=x+f+o,A=Jo(n,n.VERTEX_SHADER,M),E=Jo(n,n.FRAGMENT_SHADER,_);n.attachShader(v,A),n.attachShader(v,E),t.index0AttributeName!==void 0?n.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function C(D){if(a.debug.checkShaderErrors){const z=n.getProgramInfoLog(v).trim(),I=n.getShaderInfoLog(A).trim(),B=n.getShaderInfoLog(E).trim();let Y=!0,X=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(Y=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(n,v,A,E);else{const J=el(n,A,"vertex"),H=el(n,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+z+`
`+J+`
`+H)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(I===""||B==="")&&(X=!1);X&&(D.diagnostics={runnable:Y,programLog:z,vertexShader:{log:I,prefix:m},fragmentShader:{log:B,prefix:f}})}n.deleteShader(A),n.deleteShader(E),P=new qs(n,v),T=lm(n,v)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=n.getProgramParameter(v,Qp)),S},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=em++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=E,this}let Mm=0;class Sm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),s=this._getShaderStage(i),r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new ym(e),t.set(e,i)),i}}class ym{constructor(e){this.id=Mm++,this.code=e,this.usedTimes=0}}function bm(a,e,t,i,n,s,r){const o=new Wl,l=new Sm,c=new Set,h=[],d=n.logarithmicDepthBuffer,u=n.vertexTextures;let p=n.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(T){return c.add(T),T===0?"uv":`uv${T}`}function m(T,S,D,z,I){const B=z.fog,Y=I.geometry,X=T.isMeshStandardMaterial?z.environment:null,J=(T.isMeshStandardMaterial?t:e).get(T.envMap||X),H=J&&J.mapping===ta?J.image.height:null,re=g[T.type];T.precision!==null&&(p=n.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));const W=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Q=W!==void 0?W.length:0;let de=0;Y.morphAttributes.position!==void 0&&(de=1),Y.morphAttributes.normal!==void 0&&(de=2),Y.morphAttributes.color!==void 0&&(de=3);let ae,N,K,oe;if(re){const Qe=si[re];ae=Qe.vertexShader,N=Qe.fragmentShader}else ae=T.vertexShader,N=T.fragmentShader,l.update(T),K=l.getVertexShaderID(T),oe=l.getFragmentShaderID(T);const ie=a.getRenderTarget(),be=a.state.buffers.depth.getReversed(),De=I.isInstancedMesh===!0,Oe=I.isBatchedMesh===!0,rt=!!T.map,Ve=!!T.matcap,pt=!!J,L=!!T.aoMap,Gt=!!T.lightMap,Ge=!!T.bumpMap,He=!!T.normalMap,Ee=!!T.displacementMap,ot=!!T.emissiveMap,we=!!T.metalnessMap,R=!!T.roughnessMap,b=T.anisotropy>0,O=T.clearcoat>0,Z=T.dispersion>0,ee=T.iridescence>0,j=T.sheen>0,Te=T.transmission>0,fe=b&&!!T.anisotropyMap,ve=O&&!!T.clearcoatMap,Xe=O&&!!T.clearcoatNormalMap,se=O&&!!T.clearcoatRoughnessMap,xe=ee&&!!T.iridescenceMap,Pe=ee&&!!T.iridescenceThicknessMap,Le=j&&!!T.sheenColorMap,_e=j&&!!T.sheenRoughnessMap,We=!!T.specularMap,Be=!!T.specularColorMap,it=!!T.specularIntensityMap,F=Te&&!!T.transmissionMap,he=Te&&!!T.thicknessMap,q=!!T.gradientMap,$=!!T.alphaMap,me=T.alphaTest>0,pe=!!T.alphaHash,ke=!!T.extensions;let ht=Li;T.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(ht=a.toneMapping);const Tt={shaderID:re,shaderType:T.type,shaderName:T.name,vertexShader:ae,fragmentShader:N,defines:T.defines,customVertexShaderID:K,customFragmentShaderID:oe,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:Oe,batchingColor:Oe&&I._colorsTexture!==null,instancing:De,instancingColor:De&&I.instanceColor!==null,instancingMorph:De&&I.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ie===null?a.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Rn,alphaToCoverage:!!T.alphaToCoverage,map:rt,matcap:Ve,envMap:pt,envMapMode:pt&&J.mapping,envMapCubeUVHeight:H,aoMap:L,lightMap:Gt,bumpMap:Ge,normalMap:He,displacementMap:u&&Ee,emissiveMap:ot,normalMapObjectSpace:He&&T.normalMapType===nh,normalMapTangentSpace:He&&T.normalMapType===Nl,metalnessMap:we,roughnessMap:R,anisotropy:b,anisotropyMap:fe,clearcoat:O,clearcoatMap:ve,clearcoatNormalMap:Xe,clearcoatRoughnessMap:se,dispersion:Z,iridescence:ee,iridescenceMap:xe,iridescenceThicknessMap:Pe,sheen:j,sheenColorMap:Le,sheenRoughnessMap:_e,specularMap:We,specularColorMap:Be,specularIntensityMap:it,transmission:Te,transmissionMap:F,thicknessMap:he,gradientMap:q,opaque:T.transparent===!1&&T.blending===_i&&T.alphaToCoverage===!1,alphaMap:$,alphaTest:me,alphaHash:pe,combine:T.combine,mapUv:rt&&v(T.map.channel),aoMapUv:L&&v(T.aoMap.channel),lightMapUv:Gt&&v(T.lightMap.channel),bumpMapUv:Ge&&v(T.bumpMap.channel),normalMapUv:He&&v(T.normalMap.channel),displacementMapUv:Ee&&v(T.displacementMap.channel),emissiveMapUv:ot&&v(T.emissiveMap.channel),metalnessMapUv:we&&v(T.metalnessMap.channel),roughnessMapUv:R&&v(T.roughnessMap.channel),anisotropyMapUv:fe&&v(T.anisotropyMap.channel),clearcoatMapUv:ve&&v(T.clearcoatMap.channel),clearcoatNormalMapUv:Xe&&v(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&v(T.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&v(T.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&v(T.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&v(T.sheenColorMap.channel),sheenRoughnessMapUv:_e&&v(T.sheenRoughnessMap.channel),specularMapUv:We&&v(T.specularMap.channel),specularColorMapUv:Be&&v(T.specularColorMap.channel),specularIntensityMapUv:it&&v(T.specularIntensityMap.channel),transmissionMapUv:F&&v(T.transmissionMap.channel),thicknessMapUv:he&&v(T.thicknessMap.channel),alphaMapUv:$&&v(T.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(He||b),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!Y.attributes.uv&&(rt||$),fog:!!B,useFog:T.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:be,skinning:I.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:de,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:T.dithering,shadowMapEnabled:a.shadowMap.enabled&&D.length>0,shadowMapType:a.shadowMap.type,toneMapping:ht,decodeVideoTexture:rt&&T.map.isVideoTexture===!0&&Ke.getTransfer(T.map.colorSpace)===tt,decodeVideoTextureEmissive:ot&&T.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(T.emissiveMap.colorSpace)===tt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===st,flipSided:T.side===It,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:ke&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&T.extensions.multiDraw===!0||Oe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Tt.vertexUv1s=c.has(1),Tt.vertexUv2s=c.has(2),Tt.vertexUv3s=c.has(3),c.clear(),Tt}function f(T){const S=[];if(T.shaderID?S.push(T.shaderID):(S.push(T.customVertexShaderID),S.push(T.customFragmentShaderID)),T.defines!==void 0)for(const D in T.defines)S.push(D),S.push(T.defines[D]);return T.isRawShaderMaterial===!1&&(x(S,T),M(S,T),S.push(a.outputColorSpace)),S.push(T.customProgramCacheKey),S.join()}function x(T,S){T.push(S.precision),T.push(S.outputColorSpace),T.push(S.envMapMode),T.push(S.envMapCubeUVHeight),T.push(S.mapUv),T.push(S.alphaMapUv),T.push(S.lightMapUv),T.push(S.aoMapUv),T.push(S.bumpMapUv),T.push(S.normalMapUv),T.push(S.displacementMapUv),T.push(S.emissiveMapUv),T.push(S.metalnessMapUv),T.push(S.roughnessMapUv),T.push(S.anisotropyMapUv),T.push(S.clearcoatMapUv),T.push(S.clearcoatNormalMapUv),T.push(S.clearcoatRoughnessMapUv),T.push(S.iridescenceMapUv),T.push(S.iridescenceThicknessMapUv),T.push(S.sheenColorMapUv),T.push(S.sheenRoughnessMapUv),T.push(S.specularMapUv),T.push(S.specularColorMapUv),T.push(S.specularIntensityMapUv),T.push(S.transmissionMapUv),T.push(S.thicknessMapUv),T.push(S.combine),T.push(S.fogExp2),T.push(S.sizeAttenuation),T.push(S.morphTargetsCount),T.push(S.morphAttributeCount),T.push(S.numDirLights),T.push(S.numPointLights),T.push(S.numSpotLights),T.push(S.numSpotLightMaps),T.push(S.numHemiLights),T.push(S.numRectAreaLights),T.push(S.numDirLightShadows),T.push(S.numPointLightShadows),T.push(S.numSpotLightShadows),T.push(S.numSpotLightShadowsWithMaps),T.push(S.numLightProbes),T.push(S.shadowMapType),T.push(S.toneMapping),T.push(S.numClippingPlanes),T.push(S.numClipIntersection),T.push(S.depthPacking)}function M(T,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),T.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),T.push(o.mask)}function _(T){const S=g[T.type];let D;if(S){const z=si[S];D=Kh.clone(z.uniforms)}else D=T.uniforms;return D}function A(T,S){let D;for(let z=0,I=h.length;z<I;z++){const B=h[z];if(B.cacheKey===S){D=B,++D.usedTimes;break}}return D===void 0&&(D=new _m(a,S,T,s),h.push(D)),D}function E(T){if(--T.usedTimes===0){const S=h.indexOf(T);h[S]=h[h.length-1],h.pop(),T.destroy()}}function C(T){l.remove(T)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:A,releaseProgram:E,releaseShaderCache:C,programs:h,dispose:P}}function Tm(){let a=new WeakMap;function e(r){return a.has(r)}function t(r){let o=a.get(r);return o===void 0&&(o={},a.set(r,o)),o}function i(r){a.delete(r)}function n(r,o,l){a.get(r)[o]=l}function s(){a=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:s}}function wm(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.material.id!==e.material.id?a.material.id-e.material.id:a.z!==e.z?a.z-e.z:a.id-e.id}function al(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.z!==e.z?e.z-a.z:a.id-e.id}function rl(){const a=[];let e=0;const t=[],i=[],n=[];function s(){e=0,t.length=0,i.length=0,n.length=0}function r(d,u,p,g,v,m){let f=a[e];return f===void 0?(f={id:d.id,object:d,geometry:u,material:p,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},a[e]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=v,f.group=m),e++,f}function o(d,u,p,g,v,m){const f=r(d,u,p,g,v,m);p.transmission>0?i.push(f):p.transparent===!0?n.push(f):t.push(f)}function l(d,u,p,g,v,m){const f=r(d,u,p,g,v,m);p.transmission>0?i.unshift(f):p.transparent===!0?n.unshift(f):t.unshift(f)}function c(d,u){t.length>1&&t.sort(d||wm),i.length>1&&i.sort(u||al),n.length>1&&n.sort(u||al)}function h(){for(let d=e,u=a.length;d<u;d++){const p=a[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:n,init:s,push:o,unshift:l,finish:h,sort:c}}function Em(){let a=new WeakMap;function e(i,n){const s=a.get(i);let r;return s===void 0?(r=new rl,a.set(i,[r])):n>=s.length?(r=new rl,s.push(r)):r=s[n],r}function t(){a=new WeakMap}return{get:e,dispose:t}}function Am(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new y,color:new ye};break;case"SpotLight":t={position:new y,direction:new y,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new y,color:new ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new y,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":t={color:new ye,position:new y,halfWidth:new y,halfHeight:new y};break}return a[e.id]=t,t}}}function Cm(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[e.id]=t,t}}}let Rm=0;function Pm(a,e){return(e.castShadow?2:0)-(a.castShadow?2:0)+(e.map?1:0)-(a.map?1:0)}function Dm(a){const e=new Am,t=Cm(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new y);const n=new y,s=new je,r=new je;function o(c){let h=0,d=0,u=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let p=0,g=0,v=0,m=0,f=0,x=0,M=0,_=0,A=0,E=0,C=0;c.sort(Pm);for(let T=0,S=c.length;T<S;T++){const D=c[T],z=D.color,I=D.intensity,B=D.distance,Y=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=z.r*I,d+=z.g*I,u+=z.b*I;else if(D.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(D.sh.coefficients[X],I);C++}else if(D.isDirectionalLight){const X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const J=D.shadow,H=t.get(D);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,i.directionalShadow[p]=H,i.directionalShadowMap[p]=Y,i.directionalShadowMatrix[p]=D.shadow.matrix,x++}i.directional[p]=X,p++}else if(D.isSpotLight){const X=e.get(D);X.position.setFromMatrixPosition(D.matrixWorld),X.color.copy(z).multiplyScalar(I),X.distance=B,X.coneCos=Math.cos(D.angle),X.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),X.decay=D.decay,i.spot[v]=X;const J=D.shadow;if(D.map&&(i.spotLightMap[A]=D.map,A++,J.updateMatrices(D),D.castShadow&&E++),i.spotLightMatrix[v]=J.matrix,D.castShadow){const H=t.get(D);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,i.spotShadow[v]=H,i.spotShadowMap[v]=Y,_++}v++}else if(D.isRectAreaLight){const X=e.get(D);X.color.copy(z).multiplyScalar(I),X.halfWidth.set(D.width*.5,0,0),X.halfHeight.set(0,D.height*.5,0),i.rectArea[m]=X,m++}else if(D.isPointLight){const X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),X.distance=D.distance,X.decay=D.decay,D.castShadow){const J=D.shadow,H=t.get(D);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,H.shadowCameraNear=J.camera.near,H.shadowCameraFar=J.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=Y,i.pointShadowMatrix[g]=D.shadow.matrix,M++}i.point[g]=X,g++}else if(D.isHemisphereLight){const X=e.get(D);X.skyColor.copy(D.color).multiplyScalar(I),X.groundColor.copy(D.groundColor).multiplyScalar(I),i.hemi[f]=X,f++}}m>0&&(a.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ce.LTC_FLOAT_1,i.rectAreaLTC2=ce.LTC_FLOAT_2):(i.rectAreaLTC1=ce.LTC_HALF_1,i.rectAreaLTC2=ce.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const P=i.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==m||P.hemiLength!==f||P.numDirectionalShadows!==x||P.numPointShadows!==M||P.numSpotShadows!==_||P.numSpotMaps!==A||P.numLightProbes!==C)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=_+A-E,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=C,P.directionalLength=p,P.pointLength=g,P.spotLength=v,P.rectAreaLength=m,P.hemiLength=f,P.numDirectionalShadows=x,P.numPointShadows=M,P.numSpotShadows=_,P.numSpotMaps=A,P.numLightProbes=C,i.version=Rm++)}function l(c,h){let d=0,u=0,p=0,g=0,v=0;const m=h.matrixWorldInverse;for(let f=0,x=c.length;f<x;f++){const M=c[f];if(M.isDirectionalLight){const _=i.directional[d];_.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),d++}else if(M.isSpotLight){const _=i.spot[p];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),p++}else if(M.isRectAreaLight){const _=i.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),r.identity(),s.copy(M.matrixWorld),s.premultiply(m),r.extractRotation(s),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){const _=i.point[u];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){const _=i.hemi[v];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function ol(a){const e=new Dm(a),t=[],i=[];function n(h){c.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function r(h){i.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:r}}function Lm(a){let e=new WeakMap;function t(n,s=0){const r=e.get(n);let o;return r===void 0?(o=new ol(a),e.set(n,[o])):s>=r.length?(o=new ol(a),r.push(o)):o=r[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Im=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fm=`uniform sampler2D shadow_pass;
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
}`;function km(a,e,t){let i=new Vr;const n=new Ae,s=new Ae,r=new dt,o=new su({depthPacking:ih}),l=new au,c={},h=t.maxTextureSize,d={[li]:It,[It]:li,[st]:st},u=new Je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:Im,fragmentShader:Fm}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const g=new vt;g.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new le(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pr;let f=this.type;this.render=function(E,C,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const T=a.getRenderTarget(),S=a.getActiveCubeFace(),D=a.getActiveMipmapLevel(),z=a.state;z.setBlending(Di),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const I=f!==vi&&this.type===vi,B=f===vi&&this.type!==vi;for(let Y=0,X=E.length;Y<X;Y++){const J=E[Y],H=J.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;n.copy(H.mapSize);const re=H.getFrameExtents();if(n.multiply(re),s.copy(H.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/re.x),n.x=s.x*re.x,H.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/re.y),n.y=s.y*re.y,H.mapSize.y=s.y)),H.map===null||I===!0||B===!0){const Q=this.type!==vi?{minFilter:Vt,magFilter:Vt}:{};H.map!==null&&H.map.dispose(),H.map=new oi(n.x,n.y,Q),H.map.texture.name=J.name+".shadowMap",H.camera.updateProjectionMatrix()}a.setRenderTarget(H.map),a.clear();const W=H.getViewportCount();for(let Q=0;Q<W;Q++){const de=H.getViewport(Q);r.set(s.x*de.x,s.y*de.y,s.x*de.z,s.y*de.w),z.viewport(r),H.updateMatrices(J,Q),i=H.getFrustum(),_(C,P,H.camera,J,this.type)}H.isPointLightShadow!==!0&&this.type===vi&&x(H,P),H.needsUpdate=!1}f=this.type,m.needsUpdate=!1,a.setRenderTarget(T,S,D)};function x(E,C){const P=e.update(v);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new oi(n.x,n.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,a.setRenderTarget(E.mapPass),a.clear(),a.renderBufferDirect(C,null,P,u,v,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,a.setRenderTarget(E.map),a.clear(),a.renderBufferDirect(C,null,P,p,v,null)}function M(E,C,P,T){let S=null;const D=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)S=D;else if(S=P.isPointLight===!0?l:o,a.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const z=S.uuid,I=C.uuid;let B=c[z];B===void 0&&(B={},c[z]=B);let Y=B[I];Y===void 0&&(Y=S.clone(),B[I]=Y,C.addEventListener("dispose",A)),S=Y}if(S.visible=C.visible,S.wireframe=C.wireframe,T===vi?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:d[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const z=a.properties.get(S);z.light=P}return S}function _(E,C,P,T,S){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===vi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);const I=e.update(E),B=E.material;if(Array.isArray(B)){const Y=I.groups;for(let X=0,J=Y.length;X<J;X++){const H=Y[X],re=B[H.materialIndex];if(re&&re.visible){const W=M(E,re,T,S);E.onBeforeShadow(a,E,C,P,I,W,H),a.renderBufferDirect(P,null,I,W,E,H),E.onAfterShadow(a,E,C,P,I,W,H)}}}else if(B.visible){const Y=M(E,B,T,S);E.onBeforeShadow(a,E,C,P,I,Y,null),a.renderBufferDirect(P,null,I,Y,E,null),E.onAfterShadow(a,E,C,P,I,Y,null)}}const z=E.children;for(let I=0,B=z.length;I<B;I++)_(z[I],C,P,T,S)}function A(E){E.target.removeEventListener("dispose",A);for(const P in c){const T=c[P],S=E.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}const Um={[Ha]:Wa,[Xa]:Ka,[qa]:ja,[Tn]:Ya,[Wa]:Ha,[Ka]:Xa,[ja]:qa,[Ya]:Tn};function Bm(a,e){function t(){let F=!1;const he=new dt;let q=null;const $=new dt(0,0,0,0);return{setMask:function(me){q!==me&&!F&&(a.colorMask(me,me,me,me),q=me)},setLocked:function(me){F=me},setClear:function(me,pe,ke,ht,Tt){Tt===!0&&(me*=ht,pe*=ht,ke*=ht),he.set(me,pe,ke,ht),$.equals(he)===!1&&(a.clearColor(me,pe,ke,ht),$.copy(he))},reset:function(){F=!1,q=null,$.set(-1,0,0,0)}}}function i(){let F=!1,he=!1,q=null,$=null,me=null;return{setReversed:function(pe){if(he!==pe){const ke=e.get("EXT_clip_control");he?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT);const ht=me;me=null,this.setClear(ht)}he=pe},getReversed:function(){return he},setTest:function(pe){pe?ie(a.DEPTH_TEST):be(a.DEPTH_TEST)},setMask:function(pe){q!==pe&&!F&&(a.depthMask(pe),q=pe)},setFunc:function(pe){if(he&&(pe=Um[pe]),$!==pe){switch(pe){case Ha:a.depthFunc(a.NEVER);break;case Wa:a.depthFunc(a.ALWAYS);break;case Xa:a.depthFunc(a.LESS);break;case Tn:a.depthFunc(a.LEQUAL);break;case qa:a.depthFunc(a.EQUAL);break;case Ya:a.depthFunc(a.GEQUAL);break;case Ka:a.depthFunc(a.GREATER);break;case ja:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}$=pe}},setLocked:function(pe){F=pe},setClear:function(pe){me!==pe&&(he&&(pe=1-pe),a.clearDepth(pe),me=pe)},reset:function(){F=!1,q=null,$=null,me=null,he=!1}}}function n(){let F=!1,he=null,q=null,$=null,me=null,pe=null,ke=null,ht=null,Tt=null;return{setTest:function(Qe){F||(Qe?ie(a.STENCIL_TEST):be(a.STENCIL_TEST))},setMask:function(Qe){he!==Qe&&!F&&(a.stencilMask(Qe),he=Qe)},setFunc:function(Qe,$t,hi){(q!==Qe||$!==$t||me!==hi)&&(a.stencilFunc(Qe,$t,hi),q=Qe,$=$t,me=hi)},setOp:function(Qe,$t,hi){(pe!==Qe||ke!==$t||ht!==hi)&&(a.stencilOp(Qe,$t,hi),pe=Qe,ke=$t,ht=hi)},setLocked:function(Qe){F=Qe},setClear:function(Qe){Tt!==Qe&&(a.clearStencil(Qe),Tt=Qe)},reset:function(){F=!1,he=null,q=null,$=null,me=null,pe=null,ke=null,ht=null,Tt=null}}}const s=new t,r=new i,o=new n,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,p=[],g=null,v=!1,m=null,f=null,x=null,M=null,_=null,A=null,E=null,C=new ye(0,0,0),P=0,T=!1,S=null,D=null,z=null,I=null,B=null;const Y=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,J=0;const H=a.getParameter(a.VERSION);H.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(H)[1]),X=J>=1):H.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),X=J>=2);let re=null,W={};const Q=a.getParameter(a.SCISSOR_BOX),de=a.getParameter(a.VIEWPORT),ae=new dt().fromArray(Q),N=new dt().fromArray(de);function K(F,he,q,$){const me=new Uint8Array(4),pe=a.createTexture();a.bindTexture(F,pe),a.texParameteri(F,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(F,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let ke=0;ke<q;ke++)F===a.TEXTURE_3D||F===a.TEXTURE_2D_ARRAY?a.texImage3D(he,0,a.RGBA,1,1,$,0,a.RGBA,a.UNSIGNED_BYTE,me):a.texImage2D(he+ke,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,me);return pe}const oe={};oe[a.TEXTURE_2D]=K(a.TEXTURE_2D,a.TEXTURE_2D,1),oe[a.TEXTURE_CUBE_MAP]=K(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[a.TEXTURE_2D_ARRAY]=K(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),oe[a.TEXTURE_3D]=K(a.TEXTURE_3D,a.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ie(a.DEPTH_TEST),r.setFunc(Tn),Ge(!1),He(so),ie(a.CULL_FACE),L(Di);function ie(F){h[F]!==!0&&(a.enable(F),h[F]=!0)}function be(F){h[F]!==!1&&(a.disable(F),h[F]=!1)}function De(F,he){return d[F]!==he?(a.bindFramebuffer(F,he),d[F]=he,F===a.DRAW_FRAMEBUFFER&&(d[a.FRAMEBUFFER]=he),F===a.FRAMEBUFFER&&(d[a.DRAW_FRAMEBUFFER]=he),!0):!1}function Oe(F,he){let q=p,$=!1;if(F){q=u.get(he),q===void 0&&(q=[],u.set(he,q));const me=F.textures;if(q.length!==me.length||q[0]!==a.COLOR_ATTACHMENT0){for(let pe=0,ke=me.length;pe<ke;pe++)q[pe]=a.COLOR_ATTACHMENT0+pe;q.length=me.length,$=!0}}else q[0]!==a.BACK&&(q[0]=a.BACK,$=!0);$&&a.drawBuffers(q)}function rt(F){return g!==F?(a.useProgram(F),g=F,!0):!1}const Ve={[Wi]:a.FUNC_ADD,[Cc]:a.FUNC_SUBTRACT,[Rc]:a.FUNC_REVERSE_SUBTRACT};Ve[Pc]=a.MIN,Ve[Dc]=a.MAX;const pt={[Lc]:a.ZERO,[Ic]:a.ONE,[Fc]:a.SRC_COLOR,[Va]:a.SRC_ALPHA,[zc]:a.SRC_ALPHA_SATURATE,[Nc]:a.DST_COLOR,[Uc]:a.DST_ALPHA,[kc]:a.ONE_MINUS_SRC_COLOR,[Ga]:a.ONE_MINUS_SRC_ALPHA,[Oc]:a.ONE_MINUS_DST_COLOR,[Bc]:a.ONE_MINUS_DST_ALPHA,[Vc]:a.CONSTANT_COLOR,[Gc]:a.ONE_MINUS_CONSTANT_COLOR,[Hc]:a.CONSTANT_ALPHA,[Wc]:a.ONE_MINUS_CONSTANT_ALPHA};function L(F,he,q,$,me,pe,ke,ht,Tt,Qe){if(F===Di){v===!0&&(be(a.BLEND),v=!1);return}if(v===!1&&(ie(a.BLEND),v=!0),F!==Ac){if(F!==m||Qe!==T){if((f!==Wi||_!==Wi)&&(a.blendEquation(a.FUNC_ADD),f=Wi,_=Wi),Qe)switch(F){case _i:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case ct:a.blendFunc(a.ONE,a.ONE);break;case ao:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case ro:a.blendFuncSeparate(a.ZERO,a.SRC_COLOR,a.ZERO,a.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case _i:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case ct:a.blendFunc(a.SRC_ALPHA,a.ONE);break;case ao:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case ro:a.blendFunc(a.ZERO,a.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}x=null,M=null,A=null,E=null,C.set(0,0,0),P=0,m=F,T=Qe}return}me=me||he,pe=pe||q,ke=ke||$,(he!==f||me!==_)&&(a.blendEquationSeparate(Ve[he],Ve[me]),f=he,_=me),(q!==x||$!==M||pe!==A||ke!==E)&&(a.blendFuncSeparate(pt[q],pt[$],pt[pe],pt[ke]),x=q,M=$,A=pe,E=ke),(ht.equals(C)===!1||Tt!==P)&&(a.blendColor(ht.r,ht.g,ht.b,Tt),C.copy(ht),P=Tt),m=F,T=!1}function Gt(F,he){F.side===st?be(a.CULL_FACE):ie(a.CULL_FACE);let q=F.side===It;he&&(q=!q),Ge(q),F.blending===_i&&F.transparent===!1?L(Di):L(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),r.setFunc(F.depthFunc),r.setTest(F.depthTest),r.setMask(F.depthWrite),s.setMask(F.colorWrite);const $=F.stencilWrite;o.setTest($),$&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ot(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ie(a.SAMPLE_ALPHA_TO_COVERAGE):be(a.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(F){S!==F&&(F?a.frontFace(a.CW):a.frontFace(a.CCW),S=F)}function He(F){F!==wc?(ie(a.CULL_FACE),F!==D&&(F===so?a.cullFace(a.BACK):F===Ec?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):be(a.CULL_FACE),D=F}function Ee(F){F!==z&&(X&&a.lineWidth(F),z=F)}function ot(F,he,q){F?(ie(a.POLYGON_OFFSET_FILL),(I!==he||B!==q)&&(a.polygonOffset(he,q),I=he,B=q)):be(a.POLYGON_OFFSET_FILL)}function we(F){F?ie(a.SCISSOR_TEST):be(a.SCISSOR_TEST)}function R(F){F===void 0&&(F=a.TEXTURE0+Y-1),re!==F&&(a.activeTexture(F),re=F)}function b(F,he,q){q===void 0&&(re===null?q=a.TEXTURE0+Y-1:q=re);let $=W[q];$===void 0&&($={type:void 0,texture:void 0},W[q]=$),($.type!==F||$.texture!==he)&&(re!==q&&(a.activeTexture(q),re=q),a.bindTexture(F,he||oe[F]),$.type=F,$.texture=he)}function O(){const F=W[re];F!==void 0&&F.type!==void 0&&(a.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Z(){try{a.compressedTexImage2D.apply(a,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ee(){try{a.compressedTexImage3D.apply(a,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{a.texSubImage2D.apply(a,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Te(){try{a.texSubImage3D.apply(a,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function fe(){try{a.compressedTexSubImage2D.apply(a,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ve(){try{a.compressedTexSubImage3D.apply(a,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Xe(){try{a.texStorage2D.apply(a,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function se(){try{a.texStorage3D.apply(a,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function xe(){try{a.texImage2D.apply(a,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Pe(){try{a.texImage3D.apply(a,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Le(F){ae.equals(F)===!1&&(a.scissor(F.x,F.y,F.z,F.w),ae.copy(F))}function _e(F){N.equals(F)===!1&&(a.viewport(F.x,F.y,F.z,F.w),N.copy(F))}function We(F,he){let q=c.get(he);q===void 0&&(q=new WeakMap,c.set(he,q));let $=q.get(F);$===void 0&&($=a.getUniformBlockIndex(he,F.name),q.set(F,$))}function Be(F,he){const $=c.get(he).get(F);l.get(he)!==$&&(a.uniformBlockBinding(he,$,F.__bindingPointIndex),l.set(he,$))}function it(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),r.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),h={},re=null,W={},d={},u=new WeakMap,p=[],g=null,v=!1,m=null,f=null,x=null,M=null,_=null,A=null,E=null,C=new ye(0,0,0),P=0,T=!1,S=null,D=null,z=null,I=null,B=null,ae.set(0,0,a.canvas.width,a.canvas.height),N.set(0,0,a.canvas.width,a.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:ie,disable:be,bindFramebuffer:De,drawBuffers:Oe,useProgram:rt,setBlending:L,setMaterial:Gt,setFlipSided:Ge,setCullFace:He,setLineWidth:Ee,setPolygonOffset:ot,setScissorTest:we,activeTexture:R,bindTexture:b,unbindTexture:O,compressedTexImage2D:Z,compressedTexImage3D:ee,texImage2D:xe,texImage3D:Pe,updateUBOMapping:We,uniformBlockBinding:Be,texStorage2D:Xe,texStorage3D:se,texSubImage2D:j,texSubImage3D:Te,compressedTexSubImage2D:fe,compressedTexSubImage3D:ve,scissor:Le,viewport:_e,reset:it}}function Nm(a,e,t,i,n,s,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ae,h=new WeakMap;let d;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return p?new OffscreenCanvas(R,b):Zs("canvas")}function v(R,b,O){let Z=1;const ee=we(R);if((ee.width>O||ee.height>O)&&(Z=O/Math.max(ee.width,ee.height)),Z<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const j=Math.floor(Z*ee.width),Te=Math.floor(Z*ee.height);d===void 0&&(d=g(j,Te));const fe=b?g(j,Te):d;return fe.width=j,fe.height=Te,fe.getContext("2d").drawImage(R,0,0,j,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+j+"x"+Te+")."),fe}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),R;return R}function m(R){return R.generateMipmaps}function f(R){a.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?a.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function M(R,b,O,Z,ee=!1){if(R!==null){if(a[R]!==void 0)return a[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let j=b;if(b===a.RED&&(O===a.FLOAT&&(j=a.R32F),O===a.HALF_FLOAT&&(j=a.R16F),O===a.UNSIGNED_BYTE&&(j=a.R8)),b===a.RED_INTEGER&&(O===a.UNSIGNED_BYTE&&(j=a.R8UI),O===a.UNSIGNED_SHORT&&(j=a.R16UI),O===a.UNSIGNED_INT&&(j=a.R32UI),O===a.BYTE&&(j=a.R8I),O===a.SHORT&&(j=a.R16I),O===a.INT&&(j=a.R32I)),b===a.RG&&(O===a.FLOAT&&(j=a.RG32F),O===a.HALF_FLOAT&&(j=a.RG16F),O===a.UNSIGNED_BYTE&&(j=a.RG8)),b===a.RG_INTEGER&&(O===a.UNSIGNED_BYTE&&(j=a.RG8UI),O===a.UNSIGNED_SHORT&&(j=a.RG16UI),O===a.UNSIGNED_INT&&(j=a.RG32UI),O===a.BYTE&&(j=a.RG8I),O===a.SHORT&&(j=a.RG16I),O===a.INT&&(j=a.RG32I)),b===a.RGB_INTEGER&&(O===a.UNSIGNED_BYTE&&(j=a.RGB8UI),O===a.UNSIGNED_SHORT&&(j=a.RGB16UI),O===a.UNSIGNED_INT&&(j=a.RGB32UI),O===a.BYTE&&(j=a.RGB8I),O===a.SHORT&&(j=a.RGB16I),O===a.INT&&(j=a.RGB32I)),b===a.RGBA_INTEGER&&(O===a.UNSIGNED_BYTE&&(j=a.RGBA8UI),O===a.UNSIGNED_SHORT&&(j=a.RGBA16UI),O===a.UNSIGNED_INT&&(j=a.RGBA32UI),O===a.BYTE&&(j=a.RGBA8I),O===a.SHORT&&(j=a.RGBA16I),O===a.INT&&(j=a.RGBA32I)),b===a.RGB&&O===a.UNSIGNED_INT_5_9_9_9_REV&&(j=a.RGB9_E5),b===a.RGBA){const Te=ee?Ks:Ke.getTransfer(Z);O===a.FLOAT&&(j=a.RGBA32F),O===a.HALF_FLOAT&&(j=a.RGBA16F),O===a.UNSIGNED_BYTE&&(j=Te===tt?a.SRGB8_ALPHA8:a.RGBA8),O===a.UNSIGNED_SHORT_4_4_4_4&&(j=a.RGBA4),O===a.UNSIGNED_SHORT_5_5_5_1&&(j=a.RGB5_A1)}return(j===a.R16F||j===a.R32F||j===a.RG16F||j===a.RG32F||j===a.RGBA16F||j===a.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function _(R,b){let O;return R?b===null||b===Ki||b===An?O=a.DEPTH24_STENCIL8:b===ri?O=a.DEPTH32F_STENCIL8:b===ns&&(O=a.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ki||b===An?O=a.DEPTH_COMPONENT24:b===ri?O=a.DEPTH_COMPONENT32F:b===ns&&(O=a.DEPTH_COMPONENT16),O}function A(R,b){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Vt&&R.minFilter!==kt?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function E(R){const b=R.target;b.removeEventListener("dispose",E),P(b),b.isVideoTexture&&h.delete(b)}function C(R){const b=R.target;b.removeEventListener("dispose",C),S(b)}function P(R){const b=i.get(R);if(b.__webglInit===void 0)return;const O=R.source,Z=u.get(O);if(Z){const ee=Z[b.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&T(R),Object.keys(Z).length===0&&u.delete(O)}i.remove(R)}function T(R){const b=i.get(R);a.deleteTexture(b.__webglTexture);const O=R.source,Z=u.get(O);delete Z[b.__cacheKey],r.memory.textures--}function S(R){const b=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(b.__webglFramebuffer[Z]))for(let ee=0;ee<b.__webglFramebuffer[Z].length;ee++)a.deleteFramebuffer(b.__webglFramebuffer[Z][ee]);else a.deleteFramebuffer(b.__webglFramebuffer[Z]);b.__webglDepthbuffer&&a.deleteRenderbuffer(b.__webglDepthbuffer[Z])}else{if(Array.isArray(b.__webglFramebuffer))for(let Z=0;Z<b.__webglFramebuffer.length;Z++)a.deleteFramebuffer(b.__webglFramebuffer[Z]);else a.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&a.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&a.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Z=0;Z<b.__webglColorRenderbuffer.length;Z++)b.__webglColorRenderbuffer[Z]&&a.deleteRenderbuffer(b.__webglColorRenderbuffer[Z]);b.__webglDepthRenderbuffer&&a.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const O=R.textures;for(let Z=0,ee=O.length;Z<ee;Z++){const j=i.get(O[Z]);j.__webglTexture&&(a.deleteTexture(j.__webglTexture),r.memory.textures--),i.remove(O[Z])}i.remove(R)}let D=0;function z(){D=0}function I(){const R=D;return R>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+n.maxTextures),D+=1,R}function B(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function Y(R,b){const O=i.get(R);if(R.isVideoTexture&&Ee(R),R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){const Z=R.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(O,R,b);return}}t.bindTexture(a.TEXTURE_2D,O.__webglTexture,a.TEXTURE0+b)}function X(R,b){const O=i.get(R);if(R.version>0&&O.__version!==R.version){N(O,R,b);return}t.bindTexture(a.TEXTURE_2D_ARRAY,O.__webglTexture,a.TEXTURE0+b)}function J(R,b){const O=i.get(R);if(R.version>0&&O.__version!==R.version){N(O,R,b);return}t.bindTexture(a.TEXTURE_3D,O.__webglTexture,a.TEXTURE0+b)}function H(R,b){const O=i.get(R);if(R.version>0&&O.__version!==R.version){K(O,R,b);return}t.bindTexture(a.TEXTURE_CUBE_MAP,O.__webglTexture,a.TEXTURE0+b)}const re={[is]:a.REPEAT,[qi]:a.CLAMP_TO_EDGE,[Ja]:a.MIRRORED_REPEAT},W={[Vt]:a.NEAREST,[eh]:a.NEAREST_MIPMAP_NEAREST,[hs]:a.NEAREST_MIPMAP_LINEAR,[kt]:a.LINEAR,[oa]:a.LINEAR_MIPMAP_NEAREST,[Yi]:a.LINEAR_MIPMAP_LINEAR},Q={[sh]:a.NEVER,[hh]:a.ALWAYS,[ah]:a.LESS,[Ol]:a.LEQUAL,[rh]:a.EQUAL,[ch]:a.GEQUAL,[oh]:a.GREATER,[lh]:a.NOTEQUAL};function de(R,b){if(b.type===ri&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===kt||b.magFilter===oa||b.magFilter===hs||b.magFilter===Yi||b.minFilter===kt||b.minFilter===oa||b.minFilter===hs||b.minFilter===Yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(R,a.TEXTURE_WRAP_S,re[b.wrapS]),a.texParameteri(R,a.TEXTURE_WRAP_T,re[b.wrapT]),(R===a.TEXTURE_3D||R===a.TEXTURE_2D_ARRAY)&&a.texParameteri(R,a.TEXTURE_WRAP_R,re[b.wrapR]),a.texParameteri(R,a.TEXTURE_MAG_FILTER,W[b.magFilter]),a.texParameteri(R,a.TEXTURE_MIN_FILTER,W[b.minFilter]),b.compareFunction&&(a.texParameteri(R,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(R,a.TEXTURE_COMPARE_FUNC,Q[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Vt||b.minFilter!==hs&&b.minFilter!==Yi||b.type===ri&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");a.texParameterf(R,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,n.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function ae(R,b){let O=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",E));const Z=b.source;let ee=u.get(Z);ee===void 0&&(ee={},u.set(Z,ee));const j=B(b);if(j!==R.__cacheKey){ee[j]===void 0&&(ee[j]={texture:a.createTexture(),usedTimes:0},r.memory.textures++,O=!0),ee[j].usedTimes++;const Te=ee[R.__cacheKey];Te!==void 0&&(ee[R.__cacheKey].usedTimes--,Te.usedTimes===0&&T(b)),R.__cacheKey=j,R.__webglTexture=ee[j].texture}return O}function N(R,b,O){let Z=a.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Z=a.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Z=a.TEXTURE_3D);const ee=ae(R,b),j=b.source;t.bindTexture(Z,R.__webglTexture,a.TEXTURE0+O);const Te=i.get(j);if(j.version!==Te.__version||ee===!0){t.activeTexture(a.TEXTURE0+O);const fe=Ke.getPrimaries(Ke.workingColorSpace),ve=b.colorSpace===Ri?null:Ke.getPrimaries(b.colorSpace),Xe=b.colorSpace===Ri||fe===ve?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,b.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,b.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe);let se=v(b.image,!1,n.maxTextureSize);se=ot(b,se);const xe=s.convert(b.format,b.colorSpace),Pe=s.convert(b.type);let Le=M(b.internalFormat,xe,Pe,b.colorSpace,b.isVideoTexture);de(Z,b);let _e;const We=b.mipmaps,Be=b.isVideoTexture!==!0,it=Te.__version===void 0||ee===!0,F=j.dataReady,he=A(b,se);if(b.isDepthTexture)Le=_(b.format===Cn,b.type),it&&(Be?t.texStorage2D(a.TEXTURE_2D,1,Le,se.width,se.height):t.texImage2D(a.TEXTURE_2D,0,Le,se.width,se.height,0,xe,Pe,null));else if(b.isDataTexture)if(We.length>0){Be&&it&&t.texStorage2D(a.TEXTURE_2D,he,Le,We[0].width,We[0].height);for(let q=0,$=We.length;q<$;q++)_e=We[q],Be?F&&t.texSubImage2D(a.TEXTURE_2D,q,0,0,_e.width,_e.height,xe,Pe,_e.data):t.texImage2D(a.TEXTURE_2D,q,Le,_e.width,_e.height,0,xe,Pe,_e.data);b.generateMipmaps=!1}else Be?(it&&t.texStorage2D(a.TEXTURE_2D,he,Le,se.width,se.height),F&&t.texSubImage2D(a.TEXTURE_2D,0,0,0,se.width,se.height,xe,Pe,se.data)):t.texImage2D(a.TEXTURE_2D,0,Le,se.width,se.height,0,xe,Pe,se.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Be&&it&&t.texStorage3D(a.TEXTURE_2D_ARRAY,he,Le,We[0].width,We[0].height,se.depth);for(let q=0,$=We.length;q<$;q++)if(_e=We[q],b.format!==zt)if(xe!==null)if(Be){if(F)if(b.layerUpdates.size>0){const me=Bo(_e.width,_e.height,b.format,b.type);for(const pe of b.layerUpdates){const ke=_e.data.subarray(pe*me/_e.data.BYTES_PER_ELEMENT,(pe+1)*me/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,q,0,0,pe,_e.width,_e.height,1,xe,ke)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,q,0,0,0,_e.width,_e.height,se.depth,xe,_e.data)}else t.compressedTexImage3D(a.TEXTURE_2D_ARRAY,q,Le,_e.width,_e.height,se.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Be?F&&t.texSubImage3D(a.TEXTURE_2D_ARRAY,q,0,0,0,_e.width,_e.height,se.depth,xe,Pe,_e.data):t.texImage3D(a.TEXTURE_2D_ARRAY,q,Le,_e.width,_e.height,se.depth,0,xe,Pe,_e.data)}else{Be&&it&&t.texStorage2D(a.TEXTURE_2D,he,Le,We[0].width,We[0].height);for(let q=0,$=We.length;q<$;q++)_e=We[q],b.format!==zt?xe!==null?Be?F&&t.compressedTexSubImage2D(a.TEXTURE_2D,q,0,0,_e.width,_e.height,xe,_e.data):t.compressedTexImage2D(a.TEXTURE_2D,q,Le,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?F&&t.texSubImage2D(a.TEXTURE_2D,q,0,0,_e.width,_e.height,xe,Pe,_e.data):t.texImage2D(a.TEXTURE_2D,q,Le,_e.width,_e.height,0,xe,Pe,_e.data)}else if(b.isDataArrayTexture)if(Be){if(it&&t.texStorage3D(a.TEXTURE_2D_ARRAY,he,Le,se.width,se.height,se.depth),F)if(b.layerUpdates.size>0){const q=Bo(se.width,se.height,b.format,b.type);for(const $ of b.layerUpdates){const me=se.data.subarray($*q/se.data.BYTES_PER_ELEMENT,($+1)*q/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,$,se.width,se.height,1,xe,Pe,me)}b.clearLayerUpdates()}else t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,xe,Pe,se.data)}else t.texImage3D(a.TEXTURE_2D_ARRAY,0,Le,se.width,se.height,se.depth,0,xe,Pe,se.data);else if(b.isData3DTexture)Be?(it&&t.texStorage3D(a.TEXTURE_3D,he,Le,se.width,se.height,se.depth),F&&t.texSubImage3D(a.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,xe,Pe,se.data)):t.texImage3D(a.TEXTURE_3D,0,Le,se.width,se.height,se.depth,0,xe,Pe,se.data);else if(b.isFramebufferTexture){if(it)if(Be)t.texStorage2D(a.TEXTURE_2D,he,Le,se.width,se.height);else{let q=se.width,$=se.height;for(let me=0;me<he;me++)t.texImage2D(a.TEXTURE_2D,me,Le,q,$,0,xe,Pe,null),q>>=1,$>>=1}}else if(We.length>0){if(Be&&it){const q=we(We[0]);t.texStorage2D(a.TEXTURE_2D,he,Le,q.width,q.height)}for(let q=0,$=We.length;q<$;q++)_e=We[q],Be?F&&t.texSubImage2D(a.TEXTURE_2D,q,0,0,xe,Pe,_e):t.texImage2D(a.TEXTURE_2D,q,Le,xe,Pe,_e);b.generateMipmaps=!1}else if(Be){if(it){const q=we(se);t.texStorage2D(a.TEXTURE_2D,he,Le,q.width,q.height)}F&&t.texSubImage2D(a.TEXTURE_2D,0,0,0,xe,Pe,se)}else t.texImage2D(a.TEXTURE_2D,0,Le,xe,Pe,se);m(b)&&f(Z),Te.__version=j.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function K(R,b,O){if(b.image.length!==6)return;const Z=ae(R,b),ee=b.source;t.bindTexture(a.TEXTURE_CUBE_MAP,R.__webglTexture,a.TEXTURE0+O);const j=i.get(ee);if(ee.version!==j.__version||Z===!0){t.activeTexture(a.TEXTURE0+O);const Te=Ke.getPrimaries(Ke.workingColorSpace),fe=b.colorSpace===Ri?null:Ke.getPrimaries(b.colorSpace),ve=b.colorSpace===Ri||Te===fe?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,b.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,b.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);const Xe=b.isCompressedTexture||b.image[0].isCompressedTexture,se=b.image[0]&&b.image[0].isDataTexture,xe=[];for(let $=0;$<6;$++)!Xe&&!se?xe[$]=v(b.image[$],!0,n.maxCubemapSize):xe[$]=se?b.image[$].image:b.image[$],xe[$]=ot(b,xe[$]);const Pe=xe[0],Le=s.convert(b.format,b.colorSpace),_e=s.convert(b.type),We=M(b.internalFormat,Le,_e,b.colorSpace),Be=b.isVideoTexture!==!0,it=j.__version===void 0||Z===!0,F=ee.dataReady;let he=A(b,Pe);de(a.TEXTURE_CUBE_MAP,b);let q;if(Xe){Be&&it&&t.texStorage2D(a.TEXTURE_CUBE_MAP,he,We,Pe.width,Pe.height);for(let $=0;$<6;$++){q=xe[$].mipmaps;for(let me=0;me<q.length;me++){const pe=q[me];b.format!==zt?Le!==null?Be?F&&t.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+$,me,0,0,pe.width,pe.height,Le,pe.data):t.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+$,me,We,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?F&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+$,me,0,0,pe.width,pe.height,Le,_e,pe.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+$,me,We,pe.width,pe.height,0,Le,_e,pe.data)}}}else{if(q=b.mipmaps,Be&&it){q.length>0&&he++;const $=we(xe[0]);t.texStorage2D(a.TEXTURE_CUBE_MAP,he,We,$.width,$.height)}for(let $=0;$<6;$++)if(se){Be?F&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,xe[$].width,xe[$].height,Le,_e,xe[$].data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,We,xe[$].width,xe[$].height,0,Le,_e,xe[$].data);for(let me=0;me<q.length;me++){const ke=q[me].image[$].image;Be?F&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+$,me+1,0,0,ke.width,ke.height,Le,_e,ke.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+$,me+1,We,ke.width,ke.height,0,Le,_e,ke.data)}}else{Be?F&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Le,_e,xe[$]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,We,Le,_e,xe[$]);for(let me=0;me<q.length;me++){const pe=q[me];Be?F&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+$,me+1,0,0,Le,_e,pe.image[$]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+$,me+1,We,Le,_e,pe.image[$])}}}m(b)&&f(a.TEXTURE_CUBE_MAP),j.__version=ee.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function oe(R,b,O,Z,ee,j){const Te=s.convert(O.format,O.colorSpace),fe=s.convert(O.type),ve=M(O.internalFormat,Te,fe,O.colorSpace),Xe=i.get(b),se=i.get(O);if(se.__renderTarget=b,!Xe.__hasExternalTextures){const xe=Math.max(1,b.width>>j),Pe=Math.max(1,b.height>>j);ee===a.TEXTURE_3D||ee===a.TEXTURE_2D_ARRAY?t.texImage3D(ee,j,ve,xe,Pe,b.depth,0,Te,fe,null):t.texImage2D(ee,j,ve,xe,Pe,0,Te,fe,null)}t.bindFramebuffer(a.FRAMEBUFFER,R),He(b)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,Z,ee,se.__webglTexture,0,Ge(b)):(ee===a.TEXTURE_2D||ee>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,Z,ee,se.__webglTexture,j),t.bindFramebuffer(a.FRAMEBUFFER,null)}function ie(R,b,O){if(a.bindRenderbuffer(a.RENDERBUFFER,R),b.depthBuffer){const Z=b.depthTexture,ee=Z&&Z.isDepthTexture?Z.type:null,j=_(b.stencilBuffer,ee),Te=b.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,fe=Ge(b);He(b)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,fe,j,b.width,b.height):O?a.renderbufferStorageMultisample(a.RENDERBUFFER,fe,j,b.width,b.height):a.renderbufferStorage(a.RENDERBUFFER,j,b.width,b.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,Te,a.RENDERBUFFER,R)}else{const Z=b.textures;for(let ee=0;ee<Z.length;ee++){const j=Z[ee],Te=s.convert(j.format,j.colorSpace),fe=s.convert(j.type),ve=M(j.internalFormat,Te,fe,j.colorSpace),Xe=Ge(b);O&&He(b)===!1?a.renderbufferStorageMultisample(a.RENDERBUFFER,Xe,ve,b.width,b.height):He(b)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Xe,ve,b.width,b.height):a.renderbufferStorage(a.RENDERBUFFER,ve,b.width,b.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function be(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(a.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=i.get(b.depthTexture);Z.__renderTarget=b,(!Z.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Y(b.depthTexture,0);const ee=Z.__webglTexture,j=Ge(b);if(b.depthTexture.format===Mn)He(b)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,ee,0,j):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,ee,0);else if(b.depthTexture.format===Cn)He(b)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,ee,0,j):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function De(R){const b=i.get(R),O=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const Z=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Z){const ee=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Z.removeEventListener("dispose",ee)};Z.addEventListener("dispose",ee),b.__depthDisposeCallback=ee}b.__boundDepthTexture=Z}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");be(b.__webglFramebuffer,R)}else if(O){b.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(a.FRAMEBUFFER,b.__webglFramebuffer[Z]),b.__webglDepthbuffer[Z]===void 0)b.__webglDepthbuffer[Z]=a.createRenderbuffer(),ie(b.__webglDepthbuffer[Z],R,!1);else{const ee=R.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer[Z];a.bindRenderbuffer(a.RENDERBUFFER,j),a.framebufferRenderbuffer(a.FRAMEBUFFER,ee,a.RENDERBUFFER,j)}}else if(t.bindFramebuffer(a.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=a.createRenderbuffer(),ie(b.__webglDepthbuffer,R,!1);else{const Z=R.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,ee=b.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,ee),a.framebufferRenderbuffer(a.FRAMEBUFFER,Z,a.RENDERBUFFER,ee)}t.bindFramebuffer(a.FRAMEBUFFER,null)}function Oe(R,b,O){const Z=i.get(R);b!==void 0&&oe(Z.__webglFramebuffer,R,R.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),O!==void 0&&De(R)}function rt(R){const b=R.texture,O=i.get(R),Z=i.get(b);R.addEventListener("dispose",C);const ee=R.textures,j=R.isWebGLCubeRenderTarget===!0,Te=ee.length>1;if(Te||(Z.__webglTexture===void 0&&(Z.__webglTexture=a.createTexture()),Z.__version=b.version,r.memory.textures++),j){O.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer[fe]=[];for(let ve=0;ve<b.mipmaps.length;ve++)O.__webglFramebuffer[fe][ve]=a.createFramebuffer()}else O.__webglFramebuffer[fe]=a.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer=[];for(let fe=0;fe<b.mipmaps.length;fe++)O.__webglFramebuffer[fe]=a.createFramebuffer()}else O.__webglFramebuffer=a.createFramebuffer();if(Te)for(let fe=0,ve=ee.length;fe<ve;fe++){const Xe=i.get(ee[fe]);Xe.__webglTexture===void 0&&(Xe.__webglTexture=a.createTexture(),r.memory.textures++)}if(R.samples>0&&He(R)===!1){O.__webglMultisampledFramebuffer=a.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(a.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let fe=0;fe<ee.length;fe++){const ve=ee[fe];O.__webglColorRenderbuffer[fe]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,O.__webglColorRenderbuffer[fe]);const Xe=s.convert(ve.format,ve.colorSpace),se=s.convert(ve.type),xe=M(ve.internalFormat,Xe,se,ve.colorSpace,R.isXRRenderTarget===!0),Pe=Ge(R);a.renderbufferStorageMultisample(a.RENDERBUFFER,Pe,xe,R.width,R.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+fe,a.RENDERBUFFER,O.__webglColorRenderbuffer[fe])}a.bindRenderbuffer(a.RENDERBUFFER,null),R.depthBuffer&&(O.__webglDepthRenderbuffer=a.createRenderbuffer(),ie(O.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(a.FRAMEBUFFER,null)}}if(j){t.bindTexture(a.TEXTURE_CUBE_MAP,Z.__webglTexture),de(a.TEXTURE_CUBE_MAP,b);for(let fe=0;fe<6;fe++)if(b.mipmaps&&b.mipmaps.length>0)for(let ve=0;ve<b.mipmaps.length;ve++)oe(O.__webglFramebuffer[fe][ve],R,b,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ve);else oe(O.__webglFramebuffer[fe],R,b,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);m(b)&&f(a.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let fe=0,ve=ee.length;fe<ve;fe++){const Xe=ee[fe],se=i.get(Xe);t.bindTexture(a.TEXTURE_2D,se.__webglTexture),de(a.TEXTURE_2D,Xe),oe(O.__webglFramebuffer,R,Xe,a.COLOR_ATTACHMENT0+fe,a.TEXTURE_2D,0),m(Xe)&&f(a.TEXTURE_2D)}t.unbindTexture()}else{let fe=a.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(fe=R.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),t.bindTexture(fe,Z.__webglTexture),de(fe,b),b.mipmaps&&b.mipmaps.length>0)for(let ve=0;ve<b.mipmaps.length;ve++)oe(O.__webglFramebuffer[ve],R,b,a.COLOR_ATTACHMENT0,fe,ve);else oe(O.__webglFramebuffer,R,b,a.COLOR_ATTACHMENT0,fe,0);m(b)&&f(fe),t.unbindTexture()}R.depthBuffer&&De(R)}function Ve(R){const b=R.textures;for(let O=0,Z=b.length;O<Z;O++){const ee=b[O];if(m(ee)){const j=x(R),Te=i.get(ee).__webglTexture;t.bindTexture(j,Te),f(j),t.unbindTexture()}}}const pt=[],L=[];function Gt(R){if(R.samples>0){if(He(R)===!1){const b=R.textures,O=R.width,Z=R.height;let ee=a.COLOR_BUFFER_BIT;const j=R.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Te=i.get(R),fe=b.length>1;if(fe)for(let ve=0;ve<b.length;ve++)t.bindFramebuffer(a.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+ve,a.RENDERBUFFER,null),t.bindFramebuffer(a.FRAMEBUFFER,Te.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+ve,a.TEXTURE_2D,null,0);t.bindFramebuffer(a.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.bindFramebuffer(a.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let ve=0;ve<b.length;ve++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ee|=a.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ee|=a.STENCIL_BUFFER_BIT)),fe){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,Te.__webglColorRenderbuffer[ve]);const Xe=i.get(b[ve]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,Xe,0)}a.blitFramebuffer(0,0,O,Z,0,0,O,Z,ee,a.NEAREST),l===!0&&(pt.length=0,L.length=0,pt.push(a.COLOR_ATTACHMENT0+ve),R.depthBuffer&&R.resolveDepthBuffer===!1&&(pt.push(j),L.push(j),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,L)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,pt))}if(t.bindFramebuffer(a.READ_FRAMEBUFFER,null),t.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),fe)for(let ve=0;ve<b.length;ve++){t.bindFramebuffer(a.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+ve,a.RENDERBUFFER,Te.__webglColorRenderbuffer[ve]);const Xe=i.get(b[ve]).__webglTexture;t.bindFramebuffer(a.FRAMEBUFFER,Te.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+ve,a.TEXTURE_2D,Xe,0)}t.bindFramebuffer(a.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const b=R.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[b])}}}function Ge(R){return Math.min(n.maxSamples,R.samples)}function He(R){const b=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ee(R){const b=r.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function ot(R,b){const O=R.colorSpace,Z=R.format,ee=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||O!==Rn&&O!==Ri&&(Ke.getTransfer(O)===tt?(Z!==zt||ee!==ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),b}function we(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=z,this.setTexture2D=Y,this.setTexture2DArray=X,this.setTexture3D=J,this.setTextureCube=H,this.rebindTextures=Oe,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=Ve,this.updateMultisampleRenderTarget=Gt,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=He}function Om(a,e){function t(i,n=Ri){let s;const r=Ke.getTransfer(n);if(i===ci)return a.UNSIGNED_BYTE;if(i===Lr)return a.UNSIGNED_SHORT_4_4_4_4;if(i===Ir)return a.UNSIGNED_SHORT_5_5_5_1;if(i===Dl)return a.UNSIGNED_INT_5_9_9_9_REV;if(i===Rl)return a.BYTE;if(i===Pl)return a.SHORT;if(i===ns)return a.UNSIGNED_SHORT;if(i===Dr)return a.INT;if(i===Ki)return a.UNSIGNED_INT;if(i===ri)return a.FLOAT;if(i===In)return a.HALF_FLOAT;if(i===Ll)return a.ALPHA;if(i===Il)return a.RGB;if(i===zt)return a.RGBA;if(i===Fl)return a.LUMINANCE;if(i===kl)return a.LUMINANCE_ALPHA;if(i===Mn)return a.DEPTH_COMPONENT;if(i===Cn)return a.DEPTH_STENCIL;if(i===Fr)return a.RED;if(i===kr)return a.RED_INTEGER;if(i===Ul)return a.RG;if(i===Ur)return a.RG_INTEGER;if(i===Br)return a.RGBA_INTEGER;if(i===Vs||i===Gs||i===Hs||i===Ws)if(r===tt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Vs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Gs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Hs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ws)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Vs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Gs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Hs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ws)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qa||i===er||i===tr||i===ir)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Qa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===er)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===tr)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ir)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nr||i===sr||i===ar)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===nr||i===sr)return r===tt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ar)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===rr||i===or||i===lr||i===cr||i===hr||i===ur||i===dr||i===fr||i===pr||i===mr||i===gr||i===vr||i===xr||i===_r)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===rr)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===or)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===lr)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===cr)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===hr)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ur)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===dr)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===fr)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===pr)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===mr)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===gr)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vr)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xr)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_r)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xs||i===Mr||i===Sr)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Xs)return r===tt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Mr)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Sr)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Bl||i===yr||i===br||i===Tr)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Xs)return s.COMPRESSED_RED_RGTC1_EXT;if(i===yr)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===br)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Tr)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===An?a.UNSIGNED_INT_24_8:a[i]!==void 0?a[i]:null}return{convert:t}}const zm={type:"move"};class Ba{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new y),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,i),f=this._getHandJoint(c,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zm)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Ct;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Vm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gm=`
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

}`;class Hm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const n=new Rt,s=e.properties.get(n);s.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Je({vertexShader:Vm,fragmentShader:Gm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new le(new Zt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Wm extends Fn{constructor(e,t){super();const i=this;let n=null,s=1,r=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,g=null;const v=new Hm,m=t.getContextAttributes();let f=null,x=null;const M=[],_=[],A=new Ae;let E=null;const C=new Kt;C.viewport=new dt;const P=new Kt;P.viewport=new dt;const T=[C,P],S=new hu;let D=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let K=M[N];return K===void 0&&(K=new Ba,M[N]=K),K.getTargetRaySpace()},this.getControllerGrip=function(N){let K=M[N];return K===void 0&&(K=new Ba,M[N]=K),K.getGripSpace()},this.getHand=function(N){let K=M[N];return K===void 0&&(K=new Ba,M[N]=K),K.getHandSpace()};function I(N){const K=_.indexOf(N.inputSource);if(K===-1)return;const oe=M[K];oe!==void 0&&(oe.update(N.inputSource,N.frame,c||r),oe.dispatchEvent({type:N.type,data:N.inputSource}))}function B(){n.removeEventListener("select",I),n.removeEventListener("selectstart",I),n.removeEventListener("selectend",I),n.removeEventListener("squeeze",I),n.removeEventListener("squeezestart",I),n.removeEventListener("squeezeend",I),n.removeEventListener("end",B),n.removeEventListener("inputsourceschange",Y);for(let N=0;N<M.length;N++){const K=_[N];K!==null&&(_[N]=null,M[N].disconnect(K))}D=null,z=null,v.reset(),e.setRenderTarget(f),p=null,u=null,d=null,n=null,x=null,ae.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){s=N,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){o=N,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(N){if(n=N,n!==null){if(f=e.getRenderTarget(),n.addEventListener("select",I),n.addEventListener("selectstart",I),n.addEventListener("selectend",I),n.addEventListener("squeeze",I),n.addEventListener("squeezestart",I),n.addEventListener("squeezeend",I),n.addEventListener("end",B),n.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(A),n.enabledFeatures!==void 0&&n.enabledFeatures.includes("layers")){let oe=null,ie=null,be=null;m.depth&&(be=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=m.stencil?Cn:Mn,ie=m.stencil?An:Ki);const De={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:s};d=new XRWebGLBinding(n,t),u=d.createProjectionLayer(De),n.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new oi(u.textureWidth,u.textureHeight,{format:zt,type:ci,depthTexture:new ec(u.textureWidth,u.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}else{const oe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(n,t,oe),n.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new oi(p.framebufferWidth,p.framebufferHeight,{format:zt,type:ci,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await n.requestReferenceSpace(o),ae.setContext(n),ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Y(N){for(let K=0;K<N.removed.length;K++){const oe=N.removed[K],ie=_.indexOf(oe);ie>=0&&(_[ie]=null,M[ie].disconnect(oe))}for(let K=0;K<N.added.length;K++){const oe=N.added[K];let ie=_.indexOf(oe);if(ie===-1){for(let De=0;De<M.length;De++)if(De>=_.length){_.push(oe),ie=De;break}else if(_[De]===null){_[De]=oe,ie=De;break}if(ie===-1)break}const be=M[ie];be&&be.connect(oe)}}const X=new y,J=new y;function H(N,K,oe){X.setFromMatrixPosition(K.matrixWorld),J.setFromMatrixPosition(oe.matrixWorld);const ie=X.distanceTo(J),be=K.projectionMatrix.elements,De=oe.projectionMatrix.elements,Oe=be[14]/(be[10]-1),rt=be[14]/(be[10]+1),Ve=(be[9]+1)/be[5],pt=(be[9]-1)/be[5],L=(be[8]-1)/be[0],Gt=(De[8]+1)/De[0],Ge=Oe*L,He=Oe*Gt,Ee=ie/(-L+Gt),ot=Ee*-L;if(K.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(ot),N.translateZ(Ee),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),be[10]===-1)N.projectionMatrix.copy(K.projectionMatrix),N.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const we=Oe+Ee,R=rt+Ee,b=Ge-ot,O=He+(ie-ot),Z=Ve*rt/R*we,ee=pt*rt/R*we;N.projectionMatrix.makePerspective(b,O,Z,ee,we,R),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function re(N,K){K===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(K.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(n===null)return;let K=N.near,oe=N.far;v.texture!==null&&(v.depthNear>0&&(K=v.depthNear),v.depthFar>0&&(oe=v.depthFar)),S.near=P.near=C.near=K,S.far=P.far=C.far=oe,(D!==S.near||z!==S.far)&&(n.updateRenderState({depthNear:S.near,depthFar:S.far}),D=S.near,z=S.far),C.layers.mask=N.layers.mask|2,P.layers.mask=N.layers.mask|4,S.layers.mask=C.layers.mask|P.layers.mask;const ie=N.parent,be=S.cameras;re(S,ie);for(let De=0;De<be.length;De++)re(be[De],ie);be.length===2?H(S,C,P):S.projectionMatrix.copy(C.projectionMatrix),W(N,S,ie)};function W(N,K,oe){oe===null?N.matrix.copy(K.matrixWorld):(N.matrix.copy(oe.matrixWorld),N.matrix.invert(),N.matrix.multiply(K.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(K.projectionMatrix),N.projectionMatrixInverse.copy(K.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=ss*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(N){l=N,u!==null&&(u.fixedFoveation=N),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=N)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let Q=null;function de(N,K){if(h=K.getViewerPose(c||r),g=K,h!==null){const oe=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let ie=!1;oe.length!==S.cameras.length&&(S.cameras.length=0,ie=!0);for(let De=0;De<oe.length;De++){const Oe=oe[De];let rt=null;if(p!==null)rt=p.getViewport(Oe);else{const pt=d.getViewSubImage(u,Oe);rt=pt.viewport,De===0&&(e.setRenderTargetTextures(x,pt.colorTexture,u.ignoreDepthValues?void 0:pt.depthStencilTexture),e.setRenderTarget(x))}let Ve=T[De];Ve===void 0&&(Ve=new Kt,Ve.layers.enable(De),Ve.viewport=new dt,T[De]=Ve),Ve.matrix.fromArray(Oe.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(Oe.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(rt.x,rt.y,rt.width,rt.height),De===0&&(S.matrix.copy(Ve.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ie===!0&&S.cameras.push(Ve)}const be=n.enabledFeatures;if(be&&be.includes("depth-sensing")){const De=d.getDepthInformation(oe[0]);De&&De.isValid&&De.texture&&v.init(e,De,n.renderState)}}for(let oe=0;oe<M.length;oe++){const ie=_[oe],be=M[oe];ie!==null&&be!==void 0&&be.update(ie,K,c||r)}Q&&Q(N,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}const ae=new ic;ae.setAnimationLoop(de),this.setAnimationLoop=function(N){Q=N},this.dispose=function(){}}}const zi=new bt,Xm=new je;function qm(a,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Kl(a)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function n(m,f,x,M,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),d(m,f)):f.isMeshPhongMaterial?(s(m,f),h(m,f)):f.isMeshStandardMaterial?(s(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),v(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(r(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,x,M):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===It&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===It&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const x=e.get(f),M=x.envMap,_=x.envMapRotation;M&&(m.envMap.value=M,zi.copy(_),zi.x*=-1,zi.y*=-1,zi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),m.envMapRotation.value.setFromMatrix4(Xm.makeRotationFromEuler(zi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function r(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,x,M){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*x,m.scale.value=M*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,x){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===It&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){const x=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Ym(a,e,t,i){let n={},s={},r=[];const o=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,M){const _=M.program;i.uniformBlockBinding(x,_)}function c(x,M){let _=n[x.id];_===void 0&&(g(x),_=h(x),n[x.id]=_,x.addEventListener("dispose",m));const A=M.program;i.updateUBOMapping(x,A);const E=e.render.frame;s[x.id]!==E&&(u(x),s[x.id]=E)}function h(x){const M=d();x.__bindingPointIndex=M;const _=a.createBuffer(),A=x.__size,E=x.usage;return a.bindBuffer(a.UNIFORM_BUFFER,_),a.bufferData(a.UNIFORM_BUFFER,A,E),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,M,_),_}function d(){for(let x=0;x<o;x++)if(r.indexOf(x)===-1)return r.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){const M=n[x.id],_=x.uniforms,A=x.__cache;a.bindBuffer(a.UNIFORM_BUFFER,M);for(let E=0,C=_.length;E<C;E++){const P=Array.isArray(_[E])?_[E]:[_[E]];for(let T=0,S=P.length;T<S;T++){const D=P[T];if(p(D,E,T,A)===!0){const z=D.__offset,I=Array.isArray(D.value)?D.value:[D.value];let B=0;for(let Y=0;Y<I.length;Y++){const X=I[Y],J=v(X);typeof X=="number"||typeof X=="boolean"?(D.__data[0]=X,a.bufferSubData(a.UNIFORM_BUFFER,z+B,D.__data)):X.isMatrix3?(D.__data[0]=X.elements[0],D.__data[1]=X.elements[1],D.__data[2]=X.elements[2],D.__data[3]=0,D.__data[4]=X.elements[3],D.__data[5]=X.elements[4],D.__data[6]=X.elements[5],D.__data[7]=0,D.__data[8]=X.elements[6],D.__data[9]=X.elements[7],D.__data[10]=X.elements[8],D.__data[11]=0):(X.toArray(D.__data,B),B+=J.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,z,D.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function p(x,M,_,A){const E=x.value,C=M+"_"+_;if(A[C]===void 0)return typeof E=="number"||typeof E=="boolean"?A[C]=E:A[C]=E.clone(),!0;{const P=A[C];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return A[C]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function g(x){const M=x.uniforms;let _=0;const A=16;for(let C=0,P=M.length;C<P;C++){const T=Array.isArray(M[C])?M[C]:[M[C]];for(let S=0,D=T.length;S<D;S++){const z=T[S],I=Array.isArray(z.value)?z.value:[z.value];for(let B=0,Y=I.length;B<Y;B++){const X=I[B],J=v(X),H=_%A,re=H%J.boundary,W=H+re;_+=re,W!==0&&A-W<J.storage&&(_+=A-W),z.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=_,_+=J.storage}}}const E=_%A;return E>0&&(_+=A-E),x.__size=_,x.__cache={},this}function v(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function m(x){const M=x.target;M.removeEventListener("dispose",m);const _=r.indexOf(M.__bindingPointIndex);r.splice(_,1),a.deleteBuffer(n[M.id]),delete n[M.id],delete s[M.id]}function f(){for(const x in n)a.deleteBuffer(n[x]);r=[],n={},s={}}return{bind:l,update:c,dispose:f}}class Km{constructor(e={}){const{canvas:t=Ah(),context:i=null,depth:n=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,f=null;const x=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Yt,this.toneMapping=Li,this.toneMappingExposure=1;const _=this;let A=!1,E=0,C=0,P=null,T=-1,S=null;const D=new dt,z=new dt;let I=null;const B=new ye(0);let Y=0,X=t.width,J=t.height,H=1,re=null,W=null;const Q=new dt(0,0,X,J),de=new dt(0,0,X,J);let ae=!1;const N=new Vr;let K=!1,oe=!1;this.transmissionResolutionScale=1;const ie=new je,be=new je,De=new y,Oe=new dt,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ve=!1;function pt(){return P===null?H:1}let L=i;function Gt(w,k){return t.getContext(w,k)}try{const w={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Rr}`),t.addEventListener("webglcontextlost",$,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",pe,!1),L===null){const k="webgl2";if(L=Gt(k,w),L===null)throw Gt(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Ge,He,Ee,ot,we,R,b,O,Z,ee,j,Te,fe,ve,Xe,se,xe,Pe,Le,_e,We,Be,it,F;function he(){Ge=new np(L),Ge.init(),Be=new Om(L,Ge),He=new $f(L,Ge,e,Be),Ee=new Bm(L,Ge),He.reverseDepthBuffer&&u&&Ee.buffers.depth.setReversed(!0),ot=new rp(L),we=new Tm,R=new Nm(L,Ge,Ee,we,He,Be,ot),b=new Qf(_),O=new ip(_),Z=new du(L),it=new jf(L,Z),ee=new sp(L,Z,ot,it),j=new lp(L,ee,Z,ot),Le=new op(L,He,R),se=new Jf(we),Te=new bm(_,b,O,Ge,He,it,se),fe=new qm(_,we),ve=new Em,Xe=new Lm(Ge),Pe=new Kf(_,b,O,Ee,j,p,l),xe=new km(_,j,He),F=new Ym(L,ot,He,Ee),_e=new Zf(L,Ge,ot),We=new ap(L,Ge,ot),ot.programs=Te.programs,_.capabilities=He,_.extensions=Ge,_.properties=we,_.renderLists=ve,_.shadowMap=xe,_.state=Ee,_.info=ot}he();const q=new Wm(_,L);this.xr=q,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const w=Ge.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Ge.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(w){w!==void 0&&(H=w,this.setSize(X,J,!1))},this.getSize=function(w){return w.set(X,J)},this.setSize=function(w,k,V=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=w,J=k,t.width=Math.floor(w*H),t.height=Math.floor(k*H),V===!0&&(t.style.width=w+"px",t.style.height=k+"px"),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(X*H,J*H).floor()},this.setDrawingBufferSize=function(w,k,V){X=w,J=k,H=V,t.width=Math.floor(w*V),t.height=Math.floor(k*V),this.setViewport(0,0,w,k)},this.getCurrentViewport=function(w){return w.copy(D)},this.getViewport=function(w){return w.copy(Q)},this.setViewport=function(w,k,V,G){w.isVector4?Q.set(w.x,w.y,w.z,w.w):Q.set(w,k,V,G),Ee.viewport(D.copy(Q).multiplyScalar(H).round())},this.getScissor=function(w){return w.copy(de)},this.setScissor=function(w,k,V,G){w.isVector4?de.set(w.x,w.y,w.z,w.w):de.set(w,k,V,G),Ee.scissor(z.copy(de).multiplyScalar(H).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(w){Ee.setScissorTest(ae=w)},this.setOpaqueSort=function(w){re=w},this.setTransparentSort=function(w){W=w},this.getClearColor=function(w){return w.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor.apply(Pe,arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha.apply(Pe,arguments)},this.clear=function(w=!0,k=!0,V=!0){let G=0;if(w){let U=!1;if(P!==null){const ne=P.texture.format;U=ne===Br||ne===Ur||ne===kr}if(U){const ne=P.texture.type,ue=ne===ci||ne===Ki||ne===ns||ne===An||ne===Lr||ne===Ir,ge=Pe.getClearColor(),Me=Pe.getClearAlpha(),Ie=ge.r,Fe=ge.g,Ce=ge.b;ue?(g[0]=Ie,g[1]=Fe,g[2]=Ce,g[3]=Me,L.clearBufferuiv(L.COLOR,0,g)):(v[0]=Ie,v[1]=Fe,v[2]=Ce,v[3]=Me,L.clearBufferiv(L.COLOR,0,v))}else G|=L.COLOR_BUFFER_BIT}k&&(G|=L.DEPTH_BUFFER_BIT),V&&(G|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",$,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),Pe.dispose(),ve.dispose(),Xe.dispose(),we.dispose(),b.dispose(),O.dispose(),j.dispose(),it.dispose(),F.dispose(),Te.dispose(),q.dispose(),q.removeEventListener("sessionstart",$r),q.removeEventListener("sessionend",Jr),Ii.stop()};function $(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function me(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const w=ot.autoReset,k=xe.enabled,V=xe.autoUpdate,G=xe.needsUpdate,U=xe.type;he(),ot.autoReset=w,xe.enabled=k,xe.autoUpdate=V,xe.needsUpdate=G,xe.type=U}function pe(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ke(w){const k=w.target;k.removeEventListener("dispose",ke),ht(k)}function ht(w){Tt(w),we.remove(w)}function Tt(w){const k=we.get(w).programs;k!==void 0&&(k.forEach(function(V){Te.releaseProgram(V)}),w.isShaderMaterial&&Te.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,V,G,U,ne){k===null&&(k=rt);const ue=U.isMesh&&U.matrixWorld.determinant()<0,ge=_c(w,k,V,G,U);Ee.setMaterial(G,ue);let Me=V.index,Ie=1;if(G.wireframe===!0){if(Me=ee.getWireframeAttribute(V),Me===void 0)return;Ie=2}const Fe=V.drawRange,Ce=V.attributes.position;let qe=Fe.start*Ie,Ze=(Fe.start+Fe.count)*Ie;ne!==null&&(qe=Math.max(qe,ne.start*Ie),Ze=Math.min(Ze,(ne.start+ne.count)*Ie)),Me!==null?(qe=Math.max(qe,0),Ze=Math.min(Ze,Me.count)):Ce!=null&&(qe=Math.max(qe,0),Ze=Math.min(Ze,Ce.count));const mt=Ze-qe;if(mt<0||mt===1/0)return;it.setup(U,G,ge,V,Me);let ut,Ye=_e;if(Me!==null&&(ut=Z.get(Me),Ye=We,Ye.setIndex(ut)),U.isMesh)G.wireframe===!0?(Ee.setLineWidth(G.wireframeLinewidth*pt()),Ye.setMode(L.LINES)):Ye.setMode(L.TRIANGLES);else if(U.isLine){let Re=G.linewidth;Re===void 0&&(Re=1),Ee.setLineWidth(Re*pt()),U.isLineSegments?Ye.setMode(L.LINES):U.isLineLoop?Ye.setMode(L.LINE_LOOP):Ye.setMode(L.LINE_STRIP)}else U.isPoints?Ye.setMode(L.POINTS):U.isSprite&&Ye.setMode(L.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Ye.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Ge.get("WEBGL_multi_draw"))Ye.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const Re=U._multiDrawStarts,yt=U._multiDrawCounts,$e=U._multiDrawCount,Jt=Me?Z.get(Me).bytesPerElement:1,Zi=we.get(G).currentProgram.getUniforms();for(let Bt=0;Bt<$e;Bt++)Zi.setValue(L,"_gl_DrawID",Bt),Ye.render(Re[Bt]/Jt,yt[Bt])}else if(U.isInstancedMesh)Ye.renderInstances(qe,mt,U.count);else if(V.isInstancedBufferGeometry){const Re=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,yt=Math.min(V.instanceCount,Re);Ye.renderInstances(qe,mt,yt)}else Ye.render(qe,mt)};function Qe(w,k,V){w.transparent===!0&&w.side===st&&w.forceSinglePass===!1?(w.side=It,w.needsUpdate=!0,cs(w,k,V),w.side=li,w.needsUpdate=!0,cs(w,k,V),w.side=st):cs(w,k,V)}this.compile=function(w,k,V=null){V===null&&(V=w),f=Xe.get(V),f.init(k),M.push(f),V.traverseVisible(function(U){U.isLight&&U.layers.test(k.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),w!==V&&w.traverseVisible(function(U){U.isLight&&U.layers.test(k.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),f.setupLights();const G=new Set;return w.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const ne=U.material;if(ne)if(Array.isArray(ne))for(let ue=0;ue<ne.length;ue++){const ge=ne[ue];Qe(ge,V,U),G.add(ge)}else Qe(ne,V,U),G.add(ne)}),M.pop(),f=null,G},this.compileAsync=function(w,k,V=null){const G=this.compile(w,k,V);return new Promise(U=>{function ne(){if(G.forEach(function(ue){we.get(ue).currentProgram.isReady()&&G.delete(ue)}),G.size===0){U(w);return}setTimeout(ne,10)}Ge.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let $t=null;function hi(w){$t&&$t(w)}function $r(){Ii.stop()}function Jr(){Ii.start()}const Ii=new ic;Ii.setAnimationLoop(hi),typeof self<"u"&&Ii.setContext(self),this.setAnimationLoop=function(w){$t=w,q.setAnimationLoop(w),w===null?Ii.stop():Ii.start()},q.addEventListener("sessionstart",$r),q.addEventListener("sessionend",Jr),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(k),k=q.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,k,P),f=Xe.get(w,M.length),f.init(k),M.push(f),be.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),N.setFromProjectionMatrix(be),oe=this.localClippingEnabled,K=se.init(this.clippingPlanes,oe),m=ve.get(w,x.length),m.init(),x.push(m),q.enabled===!0&&q.isPresenting===!0){const ne=_.xr.getDepthSensingMesh();ne!==null&&aa(ne,k,-1/0,_.sortObjects)}aa(w,k,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(re,W),Ve=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Ve&&Pe.addToRenderList(m,w),this.info.render.frame++,K===!0&&se.beginShadows();const V=f.state.shadowsArray;xe.render(V,w,k),K===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=m.opaque,U=m.transmissive;if(f.setupLights(),k.isArrayCamera){const ne=k.cameras;if(U.length>0)for(let ue=0,ge=ne.length;ue<ge;ue++){const Me=ne[ue];eo(G,U,w,Me)}Ve&&Pe.render(w);for(let ue=0,ge=ne.length;ue<ge;ue++){const Me=ne[ue];Qr(m,w,Me,Me.viewport)}}else U.length>0&&eo(G,U,w,k),Ve&&Pe.render(w),Qr(m,w,k);P!==null&&C===0&&(R.updateMultisampleRenderTarget(P),R.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(_,w,k),it.resetDefaultState(),T=-1,S=null,M.pop(),M.length>0?(f=M[M.length-1],K===!0&&se.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function aa(w,k,V,G){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)V=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)f.pushLight(w),w.castShadow&&f.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||N.intersectsSprite(w)){G&&Oe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(be);const ue=j.update(w),ge=w.material;ge.visible&&m.push(w,ue,ge,V,Oe.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||N.intersectsObject(w))){const ue=j.update(w),ge=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Oe.copy(w.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Oe.copy(ue.boundingSphere.center)),Oe.applyMatrix4(w.matrixWorld).applyMatrix4(be)),Array.isArray(ge)){const Me=ue.groups;for(let Ie=0,Fe=Me.length;Ie<Fe;Ie++){const Ce=Me[Ie],qe=ge[Ce.materialIndex];qe&&qe.visible&&m.push(w,ue,qe,V,Oe.z,Ce)}}else ge.visible&&m.push(w,ue,ge,V,Oe.z,null)}}const ne=w.children;for(let ue=0,ge=ne.length;ue<ge;ue++)aa(ne[ue],k,V,G)}function Qr(w,k,V,G){const U=w.opaque,ne=w.transmissive,ue=w.transparent;f.setupLightsView(V),K===!0&&se.setGlobalState(_.clippingPlanes,V),G&&Ee.viewport(D.copy(G)),U.length>0&&ls(U,k,V),ne.length>0&&ls(ne,k,V),ue.length>0&&ls(ue,k,V),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function eo(w,k,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[G.id]===void 0&&(f.state.transmissionRenderTarget[G.id]=new oi(1,1,{generateMipmaps:!0,type:Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float")?In:ci,minFilter:Yi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));const ne=f.state.transmissionRenderTarget[G.id],ue=G.viewport||D;ne.setSize(ue.z*_.transmissionResolutionScale,ue.w*_.transmissionResolutionScale);const ge=_.getRenderTarget();_.setRenderTarget(ne),_.getClearColor(B),Y=_.getClearAlpha(),Y<1&&_.setClearColor(16777215,.5),_.clear(),Ve&&Pe.render(V);const Me=_.toneMapping;_.toneMapping=Li;const Ie=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),f.setupLightsView(G),K===!0&&se.setGlobalState(_.clippingPlanes,G),ls(w,V,G),R.updateMultisampleRenderTarget(ne),R.updateRenderTargetMipmap(ne),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let Ce=0,qe=k.length;Ce<qe;Ce++){const Ze=k[Ce],mt=Ze.object,ut=Ze.geometry,Ye=Ze.material,Re=Ze.group;if(Ye.side===st&&mt.layers.test(G.layers)){const yt=Ye.side;Ye.side=It,Ye.needsUpdate=!0,to(mt,V,G,ut,Ye,Re),Ye.side=yt,Ye.needsUpdate=!0,Fe=!0}}Fe===!0&&(R.updateMultisampleRenderTarget(ne),R.updateRenderTargetMipmap(ne))}_.setRenderTarget(ge),_.setClearColor(B,Y),Ie!==void 0&&(G.viewport=Ie),_.toneMapping=Me}function ls(w,k,V){const G=k.isScene===!0?k.overrideMaterial:null;for(let U=0,ne=w.length;U<ne;U++){const ue=w[U],ge=ue.object,Me=ue.geometry,Ie=G===null?ue.material:G,Fe=ue.group;ge.layers.test(V.layers)&&to(ge,k,V,Me,Ie,Fe)}}function to(w,k,V,G,U,ne){w.onBeforeRender(_,k,V,G,U,ne),w.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),U.onBeforeRender(_,k,V,G,w,ne),U.transparent===!0&&U.side===st&&U.forceSinglePass===!1?(U.side=It,U.needsUpdate=!0,_.renderBufferDirect(V,k,G,U,w,ne),U.side=li,U.needsUpdate=!0,_.renderBufferDirect(V,k,G,U,w,ne),U.side=st):_.renderBufferDirect(V,k,G,U,w,ne),w.onAfterRender(_,k,V,G,U,ne)}function cs(w,k,V){k.isScene!==!0&&(k=rt);const G=we.get(w),U=f.state.lights,ne=f.state.shadowsArray,ue=U.state.version,ge=Te.getParameters(w,U.state,ne,k,V),Me=Te.getProgramCacheKey(ge);let Ie=G.programs;G.environment=w.isMeshStandardMaterial?k.environment:null,G.fog=k.fog,G.envMap=(w.isMeshStandardMaterial?O:b).get(w.envMap||G.environment),G.envMapRotation=G.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,Ie===void 0&&(w.addEventListener("dispose",ke),Ie=new Map,G.programs=Ie);let Fe=Ie.get(Me);if(Fe!==void 0){if(G.currentProgram===Fe&&G.lightsStateVersion===ue)return no(w,ge),Fe}else ge.uniforms=Te.getUniforms(w),w.onBeforeCompile(ge,_),Fe=Te.acquireProgram(ge,Me),Ie.set(Me,Fe),G.uniforms=ge.uniforms;const Ce=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ce.clippingPlanes=se.uniform),no(w,ge),G.needsLights=Sc(w),G.lightsStateVersion=ue,G.needsLights&&(Ce.ambientLightColor.value=U.state.ambient,Ce.lightProbe.value=U.state.probe,Ce.directionalLights.value=U.state.directional,Ce.directionalLightShadows.value=U.state.directionalShadow,Ce.spotLights.value=U.state.spot,Ce.spotLightShadows.value=U.state.spotShadow,Ce.rectAreaLights.value=U.state.rectArea,Ce.ltc_1.value=U.state.rectAreaLTC1,Ce.ltc_2.value=U.state.rectAreaLTC2,Ce.pointLights.value=U.state.point,Ce.pointLightShadows.value=U.state.pointShadow,Ce.hemisphereLights.value=U.state.hemi,Ce.directionalShadowMap.value=U.state.directionalShadowMap,Ce.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Ce.spotShadowMap.value=U.state.spotShadowMap,Ce.spotLightMatrix.value=U.state.spotLightMatrix,Ce.spotLightMap.value=U.state.spotLightMap,Ce.pointShadowMap.value=U.state.pointShadowMap,Ce.pointShadowMatrix.value=U.state.pointShadowMatrix),G.currentProgram=Fe,G.uniformsList=null,Fe}function io(w){if(w.uniformsList===null){const k=w.currentProgram.getUniforms();w.uniformsList=qs.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function no(w,k){const V=we.get(w);V.outputColorSpace=k.outputColorSpace,V.batching=k.batching,V.batchingColor=k.batchingColor,V.instancing=k.instancing,V.instancingColor=k.instancingColor,V.instancingMorph=k.instancingMorph,V.skinning=k.skinning,V.morphTargets=k.morphTargets,V.morphNormals=k.morphNormals,V.morphColors=k.morphColors,V.morphTargetsCount=k.morphTargetsCount,V.numClippingPlanes=k.numClippingPlanes,V.numIntersection=k.numClipIntersection,V.vertexAlphas=k.vertexAlphas,V.vertexTangents=k.vertexTangents,V.toneMapping=k.toneMapping}function _c(w,k,V,G,U){k.isScene!==!0&&(k=rt),R.resetTextureUnits();const ne=k.fog,ue=G.isMeshStandardMaterial?k.environment:null,ge=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Rn,Me=(G.isMeshStandardMaterial?O:b).get(G.envMap||ue),Ie=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Fe=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ce=!!V.morphAttributes.position,qe=!!V.morphAttributes.normal,Ze=!!V.morphAttributes.color;let mt=Li;G.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(mt=_.toneMapping);const ut=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Ye=ut!==void 0?ut.length:0,Re=we.get(G),yt=f.state.lights;if(K===!0&&(oe===!0||w!==S)){const Pt=w===S&&G.id===T;se.setState(G,w,Pt)}let $e=!1;G.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==yt.state.version||Re.outputColorSpace!==ge||U.isBatchedMesh&&Re.batching===!1||!U.isBatchedMesh&&Re.batching===!0||U.isBatchedMesh&&Re.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Re.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Re.instancing===!1||!U.isInstancedMesh&&Re.instancing===!0||U.isSkinnedMesh&&Re.skinning===!1||!U.isSkinnedMesh&&Re.skinning===!0||U.isInstancedMesh&&Re.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Re.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Re.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Re.instancingMorph===!1&&U.morphTexture!==null||Re.envMap!==Me||G.fog===!0&&Re.fog!==ne||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==se.numPlanes||Re.numIntersection!==se.numIntersection)||Re.vertexAlphas!==Ie||Re.vertexTangents!==Fe||Re.morphTargets!==Ce||Re.morphNormals!==qe||Re.morphColors!==Ze||Re.toneMapping!==mt||Re.morphTargetsCount!==Ye)&&($e=!0):($e=!0,Re.__version=G.version);let Jt=Re.currentProgram;$e===!0&&(Jt=cs(G,k,U));let Zi=!1,Bt=!1,Bn=!1;const lt=Jt.getUniforms(),Ht=Re.uniforms;if(Ee.useProgram(Jt.program)&&(Zi=!0,Bt=!0,Bn=!0),G.id!==T&&(T=G.id,Bt=!0),Zi||S!==w){Ee.buffers.depth.getReversed()?(ie.copy(w.projectionMatrix),Rh(ie),Ph(ie),lt.setValue(L,"projectionMatrix",ie)):lt.setValue(L,"projectionMatrix",w.projectionMatrix),lt.setValue(L,"viewMatrix",w.matrixWorldInverse);const Ft=lt.map.cameraPosition;Ft!==void 0&&Ft.setValue(L,De.setFromMatrixPosition(w.matrixWorld)),He.logarithmicDepthBuffer&&lt.setValue(L,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&lt.setValue(L,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,Bt=!0,Bn=!0)}if(U.isSkinnedMesh){lt.setOptional(L,U,"bindMatrix"),lt.setOptional(L,U,"bindMatrixInverse");const Pt=U.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),lt.setValue(L,"boneTexture",Pt.boneTexture,R))}U.isBatchedMesh&&(lt.setOptional(L,U,"batchingTexture"),lt.setValue(L,"batchingTexture",U._matricesTexture,R),lt.setOptional(L,U,"batchingIdTexture"),lt.setValue(L,"batchingIdTexture",U._indirectTexture,R),lt.setOptional(L,U,"batchingColorTexture"),U._colorsTexture!==null&&lt.setValue(L,"batchingColorTexture",U._colorsTexture,R));const Wt=V.morphAttributes;if((Wt.position!==void 0||Wt.normal!==void 0||Wt.color!==void 0)&&Le.update(U,V,Jt),(Bt||Re.receiveShadow!==U.receiveShadow)&&(Re.receiveShadow=U.receiveShadow,lt.setValue(L,"receiveShadow",U.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Ht.envMap.value=Me,Ht.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&k.environment!==null&&(Ht.envMapIntensity.value=k.environmentIntensity),Bt&&(lt.setValue(L,"toneMappingExposure",_.toneMappingExposure),Re.needsLights&&Mc(Ht,Bn),ne&&G.fog===!0&&fe.refreshFogUniforms(Ht,ne),fe.refreshMaterialUniforms(Ht,G,H,J,f.state.transmissionRenderTarget[w.id]),qs.upload(L,io(Re),Ht,R)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(qs.upload(L,io(Re),Ht,R),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&lt.setValue(L,"center",U.center),lt.setValue(L,"modelViewMatrix",U.modelViewMatrix),lt.setValue(L,"normalMatrix",U.normalMatrix),lt.setValue(L,"modelMatrix",U.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const Pt=G.uniformsGroups;for(let Ft=0,ra=Pt.length;Ft<ra;Ft++){const Fi=Pt[Ft];F.update(Fi,Jt),F.bind(Fi,Jt)}}return Jt}function Mc(w,k){w.ambientLightColor.needsUpdate=k,w.lightProbe.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function Sc(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,k,V){we.get(w.texture).__webglTexture=k,we.get(w.depthTexture).__webglTexture=V;const G=we.get(w);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=V===void 0,G.__autoAllocateDepthBuffer||Ge.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,k){const V=we.get(w);V.__webglFramebuffer=k,V.__useDefaultFramebuffer=k===void 0};const yc=L.createFramebuffer();this.setRenderTarget=function(w,k=0,V=0){P=w,E=k,C=V;let G=!0,U=null,ne=!1,ue=!1;if(w){const Me=we.get(w);if(Me.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(L.FRAMEBUFFER,null),G=!1;else if(Me.__webglFramebuffer===void 0)R.setupRenderTarget(w);else if(Me.__hasExternalTextures)R.rebindTextures(w,we.get(w.texture).__webglTexture,we.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ce=w.depthTexture;if(Me.__boundDepthTexture!==Ce){if(Ce!==null&&we.has(Ce)&&(w.width!==Ce.image.width||w.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(w)}}const Ie=w.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(ue=!0);const Fe=we.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Fe[k])?U=Fe[k][V]:U=Fe[k],ne=!0):w.samples>0&&R.useMultisampledRTT(w)===!1?U=we.get(w).__webglMultisampledFramebuffer:Array.isArray(Fe)?U=Fe[V]:U=Fe,D.copy(w.viewport),z.copy(w.scissor),I=w.scissorTest}else D.copy(Q).multiplyScalar(H).floor(),z.copy(de).multiplyScalar(H).floor(),I=ae;if(V!==0&&(U=yc),Ee.bindFramebuffer(L.FRAMEBUFFER,U)&&G&&Ee.drawBuffers(w,U),Ee.viewport(D),Ee.scissor(z),Ee.setScissorTest(I),ne){const Me=we.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+k,Me.__webglTexture,V)}else if(ue){const Me=we.get(w.texture),Ie=k;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Me.__webglTexture,V,Ie)}else if(w!==null&&V!==0){const Me=we.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Me.__webglTexture,V)}T=-1},this.readRenderTargetPixels=function(w,k,V,G,U,ne,ue){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=we.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ue!==void 0&&(ge=ge[ue]),ge){Ee.bindFramebuffer(L.FRAMEBUFFER,ge);try{const Me=w.texture,Ie=Me.format,Fe=Me.type;if(!He.textureFormatReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!He.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-G&&V>=0&&V<=w.height-U&&L.readPixels(k,V,G,U,Be.convert(Ie),Be.convert(Fe),ne)}finally{const Me=P!==null?we.get(P).__webglFramebuffer:null;Ee.bindFramebuffer(L.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(w,k,V,G,U,ne,ue){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=we.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ue!==void 0&&(ge=ge[ue]),ge){const Me=w.texture,Ie=Me.format,Fe=Me.type;if(!He.textureFormatReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!He.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=w.width-G&&V>=0&&V<=w.height-U){Ee.bindFramebuffer(L.FRAMEBUFFER,ge);const Ce=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ce),L.bufferData(L.PIXEL_PACK_BUFFER,ne.byteLength,L.STREAM_READ),L.readPixels(k,V,G,U,Be.convert(Ie),Be.convert(Fe),0);const qe=P!==null?we.get(P).__webglFramebuffer:null;Ee.bindFramebuffer(L.FRAMEBUFFER,qe);const Ze=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Ch(L,Ze,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ce),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ne),L.deleteBuffer(Ce),L.deleteSync(Ze),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,k=null,V=0){w.isTexture!==!0&&(xn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,w=arguments[1]);const G=Math.pow(2,-V),U=Math.floor(w.image.width*G),ne=Math.floor(w.image.height*G),ue=k!==null?k.x:0,ge=k!==null?k.y:0;R.setTexture2D(w,0),L.copyTexSubImage2D(L.TEXTURE_2D,V,0,0,ue,ge,U,ne),Ee.unbindTexture()};const bc=L.createFramebuffer(),Tc=L.createFramebuffer();this.copyTextureToTexture=function(w,k,V=null,G=null,U=0,ne=null){w.isTexture!==!0&&(xn("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,w=arguments[1],k=arguments[2],ne=arguments[3]||0,V=null),ne===null&&(U!==0?(xn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ne=U,U=0):ne=0);let ue,ge,Me,Ie,Fe,Ce,qe,Ze,mt;const ut=w.isCompressedTexture?w.mipmaps[ne]:w.image;if(V!==null)ue=V.max.x-V.min.x,ge=V.max.y-V.min.y,Me=V.isBox3?V.max.z-V.min.z:1,Ie=V.min.x,Fe=V.min.y,Ce=V.isBox3?V.min.z:0;else{const Wt=Math.pow(2,-U);ue=Math.floor(ut.width*Wt),ge=Math.floor(ut.height*Wt),w.isDataArrayTexture?Me=ut.depth:w.isData3DTexture?Me=Math.floor(ut.depth*Wt):Me=1,Ie=0,Fe=0,Ce=0}G!==null?(qe=G.x,Ze=G.y,mt=G.z):(qe=0,Ze=0,mt=0);const Ye=Be.convert(k.format),Re=Be.convert(k.type);let yt;k.isData3DTexture?(R.setTexture3D(k,0),yt=L.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(R.setTexture2DArray(k,0),yt=L.TEXTURE_2D_ARRAY):(R.setTexture2D(k,0),yt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,k.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,k.unpackAlignment);const $e=L.getParameter(L.UNPACK_ROW_LENGTH),Jt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Zi=L.getParameter(L.UNPACK_SKIP_PIXELS),Bt=L.getParameter(L.UNPACK_SKIP_ROWS),Bn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ut.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ut.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ie),L.pixelStorei(L.UNPACK_SKIP_ROWS,Fe),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ce);const lt=w.isDataArrayTexture||w.isData3DTexture,Ht=k.isDataArrayTexture||k.isData3DTexture;if(w.isDepthTexture){const Wt=we.get(w),Pt=we.get(k),Ft=we.get(Wt.__renderTarget),ra=we.get(Pt.__renderTarget);Ee.bindFramebuffer(L.READ_FRAMEBUFFER,Ft.__webglFramebuffer),Ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,ra.__webglFramebuffer);for(let Fi=0;Fi<Me;Fi++)lt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,we.get(w).__webglTexture,U,Ce+Fi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,we.get(k).__webglTexture,ne,mt+Fi)),L.blitFramebuffer(Ie,Fe,ue,ge,qe,Ze,ue,ge,L.DEPTH_BUFFER_BIT,L.NEAREST);Ee.bindFramebuffer(L.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(U!==0||w.isRenderTargetTexture||we.has(w)){const Wt=we.get(w),Pt=we.get(k);Ee.bindFramebuffer(L.READ_FRAMEBUFFER,bc),Ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,Tc);for(let Ft=0;Ft<Me;Ft++)lt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Wt.__webglTexture,U,Ce+Ft):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Wt.__webglTexture,U),Ht?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pt.__webglTexture,ne,mt+Ft):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Pt.__webglTexture,ne),U!==0?L.blitFramebuffer(Ie,Fe,ue,ge,qe,Ze,ue,ge,L.COLOR_BUFFER_BIT,L.NEAREST):Ht?L.copyTexSubImage3D(yt,ne,qe,Ze,mt+Ft,Ie,Fe,ue,ge):L.copyTexSubImage2D(yt,ne,qe,Ze,Ie,Fe,ue,ge);Ee.bindFramebuffer(L.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ht?w.isDataTexture||w.isData3DTexture?L.texSubImage3D(yt,ne,qe,Ze,mt,ue,ge,Me,Ye,Re,ut.data):k.isCompressedArrayTexture?L.compressedTexSubImage3D(yt,ne,qe,Ze,mt,ue,ge,Me,Ye,ut.data):L.texSubImage3D(yt,ne,qe,Ze,mt,ue,ge,Me,Ye,Re,ut):w.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ne,qe,Ze,ue,ge,Ye,Re,ut.data):w.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ne,qe,Ze,ut.width,ut.height,Ye,ut.data):L.texSubImage2D(L.TEXTURE_2D,ne,qe,Ze,ue,ge,Ye,Re,ut);L.pixelStorei(L.UNPACK_ROW_LENGTH,$e),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Jt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Zi),L.pixelStorei(L.UNPACK_SKIP_ROWS,Bt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Bn),ne===0&&k.generateMipmaps&&L.generateMipmap(yt),Ee.unbindTexture()},this.copyTextureToTexture3D=function(w,k,V=null,G=null,U=0){return w.isTexture!==!0&&(xn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,G=arguments[1]||null,w=arguments[2],k=arguments[3],U=arguments[4]||0),xn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,k,V,G,U)},this.initRenderTarget=function(w){we.get(w).__webglFramebuffer===void 0&&R.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?R.setTextureCube(w,0):w.isData3DTexture?R.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?R.setTexture2DArray(w,0):R.setTexture2D(w,0),Ee.unbindTexture()},this.resetState=function(){E=0,C=0,P=null,Ee.reset(),it.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}}function oc(){return"ontouchstart"in window||navigator.maxTouchPoints>0||window.matchMedia?.("(pointer: coarse)").matches===!0}class jm{keys=new Set;justPressedKeys=new Set;mouseButtons=new Set;justPressedButtons=new Set;mouseDeltaX=0;mouseDeltaY=0;isPointerLocked=!1;isPlayActive=!1;isTouchMode;sensitivity=.0021;touchSensitivity=.0052;virtualMoveX=0;virtualMoveY=0;virtualAltY=0;virtualFire=!1;virtualBeam=!1;virtualDashQueued=!1;virtualSalvoQueued=!1;virtualClashTapQueued=!1;lastClientX=null;lastClientY=null;lockFallbackTimer=null;canvas;onActiveChange;constructor(e,t){this.canvas=e,this.onActiveChange=t,this.isTouchMode=oc(),window.addEventListener("keydown",this.handleKeyDown),window.addEventListener("keyup",this.handleKeyUp),window.addEventListener("mousedown",this.handleMouseDown),window.addEventListener("mouseup",this.handleMouseUp),window.addEventListener("mousemove",this.handleMouseMove),window.addEventListener("contextmenu",this.handleContextMenu),window.addEventListener("blur",this.handleBlur),document.addEventListener("pointerlockchange",this.handlePointerLockChange),document.addEventListener("pointerlockerror",this.handlePointerLockError)}startSession(e){const t=e??this.isTouchMode;if(this.lastClientX=null,this.lastClientY=null,t){this.isPlayActive=!0,this.onActiveChange?.(!0);return}this.requestPointerLock()}requestPointerLock(){if(this.lastClientX=null,this.lastClientY=null,this.lockFallbackTimer!==null&&(window.clearTimeout(this.lockFallbackTimer),this.lockFallbackTimer=null),document.pointerLockElement!==this.canvas&&this.canvas.requestPointerLock){try{const e=this.canvas.requestPointerLock();e&&typeof e.catch=="function"&&e.catch(()=>this.activateFallbackPlay())}catch{this.activateFallbackPlay()}this.lockFallbackTimer=window.setTimeout(()=>{!this.isPointerLocked&&!this.isPlayActive&&this.activateFallbackPlay()},220)}else this.activateFallbackPlay()}activateFallbackPlay(){this.isPlayActive=!0,this.lastClientX=null,this.lastClientY=null,this.onActiveChange?.(!0)}pauseSession(){this.exitPointerLock()}exitPointerLock(){this.lockFallbackTimer!==null&&(window.clearTimeout(this.lockFallbackTimer),this.lockFallbackTimer=null),this.isPlayActive=!1,this.keys.clear(),this.mouseButtons.clear(),this.resetVirtualInputs(),document.pointerLockElement===this.canvas&&document.exitPointerLock?.(),this.onActiveChange?.(!1)}resetVirtualInputs(){this.virtualMoveX=0,this.virtualMoveY=0,this.virtualAltY=0,this.virtualFire=!1,this.virtualBeam=!1,this.virtualDashQueued=!1,this.virtualSalvoQueued=!1,this.virtualClashTapQueued=!1}addTouchLookDelta(e,t){if(!this.isPlayActive)return;const i=Math.max(-160,Math.min(160,e)),n=Math.max(-160,Math.min(160,t));this.mouseDeltaX+=i*this.touchSensitivity,this.mouseDeltaY+=n*this.touchSensitivity}triggerVirtualDash(){this.isPlayActive&&(this.virtualDashQueued=!0,this.virtualClashTapQueued=!0)}triggerVirtualSalvo(){this.isPlayActive&&(this.virtualSalvoQueued=!0)}triggerVirtualClashTap(){this.isPlayActive&&(this.virtualClashTapQueued=!0)}isKeyDown(e){return this.keys.has(e)}wasKeyPressed(e){return this.justPressedKeys.has(e)}isMouseDown(e){return this.mouseButtons.has(e)}wasMousePressed(e){return this.justPressedButtons.has(e)}isFireHeld(){return this.mouseButtons.has(0)||this.virtualFire}isBeamChargeHeld(){return this.keys.has("KeyF")||this.keys.has("KeyQ")||this.mouseButtons.has(2)||this.virtualBeam}wasDashPressed(){return this.justPressedKeys.has("ShiftLeft")||this.justPressedKeys.has("ShiftRight")||this.virtualDashQueued}wasSalvoPressed(){return this.justPressedKeys.has("KeyE")||this.justPressedKeys.has("Digit3")||this.virtualSalvoQueued}wasClashTapPressed(){return this.justPressedButtons.has(0)||this.justPressedButtons.has(2)||this.justPressedKeys.has("KeyF")||this.justPressedKeys.has("KeyQ")||this.justPressedKeys.has("Space")||this.virtualClashTapQueued}getMoveAxes(){let e=this.virtualMoveX,t=this.virtualMoveY,i=this.virtualAltY;return this.keys.has("KeyD")&&(e+=1),this.keys.has("KeyA")&&(e-=1),this.keys.has("KeyW")&&(t+=1),this.keys.has("KeyS")&&(t-=1),this.keys.has("Space")&&(i+=1),(this.keys.has("ControlLeft")||this.keys.has("ControlRight")||this.keys.has("KeyC"))&&(i-=1),{x:Math.max(-1,Math.min(1,e)),forward:Math.max(-1,Math.min(1,t)),vertical:Math.max(-1,Math.min(1,i))}}consumeMouseDelta(){const e=this.mouseDeltaX,t=this.mouseDeltaY;return this.mouseDeltaX=0,this.mouseDeltaY=0,{x:e,y:t}}endFrame(){this.justPressedKeys.clear(),this.justPressedButtons.clear(),this.virtualDashQueued=!1,this.virtualSalvoQueued=!1,this.virtualClashTapQueued=!1}handleKeyDown=e=>{if(e.code==="Escape"&&this.isPlayActive&&!this.isPointerLocked){this.exitPointerLock();return}(e.code==="Space"||e.code==="Tab")&&this.isPlayActive&&e.preventDefault(),this.keys.has(e.code)||this.justPressedKeys.add(e.code),this.keys.add(e.code)};handleKeyUp=e=>{this.keys.delete(e.code)};handleMouseDown=e=>{!this.isPlayActive||this.isTouchMode||e.target?.closest(".touch-ui, .hud-top-actions, .menu-overlay")||(this.mouseButtons.has(e.button)||this.justPressedButtons.add(e.button),this.mouseButtons.add(e.button))};handleMouseUp=e=>{this.mouseButtons.delete(e.button)};handleMouseMove=e=>{if(!(!this.isPlayActive||this.isTouchMode))if(this.isPointerLocked){const t=Math.max(-180,Math.min(180,e.movementX)),i=Math.max(-180,Math.min(180,e.movementY));this.mouseDeltaX+=t*this.sensitivity,this.mouseDeltaY+=i*this.sensitivity}else{if(this.lastClientX!==null&&this.lastClientY!==null){const t=Math.max(-120,Math.min(120,e.clientX-this.lastClientX)),i=Math.max(-120,Math.min(120,e.clientY-this.lastClientY));this.mouseDeltaX+=t*this.sensitivity*1.35,this.mouseDeltaY+=i*this.sensitivity*1.35}this.lastClientX=e.clientX,this.lastClientY=e.clientY}};handleContextMenu=e=>{this.isPlayActive&&e.preventDefault()};handleBlur=()=>{this.keys.clear(),this.mouseButtons.clear(),this.justPressedKeys.clear(),this.justPressedButtons.clear(),this.resetVirtualInputs(),this.lastClientX=null,this.lastClientY=null};handlePointerLockChange=()=>{this.isPointerLocked=document.pointerLockElement===this.canvas,this.isPointerLocked?(this.lockFallbackTimer!==null&&(window.clearTimeout(this.lockFallbackTimer),this.lockFallbackTimer=null),this.isPlayActive=!0):this.isTouchMode||(this.isPlayActive=!1,this.keys.clear(),this.mouseButtons.clear()),this.onActiveChange?.(this.isPlayActive)};handlePointerLockError=()=>{this.activateFallbackPlay()};dispose(){window.removeEventListener("keydown",this.handleKeyDown),window.removeEventListener("keyup",this.handleKeyUp),window.removeEventListener("mousedown",this.handleMouseDown),window.removeEventListener("mouseup",this.handleMouseUp),window.removeEventListener("mousemove",this.handleMouseMove),window.removeEventListener("contextmenu",this.handleContextMenu),window.removeEventListener("blur",this.handleBlur),document.removeEventListener("pointerlockchange",this.handlePointerLockChange),document.removeEventListener("pointerlockerror",this.handlePointerLockError)}}class Zm{ctx=null;masterGain=null;noiseBuffer=null;windGain=null;windFilter=null;muted=!1;deflectPitchIndex=0;lastDeflectTime=0;lastBoltTime=0;chimeScale=[1,1.125,1.25,1.5,1.667,2,2.25];unlock(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.muted?0:.45,this.masterGain.connect(this.ctx.destination),this.noiseBuffer=this.createNoiseBuffer(this.ctx,2),this.setupWindLoop()}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}setMuted(e){this.muted=e,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(e?0:.45,this.ctx.currentTime,.04)}isMuted(){return this.muted}createNoiseBuffer(e,t){const i=Math.floor(e.sampleRate*t),n=e.createBuffer(1,i,e.sampleRate),s=n.getChannelData(0);let r=0,o=0,l=0;for(let c=0;c<i;c++){const h=Math.random()*2-1;r=.997*r+h*.029,o=.985*o+h*.032,l=.95*l+h*.048,s[c]=Math.max(-1,Math.min(1,(r+o+l+h*.18)*1.4))}return n}setupWindLoop(){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer,e.loop=!0;const t=this.ctx.createBiquadFilter();t.type="bandpass",t.frequency.value=340,t.Q.value=1.6;const i=this.ctx.createGain();i.gain.value=0,e.connect(t),t.connect(i),i.connect(this.masterGain),e.start(),this.windFilter=t,this.windGain=i}updateWind(e){if(!this.ctx||!this.windGain||!this.windFilter)return;const t=this.ctx.currentTime,i=Math.max(0,Math.min(1,(e-12)/75));this.windGain.gain.setTargetAtTime(i*.22,t,.08),this.windFilter.frequency.setTargetAtTime(240+i*1450,t,.08)}playSonicDash(){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(210,e),t.frequency.exponentialRampToValueAtTime(38,e+.22),i.gain.setValueAtTime(.65,e),i.gain.exponentialRampToValueAtTime(.001,e+.24),t.connect(i),i.connect(this.masterGain),t.start(e),t.stop(e+.25);const n=this.ctx.createBufferSource();n.buffer=this.noiseBuffer;const s=this.ctx.createBiquadFilter();s.type="highpass",s.frequency.setValueAtTime(1800,e),s.frequency.exponentialRampToValueAtTime(260,e+.26);const r=this.ctx.createGain();r.gain.setValueAtTime(.45,e),r.gain.exponentialRampToValueAtTime(.001,e+.28),n.connect(s),s.connect(r),r.connect(this.masterGain),n.start(e),n.stop(e+.3)}playMagicBolt(e=!1){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime;if(t-this.lastBoltTime<.045)return;this.lastBoltTime=t;const i=this.ctx.createOscillator(),n=this.ctx.createOscillator(),s=this.ctx.createGain(),r=e?620+Math.random()*140:880+Math.random()*180;i.type="sawtooth",i.frequency.setValueAtTime(r,t),i.frequency.exponentialRampToValueAtTime(r*.24,t+.14),n.type="sine",n.frequency.setValueAtTime(r*1.5,t),n.frequency.exponentialRampToValueAtTime(r*.4,t+.12);const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(e?1400:2200,t),o.Q.value=1.4,s.gain.setValueAtTime(e?.15:.2,t),s.gain.exponentialRampToValueAtTime(.001,t+.15),i.connect(o),n.connect(o),o.connect(s),s.connect(this.masterGain),i.start(t),n.start(t),i.stop(t+.16),n.stop(t+.16)}playHexDeflect(e=!1){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime;t-this.lastDeflectTime>.7?this.deflectPitchIndex=0:this.deflectPitchIndex=(this.deflectPitchIndex+1)%this.chimeScale.length,this.lastDeflectTime=t;const i=this.chimeScale[this.deflectPitchIndex],n=(e?780:620)*i,s=this.ctx.createOscillator(),r=this.ctx.createOscillator(),o=this.ctx.createGain();s.type="sine",s.frequency.setValueAtTime(n,t),s.frequency.exponentialRampToValueAtTime(n*1.18,t+.06),r.type="triangle",r.frequency.setValueAtTime(n*2.01,t),r.frequency.exponentialRampToValueAtTime(n*1.45,t+.18),o.gain.setValueAtTime(e?.34:.24,t),o.gain.exponentialRampToValueAtTime(.001,t+(e?.28:.2)),s.connect(o),r.connect(o),o.connect(this.masterGain),s.start(t),r.start(t),s.stop(t+.3),r.stop(t+.3)}playShieldBreak(){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const e=this.ctx.currentTime,t=this.ctx.createBufferSource();t.buffer=this.noiseBuffer;const i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(3400,e),i.frequency.exponentialRampToValueAtTime(700,e+.35),i.Q.value=2;const n=this.ctx.createGain();n.gain.setValueAtTime(.55,e),n.gain.exponentialRampToValueAtTime(.001,e+.38),t.connect(i),i.connect(n),n.connect(this.masterGain),t.start(e),t.stop(e+.4);for(let s=0;s<3;s++){const r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="triangle";const l=1600+s*520;r.frequency.setValueAtTime(l,e+s*.02),r.frequency.exponentialRampToValueAtTime(240+s*80,e+.32),o.gain.setValueAtTime(.16,e+s*.02),o.gain.exponentialRampToValueAtTime(.001,e+.34),r.connect(o),o.connect(this.masterGain),r.start(e+s*.02),r.stop(e+.36)}}playBeamCharge(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(160,e),t.frequency.exponentialRampToValueAtTime(680,e+.85),i.type="sawtooth",i.frequency.setValueAtTime(240,e),i.frequency.exponentialRampToValueAtTime(1020,e+.85);const s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.setValueAtTime(400,e),s.frequency.exponentialRampToValueAtTime(3200,e+.85),n.gain.setValueAtTime(.02,e),n.gain.linearRampToValueAtTime(.24,e+.78),n.gain.exponentialRampToValueAtTime(.001,e+.92),t.connect(s),i.connect(s),s.connect(n),n.connect(this.masterGain),t.start(e),i.start(e),t.stop(e+.94),i.stop(e+.94)}playBeamFire(e=!1){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const t=this.ctx.currentTime,i=e?.95:.55,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(e?150:190,t),n.frequency.exponentialRampToValueAtTime(28,t+i),s.gain.setValueAtTime(e?.8:.55,t),s.gain.exponentialRampToValueAtTime(.001,t+i),n.connect(s),s.connect(this.masterGain),n.start(t),n.stop(t+i+.02);const r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="sawtooth",r.frequency.setValueAtTime(e?220:320,t),r.frequency.exponentialRampToValueAtTime(75,t+i);const l=this.ctx.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(2600,t),l.frequency.exponentialRampToValueAtTime(360,t+i),o.gain.setValueAtTime(e?.34:.22,t),o.gain.exponentialRampToValueAtTime(.001,t+i),r.connect(l),l.connect(o),o.connect(this.masterGain),r.start(t),r.stop(t+i+.02);const c=this.ctx.createBufferSource();c.buffer=this.noiseBuffer;const h=this.ctx.createGain();h.gain.setValueAtTime(e?.5:.3,t),h.gain.exponentialRampToValueAtTime(.001,t+i),c.connect(l),l.connect(h),h.connect(this.masterGain),c.start(t),c.stop(t+i+.02)}playExplosion(e=1){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const t=this.ctx.currentTime,i=Math.min(1.6,.55+e*.45),n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(115+e*18,t),n.frequency.exponentialRampToValueAtTime(22,t+i*.85),s.gain.setValueAtTime(Math.min(.95,.45+e*.25),t),s.gain.exponentialRampToValueAtTime(.001,t+i),n.connect(s),s.connect(this.masterGain),n.start(t),n.stop(t+i+.02);const r=this.ctx.createBufferSource();r.buffer=this.noiseBuffer;const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(1500+e*500,t),o.frequency.exponentialRampToValueAtTime(120,t+i);const l=this.ctx.createGain();l.gain.setValueAtTime(Math.min(.75,.35+e*.2),t),l.gain.exponentialRampToValueAtTime(.001,t+i),r.connect(o),o.connect(l),l.connect(this.masterGain),r.start(t),r.stop(t+i+.02)}playImpactFrameSnap(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="square",t.frequency.setValueAtTime(92,e),t.frequency.exponentialRampToValueAtTime(26,e+.16),i.gain.setValueAtTime(.55,e),i.gain.exponentialRampToValueAtTime(.001,e+.18),t.connect(i),i.connect(this.masterGain),t.start(e),t.stop(e+.2)}playPerfectDodge(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(165,e),t.frequency.exponentialRampToValueAtTime(34,e+.34),i.gain.setValueAtTime(.55,e),i.gain.exponentialRampToValueAtTime(.001,e+.38),t.connect(i),i.connect(this.masterGain),t.start(e),t.stop(e+.4),[980,1480,1975].forEach((s,r)=>{if(!this.ctx||!this.masterGain)return;const o=this.ctx.createOscillator(),l=this.ctx.createGain();o.type=r===2?"sine":"triangle",o.frequency.setValueAtTime(s,e+r*.032),o.frequency.exponentialRampToValueAtTime(s*1.12,e+.38),l.gain.setValueAtTime(.001,e+r*.032),l.gain.linearRampToValueAtTime(.24-r*.04,e+r*.032+.015),l.gain.exponentialRampToValueAtTime(.001,e+.44),o.connect(l),l.connect(this.masterGain),o.start(e+r*.032),o.stop(e+.46)})}playWallKick(){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(145,e),t.frequency.exponentialRampToValueAtTime(42,e+.16),i.gain.setValueAtTime(.7,e),i.gain.exponentialRampToValueAtTime(.001,e+.18),t.connect(i),i.connect(this.masterGain),t.start(e),t.stop(e+.2);const n=this.ctx.createBufferSource();n.buffer=this.noiseBuffer;const s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(1400,e),s.frequency.exponentialRampToValueAtTime(420,e+.18),s.Q.value=1.2;const r=this.ctx.createGain();r.gain.setValueAtTime(.5,e),r.gain.exponentialRampToValueAtTime(.001,e+.2),n.connect(s),s.connect(r),r.connect(this.masterGain),n.start(e),n.stop(e+.22)}playBeamClashPulse(e){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const t=this.ctx.currentTime,i=210+Math.max(0,Math.min(1,e))*340,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sawtooth",n.frequency.setValueAtTime(i,t),n.frequency.exponentialRampToValueAtTime(i*1.32,t+.11);const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.value=1900,s.gain.setValueAtTime(.24,t),s.gain.exponentialRampToValueAtTime(.001,t+.14),n.connect(r),r.connect(s),s.connect(this.masterGain),n.start(t),n.stop(t+.15)}playBeamClashFinish(e){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime;this.playExplosion(1.9);const i=this.ctx.createOscillator(),n=this.ctx.createGain();i.type=e?"triangle":"sawtooth",i.frequency.setValueAtTime(e?520:180,t),i.frequency.exponentialRampToValueAtTime(e?1240:38,t+.36),n.gain.setValueAtTime(.36,t),n.gain.exponentialRampToValueAtTime(.001,t+.42),i.connect(n),n.connect(this.masterGain),i.start(t),i.stop(t+.44)}playSalvoSummon(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime;[660,880,1100,1320,1760].forEach((i,n)=>{if(!this.ctx||!this.masterGain)return;const s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type=n%2===0?"triangle":"sine";const o=e+n*.028;s.frequency.setValueAtTime(i,o),s.frequency.exponentialRampToValueAtTime(i*1.18,o+.22),r.gain.setValueAtTime(.001,o),r.gain.linearRampToValueAtTime(.16,o+.012),r.gain.exponentialRampToValueAtTime(.001,o+.28),s.connect(r),r.connect(this.masterGain),s.start(o),s.stop(o+.3)})}playCageLock(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime;for(let t=0;t<3;t++){const i=this.ctx.createOscillator(),n=this.ctx.createGain();i.type="sawtooth";const s=e+t*.09;i.frequency.setValueAtTime(420+t*190,s),i.frequency.exponentialRampToValueAtTime(860+t*240,s+.16);const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.value=1500,r.Q.value=2,n.gain.setValueAtTime(.18,s),n.gain.exponentialRampToValueAtTime(.001,s+.22),i.connect(r),r.connect(n),n.connect(this.masterGain),i.start(s),i.stop(s+.24)}}playSkyfallSummon(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(115,e),t.frequency.exponentialRampToValueAtTime(42,e+.85);const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(680,e),n.frequency.exponentialRampToValueAtTime(180,e+.85),i.gain.setValueAtTime(.45,e),i.gain.exponentialRampToValueAtTime(.001,e+.9),t.connect(n),n.connect(i),i.connect(this.masterGain),t.start(e),t.stop(e+.92);const s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="sine",s.frequency.setValueAtTime(740,e),s.frequency.exponentialRampToValueAtTime(520,e+.78),r.gain.setValueAtTime(.18,e),r.gain.exponentialRampToValueAtTime(.001,e+.82),s.connect(r),r.connect(this.masterGain),s.start(e),s.stop(e+.84)}}class $m{renderer;sceneRT;bloomRT1;bloomRT2;quadScene;quadCamera;quadMesh;brightPassMat;blurPassMat;compositeMat;impactStyle="none";impactTimer=0;impactDuration=.16;impactCenter=new Ae(.5,.5);impactSeed=0;chromaStrength=0;flashStrength=0;speedLinesStrength=0;elapsedTime=0;bloomScale;constructor(e,t,i,n=!1){this.renderer=e,this.bloomScale=n?.32:.42;const r=e.capabilities.isWebGL2&&(e.extensions.has("EXT_color_buffer_float")||e.extensions.has("EXT_color_buffer_half_float"))?In:ci,o={minFilter:kt,magFilter:kt,format:zt,type:r,depthBuffer:!0},l={minFilter:kt,magFilter:kt,format:zt,type:r,depthBuffer:!1};this.sceneRT=new oi(t,i,o);const c=Math.max(2,Math.floor(t*this.bloomScale)),h=Math.max(2,Math.floor(i*this.bloomScale));this.bloomRT1=new oi(c,h,l),this.bloomRT2=new oi(c,h,l),this.quadScene=new $l,this.quadCamera=new Wr(-1,1,1,-1,0,1);const d=`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `;this.brightPassMat=new Je({uniforms:{tDiffuse:{value:null},uThreshold:{value:.72}},vertexShader:d,fragmentShader:`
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
      `,depthTest:!1,depthWrite:!1}),this.blurPassMat=new Je({uniforms:{tDiffuse:{value:null},uDirection:{value:new Ae(1/c,0)}},vertexShader:d,fragmentShader:`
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
      `,depthTest:!1,depthWrite:!1}),this.compositeMat=new Je({uniforms:{tScene:{value:null},tBloom:{value:null},uResolution:{value:new Ae(t,i)},uTime:{value:0},uBloomStrength:{value:.78},uChroma:{value:0},uFlash:{value:0},uSpeedLines:{value:0},uImpactMode:{value:0},uImpactFade:{value:1},uImpactCenter:{value:new Ae(.5,.5)},uImpactSeed:{value:0}},vertexShader:d,fragmentShader:`
        uniform sampler2D tScene;
        uniform sampler2D tBloom;
        uniform vec2 uResolution;
        uniform float uTime;
        uniform float uBloomStrength;
        uniform float uChroma;
        uniform float uFlash;
        uniform float uSpeedLines;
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

          vec2 dir = normalize(uv - 0.5 + 1e-5);
          float ca = uChroma * distCenter * 0.018;
          vec3 col;
          col.r = texture2D(tScene, uv + dir * ca).r;
          col.g = texture2D(tScene, uv).g;
          col.b = texture2D(tScene, uv - dir * ca).b;

          vec3 bloom = texture2D(tBloom, uv).rgb;
          col += bloom * uBloomStrength;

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
          } else {
            // Normal daylight: Filmic ACES tone mapping + clean anime contrast
            col = col / (col + vec3(0.84));
            col = pow(clamp(col, 0.0, 1.0), vec3(0.95));
            col = mix(col, vec3(1.0), clamp(uFlash, 0.0, 0.85));
            float vig = 1.0 - smoothstep(0.56, 1.38, distCenter);
            col *= mix(0.88, 1.0, vig);
          }

          gl_FragColor = vec4(col, 1.0);
        }
      `,depthTest:!1,depthWrite:!1});const u=new Zt(2,2);this.quadMesh=new le(u,this.compositeMat),this.quadScene.add(this.quadMesh)}triggerImpactFrame(e,t=.17,i,n){if(this.impactStyle=e,this.impactDuration=Math.max(.11,t),this.impactTimer=this.impactDuration,this.impactSeed=Math.random()*100,i&&n){const s=i.clone().project(n);this.impactCenter.set(te.clamp(s.x*.5+.5,.12,.88),te.clamp(s.y*.5+.5,.12,.88))}else this.impactCenter.set(.5,.5);this.chromaStrength=Math.max(this.chromaStrength,1.35)}addChromaPunch(e){this.chromaStrength=Math.min(2,Math.max(this.chromaStrength,e))}addFlash(e){this.flashStrength=Math.min(1,Math.max(this.flashStrength,e))}setSpeedLines(e){this.speedLinesStrength=te.clamp(e,0,1)}update(e){this.elapsedTime+=e,this.chromaStrength=Math.max(0,this.chromaStrength-e*5.2),this.flashStrength=Math.max(0,this.flashStrength-e*6.5),this.impactTimer>0&&(this.impactTimer=Math.max(0,this.impactTimer-e),this.impactTimer<=0&&(this.impactStyle="none"))}resize(e,t){this.sceneRT.setSize(e,t);const i=Math.max(2,Math.floor(e*this.bloomScale)),n=Math.max(2,Math.floor(t*this.bloomScale));this.bloomRT1.setSize(i,n),this.bloomRT2.setSize(i,n),this.compositeMat.uniforms.uResolution.value.set(e,t)}render(e,t){this.renderer.setRenderTarget(this.sceneRT),this.renderer.clear(),this.renderer.render(e,t),this.quadMesh.material=this.brightPassMat,this.brightPassMat.uniforms.tDiffuse.value=this.sceneRT.texture,this.renderer.setRenderTarget(this.bloomRT1),this.renderer.render(this.quadScene,this.quadCamera);const i=this.bloomRT1.width,n=this.bloomRT1.height;this.quadMesh.material=this.blurPassMat,this.blurPassMat.uniforms.tDiffuse.value=this.bloomRT1.texture,this.blurPassMat.uniforms.uDirection.value.set(1.6/i,0),this.renderer.setRenderTarget(this.bloomRT2),this.renderer.render(this.quadScene,this.quadCamera),this.blurPassMat.uniforms.tDiffuse.value=this.bloomRT2.texture,this.blurPassMat.uniforms.uDirection.value.set(0,1.6/n),this.renderer.setRenderTarget(this.bloomRT1),this.renderer.render(this.quadScene,this.quadCamera),this.quadMesh.material=this.compositeMat;const s=this.compositeMat.uniforms;s.tScene.value=this.sceneRT.texture,s.tBloom.value=this.bloomRT1.texture,s.uTime.value=this.elapsedTime,s.uChroma.value=this.chromaStrength,s.uFlash.value=this.flashStrength,s.uSpeedLines.value=this.speedLinesStrength,s.uImpactCenter.value.copy(this.impactCenter);let r=0,o=1,l=this.impactSeed;if(this.impactTimer>0&&this.impactStyle!=="none"){const c=1-this.impactTimer/Math.max(.001,this.impactDuration);this.impactStyle==="halftone"?c<.25?r=1:c<.44?(r=2,l+=3.7):c<.78?(r=3,l+=c>.62?11.4:7.1):(r=4,o=1-(c-.78)/.22):c<.34?r=1:c<.76?(r=3,l+=6.3):(r=4,o=1-(c-.76)/.24)}s.uImpactMode.value=r,s.uImpactFade.value=te.clamp(o,0,1),s.uImpactSeed.value=l,this.renderer.setRenderTarget(null),this.renderer.render(this.quadScene,this.quadCamera)}dispose(){this.sceneRT.dispose(),this.bloomRT1.dispose(),this.bloomRT2.dispose(),this.brightPassMat.dispose(),this.blurPassMat.dispose(),this.compositeMat.dispose()}}class Jm{arenaHalfSize=260;obstacles=[];skyMesh;skyMat;hemiLight;sunLight;fog;floorMat;constructor(e,t=!1){this.hemiLight=new ru(13624575,6778749,.94),e.add(this.hemiLight),this.sunLight=new cu(16775148,1.6),this.sunLight.position.set(110,185,85),this.sunLight.castShadow=!0;const i=t?1024:2048;this.sunLight.shadow.mapSize.set(i,i),this.sunLight.shadow.camera.near=15,this.sunLight.shadow.camera.far=560;const n=220;this.sunLight.shadow.camera.left=-n,this.sunLight.shadow.camera.right=n,this.sunLight.shadow.camera.top=n,this.sunLight.shadow.camera.bottom=-n,this.sunLight.shadow.bias=-5e-4,e.add(this.sunLight),this.fog=new Or(10139092,.00125),e.fog=this.fog,this.skyMat=new Je({side:It,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uSeaCol:{value:new ye(.22,.36,.54)},uHorizonCol:{value:new ye(.72,.83,.95)},uMidSky:{value:new ye(.29,.49,.77)},uZenithCol:{value:new ye(.17,.35,.65)},uCloudShade:{value:new ye(.72,.8,.9)},uCloudLit:{value:new ye(.99,.99,1)},uSunDir:{value:new y(.48,.76,.38).normalize()},uSunCol:{value:new ye(1,.96,.86)},uSunStrength:{value:.32},uEclipse:{value:0}},vertexShader:`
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
            // Crisp ocean horizon strip
            sky = mix(uSeaCol * 0.84, uSeaCol, smoothstep(-0.22, 0.032, y));
          } else {
            float skyY = (y - 0.032) / 0.968;
            sky = mix(uHorizonCol, uMidSky, smoothstep(0.0, 0.24, skyY));
            sky = mix(sky, uZenithCol, smoothstep(0.24, 0.85, skyY));

            // Subtle crisp stars during Eclipse Night theme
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
            // Iconic anime Solar Eclipse dark disc + radiant violet-gold corona ring!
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
      `}),this.skyMesh=new le(new ni(950,32,20),this.skyMat),e.add(this.skyMesh);const s=this.createGridTexture(),r=new Zt(this.arenaHalfSize*2,this.arenaHalfSize*2);this.floorMat=new ai({map:s,roughness:.88,metalness:.04,color:14604754});const o=new le(r,this.floorMat);o.rotation.x=-Math.PI/2,o.receiveShadow=!0,e.add(o),this.buildMonoliths(e)}setTheme(e){const t=this.skyMat.uniforms;e==="sunset"?(t.uSeaCol.value.setRGB(.28,.16,.24),t.uHorizonCol.value.setRGB(1,.56,.28),t.uMidSky.value.setRGB(.72,.28,.38),t.uZenithCol.value.setRGB(.16,.14,.34),t.uCloudShade.value.setRGB(.46,.24,.34),t.uCloudLit.value.setRGB(1,.78,.46),t.uSunDir.value.set(.68,.24,-.68).normalize(),t.uSunCol.value.setRGB(1,.78,.42),t.uSunStrength.value=.85,t.uEclipse.value=0,this.hemiLight.color.setHex(16758914),this.hemiLight.groundColor.setHex(4864070),this.hemiLight.intensity=.92,this.sunLight.color.setHex(16752726),this.sunLight.intensity=1.85,this.sunLight.position.set(165,68,-145),this.fog.color.setHex(12085340),this.fog.density=.00145,this.floorMat.color.setHex(13216672)):e==="eclipse"?(t.uSeaCol.value.setRGB(.05,.06,.14),t.uHorizonCol.value.setRGB(.16,.12,.3),t.uMidSky.value.setRGB(.07,.07,.2),t.uZenithCol.value.setRGB(.02,.02,.09),t.uCloudShade.value.setRGB(.08,.07,.18),t.uCloudLit.value.setRGB(.28,.22,.46),t.uSunDir.value.set(.08,.42,-.9).normalize(),t.uSunCol.value.setRGB(.88,.65,1),t.uSunStrength.value=.45,t.uEclipse.value=1,this.hemiLight.color.setHex(7239864),this.hemiLight.groundColor.setHex(1777196),this.hemiLight.intensity=.72,this.sunLight.color.setHex(12568831),this.sunLight.intensity=1.05,this.sunLight.position.set(45,130,-170),this.fog.color.setHex(1775668),this.fog.density=.00165,this.floorMat.color.setHex(7304328)):(t.uSeaCol.value.setRGB(.22,.36,.54),t.uHorizonCol.value.setRGB(.72,.83,.95),t.uMidSky.value.setRGB(.29,.49,.77),t.uZenithCol.value.setRGB(.17,.35,.65),t.uCloudShade.value.setRGB(.72,.8,.9),t.uCloudLit.value.setRGB(.99,.99,1),t.uSunDir.value.set(.48,.76,.38).normalize(),t.uSunCol.value.setRGB(1,.96,.86),t.uSunStrength.value=.32,t.uEclipse.value=0,this.hemiLight.color.setHex(13624575),this.hemiLight.groundColor.setHex(6778749),this.hemiLight.intensity=.94,this.sunLight.color.setHex(16775148),this.sunLight.intensity=1.6,this.sunLight.position.set(110,185,85),this.fog.color.setHex(10139092),this.fog.density=.00125,this.floorMat.color.setHex(14604754))}createGridTexture(){const t=document.createElement("canvas");t.width=512,t.height=512;const i=t.getContext("2d");i.fillStyle="#d8d3cb",i.fillRect(0,0,512,512),i.fillStyle="rgba(0,0,0,0.018)";for(let r=0;r<600;r++)i.fillRect(Math.random()*512,Math.random()*512,2,2);i.strokeStyle="rgba(70, 76, 88, 0.22)",i.lineWidth=2;const n=512/4;for(let r=0;r<=4;r++){const o=r*n;i.beginPath(),i.moveTo(o,0),i.lineTo(o,512),i.stroke(),i.beginPath(),i.moveTo(0,o),i.lineTo(512,o),i.stroke()}i.strokeStyle="rgba(55, 62, 74, 0.34)",i.lineWidth=4,i.strokeRect(0,0,512,512);const s=new Gr(t);return s.wrapS=is,s.wrapT=is,s.repeat.set(64,64),s.anisotropy=8,s}buildMonoliths(e){const t=new ai({color:4541529,roughness:.78,metalness:.08}),i=new ai({color:3423046,roughness:.82,metalness:.06}),n=(u,p,g,v,m,f,x=t)=>{const M=new le(new xt(v,m,f),x);M.position.set(u,p+m*.5,g),M.castShadow=!0,M.receiveShadow=!0,e.add(M);const _=new yi().setFromObject(M);return this.obstacles.push({box:_,center:new y(u,p+m*.5,g),size:new y(v,m,f),mesh:M}),M};n(0,0,-112,26,48,22,t),n(-19,36,-112,22,20,22,i),n(64,0,-96,22,76,22,t),n(-68,0,-84,24,62,24,i);const s=[[-52,0,-28,24,34,20,i===i],[-52,0,-10,24,9,16,!0],[54,0,-34,18,32,18,!1],[34,0,-64,15,14,15,!0],[-34,0,-68,16,18,16,!1],[36,0,12,16,12,16,!0],[-42,0,28,18,15,18,!1],[22,0,-18,11,7.5,11,!1],[-26,0,8,12,8,12,!0],[18,0,44,14,10,14,!1],[-115,0,-72,28,68,26,!1],[-122,0,16,26,52,26,!0],[-98,0,92,30,64,28,!1],[112,0,-54,28,66,28,!0],[120,0,32,24,48,24,!1],[94,0,104,28,72,26,!0],[0,0,122,34,38,24,!1],[-48,0,108,22,28,22,!0],[48,0,96,20,24,20,!1],[-86,0,-135,32,54,26,!0],[88,0,-140,30,58,28,!1]];for(const[u,p,g,v,m,f,x]of s)n(u,p,g,v,m,f,x?i:t);const r=new ai({color:5726062,roughness:.76,metalness:.09}),o=new ai({color:2501428,roughness:.85,metalness:.1}),l=[[-18,-2,5.6,30],[18,-2,5.6,32],[-26,-34,6,36],[26,-34,6,34],[-21,28,5.4,26],[21,28,5.4,28]];for(const[u,p,g,v]of l){const m=new le(new xt(g,v,g),r);m.position.set(u,v*.5,p),m.castShadow=!0,m.receiveShadow=!0;const f=new xt(g+.18,.55,g+.18),x=new le(f,o);x.position.y=-v*.18;const M=new le(f,o);M.position.y=v*.18,m.add(x,M),e.add(m);const _=new yi().setFromObject(m);this.obstacles.push({box:_,center:new y(u,v*.5,p),size:new y(g,v,g),mesh:m,breakable:!0,intact:!0,hp:90,maxHp:90})}const c=new os(0,1,1,4),h=[[34,14,-64,15,10],[-42,15,28,18,12],[48,24,96,20,14],[-74,0,-48,20,16],[78,0,-12,22,18]];for(const[u,p,g,v,m]of h){const f=new le(c,i);f.position.set(u,p+m*.5,g),f.rotation.y=Math.PI*.25,f.scale.set(v*.72,m,v*.72),f.castShadow=!0,f.receiveShadow=!0,e.add(f)}const d=[[-155,22,-32,24,58,24,.24],[158,26,-86,24,68,24,-.2],[-58,18,-162,28,42,28,.34],[62,20,152,26,48,26,-.26]];for(const[u,p,g,v,m,f,x]of d){const M=new le(new xt(v,m,f),i);M.position.set(u,p,g),M.rotation.z=x,M.castShadow=!0,M.receiveShadow=!0,e.add(M)}}update(e){this.skyMat.uniforms.uTime.value+=e}sampleGroundSurfaceHeight(e,t=5.2){let i=-1,n=!1;e.y<=t&&(i=0);const s=1.35;for(let r=0;r<this.obstacles.length;r++){const o=this.obstacles[r];if(o.intact===!1)continue;const l=o.box;if(e.x>=l.min.x-s&&e.x<=l.max.x+s&&e.z>=l.min.z-s&&e.z<=l.max.z+s){const c=l.max.y,h=e.y-c;h>=-.75&&h<=t&&c>i&&(i=c,n=!0)}}return i<0?null:{y:i,onObstacleRoof:n}}findNearestWall(e,t=4){let i=t,n=null,s=null;const r=new y;for(let o=0;o<this.obstacles.length;o++){const l=this.obstacles[o];if(l.intact===!1)continue;const c=l.box;if(e.y<c.min.y-.5||e.y>c.max.y+.8)continue;c.clampPoint(e,r);const h=e.x-r.x,d=e.z-r.z,u=Math.hypot(h,d);if(u<.001||u>=i||Math.abs(e.y-r.y)>1.6)continue;const p=new y;Math.abs(h)>=Math.abs(d)?p.set(h>0?1:-1,0,0):p.set(0,0,d>0?1:-1),i=u,n=r.clone(),s=p}return!n||!s?null:{point:n,normal:s,distance:i}}resolveSphereCollision(e,t,i,n){let s=!1;const r=new y;e.y<i&&(e.y=i,t.y<0&&(t.y=0),r.set(0,1,0),s=!0);const o=this.arenaHalfSize-14;e.y>165&&(e.y=165,t.y>0&&(t.y=0)),e.x<-o?(e.x=-o,t.x<0&&(t.x=0),r.set(1,0,0),s=!0):e.x>o&&(e.x=o,t.x>0&&(t.x=0),r.set(-1,0,0),s=!0),e.z<-o?(e.z=-o,t.z<0&&(t.z=0),r.set(0,0,1),s=!0):e.z>o&&(e.z=o,t.z>0&&(t.z=0),r.set(0,0,-1),s=!0);const l=new y,c=new y;for(let h=0;h<this.obstacles.length;h++){const d=this.obstacles[h];if(d.intact===!1)continue;const u=d.box;u.clampPoint(e,l),c.subVectors(e,l);const p=c.lengthSq();if(p<i*i){if(p>1e-6){const g=Math.sqrt(p);c.divideScalar(g),e.addScaledVector(c,i-g);const v=t.dot(c);v<0&&t.addScaledVector(c,-v),r.copy(c)}else{const g=Math.abs(e.x-u.min.x),v=Math.abs(u.max.x-e.x),m=Math.abs(u.max.y-e.y),f=Math.abs(e.z-u.min.z),x=Math.abs(u.max.z-e.z),M=Math.min(g,v,m,f,x);M===m?(e.y=u.max.y+i,r.set(0,1,0)):M===g?(e.x=u.min.x-i,r.set(-1,0,0)):M===v?(e.x=u.max.x+i,r.set(1,0,0)):M===f?(e.z=u.min.z-i,r.set(0,0,-1)):(e.z=u.max.z+i,r.set(0,0,1))}s=!0}}return s&&n&&n.copy(r),s}raycast(e,t,i){let n=i,s=null,r=!1;if(t.y<-1e-5&&e.y>=0){const h=-e.y/t.y;h>=0&&h<n&&(n=h,s=new y(0,1,0),r=!0)}const o=Math.abs(t.x)>1e-6?1/t.x:1e9,l=Math.abs(t.y)>1e-6?1/t.y:1e9,c=Math.abs(t.z)>1e-6?1/t.z:1e9;for(let h=0;h<this.obstacles.length;h++){const d=this.obstacles[h];if(d.intact===!1)continue;const u=d.box,p=(u.min.x-e.x)*o,g=(u.max.x-e.x)*o,v=(u.min.y-e.y)*l,m=(u.max.y-e.y)*l,f=(u.min.z-e.z)*c,x=(u.max.z-e.z)*c,M=Math.min(p,g),_=Math.max(p,g),A=Math.min(v,m),E=Math.max(v,m),C=Math.min(f,x),P=Math.max(f,x),T=Math.max(M,A,C),S=Math.min(_,E,P);S>=0&&T<=S&&T>=0&&T<n&&(n=T,r=!1,T===M?s=new y(t.x>0?-1:1,0,0):T===A?s=new y(0,t.y>0?-1:1,0):s=new y(0,0,t.z>0?-1:1))}return s?{point:e.clone().addScaledVector(t,n),normal:s,distance:n,isGround:r}:null}damageBreakableNear(e,t,i){const n=[],s=new y,r=t*t;for(let o=0;o<this.obstacles.length;o++){const l=this.obstacles[o];!l.breakable||l.intact===!1||(l.box.clampPoint(e,s),s.distanceToSquared(e)<=r&&(l.hp=(l.hp??90)-i,l.hp<=0&&(l.intact=!1,l.mesh.visible=!1,n.push(l))))}return n}resetBreakables(){for(let e=0;e<this.obstacles.length;e++){const t=this.obstacles[e];t.breakable&&(t.intact=!0,t.hp=t.maxHp??90,t.mesh.visible=!0)}}}const ll=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Qm=`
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
`,e0=`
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
`;function t0(){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d");t.clearRect(0,0,256,256);const i=[[128,126,98,.42],[84,118,72,.36],[172,122,74,.36],[126,86,66,.32],[112,164,70,.3],[158,158,62,.28],[82,154,56,.26],[128,128,56,.34]];for(const[s,r,o,l]of i){const c=t.createRadialGradient(s,r,o*.1,s,r,o);c.addColorStop(0,`rgba(255, 255, 255, ${l})`),c.addColorStop(.55,`rgba(232, 230, 226, ${l*.65})`),c.addColorStop(1,"rgba(205, 202, 198, 0)"),t.fillStyle=c,t.beginPath(),t.arc(s,r,o,0,Math.PI*2),t.fill()}const n=new Gr(e);return n.needsUpdate=!0,n}class i0{maxStaticSlabs=960;maxFlyingChunks=380;maxEdgeBlocks=48;maxDustPuffs=240;scene;staticMesh;flyingMesh;edgeBlockMesh;dustSprites=[];dustTex;ringGeo;decalGeo;groundRings=[];scorchDecals=[];staticSlabs=[];flyingChunks=[];edgeBlocks=[];dustPuffs=[];dummy=new ft;zeroScaleMatrix=new je().makeScale(0,0,0);constructor(e){this.scene=e;const t=typeof window<"u"&&(window.matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0),i=new xt(1.12,.96,1.12),n=new ai({color:1777189,roughness:.86,metalness:.08,flatShading:!0});this.staticMesh=new yn(i,n,this.maxStaticSlabs),this.staticMesh.castShadow=!t,this.staticMesh.receiveShadow=!0,this.staticMesh.frustumCulled=!1,e.add(this.staticMesh);const s=new xt(.94,.9,.94);this.flyingMesh=new yn(s,n,this.maxFlyingChunks),this.flyingMesh.castShadow=!t,this.flyingMesh.receiveShadow=!1,this.flyingMesh.frustumCulled=!1,e.add(this.flyingMesh);const r=new xt(1.9,1.48,1.9),o=new ai({color:3883599,roughness:.8,metalness:.08,flatShading:!0});this.edgeBlockMesh=new yn(r,o,this.maxEdgeBlocks),this.edgeBlockMesh.castShadow=!t,this.edgeBlockMesh.receiveShadow=!0,this.edgeBlockMesh.frustumCulled=!1,e.add(this.edgeBlockMesh),this.ringGeo=new Zt(2,2),this.ringGeo.rotateX(-Math.PI/2),this.decalGeo=new Zt(2,2),this.dustTex=t0();for(let l=0;l<this.maxDustPuffs;l++){const c=new zr({map:this.dustTex,transparent:!0,opacity:0,depthWrite:!1,color:13223100}),h=new Ql(c);h.visible=!1,h.renderOrder=6,e.add(h),this.dustSprites.push(h),this.dustPuffs.push({active:!1,pos:new y,vel:new y,startScale:1,maxScale:4,rot:0,rotSpeed:0,age:0,maxAge:1,baseAlpha:.5,flatGround:!1,color:13223100})}for(let l=0;l<this.maxStaticSlabs;l++)this.staticMesh.setMatrixAt(l,this.zeroScaleMatrix);this.staticMesh.instanceMatrix.needsUpdate=!0;for(let l=0;l<this.maxFlyingChunks;l++)this.flyingChunks.push({active:!1,pos:new y,vel:new y,rot:new bt,angVel:new y,scale:new y(1,1,1),age:0,maxAge:3}),this.flyingMesh.setMatrixAt(l,this.zeroScaleMatrix);this.flyingMesh.instanceMatrix.needsUpdate=!0;for(let l=0;l<this.maxEdgeBlocks;l++)this.edgeBlocks.push({active:!1,pos:new y,vel:new y,rot:new bt,angVel:new y,scale:new y(1,1,1),age:0,maxAge:6}),this.edgeBlockMesh.setMatrixAt(l,this.zeroScaleMatrix);this.edgeBlockMesh.instanceMatrix.needsUpdate=!0}spawnCrater(e,t,i=7.5){const n=t.clone().normalize(),s=Math.abs(n.y)<.45,r=Math.abs(n.y)>.9?new y(1,0,0):new y(0,1,0),o=new y().crossVectors(n,r).normalize(),l=new y().crossVectors(n,o).normalize(),c=s?i*1.15:i*1.48,h=Math.min(48,Math.max(18,Math.floor(c*(s?2.6:3.4))));for(let p=0;p<h;p++){const g=p/h,v=g<.22,m=g>=.22&&g<.72,f=p/h*Math.PI*2+(Math.random()-.5)*.42,x=o.clone().multiplyScalar(Math.cos(f)).addScaledVector(l,Math.sin(f)),M=v?c*(.08+Math.random()*.34):m?c*(.46+Math.random()*.42):c*(.85+Math.random()*.48),_=s?.26+Math.random()*.85:m?.95+Math.random()*1.85:.42+Math.random()*.95,A=e.clone().addScaledVector(x,M).addScaledVector(n,_),E=new y().crossVectors(n,x).normalize(),C=new At().setFromUnitVectors(new y(0,1,0),n),P=new At().setFromAxisAngle(E,.28+Math.random()*.82),T=new At().setFromAxisAngle(n,Math.random()*Math.PI*2);C.premultiply(P).multiply(T);const S=v?1.15+Math.random()*1.25:m?2.1+Math.random()*2.15:1.55+Math.random()*1.65,D=new y(S*(.85+Math.random()*.58),S*(s?.6+Math.random()*.48:.85+Math.random()*.56),S*(.85+Math.random()*.58));this.addStaticSlab({pos:A,quat:C,scale:D,age:0,maxAge:30+Math.random()*14})}const d=Math.min(44,Math.max(18,Math.floor(i*4)));for(let p=0;p<d;p++){const g=Math.random()*Math.PI*2;if(s){const v=.35+Math.random()*.65,m=n.clone().multiplyScalar(.85+Math.random()*.5).addScaledVector(o,Math.cos(g)*v).addScaledVector(l,Math.sin(g)*v).add(new y(0,.18+Math.random()*.5,0)).normalize(),f=16+Math.random()*30,M=p<d*.38?.55+Math.random()*.65:1.35+Math.random()*1.85;this.spawnFlyingChunk(e.clone().addScaledVector(n,.8+Math.random()*1.2),m.multiplyScalar(f),new y(M*(.85+Math.random()*.45),M*(.78+Math.random()*.45),M*(.85+Math.random()*.45)),2.6+Math.random()*1.5)}else{const v=p<d*.38,m=v?.16+Math.random()*.28:.45+Math.random()*.65,f=n.clone().multiplyScalar(v?1:.65+Math.random()*.45).addScaledVector(o,Math.cos(g)*m).addScaledVector(l,Math.sin(g)*m).normalize(),x=v?26+Math.random()*28:16+Math.random()*26,M=v?.65+Math.random()*.8:1.45+Math.random()*1.95;this.spawnFlyingChunk(e.clone().addScaledVector(n,.7+Math.random()*1.2),f.multiplyScalar(x),new y(M*(.85+Math.random()*.45),M*(.8+Math.random()*.45),M*(.85+Math.random()*.45)),2.8+Math.random()*1.8)}}const u=Math.min(22,Math.max(12,Math.floor(i*2.1)));for(let p=0;p<u;p++){const g=p/u*Math.PI*2+(Math.random()-.5)*.25,v=o.clone().multiplyScalar(Math.cos(g)).addScaledVector(l,Math.sin(g)),m=e.clone().addScaledVector(v,i*(.28+Math.random()*.42)).addScaledVector(n,s?.9+Math.random()*1.4:.75+Math.random()*1),f=v.multiplyScalar((s?8:7.5)+Math.random()*11).addScaledVector(n,s?5.5+Math.random()*6.5:1.6+Math.random()*3.4);this.spawnDust(m,f,i*.48,i*(1.42+Math.random()*.85),1.15+Math.random()*.75,s?.52:.56,!s,s?14276046:14077893)}if(s||this.spawnGroundDustRing(e,Math.max(0,e.y),Math.max(16,i*3.1)),i>=4.5&&(s||e.y>=4)){const p=Math.min(7,Math.max(3,Math.floor(i*.72)));this.spawnMonolithEdgeCollapse(e,n,p)}i>=4.2&&this.spawnScorchDecal(e,n,i*1.15)}spawnScorchDecal(e,t,i=6.5){const n=t.clone().normalize(),s=new Je({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:st,uniforms:{uAge:{value:0},uMaxAge:{value:9.5+Math.random()*2.5},uSeed:{value:Math.random()*50}},vertexShader:ll,fragmentShader:e0}),r=new le(this.decalGeo,s);if(r.position.copy(e).addScaledVector(n,.16),r.quaternion.setFromUnitVectors(new y(0,0,1),n),r.rotateZ(Math.random()*Math.PI*2),r.scale.setScalar(i),r.renderOrder=4,this.scene.add(r),this.scorchDecals.push({mesh:r,mat:s,age:0,maxAge:s.uniforms.uMaxAge.value}),this.scorchDecals.length>22){const o=this.scorchDecals.shift();this.scene.remove(o.mesh),o.mat.dispose()}}shatterPillar(e,t){const i=new y(e.x,.2,e.z);this.spawnCrater(i,new y(0,1,0),Math.max(7.5,t.x*1.35));for(let n=0;n<32;n++){const s=Math.random(),r=e.x+(Math.random()-.5)*t.x,o=Math.max(1.2,s*t.y),l=e.z+(Math.random()-.5)*t.z,c=new y(r-e.x,.25+Math.random()*.65,l-e.z);c.lengthSq()<.01&&c.set(Math.random()-.5,.5,Math.random()-.5),c.normalize();const h=12+Math.random()*24,d=1.2+Math.random()*1.65;this.spawnFlyingChunk(new y(r,o,l),c.multiplyScalar(h),new y(d,d*(.8+Math.random()*.45),d),2.8+Math.random()*1.8)}for(let n=0;n<3;n++){const s=new y(e.x,t.y*(.28+n*.28),e.z),r=new y(Math.random()-.5,.25,Math.random()-.5).normalize();this.spawnMonolithEdgeCollapse(s,r,5)}for(let n=0;n<10;n++){const s=2+n/9*t.y*.92;this.spawnDust(new y(e.x+(Math.random()-.5)*t.x*.8,s,e.z+(Math.random()-.5)*t.z*.8),new y((Math.random()-.5)*14,3+Math.random()*6,(Math.random()-.5)*14),4.5,15.5,1.75+Math.random()*.7,.58,!1,14078408)}}spawnMonolithEdgeCollapse(e,t,i=5){const n=t.clone().normalize(),s=Math.abs(n.y)<.45,r=Math.abs(n.y)>.9?new y(1,0,0):new y(0,1,0),o=new y().crossVectors(n,r).normalize();for(let l=0;l<i;l++){let c=null,h=this.edgeBlocks[0];for(const v of this.edgeBlocks){if(!v.active){c=v;break}v.age>h.age&&(h=v)}const d=c??h,u=(Math.random()-.5)*6.5,p=s?(Math.random()-.35)*5:Math.random()*1.4;d.active=!0,d.pos.copy(e).addScaledVector(n,.9+Math.random()*1.1).addScaledVector(o,u).add(new y(0,p,0));const g=s?8+Math.random()*15:6+Math.random()*12;d.vel.copy(n).multiplyScalar(g).addScaledVector(o,(Math.random()-.5)*11).add(new y(0,s?2+Math.random()*8:8+Math.random()*10,0)),d.rot.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI),d.angVel.set((Math.random()-.5)*4.8,(Math.random()-.5)*4.8,(Math.random()-.5)*4.8),d.scale.set(.95+Math.random()*1.05,.78+Math.random()*.85,.95+Math.random()*1.05),d.age=0,d.maxAge=5.4+Math.random()*2.2}}spawnGroundDustRing(e,t=0,i=24){const n=new Je({transparent:!0,depthWrite:!1,side:st,uniforms:{uProgress:{value:0},uSeed:{value:Math.random()*50}},vertexShader:ll,fragmentShader:Qm}),s=new le(this.ringGeo,n);s.position.set(e.x,t+.22,e.z),s.rotation.y=Math.random()*Math.PI*2;const r=Math.max(2.8,i*.22);if(s.scale.setScalar(r),s.renderOrder=5,this.scene.add(s),this.groundRings.push({mesh:s,mat:n,age:0,maxAge:1.55,startScale:r,maxScale:i}),this.groundRings.length>10){const o=this.groundRings.shift();this.scene.remove(o.mesh),o.mat.dispose()}}spawnSkimDebris(e,t,i=1,n=0){const s=new y(t.x,0,t.z);if(s.lengthSq()<1)return;const r=s.normalize(),o=new y(-r.z,0,r.x),l=te.clamp(i,.5,2),c=n>.5;for(let u=0;u<(l>.9?2:1);u++){const p=new y(e.x+o.x*(Math.random()-.5)*4.4-r.x*(u*1.8+Math.random()*1.3),n+.38+Math.random()*.48,e.z+o.z*(Math.random()-.5)*4.4-r.z*(u*1.8+Math.random()*1.3)),g=new At().setFromEuler(new bt((Math.random()-.5)*1,Math.random()*Math.PI*2,(Math.random()-.5)*1)),v=(1.35+Math.random()*1.35)*(.82+l*.24);this.addStaticSlab({pos:p,quat:g,scale:new y(v*1.2,v*.62,v*1.2),age:0,maxAge:28+Math.random()*12})}const h=l>.95?2:1;for(let u=0;u<h;u++)for(const p of[-1,1]){const g=u===1,v=g?(4.8+Math.random()*3.8)*(.82+l*.26):(2.6+Math.random()*2.5)*(.82+l*.26),m=-u*1.9-Math.random()*1.8,f=g?.55+Math.random()*1.15:.95+Math.random()*(1.85*Math.min(1.4,l)),x=new y(e.x+o.x*p*v+r.x*m,n+f,e.z+o.z*p*v+r.z*m),M=new At().setFromEuler(new bt((Math.random()-.5)*1.4,Math.random()*Math.PI*2,p*(.35+Math.random()*.65))),_=(g?1.45+Math.random()*1.55:1.85+Math.random()*2.15)*(.82+l*.26),A=new y(_*(.88+Math.random()*.5),_*(.82+Math.random()*.52),_*(.88+Math.random()*.5));this.addStaticSlab({pos:x,quat:M,scale:A,age:0,maxAge:28+Math.random()*12})}const d=Math.max(5,Math.floor((c?7.5:5.8)*l));for(let u=0;u<d;u++){const p=u%2===0?1:-1,g=u>=d*.58,v=new y(e.x+o.x*p*(1.8+Math.random()*3),n+.8+Math.random()*1.4,e.z+o.z*p*(1.8+Math.random()*3)),m=c?6+Math.random()*16:-(2+Math.random()*8),f=o.clone().multiplyScalar(p*(11.5+Math.random()*18.5)*l).addScaledVector(r,m).add(new y(0,(g?9:13.5)+Math.random()*16*l,0)),x=g?.65+Math.random()*.72:1.35+Math.random()*1.85;this.spawnFlyingChunk(v,f,new y(x,x*(.85+Math.random()*.4),x*(.88+Math.random()*.4)),c?2.8+Math.random()*1.4:1.9+Math.random()*1.2)}this.spawnDust(new y(e.x,n+1.45,e.z),r.clone().multiplyScalar(-4.5).add(new y(0,1.4,0)),3.8*l,10.8*l,1.1+Math.random()*.4,.56,!c,14604495);for(const u of[-1,1]){const p=new y(e.x+o.x*u*(4.2+Math.random()*2.6),n+1.5+Math.random()*1.1,e.z+o.z*u*(4.2+Math.random()*2.6)),g=o.clone().multiplyScalar(u*(12.5+Math.random()*12.5)*l).addScaledVector(r,-(2+Math.random()*5.5)).add(new y(0,1.8+Math.random()*2.6,0));this.spawnDust(p,g,4.8*l,16.8*l,1.35+Math.random()*.7,.5,!c,13355202)}}spawnWallScrape(e,t,i,n=1){const s=t.clone().normalize(),r=te.clamp(n,.6,2),o=Math.abs(s.y)>.9?new y(1,0,0):new y(0,1,0),l=new y().crossVectors(s,o).normalize(),c=Math.max(4,Math.floor(6*r));for(let h=0;h<c;h++){const d=(Math.random()-.5)*2,u=s.clone().multiplyScalar((9+Math.random()*15)*r).addScaledVector(l,d*(6+Math.random()*10)).add(new y(0,(Math.random()-.35)*14+i.y*.25,0)),p=.88+Math.random()*1.45;this.spawnFlyingChunk(e.clone().addScaledVector(s,.55),u,new y(p,p*.88,p),2.3+Math.random()*1.3)}for(let h=0;h<3;h++){const d=s.clone().multiplyScalar(4.5+Math.random()*6.5).addScaledVector(l,(Math.random()-.5)*8).add(new y(0,1.5+Math.random()*3,0));this.spawnDust(e.clone().addScaledVector(s,.6),d,2.4*r,8.2*r,.95+Math.random()*.45,.52,!1,14210253)}}spawnDust(e,t,i,n,s,r=.5,o=!1,l=13223100){for(let c=0;c<this.dustPuffs.length;c++){const h=this.dustPuffs[c];if(!h.active){h.active=!0,h.pos.copy(e),h.vel.copy(t),h.startScale=i,h.maxScale=n,h.rot=Math.random()*Math.PI*2,h.rotSpeed=(Math.random()-.5)*1.15,h.age=0,h.maxAge=s,h.baseAlpha=r,h.flatGround=o,h.color=l;return}}}addStaticSlab(e){this.staticSlabs.length>=this.maxStaticSlabs&&this.staticSlabs.shift(),this.staticSlabs.push(e)}spawnFlyingChunk(e,t,i,n){for(let s=0;s<this.flyingChunks.length;s++){const r=this.flyingChunks[s];if(!r.active){r.active=!0,r.pos.copy(e),r.vel.copy(t),r.rot.set(Math.random()*6,Math.random()*6,Math.random()*6),r.angVel.set((Math.random()-.5)*11,(Math.random()-.5)*11,(Math.random()-.5)*11),r.scale.copy(i),r.age=0,r.maxAge=n;return}}}update(e){let t=!1;for(let s=this.staticSlabs.length-1;s>=0;s--){const r=this.staticSlabs[s];r.age+=e,r.age>=r.maxAge&&(this.staticSlabs.splice(s,1),t=!0)}if(t||this.staticSlabs.length>0){for(let s=0;s<this.staticSlabs.length;s++){const r=this.staticSlabs[s],o=r.age>r.maxAge-1.5?Math.max(0,(r.maxAge-r.age)/1.5):1,l=Math.min(1,r.age/.06),c=o*l;this.dummy.position.copy(r.pos),this.dummy.quaternion.copy(r.quat),this.dummy.scale.copy(r.scale).multiplyScalar(c),this.dummy.updateMatrix(),this.staticMesh.setMatrixAt(s,this.dummy.matrix)}for(let s=this.staticSlabs.length;s<this.maxStaticSlabs;s++)this.staticMesh.setMatrixAt(s,this.zeroScaleMatrix);this.staticMesh.instanceMatrix.needsUpdate=!0}let i=0;for(let s=0;s<this.flyingChunks.length;s++){const r=this.flyingChunks[s];if(!r.active)continue;if(r.age+=e,r.age>=r.maxAge){r.active=!1;continue}r.vel.y-=34*e,r.pos.addScaledVector(r.vel,e),r.pos.y<r.scale.y*.45&&(r.pos.y=r.scale.y*.45,r.vel.y=Math.abs(r.vel.y)*.28,r.vel.x*=.68,r.vel.z*=.68,r.angVel.multiplyScalar(.68)),r.rot.x+=r.angVel.x*e,r.rot.y+=r.angVel.y*e,r.rot.z+=r.angVel.z*e;const o=r.age>r.maxAge-.55?Math.max(0,(r.maxAge-r.age)/.55):1;this.dummy.position.copy(r.pos),this.dummy.rotation.copy(r.rot),this.dummy.scale.copy(r.scale).multiplyScalar(o),this.dummy.updateMatrix(),this.flyingMesh.setMatrixAt(i++,this.dummy.matrix)}for(let s=i;s<this.maxFlyingChunks;s++)this.flyingMesh.setMatrixAt(s,this.zeroScaleMatrix);this.flyingMesh.instanceMatrix.needsUpdate=!0;let n=0;for(let s=0;s<this.edgeBlocks.length;s++){const r=this.edgeBlocks[s];if(!r.active)continue;if(r.age+=e,r.age>=r.maxAge){r.active=!1;continue}const o=r.vel.y;r.vel.y-=42*e,r.pos.addScaledVector(r.vel,e);const l=r.scale.y*.74;r.pos.y<l&&(r.pos.y=l,o<-14&&this.spawnDust(new y(r.pos.x,.7,r.pos.z),new y((Math.random()-.5)*5,2.2,(Math.random()-.5)*5),1.8,5.8,.95,.46,!0,13157307),r.vel.y=Math.abs(r.vel.y)*.22,r.vel.y<1.8&&(r.vel.y=0),r.vel.x*=.58,r.vel.z*=.58,r.angVel.multiplyScalar(.55)),r.rot.x+=r.angVel.x*e,r.rot.y+=r.angVel.y*e,r.rot.z+=r.angVel.z*e;const c=r.age>r.maxAge-.8?Math.max(0,(r.maxAge-r.age)/.8):1;this.dummy.position.copy(r.pos),this.dummy.rotation.copy(r.rot),this.dummy.scale.copy(r.scale).multiplyScalar(c),this.dummy.updateMatrix(),this.edgeBlockMesh.setMatrixAt(n++,this.dummy.matrix)}for(let s=n;s<this.maxEdgeBlocks;s++)this.edgeBlockMesh.setMatrixAt(s,this.zeroScaleMatrix);this.edgeBlockMesh.instanceMatrix.needsUpdate=!0;for(let s=0;s<this.dustPuffs.length;s++){const r=this.dustPuffs[s],o=this.dustSprites[s];if(!r.active){o.visible=!1;continue}if(r.age+=e,r.age>=r.maxAge){r.active=!1,o.visible=!1;continue}r.vel.multiplyScalar(Math.exp(-2.6*e)),r.pos.addScaledVector(r.vel,e),r.flatGround&&r.pos.y<.7&&(r.pos.y=.7),r.rot+=r.rotSpeed*e;const l=r.age/r.maxAge,c=1-Math.pow(1-l,2.5),h=te.lerp(r.startScale,r.maxScale,c),d=l<.14?l/.14*r.baseAlpha:(1-(l-.14)/.86)*r.baseAlpha;o.visible=!0,o.position.copy(r.pos),o.scale.set(h*(r.flatGround?1.55:1),h*(r.flatGround?.72:1),1),o.material.rotation=r.rot,o.material.color.setHex(r.color),o.material.opacity=Math.max(0,d)}for(let s=this.groundRings.length-1;s>=0;s--){const r=this.groundRings[s];if(r.age+=e,r.age>=r.maxAge){this.scene.remove(r.mesh),r.mat.dispose(),this.groundRings.splice(s,1);continue}const o=r.age/r.maxAge,l=1-Math.pow(1-o,2.6);r.mesh.scale.setScalar(te.lerp(r.startScale,r.maxScale,l)),r.mat.uniforms.uProgress.value=o}for(let s=this.scorchDecals.length-1;s>=0;s--){const r=this.scorchDecals[s];if(r.age+=e,r.age>=r.maxAge){this.scene.remove(r.mesh),r.mat.dispose(),this.scorchDecals.splice(s,1);continue}r.mat.uniforms.uAge.value=r.age}}reset(){for(const e of this.groundRings)this.scene.remove(e.mesh),e.mat.dispose();this.groundRings.length=0;for(const e of this.scorchDecals)this.scene.remove(e.mesh),e.mat.dispose();this.scorchDecals.length=0,this.staticSlabs.length=0;for(let e=0;e<this.maxStaticSlabs;e++)this.staticMesh.setMatrixAt(e,this.zeroScaleMatrix);this.staticMesh.instanceMatrix.needsUpdate=!0;for(let e=0;e<this.maxFlyingChunks;e++)this.flyingChunks[e].active=!1,this.flyingMesh.setMatrixAt(e,this.zeroScaleMatrix);this.flyingMesh.instanceMatrix.needsUpdate=!0;for(let e=0;e<this.maxEdgeBlocks;e++)this.edgeBlocks[e].active=!1,this.edgeBlockMesh.setMatrixAt(e,this.zeroScaleMatrix);this.edgeBlockMesh.instanceMatrix.needsUpdate=!0;for(let e=0;e<this.maxDustPuffs;e++)this.dustPuffs[e].active=!1,this.dustSprites[e].visible=!1}}const cl=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,n0=`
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
`,s0=`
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
`;function a0(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");t.clearRect(0,0,128,128);const i=[[64,64,46,.42],[46,58,32,.34],[82,62,34,.34],[62,46,28,.3],[58,80,30,.28]];for(const[s,r,o,l]of i){const c=t.createRadialGradient(s,r,o*.1,s,r,o);c.addColorStop(0,`rgba(255,255,255,${l})`),c.addColorStop(.55,`rgba(220,224,230,${l*.55})`),c.addColorStop(1,"rgba(200,205,212,0)"),t.fillStyle=c,t.beginPath(),t.arc(s,r,o,0,Math.PI*2),t.fill()}const n=new Gr(e);return n.needsUpdate=!0,n}class r0{scene;barriers=[];hitEffects=[];smokePuffs=[];smokeSprites=[];specks=[];quadGeo;wispTex;darkSpeckMesh;brightSpeckMesh;maxSpecks=160;maxSmokePuffs=96;maxPanelsPerTeam=6;dummy=new ft;zeroMat=new je().makeScale(0,0,0);boltCheckCooldown=new Map;elapsedTime=0;lastPattern=-1;constructor(e){this.scene=e,this.quadGeo=new Zt(1,1),this.wispTex=a0();for(let s=0;s<this.maxSmokePuffs;s++){const r=new zr({map:this.wispTex,transparent:!0,opacity:0,depthWrite:!1,color:13949151}),o=new Ql(r);o.visible=!1,o.renderOrder=13,e.add(o),this.smokeSprites.push(o),this.smokePuffs.push({active:!1,pos:new y,vel:new y,startScale:1,maxScale:3,rot:0,rotSpeed:0,age:0,maxAge:.45,baseAlpha:.45,color:13949151})}const t=new xt(.11,.11,.11),i=new nt({color:1447966}),n=new nt({color:16768926,blending:ct,depthWrite:!1});this.darkSpeckMesh=new yn(t,i,this.maxSpecks),this.darkSpeckMesh.frustumCulled=!1,e.add(this.darkSpeckMesh),this.brightSpeckMesh=new yn(t,n,this.maxSpecks),this.brightSpeckMesh.frustumCulled=!1,e.add(this.brightSpeckMesh);for(let s=0;s<this.maxSpecks;s++)this.specks.push({active:!1,pos:new y,vel:new y,age:0,maxAge:.35,size:1,bright:!1}),this.darkSpeckMesh.setMatrixAt(s,this.zeroMat),this.brightSpeckMesh.setMatrixAt(s,this.zeroMat);this.darkSpeckMesh.instanceMatrix.needsUpdate=!0,this.brightSpeckMesh.instanceMatrix.needsUpdate=!0}pickNextPattern(){let e=Math.floor(Math.random()*6);return e===this.lastPattern&&(e=(e+1+Math.floor(Math.random()*4))%6),this.lastPattern=e,e}planDefenseForThreat(e,t,i,n,s,r=7792895){const o=this.boltCheckCooldown.get(t)??0;if(this.elapsedTime<o)return!1;const l=n.length();if(l<1)return!1;const c=n.clone().divideScalar(l),h=e.clone().sub(i),d=h.length();if(d>78||d<2.4)return!1;const u=h.dot(c);if(u<=1.2)return!1;const g=i.clone().addScaledVector(c,u).distanceTo(e);if(g>15.5)return!1;let m=null;for(const I of this.barriers){if(I.shatter||I.team!==s)continue;const B=this.rayHitPanelInfo(i,c,u+2.5,I);if(B){if(B.radialDist<=I.radius*.52)return this.boltCheckCooldown.set(t,this.elapsedTime+(d<16?.12:.32)),I.maxAge=Math.max(I.maxAge,I.age+.62),!1;!m&&B.radialDist<=I.radius*1.22&&I.hitCount===0&&I.age<.45&&(m={barrier:I,hitPt:B.point})}}if(m){const I=m.barrier,B=m.hitPt.clone();if(B.y<2.5&&(B.y=2.5),this.isClearOfActivePanels(B,I.radius*1.45,s,I))return I.targetPos.copy(B),I.maxAge=Math.max(I.maxAge,I.age+.65),this.boltCheckCooldown.set(t,this.elapsedTime+.14),!0}const f=Math.max(3.6,Math.min(21.5,u-1.4));let x;u>=30?x=Math.min(f,14.5+Math.random()*6):u>=15?x=te.clamp(u*.64,9.5,f):x=te.clamp(u*.64,3.6,f);const M=x*x,_=Math.min(g*g,M*.72),A=Math.sqrt(Math.max(1.2,M-_)),E=Math.max(1.2,u-A),P=5.95+te.clamp((x-5.5)*.09,0,1.35)+(Math.random()-.5)*.6,T=P*.86,S=[0,3,-3,5.8,-5.4,8.6,-7.8];let D=null;for(const I of S){const B=E+I;if(B<1.1||B>u-1.1)continue;const Y=i.clone().addScaledVector(c,B);Y.y<2.6&&(Y.y=2.6);const X=Y.distanceTo(e);if(!(X<3.4||X>23)&&this.isClearOfActivePanels(Y,T,s)){D=Y;break}}if(!D){const I=Math.max(1,u-Math.min(5.6,u*.56)),B=i.clone().addScaledVector(c,I);B.y<2.5&&(B.y=2.5),D=B}const z=c.clone().negate();return this.createPanel(D,z,{team:s,scale:P,duration:1.12+Math.random()*.32,color:r,shatter:!1,pattern:this.pickNextPattern()}),this.boltCheckCooldown.set(t,this.elapsedTime+.16),!0}planDefenseForBeam(e,t,i,n,s,r,o,l=7792895){const c=i.clone().normalize(),d=e.clone().sub(t).dot(c);if(d<=2.5||d>n+6||t.clone().addScaledVector(c,d).distanceTo(e)>13.4+s)return null;const g=r?Math.max(10.6,s*3.15):te.clamp(s*3.45+1.6,6.2,9.2),v=g*.42,m=this.interceptBeam(t,c,d+1,o);if(m){const A=this.barriers[m.barrierIndex];if(A&&A.radius>=v*.85&&m.point.distanceTo(A.pos)<=A.radius*.65)return A.maxAge=Math.max(A.maxAge,A.age+.36),m}const f=te.clamp(d*.48,4.8,Math.min(18.5,d-2.2)),x=Math.max(2,d-f),M=t.clone().addScaledVector(c,x);M.y<g*.36&&(M.y=g*.36);const _=c.clone().negate();return this.createPanel(M,_,{team:o,scale:g,duration:r?.95:.88,color:l,shatter:!1,pattern:this.pickNextPattern()}),this.interceptBeam(t,c,d+1.5,o)}interceptBeam(e,t,i,n){let s=null,r=1/0;for(let o=0;o<this.barriers.length;o++){const l=this.barriers[o];if(l.shatter||l.team!==n||l.maxAge-l.age<.03)continue;const c=t.dot(l.normal);if(Math.abs(c)<.08)continue;const h=l.pos.clone().sub(e).dot(l.normal)/c;if(h<.5||h>i)continue;const d=e.clone().addScaledVector(t,h);d.distanceTo(l.pos)<=l.radius*.96&&h<r&&(r=h,s={point:d,normal:l.normal.clone(),panelPos:l.pos.clone(),distance:h,barrierIndex:o})}return s}pulseBarrierHit(e,t,i,n){const s=this.barriers[e];s&&!s.shatter&&(s.hitFlash=1,s.hitCount++,s.maxAge=Math.max(s.maxAge,s.age+.34)),this.spawnShieldHitVfx(t,i,n)}shatterBarrierAt(e){const t=this.barriers[e];!t||t.shatter||(t.shatter=!0,t.age=0,t.maxAge=.42,t.hitFlash=1,t.driftVel.copy(t.normal).multiplyScalar(-11),t.mat.uniforms.uShatter.value=1,this.spawnShieldHitVfx(t.pos,t.normal,"heavy"))}interceptBolt(e,t,i,n,s="bolt"){const r=t.clone().sub(e),o=r.length();if(o<1e-5)return null;const l=r.clone().divideScalar(o);let c=null,h=1/0,d=null;for(let u=0;u<this.barriers.length;u++){const p=this.barriers[u];if(p.shatter||p.team!==n||p.maxAge-p.age<.04)continue;const g=l.dot(p.normal);if(Math.abs(g)<.08)continue;const v=p.pos.clone().sub(e).dot(p.normal)/g;if(v<-i*1.1||v>o+i*1.1)continue;const m=e.clone().addScaledVector(l,te.clamp(v,0,o));m.distanceTo(p.pos)<=p.radius*.8+i*.25&&v<h&&(h=v,d=p,c={point:m,normal:p.normal.clone(),panelPos:p.pos.clone(),distance:Math.max(0,v),barrierIndex:u})}return d&&c?(d.hitFlash=1,d.hitCount++,d.maxAge=Math.max(d.maxAge,d.age+.48),this.spawnShieldHitVfx(c.point,c.normal,s),c):null}spawnCluster(e,t,i={}){const n=i.team??"player",s=i.scale??6.2,r=i.duration??.95,o=!!i.shatter,l=i.minSpacing??s*.88,c=t.clone().normalize();let h=e.clone();if(!o&&!this.isClearOfActivePanels(h,l,n)){const d=i.anchorCenter,u=i.shellRadius??(d?e.distanceTo(d):8.5),p=Math.abs(c.y)>.9?new y(1,0,0):new y(0,1,0),g=new y().crossVectors(c,p).normalize(),v=new y().crossVectors(c,g).normalize();for(let m=0;m<12;m++){const f=m/12*Math.PI*2,x=d?d.clone().add(c.clone().addScaledVector(g,Math.cos(f)*.58).addScaledVector(v,Math.sin(f)*.58).normalize().multiplyScalar(u)):e.clone().addScaledVector(g,Math.cos(f)*l).addScaledVector(v,Math.sin(f)*l);if(x.y<2.2&&(x.y=2.2),this.isClearOfActivePanels(x,l,n)){h=x;break}}}return this.createPanel(h,c,{team:n,scale:s,duration:r,color:i.color??7792895,shatter:o,pattern:i.pattern??this.pickNextPattern()}),o&&this.spawnShieldHitVfx(h,c,"heavy"),h}spawnShieldHitVfx(e,t,i="bolt"){const n=t.clone().normalize(),s=e.clone().addScaledVector(n,.14),r=i==="bolt"?0:i==="beam"?1:2,o=new Je({transparent:!0,depthWrite:!1,side:st,blending:ct,uniforms:{uProgress:{value:0},uSeed:{value:Math.random()*50},uMode:{value:r}},vertexShader:cl,fragmentShader:s0}),l=new Ct;l.position.copy(s),l.lookAt(s.clone().add(n)),l.renderOrder=14;const c=new le(this.quadGeo,o);c.rotation.z=Math.random()*Math.PI*2,l.add(c),this.scene.add(l);const h=i==="bolt"?1.45:i==="beam"?2.6:2.2,d=i==="bolt"?4.2:i==="beam"?7.6:6.2,u=i==="bolt"?.27:i==="beam"?.23:.3;c.scale.setScalar(h),this.hitEffects.push({group:l,kind:i,flashMesh:c,flashMat:o,age:0,maxAge:u,baseScale:h,maxScale:d});const p=Math.abs(n.y)>.9?new y(1,0,0):new y(0,1,0),g=new y().crossVectors(n,p).normalize(),v=new y().crossVectors(n,g).normalize(),m=i==="bolt"?3:i==="beam"?2:4,f=i==="beam"?12381951:i==="heavy"?16770226:13291736;for(let _=0;_<m;_++){const A=Math.random()*Math.PI*2,E=(i==="bolt"?3.2:5.6)+Math.random()*3.8,C=n.clone().multiplyScalar(1.8+Math.random()*2.4).addScaledVector(g,Math.cos(A)*E).addScaledVector(v,Math.sin(A)*E);this.spawnSmokeWisp(s.clone().addScaledVector(g,(Math.random()-.5)*.4).addScaledVector(v,(Math.random()-.5)*.4),C,i==="heavy"?1.35:.85,i==="heavy"?4.6:2.95,i==="bolt"?.48+Math.random()*.22:.54+Math.random()*.22,i==="bolt"?.44:.52,f)}const x=i==="bolt"?13:i==="beam"?16:22;let M=0;for(let _=0;_<this.specks.length&&M<x;_++){const A=this.specks[_];if(A.active)continue;const E=Math.random()*Math.PI*2,C=(i==="bolt"?6:10)+Math.random()*(i==="bolt"?10.5:15),P=(i==="bolt"?2.4:5.2)+Math.random()*5;A.active=!0,A.pos.copy(s).addScaledVector(g,(Math.random()-.5)*.35).addScaledVector(v,(Math.random()-.5)*.35),A.vel.copy(n).multiplyScalar(P).addScaledVector(g,Math.cos(E)*C).addScaledVector(v,Math.sin(E)*C),A.age=0,A.maxAge=.28+Math.random()*.28,A.bright=i==="beam"?M%2===0:M%3===0,A.size=A.bright?.58+Math.random()*.48:.62+Math.random()*.62,M++}}spawnSmokeWisp(e,t,i,n,s,r,o){for(let l=0;l<this.smokePuffs.length;l++){const c=this.smokePuffs[l];if(!c.active){c.active=!0,c.pos.copy(e),c.vel.copy(t),c.startScale=i,c.maxScale=n,c.rot=Math.random()*Math.PI*2,c.rotSpeed=(Math.random()-.5)*1.4,c.age=0,c.maxAge=s,c.baseAlpha=r,c.color=o;return}}}createPanel(e,t,i){if(!i.shatter){let o=0,l=-1;for(let c=0;c<this.barriers.length;c++){const h=this.barriers[c];!h.shatter&&h.team===i.team&&(o++,l===-1&&(l=c))}if(o>=this.maxPanelsPerTeam&&l!==-1){const c=this.barriers[l];c.maxAge=Math.min(c.maxAge,c.age+.24)}}const n=Math.random()*50,s=new Je({transparent:!0,depthWrite:!1,side:st,blending:_i,uniforms:{uAge:{value:0},uMaxAge:{value:i.duration},uHitFlash:{value:i.shatter?1:.26},uShatter:{value:i.shatter?1:0},uSeed:{value:n},uPattern:{value:i.pattern},uColor:{value:new ye(i.color)}},vertexShader:cl,fragmentShader:n0}),r=new le(this.quadGeo,s);if(r.position.copy(e),r.scale.setScalar(i.scale*1.18),r.lookAt(e.clone().add(t)),r.rotateZ(Math.floor(Math.random()*6)*(Math.PI/3)),r.renderOrder=12,this.scene.add(r),this.barriers.push({mesh:r,mat:s,pos:e.clone(),targetPos:e.clone(),normal:t.clone().normalize(),radius:i.scale*.48,team:i.team,age:0,maxAge:i.duration,hitFlash:i.shatter?1:.26,hitCount:0,shatter:i.shatter,driftVel:i.shatter?t.clone().multiplyScalar(-9.5):new y,seed:n,pattern:i.pattern}),this.barriers.length>16){const o=this.barriers.shift();this.scene.remove(o.mesh),o.mat.dispose()}}rayHitPanelInfo(e,t,i,n){const s=t.dot(n.normal);if(Math.abs(s)<.08)return null;const r=n.pos.clone().sub(e).dot(n.normal)/s;if(r<0||r>i)return null;const o=e.clone().addScaledVector(t,r);return{point:o,radialDist:o.distanceTo(n.pos)}}isClearOfActivePanels(e,t,i,n){const s=t*t;for(const r of this.barriers)if(!(r===n||r.shatter||r.team!==i)&&r.pos.distanceToSquared(e)<s)return!1;return!0}update(e){this.elapsedTime+=e;const t=1-Math.exp(-16*e);for(let s=this.barriers.length-1;s>=0;s--){const r=this.barriers[s];if(r.age+=e,r.hitFlash=Math.max(0,r.hitFlash-e*6.5),r.age>=r.maxAge){this.scene.remove(r.mesh),r.mat.dispose(),this.barriers.splice(s,1);continue}r.mat.uniforms.uAge.value=r.age,r.mat.uniforms.uMaxAge.value=r.maxAge,r.mat.uniforms.uHitFlash.value=r.hitFlash,r.shatter?(r.mesh.position.addScaledVector(r.driftVel,e),r.pos.copy(r.mesh.position)):(r.pos.lerp(r.targetPos,t),r.mesh.position.copy(r.pos))}this.boltCheckCooldown.size>320&&this.boltCheckCooldown.clear();for(let s=this.hitEffects.length-1;s>=0;s--){const r=this.hitEffects[s];if(r.age+=e,r.age>=r.maxAge){this.scene.remove(r.group),r.flashMat.dispose(),this.hitEffects.splice(s,1);continue}const o=r.age/r.maxAge,l=1-Math.pow(1-o,2.8);r.flashMesh.scale.setScalar(te.lerp(r.baseScale,r.maxScale,l)),r.flashMat.uniforms.uProgress.value=o}for(let s=0;s<this.smokePuffs.length;s++){const r=this.smokePuffs[s],o=this.smokeSprites[s];if(!r.active){o.visible=!1;continue}if(r.age+=e,r.age>=r.maxAge){r.active=!1,o.visible=!1;continue}r.vel.multiplyScalar(Math.exp(-3.2*e)),r.pos.addScaledVector(r.vel,e),r.rot+=r.rotSpeed*e;const l=r.age/r.maxAge,c=1-Math.pow(1-l,2.4),h=te.lerp(r.startScale,r.maxScale,c),d=l<.16?l/.16*r.baseAlpha:(1-(l-.16)/.84)*r.baseAlpha;o.visible=!0,o.position.copy(r.pos),o.scale.set(h,h,1),o.material.rotation=r.rot,o.material.color.setHex(r.color),o.material.opacity=Math.max(0,d)}let i=0,n=0;for(let s=0;s<this.specks.length;s++){const r=this.specks[s];if(!r.active)continue;if(r.age+=e,r.age>=r.maxAge){r.active=!1;continue}r.vel.y-=8.5*e,r.vel.multiplyScalar(Math.exp(-3.4*e)),r.pos.addScaledVector(r.vel,e);const o=r.age/r.maxAge,l=r.size*(1-o);this.dummy.position.copy(r.pos),this.dummy.rotation.set(r.age*10,r.age*7,0),this.dummy.scale.setScalar(Math.max(.05,l)),this.dummy.updateMatrix(),r.bright?this.brightSpeckMesh.setMatrixAt(n++,this.dummy.matrix):this.darkSpeckMesh.setMatrixAt(i++,this.dummy.matrix)}for(let s=i;s<this.maxSpecks;s++)this.darkSpeckMesh.setMatrixAt(s,this.zeroMat);for(let s=n;s<this.maxSpecks;s++)this.brightSpeckMesh.setMatrixAt(s,this.zeroMat);this.darkSpeckMesh.instanceMatrix.needsUpdate=!0,this.brightSpeckMesh.instanceMatrix.needsUpdate=!0}reset(){for(const e of this.barriers)this.scene.remove(e.mesh),e.mat.dispose();this.barriers.length=0,this.boltCheckCooldown.clear();for(const e of this.hitEffects)this.scene.remove(e.group),e.flashMat.dispose();this.hitEffects.length=0;for(let e=0;e<this.smokePuffs.length;e++)this.smokePuffs[e].active=!1,this.smokeSprites[e].visible=!1;for(let e=0;e<this.specks.length;e++)this.specks[e].active=!1,this.darkSpeckMesh.setMatrixAt(e,this.zeroMat),this.brightSpeckMesh.setMatrixAt(e,this.zeroMat);this.darkSpeckMesh.instanceMatrix.needsUpdate=!0,this.brightSpeckMesh.instanceMatrix.needsUpdate=!0}}const o0=`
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
`,l0=`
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
`,c0=`
  varying vec3 vNormalView;
  varying vec3 vViewPos;
  void main() {
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormalView = normalize(normalMatrix * normal);
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`,h0=`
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
`,u0=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,d0=`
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
`;class f0{scene;explosions=[];sphereGeo;ringGeo;spikeGeo;smokeGeo;quadGeo;constructor(e){this.scene=e,this.sphereGeo=new as(1,2),this.ringGeo=new Dn(.76,1,28),this.spikeGeo=new bn(.055,1,4),this.spikeGeo.translate(0,.5,0),this.smokeGeo=new as(.72,1),this.quadGeo=new Zt(2,2)}spawn(e,t=4.5,i=.72,n="classic"){const s=n==="energy_clash",r=new Ct;r.position.copy(e);const o=new Je({transparent:!0,depthWrite:!0,uniforms:{uProgress:{value:0},uSeed:{value:Math.random()*50},uEnergyStyle:{value:s?1:0}},vertexShader:o0,fragmentShader:l0}),l=new Ct,c=new le(this.sphereGeo,o);if(c.scale.setScalar(s?1.18:1.05),l.add(c),!s){const _=[[.65,.35,.2,.78],[-.62,.28,-.25,.74],[.18,.75,-.35,.72],[-.25,-.32,.58,.66],[.2,.15,-.62,.64]];for(const[A,E,C,P]of _){const T=new le(this.sphereGeo,o);T.position.set(A,E,C),T.scale.setScalar(P),l.add(T)}}r.add(l);let h=null,d=null;t>=3.2&&(d=new Je({transparent:!0,depthWrite:!1,side:st,blending:ct,uniforms:{uProgress:{value:0},uSeed:{value:Math.random()*50},uTint:{value:new ye(s?13809919:16765562)}},vertexShader:u0,fragmentShader:d0}),h=new le(this.quadGeo,d),h.scale.setScalar(4.4),h.renderOrder=16,r.add(h));const u=new nt({color:s?15258879:16770206,transparent:!0,opacity:.92,side:st,blending:ct,depthWrite:!1}),p=new le(this.ringGeo,u);p.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,0),r.add(p);const g=new Ct,v=new nt({color:s?15919359:16776416,transparent:!0,opacity:.96,blending:ct,depthWrite:!1}),m=s?26:22;for(let _=0;_<m;_++){const A=new le(this.spikeGeo,v),E=new y(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize();A.quaternion.setFromUnitVectors(new y(0,1,0),E),_<(s?18:12)?A.scale.set(.6+Math.random()*.45,(s?3.8:3.2)+Math.random()*3,.6):(A.position.copy(E).multiplyScalar(1.3+Math.random()*1.1),A.scale.set(1.45,.65+Math.random()*.55,1.45)),g.add(A)}r.add(g);const f=new Ct,x=new Je({transparent:!0,depthWrite:!1,uniforms:{uOpacity:{value:s?.92:.76},uBaseCol:{value:new ye(s?7030168:6046322)},uRimCol:{value:new ye(s?2232123:1970985)}},vertexShader:c0,fragmentShader:h0}),M=s?16:12;for(let _=0;_<M;_++){const A=new le(this.smokeGeo,x),E=_/M*Math.PI*2+Math.random()*.4,C=(Math.random()-.25)*1.15,P=s?1.28:1.15;A.position.set(Math.cos(E)*Math.cos(C)*P,Math.sin(C)*1,Math.sin(E)*Math.cos(C)*P),A.scale.setScalar((s?.64:.52)+Math.random()*.55),f.add(A)}r.add(f),r.scale.setScalar(t*.25),this.scene.add(r),this.explosions.push({group:r,style:n,coreMat:o,coreGroup:l,starburstMesh:h,starburstMat:d,ringMesh:p,ringMat:u,spikesMesh:g,smokeGroup:f,smokeMat:x,age:0,maxAge:i,scale:t})}update(e,t){for(let i=this.explosions.length-1;i>=0;i--){const n=this.explosions[i];if(n.age+=e,n.age>=n.maxAge){this.scene.remove(n.group),n.coreMat.dispose(),n.ringMat.dispose(),n.smokeMat.dispose(),n.starburstMat?.dispose();const c=n.spikesMesh.children[0];c&&c.material.dispose(),this.explosions.splice(i,1);continue}const s=n.age/n.maxAge,r=1-Math.pow(1-Math.min(1,s*1.6),4);if(n.group.scale.setScalar(n.scale*(.28+r*.95)),n.coreMat.uniforms.uProgress.value=s,n.starburstMesh&&n.starburstMat){const c=Math.min(1,s/.24);n.starburstMesh.visible=c<.99,n.starburstMesh.visible&&(t&&n.starburstMesh.lookAt(t),n.starburstMesh.scale.setScalar(3.2+c*3.8),n.starburstMat.uniforms.uProgress.value=c)}n.ringMesh.scale.setScalar(1+s*3.6),n.ringMat.opacity=Math.max(0,(1-s*1.55)*.9);const o=Math.min(1,s*2.45);n.spikesMesh.scale.setScalar(.5+o*1.75),n.spikesMesh.visible=o<.98;const l=n.spikesMesh.children[0].material;l.opacity=Math.max(0,1-o),n.smokeGroup.scale.setScalar(.85+s*(n.style==="energy_clash"?1.35:1.15)),n.smokeGroup.position.y=s*.85,n.smokeMat.uniforms.uOpacity.value=Math.max(0,(1-s)*(n.style==="energy_clash"?.92:.72))}}reset(){for(const e of this.explosions){this.scene.remove(e.group),e.coreMat.dispose(),e.ringMat.dispose(),e.smokeMat.dispose(),e.starburstMat?.dispose();const t=e.spikesMesh.children[0];t&&t.material.dispose()}this.explosions.length=0}}const hl=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,p0=`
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
`,m0=`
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
`;class g0{scene;rings=[];clashBursts=[];windStreaks=[];quadGeo;streakMesh;maxStreaks=48;dummy=new ft;zeroMat=new je().makeScale(0,0,0);constructor(e){this.scene=e,this.quadGeo=new Zt(2,2);const t=new xt(.055,.055,1),i=new nt({color:16777215,transparent:!0,opacity:.68,depthWrite:!1});this.streakMesh=new yn(t,i,this.maxStreaks),this.streakMesh.frustumCulled=!1,e.add(this.streakMesh);for(let n=0;n<this.maxStreaks;n++)this.windStreaks.push({active:!1,pos:new y,vel:new y,length:6,age:0,maxAge:.25}),this.streakMesh.setMatrixAt(n,this.zeroMat);this.streakMesh.instanceMatrix.needsUpdate=!0}spawn(e,t,i=10.5){const n=t.clone().normalize();for(let s=0;s<2;s++){const r=new Je({transparent:!0,depthWrite:!1,side:st,uniforms:{uProgress:{value:0},uSeed:{value:Math.random()*50}},vertexShader:hl,fragmentShader:p0}),o=new le(this.quadGeo,r);o.position.copy(e).addScaledVector(n,s===0?.4:-2),o.lookAt(o.position.clone().add(n)),o.rotateZ(Math.random()*Math.PI*2),o.scale.setScalar(.8),o.renderOrder=10,this.scene.add(o),this.rings.push({mesh:o,material:r,age:0,maxAge:s===0?.32:.24,maxScale:s===0?i:i*.62})}}spawnClashStarburst(e,t,i=7.5){const n=new Je({transparent:!0,depthWrite:!1,side:st,uniforms:{uProgress:{value:0},uSeed:{value:Math.random()*50}},vertexShader:hl,fragmentShader:m0}),s=new le(this.quadGeo,n);s.position.copy(e),s.lookAt(t),s.rotateZ(Math.random()*Math.PI*2),s.scale.setScalar(i*.45),s.renderOrder=15,this.scene.add(s),this.clashBursts.push({mesh:s,material:n,age:0,maxAge:.16,maxScale:i})}spawnWindStreak(e,t){const i=t.length();if(i<32)return;const n=t.clone().divideScalar(i),s=Math.abs(n.y)>.9?new y(1,0,0):new y(0,1,0),r=new y().crossVectors(n,s).normalize(),o=new y().crossVectors(r,n).normalize();for(let l=0;l<this.windStreaks.length;l++){const c=this.windStreaks[l];if(!c.active){c.active=!0;const h=Math.random()*Math.PI*2,d=4.5+Math.random()*16;c.pos.copy(e).addScaledVector(n,14+Math.random()*24).addScaledVector(r,Math.cos(h)*d).addScaledVector(o,Math.sin(h)*d*.7),c.vel.copy(n).multiplyScalar(-i*.65),c.length=5.5+Math.random()*9,c.age=0,c.maxAge=.18+Math.random()*.14;return}}}update(e){for(let i=this.rings.length-1;i>=0;i--){const n=this.rings[i];if(n.age+=e,n.age>=n.maxAge){this.scene.remove(n.mesh),n.material.dispose(),this.rings.splice(i,1);continue}const s=n.age/n.maxAge,o=.8+(1-Math.pow(1-s,3))*n.maxScale;n.mesh.scale.set(o,o,1),n.material.uniforms.uProgress.value=s}for(let i=this.clashBursts.length-1;i>=0;i--){const n=this.clashBursts[i];if(n.age+=e,n.age>=n.maxAge){this.scene.remove(n.mesh),n.material.dispose(),this.clashBursts.splice(i,1);continue}const s=n.age/n.maxAge,r=1-Math.pow(1-s,2.5);n.mesh.scale.setScalar(n.maxScale*(.4+r*.9)),n.material.uniforms.uProgress.value=s}let t=0;for(let i=0;i<this.windStreaks.length;i++){const n=this.windStreaks[i];if(!n.active)continue;if(n.age+=e,n.age>=n.maxAge){n.active=!1;continue}n.pos.addScaledVector(n.vel,e);const s=n.age/n.maxAge,r=Math.sin(s*Math.PI);this.dummy.position.copy(n.pos),this.dummy.lookAt(n.pos.clone().add(n.vel)),this.dummy.scale.set(r,r,n.length*r),this.dummy.updateMatrix(),this.streakMesh.setMatrixAt(t++,this.dummy.matrix)}for(let i=t;i<this.maxStreaks;i++)this.streakMesh.setMatrixAt(i,this.zeroMat);this.streakMesh.instanceMatrix.needsUpdate=!0}reset(){for(const e of this.rings)this.scene.remove(e.mesh),e.material.dispose();this.rings.length=0;for(const e of this.clashBursts)this.scene.remove(e.mesh),e.material.dispose();this.clashBursts.length=0;for(let e=0;e<this.windStreaks.length;e++)this.windStreaks[e].active=!1,this.streakMesh.setMatrixAt(e,this.zeroMat);this.streakMesh.instanceMatrix.needsUpdate=!0}}class qr{maxPoints;baseWidth;points=[];ages=[];maxAge;geometry;positions;uvs;material;mesh;lastEmitPos=new y;hasEmitted=!1;minSpacing;constructor(e,t){this.maxPoints=t?.maxPoints??56,this.baseWidth=t?.width??.42,this.maxAge=t?.maxAge??.58,this.minSpacing=t?.minSpacing??.42;const i=this.maxPoints*2;this.positions=new Float32Array(i*3),this.uvs=new Float32Array(i*2);const n=[];for(let r=0;r<this.maxPoints-1;r++){const o=r*2,l=o+1,c=o+2,h=o+3;n.push(o,l,c,l,h,c)}this.geometry=new vt,this.geometry.setAttribute("position",new Ut(this.positions,3)),this.geometry.setAttribute("uv",new Ut(this.uvs,2)),this.geometry.setIndex(n),this.geometry.setDrawRange(0,0);const s=new ye(t?.color??16777215);this.material=new Je({transparent:!0,depthWrite:!1,side:st,blending:_i,uniforms:{uColor:{value:s},uIntensity:{value:1.45},uFade:{value:1}},vertexShader:`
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
      `}),this.mesh=new le(this.geometry,this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,e.add(this.mesh)}addPoint(e){if(!this.hasEmitted){this.points.unshift(e.clone()),this.ages.unshift(0),this.lastEmitPos.copy(e),this.hasEmitted=!0;return}e.distanceToSquared(this.lastEmitPos)>=this.minSpacing*this.minSpacing?(this.points.unshift(e.clone()),this.ages.unshift(0),this.lastEmitPos.copy(e),this.points.length>this.maxPoints&&(this.points.pop(),this.ages.pop())):this.points.length>0&&(this.points[0].copy(e),this.ages[0]=0)}update(e,t){for(let o=this.ages.length-1;o>=0;o--)this.ages[o]+=e,this.ages[o]>=this.maxAge&&o>0&&(this.ages.splice(o,1),this.points.splice(o,1));const i=this.points.length;if(i<2){this.geometry.setDrawRange(0,0);return}const n=new y,s=new y,r=new y;for(let o=0;o<i;o++){const l=this.points[o];o===0?n.subVectors(this.points[0],this.points[1]):o===i-1?n.subVectors(this.points[o-1],this.points[o]):n.subVectors(this.points[o-1],this.points[o+1]),n.lengthSq()<1e-6&&n.set(0,0,1),n.normalize(),s.subVectors(t,l).normalize(),r.crossVectors(n,s),r.lengthSq()<1e-6&&r.set(0,1,0),r.normalize();const c=o/(i-1),h=Math.min(1,this.ages[o]/this.maxAge),d=Math.max(0,1-Math.max(c,h)),u=this.baseWidth*(.12+.88*Math.pow(d,.72)),p=o*2;this.positions[p*3]=l.x+r.x*u,this.positions[p*3+1]=l.y+r.y*u,this.positions[p*3+2]=l.z+r.z*u,this.positions[(p+1)*3]=l.x-r.x*u,this.positions[(p+1)*3+1]=l.y-r.y*u,this.positions[(p+1)*3+2]=l.z-r.z*u,this.uvs[p*2]=Math.max(c,h),this.uvs[p*2+1]=0,this.uvs[(p+1)*2]=Math.max(c,h),this.uvs[(p+1)*2+1]=1}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.uv.needsUpdate=!0,this.geometry.setDrawRange(0,(i-1)*6)}setFade(e){this.material.uniforms.uFade.value=te.clamp(e,0,1)}clear(){this.points.length=0,this.ages.length=0,this.hasEmitted=!1,this.geometry.setDrawRange(0,0)}dispose(e){e.remove(this.mesh),this.geometry.dispose(),this.material.dispose()}}const v0=`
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
`,x0=`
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
`,vn=`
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
`,_0=`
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
`,M0=`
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
`,S0=`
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
`,y0=`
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
`,b0=`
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
`,T0=`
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
`;class w0{scene;world;destruction;explosions;audio;bolts=[];beams=[];nextId=1;globalTime=0;teardropCoreGeo;teardropSheathGeo;lanceCoreGeo;lanceSheathGeo;wakeConeGeo;collarRingGeo;pinkOrbCoreGeo;pinkOrbHaloGeo;orbCoreGeo;orbShellGeo;meteorRockGeo;meteorFlameConeGeo;meteorMachRingGeo;beamCylGeo;flareGeo;muzzleRingGeo;sharedShaderMats=[];matFireCore;matFireCel;matFireSheath;matArcaneCore;matArcaneCel;matArcaneSheath;matArcaneRing;matPinkCore;matPinkSheath;matPinkRing;matCurvedCore;matCurvedCel;matCurvedSheath;matOrbCore;matOrbShell;matMeteorRock;matMeteorRing;onBeamImpact;hexShields;clashActive=!1;clashPlayerBeam=null;clashBossBeam=null;clashProgress=.5;clashElapsed=0;clashMaxDuration=2.6;clashPulseTimer=0;clashPoint=new y;clashGroup;clashAuraMat;clashRing1;clashRing2;clashSpikes;constructor(e,t,i,n,s,r,o){this.scene=e,this.world=t,this.destruction=i,this.explosions=n,this.audio=s,this.onBeamImpact=r,this.hexShields=o,this.teardropCoreGeo=this.buildTeardropGeometry(.42,.72,1.95,14),this.teardropSheathGeo=this.buildTeardropGeometry(.84,1.05,3.05,18),this.lanceCoreGeo=new na(.44,1),this.lanceCoreGeo.scale(.48,.48,3.4),this.lanceSheathGeo=new bn(.68,4.4,8,1,!0),this.lanceSheathGeo.rotateX(Math.PI/2),this.lanceSheathGeo.translate(0,0,-.4),this.wakeConeGeo=new bn(.68,4.5,8,1,!0),this.wakeConeGeo.rotateX(-Math.PI/2),this.wakeConeGeo.translate(0,0,-1.9),this.collarRingGeo=new es(.72,.065,6,18),this.pinkOrbCoreGeo=new ni(.55,12,10),this.pinkOrbHaloGeo=new ni(1.05,12,10),this.orbCoreGeo=new ni(1,20,14),this.orbShellGeo=new ni(1.56,20,14),this.meteorRockGeo=new as(.92,1),this.meteorFlameConeGeo=this.buildTeardropGeometry(1.36,1.48,5.1,18),this.meteorMachRingGeo=new es(1.52,.11,8,24),this.beamCylGeo=new os(1,1,1,16,1,!0),this.beamCylGeo.rotateX(Math.PI/2),this.beamCylGeo.translate(0,0,.5),this.flareGeo=new ni(1,12,10),this.muzzleRingGeo=new Dn(.75,1.05,24),this.matFireCore=new nt({color:16777192}),this.matFireCel=this.makeCelFireMat(16777183,16743944,14162692,26),this.matFireSheath=this.makePlasmaMat(16776416,16755238,16729364,24),this.matArcaneCore=new nt({color:16777215}),this.matArcaneCel=this.makeCelFireMat(16056319,2541311,739540,34),this.matArcaneSheath=this.makePlasmaMat(15793919,3858687,1602815,34),this.matArcaneRing=new nt({color:11991807,transparent:!0,opacity:.85,blending:ct,depthWrite:!1}),this.matPinkCore=new nt({color:16773375}),this.matPinkSheath=this.makePlasmaMat(16766719,15224063,7284991,26),this.matPinkRing=new nt({color:16744682,transparent:!0,opacity:.85,blending:ct,depthWrite:!1}),this.matCurvedCore=new nt({color:16776416}),this.matCurvedCel=this.makeCelFireMat(16775368,16739084,13112838,30),this.matCurvedSheath=this.makePlasmaMat(16774840,16746524,16723984,28),this.matOrbCore=new Je({uniforms:{uTime:{value:0}},vertexShader:vn,fragmentShader:S0}),this.matOrbShell=new Je({transparent:!0,depthWrite:!1,blending:ct,side:li,uniforms:{uRimColor:{value:new ye(16736168)},uTime:{value:0}},vertexShader:vn,fragmentShader:y0}),this.sharedShaderMats.push(this.matOrbCore,this.matOrbShell),this.matMeteorRock=new Je({uniforms:{uTime:{value:0}},vertexShader:vn,fragmentShader:b0}),this.matMeteorRing=new nt({color:16765562,transparent:!0,opacity:.9,blending:ct,depthWrite:!1}),this.sharedShaderMats.push(this.matMeteorRock),this.clashGroup=new Ct,this.clashGroup.visible=!1,this.clashGroup.renderOrder=15;const l=new le(new ni(2.1,18,14),new nt({color:16775334}));this.clashGroup.add(l),this.clashAuraMat=new Je({transparent:!0,depthWrite:!1,blending:ct,side:st,uniforms:{uTime:{value:0},uProgress:{value:.5}},vertexShader:vn,fragmentShader:T0});const c=new le(new ni(3.75,20,14),this.clashAuraMat);this.clashGroup.add(c);const h=new es(4.4,.2,8,32);this.clashRing1=new le(h,new nt({color:15125503,transparent:!0,opacity:.92,blending:ct,depthWrite:!1})),this.clashRing2=new le(h,new nt({color:16770168,transparent:!0,opacity:.88,blending:ct,depthWrite:!1})),this.clashRing2.rotation.x=Math.PI*.5,this.clashGroup.add(this.clashRing1,this.clashRing2),this.clashSpikes=new Ct;const d=new bn(.16,8.8,4);d.translate(0,4.4,0);const u=new nt({color:16051199,transparent:!0,opacity:.92,blending:ct,depthWrite:!1});for(let p=0;p<16;p++){const g=new le(d,u),v=new y(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize();g.quaternion.setFromUnitVectors(new y(0,1,0),v),g.scale.set(.8+Math.random()*.6,.75+Math.random()*.75,.8+Math.random()*.6),this.clashSpikes.add(g)}this.clashGroup.add(this.clashSpikes),e.add(this.clashGroup)}buildTeardropGeometry(e,t,i,n){const s=[];for(let c=0;c<=10;c++){const h=c/10,d=e*Math.pow(h,1.38),u=-i*(1-h);s.push(new Ae(Math.max(5e-4,d),u))}const o=8;for(let c=1;c<=o;c++){const h=c/o*(Math.PI*.5),d=Math.max(5e-4,Math.cos(h)*e),u=Math.sin(h)*t;s.push(new Ae(d,u))}const l=new Hr(s,n);return l.rotateX(Math.PI/2),l}makeCelFireMat(e,t,i,n){const s=new Je({transparent:!0,depthWrite:!0,blending:_i,side:li,uniforms:{uTime:{value:0},uCoreColor:{value:new ye(e)},uMidColor:{value:new ye(t)},uRimColor:{value:new ye(i)},uSpeed:{value:n}},vertexShader:vn,fragmentShader:_0});return this.sharedShaderMats.push(s),s}makePlasmaMat(e,t,i,n){const s=new Je({transparent:!0,depthWrite:!1,blending:ct,side:st,uniforms:{uTime:{value:0},uCoreColor:{value:new ye(e)},uMidColor:{value:new ye(t)},uRimColor:{value:new ye(i)},uSpeed:{value:n}},vertexShader:vn,fragmentShader:M0});return this.sharedShaderMats.push(s),s}spawnBolt(e){const t=e.direction.clone().normalize(),i=e.speed??100,n=e.radius??.72,s=!!e.heavyOrb,r=e.style??(s?"cataclysm_orb":e.team==="player"?"arcane_lance":"fireball"),o=new Ct;let l=e.colorGlow??(e.team==="player"?3528447:16743202),c=n*.62,h=.34,d=26;if(r==="cataclysm_orb")o.add(new le(this.orbCoreGeo,this.matOrbCore)),o.add(new le(this.orbShellGeo,this.matOrbShell)),l=16762954,c=n*.85,h=.52,d=36;else if(r==="sky_meteor"){const v=new le(this.meteorRockGeo,this.matMeteorRock);v.name="meteor_rock",o.add(v);const m=new le(this.meteorFlameConeGeo,this.matFireCel);m.scale.set(.95,.95,1),o.add(m);const f=new le(this.meteorFlameConeGeo,this.matFireSheath);f.scale.set(1.22,1.22,1.24),o.add(f);const x=new le(this.meteorMachRingGeo,this.matMeteorRing);x.position.z=.35,x.name="mach_ring",o.add(x);const M=new le(this.meteorMachRingGeo,this.matMeteorRing);M.position.z=-1.2,M.scale.setScalar(.82),o.add(M),l=16742940,c=n*1.48,h=.72,d=48}else if(r==="arcane_lance"){o.add(new le(this.lanceCoreGeo,this.matArcaneCore));const v=new le(this.teardropSheathGeo,this.matArcaneCel);v.scale.set(.68,.68,1.05),o.add(v),o.add(new le(this.lanceSheathGeo,this.matArcaneSheath)),o.add(new le(this.wakeConeGeo,this.matArcaneSheath));const m=new le(this.collarRingGeo,this.matArcaneRing);m.position.z=.35;const f=new le(this.collarRingGeo,this.matArcaneRing);f.position.z=-.55,f.scale.setScalar(.75),o.add(m,f),l=5694719,c=n*.68,h=.32}else if(r==="pink_orb"){o.add(new le(this.pinkOrbCoreGeo,this.matPinkCore)),o.add(new le(this.pinkOrbHaloGeo,this.matPinkSheath));const v=new le(this.collarRingGeo,this.matPinkRing);v.scale.setScalar(1.35),v.rotation.x=Math.PI*.35;const m=new le(this.collarRingGeo,this.matPinkRing);m.scale.setScalar(1.15),m.rotation.y=Math.PI*.45,o.add(v,m),l=15359231,c=n*.72,h=.45,d=32}else r==="curved_arc"?(o.add(new le(this.teardropCoreGeo,this.matCurvedCore)),o.add(new le(this.teardropSheathGeo,this.matCurvedCel)),o.add(new le(this.wakeConeGeo,this.matCurvedSheath)),l=16736788,c=n*1.15,h=.75,d=48):(o.add(new le(this.teardropCoreGeo,this.matFireCore)),o.add(new le(this.teardropSheathGeo,this.matFireCel)),o.add(new le(this.wakeConeGeo,this.matFireSheath)),l=16734742,c=n*.68,h=.36);o.position.copy(e.origin),o.scale.setScalar(s?n:n/.62),o.lookAt(e.origin.clone().add(t)),this.scene.add(o),e.trailWidth!==void 0&&(c=e.trailWidth),e.trailAge!==void 0&&(h=e.trailAge,d=Math.max(d,Math.min(54,Math.round(h*68))));let u=null;e.withTrail!==!1&&(u=new qr(this.scene,{maxPoints:d,width:c,maxAge:h,color:l,minSpacing:s?.85:.6}),u.addPoint(e.origin));let p;if(e.curveAxis&&e.curveAxis.lengthSq()>.001)p=e.curveAxis.clone().normalize();else{const v=new y(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize();p=new y().crossVectors(t,v).normalize(),p.lengthSq()<.01&&p.set(0,1,0)}const g={active:!0,id:this.nextId++,team:e.team,style:r,pos:e.origin.clone(),vel:t.multiplyScalar(i),speed:i,damage:e.damage??(s?26:9),knockbackForce:e.knockbackForce??(s?195:118),radius:n,age:0,maxAge:18,homingStrength:e.homingStrength??0,curveAxis:p,curveStrength:e.curveStrength??0,dispersed:!1,disperseAge:0,disperseDuration:r==="curved_arc"||r==="pink_orb"?.25:.21,disperseBaseScale:o.scale.clone(),piercesDefense:!!e.piercesDefense||s,heavyOrb:s,explosiveScale:e.explosiveScale??(s?13:1.9),mesh:o,trail:u};return this.bolts.length>180&&this.removeBoltAt(0),this.bolts.push(g),g}spawnBeam(e){const t=e.direction.clone().normalize(),i=e.maxLength??380,n=this.world.raycast(e.origin,t,i),s=n?n.distance:i,r=e.team==="boss"?"player":"boss",o=this.hexShields?.interceptBeam(e.origin,t,s,r)??null,l=o?o.distance:s,c=e.origin.clone().addScaledVector(t,l),h=e.radius??(e.massive?2.8:1.35),d=e.duration??(e.massive?.88:.56),u=e.colorCore??(e.team==="player"?16777215:16775388),p=e.colorOuter??(e.team==="player"?2939135:16736792),g=new nt({color:u,transparent:!0,opacity:.99,blending:ct,depthWrite:!1,side:st}),v=new Je({transparent:!0,depthWrite:!1,blending:ct,side:st,uniforms:{uTime:{value:0},uOpacity:{value:.94},uColor:{value:new ye(p)}},vertexShader:v0,fragmentShader:x0}),m=new nt({color:u,transparent:!0,opacity:.95,blending:ct,depthWrite:!1}),f=new nt({color:p,transparent:!0,opacity:.9,blending:ct,depthWrite:!1,side:st}),x=new Ct,M=new le(this.beamCylGeo,g),_=new le(this.beamCylGeo,v),A=new le(this.flareGeo,m),E=new le(this.flareGeo,m),C=new le(this.muzzleRingGeo,f);if(M.scale.set(h*.54,h*.54,l),_.scale.set(h*1.65,h*1.65,l),A.scale.setScalar(h*2),E.scale.setScalar(h*(o?2.6:1.7)),E.position.z=l,C.scale.setScalar(h*2.5),C.position.z=.6,x.add(M,_,A,E,C),x.position.copy(e.origin),x.lookAt(c),x.renderOrder=11,this.scene.add(x),this.audio.playBeamFire(e.massive),o&&this.hexShields)this.hexShields.pulseBarrierHit(o.barrierIndex,o.point,o.normal,"beam"),this.audio.playHexDeflect(!1);else if(n){const T=e.massive?12.5:5.6;this.explosions.spawn(n.point,T,e.massive?.98:.62,"energy_clash"),this.destruction.spawnCrater(n.point,n.normal,e.massive?9.5:4.8);const S=this.world.damageBreakableNear(n.point,e.massive?9:4.5,e.massive?120:55);for(const D of S)this.destruction.shatterPillar(D.center,D.size),this.explosions.spawn(D.center,8.5,.72);this.audio.playExplosion(e.massive?1.7:.95),this.onBeamImpact?.(n.point,n.normal,T,!!e.massive)}const P={active:!0,team:e.team,origin:e.origin.clone(),dir:t,length:l,fullLength:s,radius:h,damagePerSecond:e.damagePerSecond??(e.massive?56:34),knockbackForce:e.knockbackForce??(e.massive?195:145),age:0,maxAge:d,massive:!!e.massive,group:x,coreMesh:M,outerMesh:_,flareMesh:A,endFlareMesh:E,muzzleRingMesh:C,coreMat:g,outerMat:v,flareMat:m,muzzleMat:f,endPoint:c,hitGroundOrWall:!!n&&!o,hasTriggeredImpact:!1,blockedByShield:!!o,shieldBlockAge:0,shieldImpactTick:.08,inClash:!1};return this.beams.push(P),P}isBeamClashActive(){return this.clashActive}getBeamClashProgress(){return this.clashProgress}closestBetweenSegments(e,t,i,n){const s=t.clone().sub(e),r=n.clone().sub(i),o=e.clone().sub(i),l=s.dot(s),c=s.dot(r),h=r.dot(r),d=s.dot(o),u=r.dot(o),p=l*h-c*c;let g=0,v=0;p<1e-5?(g=0,v=c>h?d/c:u/h):(g=(c*u-h*d)/p,v=(l*u-c*d)/p),g=te.clamp(g,0,1),v=te.clamp(v,0,1);const m=e.clone().addScaledVector(s,g),f=i.clone().addScaledVector(r,v);return{dist:m.distanceTo(f),mid:m.add(f).multiplyScalar(.5)}}stepBeamClash(e,t,i,n,s,r,o=1){let l=!1;if(!this.clashActive){let P=null,T=null,S=null;for(const D of this.beams){if(!D.active||D.team!=="player"||D.inClash)continue;const z=D.origin.clone().addScaledVector(D.dir,D.fullLength);for(const I of this.beams){if(!I.active||I.team!=="boss"||I.inClash||D.dir.dot(I.dir)>-.38)continue;const B=I.origin.clone().addScaledVector(I.dir,I.fullLength),{dist:Y,mid:X}=this.closestBetweenSegments(D.origin,z,I.origin,B),J=D.radius+I.radius+6.5;if(Y<=J){P=D,T=I,S=X;break}}if(P)break}if(P&&T&&S)this.clashActive=!0,this.clashPlayerBeam=P,this.clashBossBeam=T,P.inClash=!0,T.inClash=!0,P.blockedByShield=!1,T.blockedByShield=!1,this.clashProgress=.5,this.clashElapsed=0,this.clashPulseTimer=0,this.clashPoint.copy(S),this.clashGroup.visible=!0,this.clashGroup.position.copy(S),this.explosions.spawn(S,7.2,.55,"energy_clash"),this.audio.playBeamClashPulse(.5),l=!0;else return{active:!1,justStarted:!1,outcome:"none",clashPoint:this.clashPoint,progress:.5}}const c=this.clashPlayerBeam,h=this.clashBossBeam;if(!c||!h||!this.beams.includes(c)||!this.beams.includes(h))return this.endBeamClash(),{active:!1,justStarted:!1,outcome:"draw",clashPoint:this.clashPoint.clone(),progress:this.clashProgress};this.clashElapsed+=e;const d=t?.44:.04,u=i?.095:0,p=(.25+(n-1)*.08)*o+Math.sin(this.clashElapsed*7.5)*.045;this.clashProgress=te.clamp(this.clashProgress+(d-p)*e+u,0,1);const g=r.clone().sub(s),v=Math.max(10,g.length()),m=g.divideScalar(v),f=s.clone().addScaledVector(m,2.8),x=r.clone().addScaledVector(m,-3.2),M=te.clamp(this.clashProgress,.08,.92);this.clashPoint.lerpVectors(f,x,M);const _=Math.max(1.5,f.distanceTo(this.clashPoint)),A=Math.max(1.5,x.distanceTo(this.clashPoint));c.origin.copy(f),c.dir.copy(m),c.length=_,c.endPoint.copy(this.clashPoint),c.group.position.copy(f),c.group.lookAt(this.clashPoint),c.age=Math.min(c.age,c.maxAge*.16),h.origin.copy(x),h.dir.copy(m).negate(),h.length=A,h.endPoint.copy(this.clashPoint),h.group.position.copy(x),h.group.lookAt(this.clashPoint),h.age=Math.min(h.age,h.maxAge*.16),this.clashGroup.visible=!0,this.clashGroup.position.copy(this.clashPoint);const E=.92+Math.sin(this.clashElapsed*38)*.14+Math.abs(this.clashProgress-.5)*.55;this.clashGroup.scale.setScalar(E),this.clashAuraMat.uniforms.uTime.value=this.globalTime,this.clashAuraMat.uniforms.uProgress.value=this.clashProgress,this.clashRing1.rotation.z+=e*9.5,this.clashRing1.rotation.x+=e*4.2,this.clashRing2.rotation.y-=e*11.2,this.clashSpikes.rotation.y+=e*14,this.clashSpikes.rotation.z-=e*8.5,this.clashPulseTimer-=e,this.clashPulseTimer<=0&&(this.audio.playBeamClashPulse(this.clashProgress),this.clashPulseTimer=.16);let C="none";if(this.clashProgress>=.98?C="player_win":this.clashProgress<=.02?C="boss_win":this.clashElapsed>=this.clashMaxDuration&&(this.clashProgress>=.58?C="player_win":this.clashProgress<=.42?C="boss_win":C="draw"),C!=="none"){const P=this.clashPoint.clone(),T=this.clashProgress;return this.endBeamClash(),{active:!1,justStarted:l,outcome:C,clashPoint:P,progress:T}}return{active:!0,justStarted:l,outcome:"none",clashPoint:this.clashPoint,progress:this.clashProgress}}endBeamClash(){const e=t=>{if(!t)return;const i=this.beams.indexOf(t);i!==-1&&(this.scene.remove(t.group),t.coreMat.dispose(),t.outerMat.dispose(),t.flareMat.dispose(),t.muzzleMat.dispose(),this.beams.splice(i,1))};e(this.clashPlayerBeam),e(this.clashBossBeam),this.clashPlayerBeam=null,this.clashBossBeam=null,this.clashActive=!1,this.clashGroup.visible=!1}truncateBeamAtShield(e,t,i){const n=Math.max(.5,Math.min(e.fullLength,t));e.length=n,e.endPoint.copy(i),e.blockedByShield=!0,e.coreMesh.scale.z=n,e.outerMesh.scale.z=n,e.endFlareMesh.position.z=n}absorbBoltOnShield(e,t,i){if(e.dispersed)return;e.dispersed=!0,e.disperseAge=0,e.vel.set(0,0,0);const n=i.clone().normalize();e.pos.copy(t).addScaledVector(n,.14),e.mesh.position.copy(e.pos),e.mesh.lookAt(e.pos.clone().add(n)),e.disperseBaseScale.copy(e.mesh.scale)}update(e,t,i,n){this.globalTime+=e;for(const s of this.sharedShaderMats)s.uniforms.uTime.value=this.globalTime;for(let s=this.bolts.length-1;s>=0;s--){const r=this.bolts[s];if(!r.active){this.removeBoltAt(s);continue}if(r.dispersed){r.disperseAge+=e;const h=Math.min(1,r.disperseAge/Math.max(.01,r.disperseDuration)),d=1-Math.pow(1-h,2.4),u=(1+Math.sin(h*Math.PI)*1.15)*(1-Math.pow(h,1.85)*.94),p=Math.max(.04,1-d*.94);r.mesh.scale.set(Math.max(.02,r.disperseBaseScale.x*u),Math.max(.02,r.disperseBaseScale.y*u),Math.max(.02,r.disperseBaseScale.z*p)),r.trail&&(r.trail.addPoint(r.pos),r.trail.setFade(Math.max(0,1-Math.pow(h,1.4))),r.trail.update(e*1.4,t)),h>=1&&this.removeBoltAt(s);continue}if(r.age+=e,r.age>=r.maxAge||r.pos.lengthSq()>750*750){this.removeBoltAt(s);continue}if((r.homingStrength>0||r.curveStrength>0)&&!r.dispersed){const h=r.vel.clone().normalize(),d=r.team==="player"?.26:.75;if(r.curveStrength>0&&r.age<d&&h.applyAxisAngle(r.curveAxis,r.curveStrength*e).normalize(),r.homingStrength>0){const p=(r.team==="boss"?i:n).clone().sub(r.pos).normalize(),g=r.team==="player"&&r.age>.16?r.homingStrength*1.65:r.homingStrength,v=1-Math.exp(-g*e);h.lerp(p,v).normalize()}r.vel.copy(h).multiplyScalar(r.speed)}const o=r.vel.length()*e,l=r.vel.clone().normalize(),c=this.world.raycast(r.pos,l,o+r.radius*.6);if(c){this.explosions.spawn(c.point,r.explosiveScale,r.heavyOrb?1:.4);const h=this.world.damageBreakableNear(c.point,r.heavyOrb?10.5:3.2,r.heavyOrb?140:28);for(const d of h)this.destruction.shatterPillar(d.center,d.size),this.explosions.spawn(d.center,8.2,.7),this.audio.playExplosion(1.4);r.heavyOrb?(this.destruction.spawnCrater(c.point,c.normal,10.5),this.audio.playExplosion(1.85),this.onBeamImpact?.(c.point,c.normal,r.explosiveScale,!0)):r.explosiveScale>=1.8?(this.destruction.spawnCrater(c.point,c.normal,r.explosiveScale*1.55),this.audio.playExplosion(.5)):this.destruction.spawnDust(c.point.clone().addScaledVector(c.normal,.5),c.normal.clone().multiplyScalar(4),1.4,4.2,.65),this.removeBoltAt(s);continue}if(r.pos.addScaledVector(r.vel,e),r.mesh.position.copy(r.pos),r.style==="pink_orb")r.mesh.rotation.y+=e*7,r.mesh.rotation.x+=e*4.5;else if(r.style==="sky_meteor"){r.mesh.lookAt(r.pos.clone().add(r.vel));const h=r.mesh.children[0];h&&(h.rotation.x+=e*5.2,h.rotation.y+=e*7.4);const d=1+Math.sin(r.age*34)*.06;r.mesh.scale.setScalar(r.radius*d)}else if(!r.heavyOrb)r.mesh.lookAt(r.pos.clone().add(r.vel));else{const h=1+Math.sin(r.age*38)*.08;r.mesh.scale.setScalar(r.radius*h)}r.trail&&(r.trail.addPoint(r.pos),r.trail.update(e,t))}for(let s=this.beams.length-1;s>=0;s--){const r=this.beams[s];if(!r.inClash){if(r.age+=e,r.age>=r.maxAge){this.scene.remove(r.group),r.coreMat.dispose(),r.outerMat.dispose(),r.flareMat.dispose(),r.muzzleMat.dispose(),this.beams.splice(s,1);continue}if(this.hexShields){const d=r.team==="boss"?"player":"boss",u=this.hexShields.interceptBeam(r.origin,r.dir,r.fullLength,d);u?(r.length=u.distance,r.endPoint.copy(u.point),r.blockedByShield=!0,r.shieldBlockAge+=e,r.shieldImpactTick-=e,r.shieldImpactTick<=0&&(this.hexShields.pulseBarrierHit(u.barrierIndex,u.point,u.normal,"beam"),r.shieldImpactTick=.085)):(r.length=r.fullLength,r.endPoint.copy(r.origin).addScaledVector(r.dir,r.fullLength),r.blockedByShield=!1)}}const o=r.inClash?.14:r.age/r.maxAge,l=r.inClash?1.48:o<.12?.55+o/.12*.95:1.5-(o-.12)*1.55,c=1+Math.sin((r.inClash?this.globalTime:r.age)*78)*.11,h=Math.max(.02,l*c);r.coreMesh.scale.set(r.radius*.54*h,r.radius*.54*h,r.length),r.outerMesh.scale.set(r.radius*1.68*h,r.radius*1.68*h,r.length),r.flareMesh.scale.setScalar(r.radius*2*h),r.endFlareMesh.position.z=r.length,r.endFlareMesh.scale.setScalar(r.radius*(r.blockedByShield||r.inClash?2.65:1.75)*h),r.muzzleRingMesh.scale.setScalar(r.radius*(2+o*3.2)),r.coreMat.opacity=r.inClash?1:Math.max(0,1-Math.pow(o,2.2)),r.flareMat.opacity=r.inClash?.98:Math.max(0,(1-o)*.95),r.muzzleMat.opacity=r.inClash?.9:Math.max(0,(1-o)*.88),r.outerMat.uniforms.uTime.value=r.inClash?this.globalTime:r.age,r.outerMat.uniforms.uOpacity.value=r.inClash?.96:Math.max(0,(1-o)*.94)}}removeBoltAt(e){const t=this.bolts[e];t&&(this.scene.remove(t.mesh),t.trail&&t.trail.dispose(this.scene),this.bolts.splice(e,1))}removeBoltByRef(e){const t=this.bolts.indexOf(e);t!==-1&&this.removeBoltAt(t)}reset(){for(this.clashActive=!1,this.clashPlayerBeam=null,this.clashBossBeam=null,this.clashGroup.visible=!1;this.bolts.length>0;)this.removeBoltAt(0);for(const e of this.beams)this.scene.remove(e.group),e.coreMat.dispose(),e.outerMat.dispose(),e.flareMat.dispose(),e.muzzleMat.dispose();this.beams.length=0}}const ul={gold:{primary:16770186,secondary:16736794,accent:16736168},cyan:{primary:10287103,secondary:2004735,accent:16777215},crimson:{primary:16739906,secondary:16762954,accent:16727178},violet:{primary:13999359,secondary:7026943,accent:9369087}},E0=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,A0=`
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
`;class qt{mesh;frontMesh;backMesh;frontMat;backMat;time=0;constructor(e="gold",t=4.5){const i=ul[e];this.frontMat=new Je({transparent:!0,depthWrite:!1,side:st,blending:ct,uniforms:{uTime:{value:0},uOpacity:{value:1},uCharge:{value:0},uPrimary:{value:new ye(i.primary)},uSecondary:{value:new ye(i.secondary)},uAccent:{value:new ye(i.accent)}},vertexShader:E0,fragmentShader:A0}),this.backMat=this.frontMat.clone(),this.backMat.uniforms={uTime:{value:0},uOpacity:{value:.45},uCharge:{value:0},uPrimary:{value:new ye(i.secondary)},uSecondary:{value:new ye(i.accent)},uAccent:{value:new ye(i.primary)}};const n=new Zt(t*2,t*2);this.frontMesh=new le(n,this.frontMat),this.frontMesh.renderOrder=9,this.backMesh=new le(n,this.backMat),this.backMesh.position.z=-.35,this.backMesh.scale.setScalar(1.16),this.backMesh.renderOrder=8,this.mesh=new Ct,this.mesh.add(this.backMesh),this.mesh.add(this.frontMesh)}setPalette(e){const t=ul[e];this.frontMat.uniforms.uPrimary.value.setHex(t.primary),this.frontMat.uniforms.uSecondary.value.setHex(t.secondary),this.frontMat.uniforms.uAccent.value.setHex(t.accent),this.backMat.uniforms.uPrimary.value.setHex(t.secondary),this.backMat.uniforms.uSecondary.value.setHex(t.accent),this.backMat.uniforms.uAccent.value.setHex(t.primary)}setCharge(e){const t=te.clamp(e,0,1);this.frontMat.uniforms.uCharge.value=t,this.backMat.uniforms.uCharge.value=t,this.backMesh.position.z=-.35-t*.55}setOpacity(e){const t=te.clamp(e,0,1);this.frontMat.uniforms.uOpacity.value=t,this.backMat.uniforms.uOpacity.value=t*.42,this.mesh.visible=t>.01}getOpacity(){return this.frontMat.uniforms.uOpacity.value}update(e){this.time+=e,this.frontMat.uniforms.uTime.value=this.time,this.backMat.uniforms.uTime.value=-this.time*.65}dispose(){this.frontMesh.geometry.dispose(),this.frontMat.dispose(),this.backMat.dispose()}}class C0{pos=new y(0,6.5,48);vel=new y;radius=1.25;yaw=0;pitch=.08;hp=100;maxHp=100;mana=100;maxMana=100;autoDeflectCount=0;perfectDodgeCount=0;wallKickCount=0;dashCooldown=0;dashMaxCooldown=.72;dashBurstTimer=0;boltFireTimer=0;salvoCooldown=0;salvoMaxCooldown=5;salvoShotsLeft=0;salvoShotIndex=0;salvoFireTimer=0;salvoVisTimer=0;salvoSigilOffsets=[{x:-5.2,y:2.6,z:-1.8,fanX:-.95,fanY:.52},{x:5.2,y:2.6,z:-1.8,fanX:.95,fanY:.52},{x:-4.4,y:4.5,z:-1.4,fanX:-.72,fanY:.85},{x:4.4,y:4.5,z:-1.4,fanX:.72,fanY:.85},{x:-3.2,y:.9,z:-1.5,fanX:-.88,fanY:.14},{x:3.2,y:.9,z:-1.5,fanX:.88,fanY:.14},{x:-2.2,y:5.6,z:-1.1,fanX:-.38,fanY:.98},{x:2.2,y:5.6,z:-1.1,fanX:.38,fanY:.98}];salvoSigils=[];salvoPulse=[];perfectDodgeTimer=0;perfectDodgeCooldown=0;nearWallForKick=!1;isChargingBeam=!1;beamCharge=0;beamChargeTime=.65;beamChargeSoundPlayed=!1;launchTimer=0;launchElapsed=0;launchHeavy=!1;launchOriginPos=new y;slamCooldown=0;wasWallSlammed=!1;wallScrapeTimer=0;tumbleSpin=new y;pendingLaunchVel=null;skimTimer=0;beamShieldTick=0;hurtInvuln=0;manualLookCooldown=0;group;bodyMesh;bodyMat;energyBarMesh;energyBarMat;energyStripFlash=0;energyPulseTime=0;ribbon;castSigil;fpVisualActive=!1;fpRightFocusSigil;fpLeftFocusSigil;fpRightRecoil=0;fpSwayX=0;fpSwayY=0;fpPitchKick=0;ragdollQuat=new At;ragdollAngVel=new y;ragdollBlend=0;ragdollDeltaQuat=new At;ragdollAxisTmp=new y;world;destruction;audio;hexShields;sonicBooms;explosions;projectiles;hooks;constructor(e,t,i,n,s,r,o,l,c){this.world=t,this.destruction=i,this.audio=n,this.hexShields=s,this.sonicBooms=r,this.explosions=o,this.projectiles=l,this.hooks=c,this.group=new Ct;const h=new xt(1.15,2.5,.95);this.bodyMat=new ai({color:15218708,emissive:4590594,roughness:.34,metalness:.12}),this.bodyMesh=new le(h,this.bodyMat),this.bodyMesh.castShadow=!0,this.bodyMesh.receiveShadow=!0,this.group.add(this.bodyMesh);const d=new xt(.22,1.98,.024),u=new nt({color:1836805}),p=new le(d,u);p.position.set(0,0,.476),this.group.add(p);const g=new xt(.145,.045,.03),v=new nt({color:7223858}),m=new le(g,v);m.position.set(0,.945,.482),this.group.add(m);const f=new xt(.148,1.88,.034);f.translate(0,.94,0),this.energyBarMat=new nt({color:16777215}),this.energyBarMesh=new le(f,this.energyBarMat),this.energyBarMesh.position.set(0,-.94,.485),this.group.add(this.energyBarMesh),this.group.position.copy(this.pos),e.add(this.group),this.ribbon=new qr(e,{maxPoints:120,width:.56,maxAge:1.32,color:16777215,minSpacing:.44}),this.castSigil=new qt("cyan",2.4),this.castSigil.setOpacity(0),e.add(this.castSigil.mesh),this.fpRightFocusSigil=new qt("cyan",.56),this.fpRightFocusSigil.setOpacity(0),this.fpRightFocusSigil.mesh.visible=!1,e.add(this.fpRightFocusSigil.mesh),this.fpLeftFocusSigil=new qt("cyan",.46),this.fpLeftFocusSigil.setOpacity(0),this.fpLeftFocusSigil.mesh.visible=!1,e.add(this.fpLeftFocusSigil.mesh);for(let x=0;x<this.salvoSigilOffsets.length;x++){const M=new qt("cyan",1.48);M.setOpacity(0),M.mesh.visible=!1,e.add(M.mesh),this.salvoSigils.push(M),this.salvoPulse.push(0)}}reset(){this.pos.set(0,8,72),this.vel.set(0,0,0),this.yaw=0,this.pitch=.14,this.hp=this.maxHp,this.mana=this.maxMana,this.dashCooldown=0,this.dashBurstTimer=0,this.boltFireTimer=0,this.salvoCooldown=0,this.salvoShotsLeft=0,this.salvoShotIndex=0,this.salvoFireTimer=0,this.salvoVisTimer=0;for(let e=0;e<this.salvoSigils.length;e++)this.salvoSigils[e].setOpacity(0),this.salvoSigils[e].mesh.visible=!1,this.salvoPulse[e]=0;this.perfectDodgeTimer=0,this.perfectDodgeCooldown=0,this.nearWallForKick=!1,this.isChargingBeam=!1,this.beamCharge=0,this.beamChargeSoundPlayed=!1,this.hurtInvuln=0,this.launchTimer=0,this.launchElapsed=0,this.launchHeavy=!1,this.slamCooldown=0,this.wasWallSlammed=!1,this.wallScrapeTimer=0,this.pendingLaunchVel=null,this.energyStripFlash=0,this.energyPulseTime=0,this.energyBarMesh.scale.set(1,1,1),this.energyBarMat.color.setHex(16777215),this.autoDeflectCount=0,this.perfectDodgeCount=0,this.wallKickCount=0,this.ribbon.clear(),this.castSigil.setOpacity(0),this.fpRightRecoil=0,this.fpSwayX=0,this.fpSwayY=0,this.fpPitchKick=0,this.ragdollQuat.identity(),this.ragdollAngVel.set(0,0,0),this.ragdollBlend=0,this.fpRightFocusSigil.setOpacity(0),this.fpRightFocusSigil.mesh.visible=!1,this.fpLeftFocusSigil.setOpacity(0),this.fpLeftFocusSigil.mesh.visible=!1,this.group.position.copy(this.pos),this.group.rotation.set(0,0,0)}setFirstPersonVisualMode(e){this.fpVisualActive=e,this.group.visible=!e,this.ribbon.mesh.visible=!e,e||(this.fpRightFocusSigil.mesh.visible=!1,this.fpLeftFocusSigil.mesh.visible=!1)}getFirstPersonPitchKick(){return this.fpPitchKick}isLaunched(){return this.launchTimer>0}interceptIncomingBeamsImmediate(e){if(e.autoDefense&&this.launchTimer<=0&&(this.mana>=4||e.infiniteMana))for(const i of this.projectiles.beams){if(!i.active||i.team!=="boss"||i.blockedByShield||i.inClash)continue;const n=this.hexShields.planDefenseForBeam(this.pos,i.origin,i.dir,i.fullLength,i.radius,i.massive,"player",7792895);n&&(this.projectiles.truncateBeamAtShield(i,n.distance,n.point),this.hexShields.pulseBarrierHit(n.barrierIndex,n.point,n.normal,"beam"))}}releaseQueuedLaunch(){if(!this.pendingLaunchVel)return;this.vel.copy(this.pendingLaunchVel);const e=this.pendingLaunchVel.clone().normalize();this.sonicBooms.spawn(this.pos.clone(),e,12),this.audio.playSonicDash(),this.pendingLaunchVel=null}getCameraForward(){const e=new y(0,0,-1),t=new bt(this.pitch,this.yaw,0,"YXZ");return e.applyEuler(t).normalize(),e}getCameraRight(){return new y(Math.cos(this.yaw),0,-Math.sin(this.yaw)).normalize()}getDashCooldownRatio(){return Math.max(0,Math.min(1,this.dashCooldown/this.dashMaxCooldown))}getSalvoCooldownRatio(){return Math.max(0,Math.min(1,this.salvoCooldown/this.salvoMaxCooldown))}isSalvoActive(){return this.salvoShotsLeft>0}update(e,t,i,n,s){const r=t.consumeMouseDelta();Math.abs(r.x)>5e-4||Math.abs(r.y)>5e-4?(this.yaw-=r.x,this.pitch=te.clamp(this.pitch-r.y,-1.25,1.25),this.manualLookCooldown=.42,this.fpSwayX=te.clamp(this.fpSwayX-r.x*1.15,-.22,.22),this.fpSwayY=te.clamp(this.fpSwayY+r.y*1.15,-.18,.18)):this.manualLookCooldown=Math.max(0,this.manualLookCooldown-e);const o=Math.exp(-9.5*e);if(this.fpSwayX*=o,this.fpSwayY*=o,this.fpRightRecoil=Math.max(0,this.fpRightRecoil-e*5.8),this.fpPitchKick*=Math.exp(-14*e),s.targetLock&&this.manualLookCooldown<=0){const W=n.clone().sub(this.pos),Q=Math.hypot(W.x,W.z);if(Q>1.5){const de=Math.atan2(-W.x,-W.z),ae=te.clamp(Math.atan2(W.y-.8,Q),-1.05,1.05);let N=de-this.yaw;for(;N>Math.PI;)N-=Math.PI*2;for(;N<-Math.PI;)N+=Math.PI*2;const K=1-Math.exp(-6.5*e);this.yaw+=N*K,this.pitch=te.lerp(this.pitch,ae,K)}}this.dashCooldown=Math.max(0,this.dashCooldown-e),this.dashBurstTimer=Math.max(0,this.dashBurstTimer-e),this.boltFireTimer=Math.max(0,this.boltFireTimer-e),this.salvoCooldown=Math.max(0,this.salvoCooldown-e),this.salvoVisTimer=Math.max(0,this.salvoVisTimer-e),this.hurtInvuln=Math.max(0,this.hurtInvuln-e),this.beamShieldTick=Math.max(0,this.beamShieldTick-e),this.slamCooldown=Math.max(0,this.slamCooldown-e),this.wallScrapeTimer=Math.max(0,this.wallScrapeTimer-e),this.perfectDodgeTimer=Math.max(0,this.perfectDodgeTimer-e),this.perfectDodgeCooldown=Math.max(0,this.perfectDodgeCooldown-e);const l=this.getCameraForward(),c=this.getCameraRight(),h=t.getMoveAxes(),d=new y;d.addScaledVector(l,h.forward),d.addScaledVector(c,h.x),d.y+=h.vertical;const u=Math.min(1,d.length());u>1e-4&&d.normalize();const p=this.world.sampleGroundSurfaceHeight(this.pos,5.2),g=this.world.findNearestWall(this.pos,4);this.nearWallForKick=g!==null;const v=this.projectiles.isBeamClashActive();if(v){this.vel.multiplyScalar(Math.exp(-9*e));const W=n.clone().sub(this.pos),Q=Math.hypot(W.x,W.z);if(Q>1){const de=Math.atan2(-W.x,-W.z),ae=te.clamp(Math.atan2(W.y-.5,Q),-1,1);let N=de-this.yaw;for(;N>Math.PI;)N-=Math.PI*2;for(;N<-Math.PI;)N+=Math.PI*2;const K=1-Math.exp(-12*e);this.yaw+=N*K,this.pitch=te.lerp(this.pitch,ae,K)}}else if(this.launchTimer>0){this.launchTimer=Math.max(0,this.launchTimer-e),this.launchElapsed+=e,this.vel.y-=46*e;const W=t.wasDashPressed();if(g&&this.launchElapsed>.14&&W){this.launchTimer=0,this.wasWallSlammed=!1;const Q=g.normal.clone().multiplyScalar(.82).add(new y(0,.44,0)).addScaledVector(u>.08?d:l,.36).normalize();this.vel.copy(Q).multiplyScalar(144),this.dashCooldown=this.dashMaxCooldown*.58,this.dashBurstTimer=.32,this.hurtInvuln=Math.max(this.hurtInvuln,.36),this.energyStripFlash=1,this.wallKickCount++,this.destruction.spawnCrater(g.point,g.normal,3.4),this.sonicBooms.spawn(this.pos.clone(),Q,11.6),this.audio.playWallKick(),this.hooks.onCameraShake(.62),this.hooks.onChroma(.9)}else if(this.launchElapsed>.42&&W&&this.dashCooldown<=0){this.launchTimer=0,this.wasWallSlammed=!1;const Q=u>.08?d.clone():l.clone();this.vel.copy(Q).multiplyScalar(126),this.dashCooldown=this.dashMaxCooldown,this.dashBurstTimer=.28,this.sonicBooms.spawn(this.pos.clone(),Q,10.8),this.audio.playSonicDash(),this.hooks.onCameraShake(.55),this.hooks.onChroma(.75)}else{const de=p!==null&&this.pos.y-p.y<=this.radius+1.1?1.85:.24;this.vel.multiplyScalar(Math.exp(-de*e))}}else{if(t.wasDashPressed()&&this.dashCooldown<=0){let ae=u>.08?d.clone():l.clone(),N=148,K=!1;g&&g.distance<3.5&&ae.dot(g.normal)>-.35?(K=!0,ae=ae.clone().addScaledVector(g.normal,.58).add(new y(0,.22,0)).normalize(),N=158,this.wallKickCount++,this.destruction.spawnCrater(g.point,g.normal,3),this.audio.playWallKick()):this.audio.playSonicDash(),this.vel.copy(ae).multiplyScalar(N),this.dashCooldown=K?this.dashMaxCooldown*.65:this.dashMaxCooldown,this.dashBurstTimer=.3,this.sonicBooms.spawn(this.pos.clone(),ae,K?12.2:11.4),this.hooks.onCameraShake(K?.64:.55),this.hooks.onChroma(.8),this.perfectDodgeCooldown<=0&&this.checkPerfectDodgeThreat()&&(this.perfectDodgeTimer=3.4,this.perfectDodgeCooldown=1.25,this.hurtInvuln=Math.max(this.hurtInvuln,.45),this.mana=Math.min(this.maxMana,this.mana+35),this.energyStripFlash=1,this.perfectDodgeCount++,this.sonicBooms.spawn(this.pos.clone(),ae.clone().negate(),13.8),this.audio.playPerfectDodge(),this.hooks.onPerfectDodge(this.pos.clone()),this.hooks.onChroma(1.3),this.hooks.onFlash(.22)),p!==null&&this.destruction.spawnSkimDebris(this.pos,this.vel,1.55,p.y)}const W=66;if(this.dashBurstTimer>.05){if(this.vel.multiplyScalar(Math.exp(-1.45*e)),u>.06){const ae=this.vel.length();if(ae>8){const N=this.vel.clone().divideScalar(ae),K=1-Math.exp(-3.8*e);N.lerp(d,K).normalize(),this.vel.copy(N).multiplyScalar(ae)}}}else if(u>.04){const ae=this.vel.length(),N=W*u;if(ae>14){const K=this.vel.clone().divideScalar(ae),oe=1-Math.exp(-7.4*e),ie=K.lerp(d,oe).normalize(),be=1-Math.exp(-6.2*e),De=te.lerp(ae,Math.max(N,ae*.94),be);this.vel.copy(ie).multiplyScalar(De)}else{const K=d.clone().multiplyScalar(N);this.vel.lerp(K,1-Math.exp(-9*e))}}else this.vel.multiplyScalar(Math.exp(-5.2*e));const Q=this.dashBurstTimer>0?156:W,de=this.vel.length();if(de>Q){const ae=te.lerp(de,Q,1-Math.exp(-7.8*e));this.vel.multiplyScalar(ae/de)}}const m=this.vel.length(),f=this.vel.clone();this.pos.addScaledVector(this.vel,e);const x=new y;if(this.world.resolveSphereCollision(this.pos,this.vel,this.radius,x)&&this.launchTimer>0){const W=Math.abs(x.y)<.45,Q=-f.dot(x);if(W)if(Q>18&&this.slamCooldown<=0){this.slamCooldown=.28,this.wasWallSlammed=!0;const de=te.clamp(Q*.14,5.8,10.6),ae=this.pos.clone().addScaledVector(x,-this.radius*.65),N=this.world.damageBreakableNear(ae,4.5,Q>34?120:60);for(const be of N)this.destruction.shatterPillar(be.center,be.size),this.explosions.spawn(be.center,8.5,.75);this.destruction.spawnCrater(ae,x,de),this.destruction.spawnWallScrape(ae,x,f,1.65),this.audio.playExplosion(1.55),this.hooks.onCameraShake(1.85),this.hooks.onChroma(1.3),Q>38&&(this.hooks.onImpactFrame("silhouette",.135,ae),this.hooks.onHitstop(.095));const K=f.clone().addScaledVector(x,Q),oe=te.clamp(Q*.24,11,24);this.vel.set(x.x*oe+K.x*.32,Math.min(K.y*.3,-22),x.z*oe+K.z*.32);const ie=te.clamp(Q*.14,3.4,9);this.ragdollAngVel.set(-Math.sign(this.ragdollAngVel.x||1)*ie*.78+(Math.random()-.5)*2.2,(Math.random()-.5)*ie*.6,-Math.sign(this.ragdollAngVel.z||1)*ie*.94)}else m>16&&this.wallScrapeTimer<=0&&(this.destruction.spawnWallScrape(this.pos,x,f,1),this.wallScrapeTimer=.065);else if(Q>20&&this.slamCooldown<=0){this.slamCooldown=.28;const de=te.clamp(Q*.14,6,11.2),ae=this.pos.clone().addScaledVector(x,-this.radius*.65);this.destruction.spawnCrater(ae,x,de),this.audio.playExplosion(1.5),this.hooks.onCameraShake(1.75),this.hooks.onChroma(1.2),Q>42&&!this.wasWallSlammed&&(this.hooks.onImpactFrame("silhouette",.14,ae),this.hooks.onHitstop(.1));const N=f.clone().addScaledVector(x,Q);if(this.wasWallSlammed)this.vel.copy(N.multiplyScalar(.42)),this.vel.y=0,this.wasWallSlammed=!1,this.ragdollAngVel.multiplyScalar(.32);else{this.vel.copy(N.multiplyScalar(.88)).addScaledVector(x,Math.min(18,Q*.18));const K=te.clamp(Q*.11,1.4,5.2);Q>12&&(this.ragdollAngVel.x=-Math.sign(this.ragdollAngVel.x||1)*K*.85,this.ragdollAngVel.z*=.72)}}else m>18&&x.y>.7&&(this.vel.y=Math.max(0,this.vel.y))}const _=this.world.sampleGroundSurfaceHeight(this.pos,5.2),A=Math.hypot(this.vel.x,this.vel.z);if(_!==null&&(this.launchTimer>0&&A>15||A>40)&&(this.skimTimer-=e,this.skimTimer<=0)){const W=this.launchTimer>0,Q=W?te.clamp(A/46,1,2):te.clamp(A/68,.75,1.5);this.destruction.spawnSkimDebris(this.pos,this.vel,Q,_.y),this.skimTimer=W?.022:this.dashBurstTimer>0?.03:.055}s.infiniteMana?this.mana=this.maxMana:this.mana=Math.min(this.maxMana,this.mana+18*e),this.processAutoDefenseAndDamage(e,s);const E=new y().crossVectors(c,l).normalize(),C=this.pos.clone().add(new y(0,.85,0)),P=this.computeAimPoint(i,n,s.targetLock),T=this.fpVisualActive?C.clone().addScaledVector(l,2.25).addScaledVector(c,.92).addScaledVector(E,-.54):this.pos.clone().addScaledVector(c,1.2).addScaledVector(l,1.6),S=P.clone().sub(T).normalize(),D=this.launchTimer<=.15&&!v,z=this.perfectDodgeTimer>0?12:24;if(D&&t.wasSalvoPressed()&&this.salvoCooldown<=0&&this.salvoShotsLeft<=0&&(this.mana>=z||s.infiniteMana)&&(this.salvoCooldown=this.salvoMaxCooldown,this.salvoShotsLeft=12,this.salvoShotIndex=0,this.salvoFireTimer=.08,this.salvoVisTimer=1.25,s.infiniteMana||(this.mana=Math.max(0,this.mana-z)),this.energyStripFlash=1,this.audio.playSalvoSummon(),this.hooks.onCameraShake(.36),this.hooks.onChroma(.42)),this.salvoShotsLeft>0||this.salvoVisTimer>0){const W=te.clamp((1.25-this.salvoVisTimer)/.14,0,1),Q=this.salvoShotsLeft>0?1:te.clamp(this.salvoVisTimer/.42,0,1),de=Math.min(W,Q)*.96;for(let ae=0;ae<this.salvoSigils.length;ae++){const N=this.salvoSigilOffsets[ae],K=this.salvoSigils[ae];this.salvoPulse[ae]=Math.max(0,this.salvoPulse[ae]-e*5.2);const oe=.72+W*.28+this.salvoPulse[ae]*.12,ie=Math.sin(this.energyPulseTime*7+ae*.9)*.18,be=this.fpVisualActive?C.clone().addScaledVector(c,N.x*.96*oe).addScaledVector(E,(N.y-3)*.72*oe+ie).addScaledVector(l,3.6+ae%4*.35):this.pos.clone().addScaledVector(c,N.x*oe).addScaledVector(E,(N.y-1.2)*oe+ie).addScaledVector(l,N.z);K.mesh.visible=de>.02,K.mesh.position.copy(be),K.mesh.lookAt(n),K.setOpacity(de),K.setCharge(.55+this.salvoPulse[ae]*.45),K.mesh.scale.setScalar((.55+W*.45)*(1+this.salvoPulse[ae]*.36)),K.update(e)}if(this.salvoShotsLeft>0&&(this.salvoFireTimer-=e,this.salvoFireTimer<=0)){const ae=this.salvoShotIndex%this.salvoSigils.length,N=this.salvoSigilOffsets[ae],K=this.salvoSigils[ae].mesh.position.clone(),oe=l.clone().multiplyScalar(.56).addScaledVector(c,N.fanX*.72).addScaledVector(E,N.fanY*.56).normalize(),ie=new y().crossVectors(oe,l).normalize();ie.lengthSq()<.01&&ie.copy(E),this.projectiles.spawnBolt({team:"player",style:"arcane_lance",origin:K,direction:oe,speed:136,damage:20,knockbackForce:54,radius:.78,homingStrength:5.5,curveAxis:ie,curveStrength:1.5,explosiveScale:2.15,withTrail:!0,trailAge:.58,trailWidth:.62,colorCore:16056319,colorGlow:3990271}),this.salvoPulse[ae]=1,this.audio.playMagicBolt(!1),this.salvoShotsLeft--,this.salvoShotIndex++,this.salvoFireTimer=.052,this.salvoShotsLeft===0&&(this.salvoVisTimer=Math.max(this.salvoVisTimer,.42))}}else for(let W=0;W<this.salvoSigils.length;W++)this.salvoSigils[W].mesh.visible&&(this.salvoSigils[W].mesh.visible=!1);D&&t.isFireHeld()&&!this.isChargingBeam&&this.boltFireTimer<=0&&(this.projectiles.spawnBolt({team:"player",style:"arcane_lance",origin:T,direction:S,speed:162,damage:11,knockbackForce:32,radius:.72,homingStrength:s.targetLock?3.5:2.4,explosiveScale:1.75,withTrail:!0,colorCore:16056063,colorGlow:3526911}),this.audio.playMagicBolt(!1),this.boltFireTimer=.135,this.fpRightRecoil=1,this.fpPitchKick=Math.min(.032,this.fpPitchKick+.011),this.castSigil.setPalette("cyan"),this.castSigil.setOpacity(.84),this.castSigil.setCharge(.35),this.castSigil.mesh.scale.setScalar(.56));const I=D&&t.isBeamChargeHeld(),B=this.perfectDodgeTimer>0,Y=B?12:30;if(I&&(this.mana>=(B?10:24)||s.infiniteMana||this.isChargingBeam)){this.isChargingBeam||(this.isChargingBeam=!0,this.beamCharge=0,this.beamChargeSoundPlayed=!1),this.beamChargeSoundPlayed||(this.audio.playBeamCharge(),this.beamChargeSoundPlayed=!0);const W=B?.12:this.beamChargeTime;if(this.beamCharge=Math.min(1,this.beamCharge+e/W),this.castSigil.setPalette("cyan"),this.castSigil.setOpacity(.96),this.castSigil.setCharge(this.beamCharge),this.castSigil.mesh.scale.setScalar(.65+this.beamCharge*(B?1.55:1.2)),this.beamCharge>=1){const Q=this.fpVisualActive?C.clone().addScaledVector(l,2.75).addScaledVector(E,-.34):this.pos.clone().addScaledVector(l,2.8),de=P.clone().sub(Q).normalize();this.projectiles.spawnBeam({team:"player",origin:Q,direction:de,maxLength:360,radius:B?2.85:2.3,duration:B?.82:.65,damagePerSecond:B?195:155,knockbackForce:B?185:155,massive:!0,colorCore:16777215,colorOuter:B?7272703:3528447}),s.infiniteMana||(this.mana=Math.max(0,this.mana-Y)),B&&(this.perfectDodgeTimer=0),this.fpRightRecoil=1.4,this.fpPitchKick=Math.min(.085,this.fpPitchKick+.055),this.vel.addScaledVector(de,-22),this.hooks.onCameraShake(B?1.28:1.05),this.hooks.onChroma(B?1.25:1),this.hooks.onFlash(B?.3:.24),this.isChargingBeam=!1,this.beamCharge=0}}else this.isChargingBeam&&(this.isChargingBeam=!1,this.beamCharge=0);if(this.group.position.copy(this.pos),this.launchTimer>0){this.group.rotation.x+=this.tumbleSpin.x*e,this.group.rotation.y+=this.tumbleSpin.y*e,this.group.rotation.z+=this.tumbleSpin.z*e;const W=_!==null&&this.pos.y-_.y<=this.radius+1.1,Q=Math.exp(-(W?2.6:.52)*e);this.ragdollAngVel.multiplyScalar(Q);const de=this.ragdollAngVel.length();de>.01&&(this.ragdollAxisTmp.copy(this.ragdollAngVel).divideScalar(de),this.ragdollDeltaQuat.setFromAxisAngle(this.ragdollAxisTmp,de*e),this.ragdollQuat.multiply(this.ragdollDeltaQuat).normalize()),this.ragdollBlend=Math.min(1,this.ragdollBlend+e*12)}else{const W=this.vel.dot(c),Q=this.vel.dot(l),de=te.clamp(-W*.013,-.52,.52),ae=te.clamp(-Q*.0085,-.38,.38);this.group.rotation.order="YXZ",this.group.rotation.y=this.yaw;const N=1-Math.exp(-11.5*e);this.group.rotation.z=te.lerp(this.group.rotation.z,de,N),this.group.rotation.x=te.lerp(this.group.rotation.x,ae,N),this.ragdollBlend>.001&&(this.ragdollBlend*=Math.exp(-10.5*e),this.ragdollBlend<.005&&(this.ragdollBlend=0))}this.bodyMat.emissive.setHex(this.hurtInvuln>0?16777215:3868672),this.energyPulseTime+=e,this.energyStripFlash=Math.max(0,this.energyStripFlash-e*5.2);const X=s.infiniteMana?1:te.clamp(this.mana/this.maxMana,0,1),J=Math.max(.03,X),H=1-Math.exp(-16*e);if(this.energyBarMesh.scale.y=te.lerp(this.energyBarMesh.scale.y,J,H),this.energyBarMesh.scale.x=1+this.energyStripFlash*.28+(this.isChargingBeam?this.beamCharge*.22:0),this.perfectDodgeTimer>0){const W=.5+.5*Math.sin(this.energyPulseTime*22);this.energyBarMat.color.setRGB(.62+.38*W,.96,.72+.28*(1-W))}else if(this.isChargingBeam){const W=.5+.5*Math.sin(this.energyPulseTime*28);this.energyBarMat.color.setRGB(.68+.32*W,.96,1)}else if(this.energyStripFlash>.05)this.energyBarMat.color.setRGB(.76+.24*(1-this.energyStripFlash),.96,1);else if(!s.infiniteMana&&X<.25){const W=.5+.5*Math.sin(this.energyPulseTime*18);this.energyBarMat.color.setRGB(1,.52+.48*W,.38+.62*W)}else this.energyBarMat.color.setHex(16777215);if(this.ribbon.addPoint(this.pos),this.ribbon.update(e,i.position),this.castSigil.update(e),this.fpVisualActive){this.castSigil.setOpacity(0),this.castSigil.mesh.visible=!1;const W=this.isChargingBeam?this.beamCharge:0,Q=Math.sin(this.energyPulseTime*3.2)*.032,de=Math.cos(this.energyPulseTime*2.1)*.022,ae=te.clamp(this.vel.length()/120,0,1),N=te.lerp(.96,.04,W)+this.fpSwayX+de,K=te.lerp(-.56,-.24,W)+this.fpSwayY+Q,oe=te.lerp(2.28,2.55,W)-this.fpRightRecoil*.28-ae*.14,ie=C.clone().addScaledVector(l,oe).addScaledVector(c,N).addScaledVector(E,K);this.fpRightFocusSigil.mesh.visible=this.launchTimer<=.1,this.fpRightFocusSigil.mesh.position.copy(ie),this.fpRightFocusSigil.mesh.lookAt(P),this.fpRightFocusSigil.setPalette(this.perfectDodgeTimer>0?"gold":"cyan"),this.fpRightFocusSigil.setOpacity(this.isChargingBeam?.95:.42+this.fpRightRecoil*.54+(this.perfectDodgeTimer>0?.22:0)),this.fpRightFocusSigil.setCharge(this.isChargingBeam?W:.22+this.fpRightRecoil*.65+(this.perfectDodgeTimer>0?.35:0)),this.fpRightFocusSigil.mesh.scale.setScalar(this.isChargingBeam?.92+W*(this.perfectDodgeTimer>0?1.25:.95):.76+this.fpRightRecoil*.28),this.fpRightFocusSigil.update(e*(1.2+W*2.2+this.fpRightRecoil*1.8));const be=te.lerp(-1.04,-.04,W)+this.fpSwayX*.85-de,De=te.lerp(-.66,-.24,W)+this.fpSwayY*.85-Q*.8,Oe=te.lerp(2.18,2.88,W)-ae*.12,rt=C.clone().addScaledVector(l,Oe).addScaledVector(c,be).addScaledVector(E,De),Ve=this.launchTimer<=.1&&(this.isChargingBeam||this.perfectDodgeTimer>0||this.salvoShotsLeft>0);this.fpLeftFocusSigil.mesh.visible=Ve,Ve&&(this.fpLeftFocusSigil.mesh.position.copy(rt),this.fpLeftFocusSigil.mesh.lookAt(P),this.fpLeftFocusSigil.setPalette(this.perfectDodgeTimer>0?"gold":"cyan"),this.fpLeftFocusSigil.setOpacity(this.isChargingBeam?.84:.48),this.fpLeftFocusSigil.setCharge(this.isChargingBeam?W*.9:.35),this.fpLeftFocusSigil.mesh.scale.setScalar(this.isChargingBeam?.72+W*.88:.68),this.fpLeftFocusSigil.update(-e*(1.1+W*2)))}else{this.castSigil.mesh.visible=!0;const W=this.pos.clone().addScaledVector(l,2.5).addScaledVector(c,this.isChargingBeam?0:.9);if(this.castSigil.mesh.position.copy(W),this.castSigil.mesh.lookAt(P),!this.isChargingBeam&&this.boltFireTimer<=0){const Q=this.castSigil.getOpacity();this.castSigil.setOpacity(Math.max(0,Q-e*4.5))}}const re=this.vel.length();re>44&&Math.random()<Math.min(.85,(re-38)*.015)&&this.sonicBooms.spawnWindStreak(this.pos,this.vel),this.audio.updateWind(re)}computeAimPoint(e,t,i){const n=new y(0,0,-1).applyQuaternion(e.quaternion).normalize(),s=t.clone().sub(e.position),r=s.length();if(r>3&&r<380&&n.dot(s.clone().divideScalar(r))>(i?.955:.99))return t.clone();const o=this.world.raycast(e.position,n,380);return o?o.point:e.position.clone().addScaledVector(n,240)}processAutoDefenseAndDamage(e,t){const i=t.autoDefense&&this.launchTimer<=0&&(this.mana>=3||t.infiniteMana);for(let n=this.projectiles.bolts.length-1;n>=0;n--){const s=this.projectiles.bolts[n];if(!s.active||s.team!=="boss"||s.dispersed)continue;const r=s.pos.clone().addScaledVector(s.vel,e);if(!s.piercesDefense){i&&this.hexShields.planDefenseForThreat(this.pos,s.id,s.pos,s.vel,"player",7792383);const d=s.style==="curved_arc"?"heavy":"bolt",u=this.hexShields.interceptBolt(s.pos,r,s.radius,"player",d);if(u){this.projectiles.absorbBoltOnShield(s,u.point,u.normal),this.audio.playHexDeflect(!1),this.autoDeflectCount++,this.energyStripFlash=1,t.infiniteMana||(this.mana=Math.max(0,this.mana-1.8)),this.hooks.onCameraShake(.08);continue}}const o=r.clone().sub(s.pos),l=o.lengthSq();let c=s.pos;if(l>1e-6){const d=te.clamp(this.pos.clone().sub(s.pos).dot(o)/l,0,1);c=s.pos.clone().addScaledVector(o,d)}if(this.pos.distanceTo(c)<this.radius+s.radius+(s.heavyOrb?2.4:.45)){const d=s.vel.clone().normalize();if(s.heavyOrb){const u=d.clone().negate();this.hexShields.spawnCluster(this.pos.clone().addScaledVector(u,3.6),u,{team:"player",scale:4.2,duration:.45,shatter:!0,sparkCount:24}),this.sonicBooms.spawnClashStarburst(this.pos,this.pos.clone().addScaledVector(u,20),9.5),this.audio.playShieldBreak(),this.explosions.spawn(this.pos,13.5,1.05),this.audio.playExplosion(2),this.hooks.onImpactFrame("halftone",.17,this.pos),this.hooks.onHitstop(.145);const p=d.clone().multiplyScalar(s.knockbackForce);p.y=Math.min(p.y,-38),this.launchPlayer(s.damage,p,1.55,!0,t,!0)}else{this.explosions.spawn(c,3.6,.48),this.audio.playExplosion(.95),this.hooks.onImpactFrame("silhouette",.125,c),this.hooks.onHitstop(.105);const u=d.clone().multiplyScalar(Math.max(125,s.knockbackForce));u.y+=10,this.launchPlayer(s.damage,u,.95,!1,t,!0)}this.projectiles.removeBoltAt(n)}}for(const n of this.projectiles.beams){if(!n.active||n.team!=="boss"||n.inClash)continue;i&&this.hexShields.planDefenseForBeam(this.pos,n.origin,n.dir,n.fullLength,n.radius,n.massive,"player",7792895);const s=this.hexShields.interceptBeam(n.origin,n.dir,n.fullLength,"player");if(s){this.projectiles.truncateBeamAtShield(n,s.distance,s.point),t.infiniteMana||(this.mana=Math.max(0,this.mana-(n.massive?44:24)*e)),this.beamShieldTick<=0&&(this.hexShields.pulseBarrierHit(s.barrierIndex,s.point,s.normal,"beam"),this.audio.playHexDeflect(!1),this.autoDeflectCount++,this.energyStripFlash=1,this.hooks.onCameraShake(n.massive?.38:.2),this.beamShieldTick=.13),this.vel.addScaledVector(n.dir,(n.massive?26:14)*e);const d=!t.infiniteMana&&this.mana<=1,u=n.massive&&n.shieldBlockAge>.28&&!(t.infiniteMana&&t.godMode);if(d||u)this.hexShields.shatterBarrierAt(s.barrierIndex),this.audio.playShieldBreak(),n.blockedByShield=!1,n.length=n.fullLength;else continue}const r=this.pos.clone().sub(n.origin),o=te.clamp(r.dot(n.dir),0,n.length),c=n.origin.clone().addScaledVector(n.dir,o).distanceTo(this.pos),h=n.radius*1.15+this.radius;if(c<h){n.hasTriggeredImpact||(n.hasTriggeredImpact=!0,this.audio.playShieldBreak(),this.hexShields.spawnCluster(this.pos.clone().addScaledVector(n.dir,-4.4),n.dir.clone().negate(),{team:"player",scale:4.8,duration:.45,shatter:!0,sparkCount:22}),this.explosions.spawn(this.pos,n.massive?12.5:8.5,.95,"energy_clash"),this.audio.playExplosion(1.9),this.hooks.onImpactFrame("halftone",.175,this.pos),this.hooks.onHitstop(.15));const d=n.dir.clone().multiplyScalar(n.knockbackForce);d.y=Math.min(d.y+2,-16),this.launchPlayer(n.damagePerSecond*.42,d,n.massive?1.55:1.15,!0,t,!0)}}}launchPlayer(e,t,i,n,s,r=!1){if(this.hurtInvuln>0)return;s.godMode||(this.hp=Math.max(0,this.hp-e)),this.hurtInvuln=n?.65:.35,this.launchTimer=Math.max(this.launchTimer,i),this.launchElapsed=0,this.launchHeavy=n,this.launchOriginPos.copy(this.pos),this.slamCooldown=0,this.wasWallSlammed=!1,this.isChargingBeam=!1,this.beamCharge=0,r?(this.vel.set(0,0,0),this.pendingLaunchVel=t.clone()):(this.vel.copy(t),this.pendingLaunchVel=null),this.tumbleSpin.set((Math.random()-.5)*16+8,(Math.random()-.5)*14,(Math.random()-.5)*16+7),this.ragdollBlend<.25&&this.ragdollQuat.setFromEuler(new bt(this.pitch,this.yaw,0,"YXZ"));const o=t.clone().normalize(),l=this.getCameraForward(),c=this.getCameraRight(),h=-o.dot(l),d=o.dot(c),u=n?6.8:4.6,p=(Math.abs(h)>.25?Math.sign(h):1)*u*(.72+Math.random()*.38),g=(Math.abs(d)>.2?-Math.sign(d):Math.random()<.5?1:-1)*u*(.62+Math.random()*.42),v=(Math.random()-.5)*u*.55;this.ragdollAngVel.set(p,v,g),this.ragdollBlend=1,this.hooks.onCameraShake(n?1.75:.85),this.hooks.onChroma(n?1.65:.85),this.hooks.onFlash(n?.36:.16)}checkPerfectDodgeThreat(){for(const e of this.projectiles.bolts){if(!e.active||e.team!=="boss"||e.dispersed)continue;const t=e.heavyOrb?20:12;if(e.pos.distanceTo(this.pos)<=t)return!0}for(const e of this.projectiles.beams){if(!e.active||e.team!=="boss"||e.inClash)continue;const t=this.pos.clone().sub(e.origin),i=te.clamp(t.dot(e.dir),0,e.length);if(e.origin.clone().addScaledVector(e.dir,i).distanceTo(this.pos)<=e.radius+8)return!0}return!1}onBeamClashOutcome(e,t,i,n){const s=this.pos.clone().sub(i);if(s.lengthSq()<.01&&s.set(0,0,1),s.normalize(),e==="player_win")this.mana=Math.min(this.maxMana,this.mana+25),this.energyStripFlash=1,this.vel.copy(s).multiplyScalar(28),this.hurtInvuln=Math.max(this.hurtInvuln,.5);else if(e==="boss_win"){const r=s.clone().negate();this.hexShields.spawnCluster(this.pos.clone().addScaledVector(r,3.6),r,{team:"player",scale:4.8,duration:.45,shatter:!0,sparkCount:24}),this.audio.playShieldBreak(),this.explosions.spawn(this.pos,13,1.05,"energy_clash"),this.hooks.onImpactFrame("halftone",.175,this.pos),this.hooks.onHitstop(.145);const o=s.multiplyScalar(175);o.y=Math.min(o.y,-18),this.launchPlayer(24,o,1.45,!0,n,!0)}else this.explosions.spawn(t,10.5,.92,"energy_clash"),this.vel.copy(s).multiplyScalar(58).add(new y(0,10,0)),this.hooks.onCameraShake(1.1),this.hooks.onFlash(.28)}}class R0{pos=new y(0,34,-52);vel=new y;radius=3.2;hp=2400;maxHp=2400;phase=1;stateLabel="ARCANE SOVEREIGN";isTelegraphingBigAttack=!1;targetPos=new y(0,34,-52);smoothTarget=new y(0,34,-52);repositionTimer=3.2;elapsedTime=0;attackMode="idle";attackTimer=.85;subTimer=0;shotsRemaining=0;lastAttack="idle";queuedSignatureAttack=null;beamAimPoint=new y;beamIsCyan=!1;hurtFlash=0;shieldCooldown=0;beamDamageTick=0;cageNodes=[];cagePhase="inactive";cageTimer=0;cageTelegraphDur=.85;cageFadeDur=.52;cageCenter=new y;cageBaseAngle=0;skySigilMain;skySigilInner;skySigilCore;skySlots=[];skyPhase="inactive";skyTimer=0;skyDropTimer=0;skyDropsRemaining=0;skyAscendDur=.88;skyFadeDur=.85;skySigilCenter=new y;skySlantDir=new Ae(1,0);launchTimer=0;staggerMeter=0;hasSlammedThisLaunch=!1;tumbleSpin=new y;pendingLaunchVel=null;lookMatrix=new je;targetQuat=new At;upVec=new y(0,1,0);group;bodyMesh;bodyMat;mainSigil;outerSigil;trail;telegraphLine;telegraphMat;funnels=[];world;destruction;audio;hexShields;explosions;projectiles;hooks;vantagePoints=[new y(0,36,-54),new y(-54,34,-34),new y(56,42,-48),new y(0,50,-86),new y(-68,32,14),new y(70,36,12),new y(0,40,-18)];constructor(e,t,i,n,s,r,o,l){this.world=t,this.destruction=i,this.audio=n,this.hexShields=s,this.explosions=r,this.projectiles=o,this.hooks=l,this.group=new Ct;const c=new xt(4.4,4.4,4.4);this.bodyMat=new ai({color:1973542,emissive:2757640,roughness:.42,metalness:.32}),this.bodyMesh=new le(c,this.bodyMat),this.bodyMesh.castShadow=!0,this.group.add(this.bodyMesh),this.group.position.copy(this.pos),e.add(this.group),this.mainSigil=new qt("gold",5.8),e.add(this.mainSigil.mesh),this.outerSigil=new qt("crimson",9.6),this.outerSigil.setOpacity(.32),e.add(this.outerSigil.mesh),this.trail=new qr(e,{maxPoints:34,width:.62,maxAge:.65,color:16751421,minSpacing:.85});const h=new vt().setFromPoints([new y,new y(0,0,-1)]);this.telegraphMat=new Zn({color:16755251,transparent:!0,opacity:.85}),this.telegraphLine=new Is(h,this.telegraphMat),this.telegraphLine.visible=!1,e.add(this.telegraphLine);const d=new na(1,0);for(let g=0;g<6;g++){const v=g%2===0?"blue_beam":"pink_orb",m=v==="pink_orb",f=new ai({color:m?16743400:5691647,emissive:m?14235903:1476863,emissiveIntensity:1.85,roughness:.18}),x=new le(d,f);e.add(x);const M=new qt(m?"violet":"cyan",m?2.8:3.5);M.setOpacity(1),M.setCharge(.65),e.add(M.mesh);const _=new vt().setFromPoints([new y,new y]),A=new Zn({color:m?16731816:16739115,transparent:!0,opacity:.72}),E=new Is(_,A);e.add(E),this.funnels.push({mesh:x,sigil:M,tether:E,kind:v,angle:g/6*Math.PI*2,orbitRadius:11+g%3*3.8,heightOffset:(g%2===0?1:-1)*(3.2+g%3*1.1),fireTimer:.9+g*.42,beamCooldown:2.2+g*.7,active:g<4})}for(let g=0;g<6;g++){const v=new qt("crimson",3.4);v.setOpacity(0),v.mesh.visible=!1,e.add(v.mesh);const m=new vt().setFromPoints([new y,new y(0,0,-1)]),f=new Zn({color:16734754,transparent:!0,opacity:.9}),x=new Is(m,f);x.visible=!1,e.add(x),this.cageNodes.push({sigil:v,line:x,lineMat:f,origin:new y,dir:new y(0,0,-1)})}this.skySigilMain=new qt("crimson",34),this.skySigilMain.mesh.rotation.x=Math.PI/2,this.skySigilMain.setOpacity(0),this.skySigilMain.mesh.visible=!1,e.add(this.skySigilMain.mesh),this.skySigilInner=new qt("violet",22),this.skySigilInner.mesh.rotation.x=Math.PI/2,this.skySigilInner.setOpacity(0),this.skySigilInner.mesh.visible=!1,e.add(this.skySigilInner.mesh),this.skySigilCore=new qt("gold",12.5),this.skySigilCore.mesh.rotation.x=Math.PI/2,this.skySigilCore.setOpacity(0),this.skySigilCore.mesh.visible=!1,e.add(this.skySigilCore.mesh);const u=new Dn(2.8,4.6,30);u.rotateX(-Math.PI/2);const p=new Dn(2.2,3.2,28);for(let g=0;g<7;g++){const v=new qt("gold",4.6);v.setOpacity(0),v.mesh.visible=!1,e.add(v.mesh);const m=new nt({color:16762954,transparent:!0,opacity:0,side:st,blending:ct,depthWrite:!1}),f=new le(p,m);f.visible=!1,f.renderOrder=9,e.add(f);const x=new nt({color:16729626,transparent:!0,opacity:0,side:st,blending:ct,depthWrite:!1}),M=new le(u,x);M.visible=!1,M.renderOrder=8,e.add(M);const _=new vt().setFromPoints([new y,new y(0,50,0)]),A=new Zn({color:16755256,transparent:!0,opacity:0}),E=new Is(_,A);E.visible=!1,e.add(E),this.skySlots.push({portalSigil:v,airRing:f,airRingMat:m,groundRing:M,groundRingMat:x,beam:E,beamMat:A,spawnPos:new y,interceptPt:new y,impactPt:new y,dir:new y(0,-1,0),age:0,telegraphDur:.34,totalDur:1.05,fired:!1,isGrand:!1,active:!1})}}reset(){this.pos.set(0,36,-54),this.vel.set(0,0,0),this.targetPos.copy(this.pos),this.smoothTarget.copy(this.pos),this.elapsedTime=0,this.hp=this.maxHp,this.phase=1,this.stateLabel="ARCANE SOVEREIGN",this.attackMode="idle",this.lastAttack="idle",this.queuedSignatureAttack=null,this.attackTimer=.75,this.subTimer=0,this.shotsRemaining=0,this.clearSpecialVfx(),this.repositionTimer=3.2,this.isTelegraphingBigAttack=!1,this.hurtFlash=0,this.shieldCooldown=0,this.launchTimer=0,this.staggerMeter=0,this.hasSlammedThisLaunch=!1,this.pendingLaunchVel=null,this.telegraphLine.visible=!1,this.outerSigil.setOpacity(.28),this.outerSigil.setCharge(.35),this.mainSigil.setPalette("gold"),this.mainSigil.setCharge(.25),this.mainSigil.mesh.scale.setScalar(1),this.trail.clear(),this.group.visible=!0,this.mainSigil.setOpacity(1),this.mainSigil.mesh.visible=!0;for(let e=0;e<this.funnels.length;e++){const t=this.funnels[e],i=e<4;t.active=i,t.angle=e/4*Math.PI*2,t.fireTimer=.85+e*.45,t.beamCooldown=1.9+e*.75;const n=new y(this.pos.x+Math.cos(t.angle)*t.orbitRadius,this.pos.y+t.heightOffset,this.pos.z+Math.sin(t.angle)*t.orbitRadius);t.mesh.position.copy(n),t.sigil.mesh.position.copy(n),t.mesh.visible=i,t.sigil.mesh.visible=i,t.tether.visible=i}this.syncIdleVisuals(.016,new y(0,6.5,48))}syncIdleVisuals(e,t){if(this.hp<=0)return;this.elapsedTime+=e,this.group.position.copy(this.pos),this.group.lookAt(t),this.bodyMesh.rotation.z+=e*.45;const i=t.clone().sub(this.pos).normalize();this.mainSigil.update(e),this.mainSigil.mesh.position.copy(this.pos).addScaledVector(i,3.3),this.mainSigil.mesh.lookAt(t),this.outerSigil.update(e),this.outerSigil.mesh.position.copy(this.pos).addScaledVector(i,2.2),this.outerSigil.mesh.lookAt(t);for(const n of this.funnels){if(!n.active)continue;n.angle+=e*.85;const s=new y(this.pos.x+Math.cos(n.angle)*n.orbitRadius,this.pos.y+n.heightOffset+Math.sin(n.angle*2)*1.8,this.pos.z+Math.sin(n.angle)*n.orbitRadius);n.mesh.position.lerp(s,1-Math.exp(-7*e)),n.sigil.update(e),n.sigil.mesh.position.copy(n.mesh.position),n.sigil.mesh.lookAt(t);const r=n.tether.geometry.attributes.position;r.setXYZ(0,this.pos.x,this.pos.y,this.pos.z),r.setXYZ(1,n.mesh.position.x,n.mesh.position.y,n.mesh.position.z),r.needsUpdate=!0}}isDefeated(){return this.hp<=0}releaseQueuedLaunch(){this.pendingLaunchVel&&(this.vel.copy(this.pendingLaunchVel),this.pendingLaunchVel=null)}update(e,t,i,n,s){if(this.hp<=0){this.group.visible=!1,this.mainSigil.setOpacity(0),this.outerSigil.setOpacity(0),this.telegraphLine.visible=!1,this.clearSpecialVfx();for(const l of this.funnels)l.mesh.visible=!1,l.sigil.mesh.visible=!1,l.tether.visible=!1;return}if(this.elapsedTime+=e,this.hurtFlash=Math.max(0,this.hurtFlash-e),this.shieldCooldown=Math.max(0,this.shieldCooldown-e),this.beamDamageTick=Math.max(0,this.beamDamageTick-e),this.staggerMeter=Math.max(0,this.staggerMeter-8*e),this.processIncomingHits(e,i),this.hp<=0)return;this.updateSpecialVfx(e);const r=this.hp/this.maxHp;if(this.phase===1&&r<=.65?this.enterPhase(2):this.phase===2&&r<=.32&&this.enterPhase(3),this.projectiles.isBeamClashActive())this.vel.multiplyScalar(Math.exp(-8.5*e)),this.telegraphLine.visible=!1,this.isTelegraphingBigAttack=!1,this.stateLabel="BEAM CLASH!";else if(this.launchTimer>0){this.launchTimer=Math.max(0,this.launchTimer-e),this.stateLabel="STAGGERED / LAUNCHED!",this.telegraphLine.visible=!1,this.isTelegraphingBigAttack=!1,this.vel.y-=32*e,this.vel.multiplyScalar(Math.exp(-.34*e));const l=this.vel.clone();this.pos.addScaledVector(this.vel,e);const c=new y;if(this.world.resolveSphereCollision(this.pos,this.vel,this.radius,c)){const u=-l.dot(c);if(u>18&&!this.hasSlammedThisLaunch){this.hasSlammedThisLaunch=!0;const p=this.pos.clone().addScaledVector(c,-this.radius*.7),g=te.clamp(u*.14,6.5,11.5),v=this.world.damageBreakableNear(p,5.5,130);for(const m of v)this.destruction.shatterPillar(m.center,m.size),this.explosions.spawn(m.center,9.2,.8);this.destruction.spawnCrater(p,c,g),this.explosions.spawn(p,9.5,.85),this.audio.playExplosion(1.65),this.hooks.onCameraShake(1.65),this.hooks.onImpactFrame("halftone",.11,p),this.hooks.onHitstop(.07),this.vel.copy(l.reflect(c).multiplyScalar(.36))}}const d=this.world.sampleGroundSurfaceHeight(this.pos,8.5);d!==null&&this.vel.length()>16&&this.destruction.spawnSkimDebris(this.pos,this.vel,1.75,d.y),this.bodyMesh.rotation.x+=this.tumbleSpin.x*e,this.bodyMesh.rotation.y+=this.tumbleSpin.y*e,this.bodyMesh.rotation.z+=this.tumbleSpin.z*e}else if(s.bossActive){if(this.repositionTimer-=e,this.repositionTimer<=0&&this.attackMode!=="beam_charge"&&this.attackMode!=="heavy_orb_charge"&&this.attackMode!=="skyfall_meteor_rain"){const m=this.vantagePoints[Math.floor(Math.random()*this.vantagePoints.length)];this.targetPos.copy(m),this.phase===3&&(this.targetPos.y+=7),this.repositionTimer=this.phase===3?3.5:4.8}const l=Math.cos(this.elapsedTime*.85)*3.6,c=Math.sin(this.elapsedTime*1.45)*2.2,h=new y(this.targetPos.x+l,this.targetPos.y+c,this.targetPos.z);this.smoothTarget.lerp(h,1-Math.exp(-2.8*e));const d=s.bossDifficulty==="hyper"?1.42:s.bossDifficulty==="zen"?.68:1,u=s.bossDifficulty==="hyper"?1.24:s.bossDifficulty==="zen"?.82:1,p=this.smoothTarget.clone().sub(this.pos).multiplyScalar(2.35*u),g=(this.phase===3?42:34)*u;p.length()>g&&p.setLength(g);const v=1-Math.exp(-5.5*e);this.vel.lerp(p,v),this.pos.addScaledVector(this.vel,e),this.world.resolveSphereCollision(this.pos,this.vel,this.radius),this.updateAttacks(e*d,i,n),this.updateFunnels(e*d,i,n)}else this.telegraphLine.visible=!1,this.isTelegraphingBigAttack=!1,this.stateLabel="STANDBY (SANDBOX)";if(this.group.position.copy(this.pos),this.launchTimer<=0){this.lookMatrix.lookAt(i,this.pos,this.upVec),this.targetQuat.setFromRotationMatrix(this.lookMatrix),this.group.quaternion.slerp(this.targetQuat,1-Math.exp(-8.5*e));const l=1-Math.exp(-7.5*e);this.bodyMesh.rotation.x=te.lerp(this.bodyMesh.rotation.x,0,l),this.bodyMesh.rotation.y=te.lerp(this.bodyMesh.rotation.y,0,l),this.bodyMesh.rotation.z+=e*(.45+this.phase*.28)}this.bodyMat.emissive.setHex(this.hurtFlash>0?16759671:this.phase===3?6035464:2757640);const o=i.clone().sub(this.pos).normalize();this.mainSigil.update(e),this.mainSigil.mesh.position.copy(this.pos).addScaledVector(o,3.3),this.mainSigil.mesh.lookAt(i),this.outerSigil.update(e),this.outerSigil.mesh.position.copy(this.pos).addScaledVector(o,2.2),this.outerSigil.mesh.lookAt(i),this.trail.addPoint(this.pos),this.trail.update(e,t)}enterPhase(e){if(this.phase=e,this.attackMode="idle",this.attackTimer=.75,this.telegraphLine.visible=!1,this.isTelegraphingBigAttack=!1,this.explosions.spawn(this.pos,e===3?11.5:8,.9,"energy_clash"),this.audio.playExplosion(1.45),this.hooks.onImpactFrame("halftone",.11,this.pos),this.hooks.onHitstop(.085),this.hooks.onCameraShake(1.45),this.hooks.onFlash(.42),e===2){this.stateLabel="SIX-CIRCLE FUNNEL STORM",this.queuedSignatureAttack="cross_laser_cage";for(let t=0;t<this.funnels.length;t++){const i=this.funnels[t];i.active=!0,i.angle=t/this.funnels.length*Math.PI*2,i.mesh.visible=!0,i.sigil.mesh.visible=!0,i.tether.visible=!0}this.outerSigil.setOpacity(.58)}else this.stateLabel="CATACLYSM OVERDRIVE",this.queuedSignatureAttack="skyfall_meteor_rain",this.mainSigil.setPalette("crimson"),this.outerSigil.setOpacity(.92),this.outerSigil.setCharge(.9)}updateAttacks(e,t,i){const n=t.clone().sub(this.pos),s=Math.max(1,n.length());if(this.attackMode==="idle"){this.isTelegraphingBigAttack=!1,this.telegraphLine.visible=!1,this.mainSigil.setCharge(.25);const r=1-Math.exp(-7*e);if(this.mainSigil.mesh.scale.lerp(new y(1,1,1),r),this.attackTimer-=e,this.attackTimer<=0){let o;if(this.queuedSignatureAttack)o=this.queuedSignatureAttack,this.queuedSignatureAttack=null;else{const l=["barrage","curved_homing_volley","funnel_beam_salvo","beam_charge","heavy_orb_charge"];this.phase>=2&&l.push("cross_laser_cage","cross_laser_cage"),this.phase===3&&l.push("skyfall_meteor_rain","skyfall_meteor_rain");const c=l.filter(h=>h!==this.lastAttack);o=c[Math.floor(Math.random()*c.length)]}this.lastAttack=o,o==="barrage"?this.startBarrage(this.phase===1?14:this.phase===2?18:22):o==="curved_homing_volley"?this.startCurvedHomingVolley(this.phase===1?8:this.phase===2?11:14):o==="funnel_beam_salvo"?this.startFunnelBeamSalvo(this.phase===1?4:this.phase===2?6:8):o==="beam_charge"?this.startBeamCharge(this.phase===3):o==="cross_laser_cage"?this.startCrossLaserCage(t):o==="skyfall_meteor_rain"?this.startSkyfallMeteorRain(t):this.startHeavyOrbCharge()}return}if(this.attackMode==="cross_laser_cage"){this.isTelegraphingBigAttack=!0,this.mainSigil.setCharge(.88),this.cageTimer-=e;const r=te.clamp(1-this.cageTimer/this.cageTelegraphDur,0,1);r<.28&&this.cageCenter.lerp(t,1-Math.exp(-5*e));const o=Math.sin(this.elapsedTime*(r>.68?55:24))>-.35;for(let l=0;l<this.cageNodes.length;l++){const c=this.cageNodes[l],h=this.cageBaseAngle+l/6*Math.PI*2,d=l%2===0?5.6:-3.4,u=22.5;c.origin.set(this.cageCenter.x+Math.cos(h)*u,Math.max(4.5,this.cageCenter.y+d),this.cageCenter.z+Math.sin(h)*u);const p=h+(l%2===0?.14:-.14),g=new y(-Math.sin(p)*2.2,l%2===0?-.9:1.1,Math.cos(p)*2.2),v=this.cageCenter.clone().add(g);c.dir.copy(v).sub(c.origin).normalize(),c.sigil.mesh.visible=!0,c.sigil.mesh.position.copy(c.origin),c.sigil.mesh.lookAt(v);const m=.42+te.clamp(r*2.4,0,.58)+r*.28;c.sigil.mesh.scale.setScalar(m),c.sigil.setOpacity(Math.min(1,r*3)*.96),c.sigil.setCharge(.35+r*.65),c.sigil.update(e),c.line.visible=o;const f=c.origin.clone().addScaledVector(c.dir,66),x=c.line.geometry.attributes.position;x.setXYZ(0,c.origin.x,c.origin.y,c.origin.z),x.setXYZ(1,f.x,f.y,f.z),x.needsUpdate=!0,c.lineMat.color.setHex(r>.68?16720404:16755251),c.lineMat.opacity=.45+r*.55}if(this.cageTimer<=0){for(const l of this.cageNodes)l.line.visible=!1,this.projectiles.spawnBeam({team:"boss",origin:l.origin.clone(),direction:l.dir.clone(),maxLength:220,radius:1.55,duration:.62,damagePerSecond:44,knockbackForce:155,massive:!1,colorCore:16777215,colorOuter:16725540});this.hooks.onCameraShake(1.35),this.hooks.onFlash(.24),this.cagePhase="fade",this.cageTimer=this.cageFadeDur,this.isTelegraphingBigAttack=!1,this.attackMode="idle",this.attackTimer=this.phase===3?1.05:1.35}return}if(this.attackMode==="skyfall_meteor_rain"){this.isTelegraphingBigAttack=!0,this.mainSigil.setCharge(.95);const r=te.clamp(t.x,-110,110),o=te.clamp(t.z,-110,110),l=Math.max(76,t.y+46),c=1-Math.exp(-(this.skyPhase==="ascend"?5.2:3.6)*e),h=1-Math.exp(-7.5*e);if(this.skySigilCenter.x=te.lerp(this.skySigilCenter.x,r,c),this.skySigilCenter.z=te.lerp(this.skySigilCenter.z,o,c),this.skySigilCenter.y=Math.max(t.y+36,te.lerp(this.skySigilCenter.y,l,h)),this.targetPos.set(te.clamp(this.skySigilCenter.x-this.skySlantDir.x*26,-110,110),Math.min(156,Math.max(66,t.y+28)),te.clamp(this.skySigilCenter.z-this.skySlantDir.y*26,-110,110)),this.skyPhase==="ascend"){this.skyTimer-=e;const d=te.clamp(1-this.skyTimer/this.skyAscendDur,0,1),u=.14+Math.pow(d,.7)*.86,p=Math.min(1,d*1.9);this.syncSkySigilTransforms(u,p,.45+d*.55,e*1.5),this.skyTimer<=0&&(this.skyPhase="rain",this.skyDropTimer=.04)}else if(this.skyPhase==="rain"){const d=1+Math.sin(this.elapsedTime*11)*.03;if(this.syncSkySigilTransforms(d,1,1,e*2.1),this.skyDropTimer-=e,this.skyDropTimer<=0&&this.skyDropsRemaining>0){const u=this.skyDropsRemaining===1,p=u||this.skyDropsRemaining===7||this.skyDropsRemaining===4;this.scheduleSkyfallMeteor(t,i,p,u),this.skyDropsRemaining--,this.skyDropTimer=this.skyDropsRemaining===1?.52:.34}this.skyDropsRemaining<=0&&(this.skyPhase="fade",this.skyTimer=this.skyFadeDur,this.isTelegraphingBigAttack=!1,this.attackMode="idle",this.attackTimer=1.35)}return}if(this.attackMode==="barrage"){if(this.subTimer-=e,this.mainSigil.setCharge(.58),this.subTimer<=0&&this.shotsRemaining>0){const r=Math.min(.55,s/100),o=t.clone().addScaledVector(i,r*.42),l=new y((Math.random()-.5)*8.5,(Math.random()-.5)*6.5,(Math.random()-.5)*3),c=this.pos.clone().add(l),h=Math.random()<.25,d=h?24:12,u=h?16:8.8,p=new y((Math.random()-.5)*d,(Math.random()-.5)*u,(Math.random()-.5)*4),g=o.add(p).sub(c).normalize();this.projectiles.spawnBolt({team:"boss",style:"fireball",origin:c,direction:g,speed:this.phase===3?132:114,damage:9,knockbackForce:118,radius:.85,homingStrength:.38,explosiveScale:1.9,withTrail:!0}),this.audio.playMagicBolt(!0),this.shotsRemaining--,this.subTimer=this.phase===3?.08:.11}this.shotsRemaining<=0&&(this.attackMode="idle",this.attackTimer=this.phase===3?.85:1.15);return}if(this.attackMode==="curved_homing_volley"){if(this.subTimer-=e,this.mainSigil.setCharge(.75),this.subTimer<=0&&this.shotsRemaining>0){const r=this.shotsRemaining/8*Math.PI*2+this.elapsedTime,o=n.clone().normalize(),l=Math.abs(o.y)>.9?new y(1,0,0):new y(0,1,0),c=new y().crossVectors(o,l).normalize(),h=new y().crossVectors(c,o).normalize(),d=c.clone().multiplyScalar(Math.cos(r)).addScaledVector(h,Math.sin(r)*.85+.25).normalize(),u=o.clone().multiplyScalar(.42).addScaledVector(d,.9).normalize(),p=this.pos.clone().addScaledVector(d,4.8);this.projectiles.spawnBolt({team:"boss",style:"curved_arc",origin:p,direction:u,speed:this.phase===3?102:88,damage:11,knockbackForce:92,radius:.88,homingStrength:3.4,curveAxis:d,curveStrength:24,explosiveScale:2.2,withTrail:!0,colorCore:16775388,colorGlow:16748068}),this.audio.playMagicBolt(!0),this.shotsRemaining--,this.subTimer=this.phase===3?.095:.13}this.shotsRemaining<=0&&(this.attackMode="idle",this.attackTimer=this.phase===3?.9:1.2);return}if(this.attackMode==="funnel_beam_salvo"){if(this.subTimer-=e,this.mainSigil.setCharge(.72),this.subTimer<=0&&this.shotsRemaining>0){const r=this.funnels.filter(l=>l.active),o=r[this.shotsRemaining%r.length];if(o){const l=t.clone().addScaledVector(i,.24),c=new y((Math.random()-.5)*7,(Math.random()-.5)*4.5,(Math.random()-.5)*4),h=l.add(c).sub(o.mesh.position).normalize();o.kind==="blue_beam"?this.projectiles.spawnBeam({team:"boss",origin:o.mesh.position.clone(),direction:h,maxLength:320,radius:1.45,duration:.44,damagePerSecond:32,knockbackForce:135,massive:!1,colorCore:16777215,colorOuter:1878271}):(this.projectiles.spawnBolt({team:"boss",style:"pink_orb",origin:o.mesh.position.clone(),direction:h,speed:96,damage:10,knockbackForce:85,radius:.92,homingStrength:1.5,explosiveScale:2,withTrail:!0,colorCore:16773375,colorGlow:16729800}),this.audio.playMagicBolt(!0))}this.shotsRemaining--,this.subTimer=this.phase===3?.16:.22}this.shotsRemaining<=0&&(this.attackMode="idle",this.attackTimer=this.phase===3?.9:1.2);return}if(this.attackMode==="heavy_orb_charge"||this.attackMode==="beam_charge"){const r=this.attackMode==="heavy_orb_charge",o=this.phase===3||r,l=r?1.15:o?1.25:.98;this.attackTimer-=e;const c=te.clamp(1-this.attackTimer/l,0,1);this.isTelegraphingBigAttack=!0,this.mainSigil.setCharge(c),this.mainSigil.mesh.scale.setScalar(1+c*(r?1.25:1.45)),c<.76&&this.beamAimPoint.lerp(t,1-Math.exp(-9*e));const h=this.pos.clone().addScaledVector(this.beamAimPoint.clone().sub(this.pos).normalize(),3.6);this.telegraphLine.visible=!0;const d=this.telegraphLine.geometry.attributes.position;d.setXYZ(0,h.x,h.y,h.z);const u=h.clone().addScaledVector(this.beamAimPoint.clone().sub(h).normalize(),180);if(d.setXYZ(1,u.x,u.y,u.z),d.needsUpdate=!0,this.telegraphMat.color.setHex(this.beamIsCyan&&!r?c>.75?6482175:2531071:c>.75?16722452:16760379),this.attackTimer<=0){const p=this.beamAimPoint.clone().sub(h).normalize();r?(this.projectiles.spawnBolt({team:"boss",style:"cataclysm_orb",origin:h,direction:p,speed:172,damage:24,knockbackForce:195,radius:3.4,heavyOrb:!0,piercesDefense:!0,explosiveScale:13,withTrail:!0}),this.audio.playBeamFire(!0)):this.projectiles.spawnBeam({team:"boss",origin:h,direction:p,maxLength:360,radius:o?3.5:2.35,duration:o?.95:.68,damagePerSecond:o?58:38,knockbackForce:o?205:160,massive:o,colorCore:16777215,colorOuter:this.beamIsCyan?2009855:o?16726804:16743194}),this.hooks.onCameraShake(o?1.25:.8),this.telegraphLine.visible=!1,this.isTelegraphingBigAttack=!1,this.attackMode="idle",this.attackTimer=this.phase===3?1:1.3}}}startBarrage(e){this.attackMode="barrage",this.shotsRemaining=e,this.subTimer=.05,this.stateLabel="ZOLTRAAK BARRAGE"}startCurvedHomingVolley(e){this.attackMode="curved_homing_volley",this.shotsRemaining=e,this.subTimer=.06,this.stateLabel="CURVED SOLAR ARCS"}startFunnelBeamSalvo(e){this.attackMode="funnel_beam_salvo",this.shotsRemaining=e,this.subTimer=.08,this.stateLabel="BLUE & PINK FUNNEL BARRAGE"}startHeavyOrbCharge(){this.attackMode="heavy_orb_charge",this.attackTimer=1.15,this.beamAimPoint.copy(this.pos).add(new y(0,-8,40)),this.audio.playBeamCharge(),this.stateLabel="CATACLYSM BLAST!"}startBeamCharge(e){this.attackMode="beam_charge",this.beamIsCyan=!e&&Math.random()<.65,this.attackTimer=e?1.25:.98,this.beamAimPoint.copy(this.pos).add(new y(0,-8,40)),this.audio.playBeamCharge(),this.stateLabel=e?"CATACLYSM SOLAR BEAM!":this.beamIsCyan?"AZURE ZOLTRAAK BEAM!":"SOLAR ZOLTRAAK BEAM!"}startCrossLaserCage(e){this.attackMode="cross_laser_cage",this.cagePhase="telegraph",this.cageTimer=this.cageTelegraphDur,this.cageCenter.copy(e),this.cageBaseAngle=Math.random()*Math.PI*2,this.audio.playCageLock(),this.stateLabel="ORBITAL CROSS-LASER CAGE!"}startSkyfallMeteorRain(e){this.attackMode="skyfall_meteor_rain",this.skyPhase="ascend",this.skyTimer=this.skyAscendDur,this.skyDropsRemaining=7,this.skyDropTimer=.08;const t=Math.random()*Math.PI*2;this.skySlantDir.set(Math.cos(t),Math.sin(t)),this.skySigilCenter.set(te.clamp(e.x,-110,110),Math.max(76,e.y+46),te.clamp(e.z,-110,110)),this.targetPos.set(te.clamp(this.skySigilCenter.x-this.skySlantDir.x*26,-110,110),Math.min(156,Math.max(66,e.y+28)),te.clamp(this.skySigilCenter.z-this.skySlantDir.y*26,-110,110)),this.audio.playSkyfallSummon(),this.hooks.onCameraShake(.65),this.stateLabel="SKYFALL METEOR RAIN!"}syncSkySigilTransforms(e,t,i,n){this.skySigilMain.mesh.visible=t>.01,this.skySigilMain.mesh.position.copy(this.skySigilCenter),this.skySigilMain.mesh.scale.setScalar(e),this.skySigilMain.setOpacity(t*.94),this.skySigilMain.setCharge(i),this.skySigilMain.update(n),this.skySigilInner.mesh.visible=t>.01,this.skySigilInner.mesh.position.set(this.skySigilCenter.x,this.skySigilCenter.y-3.6,this.skySigilCenter.z),this.skySigilInner.mesh.scale.setScalar(e*1.04),this.skySigilInner.setOpacity(t*.85),this.skySigilInner.setCharge(i),this.skySigilInner.update(-n*1.25),this.skySigilCore.mesh.visible=t>.01,this.skySigilCore.mesh.position.set(this.skySigilCenter.x,this.skySigilCenter.y-6.8,this.skySigilCenter.z),this.skySigilCore.mesh.scale.setScalar(e*.98),this.skySigilCore.setOpacity(t*.92),this.skySigilCore.setCharge(Math.min(1,i+.15)),this.skySigilCore.update(n*1.8)}scheduleSkyfallMeteor(e,t,i,n){const s=this.skySlots.find(C=>!C.active)??this.skySlots[0],r=n?.48:.34,o=n?136:154,c=Math.max(36,this.skySigilCenter.y-2-e.y)/o,h=Math.min(.45,(r+c)*.55),d=n?1.5:i?3:8.5+Math.random()*8.5,u=Math.random()*Math.PI*2,p=te.clamp(e.x+t.x*h+Math.cos(u)*d,-122,122),g=te.clamp(e.z+t.z*h+Math.sin(u)*d,-122,122),v=Math.max(1.8,Math.min(this.skySigilCenter.y-30,e.y+t.y*h*.35));s.interceptPt.set(p,v,g);const m=n?5.5:9+Math.random()*4.5;let f=s.interceptPt.x+this.skySlantDir.x*m-this.skySigilCenter.x,x=s.interceptPt.z+this.skySlantDir.y*m-this.skySigilCenter.z;const M=n?10:25,_=Math.hypot(f,x);_>M&&(f=f/_*M,x=x/_*M),s.spawnPos.set(this.skySigilCenter.x+f,Math.max(s.interceptPt.y+34,this.skySigilCenter.y-2.2),this.skySigilCenter.z+x),s.dir.copy(s.interceptPt).sub(s.spawnPos).normalize();const A=this.world.raycast(s.spawnPos,s.dir,360);if(A)s.impactPt.copy(A.point);else{const C=s.dir.y<-.05?-s.spawnPos.y/s.dir.y:220;s.impactPt.copy(s.spawnPos).addScaledVector(s.dir,Math.min(320,Math.max(40,C))),s.impactPt.y=Math.max(0,s.impactPt.y)}s.active=!0,s.fired=!1,s.isGrand=n,s.age=0,s.telegraphDur=r,s.totalDur=r+.72,s.portalSigil.mesh.visible=!0,s.portalSigil.mesh.position.copy(s.spawnPos),s.portalSigil.mesh.lookAt(s.interceptPt),s.portalSigil.mesh.scale.setScalar(n?1.55:.95),s.portalSigil.setOpacity(.95),s.portalSigil.setCharge(.5),s.airRing.visible=s.interceptPt.y>s.impactPt.y+4.5,s.airRing.position.copy(s.interceptPt),s.airRing.lookAt(s.spawnPos),s.airRing.scale.setScalar(n?2.4:1.65),s.airRingMat.color.setHex(n?16730146:16763976),s.airRingMat.opacity=.88,s.groundRing.visible=!0,s.groundRing.position.set(s.impactPt.x,s.impactPt.y+.24,s.impactPt.z),s.groundRing.scale.setScalar(n?2.6:1.85),s.groundRingMat.color.setHex(n?16720404:16734754),s.groundRingMat.opacity=.94,s.beam.visible=!0;const E=s.beam.geometry.attributes.position;E.setXYZ(0,s.spawnPos.x,s.spawnPos.y,s.spawnPos.z),E.setXYZ(1,s.impactPt.x,s.impactPt.y+.2,s.impactPt.z),E.needsUpdate=!0,s.beamMat.color.setHex(n?16726808:16755256),s.beamMat.opacity=.78}updateSpecialVfx(e){if(this.cagePhase==="fade"){this.cageTimer-=e;const t=te.clamp(this.cageTimer/this.cageFadeDur,0,1);for(const i of this.cageNodes)i.line.visible=!1,i.sigil.setOpacity(t*.9),i.sigil.mesh.scale.setScalar(1+(1-t)*.35),i.sigil.update(e),t<=.01&&(i.sigil.mesh.visible=!1);this.cageTimer<=0&&(this.cagePhase="inactive")}if(this.skyPhase==="fade"){this.skyTimer-=e;const t=te.clamp(this.skyTimer/this.skyFadeDur,0,1);this.syncSkySigilTransforms(1+(1-t)*.14,t,t*.85,e),this.skyTimer<=0&&(this.skySigilMain.mesh.visible=!1,this.skySigilInner.mesh.visible=!1,this.skySigilCore.mesh.visible=!1,this.skyPhase="inactive")}for(const t of this.skySlots)if(t.active)if(t.age+=e,t.fired){const i=Math.min(1,(t.age-t.telegraphDur)/Math.max(.01,t.totalDur-t.telegraphDur)),n=1-i;t.portalSigil.setOpacity(n*.9),t.portalSigil.mesh.scale.setScalar((t.isGrand?1.85:1.15)*(1+i*.35)),t.portalSigil.update(e*1.4),t.groundRing.scale.setScalar((t.isGrand?1.15:.85)*(1-i*.45)),t.groundRing.rotation.y+=e*7,t.groundRingMat.opacity=n*.9,t.airRing.visible&&(t.airRing.scale.setScalar((t.isGrand?1.05:.75)*(1+i*.4)),t.airRingMat.opacity=Math.max(0,(1-i*1.8)*.85)),t.beamMat.opacity=Math.max(0,(1-i*2.2)*.8),i>=1&&(t.active=!1,t.portalSigil.mesh.visible=!1,t.airRing.visible=!1,t.groundRing.visible=!1,t.beam.visible=!1)}else{const i=Math.min(1,t.age/t.telegraphDur),n=(t.isGrand?1.55:.95)*(.45+i*.72);t.portalSigil.mesh.scale.setScalar(n),t.portalSigil.setCharge(.4+i*.6),t.portalSigil.setOpacity(.96),t.portalSigil.update(e*2.4);const s=te.lerp(t.isGrand?2.6:1.9,t.isGrand?1.15:.85,i);t.groundRing.scale.setScalar(s),t.groundRing.rotation.y+=e*5.2,t.groundRingMat.opacity=.65+i*.35,t.airRing.visible&&(t.airRing.scale.setScalar(te.lerp(t.isGrand?2.4:1.7,t.isGrand?1.05:.75,i)),t.airRing.rotation.z+=e*6,t.airRingMat.opacity=.55+i*.42);const r=.55+.45*Math.sin(this.elapsedTime*52);t.beamMat.opacity=(.42+i*.56)*r,i>.72&&t.beamMat.color.setHex(16722452),t.age>=t.telegraphDur&&(t.fired=!0,this.explosions.spawn(t.spawnPos,t.isGrand?7.8:4.6,.36,"energy_clash"),this.projectiles.spawnBolt({team:"boss",style:"sky_meteor",origin:t.spawnPos.clone(),direction:t.dir.clone(),speed:t.isGrand?136:154,damage:t.isGrand?26:18,knockbackForce:t.isGrand?210:172,radius:t.isGrand?3.35:2.25,heavyOrb:!0,piercesDefense:!0,explosiveScale:t.isGrand?15:10.8,withTrail:!0}),this.audio.playBeamFire(t.isGrand),this.hooks.onCameraShake(t.isGrand?.95:.48),t.isGrand&&this.hooks.onFlash(.24))}}clearSpecialVfx(){this.cagePhase="inactive",this.cageTimer=0;for(const e of this.cageNodes)e.sigil.setOpacity(0),e.sigil.mesh.visible=!1,e.line.visible=!1;this.skyPhase="inactive",this.skyTimer=0,this.skyDropsRemaining=0,this.skySigilMain.setOpacity(0),this.skySigilMain.mesh.visible=!1,this.skySigilInner.setOpacity(0),this.skySigilInner.mesh.visible=!1,this.skySigilCore.setOpacity(0),this.skySigilCore.mesh.visible=!1;for(const e of this.skySlots)e.active=!1,e.fired=!1,e.portalSigil.setOpacity(0),e.portalSigil.mesh.visible=!1,e.airRing.visible=!1,e.groundRing.visible=!1,e.beam.visible=!1}updateFunnels(e,t,i){const n=1-Math.exp(-7.5*e);for(let s=0;s<this.funnels.length;s++){const r=this.funnels[s];if(!r.active)continue;r.angle+=e*(1.28+(this.phase-1)*.25);const o=new y(this.pos.x+Math.cos(r.angle)*r.orbitRadius,this.pos.y+r.heightOffset+Math.sin(r.angle*2)*2.1,this.pos.z+Math.sin(r.angle)*r.orbitRadius);r.mesh.position.lerp(o,n),r.mesh.rotation.y+=e*4,r.mesh.rotation.x+=e*2.4,r.sigil.update(e),r.sigil.mesh.position.copy(r.mesh.position),r.sigil.mesh.lookAt(t);const l=r.tether.geometry.attributes.position;if(l.setXYZ(0,this.pos.x,this.pos.y,this.pos.z),l.setXYZ(1,r.mesh.position.x,r.mesh.position.y,r.mesh.position.z),l.needsUpdate=!0,r.fireTimer-=e,r.beamCooldown-=e,r.kind==="blue_beam"&&r.beamCooldown<=0&&this.attackMode!=="funnel_beam_salvo"){const h=t.clone().addScaledVector(i,.2).sub(r.mesh.position).normalize();this.projectiles.spawnBeam({team:"boss",origin:r.mesh.position.clone(),direction:h,maxLength:310,radius:1.35,duration:.42,damagePerSecond:30,knockbackForce:130,massive:!1,colorCore:16777215,colorOuter:2009343}),r.beamCooldown=this.phase===3?3.2:4.4+Math.random()*1.4,r.fireTimer=Math.max(r.fireTimer,1.3)}else if(r.fireTimer<=0){const c=t.clone().add(new y((Math.random()-.5)*6,(Math.random()-.5)*4,0)).sub(r.mesh.position).normalize();this.projectiles.spawnBolt({team:"boss",style:r.kind==="pink_orb"?"pink_orb":"arcane_lance",origin:r.mesh.position.clone(),direction:c,speed:r.kind==="pink_orb"?88:104,damage:8,knockbackForce:68,radius:r.kind==="pink_orb"?.88:.72,homingStrength:r.kind==="pink_orb"?1.45:.55,explosiveScale:1.6,withTrail:!0,colorCore:r.kind==="pink_orb"?16773375:16777215,colorGlow:r.kind==="pink_orb"?16729800:2536703}),r.fireTimer=this.phase===3?1.55:2.25+Math.random()*.75}}}processIncomingHits(e,t){const i=this.launchTimer<=0&&this.shieldCooldown<=0&&this.attackMode==="idle";for(let n=this.projectiles.bolts.length-1;n>=0;n--){const s=this.projectiles.bolts[n];if(!s.active||s.team!=="player"||s.dispersed)continue;const r=s.pos.clone().addScaledVector(s.vel,e);i&&this.hexShields.planDefenseForThreat(this.pos,s.id,s.pos,s.vel,"boss",16765030);const o=this.hexShields.interceptBolt(s.pos,r,s.radius,"boss");if(o){this.projectiles.absorbBoltOnShield(s,o.point,o.normal),this.audio.playHexDeflect(!1),this.shieldCooldown=.72;continue}if(s.pos.distanceTo(this.pos)<this.radius+s.radius+1.2){const c=s.vel.clone().normalize();this.applyDamage(s.damage,!1),this.staggerMeter+=16,this.vel.addScaledVector(c,24),this.staggerMeter>=52&&this.launchTimer<=0&&(this.staggerMeter=0,this.hooks.onImpactFrame("silhouette",.145,this.pos),this.hooks.onHitstop(.125),this.launchBoss(c.multiplyScalar(155).add(new y(0,14,0)),1.35,!0)),this.explosions.spawn(s.pos,2.4,.42),this.audio.playExplosion(.45),this.projectiles.removeBoltAt(n)}}for(const n of this.projectiles.beams){if(!n.active||n.team!=="player"||n.inClash)continue;const s=this.pos.clone().sub(n.origin),r=te.clamp(s.dot(n.dir),0,n.length);if(n.origin.clone().addScaledVector(n.dir,r).distanceTo(this.pos)<n.radius+this.radius+.8&&this.beamDamageTick<=0&&(this.applyDamage(n.damagePerSecond*.16,!0),this.beamDamageTick=.085,!n.hasTriggeredImpact)){n.hasTriggeredImpact=!0,this.explosions.spawn(this.pos,10.5,.92,"energy_clash"),this.hooks.onImpactFrame("halftone",.17,this.pos),this.hooks.onHitstop(.145),this.hooks.onCameraShake(1.7);const l=this.pos.clone().sub(t).normalize();this.launchBoss(l.multiplyScalar(n.knockbackForce).add(new y(0,14,0)),1.55,!0)}}}launchBoss(e,t,i=!1){if(this.launchTimer=Math.max(this.launchTimer,t),this.hasSlammedThisLaunch=!1,this.attackMode="idle",this.attackTimer=.9,this.telegraphLine.visible=!1,this.isTelegraphingBigAttack=!1,this.cagePhase==="telegraph"){this.cagePhase="fade",this.cageTimer=this.cageFadeDur*.6;for(const n of this.cageNodes)n.line.visible=!1}if(this.skyPhase==="ascend"||this.skyPhase==="rain"){this.skyPhase="fade",this.skyTimer=this.skyFadeDur*.6,this.skyDropsRemaining=0;for(const n of this.skySlots)n.active&&!n.fired&&(n.fired=!0,n.age=n.telegraphDur)}i?(this.vel.set(0,0,0),this.pendingLaunchVel=e.clone()):(this.vel.copy(e),this.pendingLaunchVel=null),this.tumbleSpin.set((Math.random()-.5)*10+5,(Math.random()-.5)*10,(Math.random()-.5)*10+5)}applyDamage(e,t){this.hp=Math.max(0,this.hp-e),this.hurtFlash=.14,t&&this.hooks.onCameraShake(.55),this.hp<=0&&(this.explosions.spawn(this.pos,14.5,1.35),this.destruction.spawnCrater(new y(this.pos.x,0,this.pos.z),new y(0,1,0),9.5),this.audio.playExplosion(2),this.audio.playImpactFrameSnap(),this.hooks.onImpactFrame("halftone",.16,this.pos),this.hooks.onHitstop(.12),this.hooks.onCameraShake(2.2),this.hooks.onFlash(.65))}onBeamClashOutcome(e,t,i){const n=this.pos.clone().sub(i);n.lengthSq()<.01&&n.set(0,0,-1),n.normalize(),e==="player_win"?(this.explosions.spawn(this.pos,15.5,1.15,"energy_clash"),this.hooks.onImpactFrame("halftone",.185,this.pos),this.hooks.onHitstop(.16),this.hooks.onCameraShake(2.2),this.hooks.onFlash(.5),this.applyDamage(185,!0),this.hp>0&&this.launchBoss(n.multiplyScalar(195).add(new y(0,18,0)),1.7,!0)):e==="draw"?(this.vel.copy(n).multiplyScalar(55).add(new y(0,8,0)),this.attackMode="idle",this.attackTimer=.8):(this.vel.copy(n).multiplyScalar(20),this.attackMode="idle",this.attackTimer=.7)}}class P0{renderer;scene;camera;post;input;audio;world;destruction;hexShields;explosions;sonicBooms;projectiles;player;boss;isMobile;sandbox;rafId=0;lastTime=0;hitstopTimer=0;perfectDodgeSlowTimer=0;cameraShake=0;currentFov=72;currentCamPos=new y(0,12,70);currentLookTarget=new y(0,12,0);currentCamDist=22;fpCurrentRoll=0;fpBobTime=0;fpBaseQuat=new At;fpShakeQuat=new At;fpRagdollQuat=new At;fpEulerTmp=new bt(0,0,0,"YXZ");matchStatus="playing";duelTime=0;beamClashWins=0;demoOrbitTime=0;fpsFrames=0;fpsAccum=0;currentFps=60;onHudUpdate;onLockChange;constructor(e,t,i){this.onHudUpdate=t,this.onLockChange=i,this.isMobile=oc(),this.sandbox={autoDefense:!0,infiniteMana:!1,godMode:!1,bossActive:!0,bossDifficulty:"normal",arenaTheme:"daylight",impactFrames:!0,slowMo:!1,targetLock:this.isMobile,firstPerson:!1,ragdollCamera:!0,showTouchControls:this.isMobile};const n=e.clientWidth||window.innerWidth,s=e.clientHeight||window.innerHeight;this.renderer=new Km({antialias:!1,powerPreference:"high-performance"}),this.renderer.setSize(n,s);const r=this.isMobile?1.15:2;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,r)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=this.isMobile?Pr:El,this.renderer.autoClear=!1,e.appendChild(this.renderer.domElement),this.scene=new $l,this.camera=new Kt(72,n/s,.3,1500),this.post=new $m(this.renderer,Math.floor(n*this.renderer.getPixelRatio()),Math.floor(s*this.renderer.getPixelRatio()),this.isMobile),this.audio=new Zm,this.input=new jm(this.renderer.domElement,o=>{o&&this.audio.unlock(),this.onLockChange?.(o)}),this.world=new Jm(this.scene,this.isMobile),this.destruction=new i0(this.scene),this.hexShields=new r0(this.scene),this.explosions=new f0(this.scene),this.sonicBooms=new g0(this.scene),this.projectiles=new w0(this.scene,this.world,this.destruction,this.explosions,this.audio,(o,l,c,h)=>{h&&(this.triggerImpactFrame("halftone",.085,o),this.triggerHitstop(.055),this.addCameraShake(1.1),this.post.addFlash(.26))},this.hexShields),this.player=new C0(this.scene,this.world,this.destruction,this.audio,this.hexShields,this.sonicBooms,this.explosions,this.projectiles,{onCameraShake:o=>this.addCameraShake(o),onImpactFrame:(o,l,c)=>this.triggerImpactFrame(o,l,c),onHitstop:o=>this.triggerHitstop(o),onChroma:o=>this.post.addChromaPunch(o),onFlash:o=>this.post.addFlash(o),onPerfectDodge:()=>{this.perfectDodgeSlowTimer=.38}}),this.boss=new R0(this.scene,this.world,this.destruction,this.audio,this.hexShields,this.explosions,this.projectiles,{onCameraShake:o=>this.addCameraShake(o),onImpactFrame:(o,l,c)=>this.triggerImpactFrame(o,l,c),onHitstop:o=>this.triggerHitstop(o),onFlash:o=>this.post.addFlash(o)}),this.resetMatch(),window.addEventListener("resize",this.handleResize),this.lastTime=performance.now(),this.rafId=requestAnimationFrame(this.loop)}startPlay(){this.audio.unlock(),this.input.startSession(this.sandbox.showTouchControls||this.isMobile)}pausePlay(){this.input.pauseSession()}resetMatch(){this.matchStatus="playing",this.duelTime=0,this.beamClashWins=0,this.hitstopTimer=0,this.perfectDodgeSlowTimer=0,this.cameraShake=0,this.world.resetBreakables(),this.destruction.reset(),this.hexShields.reset(),this.explosions.reset(),this.sonicBooms.reset(),this.projectiles.reset(),this.player.reset(),this.boss.reset(),this.currentCamDist=this.camera.aspect<1?25:21.5,this.currentCamPos.set(0,13.5,this.player.pos.z+this.currentCamDist),this.updateCamera(.016,!1,!0)}setArenaTheme(e){this.sandbox.arenaTheme=e,this.world.setTheme(e)}setFirstPerson(e){this.sandbox.firstPerson=e;const t=e&&this.input.isPlayActive&&!this.projectiles.isBeamClashActive();this.player.setFirstPersonVisualMode(t),e||(this.fpCurrentRoll=0),this.updateCamera(.016,!1,!0)}toggleFirstPerson(){this.setFirstPerson(!this.sandbox.firstPerson)}triggerImpactFrame(e,t,i){this.sandbox.impactFrames&&(this.post.triggerImpactFrame(e,t,i,this.camera),this.audio.playImpactFrameSnap())}triggerHitstop(e){this.hitstopTimer=Math.max(this.hitstopTimer,e)}addCameraShake(e){this.cameraShake=Math.min(2.6,this.cameraShake+e)}handleResize=()=>{const e=this.renderer.domElement.parentElement,t=e?.clientWidth||window.innerWidth,i=e?.clientHeight||window.innerHeight;this.camera.aspect=t/i,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,i);const n=this.renderer.getPixelRatio();this.post.resize(Math.floor(t*n),Math.floor(i*n))};loop=e=>{this.rafId=requestAnimationFrame(this.loop);const t=Math.min(.04,Math.max(5e-4,(e-this.lastTime)/1e3));this.lastTime=e,this.fpsFrames++,this.fpsAccum+=t,this.fpsAccum>=.4&&(this.currentFps=Math.round(this.fpsFrames/this.fpsAccum),this.fpsFrames=0,this.fpsAccum=0),this.input.wasKeyPressed("KeyR")&&this.resetMatch(),this.input.wasKeyPressed("KeyT")&&this.input.isPlayActive&&(this.sandbox.slowMo=!this.sandbox.slowMo),this.input.wasKeyPressed("Tab")&&this.input.isPlayActive&&(this.sandbox.targetLock=!this.sandbox.targetLock),this.input.wasKeyPressed("KeyV")&&this.input.isPlayActive&&this.toggleFirstPerson(),this.post.update(t),this.cameraShake=Math.max(0,this.cameraShake-t*4.2);let i=t;if(this.hitstopTimer>0?(this.hitstopTimer=Math.max(0,this.hitstopTimer-t),i=0,this.hitstopTimer<=0&&(this.player.releaseQueuedLaunch(),this.boss.releaseQueuedLaunch(),i=t)):this.perfectDodgeSlowTimer>0?(this.perfectDodgeSlowTimer=Math.max(0,this.perfectDodgeSlowTimer-t),i=t*.28):this.sandbox.slowMo&&(i=t*.34),i>0&&this.world.update(i),this.input.isPlayActive){const n=this.sandbox.firstPerson&&!this.projectiles.isBeamClashActive();if(this.player.setFirstPersonVisualMode(n),this.matchStatus==="playing"){if(this.duelTime+=t,i>0){this.player.update(i,this.input,this.camera,this.boss.pos,this.sandbox),this.boss.update(i,this.camera.position,this.player.pos,this.player.vel,this.sandbox);const s=this.input.isFireHeld()||this.input.isBeamChargeHeld(),r=this.input.wasClashTapPressed(),o=this.sandbox.bossDifficulty==="hyper"?1.24:this.sandbox.bossDifficulty==="zen"?.78:1,l=this.projectiles.stepBeamClash(i,s,r,this.boss.phase,this.player.pos,this.boss.pos,o);l.justStarted&&(this.addCameraShake(1.15),this.post.addChromaPunch(1.1),this.post.addFlash(.24)),l.active&&(this.cameraShake=Math.max(this.cameraShake,.32)),l.outcome!=="none"&&(l.outcome==="player_win"&&this.beamClashWins++,this.audio.playBeamClashFinish(l.outcome==="player_win"),this.player.onBeamClashOutcome(l.outcome,l.clashPoint,this.boss.pos,this.sandbox),this.boss.onBeamClashOutcome(l.outcome,l.clashPoint,this.player.pos)),this.player.interceptIncomingBeamsImmediate(this.sandbox),this.projectiles.update(i,this.camera.position,this.player.pos,this.boss.pos)}this.boss.isDefeated()?this.matchStatus="victory":this.player.hp<=0&&(this.matchStatus="defeat",this.explosions.spawn(this.player.pos,9.5,1),this.audio.playExplosion(1.6),this.triggerImpactFrame("halftone",.17,this.player.pos))}else i>0&&(this.projectiles.update(i*.45,this.camera.position,this.player.pos,this.boss.pos),this.audio.updateWind(0));i>0&&(this.destruction.update(i),this.hexShields.update(i),this.explosions.update(i,this.camera.position),this.sonicBooms.update(i)),this.updateCamera(t,!0)}else{this.player.setFirstPersonVisualMode(!1),this.demoOrbitTime+=t,this.boss.syncIdleVisuals(t,this.player.pos),this.destruction.update(t),this.hexShields.update(t),this.explosions.update(t,this.camera.position),this.sonicBooms.update(t),this.audio.updateWind(0);const n=Math.sin(this.demoOrbitTime*.25)*.24,s=this.camera.aspect<1?24:21;this.camera.position.set(this.player.pos.x+Math.sin(n)*s,this.player.pos.y+6.8+Math.sin(this.demoOrbitTime*.5)*.6,this.player.pos.z+Math.cos(n)*s),this.camera.lookAt(0,17,-28),this.post.setSpeedLines(0)}this.post.render(this.scene,this.camera),this.input.endFrame(),this.onHudUpdate?.({playerHp:this.player.hp,playerMaxHp:this.player.maxHp,playerMana:this.player.mana,playerMaxMana:this.player.maxMana,dashCooldownRatio:this.player.getDashCooldownRatio(),salvoCooldownRatio:this.player.getSalvoCooldownRatio(),salvoActive:this.player.isSalvoActive(),beamChargeRatio:this.player.beamCharge,playerLaunched:this.player.isLaunched(),nearWallForKick:this.player.nearWallForKick,perfectDodgeTimer:this.player.perfectDodgeTimer,beamClashActive:this.projectiles.isBeamClashActive(),beamClashProgress:this.projectiles.getBeamClashProgress(),autoDeflectCount:this.player.autoDeflectCount,perfectDodgeCount:this.player.perfectDodgeCount,wallKickCount:this.player.wallKickCount,beamClashWins:this.beamClashWins,duelTime:this.duelTime,bossDifficulty:this.sandbox.bossDifficulty,speed:Math.round(this.player.vel.length()),bossHp:this.boss.hp,bossMaxHp:this.boss.maxHp,bossPhase:this.boss.phase,bossStateLabel:this.boss.stateLabel,bossTelegraphWarning:this.boss.isTelegraphingBigAttack,matchStatus:this.matchStatus,fps:this.currentFps,locked:this.input.isPlayActive,targetLock:this.sandbox.targetLock,firstPerson:this.sandbox.firstPerson,ragdollCamera:this.sandbox.ragdollCamera,slowMo:this.sandbox.slowMo,autoDefense:this.sandbox.autoDefense})};updateCamera(e,t,i=!1){const n=this.player.getCameraForward(),s=this.player.getCameraRight(),r=this.player.vel.length(),o=this.player.isLaunched(),l=this.projectiles.isBeamClashActive(),c=this.camera.aspect<.95,h=this.sandbox.firstPerson&&!l,d=h?c?86:80:c?76:70,u=o?(this.player.launchHeavy?14:8)*Math.max(0,1-this.player.launchElapsed*.9):0,p=l?6:0,g=h?te.clamp((r-22)*.26,0,22):te.clamp((r-28)*.3,0,18),v=d+g+u+p,m=te.lerp(this.currentFov,v,1-Math.exp(-9*e));Math.abs(m-this.currentFov)>.01&&(this.currentFov=m,this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix());const f=l?.62:te.clamp((r-(h?32:36))/48,0,1);if(this.post.setSpeedLines(f),h){this.fpBobTime+=e;const I=this.sandbox.ragdollCamera&&this.player.ragdollBlend>.005,B=I?this.player.ragdollBlend:0,Y=te.clamp(1-r/42,0,1)*(1-B),X=Math.sin(this.fpBobTime*2.6)*.055*Y,J=Math.cos(this.fpBobTime*1.3)*.03*Y,H=te.lerp(.85,.28,B),re=this.player.pos.clone().add(new y(0,H+X,0)).addScaledVector(s,J),W=this.player.vel.dot(s);let Q=te.clamp(-W*.0021,-.105,.105);if(o&&!this.sandbox.ragdollCamera){const ie=Math.max(0,1-this.player.launchElapsed*.65);Q=(W>=0?1:-1)*(this.player.launchHeavy?.28:.18)*ie}this.fpCurrentRoll=i?Q:te.lerp(this.fpCurrentRoll,Q,1-Math.exp(-10.5*e)),this.currentCamPos.copy(re),this.currentLookTarget.copy(re).addScaledVector(n,58);const de=re.clone();let ae=0,N=0,K=0;if(t&&this.cameraShake>.005){const ie=this.cameraShake*this.cameraShake;de.x+=(Math.random()-.5)*ie*.24,de.y+=(Math.random()-.5)*ie*.24,de.z+=(Math.random()-.5)*ie*.24,ae=(Math.random()-.5)*ie*.022,N=(Math.random()-.5)*ie*.022,K=(Math.random()-.5)*ie*.036}const oe=this.player.getFirstPersonPitchKick();this.camera.position.copy(de),this.fpEulerTmp.set(te.clamp(this.player.pitch+oe+N,-1.42,1.42),this.player.yaw+ae,this.fpCurrentRoll+K,"YXZ"),this.fpBaseQuat.setFromEuler(this.fpEulerTmp),I?(this.fpEulerTmp.set(N*1.4,ae*1.4,K*1.6,"YXZ"),this.fpShakeQuat.setFromEuler(this.fpEulerTmp),this.fpRagdollQuat.copy(this.player.ragdollQuat).multiply(this.fpShakeQuat),this.camera.quaternion.copy(this.fpBaseQuat).slerp(this.fpRagdollQuat,B)):this.camera.quaternion.copy(this.fpBaseQuat);return}this.fpCurrentRoll=0;const x=c?25:21.5,M=te.clamp((r-42)*.14,0,11.5),_=o?te.clamp(this.player.launchElapsed/.72,0,1):1,A=o?(this.player.launchHeavy?36:22)*(1-_*.25):0,E=x+M+A;this.currentCamDist=i?E:te.lerp(this.currentCamDist,E,1-Math.exp(-(o?4.2:5.4)*e));const C=o?4.8+(1-_)*4.2:4.4,P=this.player.pos.clone().add(new y(0,C,0)).addScaledVector(s,.35),T=n.clone().negate();let S,D;if(l){const I=this.boss.pos.clone().sub(this.player.pos),B=Math.max(12,I.length());I.divideScalar(B);const Y=new y().crossVectors(I,new y(0,1,0));Y.lengthSq()<.01&&Y.set(1,0,0),Y.normalize();const X=this.projectiles.clashPoint.clone(),J=this.player.pos.clone().lerp(X,.36),H=te.clamp(B*.36,18,34),re=c?20:16;S=J.clone().addScaledVector(Y,H).addScaledVector(I,-re).add(new y(0,6.5,0)),S.y<3.5&&(S.y=3.5),D=X.clone()}else{const I=this.world.raycast(P,T,this.currentCamDist),B=I?Math.max(5.5,I.distance-.85):this.currentCamDist;S=P.clone().addScaledVector(T,B),S.y<2.6&&(S.y=2.6),D=o?this.player.pos.clone().add(new y(0,1.4,0)).lerp(P.clone().addScaledVector(n,32),_*.22):P.clone().addScaledVector(n,58)}if(i)this.currentCamPos.copy(S),this.currentLookTarget.copy(D);else{let I=l?7.5:18;if(o){const Y=this.player.launchHeavy?1.55:2.6;I=te.lerp(Y,6.8,_*_)}const B=l?14:o?18:22;this.currentCamPos.lerp(S,1-Math.exp(-I*e)),this.currentLookTarget.lerp(D,1-Math.exp(-B*e))}const z=this.currentCamPos.clone();if(t&&this.cameraShake>.005){const I=this.cameraShake*this.cameraShake*.48;z.x+=(Math.random()-.5)*I,z.y+=(Math.random()-.5)*I,z.z+=(Math.random()-.5)*I}this.camera.position.copy(z),this.camera.lookAt(this.currentLookTarget)}dispose(){cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.handleResize),this.input.dispose(),this.post.dispose(),this.renderer.dispose()}}const D0=document.getElementById("game-root"),L0=document.getElementById("menu-overlay"),lc=document.getElementById("btn-play"),I0=document.getElementById("btn-reset"),F0=document.getElementById("btn-fullscreen"),k0=document.getElementById("btn-rematch"),U0=document.getElementById("boss-hp-fill"),B0=document.getElementById("boss-phase"),N0=document.getElementById("boss-state"),Ns=document.getElementById("beam-warning"),dl=document.getElementById("launch-warning"),O0=document.getElementById("perfect-dodge-badge"),z0=document.getElementById("clash-bar-wrap"),V0=document.getElementById("clash-fill-player"),G0=document.getElementById("reticle-charge"),H0=document.getElementById("player-hp-fill"),W0=document.getElementById("player-hp-text"),X0=document.getElementById("player-mana-fill"),q0=document.getElementById("player-mana-text"),fl=document.getElementById("pill-autodef"),Y0=document.getElementById("pill-deflect"),K0=document.getElementById("pill-fps"),j0=document.getElementById("stat-deflects"),Z0=document.getElementById("stat-speed"),Na=document.getElementById("stat-salvo"),pl=document.getElementById("stat-dash"),Ar=document.getElementById("btn-hud-pov"),Cr=document.getElementById("btn-hud-lock"),cc=document.getElementById("btn-hud-slow"),$0=document.getElementById("btn-hud-reset"),J0=document.getElementById("btn-hud-menu"),ml=document.getElementById("match-banner"),gl=document.getElementById("banner-rank"),Os=document.getElementById("banner-title"),vl=document.getElementById("banner-sub"),Q0=document.getElementById("stat-end-time"),eg=document.getElementById("stat-end-deflects"),tg=document.getElementById("stat-end-dodges"),ig=document.getElementById("stat-end-wallkicks"),ng=document.getElementById("stat-end-clashes"),sg=document.getElementById("stat-end-hp"),hc=document.getElementById("diff-zen"),uc=document.getElementById("diff-normal"),dc=document.getElementById("diff-hyper"),fc=document.getElementById("theme-daylight"),pc=document.getElementById("theme-sunset"),mc=document.getElementById("theme-eclipse"),Yr=document.getElementById("pov-third"),Kr=document.getElementById("pov-first"),ag=document.getElementById("touch-ui"),Kn=document.getElementById("touch-left-zone"),jn=document.getElementById("touch-look-zone"),gi=document.getElementById("joy-base"),Oa=document.getElementById("joy-knob"),Vi=document.getElementById("tbtn-fire"),ts=document.getElementById("tbtn-dash"),xl=document.getElementById("tbtn-dash-label"),Pi=document.getElementById("tbtn-salvo"),za=document.getElementById("tbtn-salvo-label"),gc=document.getElementById("tbtn-beam"),rg=document.getElementById("tbtn-up"),og=document.getElementById("tbtn-down"),Ys=document.getElementById("opt-touch"),Ln=document.getElementById("opt-fpv"),ea=document.getElementById("opt-ragdoll"),rs=document.getElementById("opt-lock"),_l=document.getElementById("opt-autodef"),Ml=document.getElementById("opt-infmana"),Sl=document.getElementById("opt-godmode"),yl=document.getElementById("opt-boss"),bl=document.getElementById("opt-impact"),Tl=document.getElementById("opt-mute"),wl=["","PHASE I","PHASE II","PHASE III"],lg=138.2;function vc(a){const e=a&&Se.sandbox.showTouchControls;ag.classList.toggle("hidden",!e)}function cg(a){const e=Math.max(0,Math.min(100,a.bossHp/a.bossMaxHp*100));if(U0.style.width=`${e.toFixed(1)}%`,B0.textContent=wl[a.bossPhase],N0.textContent=a.bossStateLabel,Ns.classList.toggle("hidden",!a.bossTelegraphWarning||a.beamClashActive||a.matchStatus!=="playing"),a.bossTelegraphWarning&&(a.bossStateLabel.includes("CAGE")?Ns.textContent="⚠ CROSS-LASER CAGE — DASH KELUAR!":a.bossStateLabel.includes("SKYFALL")?Ns.textContent="⚠ SKYFALL METEOR RAIN — HINDARI LANGIT!":Ns.textContent="⚠ CATACLYSM BLAST — AIR-DASH!"),dl.classList.toggle("hidden",!a.playerLaunched||a.matchStatus!=="playing"),a.playerLaunched&&(dl.textContent=a.nearWallForKick?"DEKAT DINDING — TEKAN DASH UNTUK WALL-KICK!":"TERHEMPAS — TEKAN DASH UNTUK RECOVERY!"),O0.classList.toggle("hidden",a.perfectDodgeTimer<=0||a.beamClashActive||a.matchStatus!=="playing"),gc.classList.toggle("overcharged",a.perfectDodgeTimer>0),z0.classList.toggle("hidden",!a.beamClashActive||a.matchStatus!=="playing"),a.beamClashActive){const s=Math.max(0,Math.min(100,a.beamClashProgress*100));V0.style.width=`${s.toFixed(1)}%`}const t=Math.max(0,Math.min(100,a.playerHp/a.playerMaxHp*100));H0.style.width=`${t.toFixed(1)}%`,W0.textContent=`${Math.ceil(a.playerHp)}`;const i=Math.max(0,Math.min(100,a.playerMana/a.playerMaxMana*100));X0.style.width=`${i.toFixed(1)}%`,q0.textContent=`${Math.round(a.playerMana)}`;const n=lg*(1-a.beamChargeRatio);if(G0.setAttribute("stroke-dashoffset",n.toFixed(1)),fl.textContent=a.autoDefense?"AUTO HEX: ON":"AUTO HEX: OFF",fl.className=a.autoDefense?"pill pill-cyan":"pill pill-dim",Y0.textContent=`DEFLECT: ${a.autoDeflectCount}`,K0.textContent=`${a.fps} FPS`,Ar.classList.toggle("active",a.firstPerson),Ar.textContent=a.firstPerson?"POV: 1ST":"POV: 3RD",Ln.checked=a.firstPerson,ea.checked=a.ragdollCamera,Yr.classList.toggle("active",!a.firstPerson),Kr.classList.toggle("active",a.firstPerson),Cr.classList.toggle("active",a.targetLock),Cr.textContent=a.targetLock?"CAM: LOCK":"FREE FLY",cc.classList.toggle("active",a.slowMo),rs.checked=a.targetLock,j0.textContent=`${a.autoDeflectCount}`,Z0.textContent=`${a.speed}`,a.salvoActive)Na.textContent="FIRE!",Pi.classList.remove("cooldown"),Pi.classList.add("active-salvo"),za.textContent="FIRE!";else if(a.salvoCooldownRatio<=.01)Na.textContent="RDY",Pi.classList.remove("cooldown","active-salvo"),za.textContent="SALVO";else{const s=Math.round((1-a.salvoCooldownRatio)*100);Na.textContent=`${s}%`,Pi.classList.add("cooldown"),Pi.classList.remove("active-salvo"),za.textContent=`${s}%`}if(a.dashCooldownRatio<=.01)pl.textContent="RDY",ts.classList.remove("cooldown"),xl.textContent="DASH";else{const s=Math.round((1-a.dashCooldownRatio)*100);pl.textContent=`${s}%`,ts.classList.add("cooldown"),xl.textContent=`${s}%`}if(a.matchStatus==="playing")ml.classList.add("hidden");else{ml.classList.remove("hidden");const s=Math.floor(a.duelTime/60),r=Math.floor(a.duelTime%60),o=Math.floor(a.duelTime%1*10),l=`${String(s).padStart(2,"0")}:${String(r).padStart(2,"0")}.${o}`,c=Math.round(t);Q0.textContent=l,eg.textContent=`${a.autoDeflectCount}`,tg.textContent=`${a.perfectDodgeCount}`,ig.textContent=`${a.wallKickCount}`,ng.textContent=`${a.beamClashWins}`,sg.textContent=`${c}%`;const h=a.perfectDodgeCount*8+a.beamClashWins*14+a.wallKickCount*5+Math.min(15,a.autoDeflectCount*.4),d=a.bossDifficulty==="hyper"?10:a.bossDifficulty==="zen"?-6:0;let u="C";if(a.matchStatus==="victory"){const p=Math.max(0,Math.min(25,25-Math.max(0,a.duelTime-35)*.25)),g=c*.45+p+h+d;u=g>=82?"S":g>=64?"A":g>=46?"B":"C",Os.textContent="VICTORY",Os.className="banner-title",vl.textContent=`Archmage dikalahkan · Mode ${a.bossDifficulty.toUpperCase()}`}else u=a.bossPhase===3&&h>=22?"B":"C",Os.textContent="SHATTERED",Os.className="banner-title defeat",vl.textContent=`Gugur di ${wl[a.bossPhase]} · Ketuk REMATCH atau tekan R`;gl.textContent=u,gl.className=`banner-rank rank-${u.toLowerCase()}`}}const Se=new P0(D0,cg,a=>{L0.classList.toggle("hidden",a),lc.textContent=a?"LANJUTKAN DUEL":"LANJUTKAN / MULAI DUEL",vc(a)});Ys.checked=Se.sandbox.showTouchControls;Ln.checked=Se.sandbox.firstPerson;ea.checked=Se.sandbox.ragdollCamera;rs.checked=Se.sandbox.targetLock;lc.addEventListener("click",()=>{Se.startPlay()});I0.addEventListener("click",()=>{Se.resetMatch(),Se.startPlay()});k0.addEventListener("click",()=>{Se.resetMatch()});F0.addEventListener("click",()=>{const a=document.documentElement;document.fullscreenElement?document.exitFullscreen?.().catch?.(()=>{}):(a.requestFullscreen?.()??a.webkitRequestFullscreen?.())?.catch?.(()=>{})});Ar.addEventListener("click",a=>{a.stopPropagation(),Se.toggleFirstPerson(),Ln.checked=Se.sandbox.firstPerson});Cr.addEventListener("click",a=>{a.stopPropagation(),Se.sandbox.targetLock=!Se.sandbox.targetLock,rs.checked=Se.sandbox.targetLock});cc.addEventListener("click",a=>{a.stopPropagation(),Se.sandbox.slowMo=!Se.sandbox.slowMo});$0.addEventListener("click",a=>{a.stopPropagation(),Se.resetMatch()});J0.addEventListener("click",a=>{a.stopPropagation(),Se.pausePlay()});Ys.addEventListener("change",()=>{Se.sandbox.showTouchControls=Ys.checked,Se.input.isTouchMode=Ys.checked,vc(Se.input.isPlayActive)});Ln.addEventListener("change",()=>{Se.setFirstPerson(Ln.checked)});ea.addEventListener("change",()=>{Se.sandbox.ragdollCamera=ea.checked});rs.addEventListener("change",()=>{Se.sandbox.targetLock=rs.checked});_l.addEventListener("change",()=>{Se.sandbox.autoDefense=_l.checked});Ml.addEventListener("change",()=>{Se.sandbox.infiniteMana=Ml.checked});Sl.addEventListener("change",()=>{Se.sandbox.godMode=Sl.checked});yl.addEventListener("change",()=>{Se.sandbox.bossActive=yl.checked});bl.addEventListener("change",()=>{Se.sandbox.impactFrames=bl.checked});Tl.addEventListener("change",()=>{Se.audio.setMuted(Tl.checked)});const jr=a=>{Se.sandbox.bossDifficulty=a,hc.classList.toggle("active",a==="zen"),uc.classList.toggle("active",a==="normal"),dc.classList.toggle("active",a==="hyper")};hc.addEventListener("click",()=>jr("zen"));uc.addEventListener("click",()=>jr("normal"));dc.addEventListener("click",()=>jr("hyper"));const Zr=a=>{Se.setArenaTheme(a),fc.classList.toggle("active",a==="daylight"),pc.classList.toggle("active",a==="sunset"),mc.classList.toggle("active",a==="eclipse")};fc.addEventListener("click",()=>Zr("daylight"));pc.addEventListener("click",()=>Zr("sunset"));mc.addEventListener("click",()=>Zr("eclipse"));const xc=a=>{Se.setFirstPerson(a),Ln.checked=a,Yr.classList.toggle("active",!a),Kr.classList.toggle("active",a)};Yr.addEventListener("click",()=>xc(!1));Kr.addEventListener("click",()=>xc(!0));function zs(a,e){try{a.setPointerCapture(e)}catch{}}function hg(){let a=null,e=0,t=0;const i=46,n=()=>{a=null,Se.input.virtualMoveX=0,Se.input.virtualMoveY=0,gi.classList.remove("active"),gi.style.left="",gi.style.top="",gi.style.bottom="",Oa.style.transform="translate(0px, 0px)"};Kn.addEventListener("pointerdown",g=>{if(a!==null)return;g.preventDefault(),Se.audio.unlock(),zs(Kn,g.pointerId),a=g.pointerId,e=g.clientX,t=g.clientY;const v=gi.offsetWidth*.5||58,m=Math.max(v+8,Math.min(window.innerWidth*.45,e)),f=Math.max(v+80,Math.min(window.innerHeight-v-10,t));e=m,t=f,gi.style.left=`${m-v}px`,gi.style.top=`${f-v}px`,gi.style.bottom="auto",gi.classList.add("active"),Oa.style.transform="translate(0px, 0px)"}),Kn.addEventListener("pointermove",g=>{if(g.pointerId!==a)return;g.preventDefault();const v=g.clientX-e,m=g.clientY-t,f=Math.hypot(v,m),x=Math.min(f,i),M=Math.atan2(m,v),_=Math.cos(M)*x,A=Math.sin(M)*x;Oa.style.transform=`translate(${_.toFixed(1)}px, ${A.toFixed(1)}px)`,x/i<.08?(Se.input.virtualMoveX=0,Se.input.virtualMoveY=0):(Se.input.virtualMoveX=_/i,Se.input.virtualMoveY=-A/i)}),Kn.addEventListener("pointerup",g=>{g.pointerId===a&&n()}),Kn.addEventListener("pointercancel",g=>{g.pointerId===a&&n()});let s=null,r=0,o=0;jn.addEventListener("pointerdown",g=>{s===null&&(g.preventDefault(),Se.audio.unlock(),zs(jn,g.pointerId),s=g.pointerId,r=g.clientX,o=g.clientY)}),jn.addEventListener("pointermove",g=>{if(g.pointerId!==s)return;g.preventDefault();const v=g.clientX-r,m=g.clientY-o;r=g.clientX,o=g.clientY,Se.input.addTouchLookDelta(v,m)});const l=g=>{g.pointerId===s&&(s=null)};jn.addEventListener("pointerup",l),jn.addEventListener("pointercancel",l);let c=null,h=0,d=0;Vi.addEventListener("pointerdown",g=>{g.preventDefault(),g.stopPropagation(),Se.audio.unlock(),zs(Vi,g.pointerId),c=g.pointerId,h=g.clientX,d=g.clientY,Se.input.virtualFire=!0,Se.input.triggerVirtualClashTap(),Vi.classList.add("pressed")}),Vi.addEventListener("pointermove",g=>{if(g.pointerId!==c)return;g.preventDefault();const v=g.clientX-h,m=g.clientY-d;h=g.clientX,d=g.clientY,Se.input.addTouchLookDelta(v*.85,m*.85)});const u=g=>{g.pointerId===c&&(c=null,Se.input.virtualFire=!1,Vi.classList.remove("pressed"))};Vi.addEventListener("pointerup",u),Vi.addEventListener("pointercancel",u);const p=(g,v,m)=>{let f=null;g.addEventListener("pointerdown",M=>{M.preventDefault(),M.stopPropagation(),Se.audio.unlock(),zs(g,M.pointerId),f=M.pointerId,g.classList.add("pressed"),v()});const x=M=>{M.pointerId===f&&(f=null,g.classList.remove("pressed"),m())};g.addEventListener("pointerup",x),g.addEventListener("pointercancel",x)};p(gc,()=>{Se.input.virtualBeam=!0,Se.input.triggerVirtualClashTap()},()=>{Se.input.virtualBeam=!1}),p(rg,()=>{Se.input.virtualAltY=1},()=>{Se.input.virtualAltY>0&&(Se.input.virtualAltY=0)}),p(og,()=>{Se.input.virtualAltY=-1},()=>{Se.input.virtualAltY<0&&(Se.input.virtualAltY=0)}),ts.addEventListener("pointerdown",g=>{g.preventDefault(),g.stopPropagation(),Se.audio.unlock(),ts.classList.add("pressed"),Se.input.triggerVirtualDash(),window.setTimeout(()=>ts.classList.remove("pressed"),120)}),Pi.addEventListener("pointerdown",g=>{g.preventDefault(),g.stopPropagation(),Se.audio.unlock(),Pi.classList.add("pressed"),Se.input.triggerVirtualSalvo(),window.setTimeout(()=>Pi.classList.remove("pressed"),140)})}hg();window.__hean=Se;
