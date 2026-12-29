import{b as oo,f as cs,l as Fi}from"./chunk-LCAZ3MIQ.js";import{a as ao}from"./chunk-FVPVEPSK.js";var Fa="160",Np={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Fp={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},th=0,co=1,eh=2;var xl=1,nh=2,on=3,Cn=0,Ae=1,ln=2;var Tn=0,gi=1,lo=2,ho=3,uo=4,Oa=5,hn=100,ih=101,sh=102,fo=103,po=104,rh=200,Ba=201,ah=202,oh=203,Jr=204,Zi=205,ch=206,lh=207,hh=208,uh=209,dh=210,fh=211,ph=212,mh=213,gh=214,_h=0,xh=1,vh=2,Os=3,yh=4,Mh=5,Sh=6,bh=7,vl=0,Eh=1,wh=2,An=0,Th=1,Ah=2,Rh=3,Ch=4,Ph=5,Lh=6,mo="attached",Ih="detached",yl=300,vi=301,yi=302,$r=303,Kr=304,rr=306,Qr=1e3,Ye=1001,jr=1002,fe=1003,go=1004;var mr=1005;var Be=1006,Uh=1007;var Ji=1008,Op=1008,Rn=1009,Dh=1010,Nh=1011,za=1012,Ml=1013,En=1014,Te=1015,Xn=1016,Sl=1017,bl=1018,Hn=1020,Fh=1021,ue=1023,Oh=1024,Bh=1025,Gn=1026,Mi=1027,zh=1028,El=1029,kh=1030,wl=1031,Tl=1033,gr=33776,_r=33777,xr=33778,vr=33779,_o=35840,xo=35841,vo=35842,yo=35843,Al=36196,Mo=37492,So=37496,bo=37808,Eo=37809,wo=37810,To=37811,Ao=37812,Ro=37813,Co=37814,Po=37815,Lo=37816,Io=37817,Uo=37818,Do=37819,No=37820,Fo=37821,yr=36492,Oo=36494,Bo=36495,Vh=36283,zo=36284,ko=36285,Vo=36286;var Bs=2300,zs=2301,Mr=2302,Ho=2400,Go=2401,Wo=2402,Hh=2500;var Bp=0,zp=1,kp=2,Rl=3e3,Wn=3001,Gh=3200,Wh=3201,Cl=0,Xh=1,ze="",pe="srgb",fn="srgb-linear",ka="display-p3",ar="display-p3-linear",ks="linear",Kt="srgb",Vs="rec709",Hs="p3";var $n=7680;var Xo=519,qh=512,Yh=513,Zh=514,Pl=515,Jh=516,$h=517,Kh=518,Qh=519,ta=35044,or=35048;var qo="300 es",ea=1035,un=2e3,Gs=2001,Pn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yo=1234567,Wi=Math.PI/180,Si=180/Math.PI;function Ze(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xe[i&255]+xe[i>>8&255]+xe[i>>16&255]+xe[i>>24&255]+"-"+xe[t&255]+xe[t>>8&255]+"-"+xe[t>>16&15|64]+xe[t>>24&255]+"-"+xe[e&63|128]+xe[e>>8&255]+"-"+xe[e>>16&255]+xe[e>>24&255]+xe[n&255]+xe[n>>8&255]+xe[n>>16&255]+xe[n>>24&255]).toLowerCase()}function me(i,t,e){return Math.max(t,Math.min(e,i))}function Va(i,t){return(i%t+t)%t}function jh(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function t1(i,t,e){return i!==t?(e-i)/(t-i):0}function Xi(i,t,e){return(1-e)*i+e*t}function e1(i,t,e,n){return Xi(i,t,1-Math.exp(-e*n))}function n1(i,t=1){return t-Math.abs(Va(i,t*2)-t)}function i1(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function s1(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function r1(i,t){return i+Math.floor(Math.random()*(t-i+1))}function a1(i,t){return i+Math.random()*(t-i)}function o1(i){return i*(.5-Math.random())}function c1(i){i!==void 0&&(Yo=i);let t=Yo+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function l1(i){return i*Wi}function h1(i){return i*Si}function na(i){return(i&i-1)===0&&i!==0}function u1(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ws(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function d1(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),m=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*m,a*l);break;case"YXY":i.set(c*m,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*m,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Xt(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Vp={DEG2RAD:Wi,RAD2DEG:Si,generateUUID:Ze,clamp:me,euclideanModulo:Va,mapLinear:jh,inverseLerp:t1,lerp:Xi,damp:e1,pingpong:n1,smoothstep:i1,smootherstep:s1,randInt:r1,randFloat:a1,randFloatSpread:o1,seededRandom:c1,degToRad:l1,radToDeg:h1,isPowerOfTwo:na,ceilPowerOfTwo:u1,floorPowerOfTwo:Ws,setQuaternionFromProperEuler:d1,normalize:Xt,denormalize:Qe},Vt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],m=n[5],g=n[8],_=s[0],p=s[3],d=s[6],E=s[1],x=s[4],A=s[7],C=s[2],T=s[5],w=s[8];return r[0]=o*_+a*E+c*C,r[3]=o*p+a*x+c*T,r[6]=o*d+a*A+c*w,r[1]=l*_+h*E+u*C,r[4]=l*p+h*x+u*T,r[7]=l*d+h*A+u*w,r[2]=f*_+m*E+g*C,r[5]=f*p+m*x+g*T,r[8]=f*d+m*A+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,m=l*r-o*c,g=e*u+n*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=m*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Sr.makeScale(t,e)),this}rotate(t){return this.premultiply(Sr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Sr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Sr=new zt;function Ll(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function $i(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function f1(){let i=$i("canvas");return i.style.display="block",i}var Zo={};function qi(i){i in Zo||(Zo[i]=!0,console.warn(i))}var Jo=new zt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),$o=new zt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ls={[fn]:{transfer:ks,primaries:Vs,toReference:i=>i,fromReference:i=>i},[pe]:{transfer:Kt,primaries:Vs,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[ar]:{transfer:ks,primaries:Hs,toReference:i=>i.applyMatrix3($o),fromReference:i=>i.applyMatrix3(Jo)},[ka]:{transfer:Kt,primaries:Hs,toReference:i=>i.convertSRGBToLinear().applyMatrix3($o),fromReference:i=>i.applyMatrix3(Jo).convertLinearToSRGB()}},p1=new Set([fn,ar]),qt={enabled:!0,_workingColorSpace:fn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!p1.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=ls[t].toReference,s=ls[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return ls[i].primaries},getTransfer:function(i){return i===ze?ks:ls[i].transfer}};function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Kn,Xs=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Kn===void 0&&(Kn=$i("canvas")),Kn.width=t.width,Kn.height=t.height;let n=Kn.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Kn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$i("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_i(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_i(e[n]/255)*255):e[n]=_i(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},m1=0,qs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:m1++}),this.uuid=Ze(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Er(s[o].image)):r.push(Er(s[o]))}else r=Er(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Er(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xs.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var g1=0,Ue=class i extends Pn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ye,s=Ye,r=Be,o=Ji,a=ue,c=Rn,l=i.DEFAULT_ANISOTROPY,h=ze){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:g1++}),this.uuid=Ze(),this.name="",this.source=new qs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(qi("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Wn?pe:ze),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qr:t.x=t.x-Math.floor(t.x);break;case Ye:t.x=t.x<0?0:1;break;case jr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qr:t.y=t.y-Math.floor(t.y);break;case Ye:t.y=t.y<0?0:1;break;case jr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return qi("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===pe?Wn:Rl}set encoding(t){qi("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Wn?pe:ze}};Ue.DEFAULT_IMAGE=null;Ue.DEFAULT_MAPPING=yl;Ue.DEFAULT_ANISOTROPY=1;var Yt=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],m=c[5],g=c[9],_=c[2],p=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(l+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,A=(m+1)/2,C=(d+1)/2,T=(h+f)/4,w=(u+_)/4,D=(g+p)/4;return x>A&&x>C?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=T/n,r=w/n):A>C?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=T/s,r=D/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=w/r,s=D/r),this.set(n,s,r,e),this}let E=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(E)<.001&&(E=1),this.x=(p-g)/E,this.y=(u-_)/E,this.z=(f-h)/E,this.w=Math.acos((l+m+d-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ia=class extends Pn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Yt(0,0,t,e),this.scissorTest=!1,this.viewport=new Yt(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(qi("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Wn?pe:ze),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Be,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Ue(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new qs(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends ia{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ys=class extends Ue{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fe,this.minFilter=fe,this.wrapR=Ye,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sa=class extends Ue{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fe,this.minFilter=fe,this.wrapR=Ye,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ke=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],m=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=m,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==f||l!==m||h!==g){let p=1-a,d=c*f+l*m+h*g+u*_,E=d>=0?1:-1,x=1-d*d;if(x>Number.EPSILON){let C=Math.sqrt(x),T=Math.atan2(C,d*E);p=Math.sin(p*T)/C,a=Math.sin(a*T)/C}let A=a*E;if(c=c*p+f*A,l=l*p+m*A,h=h*p+g*A,u=u*p+_*A,p===1-a){let C=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=C,l*=C,h*=C,u*=C}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],m=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*m-l*f,t[e+1]=c*g+h*f+l*u-a*m,t[e+2]=l*g+h*m+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),m=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*m*g,this._y=l*m*u-f*h*g,this._z=l*h*g+f*m*u,this._w=l*h*u-f*m*g;break;case"YXZ":this._x=f*h*u+l*m*g,this._y=l*m*u-f*h*g,this._z=l*h*g-f*m*u,this._w=l*h*u+f*m*g;break;case"ZXY":this._x=f*h*u-l*m*g,this._y=l*m*u+f*h*g,this._z=l*h*g+f*m*u,this._w=l*h*u-f*m*g;break;case"ZYX":this._x=f*h*u-l*m*g,this._y=l*m*u+f*h*g,this._z=l*h*g-f*m*u,this._w=l*h*u+f*m*g;break;case"YZX":this._x=f*h*u+l*m*g,this._y=l*m*u+f*h*g,this._z=l*h*g-f*m*u,this._w=l*h*u-f*m*g;break;case"XZY":this._x=f*h*u-l*m*g,this._y=l*m*u-f*h*g,this._z=l*h*g+f*m*u,this._w=l*h*u+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(n>a&&n>u){let m=2*Math.sqrt(1+n-a-u);this._w=(h-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>u){let m=2*Math.sqrt(1+a-n-u);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+u-n-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ko.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ko.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wr.copy(this).projectOnVector(t),this.sub(wr)}reflect(t){return this.sub(wr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wr=new L,Ko=new ke,Ve=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(We.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(We.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=We.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,We):We.fromBufferAttribute(r,o),We.applyMatrix4(t.matrixWorld),this.expandByPoint(We);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),hs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),hs.copy(n.boundingBox)),hs.applyMatrix4(t.matrixWorld),this.union(hs)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,We),We.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Oi),us.subVectors(this.max,Oi),Qn.subVectors(t.a,Oi),jn.subVectors(t.b,Oi),ti.subVectors(t.c,Oi),vn.subVectors(jn,Qn),yn.subVectors(ti,jn),Fn.subVectors(Qn,ti);let e=[0,-vn.z,vn.y,0,-yn.z,yn.y,0,-Fn.z,Fn.y,vn.z,0,-vn.x,yn.z,0,-yn.x,Fn.z,0,-Fn.x,-vn.y,vn.x,0,-yn.y,yn.x,0,-Fn.y,Fn.x,0];return!Tr(e,Qn,jn,ti,us)||(e=[1,0,0,0,1,0,0,0,1],!Tr(e,Qn,jn,ti,us))?!1:(ds.crossVectors(vn,yn),e=[ds.x,ds.y,ds.z],Tr(e,Qn,jn,ti,us))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,We).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(We).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(tn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),tn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),tn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),tn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),tn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),tn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),tn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),tn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(tn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},tn=[new L,new L,new L,new L,new L,new L,new L,new L],We=new L,hs=new Ve,Qn=new L,jn=new L,ti=new L,vn=new L,yn=new L,Fn=new L,Oi=new L,us=new L,ds=new L,On=new L;function Tr(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){On.fromArray(i,r);let a=s.x*Math.abs(On.x)+s.y*Math.abs(On.y)+s.z*Math.abs(On.z),c=t.dot(On),l=e.dot(On),h=n.dot(On);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var _1=new Ve,Bi=new L,Ar=new L,De=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):_1.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Bi.subVectors(t,this.center);let e=Bi.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Bi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ar.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Bi.copy(t.center).add(Ar)),this.expandByPoint(Bi.copy(t.center).sub(Ar))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},en=new L,Rr=new L,fs=new L,Mn=new L,Cr=new L,ps=new L,Pr=new L,mn=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,en)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=en.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(en.copy(this.origin).addScaledVector(this.direction,e),en.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Rr.copy(t).add(e).multiplyScalar(.5),fs.copy(e).sub(t).normalize(),Mn.copy(this.origin).sub(Rr);let r=t.distanceTo(e)*.5,o=-this.direction.dot(fs),a=Mn.dot(this.direction),c=-Mn.dot(fs),l=Mn.lengthSq(),h=Math.abs(1-o*o),u,f,m,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,m=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),m=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),m=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Rr).addScaledVector(fs,f),m}intersectSphere(t,e){en.subVectors(t.center,this.origin);let n=en.dot(this.direction),s=en.dot(en)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,en)!==null}intersectTriangle(t,e,n,s,r){Cr.subVectors(e,t),ps.subVectors(n,t),Pr.crossVectors(Cr,ps);let o=this.direction.dot(Pr),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Mn.subVectors(this.origin,t);let c=a*this.direction.dot(ps.crossVectors(Mn,ps));if(c<0)return null;let l=a*this.direction.dot(Cr.cross(Mn));if(l<0||c+l>o)return null;let h=-a*Mn.dot(Pr);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},It=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,f,m,g,_,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,m,g,_,p)}set(t,e,n,s,r,o,a,c,l,h,u,f,m,g,_,p){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=m,d[7]=g,d[11]=_,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ei.setFromMatrixColumn(t,0).length(),r=1/ei.setFromMatrixColumn(t,1).length(),o=1/ei.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,m=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=m+g*l,e[5]=f-_*l,e[9]=-a*c,e[2]=_-f*l,e[6]=g+m*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,m=c*u,g=l*h,_=l*u;e[0]=f+_*a,e[4]=g*a-m,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=m*a-g,e[6]=_+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,m=c*u,g=l*h,_=l*u;e[0]=f-_*a,e[4]=-o*u,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,m=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=g*l-m,e[8]=f*l+_,e[1]=c*u,e[5]=_*l+f,e[9]=m*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,m=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-f*u,e[8]=g*u+m,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=m*u+g,e[10]=f-_*u}else if(t.order==="XZY"){let f=o*c,m=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+_,e[5]=o*h,e[9]=m*u-g,e[2]=g*u-m,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(x1,t,v1)}lookAt(t,e,n){let s=this.elements;return Pe.subVectors(t,e),Pe.lengthSq()===0&&(Pe.z=1),Pe.normalize(),Sn.crossVectors(n,Pe),Sn.lengthSq()===0&&(Math.abs(n.z)===1?Pe.x+=1e-4:Pe.z+=1e-4,Pe.normalize(),Sn.crossVectors(n,Pe)),Sn.normalize(),ms.crossVectors(Pe,Sn),s[0]=Sn.x,s[4]=ms.x,s[8]=Pe.x,s[1]=Sn.y,s[5]=ms.y,s[9]=Pe.y,s[2]=Sn.z,s[6]=ms.z,s[10]=Pe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],m=n[13],g=n[2],_=n[6],p=n[10],d=n[14],E=n[3],x=n[7],A=n[11],C=n[15],T=s[0],w=s[4],D=s[8],y=s[12],S=s[1],U=s[5],H=s[9],J=s[13],P=s[2],N=s[6],G=s[10],q=s[14],X=s[3],W=s[7],Z=s[11],Q=s[15];return r[0]=o*T+a*S+c*P+l*X,r[4]=o*w+a*U+c*N+l*W,r[8]=o*D+a*H+c*G+l*Z,r[12]=o*y+a*J+c*q+l*Q,r[1]=h*T+u*S+f*P+m*X,r[5]=h*w+u*U+f*N+m*W,r[9]=h*D+u*H+f*G+m*Z,r[13]=h*y+u*J+f*q+m*Q,r[2]=g*T+_*S+p*P+d*X,r[6]=g*w+_*U+p*N+d*W,r[10]=g*D+_*H+p*G+d*Z,r[14]=g*y+_*J+p*q+d*Q,r[3]=E*T+x*S+A*P+C*X,r[7]=E*w+x*U+A*N+C*W,r[11]=E*D+x*H+A*G+C*Z,r[15]=E*y+x*J+A*q+C*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],m=t[14],g=t[3],_=t[7],p=t[11],d=t[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*m-n*c*m)+_*(+e*c*m-e*l*f+r*o*f-s*o*m+s*l*h-r*c*h)+p*(+e*l*u-e*a*m-r*o*u+n*o*m+r*a*h-n*l*h)+d*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],m=t[11],g=t[12],_=t[13],p=t[14],d=t[15],E=u*p*l-_*f*l+_*c*m-a*p*m-u*c*d+a*f*d,x=g*f*l-h*p*l-g*c*m+o*p*m+h*c*d-o*f*d,A=h*_*l-g*u*l+g*a*m-o*_*m-h*a*d+o*u*d,C=g*u*c-h*_*c-g*a*f+o*_*f+h*a*p-o*u*p,T=e*E+n*x+s*A+r*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/T;return t[0]=E*w,t[1]=(_*f*r-u*p*r-_*s*m+n*p*m+u*s*d-n*f*d)*w,t[2]=(a*p*r-_*c*r+_*s*l-n*p*l-a*s*d+n*c*d)*w,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*m-n*c*m)*w,t[4]=x*w,t[5]=(h*p*r-g*f*r+g*s*m-e*p*m-h*s*d+e*f*d)*w,t[6]=(g*c*r-o*p*r-g*s*l+e*p*l+o*s*d-e*c*d)*w,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*m+e*c*m)*w,t[8]=A*w,t[9]=(g*u*r-h*_*r-g*n*m+e*_*m+h*n*d-e*u*d)*w,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*d+e*a*d)*w,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*m-e*a*m)*w,t[12]=C*w,t[13]=(h*_*s-g*u*s+g*n*f-e*_*f-h*n*p+e*u*p)*w,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*p-e*a*p)*w,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,m=r*h,g=r*u,_=o*h,p=o*u,d=a*u,E=c*l,x=c*h,A=c*u,C=n.x,T=n.y,w=n.z;return s[0]=(1-(_+d))*C,s[1]=(m+A)*C,s[2]=(g-x)*C,s[3]=0,s[4]=(m-A)*T,s[5]=(1-(f+d))*T,s[6]=(p+E)*T,s[7]=0,s[8]=(g+x)*w,s[9]=(p-E)*w,s[10]=(1-(f+_))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ei.set(s[0],s[1],s[2]).length(),o=ei.set(s[4],s[5],s[6]).length(),a=ei.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Xe.copy(this);let l=1/r,h=1/o,u=1/a;return Xe.elements[0]*=l,Xe.elements[1]*=l,Xe.elements[2]*=l,Xe.elements[4]*=h,Xe.elements[5]*=h,Xe.elements[6]*=h,Xe.elements[8]*=u,Xe.elements[9]*=u,Xe.elements[10]*=u,e.setFromRotationMatrix(Xe),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=un){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),m,g;if(a===un)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Gs)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=un){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*l,m=(n+s)*h,g,_;if(a===un)g=(o+r)*u,_=-2*u;else if(a===Gs)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ei=new L,Xe=new It,x1=new L(0,0,0),v1=new L(1,1,1),Sn=new L,ms=new L,Pe=new L,Qo=new It,jo=new ke,bi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(me(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-me(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(me(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Qo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jo.setFromEuler(this),this.setFromQuaternion(jo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bi.DEFAULT_ORDER="XYZ";var Ki=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},y1=0,tc=new L,ni=new ke,nn=new It,gs=new L,zi=new L,M1=new L,S1=new ke,ec=new L(1,0,0),nc=new L(0,1,0),ic=new L(0,0,1),b1={type:"added"},E1={type:"removed"},re=class i extends Pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:y1++}),this.uuid=Ze(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new bi,n=new ke,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new It},normalMatrix:{value:new zt}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ki,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ni.setFromAxisAngle(t,e),this.quaternion.multiply(ni),this}rotateOnWorldAxis(t,e){return ni.setFromAxisAngle(t,e),this.quaternion.premultiply(ni),this}rotateX(t){return this.rotateOnAxis(ec,t)}rotateY(t){return this.rotateOnAxis(nc,t)}rotateZ(t){return this.rotateOnAxis(ic,t)}translateOnAxis(t,e){return tc.copy(t).applyQuaternion(this.quaternion),this.position.add(tc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ec,t)}translateY(t){return this.translateOnAxis(nc,t)}translateZ(t){return this.translateOnAxis(ic,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(nn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?gs.copy(t):gs.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),zi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nn.lookAt(zi,gs,this.up):nn.lookAt(gs,zi,this.up),this.quaternion.setFromRotationMatrix(nn),s&&(nn.extractRotation(s.matrixWorld),ni.setFromRotationMatrix(nn),this.quaternion.premultiply(ni.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(b1)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(E1)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),nn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),nn.multiply(t.parent.matrixWorld)),t.applyMatrix4(nn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zi,t,M1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zi,S1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};re.DEFAULT_UP=new L(0,1,0);re.DEFAULT_MATRIX_AUTO_UPDATE=!0;re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qe=new L,sn=new L,Lr=new L,rn=new L,ii=new L,si=new L,sc=new L,Ir=new L,Ur=new L,Dr=new L,_s=!1,fi=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),qe.subVectors(t,e),s.cross(qe);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){qe.subVectors(s,e),sn.subVectors(n,e),Lr.subVectors(t,e);let o=qe.dot(qe),a=qe.dot(sn),c=qe.dot(Lr),l=sn.dot(sn),h=sn.dot(Lr),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,m=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,rn)===null?!1:rn.x>=0&&rn.y>=0&&rn.x+rn.y<=1}static getUV(t,e,n,s,r,o,a,c){return _s===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),_s=!0),this.getInterpolation(t,e,n,s,r,o,a,c)}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,rn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,rn.x),c.addScaledVector(o,rn.y),c.addScaledVector(a,rn.z),c)}static isFrontFacing(t,e,n,s){return qe.subVectors(n,e),sn.subVectors(t,e),qe.cross(sn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qe.subVectors(this.c,this.b),sn.subVectors(this.a,this.b),qe.cross(sn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return _s===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),_s=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ii.subVectors(s,n),si.subVectors(r,n),Ir.subVectors(t,n);let c=ii.dot(Ir),l=si.dot(Ir);if(c<=0&&l<=0)return e.copy(n);Ur.subVectors(t,s);let h=ii.dot(Ur),u=si.dot(Ur);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(ii,o);Dr.subVectors(t,r);let m=ii.dot(Dr),g=si.dot(Dr);if(g>=0&&m<=g)return e.copy(r);let _=m*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(si,a);let p=h*g-m*u;if(p<=0&&u-h>=0&&m-g>=0)return sc.subVectors(r,s),a=(u-h)/(u-h+(m-g)),e.copy(s).addScaledVector(sc,a);let d=1/(p+_+f);return o=_*d,a=f*d,e.copy(n).addScaledVector(ii,o).addScaledVector(si,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Il={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bn={h:0,s:0,l:0},xs={h:0,s:0,l:0};function Nr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,qt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=qt.workingColorSpace){if(t=Va(t,1),e=me(e,0,1),n=me(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Nr(o,r,t+1/3),this.g=Nr(o,r,t),this.b=Nr(o,r,t-1/3)}return qt.toWorkingColorSpace(this,s),this}setStyle(t,e=pe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pe){let n=Il[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=br(t.r),this.g=br(t.g),this.b=br(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pe){return qt.fromWorkingColorSpace(ve.copy(this),t),Math.round(me(ve.r*255,0,255))*65536+Math.round(me(ve.g*255,0,255))*256+Math.round(me(ve.b*255,0,255))}getHexString(t=pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qt.workingColorSpace){qt.fromWorkingColorSpace(ve.copy(this),e);let n=ve.r,s=ve.g,r=ve.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=qt.workingColorSpace){return qt.fromWorkingColorSpace(ve.copy(this),e),t.r=ve.r,t.g=ve.g,t.b=ve.b,t}getStyle(t=pe){qt.fromWorkingColorSpace(ve.copy(this),t);let e=ve.r,n=ve.g,s=ve.b;return t!==pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(bn),this.setHSL(bn.h+t,bn.s+e,bn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(bn),t.getHSL(xs);let n=Xi(bn.h,xs.h,e),s=Xi(bn.s,xs.s,e),r=Xi(bn.l,xs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ve=new Ft;Ft.NAMES=Il;var w1=0,gn=class extends Pn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:w1++}),this.uuid=Ze(),this.name="",this.type="Material",this.blending=gi,this.side=Cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jr,this.blendDst=Zi,this.blendEquation=hn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$n,this.stencilZFail=$n,this.stencilZPass=$n,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gi&&(n.blending=this.blending),this.side!==Cn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Jr&&(n.blendSrc=this.blendSrc),this.blendDst!==Zi&&(n.blendDst=this.blendDst),this.blendEquation!==hn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$n&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$n&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$n&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Zs=class extends gn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var se=new L,vs=new Vt,ge=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ta,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Te,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)vs.fromBufferAttribute(this,e),vs.applyMatrix3(t),this.setXY(e,vs.x,vs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)se.fromBufferAttribute(this,e),se.applyMatrix3(t),this.setXYZ(e,se.x,se.y,se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)se.fromBufferAttribute(this,e),se.applyMatrix4(t),this.setXYZ(e,se.x,se.y,se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)se.fromBufferAttribute(this,e),se.applyNormalMatrix(t),this.setXYZ(e,se.x,se.y,se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)se.fromBufferAttribute(this,e),se.transformDirection(t),this.setXYZ(e,se.x,se.y,se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Qe(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Xt(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Qe(e,this.array)),e}setX(t,e){return this.normalized&&(e=Xt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Qe(e,this.array)),e}setY(t,e){return this.normalized&&(e=Xt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Qe(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Xt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Qe(e,this.array)),e}setW(t,e){return this.normalized&&(e=Xt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Xt(e,this.array),n=Xt(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Xt(e,this.array),n=Xt(n,this.array),s=Xt(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Xt(e,this.array),n=Xt(n,this.array),s=Xt(s,this.array),r=Xt(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ta&&(t.usage=this.usage),t}};var Js=class extends ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var $s=class extends ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ie=class extends ge{constructor(t,e,n){super(new Float32Array(t),e,n)}};var T1=0,Oe=new It,Fr=new re,ri=new L,Le=new Ve,ki=new Ve,he=new L,He=class i extends Pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:T1++}),this.uuid=Ze(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ll(t)?$s:Js)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Oe.makeRotationFromQuaternion(t),this.applyMatrix4(Oe),this}rotateX(t){return Oe.makeRotationX(t),this.applyMatrix4(Oe),this}rotateY(t){return Oe.makeRotationY(t),this.applyMatrix4(Oe),this}rotateZ(t){return Oe.makeRotationZ(t),this.applyMatrix4(Oe),this}translate(t,e,n){return Oe.makeTranslation(t,e,n),this.applyMatrix4(Oe),this}scale(t,e,n){return Oe.makeScale(t,e,n),this.applyMatrix4(Oe),this}lookAt(t){return Fr.lookAt(t),Fr.updateMatrix(),this.applyMatrix4(Fr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ri).negate(),this.translate(ri.x,ri.y,ri.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Ie(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ve);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Le.setFromBufferAttribute(r),this.morphTargetsRelative?(he.addVectors(this.boundingBox.min,Le.min),this.boundingBox.expandByPoint(he),he.addVectors(this.boundingBox.max,Le.max),this.boundingBox.expandByPoint(he)):(this.boundingBox.expandByPoint(Le.min),this.boundingBox.expandByPoint(Le.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new De);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(Le.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ki.setFromBufferAttribute(a),this.morphTargetsRelative?(he.addVectors(Le.min,ki.min),Le.expandByPoint(he),he.addVectors(Le.max,ki.max),Le.expandByPoint(he)):(Le.expandByPoint(ki.min),Le.expandByPoint(ki.max))}Le.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)he.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(he));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)he.fromBufferAttribute(a,l),c&&(ri.fromBufferAttribute(t,l),he.add(ri)),s=Math.max(s,n.distanceToSquared(he))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ge(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let S=0;S<a;S++)l[S]=new L,h[S]=new L;let u=new L,f=new L,m=new L,g=new Vt,_=new Vt,p=new Vt,d=new L,E=new L;function x(S,U,H){u.fromArray(s,S*3),f.fromArray(s,U*3),m.fromArray(s,H*3),g.fromArray(o,S*2),_.fromArray(o,U*2),p.fromArray(o,H*2),f.sub(u),m.sub(u),_.sub(g),p.sub(g);let J=1/(_.x*p.y-p.x*_.y);isFinite(J)&&(d.copy(f).multiplyScalar(p.y).addScaledVector(m,-_.y).multiplyScalar(J),E.copy(m).multiplyScalar(_.x).addScaledVector(f,-p.x).multiplyScalar(J),l[S].add(d),l[U].add(d),l[H].add(d),h[S].add(E),h[U].add(E),h[H].add(E))}let A=this.groups;A.length===0&&(A=[{start:0,count:n.length}]);for(let S=0,U=A.length;S<U;++S){let H=A[S],J=H.start,P=H.count;for(let N=J,G=J+P;N<G;N+=3)x(n[N+0],n[N+1],n[N+2])}let C=new L,T=new L,w=new L,D=new L;function y(S){w.fromArray(r,S*3),D.copy(w);let U=l[S];C.copy(U),C.sub(w.multiplyScalar(w.dot(U))).normalize(),T.crossVectors(D,U);let J=T.dot(h[S])<0?-1:1;c[S*4]=C.x,c[S*4+1]=C.y,c[S*4+2]=C.z,c[S*4+3]=J}for(let S=0,U=A.length;S<U;++S){let H=A[S],J=H.start,P=H.count;for(let N=J,G=J+P;N<G;N+=3)y(n[N+0]),y(n[N+1]),y(n[N+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(t)for(let f=0,m=t.count;f<m;f+=3){let g=t.getX(f+0),_=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)he.fromBufferAttribute(t,e),he.normalize(),t.setXYZ(e,he.x,he.y,he.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),m=0,g=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?m=c[_]*a.data.stride+a.offset:m=c[_]*h;for(let d=0;d<h;d++)f[g++]=l[m++]}return new ge(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],m=t(f,n);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let m=l[u];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,m=u.length;f<m;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},rc=new It,Bn=new mn,ys=new De,ac=new L,ai=new L,oi=new L,ci=new L,Or=new L,Ms=new L,Ss=new Vt,bs=new Vt,Es=new Vt,oc=new L,cc=new L,lc=new L,ws=new L,Ts=new L,de=class extends re{constructor(t=new He,e=new Zs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ms.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Or.fromBufferAttribute(u,t),o?Ms.addScaledVector(Or,h):Ms.addScaledVector(Or.sub(e),h))}e.add(Ms)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ys.copy(n.boundingSphere),ys.applyMatrix4(r),Bn.copy(t.ray).recast(t.near),!(ys.containsPoint(Bn.origin)===!1&&(Bn.intersectSphere(ys,ac)===null||Bn.origin.distanceToSquared(ac)>(t.far-t.near)**2))&&(rc.copy(r).invert(),Bn.copy(t.ray).applyMatrix4(rc),!(n.boundingBox!==null&&Bn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Bn)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let p=f[g],d=o[p.materialIndex],E=Math.max(p.start,m.start),x=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let A=E,C=x;A<C;A+=3){let T=a.getX(A),w=a.getX(A+1),D=a.getX(A+2);s=As(this,d,t,n,l,h,u,T,w,D),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let p=g,d=_;p<d;p+=3){let E=a.getX(p),x=a.getX(p+1),A=a.getX(p+2);s=As(this,o,t,n,l,h,u,E,x,A),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let p=f[g],d=o[p.materialIndex],E=Math.max(p.start,m.start),x=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let A=E,C=x;A<C;A+=3){let T=A,w=A+1,D=A+2;s=As(this,d,t,n,l,h,u,T,w,D),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let p=g,d=_;p<d;p+=3){let E=p,x=p+1,A=p+2;s=As(this,o,t,n,l,h,u,E,x,A),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function A1(i,t,e,n,s,r,o,a){let c;if(t.side===Ae?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Cn,a),c===null)return null;Ts.copy(a),Ts.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ts);return l<e.near||l>e.far?null:{distance:l,point:Ts.clone(),object:i}}function As(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,ai),i.getVertexPosition(c,oi),i.getVertexPosition(l,ci);let h=A1(i,t,e,n,ai,oi,ci,ws);if(h){s&&(Ss.fromBufferAttribute(s,a),bs.fromBufferAttribute(s,c),Es.fromBufferAttribute(s,l),h.uv=fi.getInterpolation(ws,ai,oi,ci,Ss,bs,Es,new Vt)),r&&(Ss.fromBufferAttribute(r,a),bs.fromBufferAttribute(r,c),Es.fromBufferAttribute(r,l),h.uv1=fi.getInterpolation(ws,ai,oi,ci,Ss,bs,Es,new Vt),h.uv2=h.uv1),o&&(oc.fromBufferAttribute(o,a),cc.fromBufferAttribute(o,c),lc.fromBufferAttribute(o,l),h.normal=fi.getInterpolation(ws,ai,oi,ci,oc,cc,lc,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new L,materialIndex:0};fi.getNormal(ai,oi,ci,u.normal),h.face=u}return h}var Qi=class i extends He{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,m=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ie(l,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(u,2));function g(_,p,d,E,x,A,C,T,w,D,y){let S=A/w,U=C/D,H=A/2,J=C/2,P=T/2,N=w+1,G=D+1,q=0,X=0,W=new L;for(let Z=0;Z<G;Z++){let Q=Z*U-J;for(let at=0;at<N;at++){let V=at*S-H;W[_]=V*E,W[p]=Q*x,W[d]=P,l.push(W.x,W.y,W.z),W[_]=0,W[p]=0,W[d]=T>0?1:-1,h.push(W.x,W.y,W.z),u.push(at/w),u.push(1-Z/D),q+=1}}for(let Z=0;Z<D;Z++)for(let Q=0;Q<w;Q++){let at=f+Q+N*Z,V=f+Q+N*(Z+1),Y=f+(Q+1)+N*(Z+1),it=f+(Q+1)+N*Z;c.push(at,V,it),c.push(V,Y,it),X+=6}a.addGroup(m,X,y),m+=X,f+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ei(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ee(i){let t={};for(let e=0;e<i.length;e++){let n=Ei(i[e]);for(let s in n)t[s]=n[s]}return t}function R1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ul(i){return i.getRenderTarget()===null?i.outputColorSpace:qt.workingColorSpace}var C1={clone:Ei,merge:Ee},P1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,L1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Re=class extends gn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=P1,this.fragmentShader=L1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ei(t.uniforms),this.uniformsGroups=R1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ks=class extends re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=un}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},we=class extends Ks{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Si*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Wi*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Si*2*Math.atan(Math.tan(Wi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Wi*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},li=-90,hi=1,ra=class extends re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new we(li,hi,t,e);s.layers=this.layers,this.add(s);let r=new we(li,hi,t,e);r.layers=this.layers,this.add(r);let o=new we(li,hi,t,e);o.layers=this.layers,this.add(o);let a=new we(li,hi,t,e);a.layers=this.layers,this.add(a);let c=new we(li,hi,t,e);c.layers=this.layers,this.add(c);let l=new we(li,hi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Gs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Qs=class extends Ue{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:vi,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},aa=class extends pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(qi("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Wn?pe:ze),this.texture=new Qs(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Be}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qi(5,5,5),r=new Re({name:"CubemapFromEquirect",uniforms:Ei(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ae,blending:Tn});r.uniforms.tEquirect.value=e;let o=new de(s,r),a=e.minFilter;return e.minFilter===Ji&&(e.minFilter=Be),new ra(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Br=new L,I1=new L,U1=new zt,cn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Br.subVectors(n,e).cross(I1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Br),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||U1.getNormalMatrix(t),s=this.coplanarPoint(Br).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},zn=new De,Rs=new L,ji=class{constructor(t=new cn,e=new cn,n=new cn,s=new cn,r=new cn,o=new cn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=un){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],m=s[8],g=s[9],_=s[10],p=s[11],d=s[12],E=s[13],x=s[14],A=s[15];if(n[0].setComponents(c-r,f-l,p-m,A-d).normalize(),n[1].setComponents(c+r,f+l,p+m,A+d).normalize(),n[2].setComponents(c+o,f+h,p+g,A+E).normalize(),n[3].setComponents(c-o,f-h,p-g,A-E).normalize(),n[4].setComponents(c-a,f-u,p-_,A-x).normalize(),e===un)n[5].setComponents(c+a,f+u,p+_,A+x).normalize();else if(e===Gs)n[5].setComponents(a,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zn)}intersectsSprite(t){return zn.center.set(0,0,0),zn.radius=.7071067811865476,zn.applyMatrix4(t.matrixWorld),this.intersectsSphere(zn)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Rs.x=s.normal.x>0?t.max.x:t.min.x,Rs.y=s.normal.y>0?t.max.y:t.min.y,Rs.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Rs)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Dl(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function D1(i,t){let e=t.isWebGL2,n=new WeakMap;function s(l,h){let u=l.array,f=l.usage,m=u.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,u,f),l.onUploadCallback();let _;if(u instanceof Float32Array)_=i.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)_=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=i.SHORT;else if(u instanceof Uint32Array)_=i.UNSIGNED_INT;else if(u instanceof Int32Array)_=i.INT;else if(u instanceof Int8Array)_=i.BYTE;else if(u instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:m}}function r(l,h,u){let f=h.array,m=h._updateRange,g=h.updateRanges;if(i.bindBuffer(u,l),m.count===-1&&g.length===0&&i.bufferSubData(u,0,f),g.length!==0){for(let _=0,p=g.length;_<p;_++){let d=g[_];e?i.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count):i.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f.subarray(d.start,d.start+d.count))}h.clearUpdateRanges()}m.count!==-1&&(e?i.bufferSubData(u,m.offset*f.BYTES_PER_ELEMENT,f,m.offset,m.count):i.bufferSubData(u,m.offset*f.BYTES_PER_ELEMENT,f.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(i.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let f=n.get(l);(!f||f.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=n.get(l);if(u===void 0)n.set(l,s(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:o,remove:a,update:c}}var ts=class i extends He{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,m=[],g=[],_=[],p=[];for(let d=0;d<h;d++){let E=d*f-o;for(let x=0;x<l;x++){let A=x*u-r;g.push(A,-E,0),_.push(0,0,1),p.push(x/a),p.push(1-d/c)}}for(let d=0;d<c;d++)for(let E=0;E<a;E++){let x=E+l*d,A=E+l*(d+1),C=E+1+l*(d+1),T=E+1+l*d;m.push(x,A,T),m.push(A,C,T)}this.setIndex(m),this.setAttribute("position",new Ie(g,3)),this.setAttribute("normal",new Ie(_,3)),this.setAttribute("uv",new Ie(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},N1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,F1=`#ifdef USE_ALPHAHASH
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
#endif`,O1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,B1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,z1=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,k1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,V1=`#ifdef USE_AOMAP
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
#endif`,H1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,G1=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,W1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,X1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,q1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Y1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Z1=`#ifdef USE_IRIDESCENCE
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
#endif`,J1=`#ifdef USE_BUMPMAP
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
#endif`,$1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,K1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Q1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,j1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,eu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,nu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,iu=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,su=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,ru=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,au=`vec3 transformedNormal = objectNormal;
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
#endif`,ou=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,uu="gl_FragColor = linearToOutputTexel( gl_FragColor );",du=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,fu=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,pu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mu=`#ifdef USE_ENVMAP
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
#endif`,gu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_u=`#ifdef USE_ENVMAP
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
#endif`,xu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Su=`#ifdef USE_GRADIENTMAP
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
}`,bu=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Eu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Au=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,Ru=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,Cu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Iu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Uu=`PhysicalMaterial material;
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
#endif`,Du=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,Nu=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,Fu=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ou=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bu=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zu=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ku=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Vu=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Hu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xu=`#if defined( USE_POINTS_UV )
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
#endif`,qu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zu=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ju=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,$u=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Ku=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Qu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ju=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,t0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,i0=`#ifdef USE_NORMALMAP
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
#endif`,s0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,r0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,a0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,o0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,c0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,l0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,h0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,u0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,d0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,p0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,m0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,g0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,_0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,x0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,v0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,y0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,M0=`#ifdef USE_SKINNING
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
#endif`,S0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,b0=`#ifdef USE_SKINNING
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
#endif`,E0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,w0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,T0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,A0=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,R0=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,C0=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,D0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,N0=`uniform sampler2D t2D;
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
}`,F0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k0=`#include <common>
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
}`,V0=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,H0=`#define DISTANCE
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
}`,G0=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,X0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q0=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Y0=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Z0=`#include <common>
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
}`,J0=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,$0=`#define LAMBERT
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
}`,K0=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Q0=`#define MATCAP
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
}`,j0=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,td=`#define NORMAL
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
}`,ed=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,nd=`#define PHONG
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
}`,id=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,sd=`#define STANDARD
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
}`,rd=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ad=`#define TOON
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
}`,od=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,cd=`uniform float size;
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
}`,ld=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,hd=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,ud=`uniform vec3 color;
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
}`,dd=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,fd=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Lt={alphahash_fragment:N1,alphahash_pars_fragment:F1,alphamap_fragment:O1,alphamap_pars_fragment:B1,alphatest_fragment:z1,alphatest_pars_fragment:k1,aomap_fragment:V1,aomap_pars_fragment:H1,batching_pars_vertex:G1,batching_vertex:W1,begin_vertex:X1,beginnormal_vertex:q1,bsdfs:Y1,iridescence_fragment:Z1,bumpmap_pars_fragment:J1,clipping_planes_fragment:$1,clipping_planes_pars_fragment:K1,clipping_planes_pars_vertex:Q1,clipping_planes_vertex:j1,color_fragment:tu,color_pars_fragment:eu,color_pars_vertex:nu,color_vertex:iu,common:su,cube_uv_reflection_fragment:ru,defaultnormal_vertex:au,displacementmap_pars_vertex:ou,displacementmap_vertex:cu,emissivemap_fragment:lu,emissivemap_pars_fragment:hu,colorspace_fragment:uu,colorspace_pars_fragment:du,envmap_fragment:fu,envmap_common_pars_fragment:pu,envmap_pars_fragment:mu,envmap_pars_vertex:gu,envmap_physical_pars_fragment:Ru,envmap_vertex:_u,fog_vertex:xu,fog_pars_vertex:vu,fog_fragment:yu,fog_pars_fragment:Mu,gradientmap_pars_fragment:Su,lightmap_fragment:bu,lightmap_pars_fragment:Eu,lights_lambert_fragment:wu,lights_lambert_pars_fragment:Tu,lights_pars_begin:Au,lights_toon_fragment:Cu,lights_toon_pars_fragment:Pu,lights_phong_fragment:Lu,lights_phong_pars_fragment:Iu,lights_physical_fragment:Uu,lights_physical_pars_fragment:Du,lights_fragment_begin:Nu,lights_fragment_maps:Fu,lights_fragment_end:Ou,logdepthbuf_fragment:Bu,logdepthbuf_pars_fragment:zu,logdepthbuf_pars_vertex:ku,logdepthbuf_vertex:Vu,map_fragment:Hu,map_pars_fragment:Gu,map_particle_fragment:Wu,map_particle_pars_fragment:Xu,metalnessmap_fragment:qu,metalnessmap_pars_fragment:Yu,morphcolor_vertex:Zu,morphnormal_vertex:Ju,morphtarget_pars_vertex:$u,morphtarget_vertex:Ku,normal_fragment_begin:Qu,normal_fragment_maps:ju,normal_pars_fragment:t0,normal_pars_vertex:e0,normal_vertex:n0,normalmap_pars_fragment:i0,clearcoat_normal_fragment_begin:s0,clearcoat_normal_fragment_maps:r0,clearcoat_pars_fragment:a0,iridescence_pars_fragment:o0,opaque_fragment:c0,packing:l0,premultiplied_alpha_fragment:h0,project_vertex:u0,dithering_fragment:d0,dithering_pars_fragment:f0,roughnessmap_fragment:p0,roughnessmap_pars_fragment:m0,shadowmap_pars_fragment:g0,shadowmap_pars_vertex:_0,shadowmap_vertex:x0,shadowmask_pars_fragment:v0,skinbase_vertex:y0,skinning_pars_vertex:M0,skinning_vertex:S0,skinnormal_vertex:b0,specularmap_fragment:E0,specularmap_pars_fragment:w0,tonemapping_fragment:T0,tonemapping_pars_fragment:A0,transmission_fragment:R0,transmission_pars_fragment:C0,uv_pars_fragment:P0,uv_pars_vertex:L0,uv_vertex:I0,worldpos_vertex:U0,background_vert:D0,background_frag:N0,backgroundCube_vert:F0,backgroundCube_frag:O0,cube_vert:B0,cube_frag:z0,depth_vert:k0,depth_frag:V0,distanceRGBA_vert:H0,distanceRGBA_frag:G0,equirect_vert:W0,equirect_frag:X0,linedashed_vert:q0,linedashed_frag:Y0,meshbasic_vert:Z0,meshbasic_frag:J0,meshlambert_vert:$0,meshlambert_frag:K0,meshmatcap_vert:Q0,meshmatcap_frag:j0,meshnormal_vert:td,meshnormal_frag:ed,meshphong_vert:nd,meshphong_frag:id,meshphysical_vert:sd,meshphysical_frag:rd,meshtoon_vert:ad,meshtoon_frag:od,points_vert:cd,points_frag:ld,shadow_vert:hd,shadow_frag:ud,sprite_vert:dd,sprite_frag:fd},nt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},Ke={basic:{uniforms:Ee([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.fog]),vertexShader:Lt.meshbasic_vert,fragmentShader:Lt.meshbasic_frag},lambert:{uniforms:Ee([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Lt.meshlambert_vert,fragmentShader:Lt.meshlambert_frag},phong:{uniforms:Ee([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:Lt.meshphong_vert,fragmentShader:Lt.meshphong_frag},standard:{uniforms:Ee([nt.common,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.roughnessmap,nt.metalnessmap,nt.fog,nt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag},toon:{uniforms:Ee([nt.common,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.gradientmap,nt.fog,nt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Lt.meshtoon_vert,fragmentShader:Lt.meshtoon_frag},matcap:{uniforms:Ee([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,{matcap:{value:null}}]),vertexShader:Lt.meshmatcap_vert,fragmentShader:Lt.meshmatcap_frag},points:{uniforms:Ee([nt.points,nt.fog]),vertexShader:Lt.points_vert,fragmentShader:Lt.points_frag},dashed:{uniforms:Ee([nt.common,nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Lt.linedashed_vert,fragmentShader:Lt.linedashed_frag},depth:{uniforms:Ee([nt.common,nt.displacementmap]),vertexShader:Lt.depth_vert,fragmentShader:Lt.depth_frag},normal:{uniforms:Ee([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,{opacity:{value:1}}]),vertexShader:Lt.meshnormal_vert,fragmentShader:Lt.meshnormal_frag},sprite:{uniforms:Ee([nt.sprite,nt.fog]),vertexShader:Lt.sprite_vert,fragmentShader:Lt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Lt.background_vert,fragmentShader:Lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Lt.backgroundCube_vert,fragmentShader:Lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Lt.cube_vert,fragmentShader:Lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Lt.equirect_vert,fragmentShader:Lt.equirect_frag},distanceRGBA:{uniforms:Ee([nt.common,nt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Lt.distanceRGBA_vert,fragmentShader:Lt.distanceRGBA_frag},shadow:{uniforms:Ee([nt.lights,nt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Lt.shadow_vert,fragmentShader:Lt.shadow_frag}};Ke.physical={uniforms:Ee([Ke.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag};var Cs={r:0,b:0,g:0};function pd(i,t,e,n,s,r,o){let a=new Ft(0),c=r===!0?0:1,l,h,u=null,f=0,m=null;function g(p,d){let E=!1,x=d.isScene===!0?d.background:null;x&&x.isTexture&&(x=(d.backgroundBlurriness>0?e:t).get(x)),x===null?_(a,c):x&&x.isColor&&(_(x,1),E=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||E)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),x&&(x.isCubeTexture||x.mapping===rr)?(h===void 0&&(h=new de(new Qi(1,1,1),new Re({name:"BackgroundCubeMaterial",uniforms:Ei(Ke.backgroundCube.uniforms),vertexShader:Ke.backgroundCube.vertexShader,fragmentShader:Ke.backgroundCube.fragmentShader,side:Ae,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,T,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,h.material.toneMapped=qt.getTransfer(x.colorSpace)!==Kt,(u!==x||f!==x.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,m=i.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new de(new ts(2,2),new Re({name:"BackgroundMaterial",uniforms:Ei(Ke.background.uniforms),vertexShader:Ke.background.vertexShader,fragmentShader:Ke.background.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,l.material.toneMapped=qt.getTransfer(x.colorSpace)!==Kt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,m=i.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function _(p,d){p.getRGB(Cs,Ul(i)),n.buffers.color.setClear(Cs.r,Cs.g,Cs.b,d,o)}return{getClearColor:function(){return a},setClearColor:function(p,d=1){a.set(p),c=d,_(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,_(a,c)},render:g}}function md(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},c=p(null),l=c,h=!1;function u(P,N,G,q,X){let W=!1;if(o){let Z=_(q,G,N);l!==Z&&(l=Z,m(l.object)),W=d(P,q,G,X),W&&E(P,q,G,X)}else{let Z=N.wireframe===!0;(l.geometry!==q.id||l.program!==G.id||l.wireframe!==Z)&&(l.geometry=q.id,l.program=G.id,l.wireframe=Z,W=!0)}X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(W||h)&&(h=!1,D(P,N,G,q),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function m(P){return n.isWebGL2?i.bindVertexArray(P):r.bindVertexArrayOES(P)}function g(P){return n.isWebGL2?i.deleteVertexArray(P):r.deleteVertexArrayOES(P)}function _(P,N,G){let q=G.wireframe===!0,X=a[P.id];X===void 0&&(X={},a[P.id]=X);let W=X[N.id];W===void 0&&(W={},X[N.id]=W);let Z=W[q];return Z===void 0&&(Z=p(f()),W[q]=Z),Z}function p(P){let N=[],G=[],q=[];for(let X=0;X<s;X++)N[X]=0,G[X]=0,q[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:G,attributeDivisors:q,object:P,attributes:{},index:null}}function d(P,N,G,q){let X=l.attributes,W=N.attributes,Z=0,Q=G.getAttributes();for(let at in Q)if(Q[at].location>=0){let Y=X[at],it=W[at];if(it===void 0&&(at==="instanceMatrix"&&P.instanceMatrix&&(it=P.instanceMatrix),at==="instanceColor"&&P.instanceColor&&(it=P.instanceColor)),Y===void 0||Y.attribute!==it||it&&Y.data!==it.data)return!0;Z++}return l.attributesNum!==Z||l.index!==q}function E(P,N,G,q){let X={},W=N.attributes,Z=0,Q=G.getAttributes();for(let at in Q)if(Q[at].location>=0){let Y=W[at];Y===void 0&&(at==="instanceMatrix"&&P.instanceMatrix&&(Y=P.instanceMatrix),at==="instanceColor"&&P.instanceColor&&(Y=P.instanceColor));let it={};it.attribute=Y,Y&&Y.data&&(it.data=Y.data),X[at]=it,Z++}l.attributes=X,l.attributesNum=Z,l.index=q}function x(){let P=l.newAttributes;for(let N=0,G=P.length;N<G;N++)P[N]=0}function A(P){C(P,0)}function C(P,N){let G=l.newAttributes,q=l.enabledAttributes,X=l.attributeDivisors;G[P]=1,q[P]===0&&(i.enableVertexAttribArray(P),q[P]=1),X[P]!==N&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,N),X[P]=N)}function T(){let P=l.newAttributes,N=l.enabledAttributes;for(let G=0,q=N.length;G<q;G++)N[G]!==P[G]&&(i.disableVertexAttribArray(G),N[G]=0)}function w(P,N,G,q,X,W,Z){Z===!0?i.vertexAttribIPointer(P,N,G,X,W):i.vertexAttribPointer(P,N,G,q,X,W)}function D(P,N,G,q){if(n.isWebGL2===!1&&(P.isInstancedMesh||q.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();let X=q.attributes,W=G.getAttributes(),Z=N.defaultAttributeValues;for(let Q in W){let at=W[Q];if(at.location>=0){let V=X[Q];if(V===void 0&&(Q==="instanceMatrix"&&P.instanceMatrix&&(V=P.instanceMatrix),Q==="instanceColor"&&P.instanceColor&&(V=P.instanceColor)),V!==void 0){let Y=V.normalized,it=V.itemSize,lt=e.get(V);if(lt===void 0)continue;let mt=lt.buffer,At=lt.type,Ct=lt.bytesPerElement,Mt=n.isWebGL2===!0&&(At===i.INT||At===i.UNSIGNED_INT||V.gpuType===Ml);if(V.isInterleavedBufferAttribute){let Ht=V.data,F=Ht.stride,ye=V.offset;if(Ht.isInstancedInterleavedBuffer){for(let _t=0;_t<at.locationSize;_t++)C(at.location+_t,Ht.meshPerAttribute);P.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Ht.meshPerAttribute*Ht.count)}else for(let _t=0;_t<at.locationSize;_t++)A(at.location+_t);i.bindBuffer(i.ARRAY_BUFFER,mt);for(let _t=0;_t<at.locationSize;_t++)w(at.location+_t,it/at.locationSize,At,Y,F*Ct,(ye+it/at.locationSize*_t)*Ct,Mt)}else{if(V.isInstancedBufferAttribute){for(let Ht=0;Ht<at.locationSize;Ht++)C(at.location+Ht,V.meshPerAttribute);P.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Ht=0;Ht<at.locationSize;Ht++)A(at.location+Ht);i.bindBuffer(i.ARRAY_BUFFER,mt);for(let Ht=0;Ht<at.locationSize;Ht++)w(at.location+Ht,it/at.locationSize,At,Y,it*Ct,it/at.locationSize*Ht*Ct,Mt)}}else if(Z!==void 0){let Y=Z[Q];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(at.location,Y);break;case 3:i.vertexAttrib3fv(at.location,Y);break;case 4:i.vertexAttrib4fv(at.location,Y);break;default:i.vertexAttrib1fv(at.location,Y)}}}}T()}function y(){H();for(let P in a){let N=a[P];for(let G in N){let q=N[G];for(let X in q)g(q[X].object),delete q[X];delete N[G]}delete a[P]}}function S(P){if(a[P.id]===void 0)return;let N=a[P.id];for(let G in N){let q=N[G];for(let X in q)g(q[X].object),delete q[X];delete N[G]}delete a[P.id]}function U(P){for(let N in a){let G=a[N];if(G[P.id]===void 0)continue;let q=G[P.id];for(let X in q)g(q[X].object),delete q[X];delete G[P.id]}}function H(){J(),h=!0,l!==c&&(l=c,m(l.object))}function J(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:H,resetDefaultState:J,dispose:y,releaseStatesOfGeometry:S,releaseStatesOfProgram:U,initAttributes:x,enableAttribute:A,disableUnusedAttributes:T}}function gd(i,t,e,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,u){i.drawArrays(r,h,u),e.update(u,r,1)}function c(h,u,f){if(f===0)return;let m,g;if(s)m=i,g="drawArraysInstanced";else if(m=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[g](r,h,u,f),e.update(u,r,f)}function l(h,u,f){if(f===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f;g++)this.render(h[g],u[g]);else{m.multiDrawArraysWEBGL(r,h,0,u,0,f);let g=0;for(let _=0;_<f;_++)g+=u[_];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function _d(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),d=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),x=f>0,A=o||t.has("OES_texture_float"),C=x&&A,T=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:m,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:p,maxVaryings:d,maxFragmentUniforms:E,vertexTextures:x,floatFragmentTextures:A,floatVertexTextures:C,maxSamples:T}}function xd(i){let t=this,e=null,n=0,s=!1,r=!1,o=new cn,a=new zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let m=u.length!==0||f||n!==0||s;return s=f,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,m){let g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let E=r?0:n,x=E*4,A=d.clippingState||null;c.value=A,A=h(g,f,x,m);for(let C=0;C!==x;++C)A[C]=e[C];d.clippingState=A,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,m,g){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=c.value,g!==!0||p===null){let d=m+_*4,E=f.matrixWorldInverse;a.getNormalMatrix(E),(p===null||p.length<d)&&(p=new Float32Array(d));for(let x=0,A=m;x!==_;++x,A+=4)o.copy(u[x]).applyMatrix4(E,a),o.normal.toArray(p,A),p[A+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function vd(i){let t=new WeakMap;function e(o,a){return a===$r?o.mapping=vi:a===Kr&&(o.mapping=yi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===$r||a===Kr)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new aa(c.height/2);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var js=class extends Ks{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},pi=4,hc=[.125,.215,.35,.446,.526,.582],Vn=20,zr=new js,uc=new Ft,kr=null,Vr=0,Hr=0,kn=(1+Math.sqrt(5))/2,ui=1/kn,dc=[new L(1,1,1),new L(-1,1,1),new L(1,1,-1),new L(-1,1,-1),new L(0,kn,ui),new L(0,kn,-ui),new L(ui,0,kn),new L(-ui,0,kn),new L(kn,ui,0),new L(-kn,ui,0)],tr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){kr=this._renderer.getRenderTarget(),Vr=this._renderer.getActiveCubeFace(),Hr=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(kr,Vr,Hr),t.scissorTest=!1,Ps(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===vi||t.mapping===yi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),kr=this._renderer.getRenderTarget(),Vr=this._renderer.getActiveCubeFace(),Hr=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Be,minFilter:Be,generateMipmaps:!1,type:Xn,format:ue,colorSpace:fn,depthBuffer:!1},s=fc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=yd(r)),this._blurMaterial=Md(r,t,e)}return s}_compileMaterial(t){let e=new de(this._lodPlanes[0],t);this._renderer.compile(e,zr)}_sceneToCubeUV(t,e,n,s){let a=new we(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(uc),h.toneMapping=An,h.autoClear=!1;let m=new Zs({name:"PMREM.Background",side:Ae,depthWrite:!1,depthTest:!1}),g=new de(new Qi,m),_=!1,p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,_=!0):(m.color.copy(uc),_=!0);for(let d=0;d<6;d++){let E=d%3;E===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):E===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));let x=this._cubeSize;Ps(s,E*x,d>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===vi||t.mapping===yi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=mc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pc());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new de(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Ps(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,zr)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=dc[(s-1)%dc.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new de(this._lodPlanes[s],l),f=l.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Vn-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):Vn;p>Vn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Vn}`);let d=[],E=0;for(let w=0;w<Vn;++w){let D=w/_,y=Math.exp(-D*D/2);d.push(y),w===0?E+=y:w<p&&(E+=2*y)}for(let w=0;w<d.length;w++)d[w]=d[w]/E;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;let A=this._sizeLods[s],C=3*A*(s>x-pi?s-x+pi:0),T=4*(this._cubeSize-A);Ps(e,C,T,3*A,2*A),c.setRenderTarget(e),c.render(u,zr)}};function yd(i){let t=[],e=[],n=[],s=i,r=i-pi+1+hc.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-pi?c=hc[o-i+pi-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,g=6,_=3,p=2,d=1,E=new Float32Array(_*g*m),x=new Float32Array(p*g*m),A=new Float32Array(d*g*m);for(let T=0;T<m;T++){let w=T%3*2/3-1,D=T>2?0:-1,y=[w,D,0,w+2/3,D,0,w+2/3,D+1,0,w,D,0,w+2/3,D+1,0,w,D+1,0];E.set(y,_*g*T),x.set(f,p*g*T);let S=[T,T,T,T,T,T];A.set(S,d*g*T)}let C=new He;C.setAttribute("position",new ge(E,_)),C.setAttribute("uv",new ge(x,p)),C.setAttribute("faceIndex",new ge(A,d)),t.push(C),s>pi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function fc(i,t,e){let n=new pn(i,t,e);return n.texture.mapping=rr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ps(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Md(i,t,e){let n=new Float32Array(Vn),s=new L(0,1,0);return new Re({name:"SphericalGaussianBlur",defines:{n:Vn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ha(),fragmentShader:`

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
		`,blending:Tn,depthTest:!1,depthWrite:!1})}function pc(){return new Re({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ha(),fragmentShader:`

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
		`,blending:Tn,depthTest:!1,depthWrite:!1})}function mc(){return new Re({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ha(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Tn,depthTest:!1,depthWrite:!1})}function Ha(){return`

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
	`}function Sd(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===$r||c===Kr,h=c===vi||c===yi;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new tr(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(l&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new tr(i));let f=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function bd(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ed(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let _=f.morphAttributes[g];for(let p=0,d=_.length;p<d;p++)t.remove(_[p])}f.removeEventListener("dispose",o),delete s[f.id];let m=r.get(f);m&&(t.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let m=u.morphAttributes;for(let g in m){let _=m[g];for(let p=0,d=_.length;p<d;p++)t.update(_[p],i.ARRAY_BUFFER)}}function l(u){let f=[],m=u.index,g=u.attributes.position,_=0;if(m!==null){let E=m.array;_=m.version;for(let x=0,A=E.length;x<A;x+=3){let C=E[x+0],T=E[x+1],w=E[x+2];f.push(C,T,T,w,w,C)}}else if(g!==void 0){let E=g.array;_=g.version;for(let x=0,A=E.length/3-1;x<A;x+=3){let C=x+0,T=x+1,w=x+2;f.push(C,T,T,w,w,C)}}else return;let p=new(Ll(f)?$s:Js)(f,1);p.version=_;let d=r.get(u);d&&t.remove(d),r.set(u,p)}function h(u){let f=r.get(u);if(f){let m=u.index;m!==null&&f.version<m.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function wd(i,t,e,n){let s=n.isWebGL2,r;function o(m){r=m}let a,c;function l(m){a=m.type,c=m.bytesPerElement}function h(m,g){i.drawElements(r,g,a,m*c),e.update(g,r,1)}function u(m,g,_){if(_===0)return;let p,d;if(s)p=i,d="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[d](r,g,a,m*c,_),e.update(g,r,_)}function f(m,g,_){if(_===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<_;d++)this.render(m[d]/c,g[d]);else{p.multiDrawElementsWEBGL(r,g,0,a,m,0,_);let d=0;for(let E=0;E<_;E++)d+=g[E];e.update(d,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function Td(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ad(i,t){return i[0]-t[0]}function Rd(i,t){return Math.abs(t[1])-Math.abs(i[1])}function Cd(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,o=new Yt,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,u){let f=l.morphTargetInfluences;if(t.isWebGL2===!0){let m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=m!==void 0?m.length:0,_=r.get(h);if(_===void 0||_.count!==g){let P=function(){H.dispose(),r.delete(h),h.removeEventListener("dispose",P)};_!==void 0&&_.texture.dispose();let E=h.morphAttributes.position!==void 0,x=h.morphAttributes.normal!==void 0,A=h.morphAttributes.color!==void 0,C=h.morphAttributes.position||[],T=h.morphAttributes.normal||[],w=h.morphAttributes.color||[],D=0;E===!0&&(D=1),x===!0&&(D=2),A===!0&&(D=3);let y=h.attributes.position.count*D,S=1;y>t.maxTextureSize&&(S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let U=new Float32Array(y*S*4*g),H=new Ys(U,y,S,g);H.type=Te,H.needsUpdate=!0;let J=D*4;for(let N=0;N<g;N++){let G=C[N],q=T[N],X=w[N],W=y*S*4*N;for(let Z=0;Z<G.count;Z++){let Q=Z*J;E===!0&&(o.fromBufferAttribute(G,Z),U[W+Q+0]=o.x,U[W+Q+1]=o.y,U[W+Q+2]=o.z,U[W+Q+3]=0),x===!0&&(o.fromBufferAttribute(q,Z),U[W+Q+4]=o.x,U[W+Q+5]=o.y,U[W+Q+6]=o.z,U[W+Q+7]=0),A===!0&&(o.fromBufferAttribute(X,Z),U[W+Q+8]=o.x,U[W+Q+9]=o.y,U[W+Q+10]=o.z,U[W+Q+11]=X.itemSize===4?o.w:1)}}_={count:g,texture:H,size:new Vt(y,S)},r.set(h,_),h.addEventListener("dispose",P)}let p=0;for(let E=0;E<f.length;E++)p+=f[E];let d=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(i,"morphTargetBaseInfluence",d),u.getUniforms().setValue(i,"morphTargetInfluences",f),u.getUniforms().setValue(i,"morphTargetsTexture",_.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}else{let m=f===void 0?0:f.length,g=n[h.id];if(g===void 0||g.length!==m){g=[];for(let x=0;x<m;x++)g[x]=[x,0];n[h.id]=g}for(let x=0;x<m;x++){let A=g[x];A[0]=x,A[1]=f[x]}g.sort(Rd);for(let x=0;x<8;x++)x<m&&g[x][1]?(a[x][0]=g[x][0],a[x][1]=g[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(Ad);let _=h.morphAttributes.position,p=h.morphAttributes.normal,d=0;for(let x=0;x<8;x++){let A=a[x],C=A[0],T=A[1];C!==Number.MAX_SAFE_INTEGER&&T?(_&&h.getAttribute("morphTarget"+x)!==_[C]&&h.setAttribute("morphTarget"+x,_[C]),p&&h.getAttribute("morphNormal"+x)!==p[C]&&h.setAttribute("morphNormal"+x,p[C]),s[x]=T,d+=T):(_&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),p&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),s[x]=0)}let E=h.morphTargetsRelative?1:1-d;u.getUniforms().setValue(i,"morphTargetBaseInfluence",E),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function Pd(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var er=class extends Ue{constructor(t,e,n,s,r,o,a,c,l,h){if(h=h!==void 0?h:Gn,h!==Gn&&h!==Mi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Gn&&(n=En),n===void 0&&h===Mi&&(n=Hn),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:fe,this.minFilter=c!==void 0?c:fe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Nl=new Ue,Fl=new er(1,1);Fl.compareFunction=Pl;var Ol=new Ys,Bl=new sa,zl=new Qs,gc=[],_c=[],xc=new Float32Array(16),vc=new Float32Array(9),yc=new Float32Array(4);function Pi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=gc[s];if(r===void 0&&(r=new Float32Array(s),gc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ae(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function oe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function cr(i,t){let e=_c[t];e===void 0&&(e=new Int32Array(t),_c[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ld(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Id(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ae(e,t))return;i.uniform2fv(this.addr,t),oe(e,t)}}function Ud(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ae(e,t))return;i.uniform3fv(this.addr,t),oe(e,t)}}function Dd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ae(e,t))return;i.uniform4fv(this.addr,t),oe(e,t)}}function Nd(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ae(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),oe(e,t)}else{if(ae(e,n))return;yc.set(n),i.uniformMatrix2fv(this.addr,!1,yc),oe(e,n)}}function Fd(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ae(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),oe(e,t)}else{if(ae(e,n))return;vc.set(n),i.uniformMatrix3fv(this.addr,!1,vc),oe(e,n)}}function Od(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ae(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),oe(e,t)}else{if(ae(e,n))return;xc.set(n),i.uniformMatrix4fv(this.addr,!1,xc),oe(e,n)}}function Bd(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function zd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ae(e,t))return;i.uniform2iv(this.addr,t),oe(e,t)}}function kd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ae(e,t))return;i.uniform3iv(this.addr,t),oe(e,t)}}function Vd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ae(e,t))return;i.uniform4iv(this.addr,t),oe(e,t)}}function Hd(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Gd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ae(e,t))return;i.uniform2uiv(this.addr,t),oe(e,t)}}function Wd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ae(e,t))return;i.uniform3uiv(this.addr,t),oe(e,t)}}function Xd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ae(e,t))return;i.uniform4uiv(this.addr,t),oe(e,t)}}function qd(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?Fl:Nl;e.setTexture2D(t||r,s)}function Yd(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Bl,s)}function Zd(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||zl,s)}function Jd(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ol,s)}function $d(i){switch(i){case 5126:return Ld;case 35664:return Id;case 35665:return Ud;case 35666:return Dd;case 35674:return Nd;case 35675:return Fd;case 35676:return Od;case 5124:case 35670:return Bd;case 35667:case 35671:return zd;case 35668:case 35672:return kd;case 35669:case 35673:return Vd;case 5125:return Hd;case 36294:return Gd;case 36295:return Wd;case 36296:return Xd;case 35678:case 36198:case 36298:case 36306:case 35682:return qd;case 35679:case 36299:case 36307:return Yd;case 35680:case 36300:case 36308:case 36293:return Zd;case 36289:case 36303:case 36311:case 36292:return Jd}}function Kd(i,t){i.uniform1fv(this.addr,t)}function Qd(i,t){let e=Pi(t,this.size,2);i.uniform2fv(this.addr,e)}function jd(i,t){let e=Pi(t,this.size,3);i.uniform3fv(this.addr,e)}function tf(i,t){let e=Pi(t,this.size,4);i.uniform4fv(this.addr,e)}function ef(i,t){let e=Pi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function nf(i,t){let e=Pi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function sf(i,t){let e=Pi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function rf(i,t){i.uniform1iv(this.addr,t)}function af(i,t){i.uniform2iv(this.addr,t)}function of(i,t){i.uniform3iv(this.addr,t)}function cf(i,t){i.uniform4iv(this.addr,t)}function lf(i,t){i.uniform1uiv(this.addr,t)}function hf(i,t){i.uniform2uiv(this.addr,t)}function uf(i,t){i.uniform3uiv(this.addr,t)}function df(i,t){i.uniform4uiv(this.addr,t)}function ff(i,t,e){let n=this.cache,s=t.length,r=cr(e,s);ae(n,r)||(i.uniform1iv(this.addr,r),oe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Nl,r[o])}function pf(i,t,e){let n=this.cache,s=t.length,r=cr(e,s);ae(n,r)||(i.uniform1iv(this.addr,r),oe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Bl,r[o])}function mf(i,t,e){let n=this.cache,s=t.length,r=cr(e,s);ae(n,r)||(i.uniform1iv(this.addr,r),oe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||zl,r[o])}function gf(i,t,e){let n=this.cache,s=t.length,r=cr(e,s);ae(n,r)||(i.uniform1iv(this.addr,r),oe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ol,r[o])}function _f(i){switch(i){case 5126:return Kd;case 35664:return Qd;case 35665:return jd;case 35666:return tf;case 35674:return ef;case 35675:return nf;case 35676:return sf;case 5124:case 35670:return rf;case 35667:case 35671:return af;case 35668:case 35672:return of;case 35669:case 35673:return cf;case 5125:return lf;case 36294:return hf;case 36295:return uf;case 36296:return df;case 35678:case 36198:case 36298:case 36306:case 35682:return ff;case 35679:case 36299:case 36307:return pf;case 35680:case 36300:case 36308:case 36293:return mf;case 36289:case 36303:case 36311:case 36292:return gf}}var oa=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$d(e.type)}},ca=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_f(e.type)}},la=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Gr=/(\w+)(\])?(\[|\.)?/g;function Mc(i,t){i.seq.push(t),i.map[t.id]=t}function xf(i,t,e){let n=i.name,s=n.length;for(Gr.lastIndex=0;;){let r=Gr.exec(n),o=Gr.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Mc(e,l===void 0?new oa(a,i,t):new ca(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new la(a),Mc(e,u)),e=u}}}var xi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);xf(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Sc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var vf=37297,yf=0;function Mf(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function Sf(i){let t=qt.getPrimaries(qt.workingColorSpace),e=qt.getPrimaries(i),n;switch(t===e?n="":t===Hs&&e===Vs?n="LinearDisplayP3ToLinearSRGB":t===Vs&&e===Hs&&(n="LinearSRGBToLinearDisplayP3"),i){case fn:case ar:return[n,"LinearTransferOETF"];case pe:case ka:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function bc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Mf(i.getShaderSource(t),o)}else return s}function bf(i,t){let e=Sf(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Ef(i,t){let e;switch(t){case Th:e="Linear";break;case Ah:e="Reinhard";break;case Rh:e="OptimizedCineon";break;case Ch:e="ACESFilmic";break;case Lh:e="AgX";break;case Ph:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function wf(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(mi).join(`
`)}function Tf(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(mi).join(`
`)}function Af(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Rf(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function mi(i){return i!==""}function Ec(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function wc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Cf=/^[ \t]*#include +<([\w\d./]+)>/gm;function ha(i){return i.replace(Cf,Lf)}var Pf=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Lf(i,t){let e=Lt[t];if(e===void 0){let n=Pf.get(t);if(n!==void 0)e=Lt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ha(e)}var If=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tc(i){return i.replace(If,Uf)}function Uf(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ac(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Df(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===xl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===nh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===on&&(t="SHADOWMAP_TYPE_VSM"),t}function Nf(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case vi:case yi:t="ENVMAP_TYPE_CUBE";break;case rr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ff(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case yi:t="ENVMAP_MODE_REFRACTION";break}return t}function Of(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case vl:t="ENVMAP_BLENDING_MULTIPLY";break;case Eh:t="ENVMAP_BLENDING_MIX";break;case wh:t="ENVMAP_BLENDING_ADD";break}return t}function Bf(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function zf(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Df(e),l=Nf(e),h=Ff(e),u=Of(e),f=Bf(e),m=e.isWebGL2?"":wf(e),g=Tf(e),_=Af(r),p=s.createProgram(),d,E,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(mi).join(`
`),d.length>0&&(d+=`
`),E=[m,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(mi).join(`
`),E.length>0&&(E+=`
`)):(d=[Ac(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mi).join(`
`),E=[m,Ac(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==An?"#define TONE_MAPPING":"",e.toneMapping!==An?Lt.tonemapping_pars_fragment:"",e.toneMapping!==An?Ef("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Lt.colorspace_pars_fragment,bf("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(mi).join(`
`)),o=ha(o),o=Ec(o,e),o=wc(o,e),a=ha(a),a=Ec(a,e),a=wc(a,e),o=Tc(o),a=Tc(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,d=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,E=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===qo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+E);let A=x+d+o,C=x+E+a,T=Sc(s,s.VERTEX_SHADER,A),w=Sc(s,s.FRAGMENT_SHADER,C);s.attachShader(p,T),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function D(H){if(i.debug.checkShaderErrors){let J=s.getProgramInfoLog(p).trim(),P=s.getShaderInfoLog(T).trim(),N=s.getShaderInfoLog(w).trim(),G=!0,q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,T,w);else{let X=bc(s,T,"vertex"),W=bc(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+J+`
`+X+`
`+W)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(P===""||N==="")&&(q=!1);q&&(H.diagnostics={runnable:G,programLog:J,vertexShader:{log:P,prefix:d},fragmentShader:{log:N,prefix:E}})}s.deleteShader(T),s.deleteShader(w),y=new xi(s,p),S=Rf(s,p)}let y;this.getUniforms=function(){return y===void 0&&D(this),y};let S;this.getAttributes=function(){return S===void 0&&D(this),S};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(p,vf)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=yf++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=T,this.fragmentShader=w,this}var kf=0,ua=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new da(t),e.set(t,n)),n}},da=class{constructor(t){this.id=kf++,this.code=t,this.usedTimes=0}};function Vf(i,t,e,n,s,r,o){let a=new Ki,c=new ua,l=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return y===0?"uv":`uv${y}`}function p(y,S,U,H,J){let P=H.fog,N=J.geometry,G=y.isMeshStandardMaterial?H.environment:null,q=(y.isMeshStandardMaterial?e:t).get(y.envMap||G),X=q&&q.mapping===rr?q.image.height:null,W=g[y.type];y.precision!==null&&(m=s.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));let Z=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Q=Z!==void 0?Z.length:0,at=0;N.morphAttributes.position!==void 0&&(at=1),N.morphAttributes.normal!==void 0&&(at=2),N.morphAttributes.color!==void 0&&(at=3);let V,Y,it,lt;if(W){let Me=Ke[W];V=Me.vertexShader,Y=Me.fragmentShader}else V=y.vertexShader,Y=y.fragmentShader,c.update(y),it=c.getVertexShaderID(y),lt=c.getFragmentShaderID(y);let mt=i.getRenderTarget(),At=J.isInstancedMesh===!0,Ct=J.isBatchedMesh===!0,Mt=!!y.map,Ht=!!y.matcap,F=!!q,ye=!!y.aoMap,_t=!!y.lightMap,wt=!!y.bumpMap,dt=!!y.normalMap,jt=!!y.displacementMap,Ut=!!y.emissiveMap,b=!!y.metalnessMap,v=!!y.roughnessMap,B=y.anisotropy>0,j=y.clearcoat>0,K=y.iridescence>0,tt=y.sheen>0,ft=y.transmission>0,ot=B&&!!y.anisotropyMap,ht=j&&!!y.clearcoatMap,yt=j&&!!y.clearcoatNormalMap,Dt=j&&!!y.clearcoatRoughnessMap,$=K&&!!y.iridescenceMap,Wt=K&&!!y.iridescenceThicknessMap,kt=tt&&!!y.sheenColorMap,Et=tt&&!!y.sheenRoughnessMap,gt=!!y.specularMap,ut=!!y.specularColorMap,Pt=!!y.specularIntensityMap,Gt=ft&&!!y.transmissionMap,ee=ft&&!!y.thicknessMap,Ot=!!y.gradientMap,et=!!y.alphaMap,R=y.alphaTest>0,st=!!y.alphaHash,rt=!!y.extensions,St=!!N.attributes.uv1,xt=!!N.attributes.uv2,Zt=!!N.attributes.uv3,Jt=An;return y.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(Jt=i.toneMapping),{isWebGL2:h,shaderID:W,shaderType:y.type,shaderName:y.name,vertexShader:V,fragmentShader:Y,defines:y.defines,customVertexShaderID:it,customFragmentShaderID:lt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:Ct,instancing:At,instancingColor:At&&J.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:mt===null?i.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:fn,map:Mt,matcap:Ht,envMap:F,envMapMode:F&&q.mapping,envMapCubeUVHeight:X,aoMap:ye,lightMap:_t,bumpMap:wt,normalMap:dt,displacementMap:f&&jt,emissiveMap:Ut,normalMapObjectSpace:dt&&y.normalMapType===Xh,normalMapTangentSpace:dt&&y.normalMapType===Cl,metalnessMap:b,roughnessMap:v,anisotropy:B,anisotropyMap:ot,clearcoat:j,clearcoatMap:ht,clearcoatNormalMap:yt,clearcoatRoughnessMap:Dt,iridescence:K,iridescenceMap:$,iridescenceThicknessMap:Wt,sheen:tt,sheenColorMap:kt,sheenRoughnessMap:Et,specularMap:gt,specularColorMap:ut,specularIntensityMap:Pt,transmission:ft,transmissionMap:Gt,thicknessMap:ee,gradientMap:Ot,opaque:y.transparent===!1&&y.blending===gi,alphaMap:et,alphaTest:R,alphaHash:st,combine:y.combine,mapUv:Mt&&_(y.map.channel),aoMapUv:ye&&_(y.aoMap.channel),lightMapUv:_t&&_(y.lightMap.channel),bumpMapUv:wt&&_(y.bumpMap.channel),normalMapUv:dt&&_(y.normalMap.channel),displacementMapUv:jt&&_(y.displacementMap.channel),emissiveMapUv:Ut&&_(y.emissiveMap.channel),metalnessMapUv:b&&_(y.metalnessMap.channel),roughnessMapUv:v&&_(y.roughnessMap.channel),anisotropyMapUv:ot&&_(y.anisotropyMap.channel),clearcoatMapUv:ht&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:yt&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Dt&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:$&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:Wt&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Et&&_(y.sheenRoughnessMap.channel),specularMapUv:gt&&_(y.specularMap.channel),specularColorMapUv:ut&&_(y.specularColorMap.channel),specularIntensityMapUv:Pt&&_(y.specularIntensityMap.channel),transmissionMapUv:Gt&&_(y.transmissionMap.channel),thicknessMapUv:ee&&_(y.thicknessMap.channel),alphaMapUv:et&&_(y.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(dt||B),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,vertexUv1s:St,vertexUv2s:xt,vertexUv3s:Zt,pointsUvs:J.isPoints===!0&&!!N.attributes.uv&&(Mt||et),fog:!!P,useFog:y.fog===!0,fogExp2:P&&P.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:J.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:at,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:Jt,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Mt&&y.map.isVideoTexture===!0&&qt.getTransfer(y.map.colorSpace)===Kt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ln,flipSided:y.side===Ae,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionDerivatives:rt&&y.extensions.derivatives===!0,extensionFragDepth:rt&&y.extensions.fragDepth===!0,extensionDrawBuffers:rt&&y.extensions.drawBuffers===!0,extensionShaderTextureLOD:rt&&y.extensions.shaderTextureLOD===!0,extensionClipCullDistance:rt&&y.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()}}function d(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let U in y.defines)S.push(U),S.push(y.defines[U]);return y.isRawShaderMaterial===!1&&(E(S,y),x(S,y),S.push(i.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function E(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function x(y,S){a.disableAll(),S.isWebGL2&&a.enable(0),S.supportsVertexTextures&&a.enable(1),S.instancing&&a.enable(2),S.instancingColor&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.skinning&&a.enable(4),S.morphTargets&&a.enable(5),S.morphNormals&&a.enable(6),S.morphColors&&a.enable(7),S.premultipliedAlpha&&a.enable(8),S.shadowMapEnabled&&a.enable(9),S.useLegacyLights&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),y.push(a.mask)}function A(y){let S=g[y.type],U;if(S){let H=Ke[S];U=C1.clone(H.uniforms)}else U=y.uniforms;return U}function C(y,S){let U;for(let H=0,J=l.length;H<J;H++){let P=l[H];if(P.cacheKey===S){U=P,++U.usedTimes;break}}return U===void 0&&(U=new zf(i,S,y,r),l.push(U)),U}function T(y){if(--y.usedTimes===0){let S=l.indexOf(y);l[S]=l[l.length-1],l.pop(),y.destroy()}}function w(y){c.remove(y)}function D(){c.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:A,acquireProgram:C,releaseProgram:T,releaseShaderCache:w,programs:l,dispose:D}}function Hf(){let i=new WeakMap;function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function e(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function Gf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Rc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Cc(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,m,g,_,p){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:m,groupOrder:g,renderOrder:u.renderOrder,z:_,group:p},i[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=m,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=_,d.group=p),t++,d}function a(u,f,m,g,_,p){let d=o(u,f,m,g,_,p);m.transmission>0?n.push(d):m.transparent===!0?s.push(d):e.push(d)}function c(u,f,m,g,_,p){let d=o(u,f,m,g,_,p);m.transmission>0?n.unshift(d):m.transparent===!0?s.unshift(d):e.unshift(d)}function l(u,f){e.length>1&&e.sort(u||Gf),n.length>1&&n.sort(f||Rc),s.length>1&&s.sort(f||Rc)}function h(){for(let u=t,f=i.length;u<f;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Wf(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Cc,i.set(n,[o])):s>=r.length?(o=new Cc,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Xf(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Ft};break;case"SpotLight":e={position:new L,direction:new L,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function qf(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Yf=0;function Zf(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Jf(i,t){let e=new Xf,n=qf(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new L);let r=new L,o=new It,a=new It;function c(h,u){let f=0,m=0,g=0;for(let H=0;H<9;H++)s.probe[H].set(0,0,0);let _=0,p=0,d=0,E=0,x=0,A=0,C=0,T=0,w=0,D=0,y=0;h.sort(Zf);let S=u===!0?Math.PI:1;for(let H=0,J=h.length;H<J;H++){let P=h[H],N=P.color,G=P.intensity,q=P.distance,X=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)f+=N.r*G*S,m+=N.g*G*S,g+=N.b*G*S;else if(P.isLightProbe){for(let W=0;W<9;W++)s.probe[W].addScaledVector(P.sh.coefficients[W],G);y++}else if(P.isDirectionalLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity*S),P.castShadow){let Z=P.shadow,Q=n.get(P);Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,s.directionalShadow[_]=Q,s.directionalShadowMap[_]=X,s.directionalShadowMatrix[_]=P.shadow.matrix,A++}s.directional[_]=W,_++}else if(P.isSpotLight){let W=e.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(N).multiplyScalar(G*S),W.distance=q,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,s.spot[d]=W;let Z=P.shadow;if(P.map&&(s.spotLightMap[w]=P.map,w++,Z.updateMatrices(P),P.castShadow&&D++),s.spotLightMatrix[d]=Z.matrix,P.castShadow){let Q=n.get(P);Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,s.spotShadow[d]=Q,s.spotShadowMap[d]=X,T++}d++}else if(P.isRectAreaLight){let W=e.get(P);W.color.copy(N).multiplyScalar(G),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),s.rectArea[E]=W,E++}else if(P.isPointLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity*S),W.distance=P.distance,W.decay=P.decay,P.castShadow){let Z=P.shadow,Q=n.get(P);Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,Q.shadowCameraNear=Z.camera.near,Q.shadowCameraFar=Z.camera.far,s.pointShadow[p]=Q,s.pointShadowMap[p]=X,s.pointShadowMatrix[p]=P.shadow.matrix,C++}s.point[p]=W,p++}else if(P.isHemisphereLight){let W=e.get(P);W.skyColor.copy(P.color).multiplyScalar(G*S),W.groundColor.copy(P.groundColor).multiplyScalar(G*S),s.hemi[x]=W,x++}}E>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=nt.LTC_FLOAT_1,s.rectAreaLTC2=nt.LTC_FLOAT_2):(s.rectAreaLTC1=nt.LTC_HALF_1,s.rectAreaLTC2=nt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=nt.LTC_FLOAT_1,s.rectAreaLTC2=nt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=nt.LTC_HALF_1,s.rectAreaLTC2=nt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=m,s.ambient[2]=g;let U=s.hash;(U.directionalLength!==_||U.pointLength!==p||U.spotLength!==d||U.rectAreaLength!==E||U.hemiLength!==x||U.numDirectionalShadows!==A||U.numPointShadows!==C||U.numSpotShadows!==T||U.numSpotMaps!==w||U.numLightProbes!==y)&&(s.directional.length=_,s.spot.length=d,s.rectArea.length=E,s.point.length=p,s.hemi.length=x,s.directionalShadow.length=A,s.directionalShadowMap.length=A,s.pointShadow.length=C,s.pointShadowMap.length=C,s.spotShadow.length=T,s.spotShadowMap.length=T,s.directionalShadowMatrix.length=A,s.pointShadowMatrix.length=C,s.spotLightMatrix.length=T+w-D,s.spotLightMap.length=w,s.numSpotLightShadowsWithMaps=D,s.numLightProbes=y,U.directionalLength=_,U.pointLength=p,U.spotLength=d,U.rectAreaLength=E,U.hemiLength=x,U.numDirectionalShadows=A,U.numPointShadows=C,U.numSpotShadows=T,U.numSpotMaps=w,U.numLightProbes=y,s.version=Yf++)}function l(h,u){let f=0,m=0,g=0,_=0,p=0,d=u.matrixWorldInverse;for(let E=0,x=h.length;E<x;E++){let A=h[E];if(A.isDirectionalLight){let C=s.directional[f];C.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(d),f++}else if(A.isSpotLight){let C=s.spot[g];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(d),C.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(d),g++}else if(A.isRectAreaLight){let C=s.rectArea[_];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(d),a.identity(),o.copy(A.matrixWorld),o.premultiply(d),a.extractRotation(o),C.halfWidth.set(A.width*.5,0,0),C.halfHeight.set(0,A.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),_++}else if(A.isPointLight){let C=s.point[m];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(d),m++}else if(A.isHemisphereLight){let C=s.hemi[p];C.direction.setFromMatrixPosition(A.matrixWorld),C.direction.transformDirection(d),p++}}}return{setup:c,setupView:l,state:s}}function Pc(i,t){let e=new Jf(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function o(u){n.push(u)}function a(u){s.push(u)}function c(u){e.setup(n,u)}function l(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function $f(i,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),c;return a===void 0?(c=new Pc(i,t),e.set(r,[c])):o>=a.length?(c=new Pc(i,t),a.push(c)):c=a[o],c}function s(){e=new WeakMap}return{get:n,dispose:s}}var fa=class extends gn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pa=class extends gn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Kf=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qf=`uniform sampler2D shadow_pass;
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
}`;function jf(i,t,e){let n=new ji,s=new Vt,r=new Vt,o=new Yt,a=new fa({depthPacking:Wh}),c=new pa,l={},h=e.maxTextureSize,u={[Cn]:Ae,[Ae]:Cn,[ln]:ln},f=new Re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:Kf,fragmentShader:Qf}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let g=new He;g.setAttribute("position",new ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new de(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xl;let d=this.type;this.render=function(T,w,D){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let y=i.getRenderTarget(),S=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Tn),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let J=d!==on&&this.type===on,P=d===on&&this.type!==on;for(let N=0,G=T.length;N<G;N++){let q=T[N],X=q.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let W=X.getFrameExtents();if(s.multiply(W),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,X.mapSize.y=r.y)),X.map===null||J===!0||P===!0){let Q=this.type!==on?{minFilter:fe,magFilter:fe}:{};X.map!==null&&X.map.dispose(),X.map=new pn(s.x,s.y,Q),X.map.texture.name=q.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let Z=X.getViewportCount();for(let Q=0;Q<Z;Q++){let at=X.getViewport(Q);o.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),H.viewport(o),X.updateMatrices(q,Q),n=X.getFrustum(),A(w,D,X.camera,q,this.type)}X.isPointLightShadow!==!0&&this.type===on&&E(X,D),X.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(y,S,U)};function E(T,w){let D=t.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new pn(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(w,null,D,f,_,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(w,null,D,m,_,null)}function x(T,w,D,y){let S=null,U=D.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(U!==void 0)S=U;else if(S=D.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let H=S.uuid,J=w.uuid,P=l[H];P===void 0&&(P={},l[H]=P);let N=P[J];N===void 0&&(N=S.clone(),P[J]=N,w.addEventListener("dispose",C)),S=N}if(S.visible=w.visible,S.wireframe=w.wireframe,y===on?S.side=w.shadowSide!==null?w.shadowSide:w.side:S.side=w.shadowSide!==null?w.shadowSide:u[w.side],S.alphaMap=w.alphaMap,S.alphaTest=w.alphaTest,S.map=w.map,S.clipShadows=w.clipShadows,S.clippingPlanes=w.clippingPlanes,S.clipIntersection=w.clipIntersection,S.displacementMap=w.displacementMap,S.displacementScale=w.displacementScale,S.displacementBias=w.displacementBias,S.wireframeLinewidth=w.wireframeLinewidth,S.linewidth=w.linewidth,D.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let H=i.properties.get(S);H.light=D}return S}function A(T,w,D,y,S){if(T.visible===!1)return;if(T.layers.test(w.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===on)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,T.matrixWorld);let J=t.update(T),P=T.material;if(Array.isArray(P)){let N=J.groups;for(let G=0,q=N.length;G<q;G++){let X=N[G],W=P[X.materialIndex];if(W&&W.visible){let Z=x(T,W,y,S);T.onBeforeShadow(i,T,w,D,J,Z,X),i.renderBufferDirect(D,null,J,Z,T,X),T.onAfterShadow(i,T,w,D,J,Z,X)}}}else if(P.visible){let N=x(T,P,y,S);T.onBeforeShadow(i,T,w,D,J,N,null),i.renderBufferDirect(D,null,J,N,T,null),T.onAfterShadow(i,T,w,D,J,N,null)}}let H=T.children;for(let J=0,P=H.length;J<P;J++)A(H[J],w,D,y,S)}function C(T){T.target.removeEventListener("dispose",C);for(let D in l){let y=l[D],S=T.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}function tp(i,t,e){let n=e.isWebGL2;function s(){let R=!1,st=new Yt,rt=null,St=new Yt(0,0,0,0);return{setMask:function(xt){rt!==xt&&!R&&(i.colorMask(xt,xt,xt,xt),rt=xt)},setLocked:function(xt){R=xt},setClear:function(xt,Zt,Jt,ce,Me){Me===!0&&(xt*=ce,Zt*=ce,Jt*=ce),st.set(xt,Zt,Jt,ce),St.equals(st)===!1&&(i.clearColor(xt,Zt,Jt,ce),St.copy(st))},reset:function(){R=!1,rt=null,St.set(-1,0,0,0)}}}function r(){let R=!1,st=null,rt=null,St=null;return{setTest:function(xt){xt?Ct(i.DEPTH_TEST):Mt(i.DEPTH_TEST)},setMask:function(xt){st!==xt&&!R&&(i.depthMask(xt),st=xt)},setFunc:function(xt){if(rt!==xt){switch(xt){case _h:i.depthFunc(i.NEVER);break;case xh:i.depthFunc(i.ALWAYS);break;case vh:i.depthFunc(i.LESS);break;case Os:i.depthFunc(i.LEQUAL);break;case yh:i.depthFunc(i.EQUAL);break;case Mh:i.depthFunc(i.GEQUAL);break;case Sh:i.depthFunc(i.GREATER);break;case bh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=xt}},setLocked:function(xt){R=xt},setClear:function(xt){St!==xt&&(i.clearDepth(xt),St=xt)},reset:function(){R=!1,st=null,rt=null,St=null}}}function o(){let R=!1,st=null,rt=null,St=null,xt=null,Zt=null,Jt=null,ce=null,Me=null;return{setTest:function($t){R||($t?Ct(i.STENCIL_TEST):Mt(i.STENCIL_TEST))},setMask:function($t){st!==$t&&!R&&(i.stencilMask($t),st=$t)},setFunc:function($t,Se,$e){(rt!==$t||St!==Se||xt!==$e)&&(i.stencilFunc($t,Se,$e),rt=$t,St=Se,xt=$e)},setOp:function($t,Se,$e){(Zt!==$t||Jt!==Se||ce!==$e)&&(i.stencilOp($t,Se,$e),Zt=$t,Jt=Se,ce=$e)},setLocked:function($t){R=$t},setClear:function($t){Me!==$t&&(i.clearStencil($t),Me=$t)},reset:function(){R=!1,st=null,rt=null,St=null,xt=null,Zt=null,Jt=null,ce=null,Me=null}}}let a=new s,c=new r,l=new o,h=new WeakMap,u=new WeakMap,f={},m={},g=new WeakMap,_=[],p=null,d=!1,E=null,x=null,A=null,C=null,T=null,w=null,D=null,y=new Ft(0,0,0),S=0,U=!1,H=null,J=null,P=null,N=null,G=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,W=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(Z)[1]),X=W>=1):Z.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),X=W>=2);let Q=null,at={},V=i.getParameter(i.SCISSOR_BOX),Y=i.getParameter(i.VIEWPORT),it=new Yt().fromArray(V),lt=new Yt().fromArray(Y);function mt(R,st,rt,St){let xt=new Uint8Array(4),Zt=i.createTexture();i.bindTexture(R,Zt),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Jt=0;Jt<rt;Jt++)n&&(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)?i.texImage3D(st,0,i.RGBA,1,1,St,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(st+Jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return Zt}let At={};At[i.TEXTURE_2D]=mt(i.TEXTURE_2D,i.TEXTURE_2D,1),At[i.TEXTURE_CUBE_MAP]=mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(At[i.TEXTURE_2D_ARRAY]=mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),At[i.TEXTURE_3D]=mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),Ct(i.DEPTH_TEST),c.setFunc(Os),Ut(!1),b(co),Ct(i.CULL_FACE),dt(Tn);function Ct(R){f[R]!==!0&&(i.enable(R),f[R]=!0)}function Mt(R){f[R]!==!1&&(i.disable(R),f[R]=!1)}function Ht(R,st){return m[R]!==st?(i.bindFramebuffer(R,st),m[R]=st,n&&(R===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=st),R===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=st)),!0):!1}function F(R,st){let rt=_,St=!1;if(R)if(rt=g.get(st),rt===void 0&&(rt=[],g.set(st,rt)),R.isWebGLMultipleRenderTargets){let xt=R.texture;if(rt.length!==xt.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let Zt=0,Jt=xt.length;Zt<Jt;Zt++)rt[Zt]=i.COLOR_ATTACHMENT0+Zt;rt.length=xt.length,St=!0}}else rt[0]!==i.COLOR_ATTACHMENT0&&(rt[0]=i.COLOR_ATTACHMENT0,St=!0);else rt[0]!==i.BACK&&(rt[0]=i.BACK,St=!0);St&&(e.isWebGL2?i.drawBuffers(rt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(rt))}function ye(R){return p!==R?(i.useProgram(R),p=R,!0):!1}let _t={[hn]:i.FUNC_ADD,[ih]:i.FUNC_SUBTRACT,[sh]:i.FUNC_REVERSE_SUBTRACT};if(n)_t[fo]=i.MIN,_t[po]=i.MAX;else{let R=t.get("EXT_blend_minmax");R!==null&&(_t[fo]=R.MIN_EXT,_t[po]=R.MAX_EXT)}let wt={[rh]:i.ZERO,[Ba]:i.ONE,[ah]:i.SRC_COLOR,[Jr]:i.SRC_ALPHA,[dh]:i.SRC_ALPHA_SATURATE,[hh]:i.DST_COLOR,[ch]:i.DST_ALPHA,[oh]:i.ONE_MINUS_SRC_COLOR,[Zi]:i.ONE_MINUS_SRC_ALPHA,[uh]:i.ONE_MINUS_DST_COLOR,[lh]:i.ONE_MINUS_DST_ALPHA,[fh]:i.CONSTANT_COLOR,[ph]:i.ONE_MINUS_CONSTANT_COLOR,[mh]:i.CONSTANT_ALPHA,[gh]:i.ONE_MINUS_CONSTANT_ALPHA};function dt(R,st,rt,St,xt,Zt,Jt,ce,Me,$t){if(R===Tn){d===!0&&(Mt(i.BLEND),d=!1);return}if(d===!1&&(Ct(i.BLEND),d=!0),R!==Oa){if(R!==E||$t!==U){if((x!==hn||T!==hn)&&(i.blendEquation(i.FUNC_ADD),x=hn,T=hn),$t)switch(R){case gi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lo:i.blendFunc(i.ONE,i.ONE);break;case ho:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case uo:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ho:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case uo:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}A=null,C=null,w=null,D=null,y.set(0,0,0),S=0,E=R,U=$t}return}xt=xt||st,Zt=Zt||rt,Jt=Jt||St,(st!==x||xt!==T)&&(i.blendEquationSeparate(_t[st],_t[xt]),x=st,T=xt),(rt!==A||St!==C||Zt!==w||Jt!==D)&&(i.blendFuncSeparate(wt[rt],wt[St],wt[Zt],wt[Jt]),A=rt,C=St,w=Zt,D=Jt),(ce.equals(y)===!1||Me!==S)&&(i.blendColor(ce.r,ce.g,ce.b,Me),y.copy(ce),S=Me),E=R,U=!1}function jt(R,st){R.side===ln?Mt(i.CULL_FACE):Ct(i.CULL_FACE);let rt=R.side===Ae;st&&(rt=!rt),Ut(rt),R.blending===gi&&R.transparent===!1?dt(Tn):dt(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),c.setFunc(R.depthFunc),c.setTest(R.depthTest),c.setMask(R.depthWrite),a.setMask(R.colorWrite);let St=R.stencilWrite;l.setTest(St),St&&(l.setMask(R.stencilWriteMask),l.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),l.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),B(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?Ct(i.SAMPLE_ALPHA_TO_COVERAGE):Mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(R){H!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),H=R)}function b(R){R!==th?(Ct(i.CULL_FACE),R!==J&&(R===co?i.cullFace(i.BACK):R===eh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Mt(i.CULL_FACE),J=R}function v(R){R!==P&&(X&&i.lineWidth(R),P=R)}function B(R,st,rt){R?(Ct(i.POLYGON_OFFSET_FILL),(N!==st||G!==rt)&&(i.polygonOffset(st,rt),N=st,G=rt)):Mt(i.POLYGON_OFFSET_FILL)}function j(R){R?Ct(i.SCISSOR_TEST):Mt(i.SCISSOR_TEST)}function K(R){R===void 0&&(R=i.TEXTURE0+q-1),Q!==R&&(i.activeTexture(R),Q=R)}function tt(R,st,rt){rt===void 0&&(Q===null?rt=i.TEXTURE0+q-1:rt=Q);let St=at[rt];St===void 0&&(St={type:void 0,texture:void 0},at[rt]=St),(St.type!==R||St.texture!==st)&&(Q!==rt&&(i.activeTexture(rt),Q=rt),i.bindTexture(R,st||At[R]),St.type=R,St.texture=st)}function ft(){let R=at[Q];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function ot(){try{i.compressedTexImage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ht(){try{i.compressedTexImage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function yt(){try{i.texSubImage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Dt(){try{i.texSubImage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function $(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Wt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function kt(){try{i.texStorage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Et(){try{i.texStorage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function gt(){try{i.texImage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ut(){try{i.texImage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Pt(R){it.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),it.copy(R))}function Gt(R){lt.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),lt.copy(R))}function ee(R,st){let rt=u.get(st);rt===void 0&&(rt=new WeakMap,u.set(st,rt));let St=rt.get(R);St===void 0&&(St=i.getUniformBlockIndex(st,R.name),rt.set(R,St))}function Ot(R,st){let St=u.get(st).get(R);h.get(st)!==St&&(i.uniformBlockBinding(st,St,R.__bindingPointIndex),h.set(st,St))}function et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},Q=null,at={},m={},g=new WeakMap,_=[],p=null,d=!1,E=null,x=null,A=null,C=null,T=null,w=null,D=null,y=new Ft(0,0,0),S=0,U=!1,H=null,J=null,P=null,N=null,G=null,it.set(0,0,i.canvas.width,i.canvas.height),lt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:Ct,disable:Mt,bindFramebuffer:Ht,drawBuffers:F,useProgram:ye,setBlending:dt,setMaterial:jt,setFlipSided:Ut,setCullFace:b,setLineWidth:v,setPolygonOffset:B,setScissorTest:j,activeTexture:K,bindTexture:tt,unbindTexture:ft,compressedTexImage2D:ot,compressedTexImage3D:ht,texImage2D:gt,texImage3D:ut,updateUBOMapping:ee,uniformBlockBinding:Ot,texStorage2D:kt,texStorage3D:Et,texSubImage2D:yt,texSubImage3D:Dt,compressedTexSubImage2D:$,compressedTexSubImage3D:Wt,scissor:Pt,viewport:Gt,reset:et}}function ep(i,t,e,n,s,r,o){let a=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,v){return m?new OffscreenCanvas(b,v):$i("canvas")}function _(b,v,B,j){let K=1;if((b.width>j||b.height>j)&&(K=j/Math.max(b.width,b.height)),K<1||v===!0)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap){let tt=v?Ws:Math.floor,ft=tt(K*b.width),ot=tt(K*b.height);u===void 0&&(u=g(ft,ot));let ht=B?g(ft,ot):u;return ht.width=ft,ht.height=ot,ht.getContext("2d").drawImage(b,0,0,ft,ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+ft+"x"+ot+")."),ht}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),b;return b}function p(b){return na(b.width)&&na(b.height)}function d(b){return a?!1:b.wrapS!==Ye||b.wrapT!==Ye||b.minFilter!==fe&&b.minFilter!==Be}function E(b,v){return b.generateMipmaps&&v&&b.minFilter!==fe&&b.minFilter!==Be}function x(b){i.generateMipmap(b)}function A(b,v,B,j,K=!1){if(a===!1)return v;if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let tt=v;if(v===i.RED&&(B===i.FLOAT&&(tt=i.R32F),B===i.HALF_FLOAT&&(tt=i.R16F),B===i.UNSIGNED_BYTE&&(tt=i.R8)),v===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(tt=i.R8UI),B===i.UNSIGNED_SHORT&&(tt=i.R16UI),B===i.UNSIGNED_INT&&(tt=i.R32UI),B===i.BYTE&&(tt=i.R8I),B===i.SHORT&&(tt=i.R16I),B===i.INT&&(tt=i.R32I)),v===i.RG&&(B===i.FLOAT&&(tt=i.RG32F),B===i.HALF_FLOAT&&(tt=i.RG16F),B===i.UNSIGNED_BYTE&&(tt=i.RG8)),v===i.RGBA){let ft=K?ks:qt.getTransfer(j);B===i.FLOAT&&(tt=i.RGBA32F),B===i.HALF_FLOAT&&(tt=i.RGBA16F),B===i.UNSIGNED_BYTE&&(tt=ft===Kt?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function C(b,v,B){return E(b,B)===!0||b.isFramebufferTexture&&b.minFilter!==fe&&b.minFilter!==Be?Math.log2(Math.max(v.width,v.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?v.mipmaps.length:1}function T(b){return b===fe||b===go||b===mr?i.NEAREST:i.LINEAR}function w(b){let v=b.target;v.removeEventListener("dispose",w),y(v),v.isVideoTexture&&h.delete(v)}function D(b){let v=b.target;v.removeEventListener("dispose",D),U(v)}function y(b){let v=n.get(b);if(v.__webglInit===void 0)return;let B=b.source,j=f.get(B);if(j){let K=j[v.__cacheKey];K.usedTimes--,K.usedTimes===0&&S(b),Object.keys(j).length===0&&f.delete(B)}n.remove(b)}function S(b){let v=n.get(b);i.deleteTexture(v.__webglTexture);let B=b.source,j=f.get(B);delete j[v.__cacheKey],o.memory.textures--}function U(b){let v=b.texture,B=n.get(b),j=n.get(v);if(j.__webglTexture!==void 0&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),b.depthTexture&&b.depthTexture.dispose(),b.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(B.__webglFramebuffer[K]))for(let tt=0;tt<B.__webglFramebuffer[K].length;tt++)i.deleteFramebuffer(B.__webglFramebuffer[K][tt]);else i.deleteFramebuffer(B.__webglFramebuffer[K]);B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer[K])}else{if(Array.isArray(B.__webglFramebuffer))for(let K=0;K<B.__webglFramebuffer.length;K++)i.deleteFramebuffer(B.__webglFramebuffer[K]);else i.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&i.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let K=0;K<B.__webglColorRenderbuffer.length;K++)B.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(B.__webglColorRenderbuffer[K]);B.__webglDepthRenderbuffer&&i.deleteRenderbuffer(B.__webglDepthRenderbuffer)}if(b.isWebGLMultipleRenderTargets)for(let K=0,tt=v.length;K<tt;K++){let ft=n.get(v[K]);ft.__webglTexture&&(i.deleteTexture(ft.__webglTexture),o.memory.textures--),n.remove(v[K])}n.remove(v),n.remove(b)}let H=0;function J(){H=0}function P(){let b=H;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),H+=1,b}function N(b){let v=[];return v.push(b.wrapS),v.push(b.wrapT),v.push(b.wrapR||0),v.push(b.magFilter),v.push(b.minFilter),v.push(b.anisotropy),v.push(b.internalFormat),v.push(b.format),v.push(b.type),v.push(b.generateMipmaps),v.push(b.premultiplyAlpha),v.push(b.flipY),v.push(b.unpackAlignment),v.push(b.colorSpace),v.join()}function G(b,v){let B=n.get(b);if(b.isVideoTexture&&jt(b),b.isRenderTargetTexture===!1&&b.version>0&&B.__version!==b.version){let j=b.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{it(B,b,v);return}}e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+v)}function q(b,v){let B=n.get(b);if(b.version>0&&B.__version!==b.version){it(B,b,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+v)}function X(b,v){let B=n.get(b);if(b.version>0&&B.__version!==b.version){it(B,b,v);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+v)}function W(b,v){let B=n.get(b);if(b.version>0&&B.__version!==b.version){lt(B,b,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+v)}let Z={[Qr]:i.REPEAT,[Ye]:i.CLAMP_TO_EDGE,[jr]:i.MIRRORED_REPEAT},Q={[fe]:i.NEAREST,[go]:i.NEAREST_MIPMAP_NEAREST,[mr]:i.NEAREST_MIPMAP_LINEAR,[Be]:i.LINEAR,[Uh]:i.LINEAR_MIPMAP_NEAREST,[Ji]:i.LINEAR_MIPMAP_LINEAR},at={[qh]:i.NEVER,[Qh]:i.ALWAYS,[Yh]:i.LESS,[Pl]:i.LEQUAL,[Zh]:i.EQUAL,[Kh]:i.GEQUAL,[Jh]:i.GREATER,[$h]:i.NOTEQUAL};function V(b,v,B){if(B?(i.texParameteri(b,i.TEXTURE_WRAP_S,Z[v.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,Z[v.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,Z[v.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,Q[v.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,Q[v.minFilter])):(i.texParameteri(b,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(b,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(v.wrapS!==Ye||v.wrapT!==Ye)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(b,i.TEXTURE_MAG_FILTER,T(v.magFilter)),i.texParameteri(b,i.TEXTURE_MIN_FILTER,T(v.minFilter)),v.minFilter!==fe&&v.minFilter!==Be&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),v.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,at[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let j=t.get("EXT_texture_filter_anisotropic");if(v.magFilter===fe||v.minFilter!==mr&&v.minFilter!==Ji||v.type===Te&&t.has("OES_texture_float_linear")===!1||a===!1&&v.type===Xn&&t.has("OES_texture_half_float_linear")===!1)return;(v.anisotropy>1||n.get(v).__currentAnisotropy)&&(i.texParameterf(b,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy)}}function Y(b,v){let B=!1;b.__webglInit===void 0&&(b.__webglInit=!0,v.addEventListener("dispose",w));let j=v.source,K=f.get(j);K===void 0&&(K={},f.set(j,K));let tt=N(v);if(tt!==b.__cacheKey){K[tt]===void 0&&(K[tt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),K[tt].usedTimes++;let ft=K[b.__cacheKey];ft!==void 0&&(K[b.__cacheKey].usedTimes--,ft.usedTimes===0&&S(v)),b.__cacheKey=tt,b.__webglTexture=K[tt].texture}return B}function it(b,v,B){let j=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(j=i.TEXTURE_3D);let K=Y(b,v),tt=v.source;e.bindTexture(j,b.__webglTexture,i.TEXTURE0+B);let ft=n.get(tt);if(tt.version!==ft.__version||K===!0){e.activeTexture(i.TEXTURE0+B);let ot=qt.getPrimaries(qt.workingColorSpace),ht=v.colorSpace===ze?null:qt.getPrimaries(v.colorSpace),yt=v.colorSpace===ze||ot===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let Dt=d(v)&&p(v.image)===!1,$=_(v.image,Dt,!1,s.maxTextureSize);$=Ut(v,$);let Wt=p($)||a,kt=r.convert(v.format,v.colorSpace),Et=r.convert(v.type),gt=A(v.internalFormat,kt,Et,v.colorSpace,v.isVideoTexture);V(j,v,Wt);let ut,Pt=v.mipmaps,Gt=a&&v.isVideoTexture!==!0&&gt!==Al,ee=ft.__version===void 0||K===!0,Ot=C(v,$,Wt);if(v.isDepthTexture)gt=i.DEPTH_COMPONENT,a?v.type===Te?gt=i.DEPTH_COMPONENT32F:v.type===En?gt=i.DEPTH_COMPONENT24:v.type===Hn?gt=i.DEPTH24_STENCIL8:gt=i.DEPTH_COMPONENT16:v.type===Te&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),v.format===Gn&&gt===i.DEPTH_COMPONENT&&v.type!==za&&v.type!==En&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),v.type=En,Et=r.convert(v.type)),v.format===Mi&&gt===i.DEPTH_COMPONENT&&(gt=i.DEPTH_STENCIL,v.type!==Hn&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),v.type=Hn,Et=r.convert(v.type))),ee&&(Gt?e.texStorage2D(i.TEXTURE_2D,1,gt,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,gt,$.width,$.height,0,kt,Et,null));else if(v.isDataTexture)if(Pt.length>0&&Wt){Gt&&ee&&e.texStorage2D(i.TEXTURE_2D,Ot,gt,Pt[0].width,Pt[0].height);for(let et=0,R=Pt.length;et<R;et++)ut=Pt[et],Gt?e.texSubImage2D(i.TEXTURE_2D,et,0,0,ut.width,ut.height,kt,Et,ut.data):e.texImage2D(i.TEXTURE_2D,et,gt,ut.width,ut.height,0,kt,Et,ut.data);v.generateMipmaps=!1}else Gt?(ee&&e.texStorage2D(i.TEXTURE_2D,Ot,gt,$.width,$.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,$.width,$.height,kt,Et,$.data)):e.texImage2D(i.TEXTURE_2D,0,gt,$.width,$.height,0,kt,Et,$.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Gt&&ee&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,gt,Pt[0].width,Pt[0].height,$.depth);for(let et=0,R=Pt.length;et<R;et++)ut=Pt[et],v.format!==ue?kt!==null?Gt?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,ut.width,ut.height,$.depth,kt,ut.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,gt,ut.width,ut.height,$.depth,0,ut.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,ut.width,ut.height,$.depth,kt,Et,ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,gt,ut.width,ut.height,$.depth,0,kt,Et,ut.data)}else{Gt&&ee&&e.texStorage2D(i.TEXTURE_2D,Ot,gt,Pt[0].width,Pt[0].height);for(let et=0,R=Pt.length;et<R;et++)ut=Pt[et],v.format!==ue?kt!==null?Gt?e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,ut.width,ut.height,kt,ut.data):e.compressedTexImage2D(i.TEXTURE_2D,et,gt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?e.texSubImage2D(i.TEXTURE_2D,et,0,0,ut.width,ut.height,kt,Et,ut.data):e.texImage2D(i.TEXTURE_2D,et,gt,ut.width,ut.height,0,kt,Et,ut.data)}else if(v.isDataArrayTexture)Gt?(ee&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,gt,$.width,$.height,$.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,kt,Et,$.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,gt,$.width,$.height,$.depth,0,kt,Et,$.data);else if(v.isData3DTexture)Gt?(ee&&e.texStorage3D(i.TEXTURE_3D,Ot,gt,$.width,$.height,$.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,kt,Et,$.data)):e.texImage3D(i.TEXTURE_3D,0,gt,$.width,$.height,$.depth,0,kt,Et,$.data);else if(v.isFramebufferTexture){if(ee)if(Gt)e.texStorage2D(i.TEXTURE_2D,Ot,gt,$.width,$.height);else{let et=$.width,R=$.height;for(let st=0;st<Ot;st++)e.texImage2D(i.TEXTURE_2D,st,gt,et,R,0,kt,Et,null),et>>=1,R>>=1}}else if(Pt.length>0&&Wt){Gt&&ee&&e.texStorage2D(i.TEXTURE_2D,Ot,gt,Pt[0].width,Pt[0].height);for(let et=0,R=Pt.length;et<R;et++)ut=Pt[et],Gt?e.texSubImage2D(i.TEXTURE_2D,et,0,0,kt,Et,ut):e.texImage2D(i.TEXTURE_2D,et,gt,kt,Et,ut);v.generateMipmaps=!1}else Gt?(ee&&e.texStorage2D(i.TEXTURE_2D,Ot,gt,$.width,$.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,kt,Et,$)):e.texImage2D(i.TEXTURE_2D,0,gt,kt,Et,$);E(v,Wt)&&x(j),ft.__version=tt.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function lt(b,v,B){if(v.image.length!==6)return;let j=Y(b,v),K=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+B);let tt=n.get(K);if(K.version!==tt.__version||j===!0){e.activeTexture(i.TEXTURE0+B);let ft=qt.getPrimaries(qt.workingColorSpace),ot=v.colorSpace===ze?null:qt.getPrimaries(v.colorSpace),ht=v.colorSpace===ze||ft===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let yt=v.isCompressedTexture||v.image[0].isCompressedTexture,Dt=v.image[0]&&v.image[0].isDataTexture,$=[];for(let et=0;et<6;et++)!yt&&!Dt?$[et]=_(v.image[et],!1,!0,s.maxCubemapSize):$[et]=Dt?v.image[et].image:v.image[et],$[et]=Ut(v,$[et]);let Wt=$[0],kt=p(Wt)||a,Et=r.convert(v.format,v.colorSpace),gt=r.convert(v.type),ut=A(v.internalFormat,Et,gt,v.colorSpace),Pt=a&&v.isVideoTexture!==!0,Gt=tt.__version===void 0||j===!0,ee=C(v,Wt,kt);V(i.TEXTURE_CUBE_MAP,v,kt);let Ot;if(yt){Pt&&Gt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,ut,Wt.width,Wt.height);for(let et=0;et<6;et++){Ot=$[et].mipmaps;for(let R=0;R<Ot.length;R++){let st=Ot[R];v.format!==ue?Et!==null?Pt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,R,0,0,st.width,st.height,Et,st.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,R,ut,st.width,st.height,0,st.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,R,0,0,st.width,st.height,Et,gt,st.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,R,ut,st.width,st.height,0,Et,gt,st.data)}}}else{Ot=v.mipmaps,Pt&&Gt&&(Ot.length>0&&ee++,e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,ut,$[0].width,$[0].height));for(let et=0;et<6;et++)if(Dt){Pt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,$[et].width,$[et].height,Et,gt,$[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ut,$[et].width,$[et].height,0,Et,gt,$[et].data);for(let R=0;R<Ot.length;R++){let rt=Ot[R].image[et].image;Pt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,R+1,0,0,rt.width,rt.height,Et,gt,rt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,R+1,ut,rt.width,rt.height,0,Et,gt,rt.data)}}else{Pt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Et,gt,$[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ut,Et,gt,$[et]);for(let R=0;R<Ot.length;R++){let st=Ot[R];Pt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,R+1,0,0,Et,gt,st.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,R+1,ut,Et,gt,st.image[et])}}}E(v,kt)&&x(i.TEXTURE_CUBE_MAP),tt.__version=K.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function mt(b,v,B,j,K,tt){let ft=r.convert(B.format,B.colorSpace),ot=r.convert(B.type),ht=A(B.internalFormat,ft,ot,B.colorSpace);if(!n.get(v).__hasExternalTextures){let Dt=Math.max(1,v.width>>tt),$=Math.max(1,v.height>>tt);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,tt,ht,Dt,$,v.depth,0,ft,ot,null):e.texImage2D(K,tt,ht,Dt,$,0,ft,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,b),dt(v)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,K,n.get(B).__webglTexture,0,wt(v)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,K,n.get(B).__webglTexture,tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function At(b,v,B){if(i.bindRenderbuffer(i.RENDERBUFFER,b),v.depthBuffer&&!v.stencilBuffer){let j=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(B||dt(v)){let K=v.depthTexture;K&&K.isDepthTexture&&(K.type===Te?j=i.DEPTH_COMPONENT32F:K.type===En&&(j=i.DEPTH_COMPONENT24));let tt=wt(v);dt(v)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt,j,v.width,v.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,j,v.width,v.height)}else i.renderbufferStorage(i.RENDERBUFFER,j,v.width,v.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,b)}else if(v.depthBuffer&&v.stencilBuffer){let j=wt(v);B&&dt(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,j,i.DEPTH24_STENCIL8,v.width,v.height):dt(v)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,j,i.DEPTH24_STENCIL8,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,b)}else{let j=v.isWebGLMultipleRenderTargets===!0?v.texture:[v.texture];for(let K=0;K<j.length;K++){let tt=j[K],ft=r.convert(tt.format,tt.colorSpace),ot=r.convert(tt.type),ht=A(tt.internalFormat,ft,ot,tt.colorSpace),yt=wt(v);B&&dt(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,ht,v.width,v.height):dt(v)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,ht,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ht,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(b,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,b),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(v.depthTexture).__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),G(v.depthTexture,0);let j=n.get(v.depthTexture).__webglTexture,K=wt(v);if(v.depthTexture.format===Gn)dt(v)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(v.depthTexture.format===Mi)dt(v)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Mt(b){let v=n.get(b),B=b.isWebGLCubeRenderTarget===!0;if(b.depthTexture&&!v.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Ct(v.__webglFramebuffer,b)}else if(B){v.__webglDepthbuffer=[];for(let j=0;j<6;j++)e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[j]),v.__webglDepthbuffer[j]=i.createRenderbuffer(),At(v.__webglDepthbuffer[j],b,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer=i.createRenderbuffer(),At(v.__webglDepthbuffer,b,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(b,v,B){let j=n.get(b);v!==void 0&&mt(j.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Mt(b)}function F(b){let v=b.texture,B=n.get(b),j=n.get(v);b.addEventListener("dispose",D),b.isWebGLMultipleRenderTargets!==!0&&(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=v.version,o.memory.textures++);let K=b.isWebGLCubeRenderTarget===!0,tt=b.isWebGLMultipleRenderTargets===!0,ft=p(b)||a;if(K){B.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(a&&v.mipmaps&&v.mipmaps.length>0){B.__webglFramebuffer[ot]=[];for(let ht=0;ht<v.mipmaps.length;ht++)B.__webglFramebuffer[ot][ht]=i.createFramebuffer()}else B.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(a&&v.mipmaps&&v.mipmaps.length>0){B.__webglFramebuffer=[];for(let ot=0;ot<v.mipmaps.length;ot++)B.__webglFramebuffer[ot]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(tt)if(s.drawBuffers){let ot=b.texture;for(let ht=0,yt=ot.length;ht<yt;ht++){let Dt=n.get(ot[ht]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&b.samples>0&&dt(b)===!1){let ot=tt?v:[v];B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ht=0;ht<ot.length;ht++){let yt=ot[ht];B.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[ht]);let Dt=r.convert(yt.format,yt.colorSpace),$=r.convert(yt.type),Wt=A(yt.internalFormat,Dt,$,yt.colorSpace,b.isXRRenderTarget===!0),kt=wt(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,Wt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,B.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),At(B.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),V(i.TEXTURE_CUBE_MAP,v,ft);for(let ot=0;ot<6;ot++)if(a&&v.mipmaps&&v.mipmaps.length>0)for(let ht=0;ht<v.mipmaps.length;ht++)mt(B.__webglFramebuffer[ot][ht],b,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ht);else mt(B.__webglFramebuffer[ot],b,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);E(v,ft)&&x(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(tt){let ot=b.texture;for(let ht=0,yt=ot.length;ht<yt;ht++){let Dt=ot[ht],$=n.get(Dt);e.bindTexture(i.TEXTURE_2D,$.__webglTexture),V(i.TEXTURE_2D,Dt,ft),mt(B.__webglFramebuffer,b,Dt,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,0),E(Dt,ft)&&x(i.TEXTURE_2D)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(a?ot=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(ot,j.__webglTexture),V(ot,v,ft),a&&v.mipmaps&&v.mipmaps.length>0)for(let ht=0;ht<v.mipmaps.length;ht++)mt(B.__webglFramebuffer[ht],b,v,i.COLOR_ATTACHMENT0,ot,ht);else mt(B.__webglFramebuffer,b,v,i.COLOR_ATTACHMENT0,ot,0);E(v,ft)&&x(ot),e.unbindTexture()}b.depthBuffer&&Mt(b)}function ye(b){let v=p(b)||a,B=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let j=0,K=B.length;j<K;j++){let tt=B[j];if(E(tt,v)){let ft=b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,ot=n.get(tt).__webglTexture;e.bindTexture(ft,ot),x(ft),e.unbindTexture()}}}function _t(b){if(a&&b.samples>0&&dt(b)===!1){let v=b.isWebGLMultipleRenderTargets?b.texture:[b.texture],B=b.width,j=b.height,K=i.COLOR_BUFFER_BIT,tt=[],ft=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=n.get(b),ht=b.isWebGLMultipleRenderTargets===!0;if(ht)for(let yt=0;yt<v.length;yt++)e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ot.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let yt=0;yt<v.length;yt++){tt.push(i.COLOR_ATTACHMENT0+yt),b.depthBuffer&&tt.push(ft);let Dt=ot.__ignoreDepthValues!==void 0?ot.__ignoreDepthValues:!1;if(Dt===!1&&(b.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),ht&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ot.__webglColorRenderbuffer[yt]),Dt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[ft]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[ft])),ht){let $=n.get(v[yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$,0)}i.blitFramebuffer(0,0,B,j,0,0,B,j,K,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tt)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let yt=0;yt<v.length;yt++){e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,ot.__webglColorRenderbuffer[yt]);let Dt=n.get(v[yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,Dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglMultisampledFramebuffer)}}function wt(b){return Math.min(s.maxSamples,b.samples)}function dt(b){let v=n.get(b);return a&&b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function jt(b){let v=o.render.frame;h.get(b)!==v&&(h.set(b,v),b.update())}function Ut(b,v){let B=b.colorSpace,j=b.format,K=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||b.format===ea||B!==fn&&B!==ze&&(qt.getTransfer(B)===Kt?a===!1?t.has("EXT_sRGB")===!0&&j===ue?(b.format=ea,b.minFilter=Be,b.generateMipmaps=!1):v=Xs.sRGBToLinear(v):(j!==ue||K!==Rn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),v}this.allocateTextureUnit=P,this.resetTextureUnits=J,this.setTexture2D=G,this.setTexture2DArray=q,this.setTexture3D=X,this.setTextureCube=W,this.rebindTextures=Ht,this.setupRenderTarget=F,this.updateRenderTargetMipmap=ye,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=dt}function np(i,t,e){let n=e.isWebGL2;function s(r,o=ze){let a,c=qt.getTransfer(o);if(r===Rn)return i.UNSIGNED_BYTE;if(r===Sl)return i.UNSIGNED_SHORT_4_4_4_4;if(r===bl)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Dh)return i.BYTE;if(r===Nh)return i.SHORT;if(r===za)return i.UNSIGNED_SHORT;if(r===Ml)return i.INT;if(r===En)return i.UNSIGNED_INT;if(r===Te)return i.FLOAT;if(r===Xn)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Fh)return i.ALPHA;if(r===ue)return i.RGBA;if(r===Oh)return i.LUMINANCE;if(r===Bh)return i.LUMINANCE_ALPHA;if(r===Gn)return i.DEPTH_COMPONENT;if(r===Mi)return i.DEPTH_STENCIL;if(r===ea)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===zh)return i.RED;if(r===El)return i.RED_INTEGER;if(r===kh)return i.RG;if(r===wl)return i.RG_INTEGER;if(r===Tl)return i.RGBA_INTEGER;if(r===gr||r===_r||r===xr||r===vr)if(c===Kt)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===gr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===_r)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===xr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===vr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===gr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===_r)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===xr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===vr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===_o||r===xo||r===vo||r===yo)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===_o)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===xo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===vo)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===yo)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Al)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Mo||r===So)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Mo)return c===Kt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===So)return c===Kt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===bo||r===Eo||r===wo||r===To||r===Ao||r===Ro||r===Co||r===Po||r===Lo||r===Io||r===Uo||r===Do||r===No||r===Fo)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===bo)return c===Kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Eo)return c===Kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===wo)return c===Kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===To)return c===Kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Ao)return c===Kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Ro)return c===Kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Co)return c===Kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Po)return c===Kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Lo)return c===Kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Io)return c===Kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Uo)return c===Kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Do)return c===Kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===No)return c===Kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Fo)return c===Kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===yr||r===Oo||r===Bo)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===yr)return c===Kt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Oo)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Bo)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Vh||r===zo||r===ko||r===Vo)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===yr)return a.COMPRESSED_RED_RGTC1_EXT;if(r===zo)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===ko)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Vo)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Hn?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var ma=class extends we{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},dn=class extends re{constructor(){super(),this.isGroup=!0,this.type="Group"}},ip={type:"move"},Yi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),d=this._getHandJoint(l,_);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),m=.02,g=.005;l.inputState.pinching&&f>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ip)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new dn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ga=class extends Pn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,m=null,g=null,_=e.getContextAttributes(),p=null,d=null,E=[],x=[],A=new Vt,C=null,T=new we;T.layers.enable(1),T.viewport=new Yt;let w=new we;w.layers.enable(2),w.viewport=new Yt;let D=[T,w],y=new ma;y.layers.enable(1),y.layers.enable(2);let S=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let Y=E[V];return Y===void 0&&(Y=new Yi,E[V]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(V){let Y=E[V];return Y===void 0&&(Y=new Yi,E[V]=Y),Y.getGripSpace()},this.getHand=function(V){let Y=E[V];return Y===void 0&&(Y=new Yi,E[V]=Y),Y.getHandSpace()};function H(V){let Y=x.indexOf(V.inputSource);if(Y===-1)return;let it=E[Y];it!==void 0&&(it.update(V.inputSource,V.frame,l||o),it.dispatchEvent({type:V.type,data:V.inputSource}))}function J(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",P);for(let V=0;V<E.length;V++){let Y=x[V];Y!==null&&(x[V]=null,E[V].disconnect(Y))}S=null,U=null,t.setRenderTarget(p),m=null,f=null,u=null,s=null,d=null,at.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",J),s.addEventListener("inputsourceschange",P),_.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let Y={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Y),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),d=new pn(m.framebufferWidth,m.framebufferHeight,{format:ue,type:Rn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let Y=null,it=null,lt=null;_.depth&&(lt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Y=_.stencil?Mi:Gn,it=_.stencil?Hn:En);let mt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(mt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),d=new pn(f.textureWidth,f.textureHeight,{format:ue,type:Rn,depthTexture:new er(f.textureWidth,f.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0});let At=t.properties.get(d);At.__ignoreDepthValues=f.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),at.setContext(s),at.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function P(V){for(let Y=0;Y<V.removed.length;Y++){let it=V.removed[Y],lt=x.indexOf(it);lt>=0&&(x[lt]=null,E[lt].disconnect(it))}for(let Y=0;Y<V.added.length;Y++){let it=V.added[Y],lt=x.indexOf(it);if(lt===-1){for(let At=0;At<E.length;At++)if(At>=x.length){x.push(it),lt=At;break}else if(x[At]===null){x[At]=it,lt=At;break}if(lt===-1)break}let mt=E[lt];mt&&mt.connect(it)}}let N=new L,G=new L;function q(V,Y,it){N.setFromMatrixPosition(Y.matrixWorld),G.setFromMatrixPosition(it.matrixWorld);let lt=N.distanceTo(G),mt=Y.projectionMatrix.elements,At=it.projectionMatrix.elements,Ct=mt[14]/(mt[10]-1),Mt=mt[14]/(mt[10]+1),Ht=(mt[9]+1)/mt[5],F=(mt[9]-1)/mt[5],ye=(mt[8]-1)/mt[0],_t=(At[8]+1)/At[0],wt=Ct*ye,dt=Ct*_t,jt=lt/(-ye+_t),Ut=jt*-ye;Y.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(Ut),V.translateZ(jt),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert();let b=Ct+jt,v=Mt+jt,B=wt-Ut,j=dt+(lt-Ut),K=Ht*Mt/v*b,tt=F*Mt/v*b;V.projectionMatrix.makePerspective(B,j,K,tt,b,v),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}function X(V,Y){Y===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(Y.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;y.near=w.near=T.near=V.near,y.far=w.far=T.far=V.far,(S!==y.near||U!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),S=y.near,U=y.far);let Y=V.parent,it=y.cameras;X(y,Y);for(let lt=0;lt<it.length;lt++)X(it[lt],Y);it.length===2?q(y,T,w):y.projectionMatrix.copy(T.projectionMatrix),W(V,y,Y)};function W(V,Y,it){it===null?V.matrix.copy(Y.matrixWorld):(V.matrix.copy(it.matrixWorld),V.matrix.invert(),V.matrix.multiply(Y.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(Y.projectionMatrix),V.projectionMatrixInverse.copy(Y.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Si*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(V){c=V,f!==null&&(f.fixedFoveation=V),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=V)};let Z=null;function Q(V,Y){if(h=Y.getViewerPose(l||o),g=Y,h!==null){let it=h.views;m!==null&&(t.setRenderTargetFramebuffer(d,m.framebuffer),t.setRenderTarget(d));let lt=!1;it.length!==y.cameras.length&&(y.cameras.length=0,lt=!0);for(let mt=0;mt<it.length;mt++){let At=it[mt],Ct=null;if(m!==null)Ct=m.getViewport(At);else{let Ht=u.getViewSubImage(f,At);Ct=Ht.viewport,mt===0&&(t.setRenderTargetTextures(d,Ht.colorTexture,f.ignoreDepthValues?void 0:Ht.depthStencilTexture),t.setRenderTarget(d))}let Mt=D[mt];Mt===void 0&&(Mt=new we,Mt.layers.enable(mt),Mt.viewport=new Yt,D[mt]=Mt),Mt.matrix.fromArray(At.transform.matrix),Mt.matrix.decompose(Mt.position,Mt.quaternion,Mt.scale),Mt.projectionMatrix.fromArray(At.projectionMatrix),Mt.projectionMatrixInverse.copy(Mt.projectionMatrix).invert(),Mt.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),mt===0&&(y.matrix.copy(Mt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),lt===!0&&y.cameras.push(Mt)}}for(let it=0;it<E.length;it++){let lt=x[it],mt=E[it];lt!==null&&mt!==void 0&&mt.update(lt,Y,l||o)}Z&&Z(V,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),g=null}let at=new Dl;at.setAnimationLoop(Q),this.setAnimationLoop=function(V){Z=V},this.dispose=function(){}}};function sp(i,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,Ul(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,E,x,A){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),u(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d)):d.isMeshStandardMaterial?(r(p,d),f(p,d),d.isMeshPhysicalMaterial&&m(p,d,A)):d.isMeshMatcapMaterial?(r(p,d),g(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),_(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?c(p,d,E,x):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Ae&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Ae&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let E=t.get(d).envMap;if(E&&(p.envMap.value=E,p.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap){p.lightMap.value=d.lightMap;let x=i._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=d.lightMapIntensity*x,e(d.lightMap,p.lightMapTransform)}d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,E,x){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*E,p.scale.value=x*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function u(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),t.get(d).envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,E){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ae&&p.clearcoatNormalScale.value.negate())),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=E.texture,p.transmissionSamplerSize.value.set(E.width,E.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function _(p,d){let E=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(E.matrixWorld),p.nearDistance.value=E.shadow.camera.near,p.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function rp(i,t,e,n){let s={},r={},o=[],a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(E,x){let A=x.program;n.uniformBlockBinding(E,A)}function l(E,x){let A=s[E.id];A===void 0&&(g(E),A=h(E),s[E.id]=A,E.addEventListener("dispose",p));let C=x.program;n.updateUBOMapping(E,C);let T=t.render.frame;r[E.id]!==T&&(f(E),r[E.id]=T)}function h(E){let x=u();E.__bindingPointIndex=x;let A=i.createBuffer(),C=E.__size,T=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,C,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,A),A}function u(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){let x=s[E.id],A=E.uniforms,C=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let T=0,w=A.length;T<w;T++){let D=Array.isArray(A[T])?A[T]:[A[T]];for(let y=0,S=D.length;y<S;y++){let U=D[y];if(m(U,T,y,C)===!0){let H=U.__offset,J=Array.isArray(U.value)?U.value:[U.value],P=0;for(let N=0;N<J.length;N++){let G=J[N],q=_(G);typeof G=="number"||typeof G=="boolean"?(U.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,H+P,U.__data)):G.isMatrix3?(U.__data[0]=G.elements[0],U.__data[1]=G.elements[1],U.__data[2]=G.elements[2],U.__data[3]=0,U.__data[4]=G.elements[3],U.__data[5]=G.elements[4],U.__data[6]=G.elements[5],U.__data[7]=0,U.__data[8]=G.elements[6],U.__data[9]=G.elements[7],U.__data[10]=G.elements[8],U.__data[11]=0):(G.toArray(U.__data,P),P+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(E,x,A,C){let T=E.value,w=x+"_"+A;if(C[w]===void 0)return typeof T=="number"||typeof T=="boolean"?C[w]=T:C[w]=T.clone(),!0;{let D=C[w];if(typeof T=="number"||typeof T=="boolean"){if(D!==T)return C[w]=T,!0}else if(D.equals(T)===!1)return D.copy(T),!0}return!1}function g(E){let x=E.uniforms,A=0,C=16;for(let w=0,D=x.length;w<D;w++){let y=Array.isArray(x[w])?x[w]:[x[w]];for(let S=0,U=y.length;S<U;S++){let H=y[S],J=Array.isArray(H.value)?H.value:[H.value];for(let P=0,N=J.length;P<N;P++){let G=J[P],q=_(G),X=A%C;X!==0&&C-X<q.boundary&&(A+=C-X),H.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=A,A+=q.storage}}}let T=A%C;return T>0&&(A+=C-T),E.__size=A,E.__cache={},this}function _(E){let x={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(x.boundary=4,x.storage=4):E.isVector2?(x.boundary=8,x.storage=8):E.isVector3||E.isColor?(x.boundary=16,x.storage=12):E.isVector4?(x.boundary=16,x.storage=16):E.isMatrix3?(x.boundary=48,x.storage=48):E.isMatrix4?(x.boundary=64,x.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),x}function p(E){let x=E.target;x.removeEventListener("dispose",p);let A=o.indexOf(x.__bindingPointIndex);o.splice(A,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function d(){for(let E in s)i.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var _a=class{constructor(t={}){let{canvas:e=f1(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;let m=new Uint32Array(4),g=new Int32Array(4),_=null,p=null,d=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=pe,this._useLegacyLights=!1,this.toneMapping=An,this.toneMappingExposure=1;let x=this,A=!1,C=0,T=0,w=null,D=-1,y=null,S=new Yt,U=new Yt,H=null,J=new Ft(0),P=0,N=e.width,G=e.height,q=1,X=null,W=null,Z=new Yt(0,0,N,G),Q=new Yt(0,0,N,G),at=!1,V=new ji,Y=!1,it=!1,lt=null,mt=new It,At=new Vt,Ct=new L,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ht(){return w===null?q:1}let F=n;function ye(M,I){for(let z=0;z<M.length;z++){let k=M[z],O=e.getContext(k,I);if(O!==null)return O}return null}try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Fa}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",R,!1),e.addEventListener("webglcontextcreationerror",st,!1),F===null){let I=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&I.shift(),F=ye(I,M),F===null)throw ye(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&F instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),F.getShaderPrecisionFormat===void 0&&(F.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let _t,wt,dt,jt,Ut,b,v,B,j,K,tt,ft,ot,ht,yt,Dt,$,Wt,kt,Et,gt,ut,Pt,Gt;function ee(){_t=new bd(F),wt=new _d(F,_t,t),_t.init(wt),ut=new np(F,_t,wt),dt=new tp(F,_t,wt),jt=new Td(F),Ut=new Hf,b=new ep(F,_t,dt,Ut,wt,ut,jt),v=new vd(x),B=new Sd(x),j=new D1(F,wt),Pt=new md(F,_t,j,wt),K=new Ed(F,j,jt,Pt),tt=new Pd(F,K,j,jt),kt=new Cd(F,wt,b),Dt=new xd(Ut),ft=new Vf(x,v,B,_t,wt,Pt,Dt),ot=new sp(x,Ut),ht=new Wf,yt=new $f(_t,wt),Wt=new pd(x,v,B,dt,tt,f,c),$=new jf(x,tt,wt),Gt=new rp(F,jt,wt,dt),Et=new gd(F,_t,jt,wt),gt=new wd(F,_t,jt,wt),jt.programs=ft.programs,x.capabilities=wt,x.extensions=_t,x.properties=Ut,x.renderLists=ht,x.shadowMap=$,x.state=dt,x.info=jt}ee();let Ot=new ga(x,F);this.xr=Ot,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let M=_t.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=_t.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(M){M!==void 0&&(q=M,this.setSize(N,G,!1))},this.getSize=function(M){return M.set(N,G)},this.setSize=function(M,I,z=!0){if(Ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=M,G=I,e.width=Math.floor(M*q),e.height=Math.floor(I*q),z===!0&&(e.style.width=M+"px",e.style.height=I+"px"),this.setViewport(0,0,M,I)},this.getDrawingBufferSize=function(M){return M.set(N*q,G*q).floor()},this.setDrawingBufferSize=function(M,I,z){N=M,G=I,q=z,e.width=Math.floor(M*z),e.height=Math.floor(I*z),this.setViewport(0,0,M,I)},this.getCurrentViewport=function(M){return M.copy(S)},this.getViewport=function(M){return M.copy(Z)},this.setViewport=function(M,I,z,k){M.isVector4?Z.set(M.x,M.y,M.z,M.w):Z.set(M,I,z,k),dt.viewport(S.copy(Z).multiplyScalar(q).floor())},this.getScissor=function(M){return M.copy(Q)},this.setScissor=function(M,I,z,k){M.isVector4?Q.set(M.x,M.y,M.z,M.w):Q.set(M,I,z,k),dt.scissor(U.copy(Q).multiplyScalar(q).floor())},this.getScissorTest=function(){return at},this.setScissorTest=function(M){dt.setScissorTest(at=M)},this.setOpaqueSort=function(M){X=M},this.setTransparentSort=function(M){W=M},this.getClearColor=function(M){return M.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor.apply(Wt,arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha.apply(Wt,arguments)},this.clear=function(M=!0,I=!0,z=!0){let k=0;if(M){let O=!1;if(w!==null){let ct=w.texture.format;O=ct===Tl||ct===wl||ct===El}if(O){let ct=w.texture.type,pt=ct===Rn||ct===En||ct===za||ct===Hn||ct===Sl||ct===bl,vt=Wt.getClearColor(),bt=Wt.getClearAlpha(),Nt=vt.r,Tt=vt.g,Rt=vt.b;pt?(m[0]=Nt,m[1]=Tt,m[2]=Rt,m[3]=bt,F.clearBufferuiv(F.COLOR,0,m)):(g[0]=Nt,g[1]=Tt,g[2]=Rt,g[3]=bt,F.clearBufferiv(F.COLOR,0,g))}else k|=F.COLOR_BUFFER_BIT}I&&(k|=F.DEPTH_BUFFER_BIT),z&&(k|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",R,!1),e.removeEventListener("webglcontextcreationerror",st,!1),ht.dispose(),yt.dispose(),Ut.dispose(),v.dispose(),B.dispose(),tt.dispose(),Pt.dispose(),Gt.dispose(),ft.dispose(),Ot.dispose(),Ot.removeEventListener("sessionstart",Me),Ot.removeEventListener("sessionend",$t),lt&&(lt.dispose(),lt=null),Se.stop()};function et(M){M.preventDefault(),A=!0}function R(){A=!1;let M=jt.autoReset,I=$.enabled,z=$.autoUpdate,k=$.needsUpdate,O=$.type;ee(),jt.autoReset=M,$.enabled=I,$.autoUpdate=z,$.needsUpdate=k,$.type=O}function st(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function rt(M){let I=M.target;I.removeEventListener("dispose",rt),St(I)}function St(M){xt(M),Ut.remove(M)}function xt(M){let I=Ut.get(M).programs;I!==void 0&&(I.forEach(function(z){ft.releaseProgram(z)}),M.isShaderMaterial&&ft.releaseShaderCache(M))}this.renderBufferDirect=function(M,I,z,k,O,ct){I===null&&(I=Mt);let pt=O.isMesh&&O.matrixWorld.determinant()<0,vt=$l(M,I,z,k,O);dt.setMaterial(k,pt);let bt=z.index,Nt=1;if(k.wireframe===!0){if(bt=K.getWireframeAttribute(z),bt===void 0)return;Nt=2}let Tt=z.drawRange,Rt=z.attributes.position,ie=Tt.start*Nt,Ce=(Tt.start+Tt.count)*Nt;ct!==null&&(ie=Math.max(ie,ct.start*Nt),Ce=Math.min(Ce,(ct.start+ct.count)*Nt)),bt!==null?(ie=Math.max(ie,0),Ce=Math.min(Ce,bt.count)):Rt!=null&&(ie=Math.max(ie,0),Ce=Math.min(Ce,Rt.count));let le=Ce-ie;if(le<0||le===1/0)return;Pt.setup(O,k,vt,z,bt);let je,te=Et;if(bt!==null&&(je=j.get(bt),te=gt,te.setIndex(je)),O.isMesh)k.wireframe===!0?(dt.setLineWidth(k.wireframeLinewidth*Ht()),te.setMode(F.LINES)):te.setMode(F.TRIANGLES);else if(O.isLine){let Bt=k.linewidth;Bt===void 0&&(Bt=1),dt.setLineWidth(Bt*Ht()),O.isLineSegments?te.setMode(F.LINES):O.isLineLoop?te.setMode(F.LINE_LOOP):te.setMode(F.LINE_STRIP)}else O.isPoints?te.setMode(F.POINTS):O.isSprite&&te.setMode(F.TRIANGLES);if(O.isBatchedMesh)te.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else if(O.isInstancedMesh)te.renderInstances(ie,le,O.count);else if(z.isInstancedBufferGeometry){let Bt=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,ur=Math.min(z.instanceCount,Bt);te.renderInstances(ie,le,ur)}else te.render(ie,le)};function Zt(M,I,z){M.transparent===!0&&M.side===ln&&M.forceSinglePass===!1?(M.side=Ae,M.needsUpdate=!0,os(M,I,z),M.side=Cn,M.needsUpdate=!0,os(M,I,z),M.side=ln):os(M,I,z)}this.compile=function(M,I,z=null){z===null&&(z=M),p=yt.get(z),p.init(),E.push(p),z.traverseVisible(function(O){O.isLight&&O.layers.test(I.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),M!==z&&M.traverseVisible(function(O){O.isLight&&O.layers.test(I.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights(x._useLegacyLights);let k=new Set;return M.traverse(function(O){let ct=O.material;if(ct)if(Array.isArray(ct))for(let pt=0;pt<ct.length;pt++){let vt=ct[pt];Zt(vt,z,O),k.add(vt)}else Zt(ct,z,O),k.add(ct)}),E.pop(),p=null,k},this.compileAsync=function(M,I,z=null){let k=this.compile(M,I,z);return new Promise(O=>{function ct(){if(k.forEach(function(pt){Ut.get(pt).currentProgram.isReady()&&k.delete(pt)}),k.size===0){O(M);return}setTimeout(ct,10)}_t.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let Jt=null;function ce(M){Jt&&Jt(M)}function Me(){Se.stop()}function $t(){Se.start()}let Se=new Dl;Se.setAnimationLoop(ce),typeof self<"u"&&Se.setContext(self),this.setAnimationLoop=function(M){Jt=M,Ot.setAnimationLoop(M),M===null?Se.stop():Se.start()},Ot.addEventListener("sessionstart",Me),Ot.addEventListener("sessionend",$t),this.render=function(M,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Ot.enabled===!0&&Ot.isPresenting===!0&&(Ot.cameraAutoUpdate===!0&&Ot.updateCamera(I),I=Ot.getCamera()),M.isScene===!0&&M.onBeforeRender(x,M,I,w),p=yt.get(M,E.length),p.init(),E.push(p),mt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),V.setFromProjectionMatrix(mt),it=this.localClippingEnabled,Y=Dt.init(this.clippingPlanes,it),_=ht.get(M,d.length),_.init(),d.push(_),$e(M,I,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(X,W),this.info.render.frame++,Y===!0&&Dt.beginShadows();let z=p.state.shadowsArray;if($.render(z,M,I),Y===!0&&Dt.endShadows(),this.info.autoReset===!0&&this.info.reset(),Wt.render(_,M),p.setupLights(x._useLegacyLights),I.isArrayCamera){let k=I.cameras;for(let O=0,ct=k.length;O<ct;O++){let pt=k[O];to(_,M,pt,pt.viewport)}}else to(_,M,I);w!==null&&(b.updateMultisampleRenderTarget(w),b.updateRenderTargetMipmap(w)),M.isScene===!0&&M.onAfterRender(x,M,I),Pt.resetDefaultState(),D=-1,y=null,E.pop(),E.length>0?p=E[E.length-1]:p=null,d.pop(),d.length>0?_=d[d.length-1]:_=null};function $e(M,I,z,k){if(M.visible===!1)return;if(M.layers.test(I.layers)){if(M.isGroup)z=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(I);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||V.intersectsSprite(M)){k&&Ct.setFromMatrixPosition(M.matrixWorld).applyMatrix4(mt);let pt=tt.update(M),vt=M.material;vt.visible&&_.push(M,pt,vt,z,Ct.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||V.intersectsObject(M))){let pt=tt.update(M),vt=M.material;if(k&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ct.copy(M.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Ct.copy(pt.boundingSphere.center)),Ct.applyMatrix4(M.matrixWorld).applyMatrix4(mt)),Array.isArray(vt)){let bt=pt.groups;for(let Nt=0,Tt=bt.length;Nt<Tt;Nt++){let Rt=bt[Nt],ie=vt[Rt.materialIndex];ie&&ie.visible&&_.push(M,pt,ie,z,Ct.z,Rt)}}else vt.visible&&_.push(M,pt,vt,z,Ct.z,null)}}let ct=M.children;for(let pt=0,vt=ct.length;pt<vt;pt++)$e(ct[pt],I,z,k)}function to(M,I,z,k){let O=M.opaque,ct=M.transmissive,pt=M.transparent;p.setupLightsView(z),Y===!0&&Dt.setGlobalState(x.clippingPlanes,z),ct.length>0&&Jl(O,ct,I,z),k&&dt.viewport(S.copy(k)),O.length>0&&as(O,I,z),ct.length>0&&as(ct,I,z),pt.length>0&&as(pt,I,z),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function Jl(M,I,z,k){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;let ct=wt.isWebGL2;lt===null&&(lt=new pn(1,1,{generateMipmaps:!0,type:_t.has("EXT_color_buffer_half_float")?Xn:Rn,minFilter:Ji,samples:ct?4:0})),x.getDrawingBufferSize(At),ct?lt.setSize(At.x,At.y):lt.setSize(Ws(At.x),Ws(At.y));let pt=x.getRenderTarget();x.setRenderTarget(lt),x.getClearColor(J),P=x.getClearAlpha(),P<1&&x.setClearColor(16777215,.5),x.clear();let vt=x.toneMapping;x.toneMapping=An,as(M,z,k),b.updateMultisampleRenderTarget(lt),b.updateRenderTargetMipmap(lt);let bt=!1;for(let Nt=0,Tt=I.length;Nt<Tt;Nt++){let Rt=I[Nt],ie=Rt.object,Ce=Rt.geometry,le=Rt.material,je=Rt.group;if(le.side===ln&&ie.layers.test(k.layers)){let te=le.side;le.side=Ae,le.needsUpdate=!0,eo(ie,z,k,Ce,le,je),le.side=te,le.needsUpdate=!0,bt=!0}}bt===!0&&(b.updateMultisampleRenderTarget(lt),b.updateRenderTargetMipmap(lt)),x.setRenderTarget(pt),x.setClearColor(J,P),x.toneMapping=vt}function as(M,I,z){let k=I.isScene===!0?I.overrideMaterial:null;for(let O=0,ct=M.length;O<ct;O++){let pt=M[O],vt=pt.object,bt=pt.geometry,Nt=k===null?pt.material:k,Tt=pt.group;vt.layers.test(z.layers)&&eo(vt,I,z,bt,Nt,Tt)}}function eo(M,I,z,k,O,ct){M.onBeforeRender(x,I,z,k,O,ct),M.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),O.onBeforeRender(x,I,z,k,M,ct),O.transparent===!0&&O.side===ln&&O.forceSinglePass===!1?(O.side=Ae,O.needsUpdate=!0,x.renderBufferDirect(z,I,k,O,M,ct),O.side=Cn,O.needsUpdate=!0,x.renderBufferDirect(z,I,k,O,M,ct),O.side=ln):x.renderBufferDirect(z,I,k,O,M,ct),M.onAfterRender(x,I,z,k,O,ct)}function os(M,I,z){I.isScene!==!0&&(I=Mt);let k=Ut.get(M),O=p.state.lights,ct=p.state.shadowsArray,pt=O.state.version,vt=ft.getParameters(M,O.state,ct,I,z),bt=ft.getProgramCacheKey(vt),Nt=k.programs;k.environment=M.isMeshStandardMaterial?I.environment:null,k.fog=I.fog,k.envMap=(M.isMeshStandardMaterial?B:v).get(M.envMap||k.environment),Nt===void 0&&(M.addEventListener("dispose",rt),Nt=new Map,k.programs=Nt);let Tt=Nt.get(bt);if(Tt!==void 0){if(k.currentProgram===Tt&&k.lightsStateVersion===pt)return io(M,vt),Tt}else vt.uniforms=ft.getUniforms(M),M.onBuild(z,vt,x),M.onBeforeCompile(vt,x),Tt=ft.acquireProgram(vt,bt),Nt.set(bt,Tt),k.uniforms=vt.uniforms;let Rt=k.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Rt.clippingPlanes=Dt.uniform),io(M,vt),k.needsLights=Ql(M),k.lightsStateVersion=pt,k.needsLights&&(Rt.ambientLightColor.value=O.state.ambient,Rt.lightProbe.value=O.state.probe,Rt.directionalLights.value=O.state.directional,Rt.directionalLightShadows.value=O.state.directionalShadow,Rt.spotLights.value=O.state.spot,Rt.spotLightShadows.value=O.state.spotShadow,Rt.rectAreaLights.value=O.state.rectArea,Rt.ltc_1.value=O.state.rectAreaLTC1,Rt.ltc_2.value=O.state.rectAreaLTC2,Rt.pointLights.value=O.state.point,Rt.pointLightShadows.value=O.state.pointShadow,Rt.hemisphereLights.value=O.state.hemi,Rt.directionalShadowMap.value=O.state.directionalShadowMap,Rt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Rt.spotShadowMap.value=O.state.spotShadowMap,Rt.spotLightMatrix.value=O.state.spotLightMatrix,Rt.spotLightMap.value=O.state.spotLightMap,Rt.pointShadowMap.value=O.state.pointShadowMap,Rt.pointShadowMatrix.value=O.state.pointShadowMatrix),k.currentProgram=Tt,k.uniformsList=null,Tt}function no(M){if(M.uniformsList===null){let I=M.currentProgram.getUniforms();M.uniformsList=xi.seqWithValue(I.seq,M.uniforms)}return M.uniformsList}function io(M,I){let z=Ut.get(M);z.outputColorSpace=I.outputColorSpace,z.batching=I.batching,z.instancing=I.instancing,z.instancingColor=I.instancingColor,z.skinning=I.skinning,z.morphTargets=I.morphTargets,z.morphNormals=I.morphNormals,z.morphColors=I.morphColors,z.morphTargetsCount=I.morphTargetsCount,z.numClippingPlanes=I.numClippingPlanes,z.numIntersection=I.numClipIntersection,z.vertexAlphas=I.vertexAlphas,z.vertexTangents=I.vertexTangents,z.toneMapping=I.toneMapping}function $l(M,I,z,k,O){I.isScene!==!0&&(I=Mt),b.resetTextureUnits();let ct=I.fog,pt=k.isMeshStandardMaterial?I.environment:null,vt=w===null?x.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:fn,bt=(k.isMeshStandardMaterial?B:v).get(k.envMap||pt),Nt=k.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Tt=!!z.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Rt=!!z.morphAttributes.position,ie=!!z.morphAttributes.normal,Ce=!!z.morphAttributes.color,le=An;k.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(le=x.toneMapping);let je=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,te=je!==void 0?je.length:0,Bt=Ut.get(k),ur=p.state.lights;if(Y===!0&&(it===!0||M!==y)){let Fe=M===y&&k.id===D;Dt.setState(k,M,Fe)}let ne=!1;k.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==ur.state.version||Bt.outputColorSpace!==vt||O.isBatchedMesh&&Bt.batching===!1||!O.isBatchedMesh&&Bt.batching===!0||O.isInstancedMesh&&Bt.instancing===!1||!O.isInstancedMesh&&Bt.instancing===!0||O.isSkinnedMesh&&Bt.skinning===!1||!O.isSkinnedMesh&&Bt.skinning===!0||O.isInstancedMesh&&Bt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Bt.instancingColor===!1&&O.instanceColor!==null||Bt.envMap!==bt||k.fog===!0&&Bt.fog!==ct||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==Dt.numPlanes||Bt.numIntersection!==Dt.numIntersection)||Bt.vertexAlphas!==Nt||Bt.vertexTangents!==Tt||Bt.morphTargets!==Rt||Bt.morphNormals!==ie||Bt.morphColors!==Ce||Bt.toneMapping!==le||wt.isWebGL2===!0&&Bt.morphTargetsCount!==te)&&(ne=!0):(ne=!0,Bt.__version=k.version);let Dn=Bt.currentProgram;ne===!0&&(Dn=os(k,I,O));let so=!1,Ni=!1,dr=!1,_e=Dn.getUniforms(),Nn=Bt.uniforms;if(dt.useProgram(Dn.program)&&(so=!0,Ni=!0,dr=!0),k.id!==D&&(D=k.id,Ni=!0),so||y!==M){_e.setValue(F,"projectionMatrix",M.projectionMatrix),_e.setValue(F,"viewMatrix",M.matrixWorldInverse);let Fe=_e.map.cameraPosition;Fe!==void 0&&Fe.setValue(F,Ct.setFromMatrixPosition(M.matrixWorld)),wt.logarithmicDepthBuffer&&_e.setValue(F,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&_e.setValue(F,"isOrthographic",M.isOrthographicCamera===!0),y!==M&&(y=M,Ni=!0,dr=!0)}if(O.isSkinnedMesh){_e.setOptional(F,O,"bindMatrix"),_e.setOptional(F,O,"bindMatrixInverse");let Fe=O.skeleton;Fe&&(wt.floatVertexTextures?(Fe.boneTexture===null&&Fe.computeBoneTexture(),_e.setValue(F,"boneTexture",Fe.boneTexture,b)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}O.isBatchedMesh&&(_e.setOptional(F,O,"batchingTexture"),_e.setValue(F,"batchingTexture",O._matricesTexture,b));let fr=z.morphAttributes;if((fr.position!==void 0||fr.normal!==void 0||fr.color!==void 0&&wt.isWebGL2===!0)&&kt.update(O,z,Dn),(Ni||Bt.receiveShadow!==O.receiveShadow)&&(Bt.receiveShadow=O.receiveShadow,_e.setValue(F,"receiveShadow",O.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(Nn.envMap.value=bt,Nn.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),Ni&&(_e.setValue(F,"toneMappingExposure",x.toneMappingExposure),Bt.needsLights&&Kl(Nn,dr),ct&&k.fog===!0&&ot.refreshFogUniforms(Nn,ct),ot.refreshMaterialUniforms(Nn,k,q,G,lt),xi.upload(F,no(Bt),Nn,b)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(xi.upload(F,no(Bt),Nn,b),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&_e.setValue(F,"center",O.center),_e.setValue(F,"modelViewMatrix",O.modelViewMatrix),_e.setValue(F,"normalMatrix",O.normalMatrix),_e.setValue(F,"modelMatrix",O.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){let Fe=k.uniformsGroups;for(let pr=0,jl=Fe.length;pr<jl;pr++)if(wt.isWebGL2){let ro=Fe[pr];Gt.update(ro,Dn),Gt.bind(ro,Dn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Dn}function Kl(M,I){M.ambientLightColor.needsUpdate=I,M.lightProbe.needsUpdate=I,M.directionalLights.needsUpdate=I,M.directionalLightShadows.needsUpdate=I,M.pointLights.needsUpdate=I,M.pointLightShadows.needsUpdate=I,M.spotLights.needsUpdate=I,M.spotLightShadows.needsUpdate=I,M.rectAreaLights.needsUpdate=I,M.hemisphereLights.needsUpdate=I}function Ql(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(M,I,z){Ut.get(M.texture).__webglTexture=I,Ut.get(M.depthTexture).__webglTexture=z;let k=Ut.get(M);k.__hasExternalTextures=!0,k.__hasExternalTextures&&(k.__autoAllocateDepthBuffer=z===void 0,k.__autoAllocateDepthBuffer||_t.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),k.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(M,I){let z=Ut.get(M);z.__webglFramebuffer=I,z.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(M,I=0,z=0){w=M,C=I,T=z;let k=!0,O=null,ct=!1,pt=!1;if(M){let bt=Ut.get(M);bt.__useDefaultFramebuffer!==void 0?(dt.bindFramebuffer(F.FRAMEBUFFER,null),k=!1):bt.__webglFramebuffer===void 0?b.setupRenderTarget(M):bt.__hasExternalTextures&&b.rebindTextures(M,Ut.get(M.texture).__webglTexture,Ut.get(M.depthTexture).__webglTexture);let Nt=M.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(pt=!0);let Tt=Ut.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Tt[I])?O=Tt[I][z]:O=Tt[I],ct=!0):wt.isWebGL2&&M.samples>0&&b.useMultisampledRTT(M)===!1?O=Ut.get(M).__webglMultisampledFramebuffer:Array.isArray(Tt)?O=Tt[z]:O=Tt,S.copy(M.viewport),U.copy(M.scissor),H=M.scissorTest}else S.copy(Z).multiplyScalar(q).floor(),U.copy(Q).multiplyScalar(q).floor(),H=at;if(dt.bindFramebuffer(F.FRAMEBUFFER,O)&&wt.drawBuffers&&k&&dt.drawBuffers(M,O),dt.viewport(S),dt.scissor(U),dt.setScissorTest(H),ct){let bt=Ut.get(M.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+I,bt.__webglTexture,z)}else if(pt){let bt=Ut.get(M.texture),Nt=I||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,bt.__webglTexture,z||0,Nt)}D=-1},this.readRenderTargetPixels=function(M,I,z,k,O,ct,pt){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=Ut.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&pt!==void 0&&(vt=vt[pt]),vt){dt.bindFramebuffer(F.FRAMEBUFFER,vt);try{let bt=M.texture,Nt=bt.format,Tt=bt.type;if(Nt!==ue&&ut.convert(Nt)!==F.getParameter(F.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Rt=Tt===Xn&&(_t.has("EXT_color_buffer_half_float")||wt.isWebGL2&&_t.has("EXT_color_buffer_float"));if(Tt!==Rn&&ut.convert(Tt)!==F.getParameter(F.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Tt===Te&&(wt.isWebGL2||_t.has("OES_texture_float")||_t.has("WEBGL_color_buffer_float")))&&!Rt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=M.width-k&&z>=0&&z<=M.height-O&&F.readPixels(I,z,k,O,ut.convert(Nt),ut.convert(Tt),ct)}finally{let bt=w!==null?Ut.get(w).__webglFramebuffer:null;dt.bindFramebuffer(F.FRAMEBUFFER,bt)}}},this.copyFramebufferToTexture=function(M,I,z=0){let k=Math.pow(2,-z),O=Math.floor(I.image.width*k),ct=Math.floor(I.image.height*k);b.setTexture2D(I,0),F.copyTexSubImage2D(F.TEXTURE_2D,z,0,0,M.x,M.y,O,ct),dt.unbindTexture()},this.copyTextureToTexture=function(M,I,z,k=0){let O=I.image.width,ct=I.image.height,pt=ut.convert(z.format),vt=ut.convert(z.type);b.setTexture2D(z,0),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,z.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,z.unpackAlignment),I.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,k,M.x,M.y,O,ct,pt,vt,I.image.data):I.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,k,M.x,M.y,I.mipmaps[0].width,I.mipmaps[0].height,pt,I.mipmaps[0].data):F.texSubImage2D(F.TEXTURE_2D,k,M.x,M.y,pt,vt,I.image),k===0&&z.generateMipmaps&&F.generateMipmap(F.TEXTURE_2D),dt.unbindTexture()},this.copyTextureToTexture3D=function(M,I,z,k,O=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ct=M.max.x-M.min.x+1,pt=M.max.y-M.min.y+1,vt=M.max.z-M.min.z+1,bt=ut.convert(k.format),Nt=ut.convert(k.type),Tt;if(k.isData3DTexture)b.setTexture3D(k,0),Tt=F.TEXTURE_3D;else if(k.isDataArrayTexture||k.isCompressedArrayTexture)b.setTexture2DArray(k,0),Tt=F.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,k.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,k.unpackAlignment);let Rt=F.getParameter(F.UNPACK_ROW_LENGTH),ie=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Ce=F.getParameter(F.UNPACK_SKIP_PIXELS),le=F.getParameter(F.UNPACK_SKIP_ROWS),je=F.getParameter(F.UNPACK_SKIP_IMAGES),te=z.isCompressedTexture?z.mipmaps[O]:z.image;F.pixelStorei(F.UNPACK_ROW_LENGTH,te.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,te.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,M.min.x),F.pixelStorei(F.UNPACK_SKIP_ROWS,M.min.y),F.pixelStorei(F.UNPACK_SKIP_IMAGES,M.min.z),z.isDataTexture||z.isData3DTexture?F.texSubImage3D(Tt,O,I.x,I.y,I.z,ct,pt,vt,bt,Nt,te.data):z.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),F.compressedTexSubImage3D(Tt,O,I.x,I.y,I.z,ct,pt,vt,bt,te.data)):F.texSubImage3D(Tt,O,I.x,I.y,I.z,ct,pt,vt,bt,Nt,te),F.pixelStorei(F.UNPACK_ROW_LENGTH,Rt),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ie),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ce),F.pixelStorei(F.UNPACK_SKIP_ROWS,le),F.pixelStorei(F.UNPACK_SKIP_IMAGES,je),O===0&&k.generateMipmaps&&F.generateMipmap(Tt),dt.unbindTexture()},this.initTexture=function(M){M.isCubeTexture?b.setTextureCube(M,0):M.isData3DTexture?b.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?b.setTexture2DArray(M,0):b.setTexture2D(M,0),dt.unbindTexture()},this.resetState=function(){C=0,T=0,w=null,dt.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===ka?"display-p3":"srgb",e.unpackColorSpace=qt.workingColorSpace===ar?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===pe?Wn:Rl}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Wn?pe:fn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},xa=class extends _a{};xa.prototype.isWebGL1Renderer=!0;var Lc=class extends re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},Ic=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ta,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Ze()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ze()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ze()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},be=new L,Uc=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}setX(t,e){return this.normalized&&(e=Xt(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Xt(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Xt(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Xt(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Qe(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Qe(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Qe(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Qe(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Xt(e,this.array),n=Xt(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Xt(e,this.array),n=Xt(n,this.array),s=Xt(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Xt(e,this.array),n=Xt(n,this.array),s=Xt(s,this.array),r=Xt(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Dc=new L,Nc=new Yt,Fc=new Yt,ap=new L,Oc=new It,Ls=new L,Wr=new De,Bc=new It,Xr=new mn,zc=class extends de{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=mo,this.bindMatrix=new It,this.bindMatrixInverse=new It,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ve),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ls),this.boundingBox.expandByPoint(Ls)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new De),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ls),this.boundingSphere.expandByPoint(Ls)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(s),t.ray.intersectsSphere(Wr)!==!1&&(Bc.copy(s).invert(),Xr.copy(t.ray).applyMatrix4(Bc),!(this.boundingBox!==null&&Xr.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Xr)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Yt,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===mo?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ih?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Nc.fromBufferAttribute(s.attributes.skinIndex,t),Fc.fromBufferAttribute(s.attributes.skinWeight,t),Dc.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Fc.getComponent(r);if(o!==0){let a=Nc.getComponent(r);Oc.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(ap.copy(Dc).applyMatrix4(Oc),o)}}return e.applyMatrix4(this.bindMatrixInverse)}boneTransform(t,e){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(t,e)}},va=class extends re{constructor(){super(),this.isBone=!0,this.type="Bone"}},_n=class extends Ue{constructor(t=null,e=1,n=1,s,r,o,a,c,l=fe,h=fe,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},kc=new It,op=new It,Vc=class i{constructor(t=[],e=[]){this.uuid=Ze(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new It)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new It;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:op;kc.multiplyMatrices(a,e[r]),kc.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new _n(e,t,t,ue,Te);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new va),this.bones.push(o),this.boneInverses.push(new It().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},wi=class extends ge{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},di=new It,Hc=new It,Is=[],Gc=new Ve,cp=new It,Vi=new de,Hi=new De,Wc=class extends de{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new wi(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,cp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ve),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,di),Gc.copy(t.boundingBox).applyMatrix4(di),this.boundingBox.union(Gc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new De),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,di),Hi.copy(t.boundingSphere).applyMatrix4(di),this.boundingSphere.union(Hi)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Vi.geometry=this.geometry,Vi.material=this.material,Vi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hi.copy(this.boundingSphere),Hi.applyMatrix4(n),t.ray.intersectsSphere(Hi)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,di),Hc.multiplyMatrices(n,di),Vi.matrixWorld=Hc,Vi.raycast(t,Is);for(let o=0,a=Is.length;o<a;o++){let c=Is[o];c.instanceId=r,c.object=this,e.push(c)}Is.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new wi(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var ya=class extends gn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Xc=new L,qc=new L,Yc=new It,qr=new mn,Us=new De,nr=class extends re{constructor(t=new He,e=new ya){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Xc.fromBufferAttribute(e,s-1),qc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Xc.distanceTo(qc);t.setAttribute("lineDistance",new Ie(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Us.copy(n.boundingSphere),Us.applyMatrix4(s),Us.radius+=r,t.ray.intersectsSphere(Us)===!1)return;Yc.copy(s).invert(),qr.copy(t.ray).applyMatrix4(Yc);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=new L,h=new L,u=new L,f=new L,m=this.isLineSegments?2:1,g=n.index,p=n.attributes.position;if(g!==null){let d=Math.max(0,o.start),E=Math.min(g.count,o.start+o.count);for(let x=d,A=E-1;x<A;x+=m){let C=g.getX(x),T=g.getX(x+1);if(l.fromBufferAttribute(p,C),h.fromBufferAttribute(p,T),qr.distanceSqToSegment(l,h,f,u)>c)continue;f.applyMatrix4(this.matrixWorld);let D=t.ray.origin.distanceTo(f);D<t.near||D>t.far||e.push({distance:D,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{let d=Math.max(0,o.start),E=Math.min(p.count,o.start+o.count);for(let x=d,A=E-1;x<A;x+=m){if(l.fromBufferAttribute(p,x),h.fromBufferAttribute(p,x+1),qr.distanceSqToSegment(l,h,f,u)>c)continue;f.applyMatrix4(this.matrixWorld);let T=t.ray.origin.distanceTo(f);T<t.near||T>t.far||e.push({distance:T,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},Zc=new L,Jc=new L,$c=class extends nr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Zc.fromBufferAttribute(e,s),Jc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Zc.distanceTo(Jc);t.setAttribute("lineDistance",new Ie(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Kc=class extends nr{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Ma=class extends gn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Qc=new It,Sa=new mn,Ds=new De,Ns=new L,jc=class extends re{constructor(t=new He,e=new Ma){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ds.copy(n.boundingSphere),Ds.applyMatrix4(s),Ds.radius+=r,t.ray.intersectsSphere(Ds)===!1)return;Qc.copy(s).invert(),Sa.copy(t.ray).applyMatrix4(Qc);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let g=f,_=m;g<_;g++){let p=l.getX(g);Ns.fromBufferAttribute(u,p),tl(Ns,p,c,s,t,e,this)}}else{let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let g=f,_=m;g<_;g++)Ns.fromBufferAttribute(u,g),tl(Ns,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function tl(i,t,e,n,s,r,o){let a=Sa.distanceSqToPoint(i);if(a<e){let c=new L;Sa.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,object:o})}}var ba=class extends gn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cl,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},el=class extends ba{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Vt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return me(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Fs(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function lp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function hp(i){function t(s,r){return i[s]-i[r]}let e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function nl(i,t,e){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let c=0;c!==t;++c)s[o++]=i[a+c]}return s}function kl(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push.apply(e,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=i[s++];while(r!==void 0)}var Ti=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ea=class extends Ti{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ho,endingEnd:Ho}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Go:r=t,a=2*e-n;break;case Wo:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Go:o=t,c=2*n-e;break;case Wo:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,m=this._weightNext,g=(n-e)/(s-e),_=g*g,p=_*g,d=-f*p+2*f*_-f*g,E=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*g+1,x=(-1-m)*p+(1.5+m)*_+.5*g,A=m*p-m*_;for(let C=0;C!==a;++C)r[C]=d*o[h+C]+E*o[l+C]+x*o[c+C]+A*o[u+C];return r}},wa=class extends Ti{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Ta=class extends Ti{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ge=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fs(e,this.TimeBufferType),this.values=Fs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Fs(t.times,Array),values:Fs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ta(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new wa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ea(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Bs:e=this.InterpolantFactoryMethodDiscrete;break;case zs:e=this.InterpolantFactoryMethodLinear;break;case Mr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bs;case this.InterpolantFactoryMethodLinear:return zs;case this.InterpolantFactoryMethodSmooth:return Mr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&lp(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Mr,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,m=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[f+g]||_!==e[m+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let m=0;m!==n;++m)e[f+m]=e[u+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ge.prototype.TimeBufferType=Float32Array;Ge.prototype.ValueBufferType=Float32Array;Ge.prototype.DefaultInterpolation=zs;var Ln=class extends Ge{};Ln.prototype.ValueTypeName="bool";Ln.prototype.ValueBufferType=Array;Ln.prototype.DefaultInterpolation=Bs;Ln.prototype.InterpolantFactoryMethodLinear=void 0;Ln.prototype.InterpolantFactoryMethodSmooth=void 0;var ir=class extends Ge{};ir.prototype.ValueTypeName="color";var Ai=class extends Ge{};Ai.prototype.ValueTypeName="number";var Aa=class extends Ti{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)ke.slerpFlat(r,0,o,l-a,o,l,c);return r}},qn=class extends Ge{InterpolantFactoryMethodLinear(t){return new Aa(this.times,this.values,this.getValueSize(),t)}};qn.prototype.ValueTypeName="quaternion";qn.prototype.DefaultInterpolation=zs;qn.prototype.InterpolantFactoryMethodSmooth=void 0;var In=class extends Ge{};In.prototype.ValueTypeName="string";In.prototype.ValueBufferType=Array;In.prototype.DefaultInterpolation=Bs;In.prototype.InterpolantFactoryMethodLinear=void 0;In.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends Ge{};Ri.prototype.ValueTypeName="vector";var il=class{constructor(t,e=-1,n,s=Hh){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=Ze(),this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,s=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(dp(n[o]).scale(s));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){let e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,o=n.length;r!==o;++r)e.push(Ge.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){let r=e.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=hp(c);c=nl(c,1,h),l=nl(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Ai(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){let l=t[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,m,g,_){if(m.length!==0){let p=[],d=[];kl(m,p,d,g),p.length!==0&&_.push(new u(f,p,d))}},s=[],r=t.name||"default",o=t.fps||30,a=t.blendMode,c=t.length||-1,l=t.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let m={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let _=0;_<f[g].morphTargets.length;_++)m[f[g].morphTargets[_]]=-1;for(let _ in m){let p=[],d=[];for(let E=0;E!==f[g].morphTargets.length;++E){let x=f[g];p.push(x.time),d.push(x.morphTarget===_?1:0)}s.push(new Ai(".morphTargetInfluence["+_+"]",p,d))}c=m.length*o}else{let m=".bones["+e[u].name+"]";n(Ri,m+".position",f,"pos",s),n(qn,m+".quaternion",f,"rot",s),n(Ri,m+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,s=t.length;n!==s;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function up(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ai;case"vector":case"vector2":case"vector3":case"vector4":return Ri;case"color":return ir;case"quaternion":return qn;case"bool":case"boolean":return Ln;case"string":return In}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function dp(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=up(i.type);if(i.times===void 0){let e=[],n=[];kl(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}var wn={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ra=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let m=l[u],g=l[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null}}},fp=new Ra,Yn=class{constructor(t){this.manager=t!==void 0?t:fp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Yn.DEFAULT_MATERIAL_NAME="__DEFAULT";var an={},Ca=class extends Error{constructor(t,e){super(t),this.response=e}},sl=class extends Yn{constructor(t){super(t)}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=wn.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(an[t]!==void 0){an[t].push({onLoad:e,onProgress:n,onError:s});return}an[t]=[],an[t].push({onLoad:e,onProgress:n,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=an[t],u=l.body.getReader(),f=l.headers.get("Content-Length")||l.headers.get("X-File-Size"),m=f?parseInt(f):0,g=m!==0,_=0,p=new ReadableStream({start(d){E();function E(){u.read().then(({done:x,value:A})=>{if(x)d.close();else{_+=A.byteLength;let C=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:m});for(let T=0,w=h.length;T<w;T++){let D=h[T];D.onProgress&&D.onProgress(C)}d.enqueue(A),E()}})}}});return new Response(p)}else throw new Ca(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,m=new TextDecoder(f);return l.arrayBuffer().then(g=>m.decode(g))}}}).then(l=>{wn.add(t,l);let h=an[t];delete an[t];for(let u=0,f=h.length;u<f;u++){let m=h[u];m.onLoad&&m.onLoad(l)}}).catch(l=>{let h=an[t];if(h===void 0)throw this.manager.itemError(t),l;delete an[t];for(let u=0,f=h.length;u<f;u++){let m=h[u];m.onError&&m.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}};var Pa=class extends Yn{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=wn.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=$i("img");function c(){h(),wn.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var rl=class extends Yn{constructor(t){super(t)}load(t,e,n,s){let r=new Ue,o=new Pa(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Ci=class extends re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},al=class extends Ci{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Yr=new It,ol=new L,cl=new L,es=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Vt(512,512),this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ji,this._frameExtents=new Vt(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ol.setFromMatrixPosition(t.matrixWorld),e.position.copy(ol),cl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cl),e.updateMatrixWorld(),Yr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Yr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},La=class extends es{constructor(){super(new we(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Si*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},ll=class extends Ci{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(re.DEFAULT_UP),this.updateMatrix(),this.target=new re,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new La}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},hl=new It,Gi=new L,Zr=new L,Ia=class extends es{constructor(){super(new we(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Vt(4,2),this._viewportCount=6,this._viewports=[new Yt(2,1,1,1),new Yt(0,1,1,1),new Yt(3,1,1,1),new Yt(1,1,1,1),new Yt(3,0,1,1),new Yt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Gi.setFromMatrixPosition(t.matrixWorld),n.position.copy(Gi),Zr.copy(n.position),Zr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Zr),n.updateMatrixWorld(),s.makeTranslation(-Gi.x,-Gi.y,-Gi.z),hl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hl)}},ul=class extends Ci{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ia}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ua=class extends es{constructor(){super(new js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},dl=class extends Ci{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(re.DEFAULT_UP),this.updateMatrix(),this.target=new re,this.shadow=new Ua}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var fl=class{static decodeText(t){if(typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,s=t.length;n<s;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},sr=class extends He{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var pl=class extends Yn{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=wn.get(t);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(l=>{e&&e(l),r.manager.itemEnd(t)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(t,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return wn.add(t,l),e&&e(l),r.manager.itemEnd(t),l}).catch(function(l){s&&s(l),wn.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});wn.add(t,c),r.manager.itemStart(t)}};var Ga="\\[\\]\\.:\\/",pp=new RegExp("["+Ga+"]","g"),Wa="[^"+Ga+"]",mp="[^"+Ga.replace("\\.","")+"]",gp=/((?:WC+[\/:])*)/.source.replace("WC",Wa),_p=/(WCOD+)?/.source.replace("WCOD",mp),xp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wa),vp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wa),yp=new RegExp("^"+gp+_p+xp+vp+"$"),Mp=["material","materials","bones","map"],Da=class{constructor(t,e,n){let s=n||Qt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Qt=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(pp,"")}static parseTrackName(t){let e=yp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Mp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qt.Composite=Da;Qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qt.prototype.GetterByBindingType=[Qt.prototype._getValue_direct,Qt.prototype._getValue_array,Qt.prototype._getValue_arrayElement,Qt.prototype._getValue_toArray];Qt.prototype.SetterByBindingTypeAndVersioning=[[Qt.prototype._setValue_direct,Qt.prototype._setValue_direct_setNeedsUpdate,Qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_array,Qt.prototype._setValue_array_setNeedsUpdate,Qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_arrayElement,Qt.prototype._setValue_arrayElement_setNeedsUpdate,Qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_fromArray,Qt.prototype._setValue_fromArray_setNeedsUpdate,Qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hp=new Float32Array(1);var ml=class{constructor(t,e,n=0,s=1/0){this.ray=new mn(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ki,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return Na(t,this,n,e),n.sort(gl),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Na(t[s],this,n,e);return n.sort(gl),n}};function gl(i,t){return i.distance-t.distance}function Na(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){let s=i.children;for(let r=0,o=s.length;r<o;r++)Na(s[r],t,e,!0)}}var _l=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(me(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fa);var ns={vertexCount:18439,weights:[[0,112,0,255],[112,1,1,254],[113,60,0,255],[173,1,5,249],[174,1,1,254],[175,8,0,255],[183,1,6,248],[184,1,8,244],[185,1,11,241],[186,1,12,238],[187,1,21,226],[188,1,8,245],[189,1,1,254],[190,1,3,252],[191,1,4,251],[192,2,1,254],[194,1,6,248],[195,46,0,255],[241,4,1,254],[245,25,0,255],[270,1,5,250],[271,1,4,250],[272,1,3,252],[273,1,1,254],[274,3,0,255],[277,1,4,250],[278,1,2,253],[279,1,14,237],[280,2,1,254],[282,24,0,255],[306,1,1,254],[307,1,3,252],[308,1,7,246],[309,1,2,253],[310,55,0,255],[365,1,3,252],[366,2,4,251],[368,2,0,255],[370,1,2,253],[371,16,0,255],[387,3,1,254],[390,53,0,255],[443,1,2,253],[444,1,10,245],[445,1,37,213],[446,1,53,189],[447,1,69,164],[448,1,82,139],[449,1,105,80],[450,1,106,66],[451,1,103,55],[452,1,98,46],[453,1,91,39],[454,1,68,27],[455,1,53,23],[456,1,37,20],[457,1,99,32],[458,1,110,44],[459,1,104,44],[460,1,115,44],[461,1,117,45],[462,1,116,63],[463,1,92,114],[464,1,71,148],[465,1,20,226],[466,1,4,251],[467,53,0,255],[520,1,10,245],[521,1,36,215],[522,1,52,191],[523,1,68,165],[524,1,83,140],[525,1,107,80],[526,1,108,66],[527,1,106,55],[528,1,101,46],[529,1,94,39],[530,1,71,28],[531,1,56,24],[532,1,41,20],[533,1,87,31],[534,1,94,41],[535,1,105,59],[536,1,97,54],[537,1,111,59],[538,1,115,60],[539,1,92,113],[540,1,66,155],[541,1,45,188],[542,1,15,234],[543,1,3,252],[544,64,0,255],[608,1,9,246],[609,1,34,218],[610,1,50,194],[611,1,67,168],[612,1,82,142],[613,1,110,79],[614,1,112,66],[615,1,110,55],[616,1,105,47],[617,1,98,40],[618,1,75,29],[619,1,61,24],[620,1,45,20],[621,1,51,21],[622,1,57,21],[623,1,70,24],[624,1,82,29],[625,1,89,38],[626,1,95,49],[627,1,97,83],[628,1,100,74],[629,1,94,99],[630,1,93,106],[631,1,75,138],[632,1,28,214],[633,1,10,242],[634,1,1,254],[635,73,0,255],[708,1,7,248],[709,1,30,223],[710,1,47,200],[711,1,64,173],[712,1,81,146],[713,1,112,81],[714,1,114,68],[715,1,112,57],[716,1,108,49],[717,1,102,41],[718,1,80,30],[719,1,66,25],[720,1,71,27],[721,1,81,31],[722,1,90,39],[723,1,104,55],[724,1,99,87],[725,1,109,63],[726,1,93,100],[727,1,81,125],[728,1,67,151],[729,1,52,178],[730,1,37,202],[731,86,0,255],[817,1,3,252],[818,1,24,230],[819,1,41,206],[820,1,60,179],[821,1,77,152],[822,1,110,87],[823,1,113,73],[824,1,113,61],[825,1,110,52],[826,1,105,42],[827,1,84,32],[828,1,108,78],[829,1,95,106],[830,1,86,122],[831,1,76,141],[832,1,65,161],[833,1,7,247],[834,1,29,218],[835,92,0,255],[927,1,13,241],[928,1,29,221],[929,1,47,196],[930,1,64,171],[931,1,98,108],[932,1,104,92],[933,1,87,123],[934,1,78,141],[935,1,43,199],[936,1,17,234],[937,1,28,220],[938,1,4,251],[939,91,0,255],[1030,1,6,249],[1031,1,15,238],[1032,1,8,246],[1033,1,1,254],[1034,93,0,255],[1127,1,3,252],[1128,462,0,255],[1590,1,112,32],[1591,1,110,31],[1592,1,105,31],[1593,1,86,10],[1594,1,85,11],[1595,1,101,20],[1596,1,91,22],[1597,1,78,22],[1598,1,72,20],[1599,1,58,18],[1600,1,43,16],[1601,1,36,16],[1602,1,30,16],[1603,1,25,16],[1604,1,20,16],[1605,2,1,254],[1607,3,0,255],[1610,1,22,224],[1611,1,14,235],[1612,1,96,21],[1613,1,57,169],[1614,1,39,198],[1615,4,0,255],[1619,1,5,249],[1620,1,24,220],[1621,1,36,202],[1622,17,0,255],[1639,1,18,16],[1640,1,35,20],[1641,1,51,23],[1642,1,66,27],[1643,1,89,38],[1644,1,97,46],[1645,1,102,55],[1646,1,104,66],[1647,1,82,138],[1648,1,69,163],[1649,1,53,189],[1650,1,37,213],[1651,1,9,246],[1652,1,2,253],[1653,135,0,255],[1788,2,1,254],[1790,28,0,255],[1818,1,79,14],[1819,1,83,13],[1820,1,67,14],[1821,1,60,13],[1822,1,46,12],[1823,1,29,12],[1824,1,21,12],[1825,1,15,12],[1826,1,11,12],[1827,2,0,13],[1829,24,0,255],[1853,1,9,246],[1854,1,22,229],[1855,1,38,207],[1856,1,54,183],[1857,1,89,123],[1858,1,97,106],[1859,1,103,91],[1860,1,104,74],[1861,1,102,64],[1862,1,93,44],[1863,1,85,35],[1864,1,76,26],[1865,1,65,19],[1866,1,53,12],[1867,1,38,12],[1868,1,51,17],[1869,1,64,23],[1870,1,76,29],[1871,1,87,35],[1872,1,106,48],[1873,1,111,58],[1874,1,111,68],[1875,1,110,81],[1876,1,71,161],[1877,1,54,187],[1878,1,35,214],[1879,1,18,236],[1880,1,1,254],[1881,116,0,255],[1997,1,1,254],[1998,1,3,251],[1999,1,6,245],[2e3,1,29,211],[2001,1,42,192],[2002,1,74,143],[2003,1,89,117],[2004,1,113,71],[2005,1,117,52],[2006,1,114,37],[2007,1,104,23],[2008,1,90,9],[2009,1,99,20],[2010,1,30,212],[2011,1,1,254],[2012,8,0,255],[2020,1,2,252],[2021,1,6,247],[2022,1,27,214],[2023,1,40,196],[2024,1,73,145],[2025,1,91,116],[2026,1,115,67],[2027,1,117,49],[2028,1,112,34],[2029,1,102,21],[2030,1,87,10],[2031,229,0,255],[2260,1,74,14],[2261,1,85,22],[2262,1,93,32],[2263,1,99,43],[2264,1,101,57],[2265,1,95,92],[2266,1,87,113],[2267,1,77,137],[2268,1,64,160],[2269,1,17,234],[2270,1,9,245],[2271,1,4,251],[2272,1,1,254],[2273,71,0,255],[2344,1,51,181],[2345,1,105,96],[2346,1,103,80],[2347,1,16,234],[2348,1,41,199],[2349,1,56,179],[2350,1,68,161],[2351,1,78,147],[2352,1,92,127],[2353,1,95,121],[2354,1,95,118],[2355,1,94,117],[2356,1,93,116],[2357,1,92,116],[2358,1,86,136],[2359,1,27,218],[2360,1,57,169],[2361,1,55,172],[2362,1,52,179],[2363,1,44,190],[2364,1,32,208],[2365,1,20,226],[2366,1,12,237],[2367,1,11,239],[2368,1,9,241],[2369,1,8,245],[2370,1,6,248],[2371,1,3,252],[2372,1,19,226],[2373,1,18,229],[2374,1,15,232],[2375,1,13,237],[2376,1,9,242],[2377,1,6,248],[2378,67,0,255],[2445,1,99,96],[2446,1,100,97],[2447,1,102,97],[2448,1,105,97],[2449,1,105,99],[2450,1,103,105],[2451,1,97,114],[2452,1,90,126],[2453,1,80,141],[2454,1,68,160],[2455,1,53,180],[2456,1,39,201],[2457,1,26,219],[2458,229,0,255],[2687,2,1,254],[2689,1,2,253],[2690,1,3,252],[2691,1,6,249],[2692,1,11,244],[2693,1,16,239],[2694,1,20,234],[2695,1,22,232],[2696,1,23,231],[2697,1,22,232],[2698,117,0,255],[2815,1,1,254],[2816,1,3,251],[2817,1,7,245],[2818,1,12,237],[2819,1,20,226],[2820,1,30,210],[2821,1,43,191],[2822,1,58,168],[2823,1,74,143],[2824,1,89,117],[2825,1,112,72],[2826,1,118,54],[2827,1,117,39],[2828,1,110,25],[2829,1,97,11],[2830,7,0,255],[2837,1,2,253],[2838,1,9,246],[2839,1,21,233],[2840,1,36,215],[2841,1,52,190],[2842,1,68,163],[2843,1,82,138],[2844,1,92,116],[2845,1,99,96],[2846,1,103,80],[2847,1,104,66],[2848,1,101,55],[2849,1,96,46],[2850,1,88,38],[2851,1,66,27],[2852,1,50,23],[2853,1,34,20],[2854,1,18,17],[2855,1,0,12],[2856,10,0,255],[2866,1,102,93],[2867,1,103,92],[2868,1,105,89],[2869,1,108,85],[2870,1,108,82],[2871,1,105,79],[2872,1,102,77],[2873,1,99,73],[2874,1,99,68],[2875,1,98,61],[2876,1,98,54],[2877,1,98,47],[2878,1,97,41],[2879,1,95,37],[2880,1,92,34],[2881,1,88,33],[2882,1,84,33],[2883,1,81,32],[2884,1,79,32],[2885,1,78,32],[2886,112,0,255],[2998,1,1,254],[2999,60,0,255],[3059,1,5,249],[3060,1,1,254],[3061,8,0,255],[3069,1,6,248],[3070,1,8,244],[3071,1,11,241],[3072,1,12,238],[3073,1,21,226],[3074,1,8,245],[3075,1,1,254],[3076,1,3,252],[3077,1,4,251],[3078,2,1,254],[3080,1,6,248],[3081,46,0,255],[3127,4,1,254],[3131,25,0,255],[3156,1,5,250],[3157,1,4,250],[3158,1,3,252],[3159,1,1,254],[3160,3,0,255],[3163,1,4,250],[3164,1,2,253],[3165,1,14,237],[3166,2,1,254],[3168,24,0,255],[3192,1,1,254],[3193,1,3,252],[3194,1,7,246],[3195,1,2,253],[3196,55,0,255],[3251,1,3,252],[3252,2,4,251],[3254,2,0,255],[3256,1,2,253],[3257,16,0,255],[3273,3,1,254],[3276,53,0,255],[3329,1,2,253],[3330,1,10,245],[3331,1,37,213],[3332,1,53,189],[3333,1,69,164],[3334,1,82,139],[3335,1,105,80],[3336,1,106,66],[3337,1,103,55],[3338,1,98,46],[3339,1,91,39],[3340,1,68,27],[3341,1,53,23],[3342,1,37,20],[3343,1,99,32],[3344,1,110,44],[3345,1,104,44],[3346,1,115,44],[3347,1,117,45],[3348,1,116,63],[3349,1,92,114],[3350,1,71,148],[3351,1,20,226],[3352,1,4,251],[3353,53,0,255],[3406,1,10,245],[3407,1,36,215],[3408,1,52,191],[3409,1,68,165],[3410,1,83,140],[3411,1,107,80],[3412,1,108,66],[3413,1,106,55],[3414,1,101,46],[3415,1,94,39],[3416,1,71,28],[3417,1,56,24],[3418,1,41,20],[3419,1,87,31],[3420,1,94,41],[3421,1,105,59],[3422,1,97,54],[3423,1,111,59],[3424,1,115,60],[3425,1,92,113],[3426,1,66,155],[3427,1,45,188],[3428,1,15,234],[3429,1,3,252],[3430,64,0,255],[3494,1,9,246],[3495,1,34,218],[3496,1,50,194],[3497,1,67,168],[3498,1,82,142],[3499,1,110,79],[3500,1,112,66],[3501,1,110,55],[3502,1,105,47],[3503,1,98,40],[3504,1,75,29],[3505,1,61,24],[3506,1,45,20],[3507,1,51,21],[3508,1,57,21],[3509,1,70,24],[3510,1,82,29],[3511,1,89,38],[3512,1,95,49],[3513,1,97,83],[3514,1,100,74],[3515,1,94,99],[3516,1,93,106],[3517,1,75,138],[3518,1,28,214],[3519,1,10,242],[3520,1,1,254],[3521,73,0,255],[3594,1,7,248],[3595,1,30,223],[3596,1,47,200],[3597,1,64,173],[3598,1,81,146],[3599,1,112,81],[3600,1,114,68],[3601,1,112,57],[3602,1,108,49],[3603,1,102,41],[3604,1,80,30],[3605,1,66,25],[3606,1,71,27],[3607,1,81,31],[3608,1,90,39],[3609,1,104,55],[3610,1,99,87],[3611,1,109,63],[3612,1,93,100],[3613,1,81,125],[3614,1,67,151],[3615,1,52,178],[3616,1,37,202],[3617,86,0,255],[3703,1,3,252],[3704,1,24,230],[3705,1,41,206],[3706,1,60,179],[3707,1,77,152],[3708,1,110,87],[3709,1,113,73],[3710,1,113,61],[3711,1,110,52],[3712,1,105,42],[3713,1,84,32],[3714,1,108,78],[3715,1,95,106],[3716,1,86,122],[3717,1,76,141],[3718,1,65,161],[3719,1,7,247],[3720,1,29,218],[3721,92,0,255],[3813,1,13,241],[3814,1,29,221],[3815,1,47,196],[3816,1,64,171],[3817,1,98,108],[3818,1,104,92],[3819,1,87,123],[3820,1,78,141],[3821,1,43,199],[3822,1,17,234],[3823,1,28,220],[3824,1,4,251],[3825,91,0,255],[3916,1,6,249],[3917,1,15,238],[3918,1,8,246],[3919,1,1,254],[3920,93,0,255],[4013,1,3,252],[4014,462,0,255],[4476,1,112,32],[4477,1,110,31],[4478,1,105,31],[4479,1,86,10],[4480,1,85,11],[4481,1,101,20],[4482,1,91,22],[4483,1,78,22],[4484,1,72,20],[4485,1,58,18],[4486,1,43,16],[4487,1,36,16],[4488,1,30,16],[4489,1,25,16],[4490,1,20,16],[4491,2,1,254],[4493,3,0,255],[4496,1,22,224],[4497,1,14,235],[4498,1,96,21],[4499,1,57,169],[4500,1,39,198],[4501,4,0,255],[4505,1,5,249],[4506,1,24,220],[4507,1,36,202],[4508,17,0,255],[4525,1,18,16],[4526,1,35,20],[4527,1,51,23],[4528,1,66,27],[4529,1,89,38],[4530,1,97,46],[4531,1,102,55],[4532,1,104,66],[4533,1,82,138],[4534,1,69,163],[4535,1,53,189],[4536,1,37,213],[4537,1,9,246],[4538,1,2,253],[4539,135,0,255],[4674,2,1,254],[4676,28,0,255],[4704,1,79,14],[4705,1,83,13],[4706,1,67,14],[4707,1,60,13],[4708,1,46,12],[4709,1,29,12],[4710,1,21,12],[4711,1,15,12],[4712,1,11,12],[4713,2,0,13],[4715,24,0,255],[4739,1,9,246],[4740,1,22,229],[4741,1,38,207],[4742,1,54,183],[4743,1,89,123],[4744,1,97,106],[4745,1,103,91],[4746,1,104,74],[4747,1,102,64],[4748,1,93,44],[4749,1,85,35],[4750,1,76,26],[4751,1,65,19],[4752,1,53,12],[4753,1,38,12],[4754,1,51,17],[4755,1,64,23],[4756,1,76,29],[4757,1,87,35],[4758,1,106,48],[4759,1,111,58],[4760,1,111,68],[4761,1,110,81],[4762,1,71,161],[4763,1,54,187],[4764,1,35,214],[4765,1,18,236],[4766,1,1,254],[4767,116,0,255],[4883,1,1,254],[4884,1,3,251],[4885,1,6,245],[4886,1,29,211],[4887,1,42,192],[4888,1,74,143],[4889,1,89,117],[4890,1,113,71],[4891,1,117,52],[4892,1,114,37],[4893,1,104,23],[4894,1,90,9],[4895,1,99,20],[4896,1,30,212],[4897,1,1,254],[4898,8,0,255],[4906,1,2,252],[4907,1,6,247],[4908,1,27,214],[4909,1,40,196],[4910,1,73,145],[4911,1,91,116],[4912,1,115,67],[4913,1,117,49],[4914,1,112,34],[4915,1,102,21],[4916,1,87,10],[4917,229,0,255],[5146,1,74,14],[5147,1,85,22],[5148,1,93,32],[5149,1,99,43],[5150,1,101,57],[5151,1,95,92],[5152,1,87,113],[5153,1,77,137],[5154,1,64,160],[5155,1,17,234],[5156,1,9,245],[5157,1,4,251],[5158,1,1,254],[5159,71,0,255],[5230,1,51,181],[5231,1,105,96],[5232,1,103,80],[5233,1,16,234],[5234,1,41,199],[5235,1,56,179],[5236,1,68,161],[5237,1,78,147],[5238,1,92,127],[5239,1,95,121],[5240,1,95,118],[5241,1,94,117],[5242,1,93,116],[5243,1,92,116],[5244,1,86,136],[5245,1,27,218],[5246,1,57,169],[5247,1,55,172],[5248,1,52,179],[5249,1,44,190],[5250,1,32,208],[5251,1,20,226],[5252,1,12,237],[5253,1,11,239],[5254,1,9,241],[5255,1,8,245],[5256,1,6,248],[5257,1,3,252],[5258,1,19,226],[5259,1,18,229],[5260,1,15,232],[5261,1,13,237],[5262,1,9,242],[5263,1,6,248],[5264,67,0,255],[5331,1,99,96],[5332,1,100,97],[5333,1,102,97],[5334,1,105,97],[5335,1,105,99],[5336,1,103,105],[5337,1,97,114],[5338,1,90,126],[5339,1,80,141],[5340,1,68,160],[5341,1,53,180],[5342,1,39,201],[5343,1,26,219],[5344,229,0,255],[5573,2,1,254],[5575,1,2,253],[5576,1,3,252],[5577,1,6,249],[5578,1,11,244],[5579,1,16,239],[5580,1,20,234],[5581,1,22,232],[5582,1,23,231],[5583,1,22,232],[5584,39,0,255],[5623,1,103,92],[5624,1,105,89],[5625,1,108,85],[5626,1,108,82],[5627,1,105,79],[5628,1,102,77],[5629,1,99,73],[5630,1,99,68],[5631,1,98,61],[5632,1,98,54],[5633,1,98,47],[5634,1,97,41],[5635,1,95,37],[5636,1,92,34],[5637,1,88,33],[5638,1,84,33],[5639,1,81,32],[5640,1,79,32],[5641,40,0,255],[5681,1,0,8],[5682,1,0,4],[5766,1,3,0],[5767,1,6,0],[5768,1,20,0],[5769,1,44,0],[5770,1,71,0],[5771,1,69,2],[5772,1,68,3],[5773,1,68,4],[5774,1,68,5],[5775,1,66,7],[5776,1,64,7],[5777,1,60,7],[5778,1,54,7],[5779,1,47,7],[5780,1,40,7],[5781,1,33,7],[5782,1,25,7],[5783,1,16,8],[5784,1,7,8],[5785,4,0,8],[5789,1,0,4],[5873,1,3,0],[5874,1,8,0],[5875,1,22,0],[5876,1,45,0],[5877,1,47,0],[5878,1,48,1],[5879,1,48,2],[5880,1,43,2],[5881,1,46,3],[5882,1,45,0],[5883,1,41,3],[5884,1,35,3],[5885,1,28,3],[5886,1,22,3],[5887,1,16,4],[5888,1,8,4],[5889,4,0,4],[5980,1,6,0],[5981,1,13,0],[5982,1,27,0],[6004,2,30,0],[6006,1,26,0],[6007,1,17,0],[6008,1,24,0],[6009,1,28,0],[6010,1,29,0],[6011,1,26,0],[6012,1,22,0],[6013,1,18,0],[6014,1,13,0],[6015,1,8,0],[6126,1,7,0],[6127,2,16,0],[6129,1,14,0],[6130,1,9,0],[6131,1,4,0],[6132,1,7,0],[6133,1,10,0],[6134,2,14,0],[6136,1,10,0],[6137,1,11,0],[6138,1,10,0],[6139,1,7,0],[6140,1,4,0],[6244,1,1,0],[6245,1,7,0],[6246,1,6,0],[6247,1,4,0],[6248,1,2,0],[6250,2,1,0],[6252,1,3,0],[6253,2,5,0],[6255,1,3,0],[6256,1,1,0],[6257,1,3,0],[6258,2,4,0],[6260,1,3,0],[6261,1,2,0],[6932,1,69,2],[6933,1,45,0],[6934,1,22,0],[6935,1,8,0],[6936,1,3,0],[7020,1,0,4],[7021,4,0,8],[7025,1,7,8],[7026,1,16,8],[7027,1,25,7],[7028,1,33,7],[7029,1,40,7],[7030,1,47,7],[7031,1,54,7],[7032,1,60,7],[7033,1,64,7],[7034,1,66,7],[7035,1,68,5],[7036,1,68,4],[7037,1,68,3],[7038,1,47,0],[7039,1,27,0],[7040,1,13,0],[7041,1,6,0],[7129,4,0,4],[7133,1,8,4],[7134,1,16,4],[7135,1,22,3],[7136,1,28,3],[7137,1,35,3],[7138,1,41,3],[7139,1,45,0],[7140,1,46,3],[7141,1,43,2],[7142,1,48,2],[7143,1,48,1],[7165,1,30,0],[7166,1,16,0],[7167,1,7,0],[7278,1,8,0],[7279,1,13,0],[7280,1,18,0],[7281,1,22,0],[7282,1,26,0],[7283,1,29,0],[7284,1,28,0],[7285,1,24,0],[7286,1,17,0],[7287,1,26,0],[7288,1,30,0],[7289,1,16,0],[7290,1,7,0],[7291,1,1,0],[7395,1,4,0],[7396,1,7,0],[7397,1,10,0],[7398,1,11,0],[7399,1,10,0],[7400,2,14,0],[7402,1,10,0],[7403,1,7,0],[7404,1,4,0],[7405,1,9,0],[7406,1,14,0],[7407,1,6,0],[7508,1,2,0],[7509,1,3,0],[7510,2,4,0],[7512,1,3,0],[7513,1,1,0],[7514,1,3,0],[7515,2,5,0],[7517,1,3,0],[7518,2,1,0],[7521,1,2,0],[7522,1,4,0]],clips:{en1:{hash:"ca0722ae382ab0ee27645047f0dcb726bd914f648f8a386f6a190fc52da08077",delta:[-20,5682,-152,-30,6144,-12,-21,-118,219,362,-160,-1,0,-2,-1,-1,-1,7,3,-2,-7,16,0,0,0,0,0,-1,1,0,-4,1,21,1,0,3,1,1,3,1,-22,0,26,20,2,2,8,1,2,7,-10,-25,12,50,1,3,3,7,0,4,4,-41,-61,18,49,-48,0,4,6,-1,5,2,-70,36,12,-94,-89,-7,5,5,-3,6,0,-72,157,-20,-224,-77,-3,1,2,0,1,1,-15,54,-35,-141,-27,-1,0,-6,-1,1,-7,-28,20,-13,-60,-25,2,1,-6,4,2,-8,-28,23,-24,-39,-35,6,1,-7,7,1,-9,-24,5,-27,-20,-29,3,-1,-4,5,0,-4,-4,12,-19,-10,-7,5,0,-3,6,-1,-2,3,-10,-23,10,3,3,0,-5,5,0,-6,-2,-1,-13,26,-3,4,-1,-7,3,0,-8,-8,-25,-6,188,-10,4,0,-3,1,0,-2,-3,-376,-51,475,-6,0,0,0,-2,0,-1,-3,-95,12,81,4,-4,0,2,0,-1,2,14,443,61,-479,19,-6,0,3,-6,0,4,3,45,6,-235,10,-5,0,0,-6,0,0,-4,10,9,-31,-7,0,0,-3,-1,0,-3,-5,-18,-5,28,-16,4,0,-3,4,0,-3,-4,-24,-10,54,-17,6,0,-2,5,0,-2,-3,-41,-4,62,-13,1,0,0,1,0,0,2,-2,0,23,-8,0,0,1,0,0,1,1,-2,3,-6,-6,0,0,1,0,0,2,2,29,-4,-40,-6,-4,0,1,-4,0,1,0,25,1,-37,-8,-1,0,1,0,0,1,3,-3,-2,7,-9,3,0,-4,3,0,-4,-4,-28,-7,43,-16,3,0,-3,3,0,-3,-6,-18,-5,38,-17,0,0,0,-1,-1,0,2,-11,4,17,-8,2,0,1,3,0,1,0,13,-4,-15,-3,-2,0,1,-1,1,2,1,18,1,-31,1,-3,0,1,-3,0,1,0,16,3,-20,0,-1,0,-2,-1,0,-2,-5,-6,1,13,-6,1,0,-2,1,0,-3,-5,-26,-1,39,-7,1,0,0,1,0,0,-1,-14,1,28,-5,1,0,-1,0,0,-1,-2,-6,3,0,-3,0,0,3,1,0,4,6,26,-3,-36,3,-4,0,3,-4,0,3,5,16,7,-31,0,-1,0,0,-1,0,0,-2,-7,2,-9,-7,0,0,0,0,0,1,4,10,-4,2,-7,3,0,0,3,0,-1,-3,-39,1,36,-10,1,0,1,1,0,2,3,-3,2,10,-5,0,0,1,0,0,1,1,12,-4,-25,-5,-3,0,1,-3,0,1,2,22,1,-33,-3,-1,0,1,-1,0,2,2,0,-3,-4,-2,1,0,0,1,0,-1,-3,-20,-7,26,-4,0,0,1,-1,0,1,2,-15,6,25,1,0,0,0,0,0,0,-3,-7,5,4,2,-1,1,4,-1,0,4,1,18,1,-27,6,-3,0,2,-4,1,2,-3,20,10,-36,4,-3,0,2,-3,0,2,-2,15,6,-22,5,-3,1,2,-4,0,1,-1,-3,15,-11,9,-2,-1,1,-2,0,1,6,35,20,-27,21,-3,0,0,-3,-1,1,10,-4,24,10,25,-1,-1,-4,-3,0,-5,1,-18,30,36,24,1,0,-2,1,-1,-2,13,-2,18,51,55,3,-3,2,1,-3,5,63,-73,12,97,119,0,-3,3,0,-4,6,64,-5,0,57,143,0,-3,4,0,-4,6,63,-33,-5,73,136,1,-2,2,0,-3,4,46,-71,0,111,115,-1,-3,5,-2,-3,7,48,-42,3,82,105,1,-1,4,0,-1,4,27,-26,-4,30,84,-1,-1,5,0,-1,6,26,23,-7,-37,78,1,0,5,1,0,5,16,28,-10,-64,67,1,1,7,1,1,6,0,27,-8,-55,50,1,1,7,0,1,6,-1,-3,4,-18,36,2,1,7,0,2,5,-16,-12,16,7,7,2,2,4,-1,3,2,-30,-20,30,3,-23,2,2,4,0,2,2,-29,21,34,-37,-38,1,2,2,-2,2,0,-30,15,28,-39,-42,1,0,2,-1,1,2,-17,-1,23,-23,-33,1,1,3,1,0,2,-4,12,7,-23,-20,1,0,0,0,0,1,2,1,-2,11,-17,2,-1,-2,1,-1,-1,4,-61,-10,72,-22,2,0,-4,2,-1,-3,7,-21,-19,62,-26,1,-1,-6,1,-1,-4,10,-44,-21,74,-26,1,-2,-5,2,-2,-4,17,-43,-25,74,-23,0,-1,-3,1,-1,-1,14,-26,-21,66,-24,0,0,-2,-1,-2,0,10,-56,-11,81,-28,1,-1,-2,0,-1,-1,6,-33,-7,59,-30,1,0,-2,1,0,-1,2,-18,-7,23,-30,0,0,-1,0,0,0,-1,7,0,-14,-27,1,0,-1,1,0,-1,-2,9,0,-21,-24,0,0,0,0,0,0,-3,-1,5,-15,-20,1,0,1,1,0,1,-2,10,1,-21,-14,0,0,0,0,0,0,0,7,2,-21,-8,2,0,0,2,0,0,-1,7,-2,-18,-4,0,0,0,0,0,0,0,4,-1,-13,1,0,0,-1,0,0,0,1,-2,1,-6,8,-1,0,0,-1,-1,-1,3,0,0,-4,15,-1,-1,0,-1,0,0,6,-2,0,0,23,-2,0,-1,-2,0,-1,5,-14,1,13,27,-1,0,0,-1,0,0,4,-10,0,15,30,-1,0,0,-1,-1,-1,4,-13,2,15,34,-1,-1,0,-1,0,0,5,-11,2,9,37,-1,0,-1,-1,0,-2,1,0,3,-6,37,-1,0,0,-1,1,-1,0,1,6,-13,38,-1,0,0,-1,0,-1,-1,6,8,-21,35,-2,0,0,-1,0,0,-3,7,13,-27,30,-3,0,0,-3,1,-1,-2,17,16,-44,24,-4,1,0,-2,0,-1,-4,29,16,-60,17,-3,0,-1,-2,0,-1,-1,22,8,-56,11,-3,-1,-1,-1,0,-1,1,21,3,-51,7,-1,0,0,0,0,0,4,16,-4,-48,3,-2,0,-1,1,0,-1,6,29,-12,-59,1,0,-1,-1,2,-1,0,9,28,-17,-61,0,-1,0,-2,1,-1,-1,7,29,-12,-50,-4,0,-1,-1,1,-1,0,5,7,-7,-19,-7,1,0,-1,1,0,0,3,1,-6,7,-4,1,0,0,1,0,0,5,-13,-3,30,0,2,-1,-1,2,-1,-1,4,-10,-6,35,3,2,0,-1,1,0,-1,5,-14,-8,27,8,1,-1,0,2,-1,1,9,24,-19,-11,13,1,0,0,2,-1,0,11,20,-19,-14,14,3,-1,0,3,-1,1,14,2,-25,-3,14,0,-1,-2,1,-1,0,12,28,-20,-32,8,1,-1,1,1,-1,1,7,40,-15,-57,-3,0,0,-3,1,0,-2,1,40,-8,-51,-16,1,0,-2,0,-1,-1,0,7,-3,-7,-21,1,0,-1,0,0,-1,-1,-17,3,23,-21,1,-1,-1,0,-1,-1,0,6,2,9,-18,-1,0,-2,-2,0,-1,-2,0,7,-2,-17,-1,1,-1,-1,1,-1,-6,17,5,-19,-18,-1,0,-2,0,0,-3,-11,14,3,-31,-21,0,0,-2,1,1,-2,-10,30,-11,-59,-19,-3,2,-3,-1,1,-5,-23,56,-34,-118,-39,-6,2,-4,0,4,-6,-46,113,-74,-175,-80,-6,4,-4,0,5,-9,-82,81,-95,-98,-131,2,4,-7,6,5,-12,-84,-76,-109,62,-127,1,2,0,5,2,-2,-43,14,-63,37,-78,1,1,0,2,2,-2,-34,-19,-37,33,-39,5,1,5,5,1,4,-2,1,-4,1,-5,4,0,-1,6,0,-1,-7,45,-15,-63,-3,-1,0,2,0,1,2,-2,59,6,-90,-13,2,1,-1,3,0,-2,-13,34,-6,-76,-35,4,0,-4,6,1,-4,-22,45,-18,-81,-52,2,0,-1,3,0,-1,-9,44,-7,-92,-47,2,0,-1,4,0,-1,-5,53,-7,-96,-40,1,0,2,2,0,3,3,41,-6,-82,-37,1,0,-5,2,0,-6,-15,32,-2,-62,-46,-2,1,0,-2,0,1,-1,25,13,-47,-34,0,-1,-2,1,-1,-2,-4,20,1,-34,-25,-1,0,0,-1,0,1,2,9,2,-19,-16,-1,0,0,-1,0,-1,-1,8,2,-10,-10,-1,0,0,-1,0,2,4,1,4,-1,-3,0,0,0,-1,0,-1,-4,0,-1,4,-7,-1,0,-1,-1,0,0,-1,-6,4,8,-4,-1,0,1,-1,0,0,1,-5,3,11,-1,1,0,0,0,0,0,0,-8,1,11,-1,0,0,0,0,0,0,-2,-5,-2,7,-2,0,1,0,0,0,0,-1,-2,-2,0,-2,0,0,-1,1,0,-1,-3,3,-4,-8,-1,1,0,-1,0,1,-2,-4,1,-3,-9,2,0,0,-1,1,0,-1,-2,2,-4,-7,9,1,0,1,0,0,1,1,-7,1,2,21,0,0,2,0,0,1,4,-11,3,11,32,0,0,1,-1,0,1,5,-16,5,18,40,0,0,2,-1,0,1,5,-18,5,21,47,0,0,2,0,1,1,4,-18,2,22,52,-1,0,2,-1,0,1,6,-22,6,25,59,0,0,4,-1,0,4,13,-21,3,23,67,-1,0,3,-1,0,3,10,-22,0,21,61,-1,0,2,-1,0,1,7,-24,-3,23,53,0,-1,4,0,-1,5,18,-28,-1,24,55,-1,0,1,-1,0,2,16,-28,3,16,50,1,-1,2,2,-1,2,23,-12,6,6,58,-2,-2,3,-4,-2,5,44,-34,41,25,80,-2,-2,3,-4,-3,6,49,-33,43,34,95,0,-2,4,-2,-3,8,61,-30,67,26,106,0,-3,4,-3,-4,6,58,0,67,30,104,3,-3,2,-2,-4,6,58,-70,87,131,98,0,-3,0,-5,-3,3,45,-133,81,195,69,-1,-1,0,-4,-2,0,15,-23,47,97,24,-2,-1,1,-3,0,2,5,-11,22,44,-7,-2,1,1,-2,0,1,-6,-15,2,44,-26,-2,0,-1,-2,1,0,-6,-15,-8,41,-35,-2,1,0,-2,0,-1,-5,-7,-6,31,-37,0,0,-2,0,0,-1,-5,-6,-4,25,-36,1,0,-1,0,-1,0,-1,-6,1,21,-31,1,0,0,0,0,0,-1,-3,2,14,-23,0,0,0,0,0,1,0,6,3,4,-16,1,0,0,0,0,-1,-1,3,5,11,-8,2,0,1,1,0,1,1,-12,5,28,3,0,0,0,-1,0,1,4,-4,1,32,12,1,0,1,-1,0,1,5,-12,0,38,16,0,-1,0,0,0,-1,1,-15,-2,41,11,1,0,-1,0,0,0,-1,-3,-2,26,6,1,0,0,1,0,-1,0,-4,-3,18,0,2,0,-2,2,0,-3,-7,-2,-6,9,-6]},en2:{hash:"3edd8b66568bcea8246eb12aa0cf1f7f462fa4aa7cc0b8a4d1eaf59bc9afaee5",delta:[0,5623,-70,-3,6053,70,293,-71,128,252,681,-1,0,1,-1,0,2,6,1,1,-1,15,0,0,2,0,0,2,4,-4,1,6,15,0,0,1,-1,0,0,-7,-11,1,19,5,-1,1,1,-1,2,0,-15,-24,15,45,-11,0,2,2,-3,2,0,-27,-42,34,75,-28,-1,2,3,-4,2,1,-33,-51,56,67,-42,-1,1,3,-5,2,1,-40,14,62,-26,-45,-4,1,0,-5,2,-2,-24,72,51,-102,-27,-2,1,-1,-3,1,-2,-16,35,31,-73,-15,0,0,-2,-1,0,-3,-16,9,15,-23,-17,1,1,-3,0,1,-4,-16,-7,10,4,-20,2,0,-4,3,1,-4,-7,-2,-14,7,-17,3,1,-7,2,0,-7,-15,-3,-10,5,-24,0,0,-4,1,1,-5,-10,0,-4,12,-26,2,0,-3,2,0,-4,-12,-23,0,34,-29,0,1,-3,-1,1,-3,-11,-15,10,35,-25,0,0,-2,-1,0,-2,-4,-15,6,34,-16,0,0,0,-1,0,0,-1,-21,4,35,-9,0,0,1,0,0,1,0,-9,3,24,-5,0,0,1,0,-1,1,1,-9,2,18,-4,0,0,0,0,0,0,-1,-8,4,14,-5,0,0,0,0,0,1,2,-2,3,7,-3,-1,-1,1,-1,0,1,3,-2,1,2,-2,0,0,1,0,0,1,5,4,1,-3,0,-1,0,0,0,0,1,3,3,0,-3,-2,-1,0,1,-1,-1,1,5,2,0,4,-5,0,0,-1,0,0,-1,-3,-12,5,15,-11,-3,0,1,-2,0,2,4,3,10,11,-8,-1,0,0,-2,0,0,2,-10,5,15,-5,-2,-1,2,-2,-1,3,9,4,10,5,1,-4,0,2,-3,0,2,7,-1,10,-7,0,-2,0,2,-2,-1,2,5,25,11,-44,-3,-1,0,1,-1,0,2,0,48,5,-64,-3,0,-1,3,0,0,3,13,5,-5,-28,12,1,0,2,2,-1,4,21,10,-25,4,22,3,-1,-1,4,-1,0,14,-44,-31,49,24,3,-1,0,4,-2,1,29,-16,-51,34,50,2,-2,-1,6,-3,2,51,-9,-68,-15,84,3,-3,0,6,-3,3,55,61,-71,-100,90,3,-2,1,6,-3,3,35,59,-51,-118,58,3,0,0,4,0,1,7,30,-26,-86,9,3,1,0,4,1,-1,-13,24,-25,-81,-33,1,2,-1,3,3,-3,-37,48,-43,-117,-69,3,3,-2,7,3,-3,-42,77,-66,-133,-84,4,2,-1,8,3,-4,-47,13,-94,-68,-85,3,2,0,6,2,-2,-32,11,-68,-33,-60,1,0,-1,2,0,-1,-13,0,-37,-13,-24,1,0,1,3,0,1,2,-3,-23,-4,-1,0,0,-3,0,1,-3,-7,8,9,-25,1,-1,0,-1,0,-1,-1,5,42,-5,-48,12,-1,-1,1,-2,0,1,11,1,19,-31,22,2,0,-2,3,-1,-1,5,39,-11,-47,16,0,-1,-1,1,0,-1,6,15,-5,-38,11,1,0,-1,2,0,-2,-3,16,-12,-37,0,2,0,0,4,0,0,-1,29,-15,-43,-5,2,1,-1,2,0,-1,-5,7,-5,-15,-10,2,0,-3,1,0,-3,-7,-13,-3,10,-13,0,0,-1,0,0,-1,-3,3,1,1,-9,0,0,0,0,0,-1,0,2,1,-2,-5,-1,0,-1,0,0,-1,1,4,1,-4,-3,0,0,-1,0,0,0,0,2,0,0,-4,1,0,-1,1,0,-1,-1,0,-2,3,-5,0,0,0,0,0,0,-2,2,0,1,-4,0,0,0,0,0,0,1,3,1,0,-2,-1,0,0,-1,0,0,1,3,1,-3,2,0,0,1,0,0,1,4,3,2,-4,5,0,-1,1,0,0,1,3,7,1,-8,5,0,0,0,0,0,0,3,2,1,-8,5,0,0,1,0,-1,1,2,7,-2,-10,3,1,0,-1,1,0,-1,0,4,-3,-8,0,0,0,0,0,0,1,1,2,-1,-4,2,0,0,1,0,0,0,1,1,0,-4,2,0,0,1,0,0,2,4,2,0,-6,4,0,0,0,0,0,0,1,2,-2,-7,2,0,0,1,1,0,1,3,3,-2,-8,2,-1,0,0,-1,0,0,1,3,1,-9,2,0,0,1,0,-1,1,2,7,-1,-14,1,1,-1,0,1,0,1,3,5,-2,-12,3,0,0,2,0,0,1,2,-1,1,-5,3,-1,0,1,0,0,1,2,4,0,-8,5,0,0,1,-1,0,1,1,1,0,-8,3,-1,0,0,0,0,0,0,3,0,-8,3,0,0,0,0,0,0,-1,3,0,-6,3,0,0,0,-1,0,0,0,0,0,-3,4,-1,0,0,0,0,0,0,-5,0,3,4,0,0,1,-1,0,1,1,-4,0,0,4,-2,0,0,-2,0,0,1,2,2,-3,4,-1,0,1,-1,0,2,4,-10,1,9,5,-2,0,1,-3,0,0,1,-17,2,21,2,-1,0,0,-1,0,0,-4,-18,-6,27,-6,0,1,0,-2,1,0,-7,-26,-5,37,-11,1,0,-2,1,1,-3,-13,-32,-16,47,-10,2,0,-1,2,0,-1,0,-27,-3,33,7,2,0,-2,1,0,-3,3,3,5,1,42,2,-3,-3,-2,-4,0,53,7,85,-23,110,4,-3,3,-2,-4,7,70,34,98,-36,104,-3,2,2,1,3,-2,-42,0,-64,10,-17,-2,2,4,0,2,3,-25,-20,-54,58,-43,2,0,1,3,1,0,-10,-47,-27,94,-17,0,0,2,-1,-1,4,10,-24,-6,76,2,-2,0,-1,-2,0,-2,2,-11,7,42,-1,-1,-1,2,-1,-1,3,11,16,7,6,0,-2,0,-1,-2,-1,1,8,14,8,-4,0,0,-1,1,1,-1,1,13,10,1,-1,1,0,-1,-1,-1,-1,0,7,4,8,0,-5,0,0,-1,1,0,-1,0,9,0,-8,-12,1,0,0,1,0,1,1,12,1,-20,-12,1,1,1,2,0,0,-3,19,-10,-38,-12,1,0,0,2,0,0,-1,34,-2,-50,-6,1,-1,0,1,0,0,1,11,0,-31,0,1,0,0,1,0,0,1,9,-5,-17,6,1,0,0,1,0,0,1,-2,-8,-4,8,0,0,0,0,0,1,3,-2,-4,-1,14,-1,0,1,0,0,0,4,-4,-1,-6,21,-1,-1,2,-2,-1,2,12,13,11,-17,30,-1,0,1,-1,0,2,3,-12,3,2,26,-1,0,2,-1,0,1,5,-7,3,3,28,0,0,1,-1,0,1,3,-8,2,2,30,-1,0,2,0,0,1,4,-10,0,-1,36,0,0,1,-1,0,1,3,-4,1,-14,38,-1,0,1,-1,0,1,1,3,-2,-20,41,0,0,2,-1,0,0,2,-14,-2,-2,41,-1,0,2,0,1,2,-2,-30,-10,13,33,1,0,3,1,1,1,-7,-9,-20,-9,22,-1,0,2,-1,0,2,0,-2,-21,-7,15,2,1,-1,2,1,-2,-13,-50,-22,36,-5,0,1,0,-1,1,-1,-11,-24,0,37,-8,-2,0,2,-2,0,2,3,-43,14,45,4,-1,-1,1,-4,-1,2,10,-20,34,31,22,0,-1,3,-2,-2,5,34,-18,48,27,54,0,-2,4,-3,-3,6,47,-20,67,25,81,1,-3,4,-3,-3,7,50,3,77,3,93,0,-3,5,-3,-4,8,52,13,74,-10,95,-2,-2,4,-3,-3,5,34,-2,45,3,77,-1,-1,4,-2,-1,4,20,-1,20,8,55,-2,-1,4,-2,-1,4,11,-6,12,7,44,-2,0,4,-1,0,4,8,-4,4,3,37,-1,0,4,-2,0,4,4,-2,6,-2,28,-1,0,3,-1,0,2,-1,-12,1,8,16,0,0,1,-1,1,0,-8,-19,-4,15,-2,1,2,0,1,2,0,-16,-25,-20,17,-23,3,1,-2,5,2,-3,-29,-18,-46,11,-49,4,2,-2,5,3,-5,-35,-30,-54,11,-69,1,3,-6,4,3,-7,-42,-4,-63,-8,-85,5,2,-5,7,3,-8,-46,-18,-65,-7,-87,1,1,-1,4,1,-1,-23,4,-72,-19,-71,2,2,-6,3,2,-7,-33,-9,-47,-5,-76,3,1,-4,5,1,-5,-32,-17,-61,15,-79,4,1,-5,5,1,-6,-25,-25,-48,26,-72,5,0,-2,7,1,-3,-20,-14,-64,29,-65,2,1,-2,3,1,-2,-17,-41,-33,50,-58,1,0,-2,1,0,-2,-16,-18,-39,34,-54,1,0,-1,3,0,-1,-10,-13,-28,20,-42,-2,0,1,-2,0,1,2,-9,-11,14,-24,0,0,0,0,0,1,0,-12,-9,18,-11,-2,0,3,-2,-1,4,14,-15,-5,18,7,-3,-1,1,-4,-1,1,8,-4,16,6,16,0,0,4,0,-1,5,17,2,4,0,27,-1,-1,4,-2,0,4,15,-8,28,-6,34,-2,0,3,-3,-1,5,18,25,32,-37,39,-2,-1,2,-4,-1,2,21,27,42,-45,41,-1,-1,2,-3,-1,3,14,8,32,-25,31,-1,0,0,-1,0,0,5,9,17,-9,14,-1,1,-2,-2,1,-2,-4,-13,9,14,0,0,0,0,-1,0,-1,-3,-12,2,21,-3,-1,0,-1,-1,0,-1,-3,-9,0,17,-5,-1,0,-1,-1,1,-1,-5,-10,1,18,-4,0,0,1,-1,0,1,0,-12,0,16,2,-1,0,1,0,0,1,1,1,4,3,5,0,0,1,-1,-1,1,4,-1,3,1,6,-1,0,2,-1,0,2,4,-3,3,6,1,0,0,0,-1,0,2,4,-4,2,8,-10,-1,0,1,-1,0,1,1,-6,2,11,-24,0,0,-1,0,-1,0,-2,-1,1,7,-43,-1,0,-1,-1,0,-1,-5,-3,3,13,-61,0,1,-3,0,1,-2,-12,-12,0,20,-73,0,0,-1,0,0,-1,-6,-2,0,12,-69,0,0,-2,1,0,0,-6,-2,-1,5,-58,0,0,0,0,0,0,-5,4,0,-2,-45,1,1,-1,0,0,0,-3,3,1,-5,-31,0,0,0,0,0,0,-3,4,0,-5,-19,0,0,-1,0,0,-1,-3,3,-2,-5,-10,0,0,0,1,0,0,-2,5,-3,-6,-3,1,0,0,0,0,-1,-4,4,-4,-9,0,-1,0,-1,0,1,-1,-4,11,-2,-16,4,0,0,-1,1,0,-2,-5,14,-2,-21,5,0,1,-2,-1,1,-3,-6,14,2,-22,10,-1,0,-1,0,0,-1,-2,16,2,-27,21,0,0,0,1,0,0,6,26,13,-46,40,1,-1,2,0,-1,2,17,44,22,-58,61,-2,-1,3,-2,-1,3,26,21,32,-46,84,0,-2,4,-1,-2,5,38,41,46,-54,106,-1,-2,6,-2,-3,7,46,37,61,-56,125,0,-3,7,-3,-3,10,56,43,83,-49,141,2,-3,5,-1,-4,6,50,29,78,-25,136,0,-3,5,-3,-3,7,46,17,75,14,127,-3,-2,6,-5,-3,6,39,-23,64,66,110,-5,-2,4,-7,-2,5,25,-18,43,101,84,-5,-1,5,-7,-1,5,16,-79,24,160,61,-6,0,2,-6,0,2,6,-63,8,154,43,-4,0,3,-5,0,2,4,-40,7,114,36,-3,0,3,-3,0,3,6,-28,4,81,32,-2,0,2,-2,0,1,0,-16,2,66,26,-1,-1,3,-1,0,3,5,-31,1,76,24,0,0,3,-1,0,3,5,-36,3,71,21,-1,0,2,0,-1,2,3,-6,1,33,11,1,0,-1,0,1,-2,-8,0,-1,0,-5,0,1,-1,1,1,-2,-7,24,-3,-24,-9]},en3:{hash:"92f621fd0778ad10aa17c203b3bac5cea93f1446f9e4ab946103687f64aa0a0e",delta:[2,5810,4,-10,6266,157,362,-393,147,773,815,-1,0,1,-1,0,1,5,-4,2,5,10,0,0,1,0,-1,1,5,0,1,5,13,-1,-1,1,-1,0,1,2,1,1,0,11,0,0,-1,0,0,-1,0,4,-1,-2,9,0,0,-1,0,0,-1,-1,4,-1,-4,9,-1,0,0,0,0,-1,0,4,0,-4,11,0,0,0,-1,1,0,1,6,0,-7,14,-1,0,0,0,0,0,1,5,0,-9,15,0,0,0,0,0,-1,-2,8,-2,-17,13,-1,1,-1,0,0,-1,-4,21,-5,-35,9,0,0,-2,1,1,-3,-10,24,-9,-46,1,1,1,-2,1,2,-3,-17,23,-17,-63,-10,-1,2,-2,1,2,-4,-22,64,-29,-110,-22,-2,2,-1,2,3,-3,-31,60,-45,-122,-36,-1,2,0,1,2,-2,-33,60,-56,-102,-46,-2,3,0,2,3,-2,-35,10,-61,-58,-52,-2,1,1,1,2,0,-26,42,-52,-60,-45,-1,1,2,0,1,1,-16,6,-35,-21,-33,-2,0,3,-2,1,4,-4,-15,-17,16,-20,0,1,4,0,0,4,-2,-19,-17,28,-12,0,-1,5,0,-1,6,14,-18,-8,21,0,0,0,4,-1,-1,5,15,-5,-3,1,3,0,-1,3,1,-1,4,14,7,-1,-17,-3,1,0,2,0,-1,3,12,3,-3,-21,-7,1,-1,1,2,-1,3,11,16,0,-28,-9,1,0,2,0,-1,3,8,2,-3,-13,-14,1,-1,0,1,0,1,3,-3,-3,-4,-20,1,0,0,2,0,0,-1,4,-5,-10,-22,1,0,0,1,0,1,1,8,-3,-13,-18,1,0,1,1,-1,1,3,1,-1,-9,-12,0,0,0,0,0,1,1,3,0,-6,-7,0,0,1,0,0,1,5,2,0,-7,-1,-1,0,1,0,0,2,3,2,0,-4,1,0,0,1,0,0,0,1,-2,0,2,0,1,0,0,0,0,0,1,-8,-1,9,-1,0,0,0,0,0,0,0,-5,-2,7,-2,1,0,-1,1,0,-1,-3,-2,-1,2,-5,0,0,-1,0,0,0,-1,0,-1,-2,-5,0,0,0,0,0,0,-1,-1,1,-1,-4,0,0,0,0,0,-1,-1,-1,-1,0,-3,0,0,1,0,0,1,2,-1,1,0,-1,0,0,0,0,0,1,1,-1,-1,1,-2,0,0,0,0,0,0,-1,-3,0,5,-2,0,0,0,0,0,0,0,-5,1,8,-2,0,0,0,0,0,0,-1,-4,-1,6,-1,-1,0,0,0,0,-1,-1,-1,0,2,0,0,0,0,-1,0,0,0,3,1,-2,3,-1,0,-1,-1,0,-1,-3,0,1,0,1,-1,0,0,-1,0,0,0,3,2,-4,3,-1,0,-1,-1,0,-2,-3,4,0,-4,0,-1,1,0,0,1,0,-5,3,-1,-3,-5,1,0,-2,1,1,-2,-15,3,0,-1,-14,2,1,-2,1,1,-3,-15,3,-5,-5,-17,0,1,-4,1,1,-6,-16,16,8,-19,-13,0,0,-4,0,0,-4,-6,17,12,-21,2,0,0,-4,-1,1,-5,-4,9,19,-15,17,0,-1,-2,-1,-1,-2,12,12,34,-8,43,1,-1,0,-1,-2,1,29,-4,47,25,74,2,-3,1,-3,-3,2,44,-45,73,79,100,1,-4,2,-3,-5,5,55,-38,83,122,116,0,-4,3,-5,-5,6,59,-118,73,215,110,0,-3,3,-5,-3,4,38,-126,54,234,76,-2,-1,3,-4,-2,4,22,-72,32,157,41,-2,-1,2,-3,-1,2,9,-32,11,76,15,-2,0,1,-2,0,1,1,-5,1,18,-1,-2,1,0,-1,1,1,-4,10,-5,-14,-10,-1,0,1,0,0,0,-4,12,-6,-22,-13,0,1,1,0,1,1,-4,5,-7,-26,-15,0,0,0,1,0,1,-7,31,-5,-41,-17,1,1,1,1,1,0,-6,-2,-8,-23,-18,0,0,1,1,1,0,-6,16,-4,-36,-15,1,1,-1,1,0,-1,-8,26,-6,-60,-15,1,0,-2,2,1,-1,-6,44,-4,-70,-10,0,1,-1,0,0,-2,-6,7,-5,-38,-8,-1,0,0,0,0,0,-3,16,-2,-23,-8,0,1,0,0,1,-1,-10,-4,1,-2,-21,-1,1,-3,-1,2,-3,-23,-3,4,-4,-44,-2,2,-1,-2,3,-3,-34,19,1,-18,-66,-1,3,0,-1,3,-2,-42,-12,-4,-5,-81,-2,3,3,-1,4,1,-44,24,-6,-39,-87,0,3,2,1,3,0,-42,36,-5,-64,-81,0,2,2,1,3,0,-30,30,-11,-58,-63,0,1,1,0,1,1,-19,20,-2,-33,-40,-1,0,3,-2,0,3,0,0,1,-3,-12,1,0,4,2,0,4,5,-5,-3,24,8,-1,-1,4,-3,-1,5,17,-32,13,53,27,1,-1,1,0,-1,2,20,-18,11,52,38,0,-1,-1,0,-2,0,21,-22,7,49,45,0,-1,0,0,-1,0,20,-15,5,43,46,1,-2,0,0,-2,2,20,-19,0,40,43,1,0,1,1,0,0,5,-10,-1,29,23,1,0,-1,0,0,-1,-1,-5,1,17,6,1,0,-2,1,0,-2,-4,-5,-3,6,-6,0,1,-1,1,1,-1,-8,12,0,-10,-15,0,0,-1,0,0,-2,-4,4,1,-7,-19,0,0,-1,0,0,-1,-7,-1,1,-3,-27,0,1,-2,0,1,-2,-12,8,2,-9,-34,1,0,-2,0,0,-2,-7,1,-2,-6,-32,0,1,-3,1,1,-3,-10,0,-2,-2,-32,1,0,-3,0,0,-3,-9,-1,1,0,-29,1,0,-2,1,0,-2,-8,-2,-2,1,-25,0,0,-3,1,1,-3,-7,-3,0,0,-21,1,1,-2,0,0,-2,-7,0,0,-2,-17,0,0,-2,1,0,-3,-6,-2,0,0,-14,1,0,-2,0,0,-2,-7,-2,0,2,-13,0,0,-2,0,1,-2,-7,-3,-1,1,-13,0,1,-3,0,0,-4,-9,3,0,-2,-14,1,0,-2,1,1,-2,-8,-4,0,9,-12,0,0,-2,0,0,-2,-5,-17,0,19,-9,0,0,-1,0,0,-2,-7,5,0,2,-9,0,1,-2,0,1,-3,-8,-2,1,3,-12,1,0,-2,1,0,-2,-9,-7,0,9,-12,1,0,-1,0,1,-2,-8,0,-1,3,-12,0,1,-2,1,0,-2,-7,-1,-1,-1,-8,1,0,-1,1,1,-1,-6,1,-3,-4,-4,0,0,-1,1,0,-2,-6,1,-2,-5,2,1,0,-1,1,0,-1,0,1,-2,-6,16,0,0,1,0,0,0,6,-2,0,-5,30,0,-1,-2,1,-1,-2,8,12,-3,-2,42,0,-1,-3,0,-1,-2,16,-32,-5,37,51,1,-1,-4,1,-1,-4,14,-14,-3,39,50,0,-1,-2,0,-1,-2,19,-19,0,37,51,0,-2,-2,1,-2,-1,18,-14,-3,33,47,0,-1,-1,0,-1,-1,19,-9,-3,22,43,1,-1,2,1,-2,4,23,4,-5,8,40,0,-2,1,0,-2,2,21,-5,-1,18,29,0,0,0,1,-1,1,11,-14,3,28,5,0,0,-2,0,0,-2,-8,-8,5,19,-28,0,1,-2,0,2,-2,-17,8,17,-1,-50,-1,1,0,-2,1,-1,-23,5,28,-3,-60,-2,1,3,-3,1,2,-19,9,38,-6,-61,-4,2,4,-5,2,4,-21,11,43,1,-61,-4,1,5,-5,1,4,-19,-8,45,10,-66,-5,1,0,-6,2,-1,-30,20,42,-11,-78,-2,2,-3,-3,2,-5,-37,17,37,-15,-84,-1,1,-4,-2,1,-5,-28,4,24,-14,-69,-3,0,-3,-3,1,-3,-16,41,26,-48,-45,-2,0,-1,-1,0,-2,-8,35,13,-55,-26,-1,1,-2,-1,0,-2,-10,33,15,-41,-24,-2,0,-3,-2,1,-4,-13,1,16,-24,-23,-1,0,-3,0,0,-3,-8,47,9,-50,-16,0,0,-4,-1,0,-4,-7,10,10,-24,-11,0,0,-2,0,0,-2,-2,-2,6,2,-6,0,0,-2,0,0,-3,-5,2,3,2,-6,-1,0,-1,-1,0,-1,-2,1,2,8,-4,0,0,-1,0,0,0,1,-16,-2,20,-1,-1,0,1,0,0,1,2,2,-3,11,2,1,0,-2,0,0,-2,-4,-10,-2,16,-3,0,0,-2,0,1,-3,-7,-13,2,22,-7,1,0,-1,1,0,-2,-5,-15,1,20,-1,2,0,-1,1,0,-1,-2,-6,-6,8,8,3,0,0,3,0,0,1,-7,-9,5,13,2,0,0,2,0,-1,-1,-7,-7,2,13,1,0,0,1,0,0,0,-5,-3,-1,12,1,1,-1,1,0,-1,-2,-3,-5,0,9,1,0,0,1,1,0,-1,-7,-1,8,8,1,0,0,0,0,-1,-1,-17,0,18,6,0,-1,0,0,0,0,1,-6,1,9,6,1,0,0,0,-1,0,1,-3,2,3,6,0,0,0,0,0,1,0,-4,1,-1,4,0,0,1,0,0,0,2,1,0,-5,5,0,0,1,0,0,1,2,1,0,-9,6,0,0,0,0,0,0,0,0,0,-6,3,0,0,0,-1,0,0,1,0,1,-10,4,0,0,1,0,0,1,2,9,0,-16,4,0,0,1,0,0,1,2,-2,1,-7,4,0,0,1,-1,0,1,2,-3,0,-2,4,0,0,1,0,0,2,3,2,1,-6,3,-1,0,1,-1,0,1,2,0,1,2,2,0,0,1,0,0,1,1,-15,0,17,0,0,0,1,-1,0,1,4,-5,1,9,4,-1,0,2,0,-1,3,8,3,-1,0,9,0,0,3,0,0,3,6,-4,-4,5,7,0,0,1,-1,0,1,2,-6,1,7,3,-1,-1,2,-1,0,3,6,-5,-1,4,3,0,1,2,0,0,1,1,4,-2,4,2,1,0,2,1,0,3,5,-22,-6,25,5,-2,-1,1,-3,-1,1,3,-16,4,24,1,1,1,-4,0,1,-5,-11,-8,4,0,-3,-2,-1,1,-1,-1,2,9,24,-1,-28,22,1,0,-1,1,0,-1,13,-3,-19,-10,46,0,-1,1,1,-1,2,28,-3,-24,26,75,5,-2,1,5,-3,3,46,-63,-52,86,102,5,-2,-1,7,-2,1,43,-43,-61,68,107,4,-3,-1,7,-3,0,42,0,-70,18,104,4,-2,0,7,-3,1,37,-19,-66,16,90,3,-1,0,5,-2,2,29,-10,-52,0,70,2,-1,0,4,-1,1,19,25,-41,-32,48,2,-1,3,2,-1,3,15,-2,-25,-9,32,1,0,1,2,0,1,6,-12,-10,16,12,0,0,-2,0,0,-2,-6,-10,-1,14,-3]},en4:{hash:"2d95fbd54ef9fe33eafc3f8b3bd05946d1655fb6021e1529b97ef77901d9c71a",delta:[-19,5643,-75,-27,6097,86,504,-162,130,307,1035,0,0,0,0,0,0,2,25,-4,-37,20,0,-1,1,0,0,0,1,15,-8,-49,37,-1,0,1,0,0,0,4,41,-7,-64,46,0,1,2,0,2,1,-9,12,-6,-44,27,0,4,2,-1,4,0,-38,14,-4,-24,-15,1,4,4,0,5,0,-48,-14,2,-5,-46,-1,4,2,0,6,-2,-54,17,2,-14,-64,0,4,-1,-1,4,-3,-52,-20,2,12,-72,1,3,-1,0,4,-4,-48,-5,7,12,-69,1,2,1,0,3,-2,-37,-10,8,4,-59,-1,2,-2,0,2,-3,-32,19,-1,-25,-51,1,1,-1,1,2,-3,-26,21,-2,-32,-44,-2,1,-3,-2,2,-4,-22,10,5,-26,-42,0,1,-2,1,1,-3,-25,32,-5,-37,-43,0,1,0,0,1,-1,-16,20,0,-26,-34,-1,1,0,0,1,0,-8,10,4,-11,-27,-2,0,-1,-3,0,-2,-7,16,11,-11,-23,-1,0,-1,-1,0,1,0,8,7,-3,-20,-1,0,-2,-1,0,-2,-3,4,7,-2,-24,-1,0,-2,0,0,-1,0,12,1,-8,-26,-1,0,0,-1,-1,0,1,3,1,-3,-26,0,0,-2,0,0,-2,-2,-3,2,3,-31,0,0,-1,1,0,0,0,-2,-5,0,-28,0,0,-2,0,0,-2,-2,0,-1,-7,-26,-1,-1,-1,-1,-1,1,2,2,1,-13,-18,-1,0,1,0,0,0,3,4,1,-23,-12,-1,0,1,0,0,2,5,9,-2,-29,-6,-1,0,1,0,-1,2,3,2,1,-26,-7,-1,0,1,-1,0,2,3,-3,3,-29,-9,-1,0,1,0,0,1,3,16,2,-50,-12,-1,0,2,-1,0,2,1,7,4,-51,-17,-2,0,0,-1,0,1,0,15,3,-51,-22,0,0,1,0,-1,1,0,-2,3,-40,-25,-1,0,0,-1,0,2,0,10,4,-47,-26,-1,0,1,0,0,1,1,14,3,-46,-28,0,0,-1,-1,0,-1,-3,-4,1,-27,-27,0,0,0,1,0,2,2,3,3,-21,-19,0,0,1,-1,-1,1,1,0,1,-10,-16,-1,0,1,0,0,1,1,-13,1,6,-13,1,0,1,0,0,1,1,-3,-4,4,-9,0,0,0,1,0,1,0,2,-6,3,-6,1,0,1,1,0,1,2,-14,-7,21,-2,0,0,2,0,0,2,5,-11,-6,24,3,1,0,1,1,0,1,1,-4,-7,16,2,1,0,0,1,0,0,-1,-3,-4,14,-1,2,0,-1,1,0,-1,-3,-3,-3,13,-3,1,0,-1,1,0,-1,-3,-2,-2,13,-2,1,0,-1,1,1,-2,-6,-4,2,17,-4,0,0,-2,0,0,-2,-6,-5,4,21,-2,2,1,-2,1,1,-3,-7,-10,0,22,0,1,0,-2,1,0,-3,-8,8,-1,12,4,1,0,-3,1,1,-4,-8,-10,-1,23,10,1,0,-3,0,0,-4,-6,-3,-1,25,23,1,0,-2,1,1,-4,-4,-3,-2,29,39,2,0,0,1,0,-1,3,-8,-3,46,59,1,0,-2,-1,0,-4,2,-30,4,73,73,2,-1,0,1,0,-1,12,-14,-6,83,88,2,0,0,0,-1,-1,12,-53,-3,111,90,0,-1,3,0,0,3,18,-17,4,91,91,1,-1,3,-1,-2,4,27,-17,2,93,86,1,-2,-1,0,-1,-1,19,-49,3,120,68,2,-1,-1,0,-1,0,20,-29,-1,102,56,0,-2,0,1,-3,1,30,-12,-8,72,59,1,-2,0,0,-3,2,39,-11,1,57,63,-1,-3,2,0,-4,5,47,-5,-1,58,65,1,-4,0,-1,-5,3,57,-36,0,76,57,0,-3,1,0,-4,5,45,-14,-2,57,26,1,-3,-1,1,-4,3,32,-19,0,30,-9,0,-2,1,1,-3,3,25,25,-4,-22,-26,0,-1,0,0,-2,3,17,16,1,-35,-33,-1,-1,0,0,-2,2,12,15,-1,-34,-29,0,0,1,0,0,2,6,3,-1,-21,-22,0,-1,1,1,-1,1,4,-9,-2,-14,-11,0,0,0,0,0,0,2,-2,-2,-24,1,1,0,-1,2,0,-1,-3,0,-4,-46,7,0,1,-1,1,1,-3,-7,25,-2,-75,18,0,0,-1,1,1,-1,-2,11,0,-80,34,-1,0,1,0,0,0,2,33,0,-98,46,-1,1,1,-1,2,0,-10,29,4,-102,33,-1,2,1,0,3,-3,-27,39,0,-100,7,0,3,0,0,3,-2,-34,14,2,-84,-16,0,3,0,2,5,-3,-43,47,-11,-103,-39,1,4,2,2,4,-1,-50,39,-9,-80,-56,2,3,2,2,4,-1,-40,-19,-10,-20,-54,0,2,2,1,3,0,-32,15,-8,-25,-48,0,2,1,0,2,0,-27,3,-3,-27,-41,0,1,1,1,2,0,-16,21,-9,-15,-36,0,1,-1,-1,1,-2,-24,-38,4,34,-42,0,1,1,1,1,1,-16,-7,1,22,-36,0,1,0,-1,1,-1,-11,5,2,-2,-34,-1,1,-1,0,1,-1,-16,2,2,-1,-36,0,0,-2,0,1,-2,-12,-1,1,1,-33,0,1,-1,0,0,-2,-8,9,0,-1,-26,0,0,-1,0,0,-1,-4,-11,0,13,-16,-1,0,0,-1,0,0,0,0,0,9,-1,-1,-1,0,-1,0,0,6,-3,1,9,14,-1,0,2,-2,-1,2,9,-3,5,8,28,0,-1,2,0,0,2,11,5,2,0,36,-1,0,2,0,0,3,6,0,-2,4,33,0,0,2,-1,0,1,1,1,4,7,27,0,0,1,-1,0,0,2,-3,6,12,23,0,1,1,0,1,1,-4,-1,2,14,14,1,0,0,0,0,-1,-3,-3,3,17,7,0,0,0,1,0,0,-3,-4,1,21,5,1,0,0,-1,0,-1,0,-7,4,24,5,0,0,0,1,0,1,3,-2,0,20,8,0,-1,0,-1,0,0,6,-1,0,18,8,0,0,-2,0,-1,-1,4,-4,-1,21,5,1,0,-1,2,0,-1,7,-2,-5,28,5,1,-1,-3,0,-1,-3,6,-29,-3,40,6,0,-1,-2,1,-2,0,17,14,-4,19,18,1,-1,-1,0,-1,0,19,-33,-1,29,24,0,-2,-3,1,-2,-1,21,28,-3,-19,28,-1,-1,0,0,-2,1,25,13,-13,-28,36,0,-3,0,0,-3,2,34,14,1,-22,54,0,-2,1,1,-3,3,42,6,0,-3,69,-1,-3,1,-2,-4,3,42,-25,12,14,76,-1,-3,2,0,-3,3,38,28,-4,1,77,1,-3,1,-1,-4,3,39,-64,12,58,76,1,-1,1,1,-2,2,24,-5,-3,32,63,1,-2,2,1,-1,3,23,-21,0,26,59,0,-1,3,0,-2,3,21,-28,0,28,50,1,-1,1,1,-1,3,14,-4,-1,0,36,1,-1,2,1,-1,1,9,0,-3,-19,16,0,0,0,1,0,1,5,3,-1,-24,-6,1,0,0,1,-1,1,1,3,-1,-26,-30,0,-1,-1,0,0,1,1,8,-2,-35,-55,0,1,0,1,-1,1,-3,15,-3,-57,-82,0,0,-1,1,0,1,-4,48,-3,-76,-100,0,0,-2,1,-1,0,-6,5,-4,-41,-103,1,0,-2,1,0,-1,-8,15,-5,-27,-89,0,1,-1,1,0,0,-5,7,-4,-10,-62,1,0,-1,0,0,-1,-5,-7,0,13,-34,-1,0,0,0,0,0,0,-7,4,25,-8,-1,0,-1,-2,0,0,0,-7,8,34,9,0,0,-1,-1,1,-2,-2,-19,7,61,21,0,0,-2,-1,0,-3,-4,-49,5,90,26,-1,0,-1,-1,1,-3,-6,-19,6,73,32,-1,1,-2,-2,1,-3,-7,-31,12,82,37,0,-1,-1,-2,0,-3,-2,-50,10,97,45,-1,1,2,-3,1,2,-1,-31,14,60,35,-2,2,4,-2,3,2,-24,26,6,-9,-6,0,5,6,0,5,3,-48,10,5,-20,-65,0,6,6,-1,8,1,-78,17,7,-13,-118,-1,5,3,-2,6,0,-72,-13,7,-9,-140,-1,5,1,-1,6,-4,-84,51,12,-63,-151,-1,3,0,1,4,-1,-60,31,-14,-70,-136,-1,3,-5,0,3,-8,-55,38,-15,-76,-122,0,2,0,1,2,-1,-36,49,-12,-93,-95,-1,0,-4,2,1,-4,-14,56,-16,-84,-64,0,0,-1,0,0,0,-5,8,-7,-27,-48,0,0,-1,-1,0,0,-2,-7,1,-10,-41,-1,0,0,1,0,1,-1,42,-2,-38,-34,0,0,2,-1,-1,2,5,-10,1,8,-27,0,0,0,-1,0,2,3,-24,9,33,-23,-1,0,1,-1,-1,1,1,3,4,13,-19,0,0,1,0,0,1,3,-3,3,12,-14,0,0,-1,0,0,0,-1,-13,0,20,-11,0,0,1,0,0,1,2,-1,-2,8,-4,0,0,1,0,0,1,2,4,-1,-1,0,0,0,0,0,0,0,1,2,1,-1,1,0,0,0,0,0,0,-1,0,2,1,2,0,0,0,0,0,0,2,1,0,1,6,0,0,1,0,0,1,3,0,0,-1,9,0,0,0,0,0,0,1,1,1,-1,10,0,0,1,0,0,0,0,-1,0,1,11,0,0,-1,0,0,0,0,-2,0,2,13,0,0,1,0,0,0,1,-1,0,1,18,0,-1,1,0,0,0,3,-1,1,-1,22,0,0,0,0,0,1,2,-1,-1,-1,25,0,0,1,0,0,0,3,-1,-2,-1,25,0,0,1,0,0,1,4,0,-1,-2,26,0,0,1,0,0,1,2,-4,-1,2,23,1,0,1,1,0,0,3,-1,-2,1,20,0,0,0,0,0,0,1,-4,-2,2,17,1,0,1,1,0,0,1,-3,-2,5,11,1,0,-1,1,0,0,-1,-6,-2,7,7,1,0,-1,1,0,-1,-2,-7,-2,9,3,1,0,0,1,0,-1,-1,-7,-3,9,2,1,0,0,1,1,0,-2,-4,-3,6,2,1,0,0,1,-1,0,2,-4,1,3,3,0,0,2,0,0,2,4,-1,1,0,8,0,0,2,0,0,3,8,-1,3,12,13,1,-1,4,-1,-1,4,12,-35,4,43,16,0,0,3,-1,-1,4,11,-19,10,43,14,2,-1,0,2,0,0,6,-30,2,51,22,1,-2,1,1,-3,4,45,-30,3,57,66,1,-2,1,0,-3,3,46,-33,5,52,87,2,-3,1,2,-3,3,51,-9,-6,41,96,1,-3,0,1,-4,3,51,-41,-3,61,97,2,-2,-1,2,-3,1,42,-21,-2,51,92,2,-4,-1,1,-5,1,51,-22,-5,26,96,-1,-3,-1,1,-3,1,44,32,-2,-8,91,1,-3,-2,-1,-4,0,40,-32,1,34,78,-1,-3,-1,0,-3,1,34,-7,-2,31,63,0,-2,-2,1,-3,-1,26,-10,-5,19,46,0,-2,-1,0,-2,0,16,8,-1,-1,27,-1,-1,-1,-1,-1,-1,11,5,-3,-5,12,1,0,0,1,-1,1,7,5,-2,2,3,0,0,-1,1,0,-1,1,-14,-4,16,-8,1,-1,-1,1,-1,0,1,2,-4,-2,-13,0,1,1,1,0,1,1,15,-3,-25,-16,1,0,1,1,0,1,-1,18,-3,-35,-23,0,0,0,0,0,1,-2,19,-2,-39,-28,0,0,0,1,0,1,-2,22,-4,-40,-34,1,0,0,0,0,1,-3,13,-2,-33,-39,0,1,1,1,0,1,-3,17,-4,-31,-39,1,0,-1,1,1,0,-5,12,-3,-33,-40,0,0,0,1,0,0,-2,25,-2,-41,-32,1,0,-1,1,0,-1,-5,13,-3,-30,-26,0,1,0,0,0,0,-1,8,-2,-14,-14,1,0,0,1,0,1,0,-6,-1,1,-5,0,-1,0,0,0,0,2,-2,0,6,3,0,0,1,0,-1,1,3,-12,0,16,6,1,0,1,0,1,0,0,-12,0,17,3,0,0,0,0,-1,0,0,-2,0,4,-3,0,0,-1,0,1,0,-3,-2,1,-2,-12,-1,1,0,0,0,0,-2,5,2,-11,-18,0,0,-1,0,0,-1,-3,6,0,-15,-25,0,0,-2,0,0,-2,-7,12,0,-24,-28,0,0,-2,0,0,-1,-6,15,-1,-26,-28,0,1,-2,1,1,-2,-7,5,-1,-19,-24,0,0,-1,0,0,-2,-5,12,0,-24,-18,-1,0,0,0,0,0,-4,15,1,-23,-13,0,1,0,-1,1,0,-4,1,2,-8,-9]},en5:{hash:"c3db07dbf996501dd5c1b6f6fa07338a49d6ecea5c37f3abba6af6a7456f3458",delta:[-7,5759,15,-20,6234,165,185,-353,193,732,461,0,0,0,0,-1,0,2,-2,0,0,7,0,-1,1,0,0,1,2,1,0,-1,10,0,0,1,0,0,0,3,0,-1,-2,14,1,0,0,0,0,1,3,1,0,-3,13,0,0,1,0,0,0,1,-1,-1,-1,11,-1,0,0,0,0,0,0,1,1,-1,8,0,0,0,-1,0,0,-1,-2,1,0,4,-1,0,-1,0,0,-1,-2,1,1,1,1,0,1,-1,-1,1,-1,-4,-3,1,4,-2,0,0,-1,-1,0,-2,-3,-3,0,3,-2,-1,0,-1,0,0,-1,-2,1,0,-1,-1,1,0,-1,1,0,-2,-2,1,-2,-5,0,0,0,-1,0,0,0,-1,0,-1,-3,0,0,0,-1,-1,0,-1,-2,-1,0,-5,-3,-1,0,1,0,1,0,-5,3,0,-18,-13,0,1,2,-1,1,2,-14,21,0,-36,-27,0,2,4,1,2,3,-22,11,-1,-41,-44,0,2,4,-1,2,3,-32,35,-2,-55,-57,0,1,3,2,2,1,-24,11,-24,-32,-44,-1,1,3,0,1,3,-7,8,-17,-17,-23,0,1,1,2,1,0,-10,11,-18,-15,-17,2,0,0,2,0,0,-7,13,-19,-19,-18,-2,1,-5,0,1,-5,-14,22,-12,-13,-24,3,0,-3,4,1,-4,-12,-15,-21,1,-19,-1,0,0,1,0,0,-1,47,-6,-43,-3,0,0,0,1,0,0,3,26,-4,-30,6,1,0,0,1,-1,0,2,-10,-4,16,13,1,0,0,1,0,0,5,-8,-4,25,23,-1,-1,2,-1,0,3,14,-7,2,21,32,-1,0,-2,-1,0,-3,1,-5,6,8,23,-1,0,-1,-1,0,-2,0,14,7,-11,18,0,0,-1,0,0,-1,-2,1,3,-7,15,0,0,0,1,0,-1,0,3,0,-9,15,0,0,0,-1,0,1,1,14,1,-13,15,0,0,1,1,0,0,2,-10,-2,5,11,0,0,0,0,0,1,2,0,0,2,9,0,0,1,0,0,0,1,2,0,-4,4,1,0,0,0,0,0,1,1,0,-3,2,-1,-1,1,-1,0,1,3,-1,2,-2,1,0,0,0,1,-1,1,1,3,-1,-5,0,0,0,1,0,0,0,1,3,-1,-5,-1,1,0,0,0,0,1,1,-3,-1,3,-2,0,0,0,0,0,0,0,-6,1,7,-2,1,0,0,1,0,1,2,-3,-1,8,-3,0,0,0,-1,0,-1,-1,-13,2,19,-6,0,0,-1,0,0,-1,-1,-18,0,25,-11,1,0,-2,0,0,-2,-3,-13,6,19,-12,-1,0,-2,-2,0,-1,2,-11,12,10,-9,1,0,-2,0,-1,-2,2,1,1,2,-10,-2,0,-4,-2,0,-4,-4,-18,12,24,-10,1,-1,-3,-1,-1,-2,10,-30,0,35,5,0,-1,-1,1,0,-1,9,-5,-2,3,16,0,-1,-2,0,-2,-1,17,18,2,-35,29,0,-1,0,0,-1,1,20,25,5,-41,39,1,-1,0,0,-2,1,21,1,8,-2,39,1,-1,-2,0,-1,-1,14,-33,8,45,31,0,-1,0,-1,-1,0,13,-28,12,49,25,1,-1,-1,0,-1,0,9,-14,14,29,18,0,0,1,0,-1,2,10,-2,9,21,14,1,0,3,-1,0,3,6,-31,7,35,7,0,0,3,0,0,3,3,1,7,7,0,-1,0,2,-1,0,2,2,11,5,-12,-3,0,0,2,0,0,3,2,-3,5,-2,-4,-1,0,2,-1,0,2,0,3,3,-3,-8,0,0,1,0,0,1,-2,-2,3,-1,-11,0,0,0,0,0,0,-1,1,1,-1,-10,0,0,0,0,0,0,-1,-1,1,-2,-9,0,0,0,0,0,1,0,4,1,-6,-10,0,0,0,0,0,-1,-2,5,0,-5,-10,1,0,0,1,0,0,-2,-6,-1,2,-9,0,0,0,1,0,1,5,9,-6,-6,-4,1,0,0,0,0,-1,-4,2,0,-4,-9,0,0,-1,0,0,0,0,3,-1,-1,-7,0,0,-1,1,0,-1,-1,1,-1,1,-6,0,0,1,0,0,1,2,2,-2,-1,-2,0,0,0,0,0,0,0,3,-1,-2,-1,0,0,0,0,0,0,1,1,-1,1,1,0,0,0,1,0,0,2,-2,-2,5,3,0,0,-1,0,0,0,1,-2,-1,6,4,1,0,0,0,0,-1,-1,-1,-1,5,3,0,0,0,1,-1,0,1,-3,-1,5,4,0,0,0,0,1,-1,-4,-1,5,3,3,0,0,0,0,0,0,2,2,-1,2,8,1,0,-1,0,0,0,-1,-6,0,6,9,0,0,0,1,0,-1,-1,0,0,3,10,0,0,0,0,0,0,0,2,0,0,13,0,0,0,0,0,-1,0,-1,2,2,13,0,0,-1,0,0,-1,-2,-3,0,6,12,0,0,0,0,0,0,0,-2,1,7,11,0,0,-1,-1,0,-1,-1,-3,1,7,6,0,0,-1,0,1,-2,-3,-4,1,9,-1,0,0,-1,0,0,-1,-3,-5,0,8,-5,0,0,-2,0,0,-2,-3,-5,0,8,-11,-1,0,-1,0,0,-1,-3,-3,0,6,-14,0,0,-1,0,0,0,-2,-6,1,6,-15,0,0,0,-1,0,-1,-3,-6,1,4,-19,-1,1,-1,-1,0,0,-5,-2,4,-1,-24,-1,0,0,-1,1,0,-8,0,11,-9,-29,0,1,1,-2,0,0,-13,7,21,-3,-36,0,1,1,-2,1,0,-18,-26,36,21,-42,1,0,1,-1,1,0,-18,-3,31,1,-38,-1,1,1,-2,1,0,-18,15,36,-32,-35,0,1,0,-2,2,-1,-25,29,33,-43,-31,0,0,0,0,0,-1,-7,4,14,-15,-13,0,1,-2,-1,0,-2,-10,-9,12,14,-7,0,0,-1,-1,1,-2,-7,-13,8,21,-4,-1,0,-1,0,0,-2,-5,-3,0,17,-1,0,0,-1,-1,0,0,-2,-16,1,26,1,0,0,-1,0,0,-2,-2,-10,1,22,-2,-1,0,0,-1,0,0,-1,-5,2,13,-3,0,0,0,0,0,0,0,-2,1,7,-4,-1,0,1,-1,0,1,3,1,3,5,-5,-1,0,1,-1,0,2,4,-5,3,8,-9,0,0,0,-1,-1,1,2,1,5,8,-13,-1,-1,1,0,0,1,4,-6,0,13,-16,0,0,0,0,-1,1,5,-2,-1,14,-17,0,0,1,0,0,1,3,-13,1,21,-18,0,0,0,0,0,1,4,-2,-3,13,-12,0,0,1,0,-1,2,8,-1,-4,3,0,-1,-1,1,0,0,2,10,15,-6,-11,13,-1,0,1,0,-1,2,12,4,-12,6,29,1,-1,2,1,-1,3,25,-22,-19,36,45,1,-1,1,1,-1,1,17,-15,-21,37,47,1,-1,0,3,-1,1,17,-12,-26,14,47,0,0,0,2,-1,1,20,27,-28,-28,50,2,-1,1,3,-1,1,19,16,-26,-27,46,1,-1,-1,3,-1,0,14,4,-27,-11,34,2,-1,0,3,0,0,10,2,-24,-3,24,1,0,1,1,-1,1,9,-4,-12,5,16,1,0,0,1,0,2,7,-2,-7,3,11,0,-1,1,1,-1,1,4,2,-2,0,5,0,0,0,0,0,0,1,-5,-1,5,1,0,0,0,-1,0,-1,0,-1,2,3,1,0,0,-1,0,0,0,1,-1,2,1,3,0,0,0,0,0,0,1,-2,1,3,3,0,0,-1,0,0,-1,-1,-2,0,5,2,1,0,-1,0,0,-2,-1,-7,-1,11,2,0,0,-1,1,0,0,1,-7,-1,10,3,0,0,0,0,0,-1,0,0,0,2,3,0,0,0,0,0,0,2,2,-1,-2,3,0,0,0,0,0,0,1,0,0,-3,2,0,0,-1,0,-1,0,1,3,-1,-3,1,0,0,0,0,0,0,1,0,0,-2,-1,1,-1,-1,0,0,-1,1,-2,-1,0,0,0,0,0,0,0,-1,1,2,-1,-6,1,0,0,-1,0,0,0,2,4,-2,-10,3,0,0,-1,0,-1,-1,2,3,-1,-14,4,0,0,-1,1,0,-1,1,10,-1,-23,5,0,-1,-1,0,0,0,5,12,-2,-28,8,1,0,-1,0,0,-2,0,9,-3,-30,1,0,0,-2,1,0,-1,-6,21,-7,-50,-9,1,1,-2,2,1,-4,-14,39,-20,-83,-23,1,2,-2,3,2,-3,-21,55,-29,-127,-36,0,1,0,4,2,-1,-22,100,-48,-182,-46,0,3,3,5,3,3,-31,95,-63,-181,-62,0,2,-2,3,2,-4,-31,67,-52,-119,-69,0,1,0,2,2,-1,-24,-4,-41,-34,-63,3,1,-3,3,1,-3,-24,12,-26,-33,-58,3,1,1,5,1,1,-11,39,-21,-58,-40,2,0,1,1,0,1,1,3,-8,-35,-24,4,0,1,5,0,1,-4,10,-12,-22,-22,4,0,-1,4,0,-1,-3,-15,-15,-3,-19,3,0,0,2,0,1,0,-3,-7,-9,-13,1,0,-1,2,-1,-1,-1,4,-6,-20,-12,1,0,-1,1,0,-2,-3,3,-6,-21,-8,0,0,-1,0,0,-1,1,7,2,-22,-2,-1,0,0,-1,0,1,3,4,3,-17,4,0,-1,0,0,0,-1,1,9,1,-14,4,0,0,0,0,0,1,3,-4,1,-1,8,-1,0,1,-1,0,1,3,2,2,-4,8,0,0,0,0,0,0,1,6,0,-12,7,-1,0,-1,0,0,-1,2,15,-1,-21,8,1,0,0,0,0,0,2,4,-3,-13,8,0,0,1,1,-1,1,2,7,-2,-10,10,0,0,0,0,0,0,1,2,-2,-4,7,0,0,0,0,1,0,-1,-3,0,7,7,0,0,1,0,0,0,0,-8,1,20,7,0,0,0,0,0,0,-1,-19,1,31,5,0,0,0,0,0,0,-3,-8,3,24,1,0,0,0,0,0,-1,-4,-3,1,16,-3,0,1,0,0,1,0,-3,-3,1,12,-4,-2,0,-1,-1,0,0,-1,9,1,0,-6,-1,0,-1,-1,0,-2,-3,11,6,-9,-9,0,0,-1,0,-1,0,1,14,2,-16,-8,0,0,-3,2,1,-3,-4,18,2,-40,-1,-3,-2,-2,-1,-2,-1,21,63,3,-50,36,0,-2,4,-3,-3,5,38,-56,40,52,72,-1,-1,2,-3,-2,3,36,-29,45,55,89,0,-3,6,-1,-3,8,46,-3,39,13,110,0,-2,5,-3,-3,6,45,3,55,13,126,-2,-4,3,-6,-4,6,52,-35,79,82,131,-2,-2,1,-6,-2,1,28,-92,65,182,106,-2,-1,4,-6,-1,3,20,-126,39,255,80,-2,-1,5,-4,-1,5,12,-144,12,284,56,-1,1,4,-2,1,3,1,-130,-14,231,33,-2,0,3,-2,1,2,0,-19,-14,96,19,-2,0,2,-1,0,2,-1,-12,-9,27,8,-2,1,2,-2,0,2,-1,27,-4,-13,1,-1,0,2,-2,0,3,4,2,0,-3,-2,-2,0,2,-2,0,2,4,7,4,0,-10,0,0,0,-1,0,1,1,4,7,2,-19,0,0,0,-1,0,0,-3,-6,7,5,-29,0,0,-1,-1,0,0,-7,13,9,-8,-35,0,0,0,0,0,-1,-6,-4,4,-6,-34,0,1,-1,0,1,0,-7,15,2,-23,-32,0,0,-1,0,0,-1,-8,14,-2,-26,-30,2,1,0,2,1,-1,-9,6,-5,-19,-27,1,0,-2,2,0,-2,-11,12,-5,-18,-20]},en6:{hash:"17971e223d1f6de6ca1c0cebb39104cf08b4ee86320a1c069c0c9846d5cf1676",delta:[-9,5679,-179,-19,6140,-38,95,-150,179,290,274,0,-1,0,0,0,0,2,21,-7,-26,19,0,0,-1,1,0,-2,1,10,-8,-22,32,-1,0,-1,-1,0,-1,-1,18,-8,-20,37,0,0,0,0,1,-2,-4,3,-12,-11,39,0,1,1,1,1,0,-7,20,-22,-17,31,1,2,1,1,2,-1,-16,3,-35,-32,14,-1,2,2,3,3,0,-26,74,-52,-105,-9,0,2,1,3,3,-1,-37,70,-62,-93,-33,4,2,-2,5,2,-4,-33,-21,-53,0,-47,2,3,1,5,4,-3,-48,5,-62,-15,-65,2,2,2,6,2,0,-42,60,-65,-76,-68,-3,1,0,-2,2,-2,-32,31,-32,-51,-55,-1,1,4,-1,2,3,-18,-8,-16,1,-40,2,1,-2,3,0,-2,-18,-8,-15,-3,-38,-1,0,-4,0,1,-5,-19,31,-8,-43,-40,2,1,-1,2,0,-1,-7,12,-3,-41,-33,1,0,-3,1,1,-4,-13,9,5,-33,-30,4,0,-1,4,-1,0,3,11,-3,-38,-12,0,-1,2,1,0,2,13,14,11,-48,8,0,0,0,0,-1,2,14,26,12,-53,16,-1,0,2,-1,0,2,10,8,16,-31,15,-3,-1,0,-4,-1,1,10,2,23,-14,14,-2,0,1,-1,0,1,7,4,15,-11,10,-3,0,0,-2,0,0,1,11,12,-16,-1,-4,0,0,-4,0,1,0,11,12,-17,-7,-3,0,1,-2,0,1,-2,13,5,-13,-14,-1,0,-1,-2,0,-1,-6,3,3,-2,-21,-2,0,0,-1,0,0,-1,1,0,7,-21,-2,0,0,-1,0,0,-1,-2,1,13,-22,0,0,-2,0,0,-1,-5,-13,1,19,-25,0,0,0,-1,0,0,-2,-1,3,6,-23,0,1,0,0,0,0,-1,6,4,-6,-17,0,0,-1,0,0,0,0,-2,4,-1,-13,0,0,0,0,0,0,0,-2,4,1,-7,1,0,0,0,0,0,1,-2,4,0,-2,0,0,0,0,0,1,1,-3,3,2,3,1,0,1,1,0,0,2,-5,2,5,7,0,0,0,0,0,0,0,-4,1,9,10,1,0,0,0,0,0,2,-21,0,21,16,0,-1,0,0,0,-1,0,-8,-3,12,18,1,0,-1,1,0,-1,1,-7,-3,10,24,1,0,0,0,0,0,5,-20,-1,20,34,1,0,1,1,-1,0,8,-17,5,33,51,1,-1,1,-1,-1,2,30,-56,16,66,81,0,-2,3,-1,-2,4,33,-36,22,63,99,-1,-2,2,-3,-2,4,45,-50,34,97,117,0,-2,4,-4,-3,6,54,-108,51,176,132,-1,-3,6,-5,-4,8,60,-125,55,191,125,0,-2,1,-1,-2,1,28,-44,34,115,85,-1,-2,1,-3,-2,3,27,-51,46,89,62,-2,-1,1,-3,-1,1,14,-30,42,65,39,-2,0,1,-2,-1,1,8,-6,31,30,20,-2,-1,0,-3,0,0,4,4,27,-4,7,-3,0,0,-2,0,0,0,44,16,-49,-6,-2,0,-2,-1,0,-1,-3,37,7,-56,-20,-2,0,-2,-1,0,-2,-7,29,5,-42,-33,0,0,-1,-1,0,-1,-4,20,5,-28,-46,-1,1,-2,0,0,-1,-7,12,2,-19,-63,1,0,-2,1,0,-1,-7,10,-4,-16,-78,1,0,-3,1,-1,-1,-9,2,-6,-9,-91,1,0,-2,2,0,-1,-9,0,-9,-3,-94,3,1,-2,2,0,-1,-8,-11,-9,2,-87,1,0,-3,2,0,-2,-8,10,-10,-10,-71,2,0,-2,1,0,0,-3,-12,-4,2,-52,1,0,-1,0,0,-2,-5,1,-5,-3,-35,0,0,-1,1,0,0,0,2,-1,-4,-18,1,0,0,-1,0,0,0,-6,2,4,-5,-1,0,1,0,-1,1,3,-3,4,7,2,1,0,0,-1,0,1,1,-5,5,9,6,0,0,1,0,0,1,1,-4,4,9,7,0,0,1,0,1,0,1,-2,2,7,6,0,0,0,0,0,0,-2,-5,1,8,4,1,0,1,0,0,0,-1,0,1,5,4,0,0,-1,1,0,0,-1,-1,-1,3,3,0,0,-1,-1,0,-1,-3,7,0,-3,3,1,0,-1,1,0,-2,-2,-2,0,8,3,0,0,-2,0,0,-2,0,-9,-1,20,5,1,-1,-2,0,0,-3,-3,-11,0,22,5,1,0,-2,1,0,-2,1,-3,-3,24,10,2,0,-2,1,-1,-2,1,-27,-3,33,15,0,0,0,0,0,0,0,5,-7,1,18,0,0,3,0,1,2,-2,17,-16,-18,16,1,2,3,2,2,2,-16,-4,-30,-20,1,4,3,5,6,3,2,-24,42,-45,-86,-18,2,3,0,6,5,-2,-49,97,-77,-166,-57,1,4,-3,6,4,-7,-67,100,-73,-172,-93,2,3,-3,6,4,-7,-67,55,-79,-105,-98,1,1,0,2,3,-3,-39,21,-43,-38,-73,-1,2,-2,0,1,-3,-31,2,-25,1,-55,1,0,1,0,1,1,-8,-2,-15,21,-36,2,0,-1,2,0,-1,-8,-12,-8,36,-37,2,0,-2,1,0,-1,-3,-16,-3,37,-38,1,0,-2,1,-1,-1,-1,5,-1,23,-34,2,0,3,1,0,4,14,-17,-4,35,-15,3,-1,3,1,-1,5,19,-13,5,34,-8,3,0,1,2,-1,3,8,-10,5,11,-15,3,0,2,3,0,2,5,27,9,-34,-23,2,0,0,2,0,1,-5,23,3,-42,-30,3,1,0,2,0,-1,-8,10,3,-27,-32,1,0,-1,0,1,0,-6,8,3,-14,-23,1,0,1,1,0,1,2,-3,-1,9,-8,0,0,1,-1,-1,1,5,-33,2,40,3,-1,-1,0,0,0,0,5,-20,1,31,4,0,0,-1,-1,0,0,1,-3,-2,4,0,-1,0,1,0,0,1,1,5,5,-14,-1,1,0,0,1,0,0,-1,10,-3,-20,-4,2,1,0,3,0,0,-4,5,-7,-13,-5,0,0,0,0,0,0,0,1,-3,-5,-1,-1,-1,0,-1,0,0,3,1,2,2,6,-1,0,1,-1,0,1,5,-8,-1,10,6,1,0,-1,0,0,-1,-1,-4,1,6,3,0,0,2,1,-1,2,6,5,0,-11,7,1,0,1,2,1,1,0,16,-4,-23,1,1,0,1,0,0,1,-1,3,-2,-13,0,0,0,0,1,0,0,-1,3,-4,-6,1,-1,0,0,-1,0,0,1,-1,-1,4,6,0,0,-1,-1,0,-1,2,-18,2,21,10,-1,0,0,0,0,0,2,-8,2,9,10,0,0,0,-1,0,0,0,11,1,-16,6,0,0,-1,1,0,-2,-5,12,-3,-24,-2,1,0,-1,1,0,-1,-9,7,-6,-17,-5,1,0,-1,1,0,-1,-4,2,-6,-5,1,0,0,0,0,0,-1,0,-3,-7,9,8,-1,0,-1,0,0,-1,1,-20,-7,23,12,0,0,-1,0,0,-1,0,-3,-4,9,13,-1,0,0,0,0,-1,0,5,-5,-8,10,0,0,-1,0,1,-2,-6,8,-6,-16,3,-1,0,-1,0,0,-1,-8,10,-7,-21,-3,0,1,-4,1,1,-5,-15,12,-10,-29,-7,-1,0,-2,0,0,-3,-6,23,-6,-40,0,-1,0,-1,1,0,-2,-6,10,-9,-31,7,0,0,0,0,0,0,5,12,-3,-25,20,-1,-1,0,0,-1,0,9,3,0,-11,29,0,0,0,0,0,0,12,-11,9,6,39,-1,-2,-1,-2,-2,1,27,-7,26,12,59,-1,-1,1,-2,-2,2,33,-20,31,48,81,-1,-2,3,-3,-3,6,54,-78,42,92,103,0,-3,4,-1,-2,6,49,-11,36,75,107,1,-2,4,-3,-4,7,58,-92,63,131,106,-1,-3,1,-3,-3,3,41,-62,57,126,82,-3,-2,0,-6,-3,2,31,-45,57,85,52,-1,-1,-1,-3,-1,-1,13,-10,39,48,21,-3,-1,-1,-4,-1,0,10,-23,36,53,5,-3,-1,-1,-4,-1,0,4,-28,27,56,-9,-2,0,-1,-3,-1,-1,0,-11,20,27,-19,-1,0,1,-1,1,2,-1,20,7,-11,-26,-1,1,0,-1,0,0,-6,5,2,-13,-32,-1,0,1,0,1,1,-7,14,-2,-15,-34,0,1,0,0,0,0,-5,2,-2,-6,-29,-1,0,0,-1,0,0,-3,2,-1,-1,-22,0,0,0,0,0,0,-2,0,-1,1,-15,0,0,0,0,0,0,0,3,-1,-2,-6,0,0,-1,0,0,0,1,1,0,-2,-2,0,0,0,0,0,-1,2,4,0,-5,0,0,-1,-1,0,-1,0,1,3,-1,-5,0,0,0,0,0,0,0,-1,2,0,-3,-1,0,1,-1,0,1,-1,-3,1,-1,-2,-4]},zh1:{hash:"d233ba18868fb93467c77b027c14e9072ab8e51448534fbac001173cf9866d3f",delta:[-21,5684,-192,-36,6161,-122,-42,-166,223,-187,-2813,0,0,0,0,0,0,1,2,0,-3,6,-1,0,1,0,0,0,2,6,1,-11,26,0,0,1,0,0,0,6,9,-1,-16,42,-1,0,1,0,0,0,7,10,-3,-20,56,0,0,3,0,1,2,10,15,-4,-40,94,0,0,4,1,1,3,7,-1,-5,-33,130,2,2,10,1,1,6,9,-14,-6,-21,152,2,2,11,1,3,9,-14,-22,2,5,130,0,5,9,0,5,4,-61,16,10,-106,58,-3,4,8,0,5,7,-53,40,14,-75,-17,-6,3,0,-2,3,-1,-64,164,-31,-351,-74,0,2,0,1,2,0,-15,-8,-23,10,-5,1,1,-2,1,1,-1,-17,15,-15,7,-67,1,2,-4,1,1,-4,-21,18,-12,21,-76,3,1,-2,1,1,-2,-14,20,-7,45,-71,2,0,-2,0,1,-2,-6,11,-3,10,-56,1,0,-3,1,0,-3,-6,9,3,-11,-38,1,0,-6,0,-1,-6,-13,3,7,-18,-59,-1,-1,-4,-1,-1,-2,-1,0,0,-22,-91,0,-1,-10,0,0,-10,-24,-39,9,105,-74,1,0,-4,1,0,-6,-10,-11,2,48,-20,0,0,-2,0,0,-2,-3,-1,1,26,43,0,0,2,1,0,1,7,1,2,6,64,0,0,1,0,0,1,3,-7,1,18,32,0,0,1,0,0,2,2,-5,0,3,-12,0,0,0,0,-1,1,1,-5,1,-12,3,0,0,1,0,0,1,3,-6,2,-16,15,0,0,1,-1,0,0,0,-8,2,-8,16,-1,0,2,0,1,2,4,-2,0,-23,30,0,0,4,-1,0,2,5,0,1,-31,63,-2,0,4,0,0,3,13,-11,7,-49,110,-3,0,6,-2,0,4,15,-6,13,-64,101,-5,-1,2,-3,-1,2,7,-4,22,-103,75,-4,0,0,-2,0,1,1,1,23,-132,64,-6,-1,0,-3,-1,-1,-1,20,28,-205,43,-4,-1,-5,0,-1,-5,-2,-15,19,-108,28,-3,-1,-3,-1,-1,-2,2,-27,12,-76,-22,-2,-1,-4,0,-1,-3,14,-23,3,-27,-18,3,-4,4,6,-4,8,80,-58,-12,40,65,0,-4,0,0,-5,3,64,-81,1,84,22,1,-3,3,2,-4,9,60,-17,-8,29,-18,2,-4,0,2,-4,6,40,-28,-8,52,-101,-1,-2,-3,0,-4,4,28,14,-4,9,-129,2,-2,-2,1,-2,0,10,-27,-1,121,-115,-3,-1,-1,-2,-1,1,3,1,-1,112,-84,-1,1,-1,-2,0,-1,-3,-16,2,152,-47,-2,0,2,-3,1,2,-5,38,3,38,-6,-1,1,2,-2,1,2,-2,20,-5,52,20,0,1,3,-1,1,2,-3,4,-2,65,25,1,0,2,-2,1,1,-2,16,-5,41,31,1,1,1,0,0,0,3,14,-6,48,59,2,0,2,-1,1,0,5,32,-5,14,76,4,0,0,1,0,-1,5,-16,-8,114,29,5,0,-1,1,0,-2,3,-21,-6,117,5,4,-1,-3,1,-1,-3,2,-14,-2,102,-3,3,0,-2,2,0,-3,2,-25,-3,102,0,3,-1,-2,-1,-1,-3,3,-1,-3,41,-4,1,0,-3,0,0,-3,1,1,0,7,-4,0,-1,-1,0,-1,-2,3,-9,0,20,31,1,0,1,1,1,0,-1,-10,2,28,50,0,1,2,0,1,0,-9,-12,15,51,110,2,2,4,1,2,0,-26,-43,34,134,115,1,3,4,0,4,-2,-62,2,82,27,77,0,2,0,0,3,-5,-54,29,83,-25,68,0,2,0,-2,2,-1,-45,117,60,-236,12,0,1,-1,1,1,-1,-27,55,48,-73,-6,4,1,3,2,0,5,-9,48,24,-76,30,2,-1,1,0,-1,3,-1,14,17,39,-81,2,0,-1,0,0,4,-1,18,6,11,-138,2,0,-3,-1,-2,-1,-7,-7,11,27,-172,2,-1,-5,1,0,-1,-15,-7,7,24,-201,0,0,-1,-1,-1,2,-3,-13,4,36,-106,2,0,-2,0,-1,-1,-1,-21,-4,58,-44,0,0,0,1,0,0,4,-10,-5,20,12,1,0,1,1,0,1,4,-10,-8,15,49,1,0,2,1,0,1,6,-10,-2,4,46,1,0,2,2,1,1,3,-3,-4,-22,29,0,0,1,1,0,1,6,-5,-1,-19,31,1,0,1,2,0,2,3,-10,-3,-24,2,0,0,1,1,0,1,0,-6,-1,-26,-27,0,0,-1,1,0,1,-3,-4,1,-35,-52,0,0,0,0,-1,1,-2,-4,-1,-29,-55,0,0,-1,0,0,0,-3,3,0,-45,-58,-1,0,0,0,0,1,0,1,1,-23,-30,-2,0,0,-1,0,-1,-3,0,5,-15,-23,-1,0,-1,-1,0,0,-2,-4,4,-12,-14,-1,-1,-1,-1,0,-2,-2,-7,5,-5,3,-1,0,0,-1,0,-1,1,2,4,-13,9,-1,0,0,-1,0,0,3,0,1,-13,18,-1,0,1,0,0,0,3,1,1,-11,32,-2,0,1,-1,0,0,4,2,0,-17,62,-1,0,0,-2,0,-1,5,2,-1,-13,68,-2,-1,1,0,0,1,6,0,-3,-5,71,-2,0,1,-2,0,-1,7,-2,-2,13,95,-3,0,2,-2,0,-2,7,-10,2,22,158,-3,0,1,-2,0,-2,7,-25,1,34,139,-4,-1,1,-3,0,-3,17,-6,1,13,196,-6,-1,2,-3,0,-1,18,-23,-1,18,171,-7,-1,1,-5,0,-4,29,-53,-22,64,203,-6,-1,-1,-3,-2,-2,38,-74,-36,101,106,-6,-2,-1,-2,-2,1,49,-49,-55,56,95,-5,-2,1,-2,-2,3,47,2,-64,-60,31,-7,-3,-1,-3,-4,3,46,49,-70,-123,-67,-1,-2,-2,0,-2,4,20,55,-45,-184,-153,0,0,-3,1,-1,3,2,39,-29,-123,-196,3,0,-2,3,-1,2,-6,32,-22,-106,-203,4,0,-3,3,-1,2,-9,71,-22,-163,-211,5,0,0,3,1,2,-9,41,-17,-88,-144,5,0,0,4,-1,2,3,22,-11,-40,-34,6,1,2,4,2,0,-7,19,-17,-13,7,6,1,2,4,1,0,-1,30,-9,-38,76,4,1,3,2,1,-1,-1,8,-12,19,105,4,2,4,2,3,0,-9,12,-35,17,117,1,3,5,-3,3,0,-23,25,-65,19,143,4,3,6,1,4,0,-22,4,-69,37,173,4,4,3,-2,4,0,-51,-39,-70,117,72,4,3,5,-1,3,1,-34,-13,-61,69,4,2,3,2,-6,3,2,-41,-24,-35,130,-80,3,1,1,-2,0,4,-11,11,-14,83,-74,4,1,-2,-2,0,2,-12,36,-12,45,-169,4,0,-1,-1,-1,7,-6,20,4,80,-244,5,1,-4,0,-1,1,-15,19,-1,47,-281,4,0,-4,2,-2,5,-12,21,4,43,-264,4,-1,-4,2,-2,3,-7,1,10,86,-252,3,-1,-5,2,-1,0,-10,-4,13,61,-259,1,0,-3,1,-2,2,-2,26,19,-17,-208,1,0,-3,1,-1,-1,-8,7,12,-1,-131,-1,-1,0,0,0,1,2,2,10,-17,-33,0,0,0,0,0,1,-1,-4,7,-18,3,-2,0,2,-1,-1,1,4,-8,6,-4,34,0,0,0,-1,1,1,1,-16,4,10,33,-1,0,2,-1,0,1,3,-6,4,-26,57,0,0,1,1,0,0,2,1,1,-31,43,0,0,0,0,0,-1,0,4,0,-33,30,0,0,0,1,0,0,0,5,-2,-43,26,0,0,1,0,0,0,3,4,0,-47,40,-1,0,1,1,1,-2,1,-4,-1,-39,77,-2,0,3,0,1,-1,7,-10,1,-44,163,-3,0,3,-1,1,-2,14,-8,6,-74,250,-6,0,7,-2,2,1,20,-10,12,-103,305,-8,0,5,-4,2,-1,13,0,10,-142,234,-10,0,4,-2,1,0,14,23,4,-243,197,-10,0,3,-3,0,2,6,7,10,-210,85,-9,0,1,-2,0,4,4,-25,10,-194,-34,-6,-1,-1,-1,-1,4,-2,-33,4,-134,-151,-3,-1,-5,1,-2,1,-9,-20,-11,-90,-284,3,-1,-8,7,-2,0,-7,-49,-15,14,-341,2,-1,-6,3,-3,-1,3,-3,-5,-11,-284,4,-2,-6,5,-2,-2,14,13,14,-4,-156,1,-2,-3,3,-3,-3,34,45,31,-43,49,3,-3,1,2,-2,-2,43,21,48,36,160,1,-3,3,2,-2,-1,63,-55,75,236,283,1,-3,3,1,-2,-4,47,-77,67,278,289,1,-2,3,0,-1,-1,33,-62,49,257,210,0,0,2,-1,0,1,13,-26,28,170,74,0,0,-1,-1,0,0,-2,-2,13,84,-24,0,0,-1,-2,0,1,-9,6,-9,27,-84,0,1,-3,-1,0,-1,-15,35,-9,-53,-127,-1,1,-3,-2,1,-1,-15,28,-16,-21,-110,1,0,-2,0,0,-2,-12,17,-11,-4,-80,1,1,-1,0,1,-2,-9,12,-8,5,-33,1,0,0,0,0,-1,-3,11,-5,-4,-6,1,0,-1,0,0,-1,-3,3,-6,3,3,0,0,0,0,1,-1,-4,5,-4,-12,3]},zh2:{hash:"d8ec333152641a77c3a4a1b000ba62b71ca27e0d0d1345f7dbac804bb4ea6b52",delta:[-1,5612,-28,-6,6050,87,408,-136,110,-1171,-2487,0,0,0,0,-1,0,1,-2,1,4,2,0,0,0,0,0,1,2,2,1,0,8,0,0,0,0,0,0,2,0,0,3,9,0,0,0,0,0,0,1,0,0,-1,4,0,0,0,0,0,0,1,1,1,-1,4,0,0,0,0,0,0,1,1,1,2,3,0,0,0,0,0,0,1,1,0,0,5,0,0,0,0,0,1,0,1,1,0,3,0,0,0,-1,0,0,1,3,0,-2,4,0,0,1,1,0,1,2,10,0,-18,6,0,0,0,0,0,1,1,4,0,-6,8,0,0,1,0,0,0,2,7,-2,-17,17,1,0,0,1,0,1,3,15,-1,-26,35,1,0,2,1,0,1,2,15,-3,-27,32,1,0,3,1,0,4,6,16,-3,-20,76,1,0,2,2,0,1,4,10,-6,-12,76,1,1,1,1,1,1,2,11,-5,-16,64,2,0,1,2,0,1,2,22,-6,-39,56,1,0,1,2,0,1,2,28,-8,-49,40,2,1,0,1,1,-1,-2,19,-6,-45,42,3,0,-1,2,1,-2,-8,2,-10,-6,10,3,2,-1,2,1,-3,-16,31,-20,-69,-30,1,2,-1,-1,3,0,-33,75,-43,-146,-92,1,4,3,1,3,4,-46,60,-76,-110,-109,1,3,-2,-1,3,0,-58,13,-84,46,-114,0,2,2,-1,1,2,-18,0,-23,39,-3,-1,0,2,-2,1,1,4,-14,-19,65,74,2,1,0,0,1,-2,-3,-19,12,48,50,-2,0,-2,-3,1,-3,-3,5,0,20,0,2,0,-2,1,0,-1,-6,19,-17,0,-66,4,0,-4,3,0,-4,-11,-29,-31,99,-72,4,0,-4,4,0,-4,-13,-3,-23,11,-81,5,0,-4,5,0,-5,-16,-8,-20,27,-83,4,1,-3,4,0,-2,-12,18,-8,-28,-88,3,0,-3,4,0,-2,-9,19,-5,-14,-56,2,-1,-2,2,-1,-2,-5,11,-3,-4,-29,2,0,-3,1,0,-2,-5,2,-3,17,-30,1,0,-1,1,0,0,-2,2,0,8,-14,0,0,-1,0,0,-1,-1,0,2,3,-17,-1,0,-1,0,0,-1,-5,1,2,-3,-25,0,0,-2,0,0,-1,-4,0,1,-3,-27,-1,0,-1,-1,-1,-1,-2,2,-1,-14,-18,0,0,-1,0,0,-1,-3,0,1,-11,-13,-1,0,-1,-1,0,0,-1,3,0,-15,-12,-1,0,0,-1,0,0,0,2,1,-10,1,-1,0,0,-1,0,-1,1,-2,-1,-11,5,-2,-1,0,-2,0,1,2,-9,1,2,13,-1,0,1,-1,0,0,3,1,2,-23,19,-2,0,1,-2,0,0,3,9,2,-43,36,-2,0,2,-2,0,1,7,1,2,-29,62,-3,0,3,-1,0,2,9,12,4,-49,85,-3,0,4,-2,1,1,11,17,6,-67,126,-4,0,5,-1,0,2,15,9,3,-68,180,-3,0,6,-1,1,3,14,-15,-2,-29,198,-5,-1,6,-2,1,3,12,-8,1,-40,200,-4,0,5,-1,0,3,11,-21,-5,13,176,-6,0,3,-3,0,1,9,-9,-7,56,153,-4,-1,6,0,0,5,8,-43,1,70,82,-4,0,1,-1,-1,0,12,-43,26,122,82,-4,-2,-1,-2,-1,-1,24,-4,65,24,42,-2,-3,1,-1,-4,0,57,17,76,-29,95,0,-6,-2,0,-6,-1,84,0,152,10,188,-1,-5,-3,-1,-5,-2,51,-97,81,164,80,-2,-2,-2,-1,-2,1,13,-69,42,101,-55,-4,0,-3,-3,-2,1,-2,-7,14,-10,-120,-1,0,-4,-2,0,-1,-14,3,0,-31,-176,0,0,-5,-1,-1,-2,-11,-9,5,-34,-207,2,1,-4,0,0,-1,-22,13,-14,-94,-184,3,1,-3,1,1,-1,-16,6,-18,-87,-128,2,1,-3,1,1,-3,-20,3,-15,-108,-80,1,1,-1,0,2,-1,-17,13,-26,-138,-59,0,2,-1,0,1,-2,-22,-25,-36,-60,-81,1,2,-2,0,2,-2,-32,-26,-58,-45,-147,-1,2,-3,0,2,-1,-36,-33,-62,-19,-175,1,2,-3,1,2,-1,-33,-27,-62,-8,-171,4,2,-2,4,1,1,-24,-51,-38,26,-126,2,0,1,2,-1,3,-3,-9,-29,-8,-92,3,1,-1,2,0,1,-2,-14,-2,6,-32,1,0,2,0,0,4,7,0,1,2,7,1,0,1,0,0,1,2,12,20,22,58,-1,-1,3,-2,0,2,15,42,-1,-10,89,0,1,2,1,0,1,0,31,9,-2,82,-1,-1,2,1,0,-1,10,43,3,-10,126,0,0,0,2,0,0,10,30,9,-5,97,0,0,0,0,0,-1,4,13,14,7,35,0,-1,-2,0,-1,-1,4,11,14,21,-14,-1,0,-1,1,0,-1,3,4,13,15,-22,0,0,-1,-1,-1,0,4,8,11,16,-15,-1,-1,-1,-1,0,-1,3,8,10,11,-5,0,0,-1,0,0,-1,3,7,7,13,9,0,0,-1,0,0,-1,2,3,4,16,17,-1,0,1,-1,0,0,4,1,1,17,22,0,0,0,0,0,-1,0,3,0,5,20,0,0,-1,0,0,-1,-1,2,-4,4,13,0,0,0,-1,0,0,-2,2,-2,1,10,0,0,-1,0,1,-1,-3,1,-4,3,12,0,0,-1,0,0,-1,-2,3,-3,2,-4,0,0,0,0,0,0,-1,1,-2,6,5,0,0,0,0,0,0,1,1,-3,2,8,0,0,1,0,0,0,-1,3,-4,-6,4,0,0,0,1,0,1,1,3,-7,-10,9,1,0,2,0,0,1,0,-1,-8,-8,8,0,1,1,0,0,2,0,-6,-10,-5,2,-1,0,2,0,0,2,-2,-12,-11,-1,-9,0,0,2,-1,0,3,-1,-14,-11,-2,-25,0,1,1,-1,0,3,-6,-18,-15,0,-62,1,0,0,0,0,2,-5,-17,-10,11,-100,0,1,1,-1,0,4,-1,-7,-7,20,-106,1,0,0,0,0,1,0,7,-4,13,-86,1,0,1,1,0,1,2,13,-5,27,-45,1,0,1,0,0,0,8,20,-1,32,30,2,-1,3,3,0,0,15,27,-6,25,143,3,-1,3,1,0,0,18,28,-3,16,163,2,0,2,0,1,-1,16,14,12,22,137,1,-2,3,-1,-1,-1,26,10,30,2,136,1,-2,2,-1,-2,0,40,-6,51,-7,137,0,-3,2,-1,-2,1,42,-44,57,103,139,2,-2,0,0,-3,0,31,-97,51,185,102,-1,-2,-1,0,-2,0,19,-41,45,73,51,-1,-1,-1,0,-1,1,3,-7,29,25,-6,-1,-1,-1,-1,-1,1,8,10,14,12,8,0,0,1,1,-1,2,-1,37,3,-41,-14,0,1,2,1,1,2,-4,44,-10,-72,7,0,1,1,1,1,2,-5,53,-13,-91,16,1,1,0,1,1,-1,-12,40,-20,-60,-12,1,2,1,-1,2,0,-20,54,-22,-88,-45,-1,2,-1,-2,3,-1,-33,40,-47,-56,-83,1,4,2,1,3,4,-51,0,-83,2,-114,1,3,-2,0,2,-1,-48,20,-67,31,-93,-1,1,3,-2,1,3,-15,6,-29,-8,-22,1,1,-4,-1,1,-4,-12,-13,-8,71,17,-1,-1,-1,-1,0,-2,6,38,-3,-70,48,1,0,-4,0,0,-5,-7,-19,17,37,57,0,0,-3,0,0,-4,-1,25,-5,-24,-38,2,0,-5,2,0,-6,-5,14,-8,-2,-17,5,0,-5,5,0,-5,-11,9,-16,-9,-55,5,0,-3,4,0,-3,-10,11,-15,-12,-73,5,0,-2,4,0,-2,-8,11,-12,-24,-72,4,-1,-2,4,0,-1,-6,7,-10,-2,-71,3,1,-2,3,-1,-1,-8,2,-7,4,-49,2,-1,0,2,0,1,0,-4,-5,20,-35,0,0,-1,1,0,-1,-1,0,-3,0,-15,1,1,-1,0,0,-1,-4,-9,-2,21,-23,0,0,0,0,0,1,0,-3,0,11,-21,-1,0,0,-1,0,0,-1,-1,3,-5,-9,-1,-1,0,0,-1,1,3,2,2,-14,3,-1,0,0,-1,0,0,0,2,2,-26,-5,-1,0,1,-1,0,1,2,2,3,-21,1,0,0,0,-1,0,-1,-1,-2,1,-6,0,-1,0,0,-1,0,0,0,2,1,-15,13,-2,0,0,-1,0,1,0,4,2,-14,12,-1,0,1,-1,0,0,2,3,3,-17,24,-1,0,1,-2,1,1,2,3,2,-29,20,-2,0,3,-1,0,2,5,-2,-1,-23,45,-2,1,3,-2,1,1,6,2,3,-38,62,-2,0,4,-1,0,3,15,-1,11,-39,114,-4,-1,7,-2,1,5,17,4,-1,-88,161,-4,0,6,-2,0,3,12,-4,-15,-61,183,-4,1,8,-1,1,5,7,-24,-13,-6,178,-5,0,7,-2,1,6,10,-40,-11,27,171,-6,0,7,-2,1,6,5,-25,3,52,94,-3,1,2,-1,0,0,-4,-42,-18,94,80,-6,-1,5,-3,-1,6,17,-30,29,137,46,-2,-2,3,0,-1,0,40,2,58,28,93,-3,-4,3,-3,-3,3,56,6,99,-8,118,-1,-4,0,0,-5,0,62,24,108,-36,139,-2,-3,-1,-1,-3,1,40,-67,88,119,64,-2,-2,1,-2,-3,4,24,-62,41,117,-27,-2,-1,-1,-1,-3,4,12,-39,20,63,-107,-2,0,-1,-3,0,3,-13,20,-2,-59,-190,-2,0,-3,-2,-2,1,-5,-16,5,14,-179,-1,1,-2,-1,0,3,-15,23,-10,-65,-219,0,0,-1,-2,-1,2,-3,-5,2,-37,-146,0,0,0,-1,0,1,-10,16,-5,-54,-111,0,1,-1,-1,0,0,-3,-20,5,13,-56,0,0,-1,-1,1,-1,-14,21,-6,-54,-48,1,1,0,0,1,-1,-4,12,-7,-13,-3,2,0,0,1,0,0,-5,11,-7,-3,18,2,1,0,1,1,-1,-4,14,-10,-4,28,3,0,1,2,1,0,-1,4,-6,28,28,3,1,0,2,1,-1,-2,7,-7,25,39,3,0,1,2,0,-2,4,3,0,42,71,5,0,0,3,1,-2,2,13,-1,12,50,4,-1,1,2,0,-1,3,-14,0,55,39,4,1,0,0,2,-1,-11,9,-10,13,-22,5,3,1,2,2,1,-35,61,-49,-78,-117,2,3,2,-1,3,3,-39,43,-69,-14,-128,4,3,1,1,2,1,-38,14,-75,42,-105,1,2,1,0,2,2,-26,-36,-45,164,-36,1,1,2,0,1,3,-15,-4,-51,71,-22,1,2,-2,0,1,-1,-23,-49,-33,175,-109,1,0,-3,1,0,-1,-18,-5,-32,18,-139,1,1,-3,1,-1,2,-9,-20,-8,115,-161,0,1,-8,1,0,-6,-23,-7,-31,85,-191,0,0,-4,0,1,-4,-21,2,-26,13,-180,0,0,-4,2,-1,-2,-11,58,-37,-75,-146,0,-1,-3,2,0,-3,-8,15,2,-35,-72,1,-1,-2,3,-1,-3,7,37,-11,-71,14,-1,0,0,1,0,-1,7,15,20,-42,53,-1,-1,2,1,0,0,13,18,9,-41,104,-1,0,1,0,0,-1,4,-3,20,0,97,0,0,1,0,0,0,3,8,-3,-6,70,-1,-1,2,-1,0,2,3,-10,5,6,48,0,0,1,-1,0,0,1,-1,-14,-7,32,0,1,1,0,1,-1,-4,-17,4,14,32,-1,-1,1,0,1,-1,0,-6,-11,-11,56,1,1,1,0,1,-1,0,-17,5,4,73,-1,0,3,0,0,-1,6,-4,-7,-21,126,0,0,4,0,1,0,6,-20,8,-7,154,0,-1,4,1,1,1,10,-6,-10,-45,155,-1,0,5,-1,0,1,15,-13,8,-41,202,0,-1,6,0,0,2,18,-4,-3,-54,202,-1,-1,5,0,0,4,19,-10,20,-71,120,0,-2,3,0,-2,4,22,4,14,-105,75,0,-1,3,0,-1,3,26,-22,49,-57,22,1,-2,1,1,-3,4,31,1,48,-98,-48,1,-2,1,0,-4,5,38,-1,81,-87,-41,0,-3,-1,0,-3,4,35,2,82,-77,-91,-1,-2,-3,-1,-4,2,24,-36,75,16,-103,-1,-2,-1,-1,-3,4,16,-40,49,59,-139,-2,-1,0,-3,-3,5,6,-29,26,53,-167,-3,-1,1,-3,-1,5,6,-21,15,66,-74,-2,0,2,-2,-1,3,2,-11,5,50,-21,-3,0,3,-4,0,3,7,-15,7,55,44,-3,0,2,-2,1,1,2,-10,3,38,42,-2,0,3,-3,0,1,3,-9,0,46,46,-1,1,2,-2,1,1,-1,-3,-3,36,35,-1,0,0,-1,0,0,-2,-2,-4,40,21,0,0,1,-1,0,-1,-2,0,-3,36,27,0,0,0,-1,1,-1,-3,1,-4,30,50,0,0,0,0,1,-3,-3,4,-1,28,60,0,0,0,0,1,-2,0,5,-1,41,94,0,1,0,1,1,-4,-2,9,-2,37,105,0,-1,1,0,1,-3,4,2,0,63,134,1,0,1,1,0,-1,2,16,-1,39,88,1,1,0,1,1,-2,-1,2,-3,70,58,1,0,0,1,0,0,0,4,-3,82,6,2,0,-1,1,0,-1,-5,0,-4,87,-43,1,0,-2,1,0,0,-7,7,-3,80,-121,2,1,-2,0,0,1,-8,3,-3,76,-150,0,0,-3,0,-1,0,-10,9,-1,41,-200,1,0,-4,1,-1,1,-10,3,-1,39,-223,0,0,-3,0,-1,1,-9,8,-1,4,-220,1,0,-2,0,-1,2,-7,5,0,-4,-168,-1,1,-1,-1,-1,2,-4,11,2,-37,-119,-1,-1,0,0,0,1,3,3,3,-29,-35,-1,0,0,0,0,0,2,5,3,-37,20,-1,0,1,0,0,-1,2,1,1,-37,36,0,0,0,0,0,-1,1,-3,2,-29,46,-1,0,0,0,1,-2,-1,-6,0,-29,44,0,0,-1,0,0,-2,-1,-2,-1,-32,26,-1,0,-2,0,1,-2,-5,-6,0,-23,9,0,1,-2,0,1,-4,-4,-5,-1,-29,7,-1,0,-2,0,0,-3,-6,-6,0,-32,5,0,0,-3,0,1,-5,-6,-6,0,-39,5,-1,0,-4,-1,1,-5,-6,-15,2,-33,10,-1,0,-3,0,0,-5,-4,-14,1,-25,23,-1,1,-2,-1,1,-4,-4,-14,2,-15,22,-1,0,-3,0,0,-4,-4,-18,3,4,0,0,0,-2,-1,0,-3,-3,0,-1,-26,-9,-1,-1,-2,0,0,-2,-2,-8,0,3,-9,0,0,-2,0,0,-2,-4,1,0,-17,-6,0,0,-1,0,0,-2,-2,1,0,-15,-10,0,0,-1,0,0,-1,0,2,-3,-10,7,1,0,-1,0,0,-2,0,0,0,-6,3,0,0,-2,1,0,-1,1,1,-1,-4,6,0,0,0,0,0,-1,0,-6,0,6,4,0,0,-1,0,0,-1,1,2,0,-6,8,0,0,0,0,0,0,0,4,-1,-11,0,0,0,0,1,0,1,-1,5,-2,-7,-5]},zh3:{hash:"40d6bbee0630de54e24ad00bdbe309cedb4d5cee0141a670e9bddd16e8c88043",delta:[-5,5812,-26,-23,6261,145,220,-345,158,380,-2074,0,0,0,-1,0,0,4,-4,4,5,7,-1,0,0,0,0,0,3,-8,3,17,15,0,-1,0,0,0,-1,4,-18,2,38,20,0,0,0,0,0,-1,4,-7,1,14,24,0,0,0,0,0,-1,5,-16,4,32,24,0,0,0,0,0,-1,2,0,1,10,21,0,-1,0,-1,0,-1,4,-4,2,10,27,0,0,-1,1,0,-1,3,-13,0,28,27,0,0,-1,0,0,-1,3,2,2,1,21,-1,-1,0,0,0,-1,4,2,3,-2,22,0,0,-1,-1,-1,-1,3,4,2,1,24,-1,0,-1,0,0,-2,2,3,0,-3,17,0,0,-1,0,1,-1,1,4,-1,-7,27,0,0,-1,0,0,-2,2,9,-1,-23,26,0,0,-1,1,0,-1,-3,5,-3,-17,22,1,1,0,1,1,0,-9,26,-13,-46,11,-1,2,1,-1,2,1,-21,51,-33,-86,-28,-2,3,1,-2,2,4,-28,106,-56,-176,-66,-1,2,5,-2,1,8,-31,86,-79,-148,-64,-1,3,4,-1,1,8,-24,21,-73,-28,-89,-3,1,7,-4,0,11,-13,7,-44,2,-80,-1,1,7,-2,-1,11,0,-23,-25,33,-66,-3,0,7,-4,-1,10,8,-24,-9,34,-54,0,0,6,-1,-1,8,14,-37,-7,67,-5,0,0,4,-1,-1,6,13,-4,5,14,-14,0,-1,2,-1,-1,5,10,-9,3,35,-8,1,0,0,1,-1,1,2,2,2,4,-14,1,0,-1,1,0,-1,-5,-1,0,14,-13,1,1,-2,1,0,-1,-5,-13,-3,30,-6,1,0,-1,1,0,-1,-4,5,-1,-4,3,0,0,-1,0,-1,0,-1,5,-4,-2,13,0,-1,0,1,0,0,1,5,-4,7,21,0,0,1,0,0,0,2,5,-3,6,34,1,0,1,0,0,0,2,3,-1,18,24,0,0,1,1,1,1,5,1,-3,26,39,0,0,2,0,0,1,5,12,2,19,50,0,0,1,0,0,0,5,6,0,37,54,1,0,3,0,1,1,6,5,0,41,70,0,0,2,0,1,0,4,5,0,24,74,0,0,1,1,1,-2,1,-3,-2,11,68,1,0,0,1,1,-2,-4,1,-3,-18,44,0,0,0,0,1,-3,-2,-1,-1,-31,47,1,1,-4,3,2,-6,-15,7,-5,-53,-2,1,0,-5,0,1,-8,-18,0,-2,-42,-32,1,1,-6,2,2,-7,-14,10,-2,-63,-26,2,-1,-5,2,0,-7,-4,13,10,-69,-6,1,0,-4,3,0,-6,1,18,22,-69,1,1,-2,-4,1,-1,-6,9,-9,38,-20,25,1,-2,-3,2,-1,-6,31,-18,59,9,77,1,-3,-1,2,-2,-3,38,-18,76,22,78,1,-4,0,2,-3,-2,47,-127,76,240,119,1,-3,2,1,-3,0,40,-92,63,174,82,-1,-2,2,-1,-2,3,28,-53,41,119,38,-2,-1,2,-1,-2,3,17,-44,15,115,-4,-2,-1,3,-2,-1,4,9,-9,3,41,-27,-2,0,2,-2,0,4,5,2,-1,11,-33,-3,0,1,-3,-1,3,0,6,-1,-5,-33,-1,1,1,-1,0,2,-3,0,-5,-5,-27,0,0,1,-1,0,2,-5,5,-4,-19,-31,0,1,0,0,0,1,-8,-4,-5,-12,-42,1,0,-1,0,1,0,-10,-3,-6,-15,-49,1,1,-1,1,0,0,-15,1,-9,-15,-60,1,1,-1,0,0,0,-10,13,-6,-37,-41,1,0,-2,0,1,-1,-9,29,-7,-74,-36,0,0,-2,1,0,-2,-7,14,-5,-34,-31,0,1,-1,0,0,-2,-5,14,-2,-31,-18,0,0,-3,0,0,-3,-5,1,0,-1,0,1,0,-2,1,1,-4,-2,-17,-1,42,12,0,0,-3,0,0,-4,-1,6,5,0,33,1,0,-2,1,1,-4,0,-5,4,15,40,1,0,-3,1,1,-5,-3,15,6,-27,38,0,0,-2,1,1,-3,-6,20,-7,-21,33,1,2,-2,0,2,-3,-19,45,-24,-73,-6,-2,2,-1,-2,2,0,-29,103,-52,-190,-59,-1,4,2,-3,3,4,-43,72,-85,-143,-104,1,3,2,-2,2,4,-37,40,-72,-82,-103,1,2,4,0,1,6,-15,-7,-48,6,-61,2,1,4,0,0,6,-7,5,-33,-16,-85,2,0,4,0,-1,8,1,-13,-23,5,-99,3,0,1,2,-1,4,1,-1,-14,-13,-72,2,0,0,1,-1,2,-2,2,-7,-27,-80,3,0,-3,4,-1,0,-4,16,-7,-57,-69,3,0,-5,3,-1,-3,-9,22,-4,-41,-61,2,1,-6,3,1,-6,-14,22,-3,-28,-46,1,0,-2,2,0,-4,-4,11,0,1,1,0,0,-2,2,1,-2,-2,11,0,8,38,-2,0,3,-1,0,2,6,11,-1,2,58,0,0,3,0,0,3,8,4,-3,6,63,-1,0,4,-1,0,3,8,-2,-2,30,50,0,0,2,1,0,3,8,18,-3,-34,43,0,0,3,0,0,3,9,6,-1,-12,26,0,0,-2,1,0,-1,-3,0,-2,1,-2,1,0,-1,1,0,-1,-3,1,-1,-3,-6,0,0,-3,1,0,-3,-6,-6,0,6,-9,0,0,-3,1,0,-3,-5,-3,3,9,2,0,1,-1,0,1,-2,-2,-2,0,-1,13,-1,0,1,0,0,1,2,-4,2,2,16,-1,0,2,-1,0,2,1,-8,-2,15,5,-1,0,4,-2,0,4,6,-13,-2,31,9,-2,0,3,-1,0,3,5,0,-1,7,4,0,0,3,0,0,4,6,-4,-4,3,6,1,0,3,0,0,3,6,-9,-4,19,-8,0,0,1,0,-1,3,5,-3,-1,8,-10,1,0,1,2,0,1,0,-3,-5,-4,-30,1,0,-2,1,0,-1,-6,8,-2,-26,-25,1,1,-3,2,0,-3,-7,12,-2,-25,-17,1,0,-4,2,1,-4,-10,-8,-1,29,-12,0,0,-2,2,0,-3,-4,-1,3,23,7,0,0,0,1,1,-1,1,2,2,30,25,-1,0,2,0,0,1,4,6,1,16,37,-1,0,2,0,0,2,4,0,-1,17,32,-1,0,3,-1,0,3,6,-5,-1,20,26,-1,0,2,-2,0,2,6,-2,2,18,20,0,0,1,0,0,1,5,7,0,-5,10,0,0,1,-1,0,2,2,0,-2,4,7,0,0,-1,0,0,-1,-2,1,0,13,1,0,0,-1,0,0,-1,-3,-1,1,18,-2,0,0,0,1,1,-2,-4,-8,0,38,-3,0,1,-1,1,0,-2,-4,-1,0,21,-4,0,0,0,0,1,-2,-1,3,1,15,14,0,0,-1,0,1,-2,-2,1,-1,8,13,-1,0,-1,-1,0,-3,-1,2,3,-5,16,-1,-1,-2,-2,1,-3,1,11,4,-20,20,-1,0,-2,-1,0,-4,0,16,10,-44,33,-1,0,-3,-1,0,-5,1,4,13,-37,29,-1,-1,-4,-2,0,-5,8,-2,23,-16,57,0,-2,-2,-1,-1,-5,24,-3,56,-38,94,0,-2,-3,0,-1,-5,27,-30,55,18,98,-1,-3,-4,-1,-2,-7,33,-7,73,-4,108,0,-3,-1,-1,-2,-4,34,-84,70,153,109,-2,-3,0,-2,-3,-1,36,-97,65,171,132,-2,-2,1,-4,-1,-1,15,-90,36,152,46,-3,0,1,-3,1,0,-2,-46,20,47,40,-1,2,1,-3,2,-1,-18,-56,18,62,21,-1,1,4,-1,1,4,-21,-46,26,22,-9,-3,3,7,-3,2,8,-32,-35,50,26,-125,-2,2,1,-1,3,1,-41,-14,46,-4,-142,-2,2,1,-1,1,3,-35,45,35,-95,-131,-1,2,2,0,1,4,-23,5,26,-28,-93,-3,1,4,-2,1,5,-13,32,33,-79,-53,-3,2,0,0,0,4,-25,113,26,-214,-118,-1,1,3,-1,1,4,-10,31,13,-56,-83,-1,0,-1,0,0,1,-14,30,18,-57,-60,-2,1,1,-2,0,2,-6,56,16,-102,-32,-2,0,0,-2,0,2,-7,22,18,-54,-50,-2,0,0,-3,0,1,-4,14,22,-15,-20,-3,1,0,-4,0,0,-4,4,17,-5,-6,-2,0,-1,-3,0,-1,-6,-1,11,17,-5,-3,0,-2,-4,0,-3,-7,-12,8,36,-20,-2,0,-1,-3,0,-2,-7,-4,8,11,-6,0,0,-1,-3,1,-2,-5,1,6,15,13,0,0,0,0,0,0,1,-4,-1,7,35,1,0,1,-1,0,0,3,-14,8,27,20,0,0,2,1,0,1,2,-8,0,19,-5,1,0,1,1,0,2,3,-2,-1,12,-14,1,0,0,1,0,1,1,4,-1,5,-19,0,0,1,1,-1,1,1,1,-4,8,-18,1,-1,1,1,0,2,3,8,-5,1,-11,1,0,1,2,0,1,2,4,-3,2,-16,1,0,0,1,0,1,2,8,-3,-5,-26,0,0,1,0,-1,2,3,0,-2,13,-27,-1,0,1,-1,0,1,5,0,2,18,-16,0,0,0,-1,-1,0,3,-10,2,38,-19,-1,-1,-1,-1,0,-1,-1,-17,-4,36,-34,0,0,-2,-1,0,-3,1,-15,3,22,-19,-2,-1,-3,-3,-1,-3,6,9,2,-38,19,-1,-1,-2,-2,-1,-2,8,-18,-3,57,22,1,0,-2,0,1,-5,8,1,-22,0,115,2,-1,1,1,0,-2,29,7,-32,-16,172,4,-2,3,3,-1,1,53,-85,-45,126,219,5,-3,3,4,-2,1,58,-43,-70,59,210,4,-2,5,4,-2,2,55,-70,-71,125,194,6,-2,1,6,-2,1,40,-46,-75,85,122,6,-2,0,6,-1,-2,28,16,-66,-41,63,5,-1,1,6,-1,2,20,2,-60,-2,-32,5,-1,-2,8,-1,-1,1,-1,-47,11,-95,3,0,0,7,-1,2,1,8,-26,14,-62,2,1,-1,3,0,0,-6,14,-10,1,-78,1,0,-2,3,1,0,-10,6,0,8,-52,0,1,-2,1,0,-1,-15,9,6,-5,-58,-1,1,-1,0,1,-1,-13,16,11,-20,-49,-2,1,-1,-1,0,0,-13,17,15,-30,-35,-1,0,-2,-1,1,-2,-12,5,15,-16,-23,-2,1,-2,-2,0,-2,-11,7,15,-28,-21,-1,0,-2,-3,1,-2,-11,-5,15,-3,-1,-2,0,-1,-2,1,-2,-7,-4,10,-6,-3,-1,1,-1,-1,0,-2,-6,-5,7,0,-4,-1,0,-2,-2,0,-2,-5,-5,5,7,-4,-1,0,-1,-1,0,-1,-4,-5,2,5,-11,0,0,-1,-1,0,-1,-3,-7,0,10,-8,-1,0,-2,-1,0,-1,-3,9,-1,-18,-15,-1,0,-1,-1,0,-1,-4,10,-1,-22,-32,0,0,-2,0,0,0,-5,2,-3,-9,-36,0,0,-1,-1,-1,-1,-4,1,-3,-14,-44,0,0,-1,0,0,0,-5,4,-2,-17,-38,1,1,-1,1,0,0,-5,-3,-3,-4,-38,0,0,-1,0,0,0,-2,-5,-1,3,-19,1,0,0,0,0,0,-2,1,-2,-8,-27,0,0,-1,0,0,0,-6,2,-2,-12,-37]},zh4:{hash:"d1a9325f2218bdc58e3591f98313a5316d9809cd0c24717db88cab92b8704bc0",delta:[-12,5645,-58,-26,6120,26,418,-205,113,-243,-1393,0,0,0,0,0,0,0,9,0,-23,-10,0,0,-1,0,0,0,0,-2,0,4,-7,0,0,0,0,0,0,0,-3,0,5,-3,-1,0,0,0,0,0,0,32,-1,-60,-3,0,0,0,0,0,0,1,-2,0,6,1,0,0,0,0,0,0,0,3,-1,-4,2,0,0,0,0,0,0,1,-16,0,32,3,0,0,0,0,0,0,0,2,0,-2,3,0,0,0,0,0,0,1,1,0,-6,3,0,0,1,0,0,1,0,0,0,-2,-1,0,0,-1,0,0,0,-1,2,0,-7,-2,0,0,0,0,0,-1,-1,-3,0,4,-6,0,0,0,0,0,0,-1,-9,0,15,-4,0,0,0,0,0,0,-1,-2,0,2,-3,0,0,0,0,0,0,-1,-3,1,5,-2,0,0,-1,1,0,0,0,1,0,-3,-3,0,0,0,0,0,-1,-1,-5,0,6,-1,1,0,0,0,0,0,0,-2,0,-1,4,0,0,-1,0,0,0,0,-1,1,1,9,0,0,-1,0,0,-1,-1,-5,1,8,8,0,0,0,0,0,-1,-1,-3,1,8,19,0,0,0,0,0,0,0,2,1,0,23,0,0,-1,0,0,-1,1,-5,1,17,57,0,0,1,0,0,-1,3,-5,2,16,92,0,0,1,0,0,-2,5,-16,2,37,144,0,0,2,0,1,-3,7,17,2,-26,213,0,0,3,0,0,-2,9,-40,2,85,242,0,0,2,0,1,-1,6,23,0,-36,176,-1,0,0,0,0,-2,4,5,0,0,127,0,0,1,0,1,-1,4,-7,-1,18,102,1,0,1,0,0,-1,2,-6,-1,20,101,0,0,0,1,0,-2,1,-7,-1,19,65,0,0,0,0,0,0,3,14,-2,-27,25,0,0,0,0,0,-1,4,9,-3,-24,37,1,0,1,1,0,1,7,-33,-2,50,55,0,0,2,1,1,1,9,0,-2,-24,54,1,0,2,0,0,1,5,-20,-2,18,32,0,2,1,1,2,0,-7,21,-2,-63,-8,1,3,2,0,3,2,-26,8,-2,-41,-82,-1,3,1,0,3,1,-42,50,2,-103,-137,1,5,2,1,5,3,-52,27,7,-58,-188,1,5,-2,1,4,0,-69,-5,-3,36,-278,-2,4,-6,0,4,0,-77,55,-5,-110,-331,0,4,-2,0,3,1,-53,72,-9,-131,-269,2,2,-2,2,2,-1,-29,19,-8,-11,-143,3,2,0,4,2,0,-34,-13,-17,68,-124,2,1,4,2,1,3,-9,39,-7,-24,-72,0,0,4,-1,0,6,1,18,-1,-5,-49,1,0,1,0,0,4,2,20,-5,4,-75,0,0,3,0,-1,6,9,18,-3,12,-87,-1,-1,0,-1,-1,5,6,13,0,0,-139,0,0,-1,0,-1,3,1,20,-3,-27,-137,0,0,-1,0,-1,3,-4,4,1,12,-160,0,0,-1,0,-1,3,-2,-3,3,26,-160,1,0,-4,1,0,0,-16,-3,0,45,-207,2,1,-4,0,0,-1,-14,-24,1,66,-177,0,0,-4,0,-1,0,-11,7,3,7,-168,0,0,-1,0,0,0,-5,8,0,-1,-120,0,0,0,0,0,2,0,-8,0,34,-55,0,0,2,0,0,1,3,-1,-2,8,2,0,0,1,0,0,2,4,2,-1,17,17,1,0,1,0,0,0,0,1,-2,3,24,0,1,0,1,0,0,0,-5,-2,9,29,0,0,0,0,1,-2,-3,-6,-2,8,23,1,0,-1,0,0,-2,-1,0,-1,-4,39,0,0,0,0,0,-2,-3,2,-3,-8,59,0,0,0,0,1,-2,1,-6,-1,-3,93,1,0,1,0,0,-3,2,-2,0,-21,138,0,-1,2,0,1,-2,8,-5,-1,-16,203,0,0,4,1,1,-3,9,-4,-3,-14,266,-1,0,4,0,1,-2,13,2,1,-21,307,0,0,4,-1,1,-2,8,7,3,-43,236,-1,0,3,0,1,-2,7,11,1,-47,218,0,0,3,0,0,-1,8,-26,2,29,200,0,0,2,0,1,-2,4,14,0,-46,178,0,0,0,-1,0,-3,1,-6,4,-17,115,0,0,-2,-1,0,-4,-1,-9,4,-28,96,-1,0,-4,0,0,-5,-7,-17,-1,7,58,-1,-1,-6,-3,-1,-6,-7,-23,10,-3,30,-1,-1,-2,0,0,-4,1,-8,-1,-35,51,0,-1,-2,-2,-2,-2,10,-48,4,81,38,1,-2,1,0,-1,0,28,-20,-4,-23,97,1,-2,1,1,-3,1,32,-36,14,73,77,1,-2,0,1,-2,2,30,-52,2,83,32,1,-2,1,1,-2,2,34,-23,-8,26,41,-1,-2,0,0,-2,0,36,20,-2,-57,33,0,-4,1,-1,-4,4,49,11,-2,-41,26,-1,-1,-1,-1,-2,0,24,-11,0,32,-39,0,-2,-1,0,-2,2,18,-9,-1,20,-98,-2,-1,-3,-1,-2,2,12,14,4,1,-169,0,-2,-3,0,-3,3,16,-13,6,47,-222,-1,-2,-6,0,-2,1,2,-9,5,29,-282,-1,-1,-5,-1,-3,2,4,-17,7,39,-298,0,-2,-6,0,-3,2,5,-16,5,32,-292,0,-1,-2,0,-2,2,7,-28,7,44,-224,-1,-1,-1,-1,-1,2,5,-3,8,10,-82,-1,0,1,-1,0,2,6,3,5,0,20,-1,0,3,-1,0,0,6,0,3,6,88,-1,0,3,-1,0,1,9,3,2,-14,120,-1,0,2,0,1,1,7,-4,-1,0,94,0,0,2,0,0,1,5,5,1,-10,67,-1,0,1,-1,0,0,2,6,0,-16,47,0,0,1,0,0,0,3,7,1,-14,41,0,0,0,0,1,-1,2,3,0,-7,53,-1,0,0,0,0,-2,4,-11,0,15,78,0,0,1,0,0,-1,3,13,-4,-27,93,0,0,1,0,0,0,3,13,0,-24,92,0,0,1,0,1,-1,3,11,-2,-21,98,-1,0,0,0,1,-1,-2,1,1,-4,65,0,1,-1,-1,0,-2,-6,4,-1,-23,26,-1,1,-1,0,1,-1,-9,20,0,-50,-1,0,1,0,0,2,-1,-14,0,3,-19,-33,0,2,0,-1,2,-1,-26,10,11,-38,-41,0,4,0,0,3,-2,-42,9,11,-33,-34,1,3,1,1,5,-2,-50,-53,2,89,-4,1,5,1,2,5,-1,-61,-11,-8,4,-15,1,3,1,0,3,-1,-44,23,-3,-56,-19,-2,2,3,-1,2,1,-22,69,-19,-135,-6,0,1,2,0,2,0,-21,23,-15,-47,-6,0,2,0,0,1,-1,-17,2,-9,-31,-21,0,0,3,2,1,3,-5,28,-11,-26,-21,1,1,2,0,1,1,-4,5,-3,-1,-29,0,0,1,1,0,3,-1,1,1,-2,-50,0,0,2,-1,0,3,1,10,6,-3,-53,0,0,0,1,-1,1,1,6,4,-19,-51,1,0,1,0,0,4,4,4,1,-8,-44,0,0,1,1,-1,3,3,5,-1,-8,-56,0,-1,0,0,0,3,2,5,-1,-13,-94,-1,0,-1,0,-1,2,-1,6,-2,-18,-120,1,0,-1,1,-1,3,-1,-1,-1,5,-116,0,0,-2,0,-1,2,-4,2,-1,-1,-139,0,-1,-1,1,-1,4,2,-1,-2,18,-112,0,0,1,0,-1,1,1,-3,1,8,-24,-1,0,2,0,0,2,8,-5,4,17,82,0,0,3,0,1,1,9,3,5,4,140,0,-1,6,0,0,2,16,1,0,15,216,0,0,3,0,0,0,9,1,1,7,165,0,0,3,0,0,0,8,2,-1,-5,113,-1,0,1,-1,1,1,3,0,1,0,55,0,0,1,0,0,1,2,0,1,-2,9,0,0,0,0,0,1,-1,1,-1,1,-55,1,0,-1,0,-1,1,-3,1,0,1,-88,0,0,-2,0,0,0,-7,2,1,-2,-133,0,0,-4,0,0,0,-10,2,1,-4,-179,0,1,-4,0,-1,-1,-12,2,0,-9,-184,0,0,-3,-1,0,0,-10,-1,-1,1,-195,1,0,-4,0,-1,-1,-12,9,-3,-9,-200,0,0,-4,0,0,-1,-10,2,-1,2,-152,0,1,-1,-1,0,-2,-5,-3,0,18,-31,-1,0,0,0,0,-1,1,-5,2,21,56,0,0,1,-1,1,-1,3,3,1,7,81,0,0,2,0,1,-1,5,-6,4,27,125,0,0,2,-1,0,-1,5,-6,0,25,99,-1,0,0,0,0,-1,1,-9,2,28,70,0,0,0,-1,1,-2,3,-4,1,15,80,-1,-1,1,-1,0,-1,3,-8,5,14,70,1,0,-1,0,0,-3,2,0,3,7,68,0,0,-5,-1,0,-6,1,-14,9,29,67,0,-1,-3,0,-1,-5,1,-26,3,52,55,-1,-2,-3,-1,-2,-2,20,-16,9,52,100,0,-1,-4,-1,-1,-6,11,-38,7,81,60,1,-2,-2,1,-2,-3,33,-28,5,33,147,-1,-3,1,0,-2,-2,44,-54,5,85,206,-2,-4,3,-2,-3,1,70,46,-1,-87,249,0,-4,1,0,-4,-1,62,-21,2,48,217,1,-3,2,1,-3,0,45,3,-6,-5,142,1,-2,-1,1,-2,-1,27,-15,-11,33,88,0,-2,-1,1,-2,-1,26,-8,-10,21,35,1,-1,-4,1,-2,-2,10,4,-5,2,-11,0,-1,-4,0,-1,-2,-4,-4,-1,24,-73,0,0,-5,0,0,-3,-12,9,-1,-13,-100,0,1,-5,0,1,-4,-15,0,0,-28,-124,1,0,-3,0,0,-3,-7,-12,4,-21,-47,0,0,-1,-1,0,-4,-3,-16,11,-11,22,-3,1,-2,-2,1,-4,-8,28,13,-84,22,-3,4,-3,-4,4,-4,-49,58,8,-128,-96,-2,6,-5,-1,6,-4,-87,82,-2,-160,-221,1,6,-6,0,7,-5,-97,-2,-15,50,-306,-1,5,-5,-2,4,-3,-77,63,-9,-78,-290,-1,3,-3,0,3,-2,-53,11,-15,-5,-295,2,3,-3,1,2,-1,-44,35,-10,-48,-217,1,1,2,0,2,4,-27,18,-7,-18,-177,2,2,1,1,1,1,-16,22,-3,-7,-117,-1,1,3,-2,1,3,-9,27,6,-7,-27,0,1,5,-1,1,3,7,0,-2,33,64,0,0,6,-1,1,2,14,6,5,28,147,-1,1,3,-1,1,0,12,12,-10,-18,162,1,1,3,0,2,0,-3,-14,-3,34,74,0,1,3,1,1,0,3,13,2,42,140,1,0,3,0,1,2,0,-26,-3,83,66,0,1,-4,0,0,-3,-13,-2,1,16,-51,1,0,0,1,0,2,-9,3,-7,30,-47,1,0,-3,1,0,-1,-13,-11,2,48,-80,1,1,-4,1,0,-1,-18,8,-4,3,-129,1,0,-3,1,0,1,-13,6,-6,15,-98,2,0,-2,2,-1,0,-10,-14,-4,29,-56,2,0,-1,2,0,0,-4,-24,2,44,-20,1,0,0,1,0,0,0,-13,-1,27,12,1,-1,1,1,0,0,1,-27,0,42,43,0,0,0,1,0,0,-1,11,-2,-32,32,0,0,0,0,0,-1,0,-9,2,4,25,0,0,0,0,0,-1,-1,-4,1,-14,16,0,0,-1,0,0,0,0,-2,0,-14,9,0,0,0,0,0,-1,-1,-2,0,-15,11,0,0,0,0,0,-1,0,2,1,-31,19,-1,0,0,0,0,-1,1,1,0,-42,30,0,0,0,-1,0,0,2,0,0,-60,41,0,0,2,0,0,0,5,-15,3,-59,75,-1,0,2,0,0,0,8,-6,1,-96,93,-1,0,2,1,0,1,7,-6,3,-120,81,-1,0,1,0,0,2,4,-13,-2,-130,7,-2,-1,1,1,0,3,3,7,1,-200,-39,-2,0,0,0,0,3,-2,0,1,-188,-110,-1,0,-1,1,-1,4,-4,-17,2,-156,-164,0,1,-3,1,-1,2,-9,0,0,-153,-205,0,0,-2,1,-1,3,-8,-7,-2,-82,-211,1,0,-3,1,0,2,-7,-15,0,-4,-173,1,0,-1,0,-1,2,-4,6,-2,17,-110,1,0,1,0,0,2,2,5,-1,58,-28,1,0,3,0,0,1,9,3,2,133,78,0,0,3,1,1,1,9,5,2,106,102,2,0,3,0,0,1,10,-28,3,166,107]},zh5:{hash:"02fb8a92b9d6467f65765da9344a8119f66f070c75594c2952ca8e1674991b7c",delta:[-15,5754,31,-32,6228,184,301,-362,193,671,-1482,1,0,0,0,0,0,1,-7,0,9,-3,0,0,0,0,0,0,1,-1,-1,-3,-1,0,0,0,0,0,1,0,0,0,-1,-3,0,0,1,0,0,0,1,1,0,-6,0,0,0,-1,0,0,0,-1,0,0,0,-4,0,0,1,0,0,0,0,1,1,-4,1,0,0,0,0,0,0,0,2,0,-8,2,0,0,0,0,0,1,0,2,1,-7,7,0,1,0,0,0,-1,-1,2,0,-6,8,0,-1,0,0,0,1,1,2,2,-3,7,0,1,0,0,0,0,0,3,0,-3,13,0,0,0,1,0,-1,-1,-5,1,9,3,-1,0,0,0,0,0,-2,20,2,-41,8,1,0,0,0,1,0,-1,-6,-1,10,4,0,0,0,0,0,0,-1,-4,-1,6,-1,-1,0,0,0,0,-1,0,6,0,-14,4,0,0,0,0,0,1,2,1,-1,2,7,-1,0,0,0,0,-1,0,0,0,2,43,0,0,0,0,1,-2,-4,-7,-1,13,30,0,1,-2,1,0,-2,-10,-4,1,-5,4,1,0,1,1,1,0,-13,1,-2,-28,-20,0,1,0,2,1,0,-19,1,0,-25,-40,1,1,0,0,1,1,-22,10,-1,-45,-66,2,1,0,2,1,1,-21,13,2,-54,-74,2,1,0,2,0,1,-22,8,-4,-59,-82,1,1,-1,1,0,1,-24,24,-9,-73,-74,1,0,-1,1,1,0,-13,23,-12,-49,-33,0,1,-1,0,0,-1,-10,-2,-2,-11,-18,0,0,1,0,0,1,-5,34,-12,-30,-9,-1,0,1,-1,0,1,-6,5,-5,12,-5,0,1,-2,0,1,-3,-10,4,-5,10,-4,1,0,-1,0,0,1,-3,7,-9,18,-13,1,1,-2,1,1,-4,-12,2,-8,29,-33,0,0,-3,0,1,-3,-9,2,-3,9,-19,-1,1,-1,0,0,-1,-4,4,-5,19,-6,0,0,-1,1,0,-1,-2,5,-7,-1,16,-3,-1,4,-3,0,3,13,2,-4,-6,82,-1,0,2,0,0,2,8,2,-5,-3,39,0,0,1,1,0,1,6,-6,0,32,59,-2,-1,3,-2,-1,2,10,-4,3,-2,56,-1,0,4,0,0,3,12,1,1,20,49,-1,0,2,0,0,3,9,-2,0,22,34,-1,-1,3,-1,-1,4,11,-6,3,20,20,-1,0,2,-1,0,2,7,4,4,21,11,-1,0,0,-1,0,-1,0,11,2,6,1,-1,0,1,-2,-1,3,5,-2,3,18,-5,-1,0,-1,-1,0,0,1,5,2,6,-17,0,0,1,0,0,1,1,0,-1,-4,-22,-1,0,-1,-1,0,0,-2,4,2,2,-30,0,0,0,0,0,0,0,2,1,3,-15,0,0,0,-1,-1,1,1,3,0,-4,-6,0,0,-1,0,0,0,0,0,1,2,-8,0,0,0,0,0,0,0,1,1,8,-7,-1,-1,1,0,0,1,3,7,0,-6,-2,0,0,0,0,-1,1,2,1,0,5,6,0,0,1,0,0,1,2,-2,0,7,1,0,0,1,0,0,1,3,1,0,3,1,0,0,2,0,0,2,4,-1,-1,8,19,0,0,1,0,0,1,4,-2,-1,2,24,0,0,1,0,0,1,1,-1,1,6,20,0,0,1,0,0,1,4,0,1,2,31,0,0,1,0,0,0,1,0,0,5,15,0,0,0,0,0,0,0,2,-1,0,8,0,0,0,0,0,-1,-2,0,-1,1,-2,1,0,0,0,1,-1,-3,0,-1,-8,0,0,0,0,0,0,-1,-2,1,-1,-7,-9,0,0,0,0,0,0,-1,2,-2,-15,0,0,0,-1,0,0,-1,-3,-5,-1,-1,-5,0,0,0,0,1,-2,-3,-3,-1,-3,10,0,0,0,-1,0,0,1,-1,1,-2,32,0,0,0,-1,0,-2,0,-2,1,-1,52,0,0,2,1,0,1,5,-9,-4,15,72,0,-1,-1,-1,1,-4,4,-18,6,36,116,0,0,-1,0,1,-3,0,-7,0,14,107,0,0,-1,-1,1,-4,-3,-1,1,-7,75,0,1,-3,0,0,-5,-2,-12,3,14,71,0,0,-5,-1,1,-7,-11,3,2,-28,42,-1,0,-4,-1,1,-5,-2,-1,0,-17,65,0,0,-2,-1,0,-5,3,-35,-2,50,46,1,0,-2,1,0,-3,8,4,5,-8,51,0,-2,-3,-1,0,-6,22,15,10,-17,90,2,-1,1,1,-1,-1,25,-7,4,36,83,1,-1,0,2,-1,0,29,-23,8,52,62,2,-2,0,2,-2,1,23,-26,9,55,15,1,-1,0,0,-2,2,22,-25,12,56,-56,2,-1,0,1,-2,3,12,-14,15,33,-108,0,-1,0,1,-2,4,4,-17,10,33,-149,1,0,-1,0,-1,4,-3,-15,4,31,-189,0,0,-1,0,-1,3,-7,2,2,-1,-207,1,0,-1,0,-1,3,-5,0,2,6,-130,0,1,0,0,-1,2,-2,25,0,-45,-64,0,0,1,1,0,2,1,5,0,-11,-24,1,-1,1,1,-1,2,4,-1,-4,-1,8,0,0,2,0,0,2,5,3,-1,-12,20,0,0,1,1,0,1,2,19,-4,-43,17,1,0,0,1,0,1,0,15,-8,-26,27,1,1,1,0,1,0,-4,40,-13,-71,9,0,1,-1,1,0,0,-12,53,-25,-105,-20,1,1,0,0,1,1,-17,58,-34,-104,-54,0,2,-1,0,1,2,-23,79,-43,-157,-105,1,1,-1,-1,1,0,-27,-16,-60,33,-111,0,2,1,-1,1,3,-24,32,-44,-63,-103,0,1,-2,-1,1,0,-18,-13,-37,37,-82,0,1,2,-1,-1,3,-4,-19,-22,21,-13,1,0,4,-1,0,4,2,-10,-29,-4,-20,1,0,-1,0,1,-1,-8,-26,0,38,-14,1,0,1,1,0,1,0,3,-6,-23,12,1,0,0,1,0,-1,-1,3,-4,-9,32,1,0,-1,0,0,-1,0,3,0,-6,40,0,0,-2,1,0,-3,-2,1,1,3,49,0,0,0,0,1,-2,1,1,0,3,39,-1,-1,-1,0,0,-2,-1,-1,0,6,45,-1,0,-1,0,0,-2,0,3,3,-8,37,0,0,0,0,0,-1,1,4,0,-12,41,0,0,-1,0,1,-2,2,-5,1,3,42,-1,0,0,0,0,-3,0,-1,1,5,45,0,-1,-2,1,0,-3,1,29,4,-60,58,0,0,-2,0,0,-3,3,-3,6,12,46,-1,-1,0,0,0,-1,5,0,11,-1,14,-1,0,-2,0,0,-2,3,25,13,-37,6,0,-1,-4,1,-1,-4,2,23,22,-37,-18,-1,-1,-2,0,-1,-3,9,-8,24,20,-4,-1,-1,-1,-1,0,-1,12,13,31,-26,8,0,-1,-1,1,-1,-2,13,-1,30,-4,12,0,-1,-1,1,-2,-1,17,-8,38,11,21,-1,-1,-1,-1,-1,-1,17,-24,36,51,15,1,-2,0,1,-1,-1,16,-58,27,103,14,0,-1,1,0,-1,1,17,-41,28,85,19,0,-1,-1,0,-1,0,15,-40,29,78,39,-1,-1,0,-1,-1,0,10,-33,19,67,25,0,0,-1,0,-1,0,5,-22,9,43,-4,1,0,0,0,0,0,1,-16,-1,5,-28,0,0,0,-1,0,0,-6,5,-5,-49,-55,1,1,-2,0,1,1,-16,21,-15,-88,-86,0,2,-2,-2,0,0,-20,38,-21,-120,-114,0,2,-3,-3,1,-1,-33,43,-35,-128,-152,1,2,-2,-4,1,1,-27,37,-50,-151,-146,1,1,-3,-4,0,0,-30,24,-40,-95,-119,-1,3,-2,-6,2,-1,-34,34,-34,-106,-125,1,1,-1,-3,1,0,-23,39,-36,-106,-83,1,2,-3,-2,2,-6,-30,2,-45,-11,-131,-1,0,6,-3,0,6,6,72,-9,-164,17,0,1,0,-2,0,2,-5,81,-14,-191,-32,1,0,0,0,-1,2,3,62,-11,-103,-19,0,0,-2,1,0,0,-6,55,-1,-82,-23,1,-1,-2,1,-1,-1,-2,40,1,-66,-24,-1,0,-2,0,-1,-1,-2,19,2,-41,-15,0,0,-1,0,0,0,1,4,4,-34,-21,1,0,-3,1,0,-4,-8,-21,1,17,-28,0,0,0,0,0,1,1,-8,-4,-7,1,-1,-1,1,-1,-1,0,3,4,3,-21,33,0,0,2,-1,0,3,7,3,6,-25,41,-1,0,0,-1,0,0,4,-4,2,0,30,0,0,1,-1,0,2,3,-2,4,1,9,0,0,1,0,0,0,1,-5,1,3,12,0,0,0,0,0,0,3,14,-4,-28,8,0,0,0,0,0,0,-3,-17,8,40,-12,1,0,-1,0,0,-1,0,5,-7,-5,-1,-1,1,-1,0,0,-1,-6,-19,9,47,-8,1,0,0,0,1,-2,-4,-7,2,23,1,0,0,-1,1,0,-2,-5,0,-1,16,5,0,0,-1,0,1,-1,-3,-5,2,20,9,0,0,-1,1,0,-1,-3,-6,-1,21,11,0,1,0,0,1,-2,-3,-4,1,28,3,1,0,-1,1,0,-1,-2,6,-1,19,13,0,0,0,1,1,-2,-2,-5,-1,41,26,1,0,0,2,1,-2,1,-7,-3,65,43,0,0,0,1,1,-3,1,-14,0,65,43,-1,0,2,1,1,-1,1,-10,4,49,57,0,0,-2,3,1,-4,1,-5,-15,54,79,-1,-1,-3,2,1,-6,-6,-48,3,145,43,0,0,-2,4,0,-3,3,-19,-14,121,75,-1,-1,-1,4,0,-3,7,-61,18,156,111,-1,-1,0,4,0,-2,20,-6,1,49,105,-1,-2,1,4,-1,0,24,-37,39,90,116,0,-1,3,3,-1,1,26,29,29,-43,116,0,-3,3,3,-1,0,42,-54,65,157,172,-1,-2,3,1,-2,0,40,-71,60,184,173,0,-2,3,1,-1,1,32,-91,49,196,108,0,-2,3,0,-2,3,26,-80,40,175,61,-1,-1,1,-1,-1,1,14,-94,27,192,2,0,0,1,-2,-1,3,2,-30,5,52,-39,-1,1,0,-2,0,2,-5,-10,-3,-2,-59,0,0,0,-1,0,2,-8,-9,-8,-6,-58,0,1,0,-1,0,2,-8,2,-4,-27,-71,0,0,1,-1,0,2,-3,-6,0,-18,-56]},zh6:{hash:"dcd2d318c185f7b9dabe99c919fe0cb423da9e3abdcca8db96a1d757e0b095b6",delta:[-22,5681,-195,-37,6157,-118,38,-225,195,-247,-2805,0,0,0,0,0,0,2,2,2,-10,-1,0,0,0,0,0,0,1,-1,0,2,-1,0,0,1,0,0,0,0,5,-1,-11,6,0,0,0,0,0,0,0,-4,0,8,6,0,0,1,0,0,1,1,2,-1,-2,7,1,0,0,1,0,1,1,1,-1,1,7,0,0,1,0,1,0,0,-2,1,2,2,0,0,0,0,0,1,1,-2,0,3,10,0,0,1,0,0,0,1,4,-1,-8,10,0,0,1,0,0,1,1,3,0,-5,13,0,0,0,0,-1,0,3,4,0,-13,24,0,0,1,0,0,1,2,0,-1,-2,30,0,0,1,0,1,0,3,3,0,-8,36,0,0,1,1,0,1,4,8,-3,-18,53,0,0,2,0,0,0,4,15,-1,-31,72,0,0,2,0,0,1,5,3,-2,-7,98,0,1,4,0,1,2,8,24,-4,-42,144,0,0,5,1,1,3,9,5,-1,-2,196,0,0,5,0,0,2,10,-5,0,26,191,0,0,4,0,1,1,8,3,0,17,150,1,0,1,0,0,1,2,6,-1,9,63,0,1,0,0,0,1,-2,12,-1,0,-12,1,0,-2,-1,0,0,-7,1,1,17,-87,1,0,-3,1,-1,0,-9,-1,1,18,-142,1,0,-5,0,0,-2,-12,4,0,12,-186,2,-1,-4,1,-1,-1,-13,-9,1,32,-181,2,0,-4,0,-1,-2,-11,-3,2,19,-153,1,0,-3,1,0,-1,-10,-4,2,21,-128,3,0,-3,1,0,-2,-6,-37,4,78,-59,1,0,-1,0,0,-2,-1,-2,3,9,8,0,0,0,1,0,-2,1,3,2,1,29,1,0,0,1,0,-1,5,4,1,-5,38,1,-1,-1,0,0,-2,4,8,-4,-12,28,2,0,-1,2,0,-2,4,-1,-2,-2,33,3,0,-2,2,0,-3,-1,-3,-10,14,17,4,1,0,1,1,-2,-8,-12,-16,39,3,3,2,2,1,2,3,-21,0,-39,41,-42,5,4,0,2,4,0,-52,58,-87,-27,-67,1,5,2,-2,5,-1,-63,73,-79,-10,-39,3,4,1,-2,3,-1,-58,12,-80,68,-75,1,2,5,-2,2,4,-19,-4,-25,129,12,-1,1,3,-2,1,4,-5,19,-8,96,-22,-1,0,-2,-2,0,-1,-7,39,0,31,-59,1,0,-3,1,-1,2,1,16,-4,117,-89,2,0,-4,1,-1,0,-6,18,0,95,-141,2,-1,-7,0,-2,0,-15,7,1,81,-165,3,0,-7,1,-1,-2,-11,17,-4,-13,-158,4,-1,-6,2,-2,-3,-8,-6,1,7,-83,1,-1,-4,1,-1,-2,-4,12,7,-42,-66,1,-1,-2,3,-1,0,-1,24,1,-70,-45,1,0,-1,1,-1,-1,-3,-2,3,-36,-24,0,0,0,1,0,-1,2,-23,4,-3,17,0,0,0,0,1,-1,1,-1,-2,-55,11,0,-1,1,1,0,0,4,-11,-4,-40,28,0,0,2,1,0,1,1,13,-6,-82,23,-1,0,2,1,1,0,4,0,-2,-67,50,0,1,2,1,0,-1,1,-6,-4,-47,54,0,0,3,2,2,-2,4,-3,-3,-69,85,-2,0,3,1,1,-3,6,1,-2,-87,130,-3,0,6,0,2,1,17,2,0,-115,208,-6,1,8,-2,1,2,22,-12,9,-124,270,-6,0,7,-1,1,0,15,-35,5,-125,269,-7,0,4,-2,1,-1,1,-51,3,-79,178,-8,0,-2,0,1,-5,-17,-24,-3,-141,33,-9,-1,-5,-1,-1,-2,-10,-21,-3,-118,-54,-9,-1,-9,-1,-2,-6,-18,-37,1,-54,-145,-8,-1,-6,-3,-1,-1,-1,-41,36,3,-130,-5,-3,-7,-1,-3,-6,25,7,48,-82,-22,-4,-3,-2,-2,-4,-1,48,29,70,-59,89,-2,-4,6,-2,-4,5,82,-19,94,77,221,0,-4,6,-1,-3,4,71,-113,90,286,240,0,-3,6,-3,-3,6,55,-125,83,296,139,-2,-2,5,-3,-2,6,31,-55,47,166,46,0,0,2,-3,0,7,2,-18,17,84,-112,0,1,0,-2,0,5,-10,20,-1,-12,-167,1,1,0,-1,0,5,-19,11,-3,-16,-210,1,1,-1,-1,0,3,-13,-2,-4,29,-188,2,1,0,-1,0,3,-10,9,-10,-6,-127,1,0,0,0,1,2,-3,11,-13,-6,-55,1,1,2,0,0,1,2,16,-13,-11,20,2,1,1,0,1,0,-1,30,-16,-27,35,2,0,1,1,1,0,0,27,-14,-14,45,2,1,1,1,0,-1,2,38,-15,-39,21,3,0,0,2,1,0,-2,-8,-11,42,-4,2,0,-2,2,0,-3,-3,9,-8,-2,-36,2,0,-3,1,0,-3,-3,14,-6,-7,-44,2,0,-2,2,0,-2,-4,10,-7,-5,-44,2,0,-3,1,0,-3,-5,6,-3,-15,-37,0,0,-1,0,0,-2,-1,21,-3,-26,-26,0,0,-2,0,0,-1,-2,11,0,-23,-26,1,0,-1,0,0,-2,-1,7,0,-17,-22,0,0,-2,0,0,-2,-2,5,0,-13,-23,-1,-1,-2,0,0,0,-2,8,0,-21,-22,0,0,-1,0,-1,-1,-2,-3,2,1,-11,0,0,0,0,0,-1,-1,1,0,-9,-12,1,0,-2,1,0,-1,-3,1,0,-9,-19,0,0,-1,0,0,-1,-1,-1,1,0,-6,0,0,-1,0,0,-1,-1,-2,0,-7,-1,1,0,-1,1,0,-1,0,-3,1,-5,2,1,0,-1,0,0,-1,0,-2,2,-8,0,0,0,0,1,0,-2,0,-6,2,-4,13,1,0,-1,1,0,-1,1,2,3,-11,30,0,0,1,0,0,0,4,1,1,-10,50,0,0,2,1,0,1,5,-3,0,-13,67,2,0,3,2,1,1,8,-4,-8,-4,85,3,1,3,2,1,2,7,8,-8,-20,138,3,1,6,0,1,3,-3,-3,-16,-11,101,7,2,5,4,3,4,-20,-7,-37,-24,40,6,5,2,1,4,3,-50,55,-64,-138,-58,3,5,1,-2,5,2,-72,99,-82,-159,-185,4,4,-1,-3,3,-1,-71,92,-93,-128,-213,4,2,2,-1,2,3,-35,-26,-29,96,-141,2,1,0,-3,0,1,-9,-18,-7,32,-86,5,1,-6,1,0,-5,-23,-48,-17,135,-123,5,0,-4,4,0,-3,-15,-99,-20,206,-133,5,0,-5,0,-1,0,-10,-70,-19,141,-116,3,0,-5,-1,-1,-3,-8,-38,-6,35,-61,5,-1,-4,3,-1,-4,-11,-7,-6,14,-25,3,0,1,3,-1,3,1,50,1,-85,-15,0,0,3,1,0,3,3,63,7,-120,7,0,0,0,0,0,-1,-7,23,6,-51,1,-1,0,0,0,1,1,3,3,6,-5,19,-1,0,-1,0,-1,-1,0,7,-1,0,12,0,-1,1,0,0,1,10,-32,5,45,33,0,0,-1,0,0,-2,-1,-6,4,13,8,-2,0,1,-1,0,2,3,40,5,-88,-4,0,0,-1,2,0,-2,-5,13,1,-49,-13,0,0,0,1,1,-2,-4,6,1,-31,12,0,0,-1,1,0,-1,1,-5,-1,10,27,-1,0,1,-1,0,-1,4,2,-1,8,40,0,0,0,0,0,-2,4,-6,-5,22,43,-1,-1,1,1,1,-1,7,-8,0,11,58,0,0,1,2,0,-2,3,23,-1,-57,63,-2,0,3,0,1,0,10,20,1,-55,145,-4,0,4,-1,1,0,16,29,6,-41,215,-6,0,7,-1,0,3,26,32,11,-55,279,-8,0,5,-2,1,0,13,45,10,-92,251,-7,0,2,-1,2,-3,4,31,14,-89,229,-8,0,4,-1,0,0,9,30,13,-74,191,-6,-1,-2,0,-1,-3,5,-6,22,-14,123,-7,-2,-2,1,-1,-3,16,38,37,-105,84,-7,-3,-3,0,-3,-1,41,8,49,-56,94,-4,-4,-2,3,-5,-1,64,-52,72,33,120,-3,-5,-1,1,-5,2,68,-100,79,211,83,-3,-4,-1,0,-4,-2,44,-78,62,168,33,-2,-3,1,-1,-3,1,30,-49,41,131,40,0,-1,1,-1,-1,2,14,-41,22,126,25,-2,0,-1,-4,0,1,-1,-14,10,64,-53,0,0,-4,-3,0,-1,-17,5,-9,29,-181,1,1,-5,-2,0,0,-21,0,-10,-3,-220,1,0,-5,-3,-1,-1,-19,31,-12,-38,-225,3,1,-2,0,1,1,-16,-9,-8,12,-183,3,0,-2,0,0,1,-15,-24,-9,39,-130]}}};var Li=Math.PI/180,xn=(i,t,e)=>Math.min(e,Math.max(t,i)),qa=(i,t,e)=>{let n=xn((e-i)/(t-i),0,1);return n*n*(3-2*n)},Ne=Object.freeze({yaw:28,up:10,down:12,speed:65,accel:220,neckShare:.35}),Ya=new Map;function bp(i){if(!Ya.has(i)){let t=ns.clips[i].delta,e=new Int16Array(t.length);for(let n=0;n<t.length;n++)e[n]=t[n]+(e[n-11]||0);Ya.set(i,e)}return Ya.get(i)}function Ep(i,t){let e=bp(i),n=t*11;if(!Number.isInteger(t)||t<0||n>=e.length)throw Error("Missing head calibration");let s=e[n+6]/1e4,r=e[n+7]/1e4,o=e[n+8]/1e4;return{neck:new L().fromArray(e,n).multiplyScalar(1/4e3),head:new L().fromArray(e,n+3).multiplyScalar(1/4e3),chest:new ke(s,r,o,Math.sqrt(Math.max(0,1-s*s-r*r-o*o))).normalize(),yaw:e[n+9]/1e4,pitch:e[n+10]/1e4}}function wp(i,t){let e=t.clone().sub(i.head).applyQuaternion(i.chest.clone().invert()),n=Math.atan2(e.x,e.z)/Li,s=Math.atan2(e.y,Math.hypot(e.x,e.z))/Li,r=qa(.18,.48,e.length())*(1-qa(65,100,Math.abs(n)))*(1-qa(50,80,Math.abs(s))),o=xn(n,-32,32)-i.yaw/Li,a=xn(s,-16,12)-i.pitch/Li;return[xn(o*.91,-Ne.yaw,Ne.yaw)*r,xn(a*.78,-Ne.down,Ne.up)*r]}function Vl(i,t,e,n,s){let r=Math.max(1,Math.ceil(s/.01)),o=s/r,a=2/.3;for(let c=0;c<r;c++){let l=xn(a*a*(t-i.angle)-2*a*i.speed,-Ne.accel,Ne.accel);i.speed=xn(i.speed+l*o,-Ne.speed,Ne.speed),i.angle=xn(i.angle+i.speed*o,e,n),(i.angle===n&&i.speed>0||i.angle===e&&i.speed<0)&&(i.speed=0)}return Math.abs(i.angle-t)<.045&&Math.abs(i.speed)<.3?(i.angle=t,i.speed=0,!1):!0}var Hl=(i,t)=>new ke().setFromEuler(new bi(-t,i,0,"YXZ")),Tp=new L(1,1,1);function Gl(i,t,e){let n=t.clone().sub(i.clone().applyQuaternion(e));return new It().compose(n,e,Tp).elements}function Ap(i,t,e,n,s){if(i.length!==ns.vertexCount*3||t===i)throw Error("Head overlay needs an independent MHR buffer");let r=Hl(e.yaw,e.pitch),o=Hl(e.yaw+n*Li,e.pitch+s*Li),a=e.chest.clone().multiply(o).multiply(r.invert()).multiply(e.chest.clone().invert()).normalize(),c=new ke().slerp(a,Ne.neckShare),l=e.head.clone().sub(e.neck).applyQuaternion(c).add(e.neck),h=Gl(e.neck,e.neck,c),u=Gl(e.head,l,a);t.set(i);for(let[f,m,g,_]of ns.weights){let p=g/255,d=_/255,E=1-p-d;for(let x=f*3,A=x+m*3;x<A;x+=3){let C=i[x],T=i[x+1],w=i[x+2];for(let D=0;D<3;D++)t[x+D]=E*i[x+D]+p*(h[D]*C+h[4+D]*T+h[8+D]*w+h[12+D])+d*(u[D]*C+u[4+D]*T+u[8+D]*w+u[12+D])}}return t}var Wl=class{constructor(){this.out=new Float32Array(ns.vertexCount*3),this.eye=new L,this.reset()}reset(){this.x={angle:0,speed:0},this.y={angle:0,speed:0},this.last=null,this.frame=-1,this.key=null,this.settling=!1}step(t,e,n,s,r=!0){this.key!==t&&(this.reset(),this.key=t),this.frame!==e&&(this.frame=e,this.pose=Ep(t,e));let o=this.last===null?1/60:xn((s-this.last)/1e3,0,.05);this.last=s;let[a,c]=r?wp(this.pose,n):[0,0],l=Vl(this.x,a,-Ne.yaw,Ne.yaw,o),h=Vl(this.y,c,-Ne.down,Ne.up,o);this.settling=l||h}render(t,e,n,s,r,o,a){let c=this.x.angle,l=this.y.angle,h=this.frame!==s||this.key!==n||this.base!==e;this.base=e,t.m.worldToLocal(r.getWorldPosition(this.eye)),this.step(n,s,this.eye,o,a);let u=this.x.angle,f=this.y.angle;return(h||u!==c||f!==l)&&t.update(u===0&&f===0?e:Ap(e,this.out,this.pose,u,f)),this.settling}};function Xl(i,t){let e=0;function n(h,u){let f=u*h.BYTES_PER_ELEMENT,m=e%h.BYTES_PER_ELEMENT?new h(t.slice(e,e+f)):new h(t,e,u);return e+=f,m}let{n:s,m:r}=i,o=i.blocks.map(([h,u])=>{let f=n(Uint16Array,h),m=h*3,g=Float32Array.from(n(Int32Array,m),E=>E*1e-6),_=n(Float32Array,u),p=n(Int16Array,s*u),d=n(Int16Array,m*u);return{ids:f,k:u,stride:m,mean:g,scale:_,coeff:p,basis:d}});if(e!==t.byteLength)throw Error("Motion size");let a=new Float32Array(864),c=new Float32Array(r*3),l=-1;return{n:s,vertices:c,hands:i.hands,frame(h){if(h=Math.max(0,Math.min(s-1,Math.round(h))),l===h)return c;l=h;for(let{ids:u,k:f,stride:m,mean:g,scale:_,coeff:p,basis:d}of o){a.set(g);for(let E=0;E<f;E++){let x=_[E]*p[h*f+E],A=E*m;for(let C=0;C<m;C++)a[C]+=d[A+C]*x}for(let E=0;E<u.length;E++){let x=3*u[E],A=3*E;c[x]=a[A],c[x+1]=a[A+1],c[x+2]=a[A+2]}}return c}}}var Zn=new Map,Za=new Set;function Ja(i,t){let e=(window.TG_EN&&/^[msu][1-6]$/.test(i)?"en/":"")+"motion/"+i+".bin";if(!Zn.has(e)){let n=Fi(e).then(([s,r])=>{let o=t(s,r);return Zn.get(e)===n&&Za.add(e),o}).catch(s=>{throw Zn.get(e)===n&&Zn.delete(e),s});Zn.set(e,n)}return Zn.get(e)}function $p(i,t){for(let e of["m"+i,"u"+i,"s"+i,"rest"+t])for(let n of["","en/"]){let s=n+"motion/"+e+".bin";Zn.delete(s),Za.delete(s)}}function hr(){return Ja("faces",([i,t],e)=>({faces:new Uint16Array(e,0,i*3),skin:new Uint16Array(e,i*6,t*3)}))}function ql(i){return Ja("rest"+i,(t,e)=>new Float32Array(e))}function lr(i,t=!1,e=!0){return Ja((t?"s":e?"u":"m")+i,(n,s)=>Xl(n,s))}async function Kp(i,t,e=!1){let n=(e?"s":"u")+i,s=window.TG_EN?"en/":"",r=s+"motion/"+n+".bin",o=s+"poses/"+n+"-"+t+".bin";if(t==null||!window.WEB_FILES.bytes[o]||Za.has(r)||cs(r))return lr(i,e);try{let[a,c]=await Fi(o,"high"),l=new Float32Array(c);if(a.f!==t||l.length!==a.m*3)throw Error("Pose mismatch");return{n:a.n,only:t,frame(h){if(h!==t)throw Error("Single frame requested outside its time");return l}}}catch(a){if(a.name==="AbortError"||a.name==="TimeoutError")throw a;return lr(i,e)}}function Yl(i){let e=Math.ceil(i.length/1536),n=new Float32Array(512*e*24),s=new _n(n,512*6,e,ue,Te),r=new Float32Array(i.length*2),o=0;return{tex:s,get version(){return o},update(a){for(let c=0,l=0;c<i.length;c+=3,l+=24){let h=i[c]*3,u=i[c+1]*3,f=i[c+2]*3,m=a[h],g=a[h+1],_=a[h+2],p=a[u]-m,d=a[u+1]-g,E=a[u+2]-_,x=a[f]-m,A=a[f+1]-g,C=a[f+2]-_,T=d*C-E*A,w=E*x-p*C,D=p*A-d*x,y=p+x,S=d+A,U=E+C,H=1/Math.sqrt(T*T+w*w+D*D+1e-28),J=1/Math.sqrt(y*y+S*S+U*U+1e-28);T*=H,w*=H,D*=H,y*=J,S*=J,U*=J,n[l]=T,n[l+1]=w,n[l+2]=D,n[l+4]=y,n[l+5]=S,n[l+6]=U,n[l+8]=w*U-D*S,n[l+9]=D*y-T*U,n[l+10]=T*S-w*y,n[l+12]=m,n[l+13]=g,n[l+14]=_,n[l+16]=p,n[l+17]=d,n[l+18]=E,n[l+20]=x,n[l+21]=A,n[l+22]=C}s.needsUpdate=!0,o++},project(a){for(let c=0;c<r.length;c++)r[c]=a.x*n[4*c]+a.y*n[4*c+1]+a.z*n[4*c+2];return r}}}var Un=new Map,Jn=new Map,ss=L,Rp=`
uniform highp sampler2D dataMap,rigMap,bindMap;
uniform highp sampler2D harmonics;
uniform vec2 pixels;
uniform float minWidth;
uniform bool useSH;
attribute float pointID;
varying vec2 delta;
varying vec4 rgba;
// Third degree real spherical harmonics in local, point-to-camera coordinates.
vec3 appearance(vec3 dir,vec3 dc,int slot,float gain){
 float x=dir.x,y=dir.y,z=dir.z,X=x*x,Y=y*y,Z=z*z;
 float h[15];
 h[0]=-.488602512*y;h[1]=.488602512*z;h[2]=-.488602512*x;
 h[3]=1.09254843*x*y;h[4]=-1.09254843*y*z;
 h[5]=.315391565*(2.*Z-X-Y);h[6]=-1.09254843*x*z;h[7]=.546274215*(X-Y);
 h[8]=-.59004359*y*(3.*X-Y);h[9]=2.89061144*x*y*z;h[10]=-.4570458*y*(4.*Z-X-Y);
 h[11]=.37317633*z*(2.*Z-3.*X-3.*Y);h[12]=-.4570458*x*(4.*Z-X-Y);
 h[13]=1.44530572*z*(X-Y);h[14]=-.59004359*x*(X-3.*Y);
 vec3 rgb=dc;
 for(int k=0;k<15;k++)rgb+=gain*h[k]*texelFetch(harmonics,ivec2(k,slot),0).rgb;
 return clamp(rgb,0.,1.);
}
void main(){
 int id=int(pointID),i=(id%1024)*4,j=id/1024;
 vec4 p=texelFetch(dataMap,ivec2(i,j),0);
 vec4 q=texelFetch(dataMap,ivec2(i+1,j),0);
 vec4 c=texelFetch(dataMap,ivec2(i+2,j),0);
 vec4 bind=texelFetch(bindMap,ivec2(id%1024,j),0);
 int face=int(bind.x),u=(face%512)*6,v=face/512;
 mat3 basis=mat3(texelFetch(rigMap,ivec2(u,v),0).xyz,texelFetch(rigMap,ivec2(u+1,v),0).xyz,texelFetch(rigMap,ivec2(u+2,v),0).xyz);
 vec3 center=texelFetch(rigMap,ivec2(u+3,v),0).xyz
   +bind.y*texelFetch(rigMap,ivec2(u+4,v),0).xyz+bind.z*texelFetch(rigMap,ivec2(u+5,v),0).xyz+basis*p.xyz;
 vec4 mv=modelViewMatrix*vec4(center,1.);
 vec4 screen=projectionMatrix*mv;
 if(screen.w<.03){gl_Position=vec4(2.,2.,2.,1.);return;}
 vec2 focal=.5*pixels*vec2(projectionMatrix[0][0],projectionMatrix[1][1])/screen.w;
 mat3 m=transpose(mat3(modelViewMatrix)*basis);
 vec3 x=m*vec3(1.,0.,mv.x/screen.w)*focal.x;
 vec3 y=m*vec3(0.,1.,mv.y/screen.w)*focal.y;
 mat3 cov=mat3(p.w,q.x,q.y, q.x,q.z,q.w, q.y,q.w,c.x);
 float l=max(.30,minWidth*minWidth*focal.y*focal.y);
 float xx=dot(x,cov*x)+l,xy=dot(x,cov*y),yy=dot(y,cov*y)+l;
 float mid=.5*(xx+yy),rad=length(vec2(.5*(xx-yy),xy));
 vec2 sigma=sqrt(max(vec2(.10),vec2(mid+rad,mid-rad)));
 vec2 axis=abs(xy)>1e-5?normalize(vec2(xy,mid+rad-xx)):(xx>=yy?vec2(1.,0.):vec2(0.,1.));
 delta=position.xy*3.;
 vec2 off=mat2(axis,vec2(-axis.y,axis.x))*(sigma*delta);
 screen.xy+=off*2.*screen.w/pixels;
 gl_Position=screen;
 float blue=floor(c.w/256.);
 rgba=vec4(c.y,c.z,blue,c.w-blue*256.)/255.;
 if(useSH){
  vec4 aux=texelFetch(dataMap,ivec2(i+3,j),0);
  vec4 rot=normalize(vec4(mod(aux.x,256.),floor(aux.x/256.),mod(aux.y,256.),floor(aux.y/256.))-128.);
  vec3 dir=normalize(m*(-mv.xyz));
  vec3 d=dir+2.*cross(rot.yzw,cross(rot.yzw,dir)-rot.x*dir);
  rgba.rgb=appearance(d,rgba.rgb,int(aux.z),aux.w);
 }
}`,Cp=`
uniform highp sampler2D roomDepth;
varying vec2 delta;
varying vec4 rgba;
void main(){
 float radius=dot(delta,delta);
 if(radius>9.)discard;
 float a=min(.99,rgba.a*exp(-.5*radius));
 if(a<.002)discard;
 float z=texelFetch(roomDepth,ivec2(gl_FragCoord.xy),0).r;
 if(gl_FragCoord.z>z+.000001)discard;
 gl_FragColor=vec4(rgba.rgb*a,a);
}`,Ii=new Uint32Array(65536);function Pp(i,t){let e=i.count,n=new Uint8Array(t),s=4096,r=Math.ceil(e/1024),o=i.appearance==="localSH3";if(i.version!==6||n.length!==e*23+23040)throw Error("\u70B9\u4E91\u6587\u4EF6\u4E0D\u5B8C\u6574");let a=new Float32Array(s*r*4),c=new Float32Array(1024*r*4),{lo:l,span:h,bbox:u}=i,f=Array.from({length:256},(w,D)=>2**(D/16-20));for(let w=0;w<e;w++){let D=w*16;c[4*w]=n[19*e+w]+256*n[20*e+w],c[4*w+1]=n[21*e+w]/255,c[4*w+2]=n[22*e+w]/255;for(let lt=0;lt<3;lt++)a[D+lt]=l[lt]+h[lt]*(n[w+lt*2*e]+256*n[w+(2*lt+1)*e])/65535;o&&(a[D+12]=n[w+9*e]+256*n[w+10*e],a[D+13]=n[w+11*e]+256*n[w+12*e],a[D+14]=n[w+17*e],a[D+15]=4*(n[w+18*e]/255)**2);let y=n[w+9*e]-128,S=n[w+10*e]-128,U=n[w+11*e]-128,H=n[w+12*e]-128,J=2/(y*y+S*S+U*U+H*H),P=f[n[w+6*e]],N=f[n[w+7*e]],G=f[n[w+8*e]],q=(1-J*(U*U+H*H))*P,X=J*(S*U-H*y)*N,W=J*(S*H+U*y)*G,Z=J*(S*U+H*y)*P,Q=(1-J*(S*S+H*H))*N,at=J*(U*H-S*y)*G,V=J*(S*H-U*y)*P,Y=J*(U*H+S*y)*N,it=(1-J*(S*S+U*U))*G;a[D+3]=q*q+X*X+W*W,a[D+4]=q*Z+X*Q+W*at,a[D+5]=q*V+X*Y+W*it,a[D+6]=Z*Z+Q*Q+at*at,a[D+7]=Z*V+Q*Y+at*it,a[D+8]=V*V+Y*Y+it*it,a[D+9]=n[w+13*e],a[D+10]=n[w+14*e],a[D+11]=256*n[w+15*e]+n[w+16*e]}let m=new _n(c,1024,r,ue,Te);m.needsUpdate=!0;let g=new _n(a,s,r,ue,Te);g.needsUpdate=!0;let _=new Uint16Array(256*15*4);if(o){let w=new DataView(t,e*23);for(let D=0;D<256*15;D++)for(let y=0;y<3;y++)_[4*D+y]=w.getUint16(6*D+2*y,!0)}let p=new _n(_,15,256,ue,Xn);p.needsUpdate=!0;let d=new sr;d.setAttribute("position",new Ie([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),d.setIndex([0,1,2,0,2,3]);let E=new wi(new Float32Array(e),1).setUsage(or);d.setAttribute("pointID",E),d.instanceCount=e,d.boundingBox=new Ve(...u.map(w=>new ss(...w))),d.boundingSphere=new De(new ss(0,.9,0),1.42);let x=new Uint16Array(e),A=new ss(0,0,0),C=-1;function T(w,D){if(C===D.version&&A.distanceToSquared(w)<1e-8)return;C=D.version,A.copy(w);let y=D.project(w);Ii.fill(0);for(let S=0;S<e;S++){let U=S*4,H=S*16,J=c[U]*6,P=y[J]*a[H]+y[J+1]*a[H+1]+y[J+2]*a[H+2]+y[J+3]+c[U+1]*y[J+4]+c[U+2]*y[J+5],N=Math.min(65535,Math.max(0,32767+22e3*(P-.9*w.y)|0));Ii[N]++,x[S]=N}for(let S=0,U=0;S<Ii.length;S++){let H=Ii[S];Ii[S]=U,U+=H}for(let S=0;S<e;S++)E.array[Ii[x[S]]++]=S;E.needsUpdate=!0}return{meta:i,geometry:d,tex:g,harmonics:p,useSH:o,sort:T,bindMap:m}}function rs(i,t){return"people/g"+i+"-"+t+".bin"}function Zl(i,t){let e=rs(i,t);if(!Un.has(e)){let n=Fi(e).then(([s,r])=>Pp(s,r)).catch(s=>{throw Un.delete(e),s});Un.set(e,n)}return Un.get(e)}var Lp=new ts(.63,.44),Ip=new Re({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;void main(){vec2 p=(v-.5)*2.;float a=exp(-dot(p,p)*3.5)*.25;gl_FragColor=vec4(.035,.024,.012,a);}"});function Up(i,t,e,n){oo(i,t.meta);let s=Yl(e.faces);s.update(n);let r=CUES.find(T=>T.bay===i),o=new dn,a=new dn;o.name="actor"+i,o.userData.bay=r.bay,a.name="avatar",o.add(a);let c=new Re({transparent:!0,depthTest:!0,depthWrite:!1,vertexShader:Rp,fragmentShader:Cp,premultipliedAlpha:!0,blending:Oa,blendEquation:hn,blendSrc:Ba,blendDst:Zi,toneMapped:!1,uniforms:{rigMap:{value:s.tex},bindMap:{value:t.bindMap},useSH:{value:!1},harmonics:{value:t.harmonics},roomDepth:{value:null},pixels:{value:new Vt},dataMap:{value:t.tex},minWidth:{value:.0012}}}),l=new de(t.geometry,c);l.layers.set(1),l.name="avatar",l.rotation.y=r.yaw;let h=[1.69,1.7,1.8,1.72,1.76][r.bay-1];l.scale.setScalar(h/(t.meta.bbox[1][1]-t.meta.bbox[0][1])),l.position.fromArray(r.actor),l.position.y-=l.scale.x*t.meta.bbox[0][1],l.renderOrder=3,a.add(l);let u=new de(Lp,Ip);u.rotation.x=-Math.PI/2,u.position.fromArray(r.actor),u.position.y+=.003,u.raycast=()=>{},a.add(u);let f=new It,m=new ss,g=new mn,_=new ss,p=new It,d=t.geometry.boundingBox.clone();l.raycast=(T,w)=>{g.copy(T.ray).applyMatrix4(p.copy(l.matrixWorld).invert()),g.intersectBox(d,_)&&(_.applyMatrix4(l.matrixWorld),w.push({distance:_.distanceTo(T.ray.origin),point:_.clone(),object:l}))};let E;function x(T){E=T,l.geometry=T.geometry,c.uniforms.dataMap.value=T.tex,c.uniforms.bindMap.value=T.bindMap,c.uniforms.useSH.value=T.useSH,c.uniforms.harmonics.value=T.harmonics,c.uniforms.minWidth.value=[.003,.0018,.00132,.00114][T.meta.level],l.userData.level=T.meta.level}x(t),l.onBeforeRender=(T,w,D)=>{f.multiplyMatrices(D.matrixWorldInverse,l.matrixWorld),m.set(f.elements[2],f.elements[6],f.elements[10]).normalize(),E.sort(m,s),T.getDrawingBufferSize(c.uniforms.pixels.value)};function A(T){f.multiplyMatrices(T.matrixWorldInverse,l.matrixWorld),E.sort(m.set(f.elements[2],f.elements[6],f.elements[10]).normalize(),s)}let C={root:o,j:i,base:t,apply:x,m:l,prepare:A,update(T){s.update(T);let w=0,D=0,y=0,S=0;for(let U=0;U<T.length;U+=3)w=Math.min(w,T[U]),D=Math.max(D,T[U]),y=Math.min(y,T[U+2]),S=Math.max(S,T[U+2]);d.min.x=w-.032,d.max.x=D+.032,d.min.z=y-.032,d.max.z=S+.032},get level(){return E.meta.level},get asset(){return E}};return o.userData.figure=C,C}function im(i,t){let e=CUES[i].bay;return Jn.has(e)||Jn.set(e,Promise.all([Zl(e,0),hr(),t?t():ql(e)]).then(n=>Up(e,...n)).catch(n=>{throw Jn.delete(e),n})),Jn.get(e).then(n=>n.root)}var Je=null,$a=-1,Ka=0,is=0,Qa=0,Ui=new Map;function Dp(){for(;Ui.size>2;){let[i,t]=Ui.entries().next().value;if(Ui.delete(i),t===Je?.asset){Ui.set(i,t);continue}t.geometry.dispose(),t.tex.dispose(),t.bindMap.dispose(),t.harmonics.dispose(),Un.delete(i)}}function sm(){++is,clearTimeout(Qa),$a=-1,Ka=0}function rm(i,t,e){let n=i<0?-1:CUES[i].bay;if($a===n&&t===Ka)return;$a=n;let s=++is;if(clearTimeout(Qa),Je&&Je.j!==n&&(Je.apply(Je.base),Je=null),Ka=t,t===0){Je&&Je.apply(Je.base),Je=null;return}Qa=setTimeout(async()=>{try{let r=await Jn.get(n);if(!r||s!==is)return;Je=r;let a=!ao&&(Un.has(rs(n,2))||cs(rs(n,2)))?t===3?[2,3]:[2]:[1,2,3].filter(c=>c<=t&&c>r.level);!a.length&&r.level>t&&a.push(t);for(let c of a){let l=await Zl(n,c),h=rs(n,c);if(Ui.delete(h),Ui.set(h,l),s===is&&(r.apply(l),e()),Dp(),s!==is)break}}catch(r){r.name!=="AbortError"&&console.warn("\u7EC6\u8282\u5C42\u6682\u4E0D\u53EF\u7528",r)}},t===3?340:110)}function am(i,t){t.updateMatrixWorld();for(let e of i.children)e.userData.figure&&e.children[0].visible&&(e.updateMatrixWorld(!0),e.userData.figure.prepare(t))}function om(i){let t=Jn.get(i);Jn.delete(i),t?.then(({m:e})=>{e.material.uniforms.rigMap.value.dispose(),e.material.dispose()},()=>{});for(let e of[0,1,2,3]){let n=rs(i,e),s=Un.get(n);Un.delete(n),s?.then(r=>{r.geometry.dispose(),r.tex.dispose(),r.bindMap.dispose(),r.harmonics.dispose()},()=>{})}}var Di,ja;async function hm(i){if(Di)return Di;let{skin:t}=await hr(),e=new He,n=new ge(new Float32Array(10475*3),3).setUsage(or);e.setAttribute("position",n),e.setIndex(new ge(t,1));let s=new Re({uniforms:{roomDepth:{value:null}},vertexShader:`varying vec3 n,eye;
   void main(){vec4 p=modelViewMatrix*vec4(position,1.);
    n=normalMatrix*normal;eye=-p.xyz;gl_Position=projectionMatrix*p;}`,fragmentShader:`uniform highp sampler2D roomDepth;
   varying vec3 n,eye;
   void main(){
    if(gl_FragCoord.z>texelFetch(roomDepth,ivec2(gl_FragCoord.xy),0).r+.000001)discard;
    vec3 N=normalize(n),V=normalize(eye),L=normalize(vec3(.52,.68,.77));
    float light=dot(N,L);
    float facing=clamp(dot(N,V),0.,1.);
    float rim=pow(1.-facing,3.);
    float hot=pow(max(0.,dot(N,normalize(L+V))),28.);
    vec3 c=vec3(177.,212.,243.)/255.;
    c*=.884+.135*light+.032*facing+.048*N.y;
    c+=.068*hot+.088*rim;
    gl_FragColor=vec4(c,1.);
   }`}),r=new de(e,s);return r.layers.set(2),r.matrixAutoUpdate=!1,r.frustumCulled=!1,r.visible=!1,i.add(r),Di={mesh:r,release(){ja=null,r.visible=!1},place(o,a,c){let l=o.userData.figure.m;l.updateWorldMatrix(!0,!1),r.matrix.copy(l.matrixWorld),r.matrix.multiply(new It().makeTranslation(.003,0,.034)),r.matrixWorldNeedsUpdate=!0,r.visible=!0,(ja!==a||Di.frame!==c)&&(n.array.set(a.frame(c).subarray(0,n.array.length)),n.needsUpdate=!0,e.computeVertexNormals(),ja=a,Di.frame=c)}},Di}function um(i){return lr(i,!0)}export{Np as a,Fp as b,xl as c,Cn as d,Ae as e,ln as f,Qr as g,Ye as h,jr as i,fe as j,go as k,mr as l,Be as m,Uh as n,Ji as o,Op as p,zh as q,Bs as r,zs as s,Bp as t,zp as u,kp as v,pe as w,fn as x,Pn as y,Vp as z,Vt as A,qt as B,Ue as C,pn as D,ke as E,L as F,Ve as G,De as H,mn as I,It as J,bi as K,re as L,Ft as M,gn as N,Zs as O,ge as P,He as Q,de as R,Qi as S,Re as T,we as U,cn as V,ts as W,js as X,tr as Y,er as Z,dn as _,_a as $,Lc as aa,Ic as ba,Uc as ca,zc as da,va as ea,_n as fa,Vc as ga,wi as ha,Wc as ia,ya as ja,nr as ka,$c as la,Kc as ma,Ma as na,jc as oa,ba as pa,el as qa,Ti as ra,Ai as sa,qn as ta,Ri as ua,il as va,Yn as wa,sl as xa,rl as ya,al as za,ll as Aa,ul as Ba,dl as Ca,fl as Da,pl as Ea,Qt as Fa,ml as Ga,_l as Ha,Wl as Ia,$p as Ja,lr as Ka,Kp as La,Zl as Ma,im as Na,sm as Oa,rm as Pa,am as Qa,om as Ra,hm as Sa,um as Ta};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
