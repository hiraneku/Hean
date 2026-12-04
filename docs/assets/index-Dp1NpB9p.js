(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=t(n);fetch(n.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const pr="172",Rh=0,Zr=1,Ph=2,mr=1,Ec=2,_i=3,hi=0,Ut=1,Ve=2,Fi=0,wi=1,Oe=2,Jr=3,Qr=4,Dh=5,$i=100,kh=101,Lh=102,Ih=103,Bh=104,Fh=200,Uh=201,Nh=202,Oh=203,xo=204,yo=205,zh=206,Vh=207,Gh=208,Hh=209,Wh=210,Xh=211,qh=212,Yh=213,Kh=214,Mo=0,So=1,_o=2,Fn=3,bo=4,wo=5,To=6,Ao=7,Cc=0,$h=1,jh=2,Ui=0,Zh=1,Jh=2,Qh=3,eu=4,tu=5,iu=6,nu=7,Rc=300,Un=301,Nn=302,Eo=303,Co=304,Ta=306,xs=1e3,Ji=1001,Ro=1002,qt=1003,su=1004,Ts=1005,Ot=1006,ka=1007,Qi=1008,ui=1009,Pc=1010,Dc=1011,ys=1012,gr=1013,nn=1014,li=1015,Yn=1016,vr=1017,xr=1018,On=1020,kc=35902,Lc=1021,Ic=1022,Xt=1023,Bc=1024,Fc=1025,Dn=1026,zn=1027,yr=1028,Mr=1029,Uc=1030,Sr=1031,_r=1033,ha=33776,ua=33777,da=33778,fa=33779,Po=35840,Do=35841,ko=35842,Lo=35843,Io=36196,Bo=37492,Fo=37496,Uo=37808,No=37809,Oo=37810,zo=37811,Vo=37812,Go=37813,Ho=37814,Wo=37815,Xo=37816,qo=37817,Yo=37818,Ko=37819,$o=37820,jo=37821,pa=36492,Zo=36494,Jo=36495,Nc=36283,Qo=36284,er=36285,tr=36286,au=3200,ou=3201,Oc=0,ru=1,Bi="",jt="srgb",Vn="srgb-linear",xa="linear",ot="srgb",on=7680,el=519,lu=512,cu=513,hu=514,zc=515,uu=516,du=517,fu=518,pu=519,ir=35044,tl="300 es",bi=2e3,ya=2001;class Kn{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const n=this._listeners[e];if(n!==void 0){const s=n.indexOf(t);s!==-1&&n.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const n=i.slice(0);for(let s=0,o=n.length;s<o;s++)n[s].call(this,e);e.target=null}}}const Pt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let il=1234567;const kn=Math.PI/180,Ms=180/Math.PI;function Ti(){const a=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Pt[a&255]+Pt[a>>8&255]+Pt[a>>16&255]+Pt[a>>24&255]+"-"+Pt[e&255]+Pt[e>>8&255]+"-"+Pt[e>>16&15|64]+Pt[e>>24&255]+"-"+Pt[t&63|128]+Pt[t>>8&255]+"-"+Pt[t>>16&255]+Pt[t>>24&255]+Pt[i&255]+Pt[i>>8&255]+Pt[i>>16&255]+Pt[i>>24&255]).toLowerCase()}function qe(a,e,t){return Math.max(e,Math.min(t,a))}function br(a,e){return(a%e+e)%e}function mu(a,e,t,i,n){return i+(a-e)*(n-i)/(t-e)}function gu(a,e,t){return a!==e?(t-a)/(e-a):0}function fs(a,e,t){return(1-t)*a+t*e}function vu(a,e,t,i){return fs(a,e,1-Math.exp(-t*i))}function xu(a,e=1){return e-Math.abs(br(a,e*2)-e)}function yu(a,e,t){return a<=e?0:a>=t?1:(a=(a-e)/(t-e),a*a*(3-2*a))}function Mu(a,e,t){return a<=e?0:a>=t?1:(a=(a-e)/(t-e),a*a*a*(a*(a*6-15)+10))}function Su(a,e){return a+Math.floor(Math.random()*(e-a+1))}function _u(a,e){return a+Math.random()*(e-a)}function bu(a){return a*(.5-Math.random())}function wu(a){a!==void 0&&(il=a);let e=il+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Tu(a){return a*kn}function Au(a){return a*Ms}function Eu(a){return(a&a-1)===0&&a!==0}function Cu(a){return Math.pow(2,Math.ceil(Math.log(a)/Math.LN2))}function Ru(a){return Math.pow(2,Math.floor(Math.log(a)/Math.LN2))}function Pu(a,e,t,i,n){const s=Math.cos,o=Math.sin,r=s(t/2),l=o(t/2),c=s((e+i)/2),h=o((e+i)/2),u=s((e-i)/2),d=o((e-i)/2),f=s((i-e)/2),g=o((i-e)/2);switch(n){case"XYX":a.set(r*h,l*u,l*d,r*c);break;case"YZY":a.set(l*d,r*h,l*u,r*c);break;case"ZXZ":a.set(l*u,l*d,r*h,r*c);break;case"XZX":a.set(r*h,l*g,l*f,r*c);break;case"YXY":a.set(l*f,r*h,l*g,r*c);break;case"ZYZ":a.set(l*g,l*f,r*h,r*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function si(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function at(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}const G={DEG2RAD:kn,RAD2DEG:Ms,generateUUID:Ti,clamp:qe,euclideanModulo:br,mapLinear:mu,inverseLerp:gu,lerp:fs,damp:vu,pingpong:xu,smoothstep:yu,smootherstep:Mu,randInt:Su,randFloat:_u,randFloatSpread:bu,seededRandom:wu,degToRad:Tu,radToDeg:Au,isPowerOfTwo:Eu,ceilPowerOfTwo:Cu,floorPowerOfTwo:Ru,setQuaternionFromProperEuler:Pu,normalize:at,denormalize:si};class fe{constructor(e=0,t=0){fe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*n+e.x,this.y=s*n+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ne{constructor(e,t,i,n,s,o,r,l,c){Ne.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,o,r,l,c)}set(e,t,i,n,s,o,r,l,c){const h=this.elements;return h[0]=e,h[1]=n,h[2]=r,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,s=this.elements,o=i[0],r=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],v=n[0],m=n[3],p=n[6],y=n[1],M=n[4],S=n[7],E=n[2],w=n[5],C=n[8];return s[0]=o*v+r*y+l*E,s[3]=o*m+r*M+l*w,s[6]=o*p+r*S+l*C,s[1]=c*v+h*y+u*E,s[4]=c*m+h*M+u*w,s[7]=c*p+h*S+u*C,s[2]=d*v+f*y+g*E,s[5]=d*m+f*M+g*w,s[8]=d*p+f*S+g*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],o=e[4],r=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*r*c-i*s*h+i*r*l+n*s*c-n*o*l}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],o=e[4],r=e[5],l=e[6],c=e[7],h=e[8],u=h*o-r*c,d=r*l-h*s,f=c*s-o*l,g=t*u+i*d+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=u*v,e[1]=(n*c-h*i)*v,e[2]=(r*i-n*o)*v,e[3]=d*v,e[4]=(h*t-n*l)*v,e[5]=(n*s-r*t)*v,e[6]=f*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,o,r){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*r)+o+e,-n*c,n*l,-n*(-c*o+l*r)+r+t,0,0,1),this}scale(e,t){return this.premultiply(La.makeScale(e,t)),this}rotate(e){return this.premultiply(La.makeRotation(-e)),this}translate(e,t){return this.premultiply(La.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const La=new Ne;function Vc(a){for(let e=a.length-1;e>=0;--e)if(a[e]>=65535)return!0;return!1}function Ma(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function Du(){const a=Ma("canvas");return a.style.display="block",a}const nl={};function Cn(a){a in nl||(nl[a]=!0,console.warn(a))}function ku(a,e,t){return new Promise(function(i,n){function s(){switch(a.clientWaitSync(e,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:n();break;case a.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Lu(a){const e=a.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Iu(a){const e=a.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const sl=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),al=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bu(){const a={enabled:!0,workingColorSpace:Vn,spaces:{},convert:function(n,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ot&&(n.r=Ai(n.r),n.g=Ai(n.g),n.b=Ai(n.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ot&&(n.r=Ln(n.r),n.g=Ln(n.g),n.b=Ln(n.b))),n},fromWorkingColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},toWorkingColorSpace:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Bi?xa:this.spaces[n].transfer},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,o){return n.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return a.define({[Vn]:{primaries:e,whitePoint:i,transfer:xa,toXYZ:sl,fromXYZ:al,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:e,whitePoint:i,transfer:ot,toXYZ:sl,fromXYZ:al,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}}),a}const et=Bu();function Ai(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function Ln(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}let rn;class Fu{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{rn===void 0&&(rn=Ma("canvas")),rn.width=e.width,rn.height=e.height;const i=rn.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=rn}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ma("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let o=0;o<s.length;o++)s[o]=Ai(s[o]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ai(t[i]/255)*255):t[i]=Ai(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Uu=0;class Gc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=Ti(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let o=0,r=n.length;o<r;o++)n[o].isDataTexture?s.push(Ia(n[o].image)):s.push(Ia(n[o]))}else s=Ia(n);i.url=s}return t||(e.images[this.uuid]=i),i}}function Ia(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?Fu.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Nu=0;class kt extends Kn{constructor(e=kt.DEFAULT_IMAGE,t=kt.DEFAULT_MAPPING,i=Ji,n=Ji,s=Ot,o=Qi,r=Xt,l=ui,c=kt.DEFAULT_ANISOTROPY,h=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=Ti(),this.name="",this.source=new Gc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xs:e.x=e.x-Math.floor(e.x);break;case Ji:e.x=e.x<0?0:1;break;case Ro:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xs:e.y=e.y-Math.floor(e.y);break;case Ji:e.y=e.y<0?0:1;break;case Ro:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=Rc;kt.DEFAULT_ANISOTROPY=1;class mt{constructor(e=0,t=0,i=0,n=1){mt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*n+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*n+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*n+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*n+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,S=(f+1)/2,E=(p+1)/2,w=(h+d)/4,C=(u+v)/4,R=(g+m)/4;return M>S&&M>E?M<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(M),n=w/i,s=C/i):S>E?S<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(S),i=w/n,s=R/n):E<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(E),i=C/s,n=R/s),this.set(i,n,s,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ou extends Kn{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);const n={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ot,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new kt(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let r=0;r<o;r++)this.textures[r]=s.clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,n=e.textures.length;i<n;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new Gc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ci extends Ou{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Hc extends kt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=qt,this.minFilter=qt,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class zu extends kt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=qt,this.minFilter=qt,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class wt{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,o,r){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3];const d=s[o+0],f=s[o+1],g=s[o+2],v=s[o+3];if(r===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(r===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let m=1-r;const p=l*d+c*f+h*g+u*v,y=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const E=Math.sqrt(M),w=Math.atan2(E,p*y);m=Math.sin(m*w)/E,r=Math.sin(r*w)/E}const S=r*y;if(l=l*m+d*S,c=c*m+f*S,h=h*m+g*S,u=u*m+v*S,m===1-r){const E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,s,o){const r=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return e[t]=r*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-r*f,e[t+2]=c*g+h*f+r*d-l*u,e[t+3]=h*g-r*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,n=e._y,s=e._z,o=e._order,r=Math.cos,l=Math.sin,c=r(i/2),h=r(n/2),u=r(s/2),d=l(i/2),f=l(n/2),g=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],n=t[4],s=t[8],o=t[1],r=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+r+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-n)*f}else if(i>r&&i>u){const f=2*Math.sqrt(1+i-r-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(s+c)/f}else if(r>u){const f=2*Math.sqrt(1+r-i-u);this._w=(s-c)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-i-r);this._w=(o-n)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,n=e._y,s=e._z,o=e._w,r=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*r+n*c-s*l,this._y=n*h+o*l+s*r-i*c,this._z=s*h+o*c+i*l-n*r,this._w=o*h-i*r-n*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,n=this._y,s=this._z,o=this._w;let r=o*e._w+i*e._x+n*e._y+s*e._z;if(r<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,r=-r):this.copy(e),r>=1)return this._w=o,this._x=i,this._y=n,this._z=s,this;const l=1-r*r;if(l<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*n+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,r),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class x{constructor(e=0,t=0,i=0){x.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ol.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ol.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,n=this.z,s=e.x,o=e.y,r=e.z,l=e.w,c=2*(o*n-r*i),h=2*(r*t-s*n),u=2*(s*i-o*t);return this.x=t+l*c+o*u-r*h,this.y=i+l*h+r*c-s*u,this.z=n+l*u+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,n=e.y,s=e.z,o=t.x,r=t.y,l=t.z;return this.x=n*l-s*r,this.y=s*o-i*l,this.z=i*r-n*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ba.copy(this).projectOnVector(e),this.sub(Ba)}reflect(e){return this.sub(Ba.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ba=new x,ol=new wt;class di{constructor(e=new x(1/0,1/0,1/0),t=new x(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,r=s.count;o<r;o++)e.isMesh===!0?e.getVertexPosition(o,ei):ei.fromBufferAttribute(s,o),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),As.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),As.copy(i.boundingBox)),As.applyMatrix4(e.matrixWorld),this.union(As)}const n=e.children;for(let s=0,o=n.length;s<o;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zn),Es.subVectors(this.max,Zn),ln.subVectors(e.a,Zn),cn.subVectors(e.b,Zn),hn.subVectors(e.c,Zn),Ei.subVectors(cn,ln),Ci.subVectors(hn,cn),Vi.subVectors(ln,hn);let t=[0,-Ei.z,Ei.y,0,-Ci.z,Ci.y,0,-Vi.z,Vi.y,Ei.z,0,-Ei.x,Ci.z,0,-Ci.x,Vi.z,0,-Vi.x,-Ei.y,Ei.x,0,-Ci.y,Ci.x,0,-Vi.y,Vi.x,0];return!Fa(t,ln,cn,hn,Es)||(t=[1,0,0,0,1,0,0,0,1],!Fa(t,ln,cn,hn,Es))?!1:(Cs.crossVectors(Ei,Ci),t=[Cs.x,Cs.y,Cs.z],Fa(t,ln,cn,hn,Es))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const mi=[new x,new x,new x,new x,new x,new x,new x,new x],ei=new x,As=new di,ln=new x,cn=new x,hn=new x,Ei=new x,Ci=new x,Vi=new x,Zn=new x,Es=new x,Cs=new x,Gi=new x;function Fa(a,e,t,i,n){for(let s=0,o=a.length-3;s<=o;s+=3){Gi.fromArray(a,s);const r=n.x*Math.abs(Gi.x)+n.y*Math.abs(Gi.y)+n.z*Math.abs(Gi.z),l=e.dot(Gi),c=t.dot(Gi),h=i.dot(Gi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>r)return!1}return!0}const Vu=new di,Jn=new x,Ua=new x;class sn{constructor(e=new x,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Vu.setFromPoints(e).getCenter(i);let n=0;for(let s=0,o=e.length;s<o;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Jn.subVectors(e,this.center);const t=Jn.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(Jn,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ua.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Jn.copy(e.center).add(Ua)),this.expandByPoint(Jn.copy(e.center).sub(Ua))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const gi=new x,Na=new x,Rs=new x,Ri=new x,Oa=new x,Ps=new x,za=new x;class Aa{constructor(e=new x,t=new x(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gi.copy(this.origin).addScaledVector(this.direction,t),gi.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Na.copy(e).add(t).multiplyScalar(.5),Rs.copy(t).sub(e).normalize(),Ri.copy(this.origin).sub(Na);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Rs),r=Ri.dot(this.direction),l=-Ri.dot(Rs),c=Ri.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*l-r,d=o*r-l,g=s*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+o*d+2*r)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+r)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+r)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*s+r)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(o*s+r)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+r)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Na).addScaledVector(Rs,d),f}intersectSphere(e,t){gi.subVectors(e.center,this.origin);const i=gi.dot(this.direction),n=gi.dot(gi)-i*i,s=e.radius*e.radius;if(n>s)return null;const o=Math.sqrt(s-n),r=i-o,l=i+o;return l<0?null:r<0?this.at(l,t):this.at(r,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,o,r,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,n=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,n=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||s>n||((s>i||isNaN(i))&&(i=s),(o<n||isNaN(n))&&(n=o),u>=0?(r=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(r=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||r>n)||((r>i||i!==i)&&(i=r),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,gi)!==null}intersectTriangle(e,t,i,n,s){Oa.subVectors(t,e),Ps.subVectors(i,e),za.crossVectors(Oa,Ps);let o=this.direction.dot(za),r;if(o>0){if(n)return null;r=1}else if(o<0)r=-1,o=-o;else return null;Ri.subVectors(this.origin,e);const l=r*this.direction.dot(Ps.crossVectors(Ri,Ps));if(l<0)return null;const c=r*this.direction.dot(Oa.cross(Ri));if(c<0||l+c>o)return null;const h=-r*Ri.dot(za);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xe{constructor(e,t,i,n,s,o,r,l,c,h,u,d,f,g,v,m){Xe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,o,r,l,c,h,u,d,f,g,v,m)}set(e,t,i,n,s,o,r,l,c,h,u,d,f,g,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=n,p[1]=s,p[5]=o,p[9]=r,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xe().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,n=1/un.setFromMatrixColumn(e,0).length(),s=1/un.setFromMatrixColumn(e,1).length(),o=1/un.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,n=e.y,s=e.z,o=Math.cos(i),r=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const d=o*h,f=o*u,g=r*h,v=r*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-v*c,t[9]=-r*l,t[2]=v-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d+v*r,t[4]=g*r-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-r,t[2]=f*r-g,t[6]=v+d*r,t[10]=o*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d-v*r,t[4]=-o*u,t[8]=g+f*r,t[1]=f+g*r,t[5]=o*h,t[9]=v-d*r,t[2]=-o*c,t[6]=r,t[10]=o*l}else if(e.order==="ZYX"){const d=o*h,f=o*u,g=r*h,v=r*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-g,t[2]=-c,t[6]=r*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,f=o*c,g=r*l,v=r*c;t[0]=l*h,t[4]=v-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-r*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-v*u}else if(e.order==="XZY"){const d=o*l,f=o*c,g=r*l,v=r*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=r*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gu,e,Hu)}lookAt(e,t,i){const n=this.elements;return Vt.subVectors(e,t),Vt.lengthSq()===0&&(Vt.z=1),Vt.normalize(),Pi.crossVectors(i,Vt),Pi.lengthSq()===0&&(Math.abs(i.z)===1?Vt.x+=1e-4:Vt.z+=1e-4,Vt.normalize(),Pi.crossVectors(i,Vt)),Pi.normalize(),Ds.crossVectors(Vt,Pi),n[0]=Pi.x,n[4]=Ds.x,n[8]=Vt.x,n[1]=Pi.y,n[5]=Ds.y,n[9]=Vt.y,n[2]=Pi.z,n[6]=Ds.z,n[10]=Vt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,s=this.elements,o=i[0],r=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],v=i[6],m=i[10],p=i[14],y=i[3],M=i[7],S=i[11],E=i[15],w=n[0],C=n[4],R=n[8],b=n[12],_=n[1],D=n[5],F=n[9],I=n[13],O=n[2],q=n[6],V=n[10],$=n[14],W=n[3],ce=n[7],pe=n[11],ye=n[15];return s[0]=o*w+r*_+l*O+c*W,s[4]=o*C+r*D+l*q+c*ce,s[8]=o*R+r*F+l*V+c*pe,s[12]=o*b+r*I+l*$+c*ye,s[1]=h*w+u*_+d*O+f*W,s[5]=h*C+u*D+d*q+f*ce,s[9]=h*R+u*F+d*V+f*pe,s[13]=h*b+u*I+d*$+f*ye,s[2]=g*w+v*_+m*O+p*W,s[6]=g*C+v*D+m*q+p*ce,s[10]=g*R+v*F+m*V+p*pe,s[14]=g*b+v*I+m*$+p*ye,s[3]=y*w+M*_+S*O+E*W,s[7]=y*C+M*D+S*q+E*ce,s[11]=y*R+M*F+S*V+E*pe,s[15]=y*b+M*I+S*$+E*ye,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],o=e[1],r=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+s*l*u-n*c*u-s*r*d+i*c*d+n*r*f-i*l*f)+v*(+t*l*f-t*c*d+s*o*d-n*o*f+n*c*h-s*l*h)+m*(+t*c*u-t*r*f-s*o*u+i*o*f+s*r*h-i*c*h)+p*(-n*r*h-t*l*u+t*r*d+n*o*u-i*o*d+i*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],o=e[4],r=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],y=u*m*c-v*d*c+v*l*f-r*m*f-u*l*p+r*d*p,M=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,S=h*v*c-g*u*c+g*r*f-o*v*f-h*r*p+o*u*p,E=g*u*l-h*v*l-g*r*d+o*v*d+h*r*m-o*u*m,w=t*y+i*M+n*S+s*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/w;return e[0]=y*C,e[1]=(v*d*s-u*m*s-v*n*f+i*m*f+u*n*p-i*d*p)*C,e[2]=(r*m*s-v*l*s+v*n*c-i*m*c-r*n*p+i*l*p)*C,e[3]=(u*l*s-r*d*s-u*n*c+i*d*c+r*n*f-i*l*f)*C,e[4]=M*C,e[5]=(h*m*s-g*d*s+g*n*f-t*m*f-h*n*p+t*d*p)*C,e[6]=(g*l*s-o*m*s-g*n*c+t*m*c+o*n*p-t*l*p)*C,e[7]=(o*d*s-h*l*s+h*n*c-t*d*c-o*n*f+t*l*f)*C,e[8]=S*C,e[9]=(g*u*s-h*v*s-g*i*f+t*v*f+h*i*p-t*u*p)*C,e[10]=(o*v*s-g*r*s+g*i*c-t*v*c-o*i*p+t*r*p)*C,e[11]=(h*r*s-o*u*s-h*i*c+t*u*c+o*i*f-t*r*f)*C,e[12]=E*C,e[13]=(h*v*n-g*u*n+g*i*d-t*v*d-h*i*m+t*u*m)*C,e[14]=(g*r*n-o*v*n-g*i*l+t*v*l+o*i*m-t*r*m)*C,e[15]=(o*u*n-h*r*n+h*i*l-t*u*l-o*i*d+t*r*d)*C,this}scale(e){const t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),n=Math.sin(t),s=1-i,o=e.x,r=e.y,l=e.z,c=s*o,h=s*r;return this.set(c*o+i,c*r-n*l,c*l+n*r,0,c*r+n*l,h*r+i,h*l-n*o,0,c*l-n*r,h*l+n*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,o){return this.set(1,i,s,0,e,1,o,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){const n=this.elements,s=t._x,o=t._y,r=t._z,l=t._w,c=s+s,h=o+o,u=r+r,d=s*c,f=s*h,g=s*u,v=o*h,m=o*u,p=r*u,y=l*c,M=l*h,S=l*u,E=i.x,w=i.y,C=i.z;return n[0]=(1-(v+p))*E,n[1]=(f+S)*E,n[2]=(g-M)*E,n[3]=0,n[4]=(f-S)*w,n[5]=(1-(d+p))*w,n[6]=(m+y)*w,n[7]=0,n[8]=(g+M)*C,n[9]=(m-y)*C,n[10]=(1-(d+v))*C,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){const n=this.elements;let s=un.set(n[0],n[1],n[2]).length();const o=un.set(n[4],n[5],n[6]).length(),r=un.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),e.x=n[12],e.y=n[13],e.z=n[14],ti.copy(this);const c=1/s,h=1/o,u=1/r;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=u,ti.elements[9]*=u,ti.elements[10]*=u,t.setFromRotationMatrix(ti),i.x=s,i.y=o,i.z=r,this}makePerspective(e,t,i,n,s,o,r=bi){const l=this.elements,c=2*s/(t-e),h=2*s/(i-n),u=(t+e)/(t-e),d=(i+n)/(i-n);let f,g;if(r===bi)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(r===ya)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,s,o,r=bi){const l=this.elements,c=1/(t-e),h=1/(i-n),u=1/(o-s),d=(t+e)*c,f=(i+n)*h;let g,v;if(r===bi)g=(o+s)*u,v=-2*u;else if(r===ya)g=s*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const un=new x,ti=new Xe,Gu=new x(0,0,0),Hu=new x(1,1,1),Pi=new x,Ds=new x,Vt=new x,rl=new Xe,ll=new wt;class Et{constructor(e=0,t=0,i=0,n=Et.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const n=e.elements,s=n[0],o=n[4],r=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(t){case"XYZ":this._y=Math.asin(qe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(r,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(r,f));break;case"XZY":this._z=Math.asin(-qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(r,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return rl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ll.setFromEuler(this),this.setFromQuaternion(ll,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Et.DEFAULT_ORDER="XYZ";class wr{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Wu=0;const cl=new x,dn=new wt,vi=new Xe,ks=new x,Qn=new x,Xu=new x,qu=new wt,hl=new x(1,0,0),ul=new x(0,1,0),dl=new x(0,0,1),fl={type:"added"},Yu={type:"removed"},fn={type:"childadded",child:null},Va={type:"childremoved",child:null};class dt extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=Ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=dt.DEFAULT_UP.clone();const e=new x,t=new Et,i=new wt,n=new x(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Xe},normalMatrix:{value:new Ne}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=dt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return dn.setFromAxisAngle(e,t),this.quaternion.multiply(dn),this}rotateOnWorldAxis(e,t){return dn.setFromAxisAngle(e,t),this.quaternion.premultiply(dn),this}rotateX(e){return this.rotateOnAxis(hl,e)}rotateY(e){return this.rotateOnAxis(ul,e)}rotateZ(e){return this.rotateOnAxis(dl,e)}translateOnAxis(e,t){return cl.copy(e).applyQuaternion(this.quaternion),this.position.add(cl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hl,e)}translateY(e){return this.translateOnAxis(ul,e)}translateZ(e){return this.translateOnAxis(dl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ks.copy(e):ks.set(e,t,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Qn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(Qn,ks,this.up):vi.lookAt(ks,Qn,this.up),this.quaternion.setFromRotationMatrix(vi),n&&(vi.extractRotation(n.matrixWorld),dn.setFromRotationMatrix(vi),this.quaternion.premultiply(dn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fl),fn.child=e,this.dispatchEvent(fn),fn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Yu),Va.child=e,this.dispatchEvent(Va),Va.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fl),fn.child=e,this.dispatchEvent(fn),fn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qn,e,Xu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qn,qu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(s(e.materials,this.material[l]));n.material=r}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let r=0;r<this.children.length;r++)n.children.push(this.children[r].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];n.animations.push(s(e.animations,l))}}if(t){const r=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);r.length>0&&(i.geometries=r),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function o(r){const l=[];for(const c in r){const h=r[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const n=e.children[i];this.add(n.clone())}return this}}dt.DEFAULT_UP=new x(0,1,0);dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ii=new x,xi=new x,Ga=new x,yi=new x,pn=new x,mn=new x,pl=new x,Ha=new x,Wa=new x,Xa=new x,qa=new mt,Ya=new mt,Ka=new mt;class Wt{constructor(e=new x,t=new x,i=new x){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),ii.subVectors(e,t),n.cross(ii);const s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){ii.subVectors(n,t),xi.subVectors(i,t),Ga.subVectors(e,t);const o=ii.dot(ii),r=ii.dot(xi),l=ii.dot(Ga),c=xi.dot(xi),h=xi.dot(Ga),u=o*c-r*r;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(c*l-r*h)*d,g=(o*h-r*l)*d;return s.set(1-f-g,g,f)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,i,n,s,o,r,l){return this.getBarycoord(e,t,i,n,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,yi.x),l.addScaledVector(o,yi.y),l.addScaledVector(r,yi.z),l)}static getInterpolatedAttribute(e,t,i,n,s,o){return qa.setScalar(0),Ya.setScalar(0),Ka.setScalar(0),qa.fromBufferAttribute(e,t),Ya.fromBufferAttribute(e,i),Ka.fromBufferAttribute(e,n),o.setScalar(0),o.addScaledVector(qa,s.x),o.addScaledVector(Ya,s.y),o.addScaledVector(Ka,s.z),o}static isFrontFacing(e,t,i,n){return ii.subVectors(i,t),xi.subVectors(e,t),ii.cross(xi).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),ii.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Wt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Wt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,s){return Wt.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return Wt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Wt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,n=this.b,s=this.c;let o,r;pn.subVectors(n,i),mn.subVectors(s,i),Ha.subVectors(e,i);const l=pn.dot(Ha),c=mn.dot(Ha);if(l<=0&&c<=0)return t.copy(i);Wa.subVectors(e,n);const h=pn.dot(Wa),u=mn.dot(Wa);if(h>=0&&u<=h)return t.copy(n);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(pn,o);Xa.subVectors(e,s);const f=pn.dot(Xa),g=mn.dot(Xa);if(g>=0&&f<=g)return t.copy(s);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return r=c/(c-g),t.copy(i).addScaledVector(mn,r);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return pl.subVectors(s,n),r=(u-h)/(u-h+(f-g)),t.copy(n).addScaledVector(pl,r);const p=1/(m+v+d);return o=v*p,r=d*p,t.copy(i).addScaledVector(pn,o).addScaledVector(mn,r)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Wc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},Ls={h:0,s:0,l:0};function $a(a,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?a+(e-a)*6*t:t<1/2?e:t<2/3?a+(e-a)*6*(2/3-t):a}class ge{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.toWorkingColorSpace(this,t),this}setRGB(e,t,i,n=et.workingColorSpace){return this.r=e,this.g=t,this.b=i,et.toWorkingColorSpace(this,n),this}setHSL(e,t,i,n=et.workingColorSpace){if(e=br(e,1),t=qe(t,0,1),i=qe(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=$a(o,s,e+1/3),this.g=$a(o,s,e),this.b=$a(o,s,e-1/3)}return et.toWorkingColorSpace(this,n),this}setStyle(e,t=jt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=n[1],r=n[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=n[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jt){const i=Wc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ai(e.r),this.g=Ai(e.g),this.b=Ai(e.b),this}copyLinearToSRGB(e){return this.r=Ln(e.r),this.g=Ln(e.g),this.b=Ln(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jt){return et.fromWorkingColorSpace(Dt.copy(this),e),Math.round(qe(Dt.r*255,0,255))*65536+Math.round(qe(Dt.g*255,0,255))*256+Math.round(qe(Dt.b*255,0,255))}getHexString(e=jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.fromWorkingColorSpace(Dt.copy(this),t);const i=Dt.r,n=Dt.g,s=Dt.b,o=Math.max(i,n,s),r=Math.min(i,n,s);let l,c;const h=(r+o)/2;if(r===o)l=0,c=0;else{const u=o-r;switch(c=h<=.5?u/(o+r):u/(2-o-r),o){case i:l=(n-s)/u+(n<s?6:0);break;case n:l=(s-i)/u+2;break;case s:l=(i-n)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=et.workingColorSpace){return et.fromWorkingColorSpace(Dt.copy(this),t),e.r=Dt.r,e.g=Dt.g,e.b=Dt.b,e}getStyle(e=jt){et.fromWorkingColorSpace(Dt.copy(this),e);const t=Dt.r,i=Dt.g,n=Dt.b;return e!==jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(Di),this.setHSL(Di.h+e,Di.s+t,Di.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Di),e.getHSL(Ls);const i=fs(Di.h,Ls.h,t),n=fs(Di.s,Ls.s,t),s=fs(Di.l,Ls.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Dt=new ge;ge.NAMES=Wc;let Ku=0;class Ni extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=Ti(),this.name="",this.type="Material",this.blending=wi,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xo,this.blendDst=yo,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=Fn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=el,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=on,this.stencilZFail=on,this.stencilZPass=on,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==wi&&(i.blending=this.blending),this.side!==hi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==xo&&(i.blendSrc=this.blendSrc),this.blendDst!==yo&&(i.blendDst=this.blendDst),this.blendEquation!==$i&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Fn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==el&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==on&&(i.stencilFail=this.stencilFail),this.stencilZFail!==on&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==on&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){const o=[];for(const r in s){const l=s[r];delete l.metadata,o.push(l)}return o}if(t){const s=n(e.textures),o=n(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ze extends Ni{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Et,this.combine=Cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Mt=new x,Is=new fe;class Ct{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ir,this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Is.fromBufferAttribute(this,t),Is.applyMatrix3(e),this.setXY(t,Is.x,Is.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=si(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=at(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=si(t,this.array)),t}setX(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=si(t,this.array)),t}setY(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=si(t,this.array)),t}setZ(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=si(t,this.array)),t}setW(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),i=at(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),i=at(i,this.array),n=at(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),i=at(i,this.array),n=at(n,this.array),s=at(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ir&&(e.usage=this.usage),e}}class Xc extends Ct{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class qc extends Ct{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class rt extends Ct{constructor(e,t,i){super(new Float32Array(e),t,i)}}let $u=0;const $t=new Xe,ja=new dt,gn=new x,Gt=new di,es=new di,bt=new x;class ht extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=Ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vc(e)?qc:Xc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ne().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return $t.makeRotationFromQuaternion(e),this.applyMatrix4($t),this}rotateX(e){return $t.makeRotationX(e),this.applyMatrix4($t),this}rotateY(e){return $t.makeRotationY(e),this.applyMatrix4($t),this}rotateZ(e){return $t.makeRotationZ(e),this.applyMatrix4($t),this}translate(e,t,i){return $t.makeTranslation(e,t,i),this.applyMatrix4($t),this}scale(e,t,i){return $t.makeScale(e,t,i),this.applyMatrix4($t),this}lookAt(e){return ja.lookAt(e),ja.updateMatrix(),this.applyMatrix4(ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gn).negate(),this.translate(gn.x,gn.y,gn.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let n=0,s=e.length;n<s;n++){const o=e[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rt(i,3))}else{const i=Math.min(e.length,t.count);for(let n=0;n<i;n++){const s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new x(-1/0,-1/0,-1/0),new x(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){const s=t[i];Gt.setFromBufferAttribute(s),this.morphTargetsRelative?(bt.addVectors(this.boundingBox.min,Gt.min),this.boundingBox.expandByPoint(bt),bt.addVectors(this.boundingBox.max,Gt.max),this.boundingBox.expandByPoint(bt)):(this.boundingBox.expandByPoint(Gt.min),this.boundingBox.expandByPoint(Gt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new x,1/0);return}if(e){const i=this.boundingSphere.center;if(Gt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const r=t[s];es.setFromBufferAttribute(r),this.morphTargetsRelative?(bt.addVectors(Gt.min,es.min),Gt.expandByPoint(bt),bt.addVectors(Gt.max,es.max),Gt.expandByPoint(bt)):(Gt.expandByPoint(es.min),Gt.expandByPoint(es.max))}Gt.getCenter(i);let n=0;for(let s=0,o=e.count;s<o;s++)bt.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(bt));if(t)for(let s=0,o=t.length;s<o;s++){const r=t[s],l=this.morphTargetsRelative;for(let c=0,h=r.count;c<h;c++)bt.fromBufferAttribute(r,c),l&&(gn.fromBufferAttribute(e,c),bt.add(gn)),n=Math.max(n,i.distanceToSquared(bt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,n=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ct(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),r=[],l=[];for(let R=0;R<i.count;R++)r[R]=new x,l[R]=new x;const c=new x,h=new x,u=new x,d=new fe,f=new fe,g=new fe,v=new x,m=new x;function p(R,b,_){c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,_),d.fromBufferAttribute(s,R),f.fromBufferAttribute(s,b),g.fromBufferAttribute(s,_),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const D=1/(f.x*g.y-g.x*f.y);isFinite(D)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(D),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(D),r[R].add(v),r[b].add(v),r[_].add(v),l[R].add(m),l[b].add(m),l[_].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,b=y.length;R<b;++R){const _=y[R],D=_.start,F=_.count;for(let I=D,O=D+F;I<O;I+=3)p(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const M=new x,S=new x,E=new x,w=new x;function C(R){E.fromBufferAttribute(n,R),w.copy(E);const b=r[R];M.copy(b),M.sub(E.multiplyScalar(E.dot(b))).normalize(),S.crossVectors(w,b);const D=S.dot(l[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,D)}for(let R=0,b=y.length;R<b;++R){const _=y[R],D=_.start,F=_.count;for(let I=D,O=D+F;I<O;I+=3)C(e.getX(I+0)),C(e.getX(I+1)),C(e.getX(I+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const n=new x,s=new x,o=new x,r=new x,l=new x,c=new x,h=new x,u=new x;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);n.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,s),u.subVectors(n,s),h.cross(u),r.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),r.add(h),l.add(h),c.add(h),i.setXYZ(g,r.x,r.y,r.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)n.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,s),u.subVectors(n,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)bt.fromBufferAttribute(e,t),bt.normalize(),e.setXYZ(t,bt.x,bt.y,bt.z)}toNonIndexed(){function e(r,l){const c=r.array,h=r.itemSize,u=r.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){r.isInterleavedBufferAttribute?f=l[v]*r.data.stride+r.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Ct(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ht,i=this.index.array,n=this.attributes;for(const r in n){const l=n[r],c=e(l,i);t.setAttribute(r,c)}const s=this.morphAttributes;for(const r in s){const l=[],c=s[r];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[r]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let r=0,l=o.length;r<l;r++){const c=o[r];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const n={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(n[l]=h,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const r=this.boundingSphere;return r!==null&&(e.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const n=e.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const r=e.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ml=new Xe,Hi=new Aa,Bs=new sn,gl=new x,Fs=new x,Us=new x,Ns=new x,Za=new x,Os=new x,vl=new x,zs=new x;class ae extends dt{constructor(e=new ht,t=new Ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){const r=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}getVertexPosition(e,t){const i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(n,e);const r=this.morphTargetInfluences;if(s&&r){Os.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=r[l],u=s[l];h!==0&&(Za.fromBufferAttribute(u,e),o?Os.addScaledVector(Za,h):Os.addScaledVector(Za.sub(t),h))}t.add(Os)}return t}raycast(e,t){const i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Bs.copy(i.boundingSphere),Bs.applyMatrix4(s),Hi.copy(e.ray).recast(e.near),!(Bs.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(Bs,gl)===null||Hi.origin.distanceToSquared(gl)>(e.far-e.near)**2))&&(ml.copy(s).invert(),Hi.copy(e.ray).applyMatrix4(ml),!(i.boundingBox!==null&&Hi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Hi)))}_computeIntersections(e,t,i){let n;const s=this.geometry,o=this.material,r=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(r!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(r.count,Math.min(m.start+m.count,f.start+f.count));for(let S=y,E=M;S<E;S+=3){const w=r.getX(S),C=r.getX(S+1),R=r.getX(S+2);n=Vs(this,p,e,i,c,h,u,w,C,R),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{const g=Math.max(0,f.start),v=Math.min(r.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const y=r.getX(m),M=r.getX(m+1),S=r.getX(m+2);n=Vs(this,o,e,i,c,h,u,y,M,S),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=y,E=M;S<E;S+=3){const w=S,C=S+1,R=S+2;n=Vs(this,p,e,i,c,h,u,w,C,R),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const y=m,M=m+1,S=m+2;n=Vs(this,o,e,i,c,h,u,y,M,S),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}}}function ju(a,e,t,i,n,s,o,r){let l;if(e.side===Ut?l=i.intersectTriangle(o,s,n,!0,r):l=i.intersectTriangle(n,s,o,e.side===hi,r),l===null)return null;zs.copy(r),zs.applyMatrix4(a.matrixWorld);const c=t.ray.origin.distanceTo(zs);return c<t.near||c>t.far?null:{distance:c,point:zs.clone(),object:a}}function Vs(a,e,t,i,n,s,o,r,l,c){a.getVertexPosition(r,Fs),a.getVertexPosition(l,Us),a.getVertexPosition(c,Ns);const h=ju(a,e,t,i,Fs,Us,Ns,vl);if(h){const u=new x;Wt.getBarycoord(vl,Fs,Us,Ns,u),n&&(h.uv=Wt.getInterpolatedAttribute(n,r,l,c,u,new fe)),s&&(h.uv1=Wt.getInterpolatedAttribute(s,r,l,c,u,new fe)),o&&(h.normal=Wt.getInterpolatedAttribute(o,r,l,c,u,new x),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:r,b:l,c,normal:new x,materialIndex:0};Wt.getNormal(Fs,Us,Ns,d.normal),h.face=d,h.barycoord=u}return h}class Tt extends ht{constructor(e=1,t=1,i=1,n=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:o};const r=this;n=Math.floor(n),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,n,o,2),g("x","z","y",1,-1,e,i,-t,n,o,3),g("x","y","z",1,-1,e,t,i,n,s,4),g("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(u,2));function g(v,m,p,y,M,S,E,w,C,R,b){const _=S/C,D=E/R,F=S/2,I=E/2,O=w/2,q=C+1,V=R+1;let $=0,W=0;const ce=new x;for(let pe=0;pe<V;pe++){const ye=pe*D-I;for(let Ie=0;Ie<q;Ie++){const ze=Ie*_-F;ce[v]=ze*y,ce[m]=ye*M,ce[p]=O,c.push(ce.x,ce.y,ce.z),ce[v]=0,ce[m]=0,ce[p]=w>0?1:-1,h.push(ce.x,ce.y,ce.z),u.push(Ie/C),u.push(1-pe/R),$+=1}}for(let pe=0;pe<R;pe++)for(let ye=0;ye<C;ye++){const Ie=d+ye+q*pe,ze=d+ye+q*(pe+1),Z=d+(ye+1)+q*(pe+1),se=d+(ye+1)+q*pe;l.push(Ie,ze,se),l.push(ze,Z,se),W+=6}r.addGroup(f,W,b),f+=W,d+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Gn(a){const e={};for(const t in a){e[t]={};for(const i in a[t]){const n=a[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function Bt(a){const e={};for(let t=0;t<a.length;t++){const i=Gn(a[t]);for(const n in i)e[n]=i[n]}return e}function Zu(a){const e=[];for(let t=0;t<a.length;t++)e.push(a[t].clone());return e}function Yc(a){const e=a.getRenderTarget();return e===null?a.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}const Ju={clone:Gn,merge:Bt};var Qu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ed=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class We extends Ni{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qu,this.fragmentShader=ed,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gn(e.uniforms),this.uniformsGroups=Zu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const n in this.uniforms){const o=this.uniforms[n].value;o&&o.isTexture?t.uniforms[n]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[n]={type:"m4",value:o.toArray()}:t.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Kc extends dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=bi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ki=new x,xl=new fe,yl=new fe;class Zt extends Kc{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ms*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(kn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ms*2*Math.atan(Math.tan(kn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ki.x,ki.y).multiplyScalar(-e/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ki.x,ki.y).multiplyScalar(-e/ki.z)}getViewSize(e,t){return this.getViewBounds(e,xl,yl),t.subVectors(yl,xl)}setViewOffset(e,t,i,n,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(kn*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*n/l,t-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}const r=this.filmOffset;r!==0&&(s+=e*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const vn=-90,xn=1;class td extends dt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Zt(vn,xn,e,t);n.layers=this.layers,this.add(n);const s=new Zt(vn,xn,e,t);s.layers=this.layers,this.add(s);const o=new Zt(vn,xn,e,t);o.layers=this.layers,this.add(o);const r=new Zt(vn,xn,e,t);r.layers=this.layers,this.add(r);const l=new Zt(vn,xn,e,t);l.layers=this.layers,this.add(l);const c=new Zt(vn,xn,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,n,s,o,r,l]=t;for(const c of t)this.remove(c);if(e===bi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ya)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,r,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,s),e.setRenderTarget(i,1,n),e.render(t,o),e.setRenderTarget(i,2,n),e.render(t,r),e.setRenderTarget(i,3,n),e.render(t,l),e.setRenderTarget(i,4,n),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,n),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class $c extends kt{constructor(e,t,i,n,s,o,r,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Un,super(e,t,i,n,s,o,r,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class id extends ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new $c(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ot}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Tt(5,5,5),s=new We({name:"CubemapFromEquirect",uniforms:Gn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ut,blending:Fi});s.uniforms.tEquirect.value=t;const o=new ae(n,s),r=t.minFilter;return t.minFilter===Qi&&(t.minFilter=Ot),new td(1,10,this).update(e,o),t.minFilter=r,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,n){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,n);e.setRenderTarget(s)}}class Tr{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ge(e),this.density=t}clone(){return new Tr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class jc extends dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Et,this.environmentIntensity=1,this.environmentRotation=new Et,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class nd{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ir,this.updateRanges=[],this.version=0,this.uuid=Ti()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,s=this.stride;n<s;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ti()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ti()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const It=new x;class Sa{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=si(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=at(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=si(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=si(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=si(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=si(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),i=at(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),i=at(i,this.array),n=at(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),i=at(i,this.array),n=at(n,this.array),s=at(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return new Ct(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Sa(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ar extends Ni{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let yn;const ts=new x,Mn=new x,Sn=new x,_n=new fe,is=new fe,Zc=new Xe,Gs=new x,ns=new x,Hs=new x,Ml=new fe,Ja=new fe,Sl=new fe;class Jc extends dt{constructor(e=new Ar){if(super(),this.isSprite=!0,this.type="Sprite",yn===void 0){yn=new ht;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new nd(t,5);yn.setIndex([0,1,2,0,2,3]),yn.setAttribute("position",new Sa(i,3,0,!1)),yn.setAttribute("uv",new Sa(i,2,3,!1))}this.geometry=yn,this.material=e,this.center=new fe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Mn.setFromMatrixScale(this.matrixWorld),Zc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Sn.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Mn.multiplyScalar(-Sn.z);const i=this.material.rotation;let n,s;i!==0&&(s=Math.cos(i),n=Math.sin(i));const o=this.center;Ws(Gs.set(-.5,-.5,0),Sn,o,Mn,n,s),Ws(ns.set(.5,-.5,0),Sn,o,Mn,n,s),Ws(Hs.set(.5,.5,0),Sn,o,Mn,n,s),Ml.set(0,0),Ja.set(1,0),Sl.set(1,1);let r=e.ray.intersectTriangle(Gs,ns,Hs,!1,ts);if(r===null&&(Ws(ns.set(-.5,.5,0),Sn,o,Mn,n,s),Ja.set(0,1),r=e.ray.intersectTriangle(Gs,Hs,ns,!1,ts),r===null))return;const l=e.ray.origin.distanceTo(ts);l<e.near||l>e.far||t.push({distance:l,point:ts.clone(),uv:Wt.getInterpolation(ts,Gs,ns,Hs,Ml,Ja,Sl,new fe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Ws(a,e,t,i,n,s){_n.subVectors(a,t).addScalar(.5).multiply(i),n!==void 0?(is.x=s*_n.x-n*_n.y,is.y=n*_n.x+s*_n.y):is.copy(_n),a.copy(e),a.x+=is.x,a.y+=is.y,a.applyMatrix4(Zc)}class sd extends kt{constructor(e=null,t=1,i=1,n,s,o,r,l,c=qt,h=qt,u,d){super(null,o,r,l,c,h,n,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _l extends Ct{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const bn=new Xe,bl=new Xe,Xs=[],wl=new di,ad=new Xe,ss=new ae,as=new sn;class In extends ae{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _l(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,ad)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new di),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,bn),wl.copy(e.boundingBox).applyMatrix4(bn),this.boundingBox.union(wl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new sn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,bn),as.copy(e.boundingSphere).applyMatrix4(bn),this.boundingSphere.union(as)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let r=0;r<i.length;r++)i[r]=n[o+r]}raycast(e,t){const i=this.matrixWorld,n=this.count;if(ss.geometry=this.geometry,ss.material=this.material,ss.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),as.copy(this.boundingSphere),as.applyMatrix4(i),e.ray.intersectsSphere(as)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,bn),bl.multiplyMatrices(i,bn),ss.matrixWorld=bl,ss.raycast(e,Xs);for(let o=0,r=Xs.length;o<r;o++){const l=Xs[o];l.instanceId=s,l.object=this,t.push(l)}Xs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new _l(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new sd(new Float32Array(n*this.count),n,this.count,yr,li));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const r=this.geometry.morphTargetsRelative?1:1-o,l=n*e;s[l]=r,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const Qa=new x,od=new x,rd=new Ne;class Yi{constructor(e=new x(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const n=Qa.subVectors(i,t).cross(od.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Qa),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||rd.getNormalMatrix(e),n=this.coplanarPoint(Qa).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Wi=new sn,qs=new x;class Er{constructor(e=new Yi,t=new Yi,i=new Yi,n=new Yi,s=new Yi,o=new Yi){this.planes=[e,t,i,n,s,o]}set(e,t,i,n,s,o){const r=this.planes;return r[0].copy(e),r[1].copy(t),r[2].copy(i),r[3].copy(n),r[4].copy(s),r[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=bi){const i=this.planes,n=e.elements,s=n[0],o=n[1],r=n[2],l=n[3],c=n[4],h=n[5],u=n[6],d=n[7],f=n[8],g=n[9],v=n[10],m=n[11],p=n[12],y=n[13],M=n[14],S=n[15];if(i[0].setComponents(l-s,d-c,m-f,S-p).normalize(),i[1].setComponents(l+s,d+c,m+f,S+p).normalize(),i[2].setComponents(l+o,d+h,m+g,S+y).normalize(),i[3].setComponents(l-o,d-h,m-g,S-y).normalize(),i[4].setComponents(l-r,d-u,m-v,S-M).normalize(),t===bi)i[5].setComponents(l+r,d+u,m+v,S+M).normalize();else if(t===ya)i[5].setComponents(r,u,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(e){return Wi.center.set(0,0,0),Wi.radius=.7071067811865476,Wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(e){const t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const n=t[i];if(qs.x=n.normal.x>0?e.max.x:e.min.x,qs.y=n.normal.y>0?e.max.y:e.min.y,qs.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(qs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ji extends Ni{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const _a=new x,ba=new x,Tl=new Xe,os=new Aa,Ys=new sn,eo=new x,Al=new x;class Rn extends dt{constructor(e=new ht,t=new ji){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let n=1,s=t.count;n<s;n++)_a.fromBufferAttribute(t,n-1),ba.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=_a.distanceTo(ba);e.setAttribute("lineDistance",new rt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,n=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ys.copy(i.boundingSphere),Ys.applyMatrix4(n),Ys.radius+=s,e.ray.intersectsSphere(Ys)===!1)return;Tl.copy(n).invert(),os.copy(e.ray).applyMatrix4(Tl);const r=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=c){const p=h.getX(v),y=h.getX(v+1),M=Ks(this,e,os,l,p,y);M&&t.push(M)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(f),p=Ks(this,e,os,l,v,m);p&&t.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=c){const p=Ks(this,e,os,l,v,v+1);p&&t.push(p)}if(this.isLineLoop){const v=Ks(this,e,os,l,g-1,f);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){const r=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function Ks(a,e,t,i,n,s){const o=a.geometry.attributes.position;if(_a.fromBufferAttribute(o,n),ba.fromBufferAttribute(o,s),t.distanceSqToSegment(_a,ba,eo,Al)>i)return;eo.applyMatrix4(a.matrixWorld);const l=e.ray.origin.distanceTo(eo);if(!(l<e.near||l>e.far))return{distance:l,point:Al.clone().applyMatrix4(a.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:a}}const El=new x,Cl=new x;class ld extends Rn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let n=0,s=t.count;n<s;n+=2)El.fromBufferAttribute(t,n),Cl.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+El.distanceTo(Cl);e.setAttribute("lineDistance",new rt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class cd extends Ni{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Rl=new Xe,nr=new Aa,$s=new sn,js=new x;class hd extends dt{constructor(e=new ht,t=new cd){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,n=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$s.copy(i.boundingSphere),$s.applyMatrix4(n),$s.radius+=s,e.ray.intersectsSphere($s)===!1)return;Rl.copy(n).invert(),nr.copy(e.ray).applyMatrix4(Rl);const r=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,v=f;g<v;g++){const m=c.getX(g);js.fromBufferAttribute(u,m),Pl(js,m,l,n,e,t,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,v=f;g<v;g++)js.fromBufferAttribute(u,g),Pl(js,g,l,n,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){const r=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function Pl(a,e,t,i,n,s,o){const r=nr.distanceSqToPoint(a);if(r<t){const l=new x;nr.closestPointToPoint(a,l),l.applyMatrix4(i);const c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(r),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class gt extends dt{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Cr extends kt{constructor(e,t,i,n,s,o,r,l,c){super(e,t,i,n,s,o,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Qc extends kt{constructor(e,t,i,n,s,o,r,l,c,h=Dn){if(h!==Dn&&h!==zn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Dn&&(i=nn),i===void 0&&h===zn&&(i=On),super(null,n,s,o,r,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=r!==void 0?r:qt,this.minFilter=l!==void 0?l:qt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class fi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,n=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(n),t.push(s),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const i=this.getLengths();let n=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let r=0,l=s-1,c;for(;r<=l;)if(n=Math.floor(r+(l-r)/2),c=i[n]-o,c<0)r=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===o)return n/(s-1);const h=i[n],d=i[n+1]-h,f=(o-h)/d;return(n+f)/(s-1)}getTangent(e,t){let n=e-1e-4,s=e+1e-4;n<0&&(n=0),s>1&&(s=1);const o=this.getPoint(n),r=this.getPoint(s),l=t||(o.isVector2?new fe:new x);return l.copy(r).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){const i=new x,n=[],s=[],o=[],r=new x,l=new Xe;for(let f=0;f<=e;f++){const g=f/e;n[f]=this.getTangentAt(g,new x)}s[0]=new x,o[0]=new x;let c=Number.MAX_VALUE;const h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),r.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],r),o[0].crossVectors(n[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),r.crossVectors(n[f-1],n[f]),r.length()>Number.EPSILON){r.normalize();const g=Math.acos(qe(n[f-1].dot(n[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(r,g))}o[f].crossVectors(n[f],s[f])}if(t===!0){let f=Math.acos(qe(s[0].dot(s[e]),-1,1));f/=e,n[0].dot(r.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(n[g],f*g)),o[g].crossVectors(n[g],s[g])}return{tangents:n,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Rr extends fi{constructor(e=0,t=0,i=1,n=1,s=0,o=Math.PI*2,r=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=r,this.aRotation=l}getPoint(e,t=new fe){const i=t,n=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(o?s=0:s=n),this.aClockwise===!0&&!o&&(s===n?s=-n:s=s-n);const r=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(r),c=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class ud extends Rr{constructor(e,t,i,n,s,o){super(e,t,i,i,n,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Pr(){let a=0,e=0,t=0,i=0;function n(s,o,r,l){a=s,e=r,t=-3*s+3*o-2*r-l,i=2*s-2*o+r+l}return{initCatmullRom:function(s,o,r,l,c){n(o,r,c*(r-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,r,l,c,h,u){let d=(o-s)/c-(r-s)/(c+h)+(r-o)/h,f=(r-o)/h-(l-o)/(h+u)+(l-r)/u;d*=h,f*=h,n(o,r,d,f)},calc:function(s){const o=s*s,r=o*s;return a+e*s+t*o+i*r}}}const Zs=new x,to=new Pr,io=new Pr,no=new Pr;class dd extends fi{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new x){const i=t,n=this.points,s=n.length,o=(s-(this.closed?0:1))*e;let r=Math.floor(o),l=o-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/s)+1)*s:l===0&&r===s-1&&(r=s-2,l=1);let c,h;this.closed||r>0?c=n[(r-1)%s]:(Zs.subVectors(n[0],n[1]).add(n[0]),c=Zs);const u=n[r%s],d=n[(r+1)%s];if(this.closed||r+2<s?h=n[(r+2)%s]:(Zs.subVectors(n[s-1],n[s-2]).add(n[s-1]),h=Zs),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),to.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,m),io.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,m),no.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(to.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),io.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),no.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(to.calc(l),io.calc(l),no.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const n=e.points[t];this.points.push(new x().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Dl(a,e,t,i,n){const s=(i-e)*.5,o=(n-t)*.5,r=a*a,l=a*r;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*r+s*a+t}function fd(a,e){const t=1-a;return t*t*e}function pd(a,e){return 2*(1-a)*a*e}function md(a,e){return a*a*e}function ps(a,e,t,i){return fd(a,e)+pd(a,t)+md(a,i)}function gd(a,e){const t=1-a;return t*t*t*e}function vd(a,e){const t=1-a;return 3*t*t*a*e}function xd(a,e){return 3*(1-a)*a*a*e}function yd(a,e){return a*a*a*e}function ms(a,e,t,i,n){return gd(a,e)+vd(a,t)+xd(a,i)+yd(a,n)}class eh extends fi{constructor(e=new fe,t=new fe,i=new fe,n=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new fe){const i=t,n=this.v0,s=this.v1,o=this.v2,r=this.v3;return i.set(ms(e,n.x,s.x,o.x,r.x),ms(e,n.y,s.y,o.y,r.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Md extends fi{constructor(e=new x,t=new x,i=new x,n=new x){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new x){const i=t,n=this.v0,s=this.v1,o=this.v2,r=this.v3;return i.set(ms(e,n.x,s.x,o.x,r.x),ms(e,n.y,s.y,o.y,r.y),ms(e,n.z,s.z,o.z,r.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class th extends fi{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Sd extends fi{constructor(e=new x,t=new x){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new x){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new x){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ih extends fi{constructor(e=new fe,t=new fe,i=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new fe){const i=t,n=this.v0,s=this.v1,o=this.v2;return i.set(ps(e,n.x,s.x,o.x),ps(e,n.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class _d extends fi{constructor(e=new x,t=new x,i=new x){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new x){const i=t,n=this.v0,s=this.v1,o=this.v2;return i.set(ps(e,n.x,s.x,o.x),ps(e,n.y,s.y,o.y),ps(e,n.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class nh extends fi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){const i=t,n=this.points,s=(n.length-1)*e,o=Math.floor(s),r=s-o,l=n[o===0?o:o-1],c=n[o],h=n[o>n.length-2?n.length-1:o+1],u=n[o>n.length-3?n.length-1:o+2];return i.set(Dl(r,l.x,c.x,h.x,u.x),Dl(r,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const n=e.points[t];this.points.push(n.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const n=e.points[t];this.points.push(new fe().fromArray(n))}return this}}var kl=Object.freeze({__proto__:null,ArcCurve:ud,CatmullRomCurve3:dd,CubicBezierCurve:eh,CubicBezierCurve3:Md,EllipseCurve:Rr,LineCurve:th,LineCurve3:Sd,QuadraticBezierCurve:ih,QuadraticBezierCurve3:_d,SplineCurve:nh});class bd extends fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new kl[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),n=this.getCurveLengths();let s=0;for(;s<n.length;){if(n[s]>=i){const o=n[s]-i,r=this.curves[s],l=r.getLength(),c=l===0?0:1-o/l;return r.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let n=0,s=this.curves;n<s.length;n++){const o=s[n],r=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(r);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const n=e.curves[t];this.curves.push(new kl[n.type]().fromJSON(n))}return this}}class wd extends bd{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new th(this.currentPoint.clone(),new fe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){const s=new ih(this.currentPoint.clone(),new fe(e,t),new fe(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,s,o){const r=new eh(this.currentPoint.clone(),new fe(e,t),new fe(i,n),new fe(s,o));return this.curves.push(r),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new nh(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,s,o){const r=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+r,t+l,i,n,s,o),this}absarc(e,t,i,n,s,o){return this.absellipse(e,t,i,i,n,s,o),this}ellipse(e,t,i,n,s,o,r,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,n,s,o,r,l),this}absellipse(e,t,i,n,s,o,r,l){const c=new Rr(e,t,i,n,s,o,r,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ea extends ht{constructor(e=[new fe(0,-.5),new fe(.5,0),new fe(0,.5)],t=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=qe(n,0,Math.PI*2);const s=[],o=[],r=[],l=[],c=[],h=1/t,u=new x,d=new fe,f=new x,g=new x,v=new x;let m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let y=0;y<=t;y++){const M=i+y*h*n,S=Math.sin(M),E=Math.cos(M);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*S,u.y=e[w].y,u.z=e[w].x*E,o.push(u.x,u.y,u.z),d.x=y/t,d.y=w/(e.length-1),r.push(d.x,d.y);const C=l[3*w+0]*S,R=l[3*w+1],b=l[3*w+0]*E;c.push(C,R,b)}}for(let y=0;y<t;y++)for(let M=0;M<e.length-1;M++){const S=M+y*e.length,E=S,w=S+e.length,C=S+e.length+1,R=S+1;s.push(E,w,R),s.push(C,R,w)}this.setIndex(s),this.setAttribute("position",new rt(o,3)),this.setAttribute("uv",new rt(r,2)),this.setAttribute("normal",new rt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ea(e.points,e.segments,e.phiStart,e.phiLength)}}class Dr extends Ea{constructor(e=1,t=1,i=4,n=8){const s=new wd;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:n}}static fromJSON(e){return new Dr(e.radius,e.length,e.capSegments,e.radialSegments)}}class Hn extends ht{constructor(e=1,t=1,i=1,n=32,s=1,o=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:l};const c=this;n=Math.floor(n),s=Math.floor(s);const h=[],u=[],d=[],f=[];let g=0;const v=[],m=i/2;let p=0;y(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(f,2));function y(){const S=new x,E=new x;let w=0;const C=(t-e)/i;for(let R=0;R<=s;R++){const b=[],_=R/s,D=_*(t-e)+e;for(let F=0;F<=n;F++){const I=F/n,O=I*l+r,q=Math.sin(O),V=Math.cos(O);E.x=D*q,E.y=-_*i+m,E.z=D*V,u.push(E.x,E.y,E.z),S.set(q,C,V).normalize(),d.push(S.x,S.y,S.z),f.push(I,1-_),b.push(g++)}v.push(b)}for(let R=0;R<n;R++)for(let b=0;b<s;b++){const _=v[b][R],D=v[b+1][R],F=v[b+1][R+1],I=v[b][R+1];(e>0||b!==0)&&(h.push(_,D,I),w+=3),(t>0||b!==s-1)&&(h.push(D,F,I),w+=3)}c.addGroup(p,w,0),p+=w}function M(S){const E=g,w=new fe,C=new x;let R=0;const b=S===!0?e:t,_=S===!0?1:-1;for(let F=1;F<=n;F++)u.push(0,m*_,0),d.push(0,_,0),f.push(.5,.5),g++;const D=g;for(let F=0;F<=n;F++){const O=F/n*l+r,q=Math.cos(O),V=Math.sin(O);C.x=b*V,C.y=m*_,C.z=b*q,u.push(C.x,C.y,C.z),d.push(0,_,0),w.x=q*.5+.5,w.y=V*.5*_+.5,f.push(w.x,w.y),g++}for(let F=0;F<n;F++){const I=E+F,O=D+F;S===!0?h.push(O,O+1,I):h.push(O+1,O,I),R+=3}c.addGroup(p,R,S===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class en extends Hn{constructor(e=1,t=1,i=32,n=1,s=!1,o=0,r=Math.PI*2){super(0,e,t,i,n,s,o,r),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:r}}static fromJSON(e){return new en(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ca extends ht{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};const s=[],o=[];r(n),c(i),h(),this.setAttribute("position",new rt(s,3)),this.setAttribute("normal",new rt(s.slice(),3)),this.setAttribute("uv",new rt(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function r(y){const M=new x,S=new x,E=new x;for(let w=0;w<t.length;w+=3)f(t[w+0],M),f(t[w+1],S),f(t[w+2],E),l(M,S,E,y)}function l(y,M,S,E){const w=E+1,C=[];for(let R=0;R<=w;R++){C[R]=[];const b=y.clone().lerp(S,R/w),_=M.clone().lerp(S,R/w),D=w-R;for(let F=0;F<=D;F++)F===0&&R===w?C[R][F]=b:C[R][F]=b.clone().lerp(_,F/D)}for(let R=0;R<w;R++)for(let b=0;b<2*(w-R)-1;b++){const _=Math.floor(b/2);b%2===0?(d(C[R][_+1]),d(C[R+1][_]),d(C[R][_])):(d(C[R][_+1]),d(C[R+1][_+1]),d(C[R+1][_]))}}function c(y){const M=new x;for(let S=0;S<s.length;S+=3)M.x=s[S+0],M.y=s[S+1],M.z=s[S+2],M.normalize().multiplyScalar(y),s[S+0]=M.x,s[S+1]=M.y,s[S+2]=M.z}function h(){const y=new x;for(let M=0;M<s.length;M+=3){y.x=s[M+0],y.y=s[M+1],y.z=s[M+2];const S=m(y)/2/Math.PI+.5,E=p(y)/Math.PI+.5;o.push(S,1-E)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){const M=o[y+0],S=o[y+2],E=o[y+4],w=Math.max(M,S,E),C=Math.min(M,S,E);w>.9&&C<.1&&(M<.2&&(o[y+0]+=1),S<.2&&(o[y+2]+=1),E<.2&&(o[y+4]+=1))}}function d(y){s.push(y.x,y.y,y.z)}function f(y,M){const S=y*3;M.x=e[S+0],M.y=e[S+1],M.z=e[S+2]}function g(){const y=new x,M=new x,S=new x,E=new x,w=new fe,C=new fe,R=new fe;for(let b=0,_=0;b<s.length;b+=9,_+=6){y.set(s[b+0],s[b+1],s[b+2]),M.set(s[b+3],s[b+4],s[b+5]),S.set(s[b+6],s[b+7],s[b+8]),w.set(o[_+0],o[_+1]),C.set(o[_+2],o[_+3]),R.set(o[_+4],o[_+5]),E.copy(y).add(M).add(S).divideScalar(3);const D=m(E);v(w,_+0,y,D),v(C,_+2,M,D),v(R,_+4,S,D)}}function v(y,M,S,E){E<0&&y.x===1&&(o[M]=y.x-1),S.x===0&&S.z===0&&(o[M]=E/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ca(e.vertices,e.indices,e.radius,e.details)}}const Js=new x,Qs=new x,so=new x,ea=new Wt;class Td extends ht{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const n=Math.pow(10,4),s=Math.cos(kn*t),o=e.getIndex(),r=e.getAttribute("position"),l=o?o.count:r.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);const{a:v,b:m,c:p}=ea;if(v.fromBufferAttribute(r,c[0]),m.fromBufferAttribute(r,c[1]),p.fromBufferAttribute(r,c[2]),ea.getNormal(so),u[0]=`${Math.round(v.x*n)},${Math.round(v.y*n)},${Math.round(v.z*n)}`,u[1]=`${Math.round(m.x*n)},${Math.round(m.y*n)},${Math.round(m.z*n)}`,u[2]=`${Math.round(p.x*n)},${Math.round(p.y*n)},${Math.round(p.z*n)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let y=0;y<3;y++){const M=(y+1)%3,S=u[y],E=u[M],w=ea[h[y]],C=ea[h[M]],R=`${S}_${E}`,b=`${E}_${S}`;b in d&&d[b]?(so.dot(d[b].normal)<=s&&(f.push(w.x,w.y,w.z),f.push(C.x,C.y,C.z)),d[b]=null):R in d||(d[R]={index0:c[y],index1:c[M],normal:so.clone()})}}for(const g in d)if(d[g]){const{index0:v,index1:m}=d[g];Js.fromBufferAttribute(r,v),Qs.fromBufferAttribute(r,m),f.push(Js.x,Js.y,Js.z),f.push(Qs.x,Qs.y,Qs.z)}this.setAttribute("position",new rt(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Ss extends Ca{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ss(e.radius,e.detail)}}class Wn extends Ca{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Wn(e.radius,e.detail)}}class vt extends ht{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};const s=e/2,o=t/2,r=Math.floor(i),l=Math.floor(n),c=r+1,h=l+1,u=e/r,d=t/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const y=p*d-o;for(let M=0;M<c;M++){const S=M*u-s;g.push(S,-y,0),v.push(0,0,1),m.push(M/r),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<r;y++){const M=y+c*p,S=y+c*(p+1),E=y+1+c*(p+1),w=y+1+c*p;f.push(M,S,w),f.push(S,E,w)}this.setIndex(f),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(v,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vt(e.width,e.height,e.widthSegments,e.heightSegments)}}class Xn extends ht{constructor(e=.5,t=1,i=32,n=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);const r=[],l=[],c=[],h=[];let u=e;const d=(t-e)/n,f=new x,g=new fe;for(let v=0;v<=n;v++){for(let m=0;m<=i;m++){const p=s+m/i*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<n;v++){const m=v*(i+1);for(let p=0;p<i;p++){const y=p+m,M=y,S=y+i+1,E=y+i+2,w=y+1;r.push(M,S,w),r.push(S,E,w)}}this.setIndex(r),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xn(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ni extends ht{constructor(e=1,t=32,i=16,n=0,s=Math.PI*2,o=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:s,thetaStart:o,thetaLength:r},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+r,Math.PI);let c=0;const h=[],u=new x,d=new x,f=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){const y=[],M=p/i;let S=0;p===0&&o===0?S=.5/t:p===i&&l===Math.PI&&(S=-.5/t);for(let E=0;E<=t;E++){const w=E/t;u.x=-e*Math.cos(n+w*s)*Math.sin(o+M*r),u.y=e*Math.cos(o+M*r),u.z=e*Math.sin(n+w*s)*Math.sin(o+M*r),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(w+S,1-M),y.push(c++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<t;y++){const M=h[p][y+1],S=h[p][y],E=h[p+1][y],w=h[p+1][y+1];(p!==0||o>0)&&f.push(M,S,w),(p!==i-1||l<Math.PI)&&f.push(S,E,w)}this.setIndex(f),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(v,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ni(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class tn extends ht{constructor(e=1,t=.4,i=12,n=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);const o=[],r=[],l=[],c=[],h=new x,u=new x,d=new x;for(let f=0;f<=i;f++)for(let g=0;g<=n;g++){const v=g/n*s,m=f/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),r.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/n),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=n;g++){const v=(n+1)*f+g-1,m=(n+1)*(f-1)+g-1,p=(n+1)*(f-1)+g,y=(n+1)*f+g;o.push(v,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new rt(r,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class ai extends Ni{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oc,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Et,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ad extends Ni{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=au,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Ed extends Ni{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class sh extends dt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Cd extends sh{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const ao=new Xe,Ll=new x,Il=new x;class Rd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Er,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Ll.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ll),Il.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Il),t.updateMatrixWorld(),ao.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ao),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ao)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class kr extends Kc{constructor(e=-1,t=1,i=1,n=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let s=i-e,o=i+e,r=n+t,l=n-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,r-=h*this.view.offsetY,l=r-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Pd extends Rd{constructor(){super(new kr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Dd extends sh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.shadow=new Pd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class kd extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}const Bl=new Xe;class Ld{constructor(e,t,i=0,n=1/0){this.ray=new Aa(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new wr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Bl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bl),this}intersectObject(e,t=!0,i=[]){return sr(e,this,i,t),i.sort(Fl),i}intersectObjects(e,t=!0,i=[]){for(let n=0,s=e.length;n<s;n++)sr(e[n],this,i,t);return i.sort(Fl),i}}function Fl(a,e){return a.distance-e.distance}function sr(a,e,t,i){let n=!0;if(a.layers.test(e.layers)&&a.raycast(e,t)===!1&&(n=!1),n===!0&&i===!0){const s=a.children;for(let o=0,r=s.length;o<r;o++)sr(s[o],e,t,!0)}}function Ul(a,e,t,i){const n=Id(i);switch(t){case Lc:return a*e;case Bc:return a*e;case Fc:return a*e*2;case yr:return a*e/n.components*n.byteLength;case Mr:return a*e/n.components*n.byteLength;case Uc:return a*e*2/n.components*n.byteLength;case Sr:return a*e*2/n.components*n.byteLength;case Ic:return a*e*3/n.components*n.byteLength;case Xt:return a*e*4/n.components*n.byteLength;case _r:return a*e*4/n.components*n.byteLength;case ha:case ua:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case da:case fa:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Do:case Lo:return Math.max(a,16)*Math.max(e,8)/4;case Po:case ko:return Math.max(a,8)*Math.max(e,8)/2;case Io:case Bo:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case Fo:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Uo:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case No:return Math.floor((a+4)/5)*Math.floor((e+3)/4)*16;case Oo:return Math.floor((a+4)/5)*Math.floor((e+4)/5)*16;case zo:return Math.floor((a+5)/6)*Math.floor((e+4)/5)*16;case Vo:return Math.floor((a+5)/6)*Math.floor((e+5)/6)*16;case Go:return Math.floor((a+7)/8)*Math.floor((e+4)/5)*16;case Ho:return Math.floor((a+7)/8)*Math.floor((e+5)/6)*16;case Wo:return Math.floor((a+7)/8)*Math.floor((e+7)/8)*16;case Xo:return Math.floor((a+9)/10)*Math.floor((e+4)/5)*16;case qo:return Math.floor((a+9)/10)*Math.floor((e+5)/6)*16;case Yo:return Math.floor((a+9)/10)*Math.floor((e+7)/8)*16;case Ko:return Math.floor((a+9)/10)*Math.floor((e+9)/10)*16;case $o:return Math.floor((a+11)/12)*Math.floor((e+9)/10)*16;case jo:return Math.floor((a+11)/12)*Math.floor((e+11)/12)*16;case pa:case Zo:case Jo:return Math.ceil(a/4)*Math.ceil(e/4)*16;case Nc:case Qo:return Math.ceil(a/4)*Math.ceil(e/4)*8;case er:case tr:return Math.ceil(a/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Id(a){switch(a){case ui:case Pc:return{byteLength:1,components:1};case ys:case Dc:case Yn:return{byteLength:2,components:1};case vr:case xr:return{byteLength:2,components:4};case nn:case gr:case li:return{byteLength:4,components:1};case kc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:pr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=pr);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ah(){let a=null,e=!1,t=null,i=null;function n(s,o){t(s,o),i=a.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=a.requestAnimationFrame(n),e=!0)},stop:function(){a.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){a=s}}}function Bd(a){const e=new WeakMap;function t(r,l){const c=r.array,h=r.usage,u=c.byteLength,d=a.createBuffer();a.bindBuffer(l,d),a.bufferData(l,c,h),r.onUploadCallback();let f;if(c instanceof Float32Array)f=a.FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?f=a.HALF_FLOAT:f=a.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=a.SHORT;else if(c instanceof Uint32Array)f=a.UNSIGNED_INT;else if(c instanceof Int32Array)f=a.INT;else if(c instanceof Int8Array)f=a.BYTE;else if(c instanceof Uint8Array)f=a.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:u}}function i(r,l,c){const h=l.array,u=l.updateRanges;if(a.bindBuffer(c,r),u.length===0)a.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];a.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(r){return r.isInterleavedBufferAttribute&&(r=r.data),e.get(r)}function s(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=e.get(r);l&&(a.deleteBuffer(l.buffer),e.delete(r))}function o(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const h=e.get(r);(!h||h.version<r.version)&&e.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=e.get(r);if(c===void 0)e.set(r,t(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,r,l),c.version=r.version}}return{get:n,remove:s,update:o}}var Fd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ud=`#ifdef USE_ALPHAHASH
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
#endif`,Nd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Od=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gd=`#ifdef USE_AOMAP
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
#endif`,Hd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wd=`#ifdef USE_BATCHING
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
#endif`,qd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kd=`float G_BlinnPhong_Implicit( ) {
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
#endif`,jd=`#ifdef USE_BUMPMAP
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
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ef=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,nf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,af=`#if defined( USE_COLOR_ALPHA )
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
#endif`,of=`#define PI 3.141592653589793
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
} // validated`,rf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,lf=`vec3 transformedNormal = objectNormal;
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
#endif`,cf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,df=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ff="gl_FragColor = linearToOutputTexel( gl_FragColor );",pf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mf=`#ifdef USE_ENVMAP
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
#endif`,gf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vf=`#ifdef USE_ENVMAP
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
#endif`,xf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yf=`#ifdef USE_ENVMAP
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
#endif`,Mf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_f=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wf=`#ifdef USE_GRADIENTMAP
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
}`,Tf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Af=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cf=`uniform bool receiveShadow;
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
#endif`,Rf=`#ifdef USE_ENVMAP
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
#endif`,Pf=`ToonMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,If=`PhysicalMaterial material;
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
#endif`,Bf=`struct PhysicalMaterial {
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
}`,Ff=`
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
#endif`,Uf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Nf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Of=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wf=`#ifdef USE_MAP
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
#endif`,qf=`#if defined( USE_POINTS_UV )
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
#endif`,Yf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$f=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jf=`#ifdef USE_MORPHTARGETS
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
#endif`,Qf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ep=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ap=`#ifdef USE_NORMALMAP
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
#endif`,op=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,up=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sp=`float getShadowMask() {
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
}`,_p=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bp=`#ifdef USE_SKINNING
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
#endif`,wp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tp=`#ifdef USE_SKINNING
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
#endif`,Ap=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ep=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pp=`#ifdef USE_TRANSMISSION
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
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Fp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Up=`uniform sampler2D t2D;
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
}`,Np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Op=`#ifdef ENVMAP_TYPE_CUBE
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
}`,zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gp=`#include <common>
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
}`,Hp=`#if DEPTH_PACKING == 3200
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
}`,Wp=`#define DISTANCE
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
}`,qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kp=`uniform float scale;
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
}`,jp=`#include <common>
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
}`,Zp=`uniform vec3 diffuse;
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
}`,Jp=`#define LAMBERT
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
}`,Qp=`#define LAMBERT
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
}`,em=`#define MATCAP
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
}`,tm=`#define MATCAP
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
}`,im=`#define NORMAL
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
}`,nm=`#define NORMAL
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
}`,sm=`#define PHONG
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
}`,am=`#define PHONG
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
}`,om=`#define STANDARD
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
}`,rm=`#define STANDARD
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
}`,lm=`#define TOON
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
}`,cm=`#define TOON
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
}`,hm=`uniform float size;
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
}`,um=`uniform vec3 diffuse;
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
}`,dm=`#include <common>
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
}`,fm=`uniform vec3 color;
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
}`,pm=`uniform float rotation;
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
}`,mm=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:Fd,alphahash_pars_fragment:Ud,alphamap_fragment:Nd,alphamap_pars_fragment:Od,alphatest_fragment:zd,alphatest_pars_fragment:Vd,aomap_fragment:Gd,aomap_pars_fragment:Hd,batching_pars_vertex:Wd,batching_vertex:Xd,begin_vertex:qd,beginnormal_vertex:Yd,bsdfs:Kd,iridescence_fragment:$d,bumpmap_pars_fragment:jd,clipping_planes_fragment:Zd,clipping_planes_pars_fragment:Jd,clipping_planes_pars_vertex:Qd,clipping_planes_vertex:ef,color_fragment:tf,color_pars_fragment:nf,color_pars_vertex:sf,color_vertex:af,common:of,cube_uv_reflection_fragment:rf,defaultnormal_vertex:lf,displacementmap_pars_vertex:cf,displacementmap_vertex:hf,emissivemap_fragment:uf,emissivemap_pars_fragment:df,colorspace_fragment:ff,colorspace_pars_fragment:pf,envmap_fragment:mf,envmap_common_pars_fragment:gf,envmap_pars_fragment:vf,envmap_pars_vertex:xf,envmap_physical_pars_fragment:Rf,envmap_vertex:yf,fog_vertex:Mf,fog_pars_vertex:Sf,fog_fragment:_f,fog_pars_fragment:bf,gradientmap_pars_fragment:wf,lightmap_pars_fragment:Tf,lights_lambert_fragment:Af,lights_lambert_pars_fragment:Ef,lights_pars_begin:Cf,lights_toon_fragment:Pf,lights_toon_pars_fragment:Df,lights_phong_fragment:kf,lights_phong_pars_fragment:Lf,lights_physical_fragment:If,lights_physical_pars_fragment:Bf,lights_fragment_begin:Ff,lights_fragment_maps:Uf,lights_fragment_end:Nf,logdepthbuf_fragment:Of,logdepthbuf_pars_fragment:zf,logdepthbuf_pars_vertex:Vf,logdepthbuf_vertex:Gf,map_fragment:Hf,map_pars_fragment:Wf,map_particle_fragment:Xf,map_particle_pars_fragment:qf,metalnessmap_fragment:Yf,metalnessmap_pars_fragment:Kf,morphinstance_vertex:$f,morphcolor_vertex:jf,morphnormal_vertex:Zf,morphtarget_pars_vertex:Jf,morphtarget_vertex:Qf,normal_fragment_begin:ep,normal_fragment_maps:tp,normal_pars_fragment:ip,normal_pars_vertex:np,normal_vertex:sp,normalmap_pars_fragment:ap,clearcoat_normal_fragment_begin:op,clearcoat_normal_fragment_maps:rp,clearcoat_pars_fragment:lp,iridescence_pars_fragment:cp,opaque_fragment:hp,packing:up,premultiplied_alpha_fragment:dp,project_vertex:fp,dithering_fragment:pp,dithering_pars_fragment:mp,roughnessmap_fragment:gp,roughnessmap_pars_fragment:vp,shadowmap_pars_fragment:xp,shadowmap_pars_vertex:yp,shadowmap_vertex:Mp,shadowmask_pars_fragment:Sp,skinbase_vertex:_p,skinning_pars_vertex:bp,skinning_vertex:wp,skinnormal_vertex:Tp,specularmap_fragment:Ap,specularmap_pars_fragment:Ep,tonemapping_fragment:Cp,tonemapping_pars_fragment:Rp,transmission_fragment:Pp,transmission_pars_fragment:Dp,uv_pars_fragment:kp,uv_pars_vertex:Lp,uv_vertex:Ip,worldpos_vertex:Bp,background_vert:Fp,background_frag:Up,backgroundCube_vert:Np,backgroundCube_frag:Op,cube_vert:zp,cube_frag:Vp,depth_vert:Gp,depth_frag:Hp,distanceRGBA_vert:Wp,distanceRGBA_frag:Xp,equirect_vert:qp,equirect_frag:Yp,linedashed_vert:Kp,linedashed_frag:$p,meshbasic_vert:jp,meshbasic_frag:Zp,meshlambert_vert:Jp,meshlambert_frag:Qp,meshmatcap_vert:em,meshmatcap_frag:tm,meshnormal_vert:im,meshnormal_frag:nm,meshphong_vert:sm,meshphong_frag:am,meshphysical_vert:om,meshphysical_frag:rm,meshtoon_vert:lm,meshtoon_frag:cm,points_vert:hm,points_frag:um,shadow_vert:dm,shadow_frag:fm,sprite_vert:pm,sprite_frag:mm},me={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},ri={basic:{uniforms:Bt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:Bt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new ge(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:Bt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:Bt([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:Bt([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new ge(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:Bt([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:Bt([me.points,me.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:Bt([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:Bt([me.common,me.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:Bt([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:Bt([me.sprite,me.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:Bt([me.common,me.displacementmap,{referencePosition:{value:new x},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:Bt([me.lights,me.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};ri.physical={uniforms:Bt([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};const ta={r:0,b:0,g:0},Xi=new Et,gm=new Xe;function vm(a,e,t,i,n,s,o){const r=new ge(0);let l=s===!0?0:1,c,h,u=null,d=0,f=null;function g(M){let S=M.isScene===!0?M.background:null;return S&&S.isTexture&&(S=(M.backgroundBlurriness>0?t:e).get(S)),S}function v(M){let S=!1;const E=g(M);E===null?p(r,l):E&&E.isColor&&(p(E,1),S=!0);const w=a.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(a.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function m(M,S){const E=g(S);E&&(E.isCubeTexture||E.mapping===Ta)?(h===void 0&&(h=new ae(new Tt(1,1,1),new We({name:"BackgroundCubeMaterial",uniforms:Gn(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:Ut,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),Xi.copy(S.backgroundRotation),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(gm.makeRotationFromEuler(Xi)),h.material.toneMapped=et.getTransfer(E.colorSpace)!==ot,(u!==E||d!==E.version||f!==a.toneMapping)&&(h.material.needsUpdate=!0,u=E,d=E.version,f=a.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new ae(new vt(2,2),new We({name:"BackgroundMaterial",uniforms:Gn(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=et.getTransfer(E.colorSpace)!==ot,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||f!==a.toneMapping)&&(c.material.needsUpdate=!0,u=E,d=E.version,f=a.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,S){M.getRGB(ta,Yc(a)),i.buffers.color.setClear(ta.r,ta.g,ta.b,S,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return r},setClearColor:function(M,S=1){r.set(M),l=S,p(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(r,l)},render:v,addToRenderList:m,dispose:y}}function xm(a,e){const t=a.getParameter(a.MAX_VERTEX_ATTRIBS),i={},n=d(null);let s=n,o=!1;function r(_,D,F,I,O){let q=!1;const V=u(I,F,D);s!==V&&(s=V,c(s.object)),q=f(_,I,F,O),q&&g(_,I,F,O),O!==null&&e.update(O,a.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,S(_,D,F,I),O!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return a.createVertexArray()}function c(_){return a.bindVertexArray(_)}function h(_){return a.deleteVertexArray(_)}function u(_,D,F){const I=F.wireframe===!0;let O=i[_.id];O===void 0&&(O={},i[_.id]=O);let q=O[D.id];q===void 0&&(q={},O[D.id]=q);let V=q[I];return V===void 0&&(V=d(l()),q[I]=V),V}function d(_){const D=[],F=[],I=[];for(let O=0;O<t;O++)D[O]=0,F[O]=0,I[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:F,attributeDivisors:I,object:_,attributes:{},index:null}}function f(_,D,F,I){const O=s.attributes,q=D.attributes;let V=0;const $=F.getAttributes();for(const W in $)if($[W].location>=0){const pe=O[W];let ye=q[W];if(ye===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(ye=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(ye=_.instanceColor)),pe===void 0||pe.attribute!==ye||ye&&pe.data!==ye.data)return!0;V++}return s.attributesNum!==V||s.index!==I}function g(_,D,F,I){const O={},q=D.attributes;let V=0;const $=F.getAttributes();for(const W in $)if($[W].location>=0){let pe=q[W];pe===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(pe=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(pe=_.instanceColor));const ye={};ye.attribute=pe,pe&&pe.data&&(ye.data=pe.data),O[W]=ye,V++}s.attributes=O,s.attributesNum=V,s.index=I}function v(){const _=s.newAttributes;for(let D=0,F=_.length;D<F;D++)_[D]=0}function m(_){p(_,0)}function p(_,D){const F=s.newAttributes,I=s.enabledAttributes,O=s.attributeDivisors;F[_]=1,I[_]===0&&(a.enableVertexAttribArray(_),I[_]=1),O[_]!==D&&(a.vertexAttribDivisor(_,D),O[_]=D)}function y(){const _=s.newAttributes,D=s.enabledAttributes;for(let F=0,I=D.length;F<I;F++)D[F]!==_[F]&&(a.disableVertexAttribArray(F),D[F]=0)}function M(_,D,F,I,O,q,V){V===!0?a.vertexAttribIPointer(_,D,F,O,q):a.vertexAttribPointer(_,D,F,I,O,q)}function S(_,D,F,I){v();const O=I.attributes,q=F.getAttributes(),V=D.defaultAttributeValues;for(const $ in q){const W=q[$];if(W.location>=0){let ce=O[$];if(ce===void 0&&($==="instanceMatrix"&&_.instanceMatrix&&(ce=_.instanceMatrix),$==="instanceColor"&&_.instanceColor&&(ce=_.instanceColor)),ce!==void 0){const pe=ce.normalized,ye=ce.itemSize,Ie=e.get(ce);if(Ie===void 0)continue;const ze=Ie.buffer,Z=Ie.type,se=Ie.bytesPerElement,Me=Z===a.INT||Z===a.UNSIGNED_INT||ce.gpuType===gr;if(ce.isInterleavedBufferAttribute){const te=ce.data,Ee=te.stride,we=ce.offset;if(te.isInstancedInterleavedBuffer){for(let Be=0;Be<W.locationSize;Be++)p(W.location+Be,te.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Be=0;Be<W.locationSize;Be++)m(W.location+Be);a.bindBuffer(a.ARRAY_BUFFER,ze);for(let Be=0;Be<W.locationSize;Be++)M(W.location+Be,ye/W.locationSize,Z,pe,Ee*se,(we+ye/W.locationSize*Be)*se,Me)}else{if(ce.isInstancedBufferAttribute){for(let te=0;te<W.locationSize;te++)p(W.location+te,ce.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let te=0;te<W.locationSize;te++)m(W.location+te);a.bindBuffer(a.ARRAY_BUFFER,ze);for(let te=0;te<W.locationSize;te++)M(W.location+te,ye/W.locationSize,Z,pe,ye*se,ye/W.locationSize*te*se,Me)}}else if(V!==void 0){const pe=V[$];if(pe!==void 0)switch(pe.length){case 2:a.vertexAttrib2fv(W.location,pe);break;case 3:a.vertexAttrib3fv(W.location,pe);break;case 4:a.vertexAttrib4fv(W.location,pe);break;default:a.vertexAttrib1fv(W.location,pe)}}}}y()}function E(){R();for(const _ in i){const D=i[_];for(const F in D){const I=D[F];for(const O in I)h(I[O].object),delete I[O];delete D[F]}delete i[_]}}function w(_){if(i[_.id]===void 0)return;const D=i[_.id];for(const F in D){const I=D[F];for(const O in I)h(I[O].object),delete I[O];delete D[F]}delete i[_.id]}function C(_){for(const D in i){const F=i[D];if(F[_.id]===void 0)continue;const I=F[_.id];for(const O in I)h(I[O].object),delete I[O];delete F[_.id]}}function R(){b(),o=!0,s!==n&&(s=n,c(s.object))}function b(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:r,reset:R,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function ym(a,e,t){let i;function n(c){i=c}function s(c,h){a.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,u){u!==0&&(a.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function r(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,i,1)}function l(c,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];t.update(g,i,1)}}this.setMode=n,this.render=s,this.renderInstances=o,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function Mm(a,e,t,i){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");n=a.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(C){return!(C!==Xt&&i.convert(C)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(C){const R=C===Yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==ui&&i.convert(C)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==li&&!R)}function l(C){if(C==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),g=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=a.getParameter(a.MAX_TEXTURE_SIZE),m=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),p=a.getParameter(a.MAX_VERTEX_ATTRIBS),y=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),M=a.getParameter(a.MAX_VARYING_VECTORS),S=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,w=a.getParameter(a.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:S,vertexTextures:E,maxSamples:w}}function Sm(a){const e=this;let t=null,i=0,n=!1,s=!1;const o=new Yi,r=new Ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=a.get(u);if(!n||g===null||g.length===0||s&&!m)s?h(null):c();else{const y=s?0:i,M=y*4;let S=p.clippingState||null;l.value=S,S=h(g,d,M,f);for(let E=0;E!==M;++E)S[E]=t[E];p.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,y=d.matrixWorldInverse;r.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,S=f;M!==v;++M,S+=4)o.copy(u[M]).applyMatrix4(y,r),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function _m(a){let e=new WeakMap;function t(o,r){return r===Eo?o.mapping=Un:r===Co&&(o.mapping=Nn),o}function i(o){if(o&&o.isTexture){const r=o.mapping;if(r===Eo||r===Co)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new id(l.height);return c.fromEquirectangularTexture(a,o),e.set(o,c),o.addEventListener("dispose",n),t(c.texture,o.mapping)}else return null}}return o}function n(o){const r=o.target;r.removeEventListener("dispose",n);const l=e.get(r);l!==void 0&&(e.delete(r),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const Pn=4,Nl=[.125,.215,.35,.446,.526,.582],Zi=20,oo=new kr,Ol=new ge;let ro=null,lo=0,co=0,ho=!1;const Ki=(1+Math.sqrt(5))/2,wn=1/Ki,zl=[new x(-Ki,wn,0),new x(Ki,wn,0),new x(-wn,0,Ki),new x(wn,0,Ki),new x(0,Ki,-wn),new x(0,Ki,wn),new x(-1,1,-1),new x(1,1,-1),new x(-1,1,1),new x(1,1,1)];class Vl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100){ro=this._renderer.getRenderTarget(),lo=this._renderer.getActiveCubeFace(),co=this._renderer.getActiveMipmapLevel(),ho=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,n,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ro,lo,co),this._renderer.xr.enabled=ho,e.scissorTest=!1,ia(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Un||e.mapping===Nn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ro=this._renderer.getRenderTarget(),lo=this._renderer.getActiveCubeFace(),co=this._renderer.getActiveMipmapLevel(),ho=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ot,minFilter:Ot,generateMipmaps:!1,type:Yn,format:Xt,colorSpace:Vn,depthBuffer:!1},n=Gl(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gl(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=bm(s)),this._blurMaterial=wm(s,e,t)}return n}_compileMaterial(e){const t=new ae(this._lodPlanes[0],e);this._renderer.compile(t,oo)}_sceneToCubeUV(e,t,i,n){const r=new Zt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Ol),h.toneMapping=Ui,h.autoClear=!1;const f=new Ze({name:"PMREM.Background",side:Ut,depthWrite:!1,depthTest:!1}),g=new ae(new Tt,f);let v=!1;const m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,v=!0):(f.color.copy(Ol),v=!0);for(let p=0;p<6;p++){const y=p%3;y===0?(r.up.set(0,l[p],0),r.lookAt(c[p],0,0)):y===1?(r.up.set(0,0,l[p]),r.lookAt(0,c[p],0)):(r.up.set(0,l[p],0),r.lookAt(0,0,c[p]));const M=this._cubeSize;ia(n,y*M,p>2?M:0,M,M),h.setRenderTarget(n),v&&h.render(g,r),h.render(e,r)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,n=e.mapping===Un||e.mapping===Nn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hl());const s=n?this._cubemapMaterial:this._equirectMaterial,o=new ae(this._lodPlanes[0],s),r=s.uniforms;r.envMap.value=e;const l=this._cubeSize;ia(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,oo)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const n=this._lodPlanes.length;for(let s=1;s<n;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),r=zl[(n-s-1)%zl.length];this._blur(e,s-1,s,o,r)}t.autoClear=i}_blur(e,t,i,n,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,n,"latitudinal",s),this._halfBlur(o,e,i,i,n,"longitudinal",s)}_halfBlur(e,t,i,n,s,o,r){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ae(this._lodPlanes[n],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Zi-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):Zi;m>Zi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Zi}`);const p=[];let y=0;for(let C=0;C<Zi;++C){const R=C/v,b=Math.exp(-R*R/2);p.push(b),C===0?y+=b:C<m&&(y+=2*b)}for(let C=0;C<p.length;C++)p[C]=p[C]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",r&&(d.poleAxis.value=r);const{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-i;const S=this._sizeLods[n],E=3*S*(n>M-Pn?n-M+Pn:0),w=4*(this._cubeSize-S);ia(t,E,w,3*S,2*S),l.setRenderTarget(t),l.render(u,oo)}}function bm(a){const e=[],t=[],i=[];let n=a;const s=a-Pn+1+Nl.length;for(let o=0;o<s;o++){const r=Math.pow(2,n);t.push(r);let l=1/r;o>a-Pn?l=Nl[o-a+Pn-1]:o===0&&(l=0),i.push(l);const c=1/(r-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,y=new Float32Array(v*g*f),M=new Float32Array(m*g*f),S=new Float32Array(p*g*f);for(let w=0;w<f;w++){const C=w%3*2/3-1,R=w>2?0:-1,b=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];y.set(b,v*g*w),M.set(d,m*g*w);const _=[w,w,w,w,w,w];S.set(_,p*g*w)}const E=new ht;E.setAttribute("position",new Ct(y,v)),E.setAttribute("uv",new Ct(M,m)),E.setAttribute("faceIndex",new Ct(S,p)),e.push(E),n>Pn&&n--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Gl(a,e,t){const i=new ci(a,e,t);return i.texture.mapping=Ta,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ia(a,e,t,i,n){a.viewport.set(e,t,i,n),a.scissor.set(e,t,i,n)}function wm(a,e,t){const i=new Float32Array(Zi),n=new x(0,1,0);return new We({name:"SphericalGaussianBlur",defines:{n:Zi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Lr(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Hl(){return new We({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lr(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Wl(){return new We({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lr(),fragmentShader:`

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
	`}function Tm(a){let e=new WeakMap,t=null;function i(r){if(r&&r.isTexture){const l=r.mapping,c=l===Eo||l===Co,h=l===Un||l===Nn;if(c||h){let u=e.get(r);const d=u!==void 0?u.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==d)return t===null&&(t=new Vl(a)),u=c?t.fromEquirectangular(r,u):t.fromCubemap(r,u),u.texture.pmremVersion=r.pmremVersion,e.set(r,u),u.texture;if(u!==void 0)return u.texture;{const f=r.image;return c&&f&&f.height>0||h&&f&&n(f)?(t===null&&(t=new Vl(a)),u=c?t.fromEquirectangular(r):t.fromCubemap(r),u.texture.pmremVersion=r.pmremVersion,e.set(r,u),r.addEventListener("dispose",s),u.texture):null}}}return r}function n(r){let l=0;const c=6;for(let h=0;h<c;h++)r[h]!==void 0&&l++;return l===c}function s(r){const l=r.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Am(a){const e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=a.getExtension("WEBGL_depth_texture")||a.getExtension("MOZ_WEBGL_depth_texture")||a.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=a.getExtension("EXT_texture_filter_anisotropic")||a.getExtension("MOZ_EXT_texture_filter_anisotropic")||a.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=a.getExtension("WEBGL_compressed_texture_s3tc")||a.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=a.getExtension("WEBGL_compressed_texture_pvrtc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=a.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const n=t(i);return n===null&&Cn("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Em(a,e,t,i){const n={},s=new WeakMap;function o(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete n[d.id];const f=s.get(d);f&&(e.remove(f),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function r(u,d){return n[d.id]===!0||(d.addEventListener("dispose",o),n[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)e.update(d[f],a.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const y=f.array;v=f.version;for(let M=0,S=y.length;M<S;M+=3){const E=y[M+0],w=y[M+1],C=y[M+2];d.push(E,w,w,C,C,E)}}else if(g!==void 0){const y=g.array;v=g.version;for(let M=0,S=y.length/3-1;M<S;M+=3){const E=M+0,w=M+1,C=M+2;d.push(E,w,w,C,C,E)}}else return;const m=new(Vc(d)?qc:Xc)(d,1);m.version=v;const p=s.get(u);p&&e.remove(p),s.set(u,m)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:r,update:l,getWireframeAttribute:h}}function Cm(a,e,t){let i;function n(d){i=d}let s,o;function r(d){s=d.type,o=d.bytesPerElement}function l(d,f){a.drawElements(i,f,s,d*o),t.update(f,i,1)}function c(d,f,g){g!==0&&(a.drawElementsInstanced(i,f,s,d*o,g),t.update(f,i,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,i,1)}function u(d,f,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,s,d,0,v,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*v[y];t.update(p,i,1)}}this.setMode=n,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Rm(a){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,r){switch(t.calls++,o){case a.TRIANGLES:t.triangles+=r*(s/3);break;case a.LINES:t.lines+=r*(s/2);break;case a.LINE_STRIP:t.lines+=r*(s-1);break;case a.LINE_LOOP:t.lines+=r*s;break;case a.POINTS:t.points+=r*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function Pm(a,e,t){const i=new WeakMap,n=new mt;function s(o,r,l){const c=o.morphTargetInfluences,h=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(r);if(d===void 0||d.count!==u){let _=function(){R.dispose(),i.delete(r),r.removeEventListener("dispose",_)};var f=_;d!==void 0&&d.texture.dispose();const g=r.morphAttributes.position!==void 0,v=r.morphAttributes.normal!==void 0,m=r.morphAttributes.color!==void 0,p=r.morphAttributes.position||[],y=r.morphAttributes.normal||[],M=r.morphAttributes.color||[];let S=0;g===!0&&(S=1),v===!0&&(S=2),m===!0&&(S=3);let E=r.attributes.position.count*S,w=1;E>e.maxTextureSize&&(w=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const C=new Float32Array(E*w*4*u),R=new Hc(C,E,w,u);R.type=li,R.needsUpdate=!0;const b=S*4;for(let D=0;D<u;D++){const F=p[D],I=y[D],O=M[D],q=E*w*4*D;for(let V=0;V<F.count;V++){const $=V*b;g===!0&&(n.fromBufferAttribute(F,V),C[q+$+0]=n.x,C[q+$+1]=n.y,C[q+$+2]=n.z,C[q+$+3]=0),v===!0&&(n.fromBufferAttribute(I,V),C[q+$+4]=n.x,C[q+$+5]=n.y,C[q+$+6]=n.z,C[q+$+7]=0),m===!0&&(n.fromBufferAttribute(O,V),C[q+$+8]=n.x,C[q+$+9]=n.y,C[q+$+10]=n.z,C[q+$+11]=O.itemSize===4?n.w:1)}}d={count:u,texture:R,size:new fe(E,w)},i.set(r,d),r.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(a,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=r.morphTargetsRelative?1:1-g;l.getUniforms().setValue(a,"morphTargetBaseInfluence",v),l.getUniforms().setValue(a,"morphTargetInfluences",c)}l.getUniforms().setValue(a,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(a,"morphTargetsTextureSize",d.size)}return{update:s}}function Dm(a,e,t,i){let n=new WeakMap;function s(l){const c=i.render.frame,h=l.geometry,u=e.get(l,h);if(n.get(u)!==c&&(e.update(u),n.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),n.get(l)!==c&&(t.update(l.instanceMatrix,a.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,a.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;n.get(d)!==c&&(d.update(),n.set(d,c))}return u}function o(){n=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}const oh=new kt,Xl=new Qc(1,1),rh=new Hc,lh=new zu,ch=new $c,ql=[],Yl=[],Kl=new Float32Array(16),$l=new Float32Array(9),jl=new Float32Array(4);function $n(a,e,t){const i=a[0];if(i<=0||i>0)return a;const n=e*t;let s=ql[n];if(s===void 0&&(s=new Float32Array(n),ql[n]=s),e!==0){i.toArray(s,0);for(let o=1,r=0;o!==e;++o)r+=t,a[o].toArray(s,r)}return s}function St(a,e){if(a.length!==e.length)return!1;for(let t=0,i=a.length;t<i;t++)if(a[t]!==e[t])return!1;return!0}function _t(a,e){for(let t=0,i=e.length;t<i;t++)a[t]=e[t]}function Ra(a,e){let t=Yl[e];t===void 0&&(t=new Int32Array(e),Yl[e]=t);for(let i=0;i!==e;++i)t[i]=a.allocateTextureUnit();return t}function km(a,e){const t=this.cache;t[0]!==e&&(a.uniform1f(this.addr,e),t[0]=e)}function Lm(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;a.uniform2fv(this.addr,e),_t(t,e)}}function Im(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(a.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(St(t,e))return;a.uniform3fv(this.addr,e),_t(t,e)}}function Bm(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;a.uniform4fv(this.addr,e),_t(t,e)}}function Fm(a,e){const t=this.cache,i=e.elements;if(i===void 0){if(St(t,e))return;a.uniformMatrix2fv(this.addr,!1,e),_t(t,e)}else{if(St(t,i))return;jl.set(i),a.uniformMatrix2fv(this.addr,!1,jl),_t(t,i)}}function Um(a,e){const t=this.cache,i=e.elements;if(i===void 0){if(St(t,e))return;a.uniformMatrix3fv(this.addr,!1,e),_t(t,e)}else{if(St(t,i))return;$l.set(i),a.uniformMatrix3fv(this.addr,!1,$l),_t(t,i)}}function Nm(a,e){const t=this.cache,i=e.elements;if(i===void 0){if(St(t,e))return;a.uniformMatrix4fv(this.addr,!1,e),_t(t,e)}else{if(St(t,i))return;Kl.set(i),a.uniformMatrix4fv(this.addr,!1,Kl),_t(t,i)}}function Om(a,e){const t=this.cache;t[0]!==e&&(a.uniform1i(this.addr,e),t[0]=e)}function zm(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;a.uniform2iv(this.addr,e),_t(t,e)}}function Vm(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;a.uniform3iv(this.addr,e),_t(t,e)}}function Gm(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;a.uniform4iv(this.addr,e),_t(t,e)}}function Hm(a,e){const t=this.cache;t[0]!==e&&(a.uniform1ui(this.addr,e),t[0]=e)}function Wm(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;a.uniform2uiv(this.addr,e),_t(t,e)}}function Xm(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;a.uniform3uiv(this.addr,e),_t(t,e)}}function qm(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;a.uniform4uiv(this.addr,e),_t(t,e)}}function Ym(a,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n);let s;this.type===a.SAMPLER_2D_SHADOW?(Xl.compareFunction=zc,s=Xl):s=oh,t.setTexture2D(e||s,n)}function Km(a,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||lh,n)}function $m(a,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||ch,n)}function jm(a,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||rh,n)}function Zm(a){switch(a){case 5126:return km;case 35664:return Lm;case 35665:return Im;case 35666:return Bm;case 35674:return Fm;case 35675:return Um;case 35676:return Nm;case 5124:case 35670:return Om;case 35667:case 35671:return zm;case 35668:case 35672:return Vm;case 35669:case 35673:return Gm;case 5125:return Hm;case 36294:return Wm;case 36295:return Xm;case 36296:return qm;case 35678:case 36198:case 36298:case 36306:case 35682:return Ym;case 35679:case 36299:case 36307:return Km;case 35680:case 36300:case 36308:case 36293:return $m;case 36289:case 36303:case 36311:case 36292:return jm}}function Jm(a,e){a.uniform1fv(this.addr,e)}function Qm(a,e){const t=$n(e,this.size,2);a.uniform2fv(this.addr,t)}function e0(a,e){const t=$n(e,this.size,3);a.uniform3fv(this.addr,t)}function t0(a,e){const t=$n(e,this.size,4);a.uniform4fv(this.addr,t)}function i0(a,e){const t=$n(e,this.size,4);a.uniformMatrix2fv(this.addr,!1,t)}function n0(a,e){const t=$n(e,this.size,9);a.uniformMatrix3fv(this.addr,!1,t)}function s0(a,e){const t=$n(e,this.size,16);a.uniformMatrix4fv(this.addr,!1,t)}function a0(a,e){a.uniform1iv(this.addr,e)}function o0(a,e){a.uniform2iv(this.addr,e)}function r0(a,e){a.uniform3iv(this.addr,e)}function l0(a,e){a.uniform4iv(this.addr,e)}function c0(a,e){a.uniform1uiv(this.addr,e)}function h0(a,e){a.uniform2uiv(this.addr,e)}function u0(a,e){a.uniform3uiv(this.addr,e)}function d0(a,e){a.uniform4uiv(this.addr,e)}function f0(a,e,t){const i=this.cache,n=e.length,s=Ra(t,n);St(i,s)||(a.uniform1iv(this.addr,s),_t(i,s));for(let o=0;o!==n;++o)t.setTexture2D(e[o]||oh,s[o])}function p0(a,e,t){const i=this.cache,n=e.length,s=Ra(t,n);St(i,s)||(a.uniform1iv(this.addr,s),_t(i,s));for(let o=0;o!==n;++o)t.setTexture3D(e[o]||lh,s[o])}function m0(a,e,t){const i=this.cache,n=e.length,s=Ra(t,n);St(i,s)||(a.uniform1iv(this.addr,s),_t(i,s));for(let o=0;o!==n;++o)t.setTextureCube(e[o]||ch,s[o])}function g0(a,e,t){const i=this.cache,n=e.length,s=Ra(t,n);St(i,s)||(a.uniform1iv(this.addr,s),_t(i,s));for(let o=0;o!==n;++o)t.setTexture2DArray(e[o]||rh,s[o])}function v0(a){switch(a){case 5126:return Jm;case 35664:return Qm;case 35665:return e0;case 35666:return t0;case 35674:return i0;case 35675:return n0;case 35676:return s0;case 5124:case 35670:return a0;case 35667:case 35671:return o0;case 35668:case 35672:return r0;case 35669:case 35673:return l0;case 5125:return c0;case 36294:return h0;case 36295:return u0;case 36296:return d0;case 35678:case 36198:case 36298:case 36306:case 35682:return f0;case 35679:case 36299:case 36307:return p0;case 35680:case 36300:case 36308:case 36293:return m0;case 36289:case 36303:case 36311:case 36292:return g0}}class x0{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Zm(t.type)}}class y0{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=v0(t.type)}}class M0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const n=this.seq;for(let s=0,o=n.length;s!==o;++s){const r=n[s];r.setValue(e,t[r.id],i)}}}const uo=/(\w+)(\])?(\[|\.)?/g;function Zl(a,e){a.seq.push(e),a.map[e.id]=e}function S0(a,e,t){const i=a.name,n=i.length;for(uo.lastIndex=0;;){const s=uo.exec(i),o=uo.lastIndex;let r=s[1];const l=s[2]==="]",c=s[3];if(l&&(r=r|0),c===void 0||c==="["&&o+2===n){Zl(t,c===void 0?new x0(r,a,e):new y0(r,a,e));break}else{let u=t.map[r];u===void 0&&(u=new M0(r),Zl(t,u)),t=u}}}class ma{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const s=e.getActiveUniform(t,n),o=e.getUniformLocation(t,s.name);S0(s,o,this)}}setValue(e,t,i,n){const s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){const n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,o=t.length;s!==o;++s){const r=t[s],l=i[r.id];l.needsUpdate!==!1&&r.setValue(e,l.value,n)}}static seqWithValue(e,t){const i=[];for(let n=0,s=e.length;n!==s;++n){const o=e[n];o.id in t&&i.push(o)}return i}}function Jl(a,e,t){const i=a.createShader(e);return a.shaderSource(i,t),a.compileShader(i),i}const _0=37297;let b0=0;function w0(a,e){const t=a.split(`
`),i=[],n=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=n;o<s;o++){const r=o+1;i.push(`${r===e?">":" "} ${r}: ${t[o]}`)}return i.join(`
`)}const Ql=new Ne;function T0(a){et._getMatrix(Ql,et.workingColorSpace,a);const e=`mat3( ${Ql.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(a)){case xa:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",a),[e,"LinearTransferOETF"]}}function ec(a,e,t){const i=a.getShaderParameter(e,a.COMPILE_STATUS),n=a.getShaderInfoLog(e).trim();if(i&&n==="")return"";const s=/ERROR: 0:(\d+)/.exec(n);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+n+`

`+w0(a.getShaderSource(e),o)}else return n}function A0(a,e){const t=T0(e);return[`vec4 ${a}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function E0(a,e){let t;switch(e){case Zh:t="Linear";break;case Jh:t="Reinhard";break;case Qh:t="Cineon";break;case eu:t="ACESFilmic";break;case iu:t="AgX";break;case nu:t="Neutral";break;case tu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+a+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const na=new x;function C0(){et.getLuminanceCoefficients(na);const a=na.x.toFixed(4),e=na.y.toFixed(4),t=na.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function R0(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hs).join(`
`)}function P0(a){const e=[];for(const t in a){const i=a[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function D0(a,e){const t={},i=a.getProgramParameter(e,a.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const s=a.getActiveAttrib(e,n),o=s.name;let r=1;s.type===a.FLOAT_MAT2&&(r=2),s.type===a.FLOAT_MAT3&&(r=3),s.type===a.FLOAT_MAT4&&(r=4),t[o]={type:s.type,location:a.getAttribLocation(e,o),locationSize:r}}return t}function hs(a){return a!==""}function tc(a,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ic(a,e){return a.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const k0=/^[ \t]*#include +<([\w\d./]+)>/gm;function ar(a){return a.replace(k0,I0)}const L0=new Map;function I0(a,e){let t=He[e];if(t===void 0){const i=L0.get(e);if(i!==void 0)t=He[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ar(t)}const B0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nc(a){return a.replace(B0,F0)}function F0(a,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function sc(a){let e=`precision ${a.precision} float;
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
#define LOW_PRECISION`),e}function U0(a){let e="SHADOWMAP_TYPE_BASIC";return a.shadowMapType===mr?e="SHADOWMAP_TYPE_PCF":a.shadowMapType===Ec?e="SHADOWMAP_TYPE_PCF_SOFT":a.shadowMapType===_i&&(e="SHADOWMAP_TYPE_VSM"),e}function N0(a){let e="ENVMAP_TYPE_CUBE";if(a.envMap)switch(a.envMapMode){case Un:case Nn:e="ENVMAP_TYPE_CUBE";break;case Ta:e="ENVMAP_TYPE_CUBE_UV";break}return e}function O0(a){let e="ENVMAP_MODE_REFLECTION";if(a.envMap)switch(a.envMapMode){case Nn:e="ENVMAP_MODE_REFRACTION";break}return e}function z0(a){let e="ENVMAP_BLENDING_NONE";if(a.envMap)switch(a.combine){case Cc:e="ENVMAP_BLENDING_MULTIPLY";break;case $h:e="ENVMAP_BLENDING_MIX";break;case jh:e="ENVMAP_BLENDING_ADD";break}return e}function V0(a){const e=a.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function G0(a,e,t,i){const n=a.getContext(),s=t.defines;let o=t.vertexShader,r=t.fragmentShader;const l=U0(t),c=N0(t),h=O0(t),u=z0(t),d=V0(t),f=R0(t),g=P0(s),v=n.createProgram();let m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(hs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(hs).join(`
`),p.length>0&&(p+=`
`)):(m=[sc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hs).join(`
`),p=[sc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ui?"#define TONE_MAPPING":"",t.toneMapping!==Ui?He.tonemapping_pars_fragment:"",t.toneMapping!==Ui?E0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,A0("linearToOutputTexel",t.outputColorSpace),C0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(hs).join(`
`)),o=ar(o),o=tc(o,t),o=ic(o,t),r=ar(r),r=tc(r,t),r=ic(r,t),o=nc(o),r=nc(r),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===tl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=y+m+o,S=y+p+r,E=Jl(n,n.VERTEX_SHADER,M),w=Jl(n,n.FRAGMENT_SHADER,S);n.attachShader(v,E),n.attachShader(v,w),t.index0AttributeName!==void 0?n.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function C(D){if(a.debug.checkShaderErrors){const F=n.getProgramInfoLog(v).trim(),I=n.getShaderInfoLog(E).trim(),O=n.getShaderInfoLog(w).trim();let q=!0,V=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(q=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(n,v,E,w);else{const $=ec(n,E,"vertex"),W=ec(n,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+F+`
`+$+`
`+W)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(I===""||O==="")&&(V=!1);V&&(D.diagnostics={runnable:q,programLog:F,vertexShader:{log:I,prefix:m},fragmentShader:{log:O,prefix:p}})}n.deleteShader(E),n.deleteShader(w),R=new ma(n,v),b=D0(n,v)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=n.getProgramParameter(v,_0)),_},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=b0++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=w,this}let H0=0;class W0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new X0(e),t.set(e,i)),i}}class X0{constructor(e){this.id=H0++,this.code=e,this.usedTimes=0}}function q0(a,e,t,i,n,s,o){const r=new wr,l=new W0,c=new Set,h=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures;let f=n.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,_,D,F,I){const O=F.fog,q=I.geometry,V=b.isMeshStandardMaterial?F.environment:null,$=(b.isMeshStandardMaterial?t:e).get(b.envMap||V),W=$&&$.mapping===Ta?$.image.height:null,ce=g[b.type];b.precision!==null&&(f=n.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const pe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ye=pe!==void 0?pe.length:0;let Ie=0;q.morphAttributes.position!==void 0&&(Ie=1),q.morphAttributes.normal!==void 0&&(Ie=2),q.morphAttributes.color!==void 0&&(Ie=3);let ze,Z,se,Me;if(ce){const st=ri[ce];ze=st.vertexShader,Z=st.fragmentShader}else ze=b.vertexShader,Z=b.fragmentShader,l.update(b),se=l.getVertexShaderID(b),Me=l.getFragmentShaderID(b);const te=a.getRenderTarget(),Ee=a.state.buffers.depth.getReversed(),we=I.isInstancedMesh===!0,Be=I.isBatchedMesh===!0,lt=!!b.map,Ye=!!b.matcap,tt=!!$,k=!!b.aoMap,xt=!!b.lightMap,$e=!!b.bumpMap,Ke=!!b.normalMap,Pe=!!b.displacementMap,ct=!!b.emissiveMap,Ce=!!b.metalnessMap,P=!!b.roughnessMap,T=b.anisotropy>0,z=b.clearcoat>0,ee=b.dispersion>0,ne=b.iridescence>0,L=b.sheen>0,Y=b.transmission>0,ie=T&&!!b.anisotropyMap,J=z&&!!b.clearcoatMap,Se=z&&!!b.clearcoatNormalMap,j=z&&!!b.clearcoatRoughnessMap,le=ne&&!!b.iridescenceMap,be=ne&&!!b.iridescenceThicknessMap,ue=L&&!!b.sheenColorMap,re=L&&!!b.sheenRoughnessMap,Le=!!b.specularMap,Re=!!b.specularColorMap,je=!!b.specularIntensityMap,B=Y&&!!b.transmissionMap,de=Y&&!!b.thicknessMap,K=!!b.gradientMap,Q=!!b.alphaMap,xe=b.alphaTest>0,_e=!!b.alphaHash,Ge=!!b.extensions;let ft=Ui;b.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(ft=a.toneMapping);const Rt={shaderID:ce,shaderType:b.type,shaderName:b.name,vertexShader:ze,fragmentShader:Z,defines:b.defines,customVertexShaderID:se,customFragmentShaderID:Me,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Be,batchingColor:Be&&I._colorsTexture!==null,instancing:we,instancingColor:we&&I.instanceColor!==null,instancingMorph:we&&I.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:te===null?a.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Vn,alphaToCoverage:!!b.alphaToCoverage,map:lt,matcap:Ye,envMap:tt,envMapMode:tt&&$.mapping,envMapCubeUVHeight:W,aoMap:k,lightMap:xt,bumpMap:$e,normalMap:Ke,displacementMap:d&&Pe,emissiveMap:ct,normalMapObjectSpace:Ke&&b.normalMapType===ru,normalMapTangentSpace:Ke&&b.normalMapType===Oc,metalnessMap:Ce,roughnessMap:P,anisotropy:T,anisotropyMap:ie,clearcoat:z,clearcoatMap:J,clearcoatNormalMap:Se,clearcoatRoughnessMap:j,dispersion:ee,iridescence:ne,iridescenceMap:le,iridescenceThicknessMap:be,sheen:L,sheenColorMap:ue,sheenRoughnessMap:re,specularMap:Le,specularColorMap:Re,specularIntensityMap:je,transmission:Y,transmissionMap:B,thicknessMap:de,gradientMap:K,opaque:b.transparent===!1&&b.blending===wi&&b.alphaToCoverage===!1,alphaMap:Q,alphaTest:xe,alphaHash:_e,combine:b.combine,mapUv:lt&&v(b.map.channel),aoMapUv:k&&v(b.aoMap.channel),lightMapUv:xt&&v(b.lightMap.channel),bumpMapUv:$e&&v(b.bumpMap.channel),normalMapUv:Ke&&v(b.normalMap.channel),displacementMapUv:Pe&&v(b.displacementMap.channel),emissiveMapUv:ct&&v(b.emissiveMap.channel),metalnessMapUv:Ce&&v(b.metalnessMap.channel),roughnessMapUv:P&&v(b.roughnessMap.channel),anisotropyMapUv:ie&&v(b.anisotropyMap.channel),clearcoatMapUv:J&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:Se&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:le&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:be&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:re&&v(b.sheenRoughnessMap.channel),specularMapUv:Le&&v(b.specularMap.channel),specularColorMapUv:Re&&v(b.specularColorMap.channel),specularIntensityMapUv:je&&v(b.specularIntensityMap.channel),transmissionMapUv:B&&v(b.transmissionMap.channel),thicknessMapUv:de&&v(b.thicknessMap.channel),alphaMapUv:Q&&v(b.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Ke||T),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!q.attributes.uv&&(lt||Q),fog:!!O,useFog:b.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ee,skinning:I.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Ie,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:a.shadowMap.enabled&&D.length>0,shadowMapType:a.shadowMap.type,toneMapping:ft,decodeVideoTexture:lt&&b.map.isVideoTexture===!0&&et.getTransfer(b.map.colorSpace)===ot,decodeVideoTextureEmissive:ct&&b.emissiveMap.isVideoTexture===!0&&et.getTransfer(b.emissiveMap.colorSpace)===ot,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ve,flipSided:b.side===Ut,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ge&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&b.extensions.multiDraw===!0||Be)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Rt.vertexUv1s=c.has(1),Rt.vertexUv2s=c.has(2),Rt.vertexUv3s=c.has(3),c.clear(),Rt}function p(b){const _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(const D in b.defines)_.push(D),_.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(y(_,b),M(_,b),_.push(a.outputColorSpace)),_.push(b.customProgramCacheKey),_.join()}function y(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function M(b,_){r.disableAll(),_.supportsVertexTextures&&r.enable(0),_.instancing&&r.enable(1),_.instancingColor&&r.enable(2),_.instancingMorph&&r.enable(3),_.matcap&&r.enable(4),_.envMap&&r.enable(5),_.normalMapObjectSpace&&r.enable(6),_.normalMapTangentSpace&&r.enable(7),_.clearcoat&&r.enable(8),_.iridescence&&r.enable(9),_.alphaTest&&r.enable(10),_.vertexColors&&r.enable(11),_.vertexAlphas&&r.enable(12),_.vertexUv1s&&r.enable(13),_.vertexUv2s&&r.enable(14),_.vertexUv3s&&r.enable(15),_.vertexTangents&&r.enable(16),_.anisotropy&&r.enable(17),_.alphaHash&&r.enable(18),_.batching&&r.enable(19),_.dispersion&&r.enable(20),_.batchingColor&&r.enable(21),b.push(r.mask),r.disableAll(),_.fog&&r.enable(0),_.useFog&&r.enable(1),_.flatShading&&r.enable(2),_.logarithmicDepthBuffer&&r.enable(3),_.reverseDepthBuffer&&r.enable(4),_.skinning&&r.enable(5),_.morphTargets&&r.enable(6),_.morphNormals&&r.enable(7),_.morphColors&&r.enable(8),_.premultipliedAlpha&&r.enable(9),_.shadowMapEnabled&&r.enable(10),_.doubleSided&&r.enable(11),_.flipSided&&r.enable(12),_.useDepthPacking&&r.enable(13),_.dithering&&r.enable(14),_.transmission&&r.enable(15),_.sheen&&r.enable(16),_.opaque&&r.enable(17),_.pointsUvs&&r.enable(18),_.decodeVideoTexture&&r.enable(19),_.decodeVideoTextureEmissive&&r.enable(20),_.alphaToCoverage&&r.enable(21),b.push(r.mask)}function S(b){const _=g[b.type];let D;if(_){const F=ri[_];D=Ju.clone(F.uniforms)}else D=b.uniforms;return D}function E(b,_){let D;for(let F=0,I=h.length;F<I;F++){const O=h[F];if(O.cacheKey===_){D=O,++D.usedTimes;break}}return D===void 0&&(D=new G0(a,_,b,s),h.push(D)),D}function w(b){if(--b.usedTimes===0){const _=h.indexOf(b);h[_]=h[h.length-1],h.pop(),b.destroy()}}function C(b){l.remove(b)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:S,acquireProgram:E,releaseProgram:w,releaseShaderCache:C,programs:h,dispose:R}}function Y0(){let a=new WeakMap;function e(o){return a.has(o)}function t(o){let r=a.get(o);return r===void 0&&(r={},a.set(o,r)),r}function i(o){a.delete(o)}function n(o,r,l){a.get(o)[r]=l}function s(){a=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:s}}function K0(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.material.id!==e.material.id?a.material.id-e.material.id:a.z!==e.z?a.z-e.z:a.id-e.id}function ac(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.z!==e.z?e.z-a.z:a.id-e.id}function oc(){const a=[];let e=0;const t=[],i=[],n=[];function s(){e=0,t.length=0,i.length=0,n.length=0}function o(u,d,f,g,v,m){let p=a[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},a[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function r(u,d,f,g,v,m){const p=o(u,d,f,g,v,m);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):t.push(p)}function l(u,d,f,g,v,m){const p=o(u,d,f,g,v,m);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||K0),i.length>1&&i.sort(d||ac),n.length>1&&n.sort(d||ac)}function h(){for(let u=e,d=a.length;u<d;u++){const f=a[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:n,init:s,push:r,unshift:l,finish:h,sort:c}}function $0(){let a=new WeakMap;function e(i,n){const s=a.get(i);let o;return s===void 0?(o=new oc,a.set(i,[o])):n>=s.length?(o=new oc,s.push(o)):o=s[n],o}function t(){a=new WeakMap}return{get:e,dispose:t}}function j0(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new x,color:new ge};break;case"SpotLight":t={position:new x,direction:new x,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new x,color:new ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new x,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":t={color:new ge,position:new x,halfWidth:new x,halfHeight:new x};break}return a[e.id]=t,t}}}function Z0(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[e.id]=t,t}}}let J0=0;function Q0(a,e){return(e.castShadow?2:0)-(a.castShadow?2:0)+(e.map?1:0)-(a.map?1:0)}function eg(a){const e=new j0,t=Z0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new x);const n=new x,s=new Xe,o=new Xe;function r(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,y=0,M=0,S=0,E=0,w=0,C=0;c.sort(Q0);for(let b=0,_=c.length;b<_;b++){const D=c[b],F=D.color,I=D.intensity,O=D.distance,q=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=F.r*I,u+=F.g*I,d+=F.b*I;else if(D.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(D.sh.coefficients[V],I);C++}else if(D.isDirectionalLight){const V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const $=D.shadow,W=t.get(D);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,i.directionalShadow[f]=W,i.directionalShadowMap[f]=q,i.directionalShadowMatrix[f]=D.shadow.matrix,y++}i.directional[f]=V,f++}else if(D.isSpotLight){const V=e.get(D);V.position.setFromMatrixPosition(D.matrixWorld),V.color.copy(F).multiplyScalar(I),V.distance=O,V.coneCos=Math.cos(D.angle),V.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),V.decay=D.decay,i.spot[v]=V;const $=D.shadow;if(D.map&&(i.spotLightMap[E]=D.map,E++,$.updateMatrices(D),D.castShadow&&w++),i.spotLightMatrix[v]=$.matrix,D.castShadow){const W=t.get(D);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,i.spotShadow[v]=W,i.spotShadowMap[v]=q,S++}v++}else if(D.isRectAreaLight){const V=e.get(D);V.color.copy(F).multiplyScalar(I),V.halfWidth.set(D.width*.5,0,0),V.halfHeight.set(0,D.height*.5,0),i.rectArea[m]=V,m++}else if(D.isPointLight){const V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),V.distance=D.distance,V.decay=D.decay,D.castShadow){const $=D.shadow,W=t.get(D);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,W.shadowCameraNear=$.camera.near,W.shadowCameraFar=$.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=q,i.pointShadowMatrix[g]=D.shadow.matrix,M++}i.point[g]=V,g++}else if(D.isHemisphereLight){const V=e.get(D);V.skyColor.copy(D.color).multiplyScalar(I),V.groundColor.copy(D.groundColor).multiplyScalar(I),i.hemi[p]=V,p++}}m>0&&(a.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=me.LTC_FLOAT_1,i.rectAreaLTC2=me.LTC_FLOAT_2):(i.rectAreaLTC1=me.LTC_HALF_1,i.rectAreaLTC2=me.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const R=i.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==y||R.numPointShadows!==M||R.numSpotShadows!==S||R.numSpotMaps!==E||R.numLightProbes!==C)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=S+E-w,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=C,R.directionalLength=f,R.pointLength=g,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=y,R.numPointShadows=M,R.numSpotShadows=S,R.numSpotMaps=E,R.numLightProbes=C,i.version=J0++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const M=c[p];if(M.isDirectionalLight){const S=i.directional[u];S.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(m),u++}else if(M.isSpotLight){const S=i.spot[f];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const S=i.rectArea[g];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),o.identity(),s.copy(M.matrixWorld),s.premultiply(m),o.extractRotation(s),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const S=i.point[d];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){const S=i.hemi[v];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(m),v++}}}return{setup:r,setupView:l,state:i}}function rc(a){const e=new eg(a),t=[],i=[];function n(h){c.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function o(h){i.push(h)}function r(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:r,setupLightsView:l,pushLight:s,pushShadow:o}}function tg(a){let e=new WeakMap;function t(n,s=0){const o=e.get(n);let r;return o===void 0?(r=new rc(a),e.set(n,[r])):s>=o.length?(r=new rc(a),o.push(r)):r=o[s],r}function i(){e=new WeakMap}return{get:t,dispose:i}}const ig=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ng=`uniform sampler2D shadow_pass;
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
}`;function sg(a,e,t){let i=new Er;const n=new fe,s=new fe,o=new mt,r=new Ad({depthPacking:ou}),l=new Ed,c={},h=t.maxTextureSize,u={[hi]:Ut,[Ut]:hi,[Ve]:Ve},d=new We({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:ig,fragmentShader:ng}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new ht;g.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ae(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mr;let p=this.type;this.render=function(w,C,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const b=a.getRenderTarget(),_=a.getActiveCubeFace(),D=a.getActiveMipmapLevel(),F=a.state;F.setBlending(Fi),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const I=p!==_i&&this.type===_i,O=p===_i&&this.type!==_i;for(let q=0,V=w.length;q<V;q++){const $=w[q],W=$.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;n.copy(W.mapSize);const ce=W.getFrameExtents();if(n.multiply(ce),s.copy(W.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/ce.x),n.x=s.x*ce.x,W.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/ce.y),n.y=s.y*ce.y,W.mapSize.y=s.y)),W.map===null||I===!0||O===!0){const ye=this.type!==_i?{minFilter:qt,magFilter:qt}:{};W.map!==null&&W.map.dispose(),W.map=new ci(n.x,n.y,ye),W.map.texture.name=$.name+".shadowMap",W.camera.updateProjectionMatrix()}a.setRenderTarget(W.map),a.clear();const pe=W.getViewportCount();for(let ye=0;ye<pe;ye++){const Ie=W.getViewport(ye);o.set(s.x*Ie.x,s.y*Ie.y,s.x*Ie.z,s.y*Ie.w),F.viewport(o),W.updateMatrices($,ye),i=W.getFrustum(),S(C,R,W.camera,$,this.type)}W.isPointLightShadow!==!0&&this.type===_i&&y(W,R),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,a.setRenderTarget(b,_,D)};function y(w,C){const R=e.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ci(n.x,n.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,a.setRenderTarget(w.mapPass),a.clear(),a.renderBufferDirect(C,null,R,d,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,a.setRenderTarget(w.map),a.clear(),a.renderBufferDirect(C,null,R,f,v,null)}function M(w,C,R,b){let _=null;const D=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)_=D;else if(_=R.isPointLight===!0?l:r,a.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const F=_.uuid,I=C.uuid;let O=c[F];O===void 0&&(O={},c[F]=O);let q=O[I];q===void 0&&(q=_.clone(),O[I]=q,C.addEventListener("dispose",E)),_=q}if(_.visible=C.visible,_.wireframe=C.wireframe,b===_i?_.side=C.shadowSide!==null?C.shadowSide:C.side:_.side=C.shadowSide!==null?C.shadowSide:u[C.side],_.alphaMap=C.alphaMap,_.alphaTest=C.alphaTest,_.map=C.map,_.clipShadows=C.clipShadows,_.clippingPlanes=C.clippingPlanes,_.clipIntersection=C.clipIntersection,_.displacementMap=C.displacementMap,_.displacementScale=C.displacementScale,_.displacementBias=C.displacementBias,_.wireframeLinewidth=C.wireframeLinewidth,_.linewidth=C.linewidth,R.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const F=a.properties.get(_);F.light=R}return _}function S(w,C,R,b,_){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&_===_i)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);const I=e.update(w),O=w.material;if(Array.isArray(O)){const q=I.groups;for(let V=0,$=q.length;V<$;V++){const W=q[V],ce=O[W.materialIndex];if(ce&&ce.visible){const pe=M(w,ce,b,_);w.onBeforeShadow(a,w,C,R,I,pe,W),a.renderBufferDirect(R,null,I,pe,w,W),w.onAfterShadow(a,w,C,R,I,pe,W)}}}else if(O.visible){const q=M(w,O,b,_);w.onBeforeShadow(a,w,C,R,I,q,null),a.renderBufferDirect(R,null,I,q,w,null),w.onAfterShadow(a,w,C,R,I,q,null)}}const F=w.children;for(let I=0,O=F.length;I<O;I++)S(F[I],C,R,b,_)}function E(w){w.target.removeEventListener("dispose",E);for(const R in c){const b=c[R],_=w.target.uuid;_ in b&&(b[_].dispose(),delete b[_])}}}const ag={[Mo]:So,[_o]:To,[bo]:Ao,[Fn]:wo,[So]:Mo,[To]:_o,[Ao]:bo,[wo]:Fn};function og(a,e){function t(){let B=!1;const de=new mt;let K=null;const Q=new mt(0,0,0,0);return{setMask:function(xe){K!==xe&&!B&&(a.colorMask(xe,xe,xe,xe),K=xe)},setLocked:function(xe){B=xe},setClear:function(xe,_e,Ge,ft,Rt){Rt===!0&&(xe*=ft,_e*=ft,Ge*=ft),de.set(xe,_e,Ge,ft),Q.equals(de)===!1&&(a.clearColor(xe,_e,Ge,ft),Q.copy(de))},reset:function(){B=!1,K=null,Q.set(-1,0,0,0)}}}function i(){let B=!1,de=!1,K=null,Q=null,xe=null;return{setReversed:function(_e){if(de!==_e){const Ge=e.get("EXT_clip_control");de?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT);const ft=xe;xe=null,this.setClear(ft)}de=_e},getReversed:function(){return de},setTest:function(_e){_e?te(a.DEPTH_TEST):Ee(a.DEPTH_TEST)},setMask:function(_e){K!==_e&&!B&&(a.depthMask(_e),K=_e)},setFunc:function(_e){if(de&&(_e=ag[_e]),Q!==_e){switch(_e){case Mo:a.depthFunc(a.NEVER);break;case So:a.depthFunc(a.ALWAYS);break;case _o:a.depthFunc(a.LESS);break;case Fn:a.depthFunc(a.LEQUAL);break;case bo:a.depthFunc(a.EQUAL);break;case wo:a.depthFunc(a.GEQUAL);break;case To:a.depthFunc(a.GREATER);break;case Ao:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}Q=_e}},setLocked:function(_e){B=_e},setClear:function(_e){xe!==_e&&(de&&(_e=1-_e),a.clearDepth(_e),xe=_e)},reset:function(){B=!1,K=null,Q=null,xe=null,de=!1}}}function n(){let B=!1,de=null,K=null,Q=null,xe=null,_e=null,Ge=null,ft=null,Rt=null;return{setTest:function(st){B||(st?te(a.STENCIL_TEST):Ee(a.STENCIL_TEST))},setMask:function(st){de!==st&&!B&&(a.stencilMask(st),de=st)},setFunc:function(st,Jt,pi){(K!==st||Q!==Jt||xe!==pi)&&(a.stencilFunc(st,Jt,pi),K=st,Q=Jt,xe=pi)},setOp:function(st,Jt,pi){(_e!==st||Ge!==Jt||ft!==pi)&&(a.stencilOp(st,Jt,pi),_e=st,Ge=Jt,ft=pi)},setLocked:function(st){B=st},setClear:function(st){Rt!==st&&(a.clearStencil(st),Rt=st)},reset:function(){B=!1,de=null,K=null,Q=null,xe=null,_e=null,Ge=null,ft=null,Rt=null}}}const s=new t,o=new i,r=new n,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,y=null,M=null,S=null,E=null,w=null,C=new ge(0,0,0),R=0,b=!1,_=null,D=null,F=null,I=null,O=null;const q=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,$=0;const W=a.getParameter(a.VERSION);W.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=$>=1):W.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=$>=2);let ce=null,pe={};const ye=a.getParameter(a.SCISSOR_BOX),Ie=a.getParameter(a.VIEWPORT),ze=new mt().fromArray(ye),Z=new mt().fromArray(Ie);function se(B,de,K,Q){const xe=new Uint8Array(4),_e=a.createTexture();a.bindTexture(B,_e),a.texParameteri(B,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(B,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let Ge=0;Ge<K;Ge++)B===a.TEXTURE_3D||B===a.TEXTURE_2D_ARRAY?a.texImage3D(de,0,a.RGBA,1,1,Q,0,a.RGBA,a.UNSIGNED_BYTE,xe):a.texImage2D(de+Ge,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,xe);return _e}const Me={};Me[a.TEXTURE_2D]=se(a.TEXTURE_2D,a.TEXTURE_2D,1),Me[a.TEXTURE_CUBE_MAP]=se(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[a.TEXTURE_2D_ARRAY]=se(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),Me[a.TEXTURE_3D]=se(a.TEXTURE_3D,a.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),r.setClear(0),te(a.DEPTH_TEST),o.setFunc(Fn),$e(!1),Ke(Zr),te(a.CULL_FACE),k(Fi);function te(B){h[B]!==!0&&(a.enable(B),h[B]=!0)}function Ee(B){h[B]!==!1&&(a.disable(B),h[B]=!1)}function we(B,de){return u[B]!==de?(a.bindFramebuffer(B,de),u[B]=de,B===a.DRAW_FRAMEBUFFER&&(u[a.FRAMEBUFFER]=de),B===a.FRAMEBUFFER&&(u[a.DRAW_FRAMEBUFFER]=de),!0):!1}function Be(B,de){let K=f,Q=!1;if(B){K=d.get(de),K===void 0&&(K=[],d.set(de,K));const xe=B.textures;if(K.length!==xe.length||K[0]!==a.COLOR_ATTACHMENT0){for(let _e=0,Ge=xe.length;_e<Ge;_e++)K[_e]=a.COLOR_ATTACHMENT0+_e;K.length=xe.length,Q=!0}}else K[0]!==a.BACK&&(K[0]=a.BACK,Q=!0);Q&&a.drawBuffers(K)}function lt(B){return g!==B?(a.useProgram(B),g=B,!0):!1}const Ye={[$i]:a.FUNC_ADD,[kh]:a.FUNC_SUBTRACT,[Lh]:a.FUNC_REVERSE_SUBTRACT};Ye[Ih]=a.MIN,Ye[Bh]=a.MAX;const tt={[Fh]:a.ZERO,[Uh]:a.ONE,[Nh]:a.SRC_COLOR,[xo]:a.SRC_ALPHA,[Wh]:a.SRC_ALPHA_SATURATE,[Gh]:a.DST_COLOR,[zh]:a.DST_ALPHA,[Oh]:a.ONE_MINUS_SRC_COLOR,[yo]:a.ONE_MINUS_SRC_ALPHA,[Hh]:a.ONE_MINUS_DST_COLOR,[Vh]:a.ONE_MINUS_DST_ALPHA,[Xh]:a.CONSTANT_COLOR,[qh]:a.ONE_MINUS_CONSTANT_COLOR,[Yh]:a.CONSTANT_ALPHA,[Kh]:a.ONE_MINUS_CONSTANT_ALPHA};function k(B,de,K,Q,xe,_e,Ge,ft,Rt,st){if(B===Fi){v===!0&&(Ee(a.BLEND),v=!1);return}if(v===!1&&(te(a.BLEND),v=!0),B!==Dh){if(B!==m||st!==b){if((p!==$i||S!==$i)&&(a.blendEquation(a.FUNC_ADD),p=$i,S=$i),st)switch(B){case wi:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Oe:a.blendFunc(a.ONE,a.ONE);break;case Jr:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case Qr:a.blendFuncSeparate(a.ZERO,a.SRC_COLOR,a.ZERO,a.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case wi:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Oe:a.blendFunc(a.SRC_ALPHA,a.ONE);break;case Jr:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case Qr:a.blendFunc(a.ZERO,a.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}y=null,M=null,E=null,w=null,C.set(0,0,0),R=0,m=B,b=st}return}xe=xe||de,_e=_e||K,Ge=Ge||Q,(de!==p||xe!==S)&&(a.blendEquationSeparate(Ye[de],Ye[xe]),p=de,S=xe),(K!==y||Q!==M||_e!==E||Ge!==w)&&(a.blendFuncSeparate(tt[K],tt[Q],tt[_e],tt[Ge]),y=K,M=Q,E=_e,w=Ge),(ft.equals(C)===!1||Rt!==R)&&(a.blendColor(ft.r,ft.g,ft.b,Rt),C.copy(ft),R=Rt),m=B,b=!1}function xt(B,de){B.side===Ve?Ee(a.CULL_FACE):te(a.CULL_FACE);let K=B.side===Ut;de&&(K=!K),$e(K),B.blending===wi&&B.transparent===!1?k(Fi):k(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),s.setMask(B.colorWrite);const Q=B.stencilWrite;r.setTest(Q),Q&&(r.setMask(B.stencilWriteMask),r.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),r.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ct(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?te(a.SAMPLE_ALPHA_TO_COVERAGE):Ee(a.SAMPLE_ALPHA_TO_COVERAGE)}function $e(B){_!==B&&(B?a.frontFace(a.CW):a.frontFace(a.CCW),_=B)}function Ke(B){B!==Rh?(te(a.CULL_FACE),B!==D&&(B===Zr?a.cullFace(a.BACK):B===Ph?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):Ee(a.CULL_FACE),D=B}function Pe(B){B!==F&&(V&&a.lineWidth(B),F=B)}function ct(B,de,K){B?(te(a.POLYGON_OFFSET_FILL),(I!==de||O!==K)&&(a.polygonOffset(de,K),I=de,O=K)):Ee(a.POLYGON_OFFSET_FILL)}function Ce(B){B?te(a.SCISSOR_TEST):Ee(a.SCISSOR_TEST)}function P(B){B===void 0&&(B=a.TEXTURE0+q-1),ce!==B&&(a.activeTexture(B),ce=B)}function T(B,de,K){K===void 0&&(ce===null?K=a.TEXTURE0+q-1:K=ce);let Q=pe[K];Q===void 0&&(Q={type:void 0,texture:void 0},pe[K]=Q),(Q.type!==B||Q.texture!==de)&&(ce!==K&&(a.activeTexture(K),ce=K),a.bindTexture(B,de||Me[B]),Q.type=B,Q.texture=de)}function z(){const B=pe[ce];B!==void 0&&B.type!==void 0&&(a.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function ee(){try{a.compressedTexImage2D.apply(a,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ne(){try{a.compressedTexImage3D.apply(a,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function L(){try{a.texSubImage2D.apply(a,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Y(){try{a.texSubImage3D.apply(a,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ie(){try{a.compressedTexSubImage2D.apply(a,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function J(){try{a.compressedTexSubImage3D.apply(a,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Se(){try{a.texStorage2D.apply(a,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function j(){try{a.texStorage3D.apply(a,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function le(){try{a.texImage2D.apply(a,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function be(){try{a.texImage3D.apply(a,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ue(B){ze.equals(B)===!1&&(a.scissor(B.x,B.y,B.z,B.w),ze.copy(B))}function re(B){Z.equals(B)===!1&&(a.viewport(B.x,B.y,B.z,B.w),Z.copy(B))}function Le(B,de){let K=c.get(de);K===void 0&&(K=new WeakMap,c.set(de,K));let Q=K.get(B);Q===void 0&&(Q=a.getUniformBlockIndex(de,B.name),K.set(B,Q))}function Re(B,de){const Q=c.get(de).get(B);l.get(de)!==Q&&(a.uniformBlockBinding(de,Q,B.__bindingPointIndex),l.set(de,Q))}function je(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),o.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),h={},ce=null,pe={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,y=null,M=null,S=null,E=null,w=null,C=new ge(0,0,0),R=0,b=!1,_=null,D=null,F=null,I=null,O=null,ze.set(0,0,a.canvas.width,a.canvas.height),Z.set(0,0,a.canvas.width,a.canvas.height),s.reset(),o.reset(),r.reset()}return{buffers:{color:s,depth:o,stencil:r},enable:te,disable:Ee,bindFramebuffer:we,drawBuffers:Be,useProgram:lt,setBlending:k,setMaterial:xt,setFlipSided:$e,setCullFace:Ke,setLineWidth:Pe,setPolygonOffset:ct,setScissorTest:Ce,activeTexture:P,bindTexture:T,unbindTexture:z,compressedTexImage2D:ee,compressedTexImage3D:ne,texImage2D:le,texImage3D:be,updateUBOMapping:Le,uniformBlockBinding:Re,texStorage2D:Se,texStorage3D:j,texSubImage2D:L,texSubImage3D:Y,compressedTexSubImage2D:ie,compressedTexSubImage3D:J,scissor:ue,viewport:re,reset:je}}function rg(a,e,t,i,n,s,o){const r=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new fe,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return f?new OffscreenCanvas(P,T):Ma("canvas")}function v(P,T,z){let ee=1;const ne=Ce(P);if((ne.width>z||ne.height>z)&&(ee=z/Math.max(ne.width,ne.height)),ee<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const L=Math.floor(ee*ne.width),Y=Math.floor(ee*ne.height);u===void 0&&(u=g(L,Y));const ie=T?g(L,Y):u;return ie.width=L,ie.height=Y,ie.getContext("2d").drawImage(P,0,0,L,Y),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+L+"x"+Y+")."),ie}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){a.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?a.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function M(P,T,z,ee,ne=!1){if(P!==null){if(a[P]!==void 0)return a[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let L=T;if(T===a.RED&&(z===a.FLOAT&&(L=a.R32F),z===a.HALF_FLOAT&&(L=a.R16F),z===a.UNSIGNED_BYTE&&(L=a.R8)),T===a.RED_INTEGER&&(z===a.UNSIGNED_BYTE&&(L=a.R8UI),z===a.UNSIGNED_SHORT&&(L=a.R16UI),z===a.UNSIGNED_INT&&(L=a.R32UI),z===a.BYTE&&(L=a.R8I),z===a.SHORT&&(L=a.R16I),z===a.INT&&(L=a.R32I)),T===a.RG&&(z===a.FLOAT&&(L=a.RG32F),z===a.HALF_FLOAT&&(L=a.RG16F),z===a.UNSIGNED_BYTE&&(L=a.RG8)),T===a.RG_INTEGER&&(z===a.UNSIGNED_BYTE&&(L=a.RG8UI),z===a.UNSIGNED_SHORT&&(L=a.RG16UI),z===a.UNSIGNED_INT&&(L=a.RG32UI),z===a.BYTE&&(L=a.RG8I),z===a.SHORT&&(L=a.RG16I),z===a.INT&&(L=a.RG32I)),T===a.RGB_INTEGER&&(z===a.UNSIGNED_BYTE&&(L=a.RGB8UI),z===a.UNSIGNED_SHORT&&(L=a.RGB16UI),z===a.UNSIGNED_INT&&(L=a.RGB32UI),z===a.BYTE&&(L=a.RGB8I),z===a.SHORT&&(L=a.RGB16I),z===a.INT&&(L=a.RGB32I)),T===a.RGBA_INTEGER&&(z===a.UNSIGNED_BYTE&&(L=a.RGBA8UI),z===a.UNSIGNED_SHORT&&(L=a.RGBA16UI),z===a.UNSIGNED_INT&&(L=a.RGBA32UI),z===a.BYTE&&(L=a.RGBA8I),z===a.SHORT&&(L=a.RGBA16I),z===a.INT&&(L=a.RGBA32I)),T===a.RGB&&z===a.UNSIGNED_INT_5_9_9_9_REV&&(L=a.RGB9_E5),T===a.RGBA){const Y=ne?xa:et.getTransfer(ee);z===a.FLOAT&&(L=a.RGBA32F),z===a.HALF_FLOAT&&(L=a.RGBA16F),z===a.UNSIGNED_BYTE&&(L=Y===ot?a.SRGB8_ALPHA8:a.RGBA8),z===a.UNSIGNED_SHORT_4_4_4_4&&(L=a.RGBA4),z===a.UNSIGNED_SHORT_5_5_5_1&&(L=a.RGB5_A1)}return(L===a.R16F||L===a.R32F||L===a.RG16F||L===a.RG32F||L===a.RGBA16F||L===a.RGBA32F)&&e.get("EXT_color_buffer_float"),L}function S(P,T){let z;return P?T===null||T===nn||T===On?z=a.DEPTH24_STENCIL8:T===li?z=a.DEPTH32F_STENCIL8:T===ys&&(z=a.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===nn||T===On?z=a.DEPTH_COMPONENT24:T===li?z=a.DEPTH_COMPONENT32F:T===ys&&(z=a.DEPTH_COMPONENT16),z}function E(P,T){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==qt&&P.minFilter!==Ot?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function w(P){const T=P.target;T.removeEventListener("dispose",w),R(T),T.isVideoTexture&&h.delete(T)}function C(P){const T=P.target;T.removeEventListener("dispose",C),_(T)}function R(P){const T=i.get(P);if(T.__webglInit===void 0)return;const z=P.source,ee=d.get(z);if(ee){const ne=ee[T.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&b(P),Object.keys(ee).length===0&&d.delete(z)}i.remove(P)}function b(P){const T=i.get(P);a.deleteTexture(T.__webglTexture);const z=P.source,ee=d.get(z);delete ee[T.__cacheKey],o.memory.textures--}function _(P){const T=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(T.__webglFramebuffer[ee]))for(let ne=0;ne<T.__webglFramebuffer[ee].length;ne++)a.deleteFramebuffer(T.__webglFramebuffer[ee][ne]);else a.deleteFramebuffer(T.__webglFramebuffer[ee]);T.__webglDepthbuffer&&a.deleteRenderbuffer(T.__webglDepthbuffer[ee])}else{if(Array.isArray(T.__webglFramebuffer))for(let ee=0;ee<T.__webglFramebuffer.length;ee++)a.deleteFramebuffer(T.__webglFramebuffer[ee]);else a.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&a.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&a.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ee=0;ee<T.__webglColorRenderbuffer.length;ee++)T.__webglColorRenderbuffer[ee]&&a.deleteRenderbuffer(T.__webglColorRenderbuffer[ee]);T.__webglDepthRenderbuffer&&a.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const z=P.textures;for(let ee=0,ne=z.length;ee<ne;ee++){const L=i.get(z[ee]);L.__webglTexture&&(a.deleteTexture(L.__webglTexture),o.memory.textures--),i.remove(z[ee])}i.remove(P)}let D=0;function F(){D=0}function I(){const P=D;return P>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+n.maxTextures),D+=1,P}function O(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function q(P,T){const z=i.get(P);if(P.isVideoTexture&&Pe(P),P.isRenderTargetTexture===!1&&P.version>0&&z.__version!==P.version){const ee=P.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(z,P,T);return}}t.bindTexture(a.TEXTURE_2D,z.__webglTexture,a.TEXTURE0+T)}function V(P,T){const z=i.get(P);if(P.version>0&&z.__version!==P.version){Z(z,P,T);return}t.bindTexture(a.TEXTURE_2D_ARRAY,z.__webglTexture,a.TEXTURE0+T)}function $(P,T){const z=i.get(P);if(P.version>0&&z.__version!==P.version){Z(z,P,T);return}t.bindTexture(a.TEXTURE_3D,z.__webglTexture,a.TEXTURE0+T)}function W(P,T){const z=i.get(P);if(P.version>0&&z.__version!==P.version){se(z,P,T);return}t.bindTexture(a.TEXTURE_CUBE_MAP,z.__webglTexture,a.TEXTURE0+T)}const ce={[xs]:a.REPEAT,[Ji]:a.CLAMP_TO_EDGE,[Ro]:a.MIRRORED_REPEAT},pe={[qt]:a.NEAREST,[su]:a.NEAREST_MIPMAP_NEAREST,[Ts]:a.NEAREST_MIPMAP_LINEAR,[Ot]:a.LINEAR,[ka]:a.LINEAR_MIPMAP_NEAREST,[Qi]:a.LINEAR_MIPMAP_LINEAR},ye={[lu]:a.NEVER,[pu]:a.ALWAYS,[cu]:a.LESS,[zc]:a.LEQUAL,[hu]:a.EQUAL,[fu]:a.GEQUAL,[uu]:a.GREATER,[du]:a.NOTEQUAL};function Ie(P,T){if(T.type===li&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Ot||T.magFilter===ka||T.magFilter===Ts||T.magFilter===Qi||T.minFilter===Ot||T.minFilter===ka||T.minFilter===Ts||T.minFilter===Qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(P,a.TEXTURE_WRAP_S,ce[T.wrapS]),a.texParameteri(P,a.TEXTURE_WRAP_T,ce[T.wrapT]),(P===a.TEXTURE_3D||P===a.TEXTURE_2D_ARRAY)&&a.texParameteri(P,a.TEXTURE_WRAP_R,ce[T.wrapR]),a.texParameteri(P,a.TEXTURE_MAG_FILTER,pe[T.magFilter]),a.texParameteri(P,a.TEXTURE_MIN_FILTER,pe[T.minFilter]),T.compareFunction&&(a.texParameteri(P,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(P,a.TEXTURE_COMPARE_FUNC,ye[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===qt||T.minFilter!==Ts&&T.minFilter!==Qi||T.type===li&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");a.texParameterf(P,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ze(P,T){let z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",w));const ee=T.source;let ne=d.get(ee);ne===void 0&&(ne={},d.set(ee,ne));const L=O(T);if(L!==P.__cacheKey){ne[L]===void 0&&(ne[L]={texture:a.createTexture(),usedTimes:0},o.memory.textures++,z=!0),ne[L].usedTimes++;const Y=ne[P.__cacheKey];Y!==void 0&&(ne[P.__cacheKey].usedTimes--,Y.usedTimes===0&&b(T)),P.__cacheKey=L,P.__webglTexture=ne[L].texture}return z}function Z(P,T,z){let ee=a.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ee=a.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ee=a.TEXTURE_3D);const ne=ze(P,T),L=T.source;t.bindTexture(ee,P.__webglTexture,a.TEXTURE0+z);const Y=i.get(L);if(L.version!==Y.__version||ne===!0){t.activeTexture(a.TEXTURE0+z);const ie=et.getPrimaries(et.workingColorSpace),J=T.colorSpace===Bi?null:et.getPrimaries(T.colorSpace),Se=T.colorSpace===Bi||ie===J?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,T.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,T.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let j=v(T.image,!1,n.maxTextureSize);j=ct(T,j);const le=s.convert(T.format,T.colorSpace),be=s.convert(T.type);let ue=M(T.internalFormat,le,be,T.colorSpace,T.isVideoTexture);Ie(ee,T);let re;const Le=T.mipmaps,Re=T.isVideoTexture!==!0,je=Y.__version===void 0||ne===!0,B=L.dataReady,de=E(T,j);if(T.isDepthTexture)ue=S(T.format===zn,T.type),je&&(Re?t.texStorage2D(a.TEXTURE_2D,1,ue,j.width,j.height):t.texImage2D(a.TEXTURE_2D,0,ue,j.width,j.height,0,le,be,null));else if(T.isDataTexture)if(Le.length>0){Re&&je&&t.texStorage2D(a.TEXTURE_2D,de,ue,Le[0].width,Le[0].height);for(let K=0,Q=Le.length;K<Q;K++)re=Le[K],Re?B&&t.texSubImage2D(a.TEXTURE_2D,K,0,0,re.width,re.height,le,be,re.data):t.texImage2D(a.TEXTURE_2D,K,ue,re.width,re.height,0,le,be,re.data);T.generateMipmaps=!1}else Re?(je&&t.texStorage2D(a.TEXTURE_2D,de,ue,j.width,j.height),B&&t.texSubImage2D(a.TEXTURE_2D,0,0,0,j.width,j.height,le,be,j.data)):t.texImage2D(a.TEXTURE_2D,0,ue,j.width,j.height,0,le,be,j.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Re&&je&&t.texStorage3D(a.TEXTURE_2D_ARRAY,de,ue,Le[0].width,Le[0].height,j.depth);for(let K=0,Q=Le.length;K<Q;K++)if(re=Le[K],T.format!==Xt)if(le!==null)if(Re){if(B)if(T.layerUpdates.size>0){const xe=Ul(re.width,re.height,T.format,T.type);for(const _e of T.layerUpdates){const Ge=re.data.subarray(_e*xe/re.data.BYTES_PER_ELEMENT,(_e+1)*xe/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,K,0,0,_e,re.width,re.height,1,le,Ge)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,K,0,0,0,re.width,re.height,j.depth,le,re.data)}else t.compressedTexImage3D(a.TEXTURE_2D_ARRAY,K,ue,re.width,re.height,j.depth,0,re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?B&&t.texSubImage3D(a.TEXTURE_2D_ARRAY,K,0,0,0,re.width,re.height,j.depth,le,be,re.data):t.texImage3D(a.TEXTURE_2D_ARRAY,K,ue,re.width,re.height,j.depth,0,le,be,re.data)}else{Re&&je&&t.texStorage2D(a.TEXTURE_2D,de,ue,Le[0].width,Le[0].height);for(let K=0,Q=Le.length;K<Q;K++)re=Le[K],T.format!==Xt?le!==null?Re?B&&t.compressedTexSubImage2D(a.TEXTURE_2D,K,0,0,re.width,re.height,le,re.data):t.compressedTexImage2D(a.TEXTURE_2D,K,ue,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?B&&t.texSubImage2D(a.TEXTURE_2D,K,0,0,re.width,re.height,le,be,re.data):t.texImage2D(a.TEXTURE_2D,K,ue,re.width,re.height,0,le,be,re.data)}else if(T.isDataArrayTexture)if(Re){if(je&&t.texStorage3D(a.TEXTURE_2D_ARRAY,de,ue,j.width,j.height,j.depth),B)if(T.layerUpdates.size>0){const K=Ul(j.width,j.height,T.format,T.type);for(const Q of T.layerUpdates){const xe=j.data.subarray(Q*K/j.data.BYTES_PER_ELEMENT,(Q+1)*K/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,Q,j.width,j.height,1,le,be,xe)}T.clearLayerUpdates()}else t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,le,be,j.data)}else t.texImage3D(a.TEXTURE_2D_ARRAY,0,ue,j.width,j.height,j.depth,0,le,be,j.data);else if(T.isData3DTexture)Re?(je&&t.texStorage3D(a.TEXTURE_3D,de,ue,j.width,j.height,j.depth),B&&t.texSubImage3D(a.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,le,be,j.data)):t.texImage3D(a.TEXTURE_3D,0,ue,j.width,j.height,j.depth,0,le,be,j.data);else if(T.isFramebufferTexture){if(je)if(Re)t.texStorage2D(a.TEXTURE_2D,de,ue,j.width,j.height);else{let K=j.width,Q=j.height;for(let xe=0;xe<de;xe++)t.texImage2D(a.TEXTURE_2D,xe,ue,K,Q,0,le,be,null),K>>=1,Q>>=1}}else if(Le.length>0){if(Re&&je){const K=Ce(Le[0]);t.texStorage2D(a.TEXTURE_2D,de,ue,K.width,K.height)}for(let K=0,Q=Le.length;K<Q;K++)re=Le[K],Re?B&&t.texSubImage2D(a.TEXTURE_2D,K,0,0,le,be,re):t.texImage2D(a.TEXTURE_2D,K,ue,le,be,re);T.generateMipmaps=!1}else if(Re){if(je){const K=Ce(j);t.texStorage2D(a.TEXTURE_2D,de,ue,K.width,K.height)}B&&t.texSubImage2D(a.TEXTURE_2D,0,0,0,le,be,j)}else t.texImage2D(a.TEXTURE_2D,0,ue,le,be,j);m(T)&&p(ee),Y.__version=L.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function se(P,T,z){if(T.image.length!==6)return;const ee=ze(P,T),ne=T.source;t.bindTexture(a.TEXTURE_CUBE_MAP,P.__webglTexture,a.TEXTURE0+z);const L=i.get(ne);if(ne.version!==L.__version||ee===!0){t.activeTexture(a.TEXTURE0+z);const Y=et.getPrimaries(et.workingColorSpace),ie=T.colorSpace===Bi?null:et.getPrimaries(T.colorSpace),J=T.colorSpace===Bi||Y===ie?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,T.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,T.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const Se=T.isCompressedTexture||T.image[0].isCompressedTexture,j=T.image[0]&&T.image[0].isDataTexture,le=[];for(let Q=0;Q<6;Q++)!Se&&!j?le[Q]=v(T.image[Q],!0,n.maxCubemapSize):le[Q]=j?T.image[Q].image:T.image[Q],le[Q]=ct(T,le[Q]);const be=le[0],ue=s.convert(T.format,T.colorSpace),re=s.convert(T.type),Le=M(T.internalFormat,ue,re,T.colorSpace),Re=T.isVideoTexture!==!0,je=L.__version===void 0||ee===!0,B=ne.dataReady;let de=E(T,be);Ie(a.TEXTURE_CUBE_MAP,T);let K;if(Se){Re&&je&&t.texStorage2D(a.TEXTURE_CUBE_MAP,de,Le,be.width,be.height);for(let Q=0;Q<6;Q++){K=le[Q].mipmaps;for(let xe=0;xe<K.length;xe++){const _e=K[xe];T.format!==Xt?ue!==null?Re?B&&t.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe,0,0,_e.width,_e.height,ue,_e.data):t.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe,Le,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?B&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe,0,0,_e.width,_e.height,ue,re,_e.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe,Le,_e.width,_e.height,0,ue,re,_e.data)}}}else{if(K=T.mipmaps,Re&&je){K.length>0&&de++;const Q=Ce(le[0]);t.texStorage2D(a.TEXTURE_CUBE_MAP,de,Le,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(j){Re?B&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,le[Q].width,le[Q].height,ue,re,le[Q].data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Le,le[Q].width,le[Q].height,0,ue,re,le[Q].data);for(let xe=0;xe<K.length;xe++){const Ge=K[xe].image[Q].image;Re?B&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe+1,0,0,Ge.width,Ge.height,ue,re,Ge.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe+1,Le,Ge.width,Ge.height,0,ue,re,Ge.data)}}else{Re?B&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ue,re,le[Q]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Le,ue,re,le[Q]);for(let xe=0;xe<K.length;xe++){const _e=K[xe];Re?B&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe+1,0,0,ue,re,_e.image[Q]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe+1,Le,ue,re,_e.image[Q])}}}m(T)&&p(a.TEXTURE_CUBE_MAP),L.__version=ne.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Me(P,T,z,ee,ne,L){const Y=s.convert(z.format,z.colorSpace),ie=s.convert(z.type),J=M(z.internalFormat,Y,ie,z.colorSpace),Se=i.get(T),j=i.get(z);if(j.__renderTarget=T,!Se.__hasExternalTextures){const le=Math.max(1,T.width>>L),be=Math.max(1,T.height>>L);ne===a.TEXTURE_3D||ne===a.TEXTURE_2D_ARRAY?t.texImage3D(ne,L,J,le,be,T.depth,0,Y,ie,null):t.texImage2D(ne,L,J,le,be,0,Y,ie,null)}t.bindFramebuffer(a.FRAMEBUFFER,P),Ke(T)?r.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,ee,ne,j.__webglTexture,0,$e(T)):(ne===a.TEXTURE_2D||ne>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,ee,ne,j.__webglTexture,L),t.bindFramebuffer(a.FRAMEBUFFER,null)}function te(P,T,z){if(a.bindRenderbuffer(a.RENDERBUFFER,P),T.depthBuffer){const ee=T.depthTexture,ne=ee&&ee.isDepthTexture?ee.type:null,L=S(T.stencilBuffer,ne),Y=T.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,ie=$e(T);Ke(T)?r.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,ie,L,T.width,T.height):z?a.renderbufferStorageMultisample(a.RENDERBUFFER,ie,L,T.width,T.height):a.renderbufferStorage(a.RENDERBUFFER,L,T.width,T.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,Y,a.RENDERBUFFER,P)}else{const ee=T.textures;for(let ne=0;ne<ee.length;ne++){const L=ee[ne],Y=s.convert(L.format,L.colorSpace),ie=s.convert(L.type),J=M(L.internalFormat,Y,ie,L.colorSpace),Se=$e(T);z&&Ke(T)===!1?a.renderbufferStorageMultisample(a.RENDERBUFFER,Se,J,T.width,T.height):Ke(T)?r.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Se,J,T.width,T.height):a.renderbufferStorage(a.RENDERBUFFER,J,T.width,T.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function Ee(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(a.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ee=i.get(T.depthTexture);ee.__renderTarget=T,(!ee.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),q(T.depthTexture,0);const ne=ee.__webglTexture,L=$e(T);if(T.depthTexture.format===Dn)Ke(T)?r.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,ne,0,L):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,ne,0);else if(T.depthTexture.format===zn)Ke(T)?r.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,ne,0,L):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function we(P){const T=i.get(P),z=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const ee=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ee){const ne=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ee.removeEventListener("dispose",ne)};ee.addEventListener("dispose",ne),T.__depthDisposeCallback=ne}T.__boundDepthTexture=ee}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Ee(T.__webglFramebuffer,P)}else if(z){T.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(a.FRAMEBUFFER,T.__webglFramebuffer[ee]),T.__webglDepthbuffer[ee]===void 0)T.__webglDepthbuffer[ee]=a.createRenderbuffer(),te(T.__webglDepthbuffer[ee],P,!1);else{const ne=P.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,L=T.__webglDepthbuffer[ee];a.bindRenderbuffer(a.RENDERBUFFER,L),a.framebufferRenderbuffer(a.FRAMEBUFFER,ne,a.RENDERBUFFER,L)}}else if(t.bindFramebuffer(a.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=a.createRenderbuffer(),te(T.__webglDepthbuffer,P,!1);else{const ee=P.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,ne=T.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,ne),a.framebufferRenderbuffer(a.FRAMEBUFFER,ee,a.RENDERBUFFER,ne)}t.bindFramebuffer(a.FRAMEBUFFER,null)}function Be(P,T,z){const ee=i.get(P);T!==void 0&&Me(ee.__webglFramebuffer,P,P.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),z!==void 0&&we(P)}function lt(P){const T=P.texture,z=i.get(P),ee=i.get(T);P.addEventListener("dispose",C);const ne=P.textures,L=P.isWebGLCubeRenderTarget===!0,Y=ne.length>1;if(Y||(ee.__webglTexture===void 0&&(ee.__webglTexture=a.createTexture()),ee.__version=T.version,o.memory.textures++),L){z.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer[ie]=[];for(let J=0;J<T.mipmaps.length;J++)z.__webglFramebuffer[ie][J]=a.createFramebuffer()}else z.__webglFramebuffer[ie]=a.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer=[];for(let ie=0;ie<T.mipmaps.length;ie++)z.__webglFramebuffer[ie]=a.createFramebuffer()}else z.__webglFramebuffer=a.createFramebuffer();if(Y)for(let ie=0,J=ne.length;ie<J;ie++){const Se=i.get(ne[ie]);Se.__webglTexture===void 0&&(Se.__webglTexture=a.createTexture(),o.memory.textures++)}if(P.samples>0&&Ke(P)===!1){z.__webglMultisampledFramebuffer=a.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(a.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ie=0;ie<ne.length;ie++){const J=ne[ie];z.__webglColorRenderbuffer[ie]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,z.__webglColorRenderbuffer[ie]);const Se=s.convert(J.format,J.colorSpace),j=s.convert(J.type),le=M(J.internalFormat,Se,j,J.colorSpace,P.isXRRenderTarget===!0),be=$e(P);a.renderbufferStorageMultisample(a.RENDERBUFFER,be,le,P.width,P.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+ie,a.RENDERBUFFER,z.__webglColorRenderbuffer[ie])}a.bindRenderbuffer(a.RENDERBUFFER,null),P.depthBuffer&&(z.__webglDepthRenderbuffer=a.createRenderbuffer(),te(z.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(a.FRAMEBUFFER,null)}}if(L){t.bindTexture(a.TEXTURE_CUBE_MAP,ee.__webglTexture),Ie(a.TEXTURE_CUBE_MAP,T);for(let ie=0;ie<6;ie++)if(T.mipmaps&&T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)Me(z.__webglFramebuffer[ie][J],P,T,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+ie,J);else Me(z.__webglFramebuffer[ie],P,T,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);m(T)&&p(a.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Y){for(let ie=0,J=ne.length;ie<J;ie++){const Se=ne[ie],j=i.get(Se);t.bindTexture(a.TEXTURE_2D,j.__webglTexture),Ie(a.TEXTURE_2D,Se),Me(z.__webglFramebuffer,P,Se,a.COLOR_ATTACHMENT0+ie,a.TEXTURE_2D,0),m(Se)&&p(a.TEXTURE_2D)}t.unbindTexture()}else{let ie=a.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ie=P.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),t.bindTexture(ie,ee.__webglTexture),Ie(ie,T),T.mipmaps&&T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)Me(z.__webglFramebuffer[J],P,T,a.COLOR_ATTACHMENT0,ie,J);else Me(z.__webglFramebuffer,P,T,a.COLOR_ATTACHMENT0,ie,0);m(T)&&p(ie),t.unbindTexture()}P.depthBuffer&&we(P)}function Ye(P){const T=P.textures;for(let z=0,ee=T.length;z<ee;z++){const ne=T[z];if(m(ne)){const L=y(P),Y=i.get(ne).__webglTexture;t.bindTexture(L,Y),p(L),t.unbindTexture()}}}const tt=[],k=[];function xt(P){if(P.samples>0){if(Ke(P)===!1){const T=P.textures,z=P.width,ee=P.height;let ne=a.COLOR_BUFFER_BIT;const L=P.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Y=i.get(P),ie=T.length>1;if(ie)for(let J=0;J<T.length;J++)t.bindFramebuffer(a.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+J,a.RENDERBUFFER,null),t.bindFramebuffer(a.FRAMEBUFFER,Y.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+J,a.TEXTURE_2D,null,0);t.bindFramebuffer(a.READ_FRAMEBUFFER,Y.__webglMultisampledFramebuffer),t.bindFramebuffer(a.DRAW_FRAMEBUFFER,Y.__webglFramebuffer);for(let J=0;J<T.length;J++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ne|=a.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ne|=a.STENCIL_BUFFER_BIT)),ie){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,Y.__webglColorRenderbuffer[J]);const Se=i.get(T[J]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,Se,0)}a.blitFramebuffer(0,0,z,ee,0,0,z,ee,ne,a.NEAREST),l===!0&&(tt.length=0,k.length=0,tt.push(a.COLOR_ATTACHMENT0+J),P.depthBuffer&&P.resolveDepthBuffer===!1&&(tt.push(L),k.push(L),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,k)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,tt))}if(t.bindFramebuffer(a.READ_FRAMEBUFFER,null),t.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),ie)for(let J=0;J<T.length;J++){t.bindFramebuffer(a.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+J,a.RENDERBUFFER,Y.__webglColorRenderbuffer[J]);const Se=i.get(T[J]).__webglTexture;t.bindFramebuffer(a.FRAMEBUFFER,Y.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+J,a.TEXTURE_2D,Se,0)}t.bindFramebuffer(a.DRAW_FRAMEBUFFER,Y.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const T=P.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[T])}}}function $e(P){return Math.min(n.maxSamples,P.samples)}function Ke(P){const T=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Pe(P){const T=o.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function ct(P,T){const z=P.colorSpace,ee=P.format,ne=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||z!==Vn&&z!==Bi&&(et.getTransfer(z)===ot?(ee!==Xt||ne!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),T}function Ce(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=F,this.setTexture2D=q,this.setTexture2DArray=V,this.setTexture3D=$,this.setTextureCube=W,this.rebindTextures=Be,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=Ye,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=Ke}function lg(a,e){function t(i,n=Bi){let s;const o=et.getTransfer(n);if(i===ui)return a.UNSIGNED_BYTE;if(i===vr)return a.UNSIGNED_SHORT_4_4_4_4;if(i===xr)return a.UNSIGNED_SHORT_5_5_5_1;if(i===kc)return a.UNSIGNED_INT_5_9_9_9_REV;if(i===Pc)return a.BYTE;if(i===Dc)return a.SHORT;if(i===ys)return a.UNSIGNED_SHORT;if(i===gr)return a.INT;if(i===nn)return a.UNSIGNED_INT;if(i===li)return a.FLOAT;if(i===Yn)return a.HALF_FLOAT;if(i===Lc)return a.ALPHA;if(i===Ic)return a.RGB;if(i===Xt)return a.RGBA;if(i===Bc)return a.LUMINANCE;if(i===Fc)return a.LUMINANCE_ALPHA;if(i===Dn)return a.DEPTH_COMPONENT;if(i===zn)return a.DEPTH_STENCIL;if(i===yr)return a.RED;if(i===Mr)return a.RED_INTEGER;if(i===Uc)return a.RG;if(i===Sr)return a.RG_INTEGER;if(i===_r)return a.RGBA_INTEGER;if(i===ha||i===ua||i===da||i===fa)if(o===ot)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ha)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ua)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===da)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ha)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ua)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===da)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Po||i===Do||i===ko||i===Lo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Po)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Do)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ko)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Lo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Io||i===Bo||i===Fo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Io||i===Bo)return o===ot?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Fo)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Uo||i===No||i===Oo||i===zo||i===Vo||i===Go||i===Ho||i===Wo||i===Xo||i===qo||i===Yo||i===Ko||i===$o||i===jo)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Uo)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===No)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Oo)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===zo)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Vo)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Go)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ho)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Wo)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xo)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===qo)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Yo)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ko)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$o)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jo)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===pa||i===Zo||i===Jo)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===pa)return o===ot?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Zo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Jo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Nc||i===Qo||i===er||i===tr)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===pa)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Qo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===er)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===tr)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===On?a.UNSIGNED_INT_24_8:a[i]!==void 0?a[i]:null}return{convert:t}}const cg={type:"move"};class fo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new x,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new x),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new x,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new x),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,o=null;const r=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(r.matrix.fromArray(n.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,n.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(n.linearVelocity)):r.hasLinearVelocity=!1,n.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(n.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(cg)))}return r!==null&&(r.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new gt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const hg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ug=`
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

}`;class dg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const n=new kt,s=e.properties.get(n);s.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new We({vertexShader:hg,fragmentShader:ug,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ae(new vt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class fg extends Kn{constructor(e,t){super();const i=this;let n=null,s=1,o=null,r="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const v=new dg,m=t.getContextAttributes();let p=null,y=null;const M=[],S=[],E=new fe;let w=null;const C=new Zt;C.viewport=new mt;const R=new Zt;R.viewport=new mt;const b=[C,R],_=new kd;let D=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let se=M[Z];return se===void 0&&(se=new fo,M[Z]=se),se.getTargetRaySpace()},this.getControllerGrip=function(Z){let se=M[Z];return se===void 0&&(se=new fo,M[Z]=se),se.getGripSpace()},this.getHand=function(Z){let se=M[Z];return se===void 0&&(se=new fo,M[Z]=se),se.getHandSpace()};function I(Z){const se=S.indexOf(Z.inputSource);if(se===-1)return;const Me=M[se];Me!==void 0&&(Me.update(Z.inputSource,Z.frame,c||o),Me.dispatchEvent({type:Z.type,data:Z.inputSource}))}function O(){n.removeEventListener("select",I),n.removeEventListener("selectstart",I),n.removeEventListener("selectend",I),n.removeEventListener("squeeze",I),n.removeEventListener("squeezestart",I),n.removeEventListener("squeezeend",I),n.removeEventListener("end",O),n.removeEventListener("inputsourceschange",q);for(let Z=0;Z<M.length;Z++){const se=S[Z];se!==null&&(S[Z]=null,M[Z].disconnect(se))}D=null,F=null,v.reset(),e.setRenderTarget(p),f=null,d=null,u=null,n=null,y=null,ze.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(Z){if(n=Z,n!==null){if(p=e.getRenderTarget(),n.addEventListener("select",I),n.addEventListener("selectstart",I),n.addEventListener("selectend",I),n.addEventListener("squeeze",I),n.addEventListener("squeezestart",I),n.addEventListener("squeezeend",I),n.addEventListener("end",O),n.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(E),n.enabledFeatures!==void 0&&n.enabledFeatures.includes("layers")){let Me=null,te=null,Ee=null;m.depth&&(Ee=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=m.stencil?zn:Dn,te=m.stencil?On:nn);const we={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:s};u=new XRWebGLBinding(n,t),d=u.createProjectionLayer(we),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ci(d.textureWidth,d.textureHeight,{format:Xt,type:ui,depthTexture:new Qc(d.textureWidth,d.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const Me={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,t,Me),n.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ci(f.framebufferWidth,f.framebufferHeight,{format:Xt,type:ui,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(r),ze.setContext(n),ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function q(Z){for(let se=0;se<Z.removed.length;se++){const Me=Z.removed[se],te=S.indexOf(Me);te>=0&&(S[te]=null,M[te].disconnect(Me))}for(let se=0;se<Z.added.length;se++){const Me=Z.added[se];let te=S.indexOf(Me);if(te===-1){for(let we=0;we<M.length;we++)if(we>=S.length){S.push(Me),te=we;break}else if(S[we]===null){S[we]=Me,te=we;break}if(te===-1)break}const Ee=M[te];Ee&&Ee.connect(Me)}}const V=new x,$=new x;function W(Z,se,Me){V.setFromMatrixPosition(se.matrixWorld),$.setFromMatrixPosition(Me.matrixWorld);const te=V.distanceTo($),Ee=se.projectionMatrix.elements,we=Me.projectionMatrix.elements,Be=Ee[14]/(Ee[10]-1),lt=Ee[14]/(Ee[10]+1),Ye=(Ee[9]+1)/Ee[5],tt=(Ee[9]-1)/Ee[5],k=(Ee[8]-1)/Ee[0],xt=(we[8]+1)/we[0],$e=Be*k,Ke=Be*xt,Pe=te/(-k+xt),ct=Pe*-k;if(se.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(ct),Z.translateZ(Pe),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ee[10]===-1)Z.projectionMatrix.copy(se.projectionMatrix),Z.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{const Ce=Be+Pe,P=lt+Pe,T=$e-ct,z=Ke+(te-ct),ee=Ye*lt/P*Ce,ne=tt*lt/P*Ce;Z.projectionMatrix.makePerspective(T,z,ee,ne,Ce,P),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ce(Z,se){se===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(se.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(n===null)return;let se=Z.near,Me=Z.far;v.texture!==null&&(v.depthNear>0&&(se=v.depthNear),v.depthFar>0&&(Me=v.depthFar)),_.near=R.near=C.near=se,_.far=R.far=C.far=Me,(D!==_.near||F!==_.far)&&(n.updateRenderState({depthNear:_.near,depthFar:_.far}),D=_.near,F=_.far),C.layers.mask=Z.layers.mask|2,R.layers.mask=Z.layers.mask|4,_.layers.mask=C.layers.mask|R.layers.mask;const te=Z.parent,Ee=_.cameras;ce(_,te);for(let we=0;we<Ee.length;we++)ce(Ee[we],te);Ee.length===2?W(_,C,R):_.projectionMatrix.copy(C.projectionMatrix),pe(Z,_,te)};function pe(Z,se,Me){Me===null?Z.matrix.copy(se.matrixWorld):(Z.matrix.copy(Me.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(se.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(se.projectionMatrix),Z.projectionMatrixInverse.copy(se.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ms*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let ye=null;function Ie(Z,se){if(h=se.getViewerPose(c||o),g=se,h!==null){const Me=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let te=!1;Me.length!==_.cameras.length&&(_.cameras.length=0,te=!0);for(let we=0;we<Me.length;we++){const Be=Me[we];let lt=null;if(f!==null)lt=f.getViewport(Be);else{const tt=u.getViewSubImage(d,Be);lt=tt.viewport,we===0&&(e.setRenderTargetTextures(y,tt.colorTexture,d.ignoreDepthValues?void 0:tt.depthStencilTexture),e.setRenderTarget(y))}let Ye=b[we];Ye===void 0&&(Ye=new Zt,Ye.layers.enable(we),Ye.viewport=new mt,b[we]=Ye),Ye.matrix.fromArray(Be.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(Be.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set(lt.x,lt.y,lt.width,lt.height),we===0&&(_.matrix.copy(Ye.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),te===!0&&_.cameras.push(Ye)}const Ee=n.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")){const we=u.getDepthInformation(Me[0]);we&&we.isValid&&we.texture&&v.init(e,we,n.renderState)}}for(let Me=0;Me<M.length;Me++){const te=S[Me],Ee=M[Me];te!==null&&Ee!==void 0&&Ee.update(te,se,c||o)}ye&&ye(Z,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),g=null}const ze=new ah;ze.setAnimationLoop(Ie),this.setAnimationLoop=function(Z){ye=Z},this.dispose=function(){}}}const qi=new Et,pg=new Xe;function mg(a,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Yc(a)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,y,M,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&r(m,p)):p.isPointsMaterial?l(m,p,y,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ut&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ut&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=e.get(p),M=y.envMap,S=y.envMapRotation;M&&(m.envMap.value=M,qi.copy(S),qi.x*=-1,qi.y*=-1,qi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),m.envMapRotation.value.setFromMatrix4(pg.makeRotationFromEuler(qi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function r(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ut&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function gg(a,e,t,i){let n={},s={},o=[];const r=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){const S=M.program;i.uniformBlockBinding(y,S)}function c(y,M){let S=n[y.id];S===void 0&&(g(y),S=h(y),n[y.id]=S,y.addEventListener("dispose",m));const E=M.program;i.updateUBOMapping(y,E);const w=e.render.frame;s[y.id]!==w&&(d(y),s[y.id]=w)}function h(y){const M=u();y.__bindingPointIndex=M;const S=a.createBuffer(),E=y.__size,w=y.usage;return a.bindBuffer(a.UNIFORM_BUFFER,S),a.bufferData(a.UNIFORM_BUFFER,E,w),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,M,S),S}function u(){for(let y=0;y<r;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const M=n[y.id],S=y.uniforms,E=y.__cache;a.bindBuffer(a.UNIFORM_BUFFER,M);for(let w=0,C=S.length;w<C;w++){const R=Array.isArray(S[w])?S[w]:[S[w]];for(let b=0,_=R.length;b<_;b++){const D=R[b];if(f(D,w,b,E)===!0){const F=D.__offset,I=Array.isArray(D.value)?D.value:[D.value];let O=0;for(let q=0;q<I.length;q++){const V=I[q],$=v(V);typeof V=="number"||typeof V=="boolean"?(D.__data[0]=V,a.bufferSubData(a.UNIFORM_BUFFER,F+O,D.__data)):V.isMatrix3?(D.__data[0]=V.elements[0],D.__data[1]=V.elements[1],D.__data[2]=V.elements[2],D.__data[3]=0,D.__data[4]=V.elements[3],D.__data[5]=V.elements[4],D.__data[6]=V.elements[5],D.__data[7]=0,D.__data[8]=V.elements[6],D.__data[9]=V.elements[7],D.__data[10]=V.elements[8],D.__data[11]=0):(V.toArray(D.__data,O),O+=$.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,F,D.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function f(y,M,S,E){const w=y.value,C=M+"_"+S;if(E[C]===void 0)return typeof w=="number"||typeof w=="boolean"?E[C]=w:E[C]=w.clone(),!0;{const R=E[C];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return E[C]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function g(y){const M=y.uniforms;let S=0;const E=16;for(let C=0,R=M.length;C<R;C++){const b=Array.isArray(M[C])?M[C]:[M[C]];for(let _=0,D=b.length;_<D;_++){const F=b[_],I=Array.isArray(F.value)?F.value:[F.value];for(let O=0,q=I.length;O<q;O++){const V=I[O],$=v(V),W=S%E,ce=W%$.boundary,pe=W+ce;S+=ce,pe!==0&&E-pe<$.storage&&(S+=E-pe),F.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=S,S+=$.storage}}}const w=S%E;return w>0&&(S+=E-w),y.__size=S,y.__cache={},this}function v(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function m(y){const M=y.target;M.removeEventListener("dispose",m);const S=o.indexOf(M.__bindingPointIndex);o.splice(S,1),a.deleteBuffer(n[M.id]),delete n[M.id],delete s[M.id]}function p(){for(const y in n)a.deleteBuffer(n[y]);o=[],n={},s={}}return{bind:l,update:c,dispose:p}}class vg{constructor(e={}){const{canvas:t=Du(),context:i=null,depth:n=!0,stencil:s=!1,alpha:o=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const y=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=jt,this.toneMapping=Ui,this.toneMappingExposure=1;const S=this;let E=!1,w=0,C=0,R=null,b=-1,_=null;const D=new mt,F=new mt;let I=null;const O=new ge(0);let q=0,V=t.width,$=t.height,W=1,ce=null,pe=null;const ye=new mt(0,0,V,$),Ie=new mt(0,0,V,$);let ze=!1;const Z=new Er;let se=!1,Me=!1;this.transmissionResolutionScale=1;const te=new Xe,Ee=new Xe,we=new x,Be=new mt,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ye=!1;function tt(){return R===null?W:1}let k=i;function xt(A,U){return t.getContext(A,U)}try{const A={alpha:!0,depth:n,stencil:s,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${pr}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",_e,!1),k===null){const U="webgl2";if(k=xt(U,A),k===null)throw xt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let $e,Ke,Pe,ct,Ce,P,T,z,ee,ne,L,Y,ie,J,Se,j,le,be,ue,re,Le,Re,je,B;function de(){$e=new Am(k),$e.init(),Re=new lg(k,$e),Ke=new Mm(k,$e,e,Re),Pe=new og(k,$e),Ke.reverseDepthBuffer&&d&&Pe.buffers.depth.setReversed(!0),ct=new Rm(k),Ce=new Y0,P=new rg(k,$e,Pe,Ce,Ke,Re,ct),T=new _m(S),z=new Tm(S),ee=new Bd(k),je=new xm(k,ee),ne=new Em(k,ee,ct,je),L=new Dm(k,ne,ee,ct),ue=new Pm(k,Ke,P),j=new Sm(Ce),Y=new q0(S,T,z,$e,Ke,je,j),ie=new mg(S,Ce),J=new $0,Se=new tg($e),be=new vm(S,T,z,Pe,L,f,l),le=new sg(S,L,Ke),B=new gg(k,ct,Ke,Pe),re=new ym(k,$e,ct),Le=new Cm(k,$e,ct),ct.programs=Y.programs,S.capabilities=Ke,S.extensions=$e,S.properties=Ce,S.renderLists=J,S.shadowMap=le,S.state=Pe,S.info=ct}de();const K=new fg(S,k);this.xr=K,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const A=$e.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=$e.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(A){A!==void 0&&(W=A,this.setSize(V,$,!1))},this.getSize=function(A){return A.set(V,$)},this.setSize=function(A,U,H=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=A,$=U,t.width=Math.floor(A*W),t.height=Math.floor(U*W),H===!0&&(t.style.width=A+"px",t.style.height=U+"px"),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(V*W,$*W).floor()},this.setDrawingBufferSize=function(A,U,H){V=A,$=U,W=H,t.width=Math.floor(A*H),t.height=Math.floor(U*H),this.setViewport(0,0,A,U)},this.getCurrentViewport=function(A){return A.copy(D)},this.getViewport=function(A){return A.copy(ye)},this.setViewport=function(A,U,H,X){A.isVector4?ye.set(A.x,A.y,A.z,A.w):ye.set(A,U,H,X),Pe.viewport(D.copy(ye).multiplyScalar(W).round())},this.getScissor=function(A){return A.copy(Ie)},this.setScissor=function(A,U,H,X){A.isVector4?Ie.set(A.x,A.y,A.z,A.w):Ie.set(A,U,H,X),Pe.scissor(F.copy(Ie).multiplyScalar(W).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(A){Pe.setScissorTest(ze=A)},this.setOpaqueSort=function(A){ce=A},this.setTransparentSort=function(A){pe=A},this.getClearColor=function(A){return A.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor.apply(be,arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha.apply(be,arguments)},this.clear=function(A=!0,U=!0,H=!0){let X=0;if(A){let N=!1;if(R!==null){const oe=R.texture.format;N=oe===_r||oe===Sr||oe===Mr}if(N){const oe=R.texture.type,ve=oe===ui||oe===nn||oe===ys||oe===On||oe===vr||oe===xr,Te=be.getClearColor(),Ae=be.getClearAlpha(),Fe=Te.r,Ue=Te.g,De=Te.b;ve?(g[0]=Fe,g[1]=Ue,g[2]=De,g[3]=Ae,k.clearBufferuiv(k.COLOR,0,g)):(v[0]=Fe,v[1]=Ue,v[2]=De,v[3]=Ae,k.clearBufferiv(k.COLOR,0,v))}else X|=k.COLOR_BUFFER_BIT}U&&(X|=k.DEPTH_BUFFER_BIT),H&&(X|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),be.dispose(),J.dispose(),Se.dispose(),Ce.dispose(),T.dispose(),z.dispose(),L.dispose(),je.dispose(),B.dispose(),Y.dispose(),K.dispose(),K.removeEventListener("sessionstart",Wr),K.removeEventListener("sessionend",Xr),Oi.stop()};function Q(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function xe(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const A=ct.autoReset,U=le.enabled,H=le.autoUpdate,X=le.needsUpdate,N=le.type;de(),ct.autoReset=A,le.enabled=U,le.autoUpdate=H,le.needsUpdate=X,le.type=N}function _e(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ge(A){const U=A.target;U.removeEventListener("dispose",Ge),ft(U)}function ft(A){Rt(A),Ce.remove(A)}function Rt(A){const U=Ce.get(A).programs;U!==void 0&&(U.forEach(function(H){Y.releaseProgram(H)}),A.isShaderMaterial&&Y.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,H,X,N,oe){U===null&&(U=lt);const ve=N.isMesh&&N.matrixWorld.determinant()<0,Te=bh(A,U,H,X,N);Pe.setMaterial(X,ve);let Ae=H.index,Fe=1;if(X.wireframe===!0){if(Ae=ne.getWireframeAttribute(H),Ae===void 0)return;Fe=2}const Ue=H.drawRange,De=H.attributes.position;let Je=Ue.start*Fe,it=(Ue.start+Ue.count)*Fe;oe!==null&&(Je=Math.max(Je,oe.start*Fe),it=Math.min(it,(oe.start+oe.count)*Fe)),Ae!==null?(Je=Math.max(Je,0),it=Math.min(it,Ae.count)):De!=null&&(Je=Math.max(Je,0),it=Math.min(it,De.count));const yt=it-Je;if(yt<0||yt===1/0)return;je.setup(N,X,Te,H,Ae);let pt,Qe=re;if(Ae!==null&&(pt=ee.get(Ae),Qe=Le,Qe.setIndex(pt)),N.isMesh)X.wireframe===!0?(Pe.setLineWidth(X.wireframeLinewidth*tt()),Qe.setMode(k.LINES)):Qe.setMode(k.TRIANGLES);else if(N.isLine){let ke=X.linewidth;ke===void 0&&(ke=1),Pe.setLineWidth(ke*tt()),N.isLineSegments?Qe.setMode(k.LINES):N.isLineLoop?Qe.setMode(k.LINE_LOOP):Qe.setMode(k.LINE_STRIP)}else N.isPoints?Qe.setMode(k.POINTS):N.isSprite&&Qe.setMode(k.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Qe.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if($e.get("WEBGL_multi_draw"))Qe.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const ke=N._multiDrawStarts,At=N._multiDrawCounts,nt=N._multiDrawCount,Qt=Ae?ee.get(Ae).bytesPerElement:1,an=Ce.get(X).currentProgram.getUniforms();for(let zt=0;zt<nt;zt++)an.setValue(k,"_gl_DrawID",zt),Qe.render(ke[zt]/Qt,At[zt])}else if(N.isInstancedMesh)Qe.renderInstances(Je,yt,N.count);else if(H.isInstancedBufferGeometry){const ke=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,At=Math.min(H.instanceCount,ke);Qe.renderInstances(Je,yt,At)}else Qe.render(Je,yt)};function st(A,U,H){A.transparent===!0&&A.side===Ve&&A.forceSinglePass===!1?(A.side=Ut,A.needsUpdate=!0,ws(A,U,H),A.side=hi,A.needsUpdate=!0,ws(A,U,H),A.side=Ve):ws(A,U,H)}this.compile=function(A,U,H=null){H===null&&(H=A),p=Se.get(H),p.init(U),M.push(p),H.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),A!==H&&A.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const X=new Set;return A.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const oe=N.material;if(oe)if(Array.isArray(oe))for(let ve=0;ve<oe.length;ve++){const Te=oe[ve];st(Te,H,N),X.add(Te)}else st(oe,H,N),X.add(oe)}),M.pop(),p=null,X},this.compileAsync=function(A,U,H=null){const X=this.compile(A,U,H);return new Promise(N=>{function oe(){if(X.forEach(function(ve){Ce.get(ve).currentProgram.isReady()&&X.delete(ve)}),X.size===0){N(A);return}setTimeout(oe,10)}$e.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let Jt=null;function pi(A){Jt&&Jt(A)}function Wr(){Oi.stop()}function Xr(){Oi.start()}const Oi=new ah;Oi.setAnimationLoop(pi),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(A){Jt=A,K.setAnimationLoop(A),A===null?Oi.stop():Oi.start()},K.addEventListener("sessionstart",Wr),K.addEventListener("sessionend",Xr),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(U),U=K.getCamera()),A.isScene===!0&&A.onBeforeRender(S,A,U,R),p=Se.get(A,M.length),p.init(U),M.push(p),Ee.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Z.setFromProjectionMatrix(Ee),Me=this.localClippingEnabled,se=j.init(this.clippingPlanes,Me),m=J.get(A,y.length),m.init(),y.push(m),K.enabled===!0&&K.isPresenting===!0){const oe=S.xr.getDepthSensingMesh();oe!==null&&Pa(oe,U,-1/0,S.sortObjects)}Pa(A,U,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(ce,pe),Ye=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Ye&&be.addToRenderList(m,A),this.info.render.frame++,se===!0&&j.beginShadows();const H=p.state.shadowsArray;le.render(H,A,U),se===!0&&j.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,N=m.transmissive;if(p.setupLights(),U.isArrayCamera){const oe=U.cameras;if(N.length>0)for(let ve=0,Te=oe.length;ve<Te;ve++){const Ae=oe[ve];Yr(X,N,A,Ae)}Ye&&be.render(A);for(let ve=0,Te=oe.length;ve<Te;ve++){const Ae=oe[ve];qr(m,A,Ae,Ae.viewport)}}else N.length>0&&Yr(X,N,A,U),Ye&&be.render(A),qr(m,A,U);R!==null&&C===0&&(P.updateMultisampleRenderTarget(R),P.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(S,A,U),je.resetDefaultState(),b=-1,_=null,M.pop(),M.length>0?(p=M[M.length-1],se===!0&&j.setGlobalState(S.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Pa(A,U,H,X){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)H=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Z.intersectsSprite(A)){X&&Be.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ee);const ve=L.update(A),Te=A.material;Te.visible&&m.push(A,ve,Te,H,Be.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Z.intersectsObject(A))){const ve=L.update(A),Te=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Be.copy(A.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Be.copy(ve.boundingSphere.center)),Be.applyMatrix4(A.matrixWorld).applyMatrix4(Ee)),Array.isArray(Te)){const Ae=ve.groups;for(let Fe=0,Ue=Ae.length;Fe<Ue;Fe++){const De=Ae[Fe],Je=Te[De.materialIndex];Je&&Je.visible&&m.push(A,ve,Je,H,Be.z,De)}}else Te.visible&&m.push(A,ve,Te,H,Be.z,null)}}const oe=A.children;for(let ve=0,Te=oe.length;ve<Te;ve++)Pa(oe[ve],U,H,X)}function qr(A,U,H,X){const N=A.opaque,oe=A.transmissive,ve=A.transparent;p.setupLightsView(H),se===!0&&j.setGlobalState(S.clippingPlanes,H),X&&Pe.viewport(D.copy(X)),N.length>0&&bs(N,U,H),oe.length>0&&bs(oe,U,H),ve.length>0&&bs(ve,U,H),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function Yr(A,U,H,X){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new ci(1,1,{generateMipmaps:!0,type:$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float")?Yn:ui,minFilter:Qi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));const oe=p.state.transmissionRenderTarget[X.id],ve=X.viewport||D;oe.setSize(ve.z*S.transmissionResolutionScale,ve.w*S.transmissionResolutionScale);const Te=S.getRenderTarget();S.setRenderTarget(oe),S.getClearColor(O),q=S.getClearAlpha(),q<1&&S.setClearColor(16777215,.5),S.clear(),Ye&&be.render(H);const Ae=S.toneMapping;S.toneMapping=Ui;const Fe=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),se===!0&&j.setGlobalState(S.clippingPlanes,X),bs(A,H,X),P.updateMultisampleRenderTarget(oe),P.updateRenderTargetMipmap(oe),$e.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let De=0,Je=U.length;De<Je;De++){const it=U[De],yt=it.object,pt=it.geometry,Qe=it.material,ke=it.group;if(Qe.side===Ve&&yt.layers.test(X.layers)){const At=Qe.side;Qe.side=Ut,Qe.needsUpdate=!0,Kr(yt,H,X,pt,Qe,ke),Qe.side=At,Qe.needsUpdate=!0,Ue=!0}}Ue===!0&&(P.updateMultisampleRenderTarget(oe),P.updateRenderTargetMipmap(oe))}S.setRenderTarget(Te),S.setClearColor(O,q),Fe!==void 0&&(X.viewport=Fe),S.toneMapping=Ae}function bs(A,U,H){const X=U.isScene===!0?U.overrideMaterial:null;for(let N=0,oe=A.length;N<oe;N++){const ve=A[N],Te=ve.object,Ae=ve.geometry,Fe=X===null?ve.material:X,Ue=ve.group;Te.layers.test(H.layers)&&Kr(Te,U,H,Ae,Fe,Ue)}}function Kr(A,U,H,X,N,oe){A.onBeforeRender(S,U,H,X,N,oe),A.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),N.onBeforeRender(S,U,H,X,A,oe),N.transparent===!0&&N.side===Ve&&N.forceSinglePass===!1?(N.side=Ut,N.needsUpdate=!0,S.renderBufferDirect(H,U,X,N,A,oe),N.side=hi,N.needsUpdate=!0,S.renderBufferDirect(H,U,X,N,A,oe),N.side=Ve):S.renderBufferDirect(H,U,X,N,A,oe),A.onAfterRender(S,U,H,X,N,oe)}function ws(A,U,H){U.isScene!==!0&&(U=lt);const X=Ce.get(A),N=p.state.lights,oe=p.state.shadowsArray,ve=N.state.version,Te=Y.getParameters(A,N.state,oe,U,H),Ae=Y.getProgramCacheKey(Te);let Fe=X.programs;X.environment=A.isMeshStandardMaterial?U.environment:null,X.fog=U.fog,X.envMap=(A.isMeshStandardMaterial?z:T).get(A.envMap||X.environment),X.envMapRotation=X.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,Fe===void 0&&(A.addEventListener("dispose",Ge),Fe=new Map,X.programs=Fe);let Ue=Fe.get(Ae);if(Ue!==void 0){if(X.currentProgram===Ue&&X.lightsStateVersion===ve)return jr(A,Te),Ue}else Te.uniforms=Y.getUniforms(A),A.onBeforeCompile(Te,S),Ue=Y.acquireProgram(Te,Ae),Fe.set(Ae,Ue),X.uniforms=Te.uniforms;const De=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(De.clippingPlanes=j.uniform),jr(A,Te),X.needsLights=Th(A),X.lightsStateVersion=ve,X.needsLights&&(De.ambientLightColor.value=N.state.ambient,De.lightProbe.value=N.state.probe,De.directionalLights.value=N.state.directional,De.directionalLightShadows.value=N.state.directionalShadow,De.spotLights.value=N.state.spot,De.spotLightShadows.value=N.state.spotShadow,De.rectAreaLights.value=N.state.rectArea,De.ltc_1.value=N.state.rectAreaLTC1,De.ltc_2.value=N.state.rectAreaLTC2,De.pointLights.value=N.state.point,De.pointLightShadows.value=N.state.pointShadow,De.hemisphereLights.value=N.state.hemi,De.directionalShadowMap.value=N.state.directionalShadowMap,De.directionalShadowMatrix.value=N.state.directionalShadowMatrix,De.spotShadowMap.value=N.state.spotShadowMap,De.spotLightMatrix.value=N.state.spotLightMatrix,De.spotLightMap.value=N.state.spotLightMap,De.pointShadowMap.value=N.state.pointShadowMap,De.pointShadowMatrix.value=N.state.pointShadowMatrix),X.currentProgram=Ue,X.uniformsList=null,Ue}function $r(A){if(A.uniformsList===null){const U=A.currentProgram.getUniforms();A.uniformsList=ma.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function jr(A,U){const H=Ce.get(A);H.outputColorSpace=U.outputColorSpace,H.batching=U.batching,H.batchingColor=U.batchingColor,H.instancing=U.instancing,H.instancingColor=U.instancingColor,H.instancingMorph=U.instancingMorph,H.skinning=U.skinning,H.morphTargets=U.morphTargets,H.morphNormals=U.morphNormals,H.morphColors=U.morphColors,H.morphTargetsCount=U.morphTargetsCount,H.numClippingPlanes=U.numClippingPlanes,H.numIntersection=U.numClipIntersection,H.vertexAlphas=U.vertexAlphas,H.vertexTangents=U.vertexTangents,H.toneMapping=U.toneMapping}function bh(A,U,H,X,N){U.isScene!==!0&&(U=lt),P.resetTextureUnits();const oe=U.fog,ve=X.isMeshStandardMaterial?U.environment:null,Te=R===null?S.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Vn,Ae=(X.isMeshStandardMaterial?z:T).get(X.envMap||ve),Fe=X.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ue=!!H.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),De=!!H.morphAttributes.position,Je=!!H.morphAttributes.normal,it=!!H.morphAttributes.color;let yt=Ui;X.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(yt=S.toneMapping);const pt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Qe=pt!==void 0?pt.length:0,ke=Ce.get(X),At=p.state.lights;if(se===!0&&(Me===!0||A!==_)){const Lt=A===_&&X.id===b;j.setState(X,A,Lt)}let nt=!1;X.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==At.state.version||ke.outputColorSpace!==Te||N.isBatchedMesh&&ke.batching===!1||!N.isBatchedMesh&&ke.batching===!0||N.isBatchedMesh&&ke.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&ke.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&ke.instancing===!1||!N.isInstancedMesh&&ke.instancing===!0||N.isSkinnedMesh&&ke.skinning===!1||!N.isSkinnedMesh&&ke.skinning===!0||N.isInstancedMesh&&ke.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&ke.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&ke.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&ke.instancingMorph===!1&&N.morphTexture!==null||ke.envMap!==Ae||X.fog===!0&&ke.fog!==oe||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==j.numPlanes||ke.numIntersection!==j.numIntersection)||ke.vertexAlphas!==Fe||ke.vertexTangents!==Ue||ke.morphTargets!==De||ke.morphNormals!==Je||ke.morphColors!==it||ke.toneMapping!==yt||ke.morphTargetsCount!==Qe)&&(nt=!0):(nt=!0,ke.__version=X.version);let Qt=ke.currentProgram;nt===!0&&(Qt=ws(X,U,N));let an=!1,zt=!1,jn=!1;const ut=Qt.getUniforms(),Yt=ke.uniforms;if(Pe.useProgram(Qt.program)&&(an=!0,zt=!0,jn=!0),X.id!==b&&(b=X.id,zt=!0),an||_!==A){Pe.buffers.depth.getReversed()?(te.copy(A.projectionMatrix),Lu(te),Iu(te),ut.setValue(k,"projectionMatrix",te)):ut.setValue(k,"projectionMatrix",A.projectionMatrix),ut.setValue(k,"viewMatrix",A.matrixWorldInverse);const Nt=ut.map.cameraPosition;Nt!==void 0&&Nt.setValue(k,we.setFromMatrixPosition(A.matrixWorld)),Ke.logarithmicDepthBuffer&&ut.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ut.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),_!==A&&(_=A,zt=!0,jn=!0)}if(N.isSkinnedMesh){ut.setOptional(k,N,"bindMatrix"),ut.setOptional(k,N,"bindMatrixInverse");const Lt=N.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),ut.setValue(k,"boneTexture",Lt.boneTexture,P))}N.isBatchedMesh&&(ut.setOptional(k,N,"batchingTexture"),ut.setValue(k,"batchingTexture",N._matricesTexture,P),ut.setOptional(k,N,"batchingIdTexture"),ut.setValue(k,"batchingIdTexture",N._indirectTexture,P),ut.setOptional(k,N,"batchingColorTexture"),N._colorsTexture!==null&&ut.setValue(k,"batchingColorTexture",N._colorsTexture,P));const Kt=H.morphAttributes;if((Kt.position!==void 0||Kt.normal!==void 0||Kt.color!==void 0)&&ue.update(N,H,Qt),(zt||ke.receiveShadow!==N.receiveShadow)&&(ke.receiveShadow=N.receiveShadow,ut.setValue(k,"receiveShadow",N.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Yt.envMap.value=Ae,Yt.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&U.environment!==null&&(Yt.envMapIntensity.value=U.environmentIntensity),zt&&(ut.setValue(k,"toneMappingExposure",S.toneMappingExposure),ke.needsLights&&wh(Yt,jn),oe&&X.fog===!0&&ie.refreshFogUniforms(Yt,oe),ie.refreshMaterialUniforms(Yt,X,W,$,p.state.transmissionRenderTarget[A.id]),ma.upload(k,$r(ke),Yt,P)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ma.upload(k,$r(ke),Yt,P),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ut.setValue(k,"center",N.center),ut.setValue(k,"modelViewMatrix",N.modelViewMatrix),ut.setValue(k,"normalMatrix",N.normalMatrix),ut.setValue(k,"modelMatrix",N.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Lt=X.uniformsGroups;for(let Nt=0,Da=Lt.length;Nt<Da;Nt++){const zi=Lt[Nt];B.update(zi,Qt),B.bind(zi,Qt)}}return Qt}function wh(A,U){A.ambientLightColor.needsUpdate=U,A.lightProbe.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function Th(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,U,H){Ce.get(A.texture).__webglTexture=U,Ce.get(A.depthTexture).__webglTexture=H;const X=Ce.get(A);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=H===void 0,X.__autoAllocateDepthBuffer||$e.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,U){const H=Ce.get(A);H.__webglFramebuffer=U,H.__useDefaultFramebuffer=U===void 0};const Ah=k.createFramebuffer();this.setRenderTarget=function(A,U=0,H=0){R=A,w=U,C=H;let X=!0,N=null,oe=!1,ve=!1;if(A){const Ae=Ce.get(A);if(Ae.__useDefaultFramebuffer!==void 0)Pe.bindFramebuffer(k.FRAMEBUFFER,null),X=!1;else if(Ae.__webglFramebuffer===void 0)P.setupRenderTarget(A);else if(Ae.__hasExternalTextures)P.rebindTextures(A,Ce.get(A.texture).__webglTexture,Ce.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const De=A.depthTexture;if(Ae.__boundDepthTexture!==De){if(De!==null&&Ce.has(De)&&(A.width!==De.image.width||A.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(A)}}const Fe=A.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(ve=!0);const Ue=Ce.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ue[U])?N=Ue[U][H]:N=Ue[U],oe=!0):A.samples>0&&P.useMultisampledRTT(A)===!1?N=Ce.get(A).__webglMultisampledFramebuffer:Array.isArray(Ue)?N=Ue[H]:N=Ue,D.copy(A.viewport),F.copy(A.scissor),I=A.scissorTest}else D.copy(ye).multiplyScalar(W).floor(),F.copy(Ie).multiplyScalar(W).floor(),I=ze;if(H!==0&&(N=Ah),Pe.bindFramebuffer(k.FRAMEBUFFER,N)&&X&&Pe.drawBuffers(A,N),Pe.viewport(D),Pe.scissor(F),Pe.setScissorTest(I),oe){const Ae=Ce.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ae.__webglTexture,H)}else if(ve){const Ae=Ce.get(A.texture),Fe=U;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ae.__webglTexture,H,Fe)}else if(A!==null&&H!==0){const Ae=Ce.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ae.__webglTexture,H)}b=-1},this.readRenderTargetPixels=function(A,U,H,X,N,oe,ve){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Ce.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ve!==void 0&&(Te=Te[ve]),Te){Pe.bindFramebuffer(k.FRAMEBUFFER,Te);try{const Ae=A.texture,Fe=Ae.format,Ue=Ae.type;if(!Ke.textureFormatReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ke.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-X&&H>=0&&H<=A.height-N&&k.readPixels(U,H,X,N,Re.convert(Fe),Re.convert(Ue),oe)}finally{const Ae=R!==null?Ce.get(R).__webglFramebuffer:null;Pe.bindFramebuffer(k.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(A,U,H,X,N,oe,ve){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Ce.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ve!==void 0&&(Te=Te[ve]),Te){const Ae=A.texture,Fe=Ae.format,Ue=Ae.type;if(!Ke.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ke.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=A.width-X&&H>=0&&H<=A.height-N){Pe.bindFramebuffer(k.FRAMEBUFFER,Te);const De=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,De),k.bufferData(k.PIXEL_PACK_BUFFER,oe.byteLength,k.STREAM_READ),k.readPixels(U,H,X,N,Re.convert(Fe),Re.convert(Ue),0);const Je=R!==null?Ce.get(R).__webglFramebuffer:null;Pe.bindFramebuffer(k.FRAMEBUFFER,Je);const it=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await ku(k,it,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,De),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,oe),k.deleteBuffer(De),k.deleteSync(it),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,U=null,H=0){A.isTexture!==!0&&(Cn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,A=arguments[1]);const X=Math.pow(2,-H),N=Math.floor(A.image.width*X),oe=Math.floor(A.image.height*X),ve=U!==null?U.x:0,Te=U!==null?U.y:0;P.setTexture2D(A,0),k.copyTexSubImage2D(k.TEXTURE_2D,H,0,0,ve,Te,N,oe),Pe.unbindTexture()};const Eh=k.createFramebuffer(),Ch=k.createFramebuffer();this.copyTextureToTexture=function(A,U,H=null,X=null,N=0,oe=null){A.isTexture!==!0&&(Cn("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,A=arguments[1],U=arguments[2],oe=arguments[3]||0,H=null),oe===null&&(N!==0?(Cn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=N,N=0):oe=0);let ve,Te,Ae,Fe,Ue,De,Je,it,yt;const pt=A.isCompressedTexture?A.mipmaps[oe]:A.image;if(H!==null)ve=H.max.x-H.min.x,Te=H.max.y-H.min.y,Ae=H.isBox3?H.max.z-H.min.z:1,Fe=H.min.x,Ue=H.min.y,De=H.isBox3?H.min.z:0;else{const Kt=Math.pow(2,-N);ve=Math.floor(pt.width*Kt),Te=Math.floor(pt.height*Kt),A.isDataArrayTexture?Ae=pt.depth:A.isData3DTexture?Ae=Math.floor(pt.depth*Kt):Ae=1,Fe=0,Ue=0,De=0}X!==null?(Je=X.x,it=X.y,yt=X.z):(Je=0,it=0,yt=0);const Qe=Re.convert(U.format),ke=Re.convert(U.type);let At;U.isData3DTexture?(P.setTexture3D(U,0),At=k.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(P.setTexture2DArray(U,0),At=k.TEXTURE_2D_ARRAY):(P.setTexture2D(U,0),At=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,U.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,U.unpackAlignment);const nt=k.getParameter(k.UNPACK_ROW_LENGTH),Qt=k.getParameter(k.UNPACK_IMAGE_HEIGHT),an=k.getParameter(k.UNPACK_SKIP_PIXELS),zt=k.getParameter(k.UNPACK_SKIP_ROWS),jn=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,pt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,pt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Fe),k.pixelStorei(k.UNPACK_SKIP_ROWS,Ue),k.pixelStorei(k.UNPACK_SKIP_IMAGES,De);const ut=A.isDataArrayTexture||A.isData3DTexture,Yt=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){const Kt=Ce.get(A),Lt=Ce.get(U),Nt=Ce.get(Kt.__renderTarget),Da=Ce.get(Lt.__renderTarget);Pe.bindFramebuffer(k.READ_FRAMEBUFFER,Nt.__webglFramebuffer),Pe.bindFramebuffer(k.DRAW_FRAMEBUFFER,Da.__webglFramebuffer);for(let zi=0;zi<Ae;zi++)ut&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ce.get(A).__webglTexture,N,De+zi),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ce.get(U).__webglTexture,oe,yt+zi)),k.blitFramebuffer(Fe,Ue,ve,Te,Je,it,ve,Te,k.DEPTH_BUFFER_BIT,k.NEAREST);Pe.bindFramebuffer(k.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(N!==0||A.isRenderTargetTexture||Ce.has(A)){const Kt=Ce.get(A),Lt=Ce.get(U);Pe.bindFramebuffer(k.READ_FRAMEBUFFER,Eh),Pe.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ch);for(let Nt=0;Nt<Ae;Nt++)ut?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Kt.__webglTexture,N,De+Nt):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Kt.__webglTexture,N),Yt?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Lt.__webglTexture,oe,yt+Nt):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Lt.__webglTexture,oe),N!==0?k.blitFramebuffer(Fe,Ue,ve,Te,Je,it,ve,Te,k.COLOR_BUFFER_BIT,k.NEAREST):Yt?k.copyTexSubImage3D(At,oe,Je,it,yt+Nt,Fe,Ue,ve,Te):k.copyTexSubImage2D(At,oe,Je,it,Fe,Ue,ve,Te);Pe.bindFramebuffer(k.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Yt?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(At,oe,Je,it,yt,ve,Te,Ae,Qe,ke,pt.data):U.isCompressedArrayTexture?k.compressedTexSubImage3D(At,oe,Je,it,yt,ve,Te,Ae,Qe,pt.data):k.texSubImage3D(At,oe,Je,it,yt,ve,Te,Ae,Qe,ke,pt):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,oe,Je,it,ve,Te,Qe,ke,pt.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,oe,Je,it,pt.width,pt.height,Qe,pt.data):k.texSubImage2D(k.TEXTURE_2D,oe,Je,it,ve,Te,Qe,ke,pt);k.pixelStorei(k.UNPACK_ROW_LENGTH,nt),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Qt),k.pixelStorei(k.UNPACK_SKIP_PIXELS,an),k.pixelStorei(k.UNPACK_SKIP_ROWS,zt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,jn),oe===0&&U.generateMipmaps&&k.generateMipmap(At),Pe.unbindTexture()},this.copyTextureToTexture3D=function(A,U,H=null,X=null,N=0){return A.isTexture!==!0&&(Cn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,X=arguments[1]||null,A=arguments[2],U=arguments[3],N=arguments[4]||0),Cn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,U,H,X,N)},this.initRenderTarget=function(A){Ce.get(A).__webglFramebuffer===void 0&&P.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?P.setTextureCube(A,0):A.isData3DTexture?P.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?P.setTexture2DArray(A,0):P.setTexture2D(A,0),Pe.unbindTexture()},this.resetState=function(){w=0,C=0,R=null,Pe.reset(),je.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}}function hh(){return"ontouchstart"in window||navigator.maxTouchPoints>0||window.matchMedia?.("(pointer: coarse)").matches===!0}class xg{keys=new Set;justPressedKeys=new Set;mouseButtons=new Set;justPressedButtons=new Set;mouseDeltaX=0;mouseDeltaY=0;isPointerLocked=!1;isPlayActive=!1;isTouchMode;sensitivity=.0021;touchSensitivity=.0052;virtualMoveX=0;virtualMoveY=0;virtualAltY=0;virtualFire=!1;virtualBeam=!1;virtualBlinkHeld=!1;virtualDashQueued=!1;virtualJumpQueued=!1;virtualSalvoQueued=!1;virtualBlinkQueued=!1;virtualDeckSwapQueued=!1;virtualClashTapQueued=!1;lastWheelSwapMs=0;lastClientX=null;lastClientY=null;lockFallbackTimer=null;canvas;onActiveChange;constructor(e,t){this.canvas=e,this.onActiveChange=t,this.isTouchMode=hh(),window.addEventListener("keydown",this.handleKeyDown),window.addEventListener("keyup",this.handleKeyUp),window.addEventListener("mousedown",this.handleMouseDown),window.addEventListener("mouseup",this.handleMouseUp),window.addEventListener("mousemove",this.handleMouseMove),window.addEventListener("wheel",this.handleWheel,{passive:!0}),window.addEventListener("contextmenu",this.handleContextMenu),window.addEventListener("blur",this.handleBlur),document.addEventListener("pointerlockchange",this.handlePointerLockChange),document.addEventListener("pointerlockerror",this.handlePointerLockError)}startSession(e){const t=e??this.isTouchMode;if(this.lastClientX=null,this.lastClientY=null,t){this.isPlayActive=!0,this.onActiveChange?.(!0);return}this.requestPointerLock()}requestPointerLock(){if(this.lastClientX=null,this.lastClientY=null,this.lockFallbackTimer!==null&&(window.clearTimeout(this.lockFallbackTimer),this.lockFallbackTimer=null),document.pointerLockElement!==this.canvas&&this.canvas.requestPointerLock){try{const e=this.canvas.requestPointerLock();e&&typeof e.catch=="function"&&e.catch(()=>this.activateFallbackPlay())}catch{this.activateFallbackPlay()}this.lockFallbackTimer=window.setTimeout(()=>{!this.isPointerLocked&&!this.isPlayActive&&this.activateFallbackPlay()},220)}else this.activateFallbackPlay()}activateFallbackPlay(){this.isPlayActive=!0,this.lastClientX=null,this.lastClientY=null,this.onActiveChange?.(!0)}pauseSession(){this.exitPointerLock()}exitPointerLock(){this.lockFallbackTimer!==null&&(window.clearTimeout(this.lockFallbackTimer),this.lockFallbackTimer=null),this.isPlayActive=!1,this.keys.clear(),this.mouseButtons.clear(),this.resetVirtualInputs(),document.pointerLockElement===this.canvas&&document.exitPointerLock?.(),this.onActiveChange?.(!1)}resetVirtualInputs(){this.virtualMoveX=0,this.virtualMoveY=0,this.virtualAltY=0,this.virtualFire=!1,this.virtualBeam=!1,this.virtualBlinkHeld=!1,this.virtualDashQueued=!1,this.virtualJumpQueued=!1,this.virtualSalvoQueued=!1,this.virtualBlinkQueued=!1,this.virtualDeckSwapQueued=!1,this.virtualClashTapQueued=!1}addTouchLookDelta(e,t){if(!this.isPlayActive)return;const i=Math.max(-160,Math.min(160,e)),n=Math.max(-160,Math.min(160,t));this.mouseDeltaX+=i*this.touchSensitivity,this.mouseDeltaY+=n*this.touchSensitivity}triggerVirtualDash(){this.isPlayActive&&(this.virtualDashQueued=!0,this.virtualClashTapQueued=!0)}triggerVirtualJump(){this.isPlayActive&&(this.virtualJumpQueued=!0)}triggerVirtualSalvo(){this.isPlayActive&&(this.virtualSalvoQueued=!0)}triggerVirtualBlink(){this.isPlayActive&&(this.virtualBlinkQueued=!0)}triggerVirtualDeckSwap(){this.isPlayActive&&(this.virtualDeckSwapQueued=!0)}triggerVirtualClashTap(){this.isPlayActive&&(this.virtualClashTapQueued=!0)}isKeyDown(e){return this.keys.has(e)}wasKeyPressed(e){return this.justPressedKeys.has(e)}isMouseDown(e){return this.mouseButtons.has(e)}wasMousePressed(e){return this.justPressedButtons.has(e)}isFireHeld(){return this.mouseButtons.has(0)||this.virtualFire}isBeamChargeHeld(){return this.keys.has("KeyF")||this.keys.has("KeyQ")||this.mouseButtons.has(2)||this.virtualBeam}wasJumpPressed(){return this.justPressedKeys.has("Space")||this.virtualJumpQueued}isSprintHeld(){return this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")}isDescendHeld(){return this.keys.has("ControlLeft")||this.keys.has("ControlRight")||this.keys.has("KeyC")||this.virtualAltY<-.25}isAscendHeld(){return this.keys.has("Space")||this.virtualAltY>.25}wasDashPressed(){return this.justPressedKeys.has("ShiftLeft")||this.justPressedKeys.has("ShiftRight")||this.virtualDashQueued}wasSalvoPressed(){return this.justPressedKeys.has("KeyE")||this.justPressedKeys.has("Digit3")||this.virtualSalvoQueued}wasBlinkPressed(){return this.justPressedKeys.has("KeyX")||this.justPressedKeys.has("Digit2")||this.justPressedKeys.has("KeyB")||this.virtualBlinkQueued}isBlinkHeld(){return this.keys.has("KeyX")||this.keys.has("Digit2")||this.keys.has("KeyB")||this.virtualBlinkHeld}wasDeckSwapPressed(){return this.justPressedKeys.has("KeyZ")||this.justPressedKeys.has("Digit1")||this.virtualDeckSwapQueued}wasClashTapPressed(){return this.justPressedButtons.has(0)||this.justPressedButtons.has(2)||this.justPressedKeys.has("KeyF")||this.justPressedKeys.has("KeyQ")||this.justPressedKeys.has("Space")||this.virtualClashTapQueued}getMoveAxes(){let e=this.virtualMoveX,t=this.virtualMoveY,i=this.virtualAltY;return this.keys.has("KeyD")&&(e+=1),this.keys.has("KeyA")&&(e-=1),this.keys.has("KeyW")&&(t+=1),this.keys.has("KeyS")&&(t-=1),this.keys.has("Space")&&(i+=1),(this.keys.has("ControlLeft")||this.keys.has("ControlRight")||this.keys.has("KeyC"))&&(i-=1),{x:Math.max(-1,Math.min(1,e)),forward:Math.max(-1,Math.min(1,t)),vertical:Math.max(-1,Math.min(1,i))}}consumeMouseDelta(){const e=this.mouseDeltaX,t=this.mouseDeltaY;return this.mouseDeltaX=0,this.mouseDeltaY=0,{x:e,y:t}}endFrame(){this.justPressedKeys.clear(),this.justPressedButtons.clear(),this.virtualDashQueued=!1,this.virtualJumpQueued=!1,this.virtualSalvoQueued=!1,this.virtualBlinkQueued=!1,this.virtualDeckSwapQueued=!1,this.virtualClashTapQueued=!1}handleKeyDown=e=>{if(e.code==="Escape"&&this.isPlayActive&&!this.isPointerLocked){this.exitPointerLock();return}(e.code==="Space"||e.code==="Tab")&&this.isPlayActive&&e.preventDefault(),this.keys.has(e.code)||this.justPressedKeys.add(e.code),this.keys.add(e.code)};handleKeyUp=e=>{this.keys.delete(e.code)};handleMouseDown=e=>{!this.isPlayActive||this.isTouchMode||e.target?.closest(".touch-ui, .hud-top-actions, .menu-overlay")||(this.mouseButtons.has(e.button)||this.justPressedButtons.add(e.button),this.mouseButtons.add(e.button))};handleMouseUp=e=>{this.mouseButtons.delete(e.button)};handleMouseMove=e=>{if(!(!this.isPlayActive||this.isTouchMode))if(this.isPointerLocked){const t=Math.max(-180,Math.min(180,e.movementX)),i=Math.max(-180,Math.min(180,e.movementY));this.mouseDeltaX+=t*this.sensitivity,this.mouseDeltaY+=i*this.sensitivity}else{if(this.lastClientX!==null&&this.lastClientY!==null){const t=Math.max(-120,Math.min(120,e.clientX-this.lastClientX)),i=Math.max(-120,Math.min(120,e.clientY-this.lastClientY));this.mouseDeltaX+=t*this.sensitivity*1.35,this.mouseDeltaY+=i*this.sensitivity*1.35}this.lastClientX=e.clientX,this.lastClientY=e.clientY}};handleWheel=e=>{if(!this.isPlayActive||this.isTouchMode||Math.abs(e.deltaY)<4)return;const t=performance.now();t-this.lastWheelSwapMs<180||(this.lastWheelSwapMs=t,this.virtualDeckSwapQueued=!0)};handleContextMenu=e=>{this.isPlayActive&&e.preventDefault()};handleBlur=()=>{this.keys.clear(),this.mouseButtons.clear(),this.justPressedKeys.clear(),this.justPressedButtons.clear(),this.resetVirtualInputs(),this.lastClientX=null,this.lastClientY=null};handlePointerLockChange=()=>{this.isPointerLocked=document.pointerLockElement===this.canvas,this.isPointerLocked?(this.lockFallbackTimer!==null&&(window.clearTimeout(this.lockFallbackTimer),this.lockFallbackTimer=null),this.isPlayActive=!0):this.isTouchMode||(this.isPlayActive=!1,this.keys.clear(),this.mouseButtons.clear()),this.onActiveChange?.(this.isPlayActive)};handlePointerLockError=()=>{this.activateFallbackPlay()};dispose(){window.removeEventListener("keydown",this.handleKeyDown),window.removeEventListener("keyup",this.handleKeyUp),window.removeEventListener("mousedown",this.handleMouseDown),window.removeEventListener("mouseup",this.handleMouseUp),window.removeEventListener("mousemove",this.handleMouseMove),window.removeEventListener("contextmenu",this.handleContextMenu),window.removeEventListener("blur",this.handleBlur),document.removeEventListener("pointerlockchange",this.handlePointerLockChange),document.removeEventListener("pointerlockerror",this.handlePointerLockError)}}class yg{ctx=null;masterGain=null;noiseBuffer=null;windGain=null;windFilter=null;muted=!1;deflectPitchIndex=0;lastDeflectTime=0;lastBoltTime=0;chimeScale=[1,1.125,1.25,1.5,1.667,2,2.25];unlock(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.muted?0:.45,this.masterGain.connect(this.ctx.destination),this.noiseBuffer=this.createNoiseBuffer(this.ctx,2),this.setupWindLoop()}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}setMuted(e){this.muted=e,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(e?0:.45,this.ctx.currentTime,.04)}isMuted(){return this.muted}createNoiseBuffer(e,t){const i=Math.floor(e.sampleRate*t),n=e.createBuffer(1,i,e.sampleRate),s=n.getChannelData(0);let o=0,r=0,l=0;for(let c=0;c<i;c++){const h=Math.random()*2-1;o=.997*o+h*.029,r=.985*r+h*.032,l=.95*l+h*.048,s[c]=Math.max(-1,Math.min(1,(o+r+l+h*.18)*1.4))}return n}setupWindLoop(){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer,e.loop=!0;const t=this.ctx.createBiquadFilter();t.type="bandpass",t.frequency.value=340,t.Q.value=1.6;const i=this.ctx.createGain();i.gain.value=0,e.connect(t),t.connect(i),i.connect(this.masterGain),e.start(),this.windFilter=t,this.windGain=i}updateWind(e){if(!this.ctx||!this.windGain||!this.windFilter)return;const t=this.ctx.currentTime,i=Math.max(0,Math.min(1,(e-12)/75));this.windGain.gain.setTargetAtTime(i*.22,t,.08),this.windFilter.frequency.setTargetAtTime(240+i*1450,t,.08)}playSonicDash(){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(210,e),t.frequency.exponentialRampToValueAtTime(38,e+.22),i.gain.setValueAtTime(.65,e),i.gain.exponentialRampToValueAtTime(.001,e+.24),t.connect(i),i.connect(this.masterGain),t.start(e),t.stop(e+.25);const n=this.ctx.createBufferSource();n.buffer=this.noiseBuffer;const s=this.ctx.createBiquadFilter();s.type="highpass",s.frequency.setValueAtTime(1800,e),s.frequency.exponentialRampToValueAtTime(260,e+.26);const o=this.ctx.createGain();o.gain.setValueAtTime(.45,e),o.gain.exponentialRampToValueAtTime(.001,e+.28),n.connect(s),s.connect(o),o.connect(this.masterGain),n.start(e),n.stop(e+.3)}playMagicBolt(e=!1){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime;if(t-this.lastBoltTime<.045)return;this.lastBoltTime=t;const i=this.ctx.createOscillator(),n=this.ctx.createOscillator(),s=this.ctx.createGain(),o=e?620+Math.random()*140:880+Math.random()*180;i.type="sawtooth",i.frequency.setValueAtTime(o,t),i.frequency.exponentialRampToValueAtTime(o*.24,t+.14),n.type="sine",n.frequency.setValueAtTime(o*1.5,t),n.frequency.exponentialRampToValueAtTime(o*.4,t+.12);const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(e?1400:2200,t),r.Q.value=1.4,s.gain.setValueAtTime(e?.15:.2,t),s.gain.exponentialRampToValueAtTime(.001,t+.15),i.connect(r),n.connect(r),r.connect(s),s.connect(this.masterGain),i.start(t),n.start(t),i.stop(t+.16),n.stop(t+.16)}playHexDeflect(e=!1){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime;t-this.lastDeflectTime>.7?this.deflectPitchIndex=0:this.deflectPitchIndex=(this.deflectPitchIndex+1)%this.chimeScale.length,this.lastDeflectTime=t;const i=this.chimeScale[this.deflectPitchIndex],n=(e?780:620)*i,s=this.ctx.createOscillator(),o=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="sine",s.frequency.setValueAtTime(n,t),s.frequency.exponentialRampToValueAtTime(n*1.18,t+.06),o.type="triangle",o.frequency.setValueAtTime(n*2.01,t),o.frequency.exponentialRampToValueAtTime(n*1.45,t+.18),r.gain.setValueAtTime(e?.34:.24,t),r.gain.exponentialRampToValueAtTime(.001,t+(e?.28:.2)),s.connect(r),o.connect(r),r.connect(this.masterGain),s.start(t),o.start(t),s.stop(t+.3),o.stop(t+.3)}playShieldBreak(){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const e=this.ctx.currentTime,t=this.ctx.createBufferSource();t.buffer=this.noiseBuffer;const i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(3400,e),i.frequency.exponentialRampToValueAtTime(700,e+.35),i.Q.value=2;const n=this.ctx.createGain();n.gain.setValueAtTime(.55,e),n.gain.exponentialRampToValueAtTime(.001,e+.38),t.connect(i),i.connect(n),n.connect(this.masterGain),t.start(e),t.stop(e+.4);for(let s=0;s<3;s++){const o=this.ctx.createOscillator(),r=this.ctx.createGain();o.type="triangle";const l=1600+s*520;o.frequency.setValueAtTime(l,e+s*.02),o.frequency.exponentialRampToValueAtTime(240+s*80,e+.32),r.gain.setValueAtTime(.16,e+s*.02),r.gain.exponentialRampToValueAtTime(.001,e+.34),o.connect(r),r.connect(this.masterGain),o.start(e+s*.02),o.stop(e+.36)}}playBeamCharge(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(160,e),t.frequency.exponentialRampToValueAtTime(680,e+.85),i.type="sawtooth",i.frequency.setValueAtTime(240,e),i.frequency.exponentialRampToValueAtTime(1020,e+.85);const s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.setValueAtTime(400,e),s.frequency.exponentialRampToValueAtTime(3200,e+.85),n.gain.setValueAtTime(.02,e),n.gain.linearRampToValueAtTime(.24,e+.78),n.gain.exponentialRampToValueAtTime(.001,e+.92),t.connect(s),i.connect(s),s.connect(n),n.connect(this.masterGain),t.start(e),i.start(e),t.stop(e+.94),i.stop(e+.94)}playBeamFire(e=!1){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const t=this.ctx.currentTime,i=e?.95:.55,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(e?150:190,t),n.frequency.exponentialRampToValueAtTime(28,t+i),s.gain.setValueAtTime(e?.8:.55,t),s.gain.exponentialRampToValueAtTime(.001,t+i),n.connect(s),s.connect(this.masterGain),n.start(t),n.stop(t+i+.02);const o=this.ctx.createOscillator(),r=this.ctx.createGain();o.type="sawtooth",o.frequency.setValueAtTime(e?220:320,t),o.frequency.exponentialRampToValueAtTime(75,t+i);const l=this.ctx.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(2600,t),l.frequency.exponentialRampToValueAtTime(360,t+i),r.gain.setValueAtTime(e?.34:.22,t),r.gain.exponentialRampToValueAtTime(.001,t+i),o.connect(l),l.connect(r),r.connect(this.masterGain),o.start(t),o.stop(t+i+.02);const c=this.ctx.createBufferSource();c.buffer=this.noiseBuffer;const h=this.ctx.createGain();h.gain.setValueAtTime(e?.5:.3,t),h.gain.exponentialRampToValueAtTime(.001,t+i),c.connect(l),l.connect(h),h.connect(this.masterGain),c.start(t),c.stop(t+i+.02)}playExplosion(e=1){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const t=this.ctx.currentTime,i=Math.min(1.6,.55+e*.45),n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(115+e*18,t),n.frequency.exponentialRampToValueAtTime(22,t+i*.85),s.gain.setValueAtTime(Math.min(.95,.45+e*.25),t),s.gain.exponentialRampToValueAtTime(.001,t+i),n.connect(s),s.connect(this.masterGain),n.start(t),n.stop(t+i+.02);const o=this.ctx.createBufferSource();o.buffer=this.noiseBuffer;const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(1500+e*500,t),r.frequency.exponentialRampToValueAtTime(120,t+i);const l=this.ctx.createGain();l.gain.setValueAtTime(Math.min(.75,.35+e*.2),t),l.gain.exponentialRampToValueAtTime(.001,t+i),o.connect(r),r.connect(l),l.connect(this.masterGain),o.start(t),o.stop(t+i+.02)}playImpactFrameSnap(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="square",t.frequency.setValueAtTime(92,e),t.frequency.exponentialRampToValueAtTime(26,e+.16),i.gain.setValueAtTime(.55,e),i.gain.exponentialRampToValueAtTime(.001,e+.18),t.connect(i),i.connect(this.masterGain),t.start(e),t.stop(e+.2)}playPerfectDodge(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(165,e),t.frequency.exponentialRampToValueAtTime(34,e+.34),i.gain.setValueAtTime(.55,e),i.gain.exponentialRampToValueAtTime(.001,e+.38),t.connect(i),i.connect(this.masterGain),t.start(e),t.stop(e+.4),[980,1480,1975].forEach((s,o)=>{if(!this.ctx||!this.masterGain)return;const r=this.ctx.createOscillator(),l=this.ctx.createGain();r.type=o===2?"sine":"triangle",r.frequency.setValueAtTime(s,e+o*.032),r.frequency.exponentialRampToValueAtTime(s*1.12,e+.38),l.gain.setValueAtTime(.001,e+o*.032),l.gain.linearRampToValueAtTime(.24-o*.04,e+o*.032+.015),l.gain.exponentialRampToValueAtTime(.001,e+.44),r.connect(l),l.connect(this.masterGain),r.start(e+o*.032),r.stop(e+.46)})}playWallKick(){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(145,e),t.frequency.exponentialRampToValueAtTime(42,e+.16),i.gain.setValueAtTime(.7,e),i.gain.exponentialRampToValueAtTime(.001,e+.18),t.connect(i),i.connect(this.masterGain),t.start(e),t.stop(e+.2);const n=this.ctx.createBufferSource();n.buffer=this.noiseBuffer;const s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(1400,e),s.frequency.exponentialRampToValueAtTime(420,e+.18),s.Q.value=1.2;const o=this.ctx.createGain();o.gain.setValueAtTime(.5,e),o.gain.exponentialRampToValueAtTime(.001,e+.2),n.connect(s),s.connect(o),o.connect(this.masterGain),n.start(e),n.stop(e+.22)}playBeamClashPulse(e){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const t=this.ctx.currentTime,i=210+Math.max(0,Math.min(1,e))*340,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sawtooth",n.frequency.setValueAtTime(i,t),n.frequency.exponentialRampToValueAtTime(i*1.32,t+.11);const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.value=1900,s.gain.setValueAtTime(.24,t),s.gain.exponentialRampToValueAtTime(.001,t+.14),n.connect(o),o.connect(s),s.connect(this.masterGain),n.start(t),n.stop(t+.15)}playBeamClashFinish(e){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime;this.playExplosion(1.9);const i=this.ctx.createOscillator(),n=this.ctx.createGain();i.type=e?"triangle":"sawtooth",i.frequency.setValueAtTime(e?520:180,t),i.frequency.exponentialRampToValueAtTime(e?1240:38,t+.36),n.gain.setValueAtTime(.36,t),n.gain.exponentialRampToValueAtTime(.001,t+.42),i.connect(n),n.connect(this.masterGain),i.start(t),i.stop(t+.44)}playSalvoSummon(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime;[660,880,1100,1320,1760].forEach((i,n)=>{if(!this.ctx||!this.masterGain)return;const s=this.ctx.createOscillator(),o=this.ctx.createGain();s.type=n%2===0?"triangle":"sine";const r=e+n*.028;s.frequency.setValueAtTime(i,r),s.frequency.exponentialRampToValueAtTime(i*1.18,r+.22),o.gain.setValueAtTime(.001,r),o.gain.linearRampToValueAtTime(.16,r+.012),o.gain.exponentialRampToValueAtTime(.001,r+.28),s.connect(o),o.connect(this.masterGain),s.start(r),s.stop(r+.3)})}playCageLock(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime;for(let t=0;t<3;t++){const i=this.ctx.createOscillator(),n=this.ctx.createGain();i.type="sawtooth";const s=e+t*.09;i.frequency.setValueAtTime(420+t*190,s),i.frequency.exponentialRampToValueAtTime(860+t*240,s+.16);const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.value=1500,o.Q.value=2,n.gain.setValueAtTime(.18,s),n.gain.exponentialRampToValueAtTime(.001,s+.22),i.connect(o),o.connect(n),n.connect(this.masterGain),i.start(s),i.stop(s+.24)}}playSkyfallSummon(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(115,e),t.frequency.exponentialRampToValueAtTime(42,e+.85);const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(680,e),n.frequency.exponentialRampToValueAtTime(180,e+.85),i.gain.setValueAtTime(.45,e),i.gain.exponentialRampToValueAtTime(.001,e+.9),t.connect(n),n.connect(i),i.connect(this.masterGain),t.start(e),t.stop(e+.92);const s=this.ctx.createOscillator(),o=this.ctx.createGain();s.type="sine",s.frequency.setValueAtTime(740,e),s.frequency.exponentialRampToValueAtTime(520,e+.78),o.gain.setValueAtTime(.18,e),o.gain.exponentialRampToValueAtTime(.001,e+.82),s.connect(o),o.connect(this.masterGain),s.start(e),s.stop(e+.84)}playBlinkAimStart(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(520,e),t.frequency.exponentialRampToValueAtTime(340,e+.16),i.gain.setValueAtTime(.001,e),i.gain.linearRampToValueAtTime(.16,e+.03),i.gain.exponentialRampToValueAtTime(.001,e+.18),t.connect(i),i.connect(this.masterGain),t.start(e),t.stop(e+.2)}playArcaneBlink(e="warp"){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime,i=this.ctx.createOscillator(),n=this.ctx.createGain();if(i.type="sine",i.frequency.setValueAtTime(52,t),i.frequency.exponentialRampToValueAtTime(e==="ambush"?240:185,t+.045),i.frequency.exponentialRampToValueAtTime(34,t+.24),n.gain.setValueAtTime(.08,t),n.gain.linearRampToValueAtTime(.56,t+.048),n.gain.exponentialRampToValueAtTime(.001,t+.28),i.connect(n),n.connect(this.masterGain),i.start(t),i.stop(t+.3),this.noiseBuffer){const o=this.ctx.createBufferSource();o.buffer=this.noiseBuffer;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(e==="phase"?5400:4200,t+.03),r.frequency.exponentialRampToValueAtTime(920,t+.22),r.Q.value=3.6;const l=this.ctx.createGain();l.gain.setValueAtTime(.38,t+.03),l.gain.exponentialRampToValueAtTime(.001,t+.24),o.connect(r),r.connect(l),l.connect(this.masterGain),o.start(t+.03),o.stop(t+.25)}(e==="ambush"?[880,1318,1760,2637]:e==="phase"?[740,1174,1661,2217]:[659,987,1480,2093]).forEach((o,r)=>{if(!this.ctx||!this.masterGain)return;const l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=r===0?"sine":"triangle";const h=t+.038+r*.016;l.frequency.setValueAtTime(o,h),l.frequency.exponentialRampToValueAtTime(o*1.12,h+.22),c.gain.setValueAtTime(.15-r*.022,h),c.gain.exponentialRampToValueAtTime(.001,h+.28),l.connect(c),c.connect(this.masterGain),l.start(h),l.stop(h+.3)})}playDecoyShatter(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime;[1480,1980,2640,3120].forEach((i,n)=>{if(!this.ctx||!this.masterGain)return;const s=this.ctx.createOscillator(),o=this.ctx.createGain();s.type="triangle";const r=e+n*.02;s.frequency.setValueAtTime(i,r),s.frequency.exponentialRampToValueAtTime(i*.78,r+.2),o.gain.setValueAtTime(.12,r),o.gain.exponentialRampToValueAtTime(.001,r+.22),s.connect(o),o.connect(this.masterGain),s.start(r),s.stop(r+.24)})}playGrimoireSwap(e){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime;if(this.noiseBuffer){const n=this.ctx.createBufferSource();n.buffer=this.noiseBuffer;const s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(e?1600:1200,t),s.frequency.exponentialRampToValueAtTime(e?2800:3400,t+.14),s.Q.value=2.2;const o=this.ctx.createGain();o.gain.setValueAtTime(.001,t),o.gain.linearRampToValueAtTime(.18,t+.025),o.gain.exponentialRampToValueAtTime(.001,t+.16),n.connect(s),s.connect(o),o.connect(this.masterGain),n.start(t),n.stop(t+.18)}(e?[587.3,739.9,1174.6]:[523.25,783.99,1318.5]).forEach((n,s)=>{if(!this.ctx||!this.masterGain)return;const o=this.ctx.createOscillator(),r=this.ctx.createGain();o.type=s===0?"triangle":"sine";const l=t+s*.032;o.frequency.setValueAtTime(n,l),o.frequency.exponentialRampToValueAtTime(n*1.03,l+.24),r.gain.setValueAtTime(.001,l),r.gain.linearRampToValueAtTime(.14-s*.02,l+.014),r.gain.exponentialRampToValueAtTime(.001,l+.28),o.connect(r),r.connect(this.masterGain),o.start(l),o.stop(l+.3)})}playDismantleCharge(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(340,e),t.frequency.exponentialRampToValueAtTime(1480,e+.44);const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(1200,e),n.frequency.exponentialRampToValueAtTime(3600,e+.44),n.Q.value=5.5,i.gain.setValueAtTime(.001,e),i.gain.linearRampToValueAtTime(.16,e+.08),i.gain.exponentialRampToValueAtTime(.001,e+.48),t.connect(n),n.connect(i),i.connect(this.masterGain),t.start(e),t.stop(e+.5)}playDismantleRelease(e){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime;if(this.noiseBuffer){const r=this.ctx.createBufferSource();r.buffer=this.noiseBuffer;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(5200,t),l.frequency.exponentialRampToValueAtTime(1100,t+.22),l.Q.value=1.6;const c=this.ctx.createGain();c.gain.setValueAtTime(.52,t),c.gain.exponentialRampToValueAtTime(.001,t+.26),r.connect(l),l.connect(c),c.connect(this.masterGain),r.start(t),r.stop(t+.28)}const i=this.ctx.createOscillator(),n=this.ctx.createGain();i.type="triangle",i.frequency.setValueAtTime(2480,t),i.frequency.exponentialRampToValueAtTime(1320,t+.34),n.gain.setValueAtTime(.24,t),n.gain.exponentialRampToValueAtTime(.001,t+.36),i.connect(n),n.connect(this.masterGain),i.start(t),i.stop(t+.38);const s=this.ctx.createOscillator(),o=this.ctx.createGain();if(s.type="sine",s.frequency.setValueAtTime(145,t+.04),s.frequency.exponentialRampToValueAtTime(28,t+.52),o.gain.setValueAtTime(.001,t),o.gain.linearRampToValueAtTime(.62,t+.055),o.gain.exponentialRampToValueAtTime(.001,t+.56),s.connect(o),o.connect(this.masterGain),s.start(t),s.stop(t+.58),e>0&&this.noiseBuffer){const r=this.ctx.createBufferSource();r.buffer=this.noiseBuffer;const l=this.ctx.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(420,t+.14),l.frequency.exponentialRampToValueAtTime(95,t+.78);const c=this.ctx.createGain();c.gain.setValueAtTime(.001,t+.12),c.gain.linearRampToValueAtTime(.32,t+.22),c.gain.exponentialRampToValueAtTime(.001,t+.82),r.connect(l),l.connect(c),c.connect(this.masterGain),r.start(t+.12),r.stop(t+.85)}}playBuildingCollapse(e=.75){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const t=this.ctx.currentTime,i=this.ctx.createBufferSource();i.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(290,t),n.frequency.exponentialRampToValueAtTime(68,t+.55);const s=this.ctx.createGain();s.gain.setValueAtTime(.38*e,t),s.gain.exponentialRampToValueAtTime(.001,t+.6),i.connect(n),n.connect(s),s.connect(this.masterGain),i.start(t),i.stop(t+.62)}}class Mg{renderer;sceneRT;bloomRT1;bloomRT2;quadScene;quadCamera;quadMesh;brightPassMat;blurPassMat;compositeMat;impactStyle="none";impactTimer=0;impactDuration=.16;impactCenter=new fe(.5,.5);impactSeed=0;chromaStrength=0;flashStrength=0;speedLinesStrength=0;impactDustStrength=0;spaceWarpTimer=0;spaceWarpDur=.36;slashAngle=0;blinkWarpTimer=0;blinkWarpDur=.34;blinkAimActive=0;elapsedTime=0;bloomScale;constructor(e,t,i,n=!1){this.renderer=e,this.bloomScale=n?.32:.42;const o=e.capabilities.isWebGL2&&(e.extensions.has("EXT_color_buffer_float")||e.extensions.has("EXT_color_buffer_half_float"))?Yn:ui,r={minFilter:Ot,magFilter:Ot,format:Xt,type:o,depthBuffer:!0},l={minFilter:Ot,magFilter:Ot,format:Xt,type:o,depthBuffer:!1};this.sceneRT=new ci(t,i,r);const c=Math.max(2,Math.floor(t*this.bloomScale)),h=Math.max(2,Math.floor(i*this.bloomScale));this.bloomRT1=new ci(c,h,l),this.bloomRT2=new ci(c,h,l),this.quadScene=new jc,this.quadCamera=new kr(-1,1,1,-1,0,1);const u=`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `;this.brightPassMat=new We({uniforms:{tDiffuse:{value:null},uThreshold:{value:.72}},vertexShader:u,fragmentShader:`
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
      `,depthTest:!1,depthWrite:!1}),this.blurPassMat=new We({uniforms:{tDiffuse:{value:null},uDirection:{value:new fe(1/c,0)}},vertexShader:u,fragmentShader:`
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
      `,depthTest:!1,depthWrite:!1}),this.compositeMat=new We({uniforms:{tScene:{value:null},tBloom:{value:null},uResolution:{value:new fe(t,i)},uTime:{value:0},uBloomStrength:{value:.78},uChroma:{value:0},uFlash:{value:0},uSpeedLines:{value:0},uImpactDust:{value:0},uSpaceWarp:{value:0},uSlashAngle:{value:0},uBlinkWarp:{value:0},uBlinkAim:{value:0},uImpactMode:{value:0},uImpactFade:{value:1},uImpactCenter:{value:new fe(.5,.5)},uImpactSeed:{value:0}},vertexShader:u,fragmentShader:`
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
      `,depthTest:!1,depthWrite:!1});const d=new vt(2,2);this.quadMesh=new ae(d,this.compositeMat),this.quadScene.add(this.quadMesh)}triggerImpactFrame(e,t=.17,i,n){if(this.impactStyle=e,this.impactDuration=Math.max(.11,t),this.impactTimer=this.impactDuration,this.impactSeed=Math.random()*100,i&&n){const s=i.clone().project(n);this.impactCenter.set(G.clamp(s.x*.5+.5,.12,.88),G.clamp(s.y*.5+.5,.12,.88))}else this.impactCenter.set(.5,.5);this.chromaStrength=Math.max(this.chromaStrength,1.35)}triggerDismantleImpact(e=0,t=.24){this.impactStyle="dismantle",this.impactDuration=Math.max(.18,t),this.impactTimer=this.impactDuration,this.impactSeed=Math.random()*100,this.impactCenter.set(.5,.5),this.slashAngle=e,this.spaceWarpTimer=this.spaceWarpDur+this.impactDuration*.82,this.chromaStrength=Math.max(this.chromaStrength,1.85)}triggerBlinkWarp(){this.blinkWarpTimer=this.blinkWarpDur,this.chromaStrength=Math.max(this.chromaStrength,1.35),this.flashStrength=Math.max(this.flashStrength,.14)}setBlinkAimTint(e){this.blinkAimActive=G.clamp(e,0,1)}addChromaPunch(e){this.chromaStrength=Math.min(2,Math.max(this.chromaStrength,e))}addFlash(e){this.flashStrength=Math.min(1,Math.max(this.flashStrength,e))}setSpeedLines(e){this.speedLinesStrength=G.clamp(e,0,1)}addImpactDust(e){this.impactDustStrength=Math.min(1,Math.max(this.impactDustStrength,e))}update(e){this.elapsedTime+=e,this.chromaStrength=Math.max(0,this.chromaStrength-e*5.2),this.flashStrength=Math.max(0,this.flashStrength-e*6.5),this.impactDustStrength=Math.max(0,this.impactDustStrength-e*1.75),this.spaceWarpTimer>0&&(this.spaceWarpTimer=Math.max(0,this.spaceWarpTimer-e)),this.blinkWarpTimer>0&&(this.blinkWarpTimer=Math.max(0,this.blinkWarpTimer-e)),this.impactTimer>0&&(this.impactTimer=Math.max(0,this.impactTimer-e),this.impactTimer<=0&&(this.impactStyle="none"))}setQuality(e,t,i){e==="high"?(this.bloomScale=.44,this.compositeMat.uniforms.uBloomStrength.value=.8):e==="balanced"?(this.bloomScale=.3,this.compositeMat.uniforms.uBloomStrength.value=.72):(this.bloomScale=.2,this.compositeMat.uniforms.uBloomStrength.value=.56),this.resize(t,i)}resize(e,t){this.sceneRT.setSize(e,t);const i=Math.max(2,Math.floor(e*this.bloomScale)),n=Math.max(2,Math.floor(t*this.bloomScale));this.bloomRT1.setSize(i,n),this.bloomRT2.setSize(i,n),this.compositeMat.uniforms.uResolution.value.set(e,t)}render(e,t){this.renderer.setRenderTarget(this.sceneRT),this.renderer.clear(),this.renderer.render(e,t),this.quadMesh.material=this.brightPassMat,this.brightPassMat.uniforms.tDiffuse.value=this.sceneRT.texture,this.renderer.setRenderTarget(this.bloomRT1),this.renderer.render(this.quadScene,this.quadCamera);const i=this.bloomRT1.width,n=this.bloomRT1.height;this.quadMesh.material=this.blurPassMat,this.blurPassMat.uniforms.tDiffuse.value=this.bloomRT1.texture,this.blurPassMat.uniforms.uDirection.value.set(1.6/i,0),this.renderer.setRenderTarget(this.bloomRT2),this.renderer.render(this.quadScene,this.quadCamera),this.blurPassMat.uniforms.tDiffuse.value=this.bloomRT2.texture,this.blurPassMat.uniforms.uDirection.value.set(0,1.6/n),this.renderer.setRenderTarget(this.bloomRT1),this.renderer.render(this.quadScene,this.quadCamera),this.quadMesh.material=this.compositeMat;const s=this.compositeMat.uniforms;s.tScene.value=this.sceneRT.texture,s.tBloom.value=this.bloomRT1.texture,s.uTime.value=this.elapsedTime,s.uChroma.value=this.chromaStrength,s.uFlash.value=this.flashStrength,s.uSpeedLines.value=this.speedLinesStrength,s.uImpactDust.value=this.impactDustStrength;const o=this.impactTimer<=0&&this.spaceWarpTimer>0?G.clamp(this.spaceWarpTimer/this.spaceWarpDur,0,1):0;s.uSpaceWarp.value=o,s.uSlashAngle.value=this.slashAngle,s.uBlinkWarp.value=this.blinkWarpTimer>0?G.clamp(this.blinkWarpTimer/this.blinkWarpDur,0,1):0,s.uBlinkAim.value=this.blinkAimActive,s.uImpactCenter.value.copy(this.impactCenter);let r=0,l=1,c=this.impactSeed;if(this.impactTimer>0&&this.impactStyle!=="none"){const h=1-this.impactTimer/Math.max(.001,this.impactDuration);this.impactStyle==="dismantle"?h<.25?r=11:h<.43?(r=12,c+=4.2):h<.79?(r=13,c+=h>.62?12.1:7.4):(r=14,l=1-(h-.79)/.21):this.impactStyle==="halftone"?h<.25?r=1:h<.44?(r=2,c+=3.7):h<.78?(r=3,c+=h>.62?11.4:7.1):(r=4,l=1-(h-.78)/.22):h<.34?r=1:h<.76?(r=3,c+=6.3):(r=4,l=1-(h-.76)/.24)}s.uImpactMode.value=r,s.uImpactFade.value=G.clamp(l,0,1),s.uImpactSeed.value=c,this.renderer.setRenderTarget(null),this.renderer.render(this.quadScene,this.quadCamera)}dispose(){this.sceneRT.dispose(),this.bloomRT1.dispose(),this.bloomRT2.dispose(),this.brightPassMat.dispose(),this.blurPassMat.dispose(),this.compositeMat.dispose()}}class Sg{arenaHalfSize=560;maxAltitude=320;obstacles=[];skyMesh;skyMat;hemiLight;sunLight;fog;floorMat;ambientGeo;ambientMat;maxAmbientParticles=320;tmpInvMat=new Xe;tmpLocalPos=new x;tmpLocalClosest=new x;tmpLocalDiff=new x;tmpWorldDiff=new x;tmpInvQuat=new wt;tmpRayOriginLocal=new x;tmpRayDirLocal=new x;tmpRayNormLocal=new x;meshRaycaster=new Ld;tmpNormMat=new Ne;constructor(e,t=!1){this.hemiLight=new Cd(13624575,6778749,.96),e.add(this.hemiLight),this.sunLight=new Dd(16775148,1.65),this.sunLight.position.set(240,410,185),this.sunLight.castShadow=!0;const i=t?1024:2048;this.sunLight.shadow.mapSize.set(i,i),this.sunLight.shadow.camera.near=25,this.sunLight.shadow.camera.far=1280;const n=440;this.sunLight.shadow.camera.left=-n,this.sunLight.shadow.camera.right=n,this.sunLight.shadow.camera.top=n,this.sunLight.shadow.camera.bottom=-n,this.sunLight.shadow.bias=-5e-4,e.add(this.sunLight),this.fog=new Tr(10139092,52e-5),e.fog=this.fog,this.skyMat=new We({side:Ut,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uSeaCol:{value:new ge(.22,.36,.54)},uHorizonCol:{value:new ge(.72,.83,.95)},uMidSky:{value:new ge(.29,.49,.77)},uZenithCol:{value:new ge(.17,.35,.65)},uCloudShade:{value:new ge(.72,.8,.9)},uCloudLit:{value:new ge(.99,.99,1)},uSunDir:{value:new x(.48,.76,.38).normalize()},uSunCol:{value:new ge(1,.96,.86)},uSunStrength:{value:.32},uEclipse:{value:0}},vertexShader:`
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
      `}),this.skyMesh=new ae(new ni(2250,32,20),this.skyMat),e.add(this.skyMesh);const s=this.createGridTexture(),o=new vt(this.arenaHalfSize*2,this.arenaHalfSize*2);this.floorMat=new ai({map:s,roughness:.88,metalness:.04,color:14604754});const r=new ae(o,this.floorMat);r.rotation.x=-Math.PI/2,r.receiveShadow=!0,e.add(r),this.buildMonoliths(e);const l=this.maxAmbientParticles,c=new Float32Array(l*3),h=new Float32Array(l*3);for(let d=0;d<l;d++)c[d*3+0]=(Math.random()-.5)*760,c[d*3+1]=Math.random()*210,c[d*3+2]=(Math.random()-.5)*760,h[d*3+0]=Math.random(),h[d*3+1]=.6+Math.random()*1.25,h[d*3+2]=Math.random()*Math.PI*2;this.ambientGeo=new ht,this.ambientGeo.setAttribute("position",new Ct(c,3)),this.ambientGeo.setAttribute("aSeed",new Ct(h,3)),this.ambientMat=new We({transparent:!0,depthWrite:!1,blending:Oe,uniforms:{uTime:{value:0},uColorA:{value:new ge(16777215)},uColorB:{value:new ge(16773576)},uRiseSpeed:{value:1.4},uDriftAmp:{value:3.4},uShape:{value:0},uAlpha:{value:.48}},vertexShader:`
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
      `});const u=new hd(this.ambientGeo,this.ambientMat);u.frustumCulled=!1,e.add(u)}setQualityScale(e){const t=Math.max(80,Math.round(this.maxAmbientParticles*G.clamp(e,.35,1)));this.ambientGeo.setDrawRange(0,t)}setTheme(e){const t=this.skyMat.uniforms;e==="sunset"?(t.uSeaCol.value.setRGB(.28,.16,.24),t.uHorizonCol.value.setRGB(1,.56,.28),t.uMidSky.value.setRGB(.72,.28,.38),t.uZenithCol.value.setRGB(.16,.14,.34),t.uCloudShade.value.setRGB(.46,.24,.34),t.uCloudLit.value.setRGB(1,.78,.46),t.uSunDir.value.set(.68,.24,-.68).normalize(),t.uSunCol.value.setRGB(1,.78,.42),t.uSunStrength.value=.85,t.uEclipse.value=0,this.hemiLight.color.setHex(16758914),this.hemiLight.groundColor.setHex(4864070),this.hemiLight.intensity=.94,this.sunLight.color.setHex(16752726),this.sunLight.intensity=1.9,this.sunLight.position.set(340,155,-310),this.fog.color.setHex(12085340),this.fog.density=62e-5,this.floorMat.color.setHex(13216672),this.ambientMat&&(this.ambientMat.uniforms.uColorA.value.setHex(16747563),this.ambientMat.uniforms.uColorB.value.setHex(16769140),this.ambientMat.uniforms.uRiseSpeed.value=6.2,this.ambientMat.uniforms.uDriftAmp.value=4,this.ambientMat.uniforms.uShape.value=0,this.ambientMat.uniforms.uAlpha.value=.82)):e==="eclipse"?(t.uSeaCol.value.setRGB(.05,.06,.14),t.uHorizonCol.value.setRGB(.16,.12,.3),t.uMidSky.value.setRGB(.07,.07,.2),t.uZenithCol.value.setRGB(.02,.02,.09),t.uCloudShade.value.setRGB(.08,.07,.18),t.uCloudLit.value.setRGB(.28,.22,.46),t.uSunDir.value.set(.08,.42,-.9).normalize(),t.uSunCol.value.setRGB(.88,.65,1),t.uSunStrength.value=.45,t.uEclipse.value=1,this.hemiLight.color.setHex(7239864),this.hemiLight.groundColor.setHex(1777196),this.hemiLight.intensity=.76,this.sunLight.color.setHex(12568831),this.sunLight.intensity=1.15,this.sunLight.position.set(110,290,-340),this.fog.color.setHex(1775668),this.fog.density=72e-5,this.floorMat.color.setHex(7304328),this.ambientMat&&(this.ambientMat.uniforms.uColorA.value.setHex(10313471),this.ambientMat.uniforms.uColorB.value.setHex(6746367),this.ambientMat.uniforms.uRiseSpeed.value=2.8,this.ambientMat.uniforms.uDriftAmp.value=4.6,this.ambientMat.uniforms.uShape.value=1,this.ambientMat.uniforms.uAlpha.value=.88)):(t.uSeaCol.value.setRGB(.22,.36,.54),t.uHorizonCol.value.setRGB(.72,.83,.95),t.uMidSky.value.setRGB(.29,.49,.77),t.uZenithCol.value.setRGB(.17,.35,.65),t.uCloudShade.value.setRGB(.72,.8,.9),t.uCloudLit.value.setRGB(.99,.99,1),t.uSunDir.value.set(.48,.76,.38).normalize(),t.uSunCol.value.setRGB(1,.96,.86),t.uSunStrength.value=.32,t.uEclipse.value=0,this.hemiLight.color.setHex(13624575),this.hemiLight.groundColor.setHex(6778749),this.hemiLight.intensity=.96,this.sunLight.color.setHex(16775148),this.sunLight.intensity=1.65,this.sunLight.position.set(240,410,185),this.fog.color.setHex(10139092),this.fog.density=52e-5,this.floorMat.color.setHex(14604754),this.ambientMat&&(this.ambientMat.uniforms.uColorA.value.setHex(16777215),this.ambientMat.uniforms.uColorB.value.setHex(16773576),this.ambientMat.uniforms.uRiseSpeed.value=1.4,this.ambientMat.uniforms.uDriftAmp.value=3.4,this.ambientMat.uniforms.uShape.value=0,this.ambientMat.uniforms.uAlpha.value=.48))}createGridTexture(){const t=document.createElement("canvas");t.width=512,t.height=512;const i=t.getContext("2d");i.fillStyle="#d8d3cb",i.fillRect(0,0,512,512),i.fillStyle="rgba(0,0,0,0.018)";for(let o=0;o<600;o++)i.fillRect(Math.random()*512,Math.random()*512,2,2);i.strokeStyle="rgba(70, 76, 88, 0.22)",i.lineWidth=2;const n=512/4;for(let o=0;o<=4;o++){const r=o*n;i.beginPath(),i.moveTo(r,0),i.lineTo(r,512),i.stroke(),i.beginPath(),i.moveTo(0,r),i.lineTo(512,r),i.stroke()}i.strokeStyle="rgba(55, 62, 74, 0.34)",i.lineWidth=4,i.strokeRect(0,0,512,512);const s=new Cr(t);return s.wrapS=xs,s.wrapT=xs,s.repeat.set(136,136),s.anisotropy=8,s}buildMonoliths(e){const t=new ai({color:4541529,roughness:.78,metalness:.08,side:Ve}),i=new ai({color:3357254,roughness:.84,metalness:.06,side:Ve}),n=new ai({color:5660526,roughness:.74,metalness:.09,side:Ve}),s=(d,f,g,v,m,p,y=t,M=0,S=0)=>{const E=new Tt(v,m,p);E.computeBoundingBox();const w=new ae(E,y);w.position.set(d,f+m*.5,g),M!==0&&(w.rotation.z=M),S!==0&&(w.rotation.y=S),w.castShadow=!0,w.receiveShadow=!0,w.updateMatrixWorld(!0),e.add(w);const C=new di().setFromObject(w),R=new x,b=new x;C.getCenter(R),C.getSize(b);const _=Math.abs(M)>.001||Math.abs(S)>.001;return this.obstacles.push({box:C,center:R,size:b,mesh:w,isRotated:_}),w};s(0,0,-210,96,142,72,t),s(-72,86,-210,76,54,72,i),s(168,0,-182,82,168,72,t),s(-172,0,-168,86,152,74,i);const o=[[-126,0,-56,68,86,58,1],[-126,0,6,68,26,48,2],[130,0,-64,64,82,56,0],[96,0,-132,54,48,52,1],[-96,0,-136,56,56,52,0],[108,0,48,58,44,54,1],[-114,0,74,62,52,56,0],[74,0,-34,38,22,36,2],[-76,0,32,42,24,38,1],[68,0,118,54,36,48,0],[-72,0,134,56,46,50,1]],r=[t,i,n];for(const[d,f,g,v,m,p,y]of o)s(d,f,g,v,m,p,r[y]);const l=new ai({color:6121078,roughness:.74,metalness:.09,side:Ve}),c=[[-46,-6,14,52],[46,-6,14,56],[-64,-76,15,62],[64,-76,15,58],[-52,64,13.5,48],[52,64,13.5,50]];for(const[d,f,g,v]of c){const m=new Tt(g,v,g);m.computeBoundingBox();const p=new ae(m,l);p.position.set(d,v*.5,f),p.castShadow=!0,p.receiveShadow=!0,p.updateMatrixWorld(!0),e.add(p);const y=new di().setFromObject(p);this.obstacles.push({box:y,center:new x(d,v*.5,f),size:new x(g,v,g),mesh:p,breakable:!0,intact:!0,hp:120,maxHp:120})}const h=[[-248,0,-148,102,162,82,0,0,0],[-268,0,38,96,138,84,1,0,0],[-218,0,206,108,154,86,0,0,0],[246,0,-124,98,168,84,1,0,0],[266,0,74,94,132,82,2,0,0],[216,0,224,106,174,86,1,0,0],[0,0,258,138,112,76,0,0,0],[-136,0,238,88,96,72,1,0,0],[138,0,230,86,88,70,2,0,0],[-204,0,-282,118,148,88,1,0,0],[208,0,-288,114,156,88,0,0,0],[-310,-18,-62,82,164,76,1,.18,.12],[314,-18,-176,86,182,78,0,-.16,-.08],[-142,-16,-328,94,142,80,1,.2,.14],[148,-16,326,92,148,78,1,-.18,-.1]];for(const[d,f,g,v,m,p,y,M,S]of h)s(d,f,g,v,m,p,r[y],M,S);const u=[[0,-445,188,258,118,1,0,0],[-245,-405,148,228,108,0,.07,.18],[255,-410,154,244,112,1,-.06,-.16],[-420,-260,138,212,106,2,0,.24],[425,-245,142,232,108,0,0,-.22],[-455,20,158,268,120,1,.05,0],[458,30,152,254,118,1,-.05,0],[-405,295,144,218,108,0,0,-.22],[410,305,148,238,112,2,0,.2],[-220,435,146,202,104,1,-.08,.12],[228,442,152,222,108,0,.07,-.14],[0,470,192,214,116,1,0,0]];for(const[d,f,g,v,m,p,y,M]of u)s(d,-8,f,g,v,m,r[p],y,M)}update(e){this.skyMat.uniforms.uTime.value+=e,this.ambientMat.uniforms.uTime.value+=e}sampleGroundSurfaceHeight(e,t=5.2){let i=-1,n=!1;e.y<=t&&(i=0);const s=1.35;for(let o=0;o<this.obstacles.length;o++){const r=this.obstacles[o];if(r.intact===!1||!r.mesh.visible)continue;const l=r.box;if(e.x>=l.min.x-s&&e.x<=l.max.x+s&&e.z>=l.min.z-s&&e.z<=l.max.z+s){const c=l.max.y,h=e.y-c;h>=-.75&&h<=t&&c>i&&(i=c,n=!0)}}return i<0?null:{y:i,onObstacleRoof:n}}findNearestWall(e,t=4.4){let i=t,n=null,s=null;const o=new x;for(let r=0;r<this.obstacles.length;r++){const l=this.obstacles[r];if(l.intact===!1||!l.mesh.visible)continue;const c=l.box;if(e.y<c.min.y-.5||e.y>c.max.y+.8)continue;c.clampPoint(e,o);const h=e.x-o.x,u=e.z-o.z,d=Math.hypot(h,u);if(d<.001||d>=i||Math.abs(e.y-o.y)>1.8)continue;const f=new x;Math.abs(h)>=Math.abs(u)?f.set(h>0?1:-1,0,0):f.set(0,0,u>0?1:-1),i=d,n=o.clone(),s=f}return!n||!s?null:{point:n,normal:s,distance:i}}resolveSphereCollision(e,t,i,n){let s=!1;const o=new x;e.y<i&&(e.y=i,t.y<0&&(t.y=0),o.set(0,1,0),s=!0);const r=this.arenaHalfSize-18;e.y>this.maxAltitude&&(e.y=this.maxAltitude,t.y>0&&(t.y=0)),e.x<-r?(e.x=-r,t.x<0&&(t.x=0),o.set(1,0,0),s=!0):e.x>r&&(e.x=r,t.x>0&&(t.x=0),o.set(-1,0,0),s=!0),e.z<-r?(e.z=-r,t.z<0&&(t.z=0),o.set(0,0,1),s=!0):e.z>r&&(e.z=r,t.z>0&&(t.z=0),o.set(0,0,-1),s=!0);const l=new x,c=new x,h=i*i;for(let u=0;u<this.obstacles.length;u++){const d=this.obstacles[u];if(d.intact===!1||!d.mesh.visible)continue;const f=d.box;if(e.x+i<f.min.x||e.x-i>f.max.x||e.y+i<f.min.y||e.y-i>f.max.y||e.z+i<f.min.z||e.z-i>f.max.z)continue;if(d.isRotated&&d.mesh.geometry.boundingBox){d.mesh.updateMatrixWorld(),this.tmpInvMat.copy(d.mesh.matrixWorld).invert(),this.tmpLocalPos.copy(e).applyMatrix4(this.tmpInvMat);const v=d.mesh.geometry.boundingBox;v.clampPoint(this.tmpLocalPos,this.tmpLocalClosest),this.tmpLocalDiff.subVectors(this.tmpLocalPos,this.tmpLocalClosest);const m=this.tmpLocalDiff.lengthSq();if(m<h){if(m>1e-6){const y=Math.sqrt(m);this.tmpLocalDiff.divideScalar(y),this.tmpLocalPos.addScaledVector(this.tmpLocalDiff,i-y),e.copy(this.tmpLocalPos).applyMatrix4(d.mesh.matrixWorld),this.tmpWorldDiff.copy(this.tmpLocalDiff).applyQuaternion(d.mesh.quaternion).normalize()}else{const y=Math.abs(this.tmpLocalPos.x-v.min.x),M=Math.abs(v.max.x-this.tmpLocalPos.x),S=Math.abs(this.tmpLocalPos.y-v.min.y),E=Math.abs(v.max.y-this.tmpLocalPos.y),w=Math.abs(this.tmpLocalPos.z-v.min.z),C=Math.abs(v.max.z-this.tmpLocalPos.z),R=Math.min(y,M,S,E,w,C);R===E?(this.tmpLocalPos.y=v.max.y+i,this.tmpLocalDiff.set(0,1,0)):R===S?(this.tmpLocalPos.y=v.min.y-i,this.tmpLocalDiff.set(0,-1,0)):R===y?(this.tmpLocalPos.x=v.min.x-i,this.tmpLocalDiff.set(-1,0,0)):R===M?(this.tmpLocalPos.x=v.max.x+i,this.tmpLocalDiff.set(1,0,0)):R===w?(this.tmpLocalPos.z=v.min.z-i,this.tmpLocalDiff.set(0,0,-1)):(this.tmpLocalPos.z=v.max.z+i,this.tmpLocalDiff.set(0,0,1)),e.copy(this.tmpLocalPos).applyMatrix4(d.mesh.matrixWorld),this.tmpWorldDiff.copy(this.tmpLocalDiff).applyQuaternion(d.mesh.quaternion).normalize()}const p=t.dot(this.tmpWorldDiff);p<0&&t.addScaledVector(this.tmpWorldDiff,-p),o.copy(this.tmpWorldDiff),s=!0}continue}f.clampPoint(e,l),c.subVectors(e,l);const g=c.lengthSq();if(g<h){if(g>1e-6){const v=Math.sqrt(g);c.divideScalar(v),e.addScaledVector(c,i-v);const m=t.dot(c);m<0&&t.addScaledVector(c,-m),o.copy(c)}else{const v=Math.abs(e.x-f.min.x),m=Math.abs(f.max.x-e.x),p=Math.abs(f.max.y-e.y),y=Math.abs(e.z-f.min.z),M=Math.abs(f.max.z-e.z),S=Math.min(v,m,p,y,M);S===p?(e.y=f.max.y+i,o.set(0,1,0)):S===v?(e.x=f.min.x-i,o.set(-1,0,0)):S===m?(e.x=f.max.x+i,o.set(1,0,0)):S===y?(e.z=f.min.z-i,o.set(0,0,-1)):(e.z=f.max.z+i,o.set(0,0,1));const E=t.dot(o);E<0&&t.addScaledVector(o,-E)}s=!0}}return s&&n&&n.copy(o),s}intersectBoxRay(e,t,i,n,s){const o=Math.abs(t.x)>1e-6?1/t.x:1e9,r=Math.abs(t.y)>1e-6?1/t.y:1e9,l=Math.abs(t.z)>1e-6?1/t.z:1e9,c=(i.min.x-e.x)*o,h=(i.max.x-e.x)*o,u=(i.min.y-e.y)*r,d=(i.max.y-e.y)*r,f=(i.min.z-e.z)*l,g=(i.max.z-e.z)*l,v=Math.min(c,h),m=Math.max(c,h),p=Math.min(u,d),y=Math.max(u,d),M=Math.min(f,g),S=Math.max(f,g),E=Math.max(v,p,M),w=Math.min(m,y,S);return w>=0&&E<=w&&E<n?E<0?(s.copy(t).negate().normalize(),0):(E===v?s.set(t.x>0?-1:1,0,0):E===p?s.set(0,t.y>0?-1:1,0):s.set(0,0,t.z>0?-1:1),E):-1}checkSphereHit(e,t){if(e.y<=t)return{point:new x(e.x,0,e.z),normal:new x(0,1,0),distance:Math.max(0,e.y),isGround:!0};const i=t*t,n=new x,s=new x;for(let o=0;o<this.obstacles.length;o++){const r=this.obstacles[o];if(r.intact===!1||!r.mesh.visible)continue;const l=r.box;if(e.x+t<l.min.x||e.x-t>l.max.x||e.y+t<l.min.y||e.y-t>l.max.y||e.z+t<l.min.z||e.z-t>l.max.z)continue;if(r.isSlicedChunk||(r.slicedCount??0)>0){r.mesh.updateMatrixWorld();const u=r.center.clone().sub(e),d=u.length();if(d<1e-4)return{point:e.clone(),normal:new x(0,1,0),distance:0,isGround:!1};const f=u.divideScalar(d);this.meshRaycaster.set(e,f),this.meshRaycaster.near=0,this.meshRaycaster.far=d;const g=this.meshRaycaster.intersectObject(r.mesh,!1);if(g.length===0)return{point:e.clone(),normal:f.clone().negate(),distance:0,isGround:!1};if(g[0].distance<=t){let v=f.clone().negate();return g[0].face&&(this.tmpNormMat.getNormalMatrix(r.mesh.matrixWorld),v=g[0].face.normal.clone().applyMatrix3(this.tmpNormMat).normalize(),v.dot(f)>0&&v.negate()),{point:g[0].point.clone(),normal:v,distance:g[0].distance,isGround:!1}}continue}if(r.isRotated&&r.mesh.geometry.boundingBox){r.mesh.updateMatrixWorld(),this.tmpInvMat.copy(r.mesh.matrixWorld).invert(),this.tmpLocalPos.copy(e).applyMatrix4(this.tmpInvMat),r.mesh.geometry.boundingBox.clampPoint(this.tmpLocalPos,this.tmpLocalClosest),this.tmpLocalDiff.subVectors(this.tmpLocalPos,this.tmpLocalClosest);const d=this.tmpLocalDiff.lengthSq();if(d<=i)return d>1e-6?this.tmpWorldDiff.copy(this.tmpLocalDiff).normalize().applyQuaternion(r.mesh.quaternion).normalize():this.tmpWorldDiff.set(0,1,0),{point:this.tmpLocalClosest.clone().applyMatrix4(r.mesh.matrixWorld),normal:this.tmpWorldDiff.clone(),distance:Math.sqrt(d),isGround:!1};continue}l.clampPoint(e,n),s.subVectors(e,n);const h=s.lengthSq();if(h<=i){const u=h>1e-6?s.clone().normalize():new x(0,1,0);return{point:n.clone(),normal:u,distance:Math.sqrt(h),isGround:!1}}}return null}raycast(e,t,i){let n=i,s=null,o=!1;if(t.y<-1e-5&&e.y>=0){const l=-e.y/t.y;l>=0&&l<n&&(n=l,s=new x(0,1,0),o=!0)}const r=new x;for(let l=0;l<this.obstacles.length;l++){const c=this.obstacles[l];if(c.intact===!1||!c.mesh.visible)continue;const h=this.intersectBoxRay(e,t,c.box,n,r);if(h<0)continue;if(c.isSlicedChunk||(c.slicedCount??0)>0){c.mesh.updateMatrixWorld(),this.meshRaycaster.set(e,t),this.meshRaycaster.near=0,this.meshRaycaster.far=n;const d=this.meshRaycaster.intersectObject(c.mesh,!1);if(d.length>0&&d[0].distance<n)if(n=d[0].distance,o=!1,d[0].face){this.tmpNormMat.getNormalMatrix(c.mesh.matrixWorld);const f=d[0].face.normal.clone().applyMatrix3(this.tmpNormMat).normalize();f.dot(t)>0&&f.negate(),s=f}else s=t.clone().negate();else h===0&&(this.tmpInvMat.copy(c.mesh.matrixWorld).invert(),this.tmpLocalPos.copy(e).applyMatrix4(this.tmpInvMat),c.mesh.geometry.boundingBox?.containsPoint(this.tmpLocalPos)&&(n=0,o=!1,s=t.clone().negate()));continue}if(c.isRotated&&c.mesh.geometry.boundingBox){c.mesh.updateMatrixWorld(),this.tmpInvMat.copy(c.mesh.matrixWorld).invert(),this.tmpRayOriginLocal.copy(e).applyMatrix4(this.tmpInvMat),this.tmpInvQuat.copy(c.mesh.quaternion).invert(),this.tmpRayDirLocal.copy(t).applyQuaternion(this.tmpInvQuat).normalize();const d=this.intersectBoxRay(this.tmpRayOriginLocal,this.tmpRayDirLocal,c.mesh.geometry.boundingBox,n,this.tmpRayNormLocal);d>=0&&d<n&&(n=d,o=!1,s=this.tmpRayNormLocal.clone().applyQuaternion(c.mesh.quaternion).normalize())}else h<n&&(n=h,o=!1,s=r.clone())}return s?{point:e.clone().addScaledVector(t,n),normal:s,distance:n,isGround:o}:null}damageBreakableNear(e,t,i){const n=[],s=new x,o=t*t;for(let r=0;r<this.obstacles.length;r++){const l=this.obstacles[r];!l.breakable||l.intact===!1||(l.box.clampPoint(e,s),s.distanceToSquared(e)<=o&&(l.hp=(l.hp??110)-i,l.hp<=0&&(l.intact=!1,l.mesh.visible=!1,n.push(l))))}return n}resetBreakables(){for(let e=0;e<this.obstacles.length;e++){const t=this.obstacles[e];t.breakable&&(t.intact=!0,t.hp=t.maxHp??110,t.mesh.visible=!0)}}}const lc=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,_g=`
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
`,bg=`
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
`;function wg(){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d");t.clearRect(0,0,256,256);const i=[[128,126,98,.42],[84,118,72,.36],[172,122,74,.36],[126,86,66,.32],[112,164,70,.3],[158,158,62,.28],[82,154,56,.26],[128,128,56,.34]];for(const[s,o,r,l]of i){const c=t.createRadialGradient(s,o,r*.1,s,o,r);c.addColorStop(0,`rgba(255, 255, 255, ${l})`),c.addColorStop(.55,`rgba(232, 230, 226, ${l*.65})`),c.addColorStop(1,"rgba(205, 202, 198, 0)"),t.fillStyle=c,t.beginPath(),t.arc(s,o,r,0,Math.PI*2),t.fill()}const n=new Cr(e);return n.needsUpdate=!0,n}class Tg{maxStaticSlabs=960;maxFlyingChunks=380;maxEdgeBlocks=48;maxDustPuffs=240;scene;staticMesh;flyingMesh;edgeBlockMesh;dustSprites=[];dustTex;ringGeo;decalGeo;groundRings=[];scorchDecals=[];qualityScale=1;staticSlabs=[];flyingChunks=[];edgeBlocks=[];dustPuffs=[];dummy=new dt;zeroScaleMatrix=new Xe().makeScale(0,0,0);constructor(e){this.scene=e;const t=typeof window<"u"&&(window.matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0),i=new Tt(1.12,.96,1.12),n=new ai({color:1777189,roughness:.86,metalness:.08,flatShading:!0});this.staticMesh=new In(i,n,this.maxStaticSlabs),this.staticMesh.castShadow=!t,this.staticMesh.receiveShadow=!0,this.staticMesh.frustumCulled=!1,e.add(this.staticMesh);const s=new Tt(.94,.9,.94);this.flyingMesh=new In(s,n,this.maxFlyingChunks),this.flyingMesh.castShadow=!t,this.flyingMesh.receiveShadow=!1,this.flyingMesh.frustumCulled=!1,e.add(this.flyingMesh);const o=new Tt(1.9,1.48,1.9),r=new ai({color:3883599,roughness:.8,metalness:.08,flatShading:!0});this.edgeBlockMesh=new In(o,r,this.maxEdgeBlocks),this.edgeBlockMesh.castShadow=!t,this.edgeBlockMesh.receiveShadow=!0,this.edgeBlockMesh.frustumCulled=!1,e.add(this.edgeBlockMesh),this.ringGeo=new vt(2,2),this.ringGeo.rotateX(-Math.PI/2),this.decalGeo=new vt(2,2),this.dustTex=wg();for(let l=0;l<this.maxDustPuffs;l++){const c=new Ar({map:this.dustTex,transparent:!0,opacity:0,depthWrite:!1,color:13223100}),h=new Jc(c);h.visible=!1,h.renderOrder=6,e.add(h),this.dustSprites.push(h),this.dustPuffs.push({active:!1,pos:new x,vel:new x,startScale:1,maxScale:4,rot:0,rotSpeed:0,age:0,maxAge:1,baseAlpha:.5,flatGround:!1,color:13223100})}for(let l=0;l<this.maxStaticSlabs;l++)this.staticMesh.setMatrixAt(l,this.zeroScaleMatrix);this.staticMesh.instanceMatrix.needsUpdate=!0;for(let l=0;l<this.maxFlyingChunks;l++)this.flyingChunks.push({active:!1,pos:new x,vel:new x,rot:new Et,angVel:new x,scale:new x(1,1,1),age:0,maxAge:3}),this.flyingMesh.setMatrixAt(l,this.zeroScaleMatrix);this.flyingMesh.instanceMatrix.needsUpdate=!0;for(let l=0;l<this.maxEdgeBlocks;l++)this.edgeBlocks.push({active:!1,pos:new x,vel:new x,rot:new Et,angVel:new x,scale:new x(1,1,1),age:0,maxAge:6}),this.edgeBlockMesh.setMatrixAt(l,this.zeroScaleMatrix);this.edgeBlockMesh.instanceMatrix.needsUpdate=!0}spawnCrater(e,t,i=7.5){const n=t.clone().normalize(),s=Math.abs(n.y)<.45,o=Math.abs(n.y)>.9?new x(1,0,0):new x(0,1,0),r=new x().crossVectors(n,o).normalize(),l=new x().crossVectors(n,r).normalize(),c=s?i*1.15:i*1.48,h=Math.min(48,Math.max(18,Math.floor(c*(s?2.6:3.4))));for(let f=0;f<h;f++){const g=f/h,v=g<.22,m=g>=.22&&g<.72,p=f/h*Math.PI*2+(Math.random()-.5)*.42,y=r.clone().multiplyScalar(Math.cos(p)).addScaledVector(l,Math.sin(p)),M=v?c*(.08+Math.random()*.34):m?c*(.46+Math.random()*.42):c*(.85+Math.random()*.48),S=s?.26+Math.random()*.85:m?.95+Math.random()*1.85:.42+Math.random()*.95,E=e.clone().addScaledVector(y,M).addScaledVector(n,S),w=new x().crossVectors(n,y).normalize(),C=new wt().setFromUnitVectors(new x(0,1,0),n),R=new wt().setFromAxisAngle(w,.28+Math.random()*.82),b=new wt().setFromAxisAngle(n,Math.random()*Math.PI*2);C.premultiply(R).multiply(b);const _=v?1.15+Math.random()*1.25:m?2.1+Math.random()*2.15:1.55+Math.random()*1.65,D=new x(_*(.85+Math.random()*.58),_*(s?.6+Math.random()*.48:.85+Math.random()*.56),_*(.85+Math.random()*.58));this.addStaticSlab({pos:E,quat:C,scale:D,age:0,maxAge:30+Math.random()*14})}const u=Math.min(44,Math.max(18,Math.floor(i*4)));for(let f=0;f<u;f++){const g=Math.random()*Math.PI*2;if(s){const v=.35+Math.random()*.65,m=n.clone().multiplyScalar(.85+Math.random()*.5).addScaledVector(r,Math.cos(g)*v).addScaledVector(l,Math.sin(g)*v).add(new x(0,.18+Math.random()*.5,0)).normalize(),p=16+Math.random()*30,M=f<u*.38?.55+Math.random()*.65:1.35+Math.random()*1.85;this.spawnFlyingChunk(e.clone().addScaledVector(n,.8+Math.random()*1.2),m.multiplyScalar(p),new x(M*(.85+Math.random()*.45),M*(.78+Math.random()*.45),M*(.85+Math.random()*.45)),2.6+Math.random()*1.5)}else{const v=f<u*.38,m=v?.16+Math.random()*.28:.45+Math.random()*.65,p=n.clone().multiplyScalar(v?1:.65+Math.random()*.45).addScaledVector(r,Math.cos(g)*m).addScaledVector(l,Math.sin(g)*m).normalize(),y=v?26+Math.random()*28:16+Math.random()*26,M=v?.65+Math.random()*.8:1.45+Math.random()*1.95;this.spawnFlyingChunk(e.clone().addScaledVector(n,.7+Math.random()*1.2),p.multiplyScalar(y),new x(M*(.85+Math.random()*.45),M*(.8+Math.random()*.45),M*(.85+Math.random()*.45)),2.8+Math.random()*1.8)}}const d=Math.max(4,Math.round(Math.min(22,Math.max(12,Math.floor(i*2.1)))*this.qualityScale));for(let f=0;f<d;f++){const g=f/d*Math.PI*2+(Math.random()-.5)*.25,v=r.clone().multiplyScalar(Math.cos(g)).addScaledVector(l,Math.sin(g)),m=e.clone().addScaledVector(v,i*(.28+Math.random()*.42)).addScaledVector(n,s?.9+Math.random()*1.4:.75+Math.random()*1),p=v.multiplyScalar((s?8:7.5)+Math.random()*11).addScaledVector(n,s?5.5+Math.random()*6.5:1.6+Math.random()*3.4);this.spawnDust(m,p,i*.48,i*(1.42+Math.random()*.85),1.15+Math.random()*.75,s?.52:.56,!s,s?14276046:14077893)}if(s||this.spawnGroundDustRing(e,Math.max(0,e.y),Math.max(16,i*3.1)),i>=4.5&&(s||e.y>=4)){const f=Math.max(2,Math.round(Math.min(7,Math.max(3,Math.floor(i*.72)))*this.qualityScale));this.spawnMonolithEdgeCollapse(e,n,f)}i>=4.2&&this.spawnScorchDecal(e,n,i*1.15)}spawnScorchDecal(e,t,i=6.5){const n=t.clone().normalize(),s=new We({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:Ve,uniforms:{uAge:{value:0},uMaxAge:{value:9.5+Math.random()*2.5},uSeed:{value:Math.random()*50}},vertexShader:lc,fragmentShader:bg}),o=new ae(this.decalGeo,s);if(o.position.copy(e).addScaledVector(n,.16),o.quaternion.setFromUnitVectors(new x(0,0,1),n),o.rotateZ(Math.random()*Math.PI*2),o.scale.setScalar(i),o.renderOrder=4,this.scene.add(o),this.scorchDecals.push({mesh:o,mat:s,age:0,maxAge:s.uniforms.uMaxAge.value}),this.scorchDecals.length>22){const r=this.scorchDecals.shift();this.scene.remove(r.mesh),r.mat.dispose()}}shatterPillar(e,t){const i=new x(e.x,.2,e.z);this.spawnCrater(i,new x(0,1,0),Math.max(7.5,t.x*1.35));for(let n=0;n<32;n++){const s=Math.random(),o=e.x+(Math.random()-.5)*t.x,r=Math.max(1.2,s*t.y),l=e.z+(Math.random()-.5)*t.z,c=new x(o-e.x,.25+Math.random()*.65,l-e.z);c.lengthSq()<.01&&c.set(Math.random()-.5,.5,Math.random()-.5),c.normalize();const h=12+Math.random()*24,u=1.2+Math.random()*1.65;this.spawnFlyingChunk(new x(o,r,l),c.multiplyScalar(h),new x(u,u*(.8+Math.random()*.45),u),2.8+Math.random()*1.8)}for(let n=0;n<3;n++){const s=new x(e.x,t.y*(.28+n*.28),e.z),o=new x(Math.random()-.5,.25,Math.random()-.5).normalize();this.spawnMonolithEdgeCollapse(s,o,5)}for(let n=0;n<10;n++){const s=2+n/9*t.y*.92;this.spawnDust(new x(e.x+(Math.random()-.5)*t.x*.8,s,e.z+(Math.random()-.5)*t.z*.8),new x((Math.random()-.5)*14,3+Math.random()*6,(Math.random()-.5)*14),4.5,15.5,1.75+Math.random()*.7,.58,!1,14078408)}}spawnMonolithEdgeCollapse(e,t,i=5){const n=t.clone().normalize(),s=Math.abs(n.y)<.45,o=Math.abs(n.y)>.9?new x(1,0,0):new x(0,1,0),r=new x().crossVectors(n,o).normalize();for(let l=0;l<i;l++){let c=null,h=this.edgeBlocks[0];for(const v of this.edgeBlocks){if(!v.active){c=v;break}v.age>h.age&&(h=v)}const u=c??h,d=(Math.random()-.5)*6.5,f=s?(Math.random()-.35)*5:Math.random()*1.4;u.active=!0,u.pos.copy(e).addScaledVector(n,.9+Math.random()*1.1).addScaledVector(r,d).add(new x(0,f,0));const g=s?8+Math.random()*15:6+Math.random()*12;u.vel.copy(n).multiplyScalar(g).addScaledVector(r,(Math.random()-.5)*11).add(new x(0,s?2+Math.random()*8:8+Math.random()*10,0)),u.rot.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI),u.angVel.set((Math.random()-.5)*4.8,(Math.random()-.5)*4.8,(Math.random()-.5)*4.8),u.scale.set(.95+Math.random()*1.05,.78+Math.random()*.85,.95+Math.random()*1.05),u.age=0,u.maxAge=5.4+Math.random()*2.2}}spawnGroundDustRing(e,t=0,i=24){const n=new We({transparent:!0,depthWrite:!1,side:Ve,uniforms:{uProgress:{value:0},uSeed:{value:Math.random()*50}},vertexShader:lc,fragmentShader:_g}),s=new ae(this.ringGeo,n);s.position.set(e.x,t+.22,e.z),s.rotation.y=Math.random()*Math.PI*2;const o=Math.max(2.8,i*.22);if(s.scale.setScalar(o),s.renderOrder=5,this.scene.add(s),this.groundRings.push({mesh:s,mat:n,age:0,maxAge:1.55,startScale:o,maxScale:i}),this.groundRings.length>10){const r=this.groundRings.shift();this.scene.remove(r.mesh),r.mat.dispose()}}spawnSkimDebris(e,t,i=1,n=0){const s=new x(t.x,0,t.z);if(s.lengthSq()<1)return;const o=s.normalize(),r=new x(-o.z,0,o.x),l=G.clamp(i,.5,2),c=n>.5;for(let d=0;d<(l>.9?2:1);d++){const f=new x(e.x+r.x*(Math.random()-.5)*4.4-o.x*(d*1.8+Math.random()*1.3),n+.38+Math.random()*.48,e.z+r.z*(Math.random()-.5)*4.4-o.z*(d*1.8+Math.random()*1.3)),g=new wt().setFromEuler(new Et((Math.random()-.5)*1,Math.random()*Math.PI*2,(Math.random()-.5)*1)),v=(1.35+Math.random()*1.35)*(.82+l*.24);this.addStaticSlab({pos:f,quat:g,scale:new x(v*1.2,v*.62,v*1.2),age:0,maxAge:28+Math.random()*12})}const h=l>.95?2:1;for(let d=0;d<h;d++)for(const f of[-1,1]){const g=d===1,v=g?(4.8+Math.random()*3.8)*(.82+l*.26):(2.6+Math.random()*2.5)*(.82+l*.26),m=-d*1.9-Math.random()*1.8,p=g?.55+Math.random()*1.15:.95+Math.random()*(1.85*Math.min(1.4,l)),y=new x(e.x+r.x*f*v+o.x*m,n+p,e.z+r.z*f*v+o.z*m),M=new wt().setFromEuler(new Et((Math.random()-.5)*1.4,Math.random()*Math.PI*2,f*(.35+Math.random()*.65))),S=(g?1.45+Math.random()*1.55:1.85+Math.random()*2.15)*(.82+l*.26),E=new x(S*(.88+Math.random()*.5),S*(.82+Math.random()*.52),S*(.88+Math.random()*.5));this.addStaticSlab({pos:y,quat:M,scale:E,age:0,maxAge:28+Math.random()*12})}const u=Math.max(5,Math.floor((c?7.5:5.8)*l));for(let d=0;d<u;d++){const f=d%2===0?1:-1,g=d>=u*.58,v=new x(e.x+r.x*f*(1.8+Math.random()*3),n+.8+Math.random()*1.4,e.z+r.z*f*(1.8+Math.random()*3)),m=c?6+Math.random()*16:-(2+Math.random()*8),p=r.clone().multiplyScalar(f*(11.5+Math.random()*18.5)*l).addScaledVector(o,m).add(new x(0,(g?9:13.5)+Math.random()*16*l,0)),y=g?.65+Math.random()*.72:1.35+Math.random()*1.85;this.spawnFlyingChunk(v,p,new x(y,y*(.85+Math.random()*.4),y*(.88+Math.random()*.4)),c?2.8+Math.random()*1.4:1.9+Math.random()*1.2)}this.spawnDust(new x(e.x,n+1.45,e.z),o.clone().multiplyScalar(-4.5).add(new x(0,1.4,0)),3.8*l,10.8*l,1.1+Math.random()*.4,.56,!c,14604495);for(const d of[-1,1]){const f=new x(e.x+r.x*d*(4.2+Math.random()*2.6),n+1.5+Math.random()*1.1,e.z+r.z*d*(4.2+Math.random()*2.6)),g=r.clone().multiplyScalar(d*(12.5+Math.random()*12.5)*l).addScaledVector(o,-(2+Math.random()*5.5)).add(new x(0,1.8+Math.random()*2.6,0));this.spawnDust(f,g,4.8*l,16.8*l,1.35+Math.random()*.7,.5,!c,13355202)}}spawnWallScrape(e,t,i,n=1){const s=t.clone().normalize(),o=G.clamp(n,.6,2),r=Math.abs(s.y)>.9?new x(1,0,0):new x(0,1,0),l=new x().crossVectors(s,r).normalize(),c=Math.max(4,Math.floor(6*o));for(let h=0;h<c;h++){const u=(Math.random()-.5)*2,d=s.clone().multiplyScalar((9+Math.random()*15)*o).addScaledVector(l,u*(6+Math.random()*10)).add(new x(0,(Math.random()-.35)*14+i.y*.25,0)),f=.88+Math.random()*1.45;this.spawnFlyingChunk(e.clone().addScaledVector(s,.55),d,new x(f,f*.88,f),2.3+Math.random()*1.3)}for(let h=0;h<3;h++){const u=s.clone().multiplyScalar(4.5+Math.random()*6.5).addScaledVector(l,(Math.random()-.5)*8).add(new x(0,1.5+Math.random()*3,0));this.spawnDust(e.clone().addScaledVector(s,.6),u,2.4*o,8.2*o,.95+Math.random()*.45,.52,!1,14210253)}}spawnDust(e,t,i,n,s,o=.5,r=!1,l=13223100){for(let c=0;c<this.dustPuffs.length;c++){const h=this.dustPuffs[c];if(!h.active){h.active=!0,h.pos.copy(e),h.vel.copy(t),h.startScale=i,h.maxScale=n,h.rot=Math.random()*Math.PI*2,h.rotSpeed=(Math.random()-.5)*1.15,h.age=0,h.maxAge=s,h.baseAlpha=o,h.flatGround=r,h.color=l;return}}}addStaticSlab(e){this.staticSlabs.length>=this.maxStaticSlabs&&this.staticSlabs.shift(),this.staticSlabs.push(e)}spawnFlyingChunk(e,t,i,n){for(let s=0;s<this.flyingChunks.length;s++){const o=this.flyingChunks[s];if(!o.active){o.active=!0,o.pos.copy(e),o.vel.copy(t),o.rot.set(Math.random()*6,Math.random()*6,Math.random()*6),o.angVel.set((Math.random()-.5)*11,(Math.random()-.5)*11,(Math.random()-.5)*11),o.scale.copy(i),o.age=0,o.maxAge=n;return}}}update(e){let t=!1;for(let s=this.staticSlabs.length-1;s>=0;s--){const o=this.staticSlabs[s];o.age+=e,o.age>=o.maxAge&&(this.staticSlabs.splice(s,1),t=!0)}if(t||this.staticSlabs.length>0){for(let s=0;s<this.staticSlabs.length;s++){const o=this.staticSlabs[s],r=o.age>o.maxAge-1.5?Math.max(0,(o.maxAge-o.age)/1.5):1,l=Math.min(1,o.age/.06),c=r*l;this.dummy.position.copy(o.pos),this.dummy.quaternion.copy(o.quat),this.dummy.scale.copy(o.scale).multiplyScalar(c),this.dummy.updateMatrix(),this.staticMesh.setMatrixAt(s,this.dummy.matrix)}for(let s=this.staticSlabs.length;s<this.maxStaticSlabs;s++)this.staticMesh.setMatrixAt(s,this.zeroScaleMatrix);this.staticMesh.instanceMatrix.needsUpdate=!0}let i=0;for(let s=0;s<this.flyingChunks.length;s++){const o=this.flyingChunks[s];if(!o.active)continue;if(o.age+=e,o.age>=o.maxAge){o.active=!1;continue}o.vel.y-=34*e,o.pos.addScaledVector(o.vel,e),o.pos.y<o.scale.y*.45&&(o.pos.y=o.scale.y*.45,o.vel.y=Math.abs(o.vel.y)*.28,o.vel.x*=.68,o.vel.z*=.68,o.angVel.multiplyScalar(.68)),o.rot.x+=o.angVel.x*e,o.rot.y+=o.angVel.y*e,o.rot.z+=o.angVel.z*e;const r=o.age>o.maxAge-.55?Math.max(0,(o.maxAge-o.age)/.55):1;this.dummy.position.copy(o.pos),this.dummy.rotation.copy(o.rot),this.dummy.scale.copy(o.scale).multiplyScalar(r),this.dummy.updateMatrix(),this.flyingMesh.setMatrixAt(i++,this.dummy.matrix)}for(let s=i;s<this.maxFlyingChunks;s++)this.flyingMesh.setMatrixAt(s,this.zeroScaleMatrix);this.flyingMesh.instanceMatrix.needsUpdate=!0;let n=0;for(let s=0;s<this.edgeBlocks.length;s++){const o=this.edgeBlocks[s];if(!o.active)continue;if(o.age+=e,o.age>=o.maxAge){o.active=!1;continue}const r=o.vel.y;o.vel.y-=42*e,o.pos.addScaledVector(o.vel,e);const l=o.scale.y*.74;o.pos.y<l&&(o.pos.y=l,r<-14&&this.spawnDust(new x(o.pos.x,.7,o.pos.z),new x((Math.random()-.5)*5,2.2,(Math.random()-.5)*5),1.8,5.8,.95,.46,!0,13157307),o.vel.y=Math.abs(o.vel.y)*.22,o.vel.y<1.8&&(o.vel.y=0),o.vel.x*=.58,o.vel.z*=.58,o.angVel.multiplyScalar(.55)),o.rot.x+=o.angVel.x*e,o.rot.y+=o.angVel.y*e,o.rot.z+=o.angVel.z*e;const c=o.age>o.maxAge-.8?Math.max(0,(o.maxAge-o.age)/.8):1;this.dummy.position.copy(o.pos),this.dummy.rotation.copy(o.rot),this.dummy.scale.copy(o.scale).multiplyScalar(c),this.dummy.updateMatrix(),this.edgeBlockMesh.setMatrixAt(n++,this.dummy.matrix)}for(let s=n;s<this.maxEdgeBlocks;s++)this.edgeBlockMesh.setMatrixAt(s,this.zeroScaleMatrix);this.edgeBlockMesh.instanceMatrix.needsUpdate=!0;for(let s=0;s<this.dustPuffs.length;s++){const o=this.dustPuffs[s],r=this.dustSprites[s];if(!o.active){r.visible=!1;continue}if(o.age+=e,o.age>=o.maxAge){o.active=!1,r.visible=!1;continue}o.vel.multiplyScalar(Math.exp(-2.6*e)),o.pos.addScaledVector(o.vel,e),o.flatGround&&o.pos.y<.7&&(o.pos.y=.7),o.rot+=o.rotSpeed*e;const l=o.age/o.maxAge,c=1-Math.pow(1-l,2.5),h=G.lerp(o.startScale,o.maxScale,c),u=l<.14?l/.14*o.baseAlpha:(1-(l-.14)/.86)*o.baseAlpha;r.visible=!0,r.position.copy(o.pos),r.scale.set(h*(o.flatGround?1.55:1),h*(o.flatGround?.72:1),1),r.material.rotation=o.rot,r.material.color.setHex(o.color),r.material.opacity=Math.max(0,u)}for(let s=this.groundRings.length-1;s>=0;s--){const o=this.groundRings[s];if(o.age+=e,o.age>=o.maxAge){this.scene.remove(o.mesh),o.mat.dispose(),this.groundRings.splice(s,1);continue}const r=o.age/o.maxAge,l=1-Math.pow(1-r,2.6);o.mesh.scale.setScalar(G.lerp(o.startScale,o.maxScale,l)),o.mat.uniforms.uProgress.value=r}for(let s=this.scorchDecals.length-1;s>=0;s--){const o=this.scorchDecals[s];if(o.age+=e,o.age>=o.maxAge){this.scene.remove(o.mesh),o.mat.dispose(),this.scorchDecals.splice(s,1);continue}o.mat.uniforms.uAge.value=o.age}}setQualityScale(e){this.qualityScale=G.clamp(e,.35,1)}reset(){for(const e of this.groundRings)this.scene.remove(e.mesh),e.mat.dispose();this.groundRings.length=0;for(const e of this.scorchDecals)this.scene.remove(e.mesh),e.mat.dispose();this.scorchDecals.length=0,this.staticSlabs.length=0;for(let e=0;e<this.maxStaticSlabs;e++)this.staticMesh.setMatrixAt(e,this.zeroScaleMatrix);this.staticMesh.instanceMatrix.needsUpdate=!0;for(let e=0;e<this.maxFlyingChunks;e++)this.flyingChunks[e].active=!1,this.flyingMesh.setMatrixAt(e,this.zeroScaleMatrix);this.flyingMesh.instanceMatrix.needsUpdate=!0;for(let e=0;e<this.maxEdgeBlocks;e++)this.edgeBlocks[e].active=!1,this.edgeBlockMesh.setMatrixAt(e,this.zeroScaleMatrix);this.edgeBlockMesh.instanceMatrix.needsUpdate=!0;for(let e=0;e<this.maxDustPuffs;e++)this.dustPuffs[e].active=!1,this.dustSprites[e].visible=!1}}const Mi=1e-4;function Ag(a,e,t){const i=t.clone().normalize(),n=i.dot(e),s=a.getAttribute("position");if(!s||s.count<3)return null;const o=a.getIndex(),r=o?o.count/3:s.count/3,l=[],c=[],h=[],u=new x,d=new x,f=new x,g=(R,b,_,D)=>{R.push(b.x,b.y,b.z,_.x,_.y,_.z,D.x,D.y,D.z)},v=(R,b,_,D)=>{const F=b-D,I=Math.abs(F)>1e-7?G.clamp(b/F,0,1):.5;return new x().lerpVectors(R,_,I)};for(let R=0;R<r;R++){const b=o?o.getX(R*3):R*3,_=o?o.getX(R*3+1):R*3+1,D=o?o.getX(R*3+2):R*3+2;u.fromBufferAttribute(s,b),d.fromBufferAttribute(s,_),f.fromBufferAttribute(s,D);const F=i.dot(u)-n,I=i.dot(d)-n,O=i.dot(f)-n,q=F>=-Mi,V=I>=-Mi,$=O>=-Mi,W=F<=Mi,ce=I<=Mi,pe=O<=Mi;if(q&&V&&$){g(c,u,d,f);continue}if(W&&ce&&pe){g(l,u,d,f);continue}const ye=[u.clone(),d.clone(),f.clone()],Ie=[F,I,O],ze=[F>Mi,I>Mi,O>Mi],Z=(ze[0]?1:0)+(ze[1]?1:0)+(ze[2]?1:0);let se=0;const Me=Z===1;for(let xt=0;xt<3;xt++)if(ze[xt]===Me){se=xt;break}const te=ye[se],Ee=ye[(se+1)%3],we=ye[(se+2)%3],Be=Ie[se],lt=Ie[(se+1)%3],Ye=Ie[(se+2)%3],tt=v(te,Be,Ee,lt),k=v(te,Be,we,Ye);h.push(tt,k),Me?(g(c,te,tt,k),g(l,Ee,we,k),g(l,Ee,k,tt)):(g(l,te,tt,k),g(c,Ee,we,k),g(c,Ee,k,tt))}if(l.length<9||c.length<9||h.length<3)return null;const m=[];for(let R=0;R<h.length;R++){const b=h[R];let _=!1;for(let D=0;D<m.length;D++)if(m[D].distanceToSquared(b)<1e-4){_=!0;break}_||m.push(b)}if(m.length<3)return null;const p=new x;for(const R of m)p.add(R);p.divideScalar(m.length);const y=Math.abs(i.y)<.9?new x(0,1,0):new x(1,0,0),M=new x().crossVectors(y,i).normalize(),S=new x().crossVectors(i,M).normalize();m.sort((R,b)=>{const _=Math.atan2(R.clone().sub(p).dot(S),R.clone().sub(p).dot(M)),D=Math.atan2(b.clone().sub(p).dot(S),b.clone().sub(p).dot(M));return _-D});const E=[],w=[];for(let R=0;R<m.length;R++){const b=m[R],_=m[(R+1)%m.length];g(E,p,b,_),g(w,p,_,b)}const C=(R,b)=>{const _=R.length/3,D=b.length/3,F=new Float32Array(R.length+b.length);F.set(R,0),F.set(b,R.length);const I=new ht;return I.setAttribute("position",new Ct(F,3)),I.computeVertexNormals(),I.addGroup(0,_,0),I.addGroup(_,D,1),I.computeBoundingBox(),I.computeBoundingSphere(),I};return{lowerGeo:C(l,E),upperGeo:C(c,w),capCenterLocal:p}}class Eg{scene;destruction;audio;chunks=[];activeGlowObstacles=[];maxDynamicChunks=44;constructor(e,t,i){this.scene=e,this.destruction=t,this.audio=i}createMoltenCutMaterial(){return new ai({color:16765514,emissive:16752156,emissiveIntensity:2.45,roughness:.35,metalness:.08,side:Ve})}sliceObstaclesAlongBlade(e,t,i,n,s=440,o=60){const r=i.clone().normalize(),l=n.clone().normalize();l.y<0&&l.negate();const c=new x().crossVectors(r,l).normalize(),h=[];let u=0;const d=[],f=[new x,new x,new x,new x,new x,new x,new x,new x],g=e.length;for(let m=0;m<g;m++){const p=e[m];if(p.intact===!1||!p.mesh.visible||(p.slicedCount??0)>=6||Math.max(p.size.x,p.size.y,p.size.z)<4.2)continue;const y=p.center.clone().sub(t),M=y.dot(r),S=p.size.length()*.5;if(M+S<2||M-S>s||Math.abs(y.dot(c))-S>o)continue;const w=p.box;f[0].set(w.min.x,w.min.y,w.min.z),f[1].set(w.min.x,w.min.y,w.max.z),f[2].set(w.min.x,w.max.y,w.min.z),f[3].set(w.min.x,w.max.y,w.max.z),f[4].set(w.max.x,w.min.y,w.min.z),f[5].set(w.max.x,w.min.y,w.max.z),f[6].set(w.max.x,w.max.y,w.min.z),f[7].set(w.max.x,w.max.y,w.max.z);let C=1/0,R=-1/0;for(let b=0;b<8;b++){const _=f[b].clone().sub(t).dot(l);_<C&&(C=_),_>R&&(R=_)}C<-1.35&&R>1.35&&d.push({obs:p,forwardDist:M})}d.sort((m,p)=>m.forwardDist-p.forwardDist);const v=Math.min(d.length,12);for(let m=0;m<v;m++){const{obs:p}=d[m],y=p.mesh;y.updateMatrixWorld(!0);const M=new Xe().copy(y.matrixWorld).invert(),S=t.clone().applyMatrix4(M),E=new Ne().getNormalMatrix(M),w=l.clone().applyMatrix3(E).normalize(),C=Ag(y.geometry,S,w);if(!C)continue;p.isSlicedChunk||p.originalGeo?y.geometry.dispose():(p.originalGeo=y.geometry,p.originalMat=y.material,p.originalBox=p.box.clone(),p.originalCenter=p.center.clone(),p.originalSize=p.size.clone());const R=p.originalMat??y.material,b=Array.isArray(R)?R[0]:R,_=this.createMoltenCutMaterial(),D=this.createMoltenCutMaterial();if(p.cutGlowMat&&p.cutGlowMat.dispose(),p.cutGlowMat=_,p.cutGlowAge=0,p.slicedCount=(p.slicedCount??0)+1,this.activeGlowObstacles.includes(p)||this.activeGlowObstacles.push(p),p.isSlicedChunk){const we=this.chunks.find(Be=>Be.obs===p);we&&(we.cutMat=_,we.age=0)}y.geometry=C.lowerGeo,y.material=[b,_],y.updateMatrixWorld(!0),p.box.setFromObject(y),p.box.getCenter(p.center),p.box.getSize(p.size);const F=C.upperGeo;F.computeBoundingBox();const I=F.boundingBox,O=new x;I.getCenter(O),F.translate(-O.x,-O.y,-O.z),F.computeBoundingBox(),F.computeBoundingSphere();const q=O.clone().applyMatrix4(y.matrixWorld),V=C.capCenterLocal.clone().applyMatrix4(y.matrixWorld);h.push(V);const $=new ae(F,[b,D]);$.position.copy(q),$.quaternion.copy(y.quaternion),$.scale.copy(y.scale),$.castShadow=!0,$.receiveShadow=!0,$.updateMatrixWorld(!0),this.scene.add($);const W=new di().setFromObject($),ce=new x,pe=new x;W.getCenter(ce),W.getSize(pe);const ye={box:W,center:ce,size:pe,mesh:$,intact:!0,isSlicedChunk:!0,isRotated:!0,slicedCount:p.slicedCount,originalMat:b,cutGlowMat:D,cutGlowAge:0};e.push(ye);const Ie=m%2===0?1:-1,ze=r.clone().multiplyScalar(.55).addScaledVector(c,Ie*(.65+Math.random()*.35)).projectOnPlane(l).normalize(),Z=12+Math.random()*7.5,se=ze.multiplyScalar(Z),Me=se.clone().add(new x(0,2.5+Math.random()*2.5,0)),te=new x().crossVectors(new x(0,1,0),ze);te.lengthSq()<.01&&te.set(1,0,0),te.normalize();const Ee=te.multiplyScalar(.36+Math.random()*.36);if(Ee.y+=(Math.random()-.5)*.22,this.chunks.length>=this.maxDynamicChunks){const we=this.chunks.shift();we&&this.disposeChunk(we,e)}this.chunks.push({mesh:$,obs:ye,cutMat:D,vel:Me,slideVel:se,angVel:Ee,pauseTimer:.14+Math.min(.08,m*.015),age:0,hasLanded:!1,settled:!1,active:!0}),this.destruction.spawnSkimDebris(V,se.clone().multiplyScalar(2.4),1.45,V.y),u++}return{slicedCount:u,slicePoints:h}}updateMoltenMaterial(e,t){const i=G.clamp(t/7,0,1),n=Math.pow(i,.72);if(n<.45){const s=n/.45;e.color.setRGB(G.lerp(1,.96,s),G.lerp(.88,.48,s),G.lerp(.28,.12,s)),e.emissive.setRGB(1,G.lerp(.72,.34,s),G.lerp(.14,.04,s)),e.emissiveIntensity=G.lerp(2.45,1.35,s)}else{const s=(n-.45)/.55;e.color.setRGB(G.lerp(.96,.28,s),G.lerp(.48,.31,s),G.lerp(.12,.35,s)),e.emissive.setRGB(G.lerp(1,.03,s),G.lerp(.34,.02,s),.02),e.emissiveIntensity=G.lerp(1.35,0,s)}}update(e){for(let t=this.activeGlowObstacles.length-1;t>=0;t--){const i=this.activeGlowObstacles[t];if(!i.cutGlowMat){this.activeGlowObstacles.splice(t,1);continue}i.cutGlowAge=(i.cutGlowAge??0)+e,this.updateMoltenMaterial(i.cutGlowMat,i.cutGlowAge),i.cutGlowAge>=7.2&&this.activeGlowObstacles.splice(t,1)}for(let t=this.chunks.length-1;t>=0;t--){const i=this.chunks[t];if(!i.active){this.chunks.splice(t,1);continue}if(i.age+=e,i.age<=7.4&&this.updateMoltenMaterial(i.cutMat,i.age),!i.settled){if(i.pauseTimer>0?(i.pauseTimer-=e,i.mesh.position.addScaledVector(i.slideVel,e*.16)):(i.vel.y-=30*e,i.mesh.position.addScaledVector(i.vel,e),i.mesh.rotation.x+=i.angVel.x*e,i.mesh.rotation.y+=i.angVel.y*e,i.mesh.rotation.z+=i.angVel.z*e),i.mesh.updateMatrixWorld(!0),i.obs.box.setFromObject(i.mesh),i.obs.box.min.y<0){const n=-i.obs.box.min.y;if(i.mesh.position.y+=n,i.mesh.updateMatrixWorld(!0),i.obs.box.setFromObject(i.mesh),!i.hasLanded&&Math.abs(i.vel.y)>7.5){i.hasLanded=!0;const s=new x(i.mesh.position.x,.25,i.mesh.position.z),o=G.clamp(i.obs.size.length()*.16,4.5,11.5);this.destruction.spawnCrater(s,new x(0,1,0),o),this.audio.playBuildingCollapse(.78)}i.vel.y=Math.abs(i.vel.y)*.14,i.vel.y<1.8&&(i.vel.y=0),i.vel.x*=Math.exp(-5.4*e),i.vel.z*=Math.exp(-5.4*e),i.angVel.multiplyScalar(Math.exp(-6.2*e)),i.vel.lengthSq()<.08&&i.angVel.lengthSq()<.008&&i.pauseTimer<=0&&(i.vel.set(0,0,0),i.angVel.set(0,0,0),i.settled=!0)}i.obs.box.getCenter(i.obs.center),i.obs.box.getSize(i.obs.size)}}}disposeChunk(e,t){if(e.active=!1,this.scene.remove(e.mesh),e.mesh.geometry.dispose(),e.cutMat.dispose(),t){const i=t.indexOf(e.obs);i!==-1&&t.splice(i,1)}}reset(e){for(let t=0;t<this.chunks.length;t++)this.disposeChunk(this.chunks[t],e);this.chunks=[],this.activeGlowObstacles=[];for(let t=e.length-1;t>=0;t--){const i=e[t];if(i.isSlicedChunk){this.scene.remove(i.mesh),i.mesh.geometry.dispose(),i.cutGlowMat&&i.cutGlowMat.dispose(),e.splice(t,1);continue}i.originalGeo&&(i.mesh.geometry.dispose(),i.mesh.geometry=i.originalGeo,i.originalMat&&(i.mesh.material=i.originalMat),i.cutGlowMat&&(i.cutGlowMat.dispose(),i.cutGlowMat=void 0),i.originalBox&&i.box.copy(i.originalBox),i.originalCenter&&i.center.copy(i.originalCenter),i.originalSize&&i.size.copy(i.originalSize),i.originalGeo=void 0,i.originalMat=void 0,i.originalBox=void 0,i.originalCenter=void 0,i.originalSize=void 0,i.slicedCount=0,i.cutGlowAge=0)}}}const cc=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Cg=`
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
`,Rg=`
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
`;function Pg(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");t.clearRect(0,0,128,128);const i=[[64,64,46,.42],[46,58,32,.34],[82,62,34,.34],[62,46,28,.3],[58,80,30,.28]];for(const[s,o,r,l]of i){const c=t.createRadialGradient(s,o,r*.1,s,o,r);c.addColorStop(0,`rgba(255,255,255,${l})`),c.addColorStop(.55,`rgba(220,224,230,${l*.55})`),c.addColorStop(1,"rgba(200,205,212,0)"),t.fillStyle=c,t.beginPath(),t.arc(s,o,r,0,Math.PI*2),t.fill()}const n=new Cr(e);return n.needsUpdate=!0,n}class Dg{scene;barriers=[];hitEffects=[];smokePuffs=[];smokeSprites=[];specks=[];quadGeo;wispTex;darkSpeckMesh;brightSpeckMesh;maxSpecks=160;maxSmokePuffs=96;maxPanelsPerTeam=6;dummy=new dt;zeroMat=new Xe().makeScale(0,0,0);boltCheckCooldown=new Map;elapsedTime=0;lastPattern=-1;constructor(e){this.scene=e,this.quadGeo=new vt(1,1),this.wispTex=Pg();for(let s=0;s<this.maxSmokePuffs;s++){const o=new Ar({map:this.wispTex,transparent:!0,opacity:0,depthWrite:!1,color:13949151}),r=new Jc(o);r.visible=!1,r.renderOrder=13,e.add(r),this.smokeSprites.push(r),this.smokePuffs.push({active:!1,pos:new x,vel:new x,startScale:1,maxScale:3,rot:0,rotSpeed:0,age:0,maxAge:.45,baseAlpha:.45,color:13949151})}const t=new Tt(.11,.11,.11),i=new Ze({color:1447966}),n=new Ze({color:16768926,blending:Oe,depthWrite:!1});this.darkSpeckMesh=new In(t,i,this.maxSpecks),this.darkSpeckMesh.frustumCulled=!1,e.add(this.darkSpeckMesh),this.brightSpeckMesh=new In(t,n,this.maxSpecks),this.brightSpeckMesh.frustumCulled=!1,e.add(this.brightSpeckMesh);for(let s=0;s<this.maxSpecks;s++)this.specks.push({active:!1,pos:new x,vel:new x,age:0,maxAge:.35,size:1,bright:!1}),this.darkSpeckMesh.setMatrixAt(s,this.zeroMat),this.brightSpeckMesh.setMatrixAt(s,this.zeroMat);this.darkSpeckMesh.instanceMatrix.needsUpdate=!0,this.brightSpeckMesh.instanceMatrix.needsUpdate=!0}pickNextPattern(){let e=Math.floor(Math.random()*6);return e===this.lastPattern&&(e=(e+1+Math.floor(Math.random()*4))%6),this.lastPattern=e,e}planDefenseForThreat(e,t,i,n,s,o=7792895){const r=this.boltCheckCooldown.get(t)??0;if(this.elapsedTime<r)return!1;const l=n.length();if(l<1)return!1;const c=n.clone().divideScalar(l),h=e.clone().sub(i),u=h.length();if(u>78||u<2.4)return!1;const d=h.dot(c);if(d<=1.2)return!1;const g=i.clone().addScaledVector(c,d).distanceTo(e);if(g>15.5)return!1;let m=null;for(const I of this.barriers){if(I.shatter||I.team!==s)continue;const O=this.rayHitPanelInfo(i,c,d+2.5,I);if(O){if(O.radialDist<=I.radius*.52)return this.boltCheckCooldown.set(t,this.elapsedTime+(u<16?.12:.32)),I.maxAge=Math.max(I.maxAge,I.age+.62),!1;!m&&O.radialDist<=I.radius*1.22&&I.hitCount===0&&I.age<.45&&(m={barrier:I,hitPt:O.point})}}if(m){const I=m.barrier,O=m.hitPt.clone();if(O.y<2.5&&(O.y=2.5),this.isClearOfActivePanels(O,I.radius*1.45,s,I))return I.targetPos.copy(O),I.maxAge=Math.max(I.maxAge,I.age+.65),this.boltCheckCooldown.set(t,this.elapsedTime+.14),!0}const p=Math.max(3.6,Math.min(21.5,d-1.4));let y;d>=30?y=Math.min(p,14.5+Math.random()*6):d>=15?y=G.clamp(d*.64,9.5,p):y=G.clamp(d*.64,3.6,p);const M=y*y,S=Math.min(g*g,M*.72),E=Math.sqrt(Math.max(1.2,M-S)),w=Math.max(1.2,d-E),R=5.95+G.clamp((y-5.5)*.09,0,1.35)+(Math.random()-.5)*.6,b=R*.86,_=[0,3,-3,5.8,-5.4,8.6,-7.8];let D=null;for(const I of _){const O=w+I;if(O<1.1||O>d-1.1)continue;const q=i.clone().addScaledVector(c,O);q.y<2.6&&(q.y=2.6);const V=q.distanceTo(e);if(!(V<3.4||V>23)&&this.isClearOfActivePanels(q,b,s)){D=q;break}}if(!D){const I=Math.max(1,d-Math.min(5.6,d*.56)),O=i.clone().addScaledVector(c,I);O.y<2.5&&(O.y=2.5),D=O}const F=c.clone().negate();return this.createPanel(D,F,{team:s,scale:R,duration:1.12+Math.random()*.32,color:o,shatter:!1,pattern:this.pickNextPattern()}),this.boltCheckCooldown.set(t,this.elapsedTime+.16),!0}planDefenseForBeam(e,t,i,n,s,o,r,l=7792895){const c=i.clone().normalize(),u=e.clone().sub(t).dot(c);if(u<=2.5||u>n+6||t.clone().addScaledVector(c,u).distanceTo(e)>13.4+s)return null;const g=o?Math.max(10.6,s*3.15):G.clamp(s*3.45+1.6,6.2,9.2),v=g*.42,m=this.interceptBeam(t,c,u+1,r);if(m){const E=this.barriers[m.barrierIndex];if(E&&E.radius>=v*.85&&m.point.distanceTo(E.pos)<=E.radius*.65)return E.maxAge=Math.max(E.maxAge,E.age+.36),m}const p=G.clamp(u*.48,4.8,Math.min(18.5,u-2.2)),y=Math.max(2,u-p),M=t.clone().addScaledVector(c,y);M.y<g*.36&&(M.y=g*.36);const S=c.clone().negate();return this.createPanel(M,S,{team:r,scale:g,duration:o?.95:.88,color:l,shatter:!1,pattern:this.pickNextPattern()}),this.interceptBeam(t,c,u+1.5,r)}interceptBeam(e,t,i,n){let s=null,o=1/0;for(let r=0;r<this.barriers.length;r++){const l=this.barriers[r];if(l.shatter||l.team!==n||l.maxAge-l.age<.03)continue;const c=t.dot(l.normal);if(Math.abs(c)<.08)continue;const h=l.pos.clone().sub(e).dot(l.normal)/c;if(h<.5||h>i)continue;const u=e.clone().addScaledVector(t,h);u.distanceTo(l.pos)<=l.radius*.96&&h<o&&(o=h,s={point:u,normal:l.normal.clone(),panelPos:l.pos.clone(),distance:h,barrierIndex:r})}return s}pulseBarrierHit(e,t,i,n){const s=this.barriers[e];s&&!s.shatter&&(s.hitFlash=1,s.hitCount++,s.maxAge=Math.max(s.maxAge,s.age+.34)),this.spawnShieldHitVfx(t,i,n)}shatterBarrierAt(e){const t=this.barriers[e];!t||t.shatter||(t.shatter=!0,t.age=0,t.maxAge=.42,t.hitFlash=1,t.driftVel.copy(t.normal).multiplyScalar(-11),t.mat.uniforms.uShatter.value=1,this.spawnShieldHitVfx(t.pos,t.normal,"heavy"))}interceptBolt(e,t,i,n,s="bolt"){const o=t.clone().sub(e),r=o.length();if(r<1e-5)return null;const l=o.clone().divideScalar(r);let c=null,h=1/0,u=null;for(let d=0;d<this.barriers.length;d++){const f=this.barriers[d];if(f.shatter||f.team!==n||f.maxAge-f.age<.04)continue;const g=l.dot(f.normal);if(Math.abs(g)<.08)continue;const v=f.pos.clone().sub(e).dot(f.normal)/g;if(v<-i*1.1||v>r+i*1.1)continue;const m=e.clone().addScaledVector(l,G.clamp(v,0,r));m.distanceTo(f.pos)<=f.radius*.8+i*.25&&v<h&&(h=v,u=f,c={point:m,normal:f.normal.clone(),panelPos:f.pos.clone(),distance:Math.max(0,v),barrierIndex:d})}return u&&c?(u.hitFlash=1,u.hitCount++,u.maxAge=Math.max(u.maxAge,u.age+.48),this.spawnShieldHitVfx(c.point,c.normal,s),c):null}spawnCluster(e,t,i={}){const n=i.team??"player",s=i.scale??6.2,o=i.duration??.95,r=!!i.shatter,l=i.minSpacing??s*.88,c=t.clone().normalize();let h=e.clone();if(!r&&!this.isClearOfActivePanels(h,l,n)){const u=i.anchorCenter,d=i.shellRadius??(u?e.distanceTo(u):8.5),f=Math.abs(c.y)>.9?new x(1,0,0):new x(0,1,0),g=new x().crossVectors(c,f).normalize(),v=new x().crossVectors(c,g).normalize();for(let m=0;m<12;m++){const p=m/12*Math.PI*2,y=u?u.clone().add(c.clone().addScaledVector(g,Math.cos(p)*.58).addScaledVector(v,Math.sin(p)*.58).normalize().multiplyScalar(d)):e.clone().addScaledVector(g,Math.cos(p)*l).addScaledVector(v,Math.sin(p)*l);if(y.y<2.2&&(y.y=2.2),this.isClearOfActivePanels(y,l,n)){h=y;break}}}return this.createPanel(h,c,{team:n,scale:s,duration:o,color:i.color??7792895,shatter:r,pattern:i.pattern??this.pickNextPattern()}),r&&this.spawnShieldHitVfx(h,c,"heavy"),h}spawnShieldHitVfx(e,t,i="bolt"){const n=t.clone().normalize(),s=e.clone().addScaledVector(n,.14),o=i==="bolt"?0:i==="beam"?1:2,r=new We({transparent:!0,depthWrite:!1,side:Ve,blending:Oe,uniforms:{uProgress:{value:0},uSeed:{value:Math.random()*50},uMode:{value:o}},vertexShader:cc,fragmentShader:Rg}),l=new gt;l.position.copy(s),l.lookAt(s.clone().add(n)),l.renderOrder=14;const c=new ae(this.quadGeo,r);c.rotation.z=Math.random()*Math.PI*2,l.add(c),this.scene.add(l);const h=i==="bolt"?1.45:i==="beam"?2.6:2.2,u=i==="bolt"?4.2:i==="beam"?7.6:6.2,d=i==="bolt"?.27:i==="beam"?.23:.3;c.scale.setScalar(h),this.hitEffects.push({group:l,kind:i,flashMesh:c,flashMat:r,age:0,maxAge:d,baseScale:h,maxScale:u});const f=Math.abs(n.y)>.9?new x(1,0,0):new x(0,1,0),g=new x().crossVectors(n,f).normalize(),v=new x().crossVectors(n,g).normalize(),m=i==="bolt"?3:i==="beam"?2:4,p=i==="beam"?12381951:i==="heavy"?16770226:13291736;for(let S=0;S<m;S++){const E=Math.random()*Math.PI*2,w=(i==="bolt"?3.2:5.6)+Math.random()*3.8,C=n.clone().multiplyScalar(1.8+Math.random()*2.4).addScaledVector(g,Math.cos(E)*w).addScaledVector(v,Math.sin(E)*w);this.spawnSmokeWisp(s.clone().addScaledVector(g,(Math.random()-.5)*.4).addScaledVector(v,(Math.random()-.5)*.4),C,i==="heavy"?1.35:.85,i==="heavy"?4.6:2.95,i==="bolt"?.48+Math.random()*.22:.54+Math.random()*.22,i==="bolt"?.44:.52,p)}const y=i==="bolt"?13:i==="beam"?16:22;let M=0;for(let S=0;S<this.specks.length&&M<y;S++){const E=this.specks[S];if(E.active)continue;const w=Math.random()*Math.PI*2,C=(i==="bolt"?6:10)+Math.random()*(i==="bolt"?10.5:15),R=(i==="bolt"?2.4:5.2)+Math.random()*5;E.active=!0,E.pos.copy(s).addScaledVector(g,(Math.random()-.5)*.35).addScaledVector(v,(Math.random()-.5)*.35),E.vel.copy(n).multiplyScalar(R).addScaledVector(g,Math.cos(w)*C).addScaledVector(v,Math.sin(w)*C),E.age=0,E.maxAge=.28+Math.random()*.28,E.bright=i==="beam"?M%2===0:M%3===0,E.size=E.bright?.58+Math.random()*.48:.62+Math.random()*.62,M++}}spawnSmokeWisp(e,t,i,n,s,o,r){for(let l=0;l<this.smokePuffs.length;l++){const c=this.smokePuffs[l];if(!c.active){c.active=!0,c.pos.copy(e),c.vel.copy(t),c.startScale=i,c.maxScale=n,c.rot=Math.random()*Math.PI*2,c.rotSpeed=(Math.random()-.5)*1.4,c.age=0,c.maxAge=s,c.baseAlpha=o,c.color=r;return}}}createPanel(e,t,i){if(!i.shatter){let r=0,l=-1;for(let c=0;c<this.barriers.length;c++){const h=this.barriers[c];!h.shatter&&h.team===i.team&&(r++,l===-1&&(l=c))}if(r>=this.maxPanelsPerTeam&&l!==-1){const c=this.barriers[l];c.maxAge=Math.min(c.maxAge,c.age+.24)}}const n=Math.random()*50,s=new We({transparent:!0,depthWrite:!1,side:Ve,blending:wi,uniforms:{uAge:{value:0},uMaxAge:{value:i.duration},uHitFlash:{value:i.shatter?1:.26},uShatter:{value:i.shatter?1:0},uSeed:{value:n},uPattern:{value:i.pattern},uColor:{value:new ge(i.color)}},vertexShader:cc,fragmentShader:Cg}),o=new ae(this.quadGeo,s);if(o.position.copy(e),o.scale.setScalar(i.scale*1.18),o.lookAt(e.clone().add(t)),o.rotateZ(Math.floor(Math.random()*6)*(Math.PI/3)),o.renderOrder=12,this.scene.add(o),this.barriers.push({mesh:o,mat:s,pos:e.clone(),targetPos:e.clone(),normal:t.clone().normalize(),radius:i.scale*.48,team:i.team,age:0,maxAge:i.duration,hitFlash:i.shatter?1:.26,hitCount:0,shatter:i.shatter,driftVel:i.shatter?t.clone().multiplyScalar(-9.5):new x,seed:n,pattern:i.pattern}),this.barriers.length>16){const r=this.barriers.shift();this.scene.remove(r.mesh),r.mat.dispose()}}rayHitPanelInfo(e,t,i,n){const s=t.dot(n.normal);if(Math.abs(s)<.08)return null;const o=n.pos.clone().sub(e).dot(n.normal)/s;if(o<0||o>i)return null;const r=e.clone().addScaledVector(t,o);return{point:r,radialDist:r.distanceTo(n.pos)}}isClearOfActivePanels(e,t,i,n){const s=t*t;for(const o of this.barriers)if(!(o===n||o.shatter||o.team!==i)&&o.pos.distanceToSquared(e)<s)return!1;return!0}update(e){this.elapsedTime+=e;const t=1-Math.exp(-16*e);for(let s=this.barriers.length-1;s>=0;s--){const o=this.barriers[s];if(o.age+=e,o.hitFlash=Math.max(0,o.hitFlash-e*6.5),o.age>=o.maxAge){this.scene.remove(o.mesh),o.mat.dispose(),this.barriers.splice(s,1);continue}o.mat.uniforms.uAge.value=o.age,o.mat.uniforms.uMaxAge.value=o.maxAge,o.mat.uniforms.uHitFlash.value=o.hitFlash,o.shatter?(o.mesh.position.addScaledVector(o.driftVel,e),o.pos.copy(o.mesh.position)):(o.pos.lerp(o.targetPos,t),o.mesh.position.copy(o.pos))}this.boltCheckCooldown.size>320&&this.boltCheckCooldown.clear();for(let s=this.hitEffects.length-1;s>=0;s--){const o=this.hitEffects[s];if(o.age+=e,o.age>=o.maxAge){this.scene.remove(o.group),o.flashMat.dispose(),this.hitEffects.splice(s,1);continue}const r=o.age/o.maxAge,l=1-Math.pow(1-r,2.8);o.flashMesh.scale.setScalar(G.lerp(o.baseScale,o.maxScale,l)),o.flashMat.uniforms.uProgress.value=r}for(let s=0;s<this.smokePuffs.length;s++){const o=this.smokePuffs[s],r=this.smokeSprites[s];if(!o.active){r.visible=!1;continue}if(o.age+=e,o.age>=o.maxAge){o.active=!1,r.visible=!1;continue}o.vel.multiplyScalar(Math.exp(-3.2*e)),o.pos.addScaledVector(o.vel,e),o.rot+=o.rotSpeed*e;const l=o.age/o.maxAge,c=1-Math.pow(1-l,2.4),h=G.lerp(o.startScale,o.maxScale,c),u=l<.16?l/.16*o.baseAlpha:(1-(l-.16)/.84)*o.baseAlpha;r.visible=!0,r.position.copy(o.pos),r.scale.set(h,h,1),r.material.rotation=o.rot,r.material.color.setHex(o.color),r.material.opacity=Math.max(0,u)}let i=0,n=0;for(let s=0;s<this.specks.length;s++){const o=this.specks[s];if(!o.active)continue;if(o.age+=e,o.age>=o.maxAge){o.active=!1;continue}o.vel.y-=8.5*e,o.vel.multiplyScalar(Math.exp(-3.4*e)),o.pos.addScaledVector(o.vel,e);const r=o.age/o.maxAge,l=o.size*(1-r);this.dummy.position.copy(o.pos),this.dummy.rotation.set(o.age*10,o.age*7,0),this.dummy.scale.setScalar(Math.max(.05,l)),this.dummy.updateMatrix(),o.bright?this.brightSpeckMesh.setMatrixAt(n++,this.dummy.matrix):this.darkSpeckMesh.setMatrixAt(i++,this.dummy.matrix)}for(let s=i;s<this.maxSpecks;s++)this.darkSpeckMesh.setMatrixAt(s,this.zeroMat);for(let s=n;s<this.maxSpecks;s++)this.brightSpeckMesh.setMatrixAt(s,this.zeroMat);this.darkSpeckMesh.instanceMatrix.needsUpdate=!0,this.brightSpeckMesh.instanceMatrix.needsUpdate=!0}reset(){for(const e of this.barriers)this.scene.remove(e.mesh),e.mat.dispose();this.barriers.length=0,this.boltCheckCooldown.clear();for(const e of this.hitEffects)this.scene.remove(e.group),e.flashMat.dispose();this.hitEffects.length=0;for(let e=0;e<this.smokePuffs.length;e++)this.smokePuffs[e].active=!1,this.smokeSprites[e].visible=!1;for(let e=0;e<this.specks.length;e++)this.specks[e].active=!1,this.darkSpeckMesh.setMatrixAt(e,this.zeroMat),this.brightSpeckMesh.setMatrixAt(e,this.zeroMat);this.darkSpeckMesh.instanceMatrix.needsUpdate=!0,this.brightSpeckMesh.instanceMatrix.needsUpdate=!0}}const kg=`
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
`,Lg=`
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
`,Ig=`
  varying vec3 vNormalView;
  varying vec3 vViewPos;
  void main() {
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormalView = normalize(normalMatrix * normal);
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`,Bg=`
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
`,Fg=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Ug=`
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
`;class Ng{scene;explosions=[];sphereGeo;ringGeo;spikeGeo;smokeGeo;quadGeo;constructor(e){this.scene=e,this.sphereGeo=new Ss(1,2),this.ringGeo=new Xn(.76,1,28),this.spikeGeo=new en(.055,1,4),this.spikeGeo.translate(0,.5,0),this.smokeGeo=new Ss(.72,1),this.quadGeo=new vt(2,2)}spawn(e,t=4.5,i=.72,n="classic"){const s=n==="energy_clash",o=new gt;o.position.copy(e);const r=new We({transparent:!0,depthWrite:!0,uniforms:{uProgress:{value:0},uSeed:{value:Math.random()*50},uEnergyStyle:{value:s?1:0}},vertexShader:kg,fragmentShader:Lg}),l=new gt,c=new ae(this.sphereGeo,r);if(c.scale.setScalar(s?1.18:1.05),l.add(c),!s){const S=[[.65,.35,.2,.78],[-.62,.28,-.25,.74],[.18,.75,-.35,.72],[-.25,-.32,.58,.66],[.2,.15,-.62,.64]];for(const[E,w,C,R]of S){const b=new ae(this.sphereGeo,r);b.position.set(E,w,C),b.scale.setScalar(R),l.add(b)}}o.add(l);let h=null,u=null;t>=3.2&&(u=new We({transparent:!0,depthWrite:!1,side:Ve,blending:Oe,uniforms:{uProgress:{value:0},uSeed:{value:Math.random()*50},uTint:{value:new ge(s?13809919:16765562)}},vertexShader:Fg,fragmentShader:Ug}),h=new ae(this.quadGeo,u),h.scale.setScalar(4.4),h.renderOrder=16,o.add(h));const d=new Ze({color:s?15258879:16770206,transparent:!0,opacity:.92,side:Ve,blending:Oe,depthWrite:!1}),f=new ae(this.ringGeo,d);f.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,0),o.add(f);const g=new gt,v=new Ze({color:s?15919359:16776416,transparent:!0,opacity:.96,blending:Oe,depthWrite:!1}),m=s?26:22;for(let S=0;S<m;S++){const E=new ae(this.spikeGeo,v),w=new x(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize();E.quaternion.setFromUnitVectors(new x(0,1,0),w),S<(s?18:12)?E.scale.set(.6+Math.random()*.45,(s?3.8:3.2)+Math.random()*3,.6):(E.position.copy(w).multiplyScalar(1.3+Math.random()*1.1),E.scale.set(1.45,.65+Math.random()*.55,1.45)),g.add(E)}o.add(g);const p=new gt,y=new We({transparent:!0,depthWrite:!1,uniforms:{uOpacity:{value:s?.92:.76},uBaseCol:{value:new ge(s?7030168:6046322)},uRimCol:{value:new ge(s?2232123:1970985)}},vertexShader:Ig,fragmentShader:Bg}),M=s?16:12;for(let S=0;S<M;S++){const E=new ae(this.smokeGeo,y),w=S/M*Math.PI*2+Math.random()*.4,C=(Math.random()-.25)*1.15,R=s?1.28:1.15;E.position.set(Math.cos(w)*Math.cos(C)*R,Math.sin(C)*1,Math.sin(w)*Math.cos(C)*R),E.scale.setScalar((s?.64:.52)+Math.random()*.55),p.add(E)}o.add(p),o.scale.setScalar(t*.25),this.scene.add(o),this.explosions.push({group:o,style:n,coreMat:r,coreGroup:l,starburstMesh:h,starburstMat:u,ringMesh:f,ringMat:d,spikesMesh:g,smokeGroup:p,smokeMat:y,age:0,maxAge:i,scale:t})}update(e,t){for(let i=this.explosions.length-1;i>=0;i--){const n=this.explosions[i];if(n.age+=e,n.age>=n.maxAge){this.scene.remove(n.group),n.coreMat.dispose(),n.ringMat.dispose(),n.smokeMat.dispose(),n.starburstMat?.dispose();const c=n.spikesMesh.children[0];c&&c.material.dispose(),this.explosions.splice(i,1);continue}const s=n.age/n.maxAge,o=1-Math.pow(1-Math.min(1,s*1.6),4);if(n.group.scale.setScalar(n.scale*(.28+o*.95)),n.coreMat.uniforms.uProgress.value=s,n.starburstMesh&&n.starburstMat){const c=Math.min(1,s/.24);n.starburstMesh.visible=c<.99,n.starburstMesh.visible&&(t&&n.starburstMesh.lookAt(t),n.starburstMesh.scale.setScalar(3.2+c*3.8),n.starburstMat.uniforms.uProgress.value=c)}n.ringMesh.scale.setScalar(1+s*3.6),n.ringMat.opacity=Math.max(0,(1-s*1.55)*.9);const r=Math.min(1,s*2.45);n.spikesMesh.scale.setScalar(.5+r*1.75),n.spikesMesh.visible=r<.98;const l=n.spikesMesh.children[0].material;l.opacity=Math.max(0,1-r),n.smokeGroup.scale.setScalar(.85+s*(n.style==="energy_clash"?1.35:1.15)),n.smokeGroup.position.y=s*.85,n.smokeMat.uniforms.uOpacity.value=Math.max(0,(1-s)*(n.style==="energy_clash"?.92:.72))}}reset(){for(const e of this.explosions){this.scene.remove(e.group),e.coreMat.dispose(),e.ringMat.dispose(),e.smokeMat.dispose(),e.starburstMat?.dispose();const t=e.spikesMesh.children[0];t&&t.material.dispose()}this.explosions.length=0}}const hc=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Og=`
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
`;class Vg{scene;rings=[];clashBursts=[];windStreaks=[];quadGeo;streakMesh;maxStreaks=48;dummy=new dt;zeroMat=new Xe().makeScale(0,0,0);constructor(e){this.scene=e,this.quadGeo=new vt(2,2);const t=new Tt(.055,.055,1),i=new Ze({color:16777215,transparent:!0,opacity:.68,depthWrite:!1});this.streakMesh=new In(t,i,this.maxStreaks),this.streakMesh.frustumCulled=!1,e.add(this.streakMesh);for(let n=0;n<this.maxStreaks;n++)this.windStreaks.push({active:!1,pos:new x,vel:new x,length:6,age:0,maxAge:.25}),this.streakMesh.setMatrixAt(n,this.zeroMat);this.streakMesh.instanceMatrix.needsUpdate=!0}spawn(e,t,i=10.5){const n=t.clone().normalize();for(let s=0;s<2;s++){const o=new We({transparent:!0,depthWrite:!1,side:Ve,uniforms:{uProgress:{value:0},uSeed:{value:Math.random()*50}},vertexShader:hc,fragmentShader:Og}),r=new ae(this.quadGeo,o);r.position.copy(e).addScaledVector(n,s===0?.4:-2),r.lookAt(r.position.clone().add(n)),r.rotateZ(Math.random()*Math.PI*2),r.scale.setScalar(.8),r.renderOrder=10,this.scene.add(r),this.rings.push({mesh:r,material:o,age:0,maxAge:s===0?.32:.24,maxScale:s===0?i:i*.62})}}spawnClashStarburst(e,t,i=7.5){const n=new We({transparent:!0,depthWrite:!1,side:Ve,uniforms:{uProgress:{value:0},uSeed:{value:Math.random()*50}},vertexShader:hc,fragmentShader:zg}),s=new ae(this.quadGeo,n);s.position.copy(e),s.lookAt(t),s.rotateZ(Math.random()*Math.PI*2),s.scale.setScalar(i*.45),s.renderOrder=15,this.scene.add(s),this.clashBursts.push({mesh:s,material:n,age:0,maxAge:.16,maxScale:i})}spawnWindStreak(e,t){const i=t.length();if(i<32)return;const n=t.clone().divideScalar(i),s=Math.abs(n.y)>.9?new x(1,0,0):new x(0,1,0),o=new x().crossVectors(n,s).normalize(),r=new x().crossVectors(o,n).normalize();for(let l=0;l<this.windStreaks.length;l++){const c=this.windStreaks[l];if(!c.active){c.active=!0;const h=Math.random()*Math.PI*2,u=4.5+Math.random()*16;c.pos.copy(e).addScaledVector(n,14+Math.random()*24).addScaledVector(o,Math.cos(h)*u).addScaledVector(r,Math.sin(h)*u*.7),c.vel.copy(n).multiplyScalar(-i*.65),c.length=5.5+Math.random()*9,c.age=0,c.maxAge=.18+Math.random()*.14;return}}}update(e){for(let i=this.rings.length-1;i>=0;i--){const n=this.rings[i];if(n.age+=e,n.age>=n.maxAge){this.scene.remove(n.mesh),n.material.dispose(),this.rings.splice(i,1);continue}const s=n.age/n.maxAge,r=.8+(1-Math.pow(1-s,3))*n.maxScale;n.mesh.scale.set(r,r,1),n.material.uniforms.uProgress.value=s}for(let i=this.clashBursts.length-1;i>=0;i--){const n=this.clashBursts[i];if(n.age+=e,n.age>=n.maxAge){this.scene.remove(n.mesh),n.material.dispose(),this.clashBursts.splice(i,1);continue}const s=n.age/n.maxAge,o=1-Math.pow(1-s,2.5);n.mesh.scale.setScalar(n.maxScale*(.4+o*.9)),n.material.uniforms.uProgress.value=s}let t=0;for(let i=0;i<this.windStreaks.length;i++){const n=this.windStreaks[i];if(!n.active)continue;if(n.age+=e,n.age>=n.maxAge){n.active=!1;continue}n.pos.addScaledVector(n.vel,e);const s=n.age/n.maxAge,o=Math.sin(s*Math.PI);this.dummy.position.copy(n.pos),this.dummy.lookAt(n.pos.clone().add(n.vel)),this.dummy.scale.set(o,o,n.length*o),this.dummy.updateMatrix(),this.streakMesh.setMatrixAt(t++,this.dummy.matrix)}for(let i=t;i<this.maxStreaks;i++)this.streakMesh.setMatrixAt(i,this.zeroMat);this.streakMesh.instanceMatrix.needsUpdate=!0}reset(){for(const e of this.rings)this.scene.remove(e.mesh),e.material.dispose();this.rings.length=0;for(const e of this.clashBursts)this.scene.remove(e.mesh),e.material.dispose();this.clashBursts.length=0;for(let e=0;e<this.windStreaks.length;e++)this.windStreaks[e].active=!1,this.streakMesh.setMatrixAt(e,this.zeroMat);this.streakMesh.instanceMatrix.needsUpdate=!0}}class Gg{scene;chargeGroup;chargeLineMesh;chargeLineMat;chargeRingMesh;chargeRingMat;waves=[];rings=[];cutMarks=[];slashWaveGeo;shockRingGeo;cutMarkGeo;elapsed=0;constructor(e){this.scene=e,this.chargeGroup=new gt,this.chargeGroup.visible=!1;const t=new vt(16,.56);this.chargeLineMat=new We({transparent:!0,depthWrite:!1,depthTest:!1,side:Ve,blending:Oe,uniforms:{uTime:{value:0},uCharge:{value:0},uOvercharge:{value:0}},vertexShader:`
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
      `}),this.chargeLineMesh=new ae(t,this.chargeLineMat),this.chargeLineMesh.renderOrder=18,this.chargeGroup.add(this.chargeLineMesh);const i=new vt(5.8,5.8);this.chargeRingMat=new We({transparent:!0,depthWrite:!1,depthTest:!1,side:Ve,blending:Oe,uniforms:{uTime:{value:0},uCharge:{value:0}},vertexShader:`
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
      `}),this.chargeRingMesh=new ae(i,this.chargeRingMat),this.chargeRingMesh.renderOrder=17,this.chargeGroup.add(this.chargeRingMesh),e.add(this.chargeGroup),this.slashWaveGeo=new vt(126,58),this.shockRingGeo=new vt(2,2),this.cutMarkGeo=new vt(26,1.15)}setChargePreview(e,t,i,n,s,o){if(this.chargeGroup.visible=e,!e)return;const r=i.clone().normalize(),l=n.clone().normalize(),c=new x().crossVectors(r,l).normalize(),h=new x().crossVectors(c,r).normalize(),u=new Xe().makeBasis(c,h,r.clone().negate());this.chargeGroup.position.copy(t),this.chargeGroup.quaternion.setFromRotationMatrix(u),this.chargeLineMat.uniforms.uCharge.value=s,this.chargeLineMat.uniforms.uOvercharge.value=o?1:0,this.chargeRingMat.uniforms.uCharge.value=s}spawnReleaseSlash(e,t,i,n){const s=t.clone().normalize(),o=i.clone().normalize(),r=new x().crossVectors(s,o).normalize(),l=new x().crossVectors(r,s).normalize(),c=new We({transparent:!0,depthWrite:!1,side:Ve,blending:Oe,uniforms:{uProgress:{value:0}},vertexShader:`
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
      `}),h=new ae(this.slashWaveGeo,c),u=new Xe().makeBasis(r,s,l);h.quaternion.setFromRotationMatrix(u),h.position.copy(e).addScaledVector(s,14),this.scene.add(h),this.waves.push({mesh:h,mat:c,origin:e.clone(),dir:s,age:0,maxAge:.44});const d=e.clone().addScaledVector(s,16),f=new Xe().makeBasis(r,s,l);for(let g=0;g<3;g++){const v=new We({transparent:!0,depthWrite:!1,side:Ve,blending:Oe,uniforms:{uProgress:{value:0},uTint:{value:new ge(g===0?16777215:g===1?6482175:16734834)}},vertexShader:`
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
        `}),m=new ae(this.shockRingGeo,v);m.position.copy(d).addScaledVector(l,(g-1)*.75),m.quaternion.setFromRotationMatrix(f),m.visible=!1,this.scene.add(m),this.rings.push({mesh:m,mat:v,age:0,delay:g*.045,maxAge:.46+g*.06,startScale:5.5+g*2.5,endScale:128+g*32})}for(let g=0;g<n.length;g++)this.spawnSeveranceFlash(n[g],r,l,1.2)}spawnSeveranceFlash(e,t,i,n=1){const s=new Ze({color:16771205,transparent:!0,opacity:1,side:Ve,blending:Oe,depthWrite:!1}),o=new ae(this.cutMarkGeo,s),r=new x().crossVectors(t,i).normalize(),l=new Xe().makeBasis(t,i,r);o.quaternion.setFromRotationMatrix(l),o.position.copy(e),o.scale.set(n*1.4,n,1),this.scene.add(o),this.cutMarks.push({mesh:o,mat:s,age:0,maxAge:.34})}update(e){this.elapsed+=e,this.chargeLineMat.uniforms.uTime.value=this.elapsed,this.chargeRingMat.uniforms.uTime.value=this.elapsed;for(let t=this.waves.length-1;t>=0;t--){const i=this.waves[t];i.age+=e;const n=G.clamp(i.age/i.maxAge,0,1),s=16+n*380;i.mesh.position.copy(i.origin).addScaledVector(i.dir,s),i.mesh.scale.set(1+n*1.15,1+n*.55,1),i.mat.uniforms.uProgress.value=n,i.age>=i.maxAge&&(this.scene.remove(i.mesh),i.mat.dispose(),this.waves.splice(t,1))}for(let t=this.rings.length-1;t>=0;t--){const i=this.rings[t];if(i.delay>0){i.delay-=e;continue}i.mesh.visible=!0,i.age+=e;const n=G.clamp(i.age/i.maxAge,0,1),s=1-Math.pow(1-n,3),o=G.lerp(i.startScale,i.endScale,s);i.mesh.scale.setScalar(o),i.mat.uniforms.uProgress.value=n,i.age>=i.maxAge&&(this.scene.remove(i.mesh),i.mat.dispose(),this.rings.splice(t,1))}for(let t=this.cutMarks.length-1;t>=0;t--){const i=this.cutMarks[t];i.age+=e;const n=G.clamp(i.age/i.maxAge,0,1);i.mat.opacity=1-n,i.mesh.scale.x*=1+e*3.8,i.mesh.scale.y=Math.max(.08,(1-n)*1.2),i.age>=i.maxAge&&(this.scene.remove(i.mesh),i.mat.dispose(),this.cutMarks.splice(t,1))}}reset(){this.chargeGroup.visible=!1;for(const e of this.waves)this.scene.remove(e.mesh),e.mat.dispose();this.waves=[];for(const e of this.rings)this.scene.remove(e.mesh),e.mat.dispose();this.rings=[];for(const e of this.cutMarks)this.scene.remove(e.mesh),e.mat.dispose();this.cutMarks=[]}}class Hg{scene;elapsed=0;rifts=[];threads=[];ghosts=[];sparks=[];riftPlaneGeo;ringPlaneGeo;shardGeo;shardMatViolet;shardMatCyan;ghostRobeGeo;ghostTorsoGeo;ghostHeadGeo;beaconGroup;beaconRingMat;beaconPillarMat;beaconLineMesh;beaconLineMat;decoyGroup;decoyMat;decoyRingMat;decoyActive=!1;decoyTimer=0;decoyMaxLife=2.8;decoyPos=new x;constructor(e){this.scene=e,this.riftPlaneGeo=new vt(18,26),this.ringPlaneGeo=new vt(34,34),this.shardGeo=new Wn(.55,0),this.shardMatViolet=new Ze({color:14264063,transparent:!0,opacity:.95,blending:Oe,depthWrite:!1}),this.shardMatCyan=new Ze({color:7534335,transparent:!0,opacity:.95,blending:Oe,depthWrite:!1}),this.ghostRobeGeo=new en(1.05,2.55,10,1,!0),this.ghostTorsoGeo=new Dr(.46,.95,4,8),this.ghostHeadGeo=new ni(.36,10,8),this.beaconGroup=new gt,this.beaconGroup.visible=!1;const t=new vt(14,14);this.beaconRingMat=new We({transparent:!0,depthWrite:!1,depthTest:!1,side:Ve,blending:Oe,uniforms:{uTime:{value:0},uColorA:{value:new ge(12088831)},uColorB:{value:new ge(6221567)}},vertexShader:`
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
      `});const i=new ae(t,this.beaconRingMat);i.renderOrder=21,this.beaconGroup.add(i);const n=new ae(t,this.beaconRingMat);n.rotation.x=Math.PI*.5,n.scale.setScalar(.92),n.renderOrder=21,this.beaconGroup.add(n);const s=new Hn(.22,.55,24,10,1,!0);this.beaconPillarMat=new Ze({color:12088831,transparent:!0,opacity:.48,side:Ve,blending:Oe,depthWrite:!1,depthTest:!1});const o=new ae(s,this.beaconPillarMat);o.renderOrder=20,this.beaconGroup.add(o),e.add(this.beaconGroup);const r=new Hn(.22,.22,1,8,1,!0);r.rotateX(Math.PI*.5),this.beaconLineMat=new Ze({color:12088831,transparent:!0,opacity:.44,blending:Oe,depthWrite:!1,depthTest:!1}),this.beaconLineMesh=new ae(r,this.beaconLineMat),this.beaconLineMesh.visible=!1,this.beaconLineMesh.renderOrder=19,e.add(this.beaconLineMesh),this.decoyGroup=new gt,this.decoyGroup.visible=!1,this.decoyMat=this.createHologramMat(11955199,5436159);const l=new ae(this.ghostRobeGeo,this.decoyMat);l.position.y=-.35;const c=new ae(this.ghostTorsoGeo,this.decoyMat);c.position.y=.28;const h=new ae(this.ghostHeadGeo,this.decoyMat);h.position.y=1.22,this.decoyGroup.add(l,c,h),this.decoyRingMat=new We({transparent:!0,depthWrite:!1,side:Ve,blending:Oe,uniforms:{uTime:{value:0},uFade:{value:1}},vertexShader:`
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
      `});const u=new ae(new vt(5.6,5.6),this.decoyRingMat);u.rotation.x=Math.PI*.5,u.position.y=-1.25,this.decoyGroup.add(u),e.add(this.decoyGroup)}createHologramMat(e,t){return new We({transparent:!0,depthWrite:!1,side:Ve,blending:Oe,uniforms:{uTime:{value:0},uFade:{value:1},uColorA:{value:new ge(e)},uColorB:{value:new ge(t)}},vertexShader:`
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
      `})}setBeaconPreview(e,t,i,n,s){if(this.beaconGroup.visible=e,this.beaconLineMesh.visible=e,!e)return;this.beaconGroup.position.copy(i);const o=this.beaconGroup.children[0];o&&o.lookAt(s),n==="ambush"?(this.beaconRingMat.uniforms.uColorA.value.setHex(16724064),this.beaconRingMat.uniforms.uColorB.value.setHex(16766538),this.beaconPillarMat.color.setHex(16728682),this.beaconLineMat.color.setHex(16739208)):n==="phase"?(this.beaconRingMat.uniforms.uColorA.value.setHex(2683647),this.beaconRingMat.uniforms.uColorB.value.setHex(13667071),this.beaconPillarMat.color.setHex(4650239),this.beaconLineMat.color.setHex(5436159)):(this.beaconRingMat.uniforms.uColorA.value.setHex(12613887),this.beaconRingMat.uniforms.uColorB.value.setHex(6221567),this.beaconPillarMat.color.setHex(12613887),this.beaconLineMat.color.setHex(12613887));const r=1+Math.sin(this.elapsed*16)*.1;this.beaconGroup.scale.setScalar(r);const l=t.distanceTo(i);l>1.5?(this.beaconLineMesh.position.copy(t).lerp(i,.5),this.beaconLineMesh.lookAt(i),this.beaconLineMesh.scale.set(.85,.85,l)):this.beaconLineMesh.visible=!1}spawnWarp(e,t,i,n){const s=n==="ambush"?16723554:n==="phase"?2552063:11821823,o=n==="ambush"?16765514:6485247,r=t.clone().sub(e),l=r.length(),c=l>.1?r.clone().divideScalar(l):new x(0,0,-1);if(this.spawnFracturePortal(e,s,o,1.05),this.spawnFracturePortal(t,o,s,n==="ambush"?1.4:1.25),l>2){const h=new x().crossVectors(c,new x(0,1,0));h.lengthSq()<.01&&h.set(1,0,0),h.normalize();const u=new x().crossVectors(h,c).normalize(),d=[16777215,s,o];for(let f=0;f<3;f++){const v=[];for(let M=0;M<=14;M++){const S=M/14,E=e.clone().lerp(t,S);if(M>0&&M<14){const w=(f===0?1.1:2.8)*Math.sin(S*Math.PI);E.addScaledVector(h,(Math.random()-.5)*2*w),E.addScaledVector(u,(Math.random()-.5)*2*w)}v.push(E)}const m=new ht().setFromPoints(v),p=new ji({color:d[f],transparent:!0,opacity:f===0?1:.85,blending:Oe,depthWrite:!1}),y=new Rn(m,p);y.renderOrder=17,this.scene.add(y),this.threads.push({line:y,mat:p,age:0,maxAge:.34+f*.07})}}if(l>8){const h=[.18,.36,.54,.72,.88],u=new wt().setFromUnitVectors(new x(0,1,0),new x(c.x*.35,1,c.z*.35).normalize());for(let d=0;d<h.length;d++){const f=this.createHologramMat(s,o),g=new gt,v=new ae(this.ghostRobeGeo,f);v.position.y=-.35;const m=new ae(this.ghostTorsoGeo,f);m.position.y=.28;const p=new ae(this.ghostHeadGeo,f);p.position.y=1.22,g.add(v,m,p),g.position.copy(e).lerp(t,h[d]),g.quaternion.copy(u),g.rotateY(i),g.scale.setScalar(1.05+d*.04),g.visible=!1,this.scene.add(g),this.ghosts.push({group:g,mat:f,delay:d*.022,age:0,maxAge:.42+d*.04})}}this.spawnSpaceShardBurst(e,c,14,s),this.spawnSpaceShardBurst(t,c.clone().negate(),18,o),this.decoyActive=!0,this.decoyTimer=this.decoyMaxLife,this.decoyPos.copy(e),this.decoyGroup.position.copy(e),this.decoyGroup.rotation.set(0,i,0),this.decoyGroup.scale.setScalar(1.12),this.decoyGroup.visible=!0,this.decoyMat.uniforms.uColorA.value.setHex(s),this.decoyMat.uniforms.uColorB.value.setHex(o),this.decoyMat.uniforms.uFade.value=1,this.decoyRingMat.uniforms.uFade.value=1}spawnFracturePortal(e,t,i,n){const s=new gt;s.position.copy(e);const o=new We({transparent:!0,depthWrite:!1,side:Ve,blending:Oe,uniforms:{uProgress:{value:0},uTime:{value:0},uColorA:{value:new ge(t)},uColorB:{value:new ge(i)}},vertexShader:`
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
      `}),r=new ae(this.riftPlaneGeo,o);r.renderOrder=18,s.add(r);const l=new We({transparent:!0,depthWrite:!1,side:Ve,blending:Oe,uniforms:{uProgress:{value:0},uTime:{value:0},uColorA:{value:new ge(t)},uColorB:{value:new ge(i)}},vertexShader:`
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
      `}),c=new ae(this.ringPlaneGeo,l);c.renderOrder=17,s.add(c),this.scene.add(s),this.rifts.push({group:s,coreMesh:r,coreMat:o,ringMesh:c,ringMat:l,age:0,maxAge:.62,baseScale:n})}spawnSpaceShardBurst(e,t,i,n){const o=(n&255)>224&&(n>>8&255)>176?this.shardMatCyan:this.shardMatViolet;for(let r=0;r<i;r++){const l=new ae(this.shardGeo,o);l.position.copy(e).add(new x((Math.random()-.5)*4.2,(Math.random()-.5)*5.2,(Math.random()-.5)*4.2));const c=.55+Math.random()*1.25;l.scale.set(c*.42,c*1.85,c*.32),this.scene.add(l);const h=new x(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize().addScaledVector(t,.55).normalize();this.sparks.push({mesh:l,vel:h.multiplyScalar(18+Math.random()*28),angVel:new x((Math.random()-.5)*15,(Math.random()-.5)*15,(Math.random()-.5)*15),age:0,maxAge:.48+Math.random()*.34,startScale:c})}}getActiveDecoyPosition(){return this.decoyActive?this.decoyPos:null}shatterDecoy(){if(!this.decoyActive)return;const e=this.decoyPos.clone();this.decoyActive=!1,this.decoyTimer=0,this.decoyGroup.visible=!1,this.spawnFracturePortal(e,13934335,6616319,.9),this.spawnSpaceShardBurst(e,new x(0,1,0),22,13934335)}update(e,t){this.elapsed+=e,this.beaconRingMat.uniforms.uTime.value=this.elapsed;for(let i=this.rifts.length-1;i>=0;i--){const n=this.rifts[i];n.age+=e;const s=G.clamp(n.age/n.maxAge,0,1);n.group.lookAt(t),n.coreMat.uniforms.uProgress.value=s,n.coreMat.uniforms.uTime.value=this.elapsed,n.ringMat.uniforms.uProgress.value=s,n.ringMat.uniforms.uTime.value=this.elapsed,n.group.scale.setScalar(n.baseScale*(.85+Math.sin(s*Math.PI)*.38)),n.age>=n.maxAge&&(this.scene.remove(n.group),n.coreMat.dispose(),n.ringMat.dispose(),this.rifts.splice(i,1))}for(let i=this.threads.length-1;i>=0;i--){const n=this.threads[i];n.age+=e;const s=G.clamp(n.age/n.maxAge,0,1);n.mat.opacity=(1-s)*(.65+.35*Math.sin(this.elapsed*90+i*3)),n.age>=n.maxAge&&(this.scene.remove(n.line),n.line.geometry.dispose(),n.mat.dispose(),this.threads.splice(i,1))}for(let i=this.ghosts.length-1;i>=0;i--){const n=this.ghosts[i];if(n.delay>0){n.delay-=e;continue}n.group.visible=!0,n.age+=e;const s=G.clamp(n.age/n.maxAge,0,1);n.mat.uniforms.uTime.value=this.elapsed,n.mat.uniforms.uFade.value=Math.pow(1-s,1.35),n.group.position.y+=e*1.4,s>=1&&(this.scene.remove(n.group),n.mat.dispose(),this.ghosts.splice(i,1))}if(this.decoyActive){this.decoyTimer-=e;const i=G.clamp(this.decoyTimer/.65,0,1);this.decoyMat.uniforms.uTime.value=this.elapsed,this.decoyMat.uniforms.uFade.value=i,this.decoyRingMat.uniforms.uTime.value=this.elapsed,this.decoyRingMat.uniforms.uFade.value=i,this.decoyGroup.position.y=this.decoyPos.y+Math.sin(this.elapsed*5.4)*.2,this.decoyTimer<=0&&(this.decoyActive=!1,this.decoyGroup.visible=!1)}for(let i=this.sparks.length-1;i>=0;i--){const n=this.sparks[i];n.age+=e;const s=G.clamp(n.age/n.maxAge,0,1);n.mesh.position.addScaledVector(n.vel,e),n.vel.multiplyScalar(Math.exp(-3.8*e)),n.mesh.rotation.x+=n.angVel.x*e,n.mesh.rotation.y+=n.angVel.y*e,n.mesh.rotation.z+=n.angVel.z*e;const o=n.startScale*(1-s*.88);n.mesh.scale.set(o*.42,o*1.85,o*.32),s>=1&&(this.scene.remove(n.mesh),this.sparks.splice(i,1))}}reset(){this.beaconGroup.visible=!1,this.beaconLineMesh.visible=!1,this.decoyActive=!1,this.decoyTimer=0,this.decoyGroup.visible=!1;for(const e of this.rifts)this.scene.remove(e.group),e.coreMat.dispose(),e.ringMat.dispose();this.rifts=[];for(const e of this.threads)this.scene.remove(e.line),e.line.geometry.dispose(),e.mat.dispose();this.threads=[];for(const e of this.ghosts)this.scene.remove(e.group),e.mat.dispose();this.ghosts=[];for(const e of this.sparks)this.scene.remove(e.mesh);this.sparks=[]}}class Ir{maxPoints;baseWidth;points=[];ages=[];maxAge;geometry;positions;uvs;material;mesh;lastEmitPos=new x;hasEmitted=!1;minSpacing;constructor(e,t){this.maxPoints=t?.maxPoints??56,this.baseWidth=t?.width??.42,this.maxAge=t?.maxAge??.58,this.minSpacing=t?.minSpacing??.42;const i=this.maxPoints*2;this.positions=new Float32Array(i*3),this.uvs=new Float32Array(i*2);const n=[];for(let o=0;o<this.maxPoints-1;o++){const r=o*2,l=r+1,c=r+2,h=r+3;n.push(r,l,c,l,h,c)}this.geometry=new ht,this.geometry.setAttribute("position",new Ct(this.positions,3)),this.geometry.setAttribute("uv",new Ct(this.uvs,2)),this.geometry.setIndex(n),this.geometry.setDrawRange(0,0);const s=new ge(t?.color??16777215);this.material=new We({transparent:!0,depthWrite:!1,side:Ve,blending:wi,uniforms:{uColor:{value:s},uIntensity:{value:1.45},uFade:{value:1}},vertexShader:`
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
      `}),this.mesh=new ae(this.geometry,this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,e.add(this.mesh)}addPoint(e){if(!this.hasEmitted){this.points.unshift(e.clone()),this.ages.unshift(0),this.lastEmitPos.copy(e),this.hasEmitted=!0;return}e.distanceToSquared(this.lastEmitPos)>=this.minSpacing*this.minSpacing?(this.points.unshift(e.clone()),this.ages.unshift(0),this.lastEmitPos.copy(e),this.points.length>this.maxPoints&&(this.points.pop(),this.ages.pop())):this.points.length>0&&(this.points[0].copy(e),this.ages[0]=0)}update(e,t){for(let r=this.ages.length-1;r>=0;r--)this.ages[r]+=e,this.ages[r]>=this.maxAge&&r>0&&(this.ages.splice(r,1),this.points.splice(r,1));const i=this.points.length;if(i<2){this.geometry.setDrawRange(0,0);return}const n=new x,s=new x,o=new x;for(let r=0;r<i;r++){const l=this.points[r];r===0?n.subVectors(this.points[0],this.points[1]):r===i-1?n.subVectors(this.points[r-1],this.points[r]):n.subVectors(this.points[r-1],this.points[r+1]),n.lengthSq()<1e-6&&n.set(0,0,1),n.normalize(),s.subVectors(t,l).normalize(),o.crossVectors(n,s),o.lengthSq()<1e-6&&o.set(0,1,0),o.normalize();const c=r/(i-1),h=Math.min(1,this.ages[r]/this.maxAge),u=Math.max(0,1-Math.max(c,h)),d=this.baseWidth*(.12+.88*Math.pow(u,.72)),f=r*2;this.positions[f*3]=l.x+o.x*d,this.positions[f*3+1]=l.y+o.y*d,this.positions[f*3+2]=l.z+o.z*d,this.positions[(f+1)*3]=l.x-o.x*d,this.positions[(f+1)*3+1]=l.y-o.y*d,this.positions[(f+1)*3+2]=l.z-o.z*d,this.uvs[f*2]=Math.max(c,h),this.uvs[f*2+1]=0,this.uvs[(f+1)*2]=Math.max(c,h),this.uvs[(f+1)*2+1]=1}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.uv.needsUpdate=!0,this.geometry.setDrawRange(0,(i-1)*6)}setFade(e){this.material.uniforms.uFade.value=G.clamp(e,0,1)}clear(){this.points.length=0,this.ages.length=0,this.hasEmitted=!1,this.geometry.setDrawRange(0,0)}dispose(e){e.remove(this.mesh),this.geometry.dispose(),this.material.dispose()}}const Wg=`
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
`,Xg=`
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
`,Tn=`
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
`,qg=`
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
`,Yg=`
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
`,Kg=`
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
`,$g=`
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
`,jg=`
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
`,Zg=`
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
`;class Jg{scene;world;destruction;explosions;audio;bolts=[];beams=[];nextId=1;globalTime=0;teardropCoreGeo;teardropSheathGeo;lanceCoreGeo;lanceSheathGeo;wakeConeGeo;collarRingGeo;pinkOrbCoreGeo;pinkOrbHaloGeo;orbCoreGeo;orbShellGeo;meteorRockGeo;meteorFlameConeGeo;meteorMachRingGeo;beamCylGeo;flareGeo;muzzleRingGeo;sharedShaderMats=[];matFireCore;matFireCel;matFireSheath;matArcaneCore;matArcaneCel;matArcaneSheath;matArcaneRing;matPinkCore;matPinkSheath;matPinkRing;matCurvedCore;matCurvedCel;matCurvedSheath;matOrbCore;matOrbShell;matMeteorRock;matMeteorRing;onBeamImpact;hexShields;clashActive=!1;clashPlayerBeam=null;clashBossBeam=null;clashProgress=.5;clashElapsed=0;clashMaxDuration=2.6;clashPulseTimer=0;clashPoint=new x;clashGroup;clashAuraMat;clashRing1;clashRing2;clashSpikes;constructor(e,t,i,n,s,o,r){this.scene=e,this.world=t,this.destruction=i,this.explosions=n,this.audio=s,this.onBeamImpact=o,this.hexShields=r,this.teardropCoreGeo=this.buildTeardropGeometry(.42,.72,1.95,14),this.teardropSheathGeo=this.buildTeardropGeometry(.84,1.05,3.05,18),this.lanceCoreGeo=new Wn(.44,1),this.lanceCoreGeo.scale(.48,.48,3.4),this.lanceSheathGeo=new en(.68,4.4,8,1,!0),this.lanceSheathGeo.rotateX(Math.PI/2),this.lanceSheathGeo.translate(0,0,-.4),this.wakeConeGeo=new en(.68,4.5,8,1,!0),this.wakeConeGeo.rotateX(-Math.PI/2),this.wakeConeGeo.translate(0,0,-1.9),this.collarRingGeo=new tn(.72,.065,6,18),this.pinkOrbCoreGeo=new ni(.55,12,10),this.pinkOrbHaloGeo=new ni(1.05,12,10),this.orbCoreGeo=new ni(1,20,14),this.orbShellGeo=new ni(1.56,20,14),this.meteorRockGeo=new Ss(.92,1),this.meteorFlameConeGeo=this.buildTeardropGeometry(1.36,1.48,5.1,18),this.meteorMachRingGeo=new tn(1.52,.11,8,24),this.beamCylGeo=new Hn(1,1,1,16,1,!0),this.beamCylGeo.rotateX(Math.PI/2),this.beamCylGeo.translate(0,0,.5),this.flareGeo=new ni(1,12,10),this.muzzleRingGeo=new Xn(.75,1.05,24),this.matFireCore=new Ze({color:16777192}),this.matFireCel=this.makeCelFireMat(16777183,16743944,14162692,26),this.matFireSheath=this.makePlasmaMat(16776416,16755238,16729364,24),this.matArcaneCore=new Ze({color:16777215}),this.matArcaneCel=this.makeCelFireMat(16056319,2541311,739540,34),this.matArcaneSheath=this.makePlasmaMat(15793919,3858687,1602815,34),this.matArcaneRing=new Ze({color:11991807,transparent:!0,opacity:.85,blending:Oe,depthWrite:!1}),this.matPinkCore=new Ze({color:16773375}),this.matPinkSheath=this.makePlasmaMat(16766719,15224063,7284991,26),this.matPinkRing=new Ze({color:16744682,transparent:!0,opacity:.85,blending:Oe,depthWrite:!1}),this.matCurvedCore=new Ze({color:16776416}),this.matCurvedCel=this.makeCelFireMat(16775368,16739084,13112838,30),this.matCurvedSheath=this.makePlasmaMat(16774840,16746524,16723984,28),this.matOrbCore=new We({uniforms:{uTime:{value:0}},vertexShader:Tn,fragmentShader:Kg}),this.matOrbShell=new We({transparent:!0,depthWrite:!1,blending:Oe,side:hi,uniforms:{uRimColor:{value:new ge(16736168)},uTime:{value:0}},vertexShader:Tn,fragmentShader:$g}),this.sharedShaderMats.push(this.matOrbCore,this.matOrbShell),this.matMeteorRock=new We({uniforms:{uTime:{value:0}},vertexShader:Tn,fragmentShader:jg}),this.matMeteorRing=new Ze({color:16765562,transparent:!0,opacity:.9,blending:Oe,depthWrite:!1}),this.sharedShaderMats.push(this.matMeteorRock),this.clashGroup=new gt,this.clashGroup.visible=!1,this.clashGroup.renderOrder=15;const l=new ae(new ni(2.1,18,14),new Ze({color:16775334}));this.clashGroup.add(l),this.clashAuraMat=new We({transparent:!0,depthWrite:!1,blending:Oe,side:Ve,uniforms:{uTime:{value:0},uProgress:{value:.5}},vertexShader:Tn,fragmentShader:Zg});const c=new ae(new ni(3.75,20,14),this.clashAuraMat);this.clashGroup.add(c);const h=new tn(4.4,.2,8,32);this.clashRing1=new ae(h,new Ze({color:15125503,transparent:!0,opacity:.92,blending:Oe,depthWrite:!1})),this.clashRing2=new ae(h,new Ze({color:16770168,transparent:!0,opacity:.88,blending:Oe,depthWrite:!1})),this.clashRing2.rotation.x=Math.PI*.5,this.clashGroup.add(this.clashRing1,this.clashRing2),this.clashSpikes=new gt;const u=new en(.16,8.8,4);u.translate(0,4.4,0);const d=new Ze({color:16051199,transparent:!0,opacity:.92,blending:Oe,depthWrite:!1});for(let f=0;f<16;f++){const g=new ae(u,d),v=new x(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize();g.quaternion.setFromUnitVectors(new x(0,1,0),v),g.scale.set(.8+Math.random()*.6,.75+Math.random()*.75,.8+Math.random()*.6),this.clashSpikes.add(g)}this.clashGroup.add(this.clashSpikes),e.add(this.clashGroup)}buildTeardropGeometry(e,t,i,n){const s=[];for(let c=0;c<=10;c++){const h=c/10,u=e*Math.pow(h,1.38),d=-i*(1-h);s.push(new fe(Math.max(5e-4,u),d))}const r=8;for(let c=1;c<=r;c++){const h=c/r*(Math.PI*.5),u=Math.max(5e-4,Math.cos(h)*e),d=Math.sin(h)*t;s.push(new fe(u,d))}const l=new Ea(s,n);return l.rotateX(Math.PI/2),l}makeCelFireMat(e,t,i,n){const s=new We({transparent:!0,depthWrite:!0,blending:wi,side:hi,uniforms:{uTime:{value:0},uCoreColor:{value:new ge(e)},uMidColor:{value:new ge(t)},uRimColor:{value:new ge(i)},uSpeed:{value:n}},vertexShader:Tn,fragmentShader:qg});return this.sharedShaderMats.push(s),s}makePlasmaMat(e,t,i,n){const s=new We({transparent:!0,depthWrite:!1,blending:Oe,side:Ve,uniforms:{uTime:{value:0},uCoreColor:{value:new ge(e)},uMidColor:{value:new ge(t)},uRimColor:{value:new ge(i)},uSpeed:{value:n}},vertexShader:Tn,fragmentShader:Yg});return this.sharedShaderMats.push(s),s}spawnBolt(e){const t=e.direction.clone().normalize(),i=e.speed??100,n=e.radius??.72,s=!!e.heavyOrb,o=e.style??(s?"cataclysm_orb":e.team==="player"?"arcane_lance":"fireball"),r=new gt;let l=e.colorGlow??(e.team==="player"?3528447:16743202),c=n*.62,h=.34,u=26;if(o==="cataclysm_orb")r.add(new ae(this.orbCoreGeo,this.matOrbCore)),r.add(new ae(this.orbShellGeo,this.matOrbShell)),l=16762954,c=n*.85,h=.52,u=36;else if(o==="sky_meteor"){const v=new ae(this.meteorRockGeo,this.matMeteorRock);v.name="meteor_rock",r.add(v);const m=new ae(this.meteorFlameConeGeo,this.matFireCel);m.scale.set(.95,.95,1),r.add(m);const p=new ae(this.meteorFlameConeGeo,this.matFireSheath);p.scale.set(1.22,1.22,1.24),r.add(p);const y=new ae(this.meteorMachRingGeo,this.matMeteorRing);y.position.z=.35,y.name="mach_ring",r.add(y);const M=new ae(this.meteorMachRingGeo,this.matMeteorRing);M.position.z=-1.2,M.scale.setScalar(.82),r.add(M),l=16742940,c=n*1.48,h=.72,u=48}else if(o==="arcane_lance"){r.add(new ae(this.lanceCoreGeo,this.matArcaneCore));const v=new ae(this.teardropSheathGeo,this.matArcaneCel);v.scale.set(.68,.68,1.05),r.add(v),r.add(new ae(this.lanceSheathGeo,this.matArcaneSheath)),r.add(new ae(this.wakeConeGeo,this.matArcaneSheath));const m=new ae(this.collarRingGeo,this.matArcaneRing);m.position.z=.35;const p=new ae(this.collarRingGeo,this.matArcaneRing);p.position.z=-.55,p.scale.setScalar(.75),r.add(m,p),l=5694719,c=n*.68,h=.32}else if(o==="pink_orb"){r.add(new ae(this.pinkOrbCoreGeo,this.matPinkCore)),r.add(new ae(this.pinkOrbHaloGeo,this.matPinkSheath));const v=new ae(this.collarRingGeo,this.matPinkRing);v.scale.setScalar(1.35),v.rotation.x=Math.PI*.35;const m=new ae(this.collarRingGeo,this.matPinkRing);m.scale.setScalar(1.15),m.rotation.y=Math.PI*.45,r.add(v,m),l=15359231,c=n*.72,h=.45,u=32}else o==="curved_arc"?(r.add(new ae(this.teardropCoreGeo,this.matCurvedCore)),r.add(new ae(this.teardropSheathGeo,this.matCurvedCel)),r.add(new ae(this.wakeConeGeo,this.matCurvedSheath)),l=16736788,c=n*1.15,h=.75,u=48):(r.add(new ae(this.teardropCoreGeo,this.matFireCore)),r.add(new ae(this.teardropSheathGeo,this.matFireCel)),r.add(new ae(this.wakeConeGeo,this.matFireSheath)),l=16734742,c=n*.68,h=.36);r.position.copy(e.origin),r.scale.setScalar(s?n:n/.62),r.lookAt(e.origin.clone().add(t)),this.scene.add(r),e.trailWidth!==void 0&&(c=e.trailWidth),e.trailAge!==void 0&&(h=e.trailAge,u=Math.max(u,Math.min(54,Math.round(h*68))));let d=null;e.withTrail!==!1&&(d=new Ir(this.scene,{maxPoints:u,width:c,maxAge:h,color:l,minSpacing:s?.85:.6}),d.addPoint(e.origin));let f;if(e.curveAxis&&e.curveAxis.lengthSq()>.001)f=e.curveAxis.clone().normalize();else{const v=new x(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize();f=new x().crossVectors(t,v).normalize(),f.lengthSq()<.01&&f.set(0,1,0)}const g={active:!0,id:this.nextId++,team:e.team,style:o,pos:e.origin.clone(),vel:t.multiplyScalar(i),speed:i,damage:e.damage??(s?26:9),knockbackForce:e.knockbackForce??(s?195:118),radius:n,age:0,maxAge:18,homingStrength:e.homingStrength??0,curveAxis:f,curveStrength:e.curveStrength??0,dispersed:!1,disperseAge:0,disperseDuration:o==="curved_arc"||o==="pink_orb"?.25:.21,disperseBaseScale:r.scale.clone(),piercesDefense:!!e.piercesDefense||s,heavyOrb:s,explosiveScale:e.explosiveScale??(s?13:1.9),mesh:r,trail:d};return this.bolts.length>180&&this.removeBoltAt(0),this.bolts.push(g),g}spawnBeam(e){const t=e.direction.clone().normalize(),i=e.maxLength??380,n=this.world.raycast(e.origin,t,i),s=n?n.distance:i,o=e.team==="boss"?"player":"boss",r=this.hexShields?.interceptBeam(e.origin,t,s,o)??null,l=r?r.distance:s,c=e.origin.clone().addScaledVector(t,l),h=e.radius??(e.massive?2.8:1.35),u=e.duration??(e.massive?.88:.56),d=e.colorCore??(e.team==="player"?16777215:16775388),f=e.colorOuter??(e.team==="player"?2939135:16736792),g=new Ze({color:d,transparent:!0,opacity:.99,blending:Oe,depthWrite:!1,side:Ve}),v=new We({transparent:!0,depthWrite:!1,blending:Oe,side:Ve,uniforms:{uTime:{value:0},uOpacity:{value:.94},uColor:{value:new ge(f)}},vertexShader:Wg,fragmentShader:Xg}),m=new Ze({color:d,transparent:!0,opacity:.95,blending:Oe,depthWrite:!1}),p=new Ze({color:f,transparent:!0,opacity:.9,blending:Oe,depthWrite:!1,side:Ve}),y=new gt,M=new ae(this.beamCylGeo,g),S=new ae(this.beamCylGeo,v),E=new ae(this.flareGeo,m),w=new ae(this.flareGeo,m),C=new ae(this.muzzleRingGeo,p);if(M.scale.set(h*.54,h*.54,l),S.scale.set(h*1.65,h*1.65,l),E.scale.setScalar(h*2),w.scale.setScalar(h*(r?2.6:1.7)),w.position.z=l,C.scale.setScalar(h*2.5),C.position.z=.6,y.add(M,S,E,w,C),y.position.copy(e.origin),y.lookAt(c),y.renderOrder=11,this.scene.add(y),this.audio.playBeamFire(e.massive),r&&this.hexShields)this.hexShields.pulseBarrierHit(r.barrierIndex,r.point,r.normal,"beam"),this.audio.playHexDeflect(!1);else if(n){const b=e.massive?12.5:5.6;this.explosions.spawn(n.point,b,e.massive?.98:.62,"energy_clash"),this.destruction.spawnCrater(n.point,n.normal,e.massive?9.5:4.8);const _=this.world.damageBreakableNear(n.point,e.massive?9:4.5,e.massive?120:55);for(const D of _)this.destruction.shatterPillar(D.center,D.size),this.explosions.spawn(D.center,8.5,.72);this.audio.playExplosion(e.massive?1.7:.95),this.onBeamImpact?.(n.point,n.normal,b,!!e.massive)}const R={active:!0,team:e.team,origin:e.origin.clone(),dir:t,length:l,fullLength:s,maxLength:i,radius:h,damagePerSecond:e.damagePerSecond??(e.massive?56:34),knockbackForce:e.knockbackForce??(e.massive?195:145),age:0,maxAge:u,massive:!!e.massive,group:y,coreMesh:M,outerMesh:S,flareMesh:E,endFlareMesh:w,muzzleRingMesh:C,coreMat:g,outerMat:v,flareMat:m,muzzleMat:p,endPoint:c,hitGroundOrWall:!!n&&!r,hasTriggeredImpact:!1,blockedByShield:!!r,shieldBlockAge:0,shieldImpactTick:.08,inClash:!1};return this.beams.push(R),R}isBeamClashActive(){return this.clashActive}getBeamClashProgress(){return this.clashProgress}closestBetweenSegments(e,t,i,n){const s=t.clone().sub(e),o=n.clone().sub(i),r=e.clone().sub(i),l=s.dot(s),c=s.dot(o),h=o.dot(o),u=s.dot(r),d=o.dot(r),f=l*h-c*c;let g=0,v=0;f<1e-5?(g=0,v=c>h?u/c:d/h):(g=(c*d-h*u)/f,v=(l*d-c*u)/f),g=G.clamp(g,0,1),v=G.clamp(v,0,1);const m=e.clone().addScaledVector(s,g),p=i.clone().addScaledVector(o,v);return{dist:m.distanceTo(p),mid:m.add(p).multiplyScalar(.5)}}stepBeamClash(e,t,i,n,s,o,r=1){let l=!1;if(!this.clashActive){let R=null,b=null,_=null;for(const D of this.beams){if(!D.active||D.team!=="player"||D.inClash)continue;const F=D.origin.clone().addScaledVector(D.dir,D.fullLength);for(const I of this.beams){if(!I.active||I.team!=="boss"||I.inClash||D.dir.dot(I.dir)>-.38)continue;const O=I.origin.clone().addScaledVector(I.dir,I.fullLength),{dist:q,mid:V}=this.closestBetweenSegments(D.origin,F,I.origin,O),$=D.radius+I.radius+6.5;if(q<=$){R=D,b=I,_=V;break}}if(R)break}if(R&&b&&_)this.clashActive=!0,this.clashPlayerBeam=R,this.clashBossBeam=b,R.inClash=!0,b.inClash=!0,R.blockedByShield=!1,b.blockedByShield=!1,this.clashProgress=.5,this.clashElapsed=0,this.clashPulseTimer=0,this.clashPoint.copy(_),this.clashGroup.visible=!0,this.clashGroup.position.copy(_),this.explosions.spawn(_,7.2,.55,"energy_clash"),this.audio.playBeamClashPulse(.5),l=!0;else return{active:!1,justStarted:!1,outcome:"none",clashPoint:this.clashPoint,progress:.5}}const c=this.clashPlayerBeam,h=this.clashBossBeam;if(!c||!h||!this.beams.includes(c)||!this.beams.includes(h))return this.endBeamClash(),{active:!1,justStarted:!1,outcome:"draw",clashPoint:this.clashPoint.clone(),progress:this.clashProgress};this.clashElapsed+=e;const u=t?.44:.04,d=i?.095:0,f=(.25+(n-1)*.08)*r+Math.sin(this.clashElapsed*7.5)*.045;this.clashProgress=G.clamp(this.clashProgress+(u-f)*e+d,0,1);const g=o.clone().sub(s),v=Math.max(10,g.length()),m=g.divideScalar(v),p=s.clone().addScaledVector(m,2.8),y=o.clone().addScaledVector(m,-3.2),M=G.clamp(this.clashProgress,.08,.92);this.clashPoint.lerpVectors(p,y,M);const S=Math.max(1.5,p.distanceTo(this.clashPoint)),E=Math.max(1.5,y.distanceTo(this.clashPoint));c.origin.copy(p),c.dir.copy(m),c.length=S,c.endPoint.copy(this.clashPoint),c.group.position.copy(p),c.group.lookAt(this.clashPoint),c.age=Math.min(c.age,c.maxAge*.16),h.origin.copy(y),h.dir.copy(m).negate(),h.length=E,h.endPoint.copy(this.clashPoint),h.group.position.copy(y),h.group.lookAt(this.clashPoint),h.age=Math.min(h.age,h.maxAge*.16),this.clashGroup.visible=!0,this.clashGroup.position.copy(this.clashPoint);const w=.92+Math.sin(this.clashElapsed*38)*.14+Math.abs(this.clashProgress-.5)*.55;this.clashGroup.scale.setScalar(w),this.clashAuraMat.uniforms.uTime.value=this.globalTime,this.clashAuraMat.uniforms.uProgress.value=this.clashProgress,this.clashRing1.rotation.z+=e*9.5,this.clashRing1.rotation.x+=e*4.2,this.clashRing2.rotation.y-=e*11.2,this.clashSpikes.rotation.y+=e*14,this.clashSpikes.rotation.z-=e*8.5,this.clashPulseTimer-=e,this.clashPulseTimer<=0&&(this.audio.playBeamClashPulse(this.clashProgress),this.clashPulseTimer=.16);let C="none";if(this.clashProgress>=.98?C="player_win":this.clashProgress<=.02?C="boss_win":this.clashElapsed>=this.clashMaxDuration&&(this.clashProgress>=.58?C="player_win":this.clashProgress<=.42?C="boss_win":C="draw"),C!=="none"){const R=this.clashPoint.clone(),b=this.clashProgress;return this.endBeamClash(),{active:!1,justStarted:l,outcome:C,clashPoint:R,progress:b}}return{active:!0,justStarted:l,outcome:"none",clashPoint:this.clashPoint,progress:this.clashProgress}}endBeamClash(){const e=t=>{if(!t)return;const i=this.beams.indexOf(t);i!==-1&&(this.scene.remove(t.group),t.coreMat.dispose(),t.outerMat.dispose(),t.flareMat.dispose(),t.muzzleMat.dispose(),this.beams.splice(i,1))};e(this.clashPlayerBeam),e(this.clashBossBeam),this.clashPlayerBeam=null,this.clashBossBeam=null,this.clashActive=!1,this.clashGroup.visible=!1}truncateBeamAtShield(e,t,i){const n=Math.max(.5,Math.min(e.fullLength,t));e.length=n,e.endPoint.copy(i),e.blockedByShield=!0,e.coreMesh.scale.z=n,e.outerMesh.scale.z=n,e.endFlareMesh.position.z=n}absorbBoltOnShield(e,t,i){if(e.dispersed)return;e.dispersed=!0,e.disperseAge=0,e.vel.set(0,0,0);const n=i.clone().normalize();e.pos.copy(t).addScaledVector(n,.14),e.mesh.position.copy(e.pos),e.mesh.lookAt(e.pos.clone().add(n)),e.disperseBaseScale.copy(e.mesh.scale)}update(e,t,i,n,s,o){this.globalTime+=e;for(const r of this.sharedShaderMats)r.uniforms.uTime.value=this.globalTime;for(let r=this.bolts.length-1;r>=0;r--){const l=this.bolts[r];if(!l.active){this.removeBoltAt(r);continue}if(l.dispersed){l.disperseAge+=e;const d=Math.min(1,l.disperseAge/Math.max(.01,l.disperseDuration)),f=1-Math.pow(1-d,2.4),g=(1+Math.sin(d*Math.PI)*1.15)*(1-Math.pow(d,1.85)*.94),v=Math.max(.04,1-f*.94);l.mesh.scale.set(Math.max(.02,l.disperseBaseScale.x*g),Math.max(.02,l.disperseBaseScale.y*g),Math.max(.02,l.disperseBaseScale.z*v)),l.trail&&(l.trail.addPoint(l.pos),l.trail.setFade(Math.max(0,1-Math.pow(d,1.4))),l.trail.update(e*1.4,t)),d>=1&&this.removeBoltAt(r);continue}if(l.age+=e,l.age>=l.maxAge||l.pos.lengthSq()>1400*1400){this.removeBoltAt(r);continue}if((l.homingStrength>0||l.curveStrength>0)&&!l.dispersed){const d=l.vel.clone().normalize(),f=l.team==="player"?.26:.75;if(l.curveStrength>0&&l.age<f&&d.applyAxisAngle(l.curveAxis,l.curveStrength*e).normalize(),l.homingStrength>0){const g=l.team==="boss"&&s!=null&&l.pos.distanceToSquared(s)<15625,m=(l.team==="boss"?g?s:i:n).clone().sub(l.pos).normalize(),p=l.team==="player"&&l.age>.16?l.homingStrength*1.65:l.homingStrength,y=1-Math.exp(-p*e);d.lerp(m,y).normalize()}l.vel.copy(d).multiplyScalar(l.speed)}if(l.team==="boss"&&s&&l.pos.distanceTo(s)<=3.8+l.radius){this.explosions.spawn(s,Math.min(5.2,l.explosiveScale+1.8),.55),this.removeBoltAt(r),o?.();continue}const c=l.vel.length()*e,h=l.vel.clone().normalize();let u=this.world.raycast(l.pos,h,c+l.radius*.9);if(!u){const d=l.pos.clone().addScaledVector(l.vel,e);u=this.world.checkSphereHit(d,Math.max(.35,l.radius*.85))}if(u){this.explosions.spawn(u.point,l.explosiveScale,l.heavyOrb?1:.4);const d=this.world.damageBreakableNear(u.point,l.heavyOrb?10.5:3.2,l.heavyOrb?140:28);for(const f of d)this.destruction.shatterPillar(f.center,f.size),this.explosions.spawn(f.center,8.2,.7),this.audio.playExplosion(1.4);l.heavyOrb?(this.destruction.spawnCrater(u.point,u.normal,10.5),this.audio.playExplosion(1.85),this.onBeamImpact?.(u.point,u.normal,l.explosiveScale,!0)):l.explosiveScale>=1.8?(this.destruction.spawnCrater(u.point,u.normal,l.explosiveScale*1.55),this.audio.playExplosion(.5)):this.destruction.spawnDust(u.point.clone().addScaledVector(u.normal,.5),u.normal.clone().multiplyScalar(4),1.4,4.2,.65),this.removeBoltAt(r);continue}if(l.pos.addScaledVector(l.vel,e),l.mesh.position.copy(l.pos),l.style==="pink_orb")l.mesh.rotation.y+=e*7,l.mesh.rotation.x+=e*4.5;else if(l.style==="sky_meteor"){l.mesh.lookAt(l.pos.clone().add(l.vel));const d=l.mesh.children[0];d&&(d.rotation.x+=e*5.2,d.rotation.y+=e*7.4);const f=1+Math.sin(l.age*34)*.06;l.mesh.scale.setScalar(l.radius*f)}else if(!l.heavyOrb)l.mesh.lookAt(l.pos.clone().add(l.vel));else{const d=1+Math.sin(l.age*38)*.08;l.mesh.scale.setScalar(l.radius*d)}l.trail&&(l.trail.addPoint(l.pos),l.trail.update(e,t))}for(let r=this.beams.length-1;r>=0;r--){const l=this.beams[r];if(!l.inClash){if(l.age+=e,l.age>=l.maxAge){this.scene.remove(l.group),l.coreMat.dispose(),l.outerMat.dispose(),l.flareMat.dispose(),l.muzzleMat.dispose(),this.beams.splice(r,1);continue}const f=this.world.raycast(l.origin,l.dir,l.maxLength);if(l.fullLength=f?f.distance:l.maxLength,this.hexShields){const g=l.team==="boss"?"player":"boss",v=this.hexShields.interceptBeam(l.origin,l.dir,l.fullLength,g);v?(l.length=v.distance,l.endPoint.copy(v.point),l.blockedByShield=!0,l.shieldBlockAge+=e,l.shieldImpactTick-=e,l.shieldImpactTick<=0&&(this.hexShields.pulseBarrierHit(v.barrierIndex,v.point,v.normal,"beam"),l.shieldImpactTick=.085)):(l.length=l.fullLength,l.endPoint.copy(l.origin).addScaledVector(l.dir,l.fullLength),l.blockedByShield=!1)}else l.length=l.fullLength,l.endPoint.copy(l.origin).addScaledVector(l.dir,l.fullLength)}const c=l.inClash?.14:l.age/l.maxAge,h=l.inClash?1.48:c<.12?.55+c/.12*.95:1.5-(c-.12)*1.55,u=1+Math.sin((l.inClash?this.globalTime:l.age)*78)*.11,d=Math.max(.02,h*u);l.coreMesh.scale.set(l.radius*.54*d,l.radius*.54*d,l.length),l.outerMesh.scale.set(l.radius*1.68*d,l.radius*1.68*d,l.length),l.flareMesh.scale.setScalar(l.radius*2*d),l.endFlareMesh.position.z=l.length,l.endFlareMesh.scale.setScalar(l.radius*(l.blockedByShield||l.inClash?2.65:1.75)*d),l.muzzleRingMesh.scale.setScalar(l.radius*(2+c*3.2)),l.coreMat.opacity=l.inClash?1:Math.max(0,1-Math.pow(c,2.2)),l.flareMat.opacity=l.inClash?.98:Math.max(0,(1-c)*.95),l.muzzleMat.opacity=l.inClash?.9:Math.max(0,(1-c)*.88),l.outerMat.uniforms.uTime.value=l.inClash?this.globalTime:l.age,l.outerMat.uniforms.uOpacity.value=l.inClash?.96:Math.max(0,(1-c)*.94)}}removeBoltAt(e){const t=this.bolts[e];t&&(this.scene.remove(t.mesh),t.trail&&t.trail.dispose(this.scene),this.bolts.splice(e,1))}removeBoltByRef(e){const t=this.bolts.indexOf(e);t!==-1&&this.removeBoltAt(t)}deflectEnemyProjectilesInSphere(e,t=18){let i=0;const n=t*t;for(let s=this.bolts.length-1;s>=0;s--){const o=this.bolts[s];!o.active||o.team!=="boss"||o.dispersed||o.pos.distanceToSquared(e)<=n&&(this.explosions.spawn(o.pos,2.4+o.radius*.6,.34),this.removeBoltAt(s),i++)}return i}severEnemyProjectilesAlongPlane(e,t,i,n=260,s=44){const o=t.clone().normalize(),r=i.clone().normalize(),l=new x().crossVectors(o,r).normalize();let c=0;for(let h=this.bolts.length-1;h>=0;h--){const u=this.bolts[h];if(!u.active||u.team!=="boss")continue;const d=u.pos.clone().sub(e),f=d.dot(o);if(f<0||f>n||Math.abs(d.dot(l))>s)continue;Math.abs(d.dot(r))<=7.5+u.radius&&(this.explosions.spawn(u.pos,2.2+u.radius*.8,.36),this.removeBoltAt(h),c++)}return c}reset(){for(this.clashActive=!1,this.clashPlayerBeam=null,this.clashBossBeam=null,this.clashGroup.visible=!1;this.bolts.length>0;)this.removeBoltAt(0);for(const e of this.beams)this.scene.remove(e.group),e.coreMat.dispose(),e.outerMat.dispose(),e.flareMat.dispose(),e.muzzleMat.dispose();this.beams.length=0}}const uc={gold:{primary:16770186,secondary:16736794,accent:16736168},cyan:{primary:10287103,secondary:2004735,accent:16777215},crimson:{primary:16739906,secondary:16762954,accent:16727178},violet:{primary:13999359,secondary:7026943,accent:9369087}},Qg=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,ev=`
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
`;class Ht{mesh;frontMesh;backMesh;frontMat;backMat;time=0;constructor(e="gold",t=4.5){const i=uc[e];this.frontMat=new We({transparent:!0,depthWrite:!1,side:Ve,blending:Oe,uniforms:{uTime:{value:0},uOpacity:{value:1},uCharge:{value:0},uPrimary:{value:new ge(i.primary)},uSecondary:{value:new ge(i.secondary)},uAccent:{value:new ge(i.accent)}},vertexShader:Qg,fragmentShader:ev}),this.backMat=this.frontMat.clone(),this.backMat.uniforms={uTime:{value:0},uOpacity:{value:.45},uCharge:{value:0},uPrimary:{value:new ge(i.secondary)},uSecondary:{value:new ge(i.accent)},uAccent:{value:new ge(i.primary)}};const n=new vt(t*2,t*2);this.frontMesh=new ae(n,this.frontMat),this.frontMesh.renderOrder=9,this.backMesh=new ae(n,this.backMat),this.backMesh.position.z=-.35,this.backMesh.scale.setScalar(1.16),this.backMesh.renderOrder=8,this.mesh=new gt,this.mesh.add(this.backMesh),this.mesh.add(this.frontMesh)}setPalette(e){const t=uc[e];this.frontMat.uniforms.uPrimary.value.setHex(t.primary),this.frontMat.uniforms.uSecondary.value.setHex(t.secondary),this.frontMat.uniforms.uAccent.value.setHex(t.accent),this.backMat.uniforms.uPrimary.value.setHex(t.secondary),this.backMat.uniforms.uSecondary.value.setHex(t.accent),this.backMat.uniforms.uAccent.value.setHex(t.primary)}setCharge(e){const t=G.clamp(e,0,1);this.frontMat.uniforms.uCharge.value=t,this.backMat.uniforms.uCharge.value=t,this.backMesh.position.z=-.35-t*.55}setOpacity(e){const t=G.clamp(e,0,1);this.frontMat.uniforms.uOpacity.value=t,this.backMat.uniforms.uOpacity.value=t*.42,this.mesh.visible=t>.01}getOpacity(){return this.frontMat.uniforms.uOpacity.value}update(e){this.time+=e,this.frontMat.uniforms.uTime.value=this.time,this.backMat.uniforms.uTime.value=-this.time*.65}dispose(){this.frontMesh.geometry.dispose(),this.frontMat.dispose(),this.backMat.dispose()}}class tv{pos=new x(0,6.5,48);vel=new x;radius=1.25;yaw=0;pitch=.08;hp=100;maxHp=100;mana=100;maxMana=100;autoDeflectCount=0;perfectDodgeCount=0;wallKickCount=0;dashCooldown=0;dashMaxCooldown=.72;dashBurstTimer=0;boltFireTimer=0;blinkCharges=2;blinkMaxCharges=2;blinkRechargeTimer=0;blinkRechargeDur=1.1;isHoldingBlink=!1;blinkHoldTime=0;blinkAimSoundPlayed=!1;blinkHoldThreshold=.14;blinkMaxHoldTime=1.35;movementMode="ground";isGrounded=!0;isSprinting=!1;slideTimer=0;slideCooldown=0;slideDir=new x(0,0,-1);coyoteTimer=0;doubleTapSpaceTimer=0;airUpHoldTime=0;walkCycle=0;stepDustTimer=0;landingDip=0;squashTimer=0;fpCameraOffsetY=0;salvoCooldown=0;salvoMaxCooldown=5;salvoShotsLeft=0;salvoShotIndex=0;salvoFireTimer=0;salvoVisTimer=0;salvoSigilOffsets=[{x:-5.2,y:2.6,z:-1.8,fanX:-.95,fanY:.52},{x:5.2,y:2.6,z:-1.8,fanX:.95,fanY:.52},{x:-4.4,y:4.5,z:-1.4,fanX:-.72,fanY:.85},{x:4.4,y:4.5,z:-1.4,fanX:.72,fanY:.85},{x:-3.2,y:.9,z:-1.5,fanX:-.88,fanY:.14},{x:3.2,y:.9,z:-1.5,fanX:.88,fanY:.14},{x:-2.2,y:5.6,z:-1.1,fanX:-.38,fanY:.98},{x:2.2,y:5.6,z:-1.1,fanX:.38,fanY:.98}];salvoSigils=[];salvoPulse=[];perfectDodgeTimer=0;perfectDodgeCooldown=0;nearWallForKick=!1;isChargingBeam=!1;beamCharge=0;beamChargeTime=.65;beamChargeSoundPlayed=!1;dismantleCharge=0;isChargingDismantle=!1;dismantleChargeSoundPlayed=!1;dismantleTiltRad=.05;dismantleChargeTime=.45;launchTimer=0;launchElapsed=0;launchHeavy=!1;launchOriginPos=new x;slamCooldown=0;wasWallSlammed=!1;wallScrapeTimer=0;tumbleSpin=new x;pendingLaunchVel=null;skimTimer=0;beamShieldTick=0;hurtInvuln=0;manualLookCooldown=0;group;bodyMesh;bodyMat;energyBarMesh;energyBarMat;energyStripFlash=0;energyPulseTime=0;ribbon;castSigil;fpVisualActive=!1;fpRightFocusSigil;fpLeftFocusSigil;grimoireSwapSigil;grimoireSwapTimer=0;grimoireSwapDur=.46;grimoireSwapDeck="A";fpRightRecoil=0;fpSwayX=0;fpSwayY=0;fpPitchKick=0;ragdollQuat=new wt;ragdollAngVel=new x;ragdollBlend=0;ragdollDeltaQuat=new wt;ragdollAxisTmp=new x;world;destruction;audio;hexShields;sonicBooms;explosions;projectiles;grimoire;hooks;constructor(e,t,i,n,s,o,r,l,c,h){this.world=t,this.destruction=i,this.audio=n,this.hexShields=s,this.sonicBooms=o,this.explosions=r,this.projectiles=l,this.grimoire=c,this.hooks=h,this.group=new gt;const u=new Tt(1.15,2.5,.95);this.bodyMat=new ai({color:15218708,emissive:4590594,roughness:.34,metalness:.12}),this.bodyMesh=new ae(u,this.bodyMat),this.bodyMesh.castShadow=!0,this.bodyMesh.receiveShadow=!0,this.group.add(this.bodyMesh);const d=new Tt(.22,1.98,.024),f=new Ze({color:1836805}),g=new ae(d,f);g.position.set(0,0,.476),this.group.add(g);const v=new Tt(.145,.045,.03),m=new Ze({color:7223858}),p=new ae(v,m);p.position.set(0,.945,.482),this.group.add(p);const y=new Tt(.148,1.88,.034);y.translate(0,.94,0),this.energyBarMat=new Ze({color:16777215}),this.energyBarMesh=new ae(y,this.energyBarMat),this.energyBarMesh.position.set(0,-.94,.485),this.group.add(this.energyBarMesh),this.group.position.copy(this.pos),e.add(this.group),this.ribbon=new Ir(e,{maxPoints:120,width:.56,maxAge:1.32,color:16777215,minSpacing:.44}),this.castSigil=new Ht("cyan",2.4),this.castSigil.setOpacity(0),e.add(this.castSigil.mesh),this.fpRightFocusSigil=new Ht("cyan",.56),this.fpRightFocusSigil.setOpacity(0),this.fpRightFocusSigil.mesh.visible=!1,e.add(this.fpRightFocusSigil.mesh),this.fpLeftFocusSigil=new Ht("cyan",.46),this.fpLeftFocusSigil.setOpacity(0),this.fpLeftFocusSigil.mesh.visible=!1,e.add(this.fpLeftFocusSigil.mesh),this.grimoireSwapSigil=new Ht("cyan",3.4),this.grimoireSwapSigil.setOpacity(0),this.grimoireSwapSigil.mesh.visible=!1,e.add(this.grimoireSwapSigil.mesh);for(let M=0;M<this.salvoSigilOffsets.length;M++){const S=new Ht("cyan",1.48);S.setOpacity(0),S.mesh.visible=!1,e.add(S.mesh),this.salvoSigils.push(S),this.salvoPulse.push(0)}}reset(){this.pos.set(0,this.radius,76),this.vel.set(0,0,0),this.yaw=0,this.pitch=.12,this.hp=this.maxHp,this.mana=this.maxMana,this.movementMode="ground",this.isGrounded=!0,this.isSprinting=!1,this.slideTimer=0,this.slideCooldown=0,this.coyoteTimer=0,this.doubleTapSpaceTimer=0,this.airUpHoldTime=0,this.walkCycle=0,this.stepDustTimer=0,this.landingDip=0,this.squashTimer=0,this.fpCameraOffsetY=0,this.dashCooldown=0,this.dashBurstTimer=0,this.boltFireTimer=0,this.salvoCooldown=0,this.salvoShotsLeft=0,this.salvoShotIndex=0,this.salvoFireTimer=0,this.salvoVisTimer=0;for(let e=0;e<this.salvoSigils.length;e++)this.salvoSigils[e].setOpacity(0),this.salvoSigils[e].mesh.visible=!1,this.salvoPulse[e]=0;this.perfectDodgeTimer=0,this.perfectDodgeCooldown=0,this.nearWallForKick=!1,this.isChargingBeam=!1,this.beamCharge=0,this.beamChargeSoundPlayed=!1,this.hurtInvuln=0,this.launchTimer=0,this.launchElapsed=0,this.launchHeavy=!1,this.slamCooldown=0,this.wasWallSlammed=!1,this.wallScrapeTimer=0,this.pendingLaunchVel=null,this.energyStripFlash=0,this.energyPulseTime=0,this.energyBarMesh.scale.set(1,1,1),this.energyBarMat.color.setHex(16777215),this.autoDeflectCount=0,this.perfectDodgeCount=0,this.wallKickCount=0,this.ribbon.clear(),this.castSigil.setOpacity(0),this.fpRightRecoil=0,this.fpSwayX=0,this.fpSwayY=0,this.fpPitchKick=0,this.ragdollQuat.identity(),this.ragdollAngVel.set(0,0,0),this.ragdollBlend=0,this.blinkCharges=this.blinkMaxCharges,this.blinkRechargeTimer=0,this.isHoldingBlink=!1,this.blinkHoldTime=0,this.blinkAimSoundPlayed=!1,this.grimoireSwapTimer=0,this.grimoireSwapSigil.setOpacity(0),this.grimoireSwapSigil.mesh.visible=!1,this.isChargingDismantle=!1,this.dismantleCharge=0,this.dismantleChargeSoundPlayed=!1,this.dismantleTiltRad=.06,this.fpRightFocusSigil.setOpacity(0),this.fpRightFocusSigil.mesh.visible=!1,this.fpLeftFocusSigil.setOpacity(0),this.fpLeftFocusSigil.mesh.visible=!1,this.group.position.copy(this.pos),this.group.rotation.set(0,0,0)}setFirstPersonVisualMode(e){this.fpVisualActive=e,this.group.visible=!e,this.ribbon.mesh.visible=!e,e||(this.fpRightFocusSigil.mesh.visible=!1,this.fpLeftFocusSigil.mesh.visible=!1)}getFirstPersonPitchKick(){return this.fpPitchKick}triggerGrimoireSwapVfx(e){this.grimoireSwapDeck=e,this.grimoireSwapTimer=this.grimoireSwapDur,this.grimoireSwapSigil.setPalette(e==="B"?"violet":"cyan"),this.grimoireSwapSigil.mesh.visible=!0,this.fpRightRecoil=Math.max(this.fpRightRecoil,.72);const t=this.grimoire.getActiveSlotSpellId("heavy");this.isChargingBeam&&t!=="giant_zoltraak_beam"&&(this.isChargingBeam=!1,this.beamCharge=0),this.isChargingDismantle&&t!=="dismantle"&&(this.isChargingDismantle=!1,this.dismantleCharge=0,this.dismantleChargeSoundPlayed=!1,this.hooks.onDismantlePreview(!1,this.pos,new x(0,0,-1),new x(0,1,0),0,!1))}getHeavyChargeRatio(){return Math.max(this.beamCharge,this.dismantleCharge)}isLaunched(){return this.launchTimer>0}interceptIncomingBeamsImmediate(e){if(e.autoDefense&&this.launchTimer<=0&&(this.mana>=4||e.infiniteMana))for(const i of this.projectiles.beams){if(!i.active||i.team!=="boss"||i.blockedByShield||i.inClash)continue;const n=this.hexShields.planDefenseForBeam(this.pos,i.origin,i.dir,i.fullLength,i.radius,i.massive,"player",7792895);n&&(this.projectiles.truncateBeamAtShield(i,n.distance,n.point),this.hexShields.pulseBarrierHit(n.barrierIndex,n.point,n.normal,"beam"))}}releaseQueuedLaunch(){if(!this.pendingLaunchVel)return;this.vel.copy(this.pendingLaunchVel);const e=this.pendingLaunchVel.clone().normalize();this.sonicBooms.spawn(this.pos.clone(),e,12),this.audio.playSonicDash(),this.pendingLaunchVel=null}getCameraForward(){const e=new x(0,0,-1),t=new Et(this.pitch,this.yaw,0,"YXZ");return e.applyEuler(t).normalize(),e}getCameraRight(){return new x(Math.cos(this.yaw),0,-Math.sin(this.yaw)).normalize()}getDashCooldownRatio(){return Math.max(0,Math.min(1,this.dashCooldown/this.dashMaxCooldown))}getSalvoCooldownRatio(){return Math.max(0,Math.min(1,this.salvoCooldown/this.salvoMaxCooldown))}getBlinkCooldownRatio(){return this.blinkCharges>=this.blinkMaxCharges?0:Math.max(0,Math.min(1,this.blinkRechargeTimer/this.blinkRechargeDur))}getBlinkCharges(){return this.blinkCharges}getBlinkMaxCharges(){return this.blinkMaxCharges}isBlinkAiming(){return this.isHoldingBlink&&this.blinkHoldTime>=this.blinkHoldThreshold}isFlying(){return this.movementMode==="flight"}isSliding(){return this.slideTimer>0}getFirstPersonCameraOffsetY(){return this.fpCameraOffsetY}isSalvoActive(){return this.salvoShotsLeft>0}computeBlinkDestination(e,t,i,n){const s=t.clone().normalize(),o=this.world.arenaHalfSize-22,r=u=>(u.y=G.clamp(u.y,2.6,this.world.maxAltitude-12),u.x=G.clamp(u.x,-o,o),u.z=G.clamp(u.z,-o,o),u);if(n){const u=i.clone().sub(e),d=u.length();if(d>12&&d<=155){const f=u.divideScalar(d);if(f.dot(s)>=.962){const g=new x(f.x,0,f.z);g.lengthSq()<.01&&g.set(0,0,-1),g.normalize();const v=r(i.clone().addScaledVector(g,15.5).add(new x(0,3.2,0)));if(!this.world.checkSphereHit(v,2.2))return{dest:v,mode:"ambush"};const m=r(i.clone().add(new x(0,14.5,0)));if(!this.world.checkSphereHit(m,2.2))return{dest:m,mode:"ambush"}}}}const l=105,c=this.world.raycast(e,s,l);if(c&&!c.isGround){const u=new x,d=122;for(let v=c.distance+4.5;v<=d&&(u.copy(e).addScaledVector(s,v),!(u.y<2.6||Math.abs(u.x)>o||Math.abs(u.z)>o));v+=3.5)if(!this.world.checkSphereHit(u,2.2))return{dest:r(u.clone()),mode:"phase"};const f=this.world.sampleGroundSurfaceHeight(c.point.clone().addScaledVector(s,4).add(new x(0,38,0)),44);if(f&&f.onObstacleRoof){const v=r(new x(c.point.x+s.x*4,f.y+3.2,c.point.z+s.z*4));if(!this.world.checkSphereHit(v,2))return{dest:v,mode:"rooftop"}}const g=Math.max(3,c.distance-3.2);return{dest:r(e.clone().addScaledVector(s,g)),mode:"warp"}}const h=c?Math.max(3.5,c.distance-3):l;return{dest:r(e.clone().addScaledVector(s,h)),mode:"warp"}}update(e,t,i,n,s,o,r){const l=i.consumeMouseDelta();Math.abs(l.x)>5e-4||Math.abs(l.y)>5e-4?(this.yaw-=l.x,this.pitch=G.clamp(this.pitch-l.y,-1.25,1.25),this.manualLookCooldown=.42,this.fpSwayX=G.clamp(this.fpSwayX-l.x*1.15,-.22,.22),this.fpSwayY=G.clamp(this.fpSwayY+l.y*1.15,-.18,.18)):this.manualLookCooldown=Math.max(0,this.manualLookCooldown-e);const c=Math.exp(-9.5*e);if(this.fpSwayX*=c,this.fpSwayY*=c,this.fpRightRecoil=Math.max(0,this.fpRightRecoil-e*5.8),this.fpPitchKick*=Math.exp(-14*e),r.targetLock&&this.manualLookCooldown<=0){const L=s.clone().sub(this.pos),Y=Math.hypot(L.x,L.z);if(Y>1.5){const ie=Math.atan2(-L.x,-L.z),J=G.clamp(Math.atan2(L.y-.8,Y),-1.05,1.05);let Se=ie-this.yaw;for(;Se>Math.PI;)Se-=Math.PI*2;for(;Se<-Math.PI;)Se+=Math.PI*2;const j=1-Math.exp(-6.5*e);this.yaw+=Se*j,this.pitch=G.lerp(this.pitch,J,j)}}this.dashCooldown=Math.max(0,this.dashCooldown-e),this.dashBurstTimer=Math.max(0,this.dashBurstTimer-e),this.boltFireTimer=Math.max(0,this.boltFireTimer-e),this.salvoCooldown=Math.max(0,this.salvoCooldown-e),this.salvoVisTimer=Math.max(0,this.salvoVisTimer-e),this.hurtInvuln=Math.max(0,this.hurtInvuln-e),this.beamShieldTick=Math.max(0,this.beamShieldTick-e),this.slamCooldown=Math.max(0,this.slamCooldown-e),this.wallScrapeTimer=Math.max(0,this.wallScrapeTimer-e),this.perfectDodgeTimer=Math.max(0,this.perfectDodgeTimer-e),this.perfectDodgeCooldown=Math.max(0,this.perfectDodgeCooldown-e),this.slideCooldown=Math.max(0,this.slideCooldown-e),this.doubleTapSpaceTimer=Math.max(0,this.doubleTapSpaceTimer-t),this.landingDip=Math.max(0,this.landingDip-e*3.8),this.squashTimer=Math.max(0,this.squashTimer-e*4.5),this.blinkCharges<this.blinkMaxCharges&&(this.blinkRechargeTimer-=e,this.blinkRechargeTimer<=0&&(this.blinkCharges++,this.blinkRechargeTimer=this.blinkCharges<this.blinkMaxCharges?this.blinkRechargeDur:0));const h=this.getCameraForward(),u=this.getCameraRight(),d=i.getMoveAxes(),f=new x;f.addScaledVector(h,d.forward),f.addScaledVector(u,d.x),f.y+=d.vertical;const g=Math.min(1,f.length());g>1e-4&&f.normalize();const v=this.world.sampleGroundSurfaceHeight(this.pos,5.2),m=this.world.findNearestWall(this.pos,4);this.nearWallForKick=m!==null;const p=this.projectiles.isBeamClashActive(),y=this.grimoire.getActiveSlotSpellId("utility"),M=10,S=y==="arcane_blink"&&!p&&this.blinkCharges>0&&(this.mana>=M||r.infiniteMana),E=i.isBlinkHeld(),w=i.wasBlinkPressed(),C=L=>g>.08?f.clone().normalize():!L&&this.launchTimer<=0&&this.vel.lengthSq()>144?this.vel.clone().normalize():h.clone().normalize(),R=(L,Y,ie)=>{const J=this.launchTimer>0,Se=this.perfectDodgeCooldown<=0&&this.checkPerfectDodgeThreat(),j=this.pos.clone(),le=L.clone().sub(j),be=le.lengthSq()>.01?le.normalize():ie.clone();if(this.pos.copy(L),this.world.resolveSphereCollision(this.pos,this.vel,this.radius),this.launchTimer=0,this.wasWallSlammed=!1,this.ragdollBlend=0,this.ragdollAngVel.set(0,0,0),Y==="ambush"&&o){const re=s.clone().sub(this.pos),Le=Math.hypot(re.x,re.z);Le>.5&&(this.yaw=Math.atan2(-re.x,-re.z),this.pitch=G.clamp(Math.atan2(re.y-.6,Le),-1.1,1.1)),this.vel.copy(re.normalize()).multiplyScalar(32)}else{const re=Math.max(this.vel.length()*.85,Y==="rooftop"?24:68);this.vel.copy(be).multiplyScalar(Math.min(115,re))}Y==="rooftop"?this.movementMode="ground":this.pos.y>14&&Y==="ambush"&&(this.movementMode="flight"),this.hurtInvuln=Math.max(this.hurtInvuln,.38),this.fpRightRecoil=Math.max(this.fpRightRecoil,.72),this.blinkCharges=Math.max(0,this.blinkCharges-1),this.blinkRechargeTimer<=0&&(this.blinkRechargeTimer=this.blinkRechargeDur),r.infiniteMana||(this.mana=Math.max(0,this.mana-M));const ue=this.projectiles.deflectEnemyProjectilesInSphere(this.pos,18.5);ue>0&&(this.mana=Math.min(this.maxMana,this.mana+ue*10),this.autoDeflectCount+=ue),this.hooks.onBlinkPreview(!1,j,this.pos,Y),this.hooks.onExecuteBlinkWarp(j,this.pos.clone(),this.yaw,Y),this.audio.playArcaneBlink(Y),this.hooks.onCameraShake(Y==="ambush"?.78:.52),Se?(this.perfectDodgeTimer=3.4,this.perfectDodgeCooldown=1.25,this.mana=Math.min(this.maxMana,this.mana+30),this.perfectDodgeCount++,this.audio.playPerfectDodge(),this.hooks.onPerfectDodge(this.pos.clone()),this.hooks.onEpicNotice("BLINK PERFECT DODGE!","cyan")):ue>0?this.hooks.onEpicNotice(`SPATIAL PARRY ×${ue}!`,"cyan"):J?this.hooks.onEpicNotice("SPATIAL ESCAPE!","violet"):Y==="ambush"?this.hooks.onEpicNotice("AMBUSH BLINK!","crimson"):Y==="phase"?this.hooks.onEpicNotice("PHASE BLINK!","cyan"):Y==="rooftop"&&this.hooks.onEpicNotice("PERCH BLINK","violet")};if(S&&!this.isHoldingBlink&&(w||E)&&(this.isHoldingBlink=!0,this.blinkHoldTime=0,this.blinkAimSoundPlayed=!1),this.isHoldingBlink)if(y!=="arcane_blink"||p)this.isHoldingBlink=!1,this.blinkHoldTime=0,this.hooks.onBlinkPreview(!1,this.pos,this.pos,"warp");else{this.blinkHoldTime+=t;const L=this.blinkHoldTime>=this.blinkHoldThreshold&&E,Y=C(L),ie=this.fpVisualActive?this.pos.clone().add(new x(0,.85,0)):this.pos.clone(),J=this.computeBlinkDestination(ie,Y,s,o);L&&(this.blinkAimSoundPlayed||(this.audio.playBlinkAimStart(),this.blinkAimSoundPlayed=!0),this.hooks.onBlinkPreview(!0,this.pos,J.dest,J.mode)),(!E||this.blinkHoldTime>=this.blinkMaxHoldTime)&&(this.isHoldingBlink=!1,this.blinkHoldTime=0,this.blinkAimSoundPlayed=!1,R(J.dest,J.mode,Y))}else this.hooks.onBlinkPreview(!1,this.pos,this.pos,"warp");if(p){this.vel.multiplyScalar(Math.exp(-9*e));const L=s.clone().sub(this.pos),Y=Math.hypot(L.x,L.z);if(Y>1){const ie=Math.atan2(-L.x,-L.z),J=G.clamp(Math.atan2(L.y-.5,Y),-1,1);let Se=ie-this.yaw;for(;Se>Math.PI;)Se-=Math.PI*2;for(;Se<-Math.PI;)Se+=Math.PI*2;const j=1-Math.exp(-12*e);this.yaw+=Se*j,this.pitch=G.lerp(this.pitch,J,j)}}else if(this.launchTimer>0){this.launchTimer=Math.max(0,this.launchTimer-e),this.launchElapsed+=e,this.vel.y-=46*e;const L=i.wasDashPressed();if(m&&this.launchElapsed>.14&&L){this.launchTimer=0,this.wasWallSlammed=!1;const Y=m.normal.clone().multiplyScalar(.82).add(new x(0,.44,0)).addScaledVector(g>.08?f:h,.36).normalize();this.vel.copy(Y).multiplyScalar(144),this.dashCooldown=this.dashMaxCooldown*.58,this.dashBurstTimer=.32,this.hurtInvuln=Math.max(this.hurtInvuln,.36),this.energyStripFlash=1,this.wallKickCount++,this.destruction.spawnCrater(m.point,m.normal,3.4),this.sonicBooms.spawn(this.pos.clone(),Y,11.6),this.audio.playWallKick(),this.hooks.onCameraShake(.62),this.hooks.onChroma(.9),this.hooks.onEpicNotice("WALL-KICK RECOVERY!","cyan")}else if(this.launchElapsed>.42&&L&&this.dashCooldown<=0){this.launchTimer=0,this.wasWallSlammed=!1;const Y=g>.08?f.clone():h.clone();this.vel.copy(Y).multiplyScalar(126),this.dashCooldown=this.dashMaxCooldown,this.dashBurstTimer=.28,this.sonicBooms.spawn(this.pos.clone(),Y,10.8),this.audio.playSonicDash(),this.hooks.onCameraShake(.55),this.hooks.onChroma(.75)}else{const ie=v!==null&&this.pos.y-v.y<=this.radius+1.1?1.85:.24;this.vel.multiplyScalar(Math.exp(-ie*e))}}else{const L=i.wasJumpPressed(),Y=i.isAscendHeld(),ie=i.isDescendHeld(),J=new x(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),Se=new x(Math.cos(this.yaw),0,-Math.sin(this.yaw)),j=new x().addScaledVector(J,d.forward).addScaledVector(Se,d.x),le=Math.min(1,j.length());le>1e-4&&j.normalize();const be=(ue=14)=>{this.movementMode="flight",this.isGrounded=!1,this.isSprinting=!1,this.slideTimer=0,this.airUpHoldTime=0,this.doubleTapSpaceTimer=0,this.vel.y=Math.max(this.vel.y,ue),this.sonicBooms.spawn(this.pos.clone().add(new x(0,-1,0)),new x(0,1,0),7.6),this.hooks.onEpicNotice("FLIGHT MODE","cyan")};if(i.wasDashPressed()&&this.dashCooldown<=0){let ue=this.movementMode==="ground"?le>.08?j.clone():J.clone():g>.08?f.clone():h.clone(),re=this.movementMode==="ground"?118:148,Le=!1;m&&m.distance<3.5&&ue.dot(m.normal)>-.35?(Le=!0,ue=ue.clone().addScaledVector(m.normal,.58).add(new x(0,.24,0)).normalize(),re=154,this.wallKickCount++,this.destruction.spawnCrater(m.point,m.normal,3),this.audio.playWallKick()):this.audio.playSonicDash(),this.vel.copy(ue).multiplyScalar(re),this.dashCooldown=Le?this.dashMaxCooldown*.65:this.dashMaxCooldown,this.dashBurstTimer=.28,this.slideTimer=0,this.sonicBooms.spawn(this.pos.clone(),ue,Le?12.2:10.6),this.hooks.onCameraShake(Le?.64:.48),this.hooks.onChroma(.75),this.perfectDodgeCooldown<=0&&this.checkPerfectDodgeThreat()&&(this.perfectDodgeTimer=3.4,this.perfectDodgeCooldown=1.25,this.hurtInvuln=Math.max(this.hurtInvuln,.45),this.mana=Math.min(this.maxMana,this.mana+35),this.energyStripFlash=1,this.perfectDodgeCount++,this.sonicBooms.spawn(this.pos.clone(),ue.clone().negate(),13.8),this.audio.playPerfectDodge(),this.hooks.onPerfectDodge(this.pos.clone()),this.hooks.onChroma(1.3),this.hooks.onFlash(.22)),v!==null&&this.destruction.spawnSkimDebris(this.pos,this.vel,1.45,v.y)}if(this.movementMode==="ground"){const ue=this.world.sampleGroundSurfaceHeight(this.pos,2.8);ue!==null&&this.pos.y-ue.y<=this.radius+.55&&this.vel.y<=3?(this.isGrounded=!0,this.coyoteTimer=.15,this.airUpHoldTime=0):(this.isGrounded=!1,this.coyoteTimer=Math.max(0,this.coyoteTimer-e)),L&&(this.doubleTapSpaceTimer>0?be(18):(this.doubleTapSpaceTimer=.34,this.isGrounded||this.coyoteTimer>0?(this.vel.y=29,this.isGrounded=!1,this.coyoteTimer=0,this.slideTimer=0,this.squashTimer=.25,ue&&this.destruction.spawnDust(new x(this.pos.x,ue.y+.15,this.pos.z),new x(0,2.2,0),1.5,3.8,.45)):m&&m.distance<4.2?(this.vel.x=m.normal.x*36+j.x*16,this.vel.z=m.normal.z*36+j.z*16,this.vel.y=27.5,this.squashTimer=.28,this.destruction.spawnDust(m.point,m.normal.clone().multiplyScalar(5),1.4,3.6,.45)):be(16))),this.movementMode==="ground"&&!this.isGrounded&&Y&&this.vel.y<14?(this.airUpHoldTime+=t,this.airUpHoldTime>=.25&&be(14)):this.airUpHoldTime=0}if(this.movementMode==="ground"){const ue=new x(this.vel.x,0,this.vel.z),re=ue.length(),Le=le>.2&&(i.isSprintHeld()||i.isTouchMode&&le>=.84);if(this.isSprinting=Le&&this.slideTimer<=0,this.isGrounded&&ie&&this.slideTimer<=0&&this.slideCooldown<=0&&re>20&&(this.slideTimer=.66,this.slideCooldown=.42,this.slideDir.copy(ue).normalize(),this.vel.x=this.slideDir.x*Math.min(62,re+16),this.vel.z=this.slideDir.z*Math.min(62,re+16)),this.slideTimer>0)if(this.slideTimer=Math.max(0,this.slideTimer-e),!this.isGrounded||!ie&&this.slideTimer<.32)this.slideTimer=0;else{const Re=Math.exp(-1.55*e);this.vel.x*=Re,this.vel.z*=Re,le>.1&&(this.vel.x+=j.x*22*e,this.vel.z+=j.z*22*e),this.stepDustTimer-=e,this.stepDustTimer<=0&&(this.stepDustTimer=.065,this.destruction.spawnDust(new x(this.pos.x,this.pos.y-this.radius+.15,this.pos.z),new x(-this.vel.x*.12,2.4,-this.vel.z*.12),1.2,3,.42))}else if(this.dashBurstTimer>.05)this.vel.x*=Math.exp(-2.2*e),this.vel.z*=Math.exp(-2.2*e);else{const Re=this.isSprinting?46:24,je=this.isGrounded?13.5:5.2,B=j.x*Re*le,de=j.z*Re*le,K=1-Math.exp(-je*e);if(this.vel.x=G.lerp(this.vel.x,B,K),this.vel.z=G.lerp(this.vel.z,de,K),this.isGrounded&&re>6){const Q=this.isSprinting?14.5:9.6;this.walkCycle+=e*Q*G.clamp(re/22,.5,1.35),this.stepDustTimer-=e,this.isSprinting&&this.stepDustTimer<=0&&(this.stepDustTimer=.14,this.destruction.spawnDust(new x(this.pos.x,this.pos.y-this.radius+.12,this.pos.z),new x(-this.vel.x*.08,1.8,-this.vel.z*.08),.9,2.2,.34))}}this.vel.y-=56*e,this.vel.y<-125&&(this.vel.y=-125)}else{this.isGrounded=!1,this.isSprinting=!1,this.slideTimer=0;const ue=66;if(this.dashBurstTimer>.05){if(this.vel.multiplyScalar(Math.exp(-1.45*e)),g>.06){const Re=this.vel.length();if(Re>8){const je=this.vel.clone().divideScalar(Re),B=1-Math.exp(-3.8*e);je.lerp(f,B).normalize(),this.vel.copy(je).multiplyScalar(Re)}}}else if(g>.04){const Re=this.vel.length(),je=ue*g;if(Re>14){const B=this.vel.clone().divideScalar(Re),de=1-Math.exp(-7.4*e),K=B.lerp(f,de).normalize(),Q=1-Math.exp(-6.2*e),xe=G.lerp(Re,Math.max(je,Re*.94),Q);this.vel.copy(K).multiplyScalar(xe)}else{const B=f.clone().multiplyScalar(je);this.vel.lerp(B,1-Math.exp(-9*e))}}else this.vel.multiplyScalar(Math.exp(-5.2*e));const re=this.dashBurstTimer>0?156:ue,Le=this.vel.length();if(Le>re){const Re=G.lerp(Le,re,1-Math.exp(-7.8*e));this.vel.multiplyScalar(Re/Le)}}}const b=this.vel.length(),_=this.vel.clone(),D=this.isGrounded;this.pos.addScaledVector(this.vel,e);const F=new x,I=this.world.resolveSphereCollision(this.pos,this.vel,this.radius,F);if(I&&F.y>.65&&this.launchTimer<=0){const L=-_.y;this.movementMode==="flight"&&(i.isDescendHeld()||L>6.5)&&!i.isAscendHeld()?(this.movementMode="ground",this.isGrounded=!0,this.landingDip=G.clamp(L/36,.25,.95),this.squashTimer=.34,this.destruction.spawnDust(new x(this.pos.x,this.pos.y-this.radius+.15,this.pos.z),new x(0,2.5,0),2.2,5.2,.55)):this.movementMode==="ground"&&!D&&L>10&&(this.isGrounded=!0,this.landingDip=G.clamp(L/44,.22,.92),this.squashTimer=.32,L>26&&(this.destruction.spawnDust(new x(this.pos.x,this.pos.y-this.radius+.15,this.pos.z),new x(0,2.8,0),2.4,5.8,.55),this.hooks.onCameraShake(G.clamp(L/95,.16,.45))))}if(I&&this.launchTimer>0){const L=Math.abs(F.y)<.45,Y=-_.dot(F);if(L)if(Y>18&&this.slamCooldown<=0){this.slamCooldown=.28,this.wasWallSlammed=!0;const ie=G.clamp(Y*.14,5.8,10.6),J=this.pos.clone().addScaledVector(F,-this.radius*.65),Se=this.world.damageBreakableNear(J,4.5,Y>34?120:60);for(const ue of Se)this.destruction.shatterPillar(ue.center,ue.size),this.explosions.spawn(ue.center,8.5,.75);Se.length>0&&this.hooks.onEpicNotice("MONOLITH SHATTERED!","gold"),this.destruction.spawnCrater(J,F,ie),this.destruction.spawnWallScrape(J,F,_,1.65),this.audio.playExplosion(1.55),this.hooks.onCameraShake(1.85),this.hooks.onChroma(1.3),this.hooks.onImpactDust(G.clamp(Y/42,.58,1)),Y>38&&(this.hooks.onImpactFrame("silhouette",.135,J),this.hooks.onHitstop(.095));const j=_.clone().addScaledVector(F,Y),le=G.clamp(Y*.24,11,24);this.vel.set(F.x*le+j.x*.32,Math.min(j.y*.3,-22),F.z*le+j.z*.32);const be=G.clamp(Y*.14,3.4,9);this.ragdollAngVel.set(-Math.sign(this.ragdollAngVel.x||1)*be*.78+(Math.random()-.5)*2.2,(Math.random()-.5)*be*.6,-Math.sign(this.ragdollAngVel.z||1)*be*.94)}else b>16&&this.wallScrapeTimer<=0&&(this.destruction.spawnWallScrape(this.pos,F,_,1),this.wallScrapeTimer=.065);else if(Y>20&&this.slamCooldown<=0){this.slamCooldown=.28;const ie=G.clamp(Y*.14,6,11.2),J=this.pos.clone().addScaledVector(F,-this.radius*.65);this.destruction.spawnCrater(J,F,ie),this.audio.playExplosion(1.5),this.hooks.onCameraShake(1.75),this.hooks.onChroma(1.2),this.hooks.onImpactDust(G.clamp(Y/45,.5,.95)),Y>42&&!this.wasWallSlammed&&(this.hooks.onImpactFrame("silhouette",.14,J),this.hooks.onHitstop(.1));const Se=_.clone().addScaledVector(F,Y);if(this.wasWallSlammed)this.vel.copy(Se.multiplyScalar(.42)),this.vel.y=0,this.wasWallSlammed=!1,this.ragdollAngVel.multiplyScalar(.32);else{this.vel.copy(Se.multiplyScalar(.88)).addScaledVector(F,Math.min(18,Y*.18));const j=G.clamp(Y*.11,1.4,5.2);Y>12&&(this.ragdollAngVel.x=-Math.sign(this.ragdollAngVel.x||1)*j*.85,this.ragdollAngVel.z*=.72)}}else b>18&&F.y>.7&&(this.vel.y=Math.max(0,this.vel.y))}const O=this.world.sampleGroundSurfaceHeight(this.pos,5.2),q=Math.hypot(this.vel.x,this.vel.z);if(O!==null&&(this.launchTimer>0&&q>15||q>40)&&(this.skimTimer-=e,this.skimTimer<=0)){const L=this.launchTimer>0,Y=L?G.clamp(q/46,1,2):G.clamp(q/68,.75,1.5);this.destruction.spawnSkimDebris(this.pos,this.vel,Y,O.y),L&&q>24&&this.hooks.onImpactDust(G.clamp(q/120,.22,.44)),this.skimTimer=L?.022:this.dashBurstTimer>0?.03:.055}if(r.infiniteMana)this.mana=this.maxMana;else{const L=this.movementMode==="ground"&&this.isGrounded?27:18;this.mana=Math.min(this.maxMana,this.mana+L*e)}this.processAutoDefenseAndDamage(e,r);const V=new x().crossVectors(u,h).normalize(),$=this.pos.clone().add(new x(0,.85,0)),W=this.computeAimPoint(n,s,r.targetLock),ce=this.fpVisualActive?$.clone().addScaledVector(h,2.25).addScaledVector(u,.92).addScaledVector(V,-.54):this.pos.clone().addScaledVector(u,1.2).addScaledVector(h,1.6),pe=W.clone().sub(ce).normalize(),ye=this.launchTimer<=.15&&!p,Ie=this.grimoire.getActiveSlotSpellId("primary"),ze=this.grimoire.getActiveSlotSpellId("heavy"),Z=this.grimoire.getActiveSlotSpellId("signature"),se=this.perfectDodgeTimer>0?12:24;if(Z==="homing_zoltraak_barrage"&&ye&&i.wasSalvoPressed()&&this.salvoCooldown<=0&&this.salvoShotsLeft<=0&&(this.mana>=se||r.infiniteMana)&&(this.salvoCooldown=this.salvoMaxCooldown,this.salvoShotsLeft=12,this.salvoShotIndex=0,this.salvoFireTimer=.08,this.salvoVisTimer=1.25,r.infiniteMana||(this.mana=Math.max(0,this.mana-se)),this.energyStripFlash=1,this.audio.playSalvoSummon(),this.hooks.onCameraShake(.36),this.hooks.onChroma(.42)),this.salvoShotsLeft>0||this.salvoVisTimer>0){const L=G.clamp((1.25-this.salvoVisTimer)/.14,0,1),Y=this.salvoShotsLeft>0?1:G.clamp(this.salvoVisTimer/.42,0,1),ie=Math.min(L,Y)*.96;for(let J=0;J<this.salvoSigils.length;J++){const Se=this.salvoSigilOffsets[J],j=this.salvoSigils[J];this.salvoPulse[J]=Math.max(0,this.salvoPulse[J]-e*5.2);const le=.72+L*.28+this.salvoPulse[J]*.12,be=Math.sin(this.energyPulseTime*7+J*.9)*.18,ue=this.fpVisualActive?$.clone().addScaledVector(u,Se.x*.96*le).addScaledVector(V,(Se.y-3)*.72*le+be).addScaledVector(h,3.6+J%4*.35):this.pos.clone().addScaledVector(u,Se.x*le).addScaledVector(V,(Se.y-1.2)*le+be).addScaledVector(h,Se.z);j.mesh.visible=ie>.02,j.mesh.position.copy(ue),j.mesh.lookAt(s),j.setOpacity(ie),j.setCharge(.55+this.salvoPulse[J]*.45),j.mesh.scale.setScalar((.55+L*.45)*(1+this.salvoPulse[J]*.36)),j.update(e)}if(this.salvoShotsLeft>0&&(this.salvoFireTimer-=e,this.salvoFireTimer<=0)){const J=this.salvoShotIndex%this.salvoSigils.length,Se=this.salvoSigilOffsets[J],j=this.salvoSigils[J].mesh.position.clone(),le=h.clone().multiplyScalar(.56).addScaledVector(u,Se.fanX*.72).addScaledVector(V,Se.fanY*.56).normalize(),be=new x().crossVectors(le,h).normalize();be.lengthSq()<.01&&be.copy(V),this.projectiles.spawnBolt({team:"player",style:"arcane_lance",origin:j,direction:le,speed:136,damage:20,knockbackForce:54,radius:.78,homingStrength:5.5,curveAxis:be,curveStrength:1.5,explosiveScale:2.15,withTrail:!0,trailAge:.58,trailWidth:.62,colorCore:16056319,colorGlow:3990271}),this.salvoPulse[J]=1,this.audio.playMagicBolt(!1),this.salvoShotsLeft--,this.salvoShotIndex++,this.salvoFireTimer=.052,this.salvoShotsLeft===0&&(this.salvoVisTimer=Math.max(this.salvoVisTimer,.42))}}else for(let L=0;L<this.salvoSigils.length;L++)this.salvoSigils[L].mesh.visible&&(this.salvoSigils[L].mesh.visible=!1);Ie==="zoltraak_rapid"&&ye&&i.isFireHeld()&&!this.isChargingBeam&&!this.isChargingDismantle&&this.boltFireTimer<=0&&(this.projectiles.spawnBolt({team:"player",style:"arcane_lance",origin:ce,direction:pe,speed:162,damage:11,knockbackForce:32,radius:.72,homingStrength:r.targetLock?3.5:2.4,explosiveScale:1.75,withTrail:!0,colorCore:16056063,colorGlow:3526911}),this.audio.playMagicBolt(!1),this.boltFireTimer=.135,this.fpRightRecoil=1,this.fpPitchKick=Math.min(.032,this.fpPitchKick+.011),this.castSigil.setPalette("cyan"),this.castSigil.setOpacity(.84),this.castSigil.setCharge(.35),this.castSigil.mesh.scale.setScalar(.56));const Me=ze==="giant_zoltraak_beam"&&ye&&i.isBeamChargeHeld(),te=this.perfectDodgeTimer>0,Ee=te?12:30;if(Me&&(this.mana>=(te?10:24)||r.infiniteMana||this.isChargingBeam)){this.isChargingBeam||(this.isChargingBeam=!0,this.beamCharge=0,this.beamChargeSoundPlayed=!1),this.beamChargeSoundPlayed||(this.audio.playBeamCharge(),this.beamChargeSoundPlayed=!0);const L=te?.12:this.beamChargeTime;if(this.beamCharge=Math.min(1,this.beamCharge+e/L),this.castSigil.setPalette("cyan"),this.castSigil.setOpacity(.96),this.castSigil.setCharge(this.beamCharge),this.castSigil.mesh.scale.setScalar(.65+this.beamCharge*(te?1.55:1.2)),this.beamCharge>=1){const Y=this.fpVisualActive?$.clone().addScaledVector(h,2.75).addScaledVector(V,-.34):this.pos.clone().addScaledVector(h,2.8),ie=W.clone().sub(Y).normalize();this.projectiles.spawnBeam({team:"player",origin:Y,direction:ie,maxLength:520,radius:te?2.85:2.3,duration:te?.82:.65,damagePerSecond:te?195:155,knockbackForce:te?185:155,massive:!0,colorCore:16777215,colorOuter:te?7272703:3528447}),r.infiniteMana||(this.mana=Math.max(0,this.mana-Ee)),te&&(this.perfectDodgeTimer=0),this.fpRightRecoil=1.4,this.fpPitchKick=Math.min(.085,this.fpPitchKick+.055),this.vel.addScaledVector(ie,-22),this.hooks.onCameraShake(te?1.28:1.05),this.hooks.onChroma(te?1.25:1),this.hooks.onFlash(te?.3:.24),this.isChargingBeam=!1,this.beamCharge=0}}else this.isChargingBeam&&(this.isChargingBeam=!1,this.beamCharge=0);const we=ze==="dismantle"&&ye&&i.isBeamChargeHeld(),Be=te?12:28,lt=this.mana>=(te?10:22)||r.infiniteMana||this.isChargingDismantle,Ye=this.vel.dot(u),tt=G.clamp(-Ye*.0022+.045,-.22,.22);this.isChargingDismantle?this.dismantleTiltRad=G.lerp(this.dismantleTiltRad,tt,1-Math.exp(-5*e)):this.dismantleTiltRad=tt;const k=V.clone().multiplyScalar(Math.cos(this.dismantleTiltRad)).addScaledVector(u,Math.sin(this.dismantleTiltRad)).normalize(),xt=()=>{const L=this.fpVisualActive?$.clone().addScaledVector(h,1.5):this.pos.clone().add(new x(0,.8,0)),Y=W.clone().sub(L).normalize();r.infiniteMana||(this.mana=Math.max(0,this.mana-Be)),te&&(this.perfectDodgeTimer=0),this.fpRightRecoil=1.55,this.fpPitchKick=Math.min(.09,this.fpPitchKick+.055),this.vel.addScaledVector(Y,-14),this.hooks.onDismantlePreview(!1,L,Y,k,0,!1),this.hooks.onExecuteDismantle({origin:L,direction:Y,planeNormal:k.clone(),tiltRad:this.dismantleTiltRad,isOvercharge:te}),this.isChargingDismantle=!1,this.dismantleCharge=0,this.dismantleChargeSoundPlayed=!1};if(we&&lt){this.isChargingDismantle||(this.isChargingDismantle=!0,this.dismantleCharge=0,this.dismantleChargeSoundPlayed=!1),this.dismantleChargeSoundPlayed||(this.audio.playDismantleCharge(),this.dismantleChargeSoundPlayed=!0);const L=te?.11:this.dismantleChargeTime;this.dismantleCharge=Math.min(1,this.dismantleCharge+e/L);const Y=this.fpVisualActive?$.clone().addScaledVector(h,6.2).addScaledVector(V,-.15):this.pos.clone().addScaledVector(h,7.5).add(new x(0,.8,0));this.hooks.onDismantlePreview(!0,Y,h,k,this.dismantleCharge,te),this.castSigil.setPalette("crimson"),this.castSigil.setOpacity(.88),this.castSigil.setCharge(this.dismantleCharge),this.castSigil.mesh.scale.setScalar(.55+this.dismantleCharge*.9),te&&this.dismantleCharge>=1&&xt()}else this.isChargingDismantle?this.dismantleCharge>=.42&&ye?xt():(this.isChargingDismantle=!1,this.dismantleCharge=0,this.dismantleChargeSoundPlayed=!1,this.hooks.onDismantlePreview(!1,this.pos,h,k,0,!1)):this.hooks.onDismantlePreview(!1,this.pos,h,k,0,!1);const $e=Math.hypot(this.vel.x,this.vel.z),Ke=this.movementMode==="ground"&&this.isGrounded&&this.slideTimer<=0&&$e>5?Math.abs(Math.sin(this.walkCycle))*(this.isSprinting?.24:.13):0,Pe=this.slideTimer>0?-.58:0,ct=(this.slideTimer>0?-.72:0)-this.landingDip*.42+Ke*.52;this.fpCameraOffsetY=G.lerp(this.fpCameraOffsetY,ct,1-Math.exp(-16*e)),this.group.position.copy(this.pos),this.group.position.y+=Ke+Pe;const Ce=this.squashTimer*.45;if(this.slideTimer>0?this.group.scale.set(1.08,.72,1.15):Ce>.01?this.group.scale.set(1+Ce*.35,1-Ce*.3,1+Ce*.35):this.group.scale.set(1,1,1),this.launchTimer>0){this.group.rotation.x+=this.tumbleSpin.x*e,this.group.rotation.y+=this.tumbleSpin.y*e,this.group.rotation.z+=this.tumbleSpin.z*e;const L=O!==null&&this.pos.y-O.y<=this.radius+1.1,Y=Math.exp(-(L?2.6:.52)*e);this.ragdollAngVel.multiplyScalar(Y);const ie=this.ragdollAngVel.length();ie>.01&&(this.ragdollAxisTmp.copy(this.ragdollAngVel).divideScalar(ie),this.ragdollDeltaQuat.setFromAxisAngle(this.ragdollAxisTmp,ie*e),this.ragdollQuat.multiply(this.ragdollDeltaQuat).normalize()),this.ragdollBlend=Math.min(1,this.ragdollBlend+e*12)}else{const L=this.vel.dot(u),Y=this.vel.dot(h);let ie=G.clamp(-L*.013,-.52,.52),J=G.clamp(-Y*.0085,-.38,.38);this.movementMode==="ground"&&(this.slideTimer>0?(J=.68,ie=G.clamp(-L*.018,-.35,.35)):this.isGrounded&&(J=G.clamp(-Y*(this.isSprinting?.009:.0055),-.34,.16),ie+=Math.sin(this.walkCycle)*(this.isSprinting?.075:.038))),this.group.rotation.order="YXZ",this.group.rotation.y=this.yaw;const Se=1-Math.exp(-12.5*e);this.group.rotation.z=G.lerp(this.group.rotation.z,ie,Se),this.group.rotation.x=G.lerp(this.group.rotation.x,J,Se),this.ragdollBlend>.001&&(this.ragdollBlend*=Math.exp(-10.5*e),this.ragdollBlend<.005&&(this.ragdollBlend=0))}this.bodyMat.emissive.setHex(this.hurtInvuln>0?16777215:3868672),this.energyPulseTime+=e,this.energyStripFlash=Math.max(0,this.energyStripFlash-e*5.2);const P=r.infiniteMana?1:G.clamp(this.mana/this.maxMana,0,1),T=Math.max(.03,P),z=1-Math.exp(-16*e);if(this.energyBarMesh.scale.y=G.lerp(this.energyBarMesh.scale.y,T,z),this.energyBarMesh.scale.x=1+this.energyStripFlash*.28+(this.isChargingBeam?this.beamCharge*.22:0),this.perfectDodgeTimer>0){const L=.5+.5*Math.sin(this.energyPulseTime*22);this.energyBarMat.color.setRGB(.62+.38*L,.96,.72+.28*(1-L))}else if(this.isChargingBeam){const L=.5+.5*Math.sin(this.energyPulseTime*28);this.energyBarMat.color.setRGB(.68+.32*L,.96,1)}else if(this.energyStripFlash>.05)this.energyBarMat.color.setRGB(.76+.24*(1-this.energyStripFlash),.96,1);else if(!r.infiniteMana&&P<.25){const L=.5+.5*Math.sin(this.energyPulseTime*18);this.energyBarMat.color.setRGB(1,.52+.48*L,.38+.62*L)}else this.energyBarMat.color.setHex(16777215);if(this.ribbon.addPoint(this.pos),this.ribbon.update(e,n.position),this.castSigil.update(e),this.grimoireSwapTimer>0){this.grimoireSwapTimer=Math.max(0,this.grimoireSwapTimer-e);const L=1-this.grimoireSwapTimer/this.grimoireSwapDur,Y=Math.sin(L*Math.PI)*.94;this.grimoireSwapSigil.mesh.visible=Y>.02,this.grimoireSwapSigil.setOpacity(Y),this.grimoireSwapSigil.setCharge(.55+(1-L)*.45),this.fpVisualActive?(this.grimoireSwapSigil.mesh.position.copy($).addScaledVector(h,2.35+L*1.45).addScaledVector(V,-.18),this.grimoireSwapSigil.mesh.lookAt(W),this.grimoireSwapSigil.mesh.scale.setScalar(.32+L*.72)):(this.grimoireSwapSigil.mesh.position.copy(this.pos),this.grimoireSwapSigil.mesh.rotation.set(Math.PI/2,0,L*4.5),this.grimoireSwapSigil.mesh.scale.setScalar(.55+L*1.35)),this.grimoireSwapSigil.update(e*(this.grimoireSwapDeck==="B"?-3.4:3.4))}else this.grimoireSwapSigil.mesh.visible&&(this.grimoireSwapSigil.mesh.visible=!1);const ee=this.grimoire.getActiveDeckId()==="B"?"violet":"cyan";if(this.fpVisualActive){this.castSigil.setOpacity(0),this.castSigil.mesh.visible=!1;const L=this.isChargingBeam?this.beamCharge:this.isChargingDismantle?this.dismantleCharge:0,Y=this.isChargingBeam||this.isChargingDismantle,ie=Math.sin(this.energyPulseTime*3.2)*.032,J=Math.cos(this.energyPulseTime*2.1)*.022,Se=G.clamp(this.vel.length()/120,0,1),j=this.isChargingDismantle?G.lerp(.96,1.38,L)+this.fpSwayX+J:G.lerp(.96,.04,L)+this.fpSwayX+J,le=G.lerp(-.56,-.24,L)+this.fpSwayY+ie,be=G.lerp(2.28,2.55,L)-this.fpRightRecoil*.28-Se*.14,ue=$.clone().addScaledVector(h,be).addScaledVector(u,j).addScaledVector(V,le),re=this.isChargingDismantle?"crimson":this.perfectDodgeTimer>0?"gold":ee;this.fpRightFocusSigil.mesh.visible=this.launchTimer<=.1,this.fpRightFocusSigil.mesh.position.copy(ue),this.fpRightFocusSigil.mesh.lookAt(W),this.fpRightFocusSigil.setPalette(re),this.fpRightFocusSigil.setOpacity(Y?.95:.42+this.fpRightRecoil*.54+(this.perfectDodgeTimer>0?.22:0)),this.fpRightFocusSigil.setCharge(Y?L:.22+this.fpRightRecoil*.65+(this.perfectDodgeTimer>0?.35:0)),this.fpRightFocusSigil.mesh.scale.setScalar(Y?.92+L*(this.perfectDodgeTimer>0?1.25:.95):.76+this.fpRightRecoil*.28),this.fpRightFocusSigil.update(e*(1.2+L*2.2+this.fpRightRecoil*1.8));const Le=this.isChargingDismantle?G.lerp(-1.04,-1.38,L)+this.fpSwayX*.85-J:G.lerp(-1.04,-.04,L)+this.fpSwayX*.85-J,Re=G.lerp(-.66,-.24,L)+this.fpSwayY*.85-ie*.8,je=G.lerp(2.18,2.88,L)-Se*.12,B=$.clone().addScaledVector(h,je).addScaledVector(u,Le).addScaledVector(V,Re),de=this.launchTimer<=.1&&(Y||this.perfectDodgeTimer>0||this.salvoShotsLeft>0);this.fpLeftFocusSigil.mesh.visible=de,de&&(this.fpLeftFocusSigil.mesh.position.copy(B),this.fpLeftFocusSigil.mesh.lookAt(W),this.fpLeftFocusSigil.setPalette(re),this.fpLeftFocusSigil.setOpacity(Y?.84:.48),this.fpLeftFocusSigil.setCharge(Y?L*.9:.35),this.fpLeftFocusSigil.mesh.scale.setScalar(Y?.72+L*.88:.68),this.fpLeftFocusSigil.update(-e*(1.1+L*2)))}else{this.castSigil.mesh.visible=!0;const L=this.pos.clone().addScaledVector(h,2.5).addScaledVector(u,this.isChargingBeam||this.isChargingDismantle?0:.9);if(this.castSigil.mesh.position.copy(L),this.castSigil.mesh.lookAt(W),!this.isChargingBeam&&!this.isChargingDismantle&&this.boltFireTimer<=0){const Y=this.castSigil.getOpacity();this.castSigil.setOpacity(Math.max(0,Y-e*4.5))}}const ne=this.vel.length();ne>44&&Math.random()<Math.min(.85,(ne-38)*.015)&&this.sonicBooms.spawnWindStreak(this.pos,this.vel),this.audio.updateWind(ne)}computeAimPoint(e,t,i){const n=new x(0,0,-1).applyQuaternion(e.quaternion).normalize(),s=t.clone().sub(e.position),o=s.length();if(o>3&&o<380&&n.dot(s.clone().divideScalar(o))>(i?.955:.99))return t.clone();const r=this.world.raycast(e.position,n,380);return r?r.point:e.position.clone().addScaledVector(n,240)}processAutoDefenseAndDamage(e,t){const i=t.autoDefense&&this.launchTimer<=0&&(this.mana>=3||t.infiniteMana);for(let n=this.projectiles.bolts.length-1;n>=0;n--){const s=this.projectiles.bolts[n];if(!s.active||s.team!=="boss"||s.dispersed)continue;const o=s.pos.clone().addScaledVector(s.vel,e);if(!s.piercesDefense){i&&this.hexShields.planDefenseForThreat(this.pos,s.id,s.pos,s.vel,"player",7792383);const u=s.style==="curved_arc"?"heavy":"bolt",d=this.hexShields.interceptBolt(s.pos,o,s.radius,"player",u);if(d){this.projectiles.absorbBoltOnShield(s,d.point,d.normal),this.audio.playHexDeflect(!1),this.autoDeflectCount++,this.energyStripFlash=1,t.infiniteMana||(this.mana=Math.max(0,this.mana-1.8)),this.hooks.onCameraShake(.08);continue}}const r=o.clone().sub(s.pos),l=r.lengthSq();let c=s.pos;if(l>1e-6){const u=G.clamp(this.pos.clone().sub(s.pos).dot(r)/l,0,1);c=s.pos.clone().addScaledVector(r,u)}if(this.pos.distanceTo(c)<this.radius+s.radius+(s.heavyOrb?2.4:.45)){const u=s.vel.clone().normalize();if(s.heavyOrb){const d=u.clone().negate();this.hexShields.spawnCluster(this.pos.clone().addScaledVector(d,3.6),d,{team:"player",scale:4.2,duration:.45,shatter:!0,sparkCount:24}),this.sonicBooms.spawnClashStarburst(this.pos,this.pos.clone().addScaledVector(d,20),9.5),this.audio.playShieldBreak(),this.explosions.spawn(this.pos,13.5,1.05),this.audio.playExplosion(2),this.hooks.onImpactFrame("halftone",.17,this.pos),this.hooks.onHitstop(.145);const f=u.clone().multiplyScalar(s.knockbackForce);f.y=Math.min(f.y,-38),this.launchPlayer(s.damage,f,1.55,!0,t,!0)}else{this.explosions.spawn(c,3.6,.48),this.audio.playExplosion(.95),this.hooks.onImpactFrame("silhouette",.125,c),this.hooks.onHitstop(.105);const d=u.clone().multiplyScalar(Math.max(125,s.knockbackForce));d.y+=10,this.launchPlayer(s.damage,d,.95,!1,t,!0)}this.projectiles.removeBoltAt(n)}}for(const n of this.projectiles.beams){if(!n.active||n.team!=="boss"||n.inClash)continue;i&&this.hexShields.planDefenseForBeam(this.pos,n.origin,n.dir,n.fullLength,n.radius,n.massive,"player",7792895);const s=this.hexShields.interceptBeam(n.origin,n.dir,n.fullLength,"player");if(s){this.projectiles.truncateBeamAtShield(n,s.distance,s.point),t.infiniteMana||(this.mana=Math.max(0,this.mana-(n.massive?44:24)*e)),this.beamShieldTick<=0&&(this.hexShields.pulseBarrierHit(s.barrierIndex,s.point,s.normal,"beam"),this.audio.playHexDeflect(!1),this.autoDeflectCount++,this.energyStripFlash=1,this.hooks.onCameraShake(n.massive?.38:.2),this.beamShieldTick=.13),this.vel.addScaledVector(n.dir,(n.massive?26:14)*e);const u=!t.infiniteMana&&this.mana<=1,d=n.massive&&n.shieldBlockAge>.28&&!(t.infiniteMana&&t.godMode);if(u||d)this.hexShields.shatterBarrierAt(s.barrierIndex),this.audio.playShieldBreak(),n.blockedByShield=!1,n.length=n.fullLength;else continue}const o=this.pos.clone().sub(n.origin),r=G.clamp(o.dot(n.dir),0,n.length),c=n.origin.clone().addScaledVector(n.dir,r).distanceTo(this.pos),h=n.radius*1.15+this.radius;if(c<h){n.hasTriggeredImpact||(n.hasTriggeredImpact=!0,this.audio.playShieldBreak(),this.hexShields.spawnCluster(this.pos.clone().addScaledVector(n.dir,-4.4),n.dir.clone().negate(),{team:"player",scale:4.8,duration:.45,shatter:!0,sparkCount:22}),this.explosions.spawn(this.pos,n.massive?12.5:8.5,.95,"energy_clash"),this.audio.playExplosion(1.9),this.hooks.onImpactFrame("halftone",.175,this.pos),this.hooks.onHitstop(.15));const u=n.dir.clone().multiplyScalar(n.knockbackForce);u.y=Math.min(u.y+2,-16),this.launchPlayer(n.damagePerSecond*.42,u,n.massive?1.55:1.15,!0,t,!0)}}}launchPlayer(e,t,i,n,s,o=!1){if(this.hurtInvuln>0)return;s.godMode||(this.hp=Math.max(0,this.hp-e)),this.hurtInvuln=n?.65:.35,this.launchTimer=Math.max(this.launchTimer,i),this.launchElapsed=0,this.launchHeavy=n,this.launchOriginPos.copy(this.pos),this.slamCooldown=0,this.wasWallSlammed=!1,this.isChargingBeam=!1,this.beamCharge=0,o?(this.vel.set(0,0,0),this.pendingLaunchVel=t.clone()):(this.vel.copy(t),this.pendingLaunchVel=null),this.tumbleSpin.set((Math.random()-.5)*16+8,(Math.random()-.5)*14,(Math.random()-.5)*16+7),this.ragdollBlend<.25&&this.ragdollQuat.setFromEuler(new Et(this.pitch,this.yaw,0,"YXZ"));const r=t.clone().normalize(),l=this.getCameraForward(),c=this.getCameraRight(),h=-r.dot(l),u=r.dot(c),d=n?6.8:4.6,f=(Math.abs(h)>.25?Math.sign(h):1)*d*(.72+Math.random()*.38),g=(Math.abs(u)>.2?-Math.sign(u):Math.random()<.5?1:-1)*d*(.62+Math.random()*.42),v=(Math.random()-.5)*d*.55;this.ragdollAngVel.set(f,v,g),this.ragdollBlend=1,this.hooks.onCameraShake(n?1.75:.85),this.hooks.onChroma(n?1.65:.85),this.hooks.onFlash(n?.36:.16)}checkPerfectDodgeThreat(){for(const e of this.projectiles.bolts){if(!e.active||e.team!=="boss"||e.dispersed)continue;const t=e.heavyOrb?20:12;if(e.pos.distanceTo(this.pos)<=t)return!0}for(const e of this.projectiles.beams){if(!e.active||e.team!=="boss"||e.inClash)continue;const t=this.pos.clone().sub(e.origin),i=G.clamp(t.dot(e.dir),0,e.length);if(e.origin.clone().addScaledVector(e.dir,i).distanceTo(this.pos)<=e.radius+8)return!0}return!1}onBeamClashOutcome(e,t,i,n){const s=this.pos.clone().sub(i);if(s.lengthSq()<.01&&s.set(0,0,1),s.normalize(),e==="player_win")this.mana=Math.min(this.maxMana,this.mana+25),this.energyStripFlash=1,this.vel.copy(s).multiplyScalar(28),this.hurtInvuln=Math.max(this.hurtInvuln,.5);else if(e==="boss_win"){const o=s.clone().negate();this.hexShields.spawnCluster(this.pos.clone().addScaledVector(o,3.6),o,{team:"player",scale:4.8,duration:.45,shatter:!0,sparkCount:24}),this.audio.playShieldBreak(),this.explosions.spawn(this.pos,13,1.05,"energy_clash"),this.hooks.onImpactFrame("halftone",.175,this.pos),this.hooks.onHitstop(.145);const r=s.multiplyScalar(175);r.y=Math.min(r.y,-18),this.launchPlayer(24,r,1.45,!0,n,!0)}else this.explosions.spawn(t,10.5,.92,"energy_clash"),this.vel.copy(s).multiplyScalar(58).add(new x(0,10,0)),this.hooks.onCameraShake(1.1),this.hooks.onFlash(.28)}}class iv{pos=new x(0,34,-52);vel=new x;radius=3.2;hp=2400;maxHp=2400;phase=1;stateLabel="ARCANE SOVEREIGN";isTelegraphingBigAttack=!1;targetPos=new x(0,34,-52);smoothTarget=new x(0,34,-52);repositionTimer=3.2;elapsedTime=0;attackMode="idle";attackTimer=.85;subTimer=0;shotsRemaining=0;lastAttack="idle";queuedSignatureAttack=null;beamAimPoint=new x;beamIsCyan=!1;hurtFlash=0;shieldCooldown=0;beamDamageTick=0;cageNodes=[];cagePhase="inactive";cageTimer=0;cageTelegraphDur=.85;cageFadeDur=.52;cageCenter=new x;cageBaseAngle=0;skySigilMain;skySigilInner;skySigilCore;skySlots=[];skyPhase="inactive";skyTimer=0;skyDropTimer=0;skyDropsRemaining=0;skyAscendDur=.88;skyFadeDur=.85;skySigilCenter=new x;skySlantDir=new fe(1,0);launchTimer=0;staggerMeter=0;hasSlammedThisLaunch=!1;tumbleSpin=new x;pendingLaunchVel=null;lookMatrix=new Xe;targetQuat=new wt;upVec=new x(0,1,0);group;bodyMesh;bodyMat;phase2CrackMesh;phase2CrackMat;phase2Halo;phase2HaloMat;phase3Halo;phase3HaloMat;phase3Wings;mainSigil;outerSigil;trail;telegraphLine;telegraphMat;funnels=[];world;destruction;audio;hexShields;explosions;projectiles;hooks;vantagePoints=[new x(0,36,-54),new x(-54,34,-34),new x(56,42,-48),new x(0,50,-86),new x(-68,32,14),new x(70,36,12),new x(0,40,-18)];constructor(e,t,i,n,s,o,r,l){this.world=t,this.destruction=i,this.audio=n,this.hexShields=s,this.explosions=o,this.projectiles=r,this.hooks=l,this.group=new gt;const c=new Tt(4.4,4.4,4.4);this.bodyMat=new ai({color:1973542,emissive:2757640,roughness:.42,metalness:.32}),this.bodyMesh=new ae(c,this.bodyMat),this.bodyMesh.castShadow=!0,this.group.add(this.bodyMesh);const h=new Td(new Tt(4.52,4.52,4.52));this.phase2CrackMat=new ji({color:16752690,transparent:!0,opacity:.92,blending:Oe}),this.phase2CrackMesh=new ld(h,this.phase2CrackMat),this.phase2CrackMesh.visible=!1,this.bodyMesh.add(this.phase2CrackMesh),this.phase2HaloMat=new Ze({color:16755256,transparent:!0,opacity:.78,blending:Oe,depthWrite:!1}),this.phase2Halo=new ae(new tn(4.95,.13,8,40),this.phase2HaloMat),this.phase2Halo.rotation.x=Math.PI*.38,this.phase2Halo.visible=!1,this.group.add(this.phase2Halo),this.phase3HaloMat=new Ze({color:16723044,transparent:!0,opacity:.86,blending:Oe,depthWrite:!1}),this.phase3Halo=new ae(new tn(6.45,.16,8,48),this.phase3HaloMat),this.phase3Halo.rotation.x=-Math.PI*.28,this.phase3Halo.visible=!1,this.group.add(this.phase3Halo),this.phase3Wings=new gt;const u=new Wn(1,0),d=new Ze({color:16726904,transparent:!0,opacity:.85,blending:Oe,depthWrite:!1}),f=[[-4.6,2.2,-1.6,.55],[4.6,2.2,-1.6,-.55],[-4.2,-2,-1.8,1.05],[4.2,-2,-1.8,-1.05]];for(const[y,M,S,E]of f){const w=new ae(u,d);w.position.set(y,M,S),w.scale.set(.55,3.6,.28),w.rotation.z=E,this.phase3Wings.add(w)}this.phase3Wings.visible=!1,this.group.add(this.phase3Wings),this.group.position.copy(this.pos),e.add(this.group),this.mainSigil=new Ht("gold",5.8),e.add(this.mainSigil.mesh),this.outerSigil=new Ht("crimson",9.6),this.outerSigil.setOpacity(.32),e.add(this.outerSigil.mesh),this.trail=new Ir(e,{maxPoints:34,width:.62,maxAge:.65,color:16751421,minSpacing:.85});const g=new ht().setFromPoints([new x,new x(0,0,-1)]);this.telegraphMat=new ji({color:16755251,transparent:!0,opacity:.85}),this.telegraphLine=new Rn(g,this.telegraphMat),this.telegraphLine.visible=!1,e.add(this.telegraphLine);const v=new Wn(1,0);for(let y=0;y<6;y++){const M=y%2===0?"blue_beam":"pink_orb",S=M==="pink_orb",E=new ai({color:S?16743400:5691647,emissive:S?14235903:1476863,emissiveIntensity:1.85,roughness:.18}),w=new ae(v,E);e.add(w);const C=new Ht(S?"violet":"cyan",S?2.8:3.5);C.setOpacity(1),C.setCharge(.65),e.add(C.mesh);const R=new ht().setFromPoints([new x,new x]),b=new ji({color:S?16731816:16739115,transparent:!0,opacity:.72}),_=new Rn(R,b);e.add(_),this.funnels.push({mesh:w,sigil:C,tether:_,kind:M,angle:y/6*Math.PI*2,orbitRadius:11+y%3*3.8,heightOffset:(y%2===0?1:-1)*(3.2+y%3*1.1),fireTimer:.9+y*.42,beamCooldown:2.2+y*.7,active:y<4})}for(let y=0;y<6;y++){const M=new Ht("crimson",3.4);M.setOpacity(0),M.mesh.visible=!1,e.add(M.mesh);const S=new ht().setFromPoints([new x,new x(0,0,-1)]),E=new ji({color:16734754,transparent:!0,opacity:.9}),w=new Rn(S,E);w.visible=!1,e.add(w),this.cageNodes.push({sigil:M,line:w,lineMat:E,origin:new x,dir:new x(0,0,-1)})}this.skySigilMain=new Ht("crimson",34),this.skySigilMain.mesh.rotation.x=Math.PI/2,this.skySigilMain.setOpacity(0),this.skySigilMain.mesh.visible=!1,e.add(this.skySigilMain.mesh),this.skySigilInner=new Ht("violet",22),this.skySigilInner.mesh.rotation.x=Math.PI/2,this.skySigilInner.setOpacity(0),this.skySigilInner.mesh.visible=!1,e.add(this.skySigilInner.mesh),this.skySigilCore=new Ht("gold",12.5),this.skySigilCore.mesh.rotation.x=Math.PI/2,this.skySigilCore.setOpacity(0),this.skySigilCore.mesh.visible=!1,e.add(this.skySigilCore.mesh);const m=new Xn(2.8,4.6,30);m.rotateX(-Math.PI/2);const p=new Xn(2.2,3.2,28);for(let y=0;y<7;y++){const M=new Ht("gold",4.6);M.setOpacity(0),M.mesh.visible=!1,e.add(M.mesh);const S=new Ze({color:16762954,transparent:!0,opacity:0,side:Ve,blending:Oe,depthWrite:!1}),E=new ae(p,S);E.visible=!1,E.renderOrder=9,e.add(E);const w=new Ze({color:16729626,transparent:!0,opacity:0,side:Ve,blending:Oe,depthWrite:!1}),C=new ae(m,w);C.visible=!1,C.renderOrder=8,e.add(C);const R=new ht().setFromPoints([new x,new x(0,50,0)]),b=new ji({color:16755256,transparent:!0,opacity:0}),_=new Rn(R,b);_.visible=!1,e.add(_),this.skySlots.push({portalSigil:M,airRing:E,airRingMat:S,groundRing:C,groundRingMat:w,beam:_,beamMat:b,spawnPos:new x,interceptPt:new x,impactPt:new x,dir:new x(0,-1,0),age:0,telegraphDur:.34,totalDur:1.05,fired:!1,isGrand:!1,active:!1})}}reset(){this.pos.set(0,36,-54),this.vel.set(0,0,0),this.targetPos.copy(this.pos),this.smoothTarget.copy(this.pos),this.elapsedTime=0,this.hp=this.maxHp,this.phase=1,this.stateLabel="ARCANE SOVEREIGN",this.attackMode="idle",this.lastAttack="idle",this.queuedSignatureAttack=null,this.attackTimer=.75,this.subTimer=0,this.shotsRemaining=0,this.clearSpecialVfx(),this.repositionTimer=3.2,this.isTelegraphingBigAttack=!1,this.hurtFlash=0,this.shieldCooldown=0,this.launchTimer=0,this.staggerMeter=0,this.hasSlammedThisLaunch=!1,this.pendingLaunchVel=null,this.telegraphLine.visible=!1,this.outerSigil.setOpacity(.28),this.outerSigil.setCharge(.35),this.mainSigil.setPalette("gold"),this.mainSigil.setCharge(.25),this.mainSigil.mesh.scale.setScalar(1),this.phase2CrackMesh.visible=!1,this.phase2CrackMat.color.setHex(16752690),this.phase2Halo.visible=!1,this.phase2HaloMat.color.setHex(16755256),this.phase3Halo.visible=!1,this.phase3Wings.visible=!1,this.trail.clear(),this.group.visible=!0,this.mainSigil.setOpacity(1),this.mainSigil.mesh.visible=!0;for(let e=0;e<this.funnels.length;e++){const t=this.funnels[e],i=e<4;t.active=i,t.angle=e/4*Math.PI*2,t.fireTimer=.85+e*.45,t.beamCooldown=1.9+e*.75;const n=new x(this.pos.x+Math.cos(t.angle)*t.orbitRadius,this.pos.y+t.heightOffset,this.pos.z+Math.sin(t.angle)*t.orbitRadius);t.mesh.position.copy(n),t.sigil.mesh.position.copy(n),t.mesh.visible=i,t.sigil.mesh.visible=i,t.tether.visible=i}this.syncIdleVisuals(.016,new x(0,6.5,48))}syncIdleVisuals(e,t){if(this.hp<=0)return;this.elapsedTime+=e,this.group.position.copy(this.pos),this.group.lookAt(t),this.bodyMesh.rotation.z+=e*.45;const i=t.clone().sub(this.pos).normalize();this.mainSigil.update(e),this.mainSigil.mesh.position.copy(this.pos).addScaledVector(i,3.3),this.mainSigil.mesh.lookAt(t),this.outerSigil.update(e),this.outerSigil.mesh.position.copy(this.pos).addScaledVector(i,2.2),this.outerSigil.mesh.lookAt(t);for(const n of this.funnels){if(!n.active)continue;n.angle+=e*.85;const s=new x(this.pos.x+Math.cos(n.angle)*n.orbitRadius,this.pos.y+n.heightOffset+Math.sin(n.angle*2)*1.8,this.pos.z+Math.sin(n.angle)*n.orbitRadius);n.mesh.position.lerp(s,1-Math.exp(-7*e)),n.sigil.update(e),n.sigil.mesh.position.copy(n.mesh.position),n.sigil.mesh.lookAt(t);const o=n.tether.geometry.attributes.position;o.setXYZ(0,this.pos.x,this.pos.y,this.pos.z),o.setXYZ(1,n.mesh.position.x,n.mesh.position.y,n.mesh.position.z),o.needsUpdate=!0}}isDefeated(){return this.hp<=0}releaseQueuedLaunch(){this.pendingLaunchVel&&(this.vel.copy(this.pendingLaunchVel),this.pendingLaunchVel=null)}update(e,t,i,n,s){if(this.hp<=0){this.group.visible=!1,this.mainSigil.setOpacity(0),this.outerSigil.setOpacity(0),this.telegraphLine.visible=!1,this.clearSpecialVfx();for(const l of this.funnels)l.mesh.visible=!1,l.sigil.mesh.visible=!1,l.tether.visible=!1;return}if(this.elapsedTime+=e,this.hurtFlash=Math.max(0,this.hurtFlash-e),this.shieldCooldown=Math.max(0,this.shieldCooldown-e),this.beamDamageTick=Math.max(0,this.beamDamageTick-e),this.staggerMeter=Math.max(0,this.staggerMeter-8*e),this.processIncomingHits(e,i),this.hp<=0)return;this.updateSpecialVfx(e);const o=this.hp/this.maxHp;if(this.phase===1&&o<=.65?this.enterPhase(2):this.phase===2&&o<=.32&&this.enterPhase(3),this.projectiles.isBeamClashActive())this.vel.multiplyScalar(Math.exp(-8.5*e)),this.telegraphLine.visible=!1,this.isTelegraphingBigAttack=!1,this.stateLabel="BEAM CLASH!";else if(this.launchTimer>0){this.launchTimer=Math.max(0,this.launchTimer-e),this.stateLabel="STAGGERED / LAUNCHED!",this.telegraphLine.visible=!1,this.isTelegraphingBigAttack=!1,this.vel.y-=32*e,this.vel.multiplyScalar(Math.exp(-.34*e));const l=this.vel.clone();this.pos.addScaledVector(this.vel,e);const c=new x;if(this.world.resolveSphereCollision(this.pos,this.vel,this.radius,c)){const d=-l.dot(c);if(d>18&&!this.hasSlammedThisLaunch){this.hasSlammedThisLaunch=!0;const f=this.pos.clone().addScaledVector(c,-this.radius*.7),g=G.clamp(d*.14,6.5,11.5),v=this.world.damageBreakableNear(f,5.5,130);for(const m of v)this.destruction.shatterPillar(m.center,m.size),this.explosions.spawn(m.center,9.2,.8);this.destruction.spawnCrater(f,c,g),this.explosions.spawn(f,9.5,.85),this.audio.playExplosion(1.65),this.hooks.onCameraShake(1.65),this.hooks.onImpactFrame("halftone",.11,f),this.hooks.onHitstop(.07),this.vel.copy(l.reflect(c).multiplyScalar(.36))}}const u=this.world.sampleGroundSurfaceHeight(this.pos,8.5);u!==null&&this.vel.length()>16&&this.destruction.spawnSkimDebris(this.pos,this.vel,1.75,u.y),this.bodyMesh.rotation.x+=this.tumbleSpin.x*e,this.bodyMesh.rotation.y+=this.tumbleSpin.y*e,this.bodyMesh.rotation.z+=this.tumbleSpin.z*e}else if(s.bossActive){if(this.repositionTimer-=e,this.repositionTimer<=0&&this.attackMode!=="beam_charge"&&this.attackMode!=="heavy_orb_charge"&&this.attackMode!=="skyfall_meteor_rain"){const y=this.vantagePoints[Math.floor(Math.random()*this.vantagePoints.length)];this.targetPos.copy(y),this.phase===3&&(this.targetPos.y+=7),this.repositionTimer=this.phase===3?3.5:4.8}const l=Math.cos(this.elapsedTime*.85)*3.6,c=Math.sin(this.elapsedTime*1.45)*2.2,h=new x(this.targetPos.x+l,this.targetPos.y+c,this.targetPos.z),u=this.phase===1?.9:this.phase===2?1.16:1.36,d=this.phase===1?.94:this.phase===2?1.14:1.32;this.smoothTarget.lerp(h,1-Math.exp(-2.8*d*e));const f=(s.bossDifficulty==="hyper"?1.42:s.bossDifficulty==="zen"?.68:1)*u,g=(s.bossDifficulty==="hyper"?1.24:s.bossDifficulty==="zen"?.82:1)*d,v=this.smoothTarget.clone().sub(this.pos).multiplyScalar(2.35*g),m=(this.phase===3?44:this.phase===2?38:32)*g;v.length()>m&&v.setLength(m);const p=1-Math.exp(-5.5*e);this.vel.lerp(v,p),this.pos.addScaledVector(this.vel,e),this.world.resolveSphereCollision(this.pos,this.vel,this.radius),this.updateAttacks(e*f,i,n),this.updateFunnels(e*f,i,n)}else this.telegraphLine.visible=!1,this.isTelegraphingBigAttack=!1,this.stateLabel="STANDBY (SANDBOX)";if(this.group.position.copy(this.pos),this.launchTimer<=0){this.lookMatrix.lookAt(i,this.pos,this.upVec),this.targetQuat.setFromRotationMatrix(this.lookMatrix),this.group.quaternion.slerp(this.targetQuat,1-Math.exp(-8.5*e));const l=1-Math.exp(-7.5*e);this.bodyMesh.rotation.x=G.lerp(this.bodyMesh.rotation.x,0,l),this.bodyMesh.rotation.y=G.lerp(this.bodyMesh.rotation.y,0,l),this.bodyMesh.rotation.z+=e*(.45+this.phase*.28)}if(this.bodyMat.emissive.setHex(this.hurtFlash>0?16759671:this.phase===3?6035464:this.phase===2?4332809:2757640),this.phase2Halo.visible){this.phase2Halo.rotation.z-=e*(this.phase===3?2.4:1.35),this.phase2Halo.rotation.y+=e*.7;const l=1+Math.sin(this.elapsedTime*6.5)*.04;this.phase2Halo.scale.setScalar(l)}if(this.phase3Halo.visible){this.phase3Halo.rotation.z+=e*2.1,this.phase3Halo.rotation.x=-Math.PI*.28+Math.sin(this.elapsedTime*2.4)*.22;const l=1+Math.sin(this.elapsedTime*9)*.06;this.phase3Halo.scale.setScalar(l)}if(this.phase3Wings.visible){const l=1+Math.sin(this.elapsedTime*7.5)*.09;this.phase3Wings.scale.set(l,1+Math.cos(this.elapsedTime*5.2)*.06,1),this.phase3Wings.rotation.z=Math.sin(this.elapsedTime*3.1)*.14}const r=i.clone().sub(this.pos).normalize();this.mainSigil.update(e),this.mainSigil.mesh.position.copy(this.pos).addScaledVector(r,3.3),this.mainSigil.mesh.lookAt(i),this.outerSigil.update(e),this.outerSigil.mesh.position.copy(this.pos).addScaledVector(r,2.2),this.outerSigil.mesh.lookAt(i),this.trail.addPoint(this.pos),this.trail.update(e,t)}enterPhase(e){if(this.phase=e,this.attackMode="idle",this.attackTimer=.75,this.telegraphLine.visible=!1,this.isTelegraphingBigAttack=!1,this.explosions.spawn(this.pos,e===3?11.5:8,.9,"energy_clash"),this.audio.playExplosion(1.45),this.hooks.onImpactFrame("halftone",.11,this.pos),this.hooks.onHitstop(.085),this.hooks.onCameraShake(1.45),this.hooks.onFlash(.42),e===2){this.stateLabel="SIX-CIRCLE FUNNEL STORM",this.hooks.onEpicNotice("PHASE II · FUNNEL STORM","gold"),this.phase2CrackMesh.visible=!0,this.phase2CrackMat.color.setHex(16753720),this.phase2Halo.visible=!0,this.phase2HaloMat.color.setHex(16755256),this.queuedSignatureAttack="cross_laser_cage";for(let t=0;t<this.funnels.length;t++){const i=this.funnels[t];i.active=!0,i.angle=t/this.funnels.length*Math.PI*2,i.mesh.visible=!0,i.sigil.mesh.visible=!0,i.tether.visible=!0}this.outerSigil.setOpacity(.58)}else this.stateLabel="CATACLYSM OVERDRIVE",this.hooks.onEpicNotice("PHASE III · CATACLYSM OVERDRIVE","crimson"),this.phase2CrackMesh.visible=!0,this.phase2CrackMat.color.setHex(16723048),this.phase2Halo.visible=!0,this.phase2HaloMat.color.setHex(16732728),this.phase3Halo.visible=!0,this.phase3Wings.visible=!0,this.queuedSignatureAttack="skyfall_meteor_rain",this.mainSigil.setPalette("crimson"),this.outerSigil.setOpacity(.92),this.outerSigil.setCharge(.9)}updateAttacks(e,t,i){const n=t.clone().sub(this.pos),s=Math.max(1,n.length());if(this.attackMode==="idle"){this.isTelegraphingBigAttack=!1,this.telegraphLine.visible=!1,this.mainSigil.setCharge(.25);const o=1-Math.exp(-7*e);if(this.mainSigil.mesh.scale.lerp(new x(1,1,1),o),this.attackTimer-=e,this.attackTimer<=0){let r;if(this.queuedSignatureAttack)r=this.queuedSignatureAttack,this.queuedSignatureAttack=null;else{const l=["barrage","curved_homing_volley","funnel_beam_salvo","beam_charge","heavy_orb_charge"];this.phase>=2&&l.push("cross_laser_cage","cross_laser_cage"),this.phase===3&&l.push("skyfall_meteor_rain","skyfall_meteor_rain");const c=l.filter(h=>h!==this.lastAttack);r=c[Math.floor(Math.random()*c.length)]}this.lastAttack=r,r==="barrage"?this.startBarrage(this.phase===1?14:this.phase===2?18:22):r==="curved_homing_volley"?this.startCurvedHomingVolley(this.phase===1?8:this.phase===2?11:14):r==="funnel_beam_salvo"?this.startFunnelBeamSalvo(this.phase===1?4:this.phase===2?6:8):r==="beam_charge"?this.startBeamCharge(this.phase===3):r==="cross_laser_cage"?this.startCrossLaserCage(t):r==="skyfall_meteor_rain"?this.startSkyfallMeteorRain(t):this.startHeavyOrbCharge()}return}if(this.attackMode==="cross_laser_cage"){this.isTelegraphingBigAttack=!0,this.mainSigil.setCharge(.88),this.cageTimer-=e;const o=G.clamp(1-this.cageTimer/this.cageTelegraphDur,0,1);o<.28&&this.cageCenter.lerp(t,1-Math.exp(-5*e));const r=Math.sin(this.elapsedTime*(o>.68?55:24))>-.35;for(let l=0;l<this.cageNodes.length;l++){const c=this.cageNodes[l],h=this.cageBaseAngle+l/6*Math.PI*2,u=l%2===0?5.6:-3.4,d=22.5;c.origin.set(this.cageCenter.x+Math.cos(h)*d,Math.max(4.5,this.cageCenter.y+u),this.cageCenter.z+Math.sin(h)*d);const f=h+(l%2===0?.14:-.14),g=new x(-Math.sin(f)*2.2,l%2===0?-.9:1.1,Math.cos(f)*2.2),v=this.cageCenter.clone().add(g);c.dir.copy(v).sub(c.origin).normalize(),c.sigil.mesh.visible=!0,c.sigil.mesh.position.copy(c.origin),c.sigil.mesh.lookAt(v);const m=.42+G.clamp(o*2.4,0,.58)+o*.28;c.sigil.mesh.scale.setScalar(m),c.sigil.setOpacity(Math.min(1,o*3)*.96),c.sigil.setCharge(.35+o*.65),c.sigil.update(e),c.line.visible=r;const p=c.origin.clone().addScaledVector(c.dir,66),y=c.line.geometry.attributes.position;y.setXYZ(0,c.origin.x,c.origin.y,c.origin.z),y.setXYZ(1,p.x,p.y,p.z),y.needsUpdate=!0,c.lineMat.color.setHex(o>.68?16720404:16755251),c.lineMat.opacity=.45+o*.55}if(this.cageTimer<=0){for(const l of this.cageNodes)l.line.visible=!1,this.projectiles.spawnBeam({team:"boss",origin:l.origin.clone(),direction:l.dir.clone(),maxLength:220,radius:1.55,duration:.62,damagePerSecond:44,knockbackForce:155,massive:!1,colorCore:16777215,colorOuter:16725540});this.hooks.onCameraShake(1.35),this.hooks.onFlash(.24),this.cagePhase="fade",this.cageTimer=this.cageFadeDur,this.isTelegraphingBigAttack=!1,this.attackMode="idle",this.attackTimer=this.phase===3?1.05:1.35}return}if(this.attackMode==="skyfall_meteor_rain"){this.isTelegraphingBigAttack=!0,this.mainSigil.setCharge(.95);const o=G.clamp(t.x,-380,380),r=G.clamp(t.z,-380,380),l=Math.max(76,t.y+46),c=1-Math.exp(-(this.skyPhase==="ascend"?5.2:3.6)*e),h=1-Math.exp(-7.5*e);if(this.skySigilCenter.x=G.lerp(this.skySigilCenter.x,o,c),this.skySigilCenter.z=G.lerp(this.skySigilCenter.z,r,c),this.skySigilCenter.y=Math.max(t.y+36,G.lerp(this.skySigilCenter.y,l,h)),this.targetPos.set(G.clamp(this.skySigilCenter.x-this.skySlantDir.x*26,-380,380),Math.min(265,Math.max(66,t.y+28)),G.clamp(this.skySigilCenter.z-this.skySlantDir.y*26,-380,380)),this.skyPhase==="ascend"){this.skyTimer-=e;const u=G.clamp(1-this.skyTimer/this.skyAscendDur,0,1),d=.14+Math.pow(u,.7)*.86,f=Math.min(1,u*1.9);this.syncSkySigilTransforms(d,f,.45+u*.55,e*1.5),this.skyTimer<=0&&(this.skyPhase="rain",this.skyDropTimer=.04)}else if(this.skyPhase==="rain"){const u=1+Math.sin(this.elapsedTime*11)*.03;if(this.syncSkySigilTransforms(u,1,1,e*2.1),this.skyDropTimer-=e,this.skyDropTimer<=0&&this.skyDropsRemaining>0){const d=this.skyDropsRemaining===1,f=d||this.skyDropsRemaining===7||this.skyDropsRemaining===4;this.scheduleSkyfallMeteor(t,i,f,d),this.skyDropsRemaining--,this.skyDropTimer=this.skyDropsRemaining===1?.52:.34}this.skyDropsRemaining<=0&&(this.skyPhase="fade",this.skyTimer=this.skyFadeDur,this.isTelegraphingBigAttack=!1,this.attackMode="idle",this.attackTimer=1.35)}return}if(this.attackMode==="barrage"){if(this.subTimer-=e,this.mainSigil.setCharge(.58),this.subTimer<=0&&this.shotsRemaining>0){const o=Math.min(.55,s/100),r=t.clone().addScaledVector(i,o*.42),l=new x((Math.random()-.5)*8.5,(Math.random()-.5)*6.5,(Math.random()-.5)*3),c=this.pos.clone().add(l),h=Math.random()<.25,u=h?24:12,d=h?16:8.8,f=new x((Math.random()-.5)*u,(Math.random()-.5)*d,(Math.random()-.5)*4),g=r.add(f).sub(c).normalize();this.projectiles.spawnBolt({team:"boss",style:"fireball",origin:c,direction:g,speed:this.phase===3?132:114,damage:9,knockbackForce:118,radius:.85,homingStrength:.38,explosiveScale:1.9,withTrail:!0}),this.audio.playMagicBolt(!0),this.shotsRemaining--,this.subTimer=this.phase===3?.08:.11}this.shotsRemaining<=0&&(this.attackMode="idle",this.attackTimer=this.phase===3?.85:1.15);return}if(this.attackMode==="curved_homing_volley"){if(this.subTimer-=e,this.mainSigil.setCharge(.75),this.subTimer<=0&&this.shotsRemaining>0){const o=this.shotsRemaining/8*Math.PI*2+this.elapsedTime,r=n.clone().normalize(),l=Math.abs(r.y)>.9?new x(1,0,0):new x(0,1,0),c=new x().crossVectors(r,l).normalize(),h=new x().crossVectors(c,r).normalize(),u=c.clone().multiplyScalar(Math.cos(o)).addScaledVector(h,Math.sin(o)*.85+.25).normalize(),d=r.clone().multiplyScalar(.42).addScaledVector(u,.9).normalize(),f=this.pos.clone().addScaledVector(u,4.8);this.projectiles.spawnBolt({team:"boss",style:"curved_arc",origin:f,direction:d,speed:this.phase===3?102:88,damage:11,knockbackForce:92,radius:.88,homingStrength:3.4,curveAxis:u,curveStrength:24,explosiveScale:2.2,withTrail:!0,colorCore:16775388,colorGlow:16748068}),this.audio.playMagicBolt(!0),this.shotsRemaining--,this.subTimer=this.phase===3?.095:.13}this.shotsRemaining<=0&&(this.attackMode="idle",this.attackTimer=this.phase===3?.9:1.2);return}if(this.attackMode==="funnel_beam_salvo"){if(this.subTimer-=e,this.mainSigil.setCharge(.72),this.subTimer<=0&&this.shotsRemaining>0){const o=this.funnels.filter(l=>l.active),r=o[this.shotsRemaining%o.length];if(r){const l=t.clone().addScaledVector(i,.24),c=new x((Math.random()-.5)*7,(Math.random()-.5)*4.5,(Math.random()-.5)*4),h=l.add(c).sub(r.mesh.position).normalize();r.kind==="blue_beam"?this.projectiles.spawnBeam({team:"boss",origin:r.mesh.position.clone(),direction:h,maxLength:320,radius:1.45,duration:.44,damagePerSecond:32,knockbackForce:135,massive:!1,colorCore:16777215,colorOuter:1878271}):(this.projectiles.spawnBolt({team:"boss",style:"pink_orb",origin:r.mesh.position.clone(),direction:h,speed:96,damage:10,knockbackForce:85,radius:.92,homingStrength:1.5,explosiveScale:2,withTrail:!0,colorCore:16773375,colorGlow:16729800}),this.audio.playMagicBolt(!0))}this.shotsRemaining--,this.subTimer=this.phase===3?.16:.22}this.shotsRemaining<=0&&(this.attackMode="idle",this.attackTimer=this.phase===3?.9:1.2);return}if(this.attackMode==="heavy_orb_charge"||this.attackMode==="beam_charge"){const o=this.attackMode==="heavy_orb_charge",r=this.phase===3||o,l=o?1.15:r?1.25:.98;this.attackTimer-=e;const c=G.clamp(1-this.attackTimer/l,0,1);this.isTelegraphingBigAttack=!0,this.mainSigil.setCharge(c),this.mainSigil.mesh.scale.setScalar(1+c*(o?1.25:1.45)),c<.76&&this.beamAimPoint.lerp(t,1-Math.exp(-9*e));const h=this.pos.clone().addScaledVector(this.beamAimPoint.clone().sub(this.pos).normalize(),3.6);this.telegraphLine.visible=!0;const u=this.telegraphLine.geometry.attributes.position;u.setXYZ(0,h.x,h.y,h.z);const d=h.clone().addScaledVector(this.beamAimPoint.clone().sub(h).normalize(),180);if(u.setXYZ(1,d.x,d.y,d.z),u.needsUpdate=!0,this.telegraphMat.color.setHex(this.beamIsCyan&&!o?c>.75?6482175:2531071:c>.75?16722452:16760379),this.attackTimer<=0){const f=this.beamAimPoint.clone().sub(h).normalize();o?(this.projectiles.spawnBolt({team:"boss",style:"cataclysm_orb",origin:h,direction:f,speed:172,damage:24,knockbackForce:195,radius:3.4,heavyOrb:!0,piercesDefense:!0,explosiveScale:13,withTrail:!0}),this.audio.playBeamFire(!0)):this.projectiles.spawnBeam({team:"boss",origin:h,direction:f,maxLength:520,radius:r?3.5:2.35,duration:r?.95:.68,damagePerSecond:r?58:38,knockbackForce:r?205:160,massive:r,colorCore:16777215,colorOuter:this.beamIsCyan?2009855:r?16726804:16743194}),this.hooks.onCameraShake(r?1.25:.8),this.telegraphLine.visible=!1,this.isTelegraphingBigAttack=!1,this.attackMode="idle",this.attackTimer=this.phase===3?1:1.3}}}startBarrage(e){this.attackMode="barrage",this.shotsRemaining=e,this.subTimer=.05,this.stateLabel="ZOLTRAAK BARRAGE"}startCurvedHomingVolley(e){this.attackMode="curved_homing_volley",this.shotsRemaining=e,this.subTimer=.06,this.stateLabel="CURVED SOLAR ARCS"}startFunnelBeamSalvo(e){this.attackMode="funnel_beam_salvo",this.shotsRemaining=e,this.subTimer=.08,this.stateLabel="BLUE & PINK FUNNEL BARRAGE"}startHeavyOrbCharge(){this.attackMode="heavy_orb_charge",this.attackTimer=1.15,this.beamAimPoint.copy(this.pos).add(new x(0,-8,40)),this.audio.playBeamCharge(),this.stateLabel="CATACLYSM BLAST!"}startBeamCharge(e){this.attackMode="beam_charge",this.beamIsCyan=!e&&Math.random()<.65,this.attackTimer=e?1.25:.98,this.beamAimPoint.copy(this.pos).add(new x(0,-8,40)),this.audio.playBeamCharge(),this.stateLabel=e?"CATACLYSM SOLAR BEAM!":this.beamIsCyan?"AZURE ZOLTRAAK BEAM!":"SOLAR ZOLTRAAK BEAM!"}startCrossLaserCage(e){this.attackMode="cross_laser_cage",this.cagePhase="telegraph",this.cageTimer=this.cageTelegraphDur,this.cageCenter.copy(e),this.cageBaseAngle=Math.random()*Math.PI*2,this.audio.playCageLock(),this.stateLabel="ORBITAL CROSS-LASER CAGE!"}startSkyfallMeteorRain(e){this.attackMode="skyfall_meteor_rain",this.skyPhase="ascend",this.skyTimer=this.skyAscendDur,this.skyDropsRemaining=7,this.skyDropTimer=.08;const t=Math.random()*Math.PI*2;this.skySlantDir.set(Math.cos(t),Math.sin(t)),this.skySigilCenter.set(G.clamp(e.x,-380,380),Math.max(76,e.y+46),G.clamp(e.z,-380,380)),this.targetPos.set(G.clamp(this.skySigilCenter.x-this.skySlantDir.x*26,-380,380),Math.min(265,Math.max(66,e.y+28)),G.clamp(this.skySigilCenter.z-this.skySlantDir.y*26,-380,380)),this.audio.playSkyfallSummon(),this.hooks.onCameraShake(.65),this.stateLabel="SKYFALL METEOR RAIN!"}syncSkySigilTransforms(e,t,i,n){this.skySigilMain.mesh.visible=t>.01,this.skySigilMain.mesh.position.copy(this.skySigilCenter),this.skySigilMain.mesh.scale.setScalar(e),this.skySigilMain.setOpacity(t*.94),this.skySigilMain.setCharge(i),this.skySigilMain.update(n),this.skySigilInner.mesh.visible=t>.01,this.skySigilInner.mesh.position.set(this.skySigilCenter.x,this.skySigilCenter.y-3.6,this.skySigilCenter.z),this.skySigilInner.mesh.scale.setScalar(e*1.04),this.skySigilInner.setOpacity(t*.85),this.skySigilInner.setCharge(i),this.skySigilInner.update(-n*1.25),this.skySigilCore.mesh.visible=t>.01,this.skySigilCore.mesh.position.set(this.skySigilCenter.x,this.skySigilCenter.y-6.8,this.skySigilCenter.z),this.skySigilCore.mesh.scale.setScalar(e*.98),this.skySigilCore.setOpacity(t*.92),this.skySigilCore.setCharge(Math.min(1,i+.15)),this.skySigilCore.update(n*1.8)}scheduleSkyfallMeteor(e,t,i,n){const s=this.skySlots.find(C=>!C.active)??this.skySlots[0],o=n?.48:.34,r=n?136:154,c=Math.max(36,this.skySigilCenter.y-2-e.y)/r,h=Math.min(.45,(o+c)*.55),u=n?1.5:i?3:8.5+Math.random()*8.5,d=Math.random()*Math.PI*2,f=G.clamp(e.x+t.x*h+Math.cos(d)*u,-122,122),g=G.clamp(e.z+t.z*h+Math.sin(d)*u,-122,122),v=Math.max(1.8,Math.min(this.skySigilCenter.y-30,e.y+t.y*h*.35));s.interceptPt.set(f,v,g);const m=n?5.5:9+Math.random()*4.5;let p=s.interceptPt.x+this.skySlantDir.x*m-this.skySigilCenter.x,y=s.interceptPt.z+this.skySlantDir.y*m-this.skySigilCenter.z;const M=n?10:25,S=Math.hypot(p,y);S>M&&(p=p/S*M,y=y/S*M),s.spawnPos.set(this.skySigilCenter.x+p,Math.max(s.interceptPt.y+34,this.skySigilCenter.y-2.2),this.skySigilCenter.z+y),s.dir.copy(s.interceptPt).sub(s.spawnPos).normalize();const E=this.world.raycast(s.spawnPos,s.dir,360);if(E)s.impactPt.copy(E.point);else{const C=s.dir.y<-.05?-s.spawnPos.y/s.dir.y:220;s.impactPt.copy(s.spawnPos).addScaledVector(s.dir,Math.min(320,Math.max(40,C))),s.impactPt.y=Math.max(0,s.impactPt.y)}s.active=!0,s.fired=!1,s.isGrand=n,s.age=0,s.telegraphDur=o,s.totalDur=o+.72,s.portalSigil.mesh.visible=!0,s.portalSigil.mesh.position.copy(s.spawnPos),s.portalSigil.mesh.lookAt(s.interceptPt),s.portalSigil.mesh.scale.setScalar(n?1.55:.95),s.portalSigil.setOpacity(.95),s.portalSigil.setCharge(.5),s.airRing.visible=s.interceptPt.y>s.impactPt.y+4.5,s.airRing.position.copy(s.interceptPt),s.airRing.lookAt(s.spawnPos),s.airRing.scale.setScalar(n?2.4:1.65),s.airRingMat.color.setHex(n?16730146:16763976),s.airRingMat.opacity=.88,s.groundRing.visible=!0,s.groundRing.position.set(s.impactPt.x,s.impactPt.y+.24,s.impactPt.z),s.groundRing.scale.setScalar(n?2.6:1.85),s.groundRingMat.color.setHex(n?16720404:16734754),s.groundRingMat.opacity=.94,s.beam.visible=!0;const w=s.beam.geometry.attributes.position;w.setXYZ(0,s.spawnPos.x,s.spawnPos.y,s.spawnPos.z),w.setXYZ(1,s.impactPt.x,s.impactPt.y+.2,s.impactPt.z),w.needsUpdate=!0,s.beamMat.color.setHex(n?16726808:16755256),s.beamMat.opacity=.78}updateSpecialVfx(e){if(this.cagePhase==="fade"){this.cageTimer-=e;const t=G.clamp(this.cageTimer/this.cageFadeDur,0,1);for(const i of this.cageNodes)i.line.visible=!1,i.sigil.setOpacity(t*.9),i.sigil.mesh.scale.setScalar(1+(1-t)*.35),i.sigil.update(e),t<=.01&&(i.sigil.mesh.visible=!1);this.cageTimer<=0&&(this.cagePhase="inactive")}if(this.skyPhase==="fade"){this.skyTimer-=e;const t=G.clamp(this.skyTimer/this.skyFadeDur,0,1);this.syncSkySigilTransforms(1+(1-t)*.14,t,t*.85,e),this.skyTimer<=0&&(this.skySigilMain.mesh.visible=!1,this.skySigilInner.mesh.visible=!1,this.skySigilCore.mesh.visible=!1,this.skyPhase="inactive")}for(const t of this.skySlots)if(t.active)if(t.age+=e,t.fired){const i=Math.min(1,(t.age-t.telegraphDur)/Math.max(.01,t.totalDur-t.telegraphDur)),n=1-i;t.portalSigil.setOpacity(n*.9),t.portalSigil.mesh.scale.setScalar((t.isGrand?1.85:1.15)*(1+i*.35)),t.portalSigil.update(e*1.4),t.groundRing.scale.setScalar((t.isGrand?1.15:.85)*(1-i*.45)),t.groundRing.rotation.y+=e*7,t.groundRingMat.opacity=n*.9,t.airRing.visible&&(t.airRing.scale.setScalar((t.isGrand?1.05:.75)*(1+i*.4)),t.airRingMat.opacity=Math.max(0,(1-i*1.8)*.85)),t.beamMat.opacity=Math.max(0,(1-i*2.2)*.8),i>=1&&(t.active=!1,t.portalSigil.mesh.visible=!1,t.airRing.visible=!1,t.groundRing.visible=!1,t.beam.visible=!1)}else{const i=Math.min(1,t.age/t.telegraphDur),n=(t.isGrand?1.55:.95)*(.45+i*.72);t.portalSigil.mesh.scale.setScalar(n),t.portalSigil.setCharge(.4+i*.6),t.portalSigil.setOpacity(.96),t.portalSigil.update(e*2.4);const s=G.lerp(t.isGrand?2.6:1.9,t.isGrand?1.15:.85,i);t.groundRing.scale.setScalar(s),t.groundRing.rotation.y+=e*5.2,t.groundRingMat.opacity=.65+i*.35,t.airRing.visible&&(t.airRing.scale.setScalar(G.lerp(t.isGrand?2.4:1.7,t.isGrand?1.05:.75,i)),t.airRing.rotation.z+=e*6,t.airRingMat.opacity=.55+i*.42);const o=.55+.45*Math.sin(this.elapsedTime*52);t.beamMat.opacity=(.42+i*.56)*o,i>.72&&t.beamMat.color.setHex(16722452),t.age>=t.telegraphDur&&(t.fired=!0,this.explosions.spawn(t.spawnPos,t.isGrand?7.8:4.6,.36,"energy_clash"),this.projectiles.spawnBolt({team:"boss",style:"sky_meteor",origin:t.spawnPos.clone(),direction:t.dir.clone(),speed:t.isGrand?136:154,damage:t.isGrand?26:18,knockbackForce:t.isGrand?210:172,radius:t.isGrand?3.35:2.25,heavyOrb:!0,piercesDefense:!0,explosiveScale:t.isGrand?15:10.8,withTrail:!0}),this.audio.playBeamFire(t.isGrand),this.hooks.onCameraShake(t.isGrand?.95:.48),t.isGrand&&this.hooks.onFlash(.24))}}clearSpecialVfx(){this.cagePhase="inactive",this.cageTimer=0;for(const e of this.cageNodes)e.sigil.setOpacity(0),e.sigil.mesh.visible=!1,e.line.visible=!1;this.skyPhase="inactive",this.skyTimer=0,this.skyDropsRemaining=0,this.skySigilMain.setOpacity(0),this.skySigilMain.mesh.visible=!1,this.skySigilInner.setOpacity(0),this.skySigilInner.mesh.visible=!1,this.skySigilCore.setOpacity(0),this.skySigilCore.mesh.visible=!1;for(const e of this.skySlots)e.active=!1,e.fired=!1,e.portalSigil.setOpacity(0),e.portalSigil.mesh.visible=!1,e.airRing.visible=!1,e.groundRing.visible=!1,e.beam.visible=!1}updateFunnels(e,t,i){const n=1-Math.exp(-7.5*e);for(let s=0;s<this.funnels.length;s++){const o=this.funnels[s];if(!o.active)continue;o.angle+=e*(1.28+(this.phase-1)*.25);const r=new x(this.pos.x+Math.cos(o.angle)*o.orbitRadius,this.pos.y+o.heightOffset+Math.sin(o.angle*2)*2.1,this.pos.z+Math.sin(o.angle)*o.orbitRadius);o.mesh.position.lerp(r,n),o.mesh.rotation.y+=e*4,o.mesh.rotation.x+=e*2.4,o.sigil.update(e),o.sigil.mesh.position.copy(o.mesh.position),o.sigil.mesh.lookAt(t);const l=o.tether.geometry.attributes.position;if(l.setXYZ(0,this.pos.x,this.pos.y,this.pos.z),l.setXYZ(1,o.mesh.position.x,o.mesh.position.y,o.mesh.position.z),l.needsUpdate=!0,o.fireTimer-=e,o.beamCooldown-=e,o.kind==="blue_beam"&&o.beamCooldown<=0&&this.attackMode!=="funnel_beam_salvo"){const h=t.clone().addScaledVector(i,.2).sub(o.mesh.position).normalize();this.projectiles.spawnBeam({team:"boss",origin:o.mesh.position.clone(),direction:h,maxLength:310,radius:1.35,duration:.42,damagePerSecond:30,knockbackForce:130,massive:!1,colorCore:16777215,colorOuter:2009343}),o.beamCooldown=this.phase===3?3.2:4.4+Math.random()*1.4,o.fireTimer=Math.max(o.fireTimer,1.3)}else if(o.fireTimer<=0){const c=t.clone().add(new x((Math.random()-.5)*6,(Math.random()-.5)*4,0)).sub(o.mesh.position).normalize();this.projectiles.spawnBolt({team:"boss",style:o.kind==="pink_orb"?"pink_orb":"arcane_lance",origin:o.mesh.position.clone(),direction:c,speed:o.kind==="pink_orb"?88:104,damage:8,knockbackForce:68,radius:o.kind==="pink_orb"?.88:.72,homingStrength:o.kind==="pink_orb"?1.45:.55,explosiveScale:1.6,withTrail:!0,colorCore:o.kind==="pink_orb"?16773375:16777215,colorGlow:o.kind==="pink_orb"?16729800:2536703}),o.fireTimer=this.phase===3?1.55:2.25+Math.random()*.75}}}processIncomingHits(e,t){const i=this.launchTimer<=0&&this.shieldCooldown<=0&&this.attackMode==="idle";for(let n=this.projectiles.bolts.length-1;n>=0;n--){const s=this.projectiles.bolts[n];if(!s.active||s.team!=="player"||s.dispersed)continue;const o=s.pos.clone().addScaledVector(s.vel,e);i&&this.hexShields.planDefenseForThreat(this.pos,s.id,s.pos,s.vel,"boss",16765030);const r=this.hexShields.interceptBolt(s.pos,o,s.radius,"boss");if(r){this.projectiles.absorbBoltOnShield(s,r.point,r.normal),this.audio.playHexDeflect(!1),this.shieldCooldown=.72;continue}if(s.pos.distanceTo(this.pos)<this.radius+s.radius+1.2){const c=s.vel.clone().normalize();this.applyDamage(s.damage,!1),this.staggerMeter+=16,this.vel.addScaledVector(c,24),this.staggerMeter>=52&&this.launchTimer<=0&&(this.staggerMeter=0,this.hooks.onImpactFrame("silhouette",.145,this.pos),this.hooks.onHitstop(.125),this.launchBoss(c.multiplyScalar(155).add(new x(0,14,0)),1.35,!0)),this.explosions.spawn(s.pos,2.4,.42),this.audio.playExplosion(.45),this.projectiles.removeBoltAt(n)}}for(const n of this.projectiles.beams){if(!n.active||n.team!=="player"||n.inClash)continue;const s=this.pos.clone().sub(n.origin),o=G.clamp(s.dot(n.dir),0,n.length);if(n.origin.clone().addScaledVector(n.dir,o).distanceTo(this.pos)<n.radius+this.radius+.8&&this.beamDamageTick<=0&&(this.applyDamage(n.damagePerSecond*.16,!0),this.beamDamageTick=.085,!n.hasTriggeredImpact)){n.hasTriggeredImpact=!0,this.explosions.spawn(this.pos,10.5,.92,"energy_clash"),this.hooks.onImpactFrame("halftone",.17,this.pos),this.hooks.onHitstop(.145),this.hooks.onCameraShake(1.7);const l=this.pos.clone().sub(t).normalize();this.launchBoss(l.multiplyScalar(n.knockbackForce).add(new x(0,14,0)),1.55,!0)}}}launchBoss(e,t,i=!1){if(this.launchTimer=Math.max(this.launchTimer,t),this.hasSlammedThisLaunch=!1,this.attackMode="idle",this.attackTimer=.9,this.telegraphLine.visible=!1,this.isTelegraphingBigAttack=!1,this.cagePhase==="telegraph"){this.cagePhase="fade",this.cageTimer=this.cageFadeDur*.6;for(const n of this.cageNodes)n.line.visible=!1}if(this.skyPhase==="ascend"||this.skyPhase==="rain"){this.skyPhase="fade",this.skyTimer=this.skyFadeDur*.6,this.skyDropsRemaining=0;for(const n of this.skySlots)n.active&&!n.fired&&(n.fired=!0,n.age=n.telegraphDur)}i?(this.vel.set(0,0,0),this.pendingLaunchVel=e.clone()):(this.vel.copy(e),this.pendingLaunchVel=null),this.tumbleSpin.set((Math.random()-.5)*10+5,(Math.random()-.5)*10,(Math.random()-.5)*10+5)}applyDamage(e,t){this.hp=Math.max(0,this.hp-e),this.hurtFlash=.14,t&&this.hooks.onCameraShake(.55),this.hp<=0&&(this.explosions.spawn(this.pos,14.5,1.35),this.destruction.spawnCrater(new x(this.pos.x,0,this.pos.z),new x(0,1,0),9.5),this.audio.playExplosion(2),this.audio.playImpactFrameSnap(),this.hooks.onImpactFrame("halftone",.16,this.pos),this.hooks.onHitstop(.12),this.hooks.onCameraShake(2.2),this.hooks.onFlash(.65))}onBeamClashOutcome(e,t,i){const n=this.pos.clone().sub(i);n.lengthSq()<.01&&n.set(0,0,-1),n.normalize(),e==="player_win"?(this.explosions.spawn(this.pos,15.5,1.15,"energy_clash"),this.hooks.onImpactFrame("halftone",.185,this.pos),this.hooks.onHitstop(.16),this.hooks.onCameraShake(2.2),this.hooks.onFlash(.5),this.applyDamage(185,!0),this.hp>0&&this.launchBoss(n.multiplyScalar(195).add(new x(0,18,0)),1.7,!0)):e==="draw"?(this.vel.copy(n).multiplyScalar(55).add(new x(0,8,0)),this.attackMode="idle",this.attackTimer=.8):(this.vel.copy(n).multiplyScalar(20),this.attackMode="idle",this.attackTimer=.7)}takeDismantleHit(e,t){if(this.hp<=0)return!1;if(this.applyDamage(e,!0),this.explosions.spawn(this.pos,11.5,.92,"energy_clash"),this.staggerMeter=0,this.hp>0){const i=t.clone().normalize();this.launchBoss(i.multiplyScalar(172).add(new x(0,16,0)),1.5,!0)}return!0}}const Bn=["primary","heavy","signature","utility"],us={primary:{roman:"I",label:"PRIMARY",pcKey:"KLIK KIRI",mobileBtn:"FIRE",roleDesc:"Sihir tembak utama berulang",accentHex:"#4be4ff"},heavy:{roman:"II",label:"HEAVY",pcKey:"KLIK KANAN / F / Q",mobileBtn:"BEAM",roleDesc:"Sihir charge berat & Beam Clash",accentHex:"#ffbe48"},signature:{roman:"III",label:"SIGNATURE",pcKey:"E / 3",mobileBtn:"SALVO",roleDesc:"Jurus ikonik burst / salvo",accentHex:"#7ef3ff"},utility:{roman:"IV",label:"UTILITY",pcKey:"X / 2 / B",mobileBtn:"BLINK",roleDesc:"Manuver ruang, escape & utilitas",accentHex:"#c682ff"}},Ft={zoltraak_rapid:{id:"zoltraak_rapid",name:"Zoltraak: Rapid Lance",arcaneTitle:"ORDINARY OFFENSIVE MAGIC · RAPID ARRAY",shortLabel:"FIRE",slot:"primary",element:"Aether Cyan",castType:"TAHAN · RAPID",manaCostLabel:"0 MANA",cooldownLabel:"0.13s / SHOT",colorHex:"#46e2ff",accentHex:"#bff7ff",sigilPalette:"cyan",sigilVariant:"lance",stats:{power:46,speed:96,control:90,impact:58},summary:"Menembakkan rentetan tombak sihir Zoltraak berkecepatan tinggi dengan cincin akselerasi ganda dan sedikit pelacakan otomatis ke arah target.",guide:{pc:"Tahan KLIK KIRI sambil terbang untuk menembak terus-menerus. Otomatis lebih akurat saat CAM: LOCK aktif.",mobile:"Tahan tombol FIRE lalu GESER jempol di atas tombol untuk membidik sambil menembak tanpa melepas jari.",mechanics:["Tanpa biaya Mana — ideal untuk menekan Boss secara konstan sambil menjaga regenerasi Barrier Mana.","Setiap proyektil membangun Stagger Meter Boss; rentetan tembakan beruntun dapat menghempaskan Boss!","Otomatis membantu mendorong balik saat terjadi adu energi (Beam Clash)."],proTip:"Kombinasikan dengan terbang melingkar (strafe) berkecepatan tinggi untuk menghujani Boss sembari menghindari barrage oranye."}},giant_zoltraak_beam:{id:"giant_zoltraak_beam",name:"Grand Zoltraak Beam",arcaneTitle:"HIGH-OUTPUT ANNIHILATION RAY · CLASH GRADE",shortLabel:"BEAM",slot:"heavy",element:"Solar-Cyan",castType:"CHARGE · CLASH",manaCostLabel:"30 MANA (12 OVERCHARGE)",cooldownLabel:"CHARGE 0.55s",colorHex:"#ffbe44",accentHex:"#7ef3ff",sigilPalette:"gold",sigilVariant:"beam",stats:{power:96,speed:82,control:74,impact:100},summary:"Memusatkan energi pada lingkaran sihir raksasa lalu melepaskan sinar penghancur kolosal yang membelah arena, memicu Impact Frame, dan mampu beradu langsung dalam Beam Clash.",guide:{pc:"Tahan KLIK KANAN (atau F / Q) hingga cincin reticle penuh, lalu LEPASKAN untuk menembak. Saat Beam Clash, tap/tahan FIRE untuk menang!",mobile:"Tahan tombol BEAM sampai reticle melingkar penuh, lalu lepas. Saat menyala emas (Overcharge), cukup tap cepat!",mechanics:["Memicu Freeze Hitstop + 4-Stage Anime Impact Frame dan melontarkan Boss keras menabrak monolit.","Jika berbenturan dengan Giant Beam milik Boss, memicu adu kekuatan sinematik BEAM CLASH.","Setelah PERFECT DODGE, biaya Mana turun drastis (12 Mana) dan charge selesai secara INSTAN!"],proTip:"Tunggu Boss melakukan telegraph beam raksasa, lalu lepaskan Grand Zoltraak Beam tepat ke arahnya untuk memaksa Beam Clash yang menguntungkan."}},dismantle:{id:"dismantle",name:"Dismantle",arcaneTitle:"WORLD-SLICING SEVERANCE · SPATIAL CLEAVE",shortLabel:"SLICE",slot:"heavy",element:"Crimson-Cyan",castType:"CHARGE · WORLD SLICE",manaCostLabel:"28 MANA (12 OVERCHARGE)",cooldownLabel:"CHARGE 0.45s",colorHex:"#ff3b5c",accentHex:"#66f0ff",sigilPalette:"crimson",sigilVariant:"dismantle",stats:{power:98,speed:92,control:86,impact:100},summary:"Mengunci bidang potong ruang di cakrawala lalu melepaskan tebasan pemisah absolut yang benar-benar membelah menara monolit menjadi dua dengan penampang menyala emas, menghancurkan proyektil di jalurnya, dan merobek tubuh Boss.",guide:{pc:"Tahan KLIK KANAN (atau F / Q) hingga garis tebasan spasial berkilat cyan, lalu LEPASKAN untuk membelah seluruh bangunan & target di depanmu!",mobile:"Tahan tombol SLICE sampai garis potong menyala terang, lalu lepas. Saat Overcharge (Perfect Dodge), tap singkat langsung menebas!",mechanics:["REAL 3D BUILDING SLICING: Seluruh menara & pilar monolit di jalur tebasan benar-benar terbelah dua — bagian atas sempat jeda lalu meluncur miring & runtuh dengan penampang menyala kuning-emas!","Memotong dan melenyapkan seluruh proyektil & meteor Boss yang melintas di bidang tebasan.","Memicu 4-Stage Sakuga Impact Frame (Blue Lightning → White Slash → Black Starburst) + Space-Warp Lens Distortion & Triple Shockwave Rings!"],proTip:"Terbang menyamping sedikit saat men-charge agar sudut tebasan miring secara sinematik — kamu bahkan bisa membelah menara yang sama berkali-kali!"}},homing_zoltraak_barrage:{id:"homing_zoltraak_barrage",name:"Octa-Halo Homing Barrage",arcaneTitle:"MULTI-CIRCLE TRACKING ART · 8 HALOS",shortLabel:"SALVO",slot:"signature",element:"Prism Aether",castType:"BURST · 12 LANCES",manaCostLabel:"24 MANA (12 OVERCHARGE)",cooldownLabel:"5.0s CD",colorHex:"#5ef0ff",accentHex:"#8d9bff",sigilPalette:"cyan",sigilVariant:"barrage",stats:{power:84,speed:86,control:98,impact:78},summary:"Memanggil 8 lingkaran sihir melayang membentuk sayap di sekeliling penyihir, lalu meluncurkan 12 tombak pelacak melengkung bergaya anime secara beruntun ke arah Boss.",guide:{pc:"Tekan E (atau tombol angka 3) kapan saja saat terbang bebas untuk langsung memanggil 8 lingkaran sihir.",mobile:"Tap tombol SALVO di busur kanan. Kamu tetap bebas terbang, dash, dan menghindar selagi ke-12 tombak meluncur.",mechanics:["Setiap tombak melesat melebar ke samping sebelum melengkung tajam mengejar Boss (homing 5.5x).","Tetap menembak otomatis walaupun kamu terus bermanuver mengelilingi monolit atau menghindar.","Biaya Mana dipotong setengah (12 Mana) bila diaktifkan dalam kondisi Perfect Dodge Overcharge."],proTip:"Aktifkan tepat saat Boss mulai berputar cepat di Phase II/III — lengkungan homing-nya mampu mematahkan ritme Boss sambil terus memberi damage."}},arcane_blink:{id:"arcane_blink",name:"Arcane Blink",arcaneTitle:"SPATIAL FOLDING · PHASE-THROUGH & AMBUSH WARP",shortLabel:"BLINK",slot:"utility",element:"Astral-Violet",castType:"2 CHARGES · FLIGHT WARP",manaCostLabel:"10 MANA (+30 ON DODGE)",cooldownLabel:"1.1s / CHARGE",colorHex:"#c47dff",accentHex:"#7ef3ff",sigilPalette:"violet",sigilVariant:"blink",stats:{power:35,speed:100,control:99,impact:88},summary:"Melipat ruang sejauh ~105m menembus monolit padat, menyergap tepat di belakang punggung Boss, dan meninggalkan Astral Afterimage Decoy yang mengecoh proyektil homing musuh.",guide:{pc:"TAP X (atau 2 / B) untuk Warp instan SEARAH TERBANGMU (WASD/Space/C) — atau bidik Boss untuk AMBUSH! TAHAN tombol untuk Slow-Mo Portal Beacon 3D. Punya 2 Charge!",mobile:"Arahkan joystick ke arah terbangmu lalu TAP BLINK (punya 2 Charge!), atau TAHAN untuk membidik Portal Beacon dalam slow-mo!",mechanics:["FLIGHT-DIRECTION WARP & 2-CHARGE STACK: Warp mengikuti arah terbang/gerakmu (kiri, kanan, mundur, naik, turun) dengan 2 Charge super cepat (1,1 detik/charge)!","PHASE-THROUGH, AMBUSH & SPATIAL PARRY: Menembus dinding monolit Titanic, menyergap punggung Boss, dan gelombang kedatangannya otomatis memusnahkan peluru Boss di sekitar titik mendarat!","5-GHOST AFTERIMAGE DECOY & CHARGE COMBO: Meninggalkan 5 bayangan astral + Decoy yang mengecoh homing Boss, serta TIDAK membatalkan charge Dismantle / Beam!"],proTip:"Tahan Dismantle sampai hampir penuh, lalu TAP X sambil membidik Boss untuk muncul tepat di punggungnya dan langsung melepas tebasan!"}}},rs=[Ft.zoltraak_rapid,Ft.giant_zoltraak_beam,Ft.dismantle,Ft.homing_zoltraak_barrage,Ft.arcane_blink];function po(){return{A:{id:"A",name:"DECK A · AETHER",subtitle:"Grand Zoltraak Beam Loadout (4 Slot Aktif)",accentHex:"#5eeeff",sigilPalette:"cyan",slots:{primary:"zoltraak_rapid",heavy:"giant_zoltraak_beam",signature:"homing_zoltraak_barrage",utility:"arcane_blink"}},B:{id:"B",name:"DECK B · ECLIPSE",subtitle:"Dismantle World-Slicing Loadout (Quick-Swap)",accentHex:"#c98aff",sigilPalette:"violet",slots:{primary:"zoltraak_rapid",heavy:"dismantle",signature:"homing_zoltraak_barrage",utility:"arcane_blink"}}}}function sa(a,e,t="#ffffff"){return a==="empty"?`<svg viewBox="0 0 100 100" class="grimoire-sigil-svg empty" aria-hidden="true">
      <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(160,185,220,0.28)" stroke-width="1.5" stroke-dasharray="5 6"/>
      <circle cx="50" cy="50" r="24" fill="none" stroke="rgba(160,185,220,0.2)" stroke-width="1.2"/>
      <line x1="36" y1="50" x2="64" y2="50" stroke="rgba(160,185,220,0.32)" stroke-width="1.5"/>
      <line x1="50" y1="36" x2="50" y2="64" stroke="rgba(160,185,220,0.32)" stroke-width="1.5"/>
    </svg>`:a==="lance"?`<svg viewBox="0 0 100 100" class="grimoire-sigil-svg" aria-hidden="true">
      <circle cx="50" cy="50" r="45" fill="none" stroke="${e}" stroke-width="1.8" opacity="0.9"/>
      <circle cx="50" cy="50" r="37" fill="none" stroke="${t}" stroke-width="1" stroke-dasharray="4 4" opacity="0.7"/>
      <polygon points="50,10 61,40 90,50 61,60 50,90 39,60 10,50 39,40" fill="none" stroke="${e}" stroke-width="1.6" opacity="0.88"/>
      <polygon points="50,21 71,50 50,79 29,50" fill="none" stroke="${t}" stroke-width="1.4" opacity="0.95"/>
      <circle cx="50" cy="50" r="7" fill="${t}" opacity="0.85"/>
    </svg>`:a==="beam"?`<svg viewBox="0 0 100 100" class="grimoire-sigil-svg" aria-hidden="true">
      <circle cx="50" cy="50" r="46" fill="none" stroke="${e}" stroke-width="2.2"/>
      <circle cx="50" cy="50" r="38" fill="none" stroke="${t}" stroke-width="1.2" stroke-dasharray="7 3"/>
      <circle cx="50" cy="50" r="24" fill="none" stroke="${e}" stroke-width="1.8"/>
      <polygon points="50,6 88,72 12,72" fill="none" stroke="${e}" stroke-width="1.5" opacity="0.9"/>
      <polygon points="50,94 12,28 88,28" fill="none" stroke="${t}" stroke-width="1.5" opacity="0.9"/>
      <circle cx="50" cy="50" r="10" fill="${e}" opacity="0.9"/>
      <circle cx="50" cy="50" r="5" fill="#ffffff"/>
    </svg>`:a==="dismantle"?`<svg viewBox="0 0 100 100" class="grimoire-sigil-svg" aria-hidden="true">
      <circle cx="50" cy="50" r="44" fill="none" stroke="${e}" stroke-width="1.8" stroke-dasharray="18 5 4 5"/>
      <circle cx="50" cy="50" r="28" fill="none" stroke="${t}" stroke-width="1.3" opacity="0.85"/>
      <!-- Primary world-slicing severance blade -->
      <polygon points="4,52 44,47 50,41 56,47 96,48 56,53 50,59 44,53" fill="${e}" opacity="0.9"/>
      <line x1="6" y1="50" x2="94" y2="50" stroke="#ffffff" stroke-width="2.2"/>
      <!-- Secondary diagonal cleave lines -->
      <line x1="22" y1="22" x2="78" y2="78" stroke="${t}" stroke-width="1.3" opacity="0.82"/>
      <line x1="78" y1="22" x2="22" y2="78" stroke="${e}" stroke-width="1.3" opacity="0.82"/>
      <circle cx="50" cy="50" r="4.5" fill="#ffffff"/>
    </svg>`:a==="barrage"?`<svg viewBox="0 0 100 100" class="grimoire-sigil-svg" aria-hidden="true">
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
  </svg>`}const dc="hean_grimoire_v2";class nv{state;listeners=new Set;constructor(){this.state=this.loadState()}loadState(){const e={activeDeck:"A",decks:po()};try{const t=window.localStorage.getItem(dc);if(!t)return e;const i=JSON.parse(t),n=i.activeDeck==="B"?"B":"A",s=po();for(const o of["A","B"]){const r=i.decks?.[o];if(!(!r||!r.slots))for(const l of Bn){const c=r.slots[l];c===null?s[o].slots[l]=null:typeof c=="string"&&c in Ft&&Ft[c].slot===l&&(s[o].slots[l]=c)}}return{activeDeck:n,decks:s}}catch{return e}}persist(){try{window.localStorage.setItem(dc,JSON.stringify(this.state))}catch{}}emit(){this.persist();for(const e of this.listeners)e(this.state)}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}getState(){return this.state}getActiveDeckId(){return this.state.activeDeck}getDeck(e){return this.state.decks[e]}getActiveDeck(){return this.state.decks[this.state.activeDeck]}getActiveSlotSpellId(e){return this.state.decks[this.state.activeDeck].slots[e]}getActiveSlotSpell(e){const t=this.getActiveSlotSpellId(e);return t?Ft[t]:null}setActiveDeck(e){return this.state.activeDeck===e?!1:(this.state.activeDeck=e,this.emit(),!0)}swapActiveDeck(){return this.state.activeDeck=this.state.activeDeck==="A"?"B":"A",this.emit(),this.state.activeDeck}equipSpell(e,t){const i=Ft[t];if(!i)return!1;const n=this.state.decks[e];return n.slots[i.slot]===t?!1:(n.slots[i.slot]=t,this.emit(),!0)}clearSlot(e,t){const i=this.state.decks[e];return i.slots[t]===null?!1:(i.slots[t]=null,this.emit(),!0)}toggleSpellInDeck(e,t){const i=Ft[t];if(!i)return!1;const n=this.state.decks[e];return n.slots[i.slot]===t?(n.slots[i.slot]=null,this.emit(),!1):(n.slots[i.slot]=t,this.emit(),!0)}copyDeck(e,t){if(e===t)return;const i=this.state.decks[e].slots,n=this.state.decks[t].slots;for(const s of Bn)n[s]=i[s];this.emit()}resetDeck(e){const t=po()[e];this.state.decks[e].slots={...t.slots},this.emit()}buildActiveHudSnapshot(){const e=this.getActiveDeck(),t={};for(const i of Bn){const n=e.slots[i],s=n?Ft[n]:null;t[i]={slot:i,spellId:n,shortLabel:s?s.shortLabel:"SEALED",name:s?s.name:"Slot Kosong",colorHex:s?s.colorHex:us[i].accentHex,equipped:s!==null}}return{activeDeck:e.id,activeDeckName:e.name,activeDeckAccent:e.accentHex,slots:t}}}class sv{renderer;scene;camera;post;input;audio;grimoire;world;destruction;monolithSlicer;hexShields;explosions;sonicBooms;dismantleVfx;blinkVfx;projectiles;player;boss;isMobile;sandbox;rafId=0;lastTime=0;hitstopTimer=0;perfectDodgeSlowTimer=0;blinkFovPunch=0;cameraShake=0;currentFov=72;currentCamPos=new x(0,12,70);currentLookTarget=new x(0,12,0);currentCamDist=22;fpCurrentRoll=0;fpBobTime=0;fpBaseQuat=new wt;fpShakeQuat=new wt;fpRagdollQuat=new wt;fpEulerTmp=new Et(0,0,0,"YXZ");matchStatus="playing";duelTime=0;beamClashWins=0;demoOrbitTime=0;epicNotice=null;epicNoticeTimer=0;epicNoticeSeq=0;fpsFrames=0;fpsAccum=0;currentFps=60;onHudUpdate;onLockChange;constructor(e,t,i){this.onHudUpdate=t,this.onLockChange=i,this.isMobile=hh(),this.sandbox={autoDefense:!0,infiniteMana:!1,godMode:!1,bossActive:!0,bossDifficulty:"normal",arenaTheme:"daylight",graphicsQuality:this.isMobile?"balanced":"high",cameraSensitivity:1,baseFov:74,impactFrames:!0,slowMo:!1,targetLock:this.isMobile,firstPerson:!1,ragdollCamera:!0,showTouchControls:this.isMobile};const n=e.clientWidth||window.innerWidth,s=e.clientHeight||window.innerHeight;this.renderer=new vg({antialias:!1,powerPreference:"high-performance"}),this.renderer.setSize(n,s);const o=this.isMobile?1.15:2;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,o)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=this.isMobile?mr:Ec,this.renderer.autoClear=!1,e.appendChild(this.renderer.domElement),this.scene=new jc,this.camera=new Zt(72,n/s,.3,3200),this.post=new Mg(this.renderer,Math.floor(n*this.renderer.getPixelRatio()),Math.floor(s*this.renderer.getPixelRatio()),this.isMobile),this.audio=new yg,this.grimoire=new nv,this.input=new xg(this.renderer.domElement,r=>{r&&this.audio.unlock(),this.onLockChange?.(r)}),this.world=new Sg(this.scene,this.isMobile),this.destruction=new Tg(this.scene),this.monolithSlicer=new Eg(this.scene,this.destruction,this.audio),this.hexShields=new Dg(this.scene),this.explosions=new Ng(this.scene),this.sonicBooms=new Vg(this.scene),this.dismantleVfx=new Gg(this.scene),this.blinkVfx=new Hg(this.scene),this.projectiles=new Jg(this.scene,this.world,this.destruction,this.explosions,this.audio,(r,l,c,h)=>{h&&(this.triggerImpactFrame("halftone",.085,r),this.triggerHitstop(.055),this.addCameraShake(1.1),this.post.addFlash(.26))},this.hexShields),this.player=new tv(this.scene,this.world,this.destruction,this.audio,this.hexShields,this.sonicBooms,this.explosions,this.projectiles,this.grimoire,{onCameraShake:r=>this.addCameraShake(r),onImpactFrame:(r,l,c)=>this.triggerImpactFrame(r,l,c),onHitstop:r=>this.triggerHitstop(r),onChroma:r=>this.post.addChromaPunch(r),onFlash:r=>this.post.addFlash(r),onImpactDust:r=>this.post.addImpactDust(r),onPerfectDodge:()=>{this.perfectDodgeSlowTimer=.38},onEpicNotice:(r,l)=>this.pushEpicNotice(r,l),onDismantlePreview:(r,l,c,h,u,d)=>{this.dismantleVfx.setChargePreview(r,l,c,h,u,d)},onExecuteDismantle:r=>this.executeDismantle(r),onBlinkPreview:(r,l,c,h)=>{this.blinkVfx.setBeaconPreview(r,l,c,h,this.camera.position)},onExecuteBlinkWarp:(r,l,c,h)=>{this.blinkVfx.spawnWarp(r,l,c,h),this.post.triggerBlinkWarp(),this.blinkFovPunch=h==="ambush"?24:20,this.currentCamPos.lerp(l,.34)}}),this.boss=new iv(this.scene,this.world,this.destruction,this.audio,this.hexShields,this.explosions,this.projectiles,{onCameraShake:r=>this.addCameraShake(r),onImpactFrame:(r,l,c)=>this.triggerImpactFrame(r,l,c),onHitstop:r=>this.triggerHitstop(r),onFlash:r=>this.post.addFlash(r),onEpicNotice:(r,l)=>this.pushEpicNotice(r,l)}),this.resetMatch(),this.setGraphicsQuality(this.sandbox.graphicsQuality),this.setCameraSensitivity(this.sandbox.cameraSensitivity),window.addEventListener("resize",this.handleResize),this.lastTime=performance.now(),this.rafId=requestAnimationFrame(this.loop)}startPlay(){this.audio.unlock(),this.input.startSession(this.sandbox.showTouchControls||this.isMobile)}pausePlay(){this.input.pauseSession()}resetMatch(){this.matchStatus="playing",this.duelTime=0,this.beamClashWins=0,this.hitstopTimer=0,this.perfectDodgeSlowTimer=0,this.cameraShake=0,this.epicNotice=null,this.epicNoticeTimer=0,this.monolithSlicer.reset(this.world.obstacles),this.dismantleVfx.reset(),this.blinkVfx.reset(),this.blinkFovPunch=0,this.post.setBlinkAimTint(0),this.world.resetBreakables(),this.destruction.reset(),this.hexShields.reset(),this.explosions.reset(),this.sonicBooms.reset(),this.projectiles.reset(),this.player.reset(),this.boss.reset(),this.currentCamDist=this.camera.aspect<1?25:21.5,this.currentCamPos.set(0,13.5,this.player.pos.z+this.currentCamDist),this.updateCamera(.016,!1,!0)}setArenaTheme(e){this.sandbox.arenaTheme=e,this.world.setTheme(e)}getEffectiveDpr(e){const t=window.devicePixelRatio||1;return e==="high"?Math.min(t,this.isMobile?1.35:2):e==="balanced"?Math.min(t,this.isMobile?1.05:1.5):Math.min(t,this.isMobile?.82:1)}setGraphicsQuality(e){this.sandbox.graphicsQuality=e;const t=this.getEffectiveDpr(e),i=this.renderer.domElement.parentElement,n=i?.clientWidth||window.innerWidth,s=i?.clientHeight||window.innerHeight;this.renderer.setPixelRatio(t),this.renderer.setSize(n,s),this.renderer.shadowMap.enabled=e!=="lite",this.renderer.shadowMap.needsUpdate=!0,this.post.setQuality(e,Math.floor(n*t),Math.floor(s*t));const o=e==="high"?1:e==="balanced"?.72:.45;this.destruction.setQualityScale(o),this.world.setQualityScale(o)}setCameraSensitivity(e){const t=G.clamp(e,.4,2.2);this.sandbox.cameraSensitivity=t,this.input.sensitivity=.0021*t,this.input.touchSensitivity=.0052*t}setBaseFov(e){this.sandbox.baseFov=G.clamp(Math.round(e),60,105)}setFirstPerson(e){this.sandbox.firstPerson=e;const t=e&&this.input.isPlayActive&&!this.projectiles.isBeamClashActive();this.player.setFirstPersonVisualMode(t),e||(this.fpCurrentRoll=0),this.updateCamera(.016,!1,!0)}toggleFirstPerson(){this.setFirstPerson(!this.sandbox.firstPerson)}swapGrimoireDeck(){const e=this.grimoire.swapActiveDeck(),t=this.grimoire.getDeck(e);return this.player.triggerGrimoireSwapVfx(e),this.audio.playGrimoireSwap(e==="B"),this.post.addChromaPunch(.45),this.pushEpicNotice(`GRIMOIRE · ${t.name}`,e==="B"?"violet":"cyan",1.35),e}setActiveGrimoireDeck(e){if(!this.grimoire.setActiveDeck(e))return;const i=this.grimoire.getDeck(e);this.player.triggerGrimoireSwapVfx(e),this.audio.playGrimoireSwap(e==="B"),this.post.addChromaPunch(.45),this.pushEpicNotice(`GRIMOIRE · ${i.name}`,e==="B"?"violet":"cyan",1.35)}triggerImpactFrame(e,t,i){this.sandbox.impactFrames&&(this.post.triggerImpactFrame(e,t,i,this.camera),this.audio.playImpactFrameSnap())}executeDismantle(e){const{origin:t,direction:i,planeNormal:n,tiltRad:s,isOvercharge:o}=e,r=this.monolithSlicer.sliceObstaclesAlongBlade(this.world.obstacles,t,i,n,520,o?96:80);this.projectiles.severEnemyProjectilesAlongPlane(t,i,n,420,o?68:54);let l=!1;if(!this.boss.isDefeated()){const c=this.boss.pos.clone().sub(t),h=c.dot(i),u=new x().crossVectors(i,n).normalize(),d=Math.abs(c.dot(u)),f=Math.abs(c.dot(n));h>0&&h<440&&d<=(o?64:52)&&f<=this.boss.radius+8.5&&(l=this.boss.takeDismantleHit(o?215:180,i),l&&this.dismantleVfx.spawnSeveranceFlash(this.boss.pos,u,n,1.85))}this.dismantleVfx.spawnReleaseSlash(t,i,n,r.slicePoints),this.sandbox.impactFrames?this.post.triggerDismantleImpact(s,.24):(this.post.addChromaPunch(1.55),this.post.addFlash(.28)),this.triggerHitstop(.115),this.addCameraShake(r.slicedCount>0||l?1.85:1.35),this.audio.playDismantleRelease(r.slicedCount),l&&r.slicedCount>0?this.pushEpicNotice(`DISMANTLE · BOSS & ${r.slicedCount} MONOLITHS!`,"crimson",1.9):r.slicedCount>=2?this.pushEpicNotice(`DISMANTLE · ${r.slicedCount} MONOLITHS SEVERED!`,"crimson",1.8):l?this.pushEpicNotice("DISMANTLE · SEVERED!","crimson",1.7):r.slicedCount===1?this.pushEpicNotice("DISMANTLE · MONOLITH SPLIT!","crimson",1.65):this.pushEpicNotice("DISMANTLE","crimson",1.3)}triggerHitstop(e){this.hitstopTimer=Math.max(this.hitstopTimer,e)}addCameraShake(e){this.cameraShake=Math.min(2.6,this.cameraShake+e)}pushEpicNotice(e,t="cyan",i=1.65){this.epicNoticeSeq++,this.epicNotice={id:this.epicNoticeSeq,text:e,tone:t},this.epicNoticeTimer=i}handleResize=()=>{const e=this.renderer.domElement.parentElement,t=e?.clientWidth||window.innerWidth,i=e?.clientHeight||window.innerHeight,n=this.getEffectiveDpr(this.sandbox.graphicsQuality);this.camera.aspect=t/i,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(n),this.renderer.setSize(t,i),this.post.resize(Math.floor(t*n),Math.floor(i*n))};loop=e=>{this.rafId=requestAnimationFrame(this.loop);const t=Math.min(.04,Math.max(5e-4,(e-this.lastTime)/1e3));this.lastTime=e,this.fpsFrames++,this.fpsAccum+=t,this.fpsAccum>=.4&&(this.currentFps=Math.round(this.fpsFrames/this.fpsAccum),this.fpsFrames=0,this.fpsAccum=0),this.input.wasKeyPressed("KeyR")&&this.resetMatch(),this.input.wasKeyPressed("KeyT")&&this.input.isPlayActive&&(this.sandbox.slowMo=!this.sandbox.slowMo),this.input.wasKeyPressed("Tab")&&this.input.isPlayActive&&(this.sandbox.targetLock=!this.sandbox.targetLock),this.input.wasKeyPressed("KeyV")&&this.input.isPlayActive&&this.toggleFirstPerson(),this.input.wasDeckSwapPressed()&&this.input.isPlayActive&&this.swapGrimoireDeck(),this.post.update(t),this.cameraShake=Math.max(0,this.cameraShake-t*4.2),this.epicNoticeTimer>0&&(this.epicNoticeTimer=Math.max(0,this.epicNoticeTimer-t),this.epicNoticeTimer<=0&&(this.epicNotice=null));let i=t;if(this.hitstopTimer>0?(this.hitstopTimer=Math.max(0,this.hitstopTimer-t),i=0,this.hitstopTimer<=0&&(this.player.releaseQueuedLaunch(),this.boss.releaseQueuedLaunch(),i=t)):this.perfectDodgeSlowTimer>0?(this.perfectDodgeSlowTimer=Math.max(0,this.perfectDodgeSlowTimer-t),i=t*.28):this.player.isBlinkAiming()?i=t*.22:this.sandbox.slowMo&&(i=t*.34),this.post.setBlinkAimTint(this.player.isBlinkAiming()?1:0),this.blinkFovPunch=Math.max(0,this.blinkFovPunch-t*72),i>0&&this.world.update(i),this.input.isPlayActive){const n=this.sandbox.firstPerson&&!this.projectiles.isBeamClashActive();if(this.player.setFirstPersonVisualMode(n),this.matchStatus==="playing"){if(this.duelTime+=t,i>0){this.player.update(i,t,this.input,this.camera,this.boss.pos,!this.boss.isDefeated(),this.sandbox),this.boss.update(i,this.camera.position,this.player.pos,this.player.vel,this.sandbox);const s=this.input.isFireHeld()||this.input.isBeamChargeHeld(),o=this.input.wasClashTapPressed(),r=this.sandbox.bossDifficulty==="hyper"?1.24:this.sandbox.bossDifficulty==="zen"?.78:1,l=this.projectiles.stepBeamClash(i,s,o,this.boss.phase,this.player.pos,this.boss.pos,r);l.justStarted&&(this.addCameraShake(1.15),this.post.addChromaPunch(1.1),this.post.addFlash(.24)),l.active&&(this.cameraShake=Math.max(this.cameraShake,.32)),l.outcome!=="none"&&(l.outcome==="player_win"?(this.beamClashWins++,this.pushEpicNotice("CLASH VICTORY!","gold",1.85)):l.outcome==="draw"&&this.pushEpicNotice("BEAM CLASH DRAW!","cyan",1.5),this.audio.playBeamClashFinish(l.outcome==="player_win"),this.player.onBeamClashOutcome(l.outcome,l.clashPoint,this.boss.pos,this.sandbox),this.boss.onBeamClashOutcome(l.outcome,l.clashPoint,this.player.pos)),this.player.interceptIncomingBeamsImmediate(this.sandbox),this.projectiles.update(i,this.camera.position,this.player.pos,this.boss.pos,this.blinkVfx.getActiveDecoyPosition(),()=>{this.blinkVfx.shatterDecoy(),this.audio.playDecoyShatter(),this.pushEpicNotice("DECOY BAITED!","violet",1.25)})}this.boss.isDefeated()?this.matchStatus="victory":this.player.hp<=0&&(this.matchStatus="defeat",this.explosions.spawn(this.player.pos,9.5,1),this.audio.playExplosion(1.6),this.triggerImpactFrame("halftone",.17,this.player.pos))}else i>0&&(this.projectiles.update(i*.45,this.camera.position,this.player.pos,this.boss.pos),this.audio.updateWind(0));i>0&&(this.destruction.update(i),this.monolithSlicer.update(i),this.hexShields.update(i),this.explosions.update(i,this.camera.position),this.sonicBooms.update(i),this.dismantleVfx.update(i),this.blinkVfx.update(t,this.camera.position)),this.updateCamera(t,!0)}else{this.player.setFirstPersonVisualMode(!1),this.demoOrbitTime+=t,this.boss.syncIdleVisuals(t,this.player.pos),this.destruction.update(t),this.monolithSlicer.update(t),this.hexShields.update(t),this.explosions.update(t,this.camera.position),this.sonicBooms.update(t),this.dismantleVfx.update(t),this.blinkVfx.update(t,this.camera.position),this.audio.updateWind(0);const n=Math.sin(this.demoOrbitTime*.25)*.24,s=this.camera.aspect<1?24:21;this.camera.position.set(this.player.pos.x+Math.sin(n)*s,this.player.pos.y+6.8+Math.sin(this.demoOrbitTime*.5)*.6,this.player.pos.z+Math.cos(n)*s),this.camera.lookAt(0,17,-28),this.post.setSpeedLines(0)}this.post.render(this.scene,this.camera),this.input.endFrame(),this.onHudUpdate?.({playerHp:this.player.hp,playerMaxHp:this.player.maxHp,playerMana:this.player.mana,playerMaxMana:this.player.maxMana,dashCooldownRatio:this.player.getDashCooldownRatio(),salvoCooldownRatio:this.player.getSalvoCooldownRatio(),salvoActive:this.player.isSalvoActive(),blinkCooldownRatio:this.player.getBlinkCooldownRatio(),blinkCharges:this.player.getBlinkCharges(),blinkMaxCharges:this.player.getBlinkMaxCharges(),isFlying:this.player.isFlying(),isSliding:this.player.isSliding(),beamChargeRatio:this.player.getHeavyChargeRatio(),playerLaunched:this.player.isLaunched(),nearWallForKick:this.player.nearWallForKick,perfectDodgeTimer:this.player.perfectDodgeTimer,beamClashActive:this.projectiles.isBeamClashActive(),beamClashProgress:this.projectiles.getBeamClashProgress(),autoDeflectCount:this.player.autoDeflectCount,perfectDodgeCount:this.player.perfectDodgeCount,wallKickCount:this.player.wallKickCount,beamClashWins:this.beamClashWins,duelTime:this.duelTime,bossDifficulty:this.sandbox.bossDifficulty,speed:Math.round(this.player.vel.length()),bossHp:this.boss.hp,bossMaxHp:this.boss.maxHp,bossPhase:this.boss.phase,bossStateLabel:this.boss.stateLabel,bossTelegraphWarning:this.boss.isTelegraphingBigAttack,matchStatus:this.matchStatus,fps:this.currentFps,locked:this.input.isPlayActive,targetLock:this.sandbox.targetLock,firstPerson:this.sandbox.firstPerson,ragdollCamera:this.sandbox.ragdollCamera,slowMo:this.sandbox.slowMo,autoDefense:this.sandbox.autoDefense,epicNotice:this.epicNotice,grimoire:this.grimoire.buildActiveHudSnapshot()})};updateCamera(e,t,i=!1){const n=this.player.getCameraForward(),s=this.player.getCameraRight(),o=this.player.vel.length(),r=this.player.isLaunched(),l=this.projectiles.isBeamClashActive(),c=this.camera.aspect<.95,h=this.sandbox.firstPerson&&!l,u=this.sandbox.baseFov,d=h?Math.min(112,u+(c?12:8)):Math.min(108,u+(c?4:0)),f=r?(this.player.launchHeavy?14:8)*Math.max(0,1-this.player.launchElapsed*.9):0,g=l?6:0,v=h?G.clamp((o-22)*.26,0,22):G.clamp((o-28)*.3,0,18),m=d+v+f+g+this.blinkFovPunch,p=G.lerp(this.currentFov,m,1-Math.exp(-9*e));Math.abs(p-this.currentFov)>.01&&(this.currentFov=p,this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix());const y=l?.62:G.clamp((o-(h?32:36))/48,0,1);if(this.post.setSpeedLines(y),h){this.fpBobTime+=e;const O=this.sandbox.ragdollCamera&&this.player.ragdollBlend>.005,q=O?this.player.ragdollBlend:0,V=G.clamp(1-o/42,0,1)*(1-q),$=Math.sin(this.fpBobTime*2.6)*.055*V,W=Math.cos(this.fpBobTime*1.3)*.03*V,ce=this.player.getFirstPersonCameraOffsetY()*(1-q),pe=G.lerp(.85,.28,q)+ce,ye=this.player.pos.clone().add(new x(0,pe+$,0)).addScaledVector(s,W),Ie=this.player.vel.dot(s);let ze=G.clamp(-Ie*.0021,-.105,.105);if(r&&!this.sandbox.ragdollCamera){const we=Math.max(0,1-this.player.launchElapsed*.65);ze=(Ie>=0?1:-1)*(this.player.launchHeavy?.28:.18)*we}this.fpCurrentRoll=i?ze:G.lerp(this.fpCurrentRoll,ze,1-Math.exp(-10.5*e)),this.currentCamPos.copy(ye),this.currentLookTarget.copy(ye).addScaledVector(n,58);const Z=ye.clone();let se=0,Me=0,te=0;if(t&&this.cameraShake>.005){const we=this.cameraShake*this.cameraShake;Z.x+=(Math.random()-.5)*we*.24,Z.y+=(Math.random()-.5)*we*.24,Z.z+=(Math.random()-.5)*we*.24,se=(Math.random()-.5)*we*.022,Me=(Math.random()-.5)*we*.022,te=(Math.random()-.5)*we*.036}const Ee=this.player.getFirstPersonPitchKick();this.camera.position.copy(Z),this.fpEulerTmp.set(G.clamp(this.player.pitch+Ee+Me,-1.42,1.42),this.player.yaw+se,this.fpCurrentRoll+te,"YXZ"),this.fpBaseQuat.setFromEuler(this.fpEulerTmp),O?(this.fpEulerTmp.set(Me*1.4,se*1.4,te*1.6,"YXZ"),this.fpShakeQuat.setFromEuler(this.fpEulerTmp),this.fpRagdollQuat.copy(this.player.ragdollQuat).multiply(this.fpShakeQuat),this.camera.quaternion.copy(this.fpBaseQuat).slerp(this.fpRagdollQuat,q)):this.camera.quaternion.copy(this.fpBaseQuat);return}this.fpCurrentRoll=0;const M=c?25:21.5,S=G.clamp((o-42)*.14,0,11.5),E=r?G.clamp(this.player.launchElapsed/.72,0,1):1,w=r?(this.player.launchHeavy?36:22)*(1-E*.25):0,C=M+S+w;this.currentCamDist=i?C:G.lerp(this.currentCamDist,C,1-Math.exp(-(r?4.2:5.4)*e));const R=r?4.8+(1-E)*4.2:4.4,b=this.player.pos.clone().add(new x(0,R,0)).addScaledVector(s,.35),_=n.clone().negate();let D,F;if(l){const O=this.boss.pos.clone().sub(this.player.pos),q=Math.max(12,O.length());O.divideScalar(q);const V=new x().crossVectors(O,new x(0,1,0));V.lengthSq()<.01&&V.set(1,0,0),V.normalize();const $=this.projectiles.clashPoint.clone(),W=this.player.pos.clone().lerp($,.36),ce=G.clamp(q*.36,18,34),pe=c?20:16;D=W.clone().addScaledVector(V,ce).addScaledVector(O,-pe).add(new x(0,6.5,0)),D.y<3.5&&(D.y=3.5),F=$.clone()}else{const O=this.world.raycast(b,_,this.currentCamDist),q=O?Math.max(5.5,O.distance-.85):this.currentCamDist;D=b.clone().addScaledVector(_,q),D.y<2.6&&(D.y=2.6),F=r?this.player.pos.clone().add(new x(0,1.4,0)).lerp(b.clone().addScaledVector(n,32),E*.22):b.clone().addScaledVector(n,58)}if(i)this.currentCamPos.copy(D),this.currentLookTarget.copy(F);else{let O=l?7.5:18;if(r){const V=this.player.launchHeavy?1.55:2.6;O=G.lerp(V,6.8,E*E)}const q=l?14:r?18:22;this.currentCamPos.lerp(D,1-Math.exp(-O*e)),this.currentLookTarget.lerp(F,1-Math.exp(-q*e))}const I=this.currentCamPos.clone();if(t&&this.cameraShake>.005){const O=this.cameraShake*this.cameraShake*.48;I.x+=(Math.random()-.5)*O,I.y+=(Math.random()-.5)*O,I.z+=(Math.random()-.5)*O}this.camera.position.copy(I),this.camera.lookAt(this.currentLookTarget)}dispose(){cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.handleResize),this.input.dispose(),this.post.dispose(),this.renderer.dispose()}}class av{container;grimoire;onActivateDeck;onPlaySfx;editingDeck="A";filterSlot="all";selectedSpellId="zoltraak_rapid";constructor(e,t,i,n){this.container=e,this.grimoire=t,this.onActivateDeck=i,this.onPlaySfx=n,this.editingDeck=t.getActiveDeckId(),this.grimoire.subscribe(()=>this.render()),this.container.addEventListener("click",this.handleClick),this.render()}syncEditingDeckToActive(){this.editingDeck=this.grimoire.getActiveDeckId(),this.render()}handleClick=e=>{const t=e.target?.closest("[data-g-action]");if(!t)return;const i=t.dataset.gAction;if(i==="select-deck"){const n=t.dataset.deck==="B"?"B":"A";this.editingDeck=n,this.onPlaySfx(n==="B"),this.render();return}if(i==="activate-deck"){const n=t.dataset.deck==="B"?"B":"A";this.editingDeck=n,this.onActivateDeck(n),this.render();return}if(i==="copy-deck"){const n=this.editingDeck==="A"?"B":"A";this.grimoire.copyDeck(this.editingDeck,n),this.onPlaySfx(n==="B");return}if(i==="reset-deck"){this.grimoire.resetDeck(this.editingDeck),this.onPlaySfx(this.editingDeck==="B");return}if(i==="focus-slot"){const n=t.dataset.slot;if(!n)return;this.filterSlot=this.filterSlot===n?"all":n;const o=this.grimoire.getDeck(this.editingDeck).slots[n];if(o)this.selectedSpellId=o;else{const r=rs.find(l=>l.slot===n);r&&(this.selectedSpellId=r.id)}this.render();return}if(i==="clear-slot"){e.stopPropagation();const n=t.dataset.slot;if(!n)return;this.grimoire.clearSlot(this.editingDeck,n),this.onPlaySfx(this.editingDeck==="B");return}if(i==="filter-slot"){const n=t.dataset.slot;if(!n)return;this.filterSlot=n;const s=this.getFilteredSpells();s.length>0&&!s.some(o=>o.id===this.selectedSpellId)&&(this.selectedSpellId=s[0].id),this.render();return}if(i==="select-spell"){const n=t.dataset.spell;if(!n||!(n in Ft))return;this.selectedSpellId=n,this.render();return}if(i==="toggle-equip"){const n=t.dataset.deck==="B"?"B":"A",s=t.dataset.spell;if(!s||!(s in Ft))return;this.grimoire.toggleSpellInDeck(n,s),this.onPlaySfx(n==="B")}};getFilteredSpells(){return this.filterSlot==="all"?rs:rs.filter(e=>e.slot===this.filterSlot)}render(){const e=this.grimoire.getState(),t=e.decks[this.editingDeck],i=this.editingDeck==="A"?"B":"A",n=e.activeDeck===this.editingDeck,s=this.getFilteredSpells(),o=Ft[this.selectedSpellId]??rs[0],r=e.decks.A,l=e.decks.B,c=r.slots[o.slot]===o.id,h=l.slots[o.slot]===o.id,u=["A","B"].map(M=>{const S=e.decks[M],E=Bn.filter(R=>S.slots[R]!==null).length,w=this.editingDeck===M,C=e.activeDeck===M;return`
          <button
            type="button"
            class="g-deck-tab ${w?"editing":""} ${M==="B"?"deck-b":"deck-a"}"
            data-g-action="select-deck"
            data-deck="${M}"
          >
            <div class="g-deck-tab-top">
              <span class="g-deck-name">${S.name}</span>
              ${C?'<span class="g-live-badge">● AKTIF</span>':'<span class="g-standby-badge">QUICK-SWAP</span>'}
            </div>
            <div class="g-deck-tab-sub">
              <span>${E}/4 Slot Terisi</span>
              <span class="g-deck-swap-hint">${M==="A"?"Cyan Resonance":"Eclipse Resonance"}</span>
            </div>
          </button>
        `}).join(""),d=Bn.map(M=>{const S=us[M],E=t.slots[M],w=E?Ft[E]:null,C=this.filterSlot===M,R=w!==null&&w.id===o.id;return`
        <div
          class="g-slot-card ${w?"filled":"empty"} ${C?"filtered":""} ${R?"viewing":""}"
          style="--slot-accent:${w?w.colorHex:S.accentHex}"
          data-g-action="focus-slot"
          data-slot="${M}"
          role="button"
          tabindex="0"
        >
          <div class="g-slot-head">
            <span class="g-slot-roman">${S.roman} · ${S.label}</span>
            ${w?`<button type="button" class="g-slot-clear" title="Kosongkan slot ini" data-g-action="clear-slot" data-slot="${M}">×</button>`:`<span class="g-slot-key">${S.mobileBtn}</span>`}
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
      `}).join(""),f=[{id:"all",label:"SEMUA"},...Bn.map(M=>({id:M,label:us[M].label}))].map(M=>`
        <button
          type="button"
          class="g-filter-pill ${this.filterSlot===M.id?"active":""}"
          data-g-action="filter-slot"
          data-slot="${M.id}"
        >${M.label}</button>`).join(""),g=s.map(M=>{const S=us[M.slot],E=r.slots[M.slot]===M.id,w=l.slots[M.slot]===M.id;return`
          <button
            type="button"
            class="g-spell-item ${M.id===o.id?"selected":""}"
            style="--spell-col:${M.colorHex};--spell-acc:${M.accentHex}"
            data-g-action="select-spell"
            data-spell="${M.id}"
          >
            <div class="g-spell-item-sigil">
              ${sa(M.sigilVariant,M.colorHex,M.accentHex)}
            </div>
            <div class="g-spell-item-main">
              <div class="g-spell-item-top">
                <span class="g-spell-item-name">${M.name}</span>
                <span class="g-spell-item-slot">${S.label}</span>
              </div>
              <div class="g-spell-item-meta">
                <span>${M.element}</span>
                <span>·</span>
                <span>${M.castType}</span>
              </div>
              <div class="g-spell-item-badges">
                ${E?'<span class="g-deck-pip pip-a">DECK A</span>':""}
                ${w?'<span class="g-deck-pip pip-b">DECK B</span>':""}
                ${!E&&!w?'<span class="g-deck-pip pip-none">TERBUKA</span>':""}
              </div>
            </div>
          </button>
        `}).join(""),v=us[o.slot],p=[{label:"DAYA HANCUR",value:o.stats.power},{label:"KECEPATAN",value:o.stats.speed},{label:"KONTROL",value:o.stats.control},{label:"STAGGER",value:o.stats.impact}].map(M=>`
        <div class="g-stat-row">
          <span class="g-stat-label">${M.label}</span>
          <div class="g-stat-track">
            <div class="g-stat-fill" style="width:${M.value}%"></div>
          </div>
          <span class="g-stat-num">${M.value}</span>
        </div>
      `).join(""),y=o.guide.mechanics.map(M=>`<li><span class="g-rune-bullet">✦</span><span>${M}</span></li>`).join("");this.container.innerHTML=`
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
            <div class="g-spell-list">${g}</div>
          </div>

          <!-- Right: Illuminated Spell Folio -->
          <div class="g-folio-col" style="--spell-col:${o.colorHex};--spell-acc:${o.accentHex}">
            <div class="g-folio-hero">
              <div class="g-folio-emblem">
                <div class="g-folio-halo"></div>
                ${sa(o.sigilVariant,o.colorHex,o.accentHex)}
              </div>
              <div class="g-folio-title-block">
                <div class="g-folio-kicker">${o.arcaneTitle}</div>
                <h2 class="g-folio-title">${o.name}</h2>
                <div class="g-folio-tags">
                  <span class="g-tag g-tag-slot">SLOT ${v.roman} · ${v.label}</span>
                  <span class="g-tag">${o.element}</span>
                  <span class="g-tag">${o.manaCostLabel}</span>
                  <span class="g-tag">${o.cooldownLabel}</span>
                </div>
              </div>
            </div>

            <p class="g-folio-summary">${o.summary}</p>

            <div class="g-folio-stats">${p}</div>

            <div class="g-folio-section">
              <h4>CARA MENGGUNAKAN</h4>
              <div class="g-usage-grid">
                <div class="g-usage-box">
                  <span class="g-usage-plat">PC · KEYBOARD / MOUSE</span>
                  <p>${o.guide.pc}</p>
                </div>
                <div class="g-usage-box">
                  <span class="g-usage-plat">HP · TOUCHSCREEN</span>
                  <p>${o.guide.mobile}</p>
                </div>
              </div>
            </div>

            <div class="g-folio-section">
              <h4>MEKANIK &amp; INTERAKSI PERTARUNGAN</h4>
              <ul class="g-mechanics-list">${y}</ul>
            </div>

            <div class="g-protip-box">
              <span class="g-protip-label">✦ TIPS DUEL</span>
              <span>${o.guide.proTip}</span>
            </div>

            <div class="g-equip-bar">
              <button
                type="button"
                class="g-equip-btn deck-a ${c?"equipped":""}"
                data-g-action="toggle-equip"
                data-deck="A"
                data-spell="${o.id}"
              >
                ${c?"✓ TERPASANG DI DECK A (LEPAS)":"+ PASANG KE DECK A"}
              </button>
              <button
                type="button"
                class="g-equip-btn deck-b ${h?"equipped":""}"
                data-g-action="toggle-equip"
                data-deck="B"
                data-spell="${o.id}"
              >
                ${h?"✓ TERPASANG DI DECK B (LEPAS)":"+ PASANG KE DECK B"}
              </button>
            </div>
          </div>
        </div>
      </div>
    `}}const ov=document.getElementById("game-root"),uh=document.getElementById("menu-overlay"),rv=uh.querySelector(".menu-card"),lv=document.getElementById("grimoire-root"),dh=document.getElementById("btn-play"),cv=document.getElementById("btn-reset"),hv=document.getElementById("btn-fullscreen"),uv=document.getElementById("btn-rematch"),dv=document.getElementById("boss-hp-fill"),fv=document.getElementById("boss-phase"),pv=document.getElementById("boss-state"),aa=document.getElementById("beam-warning"),fc=document.getElementById("launch-warning"),mv=document.getElementById("perfect-dodge-badge"),mo=document.getElementById("epic-notify"),gv=document.getElementById("clash-bar-wrap"),vv=document.getElementById("clash-fill-player"),xv=document.getElementById("reticle-charge"),yv=document.getElementById("player-hp-fill"),Mv=document.getElementById("player-hp-text"),Sv=document.getElementById("player-mana-fill"),_v=document.getElementById("player-mana-text"),An=document.getElementById("pill-mode"),pc=document.getElementById("pill-autodef"),or=document.getElementById("btn-hud-pov"),rr=document.getElementById("btn-hud-lock"),bv=document.getElementById("btn-hud-reset"),wv=document.getElementById("btn-hud-menu"),lr=document.getElementById("hud-dock-deck-btn"),Tv=document.getElementById("hud-dock-deck-label"),Av=document.getElementById("gdock-slot-primary"),Ev=document.getElementById("gdock-slot-heavy"),Cv=document.getElementById("gdock-slot-signature"),Rv=document.getElementById("gdock-slot-utility"),Pv=document.getElementById("gdock-label-primary"),Dv=document.getElementById("gdock-label-heavy"),kv=document.getElementById("gdock-label-signature"),Lv=document.getElementById("gdock-label-utility"),Li=document.getElementById("gdock-stat-salvo"),En=document.getElementById("gdock-stat-blink"),oa=document.getElementById("gdock-stat-dash"),mc=document.getElementById("match-banner"),gc=document.getElementById("banner-rank"),ra=document.getElementById("banner-title"),vc=document.getElementById("banner-sub"),Iv=document.getElementById("stat-end-time"),Bv=document.getElementById("stat-end-deflects"),Fv=document.getElementById("stat-end-dodges"),Uv=document.getElementById("stat-end-wallkicks"),Nv=document.getElementById("stat-end-clashes"),Ov=document.getElementById("stat-end-hp"),fh=document.getElementById("diff-zen"),ph=document.getElementById("diff-normal"),mh=document.getElementById("diff-hyper"),gh=document.getElementById("theme-daylight"),vh=document.getElementById("theme-sunset"),xh=document.getElementById("theme-eclipse"),Br=document.getElementById("pov-third"),Fr=document.getElementById("pov-first"),Ur=document.getElementById("gfx-high"),Nr=document.getElementById("gfx-balanced"),Or=document.getElementById("gfx-lite"),cr=document.getElementById("tab-btn-visual"),hr=document.getElementById("tab-btn-grimoire"),ur=document.getElementById("tab-btn-controls"),zv=document.getElementById("tab-panel-visual"),Vv=document.getElementById("tab-panel-grimoire"),Gv=document.getElementById("tab-panel-controls"),dr=document.getElementById("slider-sens"),yh=document.getElementById("val-sens"),fr=document.getElementById("slider-fov"),Mh=document.getElementById("val-fov"),Hv=document.getElementById("touch-ui"),ls=document.getElementById("touch-left-zone"),cs=document.getElementById("touch-look-zone"),Si=document.getElementById("joy-base"),go=document.getElementById("joy-knob"),Ii=document.getElementById("tbtn-fire"),Wv=document.getElementById("tbtn-fire-label"),gs=document.getElementById("tbtn-dash"),xc=document.getElementById("tbtn-dash-label"),oi=document.getElementById("tbtn-salvo"),la=document.getElementById("tbtn-salvo-label"),ds=document.getElementById("tbtn-blink"),vo=document.getElementById("tbtn-blink-label"),vs=document.getElementById("tbtn-deck"),Xv=document.getElementById("tbtn-deck-sub"),ga=document.getElementById("tbtn-beam"),qv=document.getElementById("tbtn-beam-label"),Yv=document.getElementById("tbtn-up"),Kv=document.getElementById("tbtn-down"),$v=document.getElementById("tbtn-up-label"),jv=document.getElementById("tbtn-down-label"),va=document.getElementById("opt-touch"),qn=document.getElementById("opt-fpv"),wa=document.getElementById("opt-ragdoll"),_s=document.getElementById("opt-lock"),yc=document.getElementById("opt-autodef"),Mc=document.getElementById("opt-infmana"),Sc=document.getElementById("opt-godmode"),_c=document.getElementById("opt-boss"),bc=document.getElementById("opt-impact"),wc=document.getElementById("opt-mute"),Tc=["","PHASE I","PHASE II","PHASE III"],Zv=138.2;let Ac=0;function Sh(a){const e=a&&he.sandbox.showTouchControls;Hv.classList.toggle("hidden",!e)}function Jv(a){const e=Math.max(0,Math.min(100,a.bossHp/a.bossMaxHp*100));dv.style.width=`${e.toFixed(1)}%`,fv.textContent=Tc[a.bossPhase],pv.textContent=a.bossStateLabel,aa.classList.toggle("hidden",!a.bossTelegraphWarning||a.beamClashActive||a.matchStatus!=="playing"),a.bossTelegraphWarning&&(a.bossStateLabel.includes("CAGE")?aa.textContent="⚠ CROSS-LASER CAGE — DASH KELUAR!":a.bossStateLabel.includes("SKYFALL")?aa.textContent="⚠ SKYFALL METEOR RAIN — HINDARI LANGIT!":aa.textContent="⚠ CATACLYSM BLAST — AIR-DASH!"),fc.classList.toggle("hidden",!a.playerLaunched||a.matchStatus!=="playing"),a.playerLaunched&&(fc.textContent=a.nearWallForKick?"DEKAT DINDING — TEKAN DASH UNTUK WALL-KICK!":"TERHEMPAS — TEKAN DASH UNTUK RECOVERY!"),mv.classList.toggle("hidden",a.perfectDodgeTimer<=0||a.beamClashActive||a.matchStatus!=="playing");const t=a.epicNotice!==null&&a.matchStatus==="playing";if(mo.classList.toggle("hidden",!t),a.epicNotice&&a.epicNotice.id!==Ac&&(Ac=a.epicNotice.id,mo.textContent=a.epicNotice.text,mo.className=`epic-notify tone-${a.epicNotice.tone}`),ga.classList.toggle("overcharged",a.perfectDodgeTimer>0),gv.classList.toggle("hidden",!a.beamClashActive||a.matchStatus!=="playing"),a.beamClashActive){const u=Math.max(0,Math.min(100,a.beamClashProgress*100));vv.style.width=`${u.toFixed(1)}%`}const i=Math.max(0,Math.min(100,a.playerHp/a.playerMaxHp*100));yv.style.width=`${i.toFixed(1)}%`,Mv.textContent=`${Math.ceil(a.playerHp)}`;const n=Math.max(0,Math.min(100,a.playerMana/a.playerMaxMana*100));Sv.style.width=`${n.toFixed(1)}%`,_v.textContent=`${Math.round(a.playerMana)}`;const s=Zv*(1-a.beamChargeRatio);xv.setAttribute("stroke-dashoffset",s.toFixed(1)),a.isFlying?(An.textContent="FLIGHT",An.className="pill pill-flight"):a.isSliding?(An.textContent="SLIDE",An.className="pill pill-slide"):(An.textContent="GROUND · +50% MP",An.className="pill pill-ground"),pc.textContent=a.autoDefense?"HEX ON":"HEX OFF",pc.className=a.autoDefense?"pill pill-cyan":"pill pill-dim",$v.textContent=a.isFlying?"NAIK":"JUMP",jv.textContent=a.isFlying?"TURUN":"SLIDE",or.classList.toggle("active",a.firstPerson),or.textContent=a.firstPerson?"1ST":"3RD",qn.checked=a.firstPerson,wa.checked=a.ragdollCamera,Br.classList.toggle("active",!a.firstPerson),Fr.classList.toggle("active",a.firstPerson),rr.classList.toggle("active",a.targetLock),rr.textContent=a.targetLock?"LOCK":"FREE",_s.checked=a.targetLock;const o=a.grimoire,r=o.activeDeck==="B";lr.classList.toggle("deck-a",!r),lr.classList.toggle("deck-b",r),Tv.textContent=`DECK ${o.activeDeck}`,vs.classList.toggle("deck-a",!r),vs.classList.toggle("deck-b",r),Xv.textContent=o.activeDeck;const l=(u,d,f)=>{u.classList.toggle("sealed",!f.equipped),u.style.setProperty("--slot-col",f.colorHex),d.textContent=f.shortLabel};l(Av,Pv,o.slots.primary),l(Ev,Dv,o.slots.heavy),l(Cv,kv,o.slots.signature),l(Rv,Lv,o.slots.utility),Ii.classList.toggle("sealed",!o.slots.primary.equipped),Wv.textContent=o.slots.primary.shortLabel,ga.classList.toggle("sealed",!o.slots.heavy.equipped),ga.classList.toggle("dismantle-mode",o.slots.heavy.spellId==="dismantle"),qv.textContent=o.slots.heavy.shortLabel;const c=o.slots.signature.equipped;if(oi.classList.toggle("sealed",!c),!c)Li.textContent="--",Li.className="gdock-badge on-cd",oi.classList.remove("cooldown","active-salvo"),la.textContent="SEALED";else if(a.salvoActive)Li.textContent="FIRE",Li.className="gdock-badge active-hot",oi.classList.remove("cooldown"),oi.classList.add("active-salvo"),la.textContent="FIRE!";else if(a.salvoCooldownRatio<=.01)Li.textContent="RDY",Li.className="gdock-badge",oi.classList.remove("cooldown","active-salvo"),la.textContent=o.slots.signature.shortLabel;else{const u=Math.round((1-a.salvoCooldownRatio)*100);Li.textContent=`${u}%`,Li.className="gdock-badge on-cd",oi.classList.add("cooldown"),oi.classList.remove("active-salvo"),la.textContent=`${u}%`}const h=o.slots.utility.equipped;if(ds.classList.toggle("sealed",!h),!h)En.textContent="--",En.className="gdock-badge on-cd",ds.classList.remove("cooldown"),vo.textContent="SEALED";else if(a.blinkCharges>0)En.textContent=`${a.blinkCharges}/${a.blinkMaxCharges}`,En.className="gdock-badge",ds.classList.remove("cooldown"),vo.textContent=`${o.slots.utility.shortLabel} ${a.blinkCharges}`;else{const u=Math.round((1-a.blinkCooldownRatio)*100);En.textContent=`${u}%`,En.className="gdock-badge on-cd",ds.classList.add("cooldown"),vo.textContent=`${u}%`}if(a.dashCooldownRatio<=.01)oa.textContent="RDY",oa.className="gdock-badge",gs.classList.remove("cooldown"),xc.textContent="DASH";else{const u=Math.round((1-a.dashCooldownRatio)*100);oa.textContent=`${u}%`,oa.className="gdock-badge on-cd",gs.classList.add("cooldown"),xc.textContent=`${u}%`}if(a.matchStatus==="playing")mc.classList.add("hidden");else{mc.classList.remove("hidden");const u=Math.floor(a.duelTime/60),d=Math.floor(a.duelTime%60),f=Math.floor(a.duelTime%1*10),g=`${String(u).padStart(2,"0")}:${String(d).padStart(2,"0")}.${f}`,v=Math.round(i);Iv.textContent=g,Bv.textContent=`${a.autoDeflectCount}`,Fv.textContent=`${a.perfectDodgeCount}`,Uv.textContent=`${a.wallKickCount}`,Nv.textContent=`${a.beamClashWins}`,Ov.textContent=`${v}%`;const m=a.perfectDodgeCount*8+a.beamClashWins*14+a.wallKickCount*5+Math.min(15,a.autoDeflectCount*.4),p=a.bossDifficulty==="hyper"?10:a.bossDifficulty==="zen"?-6:0;let y="C";if(a.matchStatus==="victory"){const M=Math.max(0,Math.min(25,25-Math.max(0,a.duelTime-35)*.25)),S=v*.45+M+m+p;y=S>=82?"S":S>=64?"A":S>=46?"B":"C",ra.textContent="VICTORY",ra.className="banner-title",vc.textContent=`Archmage dikalahkan · Mode ${a.bossDifficulty.toUpperCase()}`}else y=a.bossPhase===3&&m>=22?"B":"C",ra.textContent="SHATTERED",ra.className="banner-title defeat",vc.textContent=`Gugur di ${Tc[a.bossPhase]} · Ketuk REMATCH atau tekan R`;gc.textContent=y,gc.className=`banner-rank rank-${y.toLowerCase()}`}}const he=new sv(ov,Jv,a=>{uh.classList.toggle("hidden",a),dh.textContent=a?"LANJUTKAN DUEL":"LANJUTKAN / MULAI DUEL",Sh(a)});va.checked=he.sandbox.showTouchControls;qn.checked=he.sandbox.firstPerson;wa.checked=he.sandbox.ragdollCamera;_s.checked=he.sandbox.targetLock;const Qv=new av(lv,he.grimoire,a=>{he.audio.unlock(),he.setActiveGrimoireDeck(a)},a=>{he.audio.unlock(),he.audio.playGrimoireSwap(a)}),zr=a=>{const e=a==="visual",t=a==="grimoire",i=a==="controls";cr.classList.toggle("active",e),cr.setAttribute("aria-selected",String(e)),zv.classList.toggle("active",e),hr.classList.toggle("active",t),hr.setAttribute("aria-selected",String(t)),Vv.classList.toggle("active",t),ur.classList.toggle("active",i),ur.setAttribute("aria-selected",String(i)),Gv.classList.toggle("active",i),rv.classList.toggle("grimoire-wide",t),t&&Qv.syncEditingDeckToActive()};cr.addEventListener("click",()=>zr("visual"));hr.addEventListener("click",()=>zr("grimoire"));ur.addEventListener("click",()=>zr("controls"));dh.addEventListener("click",()=>{he.startPlay()});cv.addEventListener("click",()=>{he.resetMatch(),he.startPlay()});uv.addEventListener("click",()=>{he.resetMatch()});hv.addEventListener("click",()=>{const a=document.documentElement;document.fullscreenElement?document.exitFullscreen?.().catch?.(()=>{}):(a.requestFullscreen?.()??a.webkitRequestFullscreen?.())?.catch?.(()=>{})});lr.addEventListener("click",a=>{a.stopPropagation(),he.audio.unlock(),he.swapGrimoireDeck()});or.addEventListener("click",a=>{a.stopPropagation(),he.toggleFirstPerson(),qn.checked=he.sandbox.firstPerson});rr.addEventListener("click",a=>{a.stopPropagation(),he.sandbox.targetLock=!he.sandbox.targetLock,_s.checked=he.sandbox.targetLock});bv.addEventListener("click",a=>{a.stopPropagation(),he.resetMatch()});wv.addEventListener("click",a=>{a.stopPropagation(),he.pausePlay()});va.addEventListener("change",()=>{he.sandbox.showTouchControls=va.checked,he.input.isTouchMode=va.checked,Sh(he.input.isPlayActive)});qn.addEventListener("change",()=>{he.setFirstPerson(qn.checked)});wa.addEventListener("change",()=>{he.sandbox.ragdollCamera=wa.checked});_s.addEventListener("change",()=>{he.sandbox.targetLock=_s.checked});yc.addEventListener("change",()=>{he.sandbox.autoDefense=yc.checked});Mc.addEventListener("change",()=>{he.sandbox.infiniteMana=Mc.checked});Sc.addEventListener("change",()=>{he.sandbox.godMode=Sc.checked});_c.addEventListener("change",()=>{he.sandbox.bossActive=_c.checked});bc.addEventListener("change",()=>{he.sandbox.impactFrames=bc.checked});wc.addEventListener("change",()=>{he.audio.setMuted(wc.checked)});const Vr=a=>{he.sandbox.bossDifficulty=a,fh.classList.toggle("active",a==="zen"),ph.classList.toggle("active",a==="normal"),mh.classList.toggle("active",a==="hyper")};fh.addEventListener("click",()=>Vr("zen"));ph.addEventListener("click",()=>Vr("normal"));mh.addEventListener("click",()=>Vr("hyper"));const Gr=a=>{he.setArenaTheme(a),gh.classList.toggle("active",a==="daylight"),vh.classList.toggle("active",a==="sunset"),xh.classList.toggle("active",a==="eclipse")};gh.addEventListener("click",()=>Gr("daylight"));vh.addEventListener("click",()=>Gr("sunset"));xh.addEventListener("click",()=>Gr("eclipse"));const _h=a=>{he.setFirstPerson(a),qn.checked=a,Br.classList.toggle("active",!a),Fr.classList.toggle("active",a)};Br.addEventListener("click",()=>_h(!1));Fr.addEventListener("click",()=>_h(!0));const Hr=a=>{he.setGraphicsQuality(a),Ur.classList.toggle("active",a==="high"),Nr.classList.toggle("active",a==="balanced"),Or.classList.toggle("active",a==="lite")};Ur.addEventListener("click",()=>Hr("high"));Nr.addEventListener("click",()=>Hr("balanced"));Or.addEventListener("click",()=>Hr("lite"));Ur.classList.toggle("active",he.sandbox.graphicsQuality==="high");Nr.classList.toggle("active",he.sandbox.graphicsQuality==="balanced");Or.classList.toggle("active",he.sandbox.graphicsQuality==="lite");dr.value=he.sandbox.cameraSensitivity.toFixed(1);yh.textContent=`${he.sandbox.cameraSensitivity.toFixed(1)}x`;dr.addEventListener("input",()=>{const a=parseFloat(dr.value);he.setCameraSensitivity(a),yh.textContent=`${a.toFixed(1)}x`});fr.value=String(he.sandbox.baseFov);Mh.textContent=`${he.sandbox.baseFov}°`;fr.addEventListener("input",()=>{const a=Math.round(parseFloat(fr.value));he.setBaseFov(a),Mh.textContent=`${a}°`});function ca(a,e){try{a.setPointerCapture(e)}catch{}}function ex(){let a=null,e=0,t=0;const i=46,n=()=>{a=null,he.input.virtualMoveX=0,he.input.virtualMoveY=0,Si.classList.remove("active"),Si.style.left="",Si.style.top="",Si.style.bottom="",go.style.transform="translate(0px, 0px)"};ls.addEventListener("pointerdown",g=>{if(a!==null)return;g.preventDefault(),he.audio.unlock(),ca(ls,g.pointerId),a=g.pointerId,e=g.clientX,t=g.clientY;const v=Si.offsetWidth*.5||58,m=Math.max(v+8,Math.min(window.innerWidth*.45,e)),p=Math.max(v+80,Math.min(window.innerHeight-v-10,t));e=m,t=p,Si.style.left=`${m-v}px`,Si.style.top=`${p-v}px`,Si.style.bottom="auto",Si.classList.add("active"),go.style.transform="translate(0px, 0px)"}),ls.addEventListener("pointermove",g=>{if(g.pointerId!==a)return;g.preventDefault();const v=g.clientX-e,m=g.clientY-t,p=Math.hypot(v,m),y=Math.min(p,i),M=Math.atan2(m,v),S=Math.cos(M)*y,E=Math.sin(M)*y;go.style.transform=`translate(${S.toFixed(1)}px, ${E.toFixed(1)}px)`,y/i<.08?(he.input.virtualMoveX=0,he.input.virtualMoveY=0):(he.input.virtualMoveX=S/i,he.input.virtualMoveY=-E/i)}),ls.addEventListener("pointerup",g=>{g.pointerId===a&&n()}),ls.addEventListener("pointercancel",g=>{g.pointerId===a&&n()});let s=null,o=0,r=0;cs.addEventListener("pointerdown",g=>{s===null&&(g.preventDefault(),he.audio.unlock(),ca(cs,g.pointerId),s=g.pointerId,o=g.clientX,r=g.clientY)}),cs.addEventListener("pointermove",g=>{if(g.pointerId!==s)return;g.preventDefault();const v=g.clientX-o,m=g.clientY-r;o=g.clientX,r=g.clientY,he.input.addTouchLookDelta(v,m)});const l=g=>{g.pointerId===s&&(s=null)};cs.addEventListener("pointerup",l),cs.addEventListener("pointercancel",l);let c=null,h=0,u=0;Ii.addEventListener("pointerdown",g=>{g.preventDefault(),g.stopPropagation(),he.audio.unlock(),ca(Ii,g.pointerId),c=g.pointerId,h=g.clientX,u=g.clientY,he.input.virtualFire=!0,he.input.triggerVirtualClashTap(),Ii.classList.add("pressed")}),Ii.addEventListener("pointermove",g=>{if(g.pointerId!==c)return;g.preventDefault();const v=g.clientX-h,m=g.clientY-u;h=g.clientX,u=g.clientY,he.input.addTouchLookDelta(v*.85,m*.85)});const d=g=>{g.pointerId===c&&(c=null,he.input.virtualFire=!1,Ii.classList.remove("pressed"))};Ii.addEventListener("pointerup",d),Ii.addEventListener("pointercancel",d);const f=(g,v,m)=>{let p=null;g.addEventListener("pointerdown",M=>{M.preventDefault(),M.stopPropagation(),he.audio.unlock(),ca(g,M.pointerId),p=M.pointerId,g.classList.add("pressed"),v()});const y=M=>{M.pointerId===p&&(p=null,g.classList.remove("pressed"),m())};g.addEventListener("pointerup",y),g.addEventListener("pointercancel",y)};f(ga,()=>{he.input.virtualBeam=!0,he.input.triggerVirtualClashTap()},()=>{he.input.virtualBeam=!1}),f(Yv,()=>{he.input.virtualAltY=1,he.input.triggerVirtualJump()},()=>{he.input.virtualAltY>0&&(he.input.virtualAltY=0)}),f(Kv,()=>{he.input.virtualAltY=-1},()=>{he.input.virtualAltY<0&&(he.input.virtualAltY=0)}),gs.addEventListener("pointerdown",g=>{g.preventDefault(),g.stopPropagation(),he.audio.unlock(),gs.classList.add("pressed"),he.input.triggerVirtualDash(),window.setTimeout(()=>gs.classList.remove("pressed"),120)}),oi.addEventListener("pointerdown",g=>{g.preventDefault(),g.stopPropagation(),he.audio.unlock(),oi.classList.add("pressed"),he.input.triggerVirtualSalvo(),window.setTimeout(()=>oi.classList.remove("pressed"),140)}),f(ds,()=>{he.input.virtualBlinkHeld=!0,he.input.triggerVirtualBlink()},()=>{he.input.virtualBlinkHeld=!1}),vs.addEventListener("pointerdown",g=>{g.preventDefault(),g.stopPropagation(),he.audio.unlock(),vs.classList.add("pressed"),he.input.triggerVirtualDeckSwap(),window.setTimeout(()=>vs.classList.remove("pressed"),140)})}ex();window.__hean=he;
