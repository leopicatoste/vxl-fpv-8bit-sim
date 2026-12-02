var kl=Object.defineProperty;var Gl=(o,t,e)=>t in o?kl(o,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[t]=e;var y=(o,t,e)=>Gl(o,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=e(n);fetch(n.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ya="170",Vl=0,Fa=1,Hl=2,Wl=0,Kr=1,Xl=2,bi=3,Gi=0,ke=1,ii=2,zi=0,Cn=1,Ua=2,Na=3,Oa=4,Yl=5,en=100,ql=101,Zl=102,$l=103,Kl=104,jl=200,Jl=201,Ql=202,tc=203,Do=204,Io=205,ec=206,ic=207,nc=208,sc=209,oc=210,ac=211,rc=212,lc=213,cc=214,Bo=0,Fo=1,Uo=2,Dn=3,No=4,Oo=5,zo=6,ko=7,jr=0,hc=1,dc=2,ki=0,uc=1,fc=2,pc=3,mc=4,gc=5,xc=6,vc=7,Jr=300,In=301,Bn=302,Go=303,Vo=304,Ys=306,jn=1e3,sn=1001,Ho=1002,Be=1003,Mc=1004,rs=1005,xi=1006,Qs=1007,on=1008,vi=1009,Qr=1010,tl=1011,Jn=1012,_a=1013,rn=1014,Ti=1015,es=1016,wa=1017,Sa=1018,Fn=1020,el=35902,il=1021,nl=1022,ui=1023,sl=1024,ol=1025,Rn=1026,Un=1027,al=1028,ba=1029,rl=1030,Ta=1031,Ea=1033,Us=33776,Ns=33777,Os=33778,zs=33779,Wo=35840,Xo=35841,Yo=35842,qo=35843,Zo=36196,$o=37492,Ko=37496,jo=37808,Jo=37809,Qo=37810,ta=37811,ea=37812,ia=37813,na=37814,sa=37815,oa=37816,aa=37817,ra=37818,la=37819,ca=37820,ha=37821,ks=36492,da=36494,ua=36495,ll=36283,fa=36284,pa=36285,ma=36286,yc=3200,_c=3201,cl=0,wc=1,Oi="",Ze="srgb",On="srgb-linear",qs="linear",he="srgb",un=7680,za=519,Sc=512,bc=513,Tc=514,hl=515,Ec=516,Ac=517,Cc=518,Rc=519,ka=35044,Ga="300 es",Ei=2e3,Vs=2001;class zn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const n=this._listeners[t];if(n!==void 0){const s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,t);t.target=null}}}const Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Va=1234567;const Pn=Math.PI/180,Qn=180/Math.PI;function kn(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Oe[o&255]+Oe[o>>8&255]+Oe[o>>16&255]+Oe[o>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]).toLowerCase()}function Xe(o,t,e){return Math.max(t,Math.min(e,o))}function Aa(o,t){return(o%t+t)%t}function Pc(o,t,e,i,n){return i+(o-t)*(n-i)/(e-t)}function Lc(o,t,e){return o!==t?(e-o)/(t-o):0}function Kn(o,t,e){return(1-e)*o+e*t}function Dc(o,t,e,i){return Kn(o,t,1-Math.exp(-e*i))}function Ic(o,t=1){return t-Math.abs(Aa(o,t*2)-t)}function Bc(o,t,e){return o<=t?0:o>=e?1:(o=(o-t)/(e-t),o*o*(3-2*o))}function Fc(o,t,e){return o<=t?0:o>=e?1:(o=(o-t)/(e-t),o*o*o*(o*(o*6-15)+10))}function Uc(o,t){return o+Math.floor(Math.random()*(t-o+1))}function Nc(o,t){return o+Math.random()*(t-o)}function Oc(o){return o*(.5-Math.random())}function zc(o){o!==void 0&&(Va=o);let t=Va+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function kc(o){return o*Pn}function Gc(o){return o*Qn}function Vc(o){return(o&o-1)===0&&o!==0}function Hc(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function Wc(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function Xc(o,t,e,i,n){const s=Math.cos,a=Math.sin,r=s(e/2),c=a(e/2),h=s((t+i)/2),l=a((t+i)/2),u=s((t-i)/2),f=a((t-i)/2),d=s((i-t)/2),p=a((i-t)/2);switch(n){case"XYX":o.set(r*l,c*u,c*f,r*h);break;case"YZY":o.set(c*f,r*l,c*u,r*h);break;case"ZXZ":o.set(c*u,c*f,r*l,r*h);break;case"XZX":o.set(r*l,c*p,c*d,r*h);break;case"YXY":o.set(c*d,r*l,c*p,r*h);break;case"ZYZ":o.set(c*p,c*d,r*l,r*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function En(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function He(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const Q={DEG2RAD:Pn,RAD2DEG:Qn,generateUUID:kn,clamp:Xe,euclideanModulo:Aa,mapLinear:Pc,inverseLerp:Lc,lerp:Kn,damp:Dc,pingpong:Ic,smoothstep:Bc,smootherstep:Fc,randInt:Uc,randFloat:Nc,randFloatSpread:Oc,seededRandom:zc,degToRad:kc,radToDeg:Gc,isPowerOfTwo:Vc,ceilPowerOfTwo:Hc,floorPowerOfTwo:Wc,setQuaternionFromProperEuler:Xc,normalize:He,denormalize:En};class ie{constructor(t=0,e=0){ie.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*n+t.x,this.y=s*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xt{constructor(t,e,i,n,s,a,r,c,h){Xt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,r,c,h)}set(t,e,i,n,s,a,r,c,h){const l=this.elements;return l[0]=t,l[1]=n,l[2]=r,l[3]=e,l[4]=s,l[5]=c,l[6]=i,l[7]=a,l[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,a=i[0],r=i[3],c=i[6],h=i[1],l=i[4],u=i[7],f=i[2],d=i[5],p=i[8],v=n[0],g=n[3],m=n[6],b=n[1],w=n[4],S=n[7],B=n[2],D=n[5],C=n[8];return s[0]=a*v+r*b+c*B,s[3]=a*g+r*w+c*D,s[6]=a*m+r*S+c*C,s[1]=h*v+l*b+u*B,s[4]=h*g+l*w+u*D,s[7]=h*m+l*S+u*C,s[2]=f*v+d*b+p*B,s[5]=f*g+d*w+p*D,s[8]=f*m+d*S+p*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],r=t[5],c=t[6],h=t[7],l=t[8];return e*a*l-e*r*h-i*s*l+i*r*c+n*s*h-n*a*c}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],r=t[5],c=t[6],h=t[7],l=t[8],u=l*a-r*h,f=r*c-l*s,d=h*s-a*c,p=e*u+i*f+n*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=u*v,t[1]=(n*h-l*i)*v,t[2]=(r*i-n*a)*v,t[3]=f*v,t[4]=(l*e-n*c)*v,t[5]=(n*s-r*e)*v,t[6]=d*v,t[7]=(i*c-h*e)*v,t[8]=(a*e-i*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,a,r){const c=Math.cos(s),h=Math.sin(s);return this.set(i*c,i*h,-i*(c*a+h*r)+a+t,-n*h,n*c,-n*(-h*a+c*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(to.makeScale(t,e)),this}rotate(t){return this.premultiply(to.makeRotation(-t)),this}translate(t,e){return this.premultiply(to.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const to=new Xt;function dl(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Hs(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function Yc(){const o=Hs("canvas");return o.style.display="block",o}const Ha={};function Zn(o){o in Ha||(Ha[o]=!0,console.warn(o))}function qc(o,t,e){return new Promise(function(i,n){function s(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:n();break;case o.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function Zc(o){const t=o.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function $c(o){const t=o.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const se={enabled:!0,workingColorSpace:On,spaces:{},convert:function(o,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===he&&(o.r=Ai(o.r),o.g=Ai(o.g),o.b=Ai(o.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(o.applyMatrix3(this.spaces[t].toXYZ),o.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===he&&(o.r=Ln(o.r),o.g=Ln(o.g),o.b=Ln(o.b))),o},fromWorkingColorSpace:function(o,t){return this.convert(o,this.workingColorSpace,t)},toWorkingColorSpace:function(o,t){return this.convert(o,t,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Oi?qs:this.spaces[o].transfer},getLuminanceCoefficients:function(o,t=this.workingColorSpace){return o.fromArray(this.spaces[t].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,t,e){return o.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}};function Ai(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Ln(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}const Wa=[.64,.33,.3,.6,.15,.06],Xa=[.2126,.7152,.0722],Ya=[.3127,.329],qa=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Za=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);se.define({[On]:{primaries:Wa,whitePoint:Ya,transfer:qs,toXYZ:qa,fromXYZ:Za,luminanceCoefficients:Xa,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:Wa,whitePoint:Ya,transfer:he,toXYZ:qa,fromXYZ:Za,luminanceCoefficients:Xa,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}});let fn;class Kc{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{fn===void 0&&(fn=Hs("canvas")),fn.width=t.width,fn.height=t.height;const i=fn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=fn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Hs("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=Ai(s[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ai(e[i]/255)*255):e[i]=Ai(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let jc=0;class ul{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jc++}),this.uuid=kn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,r=n.length;a<r;a++)n[a].isDataTexture?s.push(eo(n[a].image)):s.push(eo(n[a]))}else s=eo(n);i.url=s}return e||(t.images[this.uuid]=i),i}}function eo(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?Kc.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Jc=0;class Ye extends zn{constructor(t=Ye.DEFAULT_IMAGE,e=Ye.DEFAULT_MAPPING,i=sn,n=sn,s=xi,a=on,r=ui,c=vi,h=Ye.DEFAULT_ANISOTROPY,l=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jc++}),this.uuid=kn(),this.name="",this.source=new ul(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=h,this.format=r,this.internalFormat=null,this.type=c,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jr)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case jn:t.x=t.x-Math.floor(t.x);break;case sn:t.x=t.x<0?0:1;break;case Ho:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case jn:t.y=t.y-Math.floor(t.y);break;case sn:t.y=t.y<0?0:1;break;case Ho:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=Jr;Ye.DEFAULT_ANISOTROPY=1;class de{constructor(t=0,e=0,i=0,n=1){de.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s;const c=t.elements,h=c[0],l=c[4],u=c[8],f=c[1],d=c[5],p=c[9],v=c[2],g=c[6],m=c[10];if(Math.abs(l-f)<.01&&Math.abs(u-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(l+f)<.1&&Math.abs(u+v)<.1&&Math.abs(p+g)<.1&&Math.abs(h+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(h+1)/2,S=(d+1)/2,B=(m+1)/2,D=(l+f)/4,C=(u+v)/4,I=(p+g)/4;return w>S&&w>B?w<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(w),n=D/i,s=C/i):S>B?S<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(S),i=D/n,s=I/n):B<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(B),i=C/s,n=I/s),this.set(i,n,s,e),this}let b=Math.sqrt((g-p)*(g-p)+(u-v)*(u-v)+(f-l)*(f-l));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(u-v)/b,this.z=(f-l)/b,this.w=Math.acos((h+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Qc extends zn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);const n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Ye(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let r=0;r<a;r++)this.textures[r]=s.clone(),this.textures[r].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new ul(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Vi extends Qc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class fl extends Ye{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Be,this.minFilter=Be,this.wrapR=sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class th extends Ye{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Be,this.minFilter=Be,this.wrapR=sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fi{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,a,r){let c=i[n+0],h=i[n+1],l=i[n+2],u=i[n+3];const f=s[a+0],d=s[a+1],p=s[a+2],v=s[a+3];if(r===0){t[e+0]=c,t[e+1]=h,t[e+2]=l,t[e+3]=u;return}if(r===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=v;return}if(u!==v||c!==f||h!==d||l!==p){let g=1-r;const m=c*f+h*d+l*p+u*v,b=m>=0?1:-1,w=1-m*m;if(w>Number.EPSILON){const B=Math.sqrt(w),D=Math.atan2(B,m*b);g=Math.sin(g*D)/B,r=Math.sin(r*D)/B}const S=r*b;if(c=c*g+f*S,h=h*g+d*S,l=l*g+p*S,u=u*g+v*S,g===1-r){const B=1/Math.sqrt(c*c+h*h+l*l+u*u);c*=B,h*=B,l*=B,u*=B}}t[e]=c,t[e+1]=h,t[e+2]=l,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,s,a){const r=i[n],c=i[n+1],h=i[n+2],l=i[n+3],u=s[a],f=s[a+1],d=s[a+2],p=s[a+3];return t[e]=r*p+l*u+c*d-h*f,t[e+1]=c*p+l*f+h*u-r*d,t[e+2]=h*p+l*d+r*f-c*u,t[e+3]=l*p-r*u-c*f-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,s=t._z,a=t._order,r=Math.cos,c=Math.sin,h=r(i/2),l=r(n/2),u=r(s/2),f=c(i/2),d=c(n/2),p=c(s/2);switch(a){case"XYZ":this._x=f*l*u+h*d*p,this._y=h*d*u-f*l*p,this._z=h*l*p+f*d*u,this._w=h*l*u-f*d*p;break;case"YXZ":this._x=f*l*u+h*d*p,this._y=h*d*u-f*l*p,this._z=h*l*p-f*d*u,this._w=h*l*u+f*d*p;break;case"ZXY":this._x=f*l*u-h*d*p,this._y=h*d*u+f*l*p,this._z=h*l*p+f*d*u,this._w=h*l*u-f*d*p;break;case"ZYX":this._x=f*l*u-h*d*p,this._y=h*d*u+f*l*p,this._z=h*l*p-f*d*u,this._w=h*l*u+f*d*p;break;case"YZX":this._x=f*l*u+h*d*p,this._y=h*d*u+f*l*p,this._z=h*l*p-f*d*u,this._w=h*l*u-f*d*p;break;case"XZY":this._x=f*l*u-h*d*p,this._y=h*d*u-f*l*p,this._z=h*l*p+f*d*u,this._w=h*l*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],s=e[8],a=e[1],r=e[5],c=e[9],h=e[2],l=e[6],u=e[10],f=i+r+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(l-c)*d,this._y=(s-h)*d,this._z=(a-n)*d}else if(i>r&&i>u){const d=2*Math.sqrt(1+i-r-u);this._w=(l-c)/d,this._x=.25*d,this._y=(n+a)/d,this._z=(s+h)/d}else if(r>u){const d=2*Math.sqrt(1+r-i-u);this._w=(s-h)/d,this._x=(n+a)/d,this._y=.25*d,this._z=(c+l)/d}else{const d=2*Math.sqrt(1+u-i-r);this._w=(a-n)/d,this._x=(s+h)/d,this._y=(c+l)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xe(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,s=t._z,a=t._w,r=e._x,c=e._y,h=e._z,l=e._w;return this._x=i*l+a*r+n*h-s*c,this._y=n*l+a*c+s*r-i*h,this._z=s*l+a*h+i*c-n*r,this._w=a*l-i*r-n*c-s*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,n=this._y,s=this._z,a=this._w;let r=a*t._w+i*t._x+n*t._y+s*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=a,this._x=i,this._y=n,this._z=s,this;const c=1-r*r;if(c<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*i+e*this._x,this._y=d*n+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const h=Math.sqrt(c),l=Math.atan2(h,r),u=Math.sin((1-e)*l)/h,f=Math.sin(e*l)/h;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=n*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class x{constructor(t=0,e=0,i=0){x.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($a.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($a.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,s=t.x,a=t.y,r=t.z,c=t.w,h=2*(a*n-r*i),l=2*(r*e-s*n),u=2*(s*i-a*e);return this.x=e+c*h+a*u-r*l,this.y=i+c*l+r*h-s*u,this.z=n+c*u+s*l-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,s=t.z,a=e.x,r=e.y,c=e.z;return this.x=n*c-s*r,this.y=s*a-i*c,this.z=i*r-n*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return io.copy(this).projectOnVector(t),this.sub(io)}reflect(t){return this.sub(io.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const io=new x,$a=new fi;class is{constructor(t=new x(1/0,1/0,1/0),e=new x(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,r=s.count;a<r;a++)t.isMesh===!0?t.getVertexPosition(a,ci):ci.fromBufferAttribute(s,a),ci.applyMatrix4(t.matrixWorld),this.expandByPoint(ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ls.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ls.copy(i.boundingBox)),ls.applyMatrix4(t.matrixWorld),this.union(ls)}const n=t.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ci),ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vn),cs.subVectors(this.max,Vn),pn.subVectors(t.a,Vn),mn.subVectors(t.b,Vn),gn.subVectors(t.c,Vn),Di.subVectors(mn,pn),Ii.subVectors(gn,mn),qi.subVectors(pn,gn);let e=[0,-Di.z,Di.y,0,-Ii.z,Ii.y,0,-qi.z,qi.y,Di.z,0,-Di.x,Ii.z,0,-Ii.x,qi.z,0,-qi.x,-Di.y,Di.x,0,-Ii.y,Ii.x,0,-qi.y,qi.x,0];return!no(e,pn,mn,gn,cs)||(e=[1,0,0,0,1,0,0,0,1],!no(e,pn,mn,gn,cs))?!1:(hs.crossVectors(Di,Ii),e=[hs.x,hs.y,hs.z],no(e,pn,mn,gn,cs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Mi=[new x,new x,new x,new x,new x,new x,new x,new x],ci=new x,ls=new is,pn=new x,mn=new x,gn=new x,Di=new x,Ii=new x,qi=new x,Vn=new x,cs=new x,hs=new x,Zi=new x;function no(o,t,e,i,n){for(let s=0,a=o.length-3;s<=a;s+=3){Zi.fromArray(o,s);const r=n.x*Math.abs(Zi.x)+n.y*Math.abs(Zi.y)+n.z*Math.abs(Zi.z),c=t.dot(Zi),h=e.dot(Zi),l=i.dot(Zi);if(Math.max(-Math.max(c,h,l),Math.min(c,h,l))>r)return!1}return!0}const eh=new is,Hn=new x,so=new x;class ns{constructor(t=new x,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):eh.setFromPoints(t).getCenter(i);let n=0;for(let s=0,a=t.length;s<a;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hn.subVectors(t,this.center);const e=Hn.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Hn,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(so.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hn.copy(t.center).add(so)),this.expandByPoint(Hn.copy(t.center).sub(so))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const yi=new x,oo=new x,ds=new x,Bi=new x,ao=new x,us=new x,ro=new x;class Ca{constructor(t=new x,e=new x(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yi.copy(this.origin).addScaledVector(this.direction,e),yi.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){oo.copy(t).add(e).multiplyScalar(.5),ds.copy(e).sub(t).normalize(),Bi.copy(this.origin).sub(oo);const s=t.distanceTo(e)*.5,a=-this.direction.dot(ds),r=Bi.dot(this.direction),c=-Bi.dot(ds),h=Bi.lengthSq(),l=Math.abs(1-a*a);let u,f,d,p;if(l>0)if(u=a*c-r,f=a*r-c,p=s*l,u>=0)if(f>=-p)if(f<=p){const v=1/l;u*=v,f*=v,d=u*(u+a*f+2*r)+f*(a*u+f+2*c)+h}else f=s,u=Math.max(0,-(a*f+r)),d=-u*u+f*(f+2*c)+h;else f=-s,u=Math.max(0,-(a*f+r)),d=-u*u+f*(f+2*c)+h;else f<=-p?(u=Math.max(0,-(-a*s+r)),f=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+h):f<=p?(u=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+h):(u=Math.max(0,-(a*s+r)),f=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+h);else f=a>0?-s:s,u=Math.max(0,-(a*f+r)),d=-u*u+f*(f+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(oo).addScaledVector(ds,f),d}intersectSphere(t,e){yi.subVectors(t.center,this.origin);const i=yi.dot(this.direction),n=yi.dot(yi)-i*i,s=t.radius*t.radius;if(n>s)return null;const a=Math.sqrt(s-n),r=i-a,c=i+a;return c<0?null:r<0?this.at(c,e):this.at(r,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,a,r,c;const h=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,f=this.origin;return h>=0?(i=(t.min.x-f.x)*h,n=(t.max.x-f.x)*h):(i=(t.max.x-f.x)*h,n=(t.min.x-f.x)*h),l>=0?(s=(t.min.y-f.y)*l,a=(t.max.y-f.y)*l):(s=(t.max.y-f.y)*l,a=(t.min.y-f.y)*l),i>a||s>n||((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),u>=0?(r=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(r=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||r>n)||((r>i||i!==i)&&(i=r),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,yi)!==null}intersectTriangle(t,e,i,n,s){ao.subVectors(e,t),us.subVectors(i,t),ro.crossVectors(ao,us);let a=this.direction.dot(ro),r;if(a>0){if(n)return null;r=1}else if(a<0)r=-1,a=-a;else return null;Bi.subVectors(this.origin,t);const c=r*this.direction.dot(us.crossVectors(Bi,us));if(c<0)return null;const h=r*this.direction.dot(ao.cross(Bi));if(h<0||c+h>a)return null;const l=-r*Bi.dot(ro);return l<0?null:this.at(l/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ge{constructor(t,e,i,n,s,a,r,c,h,l,u,f,d,p,v,g){ge.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,r,c,h,l,u,f,d,p,v,g)}set(t,e,i,n,s,a,r,c,h,l,u,f,d,p,v,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=s,m[5]=a,m[9]=r,m[13]=c,m[2]=h,m[6]=l,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ge().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,n=1/xn.setFromMatrixColumn(t,0).length(),s=1/xn.setFromMatrixColumn(t,1).length(),a=1/xn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,s=t.z,a=Math.cos(i),r=Math.sin(i),c=Math.cos(n),h=Math.sin(n),l=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const f=a*l,d=a*u,p=r*l,v=r*u;e[0]=c*l,e[4]=-c*u,e[8]=h,e[1]=d+p*h,e[5]=f-v*h,e[9]=-r*c,e[2]=v-f*h,e[6]=p+d*h,e[10]=a*c}else if(t.order==="YXZ"){const f=c*l,d=c*u,p=h*l,v=h*u;e[0]=f+v*r,e[4]=p*r-d,e[8]=a*h,e[1]=a*u,e[5]=a*l,e[9]=-r,e[2]=d*r-p,e[6]=v+f*r,e[10]=a*c}else if(t.order==="ZXY"){const f=c*l,d=c*u,p=h*l,v=h*u;e[0]=f-v*r,e[4]=-a*u,e[8]=p+d*r,e[1]=d+p*r,e[5]=a*l,e[9]=v-f*r,e[2]=-a*h,e[6]=r,e[10]=a*c}else if(t.order==="ZYX"){const f=a*l,d=a*u,p=r*l,v=r*u;e[0]=c*l,e[4]=p*h-d,e[8]=f*h+v,e[1]=c*u,e[5]=v*h+f,e[9]=d*h-p,e[2]=-h,e[6]=r*c,e[10]=a*c}else if(t.order==="YZX"){const f=a*c,d=a*h,p=r*c,v=r*h;e[0]=c*l,e[4]=v-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*l,e[9]=-r*l,e[2]=-h*l,e[6]=d*u+p,e[10]=f-v*u}else if(t.order==="XZY"){const f=a*c,d=a*h,p=r*c,v=r*h;e[0]=c*l,e[4]=-u,e[8]=h*l,e[1]=f*u+v,e[5]=a*l,e[9]=d*u-p,e[2]=p*u-d,e[6]=r*l,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ih,t,nh)}lookAt(t,e,i){const n=this.elements;return Ke.subVectors(t,e),Ke.lengthSq()===0&&(Ke.z=1),Ke.normalize(),Fi.crossVectors(i,Ke),Fi.lengthSq()===0&&(Math.abs(i.z)===1?Ke.x+=1e-4:Ke.z+=1e-4,Ke.normalize(),Fi.crossVectors(i,Ke)),Fi.normalize(),fs.crossVectors(Ke,Fi),n[0]=Fi.x,n[4]=fs.x,n[8]=Ke.x,n[1]=Fi.y,n[5]=fs.y,n[9]=Ke.y,n[2]=Fi.z,n[6]=fs.z,n[10]=Ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,a=i[0],r=i[4],c=i[8],h=i[12],l=i[1],u=i[5],f=i[9],d=i[13],p=i[2],v=i[6],g=i[10],m=i[14],b=i[3],w=i[7],S=i[11],B=i[15],D=n[0],C=n[4],I=n[8],T=n[12],_=n[1],P=n[5],O=n[9],N=n[13],Y=n[2],J=n[6],j=n[10],it=n[14],Z=n[3],ut=n[7],M=n[11],F=n[15];return s[0]=a*D+r*_+c*Y+h*Z,s[4]=a*C+r*P+c*J+h*ut,s[8]=a*I+r*O+c*j+h*M,s[12]=a*T+r*N+c*it+h*F,s[1]=l*D+u*_+f*Y+d*Z,s[5]=l*C+u*P+f*J+d*ut,s[9]=l*I+u*O+f*j+d*M,s[13]=l*T+u*N+f*it+d*F,s[2]=p*D+v*_+g*Y+m*Z,s[6]=p*C+v*P+g*J+m*ut,s[10]=p*I+v*O+g*j+m*M,s[14]=p*T+v*N+g*it+m*F,s[3]=b*D+w*_+S*Y+B*Z,s[7]=b*C+w*P+S*J+B*ut,s[11]=b*I+w*O+S*j+B*M,s[15]=b*T+w*N+S*it+B*F,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],a=t[1],r=t[5],c=t[9],h=t[13],l=t[2],u=t[6],f=t[10],d=t[14],p=t[3],v=t[7],g=t[11],m=t[15];return p*(+s*c*u-n*h*u-s*r*f+i*h*f+n*r*d-i*c*d)+v*(+e*c*d-e*h*f+s*a*f-n*a*d+n*h*l-s*c*l)+g*(+e*h*u-e*r*d-s*a*u+i*a*d+s*r*l-i*h*l)+m*(-n*r*l-e*c*u+e*r*f+n*a*u-i*a*f+i*c*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],r=t[5],c=t[6],h=t[7],l=t[8],u=t[9],f=t[10],d=t[11],p=t[12],v=t[13],g=t[14],m=t[15],b=u*g*h-v*f*h+v*c*d-r*g*d-u*c*m+r*f*m,w=p*f*h-l*g*h-p*c*d+a*g*d+l*c*m-a*f*m,S=l*v*h-p*u*h+p*r*d-a*v*d-l*r*m+a*u*m,B=p*u*c-l*v*c-p*r*f+a*v*f+l*r*g-a*u*g,D=e*b+i*w+n*S+s*B;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/D;return t[0]=b*C,t[1]=(v*f*s-u*g*s-v*n*d+i*g*d+u*n*m-i*f*m)*C,t[2]=(r*g*s-v*c*s+v*n*h-i*g*h-r*n*m+i*c*m)*C,t[3]=(u*c*s-r*f*s-u*n*h+i*f*h+r*n*d-i*c*d)*C,t[4]=w*C,t[5]=(l*g*s-p*f*s+p*n*d-e*g*d-l*n*m+e*f*m)*C,t[6]=(p*c*s-a*g*s-p*n*h+e*g*h+a*n*m-e*c*m)*C,t[7]=(a*f*s-l*c*s+l*n*h-e*f*h-a*n*d+e*c*d)*C,t[8]=S*C,t[9]=(p*u*s-l*v*s-p*i*d+e*v*d+l*i*m-e*u*m)*C,t[10]=(a*v*s-p*r*s+p*i*h-e*v*h-a*i*m+e*r*m)*C,t[11]=(l*r*s-a*u*s-l*i*h+e*u*h+a*i*d-e*r*d)*C,t[12]=B*C,t[13]=(l*v*n-p*u*n+p*i*f-e*v*f-l*i*g+e*u*g)*C,t[14]=(p*r*n-a*v*n-p*i*c+e*v*c+a*i*g-e*r*g)*C,t[15]=(a*u*n-l*r*n+l*i*c-e*u*c-a*i*f+e*r*f)*C,this}scale(t){const e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),s=1-i,a=t.x,r=t.y,c=t.z,h=s*a,l=s*r;return this.set(h*a+i,h*r-n*c,h*c+n*r,0,h*r+n*c,l*r+i,l*c-n*a,0,h*c-n*r,l*c+n*a,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,a){return this.set(1,i,s,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,s=e._x,a=e._y,r=e._z,c=e._w,h=s+s,l=a+a,u=r+r,f=s*h,d=s*l,p=s*u,v=a*l,g=a*u,m=r*u,b=c*h,w=c*l,S=c*u,B=i.x,D=i.y,C=i.z;return n[0]=(1-(v+m))*B,n[1]=(d+S)*B,n[2]=(p-w)*B,n[3]=0,n[4]=(d-S)*D,n[5]=(1-(f+m))*D,n[6]=(g+b)*D,n[7]=0,n[8]=(p+w)*C,n[9]=(g-b)*C,n[10]=(1-(f+v))*C,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;let s=xn.set(n[0],n[1],n[2]).length();const a=xn.set(n[4],n[5],n[6]).length(),r=xn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],hi.copy(this);const h=1/s,l=1/a,u=1/r;return hi.elements[0]*=h,hi.elements[1]*=h,hi.elements[2]*=h,hi.elements[4]*=l,hi.elements[5]*=l,hi.elements[6]*=l,hi.elements[8]*=u,hi.elements[9]*=u,hi.elements[10]*=u,e.setFromRotationMatrix(hi),i.x=s,i.y=a,i.z=r,this}makePerspective(t,e,i,n,s,a,r=Ei){const c=this.elements,h=2*s/(e-t),l=2*s/(i-n),u=(e+t)/(e-t),f=(i+n)/(i-n);let d,p;if(r===Ei)d=-(a+s)/(a-s),p=-2*a*s/(a-s);else if(r===Vs)d=-a/(a-s),p=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=l,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,s,a,r=Ei){const c=this.elements,h=1/(e-t),l=1/(i-n),u=1/(a-s),f=(e+t)*h,d=(i+n)*l;let p,v;if(r===Ei)p=(a+s)*u,v=-2*u;else if(r===Vs)p=s*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*l,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const xn=new x,hi=new ge,ih=new x(0,0,0),nh=new x(1,1,1),Fi=new x,fs=new x,Ke=new x,Ka=new ge,ja=new fi;class qe{constructor(t=0,e=0,i=0,n=qe.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,s=n[0],a=n[4],r=n[8],c=n[1],h=n[5],l=n[9],u=n[2],f=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(Xe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-l,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(r,d),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Xe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,h),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(r,d));break;case"XZY":this._z=Math.asin(-Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(r,s)):(this._x=Math.atan2(-l,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ka.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ka,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ja.setFromEuler(this),this.setFromQuaternion(ja,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qe.DEFAULT_ORDER="XYZ";class pl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let sh=0;const Ja=new x,vn=new fi,_i=new ge,ps=new x,Wn=new x,oh=new x,ah=new fi,Qa=new x(1,0,0),tr=new x(0,1,0),er=new x(0,0,1),ir={type:"added"},rh={type:"removed"},Mn={type:"childadded",child:null},lo={type:"childremoved",child:null};class _e extends zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sh++}),this.uuid=kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_e.DEFAULT_UP.clone();const t=new x,e=new qe,i=new fi,n=new x(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ge},normalMatrix:{value:new Xt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=_e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vn.setFromAxisAngle(t,e),this.quaternion.multiply(vn),this}rotateOnWorldAxis(t,e){return vn.setFromAxisAngle(t,e),this.quaternion.premultiply(vn),this}rotateX(t){return this.rotateOnAxis(Qa,t)}rotateY(t){return this.rotateOnAxis(tr,t)}rotateZ(t){return this.rotateOnAxis(er,t)}translateOnAxis(t,e){return Ja.copy(t).applyQuaternion(this.quaternion),this.position.add(Ja.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qa,t)}translateY(t){return this.translateOnAxis(tr,t)}translateZ(t){return this.translateOnAxis(er,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ps.copy(t):ps.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Wn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(Wn,ps,this.up):_i.lookAt(ps,Wn,this.up),this.quaternion.setFromRotationMatrix(_i),n&&(_i.extractRotation(n.matrixWorld),vn.setFromRotationMatrix(_i),this.quaternion.premultiply(vn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ir),Mn.child=t,this.dispatchEvent(Mn),Mn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rh),lo.child=t,this.dispatchEvent(lo),lo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_i.multiply(t.parent.matrixWorld)),t.applyMatrix4(_i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ir),Mn.child=t,this.dispatchEvent(Mn),Mn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wn,t,oh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wn,ah,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(r,c){return r[c.uuid]===void 0&&(r[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const c=r.shapes;if(Array.isArray(c))for(let h=0,l=c.length;h<l;h++){const u=c[h];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let c=0,h=this.material.length;c<h;c++)r.push(s(t.materials,this.material[c]));n.material=r}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let r=0;r<this.children.length;r++)n.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let r=0;r<this.animations.length;r++){const c=this.animations[r];n.animations.push(s(t.animations,c))}}if(e){const r=a(t.geometries),c=a(t.materials),h=a(t.textures),l=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);r.length>0&&(i.geometries=r),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),l.length>0&&(i.images=l),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(r){const c=[];for(const h in r){const l=r[h];delete l.metadata,c.push(l)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}}_e.DEFAULT_UP=new x(0,1,0);_e.DEFAULT_MATRIX_AUTO_UPDATE=!0;_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const di=new x,wi=new x,co=new x,Si=new x,yn=new x,_n=new x,nr=new x,ho=new x,uo=new x,fo=new x,po=new de,mo=new de,go=new de;class ni{constructor(t=new x,e=new x,i=new x){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),di.subVectors(t,e),n.cross(di);const s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){di.subVectors(n,e),wi.subVectors(i,e),co.subVectors(t,e);const a=di.dot(di),r=di.dot(wi),c=di.dot(co),h=wi.dot(wi),l=wi.dot(co),u=a*h-r*r;if(u===0)return s.set(0,0,0),null;const f=1/u,d=(h*c-r*l)*f,p=(a*l-r*c)*f;return s.set(1-d-p,p,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(t,e,i,n,s,a,r,c){return this.getBarycoord(t,e,i,n,Si)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Si.x),c.addScaledVector(a,Si.y),c.addScaledVector(r,Si.z),c)}static getInterpolatedAttribute(t,e,i,n,s,a){return po.setScalar(0),mo.setScalar(0),go.setScalar(0),po.fromBufferAttribute(t,e),mo.fromBufferAttribute(t,i),go.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(po,s.x),a.addScaledVector(mo,s.y),a.addScaledVector(go,s.z),a}static isFrontFacing(t,e,i,n){return di.subVectors(i,e),wi.subVectors(t,e),di.cross(wi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),di.cross(wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ni.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ni.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return ni.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return ni.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ni.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,s=this.c;let a,r;yn.subVectors(n,i),_n.subVectors(s,i),ho.subVectors(t,i);const c=yn.dot(ho),h=_n.dot(ho);if(c<=0&&h<=0)return e.copy(i);uo.subVectors(t,n);const l=yn.dot(uo),u=_n.dot(uo);if(l>=0&&u<=l)return e.copy(n);const f=c*u-l*h;if(f<=0&&c>=0&&l<=0)return a=c/(c-l),e.copy(i).addScaledVector(yn,a);fo.subVectors(t,s);const d=yn.dot(fo),p=_n.dot(fo);if(p>=0&&d<=p)return e.copy(s);const v=d*h-c*p;if(v<=0&&h>=0&&p<=0)return r=h/(h-p),e.copy(i).addScaledVector(_n,r);const g=l*p-d*u;if(g<=0&&u-l>=0&&d-p>=0)return nr.subVectors(s,n),r=(u-l)/(u-l+(d-p)),e.copy(n).addScaledVector(nr,r);const m=1/(g+v+f);return a=v*m,r=f*m,e.copy(i).addScaledVector(yn,a).addScaledVector(_n,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ml={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},ms={h:0,s:0,l:0};function xo(o,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?o+(t-o)*6*e:e<1/2?t:e<2/3?o+(t-o)*6*(2/3-e):o}class It{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=se.workingColorSpace){return this.r=t,this.g=e,this.b=i,se.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=se.workingColorSpace){if(t=Aa(t,1),e=Xe(e,0,1),i=Xe(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=xo(a,s,t+1/3),this.g=xo(a,s,t),this.b=xo(a,s,t-1/3)}return se.toWorkingColorSpace(this,n),this}setStyle(t,e=Ze){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=n[1],r=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ze){const i=ml[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}copyLinearToSRGB(t){return this.r=Ln(t.r),this.g=Ln(t.g),this.b=Ln(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ze){return se.fromWorkingColorSpace(ze.copy(this),t),Math.round(Xe(ze.r*255,0,255))*65536+Math.round(Xe(ze.g*255,0,255))*256+Math.round(Xe(ze.b*255,0,255))}getHexString(t=Ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(ze.copy(this),e);const i=ze.r,n=ze.g,s=ze.b,a=Math.max(i,n,s),r=Math.min(i,n,s);let c,h;const l=(r+a)/2;if(r===a)c=0,h=0;else{const u=a-r;switch(h=l<=.5?u/(a+r):u/(2-a-r),a){case i:c=(n-s)/u+(n<s?6:0);break;case n:c=(s-i)/u+2;break;case s:c=(i-n)/u+4;break}c/=6}return t.h=c,t.s=h,t.l=l,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=Ze){se.fromWorkingColorSpace(ze.copy(this),t);const e=ze.r,i=ze.g,n=ze.b;return t!==Ze?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(ms);const i=Kn(Ui.h,ms.h,e),n=Kn(Ui.s,ms.s,e),s=Kn(Ui.l,ms.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ze=new It;It.NAMES=ml;let lh=0;class cn extends zn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lh++}),this.uuid=kn(),this.name="",this.blending=Cn,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Do,this.blendDst=Io,this.blendEquation=en,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Dn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=za,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=un,this.stencilZFail=un,this.stencilZPass=un,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Cn&&(i.blending=this.blending),this.side!==Gi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Do&&(i.blendSrc=this.blendSrc),this.blendDst!==Io&&(i.blendDst=this.blendDst),this.blendEquation!==en&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Dn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==za&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==un&&(i.stencilFail=this.stencilFail),this.stencilZFail!==un&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==un&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){const a=[];for(const r in s){const c=s[r];delete c.metadata,a.push(c)}return a}if(e){const s=n(t.textures),a=n(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class rt extends cn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.combine=jr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const be=new x,gs=new ie;class Fe{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ka,this.updateRanges=[],this.gpuType=Ti,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)gs.fromBufferAttribute(this,e),gs.applyMatrix3(t),this.setXY(e,gs.x,gs.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=En(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=He(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=En(e,this.array)),e}setX(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=En(e,this.array)),e}setY(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=En(e,this.array)),e}setZ(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=En(e,this.array)),e}setW(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),i=He(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),i=He(i,this.array),n=He(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),i=He(i,this.array),n=He(n,this.array),s=He(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ka&&(t.usage=this.usage),t}}class gl extends Fe{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class xl extends Fe{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Me extends Fe{constructor(t,e,i){super(new Float32Array(t),e,i)}}let ch=0;const ti=new ge,vo=new _e,wn=new x,je=new is,Xn=new is,Re=new x;class we extends zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ch++}),this.uuid=kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dl(t)?xl:gl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Xt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ti.makeRotationFromQuaternion(t),this.applyMatrix4(ti),this}rotateX(t){return ti.makeRotationX(t),this.applyMatrix4(ti),this}rotateY(t){return ti.makeRotationY(t),this.applyMatrix4(ti),this}rotateZ(t){return ti.makeRotationZ(t),this.applyMatrix4(ti),this}translate(t,e,i){return ti.makeTranslation(t,e,i),this.applyMatrix4(ti),this}scale(t,e,i){return ti.makeScale(t,e,i),this.applyMatrix4(ti),this}lookAt(t){return vo.lookAt(t),vo.updateMatrix(),this.applyMatrix4(vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wn).negate(),this.translate(wn.x,wn.y,wn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,s=t.length;n<s;n++){const a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Me(i,3))}else{for(let i=0,n=e.count;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new x(-1/0,-1/0,-1/0),new x(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const s=e[i];je.setFromBufferAttribute(s),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,je.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,je.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(je.min),this.boundingBox.expandByPoint(je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ns);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new x,1/0);return}if(t){const i=this.boundingSphere.center;if(je.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const r=e[s];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Re.addVectors(je.min,Xn.min),je.expandByPoint(Re),Re.addVectors(je.max,Xn.max),je.expandByPoint(Re)):(je.expandByPoint(Xn.min),je.expandByPoint(Xn.max))}je.getCenter(i);let n=0;for(let s=0,a=t.count;s<a;s++)Re.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(Re));if(e)for(let s=0,a=e.length;s<a;s++){const r=e[s],c=this.morphTargetsRelative;for(let h=0,l=r.count;h<l;h++)Re.fromBufferAttribute(r,h),c&&(wn.fromBufferAttribute(t,h),Re.add(wn)),n=Math.max(n,i.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fe(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),r=[],c=[];for(let I=0;I<i.count;I++)r[I]=new x,c[I]=new x;const h=new x,l=new x,u=new x,f=new ie,d=new ie,p=new ie,v=new x,g=new x;function m(I,T,_){h.fromBufferAttribute(i,I),l.fromBufferAttribute(i,T),u.fromBufferAttribute(i,_),f.fromBufferAttribute(s,I),d.fromBufferAttribute(s,T),p.fromBufferAttribute(s,_),l.sub(h),u.sub(h),d.sub(f),p.sub(f);const P=1/(d.x*p.y-p.x*d.y);isFinite(P)&&(v.copy(l).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(P),g.copy(u).multiplyScalar(d.x).addScaledVector(l,-p.x).multiplyScalar(P),r[I].add(v),r[T].add(v),r[_].add(v),c[I].add(g),c[T].add(g),c[_].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let I=0,T=b.length;I<T;++I){const _=b[I],P=_.start,O=_.count;for(let N=P,Y=P+O;N<Y;N+=3)m(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const w=new x,S=new x,B=new x,D=new x;function C(I){B.fromBufferAttribute(n,I),D.copy(B);const T=r[I];w.copy(T),w.sub(B.multiplyScalar(B.dot(T))).normalize(),S.crossVectors(D,T);const P=S.dot(c[I])<0?-1:1;a.setXYZW(I,w.x,w.y,w.z,P)}for(let I=0,T=b.length;I<T;++I){const _=b[I],P=_.start,O=_.count;for(let N=P,Y=P+O;N<Y;N+=3)C(t.getX(N+0)),C(t.getX(N+1)),C(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const n=new x,s=new x,a=new x,r=new x,c=new x,h=new x,l=new x,u=new x;if(t)for(let f=0,d=t.count;f<d;f+=3){const p=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);n.fromBufferAttribute(e,p),s.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),l.subVectors(a,s),u.subVectors(n,s),l.cross(u),r.fromBufferAttribute(i,p),c.fromBufferAttribute(i,v),h.fromBufferAttribute(i,g),r.add(l),c.add(l),h.add(l),i.setXYZ(p,r.x,r.y,r.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let f=0,d=e.count;f<d;f+=3)n.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),l.subVectors(a,s),u.subVectors(n,s),l.cross(u),i.setXYZ(f+0,l.x,l.y,l.z),i.setXYZ(f+1,l.x,l.y,l.z),i.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(r,c){const h=r.array,l=r.itemSize,u=r.normalized,f=new h.constructor(c.length*l);let d=0,p=0;for(let v=0,g=c.length;v<g;v++){r.isInterleavedBufferAttribute?d=c[v]*r.data.stride+r.offset:d=c[v]*l;for(let m=0;m<l;m++)f[p++]=h[d++]}return new Fe(f,l,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new we,i=this.index.array,n=this.attributes;for(const r in n){const c=n[r],h=t(c,i);e.setAttribute(r,h)}const s=this.morphAttributes;for(const r in s){const c=[],h=s[r];for(let l=0,u=h.length;l<u;l++){const f=h[l],d=t(f,i);c.push(d)}e.morphAttributes[r]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let r=0,c=a.length;r<c;r++){const h=a[r];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const h=i[c];t.data.attributes[c]=h.toJSON(t.data)}const n={};let s=!1;for(const c in this.morphAttributes){const h=this.morphAttributes[c],l=[];for(let u=0,f=h.length;u<f;u++){const d=h[u];l.push(d.toJSON(t.data))}l.length>0&&(n[c]=l,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const n=t.attributes;for(const h in n){const l=n[h];this.setAttribute(h,l.clone(e))}const s=t.morphAttributes;for(const h in s){const l=[],u=s[h];for(let f=0,d=u.length;f<d;f++)l.push(u[f].clone(e));this.morphAttributes[h]=l}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let h=0,l=a.length;h<l;h++){const u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const sr=new ge,$i=new Ca,xs=new ns,or=new x,vs=new x,Ms=new x,ys=new x,Mo=new x,_s=new x,ar=new x,ws=new x;class L extends _e{constructor(t=new we,e=new rt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){const r=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const r=this.morphTargetInfluences;if(s&&r){_s.set(0,0,0);for(let c=0,h=s.length;c<h;c++){const l=r[c],u=s[c];l!==0&&(Mo.fromBufferAttribute(u,t),a?_s.addScaledVector(Mo,l):_s.addScaledVector(Mo.sub(e),l))}e.add(_s)}return e}raycast(t,e){const i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xs.copy(i.boundingSphere),xs.applyMatrix4(s),$i.copy(t.ray).recast(t.near),!(xs.containsPoint($i.origin)===!1&&($i.intersectSphere(xs,or)===null||$i.origin.distanceToSquared(or)>(t.far-t.near)**2))&&(sr.copy(s).invert(),$i.copy(t.ray).applyMatrix4(sr),!(i.boundingBox!==null&&$i.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,$i)))}_computeIntersections(t,e,i){let n;const s=this.geometry,a=this.material,r=s.index,c=s.attributes.position,h=s.attributes.uv,l=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(r!==null)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){const g=f[p],m=a[g.materialIndex],b=Math.max(g.start,d.start),w=Math.min(r.count,Math.min(g.start+g.count,d.start+d.count));for(let S=b,B=w;S<B;S+=3){const D=r.getX(S),C=r.getX(S+1),I=r.getX(S+2);n=Ss(this,m,t,i,h,l,u,D,C,I),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const p=Math.max(0,d.start),v=Math.min(r.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const b=r.getX(g),w=r.getX(g+1),S=r.getX(g+2);n=Ss(this,a,t,i,h,l,u,b,w,S),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){const g=f[p],m=a[g.materialIndex],b=Math.max(g.start,d.start),w=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let S=b,B=w;S<B;S+=3){const D=S,C=S+1,I=S+2;n=Ss(this,m,t,i,h,l,u,D,C,I),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const p=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const b=g,w=g+1,S=g+2;n=Ss(this,a,t,i,h,l,u,b,w,S),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}}function hh(o,t,e,i,n,s,a,r){let c;if(t.side===ke?c=i.intersectTriangle(a,s,n,!0,r):c=i.intersectTriangle(n,s,a,t.side===Gi,r),c===null)return null;ws.copy(r),ws.applyMatrix4(o.matrixWorld);const h=e.ray.origin.distanceTo(ws);return h<e.near||h>e.far?null:{distance:h,point:ws.clone(),object:o}}function Ss(o,t,e,i,n,s,a,r,c,h){o.getVertexPosition(r,vs),o.getVertexPosition(c,Ms),o.getVertexPosition(h,ys);const l=hh(o,t,e,i,vs,Ms,ys,ar);if(l){const u=new x;ni.getBarycoord(ar,vs,Ms,ys,u),n&&(l.uv=ni.getInterpolatedAttribute(n,r,c,h,u,new ie)),s&&(l.uv1=ni.getInterpolatedAttribute(s,r,c,h,u,new ie)),a&&(l.normal=ni.getInterpolatedAttribute(a,r,c,h,u,new x),l.normal.dot(i.direction)>0&&l.normal.multiplyScalar(-1));const f={a:r,b:c,c:h,normal:new x,materialIndex:0};ni.getNormal(vs,Ms,ys,f.normal),l.face=f,l.barycoord=u}return l}class U extends we{constructor(t=1,e=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};const r=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);const c=[],h=[],l=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,i,e,t,a,s,0),p("z","y","x",1,-1,i,e,-t,a,s,1),p("x","z","y",1,1,t,i,e,n,a,2),p("x","z","y",1,-1,t,i,-e,n,a,3),p("x","y","z",1,-1,t,e,i,n,s,4),p("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(c),this.setAttribute("position",new Me(h,3)),this.setAttribute("normal",new Me(l,3)),this.setAttribute("uv",new Me(u,2));function p(v,g,m,b,w,S,B,D,C,I,T){const _=S/C,P=B/I,O=S/2,N=B/2,Y=D/2,J=C+1,j=I+1;let it=0,Z=0;const ut=new x;for(let M=0;M<j;M++){const F=M*P-N;for(let H=0;H<J;H++){const dt=H*_-O;ut[v]=dt*b,ut[g]=F*w,ut[m]=Y,h.push(ut.x,ut.y,ut.z),ut[v]=0,ut[g]=0,ut[m]=D>0?1:-1,l.push(ut.x,ut.y,ut.z),u.push(H/C),u.push(1-M/I),it+=1}}for(let M=0;M<I;M++)for(let F=0;F<C;F++){const H=f+F+J*M,dt=f+F+J*(M+1),$=f+(F+1)+J*(M+1),at=f+(F+1)+J*M;c.push(H,dt,at),c.push(dt,$,at),Z+=6}r.addGroup(d,Z,T),d+=Z,f+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new U(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Nn(o){const t={};for(const e in o){t[e]={};for(const i in o[e]){const n=o[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function We(o){const t={};for(let e=0;e<o.length;e++){const i=Nn(o[e]);for(const n in i)t[n]=i[n]}return t}function dh(o){const t=[];for(let e=0;e<o.length;e++)t.push(o[e].clone());return t}function vl(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}const uh={clone:Nn,merge:We};var fh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ph=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class oi extends cn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fh,this.fragmentShader=ph,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Nn(t.uniforms),this.uniformsGroups=dh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Ml extends _e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Ei}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ni=new x,rr=new ie,lr=new ie;class Je extends Ml{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Qn*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Pn*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qn*2*Math.atan(Math.tan(Pn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z)}getViewSize(t,e){return this.getViewBounds(t,rr,lr),e.subVectors(lr,rr)}setViewOffset(t,e,i,n,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Pn*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,h=a.fullHeight;s+=a.offsetX*n/c,e-=a.offsetY*i/h,n*=a.width/c,i*=a.height/h}const r=this.filmOffset;r!==0&&(s+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Sn=-90,bn=1;class mh extends _e{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Je(Sn,bn,t,e);n.layers=this.layers,this.add(n);const s=new Je(Sn,bn,t,e);s.layers=this.layers,this.add(s);const a=new Je(Sn,bn,t,e);a.layers=this.layers,this.add(a);const r=new Je(Sn,bn,t,e);r.layers=this.layers,this.add(r);const c=new Je(Sn,bn,t,e);c.layers=this.layers,this.add(c);const h=new Je(Sn,bn,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,s,a,r,c]=e;for(const h of e)this.remove(h);if(t===Ei)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Vs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,r,c,h,l]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,s),t.setRenderTarget(i,1,n),t.render(e,a),t.setRenderTarget(i,2,n),t.render(e,r),t.setRenderTarget(i,3,n),t.render(e,c),t.setRenderTarget(i,4,n),t.render(e,h),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,n),t.render(e,l),t.setRenderTarget(u,f,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class yl extends Ye{constructor(t,e,i,n,s,a,r,c,h,l){t=t!==void 0?t:[],e=e!==void 0?e:In,super(t,e,i,n,s,a,r,c,h,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class gh extends Vi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new yl(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new U(5,5,5),s=new oi({name:"CubemapFromEquirect",uniforms:Nn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ke,blending:zi});s.uniforms.tEquirect.value=e;const a=new L(n,s),r=e.minFilter;return e.minFilter===on&&(e.minFilter=xi),new mh(1,10,this).update(t,a),e.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,n){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(s)}}const yo=new x,xh=new x,vh=new Xt;class Qi{constructor(t=new x(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=yo.subVectors(i,e).cross(xh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(yo),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||vh.getNormalMatrix(t),n=this.coplanarPoint(yo).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ki=new ns,bs=new x;class Ra{constructor(t=new Qi,e=new Qi,i=new Qi,n=new Qi,s=new Qi,a=new Qi){this.planes=[t,e,i,n,s,a]}set(t,e,i,n,s,a){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(i),r[3].copy(n),r[4].copy(s),r[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ei){const i=this.planes,n=t.elements,s=n[0],a=n[1],r=n[2],c=n[3],h=n[4],l=n[5],u=n[6],f=n[7],d=n[8],p=n[9],v=n[10],g=n[11],m=n[12],b=n[13],w=n[14],S=n[15];if(i[0].setComponents(c-s,f-h,g-d,S-m).normalize(),i[1].setComponents(c+s,f+h,g+d,S+m).normalize(),i[2].setComponents(c+a,f+l,g+p,S+b).normalize(),i[3].setComponents(c-a,f-l,g-p,S-b).normalize(),i[4].setComponents(c-r,f-u,g-v,S-w).normalize(),e===Ei)i[5].setComponents(c+r,f+u,g+v,S+w).normalize();else if(e===Vs)i[5].setComponents(r,u,v,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(t){return Ki.center.set(0,0,0),Ki.radius=.7071067811865476,Ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(bs.x=n.normal.x>0?t.max.x:t.min.x,bs.y=n.normal.y>0?t.max.y:t.min.y,bs.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(bs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function _l(){let o=null,t=!1,e=null,i=null;function n(s,a){e(s,a),i=o.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=o.requestAnimationFrame(n),t=!0)},stop:function(){o.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){o=s}}}function Mh(o){const t=new WeakMap;function e(r,c){const h=r.array,l=r.usage,u=h.byteLength,f=o.createBuffer();o.bindBuffer(c,f),o.bufferData(c,h,l),r.onUploadCallback();let d;if(h instanceof Float32Array)d=o.FLOAT;else if(h instanceof Uint16Array)r.isFloat16BufferAttribute?d=o.HALF_FLOAT:d=o.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=o.SHORT;else if(h instanceof Uint32Array)d=o.UNSIGNED_INT;else if(h instanceof Int32Array)d=o.INT;else if(h instanceof Int8Array)d=o.BYTE;else if(h instanceof Uint8Array)d=o.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:r.version,size:u}}function i(r,c,h){const l=c.array,u=c.updateRanges;if(o.bindBuffer(h,r),u.length===0)o.bufferSubData(h,0,l);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],v=u[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const v=u[d];o.bufferSubData(h,v.start*l.BYTES_PER_ELEMENT,l,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function s(r){r.isInterleavedBufferAttribute&&(r=r.data);const c=t.get(r);c&&(o.deleteBuffer(c.buffer),t.delete(r))}function a(r,c){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const l=t.get(r);(!l||l.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const h=t.get(r);if(h===void 0)t.set(r,e(r,c));else if(h.version<r.version){if(h.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,r,c),h.version=r.version}}return{get:n,remove:s,update:a}}class Qe extends we{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const s=t/2,a=e/2,r=Math.floor(i),c=Math.floor(n),h=r+1,l=c+1,u=t/r,f=e/c,d=[],p=[],v=[],g=[];for(let m=0;m<l;m++){const b=m*f-a;for(let w=0;w<h;w++){const S=w*u-s;p.push(S,-b,0),v.push(0,0,1),g.push(w/r),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let b=0;b<r;b++){const w=b+h*m,S=b+h*(m+1),B=b+1+h*(m+1),D=b+1+h*m;d.push(w,S,D),d.push(S,B,D)}this.setIndex(d),this.setAttribute("position",new Me(p,3)),this.setAttribute("normal",new Me(v,3)),this.setAttribute("uv",new Me(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qe(t.width,t.height,t.widthSegments,t.heightSegments)}}var yh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_h=`#ifdef USE_ALPHAHASH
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
#endif`,wh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Th=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Eh=`#ifdef USE_AOMAP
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
#endif`,Ah=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ch=`#ifdef USE_BATCHING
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
#endif`,Rh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ph=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ih=`#ifdef USE_IRIDESCENCE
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
#endif`,Bh=`#ifdef USE_BUMPMAP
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
#endif`,Fh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Uh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Oh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hh=`#define PI 3.141592653589793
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
} // validated`,Wh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xh=`vec3 transformedNormal = objectNormal;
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
#endif`,Yh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$h=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kh="gl_FragColor = linearToOutputTexel( gl_FragColor );",jh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jh=`#ifdef USE_ENVMAP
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
#endif`,Qh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,td=`#ifdef USE_ENVMAP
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
#endif`,ed=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,id=`#ifdef USE_ENVMAP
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
#endif`,nd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,od=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ad=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rd=`#ifdef USE_GRADIENTMAP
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
}`,ld=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dd=`uniform bool receiveShadow;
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
#endif`,ud=`#ifdef USE_ENVMAP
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
#endif`,fd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,md=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xd=`PhysicalMaterial material;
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
#endif`,vd=`struct PhysicalMaterial {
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
}`,Md=`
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
#endif`,yd=`#if defined( RE_IndirectDiffuse )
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
#endif`,_d=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Td=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ed=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ad=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rd=`#if defined( USE_POINTS_UV )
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
#endif`,Pd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ld=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Id=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fd=`#ifdef USE_MORPHTARGETS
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
#endif`,Ud=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Od=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vd=`#ifdef USE_NORMALMAP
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
#endif`,Hd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$d=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,eu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,su=`float getShadowMask() {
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
}`,ou=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,au=`#ifdef USE_SKINNING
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
#endif`,ru=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lu=`#ifdef USE_SKINNING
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
#endif`,cu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,du=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fu=`#ifdef USE_TRANSMISSION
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
#endif`,pu=`#ifdef USE_TRANSMISSION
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
#endif`,mu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Mu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yu=`uniform sampler2D t2D;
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
}`,_u=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wu=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Su=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tu=`#include <common>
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
}`,Eu=`#if DEPTH_PACKING == 3200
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
}`,Au=`#define DISTANCE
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
}`,Cu=`#define DISTANCE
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
}`,Ru=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lu=`uniform float scale;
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
}`,Du=`uniform vec3 diffuse;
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
}`,Iu=`#include <common>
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
}`,Bu=`uniform vec3 diffuse;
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
}`,Fu=`#define LAMBERT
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
}`,Uu=`#define LAMBERT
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
}`,Nu=`#define MATCAP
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
}`,Ou=`#define MATCAP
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
}`,zu=`#define NORMAL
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
}`,ku=`#define NORMAL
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
}`,Gu=`#define PHONG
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
}`,Vu=`#define PHONG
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
}`,Hu=`#define STANDARD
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
}`,Wu=`#define STANDARD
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
}`,Xu=`#define TOON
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
}`,Yu=`#define TOON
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
}`,qu=`uniform float size;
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
}`,Zu=`uniform vec3 diffuse;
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
}`,$u=`#include <common>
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
}`,Ku=`uniform vec3 color;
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
}`,ju=`uniform float rotation;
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
}`,Ju=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:yh,alphahash_pars_fragment:_h,alphamap_fragment:wh,alphamap_pars_fragment:Sh,alphatest_fragment:bh,alphatest_pars_fragment:Th,aomap_fragment:Eh,aomap_pars_fragment:Ah,batching_pars_vertex:Ch,batching_vertex:Rh,begin_vertex:Ph,beginnormal_vertex:Lh,bsdfs:Dh,iridescence_fragment:Ih,bumpmap_pars_fragment:Bh,clipping_planes_fragment:Fh,clipping_planes_pars_fragment:Uh,clipping_planes_pars_vertex:Nh,clipping_planes_vertex:Oh,color_fragment:zh,color_pars_fragment:kh,color_pars_vertex:Gh,color_vertex:Vh,common:Hh,cube_uv_reflection_fragment:Wh,defaultnormal_vertex:Xh,displacementmap_pars_vertex:Yh,displacementmap_vertex:qh,emissivemap_fragment:Zh,emissivemap_pars_fragment:$h,colorspace_fragment:Kh,colorspace_pars_fragment:jh,envmap_fragment:Jh,envmap_common_pars_fragment:Qh,envmap_pars_fragment:td,envmap_pars_vertex:ed,envmap_physical_pars_fragment:ud,envmap_vertex:id,fog_vertex:nd,fog_pars_vertex:sd,fog_fragment:od,fog_pars_fragment:ad,gradientmap_pars_fragment:rd,lightmap_pars_fragment:ld,lights_lambert_fragment:cd,lights_lambert_pars_fragment:hd,lights_pars_begin:dd,lights_toon_fragment:fd,lights_toon_pars_fragment:pd,lights_phong_fragment:md,lights_phong_pars_fragment:gd,lights_physical_fragment:xd,lights_physical_pars_fragment:vd,lights_fragment_begin:Md,lights_fragment_maps:yd,lights_fragment_end:_d,logdepthbuf_fragment:wd,logdepthbuf_pars_fragment:Sd,logdepthbuf_pars_vertex:bd,logdepthbuf_vertex:Td,map_fragment:Ed,map_pars_fragment:Ad,map_particle_fragment:Cd,map_particle_pars_fragment:Rd,metalnessmap_fragment:Pd,metalnessmap_pars_fragment:Ld,morphinstance_vertex:Dd,morphcolor_vertex:Id,morphnormal_vertex:Bd,morphtarget_pars_vertex:Fd,morphtarget_vertex:Ud,normal_fragment_begin:Nd,normal_fragment_maps:Od,normal_pars_fragment:zd,normal_pars_vertex:kd,normal_vertex:Gd,normalmap_pars_fragment:Vd,clearcoat_normal_fragment_begin:Hd,clearcoat_normal_fragment_maps:Wd,clearcoat_pars_fragment:Xd,iridescence_pars_fragment:Yd,opaque_fragment:qd,packing:Zd,premultiplied_alpha_fragment:$d,project_vertex:Kd,dithering_fragment:jd,dithering_pars_fragment:Jd,roughnessmap_fragment:Qd,roughnessmap_pars_fragment:tu,shadowmap_pars_fragment:eu,shadowmap_pars_vertex:iu,shadowmap_vertex:nu,shadowmask_pars_fragment:su,skinbase_vertex:ou,skinning_pars_vertex:au,skinning_vertex:ru,skinnormal_vertex:lu,specularmap_fragment:cu,specularmap_pars_fragment:hu,tonemapping_fragment:du,tonemapping_pars_fragment:uu,transmission_fragment:fu,transmission_pars_fragment:pu,uv_pars_fragment:mu,uv_pars_vertex:gu,uv_vertex:xu,worldpos_vertex:vu,background_vert:Mu,background_frag:yu,backgroundCube_vert:_u,backgroundCube_frag:wu,cube_vert:Su,cube_frag:bu,depth_vert:Tu,depth_frag:Eu,distanceRGBA_vert:Au,distanceRGBA_frag:Cu,equirect_vert:Ru,equirect_frag:Pu,linedashed_vert:Lu,linedashed_frag:Du,meshbasic_vert:Iu,meshbasic_frag:Bu,meshlambert_vert:Fu,meshlambert_frag:Uu,meshmatcap_vert:Nu,meshmatcap_frag:Ou,meshnormal_vert:zu,meshnormal_frag:ku,meshphong_vert:Gu,meshphong_frag:Vu,meshphysical_vert:Hu,meshphysical_frag:Wu,meshtoon_vert:Xu,meshtoon_frag:Yu,points_vert:qu,points_frag:Zu,shadow_vert:$u,shadow_frag:Ku,sprite_vert:ju,sprite_frag:Ju},yt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},gi={basic:{uniforms:We([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:We([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new It(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:We([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:We([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:We([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new It(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:We([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:We([yt.points,yt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:We([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:We([yt.common,yt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:We([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:We([yt.sprite,yt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:We([yt.common,yt.displacementmap,{referencePosition:{value:new x},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:We([yt.lights,yt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};gi.physical={uniforms:We([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};const Ts={r:0,b:0,g:0},ji=new qe,Qu=new ge;function tf(o,t,e,i,n,s,a){const r=new It(0);let c=s===!0?0:1,h,l,u=null,f=0,d=null;function p(b){let w=b.isScene===!0?b.background:null;return w&&w.isTexture&&(w=(b.backgroundBlurriness>0?e:t).get(w)),w}function v(b){let w=!1;const S=p(b);S===null?m(r,c):S&&S.isColor&&(m(S,1),w=!0);const B=o.xr.getEnvironmentBlendMode();B==="additive"?i.buffers.color.setClear(0,0,0,1,a):B==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(o.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function g(b,w){const S=p(w);S&&(S.isCubeTexture||S.mapping===Ys)?(l===void 0&&(l=new L(new U(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:Nn(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(B,D,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),ji.copy(w.backgroundRotation),ji.x*=-1,ji.y*=-1,ji.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),l.material.uniforms.envMap.value=S,l.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Qu.makeRotationFromEuler(ji)),l.material.toneMapped=se.getTransfer(S.colorSpace)!==he,(u!==S||f!==S.version||d!==o.toneMapping)&&(l.material.needsUpdate=!0,u=S,f=S.version,d=o.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):S&&S.isTexture&&(h===void 0&&(h=new L(new Qe(2,2),new oi({name:"BackgroundMaterial",uniforms:Nn(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=S,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.toneMapped=se.getTransfer(S.colorSpace)!==he,S.matrixAutoUpdate===!0&&S.updateMatrix(),h.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||d!==o.toneMapping)&&(h.material.needsUpdate=!0,u=S,f=S.version,d=o.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null))}function m(b,w){b.getRGB(Ts,vl(o)),i.buffers.color.setClear(Ts.r,Ts.g,Ts.b,w,a)}return{getClearColor:function(){return r},setClearColor:function(b,w=1){r.set(b),c=w,m(r,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,m(r,c)},render:v,addToRenderList:g}}function ef(o,t){const e=o.getParameter(o.MAX_VERTEX_ATTRIBS),i={},n=f(null);let s=n,a=!1;function r(_,P,O,N,Y){let J=!1;const j=u(N,O,P);s!==j&&(s=j,h(s.object)),J=d(_,N,O,Y),J&&p(_,N,O,Y),Y!==null&&t.update(Y,o.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,S(_,P,O,N),Y!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function c(){return o.createVertexArray()}function h(_){return o.bindVertexArray(_)}function l(_){return o.deleteVertexArray(_)}function u(_,P,O){const N=O.wireframe===!0;let Y=i[_.id];Y===void 0&&(Y={},i[_.id]=Y);let J=Y[P.id];J===void 0&&(J={},Y[P.id]=J);let j=J[N];return j===void 0&&(j=f(c()),J[N]=j),j}function f(_){const P=[],O=[],N=[];for(let Y=0;Y<e;Y++)P[Y]=0,O[Y]=0,N[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:N,object:_,attributes:{},index:null}}function d(_,P,O,N){const Y=s.attributes,J=P.attributes;let j=0;const it=O.getAttributes();for(const Z in it)if(it[Z].location>=0){const M=Y[Z];let F=J[Z];if(F===void 0&&(Z==="instanceMatrix"&&_.instanceMatrix&&(F=_.instanceMatrix),Z==="instanceColor"&&_.instanceColor&&(F=_.instanceColor)),M===void 0||M.attribute!==F||F&&M.data!==F.data)return!0;j++}return s.attributesNum!==j||s.index!==N}function p(_,P,O,N){const Y={},J=P.attributes;let j=0;const it=O.getAttributes();for(const Z in it)if(it[Z].location>=0){let M=J[Z];M===void 0&&(Z==="instanceMatrix"&&_.instanceMatrix&&(M=_.instanceMatrix),Z==="instanceColor"&&_.instanceColor&&(M=_.instanceColor));const F={};F.attribute=M,M&&M.data&&(F.data=M.data),Y[Z]=F,j++}s.attributes=Y,s.attributesNum=j,s.index=N}function v(){const _=s.newAttributes;for(let P=0,O=_.length;P<O;P++)_[P]=0}function g(_){m(_,0)}function m(_,P){const O=s.newAttributes,N=s.enabledAttributes,Y=s.attributeDivisors;O[_]=1,N[_]===0&&(o.enableVertexAttribArray(_),N[_]=1),Y[_]!==P&&(o.vertexAttribDivisor(_,P),Y[_]=P)}function b(){const _=s.newAttributes,P=s.enabledAttributes;for(let O=0,N=P.length;O<N;O++)P[O]!==_[O]&&(o.disableVertexAttribArray(O),P[O]=0)}function w(_,P,O,N,Y,J,j){j===!0?o.vertexAttribIPointer(_,P,O,Y,J):o.vertexAttribPointer(_,P,O,N,Y,J)}function S(_,P,O,N){v();const Y=N.attributes,J=O.getAttributes(),j=P.defaultAttributeValues;for(const it in J){const Z=J[it];if(Z.location>=0){let ut=Y[it];if(ut===void 0&&(it==="instanceMatrix"&&_.instanceMatrix&&(ut=_.instanceMatrix),it==="instanceColor"&&_.instanceColor&&(ut=_.instanceColor)),ut!==void 0){const M=ut.normalized,F=ut.itemSize,H=t.get(ut);if(H===void 0)continue;const dt=H.buffer,$=H.type,at=H.bytesPerElement,At=$===o.INT||$===o.UNSIGNED_INT||ut.gpuType===_a;if(ut.isInterleavedBufferAttribute){const xt=ut.data,Dt=xt.stride,zt=ut.offset;if(xt.isInstancedInterleavedBuffer){for(let Gt=0;Gt<Z.locationSize;Gt++)m(Z.location+Gt,xt.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Gt=0;Gt<Z.locationSize;Gt++)g(Z.location+Gt);o.bindBuffer(o.ARRAY_BUFFER,dt);for(let Gt=0;Gt<Z.locationSize;Gt++)w(Z.location+Gt,F/Z.locationSize,$,M,Dt*at,(zt+F/Z.locationSize*Gt)*at,At)}else{if(ut.isInstancedBufferAttribute){for(let xt=0;xt<Z.locationSize;xt++)m(Z.location+xt,ut.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let xt=0;xt<Z.locationSize;xt++)g(Z.location+xt);o.bindBuffer(o.ARRAY_BUFFER,dt);for(let xt=0;xt<Z.locationSize;xt++)w(Z.location+xt,F/Z.locationSize,$,M,F*at,F/Z.locationSize*xt*at,At)}}else if(j!==void 0){const M=j[it];if(M!==void 0)switch(M.length){case 2:o.vertexAttrib2fv(Z.location,M);break;case 3:o.vertexAttrib3fv(Z.location,M);break;case 4:o.vertexAttrib4fv(Z.location,M);break;default:o.vertexAttrib1fv(Z.location,M)}}}}b()}function B(){I();for(const _ in i){const P=i[_];for(const O in P){const N=P[O];for(const Y in N)l(N[Y].object),delete N[Y];delete P[O]}delete i[_]}}function D(_){if(i[_.id]===void 0)return;const P=i[_.id];for(const O in P){const N=P[O];for(const Y in N)l(N[Y].object),delete N[Y];delete P[O]}delete i[_.id]}function C(_){for(const P in i){const O=i[P];if(O[_.id]===void 0)continue;const N=O[_.id];for(const Y in N)l(N[Y].object),delete N[Y];delete O[_.id]}}function I(){T(),a=!0,s!==n&&(s=n,h(s.object))}function T(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:r,reset:I,resetDefaultState:T,dispose:B,releaseStatesOfGeometry:D,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:g,disableUnusedAttributes:b}}function nf(o,t,e){let i;function n(h){i=h}function s(h,l){o.drawArrays(i,h,l),e.update(l,i,1)}function a(h,l,u){u!==0&&(o.drawArraysInstanced(i,h,l,u),e.update(l,i,u))}function r(h,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,l,0,u);let d=0;for(let p=0;p<u;p++)d+=l[p];e.update(d,i,1)}function c(h,l,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<h.length;p++)a(h[p],l[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(i,h,0,l,0,f,0,u);let p=0;for(let v=0;v<u;v++)p+=l[v]*f[v];e.update(p,i,1)}}this.setMode=n,this.render=s,this.renderInstances=a,this.renderMultiDraw=r,this.renderMultiDrawInstances=c}function sf(o,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");n=o.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(C){return!(C!==ui&&i.convert(C)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(C){const I=C===es&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==vi&&i.convert(C)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Ti&&!I)}function c(C){if(C==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp";const l=c(h);l!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",l,"instead."),h=l);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),p=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=o.getParameter(o.MAX_TEXTURE_SIZE),g=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),m=o.getParameter(o.MAX_VERTEX_ATTRIBS),b=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),w=o.getParameter(o.MAX_VARYING_VECTORS),S=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),B=p>0,D=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:r,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:S,vertexTextures:B,maxSamples:D}}function of(o){const t=this;let e=null,i=0,n=!1,s=!1;const a=new Qi,r=new Xt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||i!==0||n;return n=f,i=u.length,d},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=l(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=o.get(u);if(!n||p===null||p.length===0||s&&!g)s?l(null):h();else{const b=s?0:i,w=b*4;let S=m.clippingState||null;c.value=S,S=l(p,f,w,d);for(let B=0;B!==w;++B)S[B]=e[B];m.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function l(u,f,d,p){const v=u!==null?u.length:0;let g=null;if(v!==0){if(g=c.value,p!==!0||g===null){const m=d+v*4,b=f.matrixWorldInverse;r.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let w=0,S=d;w!==v;++w,S+=4)a.copy(u[w]).applyMatrix4(b,r),a.normal.toArray(g,S),g[S+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function af(o){let t=new WeakMap;function e(a,r){return r===Go?a.mapping=In:r===Vo&&(a.mapping=Bn),a}function i(a){if(a&&a.isTexture){const r=a.mapping;if(r===Go||r===Vo)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const h=new gh(c.height);return h.fromEquirectangularTexture(o,a),t.set(a,h),a.addEventListener("dispose",n),e(h.texture,a.mapping)}else return null}}return a}function n(a){const r=a.target;r.removeEventListener("dispose",n);const c=t.get(r);c!==void 0&&(t.delete(r),c.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}class Pa extends Ml{constructor(t=-1,e=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let s=i-t,a=i+t,r=n+e,c=n-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,a=s+h*this.view.width,r-=l*this.view.offsetY,c=r-l*this.view.height}this.projectionMatrix.makeOrthographic(s,a,r,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const An=4,cr=[.125,.215,.35,.446,.526,.582],nn=20,_o=new Pa,hr=new It;let wo=null,So=0,bo=0,To=!1;const tn=(1+Math.sqrt(5))/2,Tn=1/tn,dr=[new x(-tn,Tn,0),new x(tn,Tn,0),new x(-Tn,0,tn),new x(Tn,0,tn),new x(0,tn,-Tn),new x(0,tn,Tn),new x(-1,1,-1),new x(1,1,-1),new x(-1,1,1),new x(1,1,1)];class ur{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){wo=this._renderer.getRenderTarget(),So=this._renderer.getActiveCubeFace(),bo=this._renderer.getActiveMipmapLevel(),To=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,n,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mr(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(wo,So,bo),this._renderer.xr.enabled=To,t.scissorTest=!1,Es(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===In||t.mapping===Bn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),wo=this._renderer.getRenderTarget(),So=this._renderer.getActiveCubeFace(),bo=this._renderer.getActiveMipmapLevel(),To=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:xi,minFilter:xi,generateMipmaps:!1,type:es,format:ui,colorSpace:On,depthBuffer:!1},n=fr(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fr(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rf(s)),this._blurMaterial=lf(s,t,e)}return n}_compileMaterial(t){const e=new L(this._lodPlanes[0],t);this._renderer.compile(e,_o)}_sceneToCubeUV(t,e,i,n){const r=new Je(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],l=this._renderer,u=l.autoClear,f=l.toneMapping;l.getClearColor(hr),l.toneMapping=ki,l.autoClear=!1;const d=new rt({name:"PMREM.Background",side:ke,depthWrite:!1,depthTest:!1}),p=new L(new U,d);let v=!1;const g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,v=!0):(d.color.copy(hr),v=!0);for(let m=0;m<6;m++){const b=m%3;b===0?(r.up.set(0,c[m],0),r.lookAt(h[m],0,0)):b===1?(r.up.set(0,0,c[m]),r.lookAt(0,h[m],0)):(r.up.set(0,c[m],0),r.lookAt(0,0,h[m]));const w=this._cubeSize;Es(n,b*w,m>2?w:0,w,w),l.setRenderTarget(n),v&&l.render(p,r),l.render(t,r)}p.geometry.dispose(),p.material.dispose(),l.toneMapping=f,l.autoClear=u,t.background=g}_textureToCubeUV(t,e){const i=this._renderer,n=t.mapping===In||t.mapping===Bn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=mr()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pr());const s=n?this._cubemapMaterial:this._equirectMaterial,a=new L(this._lodPlanes[0],s),r=s.uniforms;r.envMap.value=t;const c=this._cubeSize;Es(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,_o)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let s=1;s<n;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),r=dr[(n-s-1)%dr.length];this._blur(t,s-1,s,a,r)}e.autoClear=i}_blur(t,e,i,n,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,n,"latitudinal",s),this._halfBlur(a,t,i,i,n,"longitudinal",s)}_halfBlur(t,e,i,n,s,a,r){const c=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const l=3,u=new L(this._lodPlanes[n],h),f=h.uniforms,d=this._sizeLods[i]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*nn-1),v=s/p,g=isFinite(s)?1+Math.floor(l*v):nn;g>nn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${nn}`);const m=[];let b=0;for(let C=0;C<nn;++C){const I=C/v,T=Math.exp(-I*I/2);m.push(T),C===0?b+=T:C<g&&(b+=2*T)}for(let C=0;C<m.length;C++)m[C]=m[C]/b;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=a==="latitudinal",r&&(f.poleAxis.value=r);const{_lodMax:w}=this;f.dTheta.value=p,f.mipInt.value=w-i;const S=this._sizeLods[n],B=3*S*(n>w-An?n-w+An:0),D=4*(this._cubeSize-S);Es(e,B,D,3*S,2*S),c.setRenderTarget(e),c.render(u,_o)}}function rf(o){const t=[],e=[],i=[];let n=o;const s=o-An+1+cr.length;for(let a=0;a<s;a++){const r=Math.pow(2,n);e.push(r);let c=1/r;a>o-An?c=cr[a-o+An-1]:a===0&&(c=0),i.push(c);const h=1/(r-2),l=-h,u=1+h,f=[l,l,u,l,u,u,l,l,u,u,l,u],d=6,p=6,v=3,g=2,m=1,b=new Float32Array(v*p*d),w=new Float32Array(g*p*d),S=new Float32Array(m*p*d);for(let D=0;D<d;D++){const C=D%3*2/3-1,I=D>2?0:-1,T=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];b.set(T,v*p*D),w.set(f,g*p*D);const _=[D,D,D,D,D,D];S.set(_,m*p*D)}const B=new we;B.setAttribute("position",new Fe(b,v)),B.setAttribute("uv",new Fe(w,g)),B.setAttribute("faceIndex",new Fe(S,m)),t.push(B),n>An&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function fr(o,t,e){const i=new Vi(o,t,e);return i.texture.mapping=Ys,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Es(o,t,e,i,n){o.viewport.set(t,e,i,n),o.scissor.set(t,e,i,n)}function lf(o,t,e){const i=new Float32Array(nn),n=new x(0,1,0);return new oi({name:"SphericalGaussianBlur",defines:{n:nn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:La(),fragmentShader:`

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
		`,blending:zi,depthTest:!1,depthWrite:!1})}function pr(){return new oi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:La(),fragmentShader:`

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
		`,blending:zi,depthTest:!1,depthWrite:!1})}function mr(){return new oi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:La(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zi,depthTest:!1,depthWrite:!1})}function La(){return`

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
	`}function cf(o){let t=new WeakMap,e=null;function i(r){if(r&&r.isTexture){const c=r.mapping,h=c===Go||c===Vo,l=c===In||c===Bn;if(h||l){let u=t.get(r);const f=u!==void 0?u.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==f)return e===null&&(e=new ur(o)),u=h?e.fromEquirectangular(r,u):e.fromCubemap(r,u),u.texture.pmremVersion=r.pmremVersion,t.set(r,u),u.texture;if(u!==void 0)return u.texture;{const d=r.image;return h&&d&&d.height>0||l&&d&&n(d)?(e===null&&(e=new ur(o)),u=h?e.fromEquirectangular(r):e.fromCubemap(r),u.texture.pmremVersion=r.pmremVersion,t.set(r,u),r.addEventListener("dispose",s),u.texture):null}}}return r}function n(r){let c=0;const h=6;for(let l=0;l<h;l++)r[l]!==void 0&&c++;return c===h}function s(r){const c=r.target;c.removeEventListener("dispose",s);const h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function hf(o){const t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=o.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&Zn("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function df(o,t,e,i){const n={},s=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const p in f.attributes)t.remove(f.attributes[p]);for(const p in f.morphAttributes){const v=f.morphAttributes[p];for(let g=0,m=v.length;g<m;g++)t.remove(v[g])}f.removeEventListener("dispose",a),delete n[f.id];const d=s.get(f);d&&(t.remove(d),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function r(u,f){return n[f.id]===!0||(f.addEventListener("dispose",a),n[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const p in f)t.update(f[p],o.ARRAY_BUFFER);const d=u.morphAttributes;for(const p in d){const v=d[p];for(let g=0,m=v.length;g<m;g++)t.update(v[g],o.ARRAY_BUFFER)}}function h(u){const f=[],d=u.index,p=u.attributes.position;let v=0;if(d!==null){const b=d.array;v=d.version;for(let w=0,S=b.length;w<S;w+=3){const B=b[w+0],D=b[w+1],C=b[w+2];f.push(B,D,D,C,C,B)}}else if(p!==void 0){const b=p.array;v=p.version;for(let w=0,S=b.length/3-1;w<S;w+=3){const B=w+0,D=w+1,C=w+2;f.push(B,D,D,C,C,B)}}else return;const g=new(dl(f)?xl:gl)(f,1);g.version=v;const m=s.get(u);m&&t.remove(m),s.set(u,g)}function l(u){const f=s.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&h(u)}else h(u);return s.get(u)}return{get:r,update:c,getWireframeAttribute:l}}function uf(o,t,e){let i;function n(f){i=f}let s,a;function r(f){s=f.type,a=f.bytesPerElement}function c(f,d){o.drawElements(i,d,s,f*a),e.update(d,i,1)}function h(f,d,p){p!==0&&(o.drawElementsInstanced(i,d,s,f*a,p),e.update(d,i,p))}function l(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,i,1)}function u(f,d,p,v){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)h(f[m]/a,d[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,s,f,0,v,0,p);let m=0;for(let b=0;b<p;b++)m+=d[b]*v[b];e.update(m,i,1)}}this.setMode=n,this.setIndex=r,this.render=c,this.renderInstances=h,this.renderMultiDraw=l,this.renderMultiDrawInstances=u}function ff(o){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,r){switch(e.calls++,a){case o.TRIANGLES:e.triangles+=r*(s/3);break;case o.LINES:e.lines+=r*(s/2);break;case o.LINE_STRIP:e.lines+=r*(s-1);break;case o.LINE_LOOP:e.lines+=r*s;break;case o.POINTS:e.points+=r*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function pf(o,t,e){const i=new WeakMap,n=new de;function s(a,r,c){const h=a.morphTargetInfluences,l=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,u=l!==void 0?l.length:0;let f=i.get(r);if(f===void 0||f.count!==u){let _=function(){I.dispose(),i.delete(r),r.removeEventListener("dispose",_)};var d=_;f!==void 0&&f.texture.dispose();const p=r.morphAttributes.position!==void 0,v=r.morphAttributes.normal!==void 0,g=r.morphAttributes.color!==void 0,m=r.morphAttributes.position||[],b=r.morphAttributes.normal||[],w=r.morphAttributes.color||[];let S=0;p===!0&&(S=1),v===!0&&(S=2),g===!0&&(S=3);let B=r.attributes.position.count*S,D=1;B>t.maxTextureSize&&(D=Math.ceil(B/t.maxTextureSize),B=t.maxTextureSize);const C=new Float32Array(B*D*4*u),I=new fl(C,B,D,u);I.type=Ti,I.needsUpdate=!0;const T=S*4;for(let P=0;P<u;P++){const O=m[P],N=b[P],Y=w[P],J=B*D*4*P;for(let j=0;j<O.count;j++){const it=j*T;p===!0&&(n.fromBufferAttribute(O,j),C[J+it+0]=n.x,C[J+it+1]=n.y,C[J+it+2]=n.z,C[J+it+3]=0),v===!0&&(n.fromBufferAttribute(N,j),C[J+it+4]=n.x,C[J+it+5]=n.y,C[J+it+6]=n.z,C[J+it+7]=0),g===!0&&(n.fromBufferAttribute(Y,j),C[J+it+8]=n.x,C[J+it+9]=n.y,C[J+it+10]=n.z,C[J+it+11]=Y.itemSize===4?n.w:1)}}f={count:u,texture:I,size:new ie(B,D)},i.set(r,f),r.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(o,"morphTexture",a.morphTexture,e);else{let p=0;for(let g=0;g<h.length;g++)p+=h[g];const v=r.morphTargetsRelative?1:1-p;c.getUniforms().setValue(o,"morphTargetBaseInfluence",v),c.getUniforms().setValue(o,"morphTargetInfluences",h)}c.getUniforms().setValue(o,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(o,"morphTargetsTextureSize",f.size)}return{update:s}}function mf(o,t,e,i){let n=new WeakMap;function s(c){const h=i.render.frame,l=c.geometry,u=t.get(c,l);if(n.get(u)!==h&&(t.update(u),n.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",r)===!1&&c.addEventListener("dispose",r),n.get(c)!==h&&(e.update(c.instanceMatrix,o.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,o.ARRAY_BUFFER),n.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;n.get(f)!==h&&(f.update(),n.set(f,h))}return u}function a(){n=new WeakMap}function r(c){const h=c.target;h.removeEventListener("dispose",r),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:s,dispose:a}}class wl extends Ye{constructor(t,e,i,n,s,a,r,c,h,l=Rn){if(l!==Rn&&l!==Un)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&l===Rn&&(i=rn),i===void 0&&l===Un&&(i=Fn),super(null,n,s,a,r,c,l,i,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=r!==void 0?r:Be,this.minFilter=c!==void 0?c:Be,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Sl=new Ye,gr=new wl(1,1),bl=new fl,Tl=new th,El=new yl,xr=[],vr=[],Mr=new Float32Array(16),yr=new Float32Array(9),_r=new Float32Array(4);function Gn(o,t,e){const i=o[0];if(i<=0||i>0)return o;const n=t*e;let s=xr[n];if(s===void 0&&(s=new Float32Array(n),xr[n]=s),t!==0){i.toArray(s,0);for(let a=1,r=0;a!==t;++a)r+=e,o[a].toArray(s,r)}return s}function Te(o,t){if(o.length!==t.length)return!1;for(let e=0,i=o.length;e<i;e++)if(o[e]!==t[e])return!1;return!0}function Ee(o,t){for(let e=0,i=t.length;e<i;e++)o[e]=t[e]}function Zs(o,t){let e=vr[t];e===void 0&&(e=new Int32Array(t),vr[t]=e);for(let i=0;i!==t;++i)e[i]=o.allocateTextureUnit();return e}function gf(o,t){const e=this.cache;e[0]!==t&&(o.uniform1f(this.addr,t),e[0]=t)}function xf(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;o.uniform2fv(this.addr,t),Ee(e,t)}}function vf(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;o.uniform3fv(this.addr,t),Ee(e,t)}}function Mf(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;o.uniform4fv(this.addr,t),Ee(e,t)}}function yf(o,t){const e=this.cache,i=t.elements;if(i===void 0){if(Te(e,t))return;o.uniformMatrix2fv(this.addr,!1,t),Ee(e,t)}else{if(Te(e,i))return;_r.set(i),o.uniformMatrix2fv(this.addr,!1,_r),Ee(e,i)}}function _f(o,t){const e=this.cache,i=t.elements;if(i===void 0){if(Te(e,t))return;o.uniformMatrix3fv(this.addr,!1,t),Ee(e,t)}else{if(Te(e,i))return;yr.set(i),o.uniformMatrix3fv(this.addr,!1,yr),Ee(e,i)}}function wf(o,t){const e=this.cache,i=t.elements;if(i===void 0){if(Te(e,t))return;o.uniformMatrix4fv(this.addr,!1,t),Ee(e,t)}else{if(Te(e,i))return;Mr.set(i),o.uniformMatrix4fv(this.addr,!1,Mr),Ee(e,i)}}function Sf(o,t){const e=this.cache;e[0]!==t&&(o.uniform1i(this.addr,t),e[0]=t)}function bf(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;o.uniform2iv(this.addr,t),Ee(e,t)}}function Tf(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;o.uniform3iv(this.addr,t),Ee(e,t)}}function Ef(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;o.uniform4iv(this.addr,t),Ee(e,t)}}function Af(o,t){const e=this.cache;e[0]!==t&&(o.uniform1ui(this.addr,t),e[0]=t)}function Cf(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;o.uniform2uiv(this.addr,t),Ee(e,t)}}function Rf(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;o.uniform3uiv(this.addr,t),Ee(e,t)}}function Pf(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;o.uniform4uiv(this.addr,t),Ee(e,t)}}function Lf(o,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(o.uniform1i(this.addr,n),i[0]=n);let s;this.type===o.SAMPLER_2D_SHADOW?(gr.compareFunction=hl,s=gr):s=Sl,e.setTexture2D(t||s,n)}function Df(o,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(o.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Tl,n)}function If(o,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(o.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||El,n)}function Bf(o,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(o.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||bl,n)}function Ff(o){switch(o){case 5126:return gf;case 35664:return xf;case 35665:return vf;case 35666:return Mf;case 35674:return yf;case 35675:return _f;case 35676:return wf;case 5124:case 35670:return Sf;case 35667:case 35671:return bf;case 35668:case 35672:return Tf;case 35669:case 35673:return Ef;case 5125:return Af;case 36294:return Cf;case 36295:return Rf;case 36296:return Pf;case 35678:case 36198:case 36298:case 36306:case 35682:return Lf;case 35679:case 36299:case 36307:return Df;case 35680:case 36300:case 36308:case 36293:return If;case 36289:case 36303:case 36311:case 36292:return Bf}}function Uf(o,t){o.uniform1fv(this.addr,t)}function Nf(o,t){const e=Gn(t,this.size,2);o.uniform2fv(this.addr,e)}function Of(o,t){const e=Gn(t,this.size,3);o.uniform3fv(this.addr,e)}function zf(o,t){const e=Gn(t,this.size,4);o.uniform4fv(this.addr,e)}function kf(o,t){const e=Gn(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,e)}function Gf(o,t){const e=Gn(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,e)}function Vf(o,t){const e=Gn(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,e)}function Hf(o,t){o.uniform1iv(this.addr,t)}function Wf(o,t){o.uniform2iv(this.addr,t)}function Xf(o,t){o.uniform3iv(this.addr,t)}function Yf(o,t){o.uniform4iv(this.addr,t)}function qf(o,t){o.uniform1uiv(this.addr,t)}function Zf(o,t){o.uniform2uiv(this.addr,t)}function $f(o,t){o.uniform3uiv(this.addr,t)}function Kf(o,t){o.uniform4uiv(this.addr,t)}function jf(o,t,e){const i=this.cache,n=t.length,s=Zs(e,n);Te(i,s)||(o.uniform1iv(this.addr,s),Ee(i,s));for(let a=0;a!==n;++a)e.setTexture2D(t[a]||Sl,s[a])}function Jf(o,t,e){const i=this.cache,n=t.length,s=Zs(e,n);Te(i,s)||(o.uniform1iv(this.addr,s),Ee(i,s));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Tl,s[a])}function Qf(o,t,e){const i=this.cache,n=t.length,s=Zs(e,n);Te(i,s)||(o.uniform1iv(this.addr,s),Ee(i,s));for(let a=0;a!==n;++a)e.setTextureCube(t[a]||El,s[a])}function tp(o,t,e){const i=this.cache,n=t.length,s=Zs(e,n);Te(i,s)||(o.uniform1iv(this.addr,s),Ee(i,s));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||bl,s[a])}function ep(o){switch(o){case 5126:return Uf;case 35664:return Nf;case 35665:return Of;case 35666:return zf;case 35674:return kf;case 35675:return Gf;case 35676:return Vf;case 5124:case 35670:return Hf;case 35667:case 35671:return Wf;case 35668:case 35672:return Xf;case 35669:case 35673:return Yf;case 5125:return qf;case 36294:return Zf;case 36295:return $f;case 36296:return Kf;case 35678:case 36198:case 36298:case 36306:case 35682:return jf;case 35679:case 36299:case 36307:return Jf;case 35680:case 36300:case 36308:case 36293:return Qf;case 36289:case 36303:case 36311:case 36292:return tp}}class ip{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Ff(e.type)}}class np{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ep(e.type)}}class sp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let s=0,a=n.length;s!==a;++s){const r=n[s];r.setValue(t,e[r.id],i)}}}const Eo=/(\w+)(\])?(\[|\.)?/g;function wr(o,t){o.seq.push(t),o.map[t.id]=t}function op(o,t,e){const i=o.name,n=i.length;for(Eo.lastIndex=0;;){const s=Eo.exec(i),a=Eo.lastIndex;let r=s[1];const c=s[2]==="]",h=s[3];if(c&&(r=r|0),h===void 0||h==="["&&a+2===n){wr(e,h===void 0?new ip(r,o,t):new np(r,o,t));break}else{let u=e.map[r];u===void 0&&(u=new sp(r),wr(e,u)),e=u}}}class Gs{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const s=t.getActiveUniform(e,n),a=t.getUniformLocation(e,s.name);op(s,a,this)}}setValue(t,e,i,n){const s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,a=e.length;s!==a;++s){const r=e[s],c=i[r.id];c.needsUpdate!==!1&&r.setValue(t,c.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,s=t.length;n!==s;++n){const a=t[n];a.id in e&&i.push(a)}return i}}function Sr(o,t,e){const i=o.createShader(t);return o.shaderSource(i,e),o.compileShader(i),i}const ap=37297;let rp=0;function lp(o,t){const e=o.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=n;a<s;a++){const r=a+1;i.push(`${r===t?">":" "} ${r}: ${e[a]}`)}return i.join(`
`)}const br=new Xt;function cp(o){se._getMatrix(br,se.workingColorSpace,o);const t=`mat3( ${br.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(o)){case qs:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function Tr(o,t,e){const i=o.getShaderParameter(t,o.COMPILE_STATUS),n=o.getShaderInfoLog(t).trim();if(i&&n==="")return"";const s=/ERROR: 0:(\d+)/.exec(n);if(s){const a=parseInt(s[1]);return e.toUpperCase()+`

`+n+`

`+lp(o.getShaderSource(t),a)}else return n}function hp(o,t){const e=cp(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function dp(o,t){let e;switch(t){case uc:e="Linear";break;case fc:e="Reinhard";break;case pc:e="Cineon";break;case mc:e="ACESFilmic";break;case xc:e="AgX";break;case vc:e="Neutral";break;case gc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+o+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const As=new x;function up(){se.getLuminanceCoefficients(As);const o=As.x.toFixed(4),t=As.y.toFixed(4),e=As.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fp(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($n).join(`
`)}function pp(o){const t=[];for(const e in o){const i=o[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function mp(o,t){const e={},i=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const s=o.getActiveAttrib(t,n),a=s.name;let r=1;s.type===o.FLOAT_MAT2&&(r=2),s.type===o.FLOAT_MAT3&&(r=3),s.type===o.FLOAT_MAT4&&(r=4),e[a]={type:s.type,location:o.getAttribLocation(t,a),locationSize:r}}return e}function $n(o){return o!==""}function Er(o,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ar(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const gp=/^[ \t]*#include +<([\w\d./]+)>/gm;function ga(o){return o.replace(gp,vp)}const xp=new Map;function vp(o,t){let e=qt[t];if(e===void 0){const i=xp.get(t);if(i!==void 0)e=qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return ga(e)}const Mp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cr(o){return o.replace(Mp,yp)}function yp(o,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Rr(o){let t=`precision ${o.precision} float;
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
	`;return o.precision==="highp"?t+=`
#define HIGH_PRECISION`:o.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function _p(o){let t="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Kr?t="SHADOWMAP_TYPE_PCF":o.shadowMapType===Xl?t="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===bi&&(t="SHADOWMAP_TYPE_VSM"),t}function wp(o){let t="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case In:case Bn:t="ENVMAP_TYPE_CUBE";break;case Ys:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Sp(o){let t="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case Bn:t="ENVMAP_MODE_REFRACTION";break}return t}function bp(o){let t="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case jr:t="ENVMAP_BLENDING_MULTIPLY";break;case hc:t="ENVMAP_BLENDING_MIX";break;case dc:t="ENVMAP_BLENDING_ADD";break}return t}function Tp(o){const t=o.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function Ep(o,t,e,i){const n=o.getContext(),s=e.defines;let a=e.vertexShader,r=e.fragmentShader;const c=_p(e),h=wp(e),l=Sp(e),u=bp(e),f=Tp(e),d=fp(e),p=pp(s),v=n.createProgram();let g,m,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter($n).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter($n).join(`
`),m.length>0&&(m+=`
`)):(g=[Rr(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($n).join(`
`),m=[Rr(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ki?"#define TONE_MAPPING":"",e.toneMapping!==ki?qt.tonemapping_pars_fragment:"",e.toneMapping!==ki?dp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,hp("linearToOutputTexel",e.outputColorSpace),up(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($n).join(`
`)),a=ga(a),a=Er(a,e),a=Ar(a,e),r=ga(r),r=Er(r,e),r=Ar(r,e),a=Cr(a),r=Cr(r),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Ga?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ga?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const w=b+g+a,S=b+m+r,B=Sr(n,n.VERTEX_SHADER,w),D=Sr(n,n.FRAGMENT_SHADER,S);n.attachShader(v,B),n.attachShader(v,D),e.index0AttributeName!==void 0?n.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function C(P){if(o.debug.checkShaderErrors){const O=n.getProgramInfoLog(v).trim(),N=n.getShaderInfoLog(B).trim(),Y=n.getShaderInfoLog(D).trim();let J=!0,j=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(J=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(n,v,B,D);else{const it=Tr(n,B,"vertex"),Z=Tr(n,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+O+`
`+it+`
`+Z)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(N===""||Y==="")&&(j=!1);j&&(P.diagnostics={runnable:J,programLog:O,vertexShader:{log:N,prefix:g},fragmentShader:{log:Y,prefix:m}})}n.deleteShader(B),n.deleteShader(D),I=new Gs(n,v),T=mp(n,v)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=n.getProgramParameter(v,ap)),_},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=rp++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=B,this.fragmentShader=D,this}let Ap=0;class Cp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Rp(t),e.set(t,i)),i}}class Rp{constructor(t){this.id=Ap++,this.code=t,this.usedTimes=0}}function Pp(o,t,e,i,n,s,a){const r=new pl,c=new Cp,h=new Set,l=[],u=n.logarithmicDepthBuffer,f=n.vertexTextures;let d=n.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(T){return h.add(T),T===0?"uv":`uv${T}`}function g(T,_,P,O,N){const Y=O.fog,J=N.geometry,j=T.isMeshStandardMaterial?O.environment:null,it=(T.isMeshStandardMaterial?e:t).get(T.envMap||j),Z=it&&it.mapping===Ys?it.image.height:null,ut=p[T.type];T.precision!==null&&(d=n.getMaxPrecision(T.precision),d!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",d,"instead."));const M=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,F=M!==void 0?M.length:0;let H=0;J.morphAttributes.position!==void 0&&(H=1),J.morphAttributes.normal!==void 0&&(H=2),J.morphAttributes.color!==void 0&&(H=3);let dt,$,at,At;if(ut){const ne=gi[ut];dt=ne.vertexShader,$=ne.fragmentShader}else dt=T.vertexShader,$=T.fragmentShader,c.update(T),at=c.getVertexShaderID(T),At=c.getFragmentShaderID(T);const xt=o.getRenderTarget(),Dt=o.state.buffers.depth.getReversed(),zt=N.isInstancedMesh===!0,Gt=N.isBatchedMesh===!0,re=!!T.map,Jt=!!T.matcap,ce=!!it,V=!!T.aoMap,xe=!!T.lightMap,Qt=!!T.bumpMap,Vt=!!T.normalMap,Bt=!!T.displacementMap,ue=!!T.emissiveMap,Et=!!T.metalnessMap,R=!!T.roughnessMap,E=T.anisotropy>0,W=T.clearcoat>0,et=T.dispersion>0,ot=T.iridescence>0,nt=T.sheen>0,Ct=T.transmission>0,pt=E&&!!T.anisotropyMap,mt=W&&!!T.clearcoatMap,Yt=W&&!!T.clearcoatNormalMap,lt=W&&!!T.clearcoatRoughnessMap,St=ot&&!!T.iridescenceMap,Pt=ot&&!!T.iridescenceThicknessMap,Ut=nt&&!!T.sheenColorMap,bt=nt&&!!T.sheenRoughnessMap,Ht=!!T.specularMap,Nt=!!T.specularColorMap,oe=!!T.specularIntensityMap,z=Ct&&!!T.transmissionMap,gt=Ct&&!!T.thicknessMap,tt=!!T.gradientMap,st=!!T.alphaMap,Mt=T.alphaTest>0,vt=!!T.alphaHash,kt=!!T.extensions;let pe=ki;T.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(pe=o.toneMapping);const Se={shaderID:ut,shaderType:T.type,shaderName:T.name,vertexShader:dt,fragmentShader:$,defines:T.defines,customVertexShaderID:at,customFragmentShaderID:At,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:d,batching:Gt,batchingColor:Gt&&N._colorsTexture!==null,instancing:zt,instancingColor:zt&&N.instanceColor!==null,instancingMorph:zt&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:xt===null?o.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:On,alphaToCoverage:!!T.alphaToCoverage,map:re,matcap:Jt,envMap:ce,envMapMode:ce&&it.mapping,envMapCubeUVHeight:Z,aoMap:V,lightMap:xe,bumpMap:Qt,normalMap:Vt,displacementMap:f&&Bt,emissiveMap:ue,normalMapObjectSpace:Vt&&T.normalMapType===wc,normalMapTangentSpace:Vt&&T.normalMapType===cl,metalnessMap:Et,roughnessMap:R,anisotropy:E,anisotropyMap:pt,clearcoat:W,clearcoatMap:mt,clearcoatNormalMap:Yt,clearcoatRoughnessMap:lt,dispersion:et,iridescence:ot,iridescenceMap:St,iridescenceThicknessMap:Pt,sheen:nt,sheenColorMap:Ut,sheenRoughnessMap:bt,specularMap:Ht,specularColorMap:Nt,specularIntensityMap:oe,transmission:Ct,transmissionMap:z,thicknessMap:gt,gradientMap:tt,opaque:T.transparent===!1&&T.blending===Cn&&T.alphaToCoverage===!1,alphaMap:st,alphaTest:Mt,alphaHash:vt,combine:T.combine,mapUv:re&&v(T.map.channel),aoMapUv:V&&v(T.aoMap.channel),lightMapUv:xe&&v(T.lightMap.channel),bumpMapUv:Qt&&v(T.bumpMap.channel),normalMapUv:Vt&&v(T.normalMap.channel),displacementMapUv:Bt&&v(T.displacementMap.channel),emissiveMapUv:ue&&v(T.emissiveMap.channel),metalnessMapUv:Et&&v(T.metalnessMap.channel),roughnessMapUv:R&&v(T.roughnessMap.channel),anisotropyMapUv:pt&&v(T.anisotropyMap.channel),clearcoatMapUv:mt&&v(T.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&v(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&v(T.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&v(T.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&v(T.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&v(T.sheenColorMap.channel),sheenRoughnessMapUv:bt&&v(T.sheenRoughnessMap.channel),specularMapUv:Ht&&v(T.specularMap.channel),specularColorMapUv:Nt&&v(T.specularColorMap.channel),specularIntensityMapUv:oe&&v(T.specularIntensityMap.channel),transmissionMapUv:z&&v(T.transmissionMap.channel),thicknessMapUv:gt&&v(T.thicknessMap.channel),alphaMapUv:st&&v(T.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(Vt||E),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!J.attributes.uv&&(re||st),fog:!!Y,useFog:T.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Dt,skinning:N.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:H,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:o.shadowMap.enabled&&P.length>0,shadowMapType:o.shadowMap.type,toneMapping:pe,decodeVideoTexture:re&&T.map.isVideoTexture===!0&&se.getTransfer(T.map.colorSpace)===he,decodeVideoTextureEmissive:ue&&T.emissiveMap.isVideoTexture===!0&&se.getTransfer(T.emissiveMap.colorSpace)===he,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===ii,flipSided:T.side===ke,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:kt&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&T.extensions.multiDraw===!0||Gt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Se.vertexUv1s=h.has(1),Se.vertexUv2s=h.has(2),Se.vertexUv3s=h.has(3),h.clear(),Se}function m(T){const _=[];if(T.shaderID?_.push(T.shaderID):(_.push(T.customVertexShaderID),_.push(T.customFragmentShaderID)),T.defines!==void 0)for(const P in T.defines)_.push(P),_.push(T.defines[P]);return T.isRawShaderMaterial===!1&&(b(_,T),w(_,T),_.push(o.outputColorSpace)),_.push(T.customProgramCacheKey),_.join()}function b(T,_){T.push(_.precision),T.push(_.outputColorSpace),T.push(_.envMapMode),T.push(_.envMapCubeUVHeight),T.push(_.mapUv),T.push(_.alphaMapUv),T.push(_.lightMapUv),T.push(_.aoMapUv),T.push(_.bumpMapUv),T.push(_.normalMapUv),T.push(_.displacementMapUv),T.push(_.emissiveMapUv),T.push(_.metalnessMapUv),T.push(_.roughnessMapUv),T.push(_.anisotropyMapUv),T.push(_.clearcoatMapUv),T.push(_.clearcoatNormalMapUv),T.push(_.clearcoatRoughnessMapUv),T.push(_.iridescenceMapUv),T.push(_.iridescenceThicknessMapUv),T.push(_.sheenColorMapUv),T.push(_.sheenRoughnessMapUv),T.push(_.specularMapUv),T.push(_.specularColorMapUv),T.push(_.specularIntensityMapUv),T.push(_.transmissionMapUv),T.push(_.thicknessMapUv),T.push(_.combine),T.push(_.fogExp2),T.push(_.sizeAttenuation),T.push(_.morphTargetsCount),T.push(_.morphAttributeCount),T.push(_.numDirLights),T.push(_.numPointLights),T.push(_.numSpotLights),T.push(_.numSpotLightMaps),T.push(_.numHemiLights),T.push(_.numRectAreaLights),T.push(_.numDirLightShadows),T.push(_.numPointLightShadows),T.push(_.numSpotLightShadows),T.push(_.numSpotLightShadowsWithMaps),T.push(_.numLightProbes),T.push(_.shadowMapType),T.push(_.toneMapping),T.push(_.numClippingPlanes),T.push(_.numClipIntersection),T.push(_.depthPacking)}function w(T,_){r.disableAll(),_.supportsVertexTextures&&r.enable(0),_.instancing&&r.enable(1),_.instancingColor&&r.enable(2),_.instancingMorph&&r.enable(3),_.matcap&&r.enable(4),_.envMap&&r.enable(5),_.normalMapObjectSpace&&r.enable(6),_.normalMapTangentSpace&&r.enable(7),_.clearcoat&&r.enable(8),_.iridescence&&r.enable(9),_.alphaTest&&r.enable(10),_.vertexColors&&r.enable(11),_.vertexAlphas&&r.enable(12),_.vertexUv1s&&r.enable(13),_.vertexUv2s&&r.enable(14),_.vertexUv3s&&r.enable(15),_.vertexTangents&&r.enable(16),_.anisotropy&&r.enable(17),_.alphaHash&&r.enable(18),_.batching&&r.enable(19),_.dispersion&&r.enable(20),_.batchingColor&&r.enable(21),T.push(r.mask),r.disableAll(),_.fog&&r.enable(0),_.useFog&&r.enable(1),_.flatShading&&r.enable(2),_.logarithmicDepthBuffer&&r.enable(3),_.reverseDepthBuffer&&r.enable(4),_.skinning&&r.enable(5),_.morphTargets&&r.enable(6),_.morphNormals&&r.enable(7),_.morphColors&&r.enable(8),_.premultipliedAlpha&&r.enable(9),_.shadowMapEnabled&&r.enable(10),_.doubleSided&&r.enable(11),_.flipSided&&r.enable(12),_.useDepthPacking&&r.enable(13),_.dithering&&r.enable(14),_.transmission&&r.enable(15),_.sheen&&r.enable(16),_.opaque&&r.enable(17),_.pointsUvs&&r.enable(18),_.decodeVideoTexture&&r.enable(19),_.decodeVideoTextureEmissive&&r.enable(20),_.alphaToCoverage&&r.enable(21),T.push(r.mask)}function S(T){const _=p[T.type];let P;if(_){const O=gi[_];P=uh.clone(O.uniforms)}else P=T.uniforms;return P}function B(T,_){let P;for(let O=0,N=l.length;O<N;O++){const Y=l[O];if(Y.cacheKey===_){P=Y,++P.usedTimes;break}}return P===void 0&&(P=new Ep(o,_,T,s),l.push(P)),P}function D(T){if(--T.usedTimes===0){const _=l.indexOf(T);l[_]=l[l.length-1],l.pop(),T.destroy()}}function C(T){c.remove(T)}function I(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:S,acquireProgram:B,releaseProgram:D,releaseShaderCache:C,programs:l,dispose:I}}function Lp(){let o=new WeakMap;function t(a){return o.has(a)}function e(a){let r=o.get(a);return r===void 0&&(r={},o.set(a,r)),r}function i(a){o.delete(a)}function n(a,r,c){o.get(a)[r]=c}function s(){o=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function Dp(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.z!==t.z?o.z-t.z:o.id-t.id}function Pr(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function Lr(){const o=[];let t=0;const e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function a(u,f,d,p,v,g){let m=o[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:v,group:g},o[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=v,m.group=g),t++,m}function r(u,f,d,p,v,g){const m=a(u,f,d,p,v,g);d.transmission>0?i.push(m):d.transparent===!0?n.push(m):e.push(m)}function c(u,f,d,p,v,g){const m=a(u,f,d,p,v,g);d.transmission>0?i.unshift(m):d.transparent===!0?n.unshift(m):e.unshift(m)}function h(u,f){e.length>1&&e.sort(u||Dp),i.length>1&&i.sort(f||Pr),n.length>1&&n.sort(f||Pr)}function l(){for(let u=t,f=o.length;u<f;u++){const d=o[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:r,unshift:c,finish:l,sort:h}}function Ip(){let o=new WeakMap;function t(i,n){const s=o.get(i);let a;return s===void 0?(a=new Lr,o.set(i,[a])):n>=s.length?(a=new Lr,s.push(a)):a=s[n],a}function e(){o=new WeakMap}return{get:t,dispose:e}}function Bp(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new x,color:new It};break;case"SpotLight":e={position:new x,direction:new x,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new x,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new x,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new x,halfWidth:new x,halfHeight:new x};break}return o[t.id]=e,e}}}function Fp(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=e,e}}}let Up=0;function Np(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function Op(o){const t=new Bp,e=Fp(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new x);const n=new x,s=new ge,a=new ge;function r(h){let l=0,u=0,f=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let d=0,p=0,v=0,g=0,m=0,b=0,w=0,S=0,B=0,D=0,C=0;h.sort(Np);for(let T=0,_=h.length;T<_;T++){const P=h[T],O=P.color,N=P.intensity,Y=P.distance,J=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)l+=O.r*N,u+=O.g*N,f+=O.b*N;else if(P.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(P.sh.coefficients[j],N);C++}else if(P.isDirectionalLight){const j=t.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const it=P.shadow,Z=e.get(P);Z.shadowIntensity=it.intensity,Z.shadowBias=it.bias,Z.shadowNormalBias=it.normalBias,Z.shadowRadius=it.radius,Z.shadowMapSize=it.mapSize,i.directionalShadow[d]=Z,i.directionalShadowMap[d]=J,i.directionalShadowMatrix[d]=P.shadow.matrix,b++}i.directional[d]=j,d++}else if(P.isSpotLight){const j=t.get(P);j.position.setFromMatrixPosition(P.matrixWorld),j.color.copy(O).multiplyScalar(N),j.distance=Y,j.coneCos=Math.cos(P.angle),j.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),j.decay=P.decay,i.spot[v]=j;const it=P.shadow;if(P.map&&(i.spotLightMap[B]=P.map,B++,it.updateMatrices(P),P.castShadow&&D++),i.spotLightMatrix[v]=it.matrix,P.castShadow){const Z=e.get(P);Z.shadowIntensity=it.intensity,Z.shadowBias=it.bias,Z.shadowNormalBias=it.normalBias,Z.shadowRadius=it.radius,Z.shadowMapSize=it.mapSize,i.spotShadow[v]=Z,i.spotShadowMap[v]=J,S++}v++}else if(P.isRectAreaLight){const j=t.get(P);j.color.copy(O).multiplyScalar(N),j.halfWidth.set(P.width*.5,0,0),j.halfHeight.set(0,P.height*.5,0),i.rectArea[g]=j,g++}else if(P.isPointLight){const j=t.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),j.distance=P.distance,j.decay=P.decay,P.castShadow){const it=P.shadow,Z=e.get(P);Z.shadowIntensity=it.intensity,Z.shadowBias=it.bias,Z.shadowNormalBias=it.normalBias,Z.shadowRadius=it.radius,Z.shadowMapSize=it.mapSize,Z.shadowCameraNear=it.camera.near,Z.shadowCameraFar=it.camera.far,i.pointShadow[p]=Z,i.pointShadowMap[p]=J,i.pointShadowMatrix[p]=P.shadow.matrix,w++}i.point[p]=j,p++}else if(P.isHemisphereLight){const j=t.get(P);j.skyColor.copy(P.color).multiplyScalar(N),j.groundColor.copy(P.groundColor).multiplyScalar(N),i.hemi[m]=j,m++}}g>0&&(o.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=u,i.ambient[2]=f;const I=i.hash;(I.directionalLength!==d||I.pointLength!==p||I.spotLength!==v||I.rectAreaLength!==g||I.hemiLength!==m||I.numDirectionalShadows!==b||I.numPointShadows!==w||I.numSpotShadows!==S||I.numSpotMaps!==B||I.numLightProbes!==C)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=S+B-D,i.spotLightMap.length=B,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=C,I.directionalLength=d,I.pointLength=p,I.spotLength=v,I.rectAreaLength=g,I.hemiLength=m,I.numDirectionalShadows=b,I.numPointShadows=w,I.numSpotShadows=S,I.numSpotMaps=B,I.numLightProbes=C,i.version=Up++)}function c(h,l){let u=0,f=0,d=0,p=0,v=0;const g=l.matrixWorldInverse;for(let m=0,b=h.length;m<b;m++){const w=h[m];if(w.isDirectionalLight){const S=i.directional[u];S.direction.setFromMatrixPosition(w.matrixWorld),n.setFromMatrixPosition(w.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(g),u++}else if(w.isSpotLight){const S=i.spot[d];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(w.matrixWorld),n.setFromMatrixPosition(w.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(g),d++}else if(w.isRectAreaLight){const S=i.rectArea[p];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(g),a.identity(),s.copy(w.matrixWorld),s.premultiply(g),a.extractRotation(s),S.halfWidth.set(w.width*.5,0,0),S.halfHeight.set(0,w.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),p++}else if(w.isPointLight){const S=i.point[f];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(g),f++}else if(w.isHemisphereLight){const S=i.hemi[v];S.direction.setFromMatrixPosition(w.matrixWorld),S.direction.transformDirection(g),v++}}}return{setup:r,setupView:c,state:i}}function Dr(o){const t=new Op(o),e=[],i=[];function n(l){h.camera=l,e.length=0,i.length=0}function s(l){e.push(l)}function a(l){i.push(l)}function r(){t.setup(e)}function c(l){t.setupView(e,l)}const h={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:h,setupLights:r,setupLightsView:c,pushLight:s,pushShadow:a}}function zp(o){let t=new WeakMap;function e(n,s=0){const a=t.get(n);let r;return a===void 0?(r=new Dr(o),t.set(n,[r])):s>=a.length?(r=new Dr(o),a.push(r)):r=a[s],r}function i(){t=new WeakMap}return{get:e,dispose:i}}class kp extends cn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=yc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Gp extends cn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Vp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hp=`uniform sampler2D shadow_pass;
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
}`;function Wp(o,t,e){let i=new Ra;const n=new ie,s=new ie,a=new de,r=new kp({depthPacking:_c}),c=new Gp,h={},l=e.maxTextureSize,u={[Gi]:ke,[ke]:Gi,[ii]:ii},f=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:Vp,fragmentShader:Hp}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new we;p.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new L(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kr;let m=this.type;this.render=function(D,C,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||D.length===0)return;const T=o.getRenderTarget(),_=o.getActiveCubeFace(),P=o.getActiveMipmapLevel(),O=o.state;O.setBlending(zi),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const N=m!==bi&&this.type===bi,Y=m===bi&&this.type!==bi;for(let J=0,j=D.length;J<j;J++){const it=D[J],Z=it.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;n.copy(Z.mapSize);const ut=Z.getFrameExtents();if(n.multiply(ut),s.copy(Z.mapSize),(n.x>l||n.y>l)&&(n.x>l&&(s.x=Math.floor(l/ut.x),n.x=s.x*ut.x,Z.mapSize.x=s.x),n.y>l&&(s.y=Math.floor(l/ut.y),n.y=s.y*ut.y,Z.mapSize.y=s.y)),Z.map===null||N===!0||Y===!0){const F=this.type!==bi?{minFilter:Be,magFilter:Be}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Vi(n.x,n.y,F),Z.map.texture.name=it.name+".shadowMap",Z.camera.updateProjectionMatrix()}o.setRenderTarget(Z.map),o.clear();const M=Z.getViewportCount();for(let F=0;F<M;F++){const H=Z.getViewport(F);a.set(s.x*H.x,s.y*H.y,s.x*H.z,s.y*H.w),O.viewport(a),Z.updateMatrices(it,F),i=Z.getFrustum(),S(C,I,Z.camera,it,this.type)}Z.isPointLightShadow!==!0&&this.type===bi&&b(Z,I),Z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,o.setRenderTarget(T,_,P)};function b(D,C){const I=t.update(v);f.defines.VSM_SAMPLES!==D.blurSamples&&(f.defines.VSM_SAMPLES=D.blurSamples,d.defines.VSM_SAMPLES=D.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new Vi(n.x,n.y)),f.uniforms.shadow_pass.value=D.map.texture,f.uniforms.resolution.value=D.mapSize,f.uniforms.radius.value=D.radius,o.setRenderTarget(D.mapPass),o.clear(),o.renderBufferDirect(C,null,I,f,v,null),d.uniforms.shadow_pass.value=D.mapPass.texture,d.uniforms.resolution.value=D.mapSize,d.uniforms.radius.value=D.radius,o.setRenderTarget(D.map),o.clear(),o.renderBufferDirect(C,null,I,d,v,null)}function w(D,C,I,T){let _=null;const P=I.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(P!==void 0)_=P;else if(_=I.isPointLight===!0?c:r,o.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const O=_.uuid,N=C.uuid;let Y=h[O];Y===void 0&&(Y={},h[O]=Y);let J=Y[N];J===void 0&&(J=_.clone(),Y[N]=J,C.addEventListener("dispose",B)),_=J}if(_.visible=C.visible,_.wireframe=C.wireframe,T===bi?_.side=C.shadowSide!==null?C.shadowSide:C.side:_.side=C.shadowSide!==null?C.shadowSide:u[C.side],_.alphaMap=C.alphaMap,_.alphaTest=C.alphaTest,_.map=C.map,_.clipShadows=C.clipShadows,_.clippingPlanes=C.clippingPlanes,_.clipIntersection=C.clipIntersection,_.displacementMap=C.displacementMap,_.displacementScale=C.displacementScale,_.displacementBias=C.displacementBias,_.wireframeLinewidth=C.wireframeLinewidth,_.linewidth=C.linewidth,I.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const O=o.properties.get(_);O.light=I}return _}function S(D,C,I,T,_){if(D.visible===!1)return;if(D.layers.test(C.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&_===bi)&&(!D.frustumCulled||i.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,D.matrixWorld);const N=t.update(D),Y=D.material;if(Array.isArray(Y)){const J=N.groups;for(let j=0,it=J.length;j<it;j++){const Z=J[j],ut=Y[Z.materialIndex];if(ut&&ut.visible){const M=w(D,ut,T,_);D.onBeforeShadow(o,D,C,I,N,M,Z),o.renderBufferDirect(I,null,N,M,D,Z),D.onAfterShadow(o,D,C,I,N,M,Z)}}}else if(Y.visible){const J=w(D,Y,T,_);D.onBeforeShadow(o,D,C,I,N,J,null),o.renderBufferDirect(I,null,N,J,D,null),D.onAfterShadow(o,D,C,I,N,J,null)}}const O=D.children;for(let N=0,Y=O.length;N<Y;N++)S(O[N],C,I,T,_)}function B(D){D.target.removeEventListener("dispose",B);for(const I in h){const T=h[I],_=D.target.uuid;_ in T&&(T[_].dispose(),delete T[_])}}}const Xp={[Bo]:Fo,[Uo]:zo,[No]:ko,[Dn]:Oo,[Fo]:Bo,[zo]:Uo,[ko]:No,[Oo]:Dn};function Yp(o,t){function e(){let z=!1;const gt=new de;let tt=null;const st=new de(0,0,0,0);return{setMask:function(Mt){tt!==Mt&&!z&&(o.colorMask(Mt,Mt,Mt,Mt),tt=Mt)},setLocked:function(Mt){z=Mt},setClear:function(Mt,vt,kt,pe,Se){Se===!0&&(Mt*=pe,vt*=pe,kt*=pe),gt.set(Mt,vt,kt,pe),st.equals(gt)===!1&&(o.clearColor(Mt,vt,kt,pe),st.copy(gt))},reset:function(){z=!1,tt=null,st.set(-1,0,0,0)}}}function i(){let z=!1,gt=!1,tt=null,st=null,Mt=null;return{setReversed:function(vt){if(gt!==vt){const kt=t.get("EXT_clip_control");gt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT);const pe=Mt;Mt=null,this.setClear(pe)}gt=vt},getReversed:function(){return gt},setTest:function(vt){vt?xt(o.DEPTH_TEST):Dt(o.DEPTH_TEST)},setMask:function(vt){tt!==vt&&!z&&(o.depthMask(vt),tt=vt)},setFunc:function(vt){if(gt&&(vt=Xp[vt]),st!==vt){switch(vt){case Bo:o.depthFunc(o.NEVER);break;case Fo:o.depthFunc(o.ALWAYS);break;case Uo:o.depthFunc(o.LESS);break;case Dn:o.depthFunc(o.LEQUAL);break;case No:o.depthFunc(o.EQUAL);break;case Oo:o.depthFunc(o.GEQUAL);break;case zo:o.depthFunc(o.GREATER);break;case ko:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}st=vt}},setLocked:function(vt){z=vt},setClear:function(vt){Mt!==vt&&(gt&&(vt=1-vt),o.clearDepth(vt),Mt=vt)},reset:function(){z=!1,tt=null,st=null,Mt=null,gt=!1}}}function n(){let z=!1,gt=null,tt=null,st=null,Mt=null,vt=null,kt=null,pe=null,Se=null;return{setTest:function(ne){z||(ne?xt(o.STENCIL_TEST):Dt(o.STENCIL_TEST))},setMask:function(ne){gt!==ne&&!z&&(o.stencilMask(ne),gt=ne)},setFunc:function(ne,Ue,De){(tt!==ne||st!==Ue||Mt!==De)&&(o.stencilFunc(ne,Ue,De),tt=ne,st=Ue,Mt=De)},setOp:function(ne,Ue,De){(vt!==ne||kt!==Ue||pe!==De)&&(o.stencilOp(ne,Ue,De),vt=ne,kt=Ue,pe=De)},setLocked:function(ne){z=ne},setClear:function(ne){Se!==ne&&(o.clearStencil(ne),Se=ne)},reset:function(){z=!1,gt=null,tt=null,st=null,Mt=null,vt=null,kt=null,pe=null,Se=null}}}const s=new e,a=new i,r=new n,c=new WeakMap,h=new WeakMap;let l={},u={},f=new WeakMap,d=[],p=null,v=!1,g=null,m=null,b=null,w=null,S=null,B=null,D=null,C=new It(0,0,0),I=0,T=!1,_=null,P=null,O=null,N=null,Y=null;const J=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,it=0;const Z=o.getParameter(o.VERSION);Z.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(Z)[1]),j=it>=1):Z.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),j=it>=2);let ut=null,M={};const F=o.getParameter(o.SCISSOR_BOX),H=o.getParameter(o.VIEWPORT),dt=new de().fromArray(F),$=new de().fromArray(H);function at(z,gt,tt,st){const Mt=new Uint8Array(4),vt=o.createTexture();o.bindTexture(z,vt),o.texParameteri(z,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(z,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let kt=0;kt<tt;kt++)z===o.TEXTURE_3D||z===o.TEXTURE_2D_ARRAY?o.texImage3D(gt,0,o.RGBA,1,1,st,0,o.RGBA,o.UNSIGNED_BYTE,Mt):o.texImage2D(gt+kt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Mt);return vt}const At={};At[o.TEXTURE_2D]=at(o.TEXTURE_2D,o.TEXTURE_2D,1),At[o.TEXTURE_CUBE_MAP]=at(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[o.TEXTURE_2D_ARRAY]=at(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),At[o.TEXTURE_3D]=at(o.TEXTURE_3D,o.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),r.setClear(0),xt(o.DEPTH_TEST),a.setFunc(Dn),Qt(!1),Vt(Fa),xt(o.CULL_FACE),V(zi);function xt(z){l[z]!==!0&&(o.enable(z),l[z]=!0)}function Dt(z){l[z]!==!1&&(o.disable(z),l[z]=!1)}function zt(z,gt){return u[z]!==gt?(o.bindFramebuffer(z,gt),u[z]=gt,z===o.DRAW_FRAMEBUFFER&&(u[o.FRAMEBUFFER]=gt),z===o.FRAMEBUFFER&&(u[o.DRAW_FRAMEBUFFER]=gt),!0):!1}function Gt(z,gt){let tt=d,st=!1;if(z){tt=f.get(gt),tt===void 0&&(tt=[],f.set(gt,tt));const Mt=z.textures;if(tt.length!==Mt.length||tt[0]!==o.COLOR_ATTACHMENT0){for(let vt=0,kt=Mt.length;vt<kt;vt++)tt[vt]=o.COLOR_ATTACHMENT0+vt;tt.length=Mt.length,st=!0}}else tt[0]!==o.BACK&&(tt[0]=o.BACK,st=!0);st&&o.drawBuffers(tt)}function re(z){return p!==z?(o.useProgram(z),p=z,!0):!1}const Jt={[en]:o.FUNC_ADD,[ql]:o.FUNC_SUBTRACT,[Zl]:o.FUNC_REVERSE_SUBTRACT};Jt[$l]=o.MIN,Jt[Kl]=o.MAX;const ce={[jl]:o.ZERO,[Jl]:o.ONE,[Ql]:o.SRC_COLOR,[Do]:o.SRC_ALPHA,[oc]:o.SRC_ALPHA_SATURATE,[nc]:o.DST_COLOR,[ec]:o.DST_ALPHA,[tc]:o.ONE_MINUS_SRC_COLOR,[Io]:o.ONE_MINUS_SRC_ALPHA,[sc]:o.ONE_MINUS_DST_COLOR,[ic]:o.ONE_MINUS_DST_ALPHA,[ac]:o.CONSTANT_COLOR,[rc]:o.ONE_MINUS_CONSTANT_COLOR,[lc]:o.CONSTANT_ALPHA,[cc]:o.ONE_MINUS_CONSTANT_ALPHA};function V(z,gt,tt,st,Mt,vt,kt,pe,Se,ne){if(z===zi){v===!0&&(Dt(o.BLEND),v=!1);return}if(v===!1&&(xt(o.BLEND),v=!0),z!==Yl){if(z!==g||ne!==T){if((m!==en||S!==en)&&(o.blendEquation(o.FUNC_ADD),m=en,S=en),ne)switch(z){case Cn:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Ua:o.blendFunc(o.ONE,o.ONE);break;case Na:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Oa:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Cn:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Ua:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Na:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Oa:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}b=null,w=null,B=null,D=null,C.set(0,0,0),I=0,g=z,T=ne}return}Mt=Mt||gt,vt=vt||tt,kt=kt||st,(gt!==m||Mt!==S)&&(o.blendEquationSeparate(Jt[gt],Jt[Mt]),m=gt,S=Mt),(tt!==b||st!==w||vt!==B||kt!==D)&&(o.blendFuncSeparate(ce[tt],ce[st],ce[vt],ce[kt]),b=tt,w=st,B=vt,D=kt),(pe.equals(C)===!1||Se!==I)&&(o.blendColor(pe.r,pe.g,pe.b,Se),C.copy(pe),I=Se),g=z,T=!1}function xe(z,gt){z.side===ii?Dt(o.CULL_FACE):xt(o.CULL_FACE);let tt=z.side===ke;gt&&(tt=!tt),Qt(tt),z.blending===Cn&&z.transparent===!1?V(zi):V(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),s.setMask(z.colorWrite);const st=z.stencilWrite;r.setTest(st),st&&(r.setMask(z.stencilWriteMask),r.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),r.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ue(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?xt(o.SAMPLE_ALPHA_TO_COVERAGE):Dt(o.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(z){_!==z&&(z?o.frontFace(o.CW):o.frontFace(o.CCW),_=z)}function Vt(z){z!==Vl?(xt(o.CULL_FACE),z!==P&&(z===Fa?o.cullFace(o.BACK):z===Hl?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Dt(o.CULL_FACE),P=z}function Bt(z){z!==O&&(j&&o.lineWidth(z),O=z)}function ue(z,gt,tt){z?(xt(o.POLYGON_OFFSET_FILL),(N!==gt||Y!==tt)&&(o.polygonOffset(gt,tt),N=gt,Y=tt)):Dt(o.POLYGON_OFFSET_FILL)}function Et(z){z?xt(o.SCISSOR_TEST):Dt(o.SCISSOR_TEST)}function R(z){z===void 0&&(z=o.TEXTURE0+J-1),ut!==z&&(o.activeTexture(z),ut=z)}function E(z,gt,tt){tt===void 0&&(ut===null?tt=o.TEXTURE0+J-1:tt=ut);let st=M[tt];st===void 0&&(st={type:void 0,texture:void 0},M[tt]=st),(st.type!==z||st.texture!==gt)&&(ut!==tt&&(o.activeTexture(tt),ut=tt),o.bindTexture(z,gt||At[z]),st.type=z,st.texture=gt)}function W(){const z=M[ut];z!==void 0&&z.type!==void 0&&(o.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function et(){try{o.compressedTexImage2D.apply(o,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ot(){try{o.compressedTexImage3D.apply(o,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function nt(){try{o.texSubImage2D.apply(o,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ct(){try{o.texSubImage3D.apply(o,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pt(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function mt(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Yt(){try{o.texStorage2D.apply(o,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function lt(){try{o.texStorage3D.apply(o,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function St(){try{o.texImage2D.apply(o,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pt(){try{o.texImage3D.apply(o,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ut(z){dt.equals(z)===!1&&(o.scissor(z.x,z.y,z.z,z.w),dt.copy(z))}function bt(z){$.equals(z)===!1&&(o.viewport(z.x,z.y,z.z,z.w),$.copy(z))}function Ht(z,gt){let tt=h.get(gt);tt===void 0&&(tt=new WeakMap,h.set(gt,tt));let st=tt.get(z);st===void 0&&(st=o.getUniformBlockIndex(gt,z.name),tt.set(z,st))}function Nt(z,gt){const st=h.get(gt).get(z);c.get(gt)!==st&&(o.uniformBlockBinding(gt,st,z.__bindingPointIndex),c.set(gt,st))}function oe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),a.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),l={},ut=null,M={},u={},f=new WeakMap,d=[],p=null,v=!1,g=null,m=null,b=null,w=null,S=null,B=null,D=null,C=new It(0,0,0),I=0,T=!1,_=null,P=null,O=null,N=null,Y=null,dt.set(0,0,o.canvas.width,o.canvas.height),$.set(0,0,o.canvas.width,o.canvas.height),s.reset(),a.reset(),r.reset()}return{buffers:{color:s,depth:a,stencil:r},enable:xt,disable:Dt,bindFramebuffer:zt,drawBuffers:Gt,useProgram:re,setBlending:V,setMaterial:xe,setFlipSided:Qt,setCullFace:Vt,setLineWidth:Bt,setPolygonOffset:ue,setScissorTest:Et,activeTexture:R,bindTexture:E,unbindTexture:W,compressedTexImage2D:et,compressedTexImage3D:ot,texImage2D:St,texImage3D:Pt,updateUBOMapping:Ht,uniformBlockBinding:Nt,texStorage2D:Yt,texStorage3D:lt,texSubImage2D:nt,texSubImage3D:Ct,compressedTexSubImage2D:pt,compressedTexSubImage3D:mt,scissor:Ut,viewport:bt,reset:oe}}function Ir(o,t,e,i){const n=qp(i);switch(e){case il:return o*t;case sl:return o*t;case ol:return o*t*2;case al:return o*t/n.components*n.byteLength;case ba:return o*t/n.components*n.byteLength;case rl:return o*t*2/n.components*n.byteLength;case Ta:return o*t*2/n.components*n.byteLength;case nl:return o*t*3/n.components*n.byteLength;case ui:return o*t*4/n.components*n.byteLength;case Ea:return o*t*4/n.components*n.byteLength;case Us:case Ns:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Os:case zs:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Xo:case qo:return Math.max(o,16)*Math.max(t,8)/4;case Wo:case Yo:return Math.max(o,8)*Math.max(t,8)/2;case Zo:case $o:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Ko:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case jo:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Jo:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case Qo:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case ta:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case ea:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case ia:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case na:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case sa:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case oa:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case aa:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case ra:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case la:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case ca:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case ha:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case ks:case da:case ua:return Math.ceil(o/4)*Math.ceil(t/4)*16;case ll:case fa:return Math.ceil(o/4)*Math.ceil(t/4)*8;case pa:case ma:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qp(o){switch(o){case vi:case Qr:return{byteLength:1,components:1};case Jn:case tl:case es:return{byteLength:2,components:1};case wa:case Sa:return{byteLength:2,components:4};case rn:case _a:case Ti:return{byteLength:4,components:1};case el:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}function Zp(o,t,e,i,n,s,a){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ie,l=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,E){return d?new OffscreenCanvas(R,E):Hs("canvas")}function v(R,E,W){let et=1;const ot=Et(R);if((ot.width>W||ot.height>W)&&(et=W/Math.max(ot.width,ot.height)),et<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const nt=Math.floor(et*ot.width),Ct=Math.floor(et*ot.height);u===void 0&&(u=p(nt,Ct));const pt=E?p(nt,Ct):u;return pt.width=nt,pt.height=Ct,pt.getContext("2d").drawImage(R,0,0,nt,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+nt+"x"+Ct+")."),pt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),R;return R}function g(R){return R.generateMipmaps}function m(R){o.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?o.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function w(R,E,W,et,ot=!1){if(R!==null){if(o[R]!==void 0)return o[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let nt=E;if(E===o.RED&&(W===o.FLOAT&&(nt=o.R32F),W===o.HALF_FLOAT&&(nt=o.R16F),W===o.UNSIGNED_BYTE&&(nt=o.R8)),E===o.RED_INTEGER&&(W===o.UNSIGNED_BYTE&&(nt=o.R8UI),W===o.UNSIGNED_SHORT&&(nt=o.R16UI),W===o.UNSIGNED_INT&&(nt=o.R32UI),W===o.BYTE&&(nt=o.R8I),W===o.SHORT&&(nt=o.R16I),W===o.INT&&(nt=o.R32I)),E===o.RG&&(W===o.FLOAT&&(nt=o.RG32F),W===o.HALF_FLOAT&&(nt=o.RG16F),W===o.UNSIGNED_BYTE&&(nt=o.RG8)),E===o.RG_INTEGER&&(W===o.UNSIGNED_BYTE&&(nt=o.RG8UI),W===o.UNSIGNED_SHORT&&(nt=o.RG16UI),W===o.UNSIGNED_INT&&(nt=o.RG32UI),W===o.BYTE&&(nt=o.RG8I),W===o.SHORT&&(nt=o.RG16I),W===o.INT&&(nt=o.RG32I)),E===o.RGB_INTEGER&&(W===o.UNSIGNED_BYTE&&(nt=o.RGB8UI),W===o.UNSIGNED_SHORT&&(nt=o.RGB16UI),W===o.UNSIGNED_INT&&(nt=o.RGB32UI),W===o.BYTE&&(nt=o.RGB8I),W===o.SHORT&&(nt=o.RGB16I),W===o.INT&&(nt=o.RGB32I)),E===o.RGBA_INTEGER&&(W===o.UNSIGNED_BYTE&&(nt=o.RGBA8UI),W===o.UNSIGNED_SHORT&&(nt=o.RGBA16UI),W===o.UNSIGNED_INT&&(nt=o.RGBA32UI),W===o.BYTE&&(nt=o.RGBA8I),W===o.SHORT&&(nt=o.RGBA16I),W===o.INT&&(nt=o.RGBA32I)),E===o.RGB&&W===o.UNSIGNED_INT_5_9_9_9_REV&&(nt=o.RGB9_E5),E===o.RGBA){const Ct=ot?qs:se.getTransfer(et);W===o.FLOAT&&(nt=o.RGBA32F),W===o.HALF_FLOAT&&(nt=o.RGBA16F),W===o.UNSIGNED_BYTE&&(nt=Ct===he?o.SRGB8_ALPHA8:o.RGBA8),W===o.UNSIGNED_SHORT_4_4_4_4&&(nt=o.RGBA4),W===o.UNSIGNED_SHORT_5_5_5_1&&(nt=o.RGB5_A1)}return(nt===o.R16F||nt===o.R32F||nt===o.RG16F||nt===o.RG32F||nt===o.RGBA16F||nt===o.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function S(R,E){let W;return R?E===null||E===rn||E===Fn?W=o.DEPTH24_STENCIL8:E===Ti?W=o.DEPTH32F_STENCIL8:E===Jn&&(W=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===rn||E===Fn?W=o.DEPTH_COMPONENT24:E===Ti?W=o.DEPTH_COMPONENT32F:E===Jn&&(W=o.DEPTH_COMPONENT16),W}function B(R,E){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==Be&&R.minFilter!==xi?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function D(R){const E=R.target;E.removeEventListener("dispose",D),I(E),E.isVideoTexture&&l.delete(E)}function C(R){const E=R.target;E.removeEventListener("dispose",C),_(E)}function I(R){const E=i.get(R);if(E.__webglInit===void 0)return;const W=R.source,et=f.get(W);if(et){const ot=et[E.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&T(R),Object.keys(et).length===0&&f.delete(W)}i.remove(R)}function T(R){const E=i.get(R);o.deleteTexture(E.__webglTexture);const W=R.source,et=f.get(W);delete et[E.__cacheKey],a.memory.textures--}function _(R){const E=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(E.__webglFramebuffer[et]))for(let ot=0;ot<E.__webglFramebuffer[et].length;ot++)o.deleteFramebuffer(E.__webglFramebuffer[et][ot]);else o.deleteFramebuffer(E.__webglFramebuffer[et]);E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer[et])}else{if(Array.isArray(E.__webglFramebuffer))for(let et=0;et<E.__webglFramebuffer.length;et++)o.deleteFramebuffer(E.__webglFramebuffer[et]);else o.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&o.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let et=0;et<E.__webglColorRenderbuffer.length;et++)E.__webglColorRenderbuffer[et]&&o.deleteRenderbuffer(E.__webglColorRenderbuffer[et]);E.__webglDepthRenderbuffer&&o.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const W=R.textures;for(let et=0,ot=W.length;et<ot;et++){const nt=i.get(W[et]);nt.__webglTexture&&(o.deleteTexture(nt.__webglTexture),a.memory.textures--),i.remove(W[et])}i.remove(R)}let P=0;function O(){P=0}function N(){const R=P;return R>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+n.maxTextures),P+=1,R}function Y(R){const E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function J(R,E){const W=i.get(R);if(R.isVideoTexture&&Bt(R),R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){const et=R.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(W,R,E);return}}e.bindTexture(o.TEXTURE_2D,W.__webglTexture,o.TEXTURE0+E)}function j(R,E){const W=i.get(R);if(R.version>0&&W.__version!==R.version){$(W,R,E);return}e.bindTexture(o.TEXTURE_2D_ARRAY,W.__webglTexture,o.TEXTURE0+E)}function it(R,E){const W=i.get(R);if(R.version>0&&W.__version!==R.version){$(W,R,E);return}e.bindTexture(o.TEXTURE_3D,W.__webglTexture,o.TEXTURE0+E)}function Z(R,E){const W=i.get(R);if(R.version>0&&W.__version!==R.version){at(W,R,E);return}e.bindTexture(o.TEXTURE_CUBE_MAP,W.__webglTexture,o.TEXTURE0+E)}const ut={[jn]:o.REPEAT,[sn]:o.CLAMP_TO_EDGE,[Ho]:o.MIRRORED_REPEAT},M={[Be]:o.NEAREST,[Mc]:o.NEAREST_MIPMAP_NEAREST,[rs]:o.NEAREST_MIPMAP_LINEAR,[xi]:o.LINEAR,[Qs]:o.LINEAR_MIPMAP_NEAREST,[on]:o.LINEAR_MIPMAP_LINEAR},F={[Sc]:o.NEVER,[Rc]:o.ALWAYS,[bc]:o.LESS,[hl]:o.LEQUAL,[Tc]:o.EQUAL,[Cc]:o.GEQUAL,[Ec]:o.GREATER,[Ac]:o.NOTEQUAL};function H(R,E){if(E.type===Ti&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===xi||E.magFilter===Qs||E.magFilter===rs||E.magFilter===on||E.minFilter===xi||E.minFilter===Qs||E.minFilter===rs||E.minFilter===on)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(R,o.TEXTURE_WRAP_S,ut[E.wrapS]),o.texParameteri(R,o.TEXTURE_WRAP_T,ut[E.wrapT]),(R===o.TEXTURE_3D||R===o.TEXTURE_2D_ARRAY)&&o.texParameteri(R,o.TEXTURE_WRAP_R,ut[E.wrapR]),o.texParameteri(R,o.TEXTURE_MAG_FILTER,M[E.magFilter]),o.texParameteri(R,o.TEXTURE_MIN_FILTER,M[E.minFilter]),E.compareFunction&&(o.texParameteri(R,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(R,o.TEXTURE_COMPARE_FUNC,F[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Be||E.minFilter!==rs&&E.minFilter!==on||E.type===Ti&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");o.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,n.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function dt(R,E){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",D));const et=E.source;let ot=f.get(et);ot===void 0&&(ot={},f.set(et,ot));const nt=Y(E);if(nt!==R.__cacheKey){ot[nt]===void 0&&(ot[nt]={texture:o.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ot[nt].usedTimes++;const Ct=ot[R.__cacheKey];Ct!==void 0&&(ot[R.__cacheKey].usedTimes--,Ct.usedTimes===0&&T(E)),R.__cacheKey=nt,R.__webglTexture=ot[nt].texture}return W}function $(R,E,W){let et=o.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(et=o.TEXTURE_2D_ARRAY),E.isData3DTexture&&(et=o.TEXTURE_3D);const ot=dt(R,E),nt=E.source;e.bindTexture(et,R.__webglTexture,o.TEXTURE0+W);const Ct=i.get(nt);if(nt.version!==Ct.__version||ot===!0){e.activeTexture(o.TEXTURE0+W);const pt=se.getPrimaries(se.workingColorSpace),mt=E.colorSpace===Oi?null:se.getPrimaries(E.colorSpace),Yt=E.colorSpace===Oi||pt===mt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let lt=v(E.image,!1,n.maxTextureSize);lt=ue(E,lt);const St=s.convert(E.format,E.colorSpace),Pt=s.convert(E.type);let Ut=w(E.internalFormat,St,Pt,E.colorSpace,E.isVideoTexture);H(et,E);let bt;const Ht=E.mipmaps,Nt=E.isVideoTexture!==!0,oe=Ct.__version===void 0||ot===!0,z=nt.dataReady,gt=B(E,lt);if(E.isDepthTexture)Ut=S(E.format===Un,E.type),oe&&(Nt?e.texStorage2D(o.TEXTURE_2D,1,Ut,lt.width,lt.height):e.texImage2D(o.TEXTURE_2D,0,Ut,lt.width,lt.height,0,St,Pt,null));else if(E.isDataTexture)if(Ht.length>0){Nt&&oe&&e.texStorage2D(o.TEXTURE_2D,gt,Ut,Ht[0].width,Ht[0].height);for(let tt=0,st=Ht.length;tt<st;tt++)bt=Ht[tt],Nt?z&&e.texSubImage2D(o.TEXTURE_2D,tt,0,0,bt.width,bt.height,St,Pt,bt.data):e.texImage2D(o.TEXTURE_2D,tt,Ut,bt.width,bt.height,0,St,Pt,bt.data);E.generateMipmaps=!1}else Nt?(oe&&e.texStorage2D(o.TEXTURE_2D,gt,Ut,lt.width,lt.height),z&&e.texSubImage2D(o.TEXTURE_2D,0,0,0,lt.width,lt.height,St,Pt,lt.data)):e.texImage2D(o.TEXTURE_2D,0,Ut,lt.width,lt.height,0,St,Pt,lt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Nt&&oe&&e.texStorage3D(o.TEXTURE_2D_ARRAY,gt,Ut,Ht[0].width,Ht[0].height,lt.depth);for(let tt=0,st=Ht.length;tt<st;tt++)if(bt=Ht[tt],E.format!==ui)if(St!==null)if(Nt){if(z)if(E.layerUpdates.size>0){const Mt=Ir(bt.width,bt.height,E.format,E.type);for(const vt of E.layerUpdates){const kt=bt.data.subarray(vt*Mt/bt.data.BYTES_PER_ELEMENT,(vt+1)*Mt/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,tt,0,0,vt,bt.width,bt.height,1,St,kt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,tt,0,0,0,bt.width,bt.height,lt.depth,St,bt.data)}else e.compressedTexImage3D(o.TEXTURE_2D_ARRAY,tt,Ut,bt.width,bt.height,lt.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Nt?z&&e.texSubImage3D(o.TEXTURE_2D_ARRAY,tt,0,0,0,bt.width,bt.height,lt.depth,St,Pt,bt.data):e.texImage3D(o.TEXTURE_2D_ARRAY,tt,Ut,bt.width,bt.height,lt.depth,0,St,Pt,bt.data)}else{Nt&&oe&&e.texStorage2D(o.TEXTURE_2D,gt,Ut,Ht[0].width,Ht[0].height);for(let tt=0,st=Ht.length;tt<st;tt++)bt=Ht[tt],E.format!==ui?St!==null?Nt?z&&e.compressedTexSubImage2D(o.TEXTURE_2D,tt,0,0,bt.width,bt.height,St,bt.data):e.compressedTexImage2D(o.TEXTURE_2D,tt,Ut,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?z&&e.texSubImage2D(o.TEXTURE_2D,tt,0,0,bt.width,bt.height,St,Pt,bt.data):e.texImage2D(o.TEXTURE_2D,tt,Ut,bt.width,bt.height,0,St,Pt,bt.data)}else if(E.isDataArrayTexture)if(Nt){if(oe&&e.texStorage3D(o.TEXTURE_2D_ARRAY,gt,Ut,lt.width,lt.height,lt.depth),z)if(E.layerUpdates.size>0){const tt=Ir(lt.width,lt.height,E.format,E.type);for(const st of E.layerUpdates){const Mt=lt.data.subarray(st*tt/lt.data.BYTES_PER_ELEMENT,(st+1)*tt/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,st,lt.width,lt.height,1,St,Pt,Mt)}E.clearLayerUpdates()}else e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,St,Pt,lt.data)}else e.texImage3D(o.TEXTURE_2D_ARRAY,0,Ut,lt.width,lt.height,lt.depth,0,St,Pt,lt.data);else if(E.isData3DTexture)Nt?(oe&&e.texStorage3D(o.TEXTURE_3D,gt,Ut,lt.width,lt.height,lt.depth),z&&e.texSubImage3D(o.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,St,Pt,lt.data)):e.texImage3D(o.TEXTURE_3D,0,Ut,lt.width,lt.height,lt.depth,0,St,Pt,lt.data);else if(E.isFramebufferTexture){if(oe)if(Nt)e.texStorage2D(o.TEXTURE_2D,gt,Ut,lt.width,lt.height);else{let tt=lt.width,st=lt.height;for(let Mt=0;Mt<gt;Mt++)e.texImage2D(o.TEXTURE_2D,Mt,Ut,tt,st,0,St,Pt,null),tt>>=1,st>>=1}}else if(Ht.length>0){if(Nt&&oe){const tt=Et(Ht[0]);e.texStorage2D(o.TEXTURE_2D,gt,Ut,tt.width,tt.height)}for(let tt=0,st=Ht.length;tt<st;tt++)bt=Ht[tt],Nt?z&&e.texSubImage2D(o.TEXTURE_2D,tt,0,0,St,Pt,bt):e.texImage2D(o.TEXTURE_2D,tt,Ut,St,Pt,bt);E.generateMipmaps=!1}else if(Nt){if(oe){const tt=Et(lt);e.texStorage2D(o.TEXTURE_2D,gt,Ut,tt.width,tt.height)}z&&e.texSubImage2D(o.TEXTURE_2D,0,0,0,St,Pt,lt)}else e.texImage2D(o.TEXTURE_2D,0,Ut,St,Pt,lt);g(E)&&m(et),Ct.__version=nt.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function at(R,E,W){if(E.image.length!==6)return;const et=dt(R,E),ot=E.source;e.bindTexture(o.TEXTURE_CUBE_MAP,R.__webglTexture,o.TEXTURE0+W);const nt=i.get(ot);if(ot.version!==nt.__version||et===!0){e.activeTexture(o.TEXTURE0+W);const Ct=se.getPrimaries(se.workingColorSpace),pt=E.colorSpace===Oi?null:se.getPrimaries(E.colorSpace),mt=E.colorSpace===Oi||Ct===pt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);const Yt=E.isCompressedTexture||E.image[0].isCompressedTexture,lt=E.image[0]&&E.image[0].isDataTexture,St=[];for(let st=0;st<6;st++)!Yt&&!lt?St[st]=v(E.image[st],!0,n.maxCubemapSize):St[st]=lt?E.image[st].image:E.image[st],St[st]=ue(E,St[st]);const Pt=St[0],Ut=s.convert(E.format,E.colorSpace),bt=s.convert(E.type),Ht=w(E.internalFormat,Ut,bt,E.colorSpace),Nt=E.isVideoTexture!==!0,oe=nt.__version===void 0||et===!0,z=ot.dataReady;let gt=B(E,Pt);H(o.TEXTURE_CUBE_MAP,E);let tt;if(Yt){Nt&&oe&&e.texStorage2D(o.TEXTURE_CUBE_MAP,gt,Ht,Pt.width,Pt.height);for(let st=0;st<6;st++){tt=St[st].mipmaps;for(let Mt=0;Mt<tt.length;Mt++){const vt=tt[Mt];E.format!==ui?Ut!==null?Nt?z&&e.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+st,Mt,0,0,vt.width,vt.height,Ut,vt.data):e.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+st,Mt,Ht,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?z&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+st,Mt,0,0,vt.width,vt.height,Ut,bt,vt.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+st,Mt,Ht,vt.width,vt.height,0,Ut,bt,vt.data)}}}else{if(tt=E.mipmaps,Nt&&oe){tt.length>0&&gt++;const st=Et(St[0]);e.texStorage2D(o.TEXTURE_CUBE_MAP,gt,Ht,st.width,st.height)}for(let st=0;st<6;st++)if(lt){Nt?z&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,St[st].width,St[st].height,Ut,bt,St[st].data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Ht,St[st].width,St[st].height,0,Ut,bt,St[st].data);for(let Mt=0;Mt<tt.length;Mt++){const kt=tt[Mt].image[st].image;Nt?z&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+st,Mt+1,0,0,kt.width,kt.height,Ut,bt,kt.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+st,Mt+1,Ht,kt.width,kt.height,0,Ut,bt,kt.data)}}else{Nt?z&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Ut,bt,St[st]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Ht,Ut,bt,St[st]);for(let Mt=0;Mt<tt.length;Mt++){const vt=tt[Mt];Nt?z&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+st,Mt+1,0,0,Ut,bt,vt.image[st]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+st,Mt+1,Ht,Ut,bt,vt.image[st])}}}g(E)&&m(o.TEXTURE_CUBE_MAP),nt.__version=ot.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function At(R,E,W,et,ot,nt){const Ct=s.convert(W.format,W.colorSpace),pt=s.convert(W.type),mt=w(W.internalFormat,Ct,pt,W.colorSpace),Yt=i.get(E),lt=i.get(W);if(lt.__renderTarget=E,!Yt.__hasExternalTextures){const St=Math.max(1,E.width>>nt),Pt=Math.max(1,E.height>>nt);ot===o.TEXTURE_3D||ot===o.TEXTURE_2D_ARRAY?e.texImage3D(ot,nt,mt,St,Pt,E.depth,0,Ct,pt,null):e.texImage2D(ot,nt,mt,St,Pt,0,Ct,pt,null)}e.bindFramebuffer(o.FRAMEBUFFER,R),Vt(E)?r.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,et,ot,lt.__webglTexture,0,Qt(E)):(ot===o.TEXTURE_2D||ot>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,et,ot,lt.__webglTexture,nt),e.bindFramebuffer(o.FRAMEBUFFER,null)}function xt(R,E,W){if(o.bindRenderbuffer(o.RENDERBUFFER,R),E.depthBuffer){const et=E.depthTexture,ot=et&&et.isDepthTexture?et.type:null,nt=S(E.stencilBuffer,ot),Ct=E.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,pt=Qt(E);Vt(E)?r.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,pt,nt,E.width,E.height):W?o.renderbufferStorageMultisample(o.RENDERBUFFER,pt,nt,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,nt,E.width,E.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ct,o.RENDERBUFFER,R)}else{const et=E.textures;for(let ot=0;ot<et.length;ot++){const nt=et[ot],Ct=s.convert(nt.format,nt.colorSpace),pt=s.convert(nt.type),mt=w(nt.internalFormat,Ct,pt,nt.colorSpace),Yt=Qt(E);W&&Vt(E)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Yt,mt,E.width,E.height):Vt(E)?r.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Yt,mt,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,mt,E.width,E.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Dt(R,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(o.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const et=i.get(E.depthTexture);et.__renderTarget=E,(!et.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),J(E.depthTexture,0);const ot=et.__webglTexture,nt=Qt(E);if(E.depthTexture.format===Rn)Vt(E)?r.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,ot,0,nt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,ot,0);else if(E.depthTexture.format===Un)Vt(E)?r.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,ot,0,nt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function zt(R){const E=i.get(R),W=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){const et=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),et){const ot=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,et.removeEventListener("dispose",ot)};et.addEventListener("dispose",ot),E.__depthDisposeCallback=ot}E.__boundDepthTexture=et}if(R.depthTexture&&!E.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Dt(E.__webglFramebuffer,R)}else if(W){E.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[et]),E.__webglDepthbuffer[et]===void 0)E.__webglDepthbuffer[et]=o.createRenderbuffer(),xt(E.__webglDepthbuffer[et],R,!1);else{const ot=R.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,nt=E.__webglDepthbuffer[et];o.bindRenderbuffer(o.RENDERBUFFER,nt),o.framebufferRenderbuffer(o.FRAMEBUFFER,ot,o.RENDERBUFFER,nt)}}else if(e.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=o.createRenderbuffer(),xt(E.__webglDepthbuffer,R,!1);else{const et=R.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ot=E.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,ot),o.framebufferRenderbuffer(o.FRAMEBUFFER,et,o.RENDERBUFFER,ot)}e.bindFramebuffer(o.FRAMEBUFFER,null)}function Gt(R,E,W){const et=i.get(R);E!==void 0&&At(et.__webglFramebuffer,R,R.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),W!==void 0&&zt(R)}function re(R){const E=R.texture,W=i.get(R),et=i.get(E);R.addEventListener("dispose",C);const ot=R.textures,nt=R.isWebGLCubeRenderTarget===!0,Ct=ot.length>1;if(Ct||(et.__webglTexture===void 0&&(et.__webglTexture=o.createTexture()),et.__version=E.version,a.memory.textures++),nt){W.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer[pt]=[];for(let mt=0;mt<E.mipmaps.length;mt++)W.__webglFramebuffer[pt][mt]=o.createFramebuffer()}else W.__webglFramebuffer[pt]=o.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer=[];for(let pt=0;pt<E.mipmaps.length;pt++)W.__webglFramebuffer[pt]=o.createFramebuffer()}else W.__webglFramebuffer=o.createFramebuffer();if(Ct)for(let pt=0,mt=ot.length;pt<mt;pt++){const Yt=i.get(ot[pt]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=o.createTexture(),a.memory.textures++)}if(R.samples>0&&Vt(R)===!1){W.__webglMultisampledFramebuffer=o.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(o.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let pt=0;pt<ot.length;pt++){const mt=ot[pt];W.__webglColorRenderbuffer[pt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,W.__webglColorRenderbuffer[pt]);const Yt=s.convert(mt.format,mt.colorSpace),lt=s.convert(mt.type),St=w(mt.internalFormat,Yt,lt,mt.colorSpace,R.isXRRenderTarget===!0),Pt=Qt(R);o.renderbufferStorageMultisample(o.RENDERBUFFER,Pt,St,R.width,R.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+pt,o.RENDERBUFFER,W.__webglColorRenderbuffer[pt])}o.bindRenderbuffer(o.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=o.createRenderbuffer(),xt(W.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(o.FRAMEBUFFER,null)}}if(nt){e.bindTexture(o.TEXTURE_CUBE_MAP,et.__webglTexture),H(o.TEXTURE_CUBE_MAP,E);for(let pt=0;pt<6;pt++)if(E.mipmaps&&E.mipmaps.length>0)for(let mt=0;mt<E.mipmaps.length;mt++)At(W.__webglFramebuffer[pt][mt],R,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+pt,mt);else At(W.__webglFramebuffer[pt],R,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);g(E)&&m(o.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let pt=0,mt=ot.length;pt<mt;pt++){const Yt=ot[pt],lt=i.get(Yt);e.bindTexture(o.TEXTURE_2D,lt.__webglTexture),H(o.TEXTURE_2D,Yt),At(W.__webglFramebuffer,R,Yt,o.COLOR_ATTACHMENT0+pt,o.TEXTURE_2D,0),g(Yt)&&m(o.TEXTURE_2D)}e.unbindTexture()}else{let pt=o.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(pt=R.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),e.bindTexture(pt,et.__webglTexture),H(pt,E),E.mipmaps&&E.mipmaps.length>0)for(let mt=0;mt<E.mipmaps.length;mt++)At(W.__webglFramebuffer[mt],R,E,o.COLOR_ATTACHMENT0,pt,mt);else At(W.__webglFramebuffer,R,E,o.COLOR_ATTACHMENT0,pt,0);g(E)&&m(pt),e.unbindTexture()}R.depthBuffer&&zt(R)}function Jt(R){const E=R.textures;for(let W=0,et=E.length;W<et;W++){const ot=E[W];if(g(ot)){const nt=b(R),Ct=i.get(ot).__webglTexture;e.bindTexture(nt,Ct),m(nt),e.unbindTexture()}}}const ce=[],V=[];function xe(R){if(R.samples>0){if(Vt(R)===!1){const E=R.textures,W=R.width,et=R.height;let ot=o.COLOR_BUFFER_BIT;const nt=R.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ct=i.get(R),pt=E.length>1;if(pt)for(let mt=0;mt<E.length;mt++)e.bindFramebuffer(o.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+mt,o.RENDERBUFFER,null),e.bindFramebuffer(o.FRAMEBUFFER,Ct.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+mt,o.TEXTURE_2D,null,0);e.bindFramebuffer(o.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let mt=0;mt<E.length;mt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ot|=o.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ot|=o.STENCIL_BUFFER_BIT)),pt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Ct.__webglColorRenderbuffer[mt]);const Yt=i.get(E[mt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Yt,0)}o.blitFramebuffer(0,0,W,et,0,0,W,et,ot,o.NEAREST),c===!0&&(ce.length=0,V.length=0,ce.push(o.COLOR_ATTACHMENT0+mt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ce.push(nt),V.push(nt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,V)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,ce))}if(e.bindFramebuffer(o.READ_FRAMEBUFFER,null),e.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),pt)for(let mt=0;mt<E.length;mt++){e.bindFramebuffer(o.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+mt,o.RENDERBUFFER,Ct.__webglColorRenderbuffer[mt]);const Yt=i.get(E[mt]).__webglTexture;e.bindFramebuffer(o.FRAMEBUFFER,Ct.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+mt,o.TEXTURE_2D,Yt,0)}e.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const E=R.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[E])}}}function Qt(R){return Math.min(n.maxSamples,R.samples)}function Vt(R){const E=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Bt(R){const E=a.render.frame;l.get(R)!==E&&(l.set(R,E),R.update())}function ue(R,E){const W=R.colorSpace,et=R.format,ot=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==On&&W!==Oi&&(se.getTransfer(W)===he?(et!==ui||ot!==vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),E}function Et(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=N,this.resetTextureUnits=O,this.setTexture2D=J,this.setTexture2DArray=j,this.setTexture3D=it,this.setTextureCube=Z,this.rebindTextures=Gt,this.setupRenderTarget=re,this.updateRenderTargetMipmap=Jt,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=At,this.useMultisampledRTT=Vt}function $p(o,t){function e(i,n=Oi){let s;const a=se.getTransfer(n);if(i===vi)return o.UNSIGNED_BYTE;if(i===wa)return o.UNSIGNED_SHORT_4_4_4_4;if(i===Sa)return o.UNSIGNED_SHORT_5_5_5_1;if(i===el)return o.UNSIGNED_INT_5_9_9_9_REV;if(i===Qr)return o.BYTE;if(i===tl)return o.SHORT;if(i===Jn)return o.UNSIGNED_SHORT;if(i===_a)return o.INT;if(i===rn)return o.UNSIGNED_INT;if(i===Ti)return o.FLOAT;if(i===es)return o.HALF_FLOAT;if(i===il)return o.ALPHA;if(i===nl)return o.RGB;if(i===ui)return o.RGBA;if(i===sl)return o.LUMINANCE;if(i===ol)return o.LUMINANCE_ALPHA;if(i===Rn)return o.DEPTH_COMPONENT;if(i===Un)return o.DEPTH_STENCIL;if(i===al)return o.RED;if(i===ba)return o.RED_INTEGER;if(i===rl)return o.RG;if(i===Ta)return o.RG_INTEGER;if(i===Ea)return o.RGBA_INTEGER;if(i===Us||i===Ns||i===Os||i===zs)if(a===he)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Us)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ns)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Os)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===zs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Us)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ns)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Os)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===zs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Wo||i===Xo||i===Yo||i===qo)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Wo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Yo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===qo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Zo||i===$o||i===Ko)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Zo||i===$o)return a===he?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ko)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===jo||i===Jo||i===Qo||i===ta||i===ea||i===ia||i===na||i===sa||i===oa||i===aa||i===ra||i===la||i===ca||i===ha)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===jo)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Jo)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Qo)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ta)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ea)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ia)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===na)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===sa)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===oa)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===aa)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ra)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===la)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ca)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ha)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ks||i===da||i===ua)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===ks)return a===he?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===da)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ua)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ll||i===fa||i===pa||i===ma)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===ks)return s.COMPRESSED_RED_RGTC1_EXT;if(i===fa)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===pa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ma)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fn?o.UNSIGNED_INT_24_8:o[i]!==void 0?o[i]:null}return{convert:e}}class Kp extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ft extends _e{constructor(){super(),this.isGroup=!0,this.type="Group"}}const jp={type:"move"};class Ao{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new x,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new x),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new x,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new x),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,a=null;const r=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,i),m=this._getHandJoint(h,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const l=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],f=l.position.distanceTo(u.position),d=.02,p=.005;h.inputState.pinching&&f>d+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=d-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));r!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(r.matrix.fromArray(n.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,n.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(n.linearVelocity)):r.hasLinearVelocity=!1,n.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(n.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(jp)))}return r!==null&&(r.visible=n!==null),c!==null&&(c.visible=s!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ft;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Jp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qp=`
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

}`;class t0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const n=new Ye,s=t.properties.get(n);s.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new oi({vertexShader:Jp,fragmentShader:Qp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new L(new Qe(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class e0 extends zn{constructor(t,e){super();const i=this;let n=null,s=1,a=null,r="local-floor",c=1,h=null,l=null,u=null,f=null,d=null,p=null;const v=new t0,g=e.getContextAttributes();let m=null,b=null;const w=[],S=[],B=new ie;let D=null;const C=new Je;C.viewport=new de;const I=new Je;I.viewport=new de;const T=[C,I],_=new Kp;let P=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let at=w[$];return at===void 0&&(at=new Ao,w[$]=at),at.getTargetRaySpace()},this.getControllerGrip=function($){let at=w[$];return at===void 0&&(at=new Ao,w[$]=at),at.getGripSpace()},this.getHand=function($){let at=w[$];return at===void 0&&(at=new Ao,w[$]=at),at.getHandSpace()};function N($){const at=S.indexOf($.inputSource);if(at===-1)return;const At=w[at];At!==void 0&&(At.update($.inputSource,$.frame,h||a),At.dispatchEvent({type:$.type,data:$.inputSource}))}function Y(){n.removeEventListener("select",N),n.removeEventListener("selectstart",N),n.removeEventListener("selectend",N),n.removeEventListener("squeeze",N),n.removeEventListener("squeezestart",N),n.removeEventListener("squeezeend",N),n.removeEventListener("end",Y),n.removeEventListener("inputsourceschange",J);for(let $=0;$<w.length;$++){const at=S[$];at!==null&&(S[$]=null,w[$].disconnect(at))}P=null,O=null,v.reset(),t.setRenderTarget(m),d=null,f=null,u=null,n=null,b=null,dt.stop(),i.isPresenting=!1,t.setPixelRatio(D),t.setSize(B.width,B.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function($){h=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function($){if(n=$,n!==null){if(m=t.getRenderTarget(),n.addEventListener("select",N),n.addEventListener("selectstart",N),n.addEventListener("selectend",N),n.addEventListener("squeeze",N),n.addEventListener("squeezestart",N),n.addEventListener("squeezeend",N),n.addEventListener("end",Y),n.addEventListener("inputsourceschange",J),g.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(B),n.renderState.layers===void 0){const at={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(n,e,at),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Vi(d.framebufferWidth,d.framebufferHeight,{format:ui,type:vi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let at=null,At=null,xt=null;g.depth&&(xt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=g.stencil?Un:Rn,At=g.stencil?Fn:rn);const Dt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:s};u=new XRWebGLBinding(n,e),f=u.createProjectionLayer(Dt),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new Vi(f.textureWidth,f.textureHeight,{format:ui,type:vi,depthTexture:new wl(f.textureWidth,f.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await n.requestReferenceSpace(r),dt.setContext(n),dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function J($){for(let at=0;at<$.removed.length;at++){const At=$.removed[at],xt=S.indexOf(At);xt>=0&&(S[xt]=null,w[xt].disconnect(At))}for(let at=0;at<$.added.length;at++){const At=$.added[at];let xt=S.indexOf(At);if(xt===-1){for(let zt=0;zt<w.length;zt++)if(zt>=S.length){S.push(At),xt=zt;break}else if(S[zt]===null){S[zt]=At,xt=zt;break}if(xt===-1)break}const Dt=w[xt];Dt&&Dt.connect(At)}}const j=new x,it=new x;function Z($,at,At){j.setFromMatrixPosition(at.matrixWorld),it.setFromMatrixPosition(At.matrixWorld);const xt=j.distanceTo(it),Dt=at.projectionMatrix.elements,zt=At.projectionMatrix.elements,Gt=Dt[14]/(Dt[10]-1),re=Dt[14]/(Dt[10]+1),Jt=(Dt[9]+1)/Dt[5],ce=(Dt[9]-1)/Dt[5],V=(Dt[8]-1)/Dt[0],xe=(zt[8]+1)/zt[0],Qt=Gt*V,Vt=Gt*xe,Bt=xt/(-V+xe),ue=Bt*-V;if(at.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(ue),$.translateZ(Bt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Dt[10]===-1)$.projectionMatrix.copy(at.projectionMatrix),$.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{const Et=Gt+Bt,R=re+Bt,E=Qt-ue,W=Vt+(xt-ue),et=Jt*re/R*Et,ot=ce*re/R*Et;$.projectionMatrix.makePerspective(E,W,et,ot,Et,R),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ut($,at){at===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(at.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(n===null)return;let at=$.near,At=$.far;v.texture!==null&&(v.depthNear>0&&(at=v.depthNear),v.depthFar>0&&(At=v.depthFar)),_.near=I.near=C.near=at,_.far=I.far=C.far=At,(P!==_.near||O!==_.far)&&(n.updateRenderState({depthNear:_.near,depthFar:_.far}),P=_.near,O=_.far),C.layers.mask=$.layers.mask|2,I.layers.mask=$.layers.mask|4,_.layers.mask=C.layers.mask|I.layers.mask;const xt=$.parent,Dt=_.cameras;ut(_,xt);for(let zt=0;zt<Dt.length;zt++)ut(Dt[zt],xt);Dt.length===2?Z(_,C,I):_.projectionMatrix.copy(C.projectionMatrix),M($,_,xt)};function M($,at,At){At===null?$.matrix.copy(at.matrixWorld):($.matrix.copy(At.matrixWorld),$.matrix.invert(),$.matrix.multiply(at.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(at.projectionMatrix),$.projectionMatrixInverse.copy(at.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Qn*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function($){c=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let F=null;function H($,at){if(l=at.getViewerPose(h||a),p=at,l!==null){const At=l.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let xt=!1;At.length!==_.cameras.length&&(_.cameras.length=0,xt=!0);for(let zt=0;zt<At.length;zt++){const Gt=At[zt];let re=null;if(d!==null)re=d.getViewport(Gt);else{const ce=u.getViewSubImage(f,Gt);re=ce.viewport,zt===0&&(t.setRenderTargetTextures(b,ce.colorTexture,f.ignoreDepthValues?void 0:ce.depthStencilTexture),t.setRenderTarget(b))}let Jt=T[zt];Jt===void 0&&(Jt=new Je,Jt.layers.enable(zt),Jt.viewport=new de,T[zt]=Jt),Jt.matrix.fromArray(Gt.transform.matrix),Jt.matrix.decompose(Jt.position,Jt.quaternion,Jt.scale),Jt.projectionMatrix.fromArray(Gt.projectionMatrix),Jt.projectionMatrixInverse.copy(Jt.projectionMatrix).invert(),Jt.viewport.set(re.x,re.y,re.width,re.height),zt===0&&(_.matrix.copy(Jt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),xt===!0&&_.cameras.push(Jt)}const Dt=n.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){const zt=u.getDepthInformation(At[0]);zt&&zt.isValid&&zt.texture&&v.init(t,zt,n.renderState)}}for(let At=0;At<w.length;At++){const xt=S[At],Dt=w[At];xt!==null&&Dt!==void 0&&Dt.update(xt,at,h||a)}F&&F($,at),at.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:at}),p=null}const dt=new _l;dt.setAnimationLoop(H),this.setAnimationLoop=function($){F=$},this.dispose=function(){}}}const Ji=new qe,i0=new ge;function n0(o,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,vl(o)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function n(g,m,b,w,S){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(g,m):m.isMeshToonMaterial?(s(g,m),u(g,m)):m.isMeshPhongMaterial?(s(g,m),l(g,m)):m.isMeshStandardMaterial?(s(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,S)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),v(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&r(g,m)):m.isPointsMaterial?c(g,m,b,w):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===ke&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===ke&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const b=t.get(m),w=b.envMap,S=b.envMapRotation;w&&(g.envMap.value=w,Ji.copy(S),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),g.envMapRotation.value.setFromMatrix4(i0.makeRotationFromEuler(Ji)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function r(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,b,w){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=w*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,b){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ke&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const b=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function s0(o,t,e,i){let n={},s={},a=[];const r=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,w){const S=w.program;i.uniformBlockBinding(b,S)}function h(b,w){let S=n[b.id];S===void 0&&(p(b),S=l(b),n[b.id]=S,b.addEventListener("dispose",g));const B=w.program;i.updateUBOMapping(b,B);const D=t.render.frame;s[b.id]!==D&&(f(b),s[b.id]=D)}function l(b){const w=u();b.__bindingPointIndex=w;const S=o.createBuffer(),B=b.__size,D=b.usage;return o.bindBuffer(o.UNIFORM_BUFFER,S),o.bufferData(o.UNIFORM_BUFFER,B,D),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,w,S),S}function u(){for(let b=0;b<r;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){const w=n[b.id],S=b.uniforms,B=b.__cache;o.bindBuffer(o.UNIFORM_BUFFER,w);for(let D=0,C=S.length;D<C;D++){const I=Array.isArray(S[D])?S[D]:[S[D]];for(let T=0,_=I.length;T<_;T++){const P=I[T];if(d(P,D,T,B)===!0){const O=P.__offset,N=Array.isArray(P.value)?P.value:[P.value];let Y=0;for(let J=0;J<N.length;J++){const j=N[J],it=v(j);typeof j=="number"||typeof j=="boolean"?(P.__data[0]=j,o.bufferSubData(o.UNIFORM_BUFFER,O+Y,P.__data)):j.isMatrix3?(P.__data[0]=j.elements[0],P.__data[1]=j.elements[1],P.__data[2]=j.elements[2],P.__data[3]=0,P.__data[4]=j.elements[3],P.__data[5]=j.elements[4],P.__data[6]=j.elements[5],P.__data[7]=0,P.__data[8]=j.elements[6],P.__data[9]=j.elements[7],P.__data[10]=j.elements[8],P.__data[11]=0):(j.toArray(P.__data,Y),Y+=it.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,O,P.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function d(b,w,S,B){const D=b.value,C=w+"_"+S;if(B[C]===void 0)return typeof D=="number"||typeof D=="boolean"?B[C]=D:B[C]=D.clone(),!0;{const I=B[C];if(typeof D=="number"||typeof D=="boolean"){if(I!==D)return B[C]=D,!0}else if(I.equals(D)===!1)return I.copy(D),!0}return!1}function p(b){const w=b.uniforms;let S=0;const B=16;for(let C=0,I=w.length;C<I;C++){const T=Array.isArray(w[C])?w[C]:[w[C]];for(let _=0,P=T.length;_<P;_++){const O=T[_],N=Array.isArray(O.value)?O.value:[O.value];for(let Y=0,J=N.length;Y<J;Y++){const j=N[Y],it=v(j),Z=S%B,ut=Z%it.boundary,M=Z+ut;S+=ut,M!==0&&B-M<it.storage&&(S+=B-M),O.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=S,S+=it.storage}}}const D=S%B;return D>0&&(S+=B-D),b.__size=S,b.__cache={},this}function v(b){const w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=48,w.storage=48):b.isMatrix4?(w.boundary=64,w.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),w}function g(b){const w=b.target;w.removeEventListener("dispose",g);const S=a.indexOf(w.__bindingPointIndex);a.splice(S,1),o.deleteBuffer(n[w.id]),delete n[w.id],delete s[w.id]}function m(){for(const b in n)o.deleteBuffer(n[b]);a=[],n={},s={}}return{bind:c,update:h,dispose:m}}class o0{constructor(t={}){const{canvas:e=Yc(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;const p=new Uint32Array(4),v=new Int32Array(4);let g=null,m=null;const b=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ze,this.toneMapping=ki,this.toneMappingExposure=1;const S=this;let B=!1,D=0,C=0,I=null,T=-1,_=null;const P=new de,O=new de;let N=null;const Y=new It(0);let J=0,j=e.width,it=e.height,Z=1,ut=null,M=null;const F=new de(0,0,j,it),H=new de(0,0,j,it);let dt=!1;const $=new Ra;let at=!1,At=!1;const xt=new ge,Dt=new ge,zt=new x,Gt=new de,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Jt=!1;function ce(){return I===null?Z:1}let V=i;function xe(A,G){return e.getContext(A,G)}try{const A={alpha:!0,depth:n,stencil:s,antialias:r,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ya}`),e.addEventListener("webglcontextlost",st,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),V===null){const G="webgl2";if(V=xe(G,A),V===null)throw xe(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Qt,Vt,Bt,ue,Et,R,E,W,et,ot,nt,Ct,pt,mt,Yt,lt,St,Pt,Ut,bt,Ht,Nt,oe,z;function gt(){Qt=new hf(V),Qt.init(),Nt=new $p(V,Qt),Vt=new sf(V,Qt,t,Nt),Bt=new Yp(V,Qt),Vt.reverseDepthBuffer&&f&&Bt.buffers.depth.setReversed(!0),ue=new ff(V),Et=new Lp,R=new Zp(V,Qt,Bt,Et,Vt,Nt,ue),E=new af(S),W=new cf(S),et=new Mh(V),oe=new ef(V,et),ot=new df(V,et,ue,oe),nt=new mf(V,ot,et,ue),Ut=new pf(V,Vt,R),lt=new of(Et),Ct=new Pp(S,E,W,Qt,Vt,oe,lt),pt=new n0(S,Et),mt=new Ip,Yt=new zp(Qt),Pt=new tf(S,E,W,Bt,nt,d,c),St=new Wp(S,nt,Vt),z=new s0(V,ue,Vt,Bt),bt=new nf(V,Qt,ue),Ht=new uf(V,Qt,ue),ue.programs=Ct.programs,S.capabilities=Vt,S.extensions=Qt,S.properties=Et,S.renderLists=mt,S.shadowMap=St,S.state=Bt,S.info=ue}gt();const tt=new e0(S,V);this.xr=tt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const A=Qt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Qt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(A){A!==void 0&&(Z=A,this.setSize(j,it,!1))},this.getSize=function(A){return A.set(j,it)},this.setSize=function(A,G,q=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=A,it=G,e.width=Math.floor(A*Z),e.height=Math.floor(G*Z),q===!0&&(e.style.width=A+"px",e.style.height=G+"px"),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(j*Z,it*Z).floor()},this.setDrawingBufferSize=function(A,G,q){j=A,it=G,Z=q,e.width=Math.floor(A*q),e.height=Math.floor(G*q),this.setViewport(0,0,A,G)},this.getCurrentViewport=function(A){return A.copy(P)},this.getViewport=function(A){return A.copy(F)},this.setViewport=function(A,G,q,K){A.isVector4?F.set(A.x,A.y,A.z,A.w):F.set(A,G,q,K),Bt.viewport(P.copy(F).multiplyScalar(Z).round())},this.getScissor=function(A){return A.copy(H)},this.setScissor=function(A,G,q,K){A.isVector4?H.set(A.x,A.y,A.z,A.w):H.set(A,G,q,K),Bt.scissor(O.copy(H).multiplyScalar(Z).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(A){Bt.setScissorTest(dt=A)},this.setOpaqueSort=function(A){ut=A},this.setTransparentSort=function(A){M=A},this.getClearColor=function(A){return A.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(A=!0,G=!0,q=!0){let K=0;if(A){let k=!1;if(I!==null){const ct=I.texture.format;k=ct===Ea||ct===Ta||ct===ba}if(k){const ct=I.texture.type,ht=ct===vi||ct===rn||ct===Jn||ct===Fn||ct===wa||ct===Sa,_t=Pt.getClearColor(),Tt=Pt.getClearAlpha(),Ft=_t.r,Lt=_t.g,wt=_t.b;ht?(p[0]=Ft,p[1]=Lt,p[2]=wt,p[3]=Tt,V.clearBufferuiv(V.COLOR,0,p)):(v[0]=Ft,v[1]=Lt,v[2]=wt,v[3]=Tt,V.clearBufferiv(V.COLOR,0,v))}else K|=V.COLOR_BUFFER_BIT}G&&(K|=V.DEPTH_BUFFER_BIT),q&&(K|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",st,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),mt.dispose(),Yt.dispose(),Et.dispose(),E.dispose(),W.dispose(),nt.dispose(),oe.dispose(),z.dispose(),Ct.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",Hi),tt.removeEventListener("sessionend",hn),ai.stop()};function st(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;const A=ue.autoReset,G=St.enabled,q=St.autoUpdate,K=St.needsUpdate,k=St.type;gt(),ue.autoReset=A,St.enabled=G,St.autoUpdate=q,St.needsUpdate=K,St.type=k}function vt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function kt(A){const G=A.target;G.removeEventListener("dispose",kt),pe(G)}function pe(A){Se(A),Et.remove(A)}function Se(A){const G=Et.get(A).programs;G!==void 0&&(G.forEach(function(q){Ct.releaseProgram(q)}),A.isShaderMaterial&&Ct.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,q,K,k,ct){G===null&&(G=re);const ht=k.isMesh&&k.matrixWorld.determinant()<0,_t=Li(A,G,q,K,k);Bt.setMaterial(K,ht);let Tt=q.index,Ft=1;if(K.wireframe===!0){if(Tt=ot.getWireframeAttribute(q),Tt===void 0)return;Ft=2}const Lt=q.drawRange,wt=q.attributes.position;let Wt=Lt.start*Ft,Zt=(Lt.start+Lt.count)*Ft;ct!==null&&(Wt=Math.max(Wt,ct.start*Ft),Zt=Math.min(Zt,(ct.start+ct.count)*Ft)),Tt!==null?(Wt=Math.max(Wt,0),Zt=Math.min(Zt,Tt.count)):wt!=null&&(Wt=Math.max(Wt,0),Zt=Math.min(Zt,wt.count));const te=Zt-Wt;if(te<0||te===1/0)return;oe.setup(k,K,_t,q,Tt);let me,$t=bt;if(Tt!==null&&(me=et.get(Tt),$t=Ht,$t.setIndex(me)),k.isMesh)K.wireframe===!0?(Bt.setLineWidth(K.wireframeLinewidth*ce()),$t.setMode(V.LINES)):$t.setMode(V.TRIANGLES);else if(k.isLine){let Rt=K.linewidth;Rt===void 0&&(Rt=1),Bt.setLineWidth(Rt*ce()),k.isLineSegments?$t.setMode(V.LINES):k.isLineLoop?$t.setMode(V.LINE_LOOP):$t.setMode(V.LINE_STRIP)}else k.isPoints?$t.setMode(V.POINTS):k.isSprite&&$t.setMode(V.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)$t.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Qt.get("WEBGL_multi_draw"))$t.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Rt=k._multiDrawStarts,Ne=k._multiDrawCounts,Kt=k._multiDrawCount,ye=Tt?et.get(Tt).bytesPerElement:1,Ae=Et.get(K).currentProgram.getUniforms();for(let le=0;le<Kt;le++)Ae.setValue(V,"_gl_DrawID",le),$t.render(Rt[le]/ye,Ne[le])}else if(k.isInstancedMesh)$t.renderInstances(Wt,te,k.count);else if(q.isInstancedBufferGeometry){const Rt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ne=Math.min(q.instanceCount,Rt);$t.renderInstances(Wt,te,Ne)}else $t.render(Wt,te)};function ne(A,G,q){A.transparent===!0&&A.side===ii&&A.forceSinglePass===!1?(A.side=ke,A.needsUpdate=!0,mi(A,G,q),A.side=Gi,A.needsUpdate=!0,mi(A,G,q),A.side=ii):mi(A,G,q)}this.compile=function(A,G,q=null){q===null&&(q=A),m=Yt.get(q),m.init(G),w.push(m),q.traverseVisible(function(k){k.isLight&&k.layers.test(G.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),A!==q&&A.traverseVisible(function(k){k.isLight&&k.layers.test(G.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),m.setupLights();const K=new Set;return A.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ct=k.material;if(ct)if(Array.isArray(ct))for(let ht=0;ht<ct.length;ht++){const _t=ct[ht];ne(_t,q,k),K.add(_t)}else ne(ct,q,k),K.add(ct)}),w.pop(),m=null,K},this.compileAsync=function(A,G,q=null){const K=this.compile(A,G,q);return new Promise(k=>{function ct(){if(K.forEach(function(ht){Et.get(ht).currentProgram.isReady()&&K.delete(ht)}),K.size===0){k(A);return}setTimeout(ct,10)}Qt.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let Ue=null;function De(A){Ue&&Ue(A)}function Hi(){ai.stop()}function hn(){ai.start()}const ai=new _l;ai.setAnimationLoop(De),typeof self<"u"&&ai.setContext(self),this.setAnimationLoop=function(A){Ue=A,tt.setAnimationLoop(A),A===null?ai.stop():ai.start()},tt.addEventListener("sessionstart",Hi),tt.addEventListener("sessionend",hn),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(G),G=tt.getCamera()),A.isScene===!0&&A.onBeforeRender(S,A,G,I),m=Yt.get(A,w.length),m.init(G),w.push(m),Dt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),$.setFromProjectionMatrix(Dt),At=this.localClippingEnabled,at=lt.init(this.clippingPlanes,At),g=mt.get(A,b.length),g.init(),b.push(g),tt.enabled===!0&&tt.isPresenting===!0){const ct=S.xr.getDepthSensingMesh();ct!==null&&Wi(ct,G,-1/0,S.sortObjects)}Wi(A,G,0,S.sortObjects),g.finish(),S.sortObjects===!0&&g.sort(ut,M),Jt=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,Jt&&Pt.addToRenderList(g,A),this.info.render.frame++,at===!0&&lt.beginShadows();const q=m.state.shadowsArray;St.render(q,A,G),at===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=g.opaque,k=g.transmissive;if(m.setupLights(),G.isArrayCamera){const ct=G.cameras;if(k.length>0)for(let ht=0,_t=ct.length;ht<_t;ht++){const Tt=ct[ht];dn(K,k,A,Tt)}Jt&&Pt.render(A);for(let ht=0,_t=ct.length;ht<_t;ht++){const Tt=ct[ht];Xi(g,A,Tt,Tt.viewport)}}else k.length>0&&dn(K,k,A,G),Jt&&Pt.render(A),Xi(g,A,G);I!==null&&(R.updateMultisampleRenderTarget(I),R.updateRenderTargetMipmap(I)),A.isScene===!0&&A.onAfterRender(S,A,G),oe.resetDefaultState(),T=-1,_=null,w.pop(),w.length>0?(m=w[w.length-1],at===!0&&lt.setGlobalState(S.clippingPlanes,m.state.camera)):m=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Wi(A,G,q,K){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||$.intersectsSprite(A)){K&&Gt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Dt);const ht=nt.update(A),_t=A.material;_t.visible&&g.push(A,ht,_t,q,Gt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||$.intersectsObject(A))){const ht=nt.update(A),_t=A.material;if(K&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Gt.copy(A.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Gt.copy(ht.boundingSphere.center)),Gt.applyMatrix4(A.matrixWorld).applyMatrix4(Dt)),Array.isArray(_t)){const Tt=ht.groups;for(let Ft=0,Lt=Tt.length;Ft<Lt;Ft++){const wt=Tt[Ft],Wt=_t[wt.materialIndex];Wt&&Wt.visible&&g.push(A,ht,Wt,q,Gt.z,wt)}}else _t.visible&&g.push(A,ht,_t,q,Gt.z,null)}}const ct=A.children;for(let ht=0,_t=ct.length;ht<_t;ht++)Wi(ct[ht],G,q,K)}function Xi(A,G,q,K){const k=A.opaque,ct=A.transmissive,ht=A.transparent;m.setupLightsView(q),at===!0&&lt.setGlobalState(S.clippingPlanes,q),K&&Bt.viewport(P.copy(K)),k.length>0&&Ci(k,G,q),ct.length>0&&Ci(ct,G,q),ht.length>0&&Ci(ht,G,q),Bt.buffers.depth.setTest(!0),Bt.buffers.depth.setMask(!0),Bt.buffers.color.setMask(!0),Bt.setPolygonOffset(!1)}function dn(A,G,q,K){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[K.id]===void 0&&(m.state.transmissionRenderTarget[K.id]=new Vi(1,1,{generateMipmaps:!0,type:Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float")?es:vi,minFilter:on,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));const ct=m.state.transmissionRenderTarget[K.id],ht=K.viewport||P;ct.setSize(ht.z,ht.w);const _t=S.getRenderTarget();S.setRenderTarget(ct),S.getClearColor(Y),J=S.getClearAlpha(),J<1&&S.setClearColor(16777215,.5),S.clear(),Jt&&Pt.render(q);const Tt=S.toneMapping;S.toneMapping=ki;const Ft=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),m.setupLightsView(K),at===!0&&lt.setGlobalState(S.clippingPlanes,K),Ci(A,q,K),R.updateMultisampleRenderTarget(ct),R.updateRenderTargetMipmap(ct),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let wt=0,Wt=G.length;wt<Wt;wt++){const Zt=G[wt],te=Zt.object,me=Zt.geometry,$t=Zt.material,Rt=Zt.group;if($t.side===ii&&te.layers.test(K.layers)){const Ne=$t.side;$t.side=ke,$t.needsUpdate=!0,pi(te,q,K,me,$t,Rt),$t.side=Ne,$t.needsUpdate=!0,Lt=!0}}Lt===!0&&(R.updateMultisampleRenderTarget(ct),R.updateRenderTargetMipmap(ct))}S.setRenderTarget(_t),S.setClearColor(Y,J),Ft!==void 0&&(K.viewport=Ft),S.toneMapping=Tt}function Ci(A,G,q){const K=G.isScene===!0?G.overrideMaterial:null;for(let k=0,ct=A.length;k<ct;k++){const ht=A[k],_t=ht.object,Tt=ht.geometry,Ft=K===null?ht.material:K,Lt=ht.group;_t.layers.test(q.layers)&&pi(_t,G,q,Tt,Ft,Lt)}}function pi(A,G,q,K,k,ct){A.onBeforeRender(S,G,q,K,k,ct),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),k.onBeforeRender(S,G,q,K,A,ct),k.transparent===!0&&k.side===ii&&k.forceSinglePass===!1?(k.side=ke,k.needsUpdate=!0,S.renderBufferDirect(q,G,K,k,A,ct),k.side=Gi,k.needsUpdate=!0,S.renderBufferDirect(q,G,K,k,A,ct),k.side=ii):S.renderBufferDirect(q,G,K,k,A,ct),A.onAfterRender(S,G,q,K,k,ct)}function mi(A,G,q){G.isScene!==!0&&(G=re);const K=Et.get(A),k=m.state.lights,ct=m.state.shadowsArray,ht=k.state.version,_t=Ct.getParameters(A,k.state,ct,G,q),Tt=Ct.getProgramCacheKey(_t);let Ft=K.programs;K.environment=A.isMeshStandardMaterial?G.environment:null,K.fog=G.fog,K.envMap=(A.isMeshStandardMaterial?W:E).get(A.envMap||K.environment),K.envMapRotation=K.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,Ft===void 0&&(A.addEventListener("dispose",kt),Ft=new Map,K.programs=Ft);let Lt=Ft.get(Tt);if(Lt!==void 0){if(K.currentProgram===Lt&&K.lightsStateVersion===ht)return Pi(A,_t),Lt}else _t.uniforms=Ct.getUniforms(A),A.onBeforeCompile(_t,S),Lt=Ct.acquireProgram(_t,Tt),Ft.set(Tt,Lt),K.uniforms=_t.uniforms;const wt=K.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(wt.clippingPlanes=lt.uniform),Pi(A,_t),K.needsLights=ve(A),K.lightsStateVersion=ht,K.needsLights&&(wt.ambientLightColor.value=k.state.ambient,wt.lightProbe.value=k.state.probe,wt.directionalLights.value=k.state.directional,wt.directionalLightShadows.value=k.state.directionalShadow,wt.spotLights.value=k.state.spot,wt.spotLightShadows.value=k.state.spotShadow,wt.rectAreaLights.value=k.state.rectArea,wt.ltc_1.value=k.state.rectAreaLTC1,wt.ltc_2.value=k.state.rectAreaLTC2,wt.pointLights.value=k.state.point,wt.pointLightShadows.value=k.state.pointShadow,wt.hemisphereLights.value=k.state.hemi,wt.directionalShadowMap.value=k.state.directionalShadowMap,wt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,wt.spotShadowMap.value=k.state.spotShadowMap,wt.spotLightMatrix.value=k.state.spotLightMatrix,wt.spotLightMap.value=k.state.spotLightMap,wt.pointShadowMap.value=k.state.pointShadowMap,wt.pointShadowMatrix.value=k.state.pointShadowMatrix),K.currentProgram=Lt,K.uniformsList=null,Lt}function Ri(A){if(A.uniformsList===null){const G=A.currentProgram.getUniforms();A.uniformsList=Gs.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function Pi(A,G){const q=Et.get(A);q.outputColorSpace=G.outputColorSpace,q.batching=G.batching,q.batchingColor=G.batchingColor,q.instancing=G.instancing,q.instancingColor=G.instancingColor,q.instancingMorph=G.instancingMorph,q.skinning=G.skinning,q.morphTargets=G.morphTargets,q.morphNormals=G.morphNormals,q.morphColors=G.morphColors,q.morphTargetsCount=G.morphTargetsCount,q.numClippingPlanes=G.numClippingPlanes,q.numIntersection=G.numClipIntersection,q.vertexAlphas=G.vertexAlphas,q.vertexTangents=G.vertexTangents,q.toneMapping=G.toneMapping}function Li(A,G,q,K,k){G.isScene!==!0&&(G=re),R.resetTextureUnits();const ct=G.fog,ht=K.isMeshStandardMaterial?G.environment:null,_t=I===null?S.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:On,Tt=(K.isMeshStandardMaterial?W:E).get(K.envMap||ht),Ft=K.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Lt=!!q.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),wt=!!q.morphAttributes.position,Wt=!!q.morphAttributes.normal,Zt=!!q.morphAttributes.color;let te=ki;K.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(te=S.toneMapping);const me=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,$t=me!==void 0?me.length:0,Rt=Et.get(K),Ne=m.state.lights;if(at===!0&&(At===!0||A!==_)){const Ce=A===_&&K.id===T;lt.setState(K,A,Ce)}let Kt=!1;K.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==Ne.state.version||Rt.outputColorSpace!==_t||k.isBatchedMesh&&Rt.batching===!1||!k.isBatchedMesh&&Rt.batching===!0||k.isBatchedMesh&&Rt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Rt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Rt.instancing===!1||!k.isInstancedMesh&&Rt.instancing===!0||k.isSkinnedMesh&&Rt.skinning===!1||!k.isSkinnedMesh&&Rt.skinning===!0||k.isInstancedMesh&&Rt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Rt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Rt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Rt.instancingMorph===!1&&k.morphTexture!==null||Rt.envMap!==Tt||K.fog===!0&&Rt.fog!==ct||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==lt.numPlanes||Rt.numIntersection!==lt.numIntersection)||Rt.vertexAlphas!==Ft||Rt.vertexTangents!==Lt||Rt.morphTargets!==wt||Rt.morphNormals!==Wt||Rt.morphColors!==Zt||Rt.toneMapping!==te||Rt.morphTargetsCount!==$t)&&(Kt=!0):(Kt=!0,Rt.__version=K.version);let ye=Rt.currentProgram;Kt===!0&&(ye=mi(K,G,k));let Ae=!1,le=!1,ri=!1;const ae=ye.getUniforms(),Ge=Rt.uniforms;if(Bt.useProgram(ye.program)&&(Ae=!0,le=!0,ri=!0),K.id!==T&&(T=K.id,le=!0),Ae||_!==A){Bt.buffers.depth.getReversed()?(xt.copy(A.projectionMatrix),Zc(xt),$c(xt),ae.setValue(V,"projectionMatrix",xt)):ae.setValue(V,"projectionMatrix",A.projectionMatrix),ae.setValue(V,"viewMatrix",A.matrixWorldInverse);const Ve=ae.map.cameraPosition;Ve!==void 0&&Ve.setValue(V,zt.setFromMatrixPosition(A.matrixWorld)),Vt.logarithmicDepthBuffer&&ae.setValue(V,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&ae.setValue(V,"isOrthographic",A.isOrthographicCamera===!0),_!==A&&(_=A,le=!0,ri=!0)}if(k.isSkinnedMesh){ae.setOptional(V,k,"bindMatrix"),ae.setOptional(V,k,"bindMatrixInverse");const Ce=k.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),ae.setValue(V,"boneTexture",Ce.boneTexture,R))}k.isBatchedMesh&&(ae.setOptional(V,k,"batchingTexture"),ae.setValue(V,"batchingTexture",k._matricesTexture,R),ae.setOptional(V,k,"batchingIdTexture"),ae.setValue(V,"batchingIdTexture",k._indirectTexture,R),ae.setOptional(V,k,"batchingColorTexture"),k._colorsTexture!==null&&ae.setValue(V,"batchingColorTexture",k._colorsTexture,R));const li=q.morphAttributes;if((li.position!==void 0||li.normal!==void 0||li.color!==void 0)&&Ut.update(k,q,ye),(le||Rt.receiveShadow!==k.receiveShadow)&&(Rt.receiveShadow=k.receiveShadow,ae.setValue(V,"receiveShadow",k.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Ge.envMap.value=Tt,Ge.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&G.environment!==null&&(Ge.envMapIntensity.value=G.environmentIntensity),le&&(ae.setValue(V,"toneMappingExposure",S.toneMappingExposure),Rt.needsLights&&Ot(Ge,ri),ct&&K.fog===!0&&pt.refreshFogUniforms(Ge,ct),pt.refreshMaterialUniforms(Ge,K,Z,it,m.state.transmissionRenderTarget[A.id]),Gs.upload(V,Ri(Rt),Ge,R)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Gs.upload(V,Ri(Rt),Ge,R),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&ae.setValue(V,"center",k.center),ae.setValue(V,"modelViewMatrix",k.modelViewMatrix),ae.setValue(V,"normalMatrix",k.normalMatrix),ae.setValue(V,"modelMatrix",k.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const Ce=K.uniformsGroups;for(let Ve=0,$e=Ce.length;Ve<$e;Ve++){const ss=Ce[Ve];z.update(ss,ye),z.bind(ss,ye)}}return ye}function Ot(A,G){A.ambientLightColor.needsUpdate=G,A.lightProbe.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function ve(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(A,G,q){Et.get(A.texture).__webglTexture=G,Et.get(A.depthTexture).__webglTexture=q;const K=Et.get(A);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=q===void 0,K.__autoAllocateDepthBuffer||Qt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,G){const q=Et.get(A);q.__webglFramebuffer=G,q.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,q=0){I=A,D=G,C=q;let K=!0,k=null,ct=!1,ht=!1;if(A){const Tt=Et.get(A);if(Tt.__useDefaultFramebuffer!==void 0)Bt.bindFramebuffer(V.FRAMEBUFFER,null),K=!1;else if(Tt.__webglFramebuffer===void 0)R.setupRenderTarget(A);else if(Tt.__hasExternalTextures)R.rebindTextures(A,Et.get(A.texture).__webglTexture,Et.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const wt=A.depthTexture;if(Tt.__boundDepthTexture!==wt){if(wt!==null&&Et.has(wt)&&(A.width!==wt.image.width||A.height!==wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(A)}}const Ft=A.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(ht=!0);const Lt=Et.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Lt[G])?k=Lt[G][q]:k=Lt[G],ct=!0):A.samples>0&&R.useMultisampledRTT(A)===!1?k=Et.get(A).__webglMultisampledFramebuffer:Array.isArray(Lt)?k=Lt[q]:k=Lt,P.copy(A.viewport),O.copy(A.scissor),N=A.scissorTest}else P.copy(F).multiplyScalar(Z).floor(),O.copy(H).multiplyScalar(Z).floor(),N=dt;if(Bt.bindFramebuffer(V.FRAMEBUFFER,k)&&K&&Bt.drawBuffers(A,k),Bt.viewport(P),Bt.scissor(O),Bt.setScissorTest(N),ct){const Tt=Et.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+G,Tt.__webglTexture,q)}else if(ht){const Tt=Et.get(A.texture),Ft=G||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,Tt.__webglTexture,q||0,Ft)}T=-1},this.readRenderTargetPixels=function(A,G,q,K,k,ct,ht){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Et.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ht!==void 0&&(_t=_t[ht]),_t){Bt.bindFramebuffer(V.FRAMEBUFFER,_t);try{const Tt=A.texture,Ft=Tt.format,Lt=Tt.type;if(!Vt.textureFormatReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-K&&q>=0&&q<=A.height-k&&V.readPixels(G,q,K,k,Nt.convert(Ft),Nt.convert(Lt),ct)}finally{const Tt=I!==null?Et.get(I).__webglFramebuffer:null;Bt.bindFramebuffer(V.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(A,G,q,K,k,ct,ht){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Et.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ht!==void 0&&(_t=_t[ht]),_t){const Tt=A.texture,Ft=Tt.format,Lt=Tt.type;if(!Vt.textureFormatReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=A.width-K&&q>=0&&q<=A.height-k){Bt.bindFramebuffer(V.FRAMEBUFFER,_t);const wt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,wt),V.bufferData(V.PIXEL_PACK_BUFFER,ct.byteLength,V.STREAM_READ),V.readPixels(G,q,K,k,Nt.convert(Ft),Nt.convert(Lt),0);const Wt=I!==null?Et.get(I).__webglFramebuffer:null;Bt.bindFramebuffer(V.FRAMEBUFFER,Wt);const Zt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await qc(V,Zt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,wt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,ct),V.deleteBuffer(wt),V.deleteSync(Zt),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,G=null,q=0){A.isTexture!==!0&&(Zn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,A=arguments[1]);const K=Math.pow(2,-q),k=Math.floor(A.image.width*K),ct=Math.floor(A.image.height*K),ht=G!==null?G.x:0,_t=G!==null?G.y:0;R.setTexture2D(A,0),V.copyTexSubImage2D(V.TEXTURE_2D,q,0,0,ht,_t,k,ct),Bt.unbindTexture()},this.copyTextureToTexture=function(A,G,q=null,K=null,k=0){A.isTexture!==!0&&(Zn("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,A=arguments[1],G=arguments[2],k=arguments[3]||0,q=null);let ct,ht,_t,Tt,Ft,Lt,wt,Wt,Zt;const te=A.isCompressedTexture?A.mipmaps[k]:A.image;q!==null?(ct=q.max.x-q.min.x,ht=q.max.y-q.min.y,_t=q.isBox3?q.max.z-q.min.z:1,Tt=q.min.x,Ft=q.min.y,Lt=q.isBox3?q.min.z:0):(ct=te.width,ht=te.height,_t=te.depth||1,Tt=0,Ft=0,Lt=0),K!==null?(wt=K.x,Wt=K.y,Zt=K.z):(wt=0,Wt=0,Zt=0);const me=Nt.convert(G.format),$t=Nt.convert(G.type);let Rt;G.isData3DTexture?(R.setTexture3D(G,0),Rt=V.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(R.setTexture2DArray(G,0),Rt=V.TEXTURE_2D_ARRAY):(R.setTexture2D(G,0),Rt=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,G.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,G.unpackAlignment);const Ne=V.getParameter(V.UNPACK_ROW_LENGTH),Kt=V.getParameter(V.UNPACK_IMAGE_HEIGHT),ye=V.getParameter(V.UNPACK_SKIP_PIXELS),Ae=V.getParameter(V.UNPACK_SKIP_ROWS),le=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,te.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,te.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Tt),V.pixelStorei(V.UNPACK_SKIP_ROWS,Ft),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Lt);const ri=A.isDataArrayTexture||A.isData3DTexture,ae=G.isDataArrayTexture||G.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){const Ge=Et.get(A),li=Et.get(G),Ce=Et.get(Ge.__renderTarget),Ve=Et.get(li.__renderTarget);Bt.bindFramebuffer(V.READ_FRAMEBUFFER,Ce.__webglFramebuffer),Bt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let $e=0;$e<_t;$e++)ri&&V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Et.get(A).__webglTexture,k,Lt+$e),A.isDepthTexture?(ae&&V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Et.get(G).__webglTexture,k,Zt+$e),V.blitFramebuffer(Tt,Ft,ct,ht,wt,Wt,ct,ht,V.DEPTH_BUFFER_BIT,V.NEAREST)):ae?V.copyTexSubImage3D(Rt,k,wt,Wt,Zt+$e,Tt,Ft,ct,ht):V.copyTexSubImage2D(Rt,k,wt,Wt,Zt+$e,Tt,Ft,ct,ht);Bt.bindFramebuffer(V.READ_FRAMEBUFFER,null),Bt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else ae?A.isDataTexture||A.isData3DTexture?V.texSubImage3D(Rt,k,wt,Wt,Zt,ct,ht,_t,me,$t,te.data):G.isCompressedArrayTexture?V.compressedTexSubImage3D(Rt,k,wt,Wt,Zt,ct,ht,_t,me,te.data):V.texSubImage3D(Rt,k,wt,Wt,Zt,ct,ht,_t,me,$t,te):A.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,k,wt,Wt,ct,ht,me,$t,te.data):A.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,k,wt,Wt,te.width,te.height,me,te.data):V.texSubImage2D(V.TEXTURE_2D,k,wt,Wt,ct,ht,me,$t,te);V.pixelStorei(V.UNPACK_ROW_LENGTH,Ne),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Kt),V.pixelStorei(V.UNPACK_SKIP_PIXELS,ye),V.pixelStorei(V.UNPACK_SKIP_ROWS,Ae),V.pixelStorei(V.UNPACK_SKIP_IMAGES,le),k===0&&G.generateMipmaps&&V.generateMipmap(Rt),Bt.unbindTexture()},this.copyTextureToTexture3D=function(A,G,q=null,K=null,k=0){return A.isTexture!==!0&&(Zn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,K=arguments[1]||null,A=arguments[2],G=arguments[3],k=arguments[4]||0),Zn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,G,q,K,k)},this.initRenderTarget=function(A){Et.get(A).__webglFramebuffer===void 0&&R.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?R.setTextureCube(A,0):A.isData3DTexture?R.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?R.setTexture2DArray(A,0):R.setTexture2D(A,0),Bt.unbindTexture()},this.resetState=function(){D=0,C=0,I=null,Bt.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}}class si{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new It(t),this.density=e}clone(){return new si(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Al extends _e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qe,this.environmentIntensity=1,this.environmentRotation=new qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ln extends cn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new It(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ws=new x,Xs=new x,Br=new ge,Yn=new Ca,Cs=new ns,Co=new x,Fr=new x;class ts extends _e{constructor(t=new we,e=new ln){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let n=1,s=e.count;n<s;n++)Ws.fromBufferAttribute(e,n-1),Xs.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Ws.distanceTo(Xs);t.setAttribute("lineDistance",new Me(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,s=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Cs.copy(i.boundingSphere),Cs.applyMatrix4(n),Cs.radius+=s,t.ray.intersectsSphere(Cs)===!1)return;Br.copy(n).invert(),Yn.copy(t.ray).applyMatrix4(Br);const r=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=r*r,h=this.isLineSegments?2:1,l=i.index,f=i.attributes.position;if(l!==null){const d=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let v=d,g=p-1;v<g;v+=h){const m=l.getX(v),b=l.getX(v+1),w=Rs(this,t,Yn,c,m,b);w&&e.push(w)}if(this.isLineLoop){const v=l.getX(p-1),g=l.getX(d),m=Rs(this,t,Yn,c,v,g);m&&e.push(m)}}else{const d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let v=d,g=p-1;v<g;v+=h){const m=Rs(this,t,Yn,c,v,v+1);m&&e.push(m)}if(this.isLineLoop){const v=Rs(this,t,Yn,c,p-1,d);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){const r=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function Rs(o,t,e,i,n,s){const a=o.geometry.attributes.position;if(Ws.fromBufferAttribute(a,n),Xs.fromBufferAttribute(a,s),e.distanceSqToSegment(Ws,Xs,Co,Fr)>i)return;Co.applyMatrix4(o.matrixWorld);const c=t.ray.origin.distanceTo(Co);if(!(c<t.near||c>t.far))return{distance:c,point:Fr.clone().applyMatrix4(o.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:o}}const Ur=new x,Nr=new x;class Cl extends ts{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let n=0,s=e.count;n<s;n+=2)Ur.fromBufferAttribute(e,n),Nr.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Ur.distanceTo(Nr);t.setAttribute("lineDistance",new Me(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Da extends cn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Or=new ge,xa=new Ca,Ps=new ns,Ls=new x;class Rl extends _e{constructor(t=new we,e=new Da){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ps.copy(i.boundingSphere),Ps.applyMatrix4(n),Ps.radius+=s,t.ray.intersectsSphere(Ps)===!1)return;Or.copy(n).invert(),xa.copy(t.ray).applyMatrix4(Or);const r=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=r*r,h=i.index,u=i.attributes.position;if(h!==null){const f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let p=f,v=d;p<v;p++){const g=h.getX(p);Ls.fromBufferAttribute(u,g),zr(Ls,g,c,n,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,v=d;p<v;p++)Ls.fromBufferAttribute(u,p),zr(Ls,p,c,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){const r=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function zr(o,t,e,i,n,s,a){const r=xa.distanceSqToPoint(o);if(r<e){const c=new x;xa.closestPointToPoint(o,c),c.applyMatrix4(i);const h=n.ray.origin.distanceTo(c);if(h<n.near||h>n.far)return;s.push({distance:h,distanceToRay:Math.sqrt(r),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Pl extends Ye{constructor(t,e,i,n,s,a,r,c,h){super(t,e,i,n,s,a,r,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class fe extends we{constructor(t=1,e=1,i=1,n=32,s=1,a=!1,r=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:c};const h=this;n=Math.floor(n),s=Math.floor(s);const l=[],u=[],f=[],d=[];let p=0;const v=[],g=i/2;let m=0;b(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(l),this.setAttribute("position",new Me(u,3)),this.setAttribute("normal",new Me(f,3)),this.setAttribute("uv",new Me(d,2));function b(){const S=new x,B=new x;let D=0;const C=(e-t)/i;for(let I=0;I<=s;I++){const T=[],_=I/s,P=_*(e-t)+t;for(let O=0;O<=n;O++){const N=O/n,Y=N*c+r,J=Math.sin(Y),j=Math.cos(Y);B.x=P*J,B.y=-_*i+g,B.z=P*j,u.push(B.x,B.y,B.z),S.set(J,C,j).normalize(),f.push(S.x,S.y,S.z),d.push(N,1-_),T.push(p++)}v.push(T)}for(let I=0;I<n;I++)for(let T=0;T<s;T++){const _=v[T][I],P=v[T+1][I],O=v[T+1][I+1],N=v[T][I+1];(t>0||T!==0)&&(l.push(_,P,N),D+=3),(e>0||T!==s-1)&&(l.push(P,O,N),D+=3)}h.addGroup(m,D,0),m+=D}function w(S){const B=p,D=new ie,C=new x;let I=0;const T=S===!0?t:e,_=S===!0?1:-1;for(let O=1;O<=n;O++)u.push(0,g*_,0),f.push(0,_,0),d.push(.5,.5),p++;const P=p;for(let O=0;O<=n;O++){const Y=O/n*c+r,J=Math.cos(Y),j=Math.sin(Y);C.x=T*j,C.y=g*_,C.z=T*J,u.push(C.x,C.y,C.z),f.push(0,_,0),D.x=J*.5+.5,D.y=j*.5*_+.5,d.push(D.x,D.y),p++}for(let O=0;O<n;O++){const N=B+O,Y=P+O;S===!0?l.push(Y,Y+1,N):l.push(Y+1,Y,N),I+=3}h.addGroup(m,I,S===!0?1:2),m+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class an extends fe{constructor(t=1,e=1,i=32,n=1,s=!1,a=0,r=Math.PI*2){super(0,t,e,i,n,s,a,r),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:a,thetaLength:r}}static fromJSON(t){return new an(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ia extends we{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const s=[],a=[];r(n),h(i),l(),this.setAttribute("position",new Me(s,3)),this.setAttribute("normal",new Me(s.slice(),3)),this.setAttribute("uv",new Me(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function r(b){const w=new x,S=new x,B=new x;for(let D=0;D<e.length;D+=3)d(e[D+0],w),d(e[D+1],S),d(e[D+2],B),c(w,S,B,b)}function c(b,w,S,B){const D=B+1,C=[];for(let I=0;I<=D;I++){C[I]=[];const T=b.clone().lerp(S,I/D),_=w.clone().lerp(S,I/D),P=D-I;for(let O=0;O<=P;O++)O===0&&I===D?C[I][O]=T:C[I][O]=T.clone().lerp(_,O/P)}for(let I=0;I<D;I++)for(let T=0;T<2*(D-I)-1;T++){const _=Math.floor(T/2);T%2===0?(f(C[I][_+1]),f(C[I+1][_]),f(C[I][_])):(f(C[I][_+1]),f(C[I+1][_+1]),f(C[I+1][_]))}}function h(b){const w=new x;for(let S=0;S<s.length;S+=3)w.x=s[S+0],w.y=s[S+1],w.z=s[S+2],w.normalize().multiplyScalar(b),s[S+0]=w.x,s[S+1]=w.y,s[S+2]=w.z}function l(){const b=new x;for(let w=0;w<s.length;w+=3){b.x=s[w+0],b.y=s[w+1],b.z=s[w+2];const S=g(b)/2/Math.PI+.5,B=m(b)/Math.PI+.5;a.push(S,1-B)}p(),u()}function u(){for(let b=0;b<a.length;b+=6){const w=a[b+0],S=a[b+2],B=a[b+4],D=Math.max(w,S,B),C=Math.min(w,S,B);D>.9&&C<.1&&(w<.2&&(a[b+0]+=1),S<.2&&(a[b+2]+=1),B<.2&&(a[b+4]+=1))}}function f(b){s.push(b.x,b.y,b.z)}function d(b,w){const S=b*3;w.x=t[S+0],w.y=t[S+1],w.z=t[S+2]}function p(){const b=new x,w=new x,S=new x,B=new x,D=new ie,C=new ie,I=new ie;for(let T=0,_=0;T<s.length;T+=9,_+=6){b.set(s[T+0],s[T+1],s[T+2]),w.set(s[T+3],s[T+4],s[T+5]),S.set(s[T+6],s[T+7],s[T+8]),D.set(a[_+0],a[_+1]),C.set(a[_+2],a[_+3]),I.set(a[_+4],a[_+5]),B.copy(b).add(w).add(S).divideScalar(3);const P=g(B);v(D,_+0,b,P),v(C,_+2,w,P),v(I,_+4,S,P)}}function v(b,w,S,B){B<0&&b.x===1&&(a[w]=b.x-1),S.x===0&&S.z===0&&(a[w]=B/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ia(t.vertices,t.indices,t.radius,t.details)}}const Ds=new x,Is=new x,Ro=new x,Bs=new ni;class Ll extends we{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const n=Math.pow(10,4),s=Math.cos(Pn*e),a=t.getIndex(),r=t.getAttribute("position"),c=a?a.count:r.count,h=[0,0,0],l=["a","b","c"],u=new Array(3),f={},d=[];for(let p=0;p<c;p+=3){a?(h[0]=a.getX(p),h[1]=a.getX(p+1),h[2]=a.getX(p+2)):(h[0]=p,h[1]=p+1,h[2]=p+2);const{a:v,b:g,c:m}=Bs;if(v.fromBufferAttribute(r,h[0]),g.fromBufferAttribute(r,h[1]),m.fromBufferAttribute(r,h[2]),Bs.getNormal(Ro),u[0]=`${Math.round(v.x*n)},${Math.round(v.y*n)},${Math.round(v.z*n)}`,u[1]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,u[2]=`${Math.round(m.x*n)},${Math.round(m.y*n)},${Math.round(m.z*n)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let b=0;b<3;b++){const w=(b+1)%3,S=u[b],B=u[w],D=Bs[l[b]],C=Bs[l[w]],I=`${S}_${B}`,T=`${B}_${S}`;T in f&&f[T]?(Ro.dot(f[T].normal)<=s&&(d.push(D.x,D.y,D.z),d.push(C.x,C.y,C.z)),f[T]=null):I in f||(f[I]={index0:h[b],index1:h[w],normal:Ro.clone()})}}for(const p in f)if(f[p]){const{index0:v,index1:g}=f[p];Ds.fromBufferAttribute(r,v),Is.fromBufferAttribute(r,g),d.push(Ds.x,Ds.y,Ds.z),d.push(Is.x,Is.y,Is.z)}this.setAttribute("position",new Me(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class $s extends Ia{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new $s(t.radius,t.detail)}}class Ks extends we{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,a=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:r},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(a+r,Math.PI);let h=0;const l=[],u=new x,f=new x,d=[],p=[],v=[],g=[];for(let m=0;m<=i;m++){const b=[],w=m/i;let S=0;m===0&&a===0?S=.5/e:m===i&&c===Math.PI&&(S=-.5/e);for(let B=0;B<=e;B++){const D=B/e;u.x=-t*Math.cos(n+D*s)*Math.sin(a+w*r),u.y=t*Math.cos(a+w*r),u.z=t*Math.sin(n+D*s)*Math.sin(a+w*r),p.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(D+S,1-w),b.push(h++)}l.push(b)}for(let m=0;m<i;m++)for(let b=0;b<e;b++){const w=l[m][b+1],S=l[m][b],B=l[m+1][b],D=l[m+1][b+1];(m!==0||a>0)&&d.push(w,S,D),(m!==i-1||c<Math.PI)&&d.push(S,B,D)}this.setIndex(d),this.setAttribute("position",new Me(p,3)),this.setAttribute("normal",new Me(v,3)),this.setAttribute("uv",new Me(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ks(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ei extends we{constructor(t=1,e=.4,i=12,n=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);const a=[],r=[],c=[],h=[],l=new x,u=new x,f=new x;for(let d=0;d<=i;d++)for(let p=0;p<=n;p++){const v=p/n*s,g=d/i*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(v),u.y=(t+e*Math.cos(g))*Math.sin(v),u.z=e*Math.sin(g),r.push(u.x,u.y,u.z),l.x=t*Math.cos(v),l.y=t*Math.sin(v),f.subVectors(u,l).normalize(),c.push(f.x,f.y,f.z),h.push(p/n),h.push(d/i)}for(let d=1;d<=i;d++)for(let p=1;p<=n;p++){const v=(n+1)*d+p-1,g=(n+1)*(d-1)+p-1,m=(n+1)*(d-1)+p,b=(n+1)*d+p;a.push(v,g,b),a.push(g,m,b)}this.setIndex(a),this.setAttribute("position",new Me(r,3)),this.setAttribute("normal",new Me(c,3)),this.setAttribute("uv",new Me(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ei(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class X extends cn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cl,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class js extends _e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class a0 extends js{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Po=new ge,kr=new x,Gr=new x;class Dl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ra,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;kr.setFromMatrixPosition(t.matrixWorld),e.position.copy(kr),Gr.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gr),e.updateMatrixWorld(),Po.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Po),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Po)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Vr=new ge,qn=new x,Lo=new x;class r0 extends Dl{constructor(){super(new Je(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ie(4,2),this._viewportCount=6,this._viewports=[new de(2,1,1,1),new de(0,1,1,1),new de(3,1,1,1),new de(1,1,1,1),new de(3,0,1,1),new de(1,0,1,1)],this._cubeDirections=[new x(1,0,0),new x(-1,0,0),new x(0,0,1),new x(0,0,-1),new x(0,1,0),new x(0,-1,0)],this._cubeUps=[new x(0,1,0),new x(0,1,0),new x(0,1,0),new x(0,1,0),new x(0,0,1),new x(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,n=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),qn.setFromMatrixPosition(t.matrixWorld),i.position.copy(qn),Lo.copy(i.position),Lo.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Lo),i.updateMatrixWorld(),n.makeTranslation(-qn.x,-qn.y,-qn.z),Vr.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vr)}}class Il extends js{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new r0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class l0 extends Dl{constructor(){super(new Pa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Hr extends js{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.shadow=new l0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class c0 extends js{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class h0{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Wr(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Wr();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Wr(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ya}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ya);function ee(o,t,e,i=1,n=1,s=!1){const a=document.createElement("canvas");a.width=o,a.height=t;const r=a.getContext("2d");r.imageSmoothingEnabled=!1,e(r,o,t);const c=new Pl(a);return c.magFilter=Be,c.minFilter=Be,c.generateMipmaps=!1,c.colorSpace=Ze,(i>1||n>1||s)&&(c.wrapS=jn,c.wrapT=jn,c.repeat.set(i,n)),c.needsUpdate=!0,c}function d0(){const o=ee(16,16,M=>{const F=["#2a313e","#3b4456","#4d586e","#1f242e"];for(let H=0;H<16;H++)for(let dt=0;dt<16;dt++){const $=(dt+H)%4;M.fillStyle=F[$],M.fillRect(dt,H,1,1)}M.fillStyle="#68758f";for(let H=0;H<16;H+=4)M.fillRect(H,(H+1)%16,2,1)},4,4),t=ee(32,32,M=>{M.fillStyle="#1d364a",M.fillRect(0,0,32,32),M.strokeStyle="#335c7d",M.strokeRect(2,2,28,28),M.fillStyle="#ffd54f";for(let F=0;F<6;F++){const H=4+F*4;M.fillRect(1,H,3,3),M.fillRect(28,H,3,3)}for(let F=0;F<4;F++)for(let H=0;H<4;H++)M.fillStyle="#2d3748",M.fillRect(6+H*5,5+F*6,4,4),M.fillStyle="#cbd5e1",M.fillRect(6+H*5,5+F*6,1,4)}),e=ee(32,32,M=>{M.fillStyle="#1b263b",M.fillRect(0,0,32,32),M.fillStyle="#e09f3e",M.fillRect(4,15,24,1),M.fillRect(15,4,1,24),M.fillRect(8,8,16,1),M.fillRect(8,23,16,1),M.fillStyle="#2f384a",M.fillRect(10,10,12,12),M.fillStyle="#e2e8f0";for(let F=11;F<21;F+=2)M.fillRect(F,9,1,1),M.fillRect(F,22,1,1),M.fillRect(9,F,1,1),M.fillRect(22,F,1,1);M.fillStyle="#ff5a1f",M.fillRect(12,12,2,2),M.fillStyle="#ffd54f";for(const[F,H]of[[2,2],[27,2],[2,27],[27,27]])M.fillRect(F,H,3,3),M.fillStyle="#0c0f14",M.fillRect(F+1,H+1,1,1),M.fillStyle="#ffd54f"}),i=ee(64,32,M=>{M.fillStyle="#222836",M.fillRect(0,0,64,32),M.fillStyle="#ff6b2b",M.fillRect(3,3,58,11),M.fillStyle="#ffd54f",M.fillRect(3,16,38,10),M.fillStyle="#f8f5ec",M.fillRect(43,16,18,10),M.fillStyle="#141820",M.fillRect(7,5,7,7),M.fillRect(17,5,7,7),M.fillRect(28,6,26,5),M.fillRect(7,19,28,4)}),n=ee(64,24,M=>{M.fillStyle="#202634",M.fillRect(0,0,64,24);for(let F=1;F<6;F++)M.fillStyle="#384359",M.fillRect(0,F*4,64,1);M.fillStyle="#ff6b2b",M.fillRect(4,6,56,6),M.fillStyle="#ffd54f",M.fillRect(4,14,34,4)}),s=ee(16,16,M=>{M.fillStyle="#d97222",M.fillRect(0,0,16,16);for(let F=0;F<16;F+=2)M.fillStyle=F%4===0?"#ffa94d":"#9c470c",M.fillRect(F,1,1,14)},3,1),a=ee(32,16,M=>{M.fillStyle="#363f52",M.fillRect(0,0,32,16),M.fillStyle="#ff6b2b",M.fillRect(0,0,32,3),M.fillRect(0,13,32,3),M.fillStyle="#181c24";for(let F=2;F<32;F+=6)M.fillRect(F,4,3,8);M.fillStyle="#94a3b8";for(let F=5;F<32;F+=6)M.fillRect(F,4,1,8)}),r=ee(16,16,M=>{M.fillStyle="#141b26",M.fillRect(0,0,16,16),M.fillStyle="#2563eb",M.fillRect(2,2,12,12),M.fillStyle="#172554",M.fillRect(4,4,8,8),M.fillStyle="#38bdf8",M.fillRect(3,3,4,4),M.fillStyle="#ffffff",M.fillRect(4,4,2,2),M.fillStyle="#ff6b2b",M.fillRect(10,10,2,2)}),c=ee(16,16,M=>{M.fillStyle="#64748b",M.fillRect(0,0,16,16);for(let F=0;F<16;F+=2)M.fillStyle=F%4===0?"#cbd5e1":"#334155",M.fillRect(F,0,1,16)}),h=ee(64,64,M=>{M.fillStyle="#4c8e43",M.fillRect(0,0,64,64),M.fillStyle="#589f4e",M.fillRect(0,0,32,32),M.fillRect(32,32,32,32);const F=["#69b45d","#3b7335","#76c468","#44823c"];for(let dt=0;dt<240;dt++){const $=(dt*29+dt%7*5)%63,at=(dt*47+dt%5*3)%63;M.fillStyle=F[dt%F.length],M.fillRect($,at,1+dt%2,1+(dt+1)%2)}const H=["#facc15","#f8fafc","#fb923c","#8f7e62"];for(let dt=0;dt<14;dt++)M.fillStyle=H[dt%H.length],M.fillRect((dt*41+7)%62,(dt*23+11)%62,1,1);M.fillStyle="rgba(130, 205, 118, 0.35)",M.fillRect(0,0,64,1),M.fillRect(0,0,1,64)},72,72,!0),l=ee(64,64,M=>{M.fillStyle="#263040",M.fillRect(0,0,64,64);for(let F=0;F<64;F+=8)M.fillStyle=F/8%2===0?"#ffd54f":"#181e29",M.fillRect(F,0,8,4),M.fillRect(F,60,8,4),M.fillRect(0,F,4,8),M.fillRect(60,F,4,8);M.fillStyle="#3f4d63";for(let F=8;F<60;F+=8)M.fillRect(F,4,1,56),M.fillRect(4,F,56,1);M.fillStyle="#ff6b2b",M.fillRect(20,16,5,32),M.fillRect(39,16,5,32),M.fillRect(25,29,14,6),M.fillStyle="#38bdf8",M.fillRect(10,10,4,4),M.fillRect(50,10,4,4),M.fillRect(10,50,4,4),M.fillRect(50,50,4,4)}),u=ee(32,32,M=>{M.fillStyle="#ff5a1f",M.fillRect(0,0,32,32),M.fillStyle="#f8f5ec";for(let F=0;F<32;F+=8)M.fillRect(0,F,16,4),M.fillRect(16,F+4,16,4);M.fillStyle="#1e2430",M.fillRect(0,0,2,32),M.fillRect(30,0,2,32)},1,4,!0),f=ee(32,32,M=>{M.fillStyle="#704d36",M.fillRect(0,0,32,32);for(let F=0;F<32;F+=4)M.fillStyle=F%8===0?"#543724":"#855c42",M.fillRect(F,0,2,32);M.fillStyle="#40291a";for(let F=0;F<24;F++)M.fillRect(F*11%30,F*17%30,1,4)},1,2,!0),d=ee(32,32,M=>{M.fillStyle="#3b8240",M.fillRect(0,0,32,32);const F=["#56ae5c","#2a632f","#72c976","#46944b"];for(let H=0;H<32;H+=2)for(let dt=0;dt<32;dt+=2)M.fillStyle=F[(dt*7+H*13)%F.length],M.fillRect(dt,H,2,2)},2,2,!0),p=ee(32,32,M=>{M.fillStyle="#255c3d",M.fillRect(0,0,32,32);const F=["#347851","#1c472f","#428f63","#2a6644"];for(let H=0;H<32;H+=2)for(let dt=0;dt<32;dt+=2)M.fillStyle=F[(dt*5+H*11)%F.length],M.fillRect(dt,H,2,2)},2,2,!0),v=ee(64,64,M=>{M.fillStyle="#c4cfdd",M.fillRect(0,0,64,64),M.fillStyle="#9aa8ba",M.fillRect(0,0,64,3),M.fillRect(0,32,64,3),M.fillRect(31,0,2,64);for(let H=0;H<60;H++)M.fillStyle=H%2===0?"#b2bfd0":"#d5dfeb",M.fillRect(H*19%62,H*29%62,2,2);const F=[[6,7,"#38bdf8","#7dd3fc"],[38,7,"#fbbf24","#fef08a"],[6,39,"#1e3a5f","#38bdf8"],[38,39,"#38bdf8","#e0f2fe"]];for(const[H,dt,$,at]of F)M.fillStyle="#283345",M.fillRect(H,dt,18,18),M.fillStyle=$,M.fillRect(H+2,dt+2,14,14),M.fillStyle=at,M.fillRect(H+3,dt+3,5,5),M.fillStyle="#283345",M.fillRect(H+8,dt+2,2,14),M.fillRect(H+2,dt+9,14,2)},2,6,!0),g=ee(64,64,M=>{M.fillStyle="#1e324a",M.fillRect(0,0,64,64);for(let F=0;F<4;F++){for(let H=0;H<4;H++){const dt=2+H*16,$=2+F*16,at=(F*5+H*3)%4;M.fillStyle=at===0?"#38bdf8":at===1?"#fde047":at===2?"#2563eb":"#1e40af",M.fillRect(dt,$,12,11),M.fillStyle="rgba(255,255,255,0.45)",M.fillRect(dt+1,$+1,4,2),M.fillRect(dt+1,$+3,2,2)}M.fillStyle="#64748b",M.fillRect(0,F*16,64,2)}},2,5,!0),m=ee(64,64,M=>{M.fillStyle="#343d4c",M.fillRect(0,0,64,64);const F=["#2b3340","#414c5e","#4c586c","#262d38"];for(let H=0;H<320;H++)M.fillStyle=F[H%F.length],M.fillRect(H*17%63,H*31%63,2,1);M.fillStyle="rgba(18, 22, 28, 0.38)",M.fillRect(14,0,6,64),M.fillRect(44,0,6,64)},4,18,!0),b=ee(64,64,M=>{M.fillStyle="#aeb9c9",M.fillRect(0,0,64,64),M.fillStyle="#8b97aa",M.fillRect(0,31,64,2),M.fillRect(31,0,2,64);for(let F=0;F<120;F++)M.fillStyle=F%3===0?"#9aa6b8":F%3===1?"#c2ccd9":"#7b8799",M.fillRect(F*23%62,F*37%62,2,2);M.fillStyle="#9c6848",M.fillRect(12,33,2,9),M.fillRect(48,33,2,7),M.fillStyle="#475569";for(const[F,H]of[[8,8],[24,8],[40,8],[56,8],[8,40],[24,40],[40,40],[56,40]])M.fillRect(F,H,2,2)},3,3,!0),w=ee(64,64,M=>{M.fillStyle="#9eaab9",M.fillRect(0,0,64,64),M.fillStyle="#7e8b9c",M.fillRect(0,31,64,2),M.fillStyle="#181c24",M.fillRect(5,16,54,30),M.fillStyle="#ff5e24",M.fillRect(7,18,16,26),M.fillStyle="#38bdf8",M.fillRect(24,18,16,26),M.fillStyle="#facc15",M.fillRect(41,18,16,26),M.fillStyle="#ffffff",M.fillRect(10,22,6,4),M.fillRect(27,22,8,4),M.fillRect(44,22,6,4),M.fillStyle="#ec4899",M.fillRect(12,34,40,6),M.fillStyle="#ff5e24",M.fillRect(11,46,2,9),M.fillStyle="#38bdf8",M.fillRect(32,46,2,11),M.fillStyle="#facc15",M.fillRect(49,46,2,7)},2,1,!0),S=ee(64,64,M=>{M.fillStyle="#80756b",M.fillRect(0,0,64,64);const F=["#a84735","#943c2c","#bd533d","#873526"];for(let H=0;H<8;H++){const dt=H%2*8;for(let $=-1;$<5;$++)M.fillStyle=F[(H*3+$+8)%F.length],M.fillRect($*16+dt+1,H*8+1,14,6),M.fillStyle="rgba(255,220,190,0.18)",M.fillRect($*16+dt+1,H*8+1,14,1)}},3,3,!0),B=ee(32,32,M=>{M.fillStyle="#d8e0ea",M.fillRect(0,0,32,32);for(let F=0;F<32;F+=4)M.fillStyle="#ffffff",M.fillRect(F,2,1,28),M.fillStyle="#9aa6b5",M.fillRect(F+2,2,2,28);M.fillStyle="#8b97a6",M.fillRect(0,0,32,3),M.fillRect(0,29,32,3),M.fillStyle="#ffffff",M.fillRect(20,7,9,4)},3,1,!0),D=ee(32,32,M=>{M.fillStyle="#facc15",M.fillRect(0,0,32,32),M.fillStyle="#1a1f29";for(let F=0;F<32;F++)for(let H=0;H<32;H++)(H+F>>3)%2===0&&M.fillRect(H,F,1,1)},4,1,!0),C=ee(64,64,M=>{const F=["#8f7358","#7a6048","#a18264","#6b533e","#96785d"];for(let H=0;H<64;H+=4)M.fillStyle=F[H/4%F.length],M.fillRect(0,H,64,4);for(let H=0;H<160;H++)M.fillStyle=H%3===0?"#594432":H%3===1?"#b39577":"#588547",M.fillRect(H*29%62,H*19%62,2+H%3,2)},3,2,!0),I=ee(64,64,M=>{M.fillStyle="#0ea5c6",M.fillRect(0,0,64,64);const F=["#22c7e5","#0888a8","#67e8f9","#e0f2fe"];for(let H=0;H<85;H++){M.fillStyle=F[H%F.length];const dt=H*23%58,$=H*37%62;M.fillRect(dt,$,H%4===3?6:4,2)}},3,18,!0),T=ee(32,64,M=>{M.fillStyle="#1ecbe6",M.fillRect(0,0,32,64);for(let F=0;F<32;F+=2)M.fillStyle=F%4===0?"#7dd3fc":"#0ea5c6",M.fillRect(F,0,2,64);for(let F=0;F<42;F++)M.fillStyle=F%2===0?"#ffffff":"#bae6fd",M.fillRect(F*13%30,F*19%58,2,6+F%5)},1,3,!0),_=ee(32,32,M=>{M.fillStyle="#334155",M.fillRect(0,0,32,32),M.fillStyle="#1e293b",M.fillRect(3,3,26,26),M.fillStyle="#64748b";for(let F=0;F<32;F++)M.fillRect(F,F,2,2),M.fillRect(30-F,F,2,2);M.fillStyle="#94a3b8",M.fillRect(0,0,32,2),M.fillRect(0,30,32,2)},6,1,!0),P=ee(32,32,M=>{M.fillStyle="#6b7a8f",M.fillRect(0,0,32,32);for(let F=0;F<32;F+=4)M.fillStyle="#8595ab",M.fillRect(F,0,2,32),M.fillStyle="#4e5b6e",M.fillRect(F+2,0,1,32);M.fillStyle="#cbd5e1",M.fillRect(0,15,32,1)},4,4,!0),O=ee(64,32,M=>{M.fillStyle="#0f172a",M.fillRect(0,0,64,32),M.strokeStyle="#38bdf8",M.lineWidth=2,M.strokeRect(2,2,60,28),M.fillStyle="#ff5e24",M.fillRect(6,7,14,18),M.fillStyle="#facc15",M.fillRect(23,7,34,8),M.fillStyle="#38d399",M.fillRect(23,18,22,7),M.fillStyle="#38bdf8",M.fillRect(48,18,9,7),M.fillStyle="#0f172a",M.fillRect(10,11,6,10)}),N=ee(128,32,M=>{M.fillStyle="#090d1a",M.fillRect(0,0,128,32),M.strokeStyle="#a855f7",M.lineWidth=2,M.strokeRect(1,1,126,30),M.strokeStyle="#38bdf8",M.strokeRect(4,4,120,24),M.fillStyle="#38d399";for(let F=0;F<3;F++)M.fillRect(8+F*5,11,3,10),M.fillRect(117-F*5,11,3,10);M.fillStyle="#facc15",M.font="bold 10px monospace",M.textAlign="center",M.textBaseline="middle",M.fillText("CIRCUITO APEX",64,12),M.fillStyle="#38bdf8",M.font="bold 8px monospace",M.fillText(">> PORTAL 24 GATES >>",64,22)}),Y=ee(128,32,M=>{M.fillStyle="#091418",M.fillRect(0,0,128,32),M.strokeStyle="#38d399",M.lineWidth=2,M.strokeRect(1,1,126,30),M.strokeStyle="#38bdf8",M.strokeRect(4,4,120,24),M.fillStyle="#38d399",M.font="bold 10px monospace",M.textAlign="center",M.textBaseline="middle",M.fillText("MEGAPARK HUB",64,12),M.fillStyle="#facc15",M.font="bold 8px monospace",M.fillText("<< PORTAL RETORNO <<",64,22)}),J=ee(32,32,M=>{for(let F=0;F<4;F++)for(let H=0;H<4;H++)M.fillStyle=(H+F)%2===0?"#f8fafc":"#111827",M.fillRect(H*8,F*8,8,8);M.fillStyle="#ff5a1f",M.fillRect(0,0,32,2),M.fillRect(0,30,32,2)},6,1,!0),j=ee(64,64,M=>{const F=["#b85d3b","#9e4a2d","#d17849","#873d25","#c76c3e","#a85332","#d98a55","#7c3620"];for(let H=0;H<64;H+=4)M.fillStyle=F[H/4%F.length],M.fillRect(0,H,64,4);for(let H=0;H<180;H++)M.fillStyle=H%3===0?"#6e2d1a":H%3===1?"#e6a167":"#8f4025",M.fillRect(H*31%62,H*19%62,2+H%3,2);M.fillStyle="rgba(42, 18, 12, 0.35)",M.fillRect(14,0,2,64),M.fillRect(46,0,2,64)},3,2,!0),it=ee(64,64,M=>{M.fillStyle="#9aa8b8",M.fillRect(0,0,64,64);const F=["#aebbc9","#8a99aa","#bcc8d6","#7c8b9c"];for(let H=0;H<4;H++){const dt=H%2*16;for(let $=-1;$<3;$++)M.fillStyle=F[(H*3+$+8)%F.length],M.fillRect($*32+dt+1,H*16+1,30,14)}M.fillStyle="#38d399";for(let H=0;H<24;H++)M.fillRect(H*17%60,H*7%10,3,2);M.fillStyle="#facc15",M.fillRect(0,30,64,3),M.fillStyle="#38bdf8";for(let H=4;H<64;H+=12)M.fillRect(H,30,4,3)},2,2,!0),Z=ee(64,64,M=>{M.fillStyle="#1d2536",M.fillRect(0,0,64,64),M.fillStyle="#283349",M.fillRect(2,2,60,60),M.fillStyle="#141a26",M.fillRect(30,0,4,64),M.fillRect(0,30,64,4),M.fillStyle="#38bdf8",M.fillRect(0,0,64,2),M.fillRect(0,62,64,2),M.fillStyle="#facc15",M.fillRect(28,12,8,4),M.fillRect(28,48,8,4)},4,14,!0),ut=ee(128,32,M=>{M.fillStyle="#101524",M.fillRect(0,0,128,32),M.fillStyle="#ff5a1f",M.fillRect(0,0,128,4),M.fillStyle="#38bdf8",M.fillRect(0,28,128,4),M.fillStyle="#facc15",M.fillRect(8,8,16,16),M.fillStyle="#101524",M.fillRect(12,12,8,8),M.fillStyle="#f8fafc",M.font="bold 11px monospace",M.textAlign="left",M.textBaseline="middle",M.fillText("APEX GP // 6S",30,16)});return{carbon:o,escPcb:t,fcPcb:e,lipoTop:i,lipoSide:n,copperCoil:s,motorBell:a,camLens:r,vtxHeatSink:c,groundField:h,launchpad:l,gateStripe:u,bark:f,foliage:d,pineFoliage:p,towerWall:v,skyscraperGlass:g,asphaltRoad:m,concreteBando:b,bandoGraffiti:w,brickFactory:S,containerRib:B,hazardStripe:D,cliffRock:C,waterCanal:I,waterfallPixel:T,steelTruss:_,roofMetal:P,neonBillboard:O,portalSignApex:N,portalSignMegapark:Y,raceChecker:J,sandstoneCliff:j,templeStone:it,cyberTrack:Z,sponsorBanner:ut}}class u0{constructor(){y(this,"renderTarget");y(this,"postScene");y(this,"postCamera");y(this,"postMaterial");y(this,"mode","medium");y(this,"width",window.innerWidth);y(this,"height",window.innerHeight);this.renderTarget=new Vi(640,360,{minFilter:Be,magFilter:Be,type:vi,depthBuffer:!0}),this.postCamera=new Pa(-1,1,1,-1,0,1),this.postScene=new Al,this.postMaterial=new oi({uniforms:{tDiffuse:{value:this.renderTarget.texture},uResolution:{value:new ie(640,360)},uColorSteps:{value:38},uDitherStrength:{value:.24},uBloomStrength:{value:.22},uBloomThreshold:{value:.72},uTime:{value:0},uRfMode:{value:0},uRfGlitch:{value:0},uRainLevel:{value:0}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,fragmentShader:`
        uniform sampler2D tDiffuse;
        uniform vec2 uResolution;
        uniform float uColorSteps;
        uniform float uDitherStrength;
        uniform float uBloomStrength;
        uniform float uBloomThreshold;
        uniform float uTime;
        uniform int uRfMode;
        uniform float uRfGlitch;
        uniform float uRainLevel;
        varying vec2 vUv;

        float hash12(vec2 p) {
          vec3 p3 = fract(vec3(p.xyx) * 0.1031);
          p3 += dot(p3, p3.yzx + 33.33);
          return fract((p3.x + p3.y) * p3.z);
        }

        float bayer4x4(vec2 pos) {
          int x = int(mod(pos.x, 4.0));
          int y = int(mod(pos.y, 4.0));
          int index = x + y * 4;
          float m[16];
          m[0] = 0.0;  m[1] = 8.0;  m[2] = 2.0;  m[3] = 10.0;
          m[4] = 12.0; m[5] = 4.0;  m[6] = 14.0; m[7] = 6.0;
          m[8] = 3.0;  m[9] = 11.0; m[10] = 1.0; m[11] = 9.0;
          m[12] = 15.0; m[13] = 7.0; m[14] = 13.0; m[15] = 5.0;
          for (int i = 0; i < 16; i++) {
            if (i == index) return (m[i] / 16.0) - 0.5;
          }
          return 0.0;
        }

        vec3 linearToSrgbCrisp(vec3 x) {
          vec3 exposed = x * 1.18;
          vec3 mapped = (exposed * (2.51 * exposed + 0.03)) / (exposed * (2.43 * exposed + 0.59) + 0.14);
          mapped = clamp(mapped, 0.0, 1.0);
          return pow(mapped, vec3(1.0 / 2.2));
        }

        vec3 sampleBloom(vec2 uv) {
          vec2 texel = 2.6 / uResolution;
          vec3 acc = vec3(0.0);
          vec2 offs[8];
          offs[0] = vec2(texel.x, 0.0);
          offs[1] = vec2(-texel.x, 0.0);
          offs[2] = vec2(0.0, texel.y);
          offs[3] = vec2(0.0, -texel.y);
          offs[4] = vec2(texel.x, texel.y) * 1.6;
          offs[5] = vec2(-texel.x, texel.y) * 1.6;
          offs[6] = vec2(texel.x, -texel.y) * 1.6;
          offs[7] = vec2(-texel.x, -texel.y) * 1.6;
          for (int i = 0; i < 8; i++) {
            vec3 c = linearToSrgbCrisp(texture2D(tDiffuse, clamp(uv + offs[i], 0.001, 0.999)).rgb);
            float lum = max(c.r, max(c.g, c.b));
            acc += c * smoothstep(uBloomThreshold, 1.0, lum);
          }
          return acc * (0.125 * uBloomStrength);
        }

        void main() {
          vec2 uv = vUv;

          // Animated FPV Lens Raindrops sliding down the camera glass during Storm!
          if (uRainLevel > 0.02) {
            vec2 grid = vec2(12.0, 7.0);
            vec2 gv = uv * grid;
            float colId = floor(gv.x);
            gv.y += uTime * (0.55 + fract(sin(colId * 91.7) * 43758.5) * 0.65);
            vec2 cell = fract(gv) - 0.5;
            float dropDist = length(cell * vec2(1.0, 1.5));
            float dropMask = smoothstep(0.22, 0.06, dropDist) * step(0.55, hash12(vec2(colId, floor(gv.y))));
            uv += cell * dropMask * 0.045 * uRainLevel;
          }

          // Analog 5.8 GHz Goggles: subtle CRT barrel distortion + horizontal sync wobble
          if (uRfMode == 1) {
            vec2 centered = uv - 0.5;
            float r2 = dot(centered, centered);
            uv = 0.5 + centered * (1.0 + 0.14 * r2);
            if (uRfGlitch > 0.04) {
              float tearLine = step(0.86 - uRfGlitch * 0.35, hash12(vec2(floor(uv.y * 90.0), floor(uTime * 24.0))));
              uv.x += tearLine * (hash12(vec2(uv.y, uTime)) - 0.5) * 0.06 * uRfGlitch;
            }
          }

          // Digital HD Goggles Focus Mode: macroblock edge pixelation when signal drops
          if (uRfMode == 2 && uRfGlitch > 0.08) {
            float edgeDist = length((uv - 0.5) * vec2(1.4, 1.1));
            float focusMask = smoothstep(0.32, 0.85, edgeDist);
            float blockScale = mix(1.0, 1.0 + uRfGlitch * 14.0, focusMask);
            vec2 blockRes = max(vec2(24.0), uResolution / blockScale);
            uv = (floor(uv * blockRes) + 0.5) / blockRes;
          }

          vec2 safeUv = clamp(uv, 0.001, 0.999);
          vec3 linearCol;
          if (uRfMode == 1) {
            float ca = 0.0022 + uRfGlitch * 0.006;
            linearCol.r = texture2D(tDiffuse, clamp(safeUv + vec2(ca, 0.0), 0.001, 0.999)).r;
            linearCol.g = texture2D(tDiffuse, safeUv).g;
            linearCol.b = texture2D(tDiffuse, clamp(safeUv - vec2(ca, 0.0), 0.001, 0.999)).b;
          } else {
            linearCol = texture2D(tDiffuse, safeUv).rgb;
          }

          vec3 srgb = linearToSrgbCrisp(linearCol);

          // Add selective 8-bit emissive bloom
          if (uBloomStrength > 0.01) {
            srgb += sampleBloom(safeUv);
          }

          // Gentle saturation boost for vibrant arcade 8-bit palette
          float luma = dot(srgb, vec3(0.299, 0.587, 0.114));
          srgb = clamp(mix(vec3(luma), srgb, 1.14), 0.0, 1.0);

          // Analog static snow & rolling interference bar
          if (uRfMode == 1 && uRfGlitch > 0.03) {
            float snow = hash12(floor(safeUv * uResolution) + fract(uTime * 19.0) * 100.0);
            float rollBar = smoothstep(0.92, 1.0, sin(safeUv.y * 14.0 - uTime * 9.0) * 0.5 + 0.5);
            srgb = mix(srgb, vec3(snow), uRfGlitch * (0.28 + rollBar * 0.35));
          }

          // Analog vignette
          if (uRfMode == 1) {
            float vig = 1.0 - dot((vUv - 0.5) * 1.15, (vUv - 0.5) * 1.15);
            srgb *= clamp(vig, 0.52, 1.0);
          }

          vec2 pixelCoord = floor(safeUv * uResolution);
          float dither = bayer4x4(pixelCoord) * (uDitherStrength / uColorSteps);
          vec3 col = clamp(srgb + dither, 0.0, 1.0);
          col = floor(col * uColorSteps + 0.5) / uColorSteps;
          gl_FragColor = vec4(col, 1.0);
        }
      `,depthWrite:!1,depthTest:!1});const t=new L(new Qe(2,2),this.postMaterial);this.postScene.add(t),this.resize(window.innerWidth,window.innerHeight)}setBloomForAtmosphere(t,e,i=!1){this.postMaterial.uniforms.uRainLevel.value=i?1:0,t?(this.postMaterial.uniforms.uBloomStrength.value=.85,this.postMaterial.uniforms.uBloomThreshold.value=.54):e?(this.postMaterial.uniforms.uBloomStrength.value=.48,this.postMaterial.uniforms.uBloomThreshold.value=.66):i?(this.postMaterial.uniforms.uBloomStrength.value=.58,this.postMaterial.uniforms.uBloomThreshold.value=.62):(this.postMaterial.uniforms.uBloomStrength.value=.22,this.postMaterial.uniforms.uBloomThreshold.value=.76)}setGogglesRfState(t,e,i){this.postMaterial.uniforms.uRfMode.value=t==="analog"?1:t==="digital"?2:0,this.postMaterial.uniforms.uRfGlitch.value=Q.clamp(e,0,1),this.postMaterial.uniforms.uTime.value=i}cycleMode(){return this.mode==="medium"?this.mode="pure8bit":this.mode==="pure8bit"?this.mode="crisp":this.mode="medium",this.resize(this.width,this.height),this.mode}getModeLabel(){return this.mode==="pure8bit"?"8-Bit: Clásico":this.mode==="crisp"?"8-Bit: Nativo HD":"8-Bit: Hi-Res"}resize(t,e){this.width=Math.max(1,t),this.height=Math.max(1,e);let i=1.45,n=38,s=.24;this.mode==="pure8bit"?(i=2.6,n=18,s=.58):this.mode==="crisp"&&(i=1,n=64,s=.08);const a=Math.max(360,Math.floor(this.width/i)),r=Math.max(202,Math.floor(this.height/i));this.renderTarget.setSize(a,r),this.postMaterial.uniforms.uResolution.value.set(a,r),this.postMaterial.uniforms.uColorSteps.value=n,this.postMaterial.uniforms.uDitherStrength.value=s}render(t,e,i){t.setRenderTarget(this.renderTarget),t.clear(),t.render(e,i),t.setRenderTarget(null),t.render(this.postScene,this.postCamera)}}const Le=[{id:0,name:'Chasis Carbono 5" True-X, Refuerzos & Tornillería',shortName:"1. Chasis True-X (30)",calloutTitle:"TRUE-X 225MM 3K",calloutSpec:"Brazos 5mm · Clamp sándwich · 12× M3",calloutAnchor:new x(.14,.03,.14),description:"Placa base de carbono 3K, 4 patas de espuma, topes frontal/trasero, 4 brazos de 5 mm con cartelas, press-nuts de latón, clamp sándwich y tornillería de titanio.",cumulativeMassGrams:120,twrLabel:"0.0 : 1",partCount:30,cameraYaw:.65,cameraPitch:.56,cameraDist:1.52,cameraLookAt:new x(0,.02,0),cliLogs:['[CAD] Cargando geometría True-X 225mm (5")',"[TORQUE] 8× M3 Arm-Lock apretados a 0.65 N·m","[RIG] Frecuencia resonante chasis: 285 Hz [OK]"]},{id:1,name:"4× Motores 2207 1950KV, Imanes N52 & RaceWires",shortName:"2. Motores 2207 (40)",calloutTitle:"2207 1950KV N52SH",calloutSpec:"Estator 12N14P · Rodamiento EZO · RaceWire",calloutAnchor:new x(.26,.08,-.26),description:"Protectores TPU en puntas, 4 tiras LED RaceWire, fundas trenzadas, bases CNC, 16 tornillos M3x8, C-clips, estatores 12N de cobre, anillos magnéticos N52, rodamientos y campanas.",cumulativeMassGrams:264,twrLabel:"0.0 : 1",partCount:40,cameraYaw:1.25,cameraPitch:.42,cameraDist:1.46,cameraLookAt:new x(0,.04,0),cliLogs:["[MOTOR] 4× 2207 1950KV instalados (12N14P)","[CHECK] Holgura entrehierro N52SH: 0.15 mm [OK]","[TEST] Continuidad bobinas U-V-W: 48 mΩ [OK]"]},{id:2,name:"ESC 4-en-1 55A, Soldadura Láser 12 Fases & XT60",shortName:"3. ESC & Soldadura (34)",calloutTitle:"BLHELI_32 55A ESC",calloutSpec:"12 pads soldados · Cap 1000µF · TVS",calloutAnchor:new x(.05,.06,.04),description:"Gummies de silicona, ESC 55A con disipadores MOSFET, busbars de cobre, shunt y diodo TVS, condensador 1000µF Low-ESR, soldadura láser de 12 fases con gotas de estaño, 4 bridas y XT60.",cumulativeMassGrams:290,twrLabel:"0.0 : 1",partCount:34,cameraYaw:2.35,cameraPitch:.52,cameraDist:1.32,cameraLookAt:new x(0,.05,.03),cliLogs:["[LASER] Soldando 12 fases AWG18 a 380°C...","[ESR] Condensador 1000µF 35V acoplado en XT60","[DMM] Test resistencia VBAT-GND: >2.4 MΩ [SIN CORTO]"]},{id:3,name:"FC F722 Dual-Gyro, Blackbox, ELRS 2.4GHz & Buzzer",shortName:"4. FC F722 & ELRS (22)",calloutTitle:"STM32F722 · 216MHz",calloutSpec:"ICM-42688P 8kHz · ELRS 500Hz · Blackbox",calloutAnchor:new x(0,.085,-.02),description:"Gummies cian, arnés JST-SH 8 pines, controladora STM32F722 con giroscopio ICM-42688P, barómetro, Blackbox 16MB, BEC dual, receptor ELRS con antena T y buzzer autónomo.",cumulativeMassGrams:306,twrLabel:"0.0 : 1",partCount:22,cameraYaw:-.58,cameraPitch:.5,cameraDist:1.28,cameraLookAt:new x(0,.06,-.02),cliLogs:["[BUS] Arnés 8-pin ESC ↔ FC conectado (Curr/Tlm)","[RF] ExpressLRS 2.4GHz Diversity en UART2 (500Hz)","[IMU] Giroscopio ICM-42688P SPI 24MHz detectado"]},{id:4,name:"Sistema FPV Digital HD, Filtro ND, MIPI & Air Unit",shortName:"5. FPV HD & VTX (16)",calloutTitle:"AIR UNIT HD · 120FPS",calloutSpec:"Lente ND · MIPI blindado · MicroSD 128GB",calloutAnchor:new x(0,.065,-.15),description:"Jaula frontal CNC con 4 tornillos de pivote, cámara micro FPV con marco ND, cable MIPI blindado, transmisor Air Unit con 7 aletas disipadoras y tarjeta microSD.",cumulativeMassGrams:338,twrLabel:"0.0 : 1",partCount:16,cameraYaw:-1.15,cameraPitch:.36,cameraDist:1.38,cameraLookAt:new x(0,.06,0),cliLogs:["[FPV] Cámara Micro instalada · Tilt nominal 25°","[VTX] Air Unit Digital en UART1 (MSP DisplayPort)","[STORAGE] MicroSD 128GB U3 montada en VTX [OK]"]},{id:5,name:"GPS M10, Conectores SMA, Doble RHCP en V & TPU",shortName:"6. GPS & Antenas (15)",calloutTitle:"GPS M10 + DUAL RHCP",calloutSpec:"28 Satélites · Polarización V-Diversity",calloutAnchor:new x(.02,.14,.22),description:"Soporte trasero TPU, barra LED de carrera, módulo GPS M10 cerámico, 2 conectores dorados SMA, doble antena RHCP en V y faldones laterales TPU.",cumulativeMassGrams:358,twrLabel:"0.0 : 1",partCount:15,cameraYaw:2.55,cameraPitch:.38,cameraDist:1.44,cameraLookAt:new x(0,.08,.1),cliLogs:["[GPS] Módulo M10 UBLOX en UART4 (115200 baud)","[RF] Antenas Dual RHCP 5.8GHz acopladas en SMA","[LED] Barra trasera WS2812B sincronizada [OK]"]},{id:6,name:"Standoffs, Top Plate, 8 Tornillos & Cámara 4K ND16",shortName:"7. Top & Cam 4K (25)",calloutTitle:"CAM 4K60 · ND16",calloutSpec:"6× Standoffs CNC · Top Plate 2.5mm",calloutAnchor:new x(0,.16,-.116),description:"6 separadores moleteados anodizados, Top Plate con 8 tornillos avellanados M3, cuña TPU frontal, mini cámara de acción 4K con filtro ND16, pantalla trasera y tornillo lateral.",cumulativeMassGrams:406,twrLabel:"0.0 : 1",partCount:25,cameraYaw:-.78,cameraPitch:.42,cameraDist:1.46,cameraLookAt:new x(0,.1,-.04),cliLogs:["[FRAME] Jaula estructural cerrada · Rigidez +340%","[CAM] Cámara 4K60 con filtro ND16 bloqueada a 25°","[CG] Desviación centro de gravedad: < 1.2 mm [OK]"]},{id:7,name:"Ummagrip, LiPo 6S 1300mAh, Checker & Smoke Stopper",shortName:"8. LiPo 6S & Boot (14)",calloutTitle:"LIPO 6S 1300mAh 120C",calloutSpec:"25.2V (4.20V/c) · Smoke Stopper PASS",calloutAnchor:new x(0,.18,.03),description:"Pad de silicona Ummagrip, pack LiPo 6S 120C, comprobador digital de celdas en el balanceador JST-XH, conexión XT60 con prueba Smoke Stopper y doble strap de Kevlar.",cumulativeMassGrams:544,twrLabel:"0.0 : 1",partCount:14,cameraYaw:.92,cameraPitch:.46,cameraDist:1.5,cameraLookAt:new x(0,.11,.02),cliLogs:["[POWER] Conectando XT60 vía Smoke Stopper 1A...","[VOLT] 6S Pack: 25.20V (4.20V × 6 celdas) [PASS]","[BEC] Raíles 5V (4.99V) y 9V (9.01V) estables"]},{id:8,name:'Arandelas CNC, 4× Hélices 5" 51466 & Tuercas M5',shortName:'9. Hélices 5" & M5 (16)',calloutTitle:'51466 TRI-PALA 5"',calloutSpec:"Props-Out · Relación Empuje/Peso 11.2:1",calloutAnchor:new x(.26,.1,.26),description:"4 arandelas de asiento CNC, cuatro hélices tri-pala 51466 Props-Out entrando en espiral sincronizada y 4 tuercas autoblocantes M5 doradas con destello de par.",cumulativeMassGrams:562,twrLabel:"11.2 : 1",partCount:16,cameraYaw:.52,cameraPitch:.48,cameraDist:1.58,cameraLookAt:new x(0,.09,0),cliLogs:["[AERO] Hélices 5.1×4.6×3 montadas (Props-Out)","[BEMT] Empuje estático pico estimado: 61.8 N (6.3 kg)","[TWR] Masa final 562 g → Relación 11.2 : 1 [LISTO]"]},{id:9,name:"Programación Firmware STM32F722 & Betaflight 4.5 CLI",shortName:"10. Flasheo STM32 CLI",calloutTitle:"FLASH BTFL 4.5.1",calloutSpec:"DFU 512KB · DSHOT600 · I-Term Relax",calloutAnchor:new x(.08,.08,0),description:"Conexión USB-C en modo DFU, transferencia de paquetes hexadecimales al STM32F722, escritura de configuración Betaflight 4.5 CLI (DSHOT600 bidireccional, filtro RPM, linealización de empuje).",cumulativeMassGrams:562,twrLabel:"11.2 : 1",partCount:4,cameraYaw:1.18,cameraPitch:.44,cameraDist:1.38,cameraLookAt:new x(.03,.08,0),cliLogs:["[DFU] STM32F722RET6 (512KB) en modo Bootloader","[FLASH] Escribiendo BTFL_4.5.1_VXL5.hex [100%] OK","[CLI] # set motor_pwm_protocol = DSHOT600","[CLI] # set dshot_bidir = ON   // Filtro RPM 48kHz","[CLI] # set thrust_linear = 40 // Empuje lineal","[CLI] # set iterm_relax = RP   // Parada seca","[CLI] # set fpv_mix_degrees = 25 && save"]},{id:10,name:"Programación BLHeli_32, Calibración IMU 3-Ejes & Test PID",shortName:"11. BLHeli_32 & IMU",calloutTitle:"BLHELI_32 + IMU 3D",calloutSpec:"48kHz PWM · Gyro 0.00° · Test M1→M4",calloutAnchor:new x(0,.18,0),description:"Barrido láser holográfico, calibración giroscópica 3-ejes XYZ, programación de los 4 ESC BLHeli_32 (Damped Light 48kHz) y pulso secuencial de empuje con osciloscopio PID en vivo.",cumulativeMassGrams:562,twrLabel:"11.2 : 1",partCount:4,cameraYaw:.72,cameraPitch:.42,cameraDist:1.62,cameraLookAt:new x(0,.09,0),cliLogs:["[ESC] Flasheando BLHeli_32 v32.9 (PWM 48kHz)...","[ESC] M1/M4 CW · M2/M3 CCW · Damped Light [ON]","[IMU] Calibrando acelerómetro/giroscopio XYZ...","[PID] Test respuesta escalón 600Hz → Overshoot 0.4%",'[SYS] ¡DRON 5" VXL-2207 LISTO PARA VUELO ACRO!']}];function jt(o,t=1053725){const e=new Ll(o.geometry,32),i=new Cl(e,new ln({color:t}));o.add(i)}class f0{constructor(t){y(this,"root",new ft);y(this,"fpvCameraAnchor",new _e);y(this,"cameraPivot",new ft);y(this,"lipoGroup");y(this,"baseCamTiltDeg",25);y(this,"motorBells",[]);y(this,"propHubs",[]);y(this,"propBlurDiscs",[]);y(this,"holoGroup",new ft);y(this,"holoOuterRing");y(this,"holoScanPlane");y(this,"holoBeams",[]);y(this,"pulseRing");y(this,"pulseLife",0);y(this,"turretTips",[]);y(this,"laserBeamMesh");y(this,"laserLife",0);y(this,"dataPacketsGroup",new ft);y(this,"dataPackets",[]);y(this,"mcuGlowMesh");y(this,"gyroRingsGroup",new ft);y(this,"gyroRingX");y(this,"gyroRingY");y(this,"gyroRingZ");y(this,"aeroVectorsGroup",new ft);y(this,"thrustArrows",[]);y(this,"vrsRings",[]);y(this,"velocityArrow");y(this,"dragArrow");y(this,"sparksGroup",new ft);y(this,"sparkCubes",[]);y(this,"damageFxGroup",new ft);y(this,"fireParticles",[]);y(this,"debrisShards",[]);y(this,"fireCursor",0);y(this,"repairShell");y(this,"repairPulseLife",0);y(this,"wireSparkAccum",0);y(this,"animatedParts",[]);y(this,"ledMeshes",[]);y(this,"ductGroup",new ft);y(this,"ductMaterials",[]);y(this,"nightLight",new Il(3718648,0,22));y(this,"snapCallback");y(this,"motorCoords",[new x(.26,0,.26),new x(.26,0,-.26),new x(-.26,0,.26),new x(-.26,0,-.26)]);y(this,"motorSpinDirs",[1,-1,-1,1]);this.textures=t,this.buildFrameStep0(),this.buildMotorsAndLedsStep1(),this.buildEscAndSolderingStep2(),this.buildFcAndElrsStep3(),this.buildFpvDigitalStep4(),this.buildGpsAntennasTpuStep5(),this.buildTopDeckAndActionCamStep6(),this.buildBatteryAndCheckStep7(),this.buildPropsAndNutsStep8(),this.buildUsbDiagnosticStep9(),this.buildEpicEngineeringRig(),this.root.add(this.sparksGroup);const e=new U(.015,.015,.015);for(let i=0;i<68;i++){const n=new rt({color:i%3===0?16777215:i%2===0?16766287:16739115}),s=new L(e,n);s.visible=!1,this.sparksGroup.add(s),this.sparkCubes.push({mesh:s,vel:new x,life:0})}this.velocityArrow=this.createVoxelArrow(3724185),this.dragArrow=this.createVoxelArrow(16734751),this.buildAeroVectors(),this.root.add(this.aeroVectorsGroup),this.buildDamageAndRepairFx(),this.buildPropDuctsAndLight()}buildPropDuctsAndLight(){for(const t of this.motorCoords){const e=new X({color:3718648,roughness:.45,metalness:.15,emissive:805486,emissiveIntensity:.35});this.ductMaterials.push(e);const i=new L(new ei(.195,.022,6,14),e);i.rotation.x=Math.PI*.5,i.position.set(t.x,.075,t.z),this.ductGroup.add(i)}this.ductGroup.visible=!1,this.root.add(this.ductGroup),this.nightLight.position.set(0,.12,-.2),this.root.add(this.nightLight)}applyAircraftStyle(t){this.root.scale.setScalar(t.visualScale),this.ductGroup.visible=t.hasDucts;for(const e of this.ductMaterials)e.color.setHex(t.accentHex),e.emissive.setHex(t.accentHex);this.setCameraTiltDeg(t.defaultCamTiltDeg)}setNightMode(t){this.nightLight.intensity=t?2.8:0}applyLiveryAccent(t){for(const e of this.ductMaterials)e.color.setHex(t),e.emissive.setHex(t);this.nightLight.color.setHex(t)}buildDamageAndRepairFx(){const t=new U(.042,.042,.042),e=new U(.072,.072,.072),i=[16734751,16766287,16777215,15680580];for(let a=0;a<42;a++){const r=a>=22,c=new rt({color:r?a%2===0?1975344:3359061:i[a%i.length],transparent:!0,opacity:r?.72:.92}),h=new L(r?e:t,c);h.visible=!1,this.damageFxGroup.add(h),this.fireParticles.push({mesh:h,vel:new x,life:0,isSmoke:r})}this.repairShell=new L(new $s(.46,0),new rt({color:3724185,wireframe:!0,transparent:!0,opacity:0})),this.repairShell.position.set(0,.08,0),this.repairShell.visible=!1,this.damageFxGroup.add(this.repairShell);const n=new U(.036,.01,.018),s=[2040878,16739115,3718648,16766287];for(let a=0;a<20;a++){const r=new L(n,new rt({color:s[a%s.length]}));r.visible=!1,this.damageFxGroup.add(r),this.debrisShards.push({mesh:r,vel:new x,rotVel:new x,life:0})}this.root.add(this.damageFxGroup)}emitCrashDebris(t,e=12){const i=new x(0,.06,0);t==="m1"?i.copy(this.motorCoords[0]):t==="m2"?i.copy(this.motorCoords[1]):t==="m3"?i.copy(this.motorCoords[2]):t==="m4"?i.copy(this.motorCoords[3]):t==="front_fpv"?i.set(0,.06,-.16):t==="top_lipo"&&i.set(0,.16,0);let n=0;for(const s of this.debrisShards)if(s.life<=0&&(s.mesh.visible=!0,s.mesh.position.copy(i),s.vel.set((Math.random()-.5)*3.8,.9+Math.random()*2.2,(Math.random()-.5)*3.8),s.rotVel.set(Math.random()*16,Math.random()*16,Math.random()*16),s.life=.45+Math.random()*.35,n++,n>=e))break}triggerMidAirRepairFx(){this.repairShell.visible=!0,this.repairPulseLife=1;for(const t of this.fireParticles)t.life=0,t.mesh.visible=!1;this.emitSnapSparks(new x(0,.09,0),26)}updateDamageAndRepairFx(t,e,i){for(let a=0;a<4;a++){const r=this.propHubs[a],c=this.motorBells[a];if(!(!r||!c))if(t.armCracked[a]){const h=Math.sign(this.motorCoords[a].x),l=Math.sign(this.motorCoords[a].z),u=.28+Math.sin(i*36+a)*.07;c.rotation.z=-h*u,c.rotation.x=l*u,r.rotation.z=-h*u,r.rotation.x=l*u}else t.motorFaults[a]==="bent_prop"?(c.rotation.x=0,c.rotation.z=0,r.rotation.x=Math.sin(i*45+a)*.14,r.rotation.z=Math.cos(i*45+a)*.14):(c.rotation.x=0,c.rotation.z=0,r.rotation.x=0,r.rotation.z=0)}if(this.lipoGroup){const a=t.shiftedLipoX*.036,r=-t.shiftedLipoX*.14;this.lipoGroup.position.x=Q.lerp(this.lipoGroup.position.x,a,Math.min(1,e*14)),this.lipoGroup.rotation.z=Q.lerp(this.lipoGroup.rotation.z,r,Math.min(1,e*14))}const n=Q.degToRad(this.baseCamTiltDeg+t.camTiltOffsetDeg),s=Q.degToRad(t.camRollOffsetDeg);if(this.cameraPivot.rotation.x=Q.lerp(this.cameraPivot.rotation.x,n,Math.min(1,e*14)),this.cameraPivot.rotation.z=Q.lerp(this.cameraPivot.rotation.z,s,Math.min(1,e*14)),this.wireSparkAccum+=e,this.wireSparkAccum>.16){this.wireSparkAccum=0;for(let a=0;a<4;a++)t.motorFaults[a]==="severed_wire"&&this.emitSnapSparks(new x(this.motorCoords[a].x*.55,.05,this.motorCoords[a].z*.55),5)}if(t.onFire)for(let a=0;a<2;a++){const r=this.fireParticles[this.fireCursor];this.fireCursor=(this.fireCursor+1)%this.fireParticles.length,r.mesh.visible=!0,r.mesh.position.set((Math.random()-.5)*.11,.11+Math.random()*.06,(Math.random()-.5)*.14),r.vel.set((Math.random()-.5)*.7,r.isSmoke?1.4+Math.random()*1.1:.9+Math.random()*.8,(Math.random()-.5)*.7),r.life=r.isSmoke?.55:.28}for(const a of this.fireParticles)if(a.life>0){a.life-=e,a.mesh.position.addScaledVector(a.vel,e);const r=a.isSmoke?1+(.55-a.life)*2.2:Math.max(.2,a.life*3.8);a.mesh.scale.setScalar(r),a.life<=0&&(a.mesh.visible=!1)}if(this.repairPulseLife>0){this.repairPulseLife=Math.max(0,this.repairPulseLife-e*2.2);const a=.55+(1-this.repairPulseLife)*1.6;this.repairShell.scale.setScalar(a),this.repairShell.rotation.y+=e*7.5,this.repairShell.rotation.x+=e*4,this.repairShell.material.opacity=this.repairPulseLife*.9,this.repairPulseLife<=0&&(this.repairShell.visible=!1)}for(const a of this.sparkCubes)a.life>0&&(a.life-=e,a.vel.y-=5.2*e,a.mesh.position.addScaledVector(a.vel,e),a.life<=0&&(a.mesh.visible=!1));for(const a of this.debrisShards)a.life>0&&(a.life-=e,a.vel.y-=6.5*e,a.mesh.position.addScaledVector(a.vel,e),a.mesh.rotation.x+=a.rotVel.x*e,a.mesh.rotation.y+=a.rotVel.y*e,a.mesh.rotation.z+=a.rotVel.z*e,a.life<=0&&(a.mesh.visible=!1))}setSnapSoundCallback(t){this.snapCallback=t}buildEpicEngineeringRig(){this.holoOuterRing=new L(new ei(.49,.008,4,8),new rt({color:3718648,transparent:!0,opacity:.78})),this.holoOuterRing.rotation.x=Math.PI*.5,this.holoOuterRing.position.y=.004,this.holoGroup.add(this.holoOuterRing);const t=new X({color:3359061,metalness:.75,roughness:.35}),e=new rt({color:16739115}),i=[[.44,.44],[.44,-.44],[-.44,.44],[-.44,-.44]];for(const[r,c]of i){const h=new L(new U(.055,.04,.055),t);h.position.set(r,.02,c),jt(h);const l=new L(new U(.022,.24,.022),t);l.position.set(r,.14,c);const u=new L(new U(.036,.036,.036),e);u.position.set(r,.26,c),jt(u),this.holoGroup.add(h,l,u),this.turretTips.push(new x(r,.26,c))}const n=new fe(.006,.006,1,6);n.translate(0,.5,0),n.rotateX(Math.PI*.5),this.laserBeamMesh=new L(n,new rt({color:16766287,transparent:!0,opacity:.92})),this.laserBeamMesh.visible=!1,this.holoGroup.add(this.laserBeamMesh);const s=new rt({color:3718648,transparent:!0,opacity:.22,depthWrite:!1});for(const r of this.motorCoords){const c=new L(new U(.007,.4,.007),s);c.position.set(r.x,.2,r.z),this.holoBeams.push(c),this.holoGroup.add(c)}this.holoScanPlane=new L(new U(.8,.006,.8),new rt({color:3724185,transparent:!0,opacity:.36,depthWrite:!1})),this.holoScanPlane.visible=!1,this.holoGroup.add(this.holoScanPlane),this.pulseRing=new L(new ei(.18,.012,4,8),new rt({color:16766287,transparent:!0,opacity:0})),this.pulseRing.rotation.x=Math.PI*.5,this.pulseRing.visible=!1,this.holoGroup.add(this.pulseRing);const a=new U(.016,.016,.016);for(let r=0;r<14;r++){const c=new L(a,new rt({color:r%2===0?3718648:3724185}));this.dataPackets.push(c),this.dataPacketsGroup.add(c)}this.mcuGlowMesh=new L(new U(.052,.018,.052),new rt({color:3718648,transparent:!0,opacity:.65})),this.mcuGlowMesh.position.set(0,.075,0),this.dataPacketsGroup.add(this.mcuGlowMesh),this.dataPacketsGroup.visible=!1,this.holoGroup.add(this.dataPacketsGroup),this.gyroRingsGroup.position.set(0,.1,0),this.gyroRingX=new L(new ei(.36,.008,4,16),new rt({color:16734751,transparent:!0,opacity:.8})),this.gyroRingY=new L(new ei(.39,.008,4,16),new rt({color:3724185,transparent:!0,opacity:.8})),this.gyroRingY.rotation.x=Math.PI*.5,this.gyroRingZ=new L(new ei(.33,.008,4,16),new rt({color:3718648,transparent:!0,opacity:.8})),this.gyroRingZ.rotation.y=Math.PI*.5,this.gyroRingsGroup.add(this.gyroRingX,this.gyroRingY,this.gyroRingZ),this.gyroRingsGroup.visible=!1,this.holoGroup.add(this.gyroRingsGroup),this.root.add(this.holoGroup)}fireTurretLaser(t,e){let i=this.turretTips[0],n=1/0;for(const r of this.turretTips){const c=r.distanceTo(t);c<n&&(n=c,i=r)}this.laserBeamMesh.position.copy(i),this.laserBeamMesh.lookAt(t.clone().applyMatrix4(this.root.matrixWorld));const s=t.clone().sub(i),a=s.length();this.laserBeamMesh.quaternion.setFromUnitVectors(new x(0,0,1),s.normalize()),this.laserBeamMesh.scale.set(e==="solder"?1.5:1,e==="solder"?1.5:1,a),this.laserBeamMesh.material.color.setHex(e==="solder"?16766287:3718648),this.laserBeamMesh.visible=!0,this.laserLife=e==="solder"?.22:.14}registerPart(t,e,i,n,s,a,r=0,c,h,l=0,u){this.root.add(t),this.animatedParts.push({obj:t,step:e,delay:i,duration:n,fromOffset:s,spinOnInstall:r,explodeDir:a,basePos:t.position.clone(),baseRot:t.rotation.clone(),sparkOnLand:c,laserType:u,hasSnapped:!1,hideAfterStep:h,arcHeight:l})}buildFrameStep0(){const t=new X({map:this.textures.carbon,roughness:.46,metalness:.28}),e=new X({color:14870768,roughness:.22,metalness:.9}),i=new X({color:16096779,roughness:.28,metalness:.85}),n=new X({color:3359061,roughness:.75}),s=new X({color:1976635,roughness:.95}),a=new ft,r=new L(new U(.15,.01,.34),t);jt(r);const c=new L(new U(.21,.01,.17),t);jt(c),a.add(r,c),a.position.set(0,.005,0),this.registerPart(a,0,0,.18,new x(0,.38,0),new x(0,-.16,0),0,new x(0,.01,0),void 0,0,"torque"),[[-.055,-.14],[.055,-.14],[-.055,.14],[.055,.14]].forEach(([d,p],v)=>{const g=new L(new U(.024,.005,.024),s);g.position.set(d,-.002,p),this.registerPart(g,0,.05+v*.02,.14,new x(d*2,0,p*1.4),new x(d*.4,-.2,p*.3))});const h=new L(new U(.11,.012,.022),n);h.position.set(0,.006,-.181),jt(h),this.registerPart(h,0,.08,.16,new x(0,0,-.26),new x(0,-.14,-.12));const l=new L(new U(.11,.012,.022),n);l.position.set(0,.006,.181),jt(l),this.registerPart(l,0,.1,.16,new x(0,0,.26),new x(0,-.14,.12)),this.motorCoords.forEach((d,p)=>{const v=new ft,g=Math.atan2(d.x,d.z),m=Math.hypot(d.x,d.z),b=.056,w=m-b,S=new L(new U(.044,.016,w),t);S.position.set(0,.018,b+w*.5),jt(S);const B=new L(new U(.084,.016,.084),t);B.position.set(0,.018,m),jt(B),v.add(S,B),v.rotation.y=g;const D=new x(d.x,0,d.z).normalize();this.registerPart(v,0,.15+p*.06,.22,D.clone().multiplyScalar(.42),D.clone().multiplyScalar(.16).add(new x(0,-.06,0)),0,new x(d.x*.28,.02,d.z*.28),void 0,.08,"torque");const C=new ft,I=new L(new U(.058,.008,.056),t);I.position.set(0,.028,.125),jt(I),C.add(I),C.rotation.y=g,this.registerPart(C,0,.34+p*.03,.16,new x(0,.24,0),D.clone().multiplyScalar(.09).add(new x(0,.02,0)))}),[[.066,.066],[-.066,.066],[.066,-.066],[-.066,-.066]].forEach(([d,p],v)=>{const g=new L(new fe(.008,.008,.006,6),i);g.position.set(d,.028,p),this.registerPart(g,0,.38+v*.02,.14,new x(0,.26,0),new x(d*.4,-.02,p*.4),Math.PI*2)});const u=new L(new U(.132,.008,.132),t);u.position.set(0,.03,0),jt(u),this.registerPart(u,0,.46,.18,new x(0,.34,0),new x(0,-.02,0),0,new x(0,.032,0),void 0,0,"torque"),[[.055,.078],[-.055,.078],[.055,-.078],[-.055,-.078],[.078,.055],[-.078,.055],[.078,-.055],[-.078,-.055]].forEach(([d,p],v)=>{const g=new L(new fe(.0065,.0065,.007,6),e);g.position.set(d,.037,p),this.registerPart(g,0,.56+v*.02,.15,new x(0,.24,0),new x(d*.5,.04,p*.5),Math.PI*4)}),[[.048,.048],[-.048,.048],[.048,-.048],[-.048,-.048]].forEach(([d,p],v)=>{const g=new L(new fe(.0052,.0052,.078,6),e);g.position.set(d,.049,p),this.registerPart(g,0,.72+v*.03,.18,new x(0,.3,0),new x(0,.01,0),Math.PI*5)})}buildMotorsAndLedsStep1(){const t=new X({color:16734751,roughness:.7}),e=new X({color:3359061,metalness:.75,roughness:.35}),i=new X({color:14870768,metalness:.9,roughness:.2}),n=new X({color:16766287,metalness:.9,roughness:.2}),s=new X({color:9741240,metalness:.92,roughness:.18}),a=new X({map:this.textures.copperCoil,roughness:.35,metalness:.65}),r=new X({map:this.textures.motorBell,roughness:.32,metalness:.72});this.motorCoords.forEach((c,h)=>{const l=new x(c.x,0,c.z).normalize(),u=Math.atan2(c.x,c.z),f=h*.07,d=c.z<0,p=new ft;p.position.set(c.x,.014,c.z),p.rotation.y=u;const v=new L(new U(.094,.022,.016),t);v.position.set(0,0,.048),jt(v);const g=new L(new U(.088,.008,.088),t);g.position.set(0,-.009,0),p.add(v,g),this.registerPart(p,1,f,.16,l.clone().multiplyScalar(.28),l.clone().multiplyScalar(.18).add(new x(0,-.05,0)),0,void 0,void 0,.06);const m=new ft,b=new L(new U(.01,.008,.12),new rt({color:d?16739115:3718648}));b.position.set(.026,.018,.21);const w=new L(new U(.01,.008,.12),new X({color:1976635,roughness:.8}));w.position.set(-.026,.018,.21),m.add(b,w),m.rotation.y=u,this.registerPart(m,1,.06+f,.16,new x(0,.18,0),l.clone().multiplyScalar(.08).add(new x(0,-.02,0)));const S=new L(new fe(.039,.041,.01,8),e);S.position.set(c.x,.031,c.z),jt(S),this.registerPart(S,1,.12+f,.16,new x(0,.3,0),l.clone().multiplyScalar(.1).add(new x(0,.05,0)));const B=new L(new ei(.009,.003,5,8),n);B.rotation.x=Math.PI*.5,B.position.set(c.x,.006,c.z),this.registerPart(B,1,.16+f,.14,new x(0,-.05,0),l.clone().multiplyScalar(.1).add(new x(0,-.14,0)));const D=new ft;D.position.set(c.x,.002,c.z);for(const[J,j]of[[.022,.022],[-.022,.022],[.022,-.022],[-.022,-.022]]){const it=new L(new fe(.005,.005,.008,6),i);it.position.set(J,0,j),D.add(it)}this.registerPart(D,1,.18+f,.16,new x(0,-.055,0),l.clone().multiplyScalar(.1).add(new x(0,-.1,0)),Math.PI*4);const C=new L(new fe(.034,.034,.022,8),a);C.position.set(c.x,.047,c.z),this.registerPart(C,1,.25+f,.18,new x(0,.36,0),l.clone().multiplyScalar(.12).add(new x(0,.12,0)));const I=new L(new fe(.038,.038,.016,8,1,!0),s);I.position.set(c.x,.048,c.z),this.registerPart(I,1,.34+f,.16,new x(0,.34,0),l.clone().multiplyScalar(.13).add(new x(0,.16,0)),Math.PI*2);const T=new L(new ei(.012,.004,6,8),i);T.rotation.x=Math.PI*.5,T.position.set(c.x,.06,c.z),this.registerPart(T,1,.38+f,.14,new x(0,.32,0),l.clone().multiplyScalar(.12).add(new x(0,.19,0)));const _=new ft;_.position.set(c.x,.052,c.z);const P=new L(new fe(.042,.042,.026,8),r);jt(P);const O=new L(new U(.06,.007,.015),new X({color:16739115,roughness:.35}));O.position.y=.015;const N=O.clone();N.rotation.y=Math.PI*.5;const Y=new L(new fe(.008,.008,.036,6),i);Y.position.y=.028,_.add(P,O,N,Y),this.motorBells.push(_),this.registerPart(_,1,.48+f,.24,new x(0,.42,0),l.clone().multiplyScalar(.14).add(new x(0,.24,0)),Math.PI*6,new x(c.x,.06,c.z),void 0,0,"torque")})}buildEscAndSolderingStep2(){const t=new X({color:16734751,roughness:.8}),e=new X({map:this.textures.escPcb,roughness:.45}),i=new X({color:16096779,metalness:.85,roughness:.25}),n=new X({color:15857145,metalness:.95,roughness:.12}),s=new X({color:2501690,roughness:.65}),a=new X({color:15680580,roughness:.55}),r=new X({color:3718648,roughness:.6}),c=new X({color:16766287,roughness:.35}),h=new ft;for(const[T,_]of[[.048,.048],[-.048,.048],[.048,-.048],[-.048,-.048]]){const P=new L(new U(.017,.01,.017),t);P.position.set(T,.039,_),h.add(P)}this.registerPart(h,2,0,.14,new x(0,.28,0),new x(0,.02,0));const l=new L(new U(.118,.008,.118),e);l.position.set(0,.048,0),jt(l),this.registerPart(l,2,.08,.18,new x(0,.36,0),new x(0,.05,0));const u=new ft;for(const[T,_]of[[-.022,-.022],[.022,-.022],[-.022,.022],[.022,.022]]){const P=new L(new U(.026,.005,.026),new X({color:4674921,metalness:.8}));P.position.set(T,.054,_),u.add(P)}const f=new L(new U(.008,.004,.092),i);f.position.set(-.044,.054,0);const d=new L(new U(.008,.004,.092),i);d.position.set(.044,.054,0);const p=new L(new U(.026,.005,.014),n);p.position.set(0,.054,.044);const v=new L(new U(.018,.006,.01),new X({color:1976635}));v.position.set(0,.054,.024),u.add(f,d,p,v),this.registerPart(u,2,.2,.16,new x(0,.26,0),new x(0,.07,0));const g=new ft;g.position.set(0,.048,.086);const m=new L(new fe(.015,.015,.046,8),new X({color:1981023,roughness:.3,metalness:.55}));m.rotation.z=Math.PI*.5,jt(m);const b=new L(new U(.047,.006,.006),new rt({color:16766287}));b.position.set(0,.012,.006),g.add(m,b),this.registerPart(g,2,.3,.18,new x(0,0,.28),new x(0,.04,.12),0,new x(0,.052,.064),void 0,0,"solder"),this.motorCoords.forEach((T,_)=>{const P=new ft,O=Math.atan2(T.x,T.z),N=.082,J=Math.hypot(T.x,T.z)-.044-N,j=[s,r,s];[-.011,0,.011].forEach((H,dt)=>{const $=new L(new U(.0055,.0055,J),j[dt]);$.position.set(H,.029,N+J*.5),P.add($)}),P.rotation.y=O,this.registerPart(P,2,.38+_*.06,.16,new x(0,.18,0),new x(T.x*.2,.07,T.z*.2),0,new x(T.x*.24,.053,T.z*.24),void 0,0,"solder");const it=new ft,Z=T.x>0?.056:-.056,ut=T.z>0?.025:-.025;for(const H of[-.011,0,.011]){const dt=new L(new U(.009,.005,.007),n);dt.position.set(Z,.054,ut+H),it.add(dt)}this.registerPart(it,2,.46+_*.06,.12,new x(0,.12,0),new x(Z*.5,.09,ut));const M=new ft,F=new L(new U(.05,.026,.012),new X({color:16766287,roughness:.7}));F.position.set(0,.02,.21),M.add(F),M.rotation.y=O,this.registerPart(M,2,.6+_*.04,.14,new x(0,.2,0),new x(T.x*.2,.11,T.z*.2))});const w=new ft,S=new L(new U(.011,.011,.085),a);S.position.set(.018,.068,.112),S.rotation.x=.34;const B=new L(new U(.011,.011,.085),s);B.position.set(-.018,.068,.112),B.rotation.x=.34;const D=new L(new U(.015,.015,.022),a);D.position.set(.018,.078,.145);const C=new L(new U(.015,.015,.022),s);C.position.set(-.018,.078,.145);const I=new L(new U(.048,.024,.032),c);I.position.set(0,.082,.162),jt(I),w.add(S,B,D,C,I),this.registerPart(w,2,.72,.22,new x(0,0,.32),new x(0,.08,.18),0,new x(0,.056,.065),void 0,0,"solder")}buildFcAndElrsStep3(){const t=new X({color:3718648,roughness:.75}),e=new X({map:this.textures.fcPcb,roughness:.42}),i=new X({color:14870768,metalness:.85,roughness:.2}),n=new ft;for(const[T,_]of[[.048,.048],[-.048,.048],[.048,-.048],[-.048,-.048]]){const P=new L(new U(.015,.01,.015),t);P.position.set(T,.057,_),n.add(P)}this.registerPart(n,3,0,.15,new x(0,.28,0),new x(0,.09,0));const s=new L(new U(.036,.022,.008),new X({color:16315884,roughness:.55}));s.position.set(0,.056,-.063),jt(s),this.registerPart(s,3,.1,.16,new x(0,0,-.24),new x(0,.1,-.08));const a=new ft;a.position.set(0,.066,0);const r=new L(new U(.112,.008,.112),e);jt(r);const c=new L(new U(.036,.007,.036),new X({color:2765120}));c.position.set(0,.007,0),c.rotation.y=Math.PI*.25;const h=new L(new U(.018,.006,.018),new X({color:4674921}));h.position.set(-.028,.007,-.024);const l=new L(new U(.012,.007,.012),i);l.position.set(.028,.007,-.026);const u=new L(new U(.018,.006,.014),new X({color:1976635}));u.position.set(0,.007,.036);const f=new L(new U(.014,.008,.014),new X({color:6583435}));f.position.set(-.036,.008,-.004);const d=new L(new U(.01,.006,.01),new X({color:16766287}));d.position.set(.032,.007,.028);const p=new L(new U(.022,.01,.028),i);p.position.set(.052,.008,0),jt(p);const v=new L(new U(.01,.007,.01),new rt({color:3718648}));v.position.set(-.036,.007,.024);const g=new L(new U(.01,.007,.01),new rt({color:3724185}));g.position.set(-.036,.007,.008),this.ledMeshes.push(v,g),a.add(r,c,h,l,u,f,d,p,v,g),this.registerPart(a,3,.2,.22,new x(0,.36,0),new x(0,.14,0),0,new x(0,.072,0),void 0,0,"torque"),[[.048,.048],[-.048,.048],[.048,-.048],[-.048,-.048]].forEach(([T,_],P)=>{const O=new L(new fe(.009,.009,.007,6),i);O.position.set(T,.074,_),this.registerPart(O,3,.42+P*.03,.15,new x(0,.24,0),new x(0,.18,0),Math.PI*5)});const m=new ft;m.position.set(0,.022,-.102);const b=new L(new U(.038,.008,.03),new X({color:1483594}));jt(b);const w=new L(new U(.008,.006,.008),new X({color:16766287,metalness:.9}));w.position.set(0,.006,-.01);const S=new L(new U(.006,.006,.084),new X({color:1976635}));S.position.set(0,0,-.052);const B=new L(new U(.124,.009,.009),new X({color:16734751}));B.position.set(0,0,-.094),m.add(b,w,S,B),this.registerPart(m,3,.56,.2,new x(0,0,-.28),new x(0,.03,-.14));const D=new ft;D.position.set(.056,.024,.095);const C=new L(new fe(.014,.014,.016,8),new X({color:1976635}));jt(C);const I=new L(new U(.008,.004,.008),new rt({color:15680580}));I.position.y=.01,D.add(C,I),this.registerPart(D,3,.72,.18,new x(0,.24,0),new x(.08,.06,.08))}buildFpvDigitalStep4(){const t=new X({color:16739115,metalness:.62,roughness:.32}),e=new X({color:2765634,roughness:.45}),i=new X({color:14870768,metalness:.9,roughness:.2});[-1,1].forEach((f,d)=>{const p=new L(new U(.008,.088,.058),t);p.position.set(f*.038,.054,-.148),jt(p),this.registerPart(p,4,d*.07,.2,new x(f*.3,0,0),new x(f*.14,.06,-.1));const v=new L(new fe(.006,.006,.008,6),i);v.rotation.z=Math.PI*.5,v.position.set(f*.044,.056,-.152),this.registerPart(v,4,.34+d*.05,.14,new x(f*.18,0,0),new x(f*.18,.06,-.1),Math.PI*3)}),this.cameraPivot.position.set(0,.056,-.152);const n=new L(new U(.062,.058,.042),e);jt(n);const s=new L(new U(.044,.044,.026),e);s.position.set(0,0,-.028),jt(s);const a=new L(new U(.048,.048,.008),new X({color:16766287,metalness:.7,roughness:.3}));a.position.set(0,0,-.036);const r=new L(new Qe(.036,.036),new rt({map:this.textures.camLens}));r.position.set(0,0,-.042),r.rotation.y=Math.PI,this.fpvCameraAnchor.position.set(0,.01,-.058),this.cameraPivot.add(n,s,a,r,this.fpvCameraAnchor),this.setCameraTiltDeg(25),this.registerPart(this.cameraPivot,4,.18,.22,new x(0,0,-.34),new x(0,.06,-.18),0,new x(0,.056,-.15),void 0,0,"torque");const c=new L(new U(.007,.007,.22),new X({color:4674921,metalness:.6}));c.position.set(-.042,.086,-.01),this.registerPart(c,4,.42,.18,new x(0,.22,0),new x(-.08,.12,0));const h=new ft;h.position.set(0,.038,.132);const l=new L(new U(.084,.024,.054),new X({map:this.textures.vtxHeatSink,metalness:.6,roughness:.38}));jt(l),h.add(l);for(let f=-3;f<=3;f++){const d=new L(new U(.004,.006,.052),i);d.position.set(f*.011,.015,0),h.add(d)}this.registerPart(h,4,.52,.22,new x(0,0,.3),new x(0,.05,.14),0,new x(0,.045,.132),void 0,0,"torque");const u=new L(new U(.016,.005,.02),new X({color:16734751,roughness:.4}));u.position.set(.045,.038,.134),this.registerPart(u,4,.74,.18,new x(.22,0,0),new x(.14,.05,.14))}buildGpsAntennasTpuStep5(){const t=new X({color:16734751,roughness:.68}),e=new X({color:15680580,roughness:.35}),i=new X({color:16766287,metalness:.9,roughness:.2}),n=new L(new U(.082,.036,.034),t);n.position.set(0,.068,.185),jt(n),this.registerPart(n,5,0,.18,new x(0,0,.3),new x(0,.1,.2));const s=new L(new U(.068,.01,.008),new rt({color:3724185}));s.position.set(0,.068,.205),this.registerPart(s,5,.14,.16,new x(0,0,.24),new x(0,.1,.25));const a=new ft;a.position.set(0,.102,.214),a.rotation.x=.36;const r=new L(new U(.044,.016,.044),new X({color:2501688}));jt(r);const c=new L(new U(.034,.005,.034),new X({color:15127992}));c.position.y=.01,a.add(r,c),this.registerPart(a,5,.22,.2,new x(0,.2,.24),new x(0,.16,.26)),[-1,1].forEach((h,l)=>{const u=new L(new fe(.008,.008,.018,6),i);u.position.set(h*.032,.082,.195),u.rotation.z=-h*.32,u.rotation.x=-.45,this.registerPart(u,5,.34+l*.06,.16,new x(h*.1,.12,.2),new x(h*.1,.15,.24),Math.PI*4);const f=new ft;f.position.set(h*.032,.082,.195),f.rotation.z=-h*.32,f.rotation.x=-.45;const d=new L(new fe(.0055,.0055,.13,6),new X({color:1976635}));d.position.y=.065;const p=new L(new U(.032,.034,.032),e);p.position.y=.14,jt(p),f.add(d,p),this.registerPart(f,5,.44+l*.09,.22,new x(h*.16,.16,.26),new x(h*.14,.2,.28),Math.PI*3,new x(h*.032,.082,.195),void 0,0,"torque")}),[-1,1].forEach((h,l)=>{const u=new L(new U(.012,.024,.12),t);u.position.set(h*.084,.022,0),jt(u),this.registerPart(u,5,.64+l*.08,.18,new x(h*.26,0,0),new x(h*.16,.02,0))})}buildTopDeckAndActionCamStep6(){const t=new X({color:16739115,metalness:.7,roughness:.28}),e=new X({map:this.textures.carbon,roughness:.46,metalness:.28}),i=new X({color:14870768,metalness:.9,roughness:.2}),n=[[-.058,-.112],[.058,-.112],[-.066,0],[.066,0],[-.058,.118],[.058,.118]];n.forEach(([g,m],b)=>{const w=new L(new fe(.0085,.0085,.088,6),t);w.position.set(g,.054,m),jt(w),this.registerPart(w,6,b*.03,.16,new x(0,.34,0),new x(g*.6,.14,m*.3),Math.PI*2)});const s=new L(new U(.146,.01,.33),e);s.position.set(0,.103,0),jt(s),this.registerPart(s,6,.2,.2,new x(0,.38,0),new x(0,.22,0),0,new x(0,.105,0),void 0,0,"torque");const a=[...n,[-.038,-.148],[.038,-.148]],r=new ft;for(const[g,m]of a){const b=new L(new fe(.007,.007,.004,6),i);b.position.set(g,.11,m),r.add(b)}this.registerPart(r,6,.36,.15,new x(0,.24,0),new x(0,.25,0),Math.PI*3);const c=new L(new U(.072,.018,.054),new X({color:3718648,roughness:.65}));c.position.set(0,.117,-.116),jt(c),this.registerPart(c,6,.46,.16,new x(0,.26,-.06),new x(0,.28,-.12));const h=new ft;h.position.set(0,.148,-.116),h.rotation.x=Q.degToRad(25);const l=new L(new U(.068,.048,.038),new X({color:1975344,roughness:.4}));jt(l);const u=new L(new U(.034,.034,.014),new X({color:16766287,metalness:.7}));u.position.set(-.014,.002,-.022);const f=new L(new Qe(.026,.026),new rt({map:this.textures.camLens}));f.position.set(-.014,.002,-.03),f.rotation.y=Math.PI;const d=new L(new U(.008,.008,.006),new rt({color:15680580}));d.position.set(.02,.014,-.02);const p=new L(new Qe(.054,.034),new rt({color:3718648}));p.position.set(0,0,.02),h.add(l,u,f,d,p),this.registerPart(h,6,.58,.22,new x(0,.34,-.1),new x(0,.34,-.16),0,new x(0,.13,-.116),void 0,0,"torque");const v=new L(new fe(.008,.008,.026,6),new X({color:16739115,metalness:.8}));v.rotation.z=Math.PI*.5,v.position.set(.044,.122,-.116),this.registerPart(v,6,.76,.16,new x(.22,0,0),new x(.14,.28,-.12),Math.PI*4)}buildBatteryAndCheckStep7(){const t=new X({color:14870768,metalness:.9,roughness:.2}),e=new L(new U(.102,.006,.176),new X({color:3718648,roughness:.9}));e.position.set(0,.111,.026),this.registerPart(e,7,0,.16,new x(0,.26,0),new x(0,.28,0));const i=new ft;i.position.set(0,.151,.026);const n=[new X({map:this.textures.lipoSide,roughness:.42}),new X({map:this.textures.lipoSide,roughness:.42}),new X({map:this.textures.lipoTop,roughness:.38}),new X({color:1975344,roughness:.7}),new X({color:2502205,roughness:.45}),new X({color:2502205,roughness:.45})],s=new L(new U(.098,.074,.176),n);jt(s),i.add(s),this.lipoGroup=i,this.registerPart(i,7,.14,.22,new x(0,.42,0),new x(0,.34,.04));const a=new ft;a.position.set(-.056,.142,.068);const r=new L(new U(.015,.016,.034),new X({color:16317180}));jt(r);const c=new L(new U(.004,.01,.022),new rt({color:3724185}));c.position.set(-.008,0,0),a.add(r,c),this.registerPart(a,7,.38,.16,new x(-.22,.06,0),new x(-.14,.34,.06));const h=new L(new U(.044,.022,.028),new X({color:16766287}));h.position.set(0,.106,.155),jt(h),this.registerPart(h,7,.52,.18,new x(0,.14,.16),new x(0,.28,.18),0,new x(0,.095,.16),void 0,0,"solder"),[-.018,.068].forEach((l,u)=>{const f=new ft,d=new L(new U(.108,.08,.026),new X({color:1975344,roughness:.85}));d.position.set(0,.151,l);const p=new L(new U(.042,.008,.032),t);p.position.set(0,.193,l),f.add(d,p),this.registerPart(f,7,.66+u*.08,.18,new x(0,.32,0),new x(0,.42,l*.2))})}buildPropsAndNutsStep8(){const t=[3718648,16739115,3718648,16739115],e=new X({color:14870768,metalness:.9,roughness:.2});this.motorCoords.forEach((i,n)=>{const s=n*.08,a=new L(new fe(.018,.018,.003,8),e);a.position.set(i.x,.069,i.z),this.registerPart(a,8,s,.14,new x(0,.3,0),new x(i.x*.4,.24,i.z*.4));const r=new ft;r.position.set(i.x,.076,i.z);const c=new ft,h=t[n],l=new X({color:h,transparent:!0,opacity:.92,roughness:.25,metalness:.1}),u=new L(new fe(.02,.02,.014,8),l);jt(u),c.add(u);const f=this.motorSpinDirs[n];for(let v=0;v<3;v++){const g=new ft;g.rotation.y=v*Math.PI*2/3;const m=new L(new U(.025,.005,.06),l);m.position.set(0,.002,.046),m.rotation.z=f*.34;const b=new L(new U(.032,.004,.068),l);b.position.set(f*.006,0,.106),b.rotation.z=f*.24;const w=new L(new U(.02,.004,.048),l);w.position.set(f*.011,-.002,.158),w.rotation.z=f*.16,g.add(m,b,w),c.add(g)}const d=new L(new fe(.182,.182,.003,16),new rt({color:h,transparent:!0,opacity:0,depthWrite:!1}));d.position.y=.002,c.add(d),this.propHubs.push(c),this.propBlurDiscs.push(d),r.add(c),this.registerPart(r,8,.12+s,.24,new x(0,.44,0),new x(i.x*.45,.32,i.z*.45),f*Math.PI*7);const p=new L(new fe(.012,.014,.012,6),new X({color:16766287,metalness:.85,roughness:.2}));p.position.set(i.x,.089,i.z),jt(p),this.registerPart(p,8,.38+s,.18,new x(0,.34,0),new x(i.x*.45,.42,i.z*.45),-f*Math.PI*8,new x(i.x,.09,i.z),void 0,0,"torque")})}buildUsbDiagnosticStep9(){const t=new ft;t.position.set(.095,.074,0);const e=new L(new U(.052,.018,.032),new X({color:3718648,roughness:.4}));jt(e);const i=new L(new U(.32,.01,.01),new X({color:1976635}));i.position.set(.18,0,0),t.add(e,i),this.registerPart(t,9,0,.22,new x(.38,0,0),new x(.28,0,0),0,new x(.068,.074,0),10)}createVoxelArrow(t){const e=new ft,i=new rt({color:t}),n=new L(new U(.016,1,.016),i);n.position.y=.5;const s=new L(new an(.044,.13,4),i);return s.position.y=1.05,e.add(n,s),e}buildAeroVectors(){this.motorCoords.forEach(t=>{const e=this.createVoxelArrow(3718648);e.position.set(t.x,.09,t.z),this.thrustArrows.push(e),this.aeroVectorsGroup.add(e);const i=new L(new ei(.17,.013,6,8),new rt({color:3718648,transparent:!0,opacity:.48}));i.rotation.x=Math.PI*.5,i.position.set(t.x,0,t.z),this.vrsRings.push(i),this.aeroVectorsGroup.add(i)}),this.velocityArrow.position.set(0,.12,0),this.dragArrow.position.set(0,.12,0),this.aeroVectorsGroup.add(this.velocityArrow,this.dragArrow),this.aeroVectorsGroup.visible=!1}setCameraTiltDeg(t){this.baseCamTiltDeg=t,this.cameraPivot.rotation.x=Q.degToRad(t),this.cameraPivot.rotation.z=0}emitSnapSparks(t,e=14){let i=0;for(const n of this.sparkCubes)if(n.life<=0&&(n.mesh.visible=!0,n.mesh.position.copy(t),n.vel.set((Math.random()-.5)*2.2,.7+Math.random()*1.5,(Math.random()-.5)*2.2),n.life=.22+Math.random()*.28,i++,i>=e))break;this.pulseRing.position.set(t.x,Math.max(.01,t.y),t.z),this.pulseRing.visible=!0,this.pulseLife=1}resetSnapsForStep(t){for(const e of this.animatedParts)e.step>=t&&(e.hasSnapped=!1)}updateAssemblyState(t,e,i,n,s=!1){var c;const a=h=>1+2.15*Math.pow(h-1,3)+1.15*Math.pow(h-1,2);if(this.holoGroup.visible=!s,!s){const h=performance.now()*.001;this.holoOuterRing.rotation.z=h*.9,this.holoOuterRing.material.color.setHex(t>=9?3724185:3718648);const u=.25+t/10*.75;this.holoBeams.forEach((p,v)=>{p.scale.y=u,p.position.y=.2*u;const g=p.material;g.opacity=.14+.1*Math.sin(h*6+v)}),this.laserLife>0&&(this.laserLife-=n,this.laserLife<=0&&(this.laserBeamMesh.visible=!1));const f=t===9||t===10;this.dataPacketsGroup.visible=f,f&&(this.mcuGlowMesh.scale.setScalar(1+.18*Math.sin(h*18)),this.dataPackets.forEach((p,v)=>{const g=(h*2.4+v/this.dataPackets.length)%1;if(g<.65){const m=g/.65;p.position.set(Q.lerp(.42,.01,m),.075+Math.sin(m*Math.PI*4)*.008,0)}else{const m=(g-.65)/.35,b=this.motorCoords[v%4];p.position.set(b.x*m,Q.lerp(.06,.04,m),b.z*m)}}));const d=t===10;if(this.holoScanPlane.visible=d,this.gyroRingsGroup.visible=d,d){this.holoScanPlane.position.y=.01+h*.36%.24;const p=Math.max(.18,1-e);this.gyroRingX.rotation.x=Math.sin(h*4.5)*p*1.4,this.gyroRingY.rotation.z=h*(.8+p*2.5),this.gyroRingZ.rotation.z=Math.cos(h*4)*p*1.4}if(this.pulseLife>0){this.pulseLife=Math.max(0,this.pulseLife-n*3.4);const p=.35+(1-this.pulseLife)*2.1;this.pulseRing.scale.set(p,p,1),this.pulseRing.material.opacity=this.pulseLife*.85,this.pulseLife<=0&&(this.pulseRing.visible=!1)}}for(let h=0;h<this.animatedParts.length;h++){const l=this.animatedParts[h];if(s&&l.hideAfterStep!==void 0){l.obj.visible=!1;continue}if(l.step>t){l.obj.visible=!1;continue}let u=1;if(l.step===t&&(u=Q.clamp((e-l.delay)/l.duration,0,1)),u<=.001){l.obj.visible=!1;continue}if(l.step===t&&u>=.94&&!l.hasSnapped&&(l.hasSnapped=!0,l.sparkOnLand)){this.emitSnapSparks(l.sparkOnLand,l.laserType==="solder"?18:12),l.laserType&&this.fireTurretLaser(l.sparkOnLand,l.laserType);const p=l.step===7?"boot":l.laserType==="solder"?"solder":"snap";(c=this.snapCallback)==null||c.call(this,l.step,p)}l.obj.visible=!0;const d=1-a(u);l.obj.position.copy(l.basePos).addScaledVector(l.fromOffset,d).addScaledVector(l.explodeDir,i),l.arcHeight&&u<1&&(l.obj.position.y+=Math.sin(u*Math.PI)*l.arcHeight),l.obj.rotation.copy(l.baseRot),l.spinOnInstall!==0&&(l.obj.rotation.y+=l.spinOnInstall*(1-u))}for(const h of this.sparkCubes)h.life>0&&(h.life-=n,h.vel.y-=5.4*n,h.mesh.position.addScaledVector(h.vel,n),h.mesh.position.y<-.01&&(h.mesh.position.y=-.01,h.vel.y=Math.abs(h.vel.y)*.45,h.vel.x*=.7,h.vel.z*=.7),h.life<=0&&(h.mesh.visible=!1));const r=Math.floor(performance.now()/(t>=9?75:140))%2===0;this.ledMeshes[0]&&(this.ledMeshes[0].visible=t>=3),this.ledMeshes[1]&&(this.ledMeshes[1].visible=t>=3&&r)}updateRotorsAndVectors(t,e,i,n,s,a,r,c){for(let u=0;u<4;u++){const f=t[u],p=f*Math.PI*2/60*r*this.motorSpinDirs[u];if(this.motorBells[u]&&(this.motorBells[u].rotation.y+=p),this.propHubs[u]&&(this.propHubs[u].rotation.y+=Math.min(Math.abs(p),1.55)*this.motorSpinDirs[u]),this.propBlurDiscs[u]){const v=this.propBlurDiscs[u].material;v.opacity=Q.clamp((f-2200)/17e3,0,.36)}}if(this.aeroVectorsGroup.visible=a,!a)return;for(let u=0;u<4;u++){const f=e[u],d=i[u],p=this.thrustArrows[u],v=Q.clamp(f/11.5,.04,1.55);p.visible=f>.15,p.scale.set(1,v,1);const g=d>.35?16726876:f>9.5?16766287:3718648;p.children.forEach(B=>{B.material.color.setHex(g)});const m=this.vrsRings[u];m.visible=f>.25;const b=m.material;b.color.setHex(d>.3?16726876:3718648),b.opacity=d>.3?.85:.38;const w=(c*(3+f*.28)+u*.25)%1;m.position.y=.05-w*(.24+d*.2);const S=1+w*(.25+d*.55);m.scale.set(S,S,1)}const h=n.length();if(h>.8){this.velocityArrow.visible=!0;const u=n.clone().normalize();this.velocityArrow.quaternion.setFromUnitVectors(new x(0,1,0),u),this.velocityArrow.scale.set(1,Q.clamp(h*.045,.15,1.45),1)}else this.velocityArrow.visible=!1;const l=s.length();if(l>.25){this.dragArrow.visible=!0;const u=s.clone().normalize();this.dragArrow.quaternion.setFromUnitVectors(new x(0,1,0),u),this.dragArrow.scale.set(1,Q.clamp(l*.1,.12,1.35),1)}else this.dragArrow.visible=!1}}function Pe(o,t=1053725){const e=new Ll(o.geometry,32);o.add(new Cl(e,new ln({color:t})))}class p0{constructor(t){y(this,"root",new ft);y(this,"fpvCameraAnchor",new _e);y(this,"cameraPivot",new ft);y(this,"aeroVectorsGroup",new ft);y(this,"aileronLeftPivot",new ft);y(this,"aileronRightPivot",new ft);y(this,"elevatorPivot",new ft);y(this,"rudderLeftPivot",new ft);y(this,"rudderRightPivot",new ft);y(this,"airbrakePivot",new ft);y(this,"turbineFans",[]);y(this,"afterburnerCones",[]);y(this,"afterburnerCores",[]);y(this,"wingtipLights",[]);y(this,"vortexRibbons",[]);y(this,"machCone");y(this,"bodyWhiteMat");y(this,"crimsonMat");y(this,"orangeMat");y(this,"nightLight");y(this,"liftArrow");y(this,"thrustArrow");y(this,"velocityArrow");y(this,"dragArrow");y(this,"repairShell");y(this,"repairPulseLife",0);y(this,"baseCamTiltDeg",5);y(this,"fireParticles",[]);y(this,"fireCursor",0);const e=new X({color:15857145,roughness:.42,metalness:.18}),i=new X({map:t.carbon,roughness:.45,metalness:.3}),n=new X({color:16726876,roughness:.38,metalness:.2}),s=new X({color:16739115,roughness:.42,metalness:.15});this.bodyWhiteMat=e,this.crimsonMat=n,this.orangeMat=s;const a=new X({color:1976635,roughness:.4,metalness:.75}),r=new X({color:3718648,roughness:.12,metalness:.65,emissive:805486,emissiveIntensity:.35}),c=new L(new U(.16,.12,.72),e);c.position.set(0,.08,.02),c.castShadow=!0,Pe(c);const h=new L(new U(.12,.095,.24),n);h.position.set(0,.075,-.44),Pe(h);const l=new L(new U(.07,.06,.14),a);l.position.set(0,.068,-.61),Pe(l),this.cameraPivot.position.set(0,.135,-.46);const u=new L(new U(.055,.048,.055),a);Pe(u);const f=new L(new U(.032,.032,.015),new rt({map:t.camLens}));f.position.set(0,0,-.032),this.cameraPivot.add(u,f),this.fpvCameraAnchor.position.set(0,.012,-.075),this.cameraPivot.add(this.fpvCameraAnchor),this.root.add(this.cameraPivot);const d=new L(new U(.115,.075,.28),r);d.position.set(0,.165,-.18),Pe(d);const p=new L(new U(.07,.045,.42),n);p.position.set(0,.155,.16),Pe(p);for(const _ of[-1,1]){const P=new L(new U(.065,.085,.34),i);P.position.set(_*.11,.075,-.02),Pe(P);const O=new L(new U(.07,.09,.04),s);O.position.set(_*.11,.075,-.19),this.root.add(P,O)}for(const _ of[-1,1]){const P=new L(new U(.32,.024,.3),e);P.position.set(_*.24,.08,.03),P.rotation.y=_*-.22,P.castShadow=!0,Pe(P);const O=new L(new U(.3,.018,.21),n);O.position.set(_*.48,.092,.11),O.rotation.y=_*-.32,O.rotation.z=_*.06,O.castShadow=!0,Pe(O);const N=new L(new U(.022,.11,.16),i);N.position.set(_*.61,.135,.16),N.rotation.z=_*-.2,Pe(N);const Y=new L(new U(.028,.028,.045),new rt({color:_===1?3724185:16726876}));Y.position.set(_*.625,.185,.16),this.wingtipLights.push(Y);const J=new L(new U(.24,.026,.05),new rt({color:16766287}));J.position.set(_*.36,.084,.03),J.rotation.y=_*-.26,this.root.add(P,O,N,Y,J)}const v=new U(.22,.014,.065);v.translate(0,0,.032);const g=new X({color:16766287,roughness:.45});this.aileronLeftPivot.position.set(-.42,.088,.21);const m=new L(v,g);Pe(m),this.aileronLeftPivot.add(m),this.aileronRightPivot.position.set(.42,.088,.21);const b=new L(v,g);Pe(b),this.aileronRightPivot.add(b),this.root.add(this.aileronLeftPivot,this.aileronRightPivot);const w=new L(new U(.48,.016,.12),e);w.position.set(0,.1,.37),Pe(w),this.root.add(w);const S=new U(.44,.014,.062);S.translate(0,0,.031),this.elevatorPivot.position.set(0,.1,.43);const B=new L(S,s);Pe(B),this.elevatorPivot.add(B),this.root.add(this.elevatorPivot);for(const _ of[-1,1]){const P=new L(new U(.02,.18,.16),n);P.position.set(_*.14,.19,.36),P.rotation.z=_*-.22,Pe(P),this.root.add(P);const O=new U(.016,.15,.055);O.translate(0,0,.028);const N=_===-1?this.rudderLeftPivot:this.rudderRightPivot;N.position.set(_*.15,.19,.44),N.rotation.z=_*-.22;const Y=new L(O,g);Pe(Y),N.add(Y),this.root.add(N)}for(const _ of[-1,1]){const P=new L(new fe(.048,.042,.12,8),a);P.rotation.x=Math.PI*.5,P.position.set(_*.062,.075,.41),Pe(P);const O=new ft;O.position.set(_*.062,.075,.43);for(let it=0;it<4;it++){const Z=new L(new U(.072,.01,.012),new rt({color:3718648}));Z.rotation.z=it*Math.PI/4,O.add(Z)}this.turbineFans.push(O);const N=new an(.044,.38,6);N.rotateX(Math.PI*.5),N.translate(0,0,.19);const Y=new L(N,new rt({color:16739115,transparent:!0,opacity:.85}));Y.position.set(_*.062,.075,.46),Y.visible=!1,this.afterburnerCones.push(Y);const J=new an(.025,.24,6);J.rotateX(Math.PI*.5),J.translate(0,0,.12);const j=new L(J,new rt({color:8246268,transparent:!0,opacity:.95}));j.position.set(_*.062,.075,.46),j.visible=!1,this.afterburnerCores.push(j),this.root.add(P,O,Y,j)}for(const _ of[-1,1]){const P=new L(new U(.018,.024,.36),a);P.position.set(_*.08,.012,-.02),this.root.add(P)}this.root.add(c,h,l,d,p),this.airbrakePivot.position.set(0,.175,.08);const D=new U(.11,.016,.22);D.translate(0,0,.11);const C=new L(D,s);Pe(C),this.airbrakePivot.add(C),this.root.add(this.airbrakePivot);for(const _ of[-1,1]){const P=new U(.018,.018,1.35);P.translate(0,0,.68);const O=new L(P,new rt({color:14742270,transparent:!0,opacity:0,depthWrite:!1}));O.position.set(_*.62,.18,.18),O.visible=!1,this.vortexRibbons.push(O),this.root.add(O)}const I=new an(.56,.48,10,1,!0);I.rotateX(-Math.PI*.5),this.machCone=new L(I,new rt({color:14743551,transparent:!0,opacity:0,side:ii,depthWrite:!1})),this.machCone.position.set(0,.09,.05),this.machCone.visible=!1,this.root.add(this.machCone),this.nightLight=new Il(3718648,0,26),this.nightLight.position.set(0,.06,-.68),this.root.add(this.nightLight),this.liftArrow=this.createArrow(3718648),this.thrustArrow=this.createArrow(16766287),this.velocityArrow=this.createArrow(3724185),this.dragArrow=this.createArrow(16734751),this.aeroVectorsGroup.add(this.liftArrow,this.thrustArrow,this.velocityArrow,this.dragArrow),this.aeroVectorsGroup.visible=!1,this.root.add(this.aeroVectorsGroup),this.repairShell=new L(new $s(.68,0),new rt({color:3724185,wireframe:!0,transparent:!0,opacity:0})),this.repairShell.position.set(0,.1,0),this.repairShell.visible=!1,this.root.add(this.repairShell);const T=new U(.055,.055,.055);for(let _=0;_<24;_++){const P=_>=12,O=new L(T,new rt({color:P?3359061:_%2===0?16734751:16766287,transparent:!0,opacity:.85}));O.visible=!1,this.root.add(O),this.fireParticles.push({mesh:O,vel:new x,life:0,isSmoke:P})}}createArrow(t){const e=new ft,i=new rt({color:t}),n=new L(new U(.018,1,.018),i);n.position.y=.5;const s=new L(new an(.048,.14,4),i);return s.position.y=1.05,e.add(n,s),e}applyLivery(t){this.bodyWhiteMat.color.setHex(t.primaryHex),this.crimsonMat.color.setHex(t.secondaryHex),this.orangeMat.color.setHex(t.accentHex)}setCameraTiltDeg(t){this.baseCamTiltDeg=t,this.cameraPivot.rotation.x=Q.degToRad(t),this.cameraPivot.rotation.z=0}setNightMode(t){this.nightLight.intensity=t?3.2:0}triggerMidAirRepairFx(){this.repairShell.visible=!0,this.repairPulseLife=1;for(const t of this.fireParticles)t.life=0,t.mesh.visible=!1}updateVisuals(t,e,i,n,s,a,r,c,h,l,u,f,d,p=0,v=1,g=0){this.aileronLeftPivot.rotation.x=i*.52+p*.28,this.aileronRightPivot.rotation.x=-i*.52+p*.28,this.elevatorPivot.rotation.x=-n*.52,this.rudderLeftPivot.rotation.y=-s*.52,this.rudderRightPivot.rotation.y=-s*.52,this.airbrakePivot.rotation.x=Q.lerp(this.airbrakePivot.rotation.x,p*.92,Math.min(1,f*12));const b=Q.clamp((v-3)/3,0,.72)*Q.clamp((g-90)/80,0,1);for(const N of this.vortexRibbons)N.visible=b>.04,N.visible&&(N.material.opacity=b,N.scale.z=.6+g/240*1.4);const w=Q.clamp((g-226)/28,0,.42);this.machCone.visible=w>.03,this.machCone.visible&&(this.machCone.material.opacity=w*(.85+Math.sin(d*45)*.15),this.machCone.rotation.z=d*6);const S=t*Math.PI*2/60*f;for(let N=0;N<this.turbineFans.length;N++)this.turbineFans[N].rotation.z+=Math.min(1.6,S)*(N===0?1:-1);const B=t>6500,D=.85+Math.sin(d*58)*.18+Math.cos(d*83)*.1,C=B?(.35+e*1.45)*D:0;for(let N=0;N<this.afterburnerCones.length;N++){const Y=this.afterburnerCones[N],J=this.afterburnerCores[N];Y.visible=B,J.visible=B&&e>.15,B&&(Y.scale.set(.8+e*.45,.8+e*.45,C),J.scale.set(.85,.85,C*.82),Y.material.color.setHex(e>.55?3718648:16739115))}const I=Math.floor(d*4)%3!==0;for(const N of this.wingtipLights)N.visible=I;if(this.cameraPivot.rotation.x=Q.lerp(this.cameraPivot.rotation.x,Q.degToRad(this.baseCamTiltDeg+l.camTiltOffsetDeg),Math.min(1,f*14)),this.cameraPivot.rotation.z=Q.lerp(this.cameraPivot.rotation.z,Q.degToRad(l.camRollOffsetDeg),Math.min(1,f*14)),this.repairPulseLife>0&&(this.repairPulseLife=Math.max(0,this.repairPulseLife-f*2.2),this.repairShell.scale.setScalar(.55+(1-this.repairPulseLife)*1.5),this.repairShell.rotation.y+=f*7,this.repairShell.material.opacity=this.repairPulseLife*.9,this.repairPulseLife<=0&&(this.repairShell.visible=!1)),l.onFire){const N=this.fireParticles[this.fireCursor];this.fireCursor=(this.fireCursor+1)%this.fireParticles.length,N.mesh.visible=!0,N.mesh.position.set((Math.random()-.5)*.14,.1,.36),N.vel.set((Math.random()-.5)*.8,.6+Math.random()*.9,1.8+Math.random()),N.life=N.isSmoke?.5:.25}for(const N of this.fireParticles)N.life>0&&(N.life-=f,N.mesh.position.addScaledVector(N.vel,f),N.life<=0&&(N.mesh.visible=!1));if(this.aeroVectorsGroup.visible=u,!u)return;const T=new x(0,1,0);this.thrustArrow.visible=a>.5,this.thrustArrow.position.set(0,.08,.42),this.thrustArrow.quaternion.setFromUnitVectors(T,new x(0,0,-1)),this.thrustArrow.scale.set(1,Q.clamp(a/18,.1,1.6),1);const _=r.length();this.liftArrow.visible=_>.6,_>.6&&(this.liftArrow.position.set(0,.12,.04),this.liftArrow.quaternion.setFromUnitVectors(T,r.clone().normalize()),this.liftArrow.scale.set(1,Q.clamp(_/22,.12,1.7),1));const P=c.length();this.velocityArrow.visible=P>1.2,P>1.2&&(this.velocityArrow.position.set(0,.12,0),this.velocityArrow.quaternion.setFromUnitVectors(T,c.clone().normalize()),this.velocityArrow.scale.set(1,Q.clamp(P*.032,.15,1.5),1));const O=h.length();this.dragArrow.visible=O>.5,O>.5&&(this.dragArrow.position.set(0,.12,0),this.dragArrow.quaternion.setFromUnitVectors(T,h.clone().normalize()),this.dragArrow.scale.set(1,Q.clamp(O*.09,.12,1.4),1))}}const va={tinywhoop_65:{id:"tinywhoop_65",name:"TinyWhoop 65mm",shortName:"TinyWhoop",badge:"WHOOP",kind:"quad",description:"Micro-dron con protectores de hélices, ágil y súper fácil de volar incluso en interiores y espacios cerrados.",massKg:.24,inertia:[.0011,.0019,.0011],propRadiusM:.044,defaultCells:4,defaultKv:2250,defaultPitchInch:3.6,defaultCamTiltDeg:18,defaultMaxRateDegSec:520,thrustScale:.68,dragScale:1.25,visualScale:.85,hasDucts:!0,accentHex:3724185},quad5_freestyle:{id:"quad5_freestyle",name:'Dron 5" Freestyle 6S',shortName:'Dron 5"',badge:'5" 6S',kind:"quad",description:'El clásico cuadricóptero 5" de fibra de carbono 6S: potencia explosiva, derrapes laterales y acrobacias limpias.',massKg:.665,inertia:[.0044,.0071,.0041],propRadiusM:.0635,defaultCells:6,defaultKv:1950,defaultPitchInch:4.6,defaultCamTiltDeg:25,defaultMaxRateDegSec:650,thrustScale:1,dragScale:1,visualScale:1.42,hasDucts:!1,accentHex:16739115},plane_jet:{id:"plane_jet",name:"Avión Jet 6S",shortName:"Avión Jet",badge:"JET 6S",kind:"fixed_wing",description:"Avión FPV de ala en flecha con postquemador (>245 km/h), frenos aerodinámicos [X] y estabilización súper controlable.",massKg:1.15,inertia:[.022,.036,.018],propRadiusM:.075,defaultCells:6,defaultKv:2200,defaultPitchInch:5,defaultCamTiltDeg:5,defaultMaxRateDegSec:340,thrustScale:1,dragScale:1,visualScale:1.32,hasDucts:!1,accentHex:16726876,wingAreaM2:.34,wingSpanM:1.28,maxThrustN:32,cruiseSpeedMps:32,stallSpeedMps:11.5}},Xr={tamiya_orange:{id:"tamiya_orange",name:"Tamiya Orange Pro",primaryHex:15857145,secondaryHex:16726876,accentHex:16739115,trailHex:16739115},cyber_neon:{id:"cyber_neon",name:"Cyber Neon 2099",primaryHex:988970,secondaryHex:3718648,accentHex:3724185,trailHex:3718648},stealth_carbon:{id:"stealth_carbon",name:"Stealth Carbon Ops",primaryHex:1976635,secondaryHex:3359061,accentHex:14870768,trailHex:9741240},topgun_gold:{id:"topgun_gold",name:"Top Gun Gold Ace",primaryHex:14870768,secondaryHex:1981023,accentHex:16436245,trailHex:16436245},sakura_drift:{id:"sakura_drift",name:"Sakura Tokyo Drift",primaryHex:16642808,secondaryHex:15485081,accentHex:11032055,trailHex:15485081}};function Bl(o,t=!1){const e=o[0].index!==null,i=new Set(Object.keys(o[0].attributes)),n=new Set(Object.keys(o[0].morphAttributes)),s={},a={},r=o[0].morphTargetsRelative,c=new we;let h=0;for(let l=0;l<o.length;++l){const u=o[l];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(r!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,d,l),h+=d}}if(e){let l=0;const u=[];for(let f=0;f<o.length;++f){const d=o[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+l);l+=o[f].attributes.position.count}c.setIndex(u)}for(const l in s){const u=Yr(s[l]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;c.setAttribute(l,u)}for(const l in a){const u=a[l][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[l]=[];for(let f=0;f<u;++f){const d=[];for(let v=0;v<a[l].length;++v)d.push(a[l][v][f]);const p=Yr(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;c.morphAttributes[l].push(p)}}return c}function Yr(o){let t,e,i,n=-1,s=0;for(let h=0;h<o.length;++h){const l=o[h];if(t===void 0&&(t=l.array.constructor),t!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=l.itemSize),e!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=l.normalized),i!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=l.gpuType),n!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=l.count*e}const a=new t(s),r=new Fe(a,e,i);let c=0;for(let h=0;h<o.length;++h){const l=o[h];if(l.isInterleavedBufferAttribute){const u=c/e;for(let f=0,d=l.count;f<d;f++)for(let p=0;p<e;p++){const v=l.getComponent(f,p);r.setComponent(f+u,p,v)}}else a.set(l.array,c);c+=l.count*e}return n!==void 0&&(r.gpuType=n),r}class Fl{constructor(t,e=18){y(this,"cellSize");y(this,"cells",new Map);y(this,"queryResult",[]);y(this,"seenSet",new Set);this.cellSize=e;for(const i of t){const n=Math.floor(i.min.x/e),s=Math.floor(i.max.x/e),a=Math.floor(i.min.z/e),r=Math.floor(i.max.z/e);for(let c=n;c<=s;c++)for(let h=a;h<=r;h++){const l=`${c},${h}`;let u=this.cells.get(l);u||(u=[],this.cells.set(l,u)),u.push(i)}}}queryPoint(t,e,i){this.queryResult.length=0,this.seenSet.clear();const n=this.cellSize,s=Math.floor((t-i)/n),a=Math.floor((t+i)/n),r=Math.floor((e-i)/n),c=Math.floor((e+i)/n);for(let h=s;h<=a;h++)for(let l=r;l<=c;l++){const u=this.cells.get(`${h},${l}`);if(u)for(let f=0;f<u.length;f++){const d=u[f];this.seenSet.has(d)||(this.seenSet.add(d),this.queryResult.push(d))}}return this.queryResult}countRfOcclusions(t,e){const i=e.x-t.x,n=e.y-t.y,s=e.z-t.z,a=Math.hypot(i,n,s);if(a<1.5)return 0;const r=Math.min(40,Math.max(4,Math.ceil(a/(this.cellSize*.75))));this.seenSet.clear();let c=0;for(let h=1;h<r;h++){const l=h/r,u=t.x+i*l,f=t.z+s*l,d=Math.floor(u/this.cellSize),p=Math.floor(f/this.cellSize),v=this.cells.get(`${d},${p}`);if(v)for(let g=0;g<v.length;g++){const m=v[g];if(!this.seenSet.has(m)&&(this.seenSet.add(m),!(m.max.y-m.min.y<1.8)&&this.segmentIntersectsAabb(t,i,n,s,m)&&(c++,c>=6)))return c}}return c}segmentIntersectsAabb(t,e,i,n,s){let a=.02,r=.98;if(Math.abs(e)<1e-6){if(t.x<s.min.x||t.x>s.max.x)return!1}else{const c=1/e;let h=(s.min.x-t.x)*c,l=(s.max.x-t.x)*c;if(h>l){const u=h;h=l,l=u}if(a=Math.max(a,h),r=Math.min(r,l),a>r)return!1}if(Math.abs(i)<1e-6){if(t.y<s.min.y||t.y>s.max.y)return!1}else{const c=1/i;let h=(s.min.y-t.y)*c,l=(s.max.y-t.y)*c;if(h>l){const u=h;h=l,l=u}if(a=Math.max(a,h),r=Math.min(r,l),a>r)return!1}if(Math.abs(n)<1e-6){if(t.z<s.min.z||t.z>s.max.z)return!1}else{const c=1/n;let h=(s.min.z-t.z)*c,l=(s.max.z-t.z)*c;if(h>l){const u=h;h=l,l=u}if(a=Math.max(a,h),r=Math.min(r,l),a>r)return!1}return!0}}class Ul{constructor(t,e){y(this,"group",new ft);y(this,"trigger");y(this,"vortexMat");y(this,"outerRing",new ft);y(this,"innerRing",new ft);y(this,"skyBeamMat");y(this,"orbitingCubes",[]);y(this,"chevronMats",[]);this.group.position.copy(t.position),this.group.rotation.y=t.rotY;const i=18,n=15,s=10.2,a=new X({color:1778226,roughness:.45,metalness:.45}),r=new X({color:3359061,roughness:.5,metalness:.35}),c=new X({map:t.hazardTexture,roughness:.55}),h=new rt({color:t.primaryColor}),l=new rt({color:t.secondaryColor}),u=new rt({color:16436245}),f=new rt({map:t.signTexture}),d=(C,I,T,_,P,O,N,Y=!1,J="Marco Portal Dimensional")=>{const j=new L(new U(_,P,O),N);if(j.position.set(C,I,T),j.castShadow=Y,j.receiveShadow=!0,this.group.add(j),Y){const it=new x(0,1,0),Z=new x(C,I,T).applyAxisAngle(it,t.rotY).add(t.position),ut=Math.abs(Math.cos(t.rotY)),M=Math.abs(Math.sin(t.rotY)),F=(_*ut+O*M)*.5,H=(_*M+O*ut)*.5;e.push({min:new x(Z.x-F,Z.y-P*.5,Z.z-H),max:new x(Z.x+F,Z.y+P*.5,Z.z+H),label:J})}return j};d(0,.45,0,30,.9,22,a,!1),d(0,1.05,0,26,.5,16,r,!1),d(0,1.38,-7.8,25.6,.24,.8,c,!1),d(0,1.38,7.8,25.6,.24,.8,c,!1),d(0,1.42,0,i+2,.22,2.2,l,!1);const p=i*.5+2.2;d(-p,11,0,3.6,20,4.4,a,!0,"Pilar Izquierdo Portal"),d(p,11,0,3.6,20,4.4,a,!0,"Pilar Derecho Portal"),d(-p-2.4,5.5,0,2.2,9,6.8,r,!0,"Contrafuerte Portal"),d(p+2.4,5.5,0,2.2,9,6.8,r,!0,"Contrafuerte Portal"),d(0,20.6,0,i+9.2,3.6,4.8,a,!0,"Dintel Portal Dimensional"),d(0,23,0,i+4.4,1.4,3.2,r,!1);for(const C of[-1,1]){d(C*(p-1.85),10.6,0,.45,16.4,1.6,l,!1),d(C*p,10.6,-2.3,1.1,16,.35,h,!1),d(C*p,10.6,2.3,1.1,16,.35,h,!1);for(const I of[-6.8,6.8])d(C*(p+1.2),3.6,I,2,5.2,2,r,!0,"Generador Portal"),d(C*(p+1.2),6.7,I,1.5,1.2,1.5,h,!1)}d(0,20.8,-2.6,15.6,3.8,.35,f,!1),d(0,20.8,2.6,15.6,3.8,.35,f,!1),this.outerRing.position.set(0,s,0),this.innerRing.position.set(0,s,0);const v=(C,I,T,_,P,O)=>{for(let N=0;N<I;N++){const Y=N/I*Math.PI*2,J=new L(new U(P,.65,.65),O);J.position.set(Math.cos(Y)*T,Math.sin(Y)*_,0),J.rotation.z=Y+Math.PI*.5,C.add(J)}};v(this.outerRing,12,9.2,7.6,3.2,h),v(this.innerRing,8,8.2,6.7,2.6,l),this.group.add(this.outerRing,this.innerRing),this.vortexMat=new oi({side:ii,transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uColorA:{value:new It(t.primaryColor)},uColorB:{value:new It(t.secondaryColor)}},vertexShader:`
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
          // Quantized 8-bit pixel grid inside the swirling vortex!
          vec2 pUv = floor(vUv * 40.0) / 40.0;
          vec2 p = pUv * 2.0 - 1.0;
          float r = length(p);
          if (r > 0.98) discard;
          float angle = atan(p.y, p.x);
          float swirl = sin(angle * 5.0 + r * 14.0 - uTime * 4.5) * 0.5 + 0.5;
          float rings = sin(r * 22.0 - uTime * 6.0) * 0.5 + 0.5;
          float core = smoothstep(0.45, 0.0, r);
          vec3 col = mix(uColorA, uColorB, swirl * 0.65 + rings * 0.35);
          col = mix(col, vec3(1.0, 0.97, 0.82), core * 0.72 + smoothstep(0.82, 0.96, r) * 0.6);
          float alpha = smoothstep(0.98, 0.72, r) * (0.48 + 0.36 * rings + core * 0.25);
          gl_FragColor = vec4(col, alpha);
        }
      `});const g=new L(new Qe(i-.6,n-.6),this.vortexMat);g.position.set(0,s,0),this.group.add(g);const m=new U(.85,.85,.85);for(let C=0;C<14;C++){const I=new L(m,C%3===0?u:C%2===0?h:l);this.group.add(I),this.orbitingCubes.push({mesh:I,angle:C/14*Math.PI*2,radius:6.8+C%4*1.4,speed:(C%2===0?1.1:-.95)*(.8+C%3*.25),zOff:(C%5-2)*1.1})}const b=t.beaconHeight??150;this.skyBeamMat=new rt({color:t.primaryColor,transparent:!0,opacity:.22,depthWrite:!1,side:ii});const w=new L(new U(2.6,b,2.6),this.skyBeamMat);w.position.set(0,23.5+b*.5,0);const S=new L(new U(6.2,b*.9,6.2),new rt({color:t.secondaryColor,transparent:!0,opacity:.1,depthWrite:!1}));if(S.position.set(0,23.5+b*.45,0),this.group.add(w,S),t.withApproachChevrons)for(let C=0;C<4;C++){const I=-15-C*10,T=new rt({color:t.secondaryColor});this.chevronMats.push(T);const _=new L(new U(.7,4.2,.7),a);_.position.set(-10.5,2.1,I);const P=_.clone();P.position.x=10.5;const O=new L(new U(.9,1.4,.9),T);O.position.set(-10.5,4.6,I);const N=O.clone();N.position.x=10.5;const Y=new L(new U(8,.12,.9),T);Y.position.set(0,.34,I),this.group.add(_,P,O,N,Y)}const B=new x(0,1,0),D=new x(0,0,-1).applyAxisAngle(B,t.rotY).normalize();this.trigger={id:t.id,targetWorld:t.targetWorld,label:t.label,position:t.position.clone().add(new x(0,s,0)),normal:D,width:i,height:n,accentHex:t.primaryColor}}update(t,e){this.vortexMat.uniforms.uTime.value=e,this.outerRing.rotation.z+=.65*t,this.innerRing.rotation.z-=1.05*t,this.skyBeamMat.opacity=.17+Math.sin(e*3.2)*.06;const i=10.2;for(const n of this.orbitingCubes){n.angle+=n.speed*t;const s=1+Math.sin(e*2.6+n.angle)*.1;n.mesh.position.set(Math.cos(n.angle)*n.radius*s,i+Math.sin(n.angle)*(n.radius*.82)*s,n.zOff+Math.sin(e*3+n.angle)*.9),n.mesh.rotation.x+=1.6*t,n.mesh.rotation.y+=2.1*t}if(this.chevronMats.length>0){const n=Math.floor(e*5)%this.chevronMats.length;for(let s=0;s<this.chevronMats.length;s++){const a=this.chevronMats.length-1-n===s;this.chevronMats[s].color.setHex(a?16436245:3718648)}}}checkCrossing(t,e){const i=this.trigger,n=t.clone().sub(i.position),s=e.clone().sub(i.position),a=n.dot(i.normal),r=s.dot(i.normal),c=a>=0&&r<0||a<=0&&r>0,h=Math.abs(r)<2.2;if(c||h){const l=c?t.clone().lerp(e,.5):e,u=l.x-i.position.x,f=l.z-i.position.z,d=-i.normal.z,p=i.normal.x,v=Math.abs(u*d+f*p),g=Math.abs(u*i.normal.x+f*i.normal.z),m=Math.abs(l.y-i.position.y);if(v<i.width*.52&&m<i.height*.52&&g<3.4)return!0}return!1}}const qr=new WeakMap,Zr=new Map;function m0(o){let t=qr.get(o);return t||(t={frameDark:new X({color:1975862,roughness:.45,metalness:.3}),frameAccent:new X({color:16734751,roughness:.42}),stripe:new X({map:o.gateStripe,roughness:.45}),whiteTrim:new X({color:15857145,roughness:.45}),thrusterGlow:new rt({color:3718648,transparent:!0,opacity:.85})},qr.set(o,t),t)}function g0(o,t){const e=`${t}_${o}`,i=Zr.get(e);if(i)return i;const n=document.createElement("canvas");n.width=64,n.height=24;const s=n.getContext("2d");s.imageSmoothingEnabled=!1,s.fillStyle="#0f172a",s.fillRect(0,0,64,24);const a=t==="custom"?"#ec4899":t==="apex"?"#facc15":"#ff5a1f";s.strokeStyle=a,s.lineWidth=2,s.strokeRect(1,1,62,22),s.fillStyle="#38bdf8",s.fillRect(5,6,3,12),s.fillRect(56,6,3,12),s.fillStyle="#f8fafc",s.font="bold 14px monospace",s.textAlign="center",s.textBaseline="middle",s.fillText(String(o).padStart(2,"0"),32,13);const r=new Pl(n);return r.magFilter=Be,r.minFilter=Be,r.generateMipmaps=!1,r.colorSpace=Ze,r.needsUpdate=!0,Zr.set(e,r),r}function Ma(o){var dt;const{index:t,gateNumber:e,basePosition:i,rotY:n,width:s,height:a,variant:r,textures:c}=o,h=r==="apex",l=m0(c),u=new ft;u.position.copy(i),u.rotation.y=n;const f=s*.5,d=h?.82:.52,p=h?.96:.62,v=h?2.1:1.15,g=v*.36,m=t===0?3724185:r==="custom"?15485081:3718648,b=new rt({color:m}),w=($,at,At,xt,Dt,zt,Gt,re=0,Jt=u)=>{const ce=new L(new U(xt,Dt,zt),Gt);return ce.position.set($,at,At),re!==0&&(ce.rotation.z=re),Jt.add(ce),ce};for(const $ of[-1,1]){const at=$*f;w(at,a*.5,0,d,a,p,l.frameDark),w(at+$*(d*.52),a*.5,0,d*.16,a*.78,p*.76,l.stripe),w(at,a+d*.42,0,d*1.18,d*.36,p*1.12,l.frameAccent)}w(0,a,0,s+d,d,p,l.frameDark),w(0,a+d*.48,0,s*.65,d*.22,p*.85,l.whiteTrim);const S=h?3.2:1.9,B=h?1.15:.72,D=a+d*.52+B*.28,C=new rt({map:g0(e,r)});w(0,D,0,S+.2,B+.16,p*.72,l.frameDark);const I=new L(new Qe(S,B),C);I.position.set(0,D,p*.38+.03);const T=new L(new Qe(S,B),C);T.position.set(0,D,-(p*.38+.03)),T.rotation.y=Math.PI,u.add(I,T);const _=d*.62;w(-f+g,a-g,0,v,_,p*.9,l.frameDark,Math.PI*.25),w(f-g,a-g,0,v,_,p*.9,l.frameDark,-Math.PI*.25),w(-f+g+_*.36,a-g-_*.36,0,v*.88,_*.34,p*1.08,b,Math.PI*.25),w(f-g-_*.36,a-g-_*.36,0,v*.88,_*.34,p*1.08,b,-Math.PI*.25);const P=[];if(h){w(0,0,0,s+d,d*.85,p,l.frameDark),w(-f+g,g,0,v,_,p*.9,l.frameDark,-Math.PI*.25),w(f-g,g,0,v,_,p*.9,l.frameDark,Math.PI*.25),w(-f+g+_*.36,g+_*.36,0,v*.88,_*.34,p*1.08,b,-Math.PI*.25),w(f-g-_*.36,g+_*.36,0,v*.88,_*.34,p*1.08,b,Math.PI*.25);for(const $ of[-1,1]){const at=$*f;w(at,-d*.6,0,d*1.35,.45,p*1.25,l.frameAccent);const At=w(at,-d*.6-.55,0,d*.72,.72,d*.72,l.thrusterGlow);P.push(At)}}else{for(const $ of[-1,1])w($*f,.22,0,d*1.8,.44,p*1.9,l.frameDark),w($*f,.48,0,d*1.4,.16,p*1.45,l.frameAccent);w(0,.08,0,s-.6,.12,.36,b)}const O=h?.28:.18,N=p*1.08;w(0,a-d*.52,0,s-v*1.15,O,N,b);const Y=h?a-v*1.2:a-v*.75,J=h?a*.5:(a-v*.48)*.5+.12;w(-f+d*.52,J,0,O,Y,N,b),w(f-d*.52,J,0,O,Y,N,b),h&&w(0,d*.46,0,s-v*1.15,O,N,b);const j=new ft,it=new rt({color:7268279}),Z=h?.55:.34,ut=f+d*.95,M=a+d*.65,F=h?-d*.4:.65;for(const $ of[-1,1])w($*ut,M,0,Z,Z,Z,it,0,j),w($*ut,F,0,Z,Z,Z,it,0,j);j.visible=t===0,u.add(j);const H=((dt=o.normalOverride)==null?void 0:dt.clone())??new x(0,0,-1).applyAxisAngle(new x(0,1,0),n);return{index:t,position:i.clone().add(new x(0,a*.5,0)),normal:H,width:s,height:a,beaconMat:b,group:u,activeOverlay:j,thrusterMeshes:P}}function Nl(o,t,e,i){o.forEach((n,s)=>{const a=s===t,c=a?3724185:s===e?16766287:i;n.beaconMat.color.setHex(c),n.activeOverlay&&(n.activeOverlay.visible=a)})}function Ol(o,t,e){const i=o[t];if(i!=null&&i.activeOverlay){const n=1+Math.sin(e*5)*.04;i.activeOverlay.scale.set(n,n,1)}for(let n=0;n<o.length;n++){const s=o[n].thrusterMeshes;if(!s||s.length===0)continue;const a=.8+Math.sin(e*18+n*1.5)*.2;for(let r=0;r<s.length;r++)s[r].scale.y=a}}const Fs=[{id:"airfield",name:"Aeródromo (Pista)",position:new x(0,.56,0),headingYawRad:0,airbornePlane:!1},{id:"bando_roof",name:"Azotea Bando",position:new x(-64,24,-22),headingYawRad:0,airbornePlane:!0},{id:"dive_tower",name:"Torre Dive 58m",position:new x(-64,59.4,-86),headingYawRad:Math.PI,airbornePlane:!0},{id:"dam_crest",name:"Presa Hidroeléctrica",position:new x(0,35.5,-204),headingYawRad:Math.PI,airbornePlane:!0},{id:"downtown",name:"Helipuerto Downtown",position:new x(220,68.5,-106),headingYawRad:.75,airbornePlane:!0},{id:"viaduct",name:"Viaducto Autopista",position:new x(-80,16.4,98),headingYawRad:-Math.PI*.5,airbornePlane:!0}];class x0{constructor(t){y(this,"worldId","megapark");y(this,"worldName","Megapark 8-Bit");y(this,"defaultCircuitId","grand_tour");y(this,"bounds",{minX:-250,maxX:250,minZ:-250,maxZ:250,maxY:260});y(this,"spawnPresets",[Fs[0],Fs[1],Fs[3],Fs[4]]);y(this,"thermalZones",[]);y(this,"boostRings",[]);y(this,"portals",[]);y(this,"portalMonuments",[]);y(this,"group",new ft);y(this,"gates",[]);y(this,"colliders",[]);y(this,"spatialGrid");y(this,"waterZones",[{minX:118,maxX:150,minZ:-129,maxZ:63,surfaceY:.34,label:"Canal del Puerto"},{minX:-80,maxX:80,minZ:-200,maxZ:-159,surfaceY:.34,label:"Embalse de la Presa"}]);y(this,"activeGateIndex",0);y(this,"activeCircuitId","grand_tour");y(this,"activeCircuitIndices",[]);y(this,"skyMat");y(this,"sunCore");y(this,"starField");y(this,"guideLine");y(this,"guideLinePositions",new Float32Array(6));y(this,"trailMaxPts",72);y(this,"trailPositions",new Float32Array(72*3));y(this,"trailLine");y(this,"trailMat");y(this,"trailCount",0);y(this,"trailSampleAccum",0);y(this,"dynamicColliders",[]);y(this,"splashParticles",[]);y(this,"splashCursor",0);y(this,"rainDrops",[]);y(this,"isStormActive",!1);y(this,"lightningTimer",5.5);y(this,"lightningFlashLife",0);y(this,"pendingThunderDelay",-1);y(this,"thunderReady",!1);y(this,"customGates",[]);y(this,"staticBatches",new Map);y(this,"exclusionZones",[]);y(this,"clouds",[]);y(this,"turbineHubs",[]);y(this,"radarDish");y(this,"lighthouseBeam");y(this,"beaconMeshes",[]);y(this,"windSockPivot",new ft);y(this,"windSegments",[]);y(this,"highwayVehicles",[]);y(this,"canalBoats",[]);y(this,"freightTrain");y(this,"trainX",-170);y(this,"trainSteamOrigin",new x(-166,5.4,-142));y(this,"blimpGroup");y(this,"blimpProps",[]);y(this,"craneTrolleys",[]);y(this,"birds",[]);y(this,"smokePuffs",[]);y(this,"sprayPuffs",[]);y(this,"dustParticles",[]);y(this,"dustCursor",0);y(this,"speedStreaks",[]);y(this,"streakCursor",0);y(this,"mats",{});y(this,"_velDir",new x);y(this,"_streakTarget",new x);this.textures=t,this.initSharedMaterials(),this.registerMasterUrbanExclusions(),this.buildBrightSkyCloudsAndBlimp(),this.buildGroundRoadsAndMountains(),this.buildLaunchpadAndAirfield(),this.buildTechHangar(),this.buildBandoMegaComplex(),this.buildDowntownSkylineQuarter(),this.buildContainerHarborAndCanal(),this.buildHighwayViaductAndTraffic(),this.buildRailroadAndFreightTrain(),this.buildWindFarmAndCanyonRidge(),this.buildFreestyleStadiumBowl(),this.buildHydroelectricDamAndPylons(),this.buildEastDimensionalPortal(),this.buildRaceCircuit16(),this.buildCollidableForest(),this.flushBatchedGeometry(),this.spatialGrid=new Fl(this.colliders,18),this.buildSoaringBirdFlocks(),this.buildWindSock(),this.buildParticlePools(),this.buildFlightTrailAndGuideRibbon(),this.initDynamicColliderPool(),this.setCircuit("grand_tour")}initSharedMaterials(){this.textures.groundField.repeat.set(68,68),this.mats={road:new X({map:this.textures.asphaltRoad,roughness:.86}),roadLight:new X({map:this.textures.concreteBando,color:10135221,roughness:.84}),stripWhite:new rt({color:16315884}),stripYellow:new rt({color:16436245}),concrete:new X({map:this.textures.concreteBando,roughness:.8}),concreteDark:new X({map:this.textures.concreteBando,color:8425636,roughness:.84}),graffiti:new X({map:this.textures.bandoGraffiti,roughness:.78}),brick:new X({map:this.textures.brickFactory,roughness:.85}),towerWall:new X({map:this.textures.towerWall,roughness:.7}),skyscraper:new X({map:this.textures.skyscraperGlass,roughness:.35,metalness:.3}),steel:new X({map:this.textures.steelTruss,roughness:.52}),steelDark:new X({color:2502720,roughness:.55}),roofMetal:new X({map:this.textures.roofMetal,roughness:.55}),hazard:new X({map:this.textures.hazardStripe,roughness:.55}),billboard:new rt({map:this.textures.neonBillboard}),wallLight:new X({map:this.textures.concreteBando,color:14870768,roughness:.68}),contBlue:new X({map:this.textures.containerRib,color:3900150,roughness:.55}),contOrange:new X({map:this.textures.containerRib,color:16739115,roughness:.55}),contTeal:new X({map:this.textures.containerRib,color:1357990,roughness:.55}),contYellow:new X({map:this.textures.containerRib,color:16436245,roughness:.52}),contCrimson:new X({map:this.textures.containerRib,color:15680580,roughness:.55}),orange:new X({color:16735780,roughness:.48}),yellow:new X({color:16436245,roughness:.48}),blue:new X({color:2450411,roughness:.56}),teal:new X({color:889992,roughness:.56}),crimson:new X({color:14427686,roughness:.52}),white:new X({color:15857145,roughness:.5}),glass:new X({color:3718648,roughness:.2,metalness:.45}),water:new X({map:this.textures.waterCanal,roughness:.22,metalness:.15}),waterfall:new rt({map:this.textures.waterfallPixel}),waterFoam:new rt({color:14677759}),cliff:new X({map:this.textures.cliffRock,roughness:.9}),cliffTop:new X({map:this.textures.foliage,color:9226110,roughness:.88}),neonCyan:new rt({color:3718648}),neonMint:new rt({color:3724185}),neonGold:new rt({color:16766287}),beaconRed:new rt({color:16726876}),bark:new X({map:this.textures.bark,roughness:.88}),foliage:new X({map:this.textures.foliage,roughness:.8}),pineLeaf:new X({map:this.textures.pineFoliage,roughness:.82}),mtnLight:new X({color:5667745,roughness:.95}),mtnDark:new X({color:4547461,roughness:.95}),snowCap:new X({color:16054524,roughness:.85})}}registerMasterUrbanExclusions(){this.exclusionZones.push({minX:-255,maxX:255,minZ:-154,maxZ:-130},{minX:-154,maxX:154,minZ:82,maxZ:114},{minX:-18,maxX:18,minZ:-128,maxZ:34},{minX:-140,maxX:118,minZ:28,maxZ:44},{minX:110,maxX:162,minZ:-134,maxZ:72},{minX:-102,maxX:102,minZ:-218,maxZ:-154},{minX:-138,maxX:-42,minZ:-104,maxZ:26},{minX:48,maxX:112,minZ:-100,maxZ:34},{minX:164,maxX:244,minZ:-126,maxZ:-8},{minX:60,maxX:180,minZ:132,maxZ:222},{minX:-236,maxX:-116,minZ:122,maxZ:232},{minX:-54,maxX:54,minZ:46,maxZ:78},{minX:162,maxX:252,minZ:22,maxZ:78})}queueBox(t,e,i,n,s,a,r,c){const h=new U(n,s,a);h.translate(t,e,i);const l=`${r.uuid}_${c?1:0}`;let u=this.staticBatches.get(l);u||(u={mat:r,castShadow:c,geos:[]},this.staticBatches.set(l,u)),u.geos.push(h)}addSolidBox(t,e,i,n,s,a,r,c="Estructura",h=!0){this.queueBox(t,e,i,n,s,a,r,h),this.colliders.push({min:new x(t-n*.5,e-s*.5,i-a*.5),max:new x(t+n*.5,e+s*.5,i+a*.5),label:c})}addVisualBox(t,e,i,n,s,a,r,c=!1){this.queueBox(t,e,i,n,s,a,r,c)}addLiveMeshBox(t,e,i,n,s,a,r){const c=new L(new U(n,s,a),r);return c.position.set(t,e,i),this.group.add(c),c}flushBatchedGeometry(){for(const t of this.staticBatches.values()){if(t.geos.length===0)continue;const e=Bl(t.geos,!1);for(const n of t.geos)n.dispose();if(!e)continue;const i=new L(e,t.mat);i.castShadow=t.castShadow,i.receiveShadow=!0,this.group.add(i)}this.staticBatches.clear()}buildBrightSkyCloudsAndBlimp(){const t=new Ks(800,18,14),e=new oi({side:ke,depthWrite:!1,uniforms:{uTopColor:{value:new It(2062576)},uMidColor:{value:new It(7390463)},uHorizonColor:{value:new It(15071231)}},vertexShader:`
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform vec3 uTopColor;
        uniform vec3 uMidColor;
        uniform vec3 uHorizonColor;
        varying vec3 vWorldPos;
        void main() {
          float h = clamp(normalize(vWorldPos).y, 0.0, 1.0);
          float band = floor(h * 18.0) / 18.0;
          vec3 col = mix(uHorizonColor, uMidColor, smoothstep(0.0, 0.34, band));
          col = mix(col, uTopColor, smoothstep(0.3, 0.88, band));
          gl_FragColor = vec4(col, 1.0);
        }
      `});this.skyMat=e,this.group.add(new L(t,e));const i=340,n=new Float32Array(i*3);for(let w=0;w<i;w++){const S=Math.random()*Math.PI*2,B=Math.acos(.18+Math.random()*.82),D=740;n[w*3]=D*Math.sin(B)*Math.cos(S),n[w*3+1]=D*Math.cos(B),n[w*3+2]=D*Math.sin(B)*Math.sin(S)}const s=new we;s.setAttribute("position",new Fe(n,3)),this.starField=new Rl(s,new Da({color:14742270,size:5.5,sizeAttenuation:!0})),this.starField.visible=!1,this.group.add(this.starField);const a=new L(new U(34,34,34),new rt({color:16774840}));a.position.set(280,340,220),this.sunCore=a,this.group.add(a);const r=new rt({color:16317439}),c=new rt({color:14019071});for(let w=0;w<36;w++){const S=new ft,B=18+w%5*7,D=11+w%4*5,C=new L(new U(B,3.4,D),r);C.position.y=2;const I=new L(new U(B+6,2.2,D+4),c);S.add(C,I);const T=w/36*Math.PI*2,_=70+w%6*58;S.position.set(Math.cos(T)*_,108+w%5*18,Math.sin(T)*_),this.clouds.push(S),this.group.add(S)}const h=new ft,l=new L(new U(11,9.5,32),this.mats.white),u=new L(new U(8.2,7.2,5),this.mats.orange);u.position.z=-17.5;const f=new L(new U(7.2,6.2,5.5),this.mats.blue);f.position.z=17.5;const d=new L(new U(.4,4.4,20),this.mats.billboard);d.position.set(-5.6,0,0);const p=d.clone();p.position.x=5.6;const v=new L(new U(.8,13.5,6.5),this.mats.orange);v.position.set(0,0,16);const g=new L(new U(14.5,.8,6.5),this.mats.orange);g.position.set(0,0,16);const m=new L(new U(3.4,2.8,9),this.mats.steelDark);m.position.set(0,-6,-2);const b=new L(new U(3.6,1.1,6.2),this.mats.neonCyan);b.position.set(0,-5.6,-2.5),h.add(l,u,f,d,p,v,g,m,b);for(const w of[-2.4,2.4]){const S=new L(new U(.35,3,.45),this.mats.neonGold);S.position.set(w,-6,2.2),this.blimpProps.push(S),h.add(S)}h.position.set(0,82,-20),this.blimpGroup=h,this.group.add(h)}buildGroundRoadsAndMountains(){const t=new X({map:this.textures.groundField,roughness:.9,polygonOffset:!0,polygonOffsetFactor:4,polygonOffsetUnits:4}),e=new L(new Qe(960,960),t);e.rotation.x=-Math.PI*.5,e.receiveShadow=!0,this.group.add(e),this.addVisualBox(-90,.08,-42,96,.16,134,this.mats.roadLight),this.addVisualBox(79,.08,-32,62,.16,128,this.mats.roadLight),this.addVisualBox(202,.08,-68,74,.16,114,this.mats.roadLight),this.addVisualBox(0,.14,-49,14,.28,150,this.mats.road),this.addVisualBox(-10,.14,36,244,.28,11,this.mats.road),this.addVisualBox(164,.14,-44,8,.28,160,this.mats.road);for(let n=18;n>=-118;n-=6)this.addVisualBox(0,.305,n,.55,.05,2.8,this.mats.stripWhite);for(let n=-4.5;n<=4.5;n+=1.8)this.addVisualBox(n,.305,-11,.85,.05,3.6,this.mats.stripWhite);for(let n=18;n>=-118;n-=14)this.addVisualBox(-6.6,.38,n,.36,.24,.36,this.mats.neonCyan),this.addVisualBox(6.6,.38,n,.36,.24,.36,this.mats.neonCyan);for(let n=-124;n<=104;n+=8)this.addVisualBox(n,.305,36,3.6,.05,.45,this.mats.stripYellow);const i=254;this.addSolidBox(0,2.8,-i,i*2,5.6,2.6,this.mats.concreteDark,"Muro Perimetral Norte",!1),this.addSolidBox(0,2.8,i,i*2,5.6,2.6,this.mats.concreteDark,"Muro Perimetral Sur",!1),this.addSolidBox(-i,2.8,-202,2.6,5.6,104,this.mats.concreteDark,"Muro Perimetral Oeste",!1),this.addSolidBox(-i,2.8,60,2.6,5.6,388,this.mats.concreteDark,"Muro Perimetral Oeste",!1),this.addSolidBox(i,2.8,-202,2.6,5.6,104,this.mats.concreteDark,"Muro Perimetral Este",!1),this.addSolidBox(i,2.8,60,2.6,5.6,388,this.mats.concreteDark,"Muro Perimetral Este",!1),this.addVisualBox(0,5.9,-i,i*2,.7,2.8,this.mats.hazard),this.addVisualBox(0,5.9,i,i*2,.7,2.8,this.mats.hazard);for(let n=0;n<40;n++){const s=n/40*Math.PI*2,a=345+n%4*32,r=50+n*19%72,c=44+n*11%34,h=Math.cos(s)*a,l=Math.sin(s)*a;this.addVisualBox(h,r*.5-2,l,c,r,c,n%2===0?this.mats.mtnLight:this.mats.mtnDark),r>64&&this.addVisualBox(h,r*.9,l,c*.56,r*.34,c*.56,this.mats.snowCap)}}buildLaunchpadAndAirfield(){this.addVisualBox(0,.38,0,3.8,.2,3.8,this.mats.steelDark);const t=new L(new U(3.2,.08,3.2),new X({map:this.textures.launchpad,roughness:.5}));t.position.set(0,.52,0),t.receiveShadow=!0,this.group.add(t);for(const[r,c]of[[-1.65,-1.65],[1.65,-1.65],[-1.65,1.65],[1.65,1.65]])this.addVisualBox(r,.62,c,.2,.24,.2,this.mats.neonCyan);const e=26,i=-24;this.addSolidBox(e,8.5,i,5.4,17,5.4,this.mats.towerWall,"Torre de Control"),this.addSolidBox(e,18.8,i,8.8,3.6,8.8,this.mats.glass,"Cabina Torre Control"),this.addSolidBox(e,21.1,i,9.6,1,9.6,this.mats.steelDark,"Techo Torre Control"),this.addVisualBox(e,17,i,9.2,.65,9.2,this.mats.hazard),this.addSolidBox(e,23,i,.7,3,.7,this.mats.white,"Mástil Radar"),this.radarDish=new ft,this.radarDish.position.set(e,24.8,i),this.radarDish.add(new L(new U(4.6,.9,.45),this.mats.orange)),this.group.add(this.radarDish);const n=[this.mats.orange,this.mats.blue,this.mats.yellow,this.mats.crimson,this.mats.teal,this.mats.white];for(let r=0;r<3;r++){this.addSolidBox(-22-r*1.8,.7+r*1.1,-12,2,1.4+r*2.2,22,r%2===0?this.mats.concrete:this.mats.steel,"Grada FPV");for(let c=-21;c<=-3;c+=2.6)(Math.round(c)+r)%2===0&&this.addVisualBox(-21.6-r*1.8,2+r*2.2,c,.65,1.15,.65,n[(Math.abs(Math.round(c))+r)%n.length])}this.addSolidBox(-24.5,6.4,-12,7.6,.5,23,this.mats.roofMetal,"Techo Grada FPV"),this.addVisualBox(-20.7,6.4,-12,.4,.75,22.8,this.mats.hazard);for(const r of[-22,-12,-2])this.addSolidBox(-27.5,3.1,r,.6,6.2,.6,this.mats.steelDark,"Pilar Grada");const s=26,a=-50;this.addSolidBox(s,1.7,a,2.2,1.8,9.2,this.mats.white,"Avioneta Estacionada"),this.addSolidBox(s,2.4,a-1.2,11.4,.35,2.2,this.mats.orange,"Ala Avioneta"),this.addVisualBox(s,2.7,a+4.1,.35,2.2,1.8,this.mats.crimson),this.addVisualBox(s,1.9,a+4.1,3.8,.25,1.2,this.mats.orange),this.addVisualBox(s,1.7,a-4.8,2.4,.28,.28,this.mats.steelDark);for(const r of[-46,-54])this.addSolidBox(-26,3.2,r,5.2,6.4,5.2,this.mats.white,"Tanque Combustible"),this.addVisualBox(-26,4.8,r,5.4,1.1,5.4,this.mats.hazard);this.addSolidBox(-26,6.8,-50,2.4,.6,13,this.mats.steel,"Pasarela Tanques");for(const r of[6,15]){this.addSolidBox(18,2.9,r,5.4,.4,5.4,r===6?this.mats.contBlue:this.mats.contOrange,"Carpa Boxes");for(const[c,h]of[[-2.4,-2.4],[2.4,-2.4],[-2.4,2.4],[2.4,2.4]])this.addSolidBox(18+c,1.4,r+h,.28,2.8,.28,this.mats.white,"Poste Carpa")}}buildTechHangar(){for(const s of[-16,-5.5,5.5,16])this.addSolidBox(-14.5,12.5*.5,-72+s,1.8,12.5,2,this.mats.steel,"Pilar Hangar"),this.addSolidBox(14.5,12.5*.5,-72+s,1.8,12.5,2,this.mats.steel,"Pilar Hangar"),this.addSolidBox(0,12.5+.9,-72+s,14.5*2+2.6,1.8,1.8,this.mats.orange,"Cercha Techo Hangar");this.addSolidBox(-14.5,10.6,-72,1,3.8,36,this.mats.wallLight,"Pared Superior Hangar"),this.addSolidBox(14.5,10.6,-72,1,3.8,36,this.mats.wallLight,"Pared Superior Hangar"),this.addSolidBox(-8.6,12.5+2,-72,13.5,.9,36,this.mats.roofMetal,"Techo Hangar"),this.addSolidBox(8.6,12.5+2,-72,13.5,.9,36,this.mats.roofMetal,"Techo Hangar"),this.addSolidBox(0,9.2,-72,14.5*2-2.2,1.1,1.2,this.mats.hazard,"Puente Grúa Interior Hangar"),this.addVisualBox(0,12.5+3.8,-72+36*.5+.3,15,3.6,.6,this.mats.billboard)}buildBandoMegaComplex(){for(const[i,n,s]of[[-64,-86,"Torre Dive Este 58m"],[-94,-86,"Torre Dive Oeste 58m"]]){this.addSolidBox(i,29,n,11.5,58,11.5,this.mats.towerWall,s);for(const a of[14,28,42,56])this.addVisualBox(i,a,n,12.1,1.2,12.1,this.mats.orange);this.addVisualBox(i,58.2,n,8.8,.25,8.8,this.mats.road),this.addSolidBox(i,62.5,n,.9,9,.9,this.mats.white,"Antena Torre Dive"),this.beaconMeshes.push(this.addLiveMeshBox(i,67.6,n,1.6,1.6,1.6,this.mats.beaconRed))}for(const i of[18,34,50])this.addSolidBox(-79,i,-86,19,1.4,5.4,this.mats.steel,`Pasarela Gemela ${i}m`),this.addSolidBox(-79,i+1.5,-88.5,19,1.6,.45,this.mats.orange,"Barandilla Pasarela"),this.addSolidBox(-79,i+1.5,-83.5,19,1.6,.45,this.mats.orange,"Barandilla Pasarela");this.addSolidBox(-124,34,-64,5.6,68,5.6,this.mats.concrete,"Chimenea Industrial 68m");for(const i of[16,32,48,62])this.addVisualBox(-124,i,-64,6,3.2,6,this.mats.crimson);for(const i of[26,48])this.addSolidBox(-124,i,-64,9.4,.8,9.4,this.mats.steel,"Plataforma Chimenea");this.beaconMeshes.push(this.addLiveMeshBox(-124,69.2,-64,1.8,1.8,1.8,this.mats.beaconRed));const t=-64,e=-22;for(const i of[-13,-4.3,4.3,13])for(const n of[-11,0,11])Math.abs(i)<6&&n===0||this.addSolidBox(t+i,11.5,e+n,1.7,23,1.7,this.mats.concrete,"Columna Fábrica Bando");this.addSolidBox(t+13,3.8,e-5.5,1.4,7.6,9,this.mats.graffiti,"Muro Graffiti Bando"),this.addSolidBox(t-8.6,11.4,e+11,8.6,7.2,1.4,this.mats.graffiti,"Muro Graffiti Bando");for(const i of[7.6,15.2,22.8])this.addSolidBox(t-9.2,i,e,9.2,.9,23.8,this.mats.concrete,"Forjado Fábrica Bando"),this.addSolidBox(t+9.2,i,e,9.2,.9,23.8,this.mats.concrete,"Forjado Fábrica Bando"),this.addSolidBox(t,i,e-8.2,9.4,.9,7.4,this.mats.concrete,"Forjado Fábrica Bando"),this.addSolidBox(t,i,e+8.2,9.4,.9,7.4,this.mats.concrete,"Forjado Fábrica Bando");for(const i of[5,12.5,20])this.addSolidBox(t+15.2,i,e+5.5,2.6,.5,6.2,this.mats.steel,"Escalera Incendios Bando");this.addSolidBox(t-8.5,25.4,e-5,4.6,4.2,4.6,this.mats.steelDark,"Caseta Ascensor Bando"),this.addSolidBox(t+8,24.4,e+5,3.8,2.2,5.2,this.mats.orange,"Unidad HVAC Bando");for(const[i,n]of[[-1.5,-1.5],[1.5,-1.5],[-1.5,1.5],[1.5,1.5]])this.addSolidBox(t+8+i,25.4,e-6+n,.45,4.2,.45,this.mats.steelDark,"Pata Depósito Agua");this.addSolidBox(t+8,29.2,e-6,4.4,4,4.4,this.mats.bark,"Depósito Agua Azotea"),this.addVisualBox(t+8,31.8,e-6,5,1.2,5,this.mats.roofMetal),this.addSolidBox(-64,22.8,-57,5.2,1.2,46.5,this.mats.orange,"Pasarela Fábrica-Torre"),this.addSolidBox(-102,6.5,8,16,13,12,this.mats.brick,"Nave Calderas Ladrillo"),this.addSolidBox(-102,13.5,8,17,1,13,this.mats.roofMetal,"Techo Nave Ladrillo"),this.addVisualBox(-93.8,4,8,.6,5.2,4.2,this.mats.neonGold);for(let i=0;i<3;i++){const n=-8+i*10;this.addSolidBox(-126,11,n,6.2,22,6.2,this.mats.concrete,"Silo Industrial 22m"),this.addVisualBox(-126,22.4,n,6.6,.8,6.6,this.mats.hazard)}this.addSolidBox(-114,18.5,2,18,2.2,3.2,this.mats.steel,"Cinta Transportadora Silos");for(let i=-84;i>=-116;i-=10)this.addSolidBox(i,5.5,-50,1.1,11,1.1,this.mats.steel,"Soporte Tuberías"),this.addSolidBox(i,5.5,-42,1.1,11,1.1,this.mats.steel,"Soporte Tuberías"),this.addSolidBox(i,11.2,-46,1.2,1,9.6,this.mats.steelDark,"Viga Tuberías");this.addSolidBox(-100,12.2,-48,38,1.3,1.3,this.mats.yellow,"Tubería Industrial Amarilla"),this.addSolidBox(-100,12.2,-44,38,1.3,1.3,this.mats.teal,"Tubería Industrial Cian")}buildDowntownSkylineQuarter(){[[184,-108,18,46,18,"Rascacielos Tech Norte"],[220,-106,20,62,20,"Torre VXL Central 62m"],[184,-68,16,38,16,"Edificio Cristal Oeste"],[220,-66,18,52,18,"Torre Neon Este 52m"],[184,-26,16,32,18,"Oficinas Puerto"],[220,-26,18,42,16,"Torre Mirador Sur"]].forEach(([e,i,n,s,a,r],c)=>{this.addSolidBox(e,s*.5,i,n,s,a,c%2===0?this.mats.skyscraper:this.mats.towerWall,r),this.addSolidBox(e,s+2.5,i,n*.62,5,a*.62,this.mats.steelDark,"Ático Rascacielos"),this.addVisualBox(e,s+.3,i,n+.5,.7,a+.5,c%2===0?this.mats.neonCyan:this.mats.neonGold),s>=46&&(this.addSolidBox(e,s+10.5,i,.9,11,.9,this.mats.white,"Antena Rascacielos"),this.beaconMeshes.push(this.addLiveMeshBox(e,s+16.5,i,1.5,1.5,1.5,this.mats.beaconRed)))}),this.addSolidBox(202,24,-107,19,3.2,4.4,this.mats.glass,"Pasarela Acristalada Downtown"),this.addSolidBox(202,34,-67,19,3.2,4.4,this.mats.glass,"Pasarela Alta Downtown"),this.addVisualBox(175.6,26,-68,.6,6,12,this.mats.billboard),this.addVisualBox(175.6,34,-108,.6,6.5,13,this.mats.billboard)}buildContainerHarborAndCanal(){const t=new L(new U(32,.24,192),this.mats.water);t.position.set(134,.22,-33),t.receiveShadow=!0,this.group.add(t),this.addSolidBox(117,1.2,-33,2.4,2.4,194,this.mats.concreteDark,"Muelle Oeste Canal",!1),this.addSolidBox(151,1.2,-33,2.4,2.4,194,this.mats.concreteDark,"Muelle Este Canal",!1),this.addSolidBox(134,1.2,-130,36.4,2.4,2.4,this.mats.concreteDark,"Dique Norte Canal",!1),this.addSolidBox(134,1.2,64,36.4,2.4,2.4,this.mats.concreteDark,"Dique Sur Canal",!1),this.addVisualBox(117,2.55,-33,2.5,.28,194,this.mats.hazard),this.addSolidBox(58,2.1,-60,3.8,4,12,this.mats.contBlue,"Contenedor Azul"),this.addSolidBox(69,2.1,-60,3.8,4,12,this.mats.contTeal,"Contenedor Verde"),this.addSolidBox(63.5,5.9,-60,15.6,3.6,10,this.mats.contOrange,"Contenedor Puente"),this.addSolidBox(86,2.1,-48,12,4,3.8,this.mats.contOrange,"Contenedor Naranja"),this.addSolidBox(86,6.1,-48,12,4,3.8,this.mats.contYellow,"Contenedor Amarillo"),this.addSolidBox(86,2.1,-30,12,4,3.8,this.mats.contBlue,"Contenedor Azul"),this.addSolidBox(86,6.1,-30,12,4,3.8,this.mats.contCrimson,"Contenedor Rojo"),this.addSolidBox(60,2.1,-12,12,4,3.8,this.mats.contTeal,"Contenedor Verde"),this.addSolidBox(60,2.1,4,12,4,3.8,this.mats.contBlue,"Contenedor Azul"),this.addSolidBox(60,6.1,-4,10,3.8,19,this.mats.contYellow,"Contenedor Techo");for(let w=0;w<5;w++)this.addSolidBox(156,2.5+w*5,-124,5-w*.4,5,5-w*.4,w%2===0?this.mats.crimson:this.mats.white,"Faro del Puerto 28m");this.addSolidBox(156,27.5,-124,3.6,3.2,3.6,this.mats.neonGold,"Linterna Faro"),this.addSolidBox(156,29.8,-124,4.2,1.4,4.2,this.mats.crimson,"Cúpula Faro"),this.lighthouseBeam=new ft,this.lighthouseBeam.position.set(156,27.5,-124);const e=new rt({color:16707722,transparent:!0,opacity:.28,depthWrite:!1}),i=new L(new U(2.4,2.2,34),e);i.position.z=18;const n=i.clone();n.position.z=-18,this.lighthouseBeam.add(i,n),this.group.add(this.lighthouseBeam);for(const[w,S,B]of[[-62,"Grúa Portuaria Norte 36m",0],[26,"Grúa Portuaria Sur 36m",Math.PI]]){this.addSolidBox(102,17.5,w-6,2.2,35,2.2,this.mats.yellow,S),this.addSolidBox(102,17.5,w+6,2.2,35,2.2,this.mats.yellow,S),this.addSolidBox(115,17.5,w-6,2.2,35,2.2,this.mats.yellow,S),this.addSolidBox(115,17.5,w+6,2.2,35,2.2,this.mats.yellow,S),this.addSolidBox(108.5,20,w-6,15,2,2,this.mats.hazard,"Viga Grúa"),this.addSolidBox(108.5,20,w+6,15,2,2,this.mats.hazard,"Viga Grúa"),this.addSolidBox(122,35.8,w,50,2.4,3.6,this.mats.yellow,"Brazo Grúa Portuaria");const D=new ft;D.position.set(130,33,w);const C=new L(new U(3.8,3.2,4.2),this.mats.blue),I=new L(new U(.45,14,.45),this.mats.steelDark);I.position.y=-8.5;const T=new L(new U(4.2,3.6,10),w<0?this.mats.contCrimson:this.mats.contTeal);T.position.y=-16.2,D.add(C,I,T),this.group.add(D),this.craneTrolleys.push({group:D,baseX:128,phase:B})}const s=-18;this.addSolidBox(134,10.5,s,44,1.8,12,this.mats.concrete,"Tablero Puente Canal");for(const w of[118,128,140,150])this.addSolidBox(w,16,s-5.4,1.2,10,1.2,this.mats.steel,"Arco Puente Metálico"),this.addSolidBox(w,16,s+5.4,1.2,10,1.2,this.mats.steel,"Arco Puente Metálico"),this.addSolidBox(w,21.2,s,1.2,1.2,12,this.mats.orange,"Cercha Superior Puente");this.addSolidBox(134,21.2,s-5.4,34,1.2,1.2,this.mats.orange,"Viga Superior Puente"),this.addSolidBox(134,21.2,s+5.4,34,1.2,1.2,this.mats.orange,"Viga Superior Puente");const a=new ft,r=new L(new U(7.2,2.2,20),this.mats.steelDark);r.position.y=1.3;const c=new L(new U(6.8,.4,19.2),this.mats.crimson);c.position.y=2.5;const h=new L(new U(5.2,4,4),this.mats.white);h.position.set(0,4.6,6.8);const l=new L(new U(5.4,1.1,2.4),this.mats.neonCyan);l.position.set(0,5.4,5.6);const u=new L(new U(5.4,2.6,5.8),this.mats.contOrange);u.position.set(0,3.9,-4.8);const f=new L(new U(5.4,2.6,5.8),this.mats.contBlue);f.position.set(0,3.9,1.5);const d=new L(new U(6,.12,8.5),this.mats.waterFoam);d.position.set(0,.42,14),a.add(r,c,h,l,u,f,d),a.position.set(126,0,36),this.group.add(a),this.canalBoats.push({group:a,dir:-1,speed:5,minZ:-114,maxZ:50});const p=new ft,v=new L(new U(3.6,1.4,10),this.mats.white);v.position.y=.9;const g=new L(new U(3.8,.45,9.6),this.mats.orange);g.position.y=1.3;const m=new L(new U(2.6,1.8,3.6),this.mats.glass);m.position.set(0,2.3,-.4);const b=new L(new U(3.2,.12,7),this.mats.waterFoam);b.position.set(0,.42,-8.2),p.add(v,g,m,b),p.position.set(142,0,-90),this.group.add(p),this.canalBoats.push({group:p,dir:1,speed:9.2,minZ:-114,maxZ:50})}buildHighwayViaductAndTraffic(){this.addSolidBox(0,14,98,284,2.2,14.6,this.mats.concrete,"Autopista Elevada"),this.addVisualBox(0,14+1.2,98,280,.18,12,this.mats.road);for(let n=-132;n<=132;n+=10)this.addVisualBox(n,14+1.34,98,4.4,.08,.45,this.mats.stripYellow);this.addSolidBox(0,14+1.85,98-6.9,284,1.4,.7,this.mats.hazard,"Quitamiedos Autopista"),this.addSolidBox(0,14+1.85,98+6.9,284,1.4,.7,this.mats.hazard,"Quitamiedos Autopista");for(const n of[-144,144])this.addSolidBox(n,14*.5,98,8,15,16.4,this.mats.concreteDark,"Estribo Túnel Autopista"),this.addSolidBox(n,14+4.4,98-7.4,8,6.8,2.2,this.mats.concrete,"Portal Túnel Autopista"),this.addSolidBox(n,14+4.4,98+7.4,8,6.8,2.2,this.mats.concrete,"Portal Túnel Autopista"),this.addSolidBox(n,14+8.4,98,8.4,2.2,17.2,this.mats.concreteDark,"Dintel Túnel Autopista"),this.addVisualBox(n+(n<0?-3.4:3.4),14+4.4,98,.8,6.8,13,this.mats.steelDark);for(let n=-120;n<=120;n+=24)this.addSolidBox(n,14*.5,98-4.4,2.8,14,2.8,this.mats.concreteDark,"Pilar Viaducto"),this.addSolidBox(n,14*.5,98+4.4,2.8,14,2.8,this.mats.concreteDark,"Pilar Viaducto"),this.addVisualBox(n,14+4.5,98-6.9,.35,6.2,.35,this.mats.steelDark),this.addVisualBox(n,14+7.5,98-5.7,.5,.35,2.8,this.mats.steelDark),this.addVisualBox(n,14+7.3,98-4.6,.8,.25,.8,this.mats.neonGold),n%72===0&&(this.addSolidBox(n,14+6.4,98-7.1,.9,9.4,.9,this.mats.steel,"Pórtico Señal Autopista"),this.addSolidBox(n,14+6.4,98+7.1,.9,9.4,.9,this.mats.steel,"Pórtico Señal Autopista"),this.addSolidBox(n,25,98,1.4,3,15.8,this.mats.billboard,"Cartel Luminoso Autopista"));const i=[this.mats.crimson,this.mats.blue,this.mats.yellow,this.mats.teal,this.mats.orange,this.mats.white];for(let n=0;n<10;n++){const s=n%2===0?1:-1,a=n%3===0,r=new ft,c=i[n%i.length];if(a){const h=new L(new U(2.6,2.2,2.2),this.mats.orange);h.position.set(s*3.4,1.2,0);const l=new L(new U(6.8,2.8,2.4),this.mats.contBlue);l.position.set(-s*1.4,1.5,0);const u=new L(new U(.25,.45,1.9),this.mats.neonGold);u.position.set(s*4.8,.7,0);const f=new L(new U(.25,.45,2),this.mats.beaconRed);f.position.set(-s*4.9,.7,0),r.add(h,l,u,f)}else{const h=new L(new U(4.4,1.1,2),c);h.position.y=.7;const l=new L(new U(2.2,.85,1.75),this.mats.glass);l.position.set(-s*.2,1.55,0);const u=new L(new U(.25,.35,1.6),this.mats.neonGold);u.position.set(s*2.25,.7,0);const f=new L(new U(.25,.35,1.6),this.mats.beaconRed);f.position.set(-s*2.25,.7,0),r.add(h,l,u,f)}r.position.set(-124+n*26,14+1.35,98+(s===1?3.2:-3.2)),this.group.add(r),this.highwayVehicles.push({group:r,dir:s,speed:a?15+n%3*2:21+n%4*3.5,minX:-138,maxX:138})}for(let n=0;n<8;n++){const s=-42+n*12,a=54+(n%2===0?-4:10);this.addSolidBox(s,6,a,1.1,12,1.1,n%2===0?this.mats.orange:this.mats.white,"Pilón Slalom Drift"),this.addVisualBox(s,12.4,a,1.4,.8,1.4,this.mats.neonCyan)}for(const n of[-26,0,26])this.addSolidBox(n-5.5,5.5,70,1.1,11,1.1,this.mats.steel,"Arco Powerloop"),this.addSolidBox(n+5.5,5.5,70,1.1,11,1.1,this.mats.steel,"Arco Powerloop"),this.addSolidBox(n,11.2,70,12.2,1.2,1.2,this.mats.hazard,"Travesaño Powerloop")}buildRailroadAndFreightTrain(){this.addVisualBox(0,.17,-142,502,.34,5.2,this.mats.concreteDark),this.addVisualBox(0,.42,-142-1.15,502,.16,.28,this.mats.steel),this.addVisualBox(0,.42,-142+1.15,502,.16,.28,this.mats.steel);for(let l=-244;l<=244;l+=4)this.addVisualBox(l,.36,-142,.55,.08,3.6,this.mats.bark);this.addSolidBox(134,3.4,-142-3.2,42,6.2,.9,this.mats.steel,"Puente Ferroviario Norte"),this.addSolidBox(134,3.4,-142+3.2,42,6.2,.9,this.mats.steel,"Puente Ferroviario Norte"),this.addSolidBox(134,6.8,-142,42,.9,7.2,this.mats.orange,"Cercha Puente Ferroviario");for(const l of[-250,250])this.addSolidBox(l,3.8,-142-4.4,8,7.6,2.4,this.mats.concrete,"Portal Túnel Tren"),this.addSolidBox(l,3.8,-142+4.4,8,7.6,2.4,this.mats.concrete,"Portal Túnel Tren"),this.addSolidBox(l,8.4,-142,8.4,2.2,11.4,this.mats.concreteDark,"Dintel Túnel Tren"),this.addVisualBox(l+(l<0?-3.4:3.4),3.8,-142,.8,7.2,6.4,this.mats.steelDark);const e=new ft,i=new L(new U(11.5,3.4,3.2),this.mats.crimson);i.position.set(0,2.2,0);const n=new L(new U(3.8,4.4,3.3),this.mats.steelDark);n.position.set(-3.2,2.9,0);const s=new L(new U(4,1.1,2.5),this.mats.neonGold);s.position.set(-3.2,3.8,0);const a=new L(new U(11.7,.65,3.3),this.mats.hazard);a.position.set(0,1.3,0);const r=new L(new U(1.1,1.8,1.1),this.mats.steelDark);r.position.set(3.4,4.4,0);const c=new L(new U(.4,1,1.2),this.mats.neonGold);c.position.set(5.9,2.6,0),e.add(i,n,s,a,r,c);const h=[this.mats.contBlue,this.mats.contOrange,this.mats.contYellow,this.mats.contTeal,this.mats.contCrimson];for(let l=0;l<5;l++){const u=-12.8-l*11.8,f=new L(new U(10.6,.7,3),this.mats.steelDark);f.position.set(u,.9,0);const d=new L(new U(9.8,3,2.9),h[l]);d.position.set(u,2.7,0),e.add(f,d)}e.position.set(this.trainX,.45,-142),this.freightTrain=e,this.group.add(e)}buildWindFarmAndCanyonRidge(){this.addSolidBox(-184,7,182,84,14,76,this.mats.cliff,"Meseta Cañón"),this.addVisualBox(-184,14.35,182,84,.7,76,this.mats.cliffTop),this.addSolidBox(-190,19.5,192,48,11,44,this.mats.cliff,"Cumbre Cañón"),this.addVisualBox(-190,25.35,192,48,.7,44,this.mats.cliffTop),this.addSolidBox(-156,11,144,9,22,10,this.mats.cliff,"Pilar Arco Roca"),this.addSolidBox(-128,11,144,9,22,10,this.mats.cliff,"Pilar Arco Roca"),this.addSolidBox(-142,22.5,144,38,5.5,10.5,this.mats.cliff,"Arco Natural Cañón"),this.addVisualBox(-142,25.6,144,38,.8,10.6,this.mats.cliffTop);for(let e=0;e<6;e++)this.addSolidBox(-190,29.5+e*9,192,3.6-e*.35,9,3.6-e*.35,e%2===0?this.mats.crimson:this.mats.white,"Torre Radio Cumbre 78m");this.beaconMeshes.push(this.addLiveMeshBox(-190,80,192,2.2,2.2,2.2,this.mats.beaconRed)),[[-160,14,160],[-210,14,158],[-182,0,74],[-216,0,20]].forEach(([e,i,n])=>{this.addSolidBox(e,i+44*.5,n,2.8,44,2.8,this.mats.white,"Torre Aerogenerador"),this.addSolidBox(e,i+44+1.5,n,3.6,3.4,7.2,this.mats.wallLight,"Góndola Aerogenerador");const a=new ft;a.position.set(e,i+44+1.5,n-4),a.add(new L(new U(2.2,2.2,2.4),this.mats.orange));for(let r=0;r<3;r++){const c=new ft;c.rotation.z=r*Math.PI*2/3;const h=new L(new U(1.4,19,.55),this.mats.white);h.position.y=10;const l=new L(new U(1.42,3.2,.58),this.mats.crimson);l.position.y=18.2,c.add(h,l),a.add(c)}this.turbineHubs.push(a),this.group.add(a)})}buildFreestyleStadiumBowl(){this.addVisualBox(118,.14,176,96,.28,76,this.mats.road),this.addVisualBox(118,.3,176,76,.06,56,this.mats.roadLight);for(const[i,n]of[[-44,-34],[44,-34],[-44,34],[44,34]])this.addSolidBox(118+i,15,176+n,2,30,2,this.mats.steel,"Torre Iluminación Estadio"),this.addSolidBox(118+i,30.6,176+n,6.4,2.8,2.2,this.mats.neonGold,"Foco Estadio");this.addSolidBox(94,15,176,3.2,30,3.2,this.mats.blue,"Pilar Mega-Arco"),this.addSolidBox(142,15,176,3.2,30,3.2,this.mats.blue,"Pilar Mega-Arco"),this.addSolidBox(118,30.6,176,52,3,3.4,this.mats.orange,"Mega-Arco Freestyle 30m"),this.addVisualBox(118,28.9,176,44,.8,3.7,this.mats.neonCyan);for(const i of[100,136])this.addSolidBox(i,8,158,1,16,1,this.mats.steel,"Soporte Aro Dive"),this.addSolidBox(i-4.5,16,158,1,9,1,this.mats.neonMint,"Aro Freestyle"),this.addSolidBox(i+4.5,16,158,1,9,1,this.mats.neonMint,"Aro Freestyle"),this.addSolidBox(i,20.5,158,10,1,1,this.mats.neonMint,"Aro Freestyle"),this.addSolidBox(i,11.5,158,10,1,1,this.mats.neonMint,"Aro Freestyle")}buildHydroelectricDamAndPylons(){const e=new L(new U(160,.24,42),this.mats.water);e.position.set(0,.22,-179),e.receiveShadow=!0,this.group.add(e),this.addSolidBox(0,.9,-158,164,1.8,2,this.mats.concreteDark,"Muro Embalse Presa",!1),this.addSolidBox(0,22.5,-206,160,23,14,this.mats.concrete,"Presa Hidroeléctrica 34m"),this.addSolidBox(-62,5.5,-206,36,11,14,this.mats.concreteDark,"Base Presa"),this.addSolidBox(-18,5.5,-206,24,11,14,this.mats.concreteDark,"Pilar Presa"),this.addSolidBox(18,5.5,-206,24,11,14,this.mats.concreteDark,"Pilar Presa"),this.addSolidBox(62,5.5,-206,36,11,14,this.mats.concreteDark,"Base Presa"),this.addVisualBox(0,34.2,-206,160,.4,12,this.mats.road);for(const n of[-54,54])this.addSolidBox(n,39.5,-206,7.2,11,7.2,this.mats.towerWall,"Torre Toma Presa"),this.addVisualBox(n,45.4,-206,7.8,1,7.8,this.mats.orange);for(const n of[-18,18,-56])this.addLiveMeshBox(n,17,-206+7.6,9.2,34,1.2,this.mats.waterfall),this.addVisualBox(n,1.3,-206+9.4,12,2.4,4.6,this.mats.waterFoam);this.addSolidBox(0,9,-168,88,1.2,4.6,this.mats.steel,"Puente Colgante Presa"),this.addSolidBox(-32,15,-168,1.6,30,5.6,this.mats.orange,"Pilar Puente Colgante"),this.addSolidBox(32,15,-168,1.6,30,5.6,this.mats.orange,"Pilar Puente Colgante");const i=[[-92,-168],[-148,-166],[-152,-112],[-152,-70],[-152,-26]];for(const[n,s]of i)this.addSolidBox(n,14,s,2.4,28,2.4,this.mats.steel,"Torre Alta Tensión 28m"),this.addSolidBox(n,23,s,11,1,1.2,this.mats.steel,"Cruceta Alta Tensión"),this.addSolidBox(n,17.5,s,8.6,1,1.2,this.mats.steel,"Cruceta Alta Tensión")}buildEastDimensionalPortal(){this.addVisualBox(212,.08,50,56,.16,44,this.mats.roadLight),this.addVisualBox(186,.14,50,54,.28,16,this.mats.road),this.addVisualBox(186,.31,42.4,50,.08,.45,this.mats.neonCyan),this.addVisualBox(186,.31,57.6,50,.08,.45,this.mats.neonCyan);for(const e of[30,70])this.addSolidBox(228,7.5,e,3.6,15,3.6,this.mats.steelDark,"Torre Baliza Portal"),this.addVisualBox(228,15.8,e,4.2,1.4,4.2,this.mats.neonCyan),this.addSolidBox(228,18.5,e,.6,4.4,.6,this.mats.white,"Antena Baliza Portal"),this.beaconMeshes.push(this.addLiveMeshBox(228,21.1,e,1.3,1.3,1.3,this.mats.neonGold));const t=new Ul({id:"portal_to_apex",targetWorld:"apex_circuit",label:"Circuito Apex Sky-Canyon",position:new x(218,0,50),rotY:Math.PI*.5,signTexture:this.textures.portalSignApex,hazardTexture:this.textures.hazardStripe,primaryColor:11032055,secondaryColor:3718648,beaconHeight:165,withApproachChevrons:!0},this.colliders);this.portalMonuments.push(t),this.portals.push(t.trigger),this.group.add(t.group)}buildRaceCircuit16(){[{pos:new x(0,.28,-24),rotY:0},{pos:new x(0,.28,-72),rotY:0},{pos:new x(0,.28,-114),rotY:0},{pos:new x(38.5,1,-168),rotY:0},{pos:new x(63.5,.2,-78),rotY:0},{pos:new x(86,.2,-39),rotY:-1.57},{pos:new x(134,11.6,-18),rotY:-1.57},{pos:new x(108.5,1.5,26),rotY:0},{pos:new x(118,1.5,136),rotY:0},{pos:new x(118,4,176),rotY:1.57},{pos:new x(48,1,98),rotY:1.57},{pos:new x(-48,1,98),rotY:1.57},{pos:new x(-142,4,144),rotY:.2},{pos:new x(-126,4,36),rotY:0},{pos:new x(-64,.4,-22),rotY:0},{pos:new x(-32,2,-34),rotY:.85}].forEach((e,i)=>{const a=Ma({index:i,gateNumber:i+1,basePosition:e.pos,rotY:e.rotY,width:8.4,height:6.2,variant:"megapark",textures:this.textures});this.group.add(a.group);const r=new x(0,1,0),c=new x(-8.4*.5,6.2*.5,0).applyAxisAngle(r,e.rotY).add(e.pos),h=new x(8.4*.5,6.2*.5,0).applyAxisAngle(r,e.rotY).add(e.pos),l=new x(0,6.2,0).applyAxisAngle(r,e.rotY).add(e.pos);this.colliders.push({min:new x(c.x-.42,e.pos.y,c.z-.42),max:new x(c.x+.42,e.pos.y+6.2,c.z+.42),label:`Poste Gate ${i+1}`}),this.colliders.push({min:new x(h.x-.42,e.pos.y,h.z-.42),max:new x(h.x+.42,e.pos.y+6.2,h.z+.42),label:`Poste Gate ${i+1}`});const u=Math.max(.48,Math.abs(Math.cos(e.rotY))*(8.4*.5)),f=Math.max(.48,Math.abs(Math.sin(e.rotY))*(8.4*.5));this.colliders.push({min:new x(l.x-u,l.y-.42,l.z-f),max:new x(l.x+u,l.y+.42,l.z+f),label:`Arco Gate ${i+1}`}),this.exclusionZones.push({minX:e.pos.x-9,maxX:e.pos.x+9,minZ:e.pos.z-9,maxZ:e.pos.z+9}),this.gates.push(a)}),this.highlightActiveGate(0)}setCircuit(t){if(this.activeCircuitId=t,t==="custom"&&this.customGates.length>=2){this.gates.forEach(i=>i.group.visible=!1),this.customGates.forEach(i=>i.group.visible=!0),this.activeCircuitIndices=this.customGates.map((i,n)=>n),this.highlightActiveGate(0);return}this.customGates.forEach(i=>i.group.visible=!1),t==="grand_tour"?this.activeCircuitIndices=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]:t==="bando_tech"?this.activeCircuitIndices=[0,1,14,15,13,12,11,2]:t==="viaduct_sprint"?this.activeCircuitIndices=[0,10,11,12,8,9,7,15]:this.activeCircuitIndices=[0,1,2,3,4,5,6,7];const e=new Set(this.activeCircuitIndices);this.gates.forEach((i,n)=>{i.group.visible=e.has(n)}),this.highlightActiveGate(0)}addCustomGate(t,e){const i=Math.max(.4,t.y-3.1),n=Ma({index:this.customGates.length,gateNumber:this.customGates.length+1,basePosition:new x(t.x,i,t.z),rotY:e,width:9,height:6.4,variant:"custom",textures:this.textures});return this.group.add(n.group),this.customGates.push(n),this.customGates.length>=2&&this.setCircuit("custom"),this.customGates.length}clearCustomGates(){for(const t of this.customGates)this.group.remove(t.group);this.customGates.length=0,this.activeCircuitId==="custom"&&this.setCircuit("grand_tour")}exportCustomTrackCode(){const t=this.customGates.map(e=>[Math.round(e.position.x),Math.round(e.position.y),Math.round(e.position.z),Math.round(e.group.rotation.y*100)/100]);return btoa(JSON.stringify(t))}getGateSourceList(){return this.activeCircuitId==="custom"&&this.customGates.length>=2?this.customGates:this.gates}getCircuitGateCount(){return this.activeCircuitIndices.length||this.gates.length}getActiveGate(){const t=this.getGateSourceList(),e=this.activeCircuitIndices[this.activeGateIndex]??0;return t[e]??this.gates[0]}getNextGateAfterActive(){const t=this.getGateSourceList(),e=(this.activeGateIndex+1)%this.getCircuitGateCount(),i=this.activeCircuitIndices[e]??0;return t[i]??this.gates[0]}getCircuitGates(){const t=this.getGateSourceList();return this.activeCircuitIndices.map(e=>t[e]).filter(Boolean)}highlightActiveGate(t){const e=this.getGateSourceList(),i=this.getCircuitGateCount();this.activeGateIndex=(t%i+i)%i;const n=this.activeCircuitIndices[this.activeGateIndex]??0,s=this.activeCircuitIndices[(this.activeGateIndex+1)%i]??0;if(Nl(e,n,s,this.activeCircuitId==="custom"?15485081:3718648),this.guideLine&&e[n]&&e[s]){const a=e[n].position,r=e[s].position;this.guideLinePositions[0]=a.x,this.guideLinePositions[1]=a.y,this.guideLinePositions[2]=a.z,this.guideLinePositions[3]=r.x,this.guideLinePositions[4]=r.y,this.guideLinePositions[5]=r.z,this.guideLine.geometry.attributes.position.needsUpdate=!0}}checkGateCrossing(t,e){const i=this.getActiveGate();if(!i)return!1;const n=t.clone().sub(i.position),s=e.clone().sub(i.position),a=n.dot(i.normal),r=s.dot(i.normal);if(a>=0&&r<0||a<=0&&r>0){const c=t.clone().lerp(e,.5),h=Math.hypot(c.x-i.position.x,c.z-i.position.z),l=Math.abs(c.y-i.position.y);if(h<i.width*.56&&l<i.height*.58)return this.highlightActiveGate((this.activeGateIndex+1)%this.getCircuitGateCount()),!0}return!1}checkPortalCrossing(t,e){for(const i of this.portalMonuments)if(i.checkCrossing(t,e))return i.trigger;return null}checkBoostRingPass(t,e){return null}getZoneName(t){return t.x>165&&t.z>20&&t.z<82?"PORTAL APEX":t.z<-154?"PRESA":t.x>162&&t.z<56?"DOWNTOWN":t.x<-112&&t.z>118?"CAÑÓN EÓLICO":t.x<-40&&t.z<=30?"BANDO":t.x>46&&t.z<68?"PUERTO":t.x>55&&t.z>=124?"ESTADIO":t.z>=82&&t.z<=114?"VIADUCTO":"AERÓDROMO"}applyAtmosphere(t,e,i){const n=this.sunCore.material,s=this.mats.skyscraper,a=this.mats.towerWall;t==="day"?(this.isStormActive=!1,this.skyMat.uniforms.uTopColor.value.setHex(2062576),this.skyMat.uniforms.uMidColor.value.setHex(7390463),this.skyMat.uniforms.uHorizonColor.value.setHex(15071231),e.background=new It(7653119),e.fog=new si(14086655,92e-5),i.ambient.color.setHex(16777215),i.ambient.intensity=.58,i.hemi.color.setHex(14874111),i.hemi.groundColor.setHex(6065997),i.hemi.intensity=1.18,i.sun.color.setHex(16774880),i.sun.intensity=2.35,i.sun.position.set(85,130,75),i.fill.color.setHex(9491967),i.fill.intensity=.72,this.sunCore.position.set(280,340,220),n.color.setHex(16774840),this.starField.visible=!1,s.emissive.setHex(0),s.emissiveIntensity=0,a.emissive.setHex(0),a.emissiveIntensity=0):t==="sunset"?(this.isStormActive=!1,this.skyMat.uniforms.uTopColor.value.setHex(2956110),this.skyMat.uniforms.uMidColor.value.setHex(13126449),this.skyMat.uniforms.uHorizonColor.value.setHex(16758861),e.background=new It(14248771),e.fog=new si(15240026,.00145),i.ambient.color.setHex(16765619),i.ambient.intensity=.52,i.hemi.color.setHex(16751202),i.hemi.groundColor.setHex(3812684),i.hemi.intensity=1.05,i.sun.color.setHex(16749108),i.sun.intensity=2.65,i.sun.position.set(-140,46,-110),i.fill.color.setHex(10320895),i.fill.intensity=.85,this.sunCore.position.set(-340,95,-240),n.color.setHex(16742195),this.starField.visible=!1,s.emissive.setHex(3718648),s.emissiveIntensity=.25,a.emissive.setHex(4533014),a.emissiveIntensity=.2):t==="night"?(this.isStormActive=!1,this.skyMat.uniforms.uTopColor.value.setHex(329748),this.skyMat.uniforms.uMidColor.value.setHex(990008),this.skyMat.uniforms.uHorizonColor.value.setHex(2041428),e.background=new It(527904),e.fog=new si(1055030,.00165),i.ambient.color.setHex(7243191),i.ambient.intensity=.42,i.hemi.color.setHex(5208260),i.hemi.groundColor.setHex(1449006),i.hemi.intensity=.75,i.sun.color.setHex(8959231),i.sun.intensity=1.05,i.sun.position.set(-80,120,90),i.fill.color.setHex(16731533),i.fill.intensity=.65,this.sunCore.position.set(-260,300,220),n.color.setHex(14412542),this.starField.visible=!0,s.emissive.setHex(3718648),s.emissiveIntensity=.55,a.emissive.setHex(1981023),a.emissiveIntensity=.35):t==="storm"?(this.isStormActive=!0,this.skyMat.uniforms.uTopColor.value.setHex(725280),this.skyMat.uniforms.uMidColor.value.setHex(1976635),this.skyMat.uniforms.uHorizonColor.value.setHex(3359061),e.background=new It(1976635),e.fog=new si(2635080,.0042),i.ambient.color.setHex(9741240),i.ambient.intensity=.45,i.hemi.color.setHex(6583435),i.hemi.groundColor.setHex(1976635),i.hemi.intensity=.72,i.sun.color.setHex(13358561),i.sun.intensity=.95,i.sun.position.set(50,120,60),i.fill.color.setHex(3718648),i.fill.intensity=.55,this.sunCore.position.set(220,260,180),n.color.setHex(4674921),this.starField.visible=!1,s.emissive.setHex(3718648),s.emissiveIntensity=.45,a.emissive.setHex(1981023),a.emissiveIntensity=.25):(this.isStormActive=!1,this.skyMat.uniforms.uTopColor.value.setHex(6583435),this.skyMat.uniforms.uMidColor.value.setHex(9741240),this.skyMat.uniforms.uHorizonColor.value.setHex(13358561),e.background=new It(9741240),e.fog=new si(12109526,.0068),i.ambient.color.setHex(14870768),i.ambient.intensity=.72,i.hemi.color.setHex(14410991),i.hemi.groundColor.setHex(5398891),i.hemi.intensity=.95,i.sun.color.setHex(15857145),i.sun.intensity=1.25,i.sun.position.set(60,90,60),i.fill.color.setHex(9741240),i.fill.intensity=.5,this.sunCore.position.set(220,260,180),n.color.setHex(14870768),this.starField.visible=!1,s.emissive.setHex(0),s.emissiveIntensity=0,a.emissive.setHex(0),a.emissiveIntensity=0)}isAreaClearForTree(t,e){if(Math.abs(t)>242||Math.abs(e)>242)return!1;for(const n of this.exclusionZones)if(t+4.2>n.minX&&t-4.2<n.maxX&&e+4.2>n.minZ&&e-4.2<n.maxZ)return!1;for(const n of this.colliders)if(n.min.y<10&&t+4.2>n.min.x&&t-4.2<n.max.x&&e+4.2>n.min.z&&e-4.2<n.max.z)return!1;return!0}buildCollidableForest(){[[-26,-34],[-34,14],[34,-8],[38,-46],[32,-88],[-32,-104],[-116,-172],[-148,-196],[-178,-176],[-212,-192],[-226,-168],[118,-174],[148,-192],[182,-176],[216,-186],[228,-214],[-132,-222],[134,-222],[188,-220],[-192,-222],[182,8],[208,18],[232,6],[186,42],[214,52],[234,38],[184,78],[214,88],[234,76],[198,124],[226,134],[202,168],[228,182],[204,214],[230,224],[176,232],[38,134],[14,152],[-16,142],[-44,158],[-74,144],[-96,168],[-68,198],[-32,212],[6,202],[40,220],[82,232],[138,234],[-12,178],[24,182],[-56,178],[-86,220],[-44,232],[-172,-108],[-198,-88],[-226,-106],[-232,-68],[-178,-44],[-208,-28],[-232,-16],[-172,18],[-196,44],[-232,54],[-168,54],[-108,56],[-84,56],[-64,66],[-216,98],[-234,114],[64,54],[84,56],[100,62],[72,72],[96,74],[-76,72],[-96,72],[-116,70]].forEach(([e,i],n)=>{if(!this.isAreaClearForTree(e,i))return;const s=n%2===0,a=s?4.8+n%3*1.4:4.2+n%3*1.2,r=s?this.mats.pineLeaf:this.mats.foliage;this.addSolidBox(e,a*.5,i,1.1,a,1.1,this.mats.bark,"Tronco de Árbol",!1),this.addSolidBox(e,a+1.4,i,s?4.8:5.2,3.2,s?4.8:5.2,r,"Copa de Árbol",!1),this.addSolidBox(e,a+4.1,i,s?3.2:3.6,2.6,s?3.2:3.6,r,"Copa de Árbol",!1),this.addVisualBox(e,a+6.2,i,s?1.6:2,2,s?1.6:2,r)})}buildSoaringBirdFlocks(){const t=new rt({color:16317180}),e=new rt({color:1976635}),i=[new x(-76,52,-52),new x(6,42,-172)];for(let n=0;n<2;n++)for(let s=0;s<7;s++){const a=new ft,r=new L(new U(.45,.3,1.25),t),c=new L(new U(1.5,.14,.55),s%2===0?t:e);c.position.x=-.8;const h=c.clone();h.position.x=.8,a.add(r,c,h),this.group.add(a),this.birds.push({group:a,wingL:c,wingR:h,center:i[n].clone().add(new x(0,s%3*4.5,0)),radius:28+s%4*9,angle:s/7*Math.PI*2,angularSpeed:(n===0?.34:-.38)+s%3*.04,flapPhase:s*1.1,bobAmp:1.4+s%3*.6})}}buildWindSock(){const t=new L(new U(.24,5.6,.24),this.mats.white);t.position.set(-8.5,2.8,-6.5),this.group.add(t),this.colliders.push({min:new x(-8.65,0,-6.65),max:new x(-8.35,5.6,-6.35),label:"Poste Manga Viento"}),this.windSockPivot.position.set(-8.5,5.45,-6.5);for(let e=0;e<4;e++){const i=.46-e*.06,n=new L(new U(i,i,.48),e%2===0?this.mats.orange:this.mats.white);n.position.set(0,0,.36+e*.46),this.windSegments.push(n),this.windSockPivot.add(n)}this.group.add(this.windSockPivot)}buildParticlePools(){const t=new U(1.6,1.6,1.6),e=new rt({color:14870768,transparent:!0,opacity:.72}),i=new x(-124,68.5,-64);for(let f=0;f<16;f++){const d=f>=10,p=new L(t,e);this.group.add(p),this.smokePuffs.push({mesh:p,origin:d?this.trainSteamOrigin:i,vel:new x(1.6,d?4.2:5.4,.6),life:f%6*.75,maxLife:d?2.2:4.4,baseScale:d?.65:1.6})}const n=new U(1.8,1.8,1.8),s=new rt({color:14743551,transparent:!0,opacity:.62}),a=[-18,18,-56];for(let f=0;f<12;f++){const d=new L(n,s);this.group.add(d),this.sprayPuffs.push({mesh:d,origin:new x(a[f%3]+(f%4-1.5)*1.6,1.8,-196),vel:new x((Math.random()-.5)*1.6,3.2+f%3*.7,2),life:f%4*.55,maxLife:2.2,baseScale:1.1})}const r=new U(.18,.18,.18);for(let f=0;f<36;f++){const d=new rt({color:f%2===0?16116950:7780456,transparent:!0,opacity:.8}),p=new L(r,d);p.visible=!1,this.group.add(p),this.dustParticles.push({mesh:p,vel:new x,life:0})}const c=new U(.06,.06,1.55);for(let f=0;f<28;f++){const d=new rt({color:16777215,transparent:!0,opacity:.58}),p=new L(c,d);p.visible=!1,this.group.add(p),this.speedStreaks.push({mesh:p,life:0})}const h=new U(.24,.24,.24);for(let f=0;f<40;f++){const d=new rt({color:f%3===0?16777215:f%2===0?8246268:2279397,transparent:!0,opacity:.88}),p=new L(h,d);p.visible=!1,this.group.add(p),this.splashParticles.push({mesh:p,vel:new x,life:0})}const l=new U(.05,1.35,.05),u=new rt({color:12248829,transparent:!0,opacity:.48});for(let f=0;f<64;f++){const d=new L(l,u);d.visible=!1,d.rotation.z=.14,this.group.add(d),this.rainDrops.push(d)}}consumeThunderEvent(){return this.thunderReady?(this.thunderReady=!1,!0):!1}getLightningIntensity(){return this.lightningFlashLife}updateDynamicSunShadow(t,e){const n=Math.round(e.x/4)*4,s=Math.round(e.z/4)*4;t.target.position.set(n,0,s),t.target.updateMatrixWorld(),t.position.set(n+85,130,s+75)}buildFlightTrailAndGuideRibbon(){const t=new we;t.setAttribute("position",new Fe(this.guideLinePositions,3)),this.guideLine=new ts(t,new ln({color:3724185,transparent:!0,opacity:.42})),this.group.add(this.guideLine);const e=new we;e.setAttribute("position",new Fe(this.trailPositions,3)),e.setDrawRange(0,0),this.trailMat=new ln({color:3718648,transparent:!0,opacity:.72}),this.trailLine=new ts(e,this.trailMat),this.trailLine.frustumCulled=!1,this.group.add(this.trailLine)}clearFlightTrail(){this.trailCount=0,this.trailLine.geometry.setDrawRange(0,0)}emitWaterSplash(t,e=1){const i=Math.round(8+e*12);for(let n=0;n<i;n++){const s=this.splashParticles[this.splashCursor];this.splashCursor=(this.splashCursor+1)%this.splashParticles.length,s.mesh.visible=!0,s.mesh.position.set(t.x+(Math.random()-.5)*.7,.36,t.z+(Math.random()-.5)*.7);const a=Math.random()*Math.PI*2,r=(1.6+Math.random()*3.8)*e;s.vel.set(Math.cos(a)*r,(2.2+Math.random()*4.2)*e,Math.sin(a)*r),s.life=.42+Math.random()*.35}}initDynamicColliderPool(){const t=1+this.highwayVehicles.length+this.canalBoats.length+this.craneTrolleys.length+1+this.turbineHubs.length;for(let e=0;e<t;e++)this.dynamicColliders.push({min:new x,max:new x,velocity:new x,label:"Actor Dinámico"})}getDynamicColliders(){return this.dynamicColliders}getTrainPosition(){return this.freightTrain?this.freightTrain.position:new x(this.trainX,2.5,-142)}getBlimpPosition(){return this.blimpGroup?this.blimpGroup.position:new x(0,82,-20)}updateFlightTrail(t,e,i,n,s){if(this.trailMat.color.setHex(e),this.trailMat.opacity=n?.95:.55,!!i&&(this.trailSampleAccum+=s,!(this.trailSampleAccum<.025))){if(this.trailSampleAccum=0,this.trailCount<this.trailMaxPts){const a=this.trailCount*3;this.trailPositions[a]=t.x,this.trailPositions[a+1]=t.y,this.trailPositions[a+2]=t.z,this.trailCount++}else{this.trailPositions.copyWithin(0,3);const a=(this.trailMaxPts-1)*3;this.trailPositions[a]=t.x,this.trailPositions[a+1]=t.y,this.trailPositions[a+2]=t.z}this.trailLine.geometry.setDrawRange(0,this.trailCount),this.trailLine.geometry.attributes.position.needsUpdate=!0}}updateWorld(t,e,i,n,s,a){this.textures.waterCanal.offset.y=a*.14%1,this.textures.waterfallPixel.offset.y=a*1.35%1;for(const d of this.portalMonuments)d.update(s,a);const r=this.activeCircuitIndices[this.activeGateIndex]??0;Ol(this.getGateSourceList(),r,a);for(let d=0;d<this.clouds.length;d++)this.clouds[d].position.x+=(1.1+d%3*.45)*s,this.clouds[d].position.x>440&&(this.clouds[d].position.x=-440);if(this.blimpGroup){const d=a*.085,p=Math.cos(d)*145,v=Math.sin(d*2)*85-20,g=Math.cos(d+.02)*145,m=Math.sin((d+.02)*2)*85-20;this.blimpGroup.position.set(p,82+Math.sin(a*.7)*2.2,v),this.blimpGroup.rotation.y=Math.atan2(p-g,v-m);for(const b of this.blimpProps)b.rotation.z+=22*s}for(const d of this.highwayVehicles)d.group.position.x+=d.dir*d.speed*s,d.dir===1&&d.group.position.x>d.maxX&&(d.group.position.x=d.minX),d.dir===-1&&d.group.position.x<d.minX&&(d.group.position.x=d.maxX);this.freightTrain&&(this.trainX+=16.5*s,this.trainX>256&&(this.trainX=-244),this.freightTrain.position.x=this.trainX,this.trainSteamOrigin.set(this.trainX+3.4,5.4,-142));for(const d of this.canalBoats)d.group.position.z+=d.dir*d.speed*s,d.group.position.y=Math.sin(a*2.4+d.speed)*.12,d.dir===1&&d.group.position.z>d.maxZ&&(d.group.position.z=d.minZ),d.dir===-1&&d.group.position.z<d.minZ&&(d.group.position.z=d.maxZ);for(const d of this.craneTrolleys)d.group.position.x=d.baseX+Math.sin(a*.35+d.phase)*14;for(const d of this.birds){d.angle+=d.angularSpeed*s;const p=d.center.x+Math.cos(d.angle)*d.radius,v=d.center.z+Math.sin(d.angle)*d.radius,g=d.center.y+Math.sin(a*1.4+d.flapPhase)*d.bobAmp,m=d.center.x+Math.cos(d.angle+Math.sign(d.angularSpeed)*.05)*d.radius,b=d.center.z+Math.sin(d.angle+Math.sign(d.angularSpeed)*.05)*d.radius;d.group.position.set(p,g,v),d.group.rotation.y=Math.atan2(m-p,b-v);const w=Math.sin(a*8.5+d.flapPhase)*.55;d.wingL.rotation.z=w,d.wingR.rotation.z=-w}for(let d=0;d<this.turbineHubs.length;d++)this.turbineHubs[d].rotation.z-=(.9+d%2*.25)*s;this.radarDish&&(this.radarDish.rotation.y+=1.8*s),this.lighthouseBeam&&(this.lighthouseBeam.rotation.y+=1.15*s);const c=Math.floor(a*2.2)%2===0;for(const d of this.beaconMeshes)d.visible=c;for(const d of this.smokePuffs){d.life+=s,d.life>=d.maxLife&&(d.life=0);const p=d.life/d.maxLife;d.mesh.position.set(d.origin.x+d.vel.x*d.life+Math.sin(a*2+d.life)*.8,d.origin.y+d.vel.y*d.life,d.origin.z+d.vel.z*d.life),d.mesh.scale.setScalar(d.baseScale*(.7+p*2.3))}for(const d of this.sprayPuffs){d.life+=s,d.life>=d.maxLife&&(d.life=0);const p=d.life/d.maxLife;d.mesh.position.set(d.origin.x+d.vel.x*d.life,d.origin.y+d.vel.y*d.life,d.origin.z+d.vel.z*d.life),d.mesh.scale.setScalar(d.baseScale*(.6+p*1.8))}const h=n.length();h>.05&&(this.windSockPivot.rotation.y=Math.atan2(n.x,n.z));const l=Q.clamp(1-h/12,.05,.85);for(let d=0;d<this.windSegments.length;d++)this.windSegments[d].position.y=-d*.24*l+Math.sin(a*(5+h)+d)*.05;if(t.y<3&&i>2.5){const d=i>18?2:1;for(let p=0;p<d;p++){const v=this.dustParticles[this.dustCursor];this.dustCursor=(this.dustCursor+1)%this.dustParticles.length;const g=Math.random()*Math.PI*2,m=.28+Math.random()*.65;v.mesh.visible=!0,v.mesh.position.set(t.x+Math.cos(g)*m,.34,t.z+Math.sin(g)*m);const b=1.6+i*.12;v.vel.set(Math.cos(g)*b,.55+Math.random()*1.1,Math.sin(g)*b),v.life=.35+Math.random()*.25}}for(const d of this.dustParticles)d.life>0&&(d.life-=s,d.vel.y-=3.2*s,d.mesh.position.addScaledVector(d.vel,s),d.mesh.position.y<.28&&(d.mesh.position.y=.28),d.life<=0&&(d.mesh.visible=!1));const u=e.length();if(u>13){this._velDir.copy(e).divideScalar(u);const d=this.speedStreaks[this.streakCursor];this.streakCursor=(this.streakCursor+1)%this.speedStreaks.length,d.mesh.visible=!0,d.mesh.position.copy(t).addScaledVector(this._velDir,7+Math.random()*7),d.mesh.position.x+=(Math.random()-.5)*6.5,d.mesh.position.y+=(Math.random()-.5)*4.2,d.mesh.position.z+=(Math.random()-.5)*6.5,this._streakTarget.copy(d.mesh.position).add(this._velDir),d.mesh.lookAt(this._streakTarget),d.life=.2}for(const d of this.speedStreaks)d.life>0&&(d.life-=s,d.life<=0&&(d.mesh.visible=!1));for(const d of this.splashParticles)d.life>0&&(d.life-=s,d.vel.y-=9.5*s,d.mesh.position.addScaledVector(d.vel,s),d.mesh.position.y<.25&&(d.mesh.position.y=.25),d.life<=0&&(d.mesh.visible=!1));if(this.isStormActive){for(let d=0;d<this.rainDrops.length;d++){const p=this.rainDrops[d];p.visible=!0,p.position.y-=34*s,p.position.x+=4.5*s,(p.position.y<Math.max(0,t.y-14)||p.position.distanceToSquared(t)>42*42)&&p.position.set(t.x+(Math.random()-.5)*44,t.y+8+Math.random()*24,t.z+(Math.random()-.5)*44)}this.lightningTimer-=s,this.lightningTimer<=0&&(this.lightningFlashLife=1,this.lightningTimer=4.5+Math.random()*6.5,this.pendingThunderDelay=.45+Math.random()*.7),this.lightningFlashLife>0&&(this.lightningFlashLife=Math.max(0,this.lightningFlashLife-s*4.8)),this.pendingThunderDelay>0&&(this.pendingThunderDelay-=s,this.pendingThunderDelay<=0&&(this.pendingThunderDelay=-1,this.thunderReady=!0))}else{if(this.rainDrops.length>0&&this.rainDrops[0].visible)for(const d of this.rainDrops)d.visible=!1;this.lightningFlashLife=0}let f=0;if(this.freightTrain&&f<this.dynamicColliders.length){const d=this.dynamicColliders[f++],p=this.freightTrain.position.x;d.min.set(p-66,.45,-143.8),d.max.set(p+6.2,4.65,-140.2),d.velocity.set(16.5,0,0),d.label="Tren de Mercancías",d.rideable=!0,d.actorType="train"}for(const d of this.highwayVehicles){if(f>=this.dynamicColliders.length)break;const p=this.dynamicColliders[f++],v=d.group.position;p.min.set(v.x-3.6,v.y,v.z-1.3),p.max.set(v.x+3.6,v.y+2.8,v.z+1.3),p.velocity.set(d.dir*d.speed,0,0),p.label="Tráfico Autopista",p.rideable=!0,p.actorType="car"}for(let d=0;d<this.canalBoats.length&&!(f>=this.dynamicColliders.length);d++){const p=this.canalBoats[d],v=this.dynamicColliders[f++],g=p.group.position,m=d===0;v.min.set(g.x-(m?3.6:1.9),.3,g.z-(m?10:5)),v.max.set(g.x+(m?3.6:1.9),m?5.2:3.2,g.z+(m?10:5)),v.velocity.set(0,0,p.dir*p.speed),v.label=m?"Barcaza Canal":"Patrullera Canal",v.rideable=m,v.actorType="boat"}for(const d of this.craneTrolleys){if(f>=this.dynamicColliders.length)break;const p=this.dynamicColliders[f++],v=d.group.position;p.min.set(v.x-2.3,v.y-18,v.z-5.2),p.max.set(v.x+2.3,v.y-14.2,v.z+5.2),p.velocity.set(Math.cos(a*.35+d.phase)*14*.35,0,0),p.label="Contenedor Grúa",p.rideable=!0,p.actorType="crane"}if(this.blimpGroup&&f<this.dynamicColliders.length){const d=this.dynamicColliders[f++],p=this.blimpGroup.position;d.min.set(p.x-8,p.y-6,p.z-14),d.max.set(p.x+8,p.y+6,p.z+14),d.velocity.set(0,0,0),d.label="Dirigible VXL-FPV",d.rideable=!0,d.actorType="blimp"}for(const d of this.turbineHubs){if(f>=this.dynamicColliders.length)break;const p=this.dynamicColliders[f++],v=d.position,g=d.rotation.z,m=v.x+Math.cos(g)*11,b=v.y+Math.sin(g)*11;p.min.set(m-3.2,b-3.2,v.z-1.2),p.max.set(m+3.2,b+3.2,v.z+1.2),p.velocity.set(-Math.sin(g)*10,Math.cos(g)*10,0),p.label="Aspa Aerogenerador",p.rideable=!1,p.actorType="turbine"}}}class v0{constructor(t){y(this,"worldId","apex_circuit");y(this,"worldName","Circuito Apex Sky-Canyon");y(this,"defaultCircuitId","apex_grand_circuit");y(this,"bounds",{minX:-690,maxX:690,minZ:-690,maxZ:690,maxY:420});y(this,"spawnPresets",[{id:"apex_start",name:"Parrilla Sky-Grid",position:new x(0,62.4,372),headingYawRad:0,airbornePlane:!0},{id:"apex_islands",name:"Islas Planeo (145m)",position:new x(345,134,-475),headingYawRad:Math.PI*.44,airbornePlane:!0},{id:"apex_pendulum",name:"Abismo Péndulos",position:new x(-155,102,-455),headingYawRad:Math.PI*.72,airbornePlane:!0},{id:"apex_gorge",name:"Garganta Río Esmeralda",position:new x(-458,22,-165),headingYawRad:Math.PI,airbornePlane:!0},{id:"apex_coliseum",name:"Coliseo Neón",position:new x(-375,42,290),headingYawRad:-Math.PI*.72,airbornePlane:!0}]);y(this,"group",new ft);y(this,"gates",[]);y(this,"colliders",[]);y(this,"spatialGrid");y(this,"waterZones",[{minX:-494,maxX:-424,minZ:-210,maxZ:235,surfaceY:.42,label:"Río Garganta Esmeralda"},{minX:-120,maxX:90,minZ:-210,maxZ:-60,surfaceY:.42,label:"Lago Ciudadela Central"}]);y(this,"thermalZones",[]);y(this,"boostRings",[]);y(this,"portals",[]);y(this,"activeGateIndex",0);y(this,"staticBatches",new Map);y(this,"mats",{});y(this,"skyMat");y(this,"sunCore");y(this,"starField");y(this,"guideLine");y(this,"guideLinePositions",new Float32Array(9));y(this,"trailMaxPts",84);y(this,"trailPositions",new Float32Array(84*3));y(this,"trailLine");y(this,"trailMat");y(this,"trailCount",0);y(this,"trailSampleAccum",0);y(this,"portalMonuments",[]);y(this,"slidingPistons",[]);y(this,"rotorRings",[]);y(this,"pendulums",[]);y(this,"crushers",[]);y(this,"thermalVisuals",[]);y(this,"boostRingVisuals",[]);y(this,"dynamicColliders",[]);y(this,"clouds",[]);y(this,"blimps",[]);y(this,"eagles",[]);y(this,"beaconMeshes",[]);y(this,"splashParticles",[]);y(this,"splashCursor",0);y(this,"speedStreaks",[]);y(this,"streakCursor",0);y(this,"rainDrops",[]);y(this,"isStormActive",!1);y(this,"lightningTimer",5);y(this,"lightningFlashLife",0);y(this,"pendingThunderDelay",-1);y(this,"thunderReady",!1);y(this,"_velDir",new x);y(this,"_streakTarget",new x);y(this,"gateWaypoints",[new x(0,64,310),new x(0,56,210),new x(0,44,110),new x(70,36,15),new x(165,30,-55),new x(250,26,-150),new x(310,32,-250),new x(375,42,-340),new x(430,84,-430),new x(310,128,-485),new x(185,146,-515),new x(45,134,-505),new x(-85,108,-480),new x(-210,92,-420),new x(-330,74,-330),new x(-435,52,-220),new x(-460,22,-110),new x(-465,10,10),new x(-445,14,135),new x(-410,30,245),new x(-320,40,345),new x(-215,58,415),new x(-110,74,425),new x(-20,68,395)]);this.textures=t,this.initMaterials(),this.buildGrandSkyCloudsAndBlimps(),this.buildVastTerrainAndMountainRing(),this.buildCentralWaterfallCitadel(),this.buildSector1StartCitadelAndReturnPortal(),this.buildSector2SandstoneSlalomAndPistons(),this.buildSector3WindTunnelAndRotors(),this.buildSector4FloatingSkyIslandsAndThermals(),this.buildSector5PendulumAbyssAndCranes(),this.buildSector6EmeraldGorgeRiverAndDam(),this.buildSector7CyberColiseumAndCrushers(),this.buildSector8FinalSkyBridgeChicane(),this.build24RaceGates(),this.buildBoostRings(),this.buildThermalColumnVisuals(),this.buildValleyForestAndDetails(),this.flushBatchedGeometry(),this.spatialGrid=new Fl(this.colliders,26),this.buildSoaringEagles(),this.buildParticlePools(),this.buildTrailAndGuideLine(),this.initDynamicColliderPool(),this.highlightActiveGate(0)}initMaterials(){const t=this.textures.groundField.clone();t.needsUpdate=!0,t.repeat.set(160,160),this.mats={turf:new X({map:t,color:8237931,roughness:.92,polygonOffset:!0,polygonOffsetFactor:4,polygonOffsetUnits:4}),sandstone:new X({map:this.textures.sandstoneCliff,roughness:.88}),sandstoneDark:new X({map:this.textures.sandstoneCliff,color:10049598,roughness:.92}),cliff:new X({map:this.textures.cliffRock,roughness:.9}),cliffTop:new X({map:this.textures.foliage,color:9030778,roughness:.86}),temple:new X({map:this.textures.templeStone,roughness:.78}),cyberDeck:new X({map:this.textures.cyberTrack,roughness:.52,metalness:.2}),road:new X({map:this.textures.asphaltRoad,roughness:.84}),concrete:new X({map:this.textures.concreteBando,roughness:.8}),concreteDark:new X({map:this.textures.concreteBando,color:7306900,roughness:.85}),steel:new X({map:this.textures.steelTruss,roughness:.5}),steelDark:new X({color:1976120,roughness:.52,metalness:.3}),roofMetal:new X({map:this.textures.roofMetal,roughness:.54}),hazard:new X({map:this.textures.hazardStripe,roughness:.5}),checker:new rt({map:this.textures.raceChecker}),sponsor:new rt({map:this.textures.sponsorBanner}),billboard:new rt({map:this.textures.neonBillboard}),skyscraper:new X({map:this.textures.skyscraperGlass,roughness:.32,metalness:.35}),towerWall:new X({map:this.textures.towerWall,roughness:.7}),water:new X({map:this.textures.waterCanal,roughness:.2,metalness:.18}),waterfall:new rt({map:this.textures.waterfallPixel}),waterFoam:new rt({color:14677759}),bark:new X({map:this.textures.bark,roughness:.88}),foliage:new X({map:this.textures.foliage,roughness:.8}),pineLeaf:new X({map:this.textures.pineFoliage,roughness:.82}),orange:new X({color:16734751,roughness:.46}),crimson:new X({color:14753096,roughness:.48}),blue:new X({color:2450411,roughness:.5}),teal:new X({color:889992,roughness:.5}),yellow:new X({color:16436245,roughness:.48}),white:new X({color:15857145,roughness:.5}),glass:new X({color:3718648,roughness:.2,metalness:.45}),neonCyan:new rt({color:3718648}),neonMint:new rt({color:3724185}),neonGold:new rt({color:16766287}),neonMagenta:new rt({color:14239471}),neonOrange:new rt({color:16739115}),beaconRed:new rt({color:16726876}),mtnLight:new X({color:6583435,roughness:.95}),mtnWarm:new X({color:10115909,roughness:.95}),snowCap:new X({color:16054524,roughness:.85})}}queueBox(t,e,i,n,s,a,r,c){const h=new U(n,s,a);h.translate(t,e,i);const l=`${r.uuid}_${c?1:0}`;let u=this.staticBatches.get(l);u||(u={mat:r,castShadow:c,geos:[]},this.staticBatches.set(l,u)),u.geos.push(h)}addSolidBox(t,e,i,n,s,a,r,c="Estructura Apex",h=!0){this.queueBox(t,e,i,n,s,a,r,h),this.colliders.push({min:new x(t-n*.5,e-s*.5,i-a*.5),max:new x(t+n*.5,e+s*.5,i+a*.5),label:c})}addVisualBox(t,e,i,n,s,a,r,c=!1){this.queueBox(t,e,i,n,s,a,r,c)}addLiveMeshBox(t,e,i,n,s,a,r){const c=new L(new U(n,s,a),r);return c.position.set(t,e,i),this.group.add(c),c}flushBatchedGeometry(){for(const t of this.staticBatches.values()){if(t.geos.length===0)continue;const e=Bl(t.geos,!1);for(const n of t.geos)n.dispose();if(!e)continue;const i=new L(e,t.mat);i.castShadow=t.castShadow,i.receiveShadow=!0,this.group.add(i)}this.staticBatches.clear()}buildGrandSkyCloudsAndBlimps(){const t=new Ks(1950,20,14);this.skyMat=new oi({side:ke,depthWrite:!1,uniforms:{uTopColor:{value:new It(1336534)},uMidColor:{value:new It(6208759)},uHorizonColor:{value:new It(15661311)}},vertexShader:`
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform vec3 uTopColor;
        uniform vec3 uMidColor;
        uniform vec3 uHorizonColor;
        varying vec3 vWorldPos;
        void main() {
          float h = clamp(normalize(vWorldPos).y, 0.0, 1.0);
          float band = floor(h * 20.0) / 20.0;
          vec3 col = mix(uHorizonColor, uMidColor, smoothstep(0.0, 0.34, band));
          col = mix(col, uTopColor, smoothstep(0.3, 0.88, band));
          gl_FragColor = vec4(col, 1.0);
        }
      `}),this.group.add(new L(t,this.skyMat));const e=520,i=new Float32Array(e*3);for(let r=0;r<e;r++){const c=Math.random()*Math.PI*2,h=Math.acos(.14+Math.random()*.86),l=1800;i[r*3]=l*Math.sin(h)*Math.cos(c),i[r*3+1]=l*Math.cos(h),i[r*3+2]=l*Math.sin(h)*Math.sin(c)}const n=new we;n.setAttribute("position",new Fe(i,3)),this.starField=new Rl(n,new Da({color:14742270,size:9,sizeAttenuation:!0})),this.starField.visible=!1,this.group.add(this.starField),this.sunCore=new L(new U(72,72,72),new rt({color:16774840})),this.sunCore.position.set(620,740,480),this.group.add(this.sunCore);const s=new rt({color:16317439}),a=new rt({color:13690623});for(let r=0;r<56;r++){const c=new ft,h=36+r%6*14,l=22+r%5*9,u=new L(new U(h,6,l),s);u.position.y=3.2;const f=new L(new U(h+12,3.8,l+8),a);c.add(u,f);const d=r/56*Math.PI*2,p=140+r%7*125;c.position.set(Math.cos(d)*p,218+r%5*18,Math.sin(d)*p),this.clouds.push(c),this.group.add(c)}for(let r=0;r<2;r++){const c=new ft,h=new L(new U(14,12,42),r===0?this.mats.white:this.mats.steelDark),l=new L(new U(10,9,6),r===0?this.mats.orange:this.mats.neonCyan);l.position.z=-23;const u=new L(new U(9,8,7),this.mats.crimson);u.position.z=23;const f=new L(new U(.5,5.4,28),this.mats.sponsor);f.position.x=-7.2;const d=f.clone();d.position.x=7.2;const p=new L(new U(1,17,8),this.mats.orange);p.position.z=21;const v=new L(new U(18,1,8),this.mats.orange);v.position.z=21,c.add(h,l,u,f,d,p,v),this.group.add(c),this.blimps.push({group:c,radius:r===0?310:480,height:r===0?188:208,speed:r===0?.055:-.042,phase:r*Math.PI})}}buildVastTerrainAndMountainRing(){const t=new L(new Qe(2400,2400),this.mats.turf);t.rotation.x=-Math.PI*.5,t.receiveShadow=!0,this.group.add(t),this.addVisualBox(190,.08,-80,320,.16,360,this.mats.sandstoneDark),this.addVisualBox(-260,.08,370,290,.16,210,this.mats.concreteDark);const e=698;this.addSolidBox(0,6,-e,e*2,12,8,this.mats.sandstoneDark,"Borde Cañón Norte",!1),this.addSolidBox(0,6,e,e*2,12,8,this.mats.sandstoneDark,"Borde Cañón Sur",!1),this.addSolidBox(-e,6,0,8,12,e*2,this.mats.sandstoneDark,"Borde Cañón Oeste",!1),this.addSolidBox(e,6,0,8,12,e*2,this.mats.sandstoneDark,"Borde Cañón Este",!1);for(let i=0;i<64;i++){const n=i/64*Math.PI*2,s=790+i%4*48,a=115+i*29%165,r=84+i*17%66,c=Math.cos(n)*s,h=Math.sin(n)*s,l=i%3===0;this.addVisualBox(c,a*.5-4,h,r,a,r,l?this.mats.mtnWarm:this.mats.mtnLight),a>155&&this.addVisualBox(c,a*.9,h,r*.58,a*.34,r*.58,this.mats.snowCap)}}buildCentralWaterfallCitadel(){const t=new L(new U(210,.28,150),this.mats.water);t.position.set(-15,.28,-135),t.receiveShadow=!0,this.group.add(t);const e=-35,i=-165;this.addSolidBox(e,24,i,128,48,108,this.mats.sandstone,"Base Ciudadela Central"),this.addVisualBox(e,48.5,i,128,1,108,this.mats.cliffTop),this.addSolidBox(e-10,68,i-8,86,42,72,this.mats.sandstoneDark,"Meseta Ciudadela Central"),this.addVisualBox(e-10,89.5,i-8,86,1,72,this.mats.cliffTop),this.addSolidBox(e-12,112,i-10,48,46,44,this.mats.temple,"Cumbre Ciudadela Central"),this.addVisualBox(e-12,135.5,i-10,50,1.2,46,this.mats.neonGold),this.addSolidBox(e-12,152,i-10,16,32,16,this.mats.towerWall,"Torre Faro Central"),this.addVisualBox(e-12,169,i-10,18,2.5,18,this.mats.neonCyan),this.addSolidBox(e-12,178,i-10,2.2,16,2.2,this.mats.white,"Aguja Ciudadela"),this.beaconMeshes.push(this.addLiveMeshBox(e-12,187,i-10,3.6,3.6,3.6,this.mats.beaconRed));for(const n of[e-32,e+14])this.addLiveMeshBox(n,44,i+55.2,12,88,1.6,this.mats.waterfall),this.addVisualBox(n,1.6,i+58,18,3,8,this.mats.waterFoam);for(const[n,s]of[[e+42,i+26],[e-56,i+20]])this.addSolidBox(n,58,s,9,20,9,this.mats.temple,"Atalaya Ciudadela"),this.addVisualBox(n,69,s,11,1.8,11,this.mats.orange)}buildSector1StartCitadelAndReturnPortal(){this.addSolidBox(0,60,305,48,3,200,this.mats.cyberDeck,"Plataforma Sky-Grid Salida"),this.addVisualBox(-23.2,60+1.65,305,1.4,.35,198,this.mats.neonCyan),this.addVisualBox(23.2,60+1.65,305,1.4,.35,198,this.mats.neonCyan),this.addVisualBox(0,60+1.62,310,44,.2,6,this.mats.checker);for(let n=390;n>=218;n-=14)this.addVisualBox(0,60+1.6,n,1.8,.14,6.5,n%28===0?this.mats.neonGold:this.mats.white);for(const n of[225,290,350,395])this.addSolidBox(-18,60*.5,n,7,60,7,this.mats.concreteDark,"Pilar Sky-Grid"),this.addSolidBox(18,60*.5,n,7,60,7,this.mats.concreteDark,"Pilar Sky-Grid"),this.addSolidBox(0,30,n,34,3,4,this.mats.steel,"Refuerzo Pilar Sky-Grid");const e=[this.mats.orange,this.mats.yellow,this.mats.blue,this.mats.crimson,this.mats.teal,this.mats.white];for(const n of[-1,1]){const s=n*29;for(let a=0;a<4;a++){this.addSolidBox(s+n*a*2.4,60+2.2+a*1.6,340,2.6,1.8+a*3.2,74,a%2===0?this.mats.concrete:this.mats.steelDark,"Grada Sky-Grid");for(let r=308;r<=372;r+=4.2)this.addVisualBox(s+n*a*2.4,60+3.8+a*3.2,r,.9,1.5,.9,e[(Math.abs(Math.round(r))+a)%e.length])}this.addSolidBox(s+n*4.5,60+15.5,340,12.5,1.1,78,this.mats.roofMetal,"Techo Grada Sky-Grid"),this.addVisualBox(s-n*1.2,60+15.8,340,.8,2.8,74,this.mats.sponsor)}this.addSolidBox(-25,73,310,3.6,26,4.6,this.mats.steelDark,"Torre Meta Sky-Grid"),this.addSolidBox(25,73,310,3.6,26,4.6,this.mats.steelDark,"Torre Meta Sky-Grid"),this.addSolidBox(0,60+25.5,310,56,4.8,5.2,this.mats.steelDark,"Puente Meta Sky-Grid"),this.addVisualBox(0,60+25.5,312.8,46,3.6,.4,this.mats.checker),this.addVisualBox(0,60+25.5,307.2,46,3.6,.4,this.mats.checker),this.addVisualBox(0,60+28.5,310,34,2.6,1.4,this.mats.sponsor),this.addSolidBox(0,60-3.2,194,34,2.2,24,this.mats.cyberDeck,"Rampa Lanzamiento"),this.addVisualBox(-16.5,60-1.8,194,1.2,.6,24,this.mats.neonGold),this.addVisualBox(16.5,60-1.8,194,1.2,.6,24,this.mats.neonGold),this.addSolidBox(-28,48,110,5.4,96,5.4,this.mats.orange,"Pilar Arco Suspensión"),this.addSolidBox(28,48,110,5.4,96,5.4,this.mats.orange,"Pilar Arco Suspensión"),this.addSolidBox(0,82,110,62,4.2,4.4,this.mats.steel,"Viga Superior Arco Suspensión"),this.addVisualBox(0,85,110,42,3.4,1.2,this.mats.sponsor),this.addSolidBox(0,33,110,58,2.4,18,this.mats.concrete,"Puente Suspensión Cañón"),this.addSolidBox(-56,60,360,54,2.8,38,this.mats.cyberDeck,"Plaza Portal Retorno"),this.addSolidBox(-72,60*.5,360,8,60,8,this.mats.concreteDark,"Pilar Plaza Retorno"),this.addVisualBox(-48,60+1.55,360,26,.2,2.2,this.mats.neonMint);const i=new Ul({id:"portal_to_megapark",targetWorld:"megapark",label:"Megapark 8-Bit",position:new x(-68,60+1.4,360),rotY:-Math.PI*.5,signTexture:this.textures.portalSignMegapark,hazardTexture:this.textures.hazardStripe,primaryColor:3724185,secondaryColor:3718648,beaconHeight:140,withApproachChevrons:!1},this.colliders);this.portalMonuments.push(i),this.portals.push(i.trigger),this.group.add(i.group)}buildSector2SandstoneSlalomAndPistons(){const t=[[95,36,72,44,72,42],[158,42,25,48,84,46],[226,46,-32,52,92,50],[296,48,-110,50,96,54],[345,52,-190,48,104,52],[24,30,-34,38,60,38],[96,38,-98,46,76,42],[174,44,-172,46,88,44],[234,40,-238,40,80,42]];for(const[n,s,a,r,c,h]of t)this.addSolidBox(n,s,a,r,c,h,this.mats.sandstone,"Acantilado Cañón Titán"),this.addVisualBox(n,s+c*.5+.6,a,r*.94,1.2,h*.94,this.mats.sandstoneDark);[[42,46,48],[96,42,-12],[134,44,-22],[182,40,-90],[212,42,-96],[232,38,-126],[274,40,-178],[290,42,-214]].forEach(([n,s,a],r)=>{this.addSolidBox(n,s*.5,a,2.8,s,2.8,r%2===0?this.mats.orange:this.mats.white,"Pilón Slalom Cañón"),this.addVisualBox(n,s+1.4,a,3.6,2.2,3.6,r%2===0?this.mats.neonCyan:this.mats.neonGold)}),this.addSolidBox(222,24,-130,14,48,16,this.mats.sandstone,"Pilar Arco Cañón"),this.addSolidBox(278,24,-170,14,48,16,this.mats.sandstone,"Pilar Arco Cañón"),this.addSolidBox(250,50,-150,74,10,22,this.mats.sandstoneDark,"Puente Natural Cañón"),this.addVisualBox(250,44.5,-150,38,1.4,22.8,this.mats.neonOrange),[{pos:new x(118,33,-22),axis:new x(.65,0,.76),amp:16,speed:1.35,phase:0},{pos:new x(204,28,-98),axis:new x(.72,0,.69),amp:17,speed:1.55,phase:2.1},{pos:new x(280,29,-198),axis:new x(.84,0,.54),amp:15,speed:1.45,phase:4.2}].forEach((n,s)=>{const a=new ft,r=new L(new U(11,14,3.4),this.mats.steelDark),c=new L(new U(11.4,2.2,3.8),this.mats.hazard),h=new L(new U(11.6,1,4),this.mats.neonOrange);h.position.y=5.4;const l=h.clone();l.position.y=-5.4,a.add(r,c,h,l),a.position.copy(n.pos),this.group.add(a),this.slidingPistons.push({group:a,center:n.pos,axis:n.axis.normalize(),amp:n.amp,speed:n.speed,phase:n.phase,halfSize:new x(5.6,7,2.2),label:`Pistón Móvil Cañón #${s+1}`})})}buildSector3WindTunnelAndRotors(){[{pos:new x(310,36,-250),rotY:-.56,speed:.72},{pos:new x(346,39,-298),rotY:-.58,speed:-.82},{pos:new x(382,46,-348),rotY:-.54,speed:.92}].forEach((n,s)=>{const a=new ft;a.position.copy(n.pos),a.rotation.y=n.rotY;for(let f=0;f<8;f++){const d=f/8*Math.PI*2,p=new L(new U(15.2,2.4,4.2),f%2===0?this.mats.steelDark:this.mats.concrete);p.position.set(Math.cos(d)*18,Math.sin(d)*18,0),p.rotation.z=d+Math.PI*.5,a.add(p);const v=new L(new U(13,.65,4.6),this.mats.neonCyan);v.position.set(Math.cos(d)*16.5,Math.sin(d)*16.5,0),v.rotation.z=d+Math.PI*.5,a.add(v)}for(const f of[-16,16]){const d=new L(new U(3.4,n.pos.y,4),this.mats.steel);d.position.set(f,-n.pos.y*.5-8,0),a.add(d)}this.group.add(a);const r=new ft;r.position.copy(n.pos),r.rotation.y=n.rotY;const c=new L(new U(3.2,3.2,3.2),this.mats.orange),h=new L(new U(30,2.6,1.8),this.mats.crimson),l=new L(new U(4.5,2.9,2.1),this.mats.neonGold);l.position.x=-13;const u=l.clone();u.position.x=13,r.add(c,h,l,u),this.group.add(r),this.rotorRings.push({hub:r,center:n.pos,rotY:n.rotY,speed:n.speed,bladeRadius:15,label:`Rotor Túnel Viento #${s+1}`})});const e=430,i=-430;for(let n=0;n<6;n++){const s=n/6*Math.PI*2,a=e+Math.cos(s)*28,r=i+Math.sin(s)*28;this.addSolidBox(a,28,r,5.2,56,5.2,this.mats.steelDark,"Torre Chimenea Térmica"),this.addVisualBox(a,57,r,5.8,2.4,5.8,this.mats.neonGold)}this.addVisualBox(e,1.2,i,46,2.2,46,this.mats.neonCyan),this.thermalZones.push({x:e,z:i,minY:8,maxY:162,radius:34,updraftMps:15.5,label:"Chimenea Térmica NE"})}buildSector4FloatingSkyIslandsAndThermals(){const t=(e,i,n,s,a,r,c,h=0)=>{this.addSolidBox(e,i-4,n,s,8,a,this.mats.cliff,"Isla Flotante"),this.addVisualBox(e,i+.5,n,s+.8,1,a+.8,this.mats.cliffTop),this.addSolidBox(e,i-13,n,s*.74,10,a*.74,this.mats.sandstoneDark,"Base Isla Flotante"),this.addSolidBox(e,i-23,n,s*.44,10,a*.44,this.mats.cliff,"Punta Isla Flotante"),this.addVisualBox(e,i-31,n,Math.max(4,s*.2),7.5,Math.max(4,a*.2),this.mats.neonCyan);for(const[l,u]of[[-s*.36,-a*.34],[s*.36,-a*.34],[-s*.36,a*.34],[s*.36,a*.34]])this.addSolidBox(e+l,i+3.5,n+u,1.4,6,1.4,this.mats.bark,"Árbol Isla Flotante",!1),this.addSolidBox(e+l,i+8,n+u,5.2,4.4,5.2,this.mats.pineLeaf,"Copa Isla Flotante",!1);if(r){const l=Math.cos(h),u=Math.sin(h),f=12.5,d=e+-f*l,p=n+f*u,v=e+f*l,g=n+-f*u;this.addSolidBox(d,i+11,p,3.8,22,3.8,this.mats.temple,"Pilar Templo Aéreo"),this.addSolidBox(v,i+11,g,3.8,22,3.8,this.mats.temple,"Pilar Templo Aéreo");const m=Math.abs(l)*30+Math.abs(u)*5,b=Math.abs(u)*30+Math.abs(l)*5;this.addSolidBox(e,i+23.5,n,m,3.6,b,this.mats.temple,"Arco Templo Aéreo"),this.addVisualBox(e,i+25.8,n,m*.8,1.2,b*.8,this.mats.neonGold)}c&&(this.addLiveMeshBox(e,i*.5,n+a*.5+1.2,9,i,1.4,this.mats.waterfall),this.addVisualBox(e,1.4,n+a*.5+2.5,16,2.8,9,this.mats.waterFoam))};t(310,118,-485,58,48,!0,!0,Math.PI*.44),t(248,134,-552,42,36,!1,!1),t(185,136,-515,64,52,!0,!0,Math.PI*.5),t(115,112,-432,38,36,!1,!0),t(45,122,-505,52,54,!1,!1),this.addSolidBox(45,140,-524,14,34,14,this.mats.temple,"Monolito Flotante Norte"),this.addSolidBox(45,140,-486,14,34,14,this.mats.temple,"Monolito Flotante Sur"),this.addVisualBox(45,158,-524,15,1.8,15,this.mats.neonCyan),this.addVisualBox(45,158,-486,15,1.8,15,this.mats.neonCyan),t(-85,98,-480,62,50,!0,!0,Math.PI*.46),t(-15,142,-578,44,38,!1,!1),this.thermalZones.push({x:252,z:-502,minY:45,maxY:175,radius:28,updraftMps:13,label:"Térmica Islas Este"},{x:112,z:-510,minY:50,maxY:178,radius:28,updraftMps:12.5,label:"Térmica Cumbre Apex"},{x:-24,z:-492,minY:45,maxY:168,radius:28,updraftMps:11.5,label:"Térmica Monolito"})}buildSector5PendulumAbyssAndCranes(){[{pos:new x(-175,128,-445),rotY:.72,armLen:34,speed:1.45,phase:0},{pos:new x(-252,114,-392),rotY:.78,armLen:34,speed:1.65,phase:1.8},{pos:new x(-355,98,-305),rotY:.85,armLen:32,speed:1.55,phase:3.4},{pos:new x(-415,86,-246),rotY:1.05,armLen:32,speed:1.75,phase:5}].forEach((e,i)=>{const n=Math.cos(e.rotY),s=Math.sin(e.rotY),a=30,r=e.pos.x-a*n,c=e.pos.z+a*s,h=e.pos.x+a*n,l=e.pos.z-a*s;this.addSolidBox(r,e.pos.y*.5,c,5.2,e.pos.y+8,5.2,this.mats.crimson,"Torre Péndulo"),this.addSolidBox(h,e.pos.y*.5,l,5.2,e.pos.y+8,5.2,this.mats.crimson,"Torre Péndulo"),this.beaconMeshes.push(this.addLiveMeshBox(r,e.pos.y+6,c,2.2,2.2,2.2,this.mats.beaconRed)),this.beaconMeshes.push(this.addLiveMeshBox(h,e.pos.y+6,l,2.2,2.2,2.2,this.mats.beaconRed));const u=new L(new U(a*2+8,4,4.4),this.mats.steelDark);u.position.copy(e.pos),u.rotation.y=e.rotY,this.group.add(u);const f=new ft;f.position.copy(e.pos),f.rotation.y=e.rotY;const d=new L(new U(1.4,e.armLen,1.4),this.mats.steel);d.position.y=-e.armLen*.5;const p=new L(new U(12,7.2,4.6),this.mats.hazard);p.position.y=-e.armLen;const v=new L(new U(12.6,1.4,5),this.mats.neonOrange);v.position.y=-e.armLen,f.add(d,p,v),this.group.add(f),this.pendulums.push({pivot:f,pivotPos:e.pos,armLen:e.armLen,rotY:e.rotY,maxAngle:.62,speed:e.speed,phase:e.phase,bobHalf:new x(6.2,3.8,3.2),label:`Péndulo Abismo #${i+1}`})}),this.addSolidBox(-458,34,-220,4.5,68,4.5,this.mats.yellow,"Grúa Gigante Oeste"),this.addSolidBox(-412,34,-220,4.5,68,4.5,this.mats.yellow,"Grúa Gigante Oeste"),this.addSolidBox(-435,68,-220,56,3.8,5.5,this.mats.yellow,"Puente Grúa Gigante"),this.addSolidBox(-435,42,-220,44,2.2,4.2,this.mats.hazard,"Viga Divisoria Nivel")}buildSector6EmeraldGorgeRiverAndDam(){const t=new L(new U(70,.3,445),this.mats.water);t.position.set(-459,.28,12.5),t.receiveShadow=!0,this.group.add(t);for(let i=-190;i<=220;i+=56){const n=68+Math.abs(i*13)%38,s=62+Math.abs(i*17)%42;this.addSolidBox(-528,n*.5,i,68,n,56,this.mats.sandstone,"Pared Garganta Oeste"),this.addVisualBox(-528,n+.6,i,68,1.2,56,this.mats.cliffTop),this.addSolidBox(-392,s*.5,i,64,s,56,this.mats.sandstoneDark,"Pared Garganta Este"),this.addVisualBox(-392,s+.6,i,64,1.2,56,this.mats.cliffTop),Math.abs(i)%112<56&&(this.addLiveMeshBox(-493,n*.45,i,1.4,n*.9,10,this.mats.waterfall),this.addVisualBox(-490,1.2,i,6,2.2,14,this.mats.waterFoam))}const e=[[-478,28,-72],[-442,34,-36],[-482,30,44],[-438,36,82],[-476,26,174],[-434,30,198]];for(const[i,n,s]of e)this.addSolidBox(i,n*.5,s,9.5,n,9.5,this.mats.cliff,"Aguja de Roca Río"),this.addVisualBox(i,n+.5,s,10.2,1,10.2,this.mats.cliffTop),this.addVisualBox(i,.8,s,13.5,.4,13.5,this.mats.waterFoam);this.addSolidBox(-460,38,-110,74,2.8,10,this.mats.steel,"Puente Garganta Norte"),this.addVisualBox(-460,40.5,-110,74,1.4,10.6,this.mats.orange);for(const i of[118,152])this.addSolidBox(-484,18,i,12,36,10,this.mats.temple,"Pilar Acueducto"),this.addSolidBox(-414,18,i,12,36,10,this.mats.temple,"Pilar Acueducto"),this.addSolidBox(-449,34,i,84,7.5,10.5,this.mats.temple,"Arco Acueducto Piedra"),this.addVisualBox(-449,38.4,i,76,1.2,6,this.mats.water);this.addSolidBox(-458,11,232,86,22,14,this.mats.concrete,"Presa Garganta Esmeralda"),this.addVisualBox(-458,22.5,232,86,.8,12,this.mats.hazard);for(const i of[-476,-456,-436])this.addLiveMeshBox(i,11,224.2,9,22,1.2,this.mats.waterfall),this.addVisualBox(i,1.4,222,12,2.4,5,this.mats.waterFoam)}buildSector7CyberColiseumAndCrushers(){[[-378,392,24,96,24],[-282,466,28,112,24],[-172,476,26,98,24],[-265,292,24,84,24],[-352,276,22,74,22],[-180,340,24,88,24]].forEach(([i,n,s,a,r],c)=>{this.addSolidBox(i,a*.5,n,s,a,r,c%2===0?this.mats.skyscraper:this.mats.towerWall,"Torre Coliseo Neón"),this.addVisualBox(i,a+.8,n,s+1,1.6,r+1,c%2===0?this.mats.neonMagenta:this.mats.neonCyan),this.addSolidBox(i,a+9,n,1.4,16,1.4,this.mats.white,"Antena Coliseo"),this.beaconMeshes.push(this.addLiveMeshBox(i,a+17.5,n,2.2,2.2,2.2,this.mats.beaconRed))});for(const[i,n,s]of[[-320,40,345],[-215,58,415]])this.addSolidBox(i-22,n*.5+10,s+14,4.2,n+24,4.2,this.mats.steelDark,"Pilar Arco Coliseo"),this.addSolidBox(i+22,n*.5+10,s-14,4.2,n+24,4.2,this.mats.steelDark,"Pilar Arco Coliseo"),this.addVisualBox(i,n+19,s,46,3.2,4.2,this.mats.neonMagenta);[{pos:new x(-355,36,304),ampY:11,speed:1.7,phase:0,rotY:-.75},{pos:new x(-270,48,382),ampY:12,speed:1.9,phase:2.1,rotY:-.95},{pos:new x(-164,66,422),ampY:10,speed:1.8,phase:4,rotY:-1.45}].forEach((i,n)=>{const s=new L(new U(24,3.6,3.2),this.mats.neonMagenta);s.position.copy(i.pos),s.rotation.y=i.rotY,this.group.add(s),this.crushers.push({mesh:s,center:i.pos,ampY:i.ampY,speed:i.speed,phase:i.phase,halfSize:new x(10,1.9,10),label:`Barrera Láser Vertical #${n+1}`})}),this.thermalZones.push({x:-242,z:400,minY:18,maxY:112,radius:30,updraftMps:13.5,label:"Espiral Térmica Coliseo"})}buildSector8FinalSkyBridgeChicane(){[[-138,62,412],[-138,62,444],[-76,62,404],[-76,62,438],[-38,62,378],[-4,62,414]].forEach(([e,i,n],s)=>{this.addSolidBox(e,i*.5+12,n,3.2,i+24,3.2,this.mats.steelDark,"Pilón Chicane Final"),this.addVisualBox(e,i+25,n,4,3.2,4,s%2===0?this.mats.neonGold:this.mats.neonCyan)})}build24RaceGates(){const t=this.gateWaypoints.length;for(let e=0;e<t;e++){const i=this.gateWaypoints[e],n=this.gateWaypoints[(e-1+t)%t],a=this.gateWaypoints[(e+1)%t].clone().sub(n);a.y=0,a.lengthSq()<.01&&a.set(0,0,-1),a.normalize();const r=Math.atan2(-a.x,-a.z),c=15,h=11.2,l=new x(i.x,i.y-h*.5,i.z),u=Ma({index:e,gateNumber:e+1,basePosition:l,rotY:r,width:c,height:h,variant:"apex",textures:this.textures,normalOverride:a});this.group.add(u.group);const f=new x(0,1,0),d=new x(-c*.5,h*.5,0).applyAxisAngle(f,r).add(l),p=new x(c*.5,h*.5,0).applyAxisAngle(f,r).add(l);this.colliders.push({min:new x(d.x-.65,l.y,d.z-.65),max:new x(d.x+.65,l.y+h,d.z+.65),label:`Poste Gate Apex ${e+1}`},{min:new x(p.x-.65,l.y,p.z-.65),max:new x(p.x+.65,l.y+h,p.z+.65),label:`Poste Gate Apex ${e+1}`}),this.gates.push(u)}}buildBoostRings(){const t=[{pos:new x(0,56,172),target:new x(0,44,110),boostMps:24,label:"TURBO LANZAMIENTO SKY-GRID"},{pos:new x(280,29,-202),target:new x(310,32,-250),boostMps:22,label:"TURBO ENTRADA TÚNEL"},{pos:new x(145,145,-514),target:new x(45,134,-505),boostMps:26,label:"TURBO PLANEO CUMBRE APEX"},{pos:new x(-426,26,212),target:new x(-395,34,275),boostMps:25,label:"TURBO SALTO PRESA"},{pos:new x(-188,64,420),target:new x(-110,74,425),boostMps:24,label:"TURBO ESPIRAL COLISEO"},{pos:new x(-62,71,412),target:new x(0,64,310),boostMps:26,label:"TURBO SPRINT FINAL"}];for(const e of t){const i=e.target.clone().sub(e.pos).normalize(),n=new ft;n.position.copy(e.pos),n.lookAt(e.target);for(let a=0;a<12;a++){const r=a/12*Math.PI*2,c=new L(new U(3.8,.85,.85),a%2===0?this.mats.neonGold:this.mats.neonMagenta);c.position.set(Math.cos(r)*8.2,Math.sin(r)*8.2,0),c.rotation.z=r+Math.PI*.5,n.add(c)}this.group.add(n);const s={position:e.pos,forward:i,radius:8.6,boostMps:e.boostMps,label:e.label,cooldown:0};this.boostRings.push(s),this.boostRingVisuals.push({ringGroup:n,data:s})}}buildThermalColumnVisuals(){const t=new rt({color:16707722,transparent:!0,opacity:.42,depthWrite:!1}),e=new rt({color:3718648,transparent:!0,opacity:.34,depthWrite:!1});for(const i of this.thermalZones){const n=[];for(let a=0;a<6;a++){const r=new ei(i.radius*(.48+a%2*.16),.48,4,12),c=new L(r,a%2===0?t:e);c.rotation.x=Math.PI*.5,c.position.set(i.x,i.minY+a/6*(i.maxY-i.minY),i.z),this.group.add(c),n.push(c)}this.thermalVisuals.push({rings:n,zone:i})}}buildValleyForestAndDetails(){for(let t=0;t<110;t++){const e=t*2.39996,i=165+t*4.4,n=Math.cos(e)*i,s=Math.sin(e)*i;if(Math.abs(n)>640||Math.abs(s)>640||n>-525&&n<-370&&s>-220&&s<260||n>-150&&n<120&&s>-240&&s<-30||Math.abs(n)<95&&s>180&&s<430)continue;let a=!1;for(const l of this.gateWaypoints)if(l.y<35&&Math.hypot(n-l.x,s-l.z)<34){a=!0;break}if(a)continue;const r=t%2===0,c=6.5+t%4*1.8,h=r?this.mats.pineLeaf:this.mats.foliage;this.addSolidBox(n,c*.5,s,1.6,c,1.6,this.mats.bark,"Tronco Bosque Apex",!1),this.addSolidBox(n,c+2.2,s,r?7:7.8,4.6,r?7:7.8,h,"Copa Bosque Apex",!1),this.addVisualBox(n,c+6,s,r?4.4:5.2,3.6,r?4.4:5.2,h)}}buildSoaringEagles(){const t=new rt({color:16317180}),e=new rt({color:3359061}),i=[new x(185,162,-515),new x(-35,155,-165),new x(-455,58,15)];for(let n=0;n<i.length;n++)for(let s=0;s<6;s++){const a=new ft,r=new L(new U(.6,.35,1.8),t),c=new L(new U(2.4,.16,.8),e);c.position.x=-1.25;const h=c.clone();h.position.x=1.25,a.add(r,c,h),this.group.add(a),this.eagles.push({group:a,wingL:c,wingR:h,center:i[n].clone().add(new x(0,s%3*6,0)),radius:42+s%4*14,angle:s/6*Math.PI*2,speed:(n%2===0?.3:-.34)+s%3*.04,flapPhase:s*1.2})}}buildParticlePools(){const t=new U(.28,.28,.28);for(let s=0;s<40;s++){const a=new rt({color:s%3===0?16777215:s%2===0?8246268:2279397,transparent:!0,opacity:.88}),r=new L(t,a);r.visible=!1,this.group.add(r),this.splashParticles.push({mesh:r,vel:new x,life:0})}const e=new U(.07,.07,1.9);for(let s=0;s<32;s++){const a=new rt({color:16777215,transparent:!0,opacity:.62}),r=new L(e,a);r.visible=!1,this.group.add(r),this.speedStreaks.push({mesh:r,life:0})}const i=new U(.05,1.45,.05),n=new rt({color:12248829,transparent:!0,opacity:.48});for(let s=0;s<64;s++){const a=new L(i,n);a.visible=!1,a.rotation.z=.14,this.group.add(a),this.rainDrops.push(a)}}buildTrailAndGuideLine(){const t=new we;t.setAttribute("position",new Fe(this.guideLinePositions,3)),this.guideLine=new ts(t,new ln({color:3724185,transparent:!0,opacity:.58})),this.guideLine.frustumCulled=!1,this.group.add(this.guideLine);const e=new we;e.setAttribute("position",new Fe(this.trailPositions,3)),e.setDrawRange(0,0),this.trailMat=new ln({color:3718648,transparent:!0,opacity:.78}),this.trailLine=new ts(e,this.trailMat),this.trailLine.frustumCulled=!1,this.group.add(this.trailLine)}initDynamicColliderPool(){const t=this.slidingPistons.length+this.rotorRings.length*2+this.pendulums.length+this.crushers.length;for(let e=0;e<t;e++)this.dynamicColliders.push({min:new x,max:new x,velocity:new x,label:"Obstáculo Móvil Apex",rideable:!1,actorType:"hazard"})}getCircuitGateCount(){return this.gates.length}getActiveGate(){return this.gates[this.activeGateIndex]??this.gates[0]}getCircuitGates(){return this.gates}highlightActiveGate(t){const e=this.gates.length;this.activeGateIndex=(t%e+e)%e;const i=(this.activeGateIndex+1)%e,n=(this.activeGateIndex+2)%e;if(Nl(this.gates,this.activeGateIndex,i,3718648),this.guideLine){const s=this.gates[this.activeGateIndex].position,a=this.gates[i].position,r=this.gates[n].position;this.guideLinePositions[0]=s.x,this.guideLinePositions[1]=s.y,this.guideLinePositions[2]=s.z,this.guideLinePositions[3]=a.x,this.guideLinePositions[4]=a.y,this.guideLinePositions[5]=a.z,this.guideLinePositions[6]=r.x,this.guideLinePositions[7]=r.y,this.guideLinePositions[8]=r.z,this.guideLine.geometry.attributes.position.needsUpdate=!0}}checkGateCrossing(t,e){const i=this.getActiveGate();if(!i)return!1;const n=t.clone().sub(i.position),s=e.clone().sub(i.position),a=n.dot(i.normal),r=s.dot(i.normal);if(a>=0&&r<0||a<=0&&r>0){const c=t.clone().lerp(e,.5),h=Math.hypot(c.x-i.position.x,c.z-i.position.z),l=Math.abs(c.y-i.position.y);if(h<i.width*.62&&l<i.height*.65)return this.highlightActiveGate((this.activeGateIndex+1)%this.gates.length),!0}return!1}checkPortalCrossing(t,e){for(const i of this.portalMonuments)if(i.checkCrossing(t,e))return i.trigger;return null}checkBoostRingPass(t,e){const i=t.clone().lerp(e,.5);for(const n of this.boostRings)if(!(n.cooldown>0)&&i.distanceTo(n.position)<n.radius)return n.cooldown=1.6,n;return null}getZoneName(t){return t.x<-40&&t.x>-100&&t.z>325&&t.z<395&&t.y>48?"PORTAL RETORNO":Math.abs(t.x)<70&&t.z>160&&t.z<430?"SKY-GRID SALIDA":t.z<-420&&t.x>-150&&t.x<400?"ISLAS PLANEO":t.x>275&&t.z<-200?"TÚNEL VÓRTICE":t.x>30&&t.z>-220&&t.z<90?"CAÑÓN SLALOM":t.x<-140&&t.z<-190?"ABISMO PÉNDULOS":t.x<-375&&t.z>=-190&&t.z<=270?"RÍO ESMERALDA":t.x<-130&&t.z>270?"COLISEO NEÓN":Math.abs(t.x+25)<120&&Math.abs(t.z+150)<110?"CIUDADELA CENTRAL":"CIRCUITO APEX"}getDynamicColliders(){return this.dynamicColliders}getTrainPosition(){return null}applyAtmosphere(t,e,i){const n=this.sunCore.material,s=this.mats.skyscraper;t==="day"?(this.isStormActive=!1,this.skyMat.uniforms.uTopColor.value.setHex(1336534),this.skyMat.uniforms.uMidColor.value.setHex(6208759),this.skyMat.uniforms.uHorizonColor.value.setHex(15661311),e.background=new It(7259135),e.fog=new si(14283519,46e-5),i.ambient.color.setHex(16777215),i.ambient.intensity=.62,i.hemi.color.setHex(14874111),i.hemi.groundColor.setHex(7245654),i.hemi.intensity=1.2,i.sun.color.setHex(16774620),i.sun.intensity=2.4,i.fill.color.setHex(9491967),i.fill.intensity=.78,this.sunCore.position.set(620,740,480),n.color.setHex(16774840),this.starField.visible=!1,s.emissive.setHex(0),s.emissiveIntensity=0):t==="sunset"?(this.isStormActive=!1,this.skyMat.uniforms.uTopColor.value.setHex(2824013),this.skyMat.uniforms.uMidColor.value.setHex(13914671),this.skyMat.uniforms.uHorizonColor.value.setHex(16760405),e.background=new It(14248771),e.fog=new si(15241310,62e-5),i.ambient.color.setHex(16765619),i.ambient.intensity=.56,i.hemi.color.setHex(16751202),i.hemi.groundColor.setHex(3812684),i.hemi.intensity=1.08,i.sun.color.setHex(16749108),i.sun.intensity=2.65,i.fill.color.setHex(10320895),i.fill.intensity=.85,this.sunCore.position.set(-720,210,-520),n.color.setHex(16742195),this.starField.visible=!1,s.emissive.setHex(3718648),s.emissiveIntensity=.3):t==="night"?(this.isStormActive=!1,this.skyMat.uniforms.uTopColor.value.setHex(329748),this.skyMat.uniforms.uMidColor.value.setHex(923702),this.skyMat.uniforms.uHorizonColor.value.setHex(2041428),e.background=new It(527904),e.fog=new si(1055030,72e-5),i.ambient.color.setHex(8164297),i.ambient.intensity=.48,i.hemi.color.setHex(5406929),i.hemi.groundColor.setHex(1449006),i.hemi.intensity=.8,i.sun.color.setHex(8959231),i.sun.intensity=1.1,i.fill.color.setHex(16731533),i.fill.intensity=.72,this.sunCore.position.set(-560,620,480),n.color.setHex(14412542),this.starField.visible=!0,s.emissive.setHex(3718648),s.emissiveIntensity=.65):(this.isStormActive=t==="storm",this.skyMat.uniforms.uTopColor.value.setHex(725280),this.skyMat.uniforms.uMidColor.value.setHex(1976635),this.skyMat.uniforms.uHorizonColor.value.setHex(3359061),e.background=new It(1976635),e.fog=new si(2635080,.00145),i.ambient.color.setHex(9741240),i.ambient.intensity=.48,i.hemi.color.setHex(6583435),i.hemi.groundColor.setHex(1976635),i.hemi.intensity=.78,i.sun.color.setHex(13358561),i.sun.intensity=1.05,i.fill.color.setHex(3718648),i.fill.intensity=.6,this.sunCore.position.set(500,560,420),n.color.setHex(4674921),this.starField.visible=!1,s.emissive.setHex(3718648),s.emissiveIntensity=.45)}updateDynamicSunShadow(t,e){const n=Math.round(e.x/6)*6,s=Math.round(e.y/6)*6,a=Math.round(e.z/6)*6;t.target.position.set(n,Math.max(0,s-12),a),t.target.updateMatrixWorld(),t.position.set(n+95,Math.max(120,s+110),a+85)}clearFlightTrail(){this.trailCount=0,this.trailLine.geometry.setDrawRange(0,0)}updateFlightTrail(t,e,i,n,s){if(this.trailMat.color.setHex(e),this.trailMat.opacity=n?.95:.62,!!i&&(this.trailSampleAccum+=s,!(this.trailSampleAccum<.025))){if(this.trailSampleAccum=0,this.trailCount<this.trailMaxPts){const a=this.trailCount*3;this.trailPositions[a]=t.x,this.trailPositions[a+1]=t.y,this.trailPositions[a+2]=t.z,this.trailCount++}else{this.trailPositions.copyWithin(0,3);const a=(this.trailMaxPts-1)*3;this.trailPositions[a]=t.x,this.trailPositions[a+1]=t.y,this.trailPositions[a+2]=t.z}this.trailLine.geometry.setDrawRange(0,this.trailCount),this.trailLine.geometry.attributes.position.needsUpdate=!0}}emitWaterSplash(t,e=1){const i=Math.round(8+e*12);for(let n=0;n<i;n++){const s=this.splashParticles[this.splashCursor];this.splashCursor=(this.splashCursor+1)%this.splashParticles.length,s.mesh.visible=!0,s.mesh.position.set(t.x+(Math.random()-.5)*.8,.45,t.z+(Math.random()-.5)*.8);const a=Math.random()*Math.PI*2,r=(1.8+Math.random()*4)*e;s.vel.set(Math.cos(a)*r,(2.4+Math.random()*4.4)*e,Math.sin(a)*r),s.life=.42+Math.random()*.35}}consumeThunderEvent(){return this.thunderReady?(this.thunderReady=!1,!0):!1}getLightningIntensity(){return this.lightningFlashLife}updateWorld(t,e,i,n,s,a){this.textures.waterCanal.offset.y=a*.16%1,this.textures.waterfallPixel.offset.y=a*1.45%1;for(const l of this.portalMonuments)l.update(s,a);Ol(this.gates,this.activeGateIndex,a);for(const l of this.boostRingVisuals)l.ringGroup.rotation.z+=1.5*s,l.data.cooldown>0&&(l.data.cooldown=Math.max(0,l.data.cooldown-s));for(const l of this.thermalVisuals){const u=l.zone.maxY-l.zone.minY;for(let f=0;f<l.rings.length;f++){const d=l.rings[f];d.position.y+=l.zone.updraftMps*1.4*s,d.position.y>l.zone.maxY&&(d.position.y=l.zone.minY);const p=(d.position.y-l.zone.minY)/u,v=.72+Math.sin(p*Math.PI)*.45;d.scale.setScalar(v),d.rotation.z+=1.2*s}}for(let l=0;l<this.clouds.length;l++)this.clouds[l].position.x+=(1.6+l%3*.6)*s,this.clouds[l].position.x>960&&(this.clouds[l].position.x=-960);for(const l of this.blimps){const u=a*l.speed+l.phase,f=Math.cos(u)*l.radius,d=Math.sin(u)*l.radius,p=Math.cos(u+Math.sign(l.speed)*.03)*l.radius,v=Math.sin(u+Math.sign(l.speed)*.03)*l.radius;l.group.position.set(f,l.height+Math.sin(a*.6+l.phase)*3.5,d),l.group.rotation.y=Math.atan2(f-p,d-v)}for(const l of this.eagles){l.angle+=l.speed*s;const u=l.center.x+Math.cos(l.angle)*l.radius,f=l.center.z+Math.sin(l.angle)*l.radius,d=l.center.y+Math.sin(a*1.3+l.flapPhase)*2.4,p=l.center.x+Math.cos(l.angle+Math.sign(l.speed)*.05)*l.radius,v=l.center.z+Math.sin(l.angle+Math.sign(l.speed)*.05)*l.radius;l.group.position.set(u,d,f),l.group.rotation.y=Math.atan2(p-u,v-f);const g=Math.sin(a*7.2+l.flapPhase)*.42;l.wingL.rotation.z=g,l.wingR.rotation.z=-g}const r=Math.floor(a*2.4)%2===0;for(const l of this.beaconMeshes)l.visible=r;let c=0;for(const l of this.slidingPistons){const u=Math.sin(a*l.speed+l.phase)*l.amp,f=Math.cos(a*l.speed+l.phase)*l.amp*l.speed;if(l.group.position.copy(l.center).addScaledVector(l.axis,u),c<this.dynamicColliders.length){const d=this.dynamicColliders[c++],p=l.group.position;d.min.set(p.x-l.halfSize.x,p.y-l.halfSize.y,p.z-l.halfSize.z),d.max.set(p.x+l.halfSize.x,p.y+l.halfSize.y,p.z+l.halfSize.z),d.velocity.copy(l.axis).multiplyScalar(f),d.label=l.label}}for(const l of this.rotorRings){l.hub.rotation.z+=l.speed*s;const u=l.hub.rotation.z,f=Math.cos(l.rotY),d=Math.sin(l.rotY);for(const p of[-1,1]){if(c>=this.dynamicColliders.length)break;const v=this.dynamicColliders[c++],g=Math.cos(u)*(l.bladeRadius*.56)*p,m=Math.sin(u)*(l.bladeRadius*.56)*p,b=l.center.x+g*f,w=l.center.y+m,S=l.center.z-g*d;v.min.set(b-3.6,w-3.6,S-2.4),v.max.set(b+3.6,w+3.6,S+2.4),v.velocity.set(-Math.sin(u)*8*p*f,Math.cos(u)*8*p,0),v.label=l.label}}for(const l of this.pendulums){const u=Math.sin(a*l.speed+l.phase)*l.maxAngle,f=Math.cos(a*l.speed+l.phase)*l.maxAngle*l.speed;if(l.pivot.rotation.z=u,c<this.dynamicColliders.length){const d=this.dynamicColliders[c++],p=Math.sin(u)*l.armLen,v=-Math.cos(u)*l.armLen,g=Math.cos(l.rotY),m=Math.sin(l.rotY),b=l.pivotPos.x+p*g,w=l.pivotPos.y+v,S=l.pivotPos.z-p*m;d.min.set(b-l.bobHalf.x,w-l.bobHalf.y,S-l.bobHalf.z),d.max.set(b+l.bobHalf.x,w+l.bobHalf.y,S+l.bobHalf.z);const B=Math.cos(u)*l.armLen*f,D=Math.sin(u)*l.armLen*f;d.velocity.set(B*g,D,-B*m),d.label=l.label}}for(const l of this.crushers){const u=Math.sin(a*l.speed+l.phase)*l.ampY,f=Math.cos(a*l.speed+l.phase)*l.ampY*l.speed;if(l.mesh.position.set(l.center.x,l.center.y+u,l.center.z),c<this.dynamicColliders.length){const d=this.dynamicColliders[c++],p=l.mesh.position;d.min.set(p.x-l.halfSize.x,p.y-l.halfSize.y,p.z-l.halfSize.z),d.max.set(p.x+l.halfSize.x,p.y+l.halfSize.y,p.z+l.halfSize.z),d.velocity.set(0,f,0),d.label=l.label}}const h=e.length();if(h>14){this._velDir.copy(e).divideScalar(h);const l=this.speedStreaks[this.streakCursor];this.streakCursor=(this.streakCursor+1)%this.speedStreaks.length,l.mesh.visible=!0,l.mesh.position.copy(t).addScaledVector(this._velDir,8+Math.random()*8),l.mesh.position.x+=(Math.random()-.5)*7.5,l.mesh.position.y+=(Math.random()-.5)*4.8,l.mesh.position.z+=(Math.random()-.5)*7.5,this._streakTarget.copy(l.mesh.position).add(this._velDir),l.mesh.lookAt(this._streakTarget),l.life=.22}for(const l of this.speedStreaks)l.life>0&&(l.life-=s,l.life<=0&&(l.mesh.visible=!1));for(const l of this.splashParticles)l.life>0&&(l.life-=s,l.vel.y-=9.5*s,l.mesh.position.addScaledVector(l.vel,s),l.mesh.position.y<.32&&(l.mesh.position.y=.32),l.life<=0&&(l.mesh.visible=!1));if(this.isStormActive){for(let l=0;l<this.rainDrops.length;l++){const u=this.rainDrops[l];u.visible=!0,u.position.y-=36*s,u.position.x+=4.5*s,(u.position.y<Math.max(0,t.y-16)||u.position.distanceToSquared(t)>46*46)&&u.position.set(t.x+(Math.random()-.5)*46,t.y+8+Math.random()*24,t.z+(Math.random()-.5)*46)}this.lightningTimer-=s,this.lightningTimer<=0&&(this.lightningFlashLife=1,this.lightningTimer=4.5+Math.random()*6,this.pendingThunderDelay=.45+Math.random()*.7),this.lightningFlashLife>0&&(this.lightningFlashLife=Math.max(0,this.lightningFlashLife-s*4.8)),this.pendingThunderDelay>0&&(this.pendingThunderDelay-=s,this.pendingThunderDelay<=0&&(this.pendingThunderDelay=-1,this.thunderReady=!0))}else{if(this.rainDrops.length>0&&this.rainDrops[0].visible)for(const l of this.rainDrops)l.visible=!1;this.lightningFlashLife=0}}}class M0{constructor(){y(this,"position",new x(0,.56,0));y(this,"velocity",new x(0,0,0));y(this,"quaternion",new fi);y(this,"omegaBody",new x(0,0,0));y(this,"armed",!1);y(this,"flightMode","acro");y(this,"dynamicThrottle",!0);y(this,"fpvAngleMix",!1);y(this,"vtolTargetForward",!1);y(this,"airbrakeActive",!1);y(this,"vtolTiltBlend",0);y(this,"airbrakeAmount",0);y(this,"wasSupersonic",!1);y(this,"activeThermalLiftMps",0);y(this,"worldBounds",{minX:-250,maxX:250,minZ:-250,maxZ:250,maxY:260});y(this,"thermalZones",[]);y(this,"useMegaparkMicroclimate",!0);y(this,"config",{aircraftId:"quad5_freestyle",cells:6,kv:1950,propPitchInch:4.6,camTiltDeg:30,maxRateDegSec:680,centerSensDegSec:190,rateExpo:.48,windSpeedMps:2,pid:{p:1,i:1,d:1,ff:1},damageMode:"clean",gogglesRfMode:"clean"});y(this,"pilotHomePos",new x(0,1.9,0));y(this,"motorOmega",[0,0,0,0]);y(this,"planeThrustCurrentN",0);y(this,"pidIntegral",new x);y(this,"prevOmegaBody",new x);y(this,"filteredDOmega",new x);y(this,"prevStickRate",new x);y(this,"prevThrottle",0);y(this,"throttleDerivLpf",0);y(this,"batterySoC",1);y(this,"simTime",0);y(this,"rfCheckAccum",0);y(this,"destabTimer",0);y(this,"destabPeakDuration",.85);y(this,"vtxImpactGlitchTimer",0);y(this,"crashBiasTorque",new x);y(this,"lastImpactCooldown",0);y(this,"lastHitZone","none");y(this,"lastHitFlashTimer",0);y(this,"turtleTimer",0);y(this,"waterSplashCooldown",0);y(this,"motorFaults",["ok","ok","ok","ok"]);y(this,"armCracked",[!1,!1,!1,!1]);y(this,"gyroFault",!1);y(this,"rcLatencyFault",!1);y(this,"shiftedLipoX",0);y(this,"camTiltOffsetDeg",0);y(this,"camRollOffsetDeg",0);y(this,"onFire",!1);y(this,"powerCut",!1);y(this,"waterlogged",!1);y(this,"_rotMatrix",new ge);y(this,"_invQuat",new fi);y(this,"_eulerYXZ",new qe(0,0,0,"YXZ"));y(this,"_upWorld",new x);y(this,"_cmdVec",new x);y(this,"_gyroShock",new x);y(this,"_err",new x);y(this,"_rawDOmega",new x);y(this,"_dStick",new x);y(this,"_windWorld",new x);y(this,"_relAirVelWorld",new x);y(this,"_relAirVelBody",new x);y(this,"_netForceBody",new x);y(this,"_netTorqueBody",new x);y(this,"_hubRotVel",new x);y(this,"_vHub",new x);y(this,"_fRotor",new x);y(this,"_crossTmp",new x);y(this,"_hRotor",new x);y(this,"_dragBody",new x);y(this,"_liftBody",new x);y(this,"_iw",new x);y(this,"_omegaCrossIw",new x);y(this,"_alphaBody",new x);y(this,"_axisTmp",new x);y(this,"_dq",new fi);y(this,"_forceWorld",new x);y(this,"_accelWorld",new x);y(this,"_preVel",new x);y(this,"_normalWorld",new x);y(this,"_flatQuat",new fi);y(this,"_flatEuler",new qe(0,0,0,"YXZ"));y(this,"_forwardWorld",new x);y(this,"airDensity",1.225);y(this,"rotorInertia",29e-6);y(this,"hubPositionsM",[new x(.08,-.015,.08),new x(.08,-.015,-.08),new x(-.08,-.015,.08),new x(-.08,-.015,-.08)]);y(this,"yawSigns",[1,-1,-1,1]);y(this,"turbinePositions",[[-160,58,160],[-210,58,158],[-182,44,74],[-216,44,20]]);y(this,"telemetry",{vehicleKind:"quad",airspeedKmh:0,altitudeM:0,verticalSpeedMps:0,angleOfAttackDeg:0,slipAngleDeg:0,gForce:1,translationalLiftPct:0,groundEffectMult:1,flowRegime:"Laminar",vrsIntensity:0,stallIntensity:0,liftForceN:0,packVoltage:25.2,cellVoltage:4.2,voltageSag:0,currentAmps:0,totalThrustN:0,throttlePct:0,motorRpms:[0,0,0,0],motorThrustsN:[0,0,0,0],motorVrs:[0,0,0,0],aileronDeflect:0,elevatorDeflect:0,rudderDeflect:0,afterburnerLevel:0,vtolTiltBlend:0,airbrakeAmount:0,sonicBoomEvent:!1,setpointRadSec:new x,gyroRadSec:new x,bodyVelocityLocal:new x,bodyDragLocal:new x,bodyLiftLocal:new x,windWorld:new x,vtxSignalPct:100,rssiDbm:-42,linkQualityPct:100,vtxBitrateMbps:50,rfOcclusions:0,rfGlitchLevel:0,waterSplashEvent:0,isSkimmingWater:!1,inThermalStrength:0,ridingPlatformLabel:"",lastImpactSpeedKmh:0,lastImpactLabel:"",lastImpactTier:"none",lastFaultTriggered:"",destabLevel:0,desyncMotorIdx:-1,propIntegrityPct:100,turtleActive:!1,faults:{motorFaults:["ok","ok","ok","ok"],armCracked:[!1,!1,!1,!1],gyroFault:!1,rcLatencyFault:!1,shiftedLipoX:0,camTiltOffsetDeg:0,camRollOffsetDeg:0,vtxGlitchLevel:0,onFire:!1,powerCut:!1,waterlogged:!1,labels:[],hasAnyDamage:!1,lastHitZone:"none",lastHitFlash:0}})}getAircraftSpec(){return va[this.config.aircraftId]}configureWorldEnvironment(t,e,i,n){this.worldBounds={...t},this.thermalZones=e,this.useMegaparkMicroclimate=i,n&&this.pilotHomePos.copy(n)}applyBoostImpulse(t,e){const i=t.clone().normalize(),n=this.velocity.dot(i),s=Math.max(n+e*.65,e*1.45),a=Math.max(6,s-n);this.velocity.addScaledVector(i,Math.min(a,e*1.1)),this.velocity.y=Math.max(this.velocity.y,i.y*e*.4+2.2),this.batterySoC=Math.min(1,this.batterySoC+.14)}setAircraft(t){const e=va[t];return this.config.aircraftId=t,this.config.cells=e.defaultCells,this.config.kv=e.defaultKv,this.config.propPitchInch=e.defaultPitchInch,this.config.camTiltDeg=e.defaultCamTiltDeg,this.config.maxRateDegSec=e.defaultMaxRateDegSec,this.config.centerSensDegSec=e.kind==="fixed_wing"?140:190,this.config.rateExpo=e.kind==="fixed_wing"?.36:.48,this.telemetry.vehicleKind=e.kind,e}reset(t=new x(0,.56,0),e=0,i=!1){this.position.copy(t),this.quaternion.setFromEuler(new qe(0,e,0,"YXZ")),this.omegaBody.set(0,0,0),this.motorOmega=[0,0,0,0],this.planeThrustCurrentN=0,this.pidIntegral.set(0,0,0),this.prevOmegaBody.set(0,0,0),this.filteredDOmega.set(0,0,0),this.prevStickRate.set(0,0,0),this.prevThrottle=0,this.throttleDerivLpf=0,this.batterySoC=1,this.turtleTimer=0,this.vtolTargetForward=!1,this.vtolTiltBlend=0,this.airbrakeActive=!1,this.airbrakeAmount=0,this.wasSupersonic=!1,this.clearAllDamage();const n=this.getAircraftSpec();if(n.kind==="fixed_wing"&&(i||t.y>4)){const s=new x(0,0,-1).applyQuaternion(this.quaternion);this.velocity.copy(s).multiplyScalar(n.cruiseSpeedMps??28),this.planeThrustCurrentN=(n.maxThrustN??26)*.42}else this.velocity.set(0,0,0)}repairInAir(){const t=this.destabTimer>.02||this.vtxImpactGlitchTimer>.02||this.telemetry.faults.hasAnyDamage||this.waterlogged;return this.clearAllDamage(),this.omegaBody.multiplyScalar(.35),this.pidIntegral.set(0,0,0),this.batterySoC=1,this.position.y<1.1&&(this.position.y=Math.max(this.position.y,1.4),this.velocity.y=Math.max(this.velocity.y,2.2)),t}triggerTurtleFlip(){return this._upWorld.set(0,1,0).applyQuaternion(this.quaternion).y>.35?!1:(this.turtleTimer=.42,this.omegaBody.z+=(this.omegaBody.z>=0?1:-1)*14.5,this.velocity.y=Math.max(this.velocity.y,2.8),this.position.y+=.14,!0)}clearAllDamage(){this.destabTimer=0,this.vtxImpactGlitchTimer=0,this.crashBiasTorque.set(0,0,0),this.lastHitZone="none",this.lastHitFlashTimer=0,this.motorFaults=["ok","ok","ok","ok"],this.armCracked=[!1,!1,!1,!1],this.gyroFault=!1,this.rcLatencyFault=!1,this.shiftedLipoX=0,this.camTiltOffsetDeg=0,this.camRollOffsetDeg=0,this.onFire=!1,this.powerCut=!1,this.waterlogged=!1}triggerImpact(t,e,i){const n=Math.max(0,-t.dot(i)),s=t.length(),a=Math.sqrt(Math.max(0,s*s-n*n)),c=(n+a*.14)*3.6;if(c<16||this.lastImpactCooldown>0)return;this.lastImpactCooldown=.4;let h="light";c>=125?h="catastrophic":c>=85?h="severe":c>=46&&(h="medium");const l=Q.clamp((c-16)/100,.12,1),u=i.clone().negate().applyQuaternion(this.quaternion.clone().invert()).normalize();let f=0,d=-1/0;for(let D=0;D<4;D++){const C=this.hubPositionsM[D].clone().normalize().dot(u);C>d&&(d=C,f=D)}let p=["m1","m2","m3","m4"][f];u.y>.62?p="top_lipo":u.y<-.68?p="belly_fc":u.z<-.68&&(p="front_fpv"),this.lastHitZone=p,this.lastHitFlashTimer=.55;const v=this.getAircraftSpec(),g=v.kind==="fixed_wing"?.45:1,m=(2.8+l*7.2)*g,b=u.z>=0?1:-1,w=u.x>=0?-1:1;this.omegaBody.x+=b*m*(.35+Math.random()*.35),this.omegaBody.z+=w*m*(.35+Math.random()*.35),this.omegaBody.y+=(Math.random()<.5?-1:1)*m*(.2+Math.random()*.25);const S=h==="light"?.32:h==="medium"?.6:h==="severe"?.9:1.15;this.destabTimer=Math.min(1.15,Math.max(this.destabTimer,S)),this.destabPeakDuration=Math.max(.35,this.destabTimer),this.crashBiasTorque.set((Math.random()-.5)*.11*l,(Math.random()-.5)*.06*l,(Math.random()-.5)*.11*l),c>=30&&(this.vtxImpactGlitchTimer=Math.max(this.vtxImpactGlitchTimer,.35+l*.55));let B=h==="light"?"Roce ligero":h==="medium"?"Sacudida + Glitch VTX":"Rebote fuerte + Estática VTX";this.config.damageMode==="realistic"&&h!=="light"&&(p==="top_lipo"?(this.shiftedLipoX=Q.clamp(this.shiftedLipoX+(Math.random()<.5?-.8:.8),-1.2,1.2),B="LiPo desplazada (CG descentrado)",h==="catastrophic"&&(this.onFire=!0,B="¡FUEGO LIPO 6S! Pulsa [F]")):p==="front_fpv"?(this.camTiltOffsetDeg=Q.clamp(this.camTiltOffsetDeg+(Math.random()-.5)*20,-18,18),this.camRollOffsetDeg=Q.clamp(this.camRollOffsetDeg+(Math.random()-.5)*26,-20,20),B="Cámara FPV torcida"):p==="belly_fc"?(this.gyroFault=!0,B="Ruido en Giroscopio IMU"):v.kind==="quad"?h==="medium"?this.motorFaults[f]==="ok"?(this.motorFaults[f]="bent_prop",B=`Hélice M${f+1} doblada`):(this.motorFaults[f]="weak_motor",B=`Motor M${f+1} debilitado`):h==="severe"?(this.armCracked[f]=!0,this.motorFaults[f]=Math.random()<.5?"severed_wire":"weak_motor",B=this.motorFaults[f]==="severed_wire"?`Brazo M${f+1} + Fase cortada!`:`Brazo M${f+1} fisurado`):(this.armCracked[f]=!0,this.motorFaults[f]="dead_motor",Math.random()<.45&&(this.onFire=!0),B=this.onFire?`¡M${f+1} MUERTO + FUEGO ESC!`:`¡Motor M${f+1} deshabilitado!`):(this.shiftedLipoX=Q.clamp(this.shiftedLipoX+(Math.random()-.5)*1.1,-1,1),h==="catastrophic"?(this.onFire=!0,B="¡SOBRECALENTAMIENTO TURBINA! [F]"):B="Ala desalineada (Trim afectado)")),c>this.telemetry.lastImpactSpeedKmh&&(this.telemetry.lastImpactSpeedKmh=c,this.telemetry.lastImpactLabel=e,this.telemetry.lastImpactTier=h,this.telemetry.lastFaultTriggered=B)}getMassKg(){const t=this.getAircraftSpec();if(t.kind==="fixed_wing")return this.config.cells===6?t.massKg:t.massKg*.92;const e=this.config.cells===6?1:.925;return t.massKg*e}step(t,e,i,n,s){const a=Math.min(t,.05),r=10,c=a/r;this.telemetry.lastImpactSpeedKmh=0,this.telemetry.lastImpactLabel="",this.telemetry.lastImpactTier="none",this.telemetry.lastFaultTriggered="",this.telemetry.waterSplashEvent=0,this.telemetry.sonicBoomEvent=!1,this.telemetry.ridingPlatformLabel="";for(let h=0;h<r;h++)this.simTime+=c,this.stepSingle(c,e,i,n,s);this.rfCheckAccum+=a,this.rfCheckAccum>=.065&&(this.rfCheckAccum=0,this.updateRfPropagation(i))}updateRfPropagation(t){const e=this.position.distanceTo(this.pilotHomePos),i=t.countRfOcclusions(this.pilotHomePos,this.position),n=20*Math.log10(Math.max(1,e)),s=i*11.5,a=Q.clamp(-34-n*.72-s,-108,-32),r=Q.clamp((a+104)/68,0,1),c=Math.round(r*100),h=Math.round(Q.clamp(100-Math.max(0,(e-160)*.14)-i*4.5,42,100)),l=Q.clamp(50*Math.pow(r,.85),4.2,50);let u=0;this.config.gogglesRfMode!=="clean"&&(u=Q.clamp((.68-r)/.62,0,.92),i>=2&&(u=Math.max(u,.22*i)),u=Math.min(.95,u)),this.telemetry.vtxSignalPct=c,this.telemetry.rssiDbm=Math.round(a),this.telemetry.linkQualityPct=h,this.telemetry.vtxBitrateMbps=Math.round(l*10)/10,this.telemetry.rfOcclusions=i,this.telemetry.rfGlitchLevel=u}evaluateActualRateDeg(t,e,i,n){const s=e??this.config.maxRateDegSec,a=Math.min(s,i??this.config.centerSensDegSec),r=n??this.config.rateExpo,c=Math.abs(t),h=c*(Math.pow(c,3)*r+c*(1-r));return a*t+(s-a)*Math.sign(t)*h}actualRatesRad(t,e,i,n){return Q.degToRad(this.evaluateActualRateDeg(t,e,i,n))}computeWindAndMicroclimate(t,e){const i=this.config.windSpeedMps;if(i<=.01)e.set(0,0,0);else{const n=.65+.14*Math.sin(t*.17),s=i*(1+.16*Math.sin(t*.83)+.1*Math.cos(t*1.97)+.05*Math.sin(t*4.3)),a=i*.05*Math.sin(t*1.41+1.2);e.set(Math.sin(n)*s,a,Math.cos(n)*s)}if(this.activeThermalLiftMps=0,this.useMegaparkMicroclimate){const n=Math.hypot(this.position.x+124,this.position.z+64);if(n<14&&this.position.y>40&&this.position.y<135){const s=(1-n/14)*5.2;e.y+=s,this.activeThermalLiftMps=Math.max(this.activeThermalLiftMps,s)}Math.abs(this.position.z+194)<14&&this.position.x>-68&&this.position.x<35&&this.position.y<42&&(e.y+=Math.sin(t*7.5+this.position.x*.3)*2.4,e.z+=2.2);for(let s=0;s<this.turbinePositions.length;s++){const[a,r,c]=this.turbinePositions[s],h=this.position.x-a,l=this.position.y-r,u=this.position.z-c,f=h*h+l*l+u*u;if(f<24*24){const d=(1-Math.sqrt(f)/24)*(2.5+i*.45);e.x+=Math.sin(t*19+s)*d,e.y+=Math.cos(t*15+s)*d}}}for(let n=0;n<this.thermalZones.length;n++){const s=this.thermalZones[n];if(this.position.y<s.minY||this.position.y>s.maxY)continue;const a=Math.hypot(this.position.x-s.x,this.position.z-s.z);if(a<s.radius){const r=1-Math.pow(a/s.radius,1.6),c=this.position.y>s.maxY-14?Math.max(0,(s.maxY-this.position.y)/14):1,h=s.updraftMps*r*c;if(e.y+=h,a>1.5){const l=r*1.4;e.x+=-(this.position.z-s.z)/a*l,e.z+=(this.position.x-s.x)/a*l}h>this.activeThermalLiftMps&&(this.activeThermalLiftMps=h)}}return e}stepSingle(t,e,i,n,s){const a=this.getAircraftSpec(),r=this.getMassKg(),[c,h,l]=a.inertia;this.lastImpactCooldown>0&&(this.lastImpactCooldown=Math.max(0,this.lastImpactCooldown-t)),this.lastHitFlashTimer>0&&(this.lastHitFlashTimer=Math.max(0,this.lastHitFlashTimer-t)),this.destabTimer>0&&(this.destabTimer=Math.max(0,this.destabTimer-t)),this.vtxImpactGlitchTimer>0&&(this.vtxImpactGlitchTimer=Math.max(0,this.vtxImpactGlitchTimer-t)),this.turtleTimer>0&&(this.turtleTimer=Math.max(0,this.turtleTimer-t)),this.waterSplashCooldown>0&&(this.waterSplashCooldown=Math.max(0,this.waterSplashCooldown-t));const u=this.destabTimer>0?Q.clamp(this.destabTimer/this.destabPeakDuration,0,1):0,f=this._rotMatrix.makeRotationFromQuaternion(this.quaternion),d=this._invQuat.copy(this.quaternion).invert(),p=this._eulerYXZ.setFromQuaternion(this.quaternion,"YXZ"),v=this._upWorld.set(0,1,0).applyQuaternion(this.quaternion).y,g=this.computeWindAndMicroclimate(this.simTime,this._windWorld),m=this._relAirVelWorld.copy(this.velocity).sub(g),b=this._relAirVelBody.copy(m).applyQuaternion(d),w=this._netForceBody.set(0,0,0),S=this._netTorqueBody.set(0,0,0);this._liftBody.set(0,0,0);const D=(3.6+.6*this.batterySoC)*this.config.cells,C=this.config.cells===6?.024:.02;let I=0,T=.8,_=0,P=0,O=0,N=0,Y=1;if(a.kind==="fixed_wing"){const R=Math.max(0,-b.z),E=b.length(),W=.5*this.airDensity*E*E,et=a.wingAreaM2??.34,ot=a.wingSpanM??1.28,nt=ot*ot/et,Ct=Math.max(.15,this.position.y-.35),pt=Q.clamp(1+.24*Math.exp(-Ct/(ot*.65)),1,1.24);Y=pt;const mt=this.armed&&!this.powerCut&&!this.waterlogged,Yt=this.config.kv/a.defaultKv,lt=this.config.cells===6?1:.72,St=(a.maxThrustN??27.5)*Yt*lt;let Pt=mt?e.throttle:0;mt&&this.flightMode==="angle"&&this.position.y>2&&R<16&&(Pt=Math.max(Pt,.38));const Ut=Pt<.7?Pt*.82:.574+(Pt-.7)/.3*.426,bt=mt?St*Ut:0,Ht=bt>this.planeThrustCurrentN?.14:.22;this.planeThrustCurrentN=Q.lerp(this.planeThrustCurrentN,bt,Math.min(1,t/Ht)),I=this.planeThrustCurrentN,w.z-=I;const Nt=St>0?this.planeThrustCurrentN/St:0,oe=mt?4200+Nt*38500:0;this.telemetry.motorRpms[0]=oe,this.telemetry.motorRpms[1]=oe*.99,this.telemetry.motorRpms[2]=0,this.telemetry.motorRpms[3]=0,this.telemetry.motorThrustsN[0]=I*.5,this.telemetry.motorThrustsN[1]=I*.5,this.telemetry.motorThrustsN[2]=0,this.telemetry.motorThrustsN[3]=0,this.telemetry.afterburnerLevel=mt?Q.smoothstep(Pt,.62,.96):0,T=mt?4.5+Math.pow(Nt,1.9)*108:.8,this.airbrakeAmount=Q.lerp(this.airbrakeAmount,this.airbrakeActive?1:0,Math.min(1,t*6)),this.telemetry.airbrakeAmount=this.airbrakeAmount,this.telemetry.vtolTiltBlend=1;const z=R>1.5?Math.atan2(-b.y,Math.max(1.2,R)):0,gt=R>1.5?Math.atan2(b.x,Math.max(1.2,R)):0,tt=Q.degToRad(19.5+this.airbrakeAmount*3),st=Math.abs(z),Mt=this.airbrakeAmount*.42;let vt=0;if(st<=tt)vt=.24+Mt+4.7*z;else{const Ae=Q.smoothstep(st,tt,Q.degToRad(34));O=Ae*Q.clamp(E/12,.2,1);const le=.24+Mt+4.7*Math.sign(z)*tt,ri=Math.sin(2*z)*.95;vt=Q.lerp(le,ri,Ae)}const kt=W*et*vt*pt;N=kt;const pe=Math.cos(z),Se=Math.sin(z),ne=kt*pe,Ue=-kt*Se;w.y+=ne,w.z+=Ue,this._liftBody.set(0,ne,Ue);const De=.029+this.airbrakeAmount*.16,hn=vt*vt/(Math.PI*nt*.82*pt),ai=O*.42,Wi=De+hn+ai,Xi=W*et*Wi;E>.2?this._dragBody.copy(b).multiplyScalar(-Xi/E):this._dragBody.set(0,0,0);const dn=-1.65*gt,Ci=W*et*dn;this._dragBody.x+=Ci,this._dragBody.y-=.5*this.airDensity*(et*.85)*b.y*Math.abs(b.y),w.add(this._dragBody);const pi=Math.min(this.config.maxRateDegSec,440),mi=Math.min(this.config.centerSensDegSec,150),Ri=this.config.rateExpo,Pi=Q.clamp(1.18-E/75*.34,.72,1.15),Li=-this.actualRatesRad(e.pitch,pi*.78,mi*.85,Ri)*Pi,Ot=-this.actualRatesRad(e.roll,pi*1.12,mi*1.1,Ri)*Pi,ve=-this.actualRatesRad(e.yaw,pi*.58,mi*.7,Ri)*Pi,A=Q.degToRad(58),G=Q.degToRad(36),q=-e.pitch*G,K=-e.roll*A,k=Q.clamp((q-p.x)*4.8,-3.8,3.8),ct=Q.clamp((K-p.z)*5.6,-5.2,5.2);let ht=Li,_t=Ot,Tt=ve;const Ft=-Math.sin(p.z),Lt=R>8&&v>.15?-Ft*(1.25/Math.max(1,R*.055))*Q.clamp(v,0,1):0;if(this.flightMode==="angle")ht=k,_t=ct,Tt=Q.clamp(ve+Lt,-3.5,3.5);else if(this.flightMode==="horizon"){const Ae=Math.max(Math.abs(e.pitch),Math.abs(e.roll)),le=Q.smoothstep(Ae,.52,.9);ht=Q.lerp(k,Li,le),_t=Q.lerp(ct,Ot,le),Tt=Q.clamp(ve+Lt*(1-le*.65),-4.2,4.2)}else Tt=Q.clamp(ve+Lt*.35,-4.8,4.8);this.flightMode==="angle"&&O>.1&&(ht-=O*1.4),this._cmdVec.set(ht,Tt,_t),this.telemetry.setpointRadSec.copy(this._cmdVec);const wt=Q.clamp(E/16,.18,1.35),Wt=mt?.35+Nt*.55:.08,Zt=Math.min(1.4,wt+Wt*.45)*(1-u*.3),te=this._err.copy(this._cmdVec).sub(this.omegaBody),me=this.config.pid.p,$t=this.config.pid.d,Rt=Q.clamp((te.x*.42*me-this.omegaBody.x*.045*$t)*Zt,-1.65,1.65),Ne=Q.clamp((te.z*.46*me-this.omegaBody.z*.042*$t)*Zt,-1.85,1.85),Kt=Q.clamp((te.y*.36*me-this.omegaBody.y*.055*$t)*Zt,-1.35,1.35);S.x+=Rt,S.y+=Kt,S.z+=Ne;const ye=Q.clamp(W*et*.0085,0,.38);S.x-=z*ye*.72,S.y-=gt*ye*1.15,Math.abs(this.shiftedLipoX)>.05&&(S.z-=this.shiftedLipoX*.14),this.telemetry.aileronDeflect=Q.lerp(this.telemetry.aileronDeflect,e.roll,Math.min(1,t*24)),this.telemetry.elevatorDeflect=Q.lerp(this.telemetry.elevatorDeflect,e.pitch,Math.min(1,t*24)),this.telemetry.rudderDeflect=Q.lerp(this.telemetry.rudderDeflect,e.yaw,Math.min(1,t*24)),this.position.y<.72&&mt&&R>7.5&&e.pitch<-.05&&(w.y+=r*9.81*.42*-e.pitch),u>.01&&S.addScaledVector(this.crashBiasTorque,u),S.x-=.014*this.omegaBody.x,S.y-=.018*this.omegaBody.y,S.z-=.012*this.omegaBody.z}else{this.telemetry.aileronDeflect=0,this.telemetry.elevatorDeflect=0,this.telemetry.rudderDeflect=0,this.telemetry.afterburnerLevel=0;const R=this.config.maxRateDegSec,E=this.config.centerSensDegSec,W=this.config.rateExpo,et=Q.degToRad(50),ot=7.2,nt=-this.actualRatesRad(e.pitch,R,E,W),Ct=-this.actualRatesRad(e.roll,R,E,W),pt=-this.actualRatesRad(e.yaw,Math.min(R*.85,580),E*.95,W*.88),mt=-Math.sin(p.z);let Yt=pt;if(this.flightMode==="acro"){if(this.fpvAngleMix&&v>.2){const Ot=Math.sin(Q.degToRad(this.config.camTiltDeg)),ve=1-Q.smoothstep(Math.abs(e.roll),.72,.98)*.6,A=Ct*(.62+Ot*.5)*ve,G=-mt*2.1*Q.clamp(v,0,1);Yt=Q.clamp(pt+A+G,-6.5,6.5)}}else{const Ot=pt+(this.fpvAngleMix?-e.roll*3.4:0),ve=this.fpvAngleMix?-mt*2.1:0;Yt=Q.clamp(Ot+ve*.5,-5.8,5.8)}const lt=Q.degToRad(R),St=-e.pitch*et,Pt=-e.roll*et,Ut=Q.clamp((St-p.x)*ot,-lt,lt),bt=Q.clamp((Pt-p.z)*ot,-lt,lt);let Ht=nt,Nt=Ct;if(this.flightMode==="angle")Ht=Ut,Nt=bt;else if(this.flightMode==="horizon"){const Ot=Math.max(Math.abs(e.pitch),Math.abs(e.roll)),ve=Q.smoothstep(Ot,.48,.88);Ht=Q.lerp(Ut,nt,ve),Nt=Q.lerp(bt,Ct,ve)}const oe=[0,0,0,0],z=(e.throttle-this.prevThrottle)/t;this.prevThrottle=e.throttle,this.throttleDerivLpf=Q.lerp(this.throttleDerivLpf,z,Math.min(1,t*18));const gt=1+Q.clamp(Math.abs(this.throttleDerivLpf)*.36,0,1.45),tt=Q.clamp(this.throttleDerivLpf*.036,-.03,.1),st=this.armed&&!this.powerCut&&!this.waterlogged;if(this._cmdVec.set(Ht,Yt,Nt),this.telemetry.setpointRadSec.copy(this._cmdVec),st){const Ot=u+(this.gyroFault?.45:0),ve=Ot>.01?this._gyroShock.set(Math.sin(this.simTime*28)*2.4*Ot,Math.cos(this.simTime*22)*1.6*Ot,Math.sin(this.simTime*33+1.1)*2.4*Ot):this._gyroShock.set(0,0,0),A=this._err.copy(this._cmdVec).sub(this.omegaBody).add(ve),G=this._rawDOmega.copy(this.omegaBody).sub(this.prevOmegaBody).divideScalar(t);this.prevOmegaBody.copy(this.omegaBody),this.filteredDOmega.lerp(G,Math.min(1,t*125));const q=this._dStick.copy(this._cmdVec).sub(this.prevStickRate).divideScalar(t);this.prevStickRate.copy(this._cmdVec);const K=Math.max(0,1-Math.abs(Ht)/2.4),k=Math.max(0,1-Math.abs(Yt)/2.2),ct=Math.max(0,1-Math.abs(Nt)/2.4);this.pidIntegral.x=Q.clamp(this.pidIntegral.x+A.x*t*K*gt,-.26,.26),this.pidIntegral.y=Q.clamp(this.pidIntegral.y+A.y*t*k,-.24,.24),this.pidIntegral.z=Q.clamp(this.pidIntegral.z+A.z*t*ct*gt,-.26,.26);const ht=1-u*.28,_t=this.config.pid.p,Tt=this.config.pid.i,Ft=this.config.pid.d,Lt=this.config.pid.ff,wt=.088*ht*_t,Wt=.13*ht*Tt,Zt=.0034*(1-u*.35)*Ft,te=.0024*Lt,me=.135*ht*_t,$t=.14*ht*Tt,Rt=.0021*(1-u*.3)*Ft,Ne=.0018*Lt,Kt=Q.clamp(wt*A.x+Wt*this.pidIntegral.x-Zt*this.filteredDOmega.x+te*q.x,-.48,.48),ye=Q.clamp(wt*A.z+Wt*this.pidIntegral.z-Zt*this.filteredDOmega.z+te*q.z,-.48,.48),Ae=Q.clamp(me*A.y+$t*this.pidIntegral.y-Rt*this.filteredDOmega.y+Ne*q.y,-.34,.34),le=.006,ri=Q.clamp(e.throttle+tt,0,1);let ae=le+Math.pow(ri,1.82)*(1-le);if(this.dynamicThrottle&&this.flightMode!=="acro"){const Ie=Math.abs(e.throttle-.33)<.025;if(v>.35&&Ie){const Yi=(this.config.cells===6?63:34)*a.thrustScale,zl=r*9.81/Math.max(8,Yi);ae=Q.clamp(zl/Math.max(.55,v)-this.velocity.y*.028,le,.78)}}const Ge=[-Kt+ye,+Kt+ye,-Kt-ye,+Kt-ye],li=[+Ae,-Ae,-Ae,+Ae];let Ce=1/0,Ve=-1/0;for(const Ie of Ge)Ie<Ce&&(Ce=Ie),Ie>Ve&&(Ve=Ie);const $e=Ve-Ce,ss=$e>.88?.88/$e:1,Ba=[0,0,0,0];let os=1/0,as=-1/0;for(let Ie=0;Ie<4;Ie++){const Yi=ae+Ge[Ie]*ss+li[Ie];Ba[Ie]=Yi,Yi<os&&(os=Yi),Yi>as&&(as=Yi)}let Js=0;as>1?Js=1-as:os<le&&(Js=le-os);for(let Ie=0;Ie<4;Ie++)oe[Ie]=Q.clamp(Ba[Ie]+Js,le,1)}else this.pidIntegral.set(0,0,0);const Mt=[0,0,0,0];for(let Ot=0;Ot<4;Ot++){let ve=st?Math.sqrt(oe[Ot]):0;this.motorFaults[Ot]==="dead_motor"||this.motorFaults[Ot]==="severed_wire"?ve=0:this.motorFaults[Ot]==="weak_motor"&&(ve*=.62),Mt[Ot]=ve}const kt=this.config.kv*D*.92*Math.PI*2/60;for(let Ot=0;Ot<4;Ot++)if(st){const ve=Mt[Ot],A=this.motorOmega[Ot]/Math.max(1,kt),G=Math.max(0,ve-A)*42,q=Math.pow(A,2.75)*(this.config.cells===6?42:29)*(this.config.propPitchInch/4.6)*a.thrustScale;T+=G+q}T=Math.min(T,175);const pe=Math.min(D*.19,T*C),Se=D-pe,ne=Math.max(.06,this.position.y-.34),Ue=Math.max(0,v),De=a.propRadiusM,Hi=Math.PI*De*De,hn=De*2.1,ai=Math.pow(hn/(4*ne),2)*Ue;Y=1/Math.max(.76,1-Math.min(.24,ai));const Wi=this.config.kv*Se*.92*Math.PI*2/60,Xi=this.config.propPitchInch/4.6,dn=.0342*Xi*a.thrustScale,Ci=.0058*Math.pow(Xi,1.15)*a.thrustScale;for(let Ot=0;Ot<4;Ot++){const A=(st?Mt[Ot]*Wi:0)-this.motorOmega[Ot],G=st?A>=0?.021:.03:.2;this.motorOmega[Ot]=Math.max(0,this.motorOmega[Ot]+A/G*t);const q=this.motorOmega[Ot];if(this.telemetry.motorRpms[Ot]=q*60/(Math.PI*2),q<5){this.telemetry.motorThrustsN[Ot]=0,this.telemetry.motorVrs[Ot]=0;continue}const K=this._hubRotVel.crossVectors(this.omegaBody,this.hubPositionsM[Ot]),k=this._vHub.copy(b).add(K),ct=k.y,ht=Math.hypot(k.x,k.z),_t=q*De,Tt=.5*this.airDensity*Hi*_t*_t*dn,Ft=Math.max(.25,Math.sqrt(Tt/(2*this.airDensity*Hi)));let Lt=1,wt=0,Wt=0;this.motorFaults[Ot]==="bent_prop"&&(Lt*=.74),this.armCracked[Ot]&&(Lt*=.88);const Zt=ct/Ft,te=ht/Ft;if(te>.22&&(Wt=.2*(1-Math.exp(-.58*(te-.22))),Lt+=Wt),Zt>0){const li=ct/Math.max(8,_t*.36);Lt*=Math.max(.34,1-.4*li)}else if(Zt>-1.85&&Zt<-.35&&te<1.32){const li=Math.exp(-Math.pow((Zt+1.02)/.46,2)),Ce=Math.max(0,1-te/1.32);wt=li*Ce;const Ve=this.simTime*36+Ot*1.85,$e=.65*Math.sin(Ve)+.35*Math.cos(Ve*1.73+Ot);Lt*=1-wt*.18+wt*.1*$e}else Zt<=-1.85&&(Lt*=1.12);const me=Math.max(0,Tt*Lt*Y);this.telemetry.motorThrustsN[Ot]=me,this.telemetry.motorVrs[Ot]=wt,I+=me,_+=Wt,wt>P&&(P=wt),w.y+=me;const $t=14e-6*q,Rt=-k.x*$t,Ne=-k.z*$t;w.x+=Rt,w.z+=Ne;const Kt=this.hubPositionsM[Ot],ye=this._fRotor.set(Rt,me,Ne);S.add(this._crossTmp.crossVectors(Kt,ye));const Ae=ht/Math.max(12,_t),le=.0085*me*Ae;ht>.6&&(S.x+=-k.z/ht*le,S.z+=k.x/ht*le);const ri=.5*this.airDensity*Hi*_t*_t*De*Ci,ae=this.rotorInertia*(A/G)*.58;S.y+=this.yawSigns[Ot]*(ri+ae);const Ge=this._hRotor.set(0,this.rotorInertia*this.yawSigns[Ot]*q,0);S.add(this._crossTmp.crossVectors(this.omegaBody,Ge).negate())}Math.abs(this.shiftedLipoX)>.05&&(S.z-=this.shiftedLipoX*.048*r*9.81);const pi=a.dragScale,mi=.0064*pi,Ri=.025*pi,Pi=.0072*pi,Li=this._dragBody.set(-.5*this.airDensity*mi*b.x*Math.abs(b.x),-.5*this.airDensity*Ri*b.y*Math.abs(b.y),-.5*this.airDensity*Pi*b.z*Math.abs(b.z));w.add(Li),S.x+=Li.z*.011,S.z-=Li.x*.011,u>.01&&S.addScaledVector(this.crashBiasTorque,u),S.x-=.0011*this.omegaBody.x*Math.abs(this.omegaBody.x)+35e-5*this.omegaBody.x,S.y-=.0014*this.omegaBody.y*Math.abs(this.omegaBody.y)+5e-4*this.omegaBody.y,S.z-=.0011*this.omegaBody.z*Math.abs(this.omegaBody.z)+35e-5*this.omegaBody.z}T=Math.min(T,175);const J=Math.min(D*.19,T*C),j=D-J;this.batterySoC=Math.max(.35,this.batterySoC-T*t*12e-6);const it=this._iw.set(c*this.omegaBody.x,h*this.omegaBody.y,l*this.omegaBody.z),Z=this._omegaCrossIw.crossVectors(this.omegaBody,it),ut=this._alphaBody.set((S.x-Z.x)/c,(S.y-Z.y)/h,(S.z-Z.z)/l);this.omegaBody.addScaledVector(ut,t),this.omegaBody.clampScalar(-34,34);const M=this.omegaBody.length();if(M>1e-6){const R=this._axisTmp.copy(this.omegaBody).divideScalar(M);this._dq.setFromAxisAngle(R,M*t),this.quaternion.multiply(this._dq).normalize()}const F=this._forceWorld.copy(w).applyMatrix4(f),H=this.activeThermalLiftMps>.2?Math.max(0,(this.activeThermalLiftMps-this.velocity.y)*(a.kind==="fixed_wing"?1.45:1.85)):0,dt=this._accelWorld.set(F.x/r,F.y/r-9.81+Math.min(18,H),F.z/r);this.velocity.addScaledVector(dt,t),this.position.addScaledVector(this.velocity,t);let $=!1,at=!1;for(let R=0;R<s.length;R++){const E=s[R];if(this.position.x>E.minX&&this.position.x<E.maxX&&this.position.z>E.minZ&&this.position.z<E.maxZ&&this.position.y<E.surfaceY+.52){$=!0;const W=Math.hypot(this.velocity.x,this.velocity.z)*3.6;this.position.y<E.surfaceY+.28?(this.position.y=E.surfaceY+.28,W>32?(at=!0,this.velocity.y<0&&(this.velocity.y=Math.abs(this.velocity.y)*.42+1.1),this.velocity.x*=Math.pow(.82,t),this.velocity.z*=Math.pow(.82,t),this.waterSplashCooldown<=0&&(this.telemetry.waterSplashEvent=Math.max(this.telemetry.waterSplashEvent,.7),this.waterSplashCooldown=.14)):(this.velocity.multiplyScalar(Math.pow(.08,t)),this.velocity.y<0&&(this.velocity.y=0),this.waterSplashCooldown<=0&&(this.telemetry.waterSplashEvent=1,this.waterSplashCooldown=.45),this.config.damageMode==="realistic"&&(this.waterlogged=!0,this.telemetry.lastFaultTriggered="¡ESC MOJADO EN AGUA! Pulsa [F]"))):W>25&&this.waterSplashCooldown<=0&&(at=!0,this.telemetry.waterSplashEvent=.45,this.waterSplashCooldown=.18);break}}this.telemetry.isSkimmingWater=at,this.telemetry.inThermalStrength=Q.clamp(this.activeThermalLiftMps/12,0,1);const At=Math.abs(this.position.x)<1.8&&Math.abs(this.position.z)<1.8,xt=At?.56:.28;if(!$&&this.position.y<xt){this.position.y=xt;const R=this._preVel.copy(this.velocity),E=Math.abs(this.velocity.y),W=this._upWorld.set(0,1,0).applyQuaternion(this.quaternion).y;if(a.kind==="fixed_wing"){this.armed&&(E>6.2||W<.25)&&this.triggerImpact(R,"Pista / Suelo",this._normalWorld.set(0,1,0)),this.velocity.y<-3.2?this.velocity.y=-this.velocity.y*.28:this.velocity.y<0&&(this.velocity.y=0);const et=this._forwardWorld.set(0,0,-1).applyQuaternion(this.quaternion);et.y=0,et.lengthSq()>.01&&et.normalize();const ot=this.velocity.x*et.x+this.velocity.z*et.z,nt=this.velocity.x-et.x*ot,Ct=this.velocity.z-et.z*ot,pt=this.armed&&e.throttle>.1?.94:.45,mt=ot*Math.pow(pt,t);this.velocity.x=et.x*mt+nt*Math.pow(.05,t),this.velocity.z=et.z*mt+Ct*Math.pow(.05,t),W>.35&&(this._flatEuler.set(Math.max(-.08,Math.min(.18,p.x)),p.y,0,"YXZ"),this._flatQuat.setFromEuler(this._flatEuler),this.quaternion.slerp(this._flatQuat,Math.min(1,10*t)))}else{this.armed&&(E>4.4||W<.15&&R.length()>4.8)&&this.triggerImpact(R,"Suelo",this._normalWorld.set(0,1,0)),this.velocity.y<-2.4?(this.velocity.y=-this.velocity.y*.34,this.omegaBody.x+=Q.clamp(-b.z*.24,-5.2,5.2),this.omegaBody.z+=Q.clamp(b.x*.24,-5.2,5.2)):this.velocity.y<0&&(this.velocity.y=0);const et=At?.14:.12;this.velocity.x*=Math.pow(et,t),this.velocity.z*=Math.pow(et,t),u<.15&&this.turtleTimer<=0&&this.omegaBody.multiplyScalar(Math.pow(.06,t)),!this.armed&&W>.35&&(this._flatEuler.set(0,p.y,0,"YXZ"),this._flatQuat.setFromEuler(this._flatEuler),this.quaternion.slerp(this._flatQuat,Math.min(1,12*t)))}}const Dt=a.kind==="fixed_wing"?.56:.36,zt=i.queryPoint(this.position.x,this.position.z,Dt+.5);for(let R=0;R<zt.length;R++)this.resolveAabbCollision(zt[R],Dt,null,t);for(let R=0;R<n.length;R++)this.resolveAabbCollision(n[R],Dt,n[R],t);this.position.x=Q.clamp(this.position.x,this.worldBounds.minX,this.worldBounds.maxX),this.position.z=Q.clamp(this.position.z,this.worldBounds.minZ,this.worldBounds.maxZ),this.position.y=Math.min(this.position.y,this.worldBounds.maxY);const Gt=b.length(),re=-b.z,Jt=Gt>.6?Math.atan2(-b.y,Math.max(.2,Math.abs(re))):0,ce=Gt>1.2?Math.atan2(b.x,Math.max(.5,Math.abs(re))):0,V=w.length()/(r*9.81);let xe="Laminar";at?xe="Agua / Skim":a.kind==="fixed_wing"?O>.25?xe="Pérdida (Stall)":this.airbrakeAmount>.3?xe="Aerofreno / Flaps":this.telemetry.afterburnerLevel>.25?xe="Postquemador 6S":xe="Crucero Ala Fija":P>.42?xe="Anillo Vórtices (VRS)":P>.16?xe="Propwash":_*.25>.03&&(xe="Sust. Traslacional");const Qt=Gt*3.6;Qt>=232&&!this.wasSupersonic&&a.kind==="fixed_wing"?(this.wasSupersonic=!0,this.telemetry.sonicBoomEvent=!0):Qt<208&&(this.wasSupersonic=!1);const Vt=[];let Bt=4;for(let R=0;R<4;R++)this.motorFaults[R]!=="ok"&&(Bt--,Vt.push(`M${R+1}:${this.motorFaults[R].toUpperCase()}`)),this.armCracked[R]&&Vt.push(`ARM${R+1}`);this.gyroFault&&Vt.push("GYRO NOISE"),Math.abs(this.shiftedLipoX)>.1&&Vt.push("CG SHIFT"),Math.abs(this.camRollOffsetDeg)>2&&Vt.push("CAM TILT"),this.onFire&&Vt.push("FIRE 6S"),this.waterlogged&&Vt.push("WATERLOG");const ue=Math.min(1,this.vtxImpactGlitchTimer/.85);this.telemetry.vehicleKind=a.kind,this.telemetry.airspeedKmh=Gt*3.6,this.telemetry.altitudeM=Math.max(0,this.position.y-.56),this.telemetry.verticalSpeedMps=this.velocity.y,this.telemetry.angleOfAttackDeg=Q.radToDeg(Jt),this.telemetry.slipAngleDeg=Q.radToDeg(ce),this.telemetry.gForce=this.position.y<=xt+.005&&!this.armed?1:V,this.telemetry.translationalLiftPct=Math.round(_*25),this.telemetry.groundEffectMult=Y,this.telemetry.flowRegime=xe,this.telemetry.vrsIntensity=P,this.telemetry.stallIntensity=O,this.telemetry.liftForceN=N,this.telemetry.packVoltage=j,this.telemetry.cellVoltage=j/this.config.cells,this.telemetry.voltageSag=J,this.telemetry.currentAmps=T,this.telemetry.totalThrustN=I,this.telemetry.throttlePct=Math.round(e.throttle*100),this.telemetry.destabLevel=u,this.telemetry.propIntegrityPct=Math.round(Bt/4*100),this.telemetry.turtleActive=this.turtleTimer>0,this.telemetry.gyroRadSec.copy(this.omegaBody),this.telemetry.bodyVelocityLocal.copy(b),this.telemetry.bodyDragLocal.copy(this._dragBody),this.telemetry.bodyLiftLocal.copy(this._liftBody),this.telemetry.windWorld.copy(g);const Et=this.telemetry.faults;Et.motorFaults=[...this.motorFaults],Et.armCracked=[...this.armCracked],Et.gyroFault=this.gyroFault,Et.rcLatencyFault=this.rcLatencyFault,Et.shiftedLipoX=this.shiftedLipoX,Et.camTiltOffsetDeg=this.camTiltOffsetDeg,Et.camRollOffsetDeg=this.camRollOffsetDeg,Et.vtxGlitchLevel=Math.max(ue,this.telemetry.rfGlitchLevel),Et.onFire=this.onFire,Et.powerCut=this.powerCut,Et.waterlogged=this.waterlogged,Et.labels=Vt,Et.hasAnyDamage=Vt.length>0,Et.lastHitZone=this.lastHitZone,Et.lastHitFlash=Q.clamp(this.lastHitFlashTimer/.55,0,1)}resolveAabbCollision(t,e,i,n){if(this.position.x>t.min.x-e&&this.position.x<t.max.x+e&&this.position.y>t.min.y-e&&this.position.y<t.max.y+e&&this.position.z>t.min.z-e&&this.position.z<t.max.z+e){const s=Math.abs(this.position.x-(t.min.x-e)),a=Math.abs(t.max.x+e-this.position.x),r=Math.abs(this.position.z-(t.min.z-e)),c=Math.abs(t.max.z+e-this.position.z),h=Math.abs(this.position.y-(t.min.y-e)),l=Math.abs(t.max.y+e-this.position.y);this._preVel.copy(this.velocity),i&&this._preVel.sub(i.velocity);const u=Math.min(s,a,r,c,h,l),f=this._normalWorld.set(0,1,0);u===l?(this.position.y=t.max.y+e,f.set(0,1,0),i&&i.rideable?(this.position.addScaledVector(i.velocity,n),this.velocity.x=Q.lerp(this.velocity.x,i.velocity.x,Math.min(1,14*n)),this.velocity.z=Q.lerp(this.velocity.z,i.velocity.z,Math.min(1,14*n)),this.velocity.y<0&&(this.velocity.y=0),this.telemetry.ridingPlatformLabel=t.label||"Plataforma Móvil"):(this.velocity.y<0&&(this.velocity.y=-this.velocity.y*.36),this.velocity.x*=.82,this.velocity.z*=.82)):u===h?(this.position.y=t.min.y-e,f.set(0,-1,0),this.velocity.y>0&&(this.velocity.y=-this.velocity.y*.42)):u===s?(this.position.x=t.min.x-e,f.set(-1,0,0),this.velocity.x=(i?i.velocity.x:0)-Math.abs(this._preVel.x)*.48-1.1):u===a?(this.position.x=t.max.x+e,f.set(1,0,0),this.velocity.x=(i?i.velocity.x:0)+Math.abs(this._preVel.x)*.48+1.1):u===r?(this.position.z=t.min.z-e,f.set(0,0,-1),this.velocity.z=(i?i.velocity.z:0)-Math.abs(this._preVel.z)*.48-1.1):(this.position.z=t.max.z+e,f.set(0,0,1),this.velocity.z=(i?i.velocity.z:0)+Math.abs(this._preVel.z)*.48+1.1),this.triggerImpact(this._preVel,t.label||"Obstáculo",f)}}}class y0{constructor(t,e,i,n){y(this,"currentStep",0);y(this,"stepProgress",0);y(this,"autoPlay",!0);y(this,"fastLoadingMode",!1);y(this,"explodeAmount",0);y(this,"speedMultiplier",1);y(this,"benchTestTimer",-1);y(this,"benchRpms",[0,0,0,0]);y(this,"onStepChanged");y(this,"onComplete");this.drone=t,this.sound=e,this.onStepChanged=i,this.onComplete=n,this.drone.setSnapSoundCallback((s,a)=>{a==="solder"?this.sound.playLaserSolder():a==="boot"?this.sound.playPowerOnBoot():this.sound.playPartSnap(s)})}getOverallProgress(){return Q.clamp((this.currentStep+this.stepProgress)/Le.length,0,1)}startFastLoadingSequence(){var t;this.fastLoadingMode=!0,this.autoPlay=!0,this.explodeAmount=0,this.speedMultiplier=1,this.currentStep=0,this.stepProgress=0,this.benchTestTimer=-1,this.benchRpms=[0,0,0,0],this.drone.resetSnapsForStep(0),(t=this.onStepChanged)==null||t.call(this,0)}setStep(t,e=!0){var s;const i=Q.clamp(t,0,Le.length-1);this.currentStep=i,this.stepProgress=e?0:1,this.drone.resetSnapsForStep(i);const n=Le.length-1;i===n&&e?this.triggerBenchMotorSequence():i<n&&(this.benchTestTimer=-1,this.benchRpms=[0,0,0,0]),(s=this.onStepChanged)==null||s.call(this,this.currentStep)}completeAllInstantly(t=!1){var e;this.autoPlay=!1,this.explodeAmount=0,this.currentStep=Le.length-1,this.stepProgress=1,this.benchTestTimer=-1,this.benchRpms=[0,0,0,0],this.drone.updateAssemblyState(this.currentStep,1,0,.016,t),(e=this.onStepChanged)==null||e.call(this,this.currentStep)}triggerBenchMotorSequence(){this.benchTestTimer=0,this.sound.playEscStartupMelody()}update(t,e){var r,c,h;const i=t*this.speedMultiplier,n=Le.length-1,s=this.fastLoadingMode?this.currentStep===10?1.55:this.currentStep===9?.85:.56:this.currentStep>=9?2.2:1.35;if(this.autoPlay){if(this.stepProgress+=i/s,this.currentStep===9&&this.stepProgress>.15&&this.stepProgress<.95&&this.sound.playDataPacketTick(this.stepProgress),this.stepProgress>=1)if(this.currentStep<n)this.currentStep++,this.stepProgress=0,this.drone.resetSnapsForStep(this.currentStep),this.currentStep===n?this.triggerBenchMotorSequence():this.currentStep===9?this.sound.playPowerOnBoot():this.sound.playPartSnap(this.currentStep),(r=this.onStepChanged)==null||r.call(this,this.currentStep);else{this.stepProgress=1,this.autoPlay=!1;const l=this.fastLoadingMode;if(this.fastLoadingMode=!1,(c=this.onStepChanged)==null||c.call(this,this.currentStep),l){(h=this.onComplete)==null||h.call(this);return}}}else this.stepProgress<1&&(this.stepProgress=Math.min(1,this.stepProgress+i/(this.currentStep>=9?1.8:.95)),this.currentStep===9&&this.stepProgress>.15&&this.stepProgress<.95&&this.sound.playDataPacketTick(this.stepProgress));this.drone.updateAssemblyState(this.currentStep,this.stepProgress,this.explodeAmount,t,!1),this.benchRpms=[0,0,0,0];const a=[0,0,0,0];if(this.benchTestTimer>=0){this.benchTestTimer+=t;const l=this.benchTestTimer-.72;if(l>=0&&l<1.6){const u=Math.min(3,Math.floor(l/.4)),f=l%.4/.4,d=Math.sin(f*Math.PI)*19500;this.benchRpms[u]=d,a[u]=d/19500*9}else if(l>=1.6&&l<2.45){const u=(l-1.6)/.85,f=Math.sin(u*Math.PI)*24e3;for(let d=0;d<4;d++)this.benchRpms[d]=f,a[d]=f/24e3*11.5}else l>=2.45&&(this.benchTestTimer=-1);this.sound.updateMotors(this.benchRpms,0,0,!0),this.drone.updateRotorsAndVectors(this.benchRpms,a,[0,0,0,0],new x,new x,!0,t,e)}else this.sound.silenceMotors(),this.drone.updateRotorsAndVectors([0,0,0,0],[0,0,0,0],[0,0,0,0],new x,new x,!1,t,e)}}class _0{constructor(){y(this,"ctx",null);y(this,"masterGain",null);y(this,"compressor",null);y(this,"motorOscs",[]);y(this,"motorSubOscs",[]);y(this,"motorFilters",[]);y(this,"motorGains",[]);y(this,"propwashGain",null);y(this,"propwashFilter",null);y(this,"ambientNoiseFilter",null);y(this,"ambientNoiseGain",null);y(this,"trainHornCooldown",0);y(this,"musicEnabled",!1);y(this,"musicStepAccum",0);y(this,"musicStepIdx",0);y(this,"enabled",!0);y(this,"initialized",!1);y(this,"unlockListenersBound",!1);y(this,"lastSnapTime",0);y(this,"lastDataTick",0);y(this,"lastMotorUpdateMs",0);y(this,"lastSpatialUpdateMs",0);y(this,"motorsSilenced",!0);this.bindGlobalUnlock()}bindGlobalUnlock(){if(this.unlockListenersBound||typeof window>"u")return;this.unlockListenersBound=!0;const t=()=>{this.initialized?this.ctx&&this.ctx.state==="suspended"&&this.enabled&&this.ctx.resume():this.init()};window.addEventListener("pointerdown",t,{passive:!0}),window.addEventListener("keydown",t,{passive:!0}),window.addEventListener("touchstart",t,{passive:!0}),document.addEventListener("visibilitychange",()=>{this.ctx&&(document.hidden?this.ctx.state==="running"&&this.ctx.suspend():this.enabled&&this.ctx.state==="suspended"&&this.ctx.resume())})}async unlockAndReady(){if(this.init(),this.ctx&&this.ctx.state==="suspended")try{await this.ctx.resume()}catch{}}init(){if(this.initialized){this.ctx&&this.ctx.state==="suspended"&&!document.hidden&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t({latencyHint:"interactive"}),this.compressor=this.ctx.createDynamicsCompressor(),this.compressor.threshold.value=-14,this.compressor.knee.value=20,this.compressor.ratio.value=6,this.compressor.attack.value=.005,this.compressor.release.value=.08,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.enabled?.22:0,this.masterGain.connect(this.compressor),this.compressor.connect(this.ctx.destination);const e=[-11,8,-5,13];for(let c=0;c<4;c++){const h=this.ctx.createOscillator();h.type="sawtooth",h.frequency.value=110,h.detune.value=e[c];const l=this.ctx.createOscillator();l.type="triangle",l.frequency.value=55;const u=this.ctx.createBiquadFilter();u.type="bandpass",u.frequency.value=650,u.Q.value=1.25;const f=this.ctx.createGain();f.gain.value=0,h.connect(u),l.connect(u),u.connect(f),f.connect(this.masterGain),h.start(),l.start(),this.motorOscs.push(h),this.motorSubOscs.push(l),this.motorFilters.push(u),this.motorGains.push(f)}const i=this.ctx.sampleRate*2,n=this.ctx.createBuffer(1,i,this.ctx.sampleRate),s=n.getChannelData(0);let a=44257;for(let c=0;c<i;c++){if(c%5===0){const h=(a>>0^a>>2^a>>3^a>>5)&1;a=a>>1|h<<15}s[c]=a&1?.45:-.45}const r=this.ctx.createBufferSource();r.buffer=n,r.loop=!0,this.propwashFilter=this.ctx.createBiquadFilter(),this.propwashFilter.type="bandpass",this.propwashFilter.frequency.value=320,this.propwashFilter.Q.value=1.8,this.propwashGain=this.ctx.createGain(),this.propwashGain.gain.value=0,r.connect(this.propwashFilter),this.propwashFilter.connect(this.propwashGain),this.propwashGain.connect(this.masterGain),this.ambientNoiseFilter=this.ctx.createBiquadFilter(),this.ambientNoiseFilter.type="lowpass",this.ambientNoiseFilter.frequency.value=380,this.ambientNoiseGain=this.ctx.createGain(),this.ambientNoiseGain.gain.value=0,r.connect(this.ambientNoiseFilter),this.ambientNoiseFilter.connect(this.ambientNoiseGain),this.ambientNoiseGain.connect(this.masterGain),r.start(),this.initialized=!0,this.motorsSilenced=!0}isAudioReady(){return this.initialized&&this.enabled&&this.ctx!==null&&this.masterGain!==null&&this.ctx.state==="running"&&!document.hidden}smoothTarget(t,e,i,n=.03){const s=Number.isFinite(e)?e:0;t.setTargetAtTime(s,i,Math.max(.008,n))}spawnOneShot(t,e,i,n,s){if(!this.ctx||!this.masterGain)return;const a=Math.max(this.ctx.currentTime+.002,e),r=Math.max(.02,i),c=Math.max(.002,Math.min(.45,n)),h=Math.min(.006,r*.25),l=this.ctx.createOscillator(),u=this.ctx.createGain();l.type=t,s(l,a),u.gain.setValueAtTime(1e-4,a),u.gain.linearRampToValueAtTime(c,a+h),u.gain.exponentialRampToValueAtTime(8e-4,a+r),u.gain.linearRampToValueAtTime(0,a+r+.008),l.connect(u),u.connect(this.masterGain),l.onended=()=>{try{l.disconnect(),u.disconnect()}catch{}},l.start(a),l.stop(a+r+.015)}toggle(){if(this.enabled=!this.enabled,this.enabled&&(this.init(),this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()),this.masterGain&&this.ctx){const t=this.ctx.currentTime;this.smoothTarget(this.masterGain.gain,this.enabled?.22:0,t,.025)}return this.enabled||this.silenceMotors(!0),this.enabled}updateMotors(t,e,i,n,s="quad",a=0,r=1){if(!this.initialized||!this.ctx||this.ctx.state!=="running")return;const c=performance.now();if(c-this.lastMotorUpdateMs<38)return;if(this.lastMotorUpdateMs=c,!n||!this.enabled){this.motorsSilenced||this.silenceMotors();return}this.motorsSilenced=!1;const h=this.ctx.currentTime,l=.032,u=Math.max(.8,Math.min(1.25,r));if(s==="fixed_wing"){const f=Number.isFinite(t[0])?t[0]:0,d=Math.min(1,Math.max(0,f/42e3)),p=Math.max(95,Math.min(1250,(160+d*980)*.85*u));for(let v=0;v<4;v++)v<2&&f>400?(this.smoothTarget(this.motorOscs[v].frequency,p*(v===0?1:1.025),h,l),this.smoothTarget(this.motorSubOscs[v].frequency,p*.48,h,l),this.smoothTarget(this.motorFilters[v].frequency,380+d*1650,h,l),this.smoothTarget(this.motorGains[v].gain,.035+Math.pow(d,1.2)*.12,h,l)):this.smoothTarget(this.motorGains[v].gain,0,h,l);if(this.propwashGain&&this.propwashFilter){const v=Number.isFinite(i)?Math.max(0,i):0,g=Math.min(.32,v/68*.14+a*.22+e*.1),m=Math.max(180,Math.min(1800,(240+v*14+a*620)*u));this.smoothTarget(this.propwashFilter.frequency,m,h,l),this.smoothTarget(this.propwashGain.gain,g,h,l)}}else{for(let f=0;f<4;f++){const d=Number.isFinite(t[f])?t[f]:0;if(d<250){this.smoothTarget(this.motorGains[f].gain,0,h,l);continue}const p=Math.min(1,Math.max(0,d/42e3)),v=Math.max(70,Math.min(1550,d/60*3*.46*u));this.smoothTarget(this.motorOscs[f].frequency,v,h,l),this.smoothTarget(this.motorSubOscs[f].frequency,v*.5,h,l),this.smoothTarget(this.motorFilters[f].frequency,320+p*2100,h,l),this.smoothTarget(this.motorGains[f].gain,.026+Math.pow(p,1.35)*.13,h,l)}if(this.propwashGain&&this.propwashFilter){const f=Number.isFinite(i)?Math.max(0,i):0,d=Number.isFinite(e)?Math.max(0,e):0,p=Math.min(.14,f/48*.11),v=Math.min(.24,d*.18+p),g=220+f*13+Math.sin(h*24)*(d*75);this.smoothTarget(this.propwashFilter.frequency,Math.max(140,Math.min(2e3,g)),h,l),this.smoothTarget(this.propwashGain.gain,v,h,l)}}}updateSpatialWorldAudio(t,e,i){if(!this.isAudioReady()||!this.ctx||!this.ambientNoiseGain||!this.ambientNoiseFilter)return;this.trainHornCooldown>0&&(this.trainHornCooldown-=i);const n=performance.now();if(n-this.lastSpatialUpdateMs<55)return;this.lastSpatialUpdateMs=n;const s=Math.hypot(t.x,t.z+196,(t.y-14)*.6),a=Math.max(0,1-s/92)*.18,r=Math.hypot(t.x-(e.x-18),t.z-e.z,t.y-4),c=Math.max(0,1-r/56)*.13;r<22&&this.trainHornCooldown<=0&&(this.playTrainHorn(),this.trainHornCooldown=8);const h=this.ctx.currentTime,l=Math.min(.22,a+c),u=a>=c?480:200+Math.sin(h*14)*50;this.smoothTarget(this.ambientNoiseGain.gain,l,h,.06),this.smoothTarget(this.ambientNoiseFilter.frequency,u,h,.06)}silenceMotors(t=!1){if(!this.initialized||!this.ctx||this.motorsSilenced&&!t)return;this.motorsSilenced=!0;const e=this.ctx.currentTime;for(const i of this.motorGains)this.smoothTarget(i.gain,0,e,.03);this.propwashGain&&this.smoothTarget(this.propwashGain.gain,0,e,.03),this.ambientNoiseGain&&this.smoothTarget(this.ambientNoiseGain.gain,0,e,.04)}playPartSnap(t=0){if(!this.isAudioReady()||!this.ctx)return;const e=this.ctx.currentTime;if(e-this.lastSnapTime<.065)return;this.lastSnapTime=e;const i=310+t*46+Math.random()*28;this.spawnOneShot("square",e,.085,.12,(n,s)=>{n.frequency.setValueAtTime(i,s),n.frequency.setValueAtTime(i*1.5,s+.022),n.frequency.setValueAtTime(i*2,s+.048)})}playLaserSolder(){if(!this.isAudioReady()||!this.ctx)return;const t=this.ctx.currentTime;t-this.lastSnapTime<.055||(this.lastSnapTime=t,this.spawnOneShot("sawtooth",t,.11,.11,(e,i)=>{e.frequency.setValueAtTime(1440,i),e.frequency.exponentialRampToValueAtTime(240,i+.1)}))}playDataPacketTick(t=0){if(!this.isAudioReady()||!this.ctx)return;const e=this.ctx.currentTime;if(e-this.lastDataTick<.08)return;this.lastDataTick=e;const i=[523.25,659.25,783.99,1046.5,1318.5],n=i[Math.floor(t*12)%i.length];this.spawnOneShot("square",e,.042,.07,(s,a)=>{s.frequency.setValueAtTime(n,a)})}playPowerOnBoot(){if(!this.isAudioReady()||!this.ctx)return;const t=this.ctx.currentTime;[440,554.37,659.25,880].forEach((i,n)=>{this.spawnOneShot("triangle",t+n*.045,.22,.13,(s,a)=>{s.frequency.setValueAtTime(i,a)})})}playEscStartupMelody(){if(this.init(),!this.enabled||!this.ctx)return;const t=()=>{if(!this.isAudioReady()||!this.ctx)return;const e=this.ctx.currentTime,i=[{f:1046.5,t:0,d:.08},{f:1174.7,t:.09,d:.08},{f:1318.5,t:.18,d:.12},{f:1046.5,t:.38,d:.14},{f:1567.9,t:.56,d:.2}];for(const n of i)this.spawnOneShot("square",e+n.t,n.d,.13,(s,a)=>{s.frequency.setValueAtTime(n.f,a)})};this.ctx.state==="suspended"?this.ctx.resume().then(t):t()}playGateChime(){if(!this.isAudioReady()||!this.ctx)return;const t=this.ctx.currentTime;[587.33,880,1174.66,1760].forEach((i,n)=>{this.spawnOneShot("square",t+n*.05,.11,.14,(s,a)=>{s.frequency.setValueAtTime(i,a)})})}playTrickCombo(t){if(!this.isAudioReady()||!this.ctx)return;const e=this.ctx.currentTime,i=1+Math.min(6,t-1)*.09;[440,554.37,659.25,880].forEach((s,a)=>{this.spawnOneShot("triangle",e+a*.036,.12,.14,(r,c)=>{r.frequency.setValueAtTime(s*i,c)})})}playCountdownBeep(t){if(!this.isAudioReady()||!this.ctx)return;const e=this.ctx.currentTime;this.spawnOneShot("square",e,t?.3:.12,.16,(i,n)=>{i.frequency.setValueAtTime(t?1318.5:659.25,n)})}playWaterSplash(){if(!this.isAudioReady()||!this.ctx)return;const t=this.ctx.currentTime;this.spawnOneShot("sawtooth",t,.22,.15,(e,i)=>{e.frequency.setValueAtTime(320,i),e.frequency.exponentialRampToValueAtTime(68,i+.2)})}playTrainHorn(){if(!this.isAudioReady()||!this.ctx)return;const t=this.ctx.currentTime;for(const e of[220,277.18])this.spawnOneShot("sawtooth",t,.42,.09,(i,n)=>{i.frequency.setValueAtTime(e,n)})}playCrashImpact(t=35){if(!this.isAudioReady()||!this.ctx)return;const e=this.ctx.currentTime,i=Math.min(1,Math.max(.25,t/90));this.spawnOneShot("sawtooth",e,.17,.22*i,(n,s)=>{n.frequency.setValueAtTime(160+i*90,s),n.frequency.exponentialRampToValueAtTime(36,s+.15)})}playWireArcZap(){if(!this.isAudioReady()||!this.ctx)return;const t=this.ctx.currentTime;[1920,640,1650,420].forEach((i,n)=>{this.spawnOneShot("sawtooth",t+n*.028,.035,.11,(s,a)=>{s.frequency.setValueAtTime(i,a)})})}playFireAlarmBeep(){if(!this.isAudioReady()||!this.ctx)return;const t=this.ctx.currentTime;this.spawnOneShot("square",t,.08,.11,(e,i)=>{e.frequency.setValueAtTime(1680,i),e.frequency.setValueAtTime(1240,i+.04)})}playMidAirRepair(){if(!this.isAudioReady()||!this.ctx)return;const t=this.ctx.currentTime;[523.25,659.25,783.99,1046.5,1318.5,1567.98].forEach((i,n)=>{this.spawnOneShot("triangle",t+n*.042,.15,.15,(s,a)=>{s.frequency.setValueAtTime(i,a)})})}toggleMusic(){return this.init(),this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume(),this.musicEnabled=!this.musicEnabled,this.musicStepAccum=0,this.musicEnabled}updateAdaptiveMusic(t,e){if(!this.musicEnabled||!this.isAudioReady()||!this.ctx)return;const i=.12;if(this.musicStepAccum=Math.min(i*1.5,this.musicStepAccum+e),this.musicStepAccum<i)return;this.musicStepAccum-=i;const n=this.ctx.currentTime,s=this.musicStepIdx%16,a=Math.floor(this.musicStepIdx/16)%4;this.musicStepIdx++;const r=[110,87.31,130.81,98],c=[[220,261.63,329.63,440],[174.61,220,261.63,349.23],[261.63,329.63,392,523.25],[196,246.94,293.66,392]];if(s%2===0){const u=r[a]*(s%4===2?2:1);this.spawnOneShot("sawtooth",n,.11,.05+t*.025,(f,d)=>{f.frequency.setValueAtTime(u,d)})}const h=c[a],l=h[s%h.length]*(t>.55&&s%4===3?2:1);if(this.spawnOneShot("triangle",n,.09,.038+t*.022,(u,f)=>{u.frequency.setValueAtTime(l,f)}),t>.25&&s%4===0&&this.spawnOneShot("sine",n,.095,.12*Math.min(1,t+.2),(u,f)=>{u.frequency.setValueAtTime(135,f),u.frequency.exponentialRampToValueAtTime(38,f+.085)}),t>.65&&(s===0||s===6||s===10||s===14)){const u=h[s/2%h.length]*2;this.spawnOneShot("square",n,.13,.04,(f,d)=>{f.frequency.setValueAtTime(u,d)})}}playSonicBoom(){if(!this.isAudioReady()||!this.ctx)return;const t=this.ctx.currentTime;this.spawnOneShot("sawtooth",t,.42,.26,(e,i)=>{e.frequency.setValueAtTime(190,i),e.frequency.exponentialRampToValueAtTime(28,i+.4)}),this.spawnOneShot("square",t+.02,.14,.18,(e,i)=>{e.frequency.setValueAtTime(620,i),e.frequency.exponentialRampToValueAtTime(90,i+.12)})}playThunder(){if(!this.isAudioReady()||!this.ctx)return;const t=this.ctx.currentTime;this.spawnOneShot("sawtooth",t,.85,.22,(e,i)=>{e.frequency.setValueAtTime(95,i),e.frequency.exponentialRampToValueAtTime(24,i+.82)})}playLaserShot(){if(!this.isAudioReady()||!this.ctx)return;const t=this.ctx.currentTime;this.spawnOneShot("square",t,.09,.13,(e,i)=>{e.frequency.setValueAtTime(1240,i),e.frequency.exponentialRampToValueAtTime(260,i+.085)})}playBalloonPop(){if(!this.isAudioReady()||!this.ctx)return;const t=this.ctx.currentTime;[523.25,783.99,1046.5,1567.98].forEach((i,n)=>{this.spawnOneShot("square",t+n*.032,.09,.14,(s,a)=>{s.frequency.setValueAtTime(i,a)})})}playVtolServo(t){if(!this.isAudioReady()||!this.ctx)return;const e=this.ctx.currentTime;this.spawnOneShot("triangle",e,.34,.12,(i,n)=>{i.frequency.setValueAtTime(t?260:540,n),i.frequency.linearRampToValueAtTime(t?560:240,n+.32)})}playPortalWarp(){if(!this.isAudioReady()||!this.ctx)return;const t=this.ctx.currentTime;this.spawnOneShot("sawtooth",t,.52,.18,(i,n)=>{i.frequency.setValueAtTime(140,n),i.frequency.exponentialRampToValueAtTime(1280,n+.46)}),[523.25,659.25,783.99,1046.5,1567.98].forEach((i,n)=>{this.spawnOneShot("triangle",t+.08+n*.045,.28,.13,(s,a)=>{s.frequency.setValueAtTime(i,a)})})}playBoostRing(){if(!this.isAudioReady()||!this.ctx)return;const t=this.ctx.currentTime;this.spawnOneShot("sawtooth",t,.24,.18,(e,i)=>{e.frequency.setValueAtTime(320,i),e.frequency.exponentialRampToValueAtTime(1420,i+.22)}),this.spawnOneShot("square",t+.04,.16,.12,(e,i)=>{e.frequency.setValueAtTime(880,i),e.frequency.setValueAtTime(1318.5,i+.07)})}}class w0{constructor(){y(this,"logContainer");y(this,"progressFill");y(this,"progressLabel");y(this,"modeBadge");y(this,"scopeCanvas");y(this,"scopeCtx");y(this,"cliInput");y(this,"lastRenderedKey","");y(this,"phase",0);y(this,"customCliLogs",[]);y(this,"blackboxViewMode",!1);y(this,"commandHandler");this.logContainer=document.getElementById("eng-cli-log"),this.progressFill=document.getElementById("eng-flash-fill"),this.progressLabel=document.getElementById("eng-flash-label"),this.modeBadge=document.getElementById("eng-scope-mode"),this.scopeCanvas=document.getElementById("eng-oscilloscope"),this.scopeCtx=this.scopeCanvas.getContext("2d"),this.scopeCtx.imageSmoothingEnabled=!1,this.cliInput=document.getElementById("eng-cli-input"),this.cliInput&&this.cliInput.addEventListener("keydown",t=>{if(t.stopPropagation(),t.key==="Enter"&&this.cliInput){const e=this.cliInput.value.trim();this.cliInput.value="",e&&this.executeCliCommand(e)}})}setCommandHandler(t){this.commandHandler=t}setBlackboxViewMode(t){this.blackboxViewMode=t}pushLog(t){this.customCliLogs.push(t),this.customCliLogs.length>24&&this.customCliLogs.shift(),this.lastRenderedKey=""}executeCliCommand(t){if(this.pushLog(`# ${t}`),t.toLowerCase()==="clear"){this.customCliLogs=[],this.lastRenderedKey="";return}if(t.toLowerCase()==="blackbox"){this.blackboxViewMode=!this.blackboxViewMode,this.pushLog(this.blackboxViewMode?"[BBX] Osciloscopio en modo BLACKBOX REAL [OK]":"[BBX] Osciloscopio en modo CAD/PID estándar");return}const e=this.commandHandler?this.commandHandler(t):[`[CLI] Comando desconocido: ${t}`];for(const i of e)this.pushLog(i)}update(t,e,i,n,s){this.phase+=n;const a=Math.min(100,Math.round((t+e)/Le.length*100));this.progressFill.style.width=`${a}%`;const r=!!(this.blackboxViewMode&&s&&s.length>20);if(r)this.progressLabel.textContent=`BLACKBOX LOG: ${s.length} FRAMES (60Hz)`,this.modeBadge.textContent="BLACKBOX // GYRO REAL";else if(t===9){const l=Math.round(e*100);this.progressLabel.textContent=`FLASH STM32F722: ${l}%`,this.modeBadge.textContent="USB-DFU // SPI 24MHz"}else if(t===10){const l=Math.round(e*100);this.progressLabel.textContent=`BLHELI_32 & IMU: ${l}%`,this.modeBadge.textContent="PID STEP // GYRO XYZ"}else this.progressLabel.textContent=`ENSAMBLAJE TOTAL: ${a}%`,this.modeBadge.textContent=t===2?"SOLDADURA LÁSER 380°C":"CAD // CONTINUIDAD";const c=[];if(this.customCliLogs.length>0)this.customCliLogs.forEach((l,u)=>{c.push({text:l,active:u===this.customCliLogs.length-1})});else{for(let f=Math.max(0,t-2);f<t;f++)for(const d of Le[f].cliLogs)c.push({text:d,active:!1});const l=Le[t].cliLogs,u=Math.max(1,Math.min(l.length,Math.ceil(e*l.length+.05)));for(let f=0;f<u;f++)c.push({text:l[f],active:f===u-1})}const h=this.customCliLogs.length>0?`custom:${this.customCliLogs.length}:${this.customCliLogs[this.customCliLogs.length-1]}`:`${t}:${c.length}`;if(h!==this.lastRenderedKey){this.lastRenderedKey=h;const l=c.slice(-9);this.logContainer.innerHTML=l.map(u=>{let f="cli-line";return u.text.startsWith("[CLI]")||u.text.startsWith("[FLASH]")||u.text.startsWith("#")?f+=" cli-cyan":u.text.startsWith("[LASER]")||u.text.startsWith("[POWER]")||u.text.startsWith("[BBX]")?f+=" cli-gold":(u.text.includes("[OK]")||u.text.includes("[PASS]")||u.text.includes("[LISTO]")||u.text.includes("LISTO"))&&(f+=" cli-mint"),u.active&&(f+=" cli-active"),`<div class="${f}">${u.text}</div>`}).join(""),this.logContainer.scrollTop=this.logContainer.scrollHeight}r&&s?this.drawBlackboxTraces(s):this.drawOscilloscope(t,e,i)}drawBlackboxTraces(t){const e=this.scopeCtx,i=this.scopeCanvas.width,n=this.scopeCanvas.height;e.fillStyle="#0d121a",e.fillRect(0,0,i,n),e.fillStyle="#1c2638";for(let c=0;c<i;c+=20)e.fillRect(c,0,1,n);for(let c=0;c<n;c+=16)e.fillRect(0,c,i,1);const s=Math.floor(n*.5),a=Math.min(t.length,140),r=t.length-a;for(let c=0;c<a;c++){const h=t[r+c],l=Math.floor(c/Math.max(1,a-1)*(i-2)),u=Math.max(4,Math.min(n-4,Math.floor(s-h.spRoll/10*(n*.38))));e.fillStyle="#ffd54f",e.fillRect(l,u,2,2);const f=Math.max(4,Math.min(n-4,Math.floor(s-h.gyRoll/10*(n*.38))));e.fillStyle="#38bdf8",e.fillRect(l,f,2,2);const d=Math.max(4,Math.min(n-3,Math.floor(n-5-h.avgRpm/42e3*26)));e.fillStyle="#38d399",e.fillRect(l,d,2,2)}}drawOscilloscope(t,e,i){const n=this.scopeCtx,s=this.scopeCanvas.width,a=this.scopeCanvas.height;n.fillStyle="#0d121a",n.fillRect(0,0,s,a),n.fillStyle="#1c2638";for(let l=0;l<s;l+=20)n.fillRect(l,0,1,a);for(let l=0;l<a;l+=16)n.fillRect(0,l,s,1);const r=Math.floor(a*.5),c=this.phase,h=(i[0]+i[1]+i[2]+i[3])*.25;if(t===9){n.fillStyle="#38bdf8";for(let l=0;l<s;l+=4){const u=Math.sin(l*.22+c*26)>0?1:-1,f=r-u*18;n.fillRect(l,f,4,2),l%8===0&&n.fillRect(l,r-18,2,36)}n.fillStyle="#38d399";for(let l=0;l<s;l+=4){const u=Math.cos(l*.35-c*32)>.2?1:-1;n.fillRect(l,a-18-u*7,3,2)}}else if(t===10||h>400){n.fillStyle="#ffd54f";for(let u=0;u<s;u+=2){const f=u/s,d=f>.18&&f<.78?1:0,p=Math.floor(a*.76-d*a*.48);n.fillRect(u,p,2,2)}n.fillStyle="#38bdf8";for(let u=0;u<s;u+=2){const f=u/s;let d=0;if(f>.18&&f<.78){const g=(f-.18)*18;d=1-Math.exp(-g*1.45)*Math.cos(g*1.8)}else if(f>=.78){const g=(f-.78)*18;d=Math.exp(-g*1.55)*Math.cos(g*1.6)}const p=h>400?Math.sin(u*.6+c*35)*.04:0,v=Math.floor(a*.76-(d+p)*a*.48);n.fillRect(u,v,2,2)}n.fillStyle="#ff6b2b";const l=Math.max(4,h/24e3*20);for(let u=0;u<s;u+=3){const f=Math.floor(a-10-Math.abs(Math.sin(u*.18+c*24))*l);n.fillRect(u,f,2,2)}}else{const l=t===2;n.fillStyle=l?"#ffd54f":"#38d399";const u=6+Math.sin(e*Math.PI)*(l?24:15);for(let f=0;f<s;f+=3){const d=Math.sin(f*.11+c*14)*u+Math.cos(f*.27-c*22)*(u*.45),p=Math.floor(r+d);n.fillRect(f,p,2,2)}n.fillStyle="#38bdf8";for(let f=0;f<s;f+=4){const d=Math.floor(r+Math.sin(f*.06-c*8)*10);n.fillRect(f,d,2,2)}}}}class S0{constructor(){y(this,"canvas");y(this,"ctx");y(this,"container");y(this,"visible",!0);this.canvas=document.getElementById("minimap-canvas"),this.container=document.getElementById("minimap-box"),this.ctx=this.canvas.getContext("2d"),this.ctx.imageSmoothingEnabled=!1}toggle(){return this.visible=!this.visible,this.container.classList.toggle("hidden",!this.visible),this.visible}toPx(t,e,i){return(t+e)/(e*2)*i}update(t,e,i,n,s,a,r,c,h,l){if(!this.visible)return;const u=this.ctx,f=this.canvas.width,d=this.canvas.height,p=t==="apex_circuit"?700:256,v=p*2,g=C=>this.toPx(C,p,f),m=C=>this.toPx(C,p,d);u.fillStyle=t==="apex_circuit"?"#0b101d":"#0c111b",u.fillRect(0,0,f,d),u.fillStyle="#182234";for(let C=27;C<f;C+=27)u.fillRect(C,0,1,d);for(let C=24;C<d;C+=24)u.fillRect(0,C,f,1);if(t==="megapark"){if(u.fillStyle="#0ea5c6",u.fillRect(g(-80),m(-200),160/v*f,42/v*d),u.fillRect(g(118),m(-130),32/v*f,194/v*d),u.fillStyle="#2c3648",u.fillRect(g(-138),m(-104),96/v*f,130/v*d),u.fillRect(g(165),m(-124),74/v*f,112/v*d),u.fillRect(g(68),m(138),98/v*f,76/v*d),u.fillStyle="#475569",u.fillRect(g(-7),m(-124),Math.max(3,14/v*f),150/v*d),u.fillRect(g(-132),m(32),244/v*f,2),u.fillStyle="#64748b",u.fillRect(g(-144),m(93),288/v*f,3),u.fillStyle="#94a3b8",u.fillRect(0,m(-142),f,2),a){const C=g(a.x-30),I=m(a.z);u.fillStyle="#ef4444",u.fillRect(C,I-2,66/v*f,3)}}else{u.fillStyle="#0ea5c6",u.fillRect(g(-494),m(-210),Math.max(4,70/v*f),445/v*d),u.fillRect(g(-120),m(-210),210/v*f,150/v*d),u.fillStyle="#8b4d32",u.fillRect(g(-99),m(-219),128/v*f,108/v*d),u.fillStyle="rgba(184, 93, 59, 0.35)",u.fillRect(g(35),m(-240),310/v*f,320/v*d),u.fillStyle="#34d399";for(const[C,I]of[[310,-485],[185,-515],[45,-505],[-85,-480]])u.fillRect(g(C)-4,m(I)-2,8,5);u.fillStyle="#475569",u.fillRect(g(-24),m(205),Math.max(5,48/v*f),200/v*d),u.fillStyle="rgba(217, 70, 239, 0.35)",u.fillRect(g(-380),m(280),220/v*f,180/v*d),u.strokeStyle="rgba(250, 204, 21, 0.72)",u.lineWidth=1;for(const C of c)u.beginPath(),u.arc(g(C.x),m(C.z),Math.max(3,C.radius/v*f),0,Math.PI*2),u.stroke()}if(n.length>0){u.strokeStyle=t==="apex_circuit"?"rgba(56, 211, 153, 0.45)":"rgba(56, 189, 248, 0.35)",u.lineWidth=t==="apex_circuit"?1.5:1,u.beginPath(),n.forEach((I,T)=>{const _=g(I.position.x),P=m(I.position.z);T===0?u.moveTo(_,P):u.lineTo(_,P)}),u.closePath(),u.stroke();const C=(s+1)%n.length;n.forEach((I,T)=>{const _=g(I.position.x),P=m(I.position.z);T===s?(u.fillStyle="#38d399",u.fillRect(_-3,P-3,6,6)):T===C?(u.fillStyle="#ffd54f",u.fillRect(_-2,P-2,5,5)):(u.fillStyle="#38bdf8",u.fillRect(_-1,P-1,2.5,2.5))})}const b=.5+.5*Math.sin(l*6);for(const C of r){const I=g(C.position.x),T=m(C.position.z);u.strokeStyle=C.targetWorld==="apex_circuit"?"#c084fc":"#38d399",u.lineWidth=1.5,u.beginPath(),u.arc(I,T,4+b*3,0,Math.PI*2),u.stroke(),u.fillStyle=C.targetWorld==="apex_circuit"?"#a855f7":"#38d399",u.fillRect(I-2.5,T-2.5,5,5)}const w=g(e.x),S=m(e.z),B=new x(0,0,-1).applyQuaternion(i),D=Math.atan2(B.x,B.z);u.save(),u.translate(w,S),u.rotate(-D+Math.PI),u.fillStyle=h?"rgba(255, 59, 92, 0.28)":"rgba(255, 213, 79, 0.24)",u.beginPath(),u.moveTo(0,0),u.lineTo(-8,-16),u.lineTo(8,-16),u.closePath(),u.fill(),u.fillStyle=h?"#ff3b5c":"#ffd54f",u.beginPath(),u.moveTo(0,-5),u.lineTo(3.5,3.5),u.lineTo(0,1.5),u.lineTo(-3.5,3.5),u.closePath(),u.fill(),u.restore()}}const $r="vxl_fpv_gamepad_cal_v2";class b0{constructor(){y(this,"calibration",{map:"xbox_mode2",deadband:.06,invertThrottle:!0,invertYaw:!1,invertPitch:!0,invertRoll:!1,fullRangeThrottle:!1});y(this,"prevButtons",[]);y(this,"detectedName","");y(this,"autoConfiguredForId","");y(this,"userCustomized",!1);y(this,"txSawLowThrottle",!1);this.loadSavedCalibration()}loadSavedCalibration(){try{const t=localStorage.getItem($r);if(!t)return;const e=JSON.parse(t);e.map&&(this.calibration={...this.calibration,...e},this.userCustomized=!0)}catch{}}saveCalibration(){this.userCustomized=!0;try{localStorage.setItem($r,JSON.stringify(this.calibration))}catch{}}applyPreset(t){this.calibration.map=t,t==="aetr"||t==="taer"?(this.calibration.fullRangeThrottle=!0,this.calibration.invertThrottle=!1,this.calibration.invertPitch=!1,this.calibration.invertYaw=!1,this.calibration.invertRoll=!1,this.calibration.deadband=.02):(this.calibration.fullRangeThrottle=!1,this.calibration.invertThrottle=!0,this.calibration.invertPitch=!0,this.calibration.invertYaw=!1,this.calibration.invertRoll=!1,this.calibration.deadband=.06),this.txSawLowThrottle=!1,this.saveCalibration()}isConnected(){return this.getActivePad()!==null}getConnectedName(){return this.detectedName}getActivePad(){if(!navigator.getGamepads)return null;const t=navigator.getGamepads();for(let e=0;e<t.length;e++){const i=t[e];if(i&&i.connected)return i}return null}autoDetectProfile(t){if(this.autoConfiguredForId===t.id||(this.autoConfiguredForId=t.id,this.txSawLowThrottle=!1,this.userCustomized))return;const e=t.id.toLowerCase();e.includes("opentx")||e.includes("edgetx")||e.includes("radiomaster")||e.includes("tbs")||e.includes("frsky")||e.includes("taranis")||e.includes("flysky")||e.includes("radiolink")||e.includes("spektrum")||e.includes("jumper")||e.includes("betafpv")||e.includes("literadio")||e.includes("elrs")||e.includes("tx16")||e.includes("tx12")||e.includes("zorro")||e.includes("boxer")?(this.calibration.map="aetr",this.calibration.fullRangeThrottle=!0,this.calibration.invertThrottle=!1,this.calibration.invertPitch=!1,this.calibration.deadband=.02):t.mapping==="standard"?(this.calibration.map="xbox_mode2",this.calibration.fullRangeThrottle=!1,this.calibration.invertThrottle=!0,this.calibration.invertPitch=!0,this.calibration.deadband=.06):(this.calibration.map=t.axes.length>=6?"directinput":"xbox_mode2",this.calibration.fullRangeThrottle=!1,this.calibration.invertThrottle=!0,this.calibration.invertPitch=!0,this.calibration.deadband=.07)}applyDeadband(t,e){return!Number.isFinite(t)||Math.abs(t)<=e?0:Math.sign(t)*((Math.abs(t)-e)/(1-e))}poll(){var I,T,_,P;const t=this.getActivePad();if(!t)return this.detectedName="",this.prevButtons=[],{connected:!1,name:"",sticks:{throttle:0,yaw:0,pitch:0,roll:0},rawAxes:[0,0,0,0],throttleIntent:0,brakeActive:!1,hasActiveInput:!1,armTogglePressed:!1,modeCyclePressed:!1,resetPressed:!1,repairPressed:!1};this.detectedName=t.id.slice(0,36),this.autoDetectProfile(t);const e=t.axes;let i=0,n=0,s=0,a=0;this.calibration.map==="aetr"?(a=e[0]??0,s=e[1]??0,i=e[2]??0,n=e[3]??0):this.calibration.map==="taer"?(i=e[0]??0,a=e[1]??0,s=e[2]??0,n=e[3]??0):this.calibration.map==="directinput"?(n=e[0]??0,i=e[1]??0,a=e[2]??0,s=e[5]!==void 0&&Math.abs(e[5])>.01?e[5]:e[3]??0):(n=e[0]??0,i=e[1]??0,a=e[2]??0,s=e[3]??0);const r=this.calibration.invertThrottle?-i:i,c=this.calibration.invertYaw?-n:n,h=this.calibration.invertPitch?-s:s,l=this.calibration.invertRoll?-a:a,u=this.calibration.deadband,f=this.applyDeadband(c,u),d=this.applyDeadband(h,u),p=this.applyDeadband(l,u);let v=0,g=0,m=!1;if(this.calibration.fullRangeThrottle)v=Math.max(0,Math.min(1,(r+1)*.5)),v<.08&&(this.txSawLowThrottle=!0),g=this.txSawLowThrottle?v:0,m=v<.06;else{const O=this.applyDeadband(r,u),N=Math.max(0,Math.min(1,((I=t.buttons[7])==null?void 0:I.value)??0)),Y=Math.max(0,Math.min(1,((T=t.buttons[6])==null?void 0:T.value)??0)),J=(_=t.buttons[12])!=null&&_.pressed?.85:0,j=(P=t.buttons[13])!=null&&P.pressed?.85:0,it=Math.max(-1,Math.min(1,O+N+J-Y-j));g=it,m=it<-.35||Y>.35;const Z=.33;it>=0?v=Z+it*(1-Z):v=Z*(1+it),v=Math.max(0,Math.min(1,v))}const b=O=>{var J;const N=!!((J=t.buttons[O])!=null&&J.pressed),Y=this.prevButtons[O]??!1;return this.prevButtons[O]=N,N&&!Y},w=b(0)||b(4)||b(9),S=b(3)||b(5),B=b(1)||b(8),D=b(2),C=Math.abs(p)>.16||Math.abs(d)>.16||Math.abs(f)>.16||Math.abs(g)>.18||w||S||B;return{connected:!0,name:this.detectedName,sticks:{throttle:v,yaw:f,pitch:d,roll:p},rawAxes:[r,c,h,l],throttleIntent:g,brakeActive:m,hasActiveInput:C,armTogglePressed:w,modeCyclePressed:S,resetPressed:B,repairPressed:D}}}class T0{constructor(){y(this,"totalScore",0);y(this,"bestComboScore",0);y(this,"currentComboCount",0);y(this,"currentComboPoints",0);y(this,"comboTimer",0);y(this,"lastTrickLabel","");y(this,"accumPitchRad",0);y(this,"accumRollRad",0);y(this,"accumYawInvertedRad",0);y(this,"diveStartAlt",0);y(this,"isDiving",!1);y(this,"driftAccumSec",0);y(this,"skimAccumSec",0);y(this,"chaseAccumSec",0);y(this,"supersonicCooldown",0);y(this,"highGCooldown",0);y(this,"trickCooldowns",new Map);y(this,"_upVec",new x)}reset(){this.currentComboCount=0,this.currentComboPoints=0,this.comboTimer=0,this.accumPitchRad=0,this.accumRollRad=0,this.accumYawInvertedRad=0,this.isDiving=!1,this.driftAccumSec=0,this.skimAccumSec=0,this.chaseAccumSec=0}update(t,e,i,n,s,a,r,c){for(const[u,f]of this.trickCooldowns.entries()){const d=f-c;d<=0?this.trickCooldowns.delete(u):this.trickCooldowns.set(u,d)}if(this.supersonicCooldown>0&&(this.supersonicCooldown-=c),this.highGCooldown>0&&(this.highGCooldown-=c),this.comboTimer>0&&(this.comboTimer-=c,this.comboTimer<=0&&(this.currentComboPoints>this.bestComboScore&&(this.bestComboScore=this.currentComboPoints),this.currentComboCount=0,this.currentComboPoints=0)),!r||s.altitudeM<.8)return this.accumPitchRad*=Math.pow(.05,c),this.accumRollRad*=Math.pow(.05,c),this.accumYawInvertedRad=0,this.isDiving=!1,null;let h=null;const l=this._upVec.set(0,1,0).applyQuaternion(i).y;if(Math.abs(n.x)>1.35){if(this.accumPitchRad+=n.x*c,Math.abs(this.accumPitchRad)>=Math.PI*1.72){const u=this.accumPitchRad>0,f=s.airspeedKmh>46,d=u?f?"POWERLOOP 360°":"BACKFLIP ACRO":f?"MATTY FLIP":"FRONTFLIP";h=this.awardTrick(d,f?450:280,f?"epic":"pro",1.4),this.accumPitchRad=0}}else this.accumPitchRad*=Math.pow(.18,c);if(!h&&Math.abs(n.z)>1.7){if(this.accumRollRad+=n.z*c,Math.abs(this.accumRollRad)>=Math.PI*1.78){const u=s.vehicleKind==="fixed_wing",f=u?"BARREL ROLL JET":s.airspeedKmh>65?"JUICY ROLL":"AILERON ROLL";h=this.awardTrick(f,u?380:250,"pro",1.1),this.accumRollRad=0}}else this.accumRollRad*=Math.pow(.18,c);if(!h&&l<-.35&&Math.abs(n.y)>1.6?(this.accumYawInvertedRad+=Math.abs(n.y)*c,this.accumYawInvertedRad>=Math.PI*1.4&&(h=this.awardTrick("INVERTED YAW SPIN",420,"epic",2),this.accumYawInvertedRad=0)):this.accumYawInvertedRad*=Math.pow(.2,c),e.y<-14&&s.altitudeM>18)this.isDiving||(this.isDiving=!0,this.diveStartAlt=s.altitudeM);else if(this.isDiving){const u=this.diveStartAlt-s.altitudeM;u>22&&e.y>-4&&s.altitudeM<18&&(h=this.awardTrick(`MEGA DIVE ${Math.round(u)}M!`,520,"epic",3)),this.isDiving=!1}if(!h&&s.vehicleKind==="quad"&&s.airspeedKmh>38&&Math.abs(s.slipAngleDeg)>36?(this.driftAccumSec+=c,this.driftAccumSec>1.15&&(h=this.awardTrick("POWER SLIDE DRIFT",300,"normal",2.4),this.driftAccumSec=0)):this.driftAccumSec=Math.max(0,this.driftAccumSec-c*1.8),!h&&s.isSkimmingWater?(this.skimAccumSec+=c,this.skimAccumSec>.45&&(h=this.awardTrick("WATER SKIM HYDRO!",480,"epic",2.6),this.skimAccumSec=0)):this.skimAccumSec=0,a){const f=Math.hypot(t.x-(a.x-24),t.z-a.z)<24&&t.y<14&&s.airspeedKmh>35,d=Math.abs(t.z-98)<10&&Math.abs(t.y-17)<5&&s.airspeedKmh>55;!h&&(f||d)?(this.chaseAccumSec+=c,this.chaseAccumSec>1.4&&(h=this.awardTrick(f?"TRAIN PROXIMITY CHASE":"HIGHWAY DRIFT CHASE",460,"epic",3.2),this.chaseAccumSec=0)):this.chaseAccumSec=Math.max(0,this.chaseAccumSec-c)}else!h&&s.inThermalStrength>.35?(this.chaseAccumSec+=c,this.chaseAccumSec>1.2&&(h=this.awardTrick("THERMAL GLIDE SOAR!",440,"epic",3.5),this.chaseAccumSec=0)):this.chaseAccumSec=Math.max(0,this.chaseAccumSec-c);if(!h&&s.airspeedKmh>195&&this.supersonicCooldown<=0){const u=s.altitudeM<18;h=this.awardTrick(u?"LOW-ALT JET BUZZ 200+!":"SUPERSONIC PASS!",u?600:380,"epic",4),this.supersonicCooldown=4.5}else!h&&s.vehicleKind==="fixed_wing"&&s.gForce>5.5&&this.highGCooldown<=0&&(h=this.awardTrick(`HIGH-G TURN ${s.gForce.toFixed(1)}G`,320,"pro",3),this.highGCooldown=3.2);return h}awardTrick(t,e,i,n){if(this.trickCooldowns.has(t))return null;this.trickCooldowns.set(t,n),this.currentComboCount++,this.comboTimer=4.2;const s=Math.min(8,this.currentComboCount),a=e*s;return this.currentComboPoints+=a,this.totalScore+=a,this.currentComboPoints>this.bestComboScore&&(this.bestComboScore=this.currentComboPoints),this.lastTrickLabel=`${t} ×${s} (+${a})`,{name:t,points:a,combo:s,totalScore:this.totalScore,tier:i}}}class E0{constructor(){y(this,"circuitId","grand_tour");y(this,"gatesPassedInLap",0);y(this,"totalGates",16);y(this,"lapActive",!1);y(this,"lapTimeSec",0);y(this,"bestLapSec",null);y(this,"lastLapSec",null);y(this,"lastSplitDeltaSec",null);y(this,"countdownTimer",0);y(this,"lastCountdownBeep",0);y(this,"currentSplits",[]);y(this,"bestSplits",[])}setCircuit(t,e){this.circuitId=t,this.totalGates=e,this.resetLap(),this.loadRecord()}resetLap(){this.gatesPassedInLap=0,this.lapActive=!1,this.lapTimeSec=0,this.currentSplits=[],this.lastSplitDeltaSec=null}startCountdown(){this.resetLap(),this.countdownTimer=3,this.lastCountdownBeep=4}update(t,e){let i=null,n=null;if(this.countdownTimer>0){this.countdownTimer=Math.max(0,this.countdownTimer-t);const s=Math.ceil(this.countdownTimer);s>0?(i=`SALIDA EN ${s}...`,s<this.lastCountdownBeep&&(this.lastCountdownBeep=s,n="tick")):(i="¡GO! ¡A VOLAR!",n="go",this.lapActive=!0,this.lapTimeSec=0)}else this.lapActive&&e&&(this.lapTimeSec+=t);return{countdownText:i,beepType:n}}onGatePassed(){this.lapActive||(this.lapActive=!0,this.lapTimeSec=0,this.currentSplits=[]),this.gatesPassedInLap++;const t=this.gatesPassedInLap-1;this.currentSplits[t]=this.lapTimeSec;let e=null;if(this.bestSplits[t]!==void 0&&(e=this.lapTimeSec-this.bestSplits[t]),this.lastSplitDeltaSec=e,this.gatesPassedInLap>=this.totalGates){const i=this.lapTimeSec;this.lastLapSec=i;const n=this.bestLapSec===null||i<this.bestLapSec;return n&&(this.bestLapSec=i,this.bestSplits=[...this.currentSplits],this.saveRecord()),this.gatesPassedInLap=0,this.lapTimeSec=0,this.currentSplits=[],{gateNum:this.totalGates,totalGates:this.totalGates,lapCompleted:!0,lapTimeSec:i,isNewBest:n,splitDeltaSec:e}}return{gateNum:this.gatesPassedInLap,totalGates:this.totalGates,lapCompleted:!1,lapTimeSec:this.lapTimeSec,isNewBest:!1,splitDeltaSec:e}}getStorageKey(){return`vxl_pb_${this.circuitId}`}loadRecord(){this.bestLapSec=null,this.bestSplits=[];try{const t=localStorage.getItem(this.getStorageKey());if(t){const e=JSON.parse(t);typeof e.bestLapSec=="number"&&(this.bestLapSec=e.bestLapSec,this.bestSplits=Array.isArray(e.splits)?e.splits:[])}}catch{}}saveRecord(){if(this.bestLapSec!==null)try{const t={bestLapSec:this.bestLapSec,splits:this.bestSplits};localStorage.setItem(this.getStorageKey(),JSON.stringify(t))}catch{}}}class A0{constructor(){y(this,"renderer");y(this,"scene");y(this,"camera");y(this,"postPipeline");y(this,"lights");y(this,"sound",new _0);y(this,"textures");y(this,"droneModel");y(this,"planeModel");y(this,"megaparkWorld");y(this,"apexWorld",null);y(this,"world");y(this,"physics",new M0);y(this,"director");y(this,"engConsole");y(this,"minimap");y(this,"gamepad",new b0);y(this,"trickDetector",new T0);y(this,"raceManager",new E0);y(this,"phase","start");y(this,"camMode","chase");y(this,"controlScheme","mouse");y(this,"atmosphere","day");y(this,"liveryId","tamiya_orange");y(this,"spawnIdx",0);y(this,"isDraggingOrbit",!1);y(this,"userOrbited",!1);y(this,"prevMouse",{x:0,y:0});y(this,"orbitYaw",.65);y(this,"orbitPitch",.44);y(this,"orbitDist",1.42);y(this,"smoothCamPos",new x(1.5,1.05,1.5));y(this,"smoothCamLook",new x(0,.3,0));y(this,"chaseFilteredVel",new x(0,0,-1));y(this,"prevCamPos",new x(1.5,1.05,1.5));y(this,"currentFov",58);y(this,"keysDown",new Set);y(this,"sticks",{throttle:0,yaw:0,pitch:0,roll:0});y(this,"holdTimers",{w:0,pitch:0,roll:0,yaw:0});y(this,"mouseNorm",{x:0,y:0});y(this,"mouseButtons",{left:!1,right:!1});y(this,"gateBannerTimer",0);y(this,"impactShakeTimer",0);y(this,"impactVignetteAlpha",0);y(this,"portalWarpFlashAlpha",0);y(this,"portalCooldown",0);y(this,"boostFovKick",0);y(this,"prevDronePos",new x(0,.56,0));y(this,"clock",new h0);y(this,"gamepadBrakeEngaged",!1);y(this,"animate",()=>{requestAnimationFrame(this.animate);const t=Math.min(this.clock.getDelta(),.05),e=this.clock.elapsedTime,i=this.physics.getAircraftSpec().kind==="fixed_wing";if(this.phase==="start")this.world.updateWorld(this.droneModel.root.position,new x,0,new x(1,0,0),t,e);else if(this.phase==="loading")this.director.update(t,e),this.updateLoadingOverlay(),this.world.updateWorld(this.droneModel.root.position,new x,0,new x(1,0,0),t,e);else if(this.phase==="build"||this.phase==="config")this.phase==="build"?(this.director.update(t,e),this.engConsole.update(this.director.currentStep,this.director.stepProgress,this.director.benchRpms,t)):(this.updateFlightInputs(t),i&&this.planeModel.updateVisuals(12e3,.35,Math.sin(e*2)*.4,Math.cos(e*1.6)*.35,Math.sin(e*1.2)*.4,10,new x(0,8,0),new x(0,0,-18),new x(0,0,3),this.physics.telemetry.faults,!1,t,e,0,1,120)),this.world.updateWorld(this.getActiveVisualRoot().position,new x,0,new x(this.physics.config.windSpeedMps,0,0),t,e);else{this.updateFlightInputs(t),this.raceManager.update(t,this.physics.armed),this.prevDronePos.copy(this.physics.position),this.physics.step(t,this.sticks,this.world.spatialGrid,this.world.getDynamicColliders(),this.world.waterZones);const n=this.getActiveVisualRoot();n.position.copy(this.physics.position),n.quaternion.copy(this.physics.quaternion);const s=this.physics.telemetry;i?this.planeModel.updateVisuals(s.motorRpms[0],s.afterburnerLevel,s.aileronDeflect,s.elevatorDeflect,s.rudderDeflect,s.totalThrustN,s.bodyLiftLocal,s.bodyVelocityLocal,s.bodyDragLocal,s.faults,!1,t,e,s.airbrakeAmount,s.gForce,s.airspeedKmh):(this.droneModel.updateRotorsAndVectors(s.motorRpms,s.motorThrustsN,s.motorVrs,s.bodyVelocityLocal,s.bodyDragLocal,!1,t,e),this.droneModel.updateDamageAndRepairFx(s.faults,t,e)),s.sonicBoomEvent&&(this.sound.playSonicBoom(),this.impactShakeTimer=Math.max(this.impactShakeTimer,.25),this.showSubAlert("⚡ ¡BOOM TRANSÓNICO (>232 KM/H)!",2));let a=1;if(this.camMode!=="fpv"){const h=this.camera.position.clone().sub(this.physics.position),l=h.length();if(l>.5){h.divideScalar(l);const u=this.camera.position.clone().sub(this.prevCamPos).divideScalar(Math.max(.005,t)),f=this.physics.velocity.clone().sub(u).dot(h);a=Q.clamp(343/Math.max(240,343-f),.82,1.22)}}if(this.sound.updateMotors(s.motorRpms,Math.min(1,s.vrsIntensity+s.destabLevel*.35+s.stallIntensity*.4),s.airspeedKmh/3.6,this.physics.armed,s.vehicleKind,s.afterburnerLevel,a),this.physics.armed){const h=this.world.getTrainPosition();h&&this.sound.updateSpatialWorldAudio(this.physics.position,h,t)}this.world.updateDynamicSunShadow(this.lights.sun,this.physics.position),this.atmosphere==="storm"&&(this.lights.sun.intensity=.95+this.world.getLightningIntensity()*5,this.world.consumeThunderEvent()&&this.sound.playThunder()),s.waterSplashEvent>0&&(this.world.emitWaterSplash(this.physics.position,s.waterSplashEvent),this.sound.playWaterSplash()),s.lastImpactSpeedKmh>18&&s.lastImpactTier!=="none"&&(this.sound.playCrashImpact(s.lastImpactSpeedKmh),i||this.droneModel.emitSnapSparks(new x(0,.08,0),12),this.impactShakeTimer=.18,this.impactVignetteAlpha=.38,document.getElementById("impact-vignette").style.opacity="0.38");const r=this.trickDetector.update(this.physics.position,this.physics.velocity,this.physics.quaternion,this.physics.omegaBody,s,this.world.getTrainPosition(),this.physics.armed,t);if(r&&(this.sound.playTrickCombo(r.combo),document.getElementById("osd-trick-box").classList.toggle("epic",r.tier==="epic"),document.getElementById("osd-trick-name").textContent=r.name,document.getElementById("osd-trick-combo").textContent=`×${r.combo}`,document.getElementById("osd-trick-pts").textContent=`+${r.points}`),this.portalCooldown>0)this.portalCooldown=Math.max(0,this.portalCooldown-t);else{const h=this.world.checkPortalCrossing(this.prevDronePos,this.physics.position);h&&this.switchWorld(h.targetWorld,!0)}const c=this.world.checkBoostRingPass(this.prevDronePos,this.physics.position);if(c&&(this.physics.applyBoostImpulse(c.forward,c.boostMps),this.sound.playBoostRing(),this.boostFovKick=12,this.impactShakeTimer=Math.max(this.impactShakeTimer,.16),this.showSubAlert(`⚡ ${c.label}!`,1.7)),this.world.checkGateCrossing(this.prevDronePos,this.physics.position)){const h=this.raceManager.onGatePassed();this.sound.playGateChime(),this.showSubAlert(h.lapCompleted?`🏁 ¡VUELTA COMPLETADA EN ${h.lapTimeSec.toFixed(1)}s!`:`✓ GATE ${h.gateNum} / ${h.totalGates}`,1.8)}this.world.updateFlightTrail(this.physics.position,Xr[this.liveryId].trailHex,this.physics.armed&&s.airspeedKmh>14,this.atmosphere==="night"||this.atmosphere==="storm",t),this.world.updateWorld(this.physics.position,this.physics.velocity,s.totalThrustN,s.windWorld,t,e),this.updateFlightHud(t,e)}this.postPipeline.setGogglesRfState("clean",0,e),this.updateCamera(t,e),this.postPipeline.render(this.renderer,this.scene,this.camera)});const t=document.getElementById("sim-canvas");this.renderer=new o0({canvas:t,antialias:!1,powerPreference:"high-performance"}),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setPixelRatio(1),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Wl,this.scene=new Al,this.scene.background=new It(7653119),this.scene.fog=new si(14086655,92e-5),this.camera=new Je(56,window.innerWidth/window.innerHeight,.08,980),this.postPipeline=new u0,this.setupLighting(),this.textures=d0(),this.megaparkWorld=new x0(this.textures),this.world=this.megaparkWorld,this.scene.add(this.world.group),this.physics.configureWorldEnvironment(this.world.bounds,this.world.thermalZones,!0,new x(0,1.9,0)),this.droneModel=new f0(this.textures),this.droneModel.root.scale.setScalar(1.42),this.droneModel.root.position.set(0,.56,0),this.droneModel.setCameraTiltDeg(this.physics.config.camTiltDeg),this.scene.add(this.droneModel.root),this.planeModel=new p0(this.textures),this.planeModel.root.scale.setScalar(va.plane_jet.visualScale),this.planeModel.root.visible=!1,this.scene.add(this.planeModel.root),this.physics.flightMode="angle",this.physics.fpvAngleMix=!0,this.physics.config.windSpeedMps=1,this.physics.config.damageMode="clean",this.physics.config.gogglesRfMode="clean",this.director=new y0(this.droneModel,this.sound,e=>{if(this.syncBuildUi(),!this.userOrbited&&this.phase==="build"){const i=Le[e];this.orbitYaw=i.cameraYaw,this.orbitPitch=i.cameraPitch,this.orbitDist=i.cameraDist}},()=>{this.phase==="loading"&&(this.sound.playMidAirRepair(),this.switchPhase("fly"))}),this.engConsole=new w0,this.minimap=new S0,this.raceManager.setCircuit("grand_tour",this.world.getCircuitGateCount()),this.initStepListDom(),this.bindUiEvents(),this.bindInputEvents(),this.applyAtmosphere("day"),this.selectAircraft("quad5_freestyle",!1),this.switchPhase("start"),window.addEventListener("resize",()=>this.onResize()),this.animate()}setupLighting(){const t=new c0(16777215,.58);this.scene.add(t);const e=new a0(14874111,6065997,1.18);this.scene.add(e);const i=new Hr(16774880,2.35);i.position.set(85,130,75),i.castShadow=!0,i.shadow.mapSize.set(1024,1024),i.shadow.camera.near=5,i.shadow.camera.far=360;const n=115;i.shadow.camera.left=-n,i.shadow.camera.right=n,i.shadow.camera.top=n,i.shadow.camera.bottom=-n,i.shadow.bias=-5e-4,this.scene.add(i),this.scene.add(i.target);const s=new Hr(9491967,.72);s.position.set(-60,40,-65),this.scene.add(s),this.lights={ambient:t,hemi:e,sun:i,fill:s}}async handleStartClick(){this.phase==="start"&&(await this.sound.unlockAndReady(),this.sound.playPowerOnBoot(),this.switchPhase("loading"))}getActiveVisualRoot(){return this.physics.getAircraftSpec().kind==="fixed_wing"?this.planeModel.root:this.droneModel.root}getActiveFpvAnchor(){return this.physics.getAircraftSpec().kind==="fixed_wing"?this.planeModel.fpvCameraAnchor:this.droneModel.fpvCameraAnchor}selectAircraft(t,e=!0){const i=this.physics.setAircraft(t),n=i.kind==="fixed_wing",s=this.phase==="build"||this.phase==="loading"||this.phase==="start";this.droneModel.root.visible=!n||s,this.planeModel.root.visible=n&&!s,n?(this.planeModel.root.scale.setScalar(i.visualScale),this.planeModel.setCameraTiltDeg(i.defaultCamTiltDeg)):this.droneModel.applyAircraftStyle(i),document.getElementById("brand-badge-txt").textContent=i.badge,document.getElementById("brand-title-txt").textContent=i.name.toUpperCase(),document.getElementById("cfg-aircraft-desc").textContent=i.description,["tinywhoop_65","quad5_freestyle","plane_jet"].forEach(a=>{var r;(r=document.getElementById(`card-${a}`))==null||r.classList.toggle("active",a===t)}),document.getElementById("craft-whoop").classList.toggle("active",t==="tinywhoop_65"),document.getElementById("craft-5inch").classList.toggle("active",t==="quad5_freestyle"),document.getElementById("craft-jet").classList.toggle("active",t==="plane_jet"),document.getElementById("btn-airbrake").classList.toggle("hidden",!n),document.getElementById("cfg-rates").value=String(i.defaultMaxRateDegSec),document.getElementById("out-rates").textContent=`${i.defaultMaxRateDegSec} °/s`,document.getElementById("cfg-cam-tilt").value=String(i.defaultCamTiltDeg),document.getElementById("out-cam-tilt").textContent=`${i.defaultCamTiltDeg}°`,this.phase==="fly"&&(this.resetToCurrentSpawn(),e&&this.showSubAlert(n?"✈ AVIÓN JET 6S · [W] GAS · [SHIFT] POSTQUEMADOR · [X] FRENO":`${i.name.toUpperCase()} LISTO · PULSA [W] O [CLICK IZQ] PARA VOLAR`,2.6))}applyLivery(t){this.liveryId=t;const e=Xr[t];document.getElementById("cfg-livery").value=t,this.planeModel.applyLivery(e),this.droneModel.applyLiveryAccent(e.accentHex)}applyAtmosphere(t){this.atmosphere=t,this.world.applyAtmosphere(t,this.scene,this.lights);const e=t==="night",i=t==="sunset",n=t==="storm";this.postPipeline.setBloomForAtmosphere(e,i,n),this.droneModel.setNightMode(e||n),this.planeModel.setNightMode(e||n);const s={day:"☀ Día",sunset:"🌇 Atardecer",night:"🌙 Noche",storm:"⛈ Tormenta",fog:"🌫 Niebla"};document.getElementById("btn-atmosphere").textContent=s[t]}cycleAtmosphere(){const t=["day","sunset","night","storm"],e=t[(t.indexOf(this.atmosphere)+1)%t.length];this.applyAtmosphere(e),this.phase==="fly"&&this.showSubAlert(`CLIMA: ${document.getElementById("btn-atmosphere").textContent}`,1.5)}cycleSpawnPreset(){const t=this.world.spawnPresets;this.spawnIdx=(this.spawnIdx+1)%t.length;const e=t[this.spawnIdx];document.getElementById("btn-spawn-cycle").textContent=`[P] Lugar: ${e.name.split(" ")[0]}`,this.resetToCurrentSpawn(),this.showSubAlert(`LUGAR: ${e.name.toUpperCase()}`,1.6)}switchWorld(t,e){if(this.world.worldId===t)return;this.sound.init(),t==="apex_circuit"&&!this.apexWorld&&(this.apexWorld=new v0(this.textures));const i=t==="apex_circuit"?this.apexWorld:this.megaparkWorld;this.scene.remove(this.world.group),this.world=i,this.scene.add(this.world.group),this.camera.far=t==="apex_circuit"?2350:980,this.camera.updateProjectionMatrix();const n=t==="apex_circuit"?new x(0,64,372):new x(0,1.9,0);this.physics.configureWorldEnvironment(this.world.bounds,this.world.thermalZones,t==="megapark",n),this.applyAtmosphere(this.atmosphere),this.spawnIdx=0,this.raceManager.setCircuit(this.world.defaultCircuitId,this.world.getCircuitGateCount()),this.world.highlightActiveGate(0),this.world.clearFlightTrail(),this.trickDetector.reset();const s=this.world.spawnPresets[0];document.getElementById("btn-spawn-cycle").textContent=`[P] Lugar: ${s.name.split(" ")[0]}`,document.getElementById("minimap-world-lbl").textContent=t==="apex_circuit"?"APEX 1.4KM":"MEGAPARK GPS";const a=document.getElementById("btn-portal-warp");a.classList.toggle("in-apex",t==="apex_circuit"),a.textContent=t==="apex_circuit"?"[M] 🌀 Volver Megapark":"[M] 🌀 Portal Apex";const r=this.physics.getAircraftSpec().kind==="fixed_wing";if(e)if(t==="apex_circuit"){const h=new x(0,65.5,368);this.physics.reset(h,0,r),this.physics.armed=!0,this.physics.velocity.set(0,.8,r?-34:-18),this.sticks={throttle:r?.56:.48,yaw:0,pitch:0,roll:0}}else{const h=new x(186,12.5,50);this.physics.reset(h,Math.PI*.5,r),this.physics.armed=!0,this.physics.velocity.set(r?-32:-16,.5,0),this.sticks={throttle:r?.54:.45,yaw:0,pitch:0,roll:0}}else this.resetToCurrentSpawn();this.prevDronePos.copy(this.physics.position);const c=this.getActiveVisualRoot();c.position.copy(this.physics.position),c.quaternion.copy(this.physics.quaternion),this.chaseFilteredVel.set(0,0,-1).applyQuaternion(this.physics.quaternion),this.portalCooldown=2.6,this.portalWarpFlashAlpha=.92,this.boostFovKick=14,this.impactShakeTimer=.24,document.getElementById("portal-warp-flash").style.opacity="0.92",this.sound.playPortalWarp(),this.showSubAlert(t==="apex_circuit"?"🌀 ¡CIRCUITO APEX SKY-CANYON! · 24 GATES · ESQUIVA Y PLANEA":"🌀 REGRESO AL MEGAPARK 8-BIT",3.4)}showSubAlert(t,e=2){const i=document.getElementById("osd-subalert");i.textContent=t,i.classList.remove("hidden"),this.gateBannerTimer=e}initStepListDom(){const t=document.getElementById("step-list");t.innerHTML="",Le.forEach((e,i)=>{const n=document.createElement("li");n.className="step-item",n.innerHTML=`<span class="step-index">${i+1}</span><span>${e.shortName}</span>`,n.addEventListener("click",()=>{this.sound.init(),this.userOrbited=!1,this.director.fastLoadingMode=!1,this.director.autoPlay=!1,this.director.setStep(i,!0),this.syncBuildUi()}),t.appendChild(n)})}syncBuildUi(){const t=this.director.currentStep,e=Le[t];document.getElementById("build-progress-text").textContent=`Paso ${t+1} / ${Le.length}`,document.getElementById("part-title").textContent=e.name,document.getElementById("part-desc").textContent=e.description,document.getElementById("spec-mass").textContent=`${e.cumulativeMassGrams} g`,document.getElementById("spec-twr").textContent=e.twrLabel,document.getElementById("btn-play-build").textContent=this.director.autoPlay?"⏸ Pausar":"▶ Reproducir",document.querySelectorAll(".step-item").forEach((i,n)=>{i.classList.toggle("done",n<t),i.classList.toggle("current",n===t)})}updateLoadingOverlay(){const t=Math.round(this.director.getOverallProgress()*100),e=this.director.currentStep,i=Le[e];let n=0;for(let r=0;r<e;r++)n+=Le[r].partCount;n+=Math.round(i.partCount*this.director.stepProgress);const s=Le.reduce((r,c)=>r+c.partCount,0);document.getElementById("loading-stage-name").textContent=i.name.toUpperCase(),document.getElementById("loading-parts-count").textContent=`${Math.min(n,s)} / ${s} PIEZAS`,document.getElementById("loading-pct").textContent=`${t}%`,document.getElementById("loading-bar-fill").style.width=`${t}%`;const a=Math.min(i.cliLogs.length-1,Math.floor(this.director.stepProgress*i.cliLogs.length));document.getElementById("loading-cli-line").textContent=i.cliLogs[a]||"[SYS] ¡Listo para despegar!"}switchPhase(t){this.phase=t,document.getElementById("start-overlay").classList.toggle("hidden",t!=="start"),document.getElementById("loading-overlay").classList.toggle("hidden",t!=="loading"),document.getElementById("topbar").classList.toggle("hidden",t==="start"||t==="loading"),document.getElementById("tab-build").classList.toggle("active",t==="build"),document.getElementById("tab-config").classList.toggle("active",t==="config"),document.getElementById("tab-fly").classList.toggle("active",t==="fly"),document.getElementById("panel-build").classList.toggle("hidden",t!=="build"),document.getElementById("build-transport").classList.toggle("hidden",t!=="build"),document.getElementById("panel-eng-console").classList.toggle("hidden",t!=="build"),document.getElementById("callout-3d").classList.toggle("hidden",t!=="build"),document.getElementById("panel-config").classList.toggle("hidden",t!=="config"),document.getElementById("flight-hud").classList.toggle("hidden",t!=="fly");const e=this.physics.getAircraftSpec().kind==="fixed_wing";if(t==="start")this.physics.armed=!1,this.sound.silenceMotors(!0),this.droneModel.root.visible=!0,this.planeModel.root.visible=!1,this.director.completeAllInstantly(!0),this.droneModel.root.position.set(0,.56,0),this.droneModel.root.quaternion.identity(),this.camera.near=.08,this.camera.fov=52,this.camera.updateProjectionMatrix();else if(t==="loading")this.physics.armed=!1,this.sound.silenceMotors(!0),this.droneModel.root.visible=!0,this.planeModel.root.visible=!1,this.droneModel.root.position.set(0,.56,0),this.droneModel.root.quaternion.identity(),this.orbitYaw=.45,this.orbitPitch=.42,this.orbitDist=1.26,this.userOrbited=!1,this.camera.near=.08,this.camera.fov=54,this.camera.updateProjectionMatrix(),this.director.startFastLoadingSequence(),this.updateLoadingOverlay();else if(t==="build")this.physics.armed=!1,this.sound.silenceMotors(!0),this.droneModel.root.visible=!0,this.planeModel.root.visible=!1,this.director.fastLoadingMode=!1,this.director.autoPlay=!0,this.director.currentStep===Le.length-1&&this.director.stepProgress>=1&&this.director.setStep(0,!0),this.droneModel.root.position.set(0,.56,0),this.droneModel.root.quaternion.identity(),this.camera.near=.08,this.camera.fov=54,this.camera.updateProjectionMatrix(),this.syncBuildUi();else if(t==="config"){this.physics.armed=!1,this.sound.silenceMotors(!0),this.director.fastLoadingMode=!1,this.director.completeAllInstantly(!0),this.droneModel.root.visible=!e,this.planeModel.root.visible=e;const i=this.world.spawnPresets[0].position;this.getActiveVisualRoot().position.copy(i),this.getActiveVisualRoot().quaternion.identity(),this.orbitYaw=.72,this.orbitPitch=.4,this.orbitDist=e?2:1.5,this.camera.near=.08,this.camera.fov=54,this.camera.updateProjectionMatrix()}else this.director.fastLoadingMode=!1,this.director.completeAllInstantly(!0),this.droneModel.root.visible=!e,this.planeModel.root.visible=e,this.resetToCurrentSpawn(),this.camera.near=.25,this.applyCameraMode(this.camMode),this.setFlightMode(this.physics.flightMode),this.applyControlScheme(this.controlScheme)}resetToCurrentSpawn(){const t=this.world.spawnPresets,e=t[this.spawnIdx%t.length]??t[0],i=this.physics.getAircraftSpec().kind==="fixed_wing";this.physics.reset(e.position,e.headingYawRad,i&&e.airbornePlane),this.world.clearFlightTrail(),this.world.highlightActiveGate(0),this.raceManager.resetLap(),this.trickDetector.reset(),this.prevDronePos.copy(this.physics.position),this.impactVignetteAlpha=0,document.getElementById("impact-vignette").style.opacity="0";const n=document.getElementById("btn-airbrake");n.classList.remove("active"),n.textContent="[X] Aerofreno: OFF",i&&e.airbornePlane?(this.physics.armed=!0,this.sticks={throttle:.52,yaw:0,pitch:0,roll:0}):(this.physics.armed=!1,this.sound.silenceMotors(!0),this.sticks={throttle:0,yaw:0,pitch:0,roll:0});const s=this.getActiveVisualRoot();s.position.copy(this.physics.position),s.quaternion.copy(this.physics.quaternion)}applyCameraMode(t){this.camMode=t;const e=document.getElementById("btn-cam-mode");t==="fpv"?(e.textContent="[C] Cám: FPV Gafas",this.currentFov=102):(e.textContent="[C] Cám: 3ª Persona",this.currentFov=70),this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix(),document.getElementById("osd-reticle").classList.toggle("hidden",t!=="fpv")}setFlightMode(t){this.physics.flightMode=t,this.physics.fpvAngleMix=t!=="acro",document.getElementById("fmode-angle").classList.toggle("active",t==="angle"),document.getElementById("fmode-horizon").classList.toggle("active",t==="horizon"),document.getElementById("fmode-acro").classList.toggle("active",t==="acro");const e=t==="angle"?"FÁCIL":t==="horizon"?"MEDIO":"ACRO PRO";document.getElementById("tele-mode-badge").textContent=e,document.getElementById("subtitle-status").textContent=t==="angle"?"Modo Fácil · Estabilizado":t==="horizon"?"Modo Medio · Estabilizado + Giros":"Modo Acro Pro · Control Manual Total"}applyControlScheme(t){this.controlScheme=t,this.mouseNorm.x=0,this.mouseNorm.y=0,this.mouseButtons.left=!1,this.mouseButtons.right=!1;const e=document.getElementById("btn-ctrl-mode"),i=document.getElementById("mouse-gimbal-overlay"),n=document.getElementById("caption-right"),s=document.getElementById("key-help-box");t==="gamepad"?(e.textContent="[G] Control: Mando USB",e.classList.add("active"),i.classList.add("hidden"),n.textContent="Mando",s.innerHTML=`
        <span><b>STICK IZQ (↑/↓)</b> Acelerar / Frenar · <b>(←/→)</b> Girar</span>
        <span><b>R2 / L2</b> Turbo Gas / Freno</span>
        <span><b>STICK DER</b> Inclinar y Ladear</span>
        <span><b>A / B / Y</b> Armar · Reiniciar · Modo</span>
      `):t==="mouse"?(e.textContent="[G] Control: Ratón",e.classList.add("active"),i.classList.toggle("hidden",this.phase!=="fly"),n.textContent="Ratón",s.innerHTML=`
        <span><b>W / CLICK IZQ</b> Despegar y Acelerar</span>
        <span><b>RATÓN</b> Dirección y Giro Suave</span>
        <span><b>SHIFT / CLICK DER</b> Turbo 100%</span>
        <span><b>C / R / L</b> Cámara · Reset · Clima</span>
      `):(e.textContent="[G] Control: Teclado",e.classList.remove("active"),i.classList.add("hidden"),n.textContent="Flechas",s.innerHTML=`
        <span><b>W / SHIFT</b> Acelerar · Turbo 100%</span>
        <span><b>FLECHAS</b> Inclinar y Ladear</span>
        <span><b>Q / E</b> Girar Izquierda / Derecha</span>
        <span><b>C / R / L</b> Cámara · Reset · Clima</span>
      `)}toggleArm(t){this.sound.init();const e=t!==void 0?t:!this.physics.armed,i=this.physics.getAircraftSpec().kind==="fixed_wing";e&&!this.physics.armed?(this.physics.armed=!0,this.sticks.throttle=i?.36:this.physics.flightMode==="acro"?.08:.33,this.sound.playEscStartupMelody()):!e&&this.physics.armed&&(this.physics.armed=!1,this.sticks.throttle=0,this.sound.silenceMotors(!0))}bindUiEvents(){document.getElementById("btn-start-sim").addEventListener("click",()=>{this.handleStartClick()}),document.getElementById("btn-skip-loading").addEventListener("click",()=>{this.sound.init(),this.switchPhase("fly")}),document.getElementById("tab-build").addEventListener("click",()=>this.switchPhase("build")),document.getElementById("tab-config").addEventListener("click",()=>this.switchPhase("config")),document.getElementById("tab-fly").addEventListener("click",()=>this.switchPhase("fly")),document.getElementById("btn-atmosphere").addEventListener("click",()=>this.cycleAtmosphere());const t=document.getElementById("btn-audio");t.addEventListener("click",()=>{const l=this.sound.toggle();t.textContent=l?"Audio: ON":"Audio: OFF"}),document.getElementById("btn-prev-step").addEventListener("click",()=>{this.sound.init(),this.userOrbited=!1,this.director.autoPlay=!1,this.director.setStep(this.director.currentStep-1,!0),this.syncBuildUi()}),document.getElementById("btn-next-step").addEventListener("click",()=>{this.sound.init(),this.userOrbited=!1,this.director.autoPlay=!1,this.director.setStep(this.director.currentStep+1,!0),this.syncBuildUi()}),document.getElementById("btn-play-build").addEventListener("click",()=>{this.sound.init(),this.userOrbited=!1,!this.director.autoPlay&&this.director.currentStep===Le.length-1&&this.director.stepProgress>=1&&this.director.setStep(0,!0),this.director.autoPlay=!this.director.autoPlay,this.syncBuildUi()}),document.getElementById("btn-replay-step").addEventListener("click",()=>{this.sound.init(),this.director.autoPlay=!1,this.director.setStep(this.director.currentStep,!0),this.syncBuildUi()}),document.getElementById("btn-quick-fly").addEventListener("click",()=>this.switchPhase("fly"));const e=document.getElementById("slider-explode");e.addEventListener("input",()=>{this.director.explodeAmount=Number(e.value)/100}),document.getElementById("card-tinywhoop_65").addEventListener("click",()=>this.selectAircraft("tinywhoop_65")),document.getElementById("card-quad5_freestyle").addEventListener("click",()=>this.selectAircraft("quad5_freestyle")),document.getElementById("card-plane_jet").addEventListener("click",()=>this.selectAircraft("plane_jet"));const i=document.getElementById("cfg-livery");i.addEventListener("change",()=>this.applyLivery(i.value));const n=document.getElementById("cfg-rates");n.addEventListener("input",()=>{this.physics.config.maxRateDegSec=Number(n.value),document.getElementById("out-rates").textContent=`${n.value} °/s`});const s=document.getElementById("cfg-cam-tilt");s.addEventListener("input",()=>{const l=Number(s.value);this.physics.config.camTiltDeg=l,this.droneModel.setCameraTiltDeg(l),this.planeModel.setCameraTiltDeg(l),document.getElementById("out-cam-tilt").textContent=`${l}°`});const a=document.getElementById("cfg-wind");a.addEventListener("input",()=>{const l=Number(a.value);this.physics.config.windSpeedMps=l,document.getElementById("out-wind").textContent=`${l} m/s`});const r=document.getElementById("gp-map"),c=document.getElementById("gp-inv-thr"),h=document.getElementById("gp-full-thr");r&&c&&h&&(r.value=this.gamepad.calibration.map,c.checked=this.gamepad.calibration.invertThrottle,h.checked=this.gamepad.calibration.fullRangeThrottle,r.addEventListener("change",()=>{this.gamepad.applyPreset(r.value),c.checked=this.gamepad.calibration.invertThrottle,h.checked=this.gamepad.calibration.fullRangeThrottle}),c.addEventListener("change",()=>{this.gamepad.calibration.invertThrottle=c.checked,this.gamepad.saveCalibration()}),h.addEventListener("change",()=>{this.gamepad.calibration.fullRangeThrottle=h.checked,this.gamepad.saveCalibration()})),document.getElementById("btn-launch-from-cfg").addEventListener("click",()=>this.switchPhase("fly")),document.getElementById("craft-whoop").addEventListener("click",()=>this.selectAircraft("tinywhoop_65")),document.getElementById("craft-5inch").addEventListener("click",()=>this.selectAircraft("quad5_freestyle")),document.getElementById("craft-jet").addEventListener("click",()=>this.selectAircraft("plane_jet")),document.getElementById("fmode-angle").addEventListener("click",()=>this.setFlightMode("angle")),document.getElementById("fmode-horizon").addEventListener("click",()=>this.setFlightMode("horizon")),document.getElementById("fmode-acro").addEventListener("click",()=>this.setFlightMode("acro")),document.getElementById("btn-cam-mode").addEventListener("click",()=>{this.applyCameraMode(this.camMode==="chase"?"fpv":"chase")}),document.getElementById("btn-ctrl-mode").addEventListener("click",()=>{const l=["mouse","keyboard","gamepad"],u=l[(l.indexOf(this.controlScheme)+1)%l.length];this.applyControlScheme(u)}),document.getElementById("btn-spawn-cycle").addEventListener("click",()=>this.cycleSpawnPreset()),document.getElementById("btn-portal-warp").addEventListener("click",()=>{const l=this.world.worldId==="megapark"?"apex_circuit":"megapark";this.switchWorld(l,!1)}),document.getElementById("btn-airbrake").addEventListener("click",()=>this.toggleAirbrake()),document.getElementById("btn-reset-drone").addEventListener("click",()=>this.resetToCurrentSpawn())}toggleAirbrake(){if(this.physics.getAircraftSpec().kind!=="fixed_wing")return;this.physics.airbrakeActive=!this.physics.airbrakeActive,this.sound.playVtolServo(!this.physics.airbrakeActive);const t=document.getElementById("btn-airbrake");t.classList.toggle("active",this.physics.airbrakeActive),t.textContent=this.physics.airbrakeActive?"[X] Aerofreno: ON":"[X] Aerofreno: OFF"}bindInputEvents(){const t=document.getElementById("sim-canvas");t.addEventListener("contextmenu",e=>{this.phase==="fly"&&this.controlScheme==="mouse"&&e.preventDefault()}),t.addEventListener("pointerdown",e=>{if(!(this.phase==="start"||this.phase==="loading")){if(this.sound.init(),this.phase==="fly"&&this.controlScheme==="mouse"){e.button===0?(this.mouseButtons.left=!0,this.physics.armed||this.toggleArm(!0)):e.button===2&&(this.mouseButtons.right=!0,this.physics.armed||this.toggleArm(!0));return}this.isDraggingOrbit=!0,this.userOrbited=!0,this.prevMouse={x:e.clientX,y:e.clientY}}}),window.addEventListener("pointermove",e=>{if(this.phase==="fly"&&this.controlScheme==="mouse"){const s=window.innerWidth*.5,a=window.innerHeight*.5,r=Math.min(window.innerWidth,window.innerHeight)*.24,c=(e.clientX-s)/r,h=-(e.clientY-a)/r,l=Math.hypot(c,h),u=.06;if(l<=u)this.mouseNorm.x=0,this.mouseNorm.y=0;else{const f=Math.min(1,(l-u)/(1-u));this.mouseNorm.x=c/l*f,this.mouseNorm.y=h/l*f}}if(!this.isDraggingOrbit)return;const i=e.clientX-this.prevMouse.x,n=e.clientY-this.prevMouse.y;this.prevMouse={x:e.clientX,y:e.clientY},this.orbitYaw-=i*.007,this.orbitPitch=Q.clamp(this.orbitPitch+n*.006,.08,1.35)}),window.addEventListener("pointerup",e=>{this.isDraggingOrbit=!1,e.button===0&&(this.mouseButtons.left=!1),e.button===2&&(this.mouseButtons.right=!1)}),t.addEventListener("wheel",e=>{(this.phase==="build"||this.phase==="config")&&(this.userOrbited=!0,this.orbitDist=Q.clamp(this.orbitDist+e.deltaY*.0012,.65,3.6))},{passive:!0}),window.addEventListener("keydown",e=>{if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e.code)&&(this.phase==="fly"||this.phase==="loading"||this.phase==="start")&&e.preventDefault(),this.keysDown.add(e.code),this.phase==="start"){(e.code==="Space"||e.code==="Enter")&&this.handleStartClick();return}if(this.phase==="loading"){(e.code==="Space"||e.code==="Enter"||e.code==="Escape")&&this.switchPhase("fly");return}if(e.code==="KeyL"&&!e.repeat){this.cycleAtmosphere();return}if(this.phase==="fly")if(e.code==="Space"&&!e.repeat)this.toggleArm();else if(e.code==="KeyW"&&!this.physics.armed)this.toggleArm(!0);else if(e.code==="Digit1")this.setFlightMode("angle");else if(e.code==="Digit2")this.setFlightMode("horizon");else if(e.code==="Digit3")this.setFlightMode("acro");else if(e.code==="KeyC"&&!e.repeat)this.applyCameraMode(this.camMode==="chase"?"fpv":"chase");else if(e.code==="KeyG"&&!e.repeat){const i=["mouse","keyboard","gamepad"];this.applyControlScheme(i[(i.indexOf(this.controlScheme)+1)%i.length])}else if(e.code==="KeyP"&&!e.repeat)this.cycleSpawnPreset();else if(e.code==="KeyM"&&!e.repeat){const i=this.world.worldId==="megapark"?"apex_circuit":"megapark";this.switchWorld(i,!1)}else e.code==="KeyX"&&!e.repeat?this.toggleAirbrake():e.code==="KeyR"&&!e.repeat&&this.resetToCurrentSpawn()}),window.addEventListener("keyup",e=>{this.keysDown.delete(e.code)})}updateFlightInputs(t){const e=this.gamepad.poll(),i=document.getElementById("gp-status");i&&(e.connected?(i.textContent=`✓ Conectado: ${e.name}`,i.classList.add("connected")):(i.textContent="Conecta un mando Xbox/PS5 o emisora FPV USB y mueve un stick",i.classList.remove("connected")));const n=document.getElementById("gp-map"),s=document.getElementById("gp-inv-thr"),a=document.getElementById("gp-full-thr");n&&document.activeElement!==n&&(n.value=this.gamepad.calibration.map),s&&(s.checked=this.gamepad.calibration.invertThrottle),a&&(a.checked=this.gamepad.calibration.fullRangeThrottle);const r=document.getElementById("gp-bar-thr"),c=document.getElementById("gp-bar-yaw"),h=document.getElementById("gp-bar-pitch"),l=document.getElementById("gp-bar-roll");if(r&&c&&h&&l&&(r.style.width=`${Math.round((e.connected?e.sticks.throttle:0)*100)}%`,c.style.width=`${Math.round(((e.connected?e.sticks.yaw:0)*.5+.5)*100)}%`,h.style.width=`${Math.round(((e.connected?e.sticks.pitch:0)*.5+.5)*100)}%`,l.style.width=`${Math.round(((e.connected?e.sticks.roll:0)*.5+.5)*100)}%`),e.connected&&this.phase==="fly"&&(e.hasActiveInput&&this.controlScheme!=="gamepad"&&(this.applyControlScheme("gamepad"),this.showSubAlert(`MANDO DETECTADO: ${e.name}`,2)),!this.physics.armed&&e.throttleIntent>.22&&this.toggleArm(!0),e.armTogglePressed&&this.toggleArm(),e.resetPressed&&this.resetToCurrentSpawn(),e.modeCyclePressed)){const p=["angle","horizon","acro"];this.setFlightMode(p[(p.indexOf(this.physics.flightMode)+1)%p.length])}if(this.controlScheme==="gamepad"&&e.connected){if(this.sticks.throttle=this.physics.armed?e.sticks.throttle:0,this.sticks.yaw=e.sticks.yaw,this.sticks.pitch=e.sticks.pitch,this.sticks.roll=e.sticks.roll,this.physics.getAircraftSpec().kind==="fixed_wing"){if(e.brakeActive&&!this.gamepadBrakeEngaged){this.gamepadBrakeEngaged=!0,this.physics.airbrakeActive=!0;const p=document.getElementById("btn-airbrake");p&&(p.classList.add("active"),p.textContent="[X] Aerofreno: ON")}else if(!e.brakeActive&&this.gamepadBrakeEngaged){this.gamepadBrakeEngaged=!1,this.physics.airbrakeActive=!1;const p=document.getElementById("btn-airbrake");p&&(p.classList.remove("active"),p.textContent="[X] Aerofreno: OFF")}}document.getElementById("mouse-gimbal-overlay").classList.add("hidden")}else this.gamepadBrakeEngaged=!1,this.updateKeyboardAndMouseSticks(t);const u=document.getElementById("stick-left"),f=document.getElementById("stick-thr-bar"),d=document.getElementById("stick-right");u.style.left=`${50+this.sticks.yaw*40}%`,u.style.top=`${90-this.sticks.throttle*80}%`,f&&(f.style.height=`${Math.round(this.sticks.throttle*100)}%`),d.style.left=`${50+this.sticks.roll*40}%`,d.style.top=`${50-this.sticks.pitch*40}%`}updateKeyboardAndMouseSticks(t){const e=this.controlScheme==="mouse",i=this.physics.getAircraftSpec().kind==="fixed_wing",n=this.keysDown.has("KeyW")||e&&this.mouseButtons.left,s=this.keysDown.has("KeyS"),a=this.keysDown.has("ShiftLeft")||this.keysDown.has("ShiftRight")||e&&this.mouseButtons.right,r=this.keysDown.has("ArrowUp"),c=this.keysDown.has("ArrowDown"),h=this.keysDown.has("ArrowLeft"),l=this.keysDown.has("ArrowRight"),u=this.keysDown.has("KeyQ"),f=this.keysDown.has("KeyE");if(this.physics.armed)if(i){let g=this.physics.position.y>1.8?.44:.18;a?g=1:n?g=.78:s&&(g=.05),this.sticks.throttle=Q.lerp(this.sticks.throttle,g,Math.min(1,(a?10:4.2)*t))}else{let m=this.physics.flightMode==="acro"?.06:this.physics.config.cells===6?.33:.42;n||a?(this.holdTimers.w=Math.min(1.2,this.holdTimers.w+t),a?m=1:this.holdTimers.w<.24?m=.36+this.holdTimers.w/.24*.14:m=Q.lerp(.5,.88,Q.smoothstep(this.holdTimers.w,.24,.8))):s&&this.physics.flightMode!=="acro"?m=.14:this.holdTimers.w=0;const b=n||a?a?16:7.5:6.2;this.sticks.throttle=Q.lerp(this.sticks.throttle,m,Math.min(1,b*t))}else this.sticks.throttle=0,this.holdTimers.w=0;const d=(g,m,b)=>{if(m===0){this.holdTimers[b]=0;const B=Q.lerp(g,0,Math.min(1,26*t));return Math.abs(B)<.01?0:B}Math.sign(g)!==0&&Math.sign(g)!==m&&(this.holdTimers[b]=0),this.holdTimers[b]=Math.min(.85,this.holdTimers[b]+t);const w=this.holdTimers[b],S=w<.14?.32+w/.14*.32:Q.lerp(.64,1,Q.smoothstep(w,.14,.34));return Q.lerp(g,m*S,Math.min(1,22*t))},p=(r?1:0)-(c?1:0);if(e){this.sticks.pitch=p===0?Q.lerp(this.sticks.pitch,this.mouseNorm.y,Math.min(1,28*t)):d(this.sticks.pitch,p,"pitch"),this.sticks.roll=Q.lerp(this.sticks.roll,this.mouseNorm.x,Math.min(1,28*t));const g=(f||l?1:0)-(u||h?1:0);this.sticks.yaw=d(this.sticks.yaw,g,"yaw")}else{const g=(l?1:0)-(h?1:0),m=(f?1:0)-(u?1:0);this.sticks.pitch=d(this.sticks.pitch,p,"pitch"),this.sticks.roll=d(this.sticks.roll,g,"roll"),this.sticks.yaw=d(this.sticks.yaw,m,"yaw")}if(document.getElementById("mouse-gimbal-overlay").classList.toggle("hidden",!e),e){const g=window.innerWidth*.5,m=window.innerHeight*.5,b=Math.min(window.innerWidth,window.innerHeight)*.2,w=g+this.sticks.roll*b,S=m-this.sticks.pitch*b;document.getElementById("mg-ring").setAttribute("r",b.toFixed(0));const B=document.getElementById("mg-tether");B.setAttribute("x1",g.toFixed(0)),B.setAttribute("y1",m.toFixed(0)),B.setAttribute("x2",w.toFixed(0)),B.setAttribute("y2",S.toFixed(0));const D=document.getElementById("mg-pip");D.setAttribute("x",(w-5).toFixed(0)),D.setAttribute("y",(S-5).toFixed(0))}}getCurrentZone(t){return this.world.getZoneName(t)}updateCamera(t,e){this.prevCamPos.copy(this.camera.position);const i=this.getActiveVisualRoot(),n=i.position;if(this.phase==="start"){const c=e*.35;this.camera.position.set(Math.sin(c)*1.45,1.15+Math.sin(e*.6)*.1,Math.cos(c)*1.45),this.camera.up.set(0,1,0),this.camera.lookAt(0,.68,0);return}if(this.phase==="loading"){const c=this.director.getOverallProgress();this.orbitYaw+=t*1.32;const h=.34+Math.sin(e*2)*.12,l=Q.lerp(1.42,1.1,c)+Math.cos(e*2.4)*.06,u=new x(n.x+Math.sin(this.orbitYaw)*Math.cos(h)*l,n.y+Math.sin(h)*l+.06,n.z+Math.cos(this.orbitYaw)*Math.cos(h)*l);this.smoothCamPos.lerp(u,Math.min(1,8*t)),this.smoothCamLook.lerp(n.clone().add(new x(0,.07,0)),Math.min(1,9*t)),this.camera.position.copy(this.smoothCamPos),this.camera.up.set(0,1,0),this.camera.lookAt(this.smoothCamLook);return}if(this.phase==="build"||this.phase==="config"){const c=Le[this.director.currentStep],h=this.userOrbited?0:Math.sin(e*.9)*.45,l=this.orbitYaw+h,u=new x(n.x+Math.sin(l)*Math.cos(this.orbitPitch)*this.orbitDist,n.y+Math.sin(this.orbitPitch)*this.orbitDist+.08,n.z+Math.cos(l)*Math.cos(this.orbitPitch)*this.orbitDist),f=n.clone().add(this.phase==="build"?c.cameraLookAt:new x(0,.09,0));if(this.smoothCamPos.lerp(u,Math.min(1,5.5*t)),this.smoothCamLook.lerp(f,Math.min(1,6.8*t)),this.camera.position.copy(this.smoothCamPos),this.camera.up.set(0,1,0),this.camera.lookAt(this.smoothCamLook),this.phase==="build"){const d=document.getElementById("callout-3d"),v=c.calloutAnchor.clone().applyMatrix4(this.droneModel.root.matrixWorld).project(this.camera),g=(v.x*.5+.5)*window.innerWidth,m=(-v.y*.5+.5)*window.innerHeight,b=Math.max(330,window.innerWidth-330-(d.offsetWidth||240));d.style.left=`${Q.clamp(g+14,330,b).toFixed(0)}px`,d.style.top=`${Q.clamp(m-36,86,window.innerHeight-130).toFixed(0)}px`,document.getElementById("callout-title").textContent=c.calloutTitle,document.getElementById("callout-spec").textContent=c.calloutSpec}return}const s=this.physics.telemetry,a=s.vehicleKind==="fixed_wing",r=Q.clamp(s.airspeedKmh/(a?240:150),0,1);if(this.boostFovKick>0&&(this.boostFovKick=Math.max(0,this.boostFovKick-t*18)),this.camMode==="fpv"){const c=(a?96:102)+r*14+s.afterburnerLevel*6+this.boostFovKick;this.currentFov=Q.lerp(this.currentFov,c,Math.min(1,8.5*t)),this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix(),i.updateMatrixWorld(!0);const h=new x,l=new fi;this.getActiveFpvAnchor().getWorldPosition(h),this.getActiveFpvAnchor().getWorldQuaternion(l);const u=(this.impactShakeTimer>0?this.impactShakeTimer*.12:0)+s.destabLevel*.018;u>5e-4&&l.multiply(new fi().setFromEuler(new qe((Math.random()-.5)*u,(Math.random()-.5)*u,(Math.random()-.5)*u))),this.camera.position.copy(h),this.camera.quaternion.copy(l)}else{const c=70+r*14+s.afterburnerLevel*6+this.boostFovKick;this.currentFov=Q.lerp(this.currentFov,c,Math.min(1,7*t)),this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix();const h=new x(0,0,-1).applyQuaternion(this.physics.quaternion);h.y=Q.clamp(h.y*.35,-.35,.35),h.lengthSq()<.01&&h.set(0,0,-1),h.normalize();const l=this.physics.velocity.clone();l.length()>2.5&&(l.normalize(),h.lerp(l,.45).normalize()),this.chaseFilteredVel.lerp(h,Math.min(1,7.5*t)).normalize();const u=(a?3.2:1.9)+r*1.25,f=n.clone().addScaledVector(this.chaseFilteredVel,-u).add(new x(0,a?1.05:.72,0));f.y=Math.max(.32,f.y),this.camera.position.lerp(f,Math.min(1,14*t)),this.camera.up.set(0,1,0),this.camera.lookAt(n.clone().addScaledVector(this.chaseFilteredVel,2.2).add(new x(0,.14,0)))}}updateFlightHud(t,e){const i=this.physics.telemetry,n=i.vehicleKind==="fixed_wing";if(document.getElementById("tele-speed").textContent=`${Math.round(i.airspeedKmh)} km/h`,document.getElementById("tele-alt").textContent=`${i.altitudeM.toFixed(1)} m`,document.getElementById("tele-volts").textContent=`${i.packVoltage.toFixed(1)} V`,document.getElementById("tele-zone").textContent=this.getCurrentZone(this.physics.position),document.getElementById("tele-gates").textContent=`${this.raceManager.gatesPassedInLap} / ${this.raceManager.totalGates}`,document.getElementById("tele-timer").textContent=`${this.raceManager.lapTimeSec.toFixed(1)} s`,document.getElementById("tele-pb").textContent=this.raceManager.bestLapSec!==null?`${this.raceManager.bestLapSec.toFixed(1)} s`:"--.- s",document.getElementById("tele-score").textContent=`${this.trickDetector.totalScore} pts`,this.impactVignetteAlpha>0&&(this.impactVignetteAlpha=Math.max(0,this.impactVignetteAlpha-t*2.8),document.getElementById("impact-vignette").style.opacity=this.impactVignetteAlpha.toFixed(2)),this.portalWarpFlashAlpha>0&&(this.portalWarpFlashAlpha=Math.max(0,this.portalWarpFlashAlpha-t*1.65),document.getElementById("portal-warp-flash").style.opacity=this.portalWarpFlashAlpha.toFixed(2)),this.camMode==="fpv"){const r=new qe().setFromQuaternion(this.physics.quaternion,"YXZ"),c=Q.radToDeg(r.z),h=Q.radToDeg(r.x),l=Q.clamp(h*1.85,-72,72);document.getElementById("osd-horizon").style.transform=`translateY(${l.toFixed(1)}px) rotate(${c.toFixed(1)}deg)`,document.getElementById("osd-thr-pct").textContent=`GAS ${i.throttlePct}%`,document.getElementById("osd-pitch-deg").textContent=`${(-h).toFixed(0)}°`}this.updateNextGateChevron(),this.updatePortalWaypoint();const s=document.getElementById("osd-trick-box");this.trickDetector.comboTimer>0?(s.classList.remove("hidden"),document.getElementById("osd-trick-bar").style.width=`${Math.min(100,this.trickDetector.comboTimer/4.2*100).toFixed(0)}%`,document.getElementById("osd-total-score").textContent=`SCORE: ${this.trickDetector.totalScore}`):s.classList.add("hidden");const a=document.getElementById("osd-alert");this.physics.armed?i.inThermalStrength>.22?(a.className="osd-alert thermal",a.textContent=`☀ CORRIENTE TÉRMICA +${Math.round(i.inThermalStrength*100)}% · ¡PLANEA!`):i.stallIntensity>.35?(a.className="osd-alert danger",a.textContent="BAJA EL MORRO Y DA GAS PARA GANAR VELOCIDAD"):(a.className="osd-alert armed",a.textContent=`${this.physics.getAircraftSpec().shortName.toUpperCase()} · ${i.airspeedKmh.toFixed(0)} KM/H`):(a.className="osd-alert",a.textContent=n?"✈ AVIÓN LISTO — PULSA [W] O [CLICK IZQ] PARA DESPEGAR":"LISTO — PULSA [W] O [CLICK IZQ] PARA DESPEGAR"),this.minimap.update(this.world.worldId,this.physics.position,this.physics.quaternion,this.world.getCircuitGates(),this.world.activeGateIndex,this.world.getTrainPosition(),this.world.portals,this.world.thermalZones,n,e),this.impactShakeTimer>0&&(this.impactShakeTimer=Math.max(0,this.impactShakeTimer-t)),this.gateBannerTimer>0&&(this.gateBannerTimer-=t,this.gateBannerTimer<=0&&document.getElementById("osd-subalert").classList.add("hidden"))}updatePortalWaypoint(){const t=document.getElementById("osd-portal-arrow"),e=this.world.portals[0];if(!e){t.classList.add("hidden");return}const i=this.physics.position.distanceTo(e.position);if(this.world.worldId==="apex_circuit"&&i>220){t.classList.add("hidden");return}const n=e.position.clone().add(new x(0,12,0)).project(this.camera),s=n.z>1;let a=(n.x*.5+.5)*window.innerWidth,r=(-n.y*.5+.5)*window.innerHeight;s&&(a=window.innerWidth-a,r=window.innerHeight-110);const c=Q.clamp(a,336,Math.max(346,window.innerWidth-336)),h=Q.clamp(r,118,Math.max(128,window.innerHeight-156));t.classList.remove("hidden"),t.style.left=`${c.toFixed(0)}px`,t.style.top=`${h.toFixed(0)}px`,document.getElementById("osd-portal-dist").textContent=this.world.worldId==="megapark"?`🌀 PORTAL APEX · ${Math.round(i)}m`:`🌀 VOLVER MEGAPARK · ${Math.round(i)}m`}updateNextGateChevron(){const t=document.getElementById("osd-gate-arrow"),e=this.world.getActiveGate();if(!e){t.classList.add("hidden");return}const i=this.physics.position.distanceTo(e.position),n=e.position.clone().project(this.camera),s=n.z>1;let a=(n.x*.5+.5)*window.innerWidth,r=(-n.y*.5+.5)*window.innerHeight;s&&(a=window.innerWidth-a,r=window.innerHeight-90);const c=Q.clamp(a,320,Math.max(330,window.innerWidth-320)),h=Q.clamp(r,96,Math.max(106,window.innerHeight-148)),l=s||Math.abs(a-c)>2||Math.abs(r-h)>2,u=document.getElementById("osd-gate-chevron");u.style.transform=l?`rotate(${(Math.atan2(r-window.innerHeight*.5,a-window.innerWidth*.5)+Math.PI*.5).toFixed(2)}rad)`:"rotate(180deg)",t.classList.remove("hidden"),t.style.left=`${c.toFixed(0)}px`,t.style.top=`${h.toFixed(0)}px`,document.getElementById("osd-gate-dist").textContent=`GATE ${this.world.activeGateIndex+1} · ${Math.round(i)}m`}onResize(){this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight),this.postPipeline.resize(window.innerWidth,window.innerHeight)}}new A0;
