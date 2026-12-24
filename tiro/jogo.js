(()=>{var Wv=Object.defineProperty;var Xv=(n,e)=>{for(var t in e)Wv(n,t,{get:e[t],enumerable:!0})};var Um=0,zf=1,Om=2;var fl=1,Bm=2,Ua=3,er=0,rn=1,_n=2,Ts=0,Oa=1,Cs=2,kf=3,Gf=4,zm=5;var Rs=100,km=101,Gm=102,Vm=103,Hm=104,Wm=200,Xm=201,qm=202,Ym=203,Vf=204,Hf=205,$m=206,Zm=207,Jm=208,Km=209,jm=210,Qm=211,e0=212,t0=213,n0=214,Fc=0,Uc=1,Oc=2,xa=3,Bc=4,zc=5,kc=6,Gc=7,ph=0,i0=1,r0=2,tr=0,Wf=1,Xf=2,qf=3,dl=4,Yf=5,$f=6,Zf=7,wf="attached",s0="detached",Jf=300,Ps=301,Ba=302,mh=303,gh=304,_r=1e3,Ji=1001,Vc=1002,dn=1003,a0=1004;var pl=1005;var tn=1006,vh=1007;var Li=1008;var Yn=1009,Kf=1010,jf=1011,za=1012,xh=1013,Di=1014,ii=1015,Ni=1016,_h=1017,yh=1018,Is=1020,Qf=35902,ed=35899,td=1021,nd=1022,pi=1023,yr=1026,wr=1027,Mh=1028,bh=1029,Qr=1030,Sh=1031;var wh=1033,ml=33776,gl=33777,vl=33778,xl=33779,Ah=35840,Eh=35841,Th=35842,Ch=35843,Rh=36196,Ph=37492,Ih=37496,Lh=37488,Dh=37489,_l=37490,Nh=37491,Fh=37808,Uh=37809,Oh=37810,Bh=37811,zh=37812,kh=37813,Gh=37814,Vh=37815,Hh=37816,Wh=37817,Xh=37818,qh=37819,Yh=37820,$h=37821,Zh=36492,Jh=36494,Kh=36495,jh=36283,Qh=36284,yl=36285,eu=36286;var Po=2300,Hc=2301,Lc=2302,Af=2303,Ef=2400,Tf=2401,Cf=2402;var o0=3200;var Ml=0,l0=1,Fi="",Jt="srgb",Io="srgb-linear",Lo="linear",vt="srgb";var Dc=7680;var c0=519,h0=512,u0=513,f0=514,id=515,d0=516,p0=517,rd=518,sd=519,ad=35044;var od="300 es",fi=2e3,_a=2001;function qv(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Yv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ya(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function m0(){let n=ya("canvas");return n.style.display="block",n}var qp={},Ma=null;function Do(...n){let e="THREE."+n.shift();Ma?Ma("log",e,...n):console.log(e,...n)}function g0(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Oe(...n){n=g0(n);let e="THREE."+n.shift();if(Ma)Ma("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ze(...n){n=g0(n);let e="THREE."+n.shift();if(Ma)Ma("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function _s(...n){let e=n.join(" ");e in qp||(qp[e]=!0,Oe(...n))}function v0(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var x0={[Fc]:Fc,[Oc]:kc,[Bc]:Bc,[xa]:zc,[Uc]:Uc,[kc]:Oc,[Gc]:Gc,[zc]:xa},Ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Zu=Math.PI/180,Wc=180/Math.PI;function Ar(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[t&63|128]+An[t>>8&255]+"-"+An[t>>16&255]+An[t>>24&255]+An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function $v(n,e){return(n%e+e)%e}function Ju(n,e,t){return(1-t)*n+t*e}function _0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function tu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function y0(n,e){if(e.constructor===Float32Array)return n;let t=tu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function M0(n,e){if(e.constructor===Float32Array)return n;let t=tu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var dd=class dd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};dd.prototype.isVector2=!0;var ye=dd,nn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],f=s[a+0],d=s[a+1],p=s[a+2],y=s[a+3];if(u!==y||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*y;m<0&&(f=-f,d=-d,p=-p,y=-y,m=-m);let g=1-o;if(m<.9995){let b=Math.acos(m),x=Math.sin(b);g=Math.sin(g*b)/x,o=Math.sin(o*b)/x,l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+y*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+y*o;let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=s[a],f=s[a+1],d=s[a+2],p=s[a+3];return e[t]=o*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-o*d,e[t+2]=c*p+h*d+o*f-l*u,e[t+3]=h*p-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),u=o(s/2),f=l(i/2),d=l(r/2),p=l(s/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(a-r)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(s-c)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-r)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-r*o,this._w=a*h-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},pd=class pd{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),h=2*(o*t-s*r),u=2*(s*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ku.copy(this).projectOnVector(e),this.sub(Ku)}reflect(e){return this.sub(Ku.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};pd.prototype.isVector3=!0;var F=pd,Ku=new F,Yp=new nn,md=class md{constructor(e,t,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],y=r[0],m=r[3],g=r[6],b=r[1],x=r[4],_=r[7],T=r[2],w=r[5],v=r[8];return s[0]=a*y+o*b+l*T,s[3]=a*m+o*x+l*w,s[6]=a*g+o*_+l*v,s[1]=c*y+h*b+u*T,s[4]=c*m+h*x+u*w,s[7]=c*g+h*_+u*v,s[2]=f*y+d*b+p*T,s[5]=f*m+d*x+p*w,s[8]=f*g+d*_+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*s*h+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*s,d=c*s-a*l,p=t*u+i*f+r*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=u*y,e[1]=(r*c-h*i)*y,e[2]=(o*i-r*a)*y,e[3]=f*y,e[4]=(h*t-r*l)*y,e[5]=(r*s-o*t)*y,e[6]=d*y,e[7]=(i*l-c*t)*y,e[8]=(a*t-i*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return _s("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ju.makeScale(e,t)),this}rotate(e){return _s("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ju.makeRotation(-e)),this}translate(e,t){return _s("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ju.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};md.prototype.isMatrix3=!0;var Xe=md,ju=new Xe,$p=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zp=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zv(){let n={enabled:!0,workingColorSpace:Io,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===vt&&(r.r=xr(r.r),r.g=xr(r.g),r.b=xr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vt&&(r.r=ga(r.r),r.g=ga(r.g),r.b=ga(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Fi?Lo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Io]:{primaries:e,whitePoint:i,transfer:Lo,toXYZ:$p,fromXYZ:Zp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:e,whitePoint:i,transfer:vt,toXYZ:$p,fromXYZ:Zp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}}),n}var st=Zv();function xr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ga(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ks,Xc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ks===void 0&&(Ks=ya("canvas")),Ks.width=e.width,Ks.height=e.height;let r=Ks.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ks}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ya("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=xr(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(xr(t[i]/255)*255):t[i]=xr(t[i]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Jv=0,ba=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jv++}),this.uuid=Ar(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Qu(r[a].image)):s.push(Qu(r[a]))}else s=Qu(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Qu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Xc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}var Kv=0,ef=new F,Cn=class n extends Ki{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ji,r=Ji,s=tn,a=Li,o=pi,l=Yn,c=n.DEFAULT_ANISOTROPY,h=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kv++}),this.uuid=Ar(),this.name="",this.source=new ba(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ef).x}get height(){return this.source.getSize(ef).y}get depth(){return this.source.getSize(ef).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Oe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _r:e.x=e.x-Math.floor(e.x);break;case Ji:e.x=e.x<0?0:1;break;case Vc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _r:e.y=e.y-Math.floor(e.y);break;case Ji:e.y=e.y<0?0:1;break;case Vc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=Jf;Cn.DEFAULT_ANISOTROPY=1;var gd=class gd{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],y=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,_=(d+1)/2,T=(g+1)/2,w=(h+f)/4,v=(u+y)/4,M=(p+m)/4;return x>_&&x>T?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=w/i,s=v/i):_>T?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=w/r,s=M/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=v/s,r=M/s),this.set(i,r,s,t),this}let b=Math.sqrt((m-p)*(m-p)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-p)/b,this.y=(u-y)/b,this.z=(f-h)/b,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};gd.prototype.isVector4=!0;var yt=gd,qc=class extends Ki{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Cn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new ba(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ei=class extends qc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},No=class extends Cn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=dn,this.minFilter=dn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yc=class extends Cn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=dn,this.minFilter=dn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var dh=class dh{constructor(e,t,i,r,s,a,o,l,c,h,u,f,d,p,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,h,u,f,d,p,y,m)}set(e,t,i,r,s,a,o,l,c,h,u,f,d,p,y,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new dh().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/js.setFromMatrixColumn(e,0).length(),s=1/js.setFromMatrixColumn(e,1).length(),a=1/js.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=a*h,d=a*u,p=o*h,y=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-y*c,t[9]=-o*l,t[2]=y-f*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,p=c*h,y=c*u;t[0]=f+y*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=y+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,p=c*h,y=c*u;t[0]=f-y*o,t[4]=-a*u,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=y-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,d=a*u,p=o*h,y=o*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+y,t[1]=l*u,t[5]=y*c+f,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,p=o*l,y=o*c;t[0]=l*h,t[4]=y-f*u,t[8]=p*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-y*u}else if(e.order==="XZY"){let f=a*l,d=a*c,p=o*l,y=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+y,t[5]=a*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=o*h,t[10]=y*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jv,e,Qv)}lookAt(e,t,i){let r=this.elements;return jn.subVectors(e,t),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),Gr.crossVectors(i,jn),Gr.lengthSq()===0&&(Math.abs(i.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),Gr.crossVectors(i,jn)),Gr.normalize(),ic.crossVectors(jn,Gr),r[0]=Gr.x,r[4]=ic.x,r[8]=jn.x,r[1]=Gr.y,r[5]=ic.y,r[9]=jn.y,r[2]=Gr.z,r[6]=ic.z,r[10]=jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],y=i[6],m=i[10],g=i[14],b=i[3],x=i[7],_=i[11],T=i[15],w=r[0],v=r[4],M=r[8],R=r[12],C=r[1],I=r[5],B=r[9],G=r[13],N=r[2],X=r[6],E=r[10],L=r[14],U=r[3],D=r[7],V=r[11],Z=r[15];return s[0]=a*w+o*C+l*N+c*U,s[4]=a*v+o*I+l*X+c*D,s[8]=a*M+o*B+l*E+c*V,s[12]=a*R+o*G+l*L+c*Z,s[1]=h*w+u*C+f*N+d*U,s[5]=h*v+u*I+f*X+d*D,s[9]=h*M+u*B+f*E+d*V,s[13]=h*R+u*G+f*L+d*Z,s[2]=p*w+y*C+m*N+g*U,s[6]=p*v+y*I+m*X+g*D,s[10]=p*M+y*B+m*E+g*V,s[14]=p*R+y*G+m*L+g*Z,s[3]=b*w+x*C+_*N+T*U,s[7]=b*v+x*I+_*X+T*D,s[11]=b*M+x*B+_*E+T*V,s[15]=b*R+x*G+_*L+T*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],y=e[7],m=e[11],g=e[15],b=l*d-c*f,x=o*d-c*u,_=o*f-l*u,T=a*d-c*h,w=a*f-l*h,v=a*u-o*h;return t*(y*b-m*x+g*_)-i*(p*b-m*T+g*w)+r*(p*x-y*T+g*v)-s*(p*_-y*w+m*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(s*h-o*l)+r*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],y=e[13],m=e[14],g=e[15],b=t*o-i*a,x=t*l-r*a,_=t*c-s*a,T=i*l-r*o,w=i*c-s*o,v=r*c-s*l,M=h*y-u*p,R=h*m-f*p,C=h*g-d*p,I=u*m-f*y,B=u*g-d*y,G=f*g-d*m,N=b*G-x*B+_*I+T*C-w*R+v*M;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/N;return e[0]=(o*G-l*B+c*I)*X,e[1]=(r*B-i*G-s*I)*X,e[2]=(y*v-m*w+g*T)*X,e[3]=(f*w-u*v-d*T)*X,e[4]=(l*C-a*G-c*R)*X,e[5]=(t*G-r*C+s*R)*X,e[6]=(m*_-p*v-g*x)*X,e[7]=(h*v-f*_+d*x)*X,e[8]=(a*B-o*C+c*M)*X,e[9]=(i*C-t*B-s*M)*X,e[10]=(p*w-y*_+g*b)*X,e[11]=(u*_-h*w-d*b)*X,e[12]=(o*R-a*I-l*M)*X,e[13]=(t*I-i*R+r*M)*X,e[14]=(y*x-p*T-m*b)*X,e[15]=(h*T-u*x+f*b)*X,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,f=s*c,d=s*h,p=s*u,y=a*h,m=a*u,g=o*u,b=l*c,x=l*h,_=l*u,T=i.x,w=i.y,v=i.z;return r[0]=(1-(y+g))*T,r[1]=(d+_)*T,r[2]=(p-x)*T,r[3]=0,r[4]=(d-_)*w,r[5]=(1-(f+g))*w,r[6]=(m+b)*w,r[7]=0,r[8]=(p+x)*v,r[9]=(m-b)*v,r[10]=(1-(f+y))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=js.set(r[0],r[1],r[2]).length(),o=js.set(r[4],r[5],r[6]).length(),l=js.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Ai.copy(this);let c=1/a,h=1/o,u=1/l;return Ai.elements[0]*=c,Ai.elements[1]*=c,Ai.elements[2]*=c,Ai.elements[4]*=h,Ai.elements[5]*=h,Ai.elements[6]*=h,Ai.elements[8]*=u,Ai.elements[9]*=u,Ai.elements[10]*=u,t.setFromRotationMatrix(Ai),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=fi,l=!1){let c=this.elements,h=2*s/(t-e),u=2*s/(i-r),f=(t+e)/(t-e),d=(i+r)/(i-r),p,y;if(l)p=s/(a-s),y=a*s/(a-s);else if(o===fi)p=-(a+s)/(a-s),y=-2*a*s/(a-s);else if(o===_a)p=-a/(a-s),y=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=fi,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-r),f=-(t+e)/(t-e),d=-(i+r)/(i-r),p,y;if(l)p=1/(a-s),y=a/(a-s);else if(o===fi)p=-2/(a-s),y=-(a+s)/(a-s);else if(o===_a)p=-1/(a-s),y=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};dh.prototype.isMatrix4=!0;var Ve=dh,js=new F,Ai=new Ve,jv=new F(0,0,0),Qv=new F(1,1,1),Gr=new F,ic=new F,jn=new F,Jp=new Ve,Kp=new nn,Xn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Jp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kp.setFromEuler(this),this.setFromQuaternion(Kp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var Sa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ex=0,jp=new F,Qs=new nn,fr=new Ve,rc=new F,vo=new F,tx=new F,nx=new nn,Qp=new F(1,0,0),em=new F(0,1,0),tm=new F(0,0,1),nm={type:"added"},ix={type:"removed"},ea={type:"childadded",child:null},tf={type:"childremoved",child:null},qt=class n extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ex++}),this.uuid=Ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new F,t=new Xn,i=new nn,r=new F(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ve},normalMatrix:{value:new Xe}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.premultiply(Qs),this}rotateX(e){return this.rotateOnAxis(Qp,e)}rotateY(e){return this.rotateOnAxis(em,e)}rotateZ(e){return this.rotateOnAxis(tm,e)}translateOnAxis(e,t){return jp.copy(e).applyQuaternion(this.quaternion),this.position.add(jp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qp,e)}translateY(e){return this.translateOnAxis(em,e)}translateZ(e){return this.translateOnAxis(tm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?rc.copy(e):rc.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fr.lookAt(vo,rc,this.up):fr.lookAt(rc,vo,this.up),this.quaternion.setFromRotationMatrix(fr),r&&(fr.extractRotation(r.matrixWorld),Qs.setFromRotationMatrix(fr),this.quaternion.premultiply(Qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nm),ea.child=e,this.dispatchEvent(ea),ea.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ix),tf.child=e,this.dispatchEvent(tf),tf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fr.multiply(e.parent.matrixWorld)),e.applyMatrix4(fr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nm),ea.child=e,this.dispatchEvent(ea),ea.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,e,tx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,nx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=r,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};qt.DEFAULT_UP=new F(0,1,0);qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fn=class extends qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},rx={type:"move"},wa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),g=this._getHandJoint(c,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(rx)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new fn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},b0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vr={h:0,s:0,l:0},sc={h:0,s:0,l:0};function nf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ce=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=st.workingColorSpace){if(e=$v(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=nf(a,s,e+1/3),this.g=nf(a,s,e),this.b=nf(a,s,e-1/3)}return st.colorSpaceToWorking(this,r),this}setStyle(e,t=Jt){function i(s){s!==void 0&&parseFloat(s)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){let i=b0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xr(e.r),this.g=xr(e.g),this.b=xr(e.b),this}copyLinearToSRGB(e){return this.r=ga(e.r),this.g=ga(e.g),this.b=ga(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return st.workingToColorSpace(En.copy(this),e),Math.round(et(En.r*255,0,255))*65536+Math.round(et(En.g*255,0,255))*256+Math.round(et(En.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(En.copy(this),t);let i=En.r,r=En.g,s=En.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=Jt){st.workingToColorSpace(En.copy(this),e);let t=En.r,i=En.g,r=En.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Vr),this.setHSL(Vr.h+e,Vr.s+t,Vr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Vr),e.getHSL(sc);let i=Ju(Vr.h,sc.h,t),r=Ju(Vr.s,sc.s,t),s=Ju(Vr.l,sc.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new Ce;Ce.NAMES=b0;var Fo=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ce(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ys=class extends qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ei=new F,dr=new F,rf=new F,pr=new F,ta=new F,na=new F,im=new F,sf=new F,af=new F,of=new F,lf=new yt,cf=new yt,hf=new yt,vr=class n{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ei.subVectors(e,t),r.cross(Ei);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ei.subVectors(r,t),dr.subVectors(i,t),rf.subVectors(e,t);let a=Ei.dot(Ei),o=Ei.dot(dr),l=Ei.dot(rf),c=dr.dot(dr),h=dr.dot(rf),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return s.set(1-d-p,p,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,pr)===null?!1:pr.x>=0&&pr.y>=0&&pr.x+pr.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,pr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,pr.x),l.addScaledVector(a,pr.y),l.addScaledVector(o,pr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return lf.setScalar(0),cf.setScalar(0),hf.setScalar(0),lf.fromBufferAttribute(e,t),cf.fromBufferAttribute(e,i),hf.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(lf,s.x),a.addScaledVector(cf,s.y),a.addScaledVector(hf,s.z),a}static isFrontFacing(e,t,i,r){return Ei.subVectors(i,t),dr.subVectors(e,t),Ei.cross(dr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),dr.subVectors(this.a,this.b),Ei.cross(dr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;ta.subVectors(r,i),na.subVectors(s,i),sf.subVectors(e,i);let l=ta.dot(sf),c=na.dot(sf);if(l<=0&&c<=0)return t.copy(i);af.subVectors(e,r);let h=ta.dot(af),u=na.dot(af);if(h>=0&&u<=h)return t.copy(r);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(ta,a);of.subVectors(e,s);let d=ta.dot(of),p=na.dot(of);if(p>=0&&d<=p)return t.copy(s);let y=d*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(na,o);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return im.subVectors(s,r),o=(u-h)/(u-h+(d-p)),t.copy(r).addScaledVector(im,o);let g=1/(m+y+f);return a=y*g,o=f*g,t.copy(i).addScaledVector(ta,a).addScaledVector(na,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ri=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ti):Ti.fromBufferAttribute(s,a),Ti.applyMatrix4(e.matrixWorld),this.expandByPoint(Ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ac.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ac.copy(i.boundingBox)),ac.applyMatrix4(e.matrixWorld),this.union(ac)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ti),Ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xo),oc.subVectors(this.max,xo),ia.subVectors(e.a,xo),ra.subVectors(e.b,xo),sa.subVectors(e.c,xo),Hr.subVectors(ra,ia),Wr.subVectors(sa,ra),ms.subVectors(ia,sa);let t=[0,-Hr.z,Hr.y,0,-Wr.z,Wr.y,0,-ms.z,ms.y,Hr.z,0,-Hr.x,Wr.z,0,-Wr.x,ms.z,0,-ms.x,-Hr.y,Hr.x,0,-Wr.y,Wr.x,0,-ms.y,ms.x,0];return!uf(t,ia,ra,sa,oc)||(t=[1,0,0,0,1,0,0,0,1],!uf(t,ia,ra,sa,oc))?!1:(lc.crossVectors(Hr,Wr),t=[lc.x,lc.y,lc.z],uf(t,ia,ra,sa,oc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},mr=[new F,new F,new F,new F,new F,new F,new F,new F],Ti=new F,ac=new Ri,ia=new F,ra=new F,sa=new F,Hr=new F,Wr=new F,ms=new F,xo=new F,oc=new F,lc=new F,gs=new F;function uf(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){gs.fromArray(n,s);let o=r.x*Math.abs(gs.x)+r.y*Math.abs(gs.y)+r.z*Math.abs(gs.z),l=e.dot(gs),c=t.dot(gs),h=i.dot(gs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Zt=new F,cc=new ye,sx=0,lt=class extends Ki{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ad,this.updateRanges=[],this.gpuType=ii,this.version=0,this._normalizationScale=e!==void 0?tu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)cc.fromBufferAttribute(this,t),cc.applyMatrix3(e),this.setXY(t,cc.x,cc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):y0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):M0(e,this.array)}};var Uo=class extends lt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Oo=class extends lt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ct=class extends lt{constructor(e,t,i){super(new Float32Array(e),t,i)}},ax=new Ri,_o=new F,ff=new F,Pi=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ax.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_o.subVectors(e,this.center);let t=_o.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(_o,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ff.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_o.copy(e.center).add(ff)),this.expandByPoint(_o.copy(e.center).sub(ff))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ox=0,ui=new Ve,df=new qt,aa=new F,Qn=new Ri,yo=new Ri,un=new F,Lt=class n extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=Ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qv(e)?Oo:Uo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Xe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,t,i){return ui.makeTranslation(e,t,i),this.applyMatrix4(ui),this}scale(e,t,i){return ui.makeScale(e,t,i),this.applyMatrix4(ui),this}lookAt(e){return df.lookAt(e),df.updateMatrix(),this.applyMatrix4(df.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(aa).negate(),this.translate(aa.x,aa.y,aa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ct(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Qn.setFromBufferAttribute(s),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if(Qn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];yo.setFromBufferAttribute(o),this.morphTargetsRelative?(un.addVectors(Qn.min,yo.min),Qn.expandByPoint(un),un.addVectors(Qn.max,yo.max),Qn.expandByPoint(un)):(Qn.expandByPoint(yo.min),Qn.expandByPoint(yo.max))}Qn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)un.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(un));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)un.fromBufferAttribute(o,c),l&&(aa.fromBufferAttribute(e,c),un.add(aa)),r=Math.max(r,i.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new lt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new F,l[R]=new F;let h=new F,u=new F,f=new F,d=new ye,p=new ye,y=new ye,m=new F,g=new F;function b(R,C,I){c[R]=c[C]=c[I]=1,h.fromBufferAttribute(i,R),u.fromBufferAttribute(i,C),f.fromBufferAttribute(i,I),d.fromBufferAttribute(s,R),p.fromBufferAttribute(s,C),y.fromBufferAttribute(s,I),u.sub(h),f.sub(h),p.sub(d),y.sub(d);let B=1/(p.x*y.y-y.x*p.y);isFinite(B)&&(m.copy(u).multiplyScalar(y.y).addScaledVector(f,-p.y).multiplyScalar(B),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-y.x).multiplyScalar(B),o[R].add(m),o[C].add(m),o[I].add(m),l[R].add(g),l[C].add(g),l[I].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let R=0,C=x.length;R<C;++R){let I=x[R],B=I.start,G=I.count;for(let N=B,X=B+G;N<X;N+=3)b(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let _=new F,T=new F,w=new F,v=new F;function M(R){w.fromBufferAttribute(r,R),v.copy(w);let C=o[R];_.copy(C),_.sub(w.multiplyScalar(w.dot(C))).normalize(),T.crossVectors(v,C);let B=T.dot(l[R])<0?-1:1;a.setXYZW(R,_.x,_.y,_.z,B)}for(let R=0,C=i.count;R<C;++R)c[R]&&M(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new lt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let r=new F,s=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?d=l[y]*o.data.stride+o.offset:d=l[y]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new lt(f,h,u)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ad,this.updateRanges=[],this.version=0,this.uuid=Ar()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=rm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=rm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function rm(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Ar()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Un=new F,Aa=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?tu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Un.fromBufferAttribute(this,t),Un.applyMatrix4(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Un.fromBufferAttribute(this,t),Un.applyNormalMatrix(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Un.fromBufferAttribute(this,t),Un.transformDirection(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Do("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new lt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Do("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):y0(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):M0(e,this.data.array)}},pf=new F,lx=new F,cx=new Xe,Ci=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=pf.subVectors(i,t).cross(lx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(pf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||cx.getNormalMatrix(e),r=this.coplanarPoint(pf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},hx=0,Ii=class extends Ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hx++}),this.uuid=Ar(),this.name="",this.type="Material",this.blending=Oa,this.side=er,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vf,this.blendDst=Hf,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=xa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=c0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Dc,this.stencilZFail=Dc,this.stencilZPass=Dc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ce().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ci().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ye().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ea=class extends Ii{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},oa,Mo=new F,la=new F,ca=new F,ha=new ye,bo=new ye,S0=new Ve,hc=new F,So=new F,uc=new F,sm=new ye,mf=new ye,am=new ye,zo=class extends qt{constructor(e=new Ea){if(super(),this.isSprite=!0,this.type="Sprite",oa===void 0){oa=new Lt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Bo(t,5);oa.setIndex([0,1,2,0,2,3]),oa.setAttribute("position",new Aa(i,3,0,!1)),oa.setAttribute("uv",new Aa(i,2,3,!1))}this.geometry=oa,this.material=e,this.center=new ye(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),la.setFromMatrixScale(this.matrixWorld),S0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ca.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&la.multiplyScalar(-ca.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let a=this.center;fc(hc.set(-.5,-.5,0),ca,a,la,r,s),fc(So.set(.5,-.5,0),ca,a,la,r,s),fc(uc.set(.5,.5,0),ca,a,la,r,s),sm.set(0,0),mf.set(1,0),am.set(1,1);let o=e.ray.intersectTriangle(hc,So,uc,!1,Mo);if(o===null&&(fc(So.set(-.5,.5,0),ca,a,la,r,s),mf.set(0,1),o=e.ray.intersectTriangle(hc,uc,So,!1,Mo),o===null))return;let l=e.ray.origin.distanceTo(Mo);l<e.near||l>e.far||t.push({distance:l,point:Mo.clone(),uv:vr.getInterpolation(Mo,hc,So,uc,sm,mf,am,new ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function fc(n,e,t,i,r,s){ha.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(bo.x=s*ha.x-r*ha.y,bo.y=r*ha.x+s*ha.y):bo.copy(ha),n.copy(e),n.x+=bo.x,n.y+=bo.y,n.applyMatrix4(S0)}var gr=new F,gf=new F,dc=new F,pc=new F,Mr=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gr.copy(this.origin).addScaledVector(this.direction,t),gr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){gf.copy(e).add(t).multiplyScalar(.5),dc.copy(t).sub(e).normalize(),pc.copy(this.origin).sub(gf);let s=e.distanceTo(t)*.5,a=-this.direction.dot(dc),o=pc.dot(this.direction),l=-pc.dot(dc),c=pc.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=s*h,u>=0)if(f>=-p)if(f<=p){let y=1/h;u*=y,f*=y,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*s+o)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(a*s+o)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=a>0?-s:s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(gf).addScaledVector(dc,f),d}intersectSphere(e,t){if(e.radius<0)return null;gr.subVectors(e.center,this.origin);let i=gr.dot(this.direction),r=gr.dot(gr)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),h>=0?(s=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,gr)!==null}intersectTriangle(e,t,i,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,d=e.z-a.z,p=t.x-a.x,y=t.y-a.y,m=t.z-a.z,g=i.x-a.x,b=i.y-a.y,x=i.z-a.z,_=Math.abs(l),T=Math.abs(c),w=Math.abs(h),v,M,R,C,I,B,G,N,X,E,L,U;if(_>=T&&_>=w?(R=l,B=u,X=p,U=g,l>=0?(v=c,M=h,C=f,I=d,G=y,N=m,E=b,L=x):(v=h,M=c,C=d,I=f,G=m,N=y,E=x,L=b)):T>=w?(R=c,B=f,X=y,U=b,c>=0?(v=h,M=l,C=d,I=u,G=m,N=p,E=x,L=g):(v=l,M=h,C=u,I=d,G=p,N=m,E=g,L=x)):(R=h,B=d,X=m,U=x,h>=0?(v=l,M=c,C=u,I=f,G=p,N=y,E=g,L=b):(v=c,M=l,C=f,I=u,G=y,N=p,E=b,L=g)),R===0)return null;let D=v/R,V=M/R,Z=1/R,ae=C-D*B,_e=I-V*B,$=G-D*X,ne=N-V*X,me=E-D*U,Te=L-V*U,le=me*ne-Te*$,Ue=ae*Te-_e*me,Et=$*_e-ne*ae;if(r){if(le<0||Ue<0||Et<0)return null}else if((le<0||Ue<0||Et<0)&&(le>0||Ue>0||Et>0))return null;let Ne=le+Ue+Et;if(Ne===0)return null;let tt=Z*(le*B+Ue*X+Et*U);return(Ne>0?tt<0:tt>0)?null:this.at(tt/Ne,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},di=class extends Ii{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=ph,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},om=new Ve,vs=new Mr,mc=new Pi,lm=new F,gc=new F,vc=new F,xc=new F,vf=new F,_c=new F,cm=new F,yc=new F,He=class extends qt{constructor(e=new Lt,t=new di){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){_c.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(vf.fromBufferAttribute(u,e),a?_c.addScaledVector(vf,h):_c.addScaledVector(vf.sub(t),h))}t.add(_c)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),mc.copy(i.boundingSphere),mc.applyMatrix4(s),vs.copy(e.ray).recast(e.near),!(mc.containsPoint(vs.origin)===!1&&(vs.intersectSphere(mc,lm)===null||vs.origin.distanceToSquared(lm)>(e.far-e.near)**2))&&(om.copy(s).invert(),vs.copy(e.ray).applyMatrix4(om),!(i.boundingBox!==null&&vs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,vs)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=f.length;p<y;p++){let m=f[p],g=a[m.materialIndex],b=Math.max(m.start,d.start),x=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=b,T=x;_<T;_+=3){let w=o.getX(_),v=o.getX(_+1),M=o.getX(_+2);r=Mc(this,g,e,i,c,h,u,w,v,M),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let m=p,g=y;m<g;m+=3){let b=o.getX(m),x=o.getX(m+1),_=o.getX(m+2);r=Mc(this,a,e,i,c,h,u,b,x,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=f.length;p<y;p++){let m=f[p],g=a[m.materialIndex],b=Math.max(m.start,d.start),x=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=b,T=x;_<T;_+=3){let w=_,v=_+1,M=_+2;r=Mc(this,g,e,i,c,h,u,w,v,M),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=p,g=y;m<g;m+=3){let b=m,x=m+1,_=m+2;r=Mc(this,a,e,i,c,h,u,b,x,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function ux(n,e,t,i,r,s,a,o){let l;if(e.side===rn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===er,o),l===null)return null;yc.copy(o),yc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(yc);return c<t.near||c>t.far?null:{distance:c,point:yc.clone(),object:n}}function Mc(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,gc),n.getVertexPosition(l,vc),n.getVertexPosition(c,xc);let h=ux(n,e,t,i,gc,vc,xc,cm);if(h){let u=new F;vr.getBarycoord(cm,gc,vc,xc,u),r&&(h.uv=vr.getInterpolatedAttribute(r,o,l,c,u,new ye)),s&&(h.uv1=vr.getInterpolatedAttribute(s,o,l,c,u,new ye)),a&&(h.normal=vr.getInterpolatedAttribute(a,o,l,c,u,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new F,materialIndex:0};vr.getNormal(gc,vc,xc,f.normal),h.face=f,h.barycoord=u}return h}var wo=new yt,hm=new yt,um=new yt,fx=new yt,fm=new Ve,bc=new F,xf=new Pi,dm=new Ve,_f=new Mr,ko=class extends He{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=wf,this.bindMatrix=new Ve,this.bindMatrixInverse=new Ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ri),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,bc),this.boundingBox.expandByPoint(bc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Pi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,bc),this.boundingSphere.expandByPoint(bc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xf.copy(this.boundingSphere),xf.applyMatrix4(r),e.ray.intersectsSphere(xf)!==!1&&(dm.copy(r).invert(),_f.copy(e.ray).applyMatrix4(dm),!(this.boundingBox!==null&&_f.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,_f)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new yt,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===wf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===s0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Oe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;hm.fromBufferAttribute(r.attributes.skinIndex,e),um.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(wo.copy(t),t.set(0,0,0,0)):(wo.set(t.x,t.y,t.z,1),t.set(0,0,0)),wo.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=um.getComponent(s);if(a!==0){let o=hm.getComponent(s);fm.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(fx.copy(wo).applyMatrix4(fm),a)}}return t.isVector4&&(t.w=wo.w),t.applyMatrix4(this.bindMatrixInverse)}},Ms=class extends qt{constructor(){super(),this.isBone=!0,this.type="Bone"}},br=class extends Cn{constructor(e=null,t=1,i=1,r,s,a,o,l,c=dn,h=dn,u,f){super(null,a,o,l,c,h,r,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},pm=new Ve,dx=new Ve,Ta=class n{constructor(e=[],t=[]){this.uuid=Ar(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Oe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new Ve)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ve;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:dx;pm.multiplyMatrices(o,t[s]),pm.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new br(t,e,e,pi,ii);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let s=e.bones[i],a=t[s];a===void 0&&(Oe("Skeleton: No bone found with UUID:",s),a=new Ms),this.bones.push(a),this.boneInverses.push(new Ve().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let a=t[r];e.bones.push(a.uuid);let o=i[r];e.boneInverses.push(o.toArray())}return e}},Ca=class extends lt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ua=new Ve,mm=new Ve,Sc=[],gm=new Ri,px=new Ve,Ao=new He,Eo=new Pi,qr=class extends He{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ca(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,px)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ua),gm.copy(e.boundingBox).applyMatrix4(ua),this.boundingBox.union(gm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ua),Eo.copy(e.boundingSphere).applyMatrix4(ua),this.boundingSphere.union(Eo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Ao.geometry=this.geometry,Ao.material=this.material,Ao.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eo.copy(this.boundingSphere),Eo.applyMatrix4(i),e.ray.intersectsSphere(Eo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ua),mm.multiplyMatrices(i,ua),Ao.matrixWorld=mm,Ao.raycast(e,Sc);for(let a=0,o=Sc.length;a<o;a++){let l=Sc[a];l.instanceId=s,l.object=this,t.push(l)}Sc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ca(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new br(new Float32Array(r*this.count),r,this.count,Mh,ii));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xs=new Pi,mx=new ye(.5,.5),wc=new F,Yr=class{constructor(e=new Ci,t=new Ci,i=new Ci,r=new Ci,s=new Ci,a=new Ci){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=fi,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],d=s[7],p=s[8],y=s[9],m=s[10],g=s[11],b=s[12],x=s[13],_=s[14],T=s[15];if(r[0].setComponents(c-a,d-h,g-p,T-b).normalize(),r[1].setComponents(c+a,d+h,g+p,T+b).normalize(),r[2].setComponents(c+o,d+u,g+y,T+x).normalize(),r[3].setComponents(c-o,d-u,g-y,T-x).normalize(),i)r[4].setComponents(l,f,m,_).normalize(),r[5].setComponents(c-l,d-f,g-m,T-_).normalize();else if(r[4].setComponents(c-l,d-f,g-m,T-_).normalize(),t===fi)r[5].setComponents(c+l,d+f,g+m,T+_).normalize();else if(t===_a)r[5].setComponents(l,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(e){xs.center.set(0,0,0);let t=mx.distanceTo(e.center);return xs.radius=.7071067811865476+t,xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(wc.x=r.normal.x>0?e.max.x:e.min.x,wc.y=r.normal.y>0?e.max.y:e.min.y,wc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(wc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vm=new Ve,$c=class n{constructor(){this.coordinateSystem=fi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];vm.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Yr),i[r].setFromProjectionMatrix(vm,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Yr),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var $r=class extends Ii{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xm=new Ve,Rf=new Mr,Ac=new Pi,Ec=new F,Go=class extends qt{constructor(e=new Lt,t=new $r){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ac.copy(i.boundingSphere),Ac.applyMatrix4(r),Ac.radius+=s,e.ray.intersectsSphere(Ac)===!1)return;xm.copy(r).invert(),Rf.copy(e.ray).applyMatrix4(xm);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,y=d;p<y;p++){let m=c.getX(p);Ec.fromBufferAttribute(u,m),_m(Ec,m,l,r,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,y=d;p<y;p++)Ec.fromBufferAttribute(u,p),_m(Ec,p,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function _m(n,e,t,i,r,s,a){let o=Rf.distanceSqToPoint(n);if(o<t){let l=new F;Rf.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Vo=class extends Cn{constructor(e=[],t=Ps,i,r,s,a,o,l,c,h){super(e,t,i,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bs=class extends Cn{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Sr=class extends Cn{constructor(e,t,i=Di,r,s,a,o=dn,l=dn,c,h=yr,u=1){if(h!==yr&&h!==wr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,r,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ba(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ho=class extends Sr{constructor(e,t=Di,i=Ps,r,s,a=dn,o=dn,l,c=yr){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,r,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Wo=class extends Cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ft=class n extends Lt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,t,e,a,s,0),p("z","y","x",1,-1,i,t,-e,a,s,1),p("x","z","y",1,1,e,i,t,r,a,2),p("x","z","y",1,-1,e,i,-t,r,a,3),p("x","y","z",1,-1,e,t,i,r,s,4),p("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(u,2));function p(y,m,g,b,x,_,T,w,v,M,R){let C=_/v,I=T/M,B=_/2,G=T/2,N=w/2,X=v+1,E=M+1,L=0,U=0,D=new F;for(let V=0;V<E;V++){let Z=V*I-G;for(let ae=0;ae<X;ae++){let _e=ae*C-B;D[y]=_e*b,D[m]=Z*x,D[g]=N,c.push(D.x,D.y,D.z),D[y]=0,D[m]=0,D[g]=w>0?1:-1,h.push(D.x,D.y,D.z),u.push(ae/v),u.push(1-V/M),L+=1}}for(let V=0;V<M;V++)for(let Z=0;Z<v;Z++){let ae=f+Z+X*V,_e=f+Z+X*(V+1),$=f+(Z+1)+X*(V+1),ne=f+(Z+1)+X*V;l.push(ae,_e,ne),l.push(_e,$,ne),U+=6}o.addGroup(d,U,R),d+=U,f+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Xo=class n extends Lt{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,p=i*2+s,y=r+1,m=new F,g=new F;for(let b=0;b<=p;b++){let x=0,_=0,T=0,w=0;if(b<=i){let R=b/i,C=R*Math.PI/2;_=-h-e*Math.cos(C),T=e*Math.sin(C),w=-e*Math.cos(C),x=R*u}else if(b<=i+s){let R=(b-i)/s;_=-h+R*t,T=e,w=0,x=u+R*f}else{let R=(b-i-s)/i,C=R*Math.PI/2;_=h+e*Math.sin(C),T=e*Math.cos(C),w=e*Math.sin(C),x=u+f+R*u}let v=Math.max(0,Math.min(1,x/d)),M=0;b===0?M=.5/r:b===p&&(M=-.5/r);for(let R=0;R<=r;R++){let C=R/r,I=C*Math.PI*2,B=Math.sin(I),G=Math.cos(I);g.x=-T*G,g.y=_,g.z=T*B,o.push(g.x,g.y,g.z),m.set(-T*G,w,T*B),m.normalize(),l.push(m.x,m.y,m.z),c.push(C+M,v)}if(b>0){let R=(b-1)*y;for(let C=0;C<r;C++){let I=R+C,B=R+C+1,G=b*y+C,N=b*y+C+1;a.push(I,B,G),a.push(B,N,G)}}}this.setIndex(a),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(l,3)),this.setAttribute("uv",new ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},qo=class n extends Lt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new F,h=new ye;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=i+u/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(o,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},On=class n extends Lt{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],f=[],d=[],p=0,y=[],m=i/2,g=0;b(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ct(u,3)),this.setAttribute("normal",new ct(f,3)),this.setAttribute("uv",new ct(d,2));function b(){let _=new F,T=new F,w=0,v=(t-e)/i;for(let M=0;M<=s;M++){let R=[],C=M/s,I=C*(t-e)+e;for(let B=0;B<=r;B++){let G=B/r,N=G*l+o,X=Math.sin(N),E=Math.cos(N);T.x=I*X,T.y=-C*i+m,T.z=I*E,u.push(T.x,T.y,T.z),_.set(X,v,E).normalize(),f.push(_.x,_.y,_.z),d.push(G,1-C),R.push(p++)}y.push(R)}for(let M=0;M<r;M++)for(let R=0;R<s;R++){let C=y[R][M],I=y[R+1][M],B=y[R+1][M+1],G=y[R][M+1];(e>0||R!==0)&&(h.push(C,I,G),w+=3),(t>0||R!==s-1)&&(h.push(I,B,G),w+=3)}c.addGroup(g,w,0),g+=w}function x(_){let T=p,w=new ye,v=new F,M=0,R=_===!0?e:t,C=_===!0?1:-1;for(let B=1;B<=r;B++)u.push(0,m*C,0),f.push(0,C,0),d.push(.5,.5),p++;let I=p;for(let B=0;B<=r;B++){let N=B/r*l+o,X=Math.cos(N),E=Math.sin(N);v.x=R*E,v.y=m*C,v.z=R*X,u.push(v.x,v.y,v.z),f.push(0,C,0),w.x=X*.5+.5,w.y=E*.5*C+.5,d.push(w.x,w.y),p++}for(let B=0;B<r;B++){let G=T+B,N=I+B;_===!0?h.push(N,N+1,G):h.push(N+1,N,G),M+=3}c.addGroup(g,M,_===!0?1:2),g+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Oe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,a;t?a=t:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);let h=i[r],f=i[r+1]-h,d=(a-h)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new ye:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new F,r=[],s=[],a=[],o=new F,l=new Ve;for(let d=0;d<=e;d++){let p=d/e;r[d]=this.getTangentAt(p,new F)}s[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(r[d-1],r[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(et(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(et(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],d*p)),a[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ra=class extends ti{constructor(e=0,t=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ye){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Zc=class extends Ra{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ld(){let n=0,e=0,t=0,i=0;function r(s,a,o,l){n=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let f=(a-s)/c-(o-s)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,r(a,o,f,d)},calc:function(s){let a=s*s,o=a*s;return n+e*s+t*a+i*o}}}var ym=new F,Mm=new F,yf=new ld,Mf=new ld,bf=new ld,Ss=class extends ti{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new F){let i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(Mm.subVectors(r[0],r[1]).add(r[0]),c=Mm);let u=r[o%s],f=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(ym.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=ym),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),p<1e-4&&(p=y),m<1e-4&&(m=y),yf.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,y,m),Mf.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,y,m),bf.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,y,m)}else this.curveType==="catmullrom"&&(yf.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Mf.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),bf.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(yf.calc(l),Mf.calc(l),bf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new F().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function bm(n,e,t,i,r){let s=(i-e)*.5,a=(r-t)*.5,o=n*n,l=n*o;return(2*t-2*i+s+a)*l+(-3*t+3*i-2*s-a)*o+s*n+t}function gx(n,e){let t=1-n;return t*t*e}function vx(n,e){return 2*(1-n)*n*e}function xx(n,e){return n*n*e}function Co(n,e,t,i){return gx(n,e)+vx(n,t)+xx(n,i)}function _x(n,e){let t=1-n;return t*t*t*e}function yx(n,e){let t=1-n;return 3*t*t*n*e}function Mx(n,e){return 3*(1-n)*n*n*e}function bx(n,e){return n*n*n*e}function Ro(n,e,t,i,r){return _x(n,e)+yx(n,t)+Mx(n,i)+bx(n,r)}var Yo=class extends ti{constructor(e=new ye,t=new ye,i=new ye,r=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ye){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Ro(e,r.x,s.x,a.x,o.x),Ro(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Jc=class extends ti{constructor(e=new F,t=new F,i=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new F){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Ro(e,r.x,s.x,a.x,o.x),Ro(e,r.y,s.y,a.y,o.y),Ro(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$o=class extends ti{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kc=class extends ti{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zo=class extends ti{constructor(e=new ye,t=new ye,i=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ye){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Co(e,r.x,s.x,a.x),Co(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jo=class extends ti{constructor(e=new F,t=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new F){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Co(e,r.x,s.x,a.x),Co(e,r.y,s.y,a.y),Co(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ko=class extends ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return i.set(bm(o,l.x,c.x,h.x,u.x),bm(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new ye().fromArray(r))}return this}},Pf=Object.freeze({__proto__:null,ArcCurve:Zc,CatmullRomCurve3:Ss,CubicBezierCurve:Yo,CubicBezierCurve3:Jc,EllipseCurve:Ra,LineCurve:$o,LineCurve3:Kc,QuadraticBezierCurve:Zo,QuadraticBezierCurve3:Jo,SplineCurve:Ko}),jc=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pf[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Pf[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},jo=class extends jc{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new $o(this.currentPoint.clone(),new ye(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new Zo(this.currentPoint.clone(),new ye(e,t),new ye(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,a){let o=new Yo(this.currentPoint.clone(),new ye(e,t),new ye(i,r),new ye(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ko(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,s,a),this}absarc(e,t,i,r,s,a){return this.absellipse(e,t,i,i,r,s,a),this}ellipse(e,t,i,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,r,s,a,o,l),this}absellipse(e,t,i,r,s,a,o,l){let c=new Ra(e,t,i,r,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Pa=class extends jo{constructor(e){super(e),this.uuid=Ar(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new jo().fromJSON(r))}return this}};function Sx(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=w0(n,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(i&&(s=Cx(n,e,s,t)),n.length>80*t){o=n[0],l=n[1];let h=o,u=l;for(let f=t;f<r;f+=t){let d=n[f],p=n[f+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Qo(s,a,t,o,l,c,0),a}function w0(n,e,t,i,r){let s;if(r===zx(n,e,t,i)>0)for(let a=e;a<t;a+=i)s=Sm(a/i|0,n[a],n[a+1],s);else for(let a=t-i;a>=e;a-=i)s=Sm(a/i|0,n[a],n[a+1],s);return s&&Ia(s,s.next)&&(tl(s),s=s.next),s}function ws(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ia(t,t.next)||Bt(t.prev,t,t.next)===0)){if(tl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Qo(n,e,t,i,r,s,a){if(!n)return;!a&&s&&Dx(n,i,r,s);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(s?Ax(n,i,r,s):wx(n)){e.push(l.i,n.i,c.i),tl(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Ex(ws(n),e),Qo(n,e,t,i,r,s,2)):a===2&&Tx(n,e,t,i,r,s):Qo(ws(n),e,t,i,r,s,1);break}}}function wx(n){let e=n.prev,t=n,i=n.next;if(Bt(e,t,i)>=0)return!1;let r=e.x,s=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(r,s,a),u=Math.min(o,l,c),f=Math.max(r,s,a),d=Math.max(o,l,c),p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&To(r,o,s,l,a,c,p.x,p.y)&&Bt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Ax(n,e,t,i){let r=n.prev,s=n,a=n.next;if(Bt(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,u=s.y,f=a.y,d=Math.min(o,l,c),p=Math.min(h,u,f),y=Math.max(o,l,c),m=Math.max(h,u,f),g=If(d,p,e,t,i),b=If(y,m,e,t,i),x=n.prevZ,_=n.nextZ;for(;x&&x.z>=g&&_&&_.z<=b;){if(x.x>=d&&x.x<=y&&x.y>=p&&x.y<=m&&x!==r&&x!==a&&To(o,h,l,u,c,f,x.x,x.y)&&Bt(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=d&&_.x<=y&&_.y>=p&&_.y<=m&&_!==r&&_!==a&&To(o,h,l,u,c,f,_.x,_.y)&&Bt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=g;){if(x.x>=d&&x.x<=y&&x.y>=p&&x.y<=m&&x!==r&&x!==a&&To(o,h,l,u,c,f,x.x,x.y)&&Bt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=b;){if(_.x>=d&&_.x<=y&&_.y>=p&&_.y<=m&&_!==r&&_!==a&&To(o,h,l,u,c,f,_.x,_.y)&&Bt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Ex(n,e){let t=n;do{let i=t.prev,r=t.next.next;!Ia(i,r)&&E0(i,t,t.next,r)&&el(i,r)&&el(r,i)&&(e.push(i.i,t.i,r.i),tl(t),tl(t.next),t=n=r),t=t.next}while(t!==n);return ws(t)}function Tx(n,e,t,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ux(a,o)){let l=T0(a,o);a=ws(a,a.next),l=ws(l,l.next),Qo(a,e,t,i,r,s,0),Qo(l,e,t,i,r,s,0);return}o=o.next}a=a.next}while(a!==n)}function Cx(n,e,t,i){let r=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*i,l=s<a-1?e[s+1]*i:n.length,c=w0(n,o,l,i,!1);c===c.next&&(c.steiner=!0),r.push(Fx(c))}r.sort(Rx);for(let s=0;s<r.length;s++)t=Px(r[s],t);return t}function Rx(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function Px(n,e){let t=Ix(n,e);if(!t)return e;let i=T0(t,n);return ws(i,i.next),ws(t,t.next)}function Ix(n,e){let t=e,i=n.x,r=n.y,s=-1/0,a;if(Ia(n,t))return t;do{if(Ia(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>s&&(s=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&A0(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){let u=Math.abs(r-t.y)/(i-t.x);el(t,n)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Lx(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Lx(n,e){return Bt(n.prev,n,e.prev)<0&&Bt(e.next,n,n.next)<0}function Dx(n,e,t,i){let r=n;do r.z===0&&(r.z=If(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Nx(r)}function Nx(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=a}s.nextZ=null,t*=2}while(e>1);return n}function If(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Fx(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function A0(n,e,t,i,r,s,a,o){return(r-a)*(e-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(i-o)}function To(n,e,t,i,r,s,a,o){return!(n===a&&e===o)&&A0(n,e,t,i,r,s,a,o)}function Ux(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Ox(n,e)&&(el(n,e)&&el(e,n)&&Bx(n,e)&&(Bt(n.prev,n,e.prev)||Bt(n,e.prev,e))||Ia(n,e)&&Bt(n.prev,n,n.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ia(n,e){return n.x===e.x&&n.y===e.y}function E0(n,e,t,i){let r=Cc(Bt(n,e,t)),s=Cc(Bt(n,e,i)),a=Cc(Bt(t,i,n)),o=Cc(Bt(t,i,e));return!!(r!==s&&a!==o||r===0&&Tc(n,t,e)||s===0&&Tc(n,i,e)||a===0&&Tc(t,n,i)||o===0&&Tc(t,e,i))}function Tc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Cc(n){return n>0?1:n<0?-1:0}function Ox(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&E0(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function el(n,e){return Bt(n.prev,n,n.next)<0?Bt(n,e,n.next)>=0&&Bt(n,n.prev,e)>=0:Bt(n,e,n.prev)<0||Bt(n,n.next,e)<0}function Bx(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function T0(n,e){let t=Lf(n.i,n.x,n.y),i=Lf(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Sm(n,e,t,i){let r=Lf(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function tl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Lf(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function zx(n,e,t,i){let r=0;for(let s=e,a=t-i;s<t;s+=i)r+=(n[a]-n[s])*(n[s+1]+n[a+1]),a=s;return r}var Df=class{static triangulate(e,t,i=2){return Sx(e,t,i)}},va=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];wm(e),Am(i,e);let a=e.length;t.forEach(wm);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,Am(i,t[l]);let o=Df.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function wm(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Am(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ji=class n extends Lt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,u=e/o,f=t/l,d=[],p=[],y=[],m=[];for(let g=0;g<h;g++){let b=g*f-a;for(let x=0;x<c;x++){let _=x*u-s;p.push(_,-b,0),y.push(0,0,1),m.push(x/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<o;b++){let x=b+c*g,_=b+c*(g+1),T=b+1+c*(g+1),w=b+1+c*g;d.push(x,_,w),d.push(_,T,w)}this.setIndex(d),this.setAttribute("position",new ct(p,3)),this.setAttribute("normal",new ct(y,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var nl=class n extends Lt{constructor(e=new Pa([new ye(0,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new ct(r,3)),this.setAttribute("normal",new ct(s,3)),this.setAttribute("uv",new ct(a,2));function c(h){let u=r.length/3,f=h.extractPoints(t),d=f.shape,p=f.holes;va.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let b=p[m];va.isClockWise(b)===!0&&(p[m]=b.reverse())}let y=va.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let b=p[m];d=d.concat(b)}for(let m=0,g=d.length;m<g;m++){let b=d[m];r.push(b.x,b.y,0),s.push(0,0,1),a.push(b.x,b.y)}for(let m=0,g=y.length;m<g;m++){let b=y[m],x=b[0]+u,_=b[1]+u,T=b[2]+u;i.push(x,_,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return kx(t,e)}static fromJSON(e,t){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];i.push(a)}return new n(i,e.curveSegments)}};function kx(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}var Zr=class n extends Lt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new F,f=new F,d=[],p=[],y=[],m=[];for(let g=0;g<=i;g++){let b=[],x=g/i,_=a+x*o,T=e*Math.cos(_),w=Math.sqrt(e*e-T*T),v=0;g===0&&a===0?v=.5/t:g===i&&l===Math.PI&&(v=-.5/t);for(let M=0;M<=t;M++){let R=M/t,C=r+R*s;u.x=-w*Math.cos(C),u.y=T,u.z=w*Math.sin(C),p.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),m.push(R+v,1-x),b.push(c++)}h.push(b)}for(let g=0;g<i;g++)for(let b=0;b<t;b++){let x=h[g][b+1],_=h[g][b],T=h[g+1][b],w=h[g+1][b+1];(g!==0||a>0)&&d.push(x,_,w),(g!==i-1||l<Math.PI)&&d.push(_,T,w)}this.setIndex(d),this.setAttribute("position",new ct(p,3)),this.setAttribute("normal",new ct(y,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var As=class n extends Lt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);let l=[],c=[],h=[],u=[],f=new F,d=new F,p=new F;for(let y=0;y<=i;y++){let m=a+y/i*o;for(let g=0;g<=r;g++){let b=g/r*s;d.x=(e+t*Math.cos(m))*Math.cos(b),d.y=(e+t*Math.cos(m))*Math.sin(b),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),f.x=e*Math.cos(b),f.y=e*Math.sin(b),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/r),u.push(y/i)}}for(let y=1;y<=i;y++)for(let m=1;m<=r;m++){let g=(r+1)*y+m-1,b=(r+1)*(y-1)+m-1,x=(r+1)*(y-1)+m,_=(r+1)*y+m;l.push(g,b,_),l.push(b,x,_)}this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var La=class n extends Lt{constructor(e=new Jo(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,c=new ye,h=new F,u=[],f=[],d=[],p=[];y(),this.setIndex(p),this.setAttribute("position",new ct(u,3)),this.setAttribute("normal",new ct(f,3)),this.setAttribute("uv",new ct(d,2));function y(){for(let x=0;x<t;x++)m(x);m(s===!1?t:0),b(),g()}function m(x){h=e.getPointAt(x/t,h);let _=a.normals[x],T=a.binormals[x];for(let w=0;w<=r;w++){let v=w/r*Math.PI*2,M=Math.sin(v),R=-Math.cos(v);l.x=R*_.x+M*T.x,l.y=R*_.y+M*T.y,l.z=R*_.z+M*T.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let x=1;x<=t;x++)for(let _=1;_<=r;_++){let T=(r+1)*(x-1)+(_-1),w=(r+1)*x+(_-1),v=(r+1)*x+_,M=(r+1)*(x-1)+_;p.push(T,w,M),p.push(w,v,M)}}function b(){for(let x=0;x<=t;x++)for(let _=0;_<=r;_++)c.x=x/t,c.y=_/r,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Pf[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Ls(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(Em(r))r.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Em(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Rn(n){let e={};for(let t=0;t<n.length;t++){let i=Ls(n[t]);for(let r in i)e[r]=i[r]}return e}function Em(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Gx(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function cd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var C0={clone:Ls,merge:Rn},Vx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qi=class extends Ii{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vx,this.fragmentShader=Hx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ls(e.uniforms),this.uniformsGroups=Gx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ce().setHex(r.value);break;case"v2":this.uniforms[i].value=new ye().fromArray(r.value);break;case"v3":this.uniforms[i].value=new F().fromArray(r.value);break;case"v4":this.uniforms[i].value=new yt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Xe().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Ve().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Qc=class extends Qi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},wt=class extends Ii{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ml,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},qn=class extends wt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ye(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return _s('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){_s('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var il=class extends Ii{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ml,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=ph,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},eh=class extends Ii{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=o0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},th=class extends Ii{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fa(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Rc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Jr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},nh=class extends Jr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ef,endingEnd:Ef}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Tf:s=e,o=2*t-i;break;case Cf:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Tf:a=e,l=2*i-t;break;case Cf:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-t)/(r-t),y=p*p,m=y*p,g=-f*m+2*f*y-f*p,b=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*p+1,x=(-1-d)*m+(1.5+d)*y+.5*p,_=d*m-d*y;for(let T=0;T!==o;++T)s[T]=g*a[h+T]+b*a[c+T]+x*a[l+T]+_*a[u+T];return s}},ih=class extends Jr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(r-t),u=1-h;for(let f=0;f!==o;++f)s[f]=a[c+f]*u+a[l+f]*h;return s}},rh=class extends Jr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},sh=class extends Jr{interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-t)/(r-t),y=1-p;for(let m=0;m!==o;++m)s[m]=a[c+m]*y+a[l+m]*p;return s}let f=o*2,d=e-1;for(let p=0;p!==o;++p){let y=a[c+p],m=a[l+p],g=d*f+p*2,b=u[g],x=u[g+1],_=e*f+p*2,T=h[_],w=h[_+1],v=Xx(i,t,b,T,r);s[p]=R0(v,y,x,w,m)}return s}};function R0(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function Wx(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function Xx(n,e,t,i,r){let s=(n-e)/(r-e);for(let a=0;a<8;a++){let o=R0(s,e,t,i,r)-n;if(Math.abs(o)<1e-10)break;let l=Wx(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var ni=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fa(t,this.TimeBufferType),this.values=fa(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:fa(e.times,Array),values:fa(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Rc(e.settings)&&(i.settings={inTangents:fa(e.settings.inTangents,Array),outTangents:fa(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new rh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ih(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new sh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Po:t=this.InterpolantFactoryMethodDiscrete;break;case Hc:t=this.InterpolantFactoryMethodLinear;break;case Lc:t=this.InterpolantFactoryMethodSmooth;break;case Af:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Oe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Po;case this.InterpolantFactoryMethodLinear:return Hc;case this.InterpolantFactoryMethodSmooth:return Lc;case this.InterpolantFactoryMethodBezier:return Af}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Rc(this.settings)&&(Tm(this.settings.inTangents,e),Tm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Rc(this.settings)&&(Cm(this.settings.inTangents,e),Cm(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&Yv(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Lc,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(r)l=!0;else{let u=o*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let y=t[u+p];if(y!==t[f+p]||y!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Rc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Tm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Cm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ni.prototype.ValueTypeName="";ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=Hc;var Kr=class extends ni{constructor(e,t,i){super(e,t,i)}};Kr.prototype.ValueTypeName="bool";Kr.prototype.ValueBufferType=Array;Kr.prototype.DefaultInterpolation=Po;Kr.prototype.InterpolantFactoryMethodLinear=void 0;Kr.prototype.InterpolantFactoryMethodSmooth=void 0;var ah=class extends ni{constructor(e,t,i,r){super(e,t,i,r)}};ah.prototype.ValueTypeName="color";var oh=class extends ni{constructor(e,t,i,r){super(e,t,i,r)}};oh.prototype.ValueTypeName="number";var lh=class extends Jr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)nn.slerpFlat(s,0,a,c-o,a,c,l);return s}},rl=class extends ni{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new lh(this.times,this.values,this.getValueSize(),e)}};rl.prototype.ValueTypeName="quaternion";rl.prototype.InterpolantFactoryMethodSmooth=void 0;var jr=class extends ni{constructor(e,t,i){super(e,t,i)}};jr.prototype.ValueTypeName="string";jr.prototype.ValueBufferType=Array;jr.prototype.DefaultInterpolation=Po;jr.prototype.InterpolantFactoryMethodLinear=void 0;jr.prototype.InterpolantFactoryMethodSmooth=void 0;var ch=class extends ni{constructor(e,t,i,r){super(e,t,i,r)}};ch.prototype.ValueTypeName="vector";var Nc={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Rm(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Rm(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Rm(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var hh=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},P0=new hh,Da=class{constructor(e){this.manager=e!==void 0?e:P0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Da.DEFAULT_MATERIAL_NAME="__DEFAULT";var da=new WeakMap,uh=class extends Da{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Nc.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let u=da.get(a);u===void 0&&(u=[],da.set(a,u)),u.push({onLoad:t,onError:r})}return a}let o=ya("img");function l(){h(),t&&t(this);let u=da.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}da.delete(this),s.manager.itemEnd(e)}function c(u){h(),r&&r(u),Nc.remove(`image:${e}`);let f=da.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}da.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Nc.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var sl=class extends Da{constructor(e){super(e)}load(e,t,i,r){let s=new Cn,a=new uh(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}},Na=class extends qt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},al=class extends Na{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Sf=new Ve,Pm=new F,Im=new F,ol=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yr,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Pm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Pm),Im.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Im),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Sf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Sf,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===_a||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Sf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Pc=new F,Ic=new nn,Zi=new F,ll=class extends qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Pc,Ic,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pc,Ic,Zi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Pc,Ic,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pc,Ic,Zi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Xr=new F,Lm=new ye,Dm=new ye,Tn=class extends ll{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Wc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Zu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wc*2*Math.atan(Math.tan(Zu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Xr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xr.x,Xr.y).multiplyScalar(-e/Xr.z),Xr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Xr.x,Xr.y).multiplyScalar(-e/Xr.z)}getViewSize(e,t){return this.getViewBounds(e,Lm,Dm),t.subVectors(Dm,Lm)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Zu*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Nf=class extends ol{constructor(){super(new Tn(90,1,.5,500)),this.isPointLightShadow=!0}},Es=class extends Na{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Nf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},cl=class extends ll{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ff=class extends ol{constructor(){super(new cl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hl=class extends Na{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.shadow=new Ff}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var pa=-90,ma=1,Fa=class extends qt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Tn(pa,ma,e,t);r.layers=this.layers,this.add(r);let s=new Tn(pa,ma,e,t);s.layers=this.layers,this.add(s);let a=new Tn(pa,ma,e,t);a.layers=this.layers,this.add(a);let o=new Tn(pa,ma,e,t);o.layers=this.layers,this.add(o);let l=new Tn(pa,ma,e,t);l.layers=this.layers,this.add(l);let c=new Tn(pa,ma,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===fi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_a)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},fh=class extends Tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var hd="\\[\\]\\.:\\/",qx=new RegExp("["+hd+"]","g"),ud="[^"+hd+"]",Yx="[^"+hd.replace("\\.","")+"]",$x=/((?:WC+[\/:])*)/.source.replace("WC",ud),Zx=/(WCOD+)?/.source.replace("WCOD",Yx),Jx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ud),Kx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ud),jx=new RegExp("^"+$x+Zx+Jx+Kx+"$"),Qx=["material","materials","bones","map"],Uf=class{constructor(e,t,i){let r=i||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},It=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(qx,"")}static parseTrackName(e){let t=jx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Qx.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=Uf;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dw=new Float32Array(1);var Nm=new Ve,ul=class{constructor(e,t,i=0,r=1/0){this.ray=new Mr(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Sa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Nm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Nm),this}intersectObject(e,t=!0,i=[]){return Of(e,this,i,t),i.sort(Fm),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Of(e[r],this,i,t);return i.sort(Fm),i}};function Fm(n,e){return n.distance-e.distance}function Of(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,o=s.length;a<o;a++)Of(s[a],e,t,!0)}}var vd=class vd{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};vd.prototype.isMatrix2=!0;var Bf=vd;function fd(n,e,t,i){let r=e_(i);switch(t){case td:return n*e;case Mh:return n*e/r.components*r.byteLength;case bh:return n*e/r.components*r.byteLength;case Qr:return n*e*2/r.components*r.byteLength;case Sh:return n*e*2/r.components*r.byteLength;case nd:return n*e*3/r.components*r.byteLength;case pi:return n*e*4/r.components*r.byteLength;case wh:return n*e*4/r.components*r.byteLength;case ml:case gl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case vl:case xl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Eh:case Ch:return Math.max(n,16)*Math.max(e,8)/4;case Ah:case Th:return Math.max(n,8)*Math.max(e,8)/2;case Rh:case Ph:case Lh:case Dh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ih:case _l:case Nh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Uh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Oh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Bh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case zh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case kh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Gh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Vh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Hh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Wh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Xh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case qh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Yh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case $h:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Zh:case Jh:case Kh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case jh:case Qh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case yl:case eu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function e_(n){switch(n){case Yn:case Kf:return{byteLength:1,components:1};case za:case jf:case Ni:return{byteLength:2,components:1};case _h:case yh:return{byteLength:2,components:4};case Di:case xh:case ii:return{byteLength:4,components:1};case Qf:case ed:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function j0(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function a_(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],y=u[d];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++f,u[f]=y)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let y=u[d];n.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var o_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,l_=`#ifdef USE_ALPHAHASH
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
#endif`,c_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,h_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,u_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,f_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,d_=`#ifdef USE_AOMAP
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
#endif`,p_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,m_=`#ifdef USE_BATCHING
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
#endif`,g_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,v_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,x_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,__=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,y_=`#ifdef USE_IRIDESCENCE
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
#endif`,M_=`#ifdef USE_BUMPMAP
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
#endif`,b_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,S_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,w_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,A_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,E_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,T_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,C_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,R_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,P_=`#define PI 3.141592653589793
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
} // validated`,I_=`vec3 transformedNormal = objectNormal;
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
#endif`,L_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,D_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,N_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,U_="gl_FragColor = linearToOutputTexel( gl_FragColor );",O_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,B_=`#ifdef USE_ENVMAP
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
#endif`,z_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,k_=`#ifdef USE_ENVMAP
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
#endif`,G_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,V_=`#ifdef USE_ENVMAP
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
#endif`,H_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,W_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,X_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,q_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Y_=`#ifdef USE_GRADIENTMAP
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
}`,$_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Z_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,J_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,K_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,j_=`#ifdef USE_ENVMAP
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
#endif`,Q_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ey=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ty=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ny=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,iy=`PhysicalMaterial material;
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
#endif`,ry=`uniform sampler2D dfgLUT;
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
}`,sy=`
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
#endif`,ay=`#if defined( RE_IndirectDiffuse )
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
#endif`,oy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ly=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,cy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,py=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,my=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gy=`#if defined( USE_POINTS_UV )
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
#endif`,vy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_y=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yy=`#if defined( USE_MORPHCOLORS )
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
#endif`,My=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,by=`#ifdef USE_MORPHTARGETS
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
#endif`,Sy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ay=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ey=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ty=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ry=`#ifdef USE_NORMALMAP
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
#endif`,Py=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Iy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ly=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ny=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Uy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Oy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,By=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ky=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xy=`float getShadowMask() {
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
}`,qy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yy=`#ifdef USE_SKINNING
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
#endif`,$y=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zy=`#ifdef USE_SKINNING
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
#endif`,Jy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ky=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,e1=`#ifdef USE_TRANSMISSION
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
#endif`,t1=`#ifdef USE_TRANSMISSION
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
#endif`,n1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,a1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,o1=`uniform sampler2D t2D;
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
}`,l1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c1=`uniform float backgroundBlurriness;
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
}`,h1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f1=`#include <common>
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
}`,d1=`#if DEPTH_PACKING == 3200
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
}`,p1=`#define DISTANCE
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
}`,m1=`#define DISTANCE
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
}`,g1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,v1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x1=`uniform float scale;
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
}`,_1=`uniform vec3 diffuse;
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
}`,y1=`#include <common>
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
}`,M1=`uniform vec3 diffuse;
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
}`,b1=`#define LAMBERT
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
}`,S1=`#define LAMBERT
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
}`,w1=`#define MATCAP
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
}`,A1=`#define MATCAP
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
}`,E1=`#define NORMAL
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
}`,T1=`#define NORMAL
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
}`,C1=`#define PHONG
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
}`,R1=`#define PHONG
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
}`,P1=`#define STANDARD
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
}`,I1=`#define STANDARD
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
}`,L1=`#define TOON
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
}`,D1=`#define TOON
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
}`,N1=`uniform float size;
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
}`,F1=`uniform vec3 diffuse;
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
}`,U1=`#include <common>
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
}`,O1=`uniform vec3 color;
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
}`,B1=`uniform float rotation;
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
}`,z1=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:o_,alphahash_pars_fragment:l_,alphamap_fragment:c_,alphamap_pars_fragment:h_,alphatest_fragment:u_,alphatest_pars_fragment:f_,aomap_fragment:d_,aomap_pars_fragment:p_,batching_pars_vertex:m_,batching_vertex:g_,begin_vertex:v_,beginnormal_vertex:x_,bsdfs:__,iridescence_fragment:y_,bumpmap_pars_fragment:M_,clipping_planes_fragment:b_,clipping_planes_pars_fragment:S_,clipping_planes_pars_vertex:w_,clipping_planes_vertex:A_,color_fragment:E_,color_pars_fragment:T_,color_pars_vertex:C_,color_vertex:R_,common:P_,defaultnormal_vertex:I_,displacementmap_pars_vertex:L_,displacementmap_vertex:D_,emissivemap_fragment:N_,emissivemap_pars_fragment:F_,colorspace_fragment:U_,colorspace_pars_fragment:O_,envmap_fragment:B_,envmap_common_pars_fragment:z_,envmap_pars_fragment:k_,envmap_pars_vertex:G_,envmap_physical_pars_fragment:j_,envmap_vertex:V_,fog_vertex:H_,fog_pars_vertex:W_,fog_fragment:X_,fog_pars_fragment:q_,gradientmap_pars_fragment:Y_,lightmap_pars_fragment:$_,lights_lambert_fragment:Z_,lights_lambert_pars_fragment:J_,lights_pars_begin:K_,lights_toon_fragment:Q_,lights_toon_pars_fragment:ey,lights_phong_fragment:ty,lights_phong_pars_fragment:ny,lights_physical_fragment:iy,lights_physical_pars_fragment:ry,lights_fragment_begin:sy,lights_fragment_maps:ay,lights_fragment_end:oy,lightprobes_pars_fragment:ly,logdepthbuf_fragment:cy,logdepthbuf_pars_fragment:hy,logdepthbuf_pars_vertex:uy,logdepthbuf_vertex:fy,map_fragment:dy,map_pars_fragment:py,map_particle_fragment:my,map_particle_pars_fragment:gy,metalnessmap_fragment:vy,metalnessmap_pars_fragment:xy,morphinstance_vertex:_y,morphcolor_vertex:yy,morphnormal_vertex:My,morphtarget_pars_vertex:by,morphtarget_vertex:Sy,normal_fragment_begin:wy,normal_fragment_maps:Ay,normal_pars_fragment:Ey,normal_pars_vertex:Ty,normal_vertex:Cy,normalmap_pars_fragment:Ry,clearcoat_normal_fragment_begin:Py,clearcoat_normal_fragment_maps:Iy,clearcoat_pars_fragment:Ly,iridescence_pars_fragment:Dy,opaque_fragment:Ny,packing:Fy,premultiplied_alpha_fragment:Uy,project_vertex:Oy,dithering_fragment:By,dithering_pars_fragment:zy,roughnessmap_fragment:ky,roughnessmap_pars_fragment:Gy,shadowmap_pars_fragment:Vy,shadowmap_pars_vertex:Hy,shadowmap_vertex:Wy,shadowmask_pars_fragment:Xy,skinbase_vertex:qy,skinning_pars_vertex:Yy,skinning_vertex:$y,skinnormal_vertex:Zy,specularmap_fragment:Jy,specularmap_pars_fragment:Ky,tonemapping_fragment:jy,tonemapping_pars_fragment:Qy,transmission_fragment:e1,transmission_pars_fragment:t1,uv_pars_fragment:n1,uv_pars_vertex:i1,uv_vertex:r1,worldpos_vertex:s1,background_vert:a1,background_frag:o1,backgroundCube_vert:l1,backgroundCube_frag:c1,cube_vert:h1,cube_frag:u1,depth_vert:f1,depth_frag:d1,distance_vert:p1,distance_frag:m1,equirect_vert:g1,equirect_frag:v1,linedashed_vert:x1,linedashed_frag:_1,meshbasic_vert:y1,meshbasic_frag:M1,meshlambert_vert:b1,meshlambert_frag:S1,meshmatcap_vert:w1,meshmatcap_frag:A1,meshnormal_vert:E1,meshnormal_frag:T1,meshphong_vert:C1,meshphong_frag:R1,meshphysical_vert:P1,meshphysical_frag:I1,meshtoon_vert:L1,meshtoon_frag:D1,points_vert:N1,points_frag:F1,shadow_vert:U1,shadow_frag:O1,sprite_vert:B1,sprite_frag:z1},be={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},ir={basic:{uniforms:Rn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Rn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ce(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Rn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Rn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Rn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Ce(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Rn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Rn([be.points,be.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Rn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Rn([be.common,be.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Rn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Rn([be.sprite,be.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:Rn([be.common,be.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:Rn([be.lights,be.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};ir.physical={uniforms:Rn([ir.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var nu={r:0,b:0,g:0},k1=new Ve,Q0=new Xe;Q0.set(-1,0,0,0,1,0,0,0,1);function G1(n,e,t,i,r,s){let a=new Ce(0),o=r===!0?0:1,l,c,h=null,u=0,f=null;function d(b){let x=b.isScene===!0?b.background:null;if(x&&x.isTexture){let _=b.backgroundBlurriness>0;x=e.get(x,_)}return x}function p(b){let x=!1,_=d(b);_===null?m(a,o):_&&_.isColor&&(m(_,1),x=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||x)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(b,x){let _=d(x);_&&_.isCubeTexture?(c===void 0&&(c=new He(new Ft(1,1,1),new Qi({name:"BackgroundCubeMaterial",uniforms:Ls(ir.backgroundCube.uniforms),vertexShader:ir.backgroundCube.vertexShader,fragmentShader:ir.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,w,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(k1.makeRotationFromEuler(x.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Q0),c.material.toneMapped=st.getTransfer(_.colorSpace)!==vt,(h!==_||u!==_.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new He(new ji(2,2),new Qi({name:"BackgroundMaterial",uniforms:Ls(ir.background.uniforms),vertexShader:ir.background.vertexShader,fragmentShader:ir.background.fragmentShader,side:er,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=st.getTransfer(_.colorSpace)!==vt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,f=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function m(b,x){b.getRGB(nu,cd(n)),t.buffers.color.setClear(nu.r,nu.g,nu.b,x,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,x=1){a.set(b),o=x,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,m(a,o)},render:p,addToRenderList:y,dispose:g}}function V1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,a=!1;function o(I,B,G,N,X){let E=!1,L=u(I,N,G,B);s!==L&&(s=L,c(s.object)),E=d(I,N,G,X),E&&p(I,N,G,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(E||a)&&(a=!1,_(I,B,G,N),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function h(I){return n.deleteVertexArray(I)}function u(I,B,G,N){let X=N.wireframe===!0,E=i[B.id];E===void 0&&(E={},i[B.id]=E);let L=I.isInstancedMesh===!0?I.id:0,U=E[L];U===void 0&&(U={},E[L]=U);let D=U[G.id];D===void 0&&(D={},U[G.id]=D);let V=D[X];return V===void 0&&(V=f(l()),D[X]=V),V}function f(I){let B=[],G=[],N=[];for(let X=0;X<t;X++)B[X]=0,G[X]=0,N[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:G,attributeDivisors:N,object:I,attributes:{},index:null}}function d(I,B,G,N){let X=s.attributes,E=B.attributes,L=0,U=G.getAttributes();for(let D in U)if(U[D].location>=0){let Z=X[D],ae=E[D];if(ae===void 0&&(D==="instanceMatrix"&&I.instanceMatrix&&(ae=I.instanceMatrix),D==="instanceColor"&&I.instanceColor&&(ae=I.instanceColor)),Z===void 0||Z.attribute!==ae||ae&&Z.data!==ae.data)return!0;L++}return s.attributesNum!==L||s.index!==N}function p(I,B,G,N){let X={},E=B.attributes,L=0,U=G.getAttributes();for(let D in U)if(U[D].location>=0){let Z=E[D];Z===void 0&&(D==="instanceMatrix"&&I.instanceMatrix&&(Z=I.instanceMatrix),D==="instanceColor"&&I.instanceColor&&(Z=I.instanceColor));let ae={};ae.attribute=Z,Z&&Z.data&&(ae.data=Z.data),X[D]=ae,L++}s.attributes=X,s.attributesNum=L,s.index=N}function y(){let I=s.newAttributes;for(let B=0,G=I.length;B<G;B++)I[B]=0}function m(I){g(I,0)}function g(I,B){let G=s.newAttributes,N=s.enabledAttributes,X=s.attributeDivisors;G[I]=1,N[I]===0&&(n.enableVertexAttribArray(I),N[I]=1),X[I]!==B&&(n.vertexAttribDivisor(I,B),X[I]=B)}function b(){let I=s.newAttributes,B=s.enabledAttributes;for(let G=0,N=B.length;G<N;G++)B[G]!==I[G]&&(n.disableVertexAttribArray(G),B[G]=0)}function x(I,B,G,N,X,E,L){L===!0?n.vertexAttribIPointer(I,B,G,X,E):n.vertexAttribPointer(I,B,G,N,X,E)}function _(I,B,G,N){y();let X=N.attributes,E=G.getAttributes(),L=B.defaultAttributeValues;for(let U in E){let D=E[U];if(D.location>=0){let V=X[U];if(V===void 0&&(U==="instanceMatrix"&&I.instanceMatrix&&(V=I.instanceMatrix),U==="instanceColor"&&I.instanceColor&&(V=I.instanceColor)),V!==void 0){let Z=V.normalized,ae=V.itemSize,_e=e.get(V);if(_e===void 0)continue;let $=_e.buffer,ne=_e.type,me=_e.bytesPerElement,Te=ne===n.INT||ne===n.UNSIGNED_INT||V.gpuType===xh;if(V.isInterleavedBufferAttribute){let le=V.data,Ue=le.isInterleavedBuffer===!0?le.stride:le.itemSize,Et=V.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let Ne=0;Ne<D.locationSize;Ne++)g(D.location+Ne,le.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Ne=0;Ne<D.locationSize;Ne++)m(D.location+Ne);n.bindBuffer(n.ARRAY_BUFFER,$);for(let Ne=0;Ne<D.locationSize;Ne++)x(D.location+Ne,ae/D.locationSize,ne,Z,Ue*me,(Et+ae/D.locationSize*Ne)*me,Te)}else{if(V.isInstancedBufferAttribute){for(let le=0;le<D.locationSize;le++)g(D.location+le,V.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let le=0;le<D.locationSize;le++)m(D.location+le);n.bindBuffer(n.ARRAY_BUFFER,$);for(let le=0;le<D.locationSize;le++)x(D.location+le,ae/D.locationSize,ne,Z,ae*me,ae/D.locationSize*le*me,Te)}}else if(L!==void 0){let Z=L[U];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(D.location,Z);break;case 3:n.vertexAttrib3fv(D.location,Z);break;case 4:n.vertexAttrib4fv(D.location,Z);break;default:n.vertexAttrib1fv(D.location,Z)}}}}b()}function T(){R();for(let I in i){let B=i[I];for(let G in B){let N=B[G];for(let X in N){let E=N[X];for(let L in E)h(E[L].object),delete E[L];delete N[X]}}delete i[I]}}function w(I){if(i[I.id]===void 0)return;let B=i[I.id];for(let G in B){let N=B[G];for(let X in N){let E=N[X];for(let L in E)h(E[L].object),delete E[L];delete N[X]}}delete i[I.id]}function v(I){for(let B in i){let G=i[B];for(let N in G){let X=G[N];if(X[I.id]===void 0)continue;let E=X[I.id];for(let L in E)h(E[L].object),delete E[L];delete X[I.id]}}}function M(I){for(let B in i){let G=i[B],N=I.isInstancedMesh===!0?I.id:0,X=G[N];if(X!==void 0){for(let E in X){let L=X[E];for(let U in L)h(L[U].object),delete L[U];delete X[E]}delete G[N],Object.keys(G).length===0&&delete i[B]}}}function R(){C(),a=!0,s!==r&&(s=r,c(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:R,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:m,disableUnusedAttributes:b}}function H1(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function W1(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(v){return!(v!==pi&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let M=v===Ni&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Yn&&v!==ii&&!M&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Oe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:b,maxVaryings:x,maxFragmentUniforms:_,maxSamples:T,samples:w}}function X1(n){let e=this,t=null,i=0,r=!1,s=!1,a=new Ci,o=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||r;return r=f,i=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!r||p===null||p.length===0||s&&!m)s?h(null):c();else{let b=s?0:i,x=b*4,_=g.clippingState||null;l.value=_,_=h(p,f,x,d);for(let T=0;T!==x;++T)_[T]=t[T];g.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,p){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=l.value,p!==!0||m===null){let g=d+y*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<g)&&(m=new Float32Array(g));for(let x=0,_=d;x!==y;++x,_+=4)a.copy(u[x]).applyMatrix4(b,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var wl=class extends ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Vo(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ft(5,5,5),s=new Qi({name:"CubemapFromEquirect",uniforms:Ls(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:rn,blending:Ts});s.uniforms.tEquirect.value=t;let a=new He(r,s),o=t.minFilter;return t.minFilter===Li&&(t.minFilter=tn),new Fa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},I0=256,q1=3,Y1=20,eg=256,tg=16,$1=3,Z1=new F,J1=new Ce,Ga=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Fa(1,10,null),this._boxMesh=new He(new Ft(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:a=256,position:o=Z1}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(J1));let m=new Fa(i,r,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=N0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=D0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(I0,_0(e))}_fromTexture(e,t){e.mapping===Ps||e.mapping===Ba?this._setSize(e.image.length===0?I0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=L0(e,!1,!1),i=Math.log2(e)-q1;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=L0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ps||e.mapping===Ba?(this._cubemapMaterial===null&&(this._cubemapMaterial=N0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=D0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=K1(),this._integrationMaterial=j1());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/tg);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-$1)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(eg*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Q1());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}};function L0(n,e,t){return new wl(n,{minFilter:Li,generateMipmaps:e,type:Ni,colorSpace:Io,depthBuffer:t})}function Al(n,e,t){return new Qi({name:n,uniforms:e,vertexShader:je.cube_vert,fragmentShader:t,side:rn,blending:Ts,depthTest:!1,depthWrite:!1})}function K1(){return Al("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${eg}u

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
	`)}function j1(){return Al("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:tg}},`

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
	`)}function Q1(){return Al("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Y1}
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
	`)}function D0(){return Al("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function N0(){return Al("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function eM(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,d=!1){return f==null?null:d?a(f):s(f)}function s(f){if(f&&f.isTexture){let d=f.mapping;if(d===mh||d===gh)if(e.has(f)){let p=e.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let y=new wl(p.height);return y.fromEquirectangularTexture(n,f),e.set(f,y),f.addEventListener("dispose",c),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===mh||d===gh,y=d===Ps||d===Ba;if(p||y){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new Ga(n)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let b=f.image;return p&&b&&b.height>0||y&&b&&l(b)?(i===null&&(i=new Ga(n)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===mh?f.mapping=Ps:d===gh&&(f.mapping=Ba),f}function l(f){let d=0,p=6;for(let y=0;y<p;y++)f[y]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:u}}function tM(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&_s("WebGLRenderer: "+i+" extension not supported."),r}}}function nM(n,e,t,i){let r={},s=new WeakMap,a=new FinalizationRegistry(p=>delete r[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete r[p.id],a.unregister(p);let y=s.get(p);y&&(e.remove(y),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,y){return r[y.id]!==void 0||(y.addEventListener("dispose",o),r[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(p){let y=p.attributes;for(let m in y)e.update(y[m],n.ARRAY_BUFFER)}function u(p){let y=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let b=y!==null?y.array.length:m.array.length/3-1,x=m.count>=65535?Oo:Uo,_=new x(Math.ceil(b/3)*6,1),T=_.array;if(y!==null){let v=y.array;g=y.version;for(let M=0,R=0;M<b;M+=3){let C=v[M+0],I=v[M+1],B=v[M+2];T[R++]=C,T[R++]=I,T[R++]=I,T[R++]=B,T[R++]=B,T[R++]=C}}else{g=m.version;for(let v=0,M=0;v<b;v+=3){let R=v+0,C=v+1,I=v+2;T[M++]=R,T[M++]=C,T[M++]=C,T[M++]=I,T[M++]=I,T[M++]=R}}_.version=g;let w=s.get(p);w&&e.remove(w),s.set(p,_)}function f(p){let y=s.get(p);if(y){let m=p.index;m!==null&&y.version<m.version&&u(p)}else u(p);return s.get(p)}function d(){for(let p in r){let y=r[p].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function iM(n,e,t){let i;function r(u){i=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,f){n.drawElements(i,f,s,u*a),t.update(f,i,1)}function c(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,s,u*a,d),t.update(f,i,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,u,0,d);let y=0;for(let m=0;m<d;m++)y+=f[m];t.update(y,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function rM(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:ze("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function sM(n,e,t){let i=new WeakMap,r=new yt;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let R=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],x=0;d===!0&&(x=1),p===!0&&(x=2),y===!0&&(x=3);let _=o.attributes.position.count*x,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let w=new Float32Array(_*T*4*u),v=new No(w,_,T,u);v.type=ii,v.needsUpdate=!0;let M=x*4;for(let C=0;C<u;C++){let I=m[C],B=g[C],G=b[C],N=_*T*4*C;for(let X=0;X<I.count;X++){let E=X*M;d===!0&&(r.fromBufferAttribute(I,X),w[N+E+0]=r.x,w[N+E+1]=r.y,w[N+E+2]=r.z,w[N+E+3]=0),p===!0&&(r.fromBufferAttribute(B,X),w[N+E+4]=r.x,w[N+E+5]=r.y,w[N+E+6]=r.z,w[N+E+7]=0),y===!0&&(r.fromBufferAttribute(G,X),w[N+E+8]=r.x,w[N+E+9]=r.y,w[N+E+10]=r.z,w[N+E+11]=G.itemSize===4?r.w:1)}}f={count:u,texture:v,size:new ye(_,T)},i.set(o,f),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function aM(n,e,t,i,r){let s=new WeakMap;function a(c){let h=r.render.frame,u=c.geometry,f=e.get(c,u);if(s.get(f)!==h&&(e.update(f),s.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return f}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var oM={[Wf]:"LINEAR_TONE_MAPPING",[Xf]:"REINHARD_TONE_MAPPING",[qf]:"CINEON_TONE_MAPPING",[dl]:"ACES_FILMIC_TONE_MAPPING",[$f]:"AGX_TONE_MAPPING",[Zf]:"NEUTRAL_TONE_MAPPING",[Yf]:"CUSTOM_TONE_MAPPING"};function lM(n,e,t,i,r,s){let a=new ei(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Lt;h.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ct([0,2,0,0,2,0],2));let u=new Qc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new He(h,u),d=new cl(-1,1,1,-1,0,1),p=null,y=null,m=!1,g,b=null,x=[],_=!1;this.setSize=function(T,w){a.setSize(T,w),o!==null&&o.setSize(T,w),l!==null&&l.setSize(T,w);for(let v=0;v<x.length;v++){let M=x[v];M.setSize&&M.setSize(T,w)}},this.setEffects=function(T){x=T,_=x.length>0&&x[0].isRenderPass===!0;let w=a.width,v=a.height;x.length>0&&o===null&&(o=new ei(w,v,{type:Ni,depthBuffer:!1,stencilBuffer:!1}),l=new ei(w,v,{type:Ni,depthBuffer:!1,stencilBuffer:!1}));let M=r===!0&&x.some(R=>R.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new Sr(w,v),s===!0&&(c.format=wr,c.type=Is)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let R=0;R<x.length;R++){let C=x[R];C.setSize&&C.setSize(w,v),M&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(T,w){if(m||T.toneMapping===tr&&x.length===0)return!1;if(b=w,w!==null){let v=w.width,M=w.height;(a.width!==v||a.height!==M)&&this.setSize(v,M)}return _===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=tr,!0},this.hasRenderPass=function(){return _},this.end=function(T,w){T.toneMapping=g,m=!0;let v=a,M=o;for(let R=0;R<x.length;R++){let C=x[R];C.enabled!==!1&&(C.render(T,M,v,w),C.needsSwap!==!1&&(v=M,M=M===o?l:o))}if(p!==T.outputColorSpace||y!==T.toneMapping){p=T.outputColorSpace,y=T.toneMapping,u.defines={},st.getTransfer(p)===vt&&(u.defines.SRGB_TRANSFER="");let R=oM[y];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(b),T.render(f,d),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var ng=new Cn,ig=new Sr(1,1),rg=new Ho(1),sg=new No,ag=new Yc,og=new Vo,F0=[],U0=[],O0=new Float32Array(16),B0=new Float32Array(9),z0=new Float32Array(4);function Va(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=F0[r];if(s===void 0&&(s=new Float32Array(r),F0[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function sn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function an(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function su(n,e){let t=U0[e];t===void 0&&(t=new Int32Array(e),U0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function cM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function hM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2fv(this.addr,e),an(t,e)}}function uM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;n.uniform3fv(this.addr,e),an(t,e)}}function fM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4fv(this.addr,e),an(t,e)}}function dM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(sn(t,i))return;z0.set(i),n.uniformMatrix2fv(this.addr,!1,z0),an(t,i)}}function pM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(sn(t,i))return;B0.set(i),n.uniformMatrix3fv(this.addr,!1,B0),an(t,i)}}function mM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(sn(t,i))return;O0.set(i),n.uniformMatrix4fv(this.addr,!1,O0),an(t,i)}}function gM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function vM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2iv(this.addr,e),an(t,e)}}function xM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;n.uniform3iv(this.addr,e),an(t,e)}}function _M(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4iv(this.addr,e),an(t,e)}}function yM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function MM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2uiv(this.addr,e),an(t,e)}}function bM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;n.uniform3uiv(this.addr,e),an(t,e)}}function SM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4uiv(this.addr,e),an(t,e)}}function au(n){return n.version===0&&(n.compareFunction=sd,n.needsUpdate=!0),n}function wM(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=au(ig):s=ng,t.setTexture2D(e||s,r)}function AM(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||ag,r)}function EM(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=au(rg):s=og,t.setTextureCube(e||s,r)}function TM(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||sg,r)}function CM(n){switch(n){case 5126:return cM;case 35664:return hM;case 35665:return uM;case 35666:return fM;case 35674:return dM;case 35675:return pM;case 35676:return mM;case 5124:case 35670:return gM;case 35667:case 35671:return vM;case 35668:case 35672:return xM;case 35669:case 35673:return _M;case 5125:return yM;case 36294:return MM;case 36295:return bM;case 36296:return SM;case 35678:case 36198:case 36298:case 36306:case 35682:return wM;case 35679:case 36299:case 36307:return AM;case 35680:case 36300:case 36308:case 36293:return EM;case 36289:case 36303:case 36311:case 36292:return TM}}function RM(n,e){n.uniform1fv(this.addr,e)}function PM(n,e){let t=Va(e,this.size,2);n.uniform2fv(this.addr,t)}function IM(n,e){let t=Va(e,this.size,3);n.uniform3fv(this.addr,t)}function LM(n,e){let t=Va(e,this.size,4);n.uniform4fv(this.addr,t)}function DM(n,e){let t=Va(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function NM(n,e){let t=Va(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function FM(n,e){let t=Va(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function UM(n,e){n.uniform1iv(this.addr,e)}function OM(n,e){n.uniform2iv(this.addr,e)}function BM(n,e){n.uniform3iv(this.addr,e)}function zM(n,e){n.uniform4iv(this.addr,e)}function kM(n,e){n.uniform1uiv(this.addr,e)}function GM(n,e){n.uniform2uiv(this.addr,e)}function VM(n,e){n.uniform3uiv(this.addr,e)}function HM(n,e){n.uniform4uiv(this.addr,e)}function WM(n,e,t){let i=this.cache,r=e.length,s=su(t,r);sn(i,s)||(n.uniform1iv(this.addr,s),an(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=au(ig):a=ng;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function XM(n,e,t){let i=this.cache,r=e.length,s=su(t,r);sn(i,s)||(n.uniform1iv(this.addr,s),an(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||ag,s[a])}function qM(n,e,t){let i=this.cache,r=e.length,s=su(t,r);sn(i,s)||(n.uniform1iv(this.addr,s),an(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=au(rg):a=og;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function YM(n,e,t){let i=this.cache,r=e.length,s=su(t,r);sn(i,s)||(n.uniform1iv(this.addr,s),an(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||sg,s[a])}function $M(n){switch(n){case 5126:return RM;case 35664:return PM;case 35665:return IM;case 35666:return LM;case 35674:return DM;case 35675:return NM;case 35676:return FM;case 5124:case 35670:return UM;case 35667:case 35671:return OM;case 35668:case 35672:return BM;case 35669:case 35673:return zM;case 5125:return kM;case 36294:return GM;case 36295:return VM;case 36296:return HM;case 35678:case 36198:case 36298:case 36306:case 35682:return WM;case 35679:case 36299:case 36307:return XM;case 35680:case 36300:case 36308:case 36293:return qM;case 36289:case 36303:case 36311:case 36292:return YM}}var yd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=CM(t.type)}},Md=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$M(t.type)}},bd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},xd=/(\w+)(\])?(\[|\.)?/g;function k0(n,e){n.seq.push(e),n.map[e.id]=e}function ZM(n,e,t){let i=n.name,r=i.length;for(xd.lastIndex=0;;){let s=xd.exec(i),a=xd.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){k0(t,c===void 0?new yd(o,n,e):new Md(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new bd(o),k0(t,u)),t=u}}}var ka=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);ZM(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function G0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var JM=37297,KM=0;function jM(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var V0=new Xe;function QM(n){st._getMatrix(V0,st.workingColorSpace,n);let e=`mat3( ${V0.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case Lo:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function H0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+jM(n.getShaderSource(e),o)}else return s}function eb(n,e){let t=QM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var tb={[Wf]:"Linear",[Xf]:"Reinhard",[qf]:"Cineon",[dl]:"ACESFilmic",[$f]:"AgX",[Zf]:"Neutral",[Yf]:"Custom"};function nb(n,e){let t=tb[e];return t===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var iu=new F;function ib(){st.getLuminanceCoefficients(iu);let n=iu.x.toFixed(4),e=iu.y.toFixed(4),t=iu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sl).join(`
`)}function sb(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ab(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Sl(n){return n!==""}function W0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function X0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ob=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sd(n){return n.replace(ob,lb)}function lb(n,e){let t=je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Sd(t)}var cb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function q0(n){return n.replace(cb,hb)}function hb(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Y0(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var ub={[fl]:"SHADOWMAP_TYPE_PCF",[Ua]:"SHADOWMAP_TYPE_VSM"};function fb(n){return ub[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var db={[Ba]:"ENVMAP_MODE_REFRACTION"};function pb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":db[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var mb={[ph]:"ENVMAP_BLENDING_MULTIPLY",[i0]:"ENVMAP_BLENDING_MIX",[r0]:"ENVMAP_BLENDING_ADD"};function gb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":mb[n.combine]||"ENVMAP_BLENDING_NONE"}function vb(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=fb(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=pb(t),u=gb(t),f=rb(t),d=sb(s),p=r.createProgram(),y,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Sl).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Sl).join(`
`),m.length>0&&(m+=`
`)):(y=[Y0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sl).join(`
`),m=[Y0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==tr?"#define TONE_MAPPING":"",t.toneMapping!==tr?je.tonemapping_pars_fragment:"",t.toneMapping!==tr?nb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,eb("linearToOutputTexel",t.outputColorSpace),ib(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Sl).join(`
`)),a=Sd(a),a=W0(a,t),a=X0(a,t),o=Sd(o),o=W0(o,t),o=X0(o,t),a=q0(a),o=q0(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===od?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===od?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=g+y+a,x=g+m+o,_=G0(r,r.VERTEX_SHADER,b),T=G0(r,r.FRAGMENT_SHADER,x);r.attachShader(p,_),r.attachShader(p,T),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function w(C){if(n.debug.checkShaderErrors){let I=r.getProgramInfoLog(p)||"",B=r.getShaderInfoLog(_)||"",G=r.getShaderInfoLog(T)||"",N=I.trim(),X=B.trim(),E=G.trim(),L=!0,U=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(L=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,_,T);else{let D=H0(r,_,"vertex"),V=H0(r,T,"fragment");ze("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+D+`
`+V)}else N!==""?Oe("WebGLProgram: Program Info Log:",N):(X===""||E==="")&&(U=!1);U&&(C.diagnostics={runnable:L,programLog:N,vertexShader:{log:X,prefix:y},fragmentShader:{log:E,prefix:m}})}r.deleteShader(_),r.deleteShader(T),v=new ka(r,p),M=ab(r,p)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(p,JM)),R},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=KM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=T,this}var xb=0,wd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ad(e),t.set(e,i)),i}},Ad=class{constructor(e){this.id=xb++,this.code=e,this.usedTimes=0}};function _b(n){return n===Qr||n===_l||n===yl}function yb(n,e,t,i,r,s){let a=new Sa,o=new wd,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,M,R,C,I,B){let G=C.fog,N=I.geometry,X=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,E=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,L=e.get(v.envMap||X,E),U=f[v.type],D=i.precision;v.precision!==null&&(D=i.getMaxPrecision(v.precision),D!==v.precision&&Oe("WebGLProgram.getParameters:",v.precision,"not supported, using",D,"instead."));let V=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Z=V!==void 0?V.length:0,ae=0;N.morphAttributes.position!==void 0&&(ae=1),N.morphAttributes.normal!==void 0&&(ae=2),N.morphAttributes.color!==void 0&&(ae=3);let _e,$,ne,me;if(U){let Me=ir[U];_e=Me.vertexShader,$=Me.fragmentShader}else{_e=v.vertexShader,$=v.fragmentShader;let Me=o.getVertexShaderStage(v),_t=o.getFragmentShaderStage(v);o.update(v,Me,_t),ne=Me.id,me=_t.id}let Te=n.getRenderTarget(),le=n.state.buffers.depth.getReversed(),Ue=I.isInstancedMesh===!0,Et=I.isBatchedMesh===!0,Ne=!!v.map,tt=!!v.matcap,Qe=!!L,Ze=Qe&&L.isPMREMTexture===!0,Dt=!!v.aoMap,Tt=!!v.lightMap,gn=!!v.bumpMap&&v.wireframe===!1,Ct=!!v.normalMap,Hn=!!v.displacementMap,Xt=!!v.emissiveMap,bn=!!v.metalnessMap,Nn=!!v.roughnessMap,vn=v.anisotropy>0,k=v.clearcoat>0,Wn=v.diffuseRoughness>0,Rt=v.dispersion>0,Nt=v.retroreflectivity>0,xe=v.iridescence>0,en=v.sheen>0,Be=v.transmission>0,qe=vn&&!!v.anisotropyMap,P=k&&!!v.clearcoatMap,S=k&&!!v.clearcoatNormalMap,W=k&&!!v.clearcoatRoughnessMap,ie=Wn&&!!v.diffuseRoughnessMap,te=xe&&!!v.iridescenceMap,ce=xe&&!!v.iridescenceThicknessMap,ge=en&&!!v.sheenColorMap,K=en&&!!v.sheenRoughnessMap,j=!!v.specularMap,ue=!!v.specularColorMap,O=!!v.specularIntensityMap,Q=Be&&!!v.transmissionMap,J=Be&&!!v.thicknessMap,fe=!!v.gradientMap,oe=!!v.alphaMap,he=v.alphaTest>0,De=!!v.alphaHash,Ke=!!v.extensions,se=tr;v.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(se=n.toneMapping);let Fe=Ze?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,Je={shaderID:U,shaderType:v.type,shaderName:v.name,vertexShader:_e,fragmentShader:$,defines:v.defines,customVertexShaderID:ne,customFragmentShaderID:me,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:D,batching:Et,batchingColor:Et&&I._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&I.instanceColor!==null,instancingMorph:Ue&&I.morphTexture!==null,outputColorSpace:Te===null?n.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ne,matcap:tt,envMap:Qe,envMapMode:Qe&&L.mapping,envMapPMREM:Ze,envMapMaxLod:Ze?Fe.length-1:null,envMapSize:Ze?Fe[0].width:null,aoMap:Dt,lightMap:Tt,bumpMap:gn,normalMap:Ct,displacementMap:Hn,emissiveMap:Xt,normalMapObjectSpace:Ct&&v.normalMapType===l0,normalMapTangentSpace:Ct&&v.normalMapType===Ml,packedNormalMap:Ct&&v.normalMapType===Ml&&_b(v.normalMap.format),metalnessMap:bn,roughnessMap:Nn,anisotropy:vn,anisotropyMap:qe,clearcoat:k,clearcoatMap:P,clearcoatNormalMap:S,clearcoatRoughnessMap:W,diffuseRoughness:Wn,diffuseRoughnessMap:ie,dispersion:Rt,retroreflection:Nt,iridescence:xe,iridescenceMap:te,iridescenceThicknessMap:ce,sheen:en,sheenColorMap:ge,sheenRoughnessMap:K,specularMap:j,specularColorMap:ue,specularIntensityMap:O,transmission:Be,transmissionMap:Q,thicknessMap:J,gradientMap:fe,opaque:v.transparent===!1&&v.blending===Oa&&v.alphaToCoverage===!1,alphaMap:oe,alphaTest:he,alphaHash:De,combine:v.combine,mapUv:Ne&&d(v.map.channel),aoMapUv:Dt&&d(v.aoMap.channel),lightMapUv:Tt&&d(v.lightMap.channel),bumpMapUv:gn&&d(v.bumpMap.channel),normalMapUv:Ct&&d(v.normalMap.channel),displacementMapUv:Hn&&d(v.displacementMap.channel),emissiveMapUv:Xt&&d(v.emissiveMap.channel),metalnessMapUv:bn&&d(v.metalnessMap.channel),roughnessMapUv:Nn&&d(v.roughnessMap.channel),anisotropyMapUv:qe&&d(v.anisotropyMap.channel),clearcoatMapUv:P&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:te&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(v.sheenRoughnessMap.channel),specularMapUv:j&&d(v.specularMap.channel),specularColorMapUv:ue&&d(v.specularColorMap.channel),specularIntensityMapUv:O&&d(v.specularIntensityMap.channel),transmissionMapUv:Q&&d(v.transmissionMap.channel),thicknessMapUv:J&&d(v.thicknessMap.channel),alphaMapUv:oe&&d(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Ct||vn),vertexNormals:!!N.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(Ne||oe),fog:!!G,useFog:v.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||N.attributes.normal===void 0&&Ct===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:le,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:ae,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:B.filter(Me=>Me.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:se,decodeVideoTexture:Ne&&v.map.isVideoTexture===!0&&st.getTransfer(v.map.colorSpace)===vt,decodeVideoTextureEmissive:Xt&&v.emissiveMap.isVideoTexture===!0&&st.getTransfer(v.emissiveMap.colorSpace)===vt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===_n,flipSided:v.side===rn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ke&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&v.extensions.multiDraw===!0||Et)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Je.vertexUv1s=l.has(1),Je.vertexUv2s=l.has(2),Je.vertexUv3s=l.has(3),l.clear(),Je}function y(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)M.push(R),M.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(m(M,v),g(M,v),M.push(n.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function m(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function g(v,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function b(v){let M=f[v.type],R;if(M){let C=ir[M];R=C0.clone(C.uniforms)}else R=v.uniforms;return R}function x(v,M){let R=h.get(M);return R!==void 0?++R.usedTimes:(R=new vb(n,M,v,r),c.push(R),h.set(M,R)),R}function _(v){if(--v.usedTimes===0){let M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:b,acquireProgram:x,releaseProgram:_,releaseShaderCache:T,programs:c,dispose:w}}function Mb(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function bb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function $0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Z0(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,y,m,g){let b=n[e];return b===void 0?(b={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:m,group:g},n[e]=b):(b.id=f.id,b.object=f,b.geometry=d,b.material=p,b.materialVariant=a(f),b.groupOrder=y,b.renderOrder=f.renderOrder,b.z=m,b.group=g),e++,b}function l(f,d,p,y,m,g,b){b.reversedDepth===!0&&(m=-m);let x=o(f,d,p,y,m,g);p.transmission>0?i.push(x):p.transparent===!0?r.push(x):t.push(x)}function c(f,d,p,y,m,g){let b=o(f,d,p,y,m,g);p.transmission>0?i.unshift(b):p.transparent===!0?r.unshift(b):t.unshift(b)}function h(f,d){t.length>1&&t.sort(f||bb),i.length>1&&i.sort(d||$0),r.length>1&&r.sort(d||$0)}function u(){for(let f=e,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:u,sort:h}}function Sb(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new Z0,n.set(i,[a])):r>=s.length?(a=new Z0,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function wb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Ce};break;case"SpotLight":t={position:new F,direction:new F,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function Ab(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Eb=0;function Tb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Cb(n){let e=new wb,t=Ab(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);let r=new F,s=new Ve,a=new Ve;function o(c){let h=0,u=0,f=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let d=0,p=0,y=0,m=0,g=0,b=0,x=0,_=0,T=0,w=0,v=0,M=0,R=0,C=0;c.sort(Tb);for(let B=0,G=c.length;B<G;B++){let N=c[B],X=N.color,E=N.intensity,L=N.distance,U=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Qr?U=N.shadow.map.texture:U=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=X.r*E,u+=X.g*E,f+=X.b*E;else if(N.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(N.sh.coefficients[D],E);C++}else if(N.isSunLight){let D=e.get(N);if(D.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let V=N.shadow,Z=t.get(N);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[p]=Z,i.sunShadowMap[p]=U;let ae=V.getViewportCount();for(let _e=0;_e<ae;_e++)i.sunShadowMatrix[y+_e]=V.getMatrix(_e),i.sunShadowCascade[y+_e]=V._cascadeData[_e];y+=ae,p++}i.sun[d]=D,d++}else if(N.isDirectionalLight){let D=e.get(N);if(D.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let V=N.shadow,Z=t.get(N);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,i.directionalShadow[m]=Z,i.directionalShadowMap[m]=U,i.directionalShadowMatrix[m]=N.shadow.matrix,T++}i.directional[m]=D,m++}else if(N.isSpotLight){let D=e.get(N);D.position.setFromMatrixPosition(N.matrixWorld),D.color.copy(X).multiplyScalar(E),D.distance=L,D.coneCos=Math.cos(N.angle),D.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),D.decay=N.decay,i.spot[b]=D;let V=N.shadow;if(N.map&&(i.spotLightMap[M]=N.map,M++,V.updateMatrices(N),N.castShadow&&R++),i.spotLightMatrix[b]=V.matrix,N.castShadow){let Z=t.get(N);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,i.spotShadow[b]=Z,i.spotShadowMap[b]=U,v++}b++}else if(N.isRectAreaLight){let D=e.get(N);D.color.copy(X).multiplyScalar(E),D.halfWidth.set(N.width*.5,0,0),D.halfHeight.set(0,N.height*.5,0),i.rectArea[x]=D,x++}else if(N.isPointLight){let D=e.get(N);if(D.color.copy(N.color).multiplyScalar(N.intensity),D.distance=N.distance,D.decay=N.decay,N.castShadow){let V=N.shadow,Z=t.get(N);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,Z.shadowCameraNear=V.camera.near,Z.shadowCameraFar=V.camera.far,i.pointShadow[g]=Z,i.pointShadowMap[g]=U,i.pointShadowMatrix[g]=N.shadow.matrix,w++}i.point[g]=D,g++}else if(N.isHemisphereLight){let D=e.get(N);D.skyColor.copy(N.color).multiplyScalar(E),D.groundColor.copy(N.groundColor).multiplyScalar(E),i.hemi[_]=D,_++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let I=i.hash;(I.sunLength!==d||I.directionalLength!==m||I.pointLength!==g||I.spotLength!==b||I.rectAreaLength!==x||I.hemiLength!==_||I.numSunShadows!==p||I.numDirectionalShadows!==T||I.numPointShadows!==w||I.numSpotShadows!==v||I.numSpotMaps!==M||I.numLightProbes!==C)&&(i.sun.length=d,i.directional.length=m,i.spot.length=b,i.rectArea.length=x,i.point.length=g,i.hemi.length=_,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+M-R,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=C,I.sunLength=d,I.directionalLength=m,I.pointLength=g,I.spotLength=b,I.rectAreaLength=x,I.hemiLength=_,I.numSunShadows=p,I.numDirectionalShadows=T,I.numPointShadows=w,I.numSpotShadows=v,I.numSpotMaps=M,I.numLightProbes=C,i.version=Eb++)}function l(c,h){let u=0,f=0,d=0,p=0,y=0,m=0,g=h.matrixWorldInverse;for(let b=0,x=c.length;b<x;b++){let _=c[b];if(_.isSunLight){let T=i.sun[u];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(g),u++}else if(_.isDirectionalLight){let T=i.directional[f];T.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(g),f++}else if(_.isSpotLight){let T=i.spot[p];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let T=i.rectArea[y];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),a.identity(),s.copy(_.matrixWorld),s.premultiply(g),a.extractRotation(s),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(_.isPointLight){let T=i.point[d];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function J0(n){let e=new Cb(n),t=[],i=[],r=[];function s(u){h.camera=u,t.length=0,i.length=0,r.length=0}function a(u){u.isLightProbeGrid?r.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),r.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Rb(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new J0(n),e.set(r,[o])):s>=a.length?(o=new J0(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Pb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ib=`uniform sampler2D shadow_pass;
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
}`,Lb=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Db=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],K0=new Ve,bl=new F,_d=new F;function Nb(n,e,t){let i=new Yr,r=new ye,s=new ye,a=new yt,o=new eh,l=new th,c={},h=t.maxTextureSize,u={[er]:rn,[rn]:er,[_n]:_n},f=new Qi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:Pb,fragmentShader:Ib}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Lt;p.setAttribute("position",new lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new He(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fl;let g=this.type;this.render=function(w,v,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Bm&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fl);let R=n.getRenderTarget(),C=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Ts),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let G=g!==this.type;G&&v.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(X=>X.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,X=w.length;N<X;N++){let E=w[N],L=E.shadow;if(L===void 0){Oe("WebGLShadowMap:",E,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;r.copy(L.mapSize);let U=L.getFrameExtents();r.multiply(U),s.copy(L.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/U.x),r.x=s.x*U.x,L.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/U.y),r.y=s.y*U.y,L.mapSize.y=s.y));let D=n.state.buffers.depth.getReversed();if(L.camera._reversedDepth=D,L.map===null||G===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===Ua){if(E.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new ei(r.x,r.y,{format:Qr,type:Ni,minFilter:tn,magFilter:tn,generateMipmaps:!1}),L.map.texture.name=E.name+".shadowMap",L.map.depthTexture=new Sr(r.x,r.y,ii),L.map.depthTexture.name=E.name+".shadowMapDepth",L.map.depthTexture.format=yr,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=dn,L.map.depthTexture.magFilter=dn}else E.isPointLight?(L.map=new wl(r.x),L.map.depthTexture=new Ho(r.x,Di)):(L.map=new ei(r.x,r.y),L.map.depthTexture=new Sr(r.x,r.y,Di)),L.map.depthTexture.name=E.name+".shadowMap",L.map.depthTexture.format=yr,this.type===fl?(L.map.depthTexture.compareFunction=D?rd:id,L.map.depthTexture.minFilter=tn,L.map.depthTexture.magFilter=tn):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=dn,L.map.depthTexture.magFilter=dn);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==r.x||L.map.height!==r.y)&&L.map.setSize(r.x,r.y);let V=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();E.isPointLight!==!0&&L.updateMatrices(E,M);let Z=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:M.layers;for(let ae=0;ae<V;ae++){let _e=L.getCamera(ae);if(E.isPointLight){let $=L.camera,ne=L.matrix,me=E.distance||$.far;me!==$.far&&($.far=me,$.updateProjectionMatrix()),bl.setFromMatrixPosition(E.matrixWorld),$.position.copy(bl),_d.copy($.position),_d.add(Lb[ae]),$.up.copy(Db[ae]),$.lookAt(_d),$.updateMatrixWorld(),ne.makeTranslation(-bl.x,-bl.y,-bl.z),K0.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),L._frustum.setFromProjectionMatrix(K0,$.coordinateSystem,$.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)n.setRenderTarget(L.map,ae),n.clear();else{ae===0&&(n.setRenderTarget(L.map),n.clear());let $=L.getViewport(ae);a.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),B.viewport(a)}i=L.getFrustum(ae),_(v,M,_e,E,Z,this.type)}L.isPointLightShadow!==!0&&this.type===Ua&&b(L,M),L.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(R,C,I)};function b(w,v){let M=e.update(y);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new ei(r.x,r.y,{format:Qr,type:Ni}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(v,null,M,f,y,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(v,null,M,d,y,null)}function x(w,v,M,R){let C=null,I=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)C=I;else if(C=M.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let B=C.uuid,G=v.uuid,N=c[B];N===void 0&&(N={},c[B]=N);let X=N[G];X===void 0&&(X=C.clone(),N[G]=X,v.addEventListener("dispose",T)),C=X}if(C.visible=v.visible,C.wireframe=v.wireframe,R===Ua?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:u[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let B=n.properties.get(C);B.light=M}return C}function _(w,v,M,R,C,I){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===Ua)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let N=e.update(w),X=w.material;if(Array.isArray(X)){let E=N.groups;for(let L=0,U=E.length;L<U;L++){let D=E[L],V=X[D.materialIndex];if(V&&V.visible){let Z=x(w,V,R,I);w.onBeforeShadow(n,w,v,M,N,Z,D),n.renderBufferDirect(M,null,N,Z,w,D),w.onAfterShadow(n,w,v,M,N,Z,D)}}}else if(X.visible){let E=x(w,X,R,I);w.onBeforeShadow(n,w,v,M,N,E,null),n.renderBufferDirect(M,null,N,E,w,null),w.onAfterShadow(n,w,v,M,N,E,null)}}let G=w.children;for(let N=0,X=G.length;N<X;N++)_(G[N],v,M,R,C,I)}function T(w){w.target.removeEventListener("dispose",T);for(let M in c){let R=c[M],C=w.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}function Fb(n,e){function t(){let O=!1,Q=new yt,J=null,fe=new yt(0,0,0,0);return{setMask:function(oe){J!==oe&&!O&&(n.colorMask(oe,oe,oe,oe),J=oe)},setLocked:function(oe){O=oe},setClear:function(oe,he,De,Ke,se){se===!0&&(oe*=Ke,he*=Ke,De*=Ke),Q.set(oe,he,De,Ke),fe.equals(Q)===!1&&(n.clearColor(oe,he,De,Ke),fe.copy(Q))},reset:function(){O=!1,J=null,fe.set(-1,0,0,0)}}}function i(){let O=!1,Q=!1,J=null,fe=null,oe=null;return{setReversed:function(he){if(Q!==he){let De=e.get("EXT_clip_control");he?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),Q=he;let Ke=oe;oe=null,this.setClear(Ke)}},getReversed:function(){return Q},setTest:function(he){he?le(n.DEPTH_TEST):Ue(n.DEPTH_TEST)},setMask:function(he){J!==he&&!O&&(n.depthMask(he),J=he)},setFunc:function(he){if(Q&&(he=x0[he]),fe!==he){switch(he){case Fc:n.depthFunc(n.NEVER);break;case Uc:n.depthFunc(n.ALWAYS);break;case Oc:n.depthFunc(n.LESS);break;case xa:n.depthFunc(n.LEQUAL);break;case Bc:n.depthFunc(n.EQUAL);break;case zc:n.depthFunc(n.GEQUAL);break;case kc:n.depthFunc(n.GREATER);break;case Gc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}fe=he}},setLocked:function(he){O=he},setClear:function(he){oe!==he&&(oe=he,Q&&(he=1-he),n.clearDepth(he))},reset:function(){O=!1,J=null,fe=null,oe=null,Q=!1}}}function r(){let O=!1,Q=null,J=null,fe=null,oe=null,he=null,De=null,Ke=null,se=null;return{setTest:function(Fe){O||(Fe?le(n.STENCIL_TEST):Ue(n.STENCIL_TEST))},setMask:function(Fe){Q!==Fe&&!O&&(n.stencilMask(Fe),Q=Fe)},setFunc:function(Fe,Je,Me){(J!==Fe||fe!==Je||oe!==Me)&&(n.stencilFunc(Fe,Je,Me),J=Fe,fe=Je,oe=Me)},setOp:function(Fe,Je,Me){(he!==Fe||De!==Je||Ke!==Me)&&(n.stencilOp(Fe,Je,Me),he=Fe,De=Je,Ke=Me)},setLocked:function(Fe){O=Fe},setClear:function(Fe){se!==Fe&&(n.clearStencil(Fe),se=Fe)},reset:function(){O=!1,Q=null,J=null,fe=null,oe=null,he=null,De=null,Ke=null,se=null}}}let s=new t,a=new i,o=new r,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],y=null,m=!1,g=null,b=null,x=null,_=null,T=null,w=null,v=null,M=new Ce(0,0,0),R=0,C=!1,I=null,B=null,G=null,N=null,X=null,E=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,U=0,D=n.getParameter(n.VERSION);D.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(D)[1]),L=U>=1):D.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),L=U>=2);let V=null,Z={},ae=n.getParameter(n.SCISSOR_BOX),_e=n.getParameter(n.VIEWPORT),$=new yt().fromArray(ae),ne=new yt().fromArray(_e);function me(O,Q,J,fe){let oe=new Uint8Array(4),he=n.createTexture();n.bindTexture(O,he),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let De=0;De<J;De++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(Q,0,n.RGBA,1,1,fe,0,n.RGBA,n.UNSIGNED_BYTE,oe):n.texImage2D(Q+De,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,oe);return he}let Te={};Te[n.TEXTURE_2D]=me(n.TEXTURE_2D,n.TEXTURE_2D,1),Te[n.TEXTURE_CUBE_MAP]=me(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[n.TEXTURE_2D_ARRAY]=me(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Te[n.TEXTURE_3D]=me(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(n.DEPTH_TEST),a.setFunc(xa),gn(!1),Ct(zf),le(n.CULL_FACE),Dt(Ts);function le(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function Ue(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function Et(O,Q){return f[O]!==Q?(n.bindFramebuffer(O,Q),f[O]=Q,O===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Q),O===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Q),!0):!1}function Ne(O,Q){let J=p,fe=!1;if(O){J=d.get(Q),J===void 0&&(J=[],d.set(Q,J));let oe=O.textures;if(J.length!==oe.length||J[0]!==n.COLOR_ATTACHMENT0){for(let he=0,De=oe.length;he<De;he++)J[he]=n.COLOR_ATTACHMENT0+he;J.length=oe.length,fe=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,fe=!0);fe&&n.drawBuffers(J)}function tt(O){return y!==O?(n.useProgram(O),y=O,!0):!1}let Qe={[Rs]:n.FUNC_ADD,[km]:n.FUNC_SUBTRACT,[Gm]:n.FUNC_REVERSE_SUBTRACT};Qe[Vm]=n.MIN,Qe[Hm]=n.MAX;let Ze={[Wm]:n.ZERO,[Xm]:n.ONE,[qm]:n.SRC_COLOR,[Vf]:n.SRC_ALPHA,[jm]:n.SRC_ALPHA_SATURATE,[Jm]:n.DST_COLOR,[$m]:n.DST_ALPHA,[Ym]:n.ONE_MINUS_SRC_COLOR,[Hf]:n.ONE_MINUS_SRC_ALPHA,[Km]:n.ONE_MINUS_DST_COLOR,[Zm]:n.ONE_MINUS_DST_ALPHA,[Qm]:n.CONSTANT_COLOR,[e0]:n.ONE_MINUS_CONSTANT_COLOR,[t0]:n.CONSTANT_ALPHA,[n0]:n.ONE_MINUS_CONSTANT_ALPHA};function Dt(O,Q,J,fe,oe,he,De,Ke,se,Fe){if(O===Ts){m===!0&&(Ue(n.BLEND),m=!1);return}if(m===!1&&(le(n.BLEND),m=!0),O!==zm){if(O!==g||Fe!==C){if((b!==Rs||T!==Rs)&&(n.blendEquation(n.FUNC_ADD),b=Rs,T=Rs),Fe)switch(O){case Oa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cs:n.blendFunc(n.ONE,n.ONE);break;case kf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ze("WebGLState: Invalid blending: ",O);break}else switch(O){case Oa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case kf:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gf:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",O);break}x=null,_=null,w=null,v=null,M.set(0,0,0),R=0,g=O,C=Fe}return}oe=oe||Q,he=he||J,De=De||fe,(Q!==b||oe!==T)&&(n.blendEquationSeparate(Qe[Q],Qe[oe]),b=Q,T=oe),(J!==x||fe!==_||he!==w||De!==v)&&(n.blendFuncSeparate(Ze[J],Ze[fe],Ze[he],Ze[De]),x=J,_=fe,w=he,v=De),(Ke.equals(M)===!1||se!==R)&&(n.blendColor(Ke.r,Ke.g,Ke.b,se),M.copy(Ke),R=se),g=O,C=!1}function Tt(O,Q){O.side===_n?Ue(n.CULL_FACE):le(n.CULL_FACE);let J=O.side===rn;Q&&(J=!J),gn(J),O.blending===Oa&&O.transparent===!1?Dt(Ts):Dt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),s.setMask(O.colorWrite);let fe=O.stencilWrite;o.setTest(fe),fe&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Xt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?le(n.SAMPLE_ALPHA_TO_COVERAGE):Ue(n.SAMPLE_ALPHA_TO_COVERAGE)}function gn(O){I!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),I=O)}function Ct(O){O!==Um?(le(n.CULL_FACE),O!==B&&(O===zf?n.cullFace(n.BACK):O===Om?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ue(n.CULL_FACE),B=O}function Hn(O){O!==G&&(L&&n.lineWidth(O),G=O)}function Xt(O,Q,J){O?(le(n.POLYGON_OFFSET_FILL),(N!==Q||X!==J)&&(N=Q,X=J,a.getReversed()&&(Q=-Q,J=-J),n.polygonOffset(Q,J))):Ue(n.POLYGON_OFFSET_FILL)}function bn(O){O?le(n.SCISSOR_TEST):Ue(n.SCISSOR_TEST)}function Nn(O){O===void 0&&(O=n.TEXTURE0+E-1),V!==O&&(n.activeTexture(O),V=O)}function vn(O,Q,J){J===void 0&&(V===null?J=n.TEXTURE0+E-1:J=V);let fe=Z[J];fe===void 0&&(fe={type:void 0,texture:void 0},Z[J]=fe),(fe.type!==O||fe.texture!==Q)&&(V!==J&&(n.activeTexture(J),V=J),n.bindTexture(O,Q||Te[O]),fe.type=O,fe.texture=Q)}function k(){let O=Z[V];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Wn(){try{n.compressedTexImage2D(...arguments)}catch(O){ze("WebGLState:",O)}}function Rt(){try{n.compressedTexImage3D(...arguments)}catch(O){ze("WebGLState:",O)}}function Nt(){try{n.texSubImage2D(...arguments)}catch(O){ze("WebGLState:",O)}}function xe(){try{n.texSubImage3D(...arguments)}catch(O){ze("WebGLState:",O)}}function en(){try{n.compressedTexSubImage2D(...arguments)}catch(O){ze("WebGLState:",O)}}function Be(){try{n.compressedTexSubImage3D(...arguments)}catch(O){ze("WebGLState:",O)}}function qe(){try{n.texStorage2D(...arguments)}catch(O){ze("WebGLState:",O)}}function P(){try{n.texStorage3D(...arguments)}catch(O){ze("WebGLState:",O)}}function S(){try{n.texImage2D(...arguments)}catch(O){ze("WebGLState:",O)}}function W(){try{n.texImage3D(...arguments)}catch(O){ze("WebGLState:",O)}}function ie(O){return u[O]!==void 0?u[O]:n.getParameter(O)}function te(O,Q){u[O]!==Q&&(n.pixelStorei(O,Q),u[O]=Q)}function ce(O){$.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),$.copy(O))}function ge(O){ne.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),ne.copy(O))}function K(O,Q){let J=c.get(Q);J===void 0&&(J=new WeakMap,c.set(Q,J));let fe=J.get(O);fe===void 0&&(fe=n.getUniformBlockIndex(Q,O.name),n.uniformBlockBinding(Q,fe,fe),J.set(O,fe))}function j(O,Q,J){let oe=c.get(Q).get(O);l[oe]!==J&&(n.bindBufferBase(n.UNIFORM_BUFFER,oe,J),l[oe]=J)}function ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},V=null,Z={},f={},l={},d=new WeakMap,p=[],y=null,m=!1,g=null,b=null,x=null,_=null,T=null,w=null,v=null,M=new Ce(0,0,0),R=0,C=!1,I=null,B=null,G=null,N=null,X=null,$.set(0,0,n.canvas.width,n.canvas.height),ne.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:le,disable:Ue,bindFramebuffer:Et,drawBuffers:Ne,useProgram:tt,setBlending:Dt,setMaterial:Tt,setFlipSided:gn,setCullFace:Ct,setLineWidth:Hn,setPolygonOffset:Xt,setScissorTest:bn,activeTexture:Nn,bindTexture:vn,unbindTexture:k,compressedTexImage2D:Wn,compressedTexImage3D:Rt,texImage2D:S,texImage3D:W,pixelStorei:te,getParameter:ie,updateUBOMapping:K,uniformBlockBinding:j,texStorage2D:qe,texStorage3D:P,texSubImage2D:Nt,texSubImage3D:xe,compressedTexSubImage2D:en,compressedTexSubImage3D:Be,scissor:ce,viewport:ge,reset:ue}}function Ub(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ye,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,y=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,S){return m?new OffscreenCanvas(P,S):ya("canvas")}function b(P,S,W){let ie=1,te=qe(P);if((te.width>W||te.height>W)&&(ie=W/Math.max(te.width,te.height)),ie<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ce=Math.floor(ie*te.width),ge=Math.floor(ie*te.height);f===void 0&&(f=g(ce,ge));let K=S?g(ce,ge):f;return K.width=ce,K.height=ge,K.getContext("2d").drawImage(P,0,0,ce,ge),Oe("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+ce+"x"+ge+")."),K}else return"data"in P&&Oe("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),P;return P}function x(P){return P.generateMipmaps}function _(P){n.generateMipmap(P)}function T(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(P,S,W,ie,te,ce=!1){if(P!==null){if(n[P]!==void 0)return n[P];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ge;ie&&(ge=e.get("EXT_texture_norm16"),ge||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=S;if(S===n.RED&&(W===n.FLOAT&&(K=n.R32F),W===n.HALF_FLOAT&&(K=n.R16F),W===n.UNSIGNED_BYTE&&(K=n.R8),W===n.UNSIGNED_SHORT&&ge&&(K=ge.R16_EXT),W===n.SHORT&&ge&&(K=ge.R16_SNORM_EXT)),S===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(K=n.R8UI),W===n.UNSIGNED_SHORT&&(K=n.R16UI),W===n.UNSIGNED_INT&&(K=n.R32UI),W===n.BYTE&&(K=n.R8I),W===n.SHORT&&(K=n.R16I),W===n.INT&&(K=n.R32I)),S===n.RG&&(W===n.FLOAT&&(K=n.RG32F),W===n.HALF_FLOAT&&(K=n.RG16F),W===n.UNSIGNED_BYTE&&(K=n.RG8),W===n.UNSIGNED_SHORT&&ge&&(K=ge.RG16_EXT),W===n.SHORT&&ge&&(K=ge.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(K=n.RG8UI),W===n.UNSIGNED_SHORT&&(K=n.RG16UI),W===n.UNSIGNED_INT&&(K=n.RG32UI),W===n.BYTE&&(K=n.RG8I),W===n.SHORT&&(K=n.RG16I),W===n.INT&&(K=n.RG32I)),S===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(K=n.RGB8UI),W===n.UNSIGNED_SHORT&&(K=n.RGB16UI),W===n.UNSIGNED_INT&&(K=n.RGB32UI),W===n.BYTE&&(K=n.RGB8I),W===n.SHORT&&(K=n.RGB16I),W===n.INT&&(K=n.RGB32I)),S===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),W===n.UNSIGNED_INT&&(K=n.RGBA32UI),W===n.BYTE&&(K=n.RGBA8I),W===n.SHORT&&(K=n.RGBA16I),W===n.INT&&(K=n.RGBA32I)),S===n.RGB&&(W===n.UNSIGNED_SHORT&&ge&&(K=ge.RGB16_EXT),W===n.SHORT&&ge&&(K=ge.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),S===n.RGBA){let j=ce?Lo:st.getTransfer(te);W===n.FLOAT&&(K=n.RGBA32F),W===n.HALF_FLOAT&&(K=n.RGBA16F),W===n.UNSIGNED_BYTE&&(K=j===vt?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&ge&&(K=ge.RGBA16_EXT),W===n.SHORT&&ge&&(K=ge.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function v(P,S){let W;return P?S===null||S===Di||S===Is?W=n.DEPTH24_STENCIL8:S===ii?W=n.DEPTH32F_STENCIL8:S===za&&(W=n.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Di||S===Is?W=n.DEPTH_COMPONENT24:S===ii?W=n.DEPTH_COMPONENT32F:S===za&&(W=n.DEPTH_COMPONENT16),W}function M(P,S){return x(P)===!0||P.isFramebufferTexture&&P.minFilter!==dn&&P.minFilter!==tn?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function R(P){let S=new WeakRef(P);i.get(P).__ref=S,p.add(S),y.register(P,S,S)}function C(P){let S=i.get(P).__ref;S!==void 0&&(p.delete(S),y.unregister(S))}function I(P){G(P.target)}function B(P){N(P.target)}function G(P){P.removeEventListener("dispose",I),C(P),E(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function N(P){P.removeEventListener("dispose",B),C(P),U(P)}function X(){for(let P of p){let S=P.deref();S!==void 0&&(S.isRenderTarget===!0?N(S):G(S))}p.clear(),u.clear()}function E(P){let S=i.get(P);if(S.__webglInit===void 0)return;let W=P.source,ie=d.get(W);if(ie){let te=ie[S.__cacheKey];te.usedTimes--,te.usedTimes===0&&L(P),Object.keys(ie).length===0&&d.delete(W)}i.remove(P)}function L(P){let S=i.get(P);n.deleteTexture(S.__webglTexture);let W=P.source,ie=d.get(W);delete ie[S.__cacheKey],a.memory.textures--}function U(P){let S=i.get(P);S.__depthDisposeCallback&&S.__depthDisposeCallback();let W=P.depthTexture;if(W&&W.renderTarget===P&&G(W),P.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(S.__webglFramebuffer[te]))for(let ce=0;ce<S.__webglFramebuffer[te].length;ce++)n.deleteFramebuffer(S.__webglFramebuffer[te][ce]);else n.deleteFramebuffer(S.__webglFramebuffer[te]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[te])}else{if(Array.isArray(S.__webglFramebuffer))for(let te=0;te<S.__webglFramebuffer.length;te++)n.deleteFramebuffer(S.__webglFramebuffer[te]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let te=0;te<S.__webglColorRenderbuffer.length;te++)S.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[te]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ie=P.textures;for(let te=0,ce=ie.length;te<ce;te++){let ge=i.get(ie[te]);ge.__webglTexture&&(n.deleteTexture(ge.__webglTexture),a.memory.textures--),i.remove(ie[te])}i.remove(P)}let D=0;function V(){D=0}function Z(){return D}function ae(P){D=P}function _e(){let P=D;return P>=r.maxTextures&&Oe("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+r.maxTextures),D+=1,P}function $(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.mipmapsAutoUpdate),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function ne(P,S){let W=i.get(P);if(P.isVideoTexture&&en(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){let ie=P.image;if(ie===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{Tt(W,P,S);return}}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+S)}function me(P,S){let W=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){Tt(W,P,S);return}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+S)}function Te(P,S){let W=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){Tt(W,P,S);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+S)}function le(P,S){let W=i.get(P);if(P.version>0&&W.__version!==P.version){gn(W,P,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+S)}let Ue={[_r]:n.REPEAT,[Ji]:n.CLAMP_TO_EDGE,[Vc]:n.MIRRORED_REPEAT},Et={[dn]:n.NEAREST,[a0]:n.NEAREST_MIPMAP_NEAREST,[pl]:n.NEAREST_MIPMAP_LINEAR,[tn]:n.LINEAR,[vh]:n.LINEAR_MIPMAP_NEAREST,[Li]:n.LINEAR_MIPMAP_LINEAR},Ne={[h0]:n.NEVER,[sd]:n.ALWAYS,[u0]:n.LESS,[id]:n.LEQUAL,[f0]:n.EQUAL,[rd]:n.GEQUAL,[d0]:n.GREATER,[p0]:n.NOTEQUAL};function tt(P,S){if(S.type===ii&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===tn||S.magFilter===vh||S.magFilter===pl||S.magFilter===Li||S.minFilter===tn||S.minFilter===vh||S.minFilter===pl||S.minFilter===Li)&&Oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,Ue[S.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Ue[S.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Ue[S.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Et[S.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Et[S.minFilter]),S.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Ne[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===dn||S.minFilter!==pl&&S.minFilter!==Li||S.type===ii&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Qe(P,S){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",I),R(S));let ie=S.source,te=d.get(ie);te===void 0&&(te={},d.set(ie,te));let ce=$(S);if(ce!==P.__cacheKey){te[ce]===void 0&&(te[ce]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),te[ce].usedTimes++;let ge=te[P.__cacheKey];ge!==void 0&&(te[P.__cacheKey].usedTimes--,ge.usedTimes===0&&L(S)),P.__cacheKey=ce,P.__webglTexture=te[ce].texture}return W}function Ze(P,S,W){return Math.floor(Math.floor(P/W)/S)}function Dt(P,S,W,ie){let ce=P.updateRanges;if(ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,W,ie,S.data);else{ce.sort((O,Q)=>O.start-Q.start);let ge=0;for(let O=1;O<ce.length;O++){let Q=ce[ge],J=ce[O],fe=Q.start+Q.count,oe=Ze(J.start,S.width,4),he=Ze(Q.start,S.width,4);J.start<=fe+1&&oe===he&&Ze(J.start+J.count-1,S.width,4)===oe?Q.count=Math.max(Q.count,J.start+J.count-Q.start):(++ge,ce[ge]=J)}ce.length=ge+1;let K=t.getParameter(n.UNPACK_ROW_LENGTH),j=t.getParameter(n.UNPACK_SKIP_PIXELS),ue=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let O=0,Q=ce.length;O<Q;O++){let J=ce[O],fe=Math.floor(J.start/4),oe=Math.ceil(J.count/4),he=fe%S.width,De=Math.floor(fe/S.width),Ke=oe,se=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,he),t.pixelStorei(n.UNPACK_SKIP_ROWS,De),t.texSubImage2D(n.TEXTURE_2D,0,he,De,Ke,se,W,ie,S.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,K),t.pixelStorei(n.UNPACK_SKIP_PIXELS,j),t.pixelStorei(n.UNPACK_SKIP_ROWS,ue)}}function Tt(P,S,W){let ie=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ie=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ie=n.TEXTURE_3D);let te=Qe(P,S),ce=S.source;t.bindTexture(ie,P.__webglTexture,n.TEXTURE0+W);let ge=i.get(ce);if(ce.version!==ge.__version||te===!0){if(t.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let se=st.getPrimaries(st.workingColorSpace),Fe=S.colorSpace===Fi?null:st.getPrimaries(S.colorSpace),Je=S.colorSpace===Fi||se===Fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je)}t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let j=b(S.image,!1,r.maxTextureSize);j=Be(S,j);let ue=s.convert(S.format,S.colorSpace),O=s.convert(S.type),Q=w(S.internalFormat,ue,O,S.normalized,S.colorSpace,S.isVideoTexture);tt(ie,S);let J,fe=S.mipmaps,oe=S.isVideoTexture!==!0,he=ge.__version===void 0||te===!0,De=ce.dataReady,Ke=M(S,j);if(S.isDepthTexture)Q=v(S.format===wr,S.type),he&&(oe?t.texStorage2D(n.TEXTURE_2D,1,Q,j.width,j.height):t.texImage2D(n.TEXTURE_2D,0,Q,j.width,j.height,0,ue,O,null));else if(S.isDataTexture)if(fe.length>0){oe&&he&&t.texStorage2D(n.TEXTURE_2D,Ke,Q,fe[0].width,fe[0].height);for(let se=0,Fe=fe.length;se<Fe;se++)J=fe[se],oe?De&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,J.width,J.height,ue,O,J.data):t.texImage2D(n.TEXTURE_2D,se,Q,J.width,J.height,0,ue,O,J.data);S.generateMipmaps=!1}else oe?(he&&t.texStorage2D(n.TEXTURE_2D,Ke,Q,j.width,j.height),De&&Dt(S,j,ue,O)):t.texImage2D(n.TEXTURE_2D,0,Q,j.width,j.height,0,ue,O,j.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){oe&&he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,Q,fe[0].width,fe[0].height,j.depth);for(let se=0,Fe=fe.length;se<Fe;se++)if(J=fe[se],S.format!==pi)if(ue!==null)if(oe){if(De)if(S.layerUpdates.size>0){let Je=fd(J.width,J.height,S.format,S.type);for(let Me of S.layerUpdates){let _t=J.data.subarray(Me*Je/J.data.BYTES_PER_ELEMENT,(Me+1)*Je/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,Me,J.width,J.height,1,ue,_t)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,J.width,J.height,j.depth,ue,J.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,Q,J.width,J.height,j.depth,0,J.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?De&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,J.width,J.height,j.depth,ue,O,J.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,Q,J.width,J.height,j.depth,0,ue,O,J.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{oe&&he&&t.texStorage2D(n.TEXTURE_2D,Ke,Q,fe[0].width,fe[0].height);for(let se=0,Fe=fe.length;se<Fe;se++)J=fe[se],S.format!==pi?ue!==null?oe?De&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,J.width,J.height,ue,J.data):t.compressedTexImage2D(n.TEXTURE_2D,se,Q,J.width,J.height,0,J.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?De&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,J.width,J.height,ue,O,J.data):t.texImage2D(n.TEXTURE_2D,se,Q,J.width,J.height,0,ue,O,J.data)}else if(S.isDataArrayTexture)if(oe){if(he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,Q,j.width,j.height,j.depth),De)if(S.layerUpdates.size>0){let se=fd(j.width,j.height,S.format,S.type);for(let Fe of S.layerUpdates){let Je=j.data.subarray(Fe*se/j.data.BYTES_PER_ELEMENT,(Fe+1)*se/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Fe,j.width,j.height,1,ue,O,Je)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ue,O,j.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Q,j.width,j.height,j.depth,0,ue,O,j.data);else if(S.isData3DTexture)oe?(he&&t.texStorage3D(n.TEXTURE_3D,Ke,Q,j.width,j.height,j.depth),De&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ue,O,j.data)):t.texImage3D(n.TEXTURE_3D,0,Q,j.width,j.height,j.depth,0,ue,O,j.data);else if(S.isFramebufferTexture){if(he)if(oe)t.texStorage2D(n.TEXTURE_2D,Ke,Q,j.width,j.height);else{let se=j.width,Fe=j.height;for(let Je=0;Je<Ke;Je++)t.texImage2D(n.TEXTURE_2D,Je,Q,se,Fe,0,ue,O,null),se>>=1,Fe>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){let se=n.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),j.parentNode!==se){se.appendChild(j),u.add(S),se.onpaint=Fe=>{let Je=Fe.changedElements;for(let Me of u)Je.includes(Me.image)&&(Me.needsUpdate=!0)},se.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,j);else{let Je=n.RGBA,Me=n.RGBA,_t=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Je,Me,_t,j)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(fe.length>0){if(oe&&he){let se=qe(fe[0]);t.texStorage2D(n.TEXTURE_2D,Ke,Q,se.width,se.height)}for(let se=0,Fe=fe.length;se<Fe;se++)J=fe[se],oe?De&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,ue,O,J):t.texImage2D(n.TEXTURE_2D,se,Q,ue,O,J);S.generateMipmaps=!1}else if(oe){if(he){let se=qe(j);t.texStorage2D(n.TEXTURE_2D,Ke,Q,se.width,se.height)}De&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,O,j)}else t.texImage2D(n.TEXTURE_2D,0,Q,ue,O,j);x(S)&&S.mipmapsAutoUpdate===!0&&_(ie),ge.__version=ce.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function gn(P,S,W){if(S.image.length!==6)return;let ie=Qe(P,S),te=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+W);let ce=i.get(te);if(te.version!==ce.__version||ie===!0){t.activeTexture(n.TEXTURE0+W);let ge=st.getPrimaries(st.workingColorSpace),K=S.colorSpace===Fi?null:st.getPrimaries(S.colorSpace),j=S.colorSpace===Fi||ge===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let ue=S.isCompressedTexture||S.image[0].isCompressedTexture,O=S.image[0]&&S.image[0].isDataTexture,Q=[];for(let Me=0;Me<6;Me++)!ue&&!O?Q[Me]=b(S.image[Me],!0,r.maxCubemapSize):Q[Me]=O?S.image[Me].image:S.image[Me],Q[Me]=Be(S,Q[Me]);let J=Q[0],fe=s.convert(S.format,S.colorSpace),oe=s.convert(S.type),he=w(S.internalFormat,fe,oe,S.normalized,S.colorSpace),De=S.isVideoTexture!==!0,Ke=ce.__version===void 0||ie===!0,se=te.dataReady,Fe=M(S,J);tt(n.TEXTURE_CUBE_MAP,S);let Je;if(S.isDepthTexture){if(he=v(S.format===wr,S.type),Ke)if(De)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,he,J.width,J.height);else for(let Me=0;Me<6;Me++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,he,J.width,J.height,0,fe,oe,null)}else if(ue){De&&Ke&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Fe,he,J.width,J.height);for(let Me=0;Me<6;Me++){Je=Q[Me].mipmaps;for(let _t=0;_t<Je.length;_t++){let cn=Je[_t];S.format!==pi?fe!==null?De?se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,_t,0,0,cn.width,cn.height,fe,cn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,_t,he,cn.width,cn.height,0,cn.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,_t,0,0,cn.width,cn.height,fe,oe,cn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,_t,he,cn.width,cn.height,0,fe,oe,cn.data)}}}else{if(Je=S.mipmaps,De&&Ke){Je.length>0&&Fe++;let Me=qe(Q[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Fe,he,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(O){De?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,Q[Me].width,Q[Me].height,fe,oe,Q[Me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,he,Q[Me].width,Q[Me].height,0,fe,oe,Q[Me].data);for(let _t=0;_t<Je.length;_t++){let zr=Je[_t].image[Me].image;De?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,_t+1,0,0,zr.width,zr.height,fe,oe,zr.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,_t+1,he,zr.width,zr.height,0,fe,oe,zr.data)}}else{De?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,fe,oe,Q[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,he,fe,oe,Q[Me]);for(let _t=0;_t<Je.length;_t++){let cn=Je[_t];De?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,_t+1,0,0,fe,oe,cn.image[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,_t+1,he,fe,oe,cn.image[Me])}}}x(S)&&S.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),ce.__version=te.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function Ct(P,S,W,ie,te,ce){let ge=s.convert(W.format,W.colorSpace),K=s.convert(W.type),j=w(W.internalFormat,ge,K,W.normalized,W.colorSpace),ue=i.get(S),O=i.get(W);if(O.__renderTarget=S,!ue.__hasExternalTextures){let Q=Math.max(1,S.width>>ce),J=Math.max(1,S.height>>ce);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,ce,j,Q,J,S.depth,0,ge,K,null):t.texImage2D(te,ce,j,Q,J,0,ge,K,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),xe(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,te,O.__webglTexture,0,Nt(S)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ie,te,O.__webglTexture,ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Hn(P,S,W){if(n.bindRenderbuffer(n.RENDERBUFFER,P),S.depthBuffer){let ie=S.depthTexture,te=ie&&ie.isDepthTexture?ie.type:null,ce=v(S.stencilBuffer,te),ge=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;xe(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Nt(S),ce,S.width,S.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt(S),ce,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ce,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,P)}else{let ie=S.textures;for(let te=0;te<ie.length;te++){let ce=ie[te],ge=s.convert(ce.format,ce.colorSpace),K=s.convert(ce.type),j=w(ce.internalFormat,ge,K,ce.normalized,ce.colorSpace);xe(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Nt(S),j,S.width,S.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt(S),j,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,j,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Xt(P,S,W){let ie=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=i.get(S.depthTexture);te.__renderTarget=S;let ce=ie?S.depthTexture.image[0]:S.depthTexture.image;(!te.__webglTexture||ce.width!==S.width||ce.height!==S.height)&&(ce.width=S.width,ce.height=S.height,S.depthTexture.needsUpdate=!0),ie?le(S.depthTexture,0):ne(S.depthTexture,0);let ge=te.__webglTexture,K=Nt(S),j=ie?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,ue=S.depthTexture.format===wr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===yr)xe(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,j,ge,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,ue,j,ge,0);else if(S.depthTexture.format===wr)xe(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,j,ge,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,ue,j,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function bn(P){let S=i.get(P),W=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let ie=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ie){let te=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ie.removeEventListener("dispose",te)};ie.addEventListener("dispose",te),S.__depthDisposeCallback=te}S.__boundDepthTexture=ie}if(P.depthTexture&&!S.__autoAllocateDepthBuffer)if(W)for(let ie=0;ie<6;ie++)Xt(S.__webglFramebuffer[ie],P,ie);else P.texture.mipmaps.length>0?Xt(S.__webglFramebuffer[0],P,0):Xt(S.__webglFramebuffer,P,0);else if(W){S.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[ie]),S.__webglDepthbuffer[ie]===void 0)S.__webglDepthbuffer[ie]=n.createRenderbuffer(),Hn(S.__webglDepthbuffer[ie],P,!1);else{let te=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=S.__webglDepthbuffer[ie];n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,ce)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Hn(S.__webglDepthbuffer,P,!1);else{let te=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Nn(P,S,W){let ie=i.get(P);S!==void 0&&Ct(ie.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&bn(P)}function vn(P){let S=P.texture,W=i.get(P),ie=i.get(S);P.addEventListener("dispose",B),R(P);let te=P.textures,ce=P.isWebGLCubeRenderTarget===!0,ge=te.length>1;if(ge||(ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture()),ie.__version=S.version,a.memory.textures++),ce){W.__webglFramebuffer=[];for(let K=0;K<6;K++)if(S.mipmaps.length>0){W.__webglFramebuffer[K]=[];for(let j=0;j<S.mipmaps.length;j++)W.__webglFramebuffer[K][j]=n.createFramebuffer()}else W.__webglFramebuffer[K]=n.createFramebuffer()}else{if(S.mipmaps.length>0){W.__webglFramebuffer=[];for(let K=0;K<S.mipmaps.length;K++)W.__webglFramebuffer[K]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(ge)for(let K=0,j=te.length;K<j;K++){let ue=i.get(te[K]);ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&xe(P)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let K=0;K<te.length;K++){let j=te[K];W.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[K]);let ue=s.convert(j.format,j.colorSpace),O=s.convert(j.type),Q=w(j.internalFormat,ue,O,j.normalized,j.colorSpace,P.isXRRenderTarget===!0),J=Nt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,Q,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,W.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),Hn(W.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ce){t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),tt(n.TEXTURE_CUBE_MAP,S);for(let K=0;K<6;K++)if(S.mipmaps.length>0)for(let j=0;j<S.mipmaps.length;j++)Ct(W.__webglFramebuffer[K][j],P,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,j);else Ct(W.__webglFramebuffer[K],P,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);x(S)?_(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let K=0,j=te.length;K<j;K++){let ue=te[K],O=i.get(ue),Q=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Q=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,O.__webglTexture),tt(Q,ue),Ct(W.__webglFramebuffer,P,ue,n.COLOR_ATTACHMENT0+K,Q,0),x(ue)&&_(Q)}t.unbindTexture()}else{let K=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(K=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,ie.__webglTexture),tt(K,S),S.mipmaps.length>0)for(let j=0;j<S.mipmaps.length;j++)Ct(W.__webglFramebuffer[j],P,S,n.COLOR_ATTACHMENT0,K,j);else Ct(W.__webglFramebuffer,P,S,n.COLOR_ATTACHMENT0,K,0);x(S)?_(K):S.mipmaps.length>0&&n.texParameteri(K,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&bn(P)}function k(P){let S=P.textures;for(let W=0,ie=S.length;W<ie;W++){let te=S[W];if(x(te)&&te.mipmapsAutoUpdate===!0){let ce=T(P),ge=i.get(te).__webglTexture;t.bindTexture(ce,ge),_(ce),t.unbindTexture()}}}let Wn=[];function Rt(P){if(P.samples>0){if(xe(P)===!1){let S=P.textures,W=P.width,ie=P.height,te=n.COLOR_BUFFER_BIT,ce=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=i.get(P),K=S.length>1;if(K)for(let ue=0;ue<S.length;ue++)t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let ue=0;ue<S.length;ue++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ge.__webglColorRenderbuffer[ue]);let O=i.get(S[ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,O,0)}n.blitFramebuffer(0,0,W,ie,0,0,W,ie,te,n.NEAREST),l===!0&&(Wn.length=0,Wn.push(n.COLOR_ATTACHMENT0+ue),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Wn.push(ce),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Wn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let ue=0;ue<S.length;ue++){t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,ge.__webglColorRenderbuffer[ue]);let O=i.get(S[ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,O,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let S=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Nt(P){return Math.min(r.maxSamples,P.samples)}function xe(P){let S=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function en(P){let S=a.render.frame;h.get(P)!==S&&(h.set(P,S),P.update())}function Be(P,S){let W=P.colorSpace,ie=P.format,te=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==Io&&W!==Fi&&(st.getTransfer(W)===vt?(ie!==pi||te!==Yn)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",W)),S}function qe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=_e,this.resetTextureUnits=V,this.getTextureUnits=Z,this.setTextureUnits=ae,this.setTexture2D=ne,this.setTexture2DArray=me,this.setTexture3D=Te,this.setTextureCube=le,this.rebindTextures=Nn,this.setupRenderTarget=vn,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=bn,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=xe,this.dispose=X}function Ob(n,e){function t(i,r=Fi){let s,a=st.getTransfer(r);if(i===Yn)return n.UNSIGNED_BYTE;if(i===_h)return n.UNSIGNED_SHORT_4_4_4_4;if(i===yh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Qf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ed)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Kf)return n.BYTE;if(i===jf)return n.SHORT;if(i===za)return n.UNSIGNED_SHORT;if(i===xh)return n.INT;if(i===Di)return n.UNSIGNED_INT;if(i===ii)return n.FLOAT;if(i===Ni)return n.HALF_FLOAT;if(i===td)return n.ALPHA;if(i===nd)return n.RGB;if(i===pi)return n.RGBA;if(i===yr)return n.DEPTH_COMPONENT;if(i===wr)return n.DEPTH_STENCIL;if(i===Mh)return n.RED;if(i===bh)return n.RED_INTEGER;if(i===Qr)return n.RG;if(i===Sh)return n.RG_INTEGER;if(i===wh)return n.RGBA_INTEGER;if(i===ml||i===gl||i===vl||i===xl)if(a===vt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ml)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===gl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===vl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===xl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ml)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===gl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===vl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===xl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ah||i===Eh||i===Th||i===Ch)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ah)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Eh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Th)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ch)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Rh||i===Ph||i===Ih||i===Lh||i===Dh||i===_l||i===Nh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Rh||i===Ph)return a===vt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ih)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Lh)return s.COMPRESSED_R11_EAC;if(i===Dh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===_l)return s.COMPRESSED_RG11_EAC;if(i===Nh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Fh||i===Uh||i===Oh||i===Bh||i===zh||i===kh||i===Gh||i===Vh||i===Hh||i===Wh||i===Xh||i===qh||i===Yh||i===$h)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Fh)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Uh)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Oh)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bh)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zh)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===kh)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Gh)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vh)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Hh)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Wh)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xh)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===qh)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Yh)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===$h)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zh||i===Jh||i===Kh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Zh)return a===vt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Jh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Kh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jh||i===Qh||i===yl||i===eu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===jh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Qh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===yl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===eu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Is?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Bb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zb=`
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

}`,Ed=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Wo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Qi({vertexShader:Bb,fragmentShader:zb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new He(new ji(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Td=class extends Ki{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,y=typeof XRWebGLBinding<"u",m=new Ed,g={},b=t.getContextAttributes(),x=null,_=null,T=[],w=[],v=new ye,M=null,R=null,C=new Tn;C.viewport=new yt;let I=new Tn;I.viewport=new yt;let B=[C,I],G=new fh,N=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ne=T[$];return ne===void 0&&(ne=new wa,T[$]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function($){let ne=T[$];return ne===void 0&&(ne=new wa,T[$]=ne),ne.getGripSpace()},this.getHand=function($){let ne=T[$];return ne===void 0&&(ne=new wa,T[$]=ne),ne.getHandSpace()};function E($){let ne=w.indexOf($.inputSource);if(ne===-1)return;let me=T[ne];me!==void 0&&(me.update($.inputSource,$.frame,c||a),me.dispatchEvent({type:$.type,data:$.inputSource}))}function L(){r.removeEventListener("select",E),r.removeEventListener("selectstart",E),r.removeEventListener("selectend",E),r.removeEventListener("squeeze",E),r.removeEventListener("squeezestart",E),r.removeEventListener("squeezeend",E),r.removeEventListener("end",L),r.removeEventListener("inputsourceschange",U);for(let $=0;$<T.length;$++){let ne=w[$];ne!==null&&(w[$]=null,T[$].disconnect(ne))}N=null,X=null,m.reset();for(let $ in g)delete g[$];if(e.setRenderTarget(x),d=null,f=null,u=null,r=null,_=null,_e.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(v.width,v.height,!1),R!==null){let $=R.camera;$.fov=R.fov,$.zoom=R.zoom,$.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,i.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",E),r.addEventListener("selectstart",E),r.addEventListener("selectend",E),r.addEventListener("squeeze",E),r.addEventListener("squeezestart",E),r.addEventListener("squeezeend",E),r.addEventListener("end",L),r.addEventListener("inputsourceschange",U),b.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Te=null,le=null;b.depth&&(le=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=b.stencil?wr:yr,Te=b.stencil?Is:Di);let Ue={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(Ue),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new ei(f.textureWidth,f.textureHeight,{format:pi,type:Yn,depthTexture:new Sr(f.textureWidth,f.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let me={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,me),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new ei(d.framebufferWidth,d.framebufferHeight,{format:pi,type:Yn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),_e.setContext(r),_e.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function U($){for(let ne=0;ne<$.removed.length;ne++){let me=$.removed[ne],Te=w.indexOf(me);Te>=0&&(w[Te]=null,T[Te].disconnect(me))}for(let ne=0;ne<$.added.length;ne++){let me=$.added[ne],Te=w.indexOf(me);if(Te===-1){for(let Ue=0;Ue<T.length;Ue++)if(Ue>=w.length){w.push(me),Te=Ue;break}else if(w[Ue]===null){w[Ue]=me,Te=Ue;break}if(Te===-1)break}let le=T[Te];le&&le.connect(me)}}function D($,ne){ne===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ne.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let ne=$.near,me=$.far;m.texture!==null&&(m.depthNear>0&&(ne=m.depthNear),m.depthFar>0&&(me=m.depthFar)),G.near=I.near=C.near=ne,G.far=I.far=C.far=me,(N!==G.near||X!==G.far)&&(r.updateRenderState({depthNear:G.near,depthFar:G.far}),N=G.near,X=G.far),G.layers.mask=$.layers.mask|6,C.layers.mask=G.layers.mask&-5,I.layers.mask=G.layers.mask&-3;let Te=$.parent,le=G.cameras;D(G,Te);for(let Ue=0;Ue<le.length;Ue++)D(le[Ue],Te);G.projectionMatrix.copy(C.projectionMatrix),G.projectionMatrixInverse.copy(C.projectionMatrixInverse),R===null&&$.isPerspectiveCamera&&(R={camera:$,fov:$.fov,zoom:$.zoom}),V($,G,Te)};function V($,ne,me){me===null?$.matrix.copy(ne.matrixWorld):($.matrix.copy(me.matrixWorld),$.matrix.invert(),$.matrix.multiply(ne.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ne.projectionMatrix),$.projectionMatrixInverse.copy(ne.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Wc*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function($){return g[$]};let Z=null;function ae($,ne){if(h=ne.getViewerPose(c||a),p=ne,h!==null){let me=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let Te=!1;me.length!==G.cameras.length&&(G.cameras.length=0,Te=!0);for(let Ne=0;Ne<me.length;Ne++){let tt=me[Ne],Qe=null;if(d!==null)Qe=d.getViewport(tt);else{let Dt=u.getViewSubImage(f,tt);Qe=Dt.viewport,Ne===0&&(e.setRenderTargetTextures(_,Dt.colorTexture,Dt.depthStencilTexture),e.setRenderTarget(_))}let Ze=B[Ne];Ze===void 0&&(Ze=new Tn,Ze.layers.enable(Ne),Ze.viewport=new yt,B[Ne]=Ze),Ze.matrix.fromArray(tt.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(tt.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),Ne===0&&(G.matrix.copy(Ze.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Te===!0&&G.cameras.push(Ze)}let le=r.enabledFeatures;if(le&&le.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let Ne=u.getDepthInformation(me[0]);Ne&&Ne.isValid&&Ne.texture&&m.init(Ne,r.renderState)}if(le&&le.includes("camera-access")&&y){e.state.unbindTexture(),u=i.getBinding();for(let Ne=0;Ne<me.length;Ne++){let tt=me[Ne].camera;if(tt){let Qe=g[tt];Qe||(Qe=new Wo,g[tt]=Qe);let Ze=u.getCameraImage(tt);Qe.sourceTexture=Ze}}}}for(let me=0;me<T.length;me++){let Te=w[me],le=T[me];Te!==null&&le!==void 0&&le.update(Te,ne,c||a)}Z&&Z($,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),p=null}let _e=new j0;_e.setAnimationLoop(ae),this.setAnimationLoop=function($){Z=$},this.dispose=function(){}}},kb=new Ve,lg=new Xe;lg.set(-1,0,0,0,1,0,0,0,1);function Gb(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,cd(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,b,x,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),u(m,g)):g.isMeshPhongMaterial?(s(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,_)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),y(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,b,x):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===rn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===rn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let b=e.get(g),x=b.envMap,_=b.envMapRotation;x&&(m.envMap.value=x,m.envMapRotation.value.setFromMatrix4(kb.makeRotationFromEuler(_)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(lg),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,b,x){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*b,m.scale.value=x*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,b){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===rn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let b=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Vb(n,e,t,i){let r={},s={};function a(b,x){let _=x.program;i.uniformBlockBinding(b,_,r[b.id])}function o(b,x){let _=r[b.id];_===void 0&&(p(b),_=l(b),r[b.id]=_,b.addEventListener("dispose",m));let T=x.program;i.updateUBOMapping(b,T);let w=e.render.frame;s[b.id]!==w&&(c(b),s[b.id]=w)}function l(b){let x=n.createBuffer(),_=b.__size,T=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,_,T),n.bindBuffer(n.UNIFORM_BUFFER,null),x}function c(b){let x=r[b.id],_=b.uniforms,T=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let w=0,v=_.length;w<v;w++){let M=_[w];if(Array.isArray(M))for(let R=0,C=M.length;R<C;R++)h(M[R],w,R,T);else h(M,w,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(b,x,_,T){if(f(b,x,_,T)===!0){let w=b.__offset,v=b.value;if(Array.isArray(v)){let M=0;for(let R=0;R<v.length;R++){let C=v[R],I=y(C,!0);u(C,b.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,b.__data)}}function u(b,x,_){typeof b=="number"||typeof b=="boolean"?x[_]=b:b.isMatrix3?(x[_]=b.elements[0],x[_+1]=b.elements[1],x[_+2]=b.elements[2],x[_+3]=0,x[_+4]=b.elements[3],x[_+5]=b.elements[4],x[_+6]=b.elements[5],x[_+7]=0,x[_+8]=b.elements[6],x[_+9]=b.elements[7],x[_+10]=b.elements[8],x[_+11]=0):ArrayBuffer.isView(b)?x.set(b.subarray(0,x.length-_),_):b.toArray(x,_)}function f(b,x,_,T){let w=b.value,v=x+"_"+_;if(Array.isArray(w)){T[v]===void 0&&(T[v]=[]);let M=T[v],R=!1;for(let C=0;C<w.length;C++)d(w[C],M,C)===!0&&(R=!0);return R}return d(w,T,v)}function d(b,x,_){if(x[_]===void 0)return typeof b=="number"||typeof b=="boolean"?x[_]=b:ArrayBuffer.isView(b)?x[_]=b.slice():x[_]=b.clone(),!0;{let T=x[_];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return x[_]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(T.equals(b)===!1)return T.copy(b),!0}}return!1}function p(b){let x=b.uniforms,_=0,T=16;for(let v=0,M=x.length;v<M;v++){let R=Array.isArray(x[v])?x[v]:[x[v]];for(let C=0,I=R.length;C<I;C++){let B=R[C],G=Array.isArray(B.value)?B.value:[B.value],N=Array.isArray(x[v])||Array.isArray(B.value),X=_;for(let L=0,U=G.length;L<U;L++){let D=G[L],V=y(D,N),Z=_%T,ae=Z%V.boundary,_e=Z+ae;_+=ae,_e!==0&&T-_e<V.storage&&(_+=T-_e),L===0&&(X=_),_+=V.storage}let E=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new E((_-X)/Float32Array.BYTES_PER_ELEMENT),B.__offset=X}}let w=_%T;return w>0&&(_+=T-w),b.__size=_,b.__cache={},this}function y(b,x){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=16,_.storage=48):b.isMatrix4?(_.boundary=16,_.storage=64):b.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(_.boundary=16,_.storage=b.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",b),x===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(b){let x=b.target;x.removeEventListener("dispose",m),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function g(){for(let b in r)n.deleteBuffer(r[b]);r={},s={}}return{bind:a,update:o,dispose:g}}var Hb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),nr=null;function Wb(){return nr===null&&(nr=new br(Hb,16,16,Qr,Ni),nr.name="DFG_LUT",nr.minFilter=tn,nr.magFilter=tn,nr.wrapS=Ji,nr.wrapT=Ji,nr.generateMipmaps=!1,nr.needsUpdate=!0),nr}var ru=class{constructor(e={}){let{canvas:t=m0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Yn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let y=d,m=new Set([wh,Sh,bh]),g=new Set([Yn,Di,za,Is,_h,yh]),b=new Uint32Array(4),x=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},T=null,w=null,v=[],M=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=tr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,I=!1,B=null,G=null,N=null,X=null;this._outputColorSpace=Jt;let E=0,L=0,U=null,D=-1,V=null,Z=new yt,ae=new yt,_e=null,$=new Ce(0),ne=0,me=t.width,Te=t.height,le=1,Ue=null,Et=null,Ne=new yt(0,0,me,Te),tt=new yt(0,0,me,Te),Qe=!1,Ze=new Yr,Dt=new $c,Tt=!1,gn=!1,Ct=new Ve,Hn=new F,Xt=new yt,bn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Nn=!1;function vn(){return U===null?le:1}let k=i;function Wn(A,z){return t.getContext(A,z)}let Rt,Nt,xe,en,Be,qe,P,S,W,ie,te,ce,ge,K,j,ue,O,Q,J,fe,oe,he,De;try{let A={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Fe,!1),t.addEventListener("webglcontextrestored",Je,!1),t.addEventListener("webglcontextcreationerror",Me,!1),k===null){let z="webgl2";if(k=Wn(z,A),k===null)throw Wn(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(A){throw t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),ze("WebGLRenderer: "+A.message),A}function Ke(){Rt=new tM(k),Rt.init(),oe=new Ob(k,Rt),Nt=new W1(k,Rt,e,oe),xe=new Fb(k,Rt),Nt.reversedDepthBuffer&&f&&xe.buffers.depth.setReversed(!0),G=k.createFramebuffer(),N=k.createFramebuffer(),X=k.createFramebuffer(),en=new rM(k),Be=new Mb,qe=new Ub(k,Rt,xe,Be,Nt,oe,en),P=new eM(C),S=new a_(k),he=new V1(k,S),W=new nM(k,S,en,he),ie=new aM(k,W,S,he,en),Q=new sM(k,Nt,qe),j=new X1(Be),te=new yb(C,P,Rt,Nt,he,j),ce=new Gb(C,Be),ge=new Sb,K=new Rb(Rt),O=new G1(C,P,xe,ie,p,l),ue=new Nb(C,ie,Nt),De=new Vb(k,en,Nt,xe),J=new H1(k,Rt,en),fe=new iM(k,Rt,en),en.programs=te.programs,C.capabilities=Nt,C.extensions=Rt,C.properties=Be,C.renderLists=ge,C.shadowMap=ue,C.state=xe,C.info=en}y!==Yn&&(R=new lM(y,t.width,t.height,o,r,s));let se=new Td(C,k);this.xr=se,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let A=Rt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Rt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(A){A!==void 0&&(le=A,this.setSize(me,Te,!1))},this.getSize=function(A){return A.set(me,Te)},this.setSize=function(A,z,Y=!0){if(se.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}me=A,Te=z,t.width=Math.floor(A*le),t.height=Math.floor(z*le),Y===!0&&(t.style.width=A+"px",t.style.height=z+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(me*le,Te*le).floor()},this.setDrawingBufferSize=function(A,z,Y){me=A,Te=z,le=Y,t.width=Math.floor(A*Y),t.height=Math.floor(z*Y),this.setViewport(0,0,A,z)},this.setEffects=function(A){if(y===Yn){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let z=0;z<A.length;z++)if(A[z].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Z)},this.getViewport=function(A){return A.copy(Ne)},this.setViewport=function(A,z,Y,H){A.isVector4?Ne.set(A.x,A.y,A.z,A.w):Ne.set(A,z,Y,H),xe.viewport(Z.copy(Ne).multiplyScalar(vn()).round())},this.getScissor=function(A){return A.copy(tt)},this.setScissor=function(A,z,Y,H){A.isVector4?tt.set(A.x,A.y,A.z,A.w):tt.set(A,z,Y,H),xe.scissor(ae.copy(tt).multiplyScalar(vn()).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(A){xe.setScissorTest(Qe=A)},this.setOpaqueSort=function(A){Ue=A},this.setTransparentSort=function(A){Et=A},this.getClearColor=function(A){return A.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,Y=!0){let H=0;if(A){let q=!1;if(U!==null){let ve=U.texture.format;q=m.has(ve)}if(q){let ve=U.texture.type,Re=g.has(ve),pe=O.getClearColor(),Ee=O.getClearAlpha(),Le=pe.r,Ye=pe.g,it=pe.b;Re?(b[0]=Le,b[1]=Ye,b[2]=it,b[3]=Ee,k.clearBufferuiv(k.COLOR,0,b)):(x[0]=Le,x[1]=Ye,x[2]=it,x[3]=Ee,k.clearBufferiv(k.COLOR,0,x))}else H|=k.COLOR_BUFFER_BIT}z&&(H|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(H|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&k.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),B=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),O.dispose(),ge.dispose(),K.dispose(),qe.dispose(),Be.dispose(),P.dispose(),ie.dispose(),W.dispose(),he.dispose(),De.dispose(),te.dispose(),se.dispose(),se.removeEventListener("sessionstart",Up),se.removeEventListener("sessionend",Op),fs.stop()};function Fe(A){A.preventDefault(),Do("WebGLRenderer: Context Lost."),I=!0}function Je(){Do("WebGLRenderer: Context Restored."),I=!1;let A=en.autoReset,z=ue.enabled,Y=ue.autoUpdate,H=ue.needsUpdate,q=ue.type;Ke(),en.autoReset=A,ue.enabled=z,ue.autoUpdate=Y,ue.needsUpdate=H,ue.type=q}function Me(A){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function _t(A){let z=A.target;z.removeEventListener("dispose",_t),cn(z)}function cn(A){zr(A),Be.remove(A)}function zr(A){let z=Be.get(A).programs;z!==void 0&&(z.forEach(function(Y){te.releaseProgram(Y)}),A.isShaderMaterial&&te.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,Y,H,q,ve){z===null&&(z=bn);let Re=q.isMesh&&q.matrixWorld.determinantAffine()<0,pe=Gv(A,z,Y,H,q);xe.setMaterial(H,Re);let Ee=Y.index,Le=1;if(H.wireframe===!0){if(Ee=W.getWireframeAttribute(Y),Ee===void 0)return;Le=2}let Ye=Y.drawRange,it=Y.attributes.position,Pe=Ye.start*Le,rt=(Ye.start+Ye.count)*Le;ve!==null&&(Pe=Math.max(Pe,ve.start*Le),rt=Math.min(rt,(ve.start+ve.count)*Le)),Ee!==null?(Pe=Math.max(Pe,0),rt=Math.min(rt,Ee.count)):it!=null&&(Pe=Math.max(Pe,0),rt=Math.min(rt,it.count));let $t=rt-Pe;if($t<0||$t===1/0)return;he.setup(q,H,pe,Y,Ee);let Pt,At=J;if(Ee!==null&&(Pt=S.get(Ee),At=fe,At.setIndex(Pt)),q.isMesh)H.wireframe===!0?(xe.setLineWidth(H.wireframeLinewidth*vn()),At.setMode(k.LINES)):At.setMode(k.TRIANGLES);else if(q.isLine){let Sn=H.linewidth;Sn===void 0&&(Sn=1),xe.setLineWidth(Sn*vn()),q.isLineSegments?At.setMode(k.LINES):q.isLineLoop?At.setMode(k.LINE_LOOP):At.setMode(k.LINE_STRIP)}else q.isPoints?At.setMode(k.POINTS):q.isSprite&&At.setMode(k.TRIANGLES);if(q.isBatchedMesh)if(Rt.get("WEBGL_multi_draw"))At.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Sn=q._multiDrawStarts,Ie=q._multiDrawCounts,Fn=q._multiDrawCount,dt=Ee?S.get(Ee).bytesPerElement:1,ds=Be.get(H).currentProgram.getUniforms();for(let wn=0;wn<Fn;wn++)ds.setValue(k,"_gl_DrawID",wn),At.render(Sn[wn]/dt,Ie[wn])}else if(q.isInstancedMesh)At.renderInstances(Pe,$t,q.count);else if(Y.isInstancedBufferGeometry){let Sn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ie=Math.min(Y.instanceCount,Sn);At.renderInstances(Pe,$t,Ie)}else At.render(Pe,$t)};function Fp(A,z,Y,H){B!==null&&A.isNodeMaterial&&B.setObject(H,A),Tt===!0&&j.setState(A,Y,!1),A.transparent===!0&&A.side===_n&&A.forceSinglePass===!1?(A.side=rn,A.needsUpdate=!0,go(A,z,H),A.side=er,A.needsUpdate=!0,go(A,z,H),A.side=_n):go(A,z,H)}this.compile=function(A,z,Y=null){Y===null&&(Y=A),B!==null&&B.renderStart(A,z,Y),w=K.get(Y),w.init(z),M.push(w),Y.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),A!==Y&&A.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),w.setupLights(),B!==null&&B.updateLights(w.state.lightsArray),gn=this.localClippingEnabled,Tt=j.init(this.clippingPlanes,gn),Tt===!0&&j.setGlobalState(this.clippingPlanes,z),B!==null&&ue.render(w.state.shadowsArray,Y,z);let H=new Set;return A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ve=q.material;if(ve)if(Array.isArray(ve))for(let Re=0;Re<ve.length;Re++){let pe=ve[Re];Fp(pe,Y,z,q),H.add(pe)}else Fp(ve,Y,z,q),H.add(ve)}),w=M.pop(),B!==null&&B.renderEnd(),H},this.compileAsync=function(A,z,Y=null){let H=this.compile(A,z,Y);return new Promise(q=>{function ve(){if(H.forEach(function(Re){let Ee=Be.get(Re).currentProgram;(Ee===void 0||Ee.isReady())&&H.delete(Re)}),H.size===0){q(A);return}setTimeout(ve,10)}Rt.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Yu=null;function zv(A){Yu&&Yu(A)}function Up(){fs.stop()}function Op(){fs.start()}let fs=new j0;fs.setAnimationLoop(zv),typeof self<"u"&&fs.setContext(self),this.setAnimationLoop=function(A){Yu=A,se.setAnimationLoop(A),A===null?fs.stop():fs.start()},se.addEventListener("sessionstart",Up),se.addEventListener("sessionend",Op),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;B!==null&&B.renderStart(A,z);let Y=se.enabled===!0&&se.isPresenting===!0,H=R!==null&&(U===null||Y)&&R.begin(C,U);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(z),z=se.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,z,U),w=K.get(A,M.length),w.init(z),w.state.textureUnits=qe.getTextureUnits(),M.push(w),Ct.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Dt.setFromArrayCamera(z):Ze.setFromProjectionMatrix(Ct,fi,z.reversedDepth),gn=this.localClippingEnabled,Tt=j.init(this.clippingPlanes,gn),T=ge.get(A,v.length),T.init(),v.push(T),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let Re=C.xr.getDepthSensingMesh();Re!==null&&$u(Re,z,-1/0,C.sortObjects)}$u(A,z,0,C.sortObjects),T.finish(),B!==null&&B.updateLights(w.state.lightsArray),C.sortObjects===!0&&T.sort(Ue,Et),Nn=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Nn&&O.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),Tt===!0&&j.beginShadows();let q=w.state.shadowsArray;if(ue.render(q,A,z),Tt===!0&&j.endShadows(),(H&&R.hasRenderPass())===!1){let Re=T.opaque,pe=T.transmissive;if(w.setupLights(),z.isArrayCamera){let Ee=z.cameras;if(pe.length>0)for(let Le=0,Ye=Ee.length;Le<Ye;Le++){let it=Ee[Le];zp(Re,pe,A,it)}Nn&&O.render(A);for(let Le=0,Ye=Ee.length;Le<Ye;Le++){let it=Ee[Le];Bp(T,A,it,it.viewport)}}else pe.length>0&&zp(Re,pe,A,z),Nn&&O.render(A),Bp(T,A,z)}U!==null&&L===0&&(qe.updateMultisampleRenderTarget(U),qe.updateRenderTargetMipmap(U)),H&&R.end(C),A.isScene===!0&&A.onAfterRender(C,A,z),he.resetDefaultState(),D=-1,V=null,M.pop(),M.length>0?(w=M[M.length-1],qe.setTextureUnits(w.state.textureUnits),Tt===!0&&j.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,B!==null&&B.renderEnd()};function $u(A,z,Y,H){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){let Re=z.isArrayCamera?Dt:Ze;if(!A.frustumCulled||A.intersectsFrustum(Re)){H&&Xt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ct);let pe=ie.update(A),Ee=A.material;Ee.visible&&T.push(A,pe,Ee,Y,Xt.z,null,z)}}else if(A.isMesh||A.isLine||A.isPoints){let Re=z.isArrayCamera?Dt:Ze;if(!A.frustumCulled||A.intersectsFrustum(Re)){let pe=ie.update(A),Ee=A.material;if(H&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Xt.copy(A.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Xt.copy(pe.boundingSphere.center)),Xt.applyMatrix4(A.matrixWorld).applyMatrix4(Ct)),Array.isArray(Ee)){let Le=pe.groups;for(let Ye=0,it=Le.length;Ye<it;Ye++){let Pe=Le[Ye],rt=Ee[Pe.materialIndex];rt&&rt.visible&&T.push(A,pe,rt,Y,Xt.z,Pe,z)}}else Ee.visible&&T.push(A,pe,Ee,Y,Xt.z,null,z)}}}let ve=A.children;for(let Re=0,pe=ve.length;Re<pe;Re++)$u(ve[Re],z,Y,H)}function Bp(A,z,Y,H){let{opaque:q,transmissive:ve,transparent:Re}=A;w.setupLightsView(Y),Tt===!0&&j.setGlobalState(C.clippingPlanes,Y),H&&xe.viewport(Z.copy(H)),q.length>0&&tc(q,z,Y),ve.length>0&&tc(ve,z,Y),Re.length>0&&tc(Re,z,Y),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function zp(A,z,Y,H){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[H.id]===void 0){let Pe=Rt.has("EXT_color_buffer_half_float")||Rt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[H.id]=new ei(1,1,{generateMipmaps:!0,type:Pe?Ni:Yn,minFilter:Li,samples:Math.max(4,Nt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let ve=w.state.transmissionRenderTarget[H.id],Re=H.viewport||Z;ve.setSize(Re.z*C.transmissionResolutionScale,Re.w*C.transmissionResolutionScale);let pe=C.getRenderTarget(),Ee=C.getActiveCubeFace(),Le=C.getActiveMipmapLevel();C.setRenderTarget(ve),C.getClearColor($),ne=C.getClearAlpha(),ne<1&&C.setClearColor(16777215,.5),C.clear(),Nn&&O.render(Y);let Ye=C.toneMapping;C.toneMapping=tr;let it=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),w.setupLightsView(H),Tt===!0&&j.setGlobalState(C.clippingPlanes,H),tc(A,Y,H),qe.updateMultisampleRenderTarget(ve),qe.updateRenderTargetMipmap(ve),Rt.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let rt=0,$t=z.length;rt<$t;rt++){let Pt=z[rt],{object:At,geometry:Sn,material:Ie,group:Fn}=Pt;if(Ie.side===_n&&At.layers.test(H.layers)){let dt=Ie.side;Ie.side=rn,Ie.needsUpdate=!0,kp(At,Y,H,Sn,Ie,Fn),Ie.side=dt,Ie.needsUpdate=!0,Pe=!0}}Pe===!0&&(qe.updateMultisampleRenderTarget(ve),qe.updateRenderTargetMipmap(ve))}C.setRenderTarget(pe,Ee,Le),C.setClearColor($,ne),it!==void 0&&(H.viewport=it),C.toneMapping=Ye}function tc(A,z,Y){let H=z.isScene===!0?z.overrideMaterial:null;for(let q=0,ve=A.length;q<ve;q++){let Re=A[q],{object:pe,geometry:Ee,group:Le}=Re,Ye=Re.material;Ye.allowOverride===!0&&H!==null&&(Ye=H),pe.layers.test(Y.layers)&&kp(pe,z,Y,Ee,Ye,Le)}}function kp(A,z,Y,H,q,ve){B!==null&&q.isNodeMaterial&&B.setObject(A,q),A.onBeforeRender(C,z,Y,H,q,ve),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(C,z,Y,H,A,ve),q.transparent===!0&&q.side===_n&&q.forceSinglePass===!1?(q.side=rn,q.needsUpdate=!0,C.renderBufferDirect(Y,z,H,q,A,ve),q.side=er,q.needsUpdate=!0,C.renderBufferDirect(Y,z,H,q,A,ve),q.side=_n):C.renderBufferDirect(Y,z,H,q,A,ve),A.onAfterRender(C,z,Y,H,q,ve)}function Gp(A){let z=0;for(let Y of A)Y.texture!==null&&z++;return z}function go(A,z,Y){z.isScene!==!0&&(z=bn);let H=Be.get(A),q=w.state.lights,ve=w.state.shadowsArray,Re=q.state.version,pe=te.getParameters(A,q.state,ve,z,Y,w.state.lightProbeGridArray),Ee=te.getProgramCacheKey(pe),Le=H.programs;H.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?z.environment:null,H.fog=z.fog;let Ye=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;H.envMap=P.get(A.envMap||H.environment,Ye),H.envMapRotation=H.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,Le===void 0&&(A.addEventListener("dispose",_t),Le=new Map,H.programs=Le,H.programVariants=new Map);let it=Le.get(Ee);if(it!==void 0){if(H.currentProgram===it&&H.lightsStateVersion===Re)return Hp(A,pe),it}else pe.uniforms=te.getUniforms(A),B!==null&&A.isNodeMaterial&&B.build(A,Y,pe),A.onBeforeCompile(pe,C),it=te.acquireProgram(pe,Ee),Le.set(Ee,it),H.uniforms=pe.uniforms;let Pe=H.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Pe.clippingPlanes=j.uniform),Hp(A,pe),H.needsLights=Hv(A),H.lightsStateVersion=Re,H.needsLights&&(Pe.ambientLightColor.value=q.state.ambient,Pe.lightProbe.value=q.state.probe,Pe.sunLights.value=q.state.sun,Pe.sunLightShadows.value=q.state.sunShadow,Pe.directionalLights.value=q.state.directional,Pe.directionalLightShadows.value=q.state.directionalShadow,Pe.spotLights.value=q.state.spot,Pe.spotLightShadows.value=q.state.spotShadow,Pe.rectAreaLights.value=q.state.rectArea,Pe.ltc_1.value=q.state.rectAreaLTC1,Pe.ltc_2.value=q.state.rectAreaLTC2,Pe.pointLights.value=q.state.point,Pe.pointLightShadows.value=q.state.pointShadow,Pe.hemisphereLights.value=q.state.hemi,Pe.sunShadowMatrix.value=q.state.sunShadowMatrix,Pe.sunShadowCascade.value=q.state.sunShadowCascade,Pe.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Pe.spotLightMatrix.value=q.state.spotLightMatrix,Pe.spotLightMap.value=q.state.spotLightMap,Pe.pointShadowMatrix.value=q.state.pointShadowMatrix),H.numLightProbeGrids=Gp(w.state.lightProbeGridArray),H.currentProgram=it,H.uniformsList=null,it}function kv(A,z,Y,H,q){let ve=Be.get(A),Re=ve.currentProgram.id+","+H+","+q,pe=ve.programVariants.get(Re);return pe===void 0?(pe=go(A,z,Y),ve.programVariants.set(Re,pe)):(ve.currentProgram=pe,ve.uniformsList=null,ve.outputColorSpace=H,ve.toneMapping=q),pe}function Vp(A){if(A.uniformsList===null){let z=A.currentProgram.getUniforms();A.uniformsList=ka.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function Hp(A,z){let Y=Be.get(A);Y.outputColorSpace=z.outputColorSpace,Y.batching=z.batching,Y.batchingColor=z.batchingColor,Y.instancing=z.instancing,Y.instancingColor=z.instancingColor,Y.instancingMorph=z.instancingMorph,Y.skinning=z.skinning,Y.morphTargets=z.morphTargets,Y.morphNormals=z.morphNormals,Y.morphColors=z.morphColors,Y.morphTargetsCount=z.morphTargetsCount,Y.numClippingPlanes=z.numClippingPlanes,Y.numIntersection=z.numClipIntersection,Y.vertexAlphas=z.vertexAlphas,Y.vertexTangents=z.vertexTangents,Y.toneMapping=z.toneMapping}function Gv(A,z,Y,H,q){z.isScene!==!0&&(z=bn),qe.resetTextureUnits();let ve=z.fog,Re=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?z.environment:null,pe=U===null?C.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:st.workingColorSpace,Ee=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Le=P.get(H.envMap||Re,Ee),Ye=H.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,it=!!Y.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Pe=!!Y.morphAttributes.position,rt=!!Y.morphAttributes.normal,$t=!!Y.morphAttributes.color,Pt=tr;H.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Pt=C.toneMapping);let At=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Sn=At!==void 0?At.length:0,Ie=Be.get(H),Fn=w.state.lights;if(Tt===!0&&(gn===!0||A!==V)){let Ot=A===V&&H.id===D;j.setState(H,A,Ot)}let dt=!1,ds=!1;H.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==Fn.state.version||q.isBatchedMesh&&Ie.batching===!1||!q.isBatchedMesh&&Ie.batching===!0||q.isBatchedMesh&&Ie.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ie.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ie.instancing===!1||!q.isInstancedMesh&&Ie.instancing===!0||q.isSkinnedMesh&&Ie.skinning===!1||!q.isSkinnedMesh&&Ie.skinning===!0||q.isInstancedMesh&&Ie.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ie.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ie.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ie.instancingMorph===!1&&q.morphTexture!==null||Ie.envMap!==Le||H.fog===!0&&Ie.fog!==ve||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==j.numPlanes||Ie.numIntersection!==j.numIntersection)||Ie.vertexAlphas!==Ye||Ie.vertexTangents!==it||Ie.morphTargets!==Pe||Ie.morphNormals!==rt||Ie.morphColors!==$t||Ie.morphTargetsCount!==Sn||Ie.numLightProbeGrids!==Gp(w.state.lightProbeGridArray)?dt=!0:(Ie.outputColorSpace!==pe||Ie.toneMapping!==Pt)&&(ds=!0):(dt=!0,Ie.__version=H.version);let wn=Ie.currentProgram;(dt===!0||ds===!0)&&(wn=ds===!0?kv(H,z,q,pe,Pt):go(H,z,q),B&&H.isNodeMaterial&&B.onUpdateProgram(H,wn,Ie));let nc=!1,kr=!1,ps=!1,ht=wn.getUniforms(),xn=Ie.uniforms;if(xe.useProgram(wn.program)&&(nc=!0,kr=!0,ps=!0),H.id!==D&&(D=H.id,kr=!0),nc||V!==A){xe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ht.setValue(k,"projectionMatrix",A.projectionMatrix),ht.setValue(k,"viewMatrix",A.matrixWorldInverse);let hn=ht.map.cameraPosition;hn!==void 0&&hn.setValue(k,Hn.setFromMatrixPosition(A.matrixWorld)),Nt.logarithmicDepthBuffer&&ht.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ht.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),V!==A&&(V=A,kr=!0,ps=!0)}if(Ie.needsLights&&(Fn.state.sunShadowMap.length>0&&ht.setValue(k,"sunShadowMap",Fn.state.sunShadowMap,qe),Fn.state.directionalShadowMap.length>0&&ht.setValue(k,"directionalShadowMap",Fn.state.directionalShadowMap,qe),Fn.state.spotShadowMap.length>0&&ht.setValue(k,"spotShadowMap",Fn.state.spotShadowMap,qe),Fn.state.pointShadowMap.length>0&&ht.setValue(k,"pointShadowMap",Fn.state.pointShadowMap,qe)),q.isSkinnedMesh){ht.setOptional(k,q,"bindMatrix"),ht.setOptional(k,q,"bindMatrixInverse");let Ot=q.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),ht.setValue(k,"boneTexture",Ot.boneTexture,qe))}q.isBatchedMesh&&(ht.setOptional(k,q,"batchingTexture"),ht.setValue(k,"batchingTexture",q._matricesTexture,qe),ht.setOptional(k,q,"batchingIdTexture"),ht.setValue(k,"batchingIdTexture",q._indirectTexture,qe),ht.setOptional(k,q,"batchingColorTexture"),q._colorsTexture!==null&&ht.setValue(k,"batchingColorTexture",q._colorsTexture,qe));let wi=Y.morphAttributes;if((wi.position!==void 0||wi.normal!==void 0||wi.color!==void 0)&&Q.update(q,Y,wn),(kr||Ie.receiveShadow!==q.receiveShadow)&&(Ie.receiveShadow=q.receiveShadow,ht.setValue(k,"receiveShadow",q.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&z.environment!==null&&(xn.envMapIntensity.value=z.environmentIntensity),xn.dfgLUT!==void 0&&(xn.dfgLUT.value=Wb()),kr){if(ht.setValue(k,"toneMappingExposure",C.toneMappingExposure),Ie.needsLights&&Vv(xn,ps),ve&&H.fog===!0&&ce.refreshFogUniforms(xn,ve),ce.refreshMaterialUniforms(xn,H,le,Te,w.state.transmissionRenderTarget[A.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){let Ot=_,hn=0;for(let ur of w.state.lightProbeGridArray)ur.texture!==null&&(Ot.textures[hn]=ur.texture,Ot.min[hn]=ur.boundingBox.min,Ot.max[hn]=ur.boundingBox.max,Ot.resolution[hn]=ur.resolution,hn++);for(let ur in Ot)Ot[ur].length=hn;xn.probesSH.value=Ot.textures,xn.probesMin.value=Ot.min,xn.probesMax.value=Ot.max,xn.probesResolution.value=Ot.resolution}ka.upload(k,Vp(Ie),xn,qe)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ka.upload(k,Vp(Ie),xn,qe),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ht.setValue(k,"center",q.center),ht.setValue(k,"modelViewMatrix",q.modelViewMatrix),ht.setValue(k,"normalMatrix",q.normalMatrix),ht.setValue(k,"modelMatrix",q.matrixWorld),H.uniformsGroups!==void 0){let Ot=H.uniformsGroups;for(let hn=0,ur=Ot.length;hn<ur;hn++){let Xp=Ot[hn];De.update(Xp,wn),De.bind(Xp,wn)}}return wn}function Vv(A,z){A.ambientLightColor.needsUpdate=z,A.lightProbe.needsUpdate=z,A.sunLights.needsUpdate=z,A.sunLightShadows.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function Hv(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(A,z,Y){let H=Be.get(A);H.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Be.get(A.texture).__webglTexture=z,Be.get(A.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Y,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){let Y=Be.get(A);Y.__webglFramebuffer=z,Y.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(A,z=0,Y=0){U=A,E=z,L=Y;let H=null,q=!1,ve=!1;if(A){let pe=Be.get(A);if(pe.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(k.FRAMEBUFFER,pe.__webglFramebuffer),Z.copy(A.viewport),ae.copy(A.scissor),_e=A.scissorTest,xe.viewport(Z),xe.scissor(ae),xe.setScissorTest(_e),D=-1;return}else if(pe.__webglFramebuffer===void 0)qe.setupRenderTarget(A);else if(pe.__hasExternalTextures)qe.rebindTextures(A,Be.get(A.texture).__webglTexture,Be.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ye=A.depthTexture;if(pe.__boundDepthTexture!==Ye){if(Ye!==null&&Be.has(Ye)&&(A.width!==Ye.image.width||A.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(A)}}let Ee=A.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(ve=!0);let Le=Be.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Le[z])?H=Le[z][Y]:H=Le[z],q=!0):A.samples>0&&qe.useMultisampledRTT(A)===!1?H=Be.get(A).__webglMultisampledFramebuffer:Array.isArray(Le)?H=Le[Y]:H=Le,Z.copy(A.viewport),ae.copy(A.scissor),_e=A.scissorTest}else Z.copy(Ne).multiplyScalar(le).floor(),ae.copy(tt).multiplyScalar(le).floor(),_e=Qe;if(Y!==0&&(H=G),xe.bindFramebuffer(k.FRAMEBUFFER,H)&&xe.drawBuffers(A,H),xe.viewport(Z),xe.scissor(ae),xe.setScissorTest(_e),q){let pe=Be.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+z,pe.__webglTexture,Y)}else if(ve){let pe=z;for(let Ee=0;Ee<A.textures.length;Ee++){let Le=Be.get(A.textures[Ee]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ee,Le.__webglTexture,Y,pe)}}else if(A!==null&&Y!==0){let pe=Be.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,pe.__webglTexture,Y)}D=-1};function Wp(A){let z=Be.get(A);return(z.__readFormat!==A.format||z.__readType!==A.type)&&(z.__readFormat=A.format,z.__readType=A.type,z.__formatReadable=Nt.textureFormatReadable(A.format),z.__typeReadable=Nt.textureTypeReadable(A.type)),z}this.readRenderTargetPixels=function(A,z,Y,H,q,ve,Re,pe=0){if(!(A&&A.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Be.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Re!==void 0&&(Ee=Ee[Re],Array.isArray(Ee)&&(Ee=Ee[0])),Ee){xe.bindFramebuffer(k.FRAMEBUFFER,Ee);try{let Le=A.textures[pe],Ye=Le.format,it=Le.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+pe);let Pe=Wp(Le);if(Pe.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pe.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-H&&Y>=0&&Y<=A.height-q&&k.readPixels(z,Y,H,q,oe.convert(Ye),oe.convert(it),ve)}finally{let Le=U!==null?Be.get(U).__webglFramebuffer:null;xe.bindFramebuffer(k.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(A,z,Y,H,q,ve,Re,pe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Be.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Re!==void 0&&(Ee=Ee[Re],Array.isArray(Ee)&&(Ee=Ee[0])),Ee)if(z>=0&&z<=A.width-H&&Y>=0&&Y<=A.height-q){xe.bindFramebuffer(k.FRAMEBUFFER,Ee);let Le=A.textures[pe],Ye=Le.format,it=Le.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+pe);let Pe=Wp(Le);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,rt),k.bufferData(k.PIXEL_PACK_BUFFER,ve.byteLength,k.STREAM_READ),k.readPixels(z,Y,H,q,oe.convert(Ye),oe.convert(it),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let $t=U!==null?Be.get(U).__webglFramebuffer:null;xe.bindFramebuffer(k.FRAMEBUFFER,$t);let Pt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await v0(k,Pt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,rt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ve),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(rt),k.deleteSync(Pt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,Y=0){let H=Math.pow(2,-Y),q=Math.floor(A.image.width*H),ve=Math.floor(A.image.height*H),Re=z!==null?z.x:0,pe=z!==null?z.y:0;qe.setTexture2D(A,0),k.copyTexSubImage2D(k.TEXTURE_2D,Y,0,0,Re,pe,q,ve),xe.unbindTexture()},this.copyTextureToTexture=function(A,z,Y=null,H=null,q=0,ve=0){let Re,pe,Ee,Le,Ye,it,Pe,rt,$t,Pt=A.isCompressedTexture?A.mipmaps[ve]:A.image;if(Y!==null)Re=Y.max.x-Y.min.x,pe=Y.max.y-Y.min.y,Ee=Y.isBox3?Y.max.z-Y.min.z:1,Le=Y.min.x,Ye=Y.min.y,it=Y.isBox3?Y.min.z:0;else{let ht=Math.pow(2,-q);Re=Math.floor(Pt.width*ht),pe=Math.floor(Pt.height*ht),A.isDataArrayTexture?Ee=Pt.depth:A.isData3DTexture?Ee=Math.floor(Pt.depth*ht):Ee=1,Le=0,Ye=0,it=0}H!==null?(Pe=H.x,rt=H.y,$t=H.z):(Pe=0,rt=0,$t=0);let At=oe.convert(z.format),Sn=oe.convert(z.type),Ie;z.isData3DTexture?(qe.setTexture3D(z,0),Ie=k.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(qe.setTexture2DArray(z,0),Ie=k.TEXTURE_2D_ARRAY):(qe.setTexture2D(z,0),Ie=k.TEXTURE_2D),xe.activeTexture(k.TEXTURE0),xe.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,z.flipY),xe.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),xe.pixelStorei(k.UNPACK_ALIGNMENT,z.unpackAlignment);let Fn=xe.getParameter(k.UNPACK_ROW_LENGTH),dt=xe.getParameter(k.UNPACK_IMAGE_HEIGHT),ds=xe.getParameter(k.UNPACK_SKIP_PIXELS),wn=xe.getParameter(k.UNPACK_SKIP_ROWS),nc=xe.getParameter(k.UNPACK_SKIP_IMAGES);xe.pixelStorei(k.UNPACK_ROW_LENGTH,Pt.width),xe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Pt.height),xe.pixelStorei(k.UNPACK_SKIP_PIXELS,Le),xe.pixelStorei(k.UNPACK_SKIP_ROWS,Ye),xe.pixelStorei(k.UNPACK_SKIP_IMAGES,it);let kr=A.isDataArrayTexture||A.isData3DTexture,ps=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){let ht=Be.get(A),xn=Be.get(z),wi=Be.get(ht.__renderTarget),Ot=Be.get(xn.__renderTarget);xe.bindFramebuffer(k.READ_FRAMEBUFFER,wi.__webglFramebuffer),xe.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let hn=0;hn<Ee;hn++)kr&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Be.get(A).__webglTexture,q,it+hn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Be.get(z).__webglTexture,ve,$t+hn)),k.blitFramebuffer(Le,Ye,Le+Re,Ye+pe,Pe,rt,Pe+Re,rt+pe,k.DEPTH_BUFFER_BIT,k.NEAREST);xe.bindFramebuffer(k.READ_FRAMEBUFFER,null),xe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(q!==0||A.isRenderTargetTexture||Be.has(A)){let ht=Be.get(A),xn=Be.get(z);xe.bindFramebuffer(k.READ_FRAMEBUFFER,N),xe.bindFramebuffer(k.DRAW_FRAMEBUFFER,X);for(let wi=0;wi<Ee;wi++)kr?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ht.__webglTexture,q,it+wi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ht.__webglTexture,q),ps?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,xn.__webglTexture,ve,$t+wi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,xn.__webglTexture,ve),q!==0?k.blitFramebuffer(Le,Ye,Le+Re,Ye+pe,Pe,rt,Pe+Re,rt+pe,k.COLOR_BUFFER_BIT,k.NEAREST):ps?k.copyTexSubImage3D(Ie,ve,Pe,rt,$t+wi,Le,Ye,Re,pe):k.copyTexSubImage2D(Ie,ve,Pe,rt,Le,Ye,Re,pe);xe.bindFramebuffer(k.READ_FRAMEBUFFER,null),xe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ps?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(Ie,ve,Pe,rt,$t,Re,pe,Ee,At,Sn,Pt.data):z.isCompressedArrayTexture?k.compressedTexSubImage3D(Ie,ve,Pe,rt,$t,Re,pe,Ee,At,Pt.data):k.texSubImage3D(Ie,ve,Pe,rt,$t,Re,pe,Ee,At,Sn,Pt):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ve,Pe,rt,Re,pe,At,Sn,Pt.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ve,Pe,rt,Pt.width,Pt.height,At,Pt.data):k.texSubImage2D(k.TEXTURE_2D,ve,Pe,rt,Re,pe,At,Sn,Pt);xe.pixelStorei(k.UNPACK_ROW_LENGTH,Fn),xe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,dt),xe.pixelStorei(k.UNPACK_SKIP_PIXELS,ds),xe.pixelStorei(k.UNPACK_SKIP_ROWS,wn),xe.pixelStorei(k.UNPACK_SKIP_IMAGES,nc),ve===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&k.generateMipmap(Ie),xe.unbindTexture()},this.initRenderTarget=function(A){Be.get(A).__webglFramebuffer===void 0&&qe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?qe.setTextureCube(A,0):A.isData3DTexture?qe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?qe.setTexture2DArray(A,0):qe.setTexture2D(A,0),xe.unbindTexture()},this.resetState=function(){E=0,L=0,U=null,xe.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var mi=Uint8Array,Ha=Uint16Array,Xb=Int32Array,cg=new mi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),hg=new mi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),qb=new mi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),ug=function(n,e){for(var t=new Ha(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new Xb(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},fg=ug(cg,2),dg=fg.b,Yb=fg.r;dg[28]=258,Yb[258]=28;var pg=ug(hg,0),$b=pg.b,rT=pg.r,Pd=new Ha(32768);for(pt=0;pt<32768;++pt)Er=(pt&43690)>>1|(pt&21845)<<1,Er=(Er&52428)>>2|(Er&13107)<<2,Er=(Er&61680)>>4|(Er&3855)<<4,Pd[pt]=((Er&65280)>>8|(Er&255)<<8)>>1;var Er,pt,El=(function(n,e,t){for(var i=n.length,r=0,s=new Ha(e);r<i;++r)n[r]&&++s[n[r]-1];var a=new Ha(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new Ha(1<<e);var l=15-e;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],h=e-n[r],u=a[n[r]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)o[Pd[u]>>l]=c}else for(o=new Ha(i),r=0;r<i;++r)n[r]&&(o[r]=Pd[a[n[r]-1]++]>>15-n[r]);return o}),Tl=new mi(288);for(pt=0;pt<144;++pt)Tl[pt]=8;var pt;for(pt=144;pt<256;++pt)Tl[pt]=9;var pt;for(pt=256;pt<280;++pt)Tl[pt]=7;var pt;for(pt=280;pt<288;++pt)Tl[pt]=8;var pt,mg=new mi(32);for(pt=0;pt<32;++pt)mg[pt]=5;var pt;var Zb=El(Tl,9,1);var Jb=El(mg,5,1),Cd=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},Ui=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},Rd=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},Kb=function(n){return(n+7)/8|0},jb=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new mi(n.subarray(e,t))};var Qb=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Tr=function(n,e,t){var i=new Error(e||Qb[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Tr),!t)throw i;return i},eS=function(n,e,t,i){var r=n.length,s=i?i.length:0,a=r*8,o=!t,l=e.i,c=o||l!=2,h=e.f||0,u=e.p||0,f=e.b||0,d=e.l,p=e.d,y=e.m,m=e.n;if(!r||h&&!d)return o?new mi(0):t.subarray(0,e.b||0);o&&(t=new mi(r*3));var g=function(Ne){var tt=t.length;if(Ne>tt){var Qe=new mi(Math.max(tt*2,Ne));Qe.set(t),t=Qe}};do{if(!d){h=Ui(n,u,1);var b=Ui(n,u+1,3);if(u+=3,b)if(b==1)d=Zb,p=Jb,y=9,m=5;else if(b==2){var w=Ui(n,u,31)+257,v=Ui(n,u+10,15)+4,M=w+Ui(n,u+5,31)+1;u+=14;for(var R=new mi(M),C=new mi(19),I=0;I<v;++I)C[qb[I]]=Ui(n,u+I*3,7);u+=v*3;for(var B=Cd(C),G=(1<<B)-1,N=El(C,B,1),I=0;I<M;){var X=N[Ui(n,u,G)];u+=X&15;var x=X>>4;if(x<16)R[I++]=x;else{var E=0,L=0;for(x==16?(L=3+Ui(n,u,3),u+=2,E=R[I-1]):x==17?(L=3+Ui(n,u,7),u+=3):x==18&&(L=11+Ui(n,u,127),u+=7);L--;)R[I++]=E}}var U=R.subarray(0,w),D=R.subarray(w);y=Cd(U),m=Cd(D),d=El(U,y,1),p=El(D,m,1)}else Tr(1);else{var x=Kb(u)+4,_=n[x-4]|n[x-3]<<8,T=x+_;if(T>r){l&&Tr(0);break}c&&g(f+_),t.set(n.subarray(x,Math.min(T,x+t.length-f)),f),e.b=f+=_,e.p=u=T*8,e.f=h;continue}if(u>a){l&&Tr(0);break}}c&&g(f+131072);for(var V=(1<<y)-1,Z=(1<<m)-1,ae=u;;ae=u){var E=d[Rd(n,u)&V],_e=E>>4;if(u+=E&15,u>a){l&&Tr(0);break}if(E||Tr(2),_e<256)t[f++]=_e;else if(_e==256){ae=u,d=null;break}else{var $=_e-254;if(_e>264){var I=_e-257,ne=cg[I];$=Ui(n,u,(1<<ne)-1)+dg[I],u+=ne}var me=p[Rd(n,u)&Z],Te=me>>4;me||Tr(3),u+=me&15;var D=$b[Te];if(Te>3){var ne=hg[Te];D+=Rd(n,u)&(1<<ne)-1,u+=ne}if(u>a){l&&Tr(0);break}c&&g(f+131072);var le=f+$;if(f<D){var Ue=s-D,Et=Math.min(D,le);for(Ue+f<0&&Tr(3);f<Et;++f)t[f]=i[Ue+f]}for(;f<le;++f)t[f]=t[f-D]}}e.l=d,e.p=ae,e.b=f,e.f=h,d&&(h=1,e.m=y,e.d=p,e.n=m)}while(!h&&(c||f<t.length));return f!=t.length&&o?jb(t,0,f):t.subarray(0,f)};var tS=new mi(0);function gg(n,e){return eS(n,{i:2},e&&e.out,e&&e.dictionary)}var nS=typeof TextDecoder<"u"&&new TextDecoder,iS=0;try{nS.decode(tS,{stream:!0}),iS=1}catch{}var Fs=window.RECURSOS,Os=Fs.meta,yg=Os.q,We=Os.nb,rS=Fs._buf||(Fs._buf=(()=>{let n=atob(Fs.bin),e=new Uint8Array(n.length);for(let t=0;t<n.length;t++)e[t]=n.charCodeAt(t);return Fs.bin="",gg(e).buffer})()),sS={int16:Int16Array,uint16:Uint16Array,uint8:Uint8Array,float32:Float32Array},Mg=n=>n in Os.arr,In=n=>{let[e,t,i]=Os.arr[n];return new sS[e](rS,t,i)},Pr=(n,e,t)=>Math.min(t,Math.max(e,n)),ut=(n,e,t)=>n+(e-n)*t,Yt=(n,e,t)=>{let i=Pr((t-n)/(e-n),0,1);return i*i*(3-2*i)},Zn=Float32Array.from(In("base"),n=>n*yg),aS=Zn.length/3,xi=In("body.v"),gi=In("body.i"),Rl=Float32Array.from(In("body.uv"),n=>n/65535),uu=In("skin.i"),kd=In("skin.w"),Vt=new Uint16Array(gi.length);for(let n=0;n<gi.length;n++)Vt[n]=xi[gi[n]];var Id={};function oS(n){if(Id[n])return Id[n];if(!Mg("t."+n+".i"))return null;let e=In("t."+n+".i"),t=In("t."+n+".d"),i=e.length,r=new Uint16Array(i),s=new Float32Array(i*3);for(let a=0,o=0;a<i;a++)o+=e[a],r[a]=o;for(let a=0;a<3;a++)for(let o=0,l=0;o<i;o++)l=l+t[a*i+o]<<16>>16,s[o*3+a]=l*yg;return Id[n]={idx:r,d:s}}function Ds(n,e,t){if(Math.abs(t)<1e-4)return;let i=oS(e);if(!i)return;let{idx:r,d:s}=i;for(let a=0;a<r.length;a++){let o=r[a]*3;n[o]+=s[a*3]*t,n[o+1]+=s[a*3+1]*t,n[o+2]+=s[a*3+2]*t}}var Bn=Os.bones,re={};Bn.forEach((n,e)=>{re[n.n]=e});var bg=n=>Bn.map(e=>{let t=new F;return e.h.forEach(i=>{t.x+=n[i*3],t.y+=n[i*3+1],t.z+=n[i*3+2]}),t.divideScalar(e.h.length)}),hu=bg(Zn),rr=n=>hu[re[n]];function es(n){let e=new Set(n.map(i=>re[i])),t=new Float32Array(We);for(let i=0;i<We;i++)for(let r=0;r<4;r++)e.has(uu[i*4+r])&&(t[i]+=kd[i*4+r]/255);return t}var Rr=n=>Bn.map(e=>e.n).filter(e=>/^(index|middle|ring|pinky|thumb)/.test(e)&&e.endsWith(n)),mt={arm:es(["upperarm_l","lowerarm_l","hand_l",...Rr("_l"),"upperarm_r","lowerarm_r","hand_r",...Rr("_r")]),hand:es(["hand_l","hand_r",...Rr("_l"),...Rr("_r")]),finger:es([...Rr("_l"),...Rr("_r")]),head:es(["head"]),neck:es(["neck_01","head"]),leg:es(["thigh_l","calf_l","foot_l","ball_l","thigh_r","calf_r","foot_r","ball_r"]),foot:es(["foot_l","ball_l","foot_r","ball_r"]),clav:es(["clavicle_l","upperarm_l","lowerarm_l","hand_l",...Rr("_l"),"clavicle_r","upperarm_r","lowerarm_r","hand_r",...Rr("_r")])},vi=(()=>{let n=Array.from({length:We},()=>new Set);for(let r=0;r<Vt.length;r+=3){let s=Vt[r],a=Vt[r+1],o=Vt[r+2];n[s].add(a).add(o),n[a].add(s).add(o),n[o].add(s).add(a)}let e=new Uint32Array(We+1),t=0;n.forEach((r,s)=>{e[s]=t,t+=r.size}),e[We]=t;let i=new Uint16Array(t);return t=0,n.forEach(r=>r.forEach(s=>{i[t++]=s})),{start:e,list:i}})();function Ya(n,e,t){let i=new Float32Array(t*3);for(let r=0;r<e.length;r+=3){let s=e[r]*3,a=e[r+1]*3,o=e[r+2]*3,l=n[a]-n[s],c=n[a+1]-n[s+1],h=n[a+2]-n[s+2],u=n[o]-n[s],f=n[o+1]-n[s+1],d=n[o+2]-n[s+2],p=c*d-h*f,y=h*u-l*d,m=l*f-c*u;for(let g of[s,a,o])i[g]+=p,i[g+1]+=y,i[g+2]+=m}for(let r=0;r<i.length;r+=3){let s=Math.hypot(i[r],i[r+1],i[r+2])||1;i[r]/=s,i[r+1]/=s,i[r+2]/=s}return i}var lS=Ya(Zn,Vt,We),Pn={crotch:rr("thigh_l").y-.75,neck:rr("neck_01").y-.35,knee:rr("calf_l").y,ankle:rr("foot_l").y,sole:-8.17,waist:1.9},ts=(()=>{let n=new Float32Array(We),e=new Float32Array(We);for(let t=0;t<We;t++){let i=Math.abs(Zn[t*3]),r=Zn[t*3+1],s=Zn[t*3+2],a=i<.3?6.83:6.62+(i-.3)*1.25,o=(Math.hypot(i/.33,(r-6.6)/.13)-1)*.12;n[t]=mt.head[t]>.35?Math.min(a-r,o,s-.3,r-6.02+(s-1)*.25,1.72-Math.abs(s)):-1;let l=s>.25?7.45+(s-.25)*.62:ut(6.62,7.45,Yt(-.35,.25,s));e[t]=mt.head[t]>.5?r-l:-1}return{beard:n,scalp:e}})(),Sg=[["sola",-8.17],["foot_l",0],["calf_l",0],["thigh_l",-.75],["spine_02",0],["neck_01",-.35],["head",0]],wg=(n,e,[t,i])=>t==="sola"?e:n[re[t]].y+i,Ld=Sg.map(n=>wg(hu,-8.17,n));function cS(n,e,t){let i=Sg.map(_=>wg(e,t,_)),r=new Float32Array(We*3),s=new Float32Array(We),a=new Float32Array(We),o=e[re.upperarm_l],l=e[re.lowerarm_l],c=e[re.hand_l],h=hu[re.upperarm_l].x/o.x,u=e[re.spine_02].z-hu[re.spine_02].z,f=o.distanceTo(l),d=l.distanceTo(c),p=l.clone().sub(o).normalize(),y=c.clone().sub(l).normalize(),m=new F,g=new F,b=Ns/(f+d);for(let _=0;_<We;_++){let T=Math.abs(n[_*3]),w=n[_*3+1],v=n[_*3+2],M=0;for(;M<i.length-2&&w>i[M+1];)M++;let R=Ld[M]+(w-i[M])/(i[M+1]-i[M])*(Ld[M+1]-Ld[M]);r[_*3]=n[_*3]*h,r[_*3+1]=R,r[_*3+2]=v-u,m.set(T,w,v);let C=g.copy(m).sub(o).dot(p),I=g.copy(m).sub(l).dot(y),B=(I>0?f+I:Math.min(C,f))*b,G=(T-o.x)*h-Math.max(0,4.45-R)*3;s[_]=ut(G,B,Yt(.25,.75,mt.arm[_]));let N=Math.max(0,Pn.neck+.25-R);a[_]=R>Pn.neck+.75?-1:Math.hypot(T*h*1.05,v-u>.1?N:N*1.9)}let x=s.slice();for(let _=0;_<7;_++){for(let T=0;T<We;T++)if(Math.abs(s[T])<1.1){let w=0,v=vi.start[T],M=vi.start[T+1];for(let R=v;R<M;R++)w+=Math.max(-1.6,s[vi.list[R]]);x[T]=ut(s[T],w/(M-v),.6)}s.set(x)}return{C:r,arm:s,neck:a}}var $n=null,$a=Zn,Ns=rr("upperarm_l").distanceTo(rr("lowerarm_l"))+rr("lowerarm_l").distanceTo(rr("hand_l"));mt.corpo=Float32Array.from(mt.head,(n,e)=>(1-n)*(1-mt.hand[e])*(1-mt.foot[e])*(1-mt.neck[e]*.5));function lu(n,e,t){let i=e||Uint16Array.from({length:We},(s,a)=>a),r=new Float32Array(i.length*3);for(let s=0;s<t;s++){for(let a=0;a<i.length;a++){let o=i[a],l=vi.start[o],c=vi.start[o+1],h=0,u=0,f=0;for(let p=l;p<c;p++){let y=vi.list[p]*3;h+=n[y],u+=n[y+1],f+=n[y+2]}let d=c-l;r[a*3]=h/d,r[a*3+1]=u/d,r[a*3+2]=f/d}for(let a=0;a<i.length;a++){let o=i[a]*3;for(let l=0;l<3;l++)n[o+l]=ut(n[o+l],r[a*3+l],.7)}}}var Ag=n=>{let e=new Set;for(let t=0;t<xi.length;t++){let i=Rl[t*2],r=1-Rl[t*2+1];(Math.hypot(i-.322,r-.302)<n||Math.hypot(i-.436,r-.302)<n)&&e.add(xi[t])}return Uint16Array.from(e)},hS=Ag(.03),uS=Ag(.07),Eg=Float32Array.from({length:We},()=>1);for(let n=0;n<xi.length;n++){let e=Rl[n*2],t=1-Rl[n*2+1],i=Math.min(Math.hypot(e-.322,t-.302),Math.hypot(e-.436,t-.302));Eg[xi[n]]=Yt(.05,.1,i)}var Cl=Uint8Array.from({length:We},(n,e)=>Math.abs(Zn[e*3])<.95&&Zn[e*3+1]>Pn.crotch-.7&&Zn[e*3+1]<Pn.crotch+1.25&&mt.arm[e]<.3?1:0),fS=Uint16Array.from([...Cl.keys()].filter(n=>Cl[n])),dS=new sl,Dd={};function ns(n,e=!0){if(!Fs.img[n])return null;if(!Dd[n]){let t=dS.load(Fs.img[n]);t.colorSpace=e?Jt:Fi,t.anisotropy=8,Dd[n]=t}return Dd[n]}function Ud(n,e,t,i){let r=e,s=()=>(r=r*16807%2147483647)/2147483647,a=new Float32Array(n*n);for(let o=0,l=i,c=1;o<t;o++,l*=2,c*=.5){let h=Float32Array.from({length:l*l},s);for(let u=0;u<n;u++)for(let f=0;f<n;f++){let d=f/n*l,p=u/n*l,y=d|0,m=p|0,g=Yt(0,1,d-y),b=Yt(0,1,p-m),x=(y+1)%l,_=(m+1)%l;a[u*n+f]+=c*ut(ut(h[m*l+y],h[m*l+x],g),ut(h[_*l+y],h[_*l+x],g),b)}}return a}function cu(n,e,t){let i=new Uint8Array(n*n*4);for(let s=0;s<n;s++)for(let a=0;a<n;a++){let o=(f,d)=>e[(d+n)%n*n+(f+n)%n],l=(o(a-1,s)-o(a+1,s))*t,c=(o(a,s-1)-o(a,s+1))*t,h=Math.hypot(l,c,1),u=(s*n+a)*4;i[u]=(l/h*.5+.5)*255,i[u+1]=(c/h*.5+.5)*255,i[u+2]=(1/h*.5+.5)*255,i[u+3]=255}let r=new br(i,n,n);return r.wrapS=r.wrapT=_r,r.generateMipmaps=!0,r.minFilter=Li,r.magFilter=tn,r.anisotropy=8,r.needsUpdate=!0,r}var Ir={pores:cu(256,Ud(256,7,3,64),1.6)};{let n=new Float32Array(16384),e=Ud(256,31,4,4),t=Ud(256,11,4,24);for(let i=0;i<128;i++)for(let r=0;r<128;r++){let s=r/128*16*Math.PI,a=i/128*16*Math.PI;n[i*128+r]=Math.abs(Math.sin(s))*(Math.sin(s/2+a/2)>0?1:.55)+Math.abs(Math.sin(a))*.5}Ir.weave=cu(128,n,.7),Ir.wrinkle=cu(256,e,5),Ir.leather=cu(256,t,2.4)}function vg(){let n=new qn({roughness:.56,metalness:0,normalMap:Ir.pores,specularIntensity:.6,clearcoat:.12,clearcoatRoughness:.45,bumpScale:1.1});n.normalScale.set(.11,.11);let e=n.userData.u={uTint:{value:new Ce(1,1,1)},uMedia:{value:new Ce(1,1,1)},uCabelo:{value:new Ce(0,0,0)},uCareca:{value:0},uRaspa:{value:0},uBarba:{value:0},uSuor:{value:.3},uDano:{value:0}};return n.normalMap.repeat.set(1,1),n.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 pelo; attribute vec3 rosto; varying vec3 vPelo, vRosto;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPelo = pelo; vRosto = rosto;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vPelo, vRosto; uniform float uDano; uniform vec3 uTint, uMedia, uCabelo; uniform float uCareca, uRaspa, uBarba, uSuor;
        float hh(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }`).replace("#include <map_fragment>",`#include <map_fragment>
        float couro = smoothstep(-0.10, 0.12, vPelo.x), barba = smoothstep(0.0, 0.16, vPelo.y);
        float lum = dot(diffuseColor.rgb, vec3(.33)) / max(.001, dot(uMedia, vec3(.33)));
        diffuseColor.rgb = mix(diffuseColor.rgb, uMedia * clamp(mix(1.0, lum, .16), .8, 1.1), couro * uCareca);
        float grao = hh(floor(vMapUv * 1500.0));
        diffuseColor.rgb = mix(diffuseColor.rgb, uCabelo, couro * uRaspa * (.55 + .4 * grao));
        diffuseColor.rgb = mix(diffuseColor.rgb, uCabelo * .8 + uMedia * .06, barba * uBarba * (.55 + .45 * grao));
        float vale = clamp(-vPelo.z * 9.0, -.35, 1.0);
        diffuseColor.rgb *= uTint * mix(vec3(1.), vec3(.62, .46, .42), max(0., vale)) * (1. + max(0., -vale) * .22);
        if (uDano > .01 && vRosto.y > 5.9 && vRosto.z > .6) { // roxos e sangue no rosto
          vec3 q = vRosto; float r1 = hh(floor(q.xy * 90.)), d1 = smoothstep(.36, .08, length((q.xy - vec2(.36, 7.22)) * vec2(1., 1.25))), d2 = smoothstep(.34, .05, length(q.xy - vec2(-.52, 6.92)));
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.62, .26, .36), (d1 * smoothstep(.3, .8, uDano) + d2 * smoothstep(.45, 1., uDano)) * .8);
          float o1 = sin(q.y * 17.) * .018, w = .05 + .012 * r1;
          float nariz = smoothstep(w, w * .45, abs(q.x - .1 - o1)) * step(q.y, 6.86) * step(6.22, q.y) * smoothstep(6.86 - 1.1 * smoothstep(.35, .95, uDano), 6.9 - 1.0 * smoothstep(.35, .95, uDano), q.y) * step(.35, uDano);
          float corte = smoothstep(.035, .01, abs(q.y - 7.5 - (q.x - .4) * .35)) * smoothstep(.15, .1, abs(q.x - .44)) * step(.5, uDano);
          float desce = smoothstep(.034, .014, abs(q.x - .55 - sin(q.y * 11.) * .025)) * step(q.y, 7.54) * step(max(6.3, 7.5 - 1.2 * smoothstep(.5, 1., uDano)), q.y) * step(.5, uDano);
          float labio = smoothstep(.07, .02, length((q.xy - vec2(-.16, 6.52)) * vec2(1., 1.3))) * step(.6, uDano);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.20, .006, .008), clamp(max(max(nariz, corte), max(desce, labio)), 0., 1.) * .92);
        }`).replace("#include <normal_fragment_maps>","#include <normal_fragment_maps>".replace("#include","#include")).replace("#include <opaque_fragment>",`
        // luz que atravessa a pele: avermelha as bordas de sombra
        float fr = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 2.5);
        outgoingLight += diffuseColor.rgb * vec3(.34, .09, .05) * fr * .55;
        #include <opaque_fragment>`)},n}var Tg={liso:0,listraLado:1,listras:2,camuflado:3,duas:4,raios:5},Od={algodao:{roughness:.92,n:"weave",rep:40,s:.4,sheen:.12},lycra:{roughness:.68,n:"weave",rep:44,s:.25,sheen:.1},cetim:{roughness:.56,n:"wrinkle",rep:3,s:.26,sheen:.3},couro:{roughness:.42,n:"leather",rep:16,s:.22,sheen:0}},Gd={PATTERNS:Object.keys(Tg),FABRICS:Object.keys(Od)};function pS(n,e,t){let i=Od[n.tecido]||Od.algodao,r=Ir[i.n].clone();r.repeat.set(i.rep,i.rep),r.needsUpdate=!0;let s=new qn({color:16777215,roughness:i.roughness,normalMap:r,side:_n,sheen:i.sheen,sheenRoughness:.5,sheenColor:new Ce(n.cor).lerp(new Ce(1,1,1),.4)});s.normalScale.set(i.s,i.s),s.polygonOffset=!0,s.polygonOffsetFactor=-e,s.polygonOffsetUnits=-e;let a={uCor:{value:new Ce(n.cor)},uCor2:{value:new Ce(n.cor2)},uEst:{value:Tg[n.estampa]||0},uBanda:{value:t},uSola:{value:n.tipo==="botas"?1:0}};return s.customProgramCacheKey=()=>"casca",s.onBeforeCompile=o=>{Object.assign(o.uniforms,a),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 corte; attribute vec3 orig; varying vec3 vCorte; varying vec3 vOrig;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCorte = corte; vOrig = orig;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vCorte, vOrig; uniform vec3 uCor, uCor2; uniform float uEst, uBanda, uSola;
        float h3(vec3 p){ p = fract(p * .3183 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
        float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
          return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y), mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }`).replace("#include <map_fragment>",`
        float kk = min(vCorte.x, min(vCorte.y, vCorte.z));
        if (kk < 0.0) discard;
        vec3 cc = uCor;
        if (uEst > .5 && uEst < 1.5) { float d = vOrig.z - (vOrig.y < 0. ? mix(.1, .0, clamp(-vOrig.y / 8., 0., 1.)) : .1); if (abs(d) < .22 && abs(vOrig.x) > .8) cc = uCor2; }
        else if (uEst < 2.5 && uEst > 1.5) { if (fract(vOrig.y * .9) > .62) cc = uCor2; }
        else if (uEst < 3.5 && uEst > 2.5) { float a = n3(vOrig * 1.6) + .4 * n3(vOrig * 4.), b = n3(vOrig * 1.9 + 9.) + .4 * n3(vOrig * 4.5 + 3.); cc = a > .8 ? uCor2 : b > .82 ? uCor * .42 : uCor; }
        else if (uEst < 4.5 && uEst > 3.5) { if (vOrig.x > 0.) cc = uCor2; }
        else if (uEst > 4.5) { float z = abs(fract(vOrig.y * .55) - .5) * 2.; if (abs(vOrig.z * .6 - z * .6 - .1) < .16 && abs(vOrig.x) > .7) cc = uCor2; }
        if (kk < uBanda) cc = uCor2;
        if (uSola > .5 && vOrig.y < -7.86) cc = vec3(.02);
        diffuseColor.rgb = cc * mix(.55, 1., smoothstep(0., .05, kk));`)},s}var mS=n=>Math.max(0,Pn.crotch-n),gS=Pn.crotch-Pn.ankle,Oi=n=>[Math.abs($a[n*3]),$a[n*3+1],$a[n*3+2]],qa={malha:{nome:"Camisa / regata / top",area:"cima",sm:8,banda:.09,f(n,e){let[,t]=Oi(n),i=ut(4,.2,e.comprimento),r=ut(-.42,Ns-.1,e.manga),s=ut(0,.32,e.folga),a=Yt(4.2,1.2,t);return[.05+s*ut(.35,1,a)*(mt.arm[n]>.5?.7:1),r-$n.arm[n],mt.arm[n]>.5?1:t-i,$n.neck[n]-ut(.62,1.75,e.gola)]}},baixo:{nome:"Short / cal\xE7a",area:"baixo",sm:5,banda:.1,f(n,e){let[,t,i]=Oi(n),r=mS(t),s=ut(.35,gS-.25,e.comprimento);return[.06+e.folga*(.06+.42*Yt(-1.2,Math.min(s,3.2),Pn.crotch-t)),s-(Pn.crotch-t)-(e.comprimento<.12?(Math.abs($a[n*3])-.9)*.9:0),mt.arm[n]>.45?-1:ut(1.2,2.5,e.cintura)-t,1]}},roupaBaixo:{oculta:!0,area:"baixo",sm:4,banda:.06,f(n){let[e,t]=Oi(n);return[.025,.5-(Pn.crotch-t)-(e-.8)*1.1,mt.arm[n]>.45?-1:1.25-t,1]}},colete:{nome:"Colete t\xE1tico",area:"colete",sm:10,banda:.1,f(n,e){let[,t]=Oi(n);return[.2+.24*e.folga,-.36-$n.arm[n],mt.arm[n]>.5?.6:t-ut(3.4,1.5,e.comprimento),$n.neck[n]-1.05]}},topBase:{oculta:!0,area:"cima",sm:9,banda:.06,f(n){return[.03,-.35-$n.arm[n],mt.arm[n]>.5?1:Oi(n)[1]-3,$n.neck[n]-1.35]}},faixas:{nome:"Faixas nas m\xE3os",area:"maos",sm:1,banda:.05,f(n,e){return[.045+.02*Math.sin($n.arm[n]*14),$n.arm[n]-(Ns-ut(.5,2.1,e.comprimento)),.62-mt.finger[n],mt.arm[n]-.5]}},luvaMMA:{nome:"Luvas de MMA",area:"maos",sm:4,banda:.06,f(n){return[.07+.16*Yt(Ns+.15,Ns+.7,$n.arm[n]),$n.arm[n]-(Ns-.75),.75-mt.finger[n],mt.arm[n]-.5]}},cotoveleira:{nome:"Cotoveleiras",area:"braco",sm:3,banda:.07,f(n){let e=rr("upperarm_l").distanceTo(rr("lowerarm_l"));return[.1,.62-Math.abs($n.arm[n]-e),mt.arm[n]-.5,1]}},munhequeira:{nome:"Munhequeiras",area:"braco",sm:2,banda:.06,f(n){return[.09,.35-Math.abs($n.arm[n]-(Ns-.45)),mt.arm[n]-.5,1]}},joelheira:{nome:"Joelheiras",area:"perna",sm:3,banda:.08,f(n){let[,e,t]=Oi(n);return[.1+.12*Yt(.2,.9,t)*Yt(.8,.2,Math.abs(e-Pn.knee)),.95-Math.abs(e-Pn.knee),mt.leg[n]-.5,1]}},caneleira:{nome:"Caneleiras",area:"perna",sm:4,banda:.1,f(n){let[,e]=Oi(n),t=lS[n*3+2];return[.08+.3*Yt(-.1,.8,t),e-(Pn.ankle+.35),Pn.knee-.35-e,(t+.55)*.5]}},botas:{nome:"Botas de luta",area:"pes",sm:14,banda:.12,f(n,e){let[,t]=Oi(n);return[.12+.07*Yt(-7.2,-8,t),Pn.ankle+ut(.4,3.2,e.comprimento)-t,mt.leg[n]-.5,1]}},meias:{nome:"Meias",area:"pes",sm:4,banda:.14,f(n,e){let[,t]=Oi(n);return[.04,Pn.ankle+ut(.3,3.4,e.comprimento)-t,mt.leg[n]-.5,1]}},cinturao:{nome:"Cintur\xE3o / faixa",area:"cintura",sm:4,banda:.05,f(n){let[e,t,i]=Oi(n);return[.16+.12*Yt(.8,.2,e)*(i>0?1:0),.34-Math.abs(t-1.75),mt.arm[n]>.4?-1:1,1]}},faixaCabeca:{nome:"Faixa na cabe\xE7a",area:"cabeca",sm:5,banda:.03,f(n){let[,e,t]=Oi(n);return[.07,.17-Math.abs(e-(7.88+(t-1.3)*.16)),mt.head[n]-.5,1]}}},Za={camiseta:{nome:"Camiseta larga",area:"cima",lisa:1},camisa:{nome:"Camisa listrada",area:"cima"},jaqueta:{nome:"Jaqueta",area:"cima"},paleto:{nome:"Palet\xF3 e gravata",area:"cima"},macacao:{nome:"Macac\xE3o",area:"tudo"},jeans:{nome:"Cal\xE7a jeans",area:"baixo"},shortJeans:{nome:"Short jeans",area:"baixo"},saia:{nome:"Saia",area:"saia"},calcaSocial:{nome:"Cal\xE7a social",area:"baixo",img:"paleto"},sapato:{nome:"Sapato",area:"pes"},sapatoSocial:{nome:"Sapato social",area:"pes"},chapeu:{nome:"Chap\xE9u",area:"cabeca"}},zi={luvas:{nome:"Luvas de boxe",area:"maos"}};for(let n in qa)qa[n].oculta||(zi[n]={nome:qa[n].nome,area:qa[n].area,casca:!0});for(let n in Za)zi[n]={nome:Za[n].nome,area:Za[n].area};function vS(n,e,t,i,r){let{P:s,N:a}=n,o=qa[e],l=new Float32Array(We*3),c=new Float32Array(We),h=new Uint8Array(We);for(let m=0;m<We;m++){let[g,b,x,_]=o.f(m,t);c[m]=g+i,l[m*3]=b,l[m*3+1]=x,l[m*3+2]=_,h[m]=Math.min(b,x,_)>-.02?1:0}if(n.coberto&&o.sm>1&&!(t.folga>.3&&e==="baixo"))for(let m=0;m<We;m++)Math.min(l[m*3],l[m*3+1],l[m*3+2])>.3&&(n.coberto[m]=1);let u=[];for(let m=0;m<Vt.length;m+=3){let g=Vt[m],b=Vt[m+1],x=Vt[m+2];!(h[g]|h[b]|h[x])||r&&r[g]&&r[b]&&r[x]||u.push(gi[m],gi[m+1],gi[m+2])}let f=new Uint8Array(We);u.forEach(m=>{f[xi[m]]=1});let d=s.slice(0,We*3),p=d.slice(),y=e==="botas"?34:o.sm;for(let m=0;m<y;m++){for(let g=0;g<We;g++){if(!f[g]||m>=o.sm&&mt.foot[g]<.5)continue;let b=0,x=0,_=0,T=vi.start[g],w=vi.start[g+1];for(let R=T;R<w;R++){let C=vi.list[R]*3;b+=d[C],x+=d[C+1],_+=d[C+2]}let v=g*3,M=w-T;p[v]=ut(d[v],b/M,.6),p[v+1]=ut(d[v+1],x/M,.6),p[v+2]=ut(d[v+2],_/M,.6)}d.set(p)}for(let m=0;m<We;m++){let g=m*3,b=e==="botas"&&mt.foot[m]>.5?1:Yt(-.05,.5,Math.min(l[g],l[g+1],l[g+2]));for(let M=0;M<3;M++)d[g+M]=ut(s[g+M],d[g+M],b);let x=d[g]-s[g],_=d[g+1]-s[g+1],T=d[g+2]-s[g+2],w=x*a[g]+_*a[g+1]+T*a[g+2],v=c[m]+(e==="botas"?0:Math.max(0,-w)*(n.coberto&&n.coberto[m]?.72:1));d[g]+=a[g]*v,d[g+1]+=a[g+1]*v,d[g+2]+=a[g+2]*v,e==="botas"&&(d[g+1]=Math.max(d[g+1],n.floor-.12))}return Bd(d,Ya(d,Vt,We),u,{corte:[l,3],orig:[$a,3]})}var Ka=xi.length;function Ja(n,e){let t=new Float32Array(Ka*e);for(let i=0;i<Ka;i++)for(let r=0;r<e;r++)t[i*e+r]=n[xi[i]*e+r];return t}var Cg=new Uint8Array(Ka*4),Rg=new Uint8Array(Ka*4);for(let n=0;n<Ka;n++)for(let e=0;e<4;e++)Cg[n*4+e]=uu[xi[n]*4+e],Rg[n*4+e]=kd[xi[n]*4+e];function Bd(n,e,t,i={}){let r=new Lt;r.setAttribute("position",new lt(Ja(n,3),3)),r.setAttribute("normal",new lt(Ja(e,3),3)),r.setAttribute("uv",new lt(Rl,2)),r.setAttribute("skinIndex",new lt(Cg,4)),r.setAttribute("skinWeight",new lt(Rg,4,!0));for(let s in i)r.setAttribute(s,new lt(Ja(...i[s]),i[s][1]));return r.setIndex(t),r}var xS=["x.pisca","x.raiva","x.boca"],Pg=xS.map(n=>{let e=new Float32Array(aS*3);return Ds(e,n,1),e}),Nd={};function _S(n){if(Nd[n])return Nd[n];let e=In(`p.${n}.r`),t=In(`p.${n}.w`),i=e.length/3,r=new Uint8Array(i*4),s=new Uint8Array(i*4),a=new Float32Array(Bn.length);for(let o=0;o<i;o++){a.fill(0);for(let u=0;u<3;u++)for(let f=0;f<4;f++)a[uu[e[o*3+u]*4+f]]+=Math.max(0,t[o*3+u])*kd[e[o*3+u]*4+f];let l=[...a.keys()].sort((u,f)=>a[f]-a[u]).slice(0,4),c=l.reduce((u,f)=>u+a[f],0)||1,h=255;l.forEach((u,f)=>{r[o*4+f]=u,s[o*4+f]=Math.round(a[u]/c*255),h-=s[o*4+f]}),s[o*4]+=h}return Nd[n]=[r,s]}function Wa(n,e,{puff:t=0,morph:i=!1}={}){let r=In(`p.${e}.r`),s=In(`p.${e}.w`),a=In(`p.${e}.o`),o=r.length/3,l=Os.pecas[e].s,c=["x","y","z"].map((x,_)=>{let T=l[x];return T?Math.abs(n[T[0]*3+_]-n[T[1]*3+_])/T[2]:1}),h=new Float32Array(o*3),u=new Lt,f=In(`p.${e}.i`);for(let x=0;x<o;x++)for(let _=0;_<3;_++)h[x*3+_]=s[x*3]*n[r[x*3]*3+_]+s[x*3+1]*n[r[x*3+1]*3+_]+s[x*3+2]*n[r[x*3+2]*3+_]+a[x*3+_]*c[_];u.setAttribute("position",new lt(h,3)),u.setAttribute("uv",new lt(In(`p.${e}.uv`),2));let[d,p]=_S(e);u.setAttribute("skinIndex",new lt(d,4)),u.setAttribute("skinWeight",new lt(p,4,!0)),u.setIndex(new lt(f,1));let y=new Map,m=new Uint16Array(o);for(let x=0;x<o;x++){let _=`${r[x*3]},${r[x*3+1]},${r[x*3+2]},${a[x*3]},${a[x*3+1]}`;y.has(_)||y.set(_,x),m[x]=y.get(_)}let g=new Uint16Array(f.length);for(let x=0;x<f.length;x++)g[x]=m[f[x]];let b=Ya(h,g,o);for(let x=0;x<o;x++)if(m[x]!==x)for(let _=0;_<3;_++)b[x*3+_]=b[m[x]*3+_];if(t)for(let x=0;x<h.length;x++)h[x]+=b[x]*t;return u.setAttribute("normal",new lt(b,3)),i&&(u.morphTargetsRelative=!0,u.morphAttributes.position=Pg.map(x=>{let _=new Float32Array(o*3);for(let T=0;T<o;T++)for(let w=0;w<3;w++)_[T*3+w]=s[T*3]*x[r[T*3]*3+w]+s[T*3+1]*x[r[T*3+1]*3+w]+s[T*3+2]*x[r[T*3+2]*3+w];return new lt(_,3)})),u}var Mt=F,is=nn,xg=new Mt(0,1,0),lT=new Mt(1,0,0),cT=new Mt(0,0,1),Us=Math.PI/180,yS=new Ve,MS=new Ve;function zd(n,e,t){let i=e.clone().normalize(),r=t.clone().addScaledVector(i,-t.dot(i)).normalize();return n.makeBasis(r,i,new Mt().crossVectors(r,i))}var Xa=(n,e,t,i)=>new is().setFromRotationMatrix(zd(MS,t,i).multiply(zd(yS,n,e).transpose())),Bi=(n,e,t)=>new is().setFromEuler(new Xn(n*Us,e*Us,t*Us,"YXZ"));function Fd(n,e,t,i,r){let s=e.clone().sub(n),a=s.length()||.001,o=Pr(a,Math.abs(t-i)+.05,(t+i)*.998);s.divideScalar(a);let l=(t*t-i*i+o*o)/(2*o),c=Math.sqrt(Math.max(0,t*t-l*l)),h=r.clone().addScaledVector(s,-r.dot(s));return h.lengthSq()<1e-6&&h.set(0,0,1),h.normalize(),{mid:n.clone().addScaledVector(s,l).addScaledVector(h,c),end:n.clone().addScaledVector(s,o)}}function _g(n,e,t){let i=new Ss(Array.from({length:9},(o,l)=>{let c=l/8;return new Mt(0,Math.sin(c*t)*n/t,(1-Math.cos(c*t))*n/t)})),r=new La(i,16,1,12),s=r.attributes.position,a=new Mt;for(let o=0;o<s.count;o++){let l=Math.floor(o/13)/16,c=i.getPointAt(l);a.fromBufferAttribute(s,o).sub(c).multiplyScalar(e*(1-l)**.8+.004).add(c),s.setXYZ(o,a.x,a.y,a.z)}return r.computeVertexNormals(),r}var Cr;function bS(){if(Cr)return Cr;let n=256,e=new Uint8Array(n*n*4),t=5,i=()=>(t=t*16807%2147483647)/2147483647;for(let r=0;r<5200;r++){let s=i()*n|0,a=i()*n|0,o=80+i()*175;for(let[l,c,h]of[[0,0,1],[1,0,.75],[0,1,.75]]){let u=((a+c)%n*n+(s+l)%n)*4;e[u]=e[u+1]=e[u+2]=Math.max(e[u],o*h),e[u+3]=255}}return Cr=new br(e,n,n),Cr.wrapS=Cr.wrapT=_r,Cr.magFilter=tn,Cr.minFilter=tn,Cr.needsUpdate=!0,Cr}var fu={careca:"Careca",raspado:"Raspado",short04:"Curto baixo",short02:"Curto",short01:"Arrepiado",afro01:"Crespo",short03:"Tigela",bob01:"Chanel repicado",bob02:"Chanel liso",ponytail01:"Rabo de cavalo",braid01:"Tran\xE7a",long01:"Longo"},Ig=class{constructor(){this.root=new fn,this.inner=new fn,this.root.add(this.inner),this.bones=Bn.map(n=>{let e=new Ms;return e.name=n.n,e}),Bn.forEach((n,e)=>{n.p>=0?this.bones[n.p].add(this.bones[e]):this.inner.add(this.bones[e])}),this.skeleton=new Ta(this.bones,this.bones.map(()=>new Ve)),this.meshes=[],this.expr=[0,0,0],this.Qw=this.bones.map(()=>new is),this.Pw=this.bones.map(()=>new Mt),this.Sw=this.bones.map(()=>1),this.skinMat=vg(),this.strike=new Mt}clear(n){this.meshes=this.meshes.filter(e=>n&&e.userData.kind!==n?!0:(e.removeFromParent(),e.geometry.dispose(),e.material!==this.skinMat&&(e.material.normalMap&&e.material.normalMap.userData?.own&&e.material.normalMap.dispose(),e.material.dispose()),!1))}mesh(n,e,t,i={}){let r=new ko(n,e);return r.userData.kind=t,r.frustumCulled=!1,r.castShadow=i.shadow!==!1,r.receiveShadow=!0,r.bind(i.skeleton||this.skeleton,new Ve),this.inner.add(r),this.meshes.push(r),n.morphAttributes.position&&(r.morphTargetInfluences=[0,0,0],r.userData.morph=!0),i.order&&(r.renderOrder=i.order),r}shape(n){let e=Zn.slice(),t=n.sexo==="f"?"female":"male",i=n.musculo,r=n.gordura,s=d=>({min:Math.max(0,1-2*d),average:d>1?2-2*d:1-Math.abs(2*d-1),max:Math.max(0,2*d-1)}),a=s(i),o=s(r),l={average:1-a.max,max:a.max},c={average:1-o.max,max:o.max};Ds(e,`${{europeu:"caucasian",africano:"african",asiatico:"asian"}[n.traco]}.${t}`,1);for(let d in a)for(let p in o)Ds(e,`u.${t}.${d}.${p}`,a[d]*o[p]);for(let d in l)Ds(e,`h.${t}.${d}.${n.altura<0?"min":"max"}`,l[d]*Math.abs(n.altura)*.45),Ds(e,`prop.${t}.${d}`,l[d]*n.proporcao);if(t==="female")for(let d in l)for(let p in c)Ds(e,`cup.${d}.${p}.${n.busto<0?"min":"max"}`,l[d]*c[p]*Math.abs(n.busto));for(let d in n.d)Ds(e,d+(n.d[d]<0?"-":"+"),Math.abs(n.d[d]));if(n.escultura)for(let d in n.escultura){let p=+d,y=n.escultura[d];if(p<We&&!Cl[p])for(let m=0;m<3;m++)e[p*3+m]+=y[m]/1e3}t==="female"&&(lu(e,hS,40),lu(e,uS,16)),lu(e,fS,14);let h=e.slice(0,We*3);lu(h,null,7),this.relevo=new Float32Array(We),this.N=Ya(e,Vt,We);for(let d=0;d<We;d++){let p=d*3,y=mt.corpo[d]*(t==="female"?Eg[d]:1)*(Cl[d]?0:1),m=e[p]-h[p],g=e[p+1]-h[p+1],b=e[p+2]-h[p+2],x=m*this.N[p]+g*this.N[p+1]+b*this.N[p+2];this.relevo[d]=x*y;let _=Pr(x*n.definicao*1.5*y,-.09,.09);e[p]+=this.N[p]*_,e[p+1]+=this.N[p+1]*_,e[p+2]+=this.N[p+2]*_}this.P=e,this.N=Ya(e,Vt,We),this.floor=1/0;for(let d=0;d<We;d++)this.floor=Math.min(this.floor,e[d*3+1]);let u=this.J=bg(e);this.skeleton.boneInverses.forEach((d,p)=>d.makeTranslation(-u[p].x,-u[p].y,-u[p].z)),Bn.forEach((d,p)=>{this.bones[p].position.copy(u[p]),d.p>=0&&this.bones[p].position.sub(u[d.p])});let f=(d,p)=>u[re[d]].distanceTo(u[re[p]]);this.len={ua:f("upperarm_l","lowerarm_l"),fa:f("lowerarm_l","hand_l"),th:f("thigh_l","calf_l"),sh:f("calf_l","foot_l")},this.ankle=u[re.foot_l].y-this.floor,this.zonas=cS(e,u,this.floor),this.height=u[re.head].y+1.55-this.floor}build(n,e){this.def=n,(!e||e==="forma")&&(this.shape(n),e=null);let{P:t,N:i}=this;$n=this.zonas,$a=$n.C,this.scaleBones(n);let r=this.dressing(n),s=new Uint8Array(We),a=x=>{Mg(`p.${x}.d`)&&In(`p.${x}.d`).forEach(_=>{s[_]=1})};r.forEach(x=>{Za[x.tipo]&&a(x.tipo)});let o=r.find(x=>x.tipo==="luvas"),l=r.some(x=>x.tipo==="botas"),c=s.slice();if(o)for(let x=0;x<We;x++)mt.hand[x]>.62&&(c[x]=1);if(l)for(let x=0;x<We;x++)mt.foot[x]>.7&&(c[x]=1);this.clear(),this.rigid&&this.rigid.forEach(x=>{x.removeFromParent(),x.traverse(_=>{_.geometry?.dispose()})}),this.rigid=[],this.luvas={},this.extras=[],this.coberto=new Uint8Array(We),r.forEach((x,_)=>{if(x.tipo==="luvas")return this.boxingGloves(x);if(Za[x.tipo])return this.readyPiece(x,_);let T=s.some(R=>R)?s:null,w=vS(this,x.tipo,x,x.base?0:.028*_,T),v=pS(x,_+1,x.semBarra?0:qa[x.tipo].banda);v.normalMap.userData={own:!0};let M=this.mesh(w,v,"roupa");M.userData.peca=x.id});for(let x=0;x<We;x++)this.coberto[x]&&(c[x]=1);let h=[];for(let x=0;x<Vt.length;x+=3){let _=Vt[x],T=Vt[x+1],w=Vt[x+2];c[_]&&c[T]&&c[w]||h.push(gi[x],gi[x+1],gi[x+2])}let u=new Float32Array(We*3);for(let x=0;x<We;x++)u[x*3]=ts.scalp[x],u[x*3+1]=ts.beard[x],u[x*3+2]=this.relevo[x]*(.5+n.definicao);let f=Bd(t,i,h,{pelo:[u,3],rosto:[Zn,3]});f.morphTargetsRelative=!0,f.morphAttributes.position=Pg.map(x=>new lt(Ja(x,3),3));let d=this.skinMat,p=d.userData.u,y=ns("pele."+n.pele);d.map!==y&&(d.map=y,d.bumpMap=null,d.needsUpdate=!0),d.normalMap=this.pores||(this.pores=(()=>{let x=Ir.pores.clone();return x.repeat.set(26,26),x.needsUpdate=!0,x})());let m=Os.media[n.pele];p.uMedia.value.setRGB(m[0]/255,m[1]/255,m[2]/255,Jt);let g=n.tom;p.uTint.value.set(n.tinta).lerp(new Ce(1,1,1),1-n.tintaForca).multiplyScalar(g<0?1+g*.6:1+g*.7).multiply(new Ce(1,.945,.9)),p.uCabelo.value.set(n.cabelo.cor),p.uCareca.value=n.cabelo.tipo==="careca"||n.cabelo.tipo==="raspado"?1:0,p.uRaspa.value=n.cabelo.tipo==="careca"?0:n.cabelo.tipo==="raspado"?.75:.9,p.uBarba.value=n.barba.tipo==="nenhuma"?0:n.barba.tipo==="rala"?.5:.75,d.roughness=ut(.62,.34,n.suor),d.clearcoat=ut(.02,.5,n.suor),this.body=this.mesh(f,d,"pele");let b=x=>new qn(x);this.mesh(Wa(t,"olhos"),b({map:ns("o."+n.olhos),roughness:.08,clearcoat:1,clearcoatRoughness:.03,transparent:!1,alphaTest:.2}),"rosto",{shadow:!1}),this.mesh(Wa(t,"dentes",{morph:!0}),b({map:ns("dentes"),roughness:.35}),"rosto",{shadow:!1}),this.mesh(Wa(t,"cilios",{morph:!0}),b({map:ns("cilios"),color:789001,transparent:!0,opacity:n.sexo==="f"?.9:.5,depthWrite:!1,side:_n,roughness:1}),"rosto",{shadow:!1,order:3}),n.sobrancelha!=="nenhuma"&&this.mesh(Wa(t,"s."+n.sobrancelha,{puff:.006,morph:!0}),b({map:ns("s."+n.sobrancelha),color:new Ce(n.cabelo.cor).multiplyScalar(.6),transparent:!0,depthWrite:!1,roughness:.9,polygonOffset:!0,polygonOffsetFactor:-2}),"rosto",{shadow:!1,order:2}),this.hair(n),this.beard(n),this.garras(n),this.montaMembros(n),this.applyExpr()}dressing(n){let e=n.roupas.filter(a=>zi[a.tipo]&&!a.oculta),t=[],i=a=>e.some(o=>zi[o.tipo].area===a||zi[o.tipo].area==="tudo"),r=(e.find(a=>a.tipo==="baixo"||a.tipo==="malha")||{}).cor||"#15171c",s=a=>({id:"_"+a,base:!0,tipo:a,cor:r,cor2:"#0c0d10",estampa:"liso",tecido:"lycra"});return i("baixo")||t.push(s("roupaBaixo")),n.sexo==="f"&&!e.some(a=>["camiseta","camisa","jaqueta","paleto"].includes(a.tipo))&&t.push(s("topBase")),t.concat(e)}readyPiece(n){let e=Za[n.tipo],t=e.img||n.tipo,i=ns("n."+t,!1),r=new qn({map:e.lisa?null:ns("r."+t),normalMap:i,roughness:n.tipo.startsWith("sapato")?.35:.88,side:_n,sheen:.15,color:e.lisa||n.tingir?new Ce(n.cor):16777215});!e.lisa&&n.tingir&&r.color.multiplyScalar(1.5);let s=this.mesh(Wa(this.P,n.tipo,{puff:.03+.12*(n.folga??0)}),r,"roupa");s.userData.peca=n.id}hair(n){let e=n.cabelo.tipo;if(e==="careca"||e==="raspado")return;let t=new qn({map:ns("h."+e),color:new Ce(n.cabelo.cor).multiplyScalar(1.5),alphaTest:e==="afro01"?.12:.4,side:_n,roughness:.6,specularIntensity:.45,sheen:.15,sheenRoughness:.4,sheenColor:new Ce(n.cabelo.cor).lerp(new Ce(1,1,1),.12),alphaToCoverage:!0});this.mesh(Wa(this.P,"h."+e,{puff:.02*(n.cabelo.volume??0)*6}),t,"cabelo")}beard(n){let e={curta:.09,media:.2,longa:.42}[n.barba.tipo];if(!e)return;let{P:t,N:i}=this,r=[],s=new Float32Array(We*3),a=12;for(let o=0;o<We;o++)s[o*3]=ts.beard[o];for(let o=0;o<Vt.length;o+=3)Math.max(ts.beard[Vt[o]],ts.beard[Vt[o+1]],ts.beard[Vt[o+2]])>0&&r.push(gi[o],gi[o+1],gi[o+2]);for(let o=1;o<=a;o++){let l=o/a,c=t.slice(0,We*3);for(let p=0;p<We;p++)if(ts.beard[p]>-.3){let y=l*e*Yt(0,.25,ts.beard[p]),m=Yt(6.6,6.2,Zn[p*3+1])*Yt(.7,1.2,Zn[p*3+2]);c[p*3]+=i[p*3]*y*.8,c[p*3+1]+=i[p*3+1]*y*.6-y*l*(.5+m*1.4),c[p*3+2]+=i[p*3+2]*y+y*m*.2}let h=Bd(c,i,r,{corte:[s,3]}),u=new wt({color:new Ce(n.cabelo.cor).multiplyScalar(.7+.5*l),roughness:.85,side:_n}),f={uFio:{value:bS()},uH:{value:l}};u.customProgramCacheKey=()=>"barba",u.onBeforeCompile=p=>{Object.assign(p.uniforms,f),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 corte; varying float vK; varying vec2 vU;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vK = corte.x; vU = uv;`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uFio; uniform float uH; varying float vK; varying vec2 vU;`).replace("#include <map_fragment>","float fio = texture2D(uFio, vU * 21.0).r; if (vK < 0.015 || fio < .02 + uH * uH * .62) discard;")};let d=this.mesh(h,u,"cabelo",{shadow:!1});d.userData.camada=!0}}attach(n,e){return this.bones[re[e]].add(n),this.rigid.push(n),n.traverse(t=>{t.isMesh&&(t.castShadow=t.receiveShadow=!0,t.frustumCulled=!1)}),n}boxingGloves(n){let e=new qn({color:n.cor,roughness:.32,normalMap:Ir.leather,clearcoat:.35,clearcoatRoughness:.35});e.normalScale.set(.35,.35);let t=new qn({color:n.cor2,roughness:.6,normalMap:Ir.leather}),i=ut(.85,1.35,n.folga??.4)*(this.len.fa/2.26);["l","r"].forEach(r=>{let s=r[0],a=this.J[re["hand_"+s]],o=this.J[re["middle_01_"+s]],l=this.J[re["lowerarm_"+s]],c=this.J[re["index_01_"+s]],h=this.J[re["pinky_01_"+s]],u=o.clone().sub(a).normalize(),f=c.clone().sub(h),d=a.clone().sub(l).normalize(),p=new fn;p.quaternion.setFromRotationMatrix(zd(new Ve,u,f)),p.scale.setScalar(i);let y=new Zr(1,36,28),m=y.attributes.position,g=new Mt,b=s==="l"?-1:1;for(let w=0;w<m.count;w++){g.fromBufferAttribute(m,w);let v=(I,B)=>Math.sign(I)*Math.abs(I)**B,M=v(g.x,.82)*.62,R=v(g.y,.8)*.72,C=v(g.z,.85)*.56;if(R<-.2){let I=Yt(-.2,-.75,R);M*=1-.38*I,C*=1-.3*I}C+=-b*.1*Yt(-.3,.6,R),C*b>0&&(C*=1-.18*Yt(.6,0,Math.abs(R-.1))),m.setXYZ(w,M,R+.72,C)}y.computeVertexNormals(),p.add(new He(y,e));let x=new He(new Xo(.21,.42,8,16),e);x.position.set(.52,.62,b*.22),x.rotation.set(b*.35,0,-.18),p.add(x);let _=new He(new On(.4,.46,.72,28,1),t);_.position.set(0,-.22,0),_.quaternion.setFromUnitVectors(xg,d.clone().applyQuaternion(p.quaternion.clone().invert())),p.add(_);let T=new He(new As(.42,.05,10,28),e);T.rotation.x=Math.PI/2,T.position.y=.36,_.add(T),p.userData.peca=n.id,this.attach(p,"hand_"+s),this.luvas[s]=p})}garras(n){let e=n.extras;if(!e.garras)return;let t=new qn({color:e.cor,roughness:.4,clearcoat:.3}),i=r=>this.J[re[r]];for(let r of["l","r"])for(let s of["index","middle","ring","pinky"]){let a=i(`${s}_03_${r}`).clone().sub(i(`${s}_02_${r}`)).normalize(),o=new He(_g(.55*e.tamanho,.06,.7),t);o.quaternion.setFromUnitVectors(xg,a),o.position.copy(a).multiplyScalar(.12),this.attach(o,`${s}_03_${r}`)}}montaMembros(n){let e=this.meshes.slice();(n.membros||[]).forEach(t=>{let i=new fn;i.userData.membro=t.id,i.position.fromArray(t.pos),i.scale.setScalar(t.tam),i.quaternion.copy(Bi(t.giro[0],t.giro[1],t.giro[2])),this.bones[re[t.osso]].add(i),this.rigid.push(i);let r={m:t,G:i,golpe:0},s=t.lado==="d"?"r":"l",a={braco:["upperarm_"+s,"lowerarm_"+s,"hand_"+s,...Rr("_"+s)],perna:["thigh_"+s,"calf_"+s,"foot_"+s,"ball_"+s],cabeca:["neck_01","head"]}[t.tipo];if(a){let o=new Set(a.map(u=>re[u])),l=re[a[0]],c={};a.forEach(u=>{c[re[u]]=new Ms}),a.forEach(u=>{let f=re[u];if(f===l){i.add(c[f]);return}c[f].position.copy(this.J[f]).sub(this.J[Bn[f].p]),c[Bn[f].p].add(c[f])});let h=new Ta(Bn.map((u,f)=>c[f]||c[l]),this.skeleton.boneInverses.map((u,f)=>(c[f]?u:this.skeleton.boneInverses[l]).clone()));r.B=c,r.s=s,r.ponta=c[re[{braco:"hand_"+s,perna:"foot_"+s,cabeca:"head"}[t.tipo]]],e.forEach(u=>{let f=u.geometry,d=f.attributes.skinIndex,p=f.attributes.skinWeight,y=new Float32Array(d.count),m=f.index.array,g=[];for(let w=0;w<d.count;w++)for(let v=0;v<4;v++)o.has(d.array[w*4+v])&&(y[w]+=p.array[w*4+v]/255);for(let w=0;w<m.length;w+=3)y[m[w]]+y[m[w+1]]+y[m[w+2]]>.9&&g.push(m[w],m[w+1],m[w+2]);if(!g.length)return;let b=new Lt;for(let w in f.attributes)b.setAttribute(w,f.attributes[w]);let x=f.attributes.position.array.slice(),_=this.J[l];for(let w=0;w<y.length;w++)if(y[w]<.8){let v=Yt(.8,.3,y[w]);x[w*3]=ut(x[w*3],_.x,v),x[w*3+1]=ut(x[w*3+1],_.y,v),x[w*3+2]=ut(x[w*3+2],_.z,v)}b.setAttribute("position",new lt(x,3)),b.setIndex(g),b.morphAttributes=f.morphAttributes,b.morphTargetsRelative=f.morphTargetsRelative;let T=this.mesh(b,u.material===this.skinMat&&t.pintar?this.peleCor(t.cor):u.material,"membro",{skeleton:h,shadow:u.castShadow,order:u.renderOrder});T.userData.membro=t.id}),t.tipo==="braco"&&this.luvas[s]&&c[re["hand_"+s]].add(this.luvas[s].clone())}else this.pecaRigida(t,i,r);i.traverse(o=>{o.isMesh&&(o.userData.membro=t.id,o.frustumCulled=!1,o.castShadow=o.receiveShadow=!0)}),this.extras.push(r)})}peleCor(n){let e=vg(),t=this.skinMat,i=e.userData.u,r=t.userData.u;e.map=t.map,e.normalMap=t.normalMap,e.roughness=t.roughness,e.clearcoat=t.clearcoat;for(let s in i)i[s].value=r[s].value?.clone?r[s].value.clone():r[s].value;return i.uTint.value.set(n).multiplyScalar(1.5),e}pecaRigida(n,e,t){let i=new qn({color:n.cor,roughness:.45,normalMap:Ir.leather,clearcoat:.25,side:n.tipo==="asa"?_n:er});i.normalScale.set(.4,.4);let r=n.lado==="d"?-1:1;if(n.tipo==="chifre"){let s=new He(_g(1.1*n.compr,.17,1.5),i);s.rotation.set(-.15,Math.PI,-r*.42),e.add(s)}else if(n.tipo==="bola"){let s=new He(new Zr(.3,28,20),new qn({color:n.cor,roughness:.35,clearcoat:.5}));s.scale.z=n.compr,e.add(s)}else if(n.tipo==="cauda"){let s=new On(1,1,1,14,28,!1);t.cauda=new He(s,i),t.rest=s.attributes.position.clone(),t.len=7*n.compr,e.add(t.cauda)}else if(n.tipo==="asa"){let s=new Pa;s.moveTo(0,0),s.quadraticCurveTo(.5,1.6,1.6,2.6),s.quadraticCurveTo(3.2,3.5,4.6,3.4),s.quadraticCurveTo(5.8,2.6,6.2,1.2),s.quadraticCurveTo(5.4,.2,5.6,-1.4),s.quadraticCurveTo(4.5,-.9,3.8,-2.2),s.quadraticCurveTo(2.8,-1,1.8,-1.7),s.quadraticCurveTo(1,-.6,0,-.9);let a=new nl(s,14),o=a.attributes.position;for(let h=0;h<o.count;h++)o.setZ(h,-.025*(o.getX(h)-1)**2);a.computeVertexNormals();let l=new fn,c=new fn;c.add(new He(a,i)),c.scale.set(r*.95*n.compr,.95,1),l.add(c),e.add(l),t.asa=l,t.sinal=r,[[0,0,1.6,2.6,.11],[1.6,2.6,4.6,3.4,.08],[1.6,2.6,6.2,1.2,.06],[1.6,2.6,5.6,-1.4,.06],[1.6,2.6,3.8,-2.2,.06],[1.6,2.6,1.8,-1.7,.05]].forEach(([h,u,f,d,p])=>{let y=m=>{let g=ut(h,f,m);return new Mt(g,ut(u,d,m),-.025*(g-1)**2)};c.add(new He(new La(new Ss([0,.33,.66,1].map(y)),10,p,7),i))})}}poseMembros(n,e,t){let i=this.J,r=this.len,s=r.ua+r.fa,a=r.th+r.sh,o=this.golpeAtual||{};this.extras.forEach((l,c)=>{let{m:h,B:u,s:f}=l,d=c*1.7,p=o.tipo===h.golpe?o.ext:0;l.ext=p;let y=this.Qw[re[h.osso]].clone().multiply(l.G.quaternion).invert(),m=new Mt(0,0,1).applyQuaternion(y),g=f==="r"?-1:1,b=Math.sin(e*2.2+d),x=(_,T,w,v,M,R,C,I)=>{let{mid:B,end:G}=Fd(new Mt,v,R,C,M),N=i[re[T]].clone().sub(i[re[_]]),X=i[re[w]].clone().sub(i[re[T]]),E=G.clone().sub(B),L=I||N.clone().cross(X),U=B.clone().cross(E);U.lengthSq()<.02&&(U=M.clone().cross(B).negate());let D=Xa(N,L,B,U),V=Xa(X,L,E,U);return u[re[_]].quaternion.copy(D),u[re[T]].quaternion.copy(D.clone().invert().multiply(V)),V};if(h.tipo==="braco"){let _=new Mt(.2*g,.02+b*.03,.56+b*.03).multiplyScalar(s).lerp(m.clone().multiplyScalar(s*.99),p);x("upperarm_"+f,"lowerarm_"+f,"hand_"+f,_,new Mt(.45*g,-1,-.2),r.ua,r.fa),this.fingers(f,h.aberta?.15:1,l.fing||=Object.assign([],u))}else if(h.tipo==="perna"){let _=new Mt(.05*g,-.93,.1+Math.sin(e*2+d)*.05+Pr(t*.01,-.1,.1)).multiplyScalar(a).lerp(m.clone().multiplyScalar(a*.99),p),T=x("thigh_"+f,"calf_"+f,"foot_"+f,_,new Mt(0,.2,1),r.th,r.sh,new Mt(1,0,0));u[re["foot_"+f]].quaternion.copy(T.invert()).slerp(new is,.4+.6*p)}else if(h.tipo==="cabeca")u[re.neck_01].quaternion.copy(Bi(b*4+38*p,Math.sin(e*.9+d)*14*(1-p),0)),u[re.head].quaternion.copy(Bi(-b*3-12*p,Math.sin(e*.7+d)*10*(1-p),0));else if(l.asa)l.asa.rotation.set(.1,l.sinal*(.55+Math.sin(e*3)*.16+(this.air?Math.sin(e*16)*.5:0)-p*.9),0);else if(l.cauda){let _=l.cauda.geometry,T=l.rest,w=_.attributes.position,v=[],M=l.len/28,R=0,C=0,I=0;for(let B=0;B<=28;B++){let G=B/28;v.push([R,C,I]);let N=ut(-.7,.75,G)+Math.sin(e*2.4-G*3+d)*.25+p*G*3.6,X=Math.sin(e*1.9-G*4+d)*.6*G*(1-p);R+=Math.sin(X)*M,C+=Math.sin(N)*M,I-=Math.cos(N)*Math.cos(X)*M}for(let B=0;B<w.count;B++){let G=Pr(.5-T.getY(B),0,1),N=Math.round(G*28),X=v[N],E=v[Math.min(28,N+1)],L=v[Math.max(0,N-1)],U=E[1]-L[1],D=E[2]-L[2],V=Math.hypot(U,D)||1,Z=ut(.42,.05,G**.8),ae=T.getX(B)*Z,_e=T.getZ(B)*Z;w.setXYZ(B,X[0]+ae,X[1]-D/V*_e,X[2]+U/V*_e)}w.needsUpdate=!0,_.computeVertexNormals(),l.fim=v[28]}})}pontas(){let n=[];this.root.updateMatrixWorld(!0);for(let e of this.extras)e.ext>.7&&n.push(e.ponta?e.ponta.getWorldPosition(new Mt):e.fim?e.G.localToWorld(new Mt(...e.fim)):e.G.localToWorld(new Mt(0,.4,0)));return n}pickMembro(n){this.root.updateMatrixWorld(!0);let e=this.meshes.filter(r=>r.userData.membro);e.forEach(r=>{r.boundingSphere=r.boundingBox=null}),this.extras.forEach(r=>r.G.traverse(s=>{s.isMesh&&e.push(s)}));let t=n.intersectObjects(e,!1)[0];if(!t)return null;let i=this.pick(n);return i&&i.dist<t.distance-.3?null:t.object.userData.membro}scaleBones(n){let e=n.esc,t=n.falta,i=s=>this.bones[re[s]],r=(s,a)=>i(s).scale.setScalar(a);for(let s of["l","r"]){let a=s==="l"?"E":"D";r("upperarm_"+s,t["braco"+a]>1?.001:e["braco"+a]),r("lowerarm_"+s,t["braco"+a]?.001:1),r("hand_"+s,e.maos),r("thigh_"+s,t["perna"+a]>1?.001:1),r("calf_"+s,t["perna"+a]?.001:1),r("foot_"+s,e.pes)}t.cabeca?i("head").scale.setScalar(.001):i("head").scale.set(e.cabeca,e.cabeca,e.cabeca*e.cabecaCompr)}sculpt(n,e,t,i,r,s,a){let o=n.escultura||={},l=this.P,c=this.N,h=[l[e*3],l[e*3+1],l[e*3+2]];for(let f of a&&Math.abs(h[0])>.03?[1,-1]:[1])for(let d=0;d<We;d++){if(Cl[d])continue;let p=d*3,y=Math.hypot(l[p]-h[0]*f,l[p+1]-h[1],l[p+2]-h[2]);if(y>=t)continue;let m=(1-(y/t)**2)**2*i,g;if(r==="alisar"){let x=0,_=0,T=0,w=vi.start[d],v=vi.start[d+1];for(let C=w;C<v;C++){let I=vi.list[C]*3;x+=l[I],_+=l[I+1],T+=l[I+2]}let M=v-w,R=Math.min(.9,m*6);g=[(x/M-l[p])*R,(_/M-l[p+1])*R,(T/M-l[p+2])*R]}else if(r==="mover")g=[s.x*f*m,s.y*m,s.z*m];else{let x=(r==="afundar"?-1:1)*m;g=[c[p]*x,c[p+1]*x,c[p+2]*x]}let b=o[d]||[0,0,0];o[d]=b.map((x,_)=>{let T=Pr(x+g[_]*1e3,-1e6,1e6);return l[p+_]+=(T-x)/1e3,Math.round(T)})}this.N=Ya(l,Vt,We);let u=this.body.geometry;u.attributes.position.array.set(Ja(l,3)),u.attributes.normal.array.set(Ja(this.N,3)),u.attributes.position.needsUpdate=u.attributes.normal.needsUpdate=!0}pick(n){this.root.updateMatrixWorld(!0);let e=this.meshes.filter(i=>i.geometry.attributes.position.count===Ka&&i.skeleton===this.skeleton);e.forEach(i=>{i.boundingSphere=null,i.boundingBox=null});let t=n.intersectObjects(e,!1)[0];return t?{v:xi[t.face.a],ponto:t.point,dist:t.distance,osso:Bn[uu[xi[t.face.a]*4]].n}:null}applyExpr(){this.meshes.forEach(n=>{(n.userData.morph||n===this.body)&&(n.morphTargetInfluences=this.expr)})}pose(n,e,t,i=0){let{J:r,Qw:s,Pw:a,len:o,def:l}=this,c=e?-1:1,h=l.esc,u=o.th+o.sh,f=o.ua+o.fa,d=(U,D,V)=>new Mt(V*c,D,U),p=(U,D)=>{let V=re[U];s[V].copy(D)},y=U=>{let D=re[U],V=Bn[D].p;a[D].copy(r[D]).sub(r[V]).multiplyScalar(this.Sw[V]).applyQuaternion(s[V]).add(a[V])};this.bones.forEach((U,D)=>{let V=Bn[D].p;this.Sw[D]=(V>=0?this.Sw[V]:1)*U.scale.x});let m=Bi(n.tomba,n.giro*c,0),g=m.clone().multiply(Bi(n.lean*.35,n.hipYaw*c,n.hipRoll*c)),b=this.floor,x=d(n.hipF*u,0,n.hipL*u);x.y=b+this.ankle+n.hipH*u+(r[re.pelvis].y-r[re.thigh_l].y);let _=new Mt(0,b,0);x.sub(_).applyQuaternion(m).add(_),x.y+=n.sobe*u,p("Root",new is),a[0].copy(r[0]),p("pelvis",g),a[re.pelvis].copy(x);let T=(U,D)=>{y(U),p(U,m.clone().multiply(Bi(n.lean*ut(.35,1,D),(n.hipYaw+(n.chestYaw-n.hipYaw)*D)*c,(n.hipRoll+(n.chestRoll-n.hipRoll)*D)*c)))};T("spine_01",.25),T("spine_02",.6),T("spine_03",1),y("neck_01"),y("head");let w=m.clone().multiply(Bi(n.headP,n.headY*c,n.headR*c));p("neck_01",s[re.spine_03].clone().slerp(w,.5)),y("neck_01"),y("head"),p("head",w);let v=s[re.spine_03],M=m,R=(U,D,V,Z,ae,_e,$)=>{let ne="clavicle_"+U,me="upperarm_"+U,Te="lowerarm_"+U,le="hand_"+U,Ue=U==="l"?1:-1;y(ne),$&&a[re[ne]].add(new Mt(0,-$,0).applyQuaternion(v));let Et=Pr(D.u,-.4,1)*16,Ne=Pr(D.f-.4,-.3,.7)*22,tt=v.clone().multiply(Bi(0,-Ue*Ne,Ue*Et));p(ne,tt),y(me);let Qe=this.Sw[re[me]],Ze=a[re[me]].clone(),Dt=d(D.f,D.u,D.l).multiplyScalar(f*Qe).applyQuaternion(M).add(Ze),{mid:Tt,end:gn}=Fd(Ze,Dt,o.ua*Qe,o.fa*Qe,V.clone().applyQuaternion(M)),Ct=r[re[Te]].clone().sub(r[re[me]]),Hn=r[re[le]].clone().sub(r[re[Te]]),Xt=Ct.clone().cross(Hn),bn=Tt.clone().sub(Ze),Nn=gn.clone().sub(Tt),vn=bn.clone().cross(Nn);vn.lengthSq()<1e-4&&vn.copy(V).applyQuaternion(M).cross(bn).negate(),p(me,Xa(Ct,Xt,bn,vn)),p(Te,Xa(Hn,Xt,Nn,vn)),a[re[Te]].copy(Tt),a[re[le]].copy(gn);let k=r[re["middle_01_"+U]].clone().sub(r[re[le]]),Wn=new is().setFromUnitVectors(k.clone().normalize(),Hn.clone().normalize());p(le,s[re[Te]].clone().multiply(new is().slerp(Wn,.75))),this.fingers(U,Z,_e);let Rt=re["middle_01_"+U];y("middle_01_"+U),ae&&ae.copy(a[Rt]),_e&&this.commit([ne,me,Te,le],_e)},C=U=>({f:n[U+"F"],u:n[U+"U"],l:n[U+"L"]}),I=U=>e?U==="hE"?"r":"l":U==="hE"?"l":"r",B=d(-.25,-1,.35),G=d(-.25,-1,-.35),N={l:new Mt,r:new Mt};R(I("hE"),C("hE"),B,n.mao,N[I("hE")]),R(I("hD"),C("hD"),G,n.mao,N[I("hD")]);let X={l:new Mt,r:new Mt},E=(U,D)=>{let V="thigh_"+D,Z="calf_"+D,ae="foot_"+D,_e="ball_"+D;y(V);let $=a[re[V]].clone(),ne=d(n[U+"F"]*u,0,n[U+"L"]*u);ne.y=b+this.ankle*h.pes+n[U+"H"]*u+Math.sin(Math.max(0,n[U+"P"])*Us)*1.1,ne.sub(_).applyQuaternion(m).add(_),ne.y+=n.sobe*u;let me=n[U+"Y"],Te=d(1,.05,Math.tan(Pr(me,-60,60)*Us)*.8).applyQuaternion(m),{mid:le,end:Ue}=Fd($,ne,o.th,o.sh,Te),Et=r[re[Z]].clone().sub(r[re[V]]),Ne=r[re[ae]].clone().sub(r[re[Z]]),tt=new Mt(1,0,0),Qe=le.clone().sub($),Ze=Ue.clone().sub(le),Dt=Qe.clone().cross(Ze);Dt.lengthSq()<.15&&(Dt=Te.clone().cross(Qe).negate()),p(V,Xa(Et,tt,Qe,Dt)),p(Z,Xa(Ne,tt,Ze,Dt)),a[re[Z]].copy(le),a[re[ae]].copy(Ue);let Tt=m.clone().multiply(Bi(n[U+"P"],me*c,0));p(ae,n[U+"T"]?Tt.slerp(s[re[Z]].clone().multiply(Bi(n[U+"P"],0,0)),n[U+"T"]):Tt),p(_e,s[re[ae]].clone().multiply(Bi(-Math.max(0,n[U+"P"])*.75*(1-n[U+"T"]),0,0))),X[D].copy(Ue)},L=U=>e?U==="pE"?"r":"l":U==="pE"?"l":"r";E("pE",L("pE")),E("pD",L("pD")),this.commit(Bn.map(U=>U.n).filter(U=>!/^(index|middle|ring|pinky|thumb)/.test(U)),this.bones),this.bones[re.pelvis].position.copy(a[re.pelvis]).sub(r[0]),this.points={hE:N[I("hE")],hD:N[I("hD")],pE:X[L("pE")],pD:X[L("pD")],cabeca:a[re.head].clone().add(new Mt(0,.6,1.2).applyQuaternion(w))},this.expr[0]=n.pisca,this.expr[1]=n.raiva,this.expr[2]=n.boca,this.poseMembros(n,t,i)}commit(n,e){let t=new is;n.forEach(i=>{let r=re[i],s=Bn[r].p;s<0||e[r].quaternion.copy(t.copy(this.Qw[s]).invert().multiply(this.Qw[r]))})}fingers(n,e,t=this.bones){let i=this.J,r=i[re["index_01_"+n]],s=i[re["pinky_01_"+n]],a=i[re["hand_"+n]],o=r.clone().sub(s).normalize(),l=i[re["middle_01_"+n]].clone().sub(a),c=o.clone().cross(l).normalize(),h=c.y<0?1:-1;["index","middle","ring","pinky"].forEach((y,m)=>[78,95,62].forEach((g,b)=>t[re[`${y}_0${b+1}_${n}`]].quaternion.setFromAxisAngle(o,h*g*Us*(.12+.88*e)*(1-.03*m))));let u=i[re["thumb_01_"+n]],f=i[re["thumb_03_"+n]],d=f.clone().sub(u).normalize(),p=d.clone().cross(c.clone().multiplyScalar(h).add(o.clone().multiplyScalar(-.9))).normalize();[18,38,55].forEach((y,m)=>t[re[`thumb_0${m+1}_${n}`]].quaternion.setFromAxisAngle(p,y*Us*e))}};var mu={corpo:[["Ombros e bra\xE7os",[["ombroLargura","Largura dos ombros"],["ombroMusculo","M\xFAsculo dos ombros"],["bracoMusculo","B\xEDceps e tr\xEDceps"],["bracoGrossura","Grossura do bra\xE7o"],["antebraco","Antebra\xE7o"],["bracoCompr","Comprimento do bra\xE7o"],["antebracoCompr","Comprimento do antebra\xE7o"],["mao","Tamanho das m\xE3os"]]],["Tronco",[["peitoral","Peitoral"],["costas","Costas (dorsal)"],["troncoV","Tronco em V"],["troncoFundo","Profundidade do tronco"],["troncoAltura","Altura do tronco"],["cintura","Cintura"],["abdomen","Abd\xF4men"],["barriga","Barriga"],["pescocoGrossura","Grossura do pesco\xE7o"],["pescocoAltura","Altura do pesco\xE7o"]]],["Quadril e pernas",[["quadril","Quadril"],["gluteo","Gl\xFAteos"],["coxaMusculo","M\xFAsculo da coxa"],["coxaGrossura","Grossura da coxa"],["panturrilha","Panturrilha"],["coxaCompr","Comprimento da coxa"],["canelaCompr","Comprimento da canela"],["pe","Tamanho dos p\xE9s"]]]],rosto:[["Formato",[["rostoIdade","Idade"],["rostoLargura","Largura"],["rostoAltura","Altura"],["rostoQuadrado","Oval / quadrado"],["rostoGordura","Rosto cheio"],["testa","Testa"],["macas","Ma\xE7\xE3s do rosto"],["bochecha","Bochechas"]]],["Queixo",[["mandibula","Mand\xEDbula"],["queixoLargura","Largura do queixo"],["queixoAltura","Altura do queixo"],["queixoFrente","Queixo para a frente"]]],["Nariz e boca",[["narizLargura","Largura do nariz"],["narizCompr","Comprimento do nariz"],["narizFrente","Nariz para a frente"],["narizOsso","Osso do nariz"],["narizPonta","Ponta do nariz"],["bocaLargura","Largura da boca"],["labioCima","L\xE1bio de cima"],["labioBaixo","L\xE1bio de baixo"]]],["Olhos e orelhas",[["olhoTamanho","Tamanho dos olhos"],["olhoAbertura","Abertura dos olhos"],["olhoDistancia","Dist\xE2ncia dos olhos"],["olhoCanto","Canto dos olhos"],["sobrancelhaAltura","Altura da sobrancelha"],["sobrancelhaAngulo","\xC2ngulo da sobrancelha"],["orelhaTamanho","Tamanho das orelhas"],["orelhaAbano","Orelhas de abano"],["orelhaPonta","Orelha pontuda"]]]]},Vd=Object.values(mu).flat().flatMap(n=>n[1].map(e=>e[0])),SS=0,ri=n=>n+Date.now().toString(36)+(SS++).toString(36)+Math.random().toString(36).slice(2,5),du={cor:"#1f2937",cor2:"#e5e7eb",estampa:"liso",tecido:"algodao",manga:.2,comprimento:.5,gola:.2,folga:.2,cintura:.35,tingir:!1,semBarra:!1,oculta:!1},wS=(n,e={})=>({...du,id:ri("r"),tipo:n,...e}),Hd=[["Partes de cima",[["Colete t\xE1tico","colete",{cor:"#23272b",cor2:"#0f1113",comprimento:.6,folga:.4,semBarra:!0,tecido:"couro"}],["Regata","malha",{manga:.055,comprimento:.9,gola:.5,folga:.15}],["Camisa justa","malha",{manga:.4,comprimento:.95,gola:.15,folga:.05,tecido:"lycra"}],["Manga longa","malha",{manga:1,comprimento:.95,gola:.1,folga:.05,tecido:"lycra"}],["Top esportivo","malha",{manga:.035,comprimento:.3,gola:.42,folga:0,tecido:"lycra"}],["Camiseta larga","camiseta",{cor:"#d1d5db"}],["Camisa listrada","camisa",{}],["Jaqueta","jaqueta",{}],["Palet\xF3 e gravata","paleto",{}],["Macac\xE3o","macacao",{}]]],["Partes de baixo",[["Short de luta","baixo",{comprimento:.24,cintura:.4,folga:.55,tecido:"cetim",estampa:"listraLado"}],["Short curto","baixo",{comprimento:.13,cintura:.35,folga:0,tecido:"lycra"}],["Bermuda","baixo",{comprimento:.47,cintura:.35,folga:.6}],["Legging","baixo",{comprimento:.97,cintura:.5,folga:0,tecido:"lycra"}],["Cal\xE7a","baixo",{comprimento:1,cintura:.4,folga:.35}],["Cal\xE7a jeans","jeans",{}],["Short jeans","shortJeans",{}],["Saia","saia",{}],["Cal\xE7a social","calcaSocial",{}]]],["M\xE3os e bra\xE7os",[["Luvas de boxe","luvas",{cor:"#b91c1c",folga:.4}],["Luvas de MMA","luvaMMA",{cor:"#111318",cor2:"#b91c1c",tecido:"couro"}],["Faixas nas m\xE3os","faixas",{cor:"#e7e2d6",cor2:"#cfc8b6",comprimento:.5}],["Munhequeiras","munhequeira",{cor:"#111318"}],["Cotoveleiras","cotoveleira",{cor:"#111318"}]]],["Pernas e p\xE9s",[["Botas de luta","botas",{cor:"#111318",comprimento:.45,tecido:"couro"}],["Caneleiras","caneleira",{cor:"#111318",tecido:"couro"}],["Joelheiras","joelheira",{cor:"#111318"}],["Meias","meias",{cor:"#f3f4f6",cor2:"#1f2937",comprimento:.4}],["Sapato","sapato",{}],["Sapato social","sapatoSocial",{}]]],["Acess\xF3rios",[["Cintur\xE3o","cinturao",{cor:"#111318",cor2:"#d4a017",tecido:"couro"}],["Faixa na cabe\xE7a","faixaCabeca",{cor:"#b91c1c"}],["Chap\xE9u","chapeu",{}]]]],Se=(n,e)=>{for(let[,t]of Hd)for(let[i,r,s]of t)if(i===n)return wS(r,{...s,...e})},Pl={versao:3,nome:"Novo lutador",speed:4.8,jumpForce:14,maxHp:100,sexo:"m",traco:"europeu",musculo:.7,definicao:.5,gordura:.45,altura:.1,proporcao:.6,busto:0,pele:"m1",tom:0,tinta:"#ffffff",tintaForca:0,suor:.35,olhos:"brown",sobrancelha:"006",cabelo:{tipo:"short02",cor:"#2a1a12",volume:0},barba:{tipo:"nenhuma"},esc:{cabeca:1,cabecaCompr:1,bracoE:1,bracoD:1,maos:1,pes:1},falta:{bracoE:0,bracoD:0,pernaE:0,pernaD:0,cabeca:0},extras:{garras:!1,cor:"#3b2a24",tamanho:1}},Qa={braco:["Bra\xE7o","spine_03",[1.3,1,.25],[0,0,0]],perna:["Perna","pelvis",[.75,-.3,-.45],[0,0,0]],cabeca:["Cabe\xE7a","spine_03",[1.15,2.6,0],[0,0,-16]],cauda:["Cauda","pelvis",[0,.35,-.75],[0,0,0]],asa:["Asa","spine_03",[.45,1.1,-.75],[0,0,0]],chifre:["Chifre","head",[.45,1.12,.62],[0,0,0]],bola:["Bola (nariz de palha\xE7o)","head",[0,0,1.62],[0,0,0]]},Lr=(n,e="e",t={})=>{let[,i,r,s]=Qa[n],a=e==="d"?-1:1;return{id:ri("m"),tipo:n,lado:e,osso:i,pos:[r[0]*a,r[1],r[2]],giro:[s[0],s[1]*a,s[2]*a],tam:1,compr:1,golpe:{braco:"punch",perna:"extra",cabeca:"none",cauda:"extra"}[n]||"none",cor:{bola:"#d01818",braco:"#c99472",perna:"#c99472",cabeca:"#c99472"}[n]||"#3b2a24",pintar:!1,aberta:!1,...t}},Dg=(n={})=>{let e=n.cor?{cor:n.cor}:{},t={tam:n.tamanho||1,...e},i=[];if(n.bracos)for(let r of["e","d"])i.push(Lr("braco",r,{pos:[r==="e"?1.3:-1.3,.75,.25],golpe:r==="e"?"special":"punch"}));return n.cauda&&i.push(Lr("cauda","e",t)),n.asas&&i.push(Lr("asa","e",t),Lr("asa","d",t)),n.chifres&&i.push(Lr("chifre","e",t),Lr("chifre","d",t)),i},_i=(n={})=>{let e=structuredClone(Pl);for(let t in n)e[t]=n[t]&&typeof n[t]=="object"&&!Array.isArray(n[t])&&e[t]?{...e[t],...n[t]}:n[t];return e.membros=n.membros||Dg(n.extras),e.id=n.id||ri("c"),e.d=n.d||{},e.roupas=n.roupas||[],e},AS={p_bruno:()=>[Se("Cal\xE7a",{cor:"#4a5138",cor2:"#2c3122",estampa:"camuflado",comprimento:.84}),Se("Regata",{cor:"#15171a",cor2:"#15171a"}),Se("Botas de luta",{cor:"#1c1a17",cor2:"#0e0d0c",comprimento:.35}),Se("Luvas de MMA",{cor2:"#c81e1e"}),Se("Colete t\xE1tico",{cor:"#2b3026",cor2:"#c81e1e",semBarra:!0})],p_dandara:()=>[Se("Legging",{cor:"#3b1f63",cor2:"#eab308"}),Se("Top esportivo",{cor:"#d98a06",cor2:"#15803d"}),Se("Botas de luta",{cor:"#17131d",cor2:"#eab308",comprimento:.5}),Se("Luvas de MMA",{cor2:"#eab308"}),Se("Colete t\xE1tico",{cor:"#241a35",cor2:"#eab308",semBarra:!0})],p_ravi:()=>[Se("Cal\xE7a",{cor:"#1c3b2a",cor2:"#0f1f17",estampa:"camuflado",comprimento:.84}),Se("Camisa justa",{cor:"#d8dade",cor2:"#9ca3af",folga:.45}),Se("Botas de luta",{cor:"#2a2118"}),Se("Luvas de MMA",{cor2:"#eab308"}),Se("Joelheiras")],p_marina:()=>[Se("Cal\xE7a",{cor:"#1b2530",cor2:"#0e9fb5",estampa:"listraLado",folga:.15,comprimento:.84}),Se("Regata",{cor:"#0e9fb5",cor2:"#14161b"}),Se("Botas de luta",{cor:"#111318"}),Se("Luvas de MMA",{cor2:"#0e9fb5"}),Se("Colete t\xE1tico",{cor:"#14202a",cor2:"#0e9fb5",semBarra:!0})],p_cabeca:()=>[Se("Bermuda",{cor:"#1f2937",cor2:"#ef4444"}),Se("Regata",{cor:"#1d4ed8"}),Se("Botas de luta",{cor2:"#ef4444"}),Se("Colete t\xE1tico",{cor:"#1b2333",cor2:"#ef4444",semBarra:!0})],p_4bracos:()=>[Se("Bermuda",{cor:"#065f46",cor2:"#f59e0b"}),Se("Botas de luta",{cor2:"#f59e0b"}),Se("Faixas nas m\xE3os"),Se("Cintur\xE3o")],p_cauda:()=>[Se("Cal\xE7a",{cor:"#1e1b4b",comprimento:.84}),Se("Regata",{cor:"#5b21b6",cor2:"#ec4899"}),Se("Botas de luta",{comprimento:.8,cor2:"#ec4899"})]},Ng=()=>ES().map(n=>({...n,roupas:AS[n.id]?.()||n.roupas})),ES=()=>[_i({id:"p_bruno",nome:"Bruno Touro",definicao:.9,musculo:1,gordura:.42,altura:.25,proporcao:.9,speed:4.6,jumpForce:13.5,maxHp:110,d:{peitoral:.5,ombroMusculo:.5,bracoMusculo:.5,costas:.4,troncoV:.5,abdomen:.5,mandibula:.4,antebraco:.4},cabelo:{tipo:"short02",cor:"#2a1a12"},barba:{tipo:"curta"},pele:"m1",tom:-.12,roupas:[Se("Short de luta",{cor:"#14161b",cor2:"#c81e1e"}),Se("Luvas de boxe",{cor:"#b01818",cor2:"#14161b"}),Se("Botas de luta",{cor:"#14161b",cor2:"#c81e1e"})]}),_i({id:"p_dandara",nome:"Dandara F\xFAria",sexo:"f",traco:"africano",pele:"f4",musculo:.72,gordura:.6,altura:.2,proporcao:.8,busto:.35,speed:5,jumpForce:14.5,d:{quadril:.45,gluteo:.4,coxaMusculo:.4,cintura:-.3,abdomen:.4,ombroMusculo:.3},cabelo:{tipo:"afro01",cor:"#17100d",volume:.6},sobrancelha:"001",suor:.45,roupas:[Se("Legging",{cor:"#4c1d95",cor2:"#eab308"}),Se("Top esportivo",{cor:"#d98a06",cor2:"#15803d"}),Se("Faixas nas m\xE3os")]}),_i({id:"p_ravi",nome:"Ravi A\xE7o",definicao:1,traco:"africano",pele:"m4",musculo:.92,gordura:.38,altura:.45,proporcao:.9,maxHp:105,d:{troncoV:.5,abdomen:.6,peitoral:.3},cabelo:{tipo:"raspado",cor:"#0e0b0a"},barba:{tipo:"rala"},roupas:[Se("Regata",{cor:"#d8dade",cor2:"#9ca3af"}),Se("Bermuda",{cor:"#1c3b2a",cor2:"#0f1f17",estampa:"camuflado"}),Se("Luvas de MMA",{cor2:"#eab308"}),Se("Caneleiras")]}),_i({id:"p_marina",nome:"Marina Trov\xE3o",sexo:"f",pele:"f1",musculo:.75,gordura:.52,altura:.1,proporcao:.8,busto:.25,speed:5.2,jumpForce:14.5,maxHp:95,olhos:"green",d:{quadril:.35,gluteo:.4,coxaMusculo:.5,cintura:-.3,abdomen:.4},cabelo:{tipo:"ponytail01",cor:"#6d2f16"},sobrancelha:"001",roupas:[Se("Short de luta",{cor:"#14161b",cor2:"#0e9fb5",folga:.35,comprimento:.19}),Se("Top esportivo",{cor:"#0e9fb5",cor2:"#14161b"}),Se("Luvas de MMA",{cor2:"#0e9fb5"}),Se("Joelheiras")]}),_i({id:"p_cabeca",nome:"Cabe\xE7a Comprida",pele:"m2",musculo:.8,gordura:.4,altura:-.1,esc:{cabeca:1.12,cabecaCompr:1.55},cabelo:{tipo:"short04",cor:"#7f1d1d"},d:{queixoAltura:.5,narizFrente:.4},roupas:[Se("Regata",{cor:"#1d4ed8"}),Se("Short de luta",{cor:"#1f2937",cor2:"#ef4444"}),Se("Faixas nas m\xE3os")]}),_i({id:"p_4bracos",nome:"4 Bra\xE7os + 1 Perna",definicao:.9,pele:"m5",traco:"africano",musculo:1,gordura:.45,altura:.3,jumpForce:15,speed:5.2,maxHp:110,extras:{bracos:!0},falta:{pernaE:!0},cabelo:{tipo:"careca",cor:"#17100d"},barba:{tipo:"media"},d:{coxaMusculo:.8,panturrilha:.6,peitoral:.4},roupas:[Se("Short de luta",{cor:"#065f46",cor2:"#f59e0b"}),Se("Faixas nas m\xE3os"),Se("Cintur\xE3o")]}),_i({id:"p_cauda",nome:"Cauda + Bra\xE7o Gigante",sexo:"f",pele:"f3",musculo:.85,gordura:.5,altura:.2,busto:.1,speed:4.5,maxHp:115,esc:{bracoE:1.4},extras:{cauda:!0,garras:!0,cor:"#7a1d4f",tamanho:1},cabelo:{tipo:"long01",cor:"#3b1a6b"},sobrancelha:"001",olhos:"grey",roupas:[Se("Regata",{cor:"#5b21b6",cor2:"#ec4899"}),Se("Short curto",{cor:"#1e1b4b"}),Se("Botas de luta",{comprimento:.8})]})],gu={hipF:0,hipL:0,hipH:.915,hipYaw:-38,hipRoll:0,lean:9,chestYaw:-46,chestRoll:0,headP:6,headY:-8,headR:0,tomba:0,giro:0,sobe:0,hEF:.52,hEU:.06,hEL:-.2,hDF:.4,hDU:.1,hDL:.16,pEF:.27,pEH:0,pEL:.12,pEY:-14,pEP:0,pET:0,pDF:-.3,pDH:0,pDL:-.14,pDY:-48,pDP:18,pDT:0,mao:1,golpeBraco:0,pisca:0,raiva:.55,boca:0},bt=(n,e=gu)=>({...e,...n}),pn={guarda:gu,salto:bt({hipH:1.02,lean:14,pEF:.24,pEH:.46,pEP:25,pDF:-.2,pDH:.26,pDP:50,hDF:.3,hDU:-.1}),jabP:bt({hipF:-.04,chestYaw:-36,hEF:.36,hEU:0}),jab:bt({hipF:.13,hipH:.9,lean:13,hipYaw:-50,chestYaw:-64,headY:-6,hEF:1,hEU:.1,hEL:-.13,hDF:.34,hDU:.12,hDL:.24,pEF:.44,pDP:32,raiva:1,boca:.25,golpeBraco:1}),cruzadoP:bt({hipF:-.03,hipH:.9,chestYaw:-62,hDF:.24,hDU:-.02,hDL:0}),cruzado:bt({hipF:.2,hipH:.88,lean:18,hipYaw:18,chestYaw:44,headY:4,hDF:1,hDU:.08,hDL:.16,hEF:.3,hEU:.08,hEL:-.12,pEF:.42,pDF:-.28,pDY:10,pDP:52,raiva:1,boca:.45,golpeBraco:1}),ganchoP:bt({hipF:.06,hipH:.76,lean:26,chestYaw:-66,chestRoll:-8,hDF:.22,hDU:-.5,hDL:-.02}),gancho:bt({hipF:.24,hipH:.97,lean:-4,hipYaw:26,chestYaw:48,headP:-4,hDF:.66,hDU:.34,hDL:.14,hEF:.28,hEU:.04,pEF:.4,pDF:-.16,pDY:20,pDP:55,raiva:1,boca:.6,golpeBraco:1}),chuteP:bt({hipF:.05,hipYaw:4,chestYaw:-20,lean:0,pEF:.12,pEY:-50,pDF:.22,pDH:.6,pDL:-.34,pDY:20,pDP:40,pDT:1}),chute:bt({hipF:.14,hipH:.95,hipYaw:66,hipRoll:-14,chestYaw:26,chestRoll:-26,lean:-16,headP:8,headY:6,pEF:.1,pEY:90,pEP:14,pDF:1.16,pDH:1.02,pDL:.06,pDY:60,pDP:58,pDT:1,hDF:-.35,hDU:-.42,hDL:-.3,hEF:.38,hEU:.06,raiva:1,boca:.6}),aereoP:bt({hipH:1.04,hipYaw:-10,lean:14,pEF:.18,pEH:.5,pDF:.1,pDH:.55,pDT:1,pDP:30}),aereo:bt({hipH:1.06,hipYaw:20,chestYaw:0,lean:-14,pEF:.05,pEH:.52,pEP:40,pET:.6,pDF:.98,pDH:.66,pDL:0,pDT:1,pDP:-20,hDF:-.25,hDU:-.35,hDL:-.3,hEF:.42,hEU:0,raiva:1,boca:.7}),cabecadaP:bt({lean:-14,headP:-20}),cabecada:bt({hipF:.24,hipH:.84,lean:46,headP:34,chestYaw:0,hipYaw:0,pEF:.4,raiva:1,boca:.5}),especialP:bt({hipF:-.08,hipH:.74,lean:24,chestYaw:-80,hipYaw:-60,hEF:.25,hEU:-.3,hDF:.1,hDU:-.45,raiva:1}),especial:bt({hipF:.3,hipH:1,hipYaw:70,hipRoll:-20,chestYaw:34,chestRoll:-30,lean:-14,pEF:.18,pEH:.12,pEY:70,pEP:45,pDF:1.3,pDH:1,pDL:0,pDT:1,pDP:58,hDF:-.4,hDU:-.2,hDL:-.5,hEF:.3,hEU:.05,raiva:1,boca:1}),dorAlto:bt({hipF:-.12,lean:-20,chestYaw:-20,headP:-34,headY:24,headR:10,hEF:.42,hEU:-.22,hDF:.25,hDU:-.4,hDL:-.1,pDF:-.4,raiva:1,pisca:1,boca:.8,mao:.6}),dorBaixo:bt({hipF:-.22,hipH:.84,lean:40,chestYaw:-30,headP:38,hEF:.42,hEU:-.55,hEL:-.2,hDF:.36,hDU:-.6,hDL:.2,pDF:-.4,raiva:1,pisca:1,boca:1,mao:.7}),quedaA:bt({tomba:-42,sobe:.16,lean:-14,headP:-10,hipYaw:-10,chestYaw:-10,hEF:.4,hEU:.2,hEL:.3,hDF:.35,hDU:.25,hDL:-.3,pEF:.3,pEH:.2,pDF:.02,pDH:.05,pDP:0,mao:.2,raiva:.6,pisca:1,boca:.8}),queda:bt({tomba:-88,sobe:.13,lean:0,hipH:.96,headP:4,headY:34,hipYaw:-8,chestYaw:-4,hEF:.02,hEU:.1,hEL:.95,hDF:.02,hDU:-.55,hDL:-.72,pEF:.12,pEH:.16,pEL:.18,pEY:20,pDF:-.06,pDH:.02,pDL:-.2,pDY:-30,pDP:10,mao:.25,raiva:0,pisca:1,boca:.35}),defesa:bt({hipH:.88,lean:15,headP:18,headY:-4,chestYaw:-30,hEF:.3,hEU:.25,hEL:-.04,hDF:.27,hDU:.21,hDL:.07,raiva:.8}),esquiva:bt({hipF:-.18,hipH:.86,lean:-16,headP:-12,chestYaw:-50,hEF:.3,hEU:.18,hDF:.22,hDU:.15,pEF:.12,pDF:-.42,pDP:30,raiva:.7}),rasteiraP:bt({hipH:.55,lean:30,chestYaw:-10,hipYaw:-10,hEF:.45,hEU:-.55,hDF:.25,hDU:-.55,pEF:.25,pDF:-.25,pDP:20}),rasteira:bt({hipF:-.05,hipH:.42,lean:36,hipYaw:10,chestYaw:0,headP:10,hEF:.5,hEU:-.62,hEL:-.1,hDF:.05,hDU:-.65,hDL:.12,pEF:-.1,pEH:0,pEY:-40,pDF:1,pDH:.02,pDL:.04,pDY:10,pDP:-6,pDT:1,raiva:1,boca:.5}),agarraoP:bt({hipF:.04,lean:12,chestYaw:-10,hipYaw:-20,hEF:.55,hEU:.05,hEL:-.1,hDF:.5,hDU:.05,hDL:.1,mao:.3}),agarrao:bt({hipF:.24,hipH:.84,lean:20,chestYaw:20,hipYaw:10,headP:10,hEF:.92,hEU:.14,hEL:-.04,hDF:.9,hDU:.12,hDL:.12,pEF:.45,pDF:-.32,pDP:40,mao:.9,raiva:1,boca:.6}),forteP:bt({hipF:-.1,hipH:.82,lean:6,chestYaw:-95,hipYaw:-70,headY:-12,hEF:.38,hEU:.12,hDF:-.05,hDU:.02,hDL:-.12,pEF:.35,pDF:-.4,pDP:30,raiva:1,boca:.2}),forte:bt({hipF:.3,hipH:.86,lean:24,hipYaw:30,chestYaw:62,headY:6,hDF:1.02,hDU:.1,hDL:.18,hEF:.25,hEU:.05,hEL:-.15,pEF:.5,pDF:-.26,pDY:20,pDP:60,raiva:1,boca:.8,golpeBraco:1}),vitoria:bt({hipH:.975,lean:-3,hipYaw:10,chestYaw:10,headP:-8,headY:14,hEF:.1,hEU:.94,hEL:.3,hDF:.1,hDU:.92,hDL:-.3,pEF:.05,pEL:.19,pEY:12,pDF:-.05,pDL:-.19,pDY:-12,pDP:0,raiva:.4,boca:.9}),parado:bt({hipH:.985,lean:0,hipYaw:0,chestYaw:0,headP:0,headY:0,hEF:.12,hEU:-.86,hEL:.36,hDF:.12,hDU:-.86,hDL:-.36,pEF:.02,pEL:.15,pEY:10,pDF:-.02,pDL:-.15,pDY:-10,pDP:0,mao:.35,raiva:0,boca:0})},Gi=(n,e,t)=>{let i={};for(let r in n)i[r]=n[r]+(e[r]-n[r])*t;return i},Fg=(n,e,t)=>Math.min(t,Math.max(e,n));var Ht=(n,e,t,i)=>typeof n!="boolean"&&n!==null&&n!==""&&Number.isFinite(+n)?Fg(+n,t,i):e,ki=(n,e)=>/^#[0-9a-f]{6}$/i.test(n)?n:e,Jn=(n,e,t)=>e.includes(n)?n:t,Il=(n,e)=>typeof n=="string"?n.slice(0,40):e,Wd={m1:"Clara (homem)",m2:"Rosada (homem)",m3:"Clara madura (homem)",m4:"Negra (homem)",m5:"Negra madura (homem)",f1:"Clara (mulher)",f2:"Dourada (mulher)",f3:"Clara madura (mulher)",f4:"Negra (mulher)",f5:"Negra madura (mulher)"},vu={brown:"Castanho",brownlight:"Mel",blue:"Azul",deepblue:"Azul escuro",green:"Verde",grey:"Cinza"},ja={speed:[.5,20],jumpForce:[1,30],maxHp:[10,999],musculo:[0,2.2],definicao:[0,4],gordura:[0,2.2],altura:[-1,4],proporcao:[0,2],busto:[-1,1],tom:[-1,1],tintaForca:[0,1],suor:[0,1]},pu={cabeca:[.3,4],cabecaCompr:[.4,4],bracoE:[.3,4],bracoD:[.3,4],maos:[.3,5],pes:[.4,4]},Lg={l:" esquerdo",r:" direito"},Ll={head:"Cabe\xE7a",spine_03:"Peito e costas",spine_01:"Barriga",pelvis:"Quadril"};for(let n of["l","r"])for(let[e,t]of[["upperarm","Bra\xE7o"],["lowerarm","Antebra\xE7o"],["hand","M\xE3o"],["thigh","Coxa"],["calf","Canela"],["foot","P\xE9"]])Ll[`${e}_${n}`]=t+(/[aã]$|ão$/.test(t)&&t!=="P\xE9"&&!/ço$/.test(t)?Lg[n].replace(/o$/,"a"):Lg[n]);var Ug=n=>Ll[n]?n:/^neck|head/.test(n)?"head":n==="spine_02"||/^clavicle/.test(n)?"spine_03":/^ball/.test(n)?"foot_"+n.slice(-1):/_[lr]$/.test(n)?"hand_"+n.slice(-1):"pelvis";function TS(n){if(!n||typeof n!="object"||!Object.hasOwn(Qa,n.tipo))return null;let e=(i,r,s)=>[0,1,2].map(a=>Ht(Array.isArray(i)?i[a]:null,r[a],-s,s)),t=Lr(n.tipo,n.lado==="d"?"d":"e");return{...t,id:Il(n.id,"")||t.id,osso:Object.hasOwn(Ll,n.osso)?n.osso:t.osso,pos:e(n.pos,t.pos,12),giro:e(n.giro,t.giro,180),tam:Ht(n.tam,1,.1,5),compr:Ht(n.compr,1,.2,5),golpe:Jn(n.golpe,["none","punch","extra","special"],t.golpe),cor:ki(n.cor,t.cor),pintar:n.pintar===!0,aberta:n.aberta===!0}}function CS(n){if(!n||typeof n!="object"||!Object.hasOwn(zi,n.tipo))return null;let e={id:Il(n.id,ri("r"))||ri("r"),tipo:n.tipo,cor:ki(n.cor,du.cor),cor2:ki(n.cor2,du.cor2),estampa:Jn(n.estampa,Gd.PATTERNS,"liso"),tecido:Jn(n.tecido,Gd.FABRICS,"algodao"),tingir:n.tingir===!0,semBarra:n.semBarra===!0,oculta:n.oculta===!0};for(let t of["manga","comprimento","gola","folga","cintura"])e[t]=Ht(n[t],du[t],0,1);return e}function sr(n){if(!n||typeof n!="object")return null;if(n.versao!==3)return RS(n);let e=structuredClone(Pl),t=r=>n[r]&&typeof n[r]=="object"?n[r]:{};e.id=Il(n.id,"")||ri("c"),e.nome=Il(n.nome,Pl.nome);for(let r in ja)e[r]=Ht(n[r],Pl[r],...ja[r]);e.sexo=Jn(n.sexo,["m","f"],"m"),e.traco=Jn(n.traco,["europeu","africano","asiatico"],"europeu"),e.pele=Jn(n.pele,Object.keys(Wd),"m1"),e.tinta=ki(n.tinta,"#ffffff"),e.olhos=Jn(n.olhos,Object.keys(vu),"brown"),e.sobrancelha=Jn(n.sobrancelha,["nenhuma","001","006","010"],"006"),e.cabelo={tipo:Jn(t("cabelo").tipo,Object.keys(fu),"short02"),cor:ki(t("cabelo").cor,"#2a1a12"),volume:Ht(t("cabelo").volume,0,0,1)},e.barba={tipo:Jn(t("barba").tipo,["nenhuma","rala","curta","media","longa"],"nenhuma")};for(let r in pu)e.esc[r]=Ht(t("esc")[r],1,...pu[r]);for(let r in e.falta){let s=t("falta")[r];e.falta[r]=s===!0?1:Ht(s,0,0,2)|0}e.extras.garras=t("extras").garras===!0,e.membros=Array.isArray(n.membros)?n.membros.slice(0,16).map(TS).filter(Boolean):Dg(t("extras"));{let r=new Set;e.membros.forEach(s=>{r.has(s.id)&&(s.id=ri("m")),r.add(s.id)})}e.extras.cor=ki(t("extras").cor,Pl.extras.cor),e.extras.tamanho=Ht(t("extras").tamanho,1,.3,5),e.d={};for(let r of Vd){let s=Ht(t("d")[r],0,-5,5);s&&(e.d[r]=s)}e.roupas=(Array.isArray(n.roupas)?n.roupas:[]).slice(0,14).map(CS).filter(Boolean);let i=new Set;e.roupas.forEach(r=>{i.has(r.id)&&(r.id=ri("r")),i.add(r.id)}),e.escultura={};for(let r in t("escultura")){let s=n.escultura[r];/^\d{1,5}$/.test(r)&&+r<13380&&Array.isArray(s)&&s.length===3&&(e.escultura[r]=s.map(a=>Math.round(Ht(a,0,-1e6,1e6))))}return e}function RS(n){if(!Array.isArray(n.limbs)&&!n.body)return null;let e=n.body||{},t=e.kind==="mulher",i=Array.isArray(n.limbs)?n.limbs:[],r=(y,m=1.4)=>Fg(((+y||1)-1)*m,-1,1),s=y=>i.filter(m=>m?.type===y).length,a=!e.kind||e.kind==="livre",o=/^#(..)(..)(..)$/.exec(ki(n.skinColor,"#d9a679")),l=[1,2,3].reduce((y,m)=>y+parseInt(o[m],16),0)/765,c=l<.5,h=ki(n.clothColor,"#1d4ed8"),u=ki(n.accentColor,"#dc2626"),f=ki(e.pantsColor,a?"#1f2937":h),d=[];d.push(Se(e.bottom==="calca"?t?"Legging":"Cal\xE7a":"Short de luta",{cor:f,cor2:u}));let p=a?"regata":e.top;return p==="top"||t&&p==="sem"?d.push(Se("Top esportivo",{cor:h,cor2:u})):p==="regata"?d.push(Se("Regata",{cor:h,cor2:u})):p==="camiseta"&&d.push(Se("Camisa justa",{cor:h,cor2:u})),e.hands==="luvas"?d.push(Se("Luvas de boxe",{cor:u})):e.hands==="faixas"&&d.push(Se("Faixas nas m\xE3os")),e.feet==="bota"&&d.push(Se("Botas de luta",{cor:u})),_i({nome:Il(n.name,"Lutador"),speed:Ht(n.speed,4.8,.5,20),jumpForce:Ht(n.jumpForce,14,1,30),maxHp:Ht(n.maxHp,100,10,999),sexo:t?"f":"m",traco:c?"africano":"europeu",pele:(t?"f":"m")+(c?4:1),musculo:t?.7:.9,definicao:.8,busto:t?.25:0,altura:r(e.height,3),d:{ombroLargura:r(e.shoulders),peitoral:r(e.chest),cintura:r(e.waist),quadril:r(e.hips),bracoMusculo:r(e.arms),coxaMusculo:r(e.legs)},esc:{cabeca:Ht(e.headSize,1,.6,1.8),cabecaCompr:Ht(e.headLong,1,.8,2),bracoE:Ht(e.leadArm,1,.5,1.9)},falta:{pernaE:e.oneLeg===!0||a&&s("leg")===1,bracoE:a&&s("arm")===1,bracoD:!1},extras:{bracos:s("arm")>=(a?3:1),cauda:s("tail")>0,asas:s("wing")>0,garras:s("claw")>0,cor:u},cabelo:{tipo:{curto:"short02",raspado:"raspado",careca:"careca",moicano:"short01",longo:"long01",rabo:"ponytail01",coque:"bob02",black:"afro01"}[e.hair]||(t?"long01":"short04"),cor:ki(e.hairColor,"#2a1a12")},barba:{tipo:e.beard?"media":"nenhuma"},sobrancelha:t?"001":"006",roupas:d})}function Bg(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,l=new Lt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in s){let u=Og(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let y=0;y<a[h].length;++y)d.push(a[h][y][f]);let p=Og(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Og(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let a=new e(s),o=new lt(a,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){let y=h.getComponent(f,p);o.setComponent(f+u,p,y)}}else a.set(h.array,l);l+=h.count*t}return r!==void 0&&(o.gpuType=r),o}var xu=class extends ys{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Ft;e.deleteAttribute("uv");let t=new wt({side:rn}),i=new wt,r=new Es(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new He(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new qr(e,i,6),o=new qt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new He(e,eo(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new He(e,eo(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new He(e,eo(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new He(e,eo(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new He(e,eo(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new He(e,eo(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function eo(n){return new il({color:0,emissive:16777215,emissiveIntensity:n})}var on=210,mn=6,Yd=6,xt=Math.ceil(on*2/Yd),$e=(()=>{let n=99;return()=>(n=n*16807%2147483647)/2147483647})();function Bs(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let r=new bs(i);return r.colorSpace=Jt,r.anisotropy=4,r.wrapS=r.wrapT=_r,r}var Dl=(n,e,t,i,r)=>{for(let s=0;s<i;s++){let a=$e()*e,o=$e()*t,l=10+$e()*e*.12,c=n.createRadialGradient(a,o,0,a,o,l);c.addColorStop(0,`rgba(${r},${.05+$e()*.13})`),c.addColorStop(1,`rgba(${r},0)`),n.fillStyle=c,n.fillRect(a-l,o-l,l*2,l*2)}},Nr=[],Dr=(n,e,t,i,r,s)=>Nr.push({x0:n-i/2,x1:n+i/2,y0:e,y1:e+r,z0:t-s/2,z1:t+s/2});function zg(n,e){let t=new Ga(e);n.environment=t.fromScene(new xu,.04).texture,n.environmentIntensity=.42;let i=10465476;n.fog=new Fo(i,260,900);let r=new hl(16769720,3.1);r.castShadow=!0,r.shadow.mapSize.set(2048,2048),Object.assign(r.shadow.camera,{left:-95,right:95,top:95,bottom:-95,near:10,far:420}),r.shadow.bias=-6e-4,r.shadow.normalBias=.12,n.add(r,r.target,new al(12178165,5919048,1.05));let s=Bs(2048,512,(E,L,U)=>{let D=E.createLinearGradient(0,0,0,U);D.addColorStop(0,"#3f6ea8"),D.addColorStop(.45,"#8fb0d0"),D.addColorStop(.72,"#f0c79a"),D.addColorStop(.8,"#d9b394"),D.addColorStop(1,"#8b95a3"),E.fillStyle=D,E.fillRect(0,0,L,U),E.filter="blur(9px)";for(let V=0;V<46;V++){E.fillStyle=`rgba(255,${225+$e()*30|0},${205+$e()*40|0},${.1+$e()*.2})`;let Z=$e()*L,ae=90+$e()*210,_e=60+$e()*150,$=6+$e()*16;for(let ne of[-L,0,L])E.beginPath(),E.ellipse(Z+ne,ae,_e,$,0,0,7),E.fill()}E.filter="none";for(let V=0;V<2;V++)for(let Z=0;Z<L;){let ae=24+$e()*62,_e=(V?26:50)+$e()*(V?46:74),$=402;if(E.fillStyle=V?"#5d6b7d":"#8593a5",E.fillRect(Z,$-_e,ae,_e+110),V)for(let ne=$-_e+6;ne<$;ne+=9)for(let me=Z+4;me<Z+ae-5;me+=8)$e()<.3&&(E.fillStyle="rgba(255,214,140,.75)",E.fillRect(me,ne,3,4));Z+=ae+($e()<.3?14:0)}}),a=new He(new On(820,820,620,48,1,!0),new di({map:s,side:rn,fog:!1}));a.position.y=178;let o=new He(new qo(822,32).rotateX(Math.PI/2),new di({color:4157096,fog:!1}));o.position.y=487,n.add(a,o);let l=Bs(1024,1024,(E,L,U)=>{E.fillStyle="#85878a",E.fillRect(0,0,L,U);for(let D=0;D<9e3;D++)E.fillStyle=`rgba(${$e()>.5?"30,32,36":"235,232,225"},${$e()*.09})`,E.fillRect($e()*L,$e()*U,$e()*4+1,$e()*4+1);Dl(E,L,U,34,"45,40,36"),Dl(E,L,U,16,"210,205,190"),E.strokeStyle="rgba(40,42,46,.65)",E.lineWidth=4;for(let D=0;D<=4;D++)E.beginPath(),E.moveTo(D*256,0),E.lineTo(D*256,U),E.moveTo(0,D*256),E.lineTo(L,D*256),E.stroke();E.lineWidth=1.5,E.strokeStyle="rgba(35,35,38,.5)";for(let D=0;D<14;D++){let V=$e()*L,Z=$e()*U;E.beginPath(),E.moveTo(V,Z);for(let ae=0;ae<9;ae++)E.lineTo(V+=($e()-.5)*46,Z+=($e()-.5)*46);E.stroke()}});l.repeat.set(6,6);let c=new He(new ji(1700,1700).rotateX(-Math.PI/2),new wt({map:l,roughness:.94}));l.repeat.set(1700/105,1700/105),c.receiveShadow=!0,n.add(c);let h=new Map,u=(E,L,U,D,V,Z=0)=>{L=L.index?L.toNonIndexed():L,L.rotateY(Z).translate(U,D,V),(h.get(E)||h.set(E,[]).get(E)).push(L)},f=(E,L,U,D)=>{let V=new Ft(E,L,U),Z=V.attributes.uv,ae=V.attributes.normal;if(D)for(let _e=0;_e<Z.count;_e++){let $=Math.abs(ae.getX(_e))>.5,ne=Math.abs(ae.getY(_e))>.5;Z.setXY(_e,Z.getX(_e)*($?U:E)/D,Z.getY(_e)*(ne?U:L)/D)}return V},d=E=>new wt({roughness:.8,...E}),p=E=>d({roughness:.62,metalness:.25,map:Bs(512,256,(L,U,D)=>{L.fillStyle=E,L.fillRect(0,0,U,D);for(let V=0;V<U;V+=32){let Z=L.createLinearGradient(V,0,V+32,0);Z.addColorStop(0,"rgba(0,0,0,.42)"),Z.addColorStop(.25,"rgba(255,255,255,.16)"),Z.addColorStop(.6,"rgba(255,255,255,.04)"),Z.addColorStop(1,"rgba(0,0,0,.3)"),L.fillStyle=Z,L.fillRect(V,12,32,D-24)}L.fillStyle="rgba(0,0,0,.35)",L.fillRect(0,0,U,9),L.fillRect(0,D-9,U,9),Dl(L,U,D,12,"82,44,22");for(let V=0;V<40;V++)L.fillStyle=`rgba(96,52,26,${$e()*.4})`,L.fillRect($e()*U,$e()*D,2,8+$e()*44)})}),y=[p("#a83a2a"),p("#24618f"),p("#c08a24"),p("#3c7a55")],m=d({map:Bs(256,256,(E,L,U)=>{E.fillStyle="#a5794a",E.fillRect(0,0,L,U);for(let D=0;D<6;D++)E.fillStyle=`rgba(${$e()>.5?"70,40,18":"220,170,110"},.16)`,E.fillRect(0,D*43,L,41),E.fillStyle="rgba(40,22,10,.7)",E.fillRect(0,D*43+40,L,3);for(let D=0;D<260;D++)E.fillStyle=`rgba(60,34,16,${$e()*.22})`,E.fillRect($e()*L,$e()*U,20+$e()*70,1);E.strokeStyle="#7c5630",E.lineWidth=26,E.strokeRect(13,13,L-26,U-26),E.beginPath(),E.moveTo(20,U-20),E.lineTo(L-20,20),E.stroke(),E.strokeStyle="rgba(30,16,8,.55)",E.lineWidth=2,E.strokeRect(26,26,L-52,U-52)})}),g=d({roughness:.95,map:Bs(256,256,(E,L,U)=>{E.fillStyle="#a3a5a6",E.fillRect(0,0,L,U),Dl(E,L,U,24,"60,58,55");for(let D=0;D<1500;D++)E.fillStyle=`rgba(${$e()>.5?"20,20,20":"255,255,255"},${$e()*.12})`,E.fillRect($e()*L,$e()*U,2,2)})}),b=d({map:Bs(256,64,(E,L,U)=>{E.fillStyle="#e0a91c",E.fillRect(0,0,L,U),E.fillStyle="#1b1c1f";for(let D=-64;D<L;D+=64)E.beginPath(),E.moveTo(D,U),E.lineTo(D+32,U),E.lineTo(D+96,0),E.lineTo(D+64,0),E.fill()})}),x=d({color:5857644,metalness:.8,roughness:.4}),_=d({color:1909030,roughness:.75}),T=(E,L,U,D,V=0)=>{let[Z,ae]=D?[54,22]:[22,54];u(y[U],f(Z,23,ae,0),E,V+11.5,L);for(let[_e,$]of[[-1,-1],[1,-1],[-1,1],[1,1]])u(_,new Ft(1.6,23.4,1.6),E+_e*(Z/2-.6),V+11.7,L+$*(ae/2-.6));Dr(E,V,L,Z,23.4,ae)},w=(E,L,U,D=0,V=0)=>{u(m,f(U,U,U,0),E,D+U/2,L,V),Dr(E,D,L,U,U,U)},v=(E,L,U,D)=>{u(g,f(U,8.5,D,30),E,4.25,L),u(b,f(U+.12,1.5,D+.12,12),E,7.4,L),Dr(E,0,L,U,8.5,D)},M=(E,L,U)=>{u(U,new On(2.7,2.7,8.4,18),E,4.2,L);for(let D of[.4,2.9,5.6,8.2])u(_,new On(2.82,2.82,.3,18),E,D,L);Dr(E,0,L,5,8.4,5)};for(let[E,L,U,D]of[[0,-on-3,on*2+12,6],[0,on+3,on*2+12,6],[-on-3,0,6,on*2],[on+3,0,6,on*2]])u(g,f(U,30,D,44),E,15,L),u(b,f(U+.2,2.2,D+.2,18),E,13,L),u(x,new Ft(U,1.2,D+1.4),E,30.4,L),Dr(E,0,L,U,80,D);let R=Bs(1024,1024,(E,L,U)=>{E.fillStyle="#66707e",E.fillRect(0,0,L,U);for(let D=0;D<3600;D++)E.fillStyle=`rgba(${$e()>.5?"20,24,32":"235,238,245"},${$e()*.05})`,E.fillRect($e()*L,$e()*U,$e()*60+4,$e()*3+1);Dl(E,L,U,20,"40,34,34"),E.strokeStyle="rgba(20,40,90,.55)",E.lineWidth=16,E.beginPath(),E.arc(L/2,U/2,300,0,7),E.stroke(),E.lineWidth=5,E.beginPath(),E.arc(L/2,U/2,264,0,7),E.stroke()}),C=27,I=d({color:1383211});u(d({map:R,roughness:.93}),new ji(C*2,C*2).rotateX(-Math.PI/2),0,mn+.02,0),u(I,new Ft(C*2,mn,C*2),0,mn/2,0),Dr(0,0,0,C*2,mn,C*2);let B=new wt({color:11540504,roughness:.5}),G=new wt({color:1916846,roughness:.5}),N=new wt({color:15263722,roughness:.55});for(let[E,L]of[[-1,-1],[1,-1],[1,1],[-1,1]])u(x,new On(.7,.7,15,14),E*(C-1.5),mn+7.5,L*(C-1.5)),u(E*L>0?B:G,new Ft(2.2,10,2.2),E*(C-3),mn+8,L*(C-3),Math.PI/4),Dr(E*(C-1.8),mn,L*(C-1.8),3.4,15,3.4);for(let E of[-1,1]){[[4.4,B],[7.4,N],[10.4,N],[13.2,G]].forEach(([L,U])=>u(U,new On(.24,.24,C*2-3,8).rotateX(Math.PI/2),E*(C-1.5),mn+L,0)),Dr(E*(C-1.5),mn,0,.8,13.6,C*2);for(let L=0;L<4;L++){let U=mn-(L+1)*1.2,D=E*(C+1.5+L*3);u(x,new Ft(20,U,3),0,U/2,D),Dr(0,0,D,20,U,3)}}for(let E of[1,-1]){T(E*95,E*52,E>0?0:1,!1),T(E*95,E*110,2,!1),T(E*95,E*80,E>0?1:0,!1,23.4),T(E*40,E*150,E>0?3:2,!0),T(-E*70,E*92,E>0?1:0,!0),T(-E*150,E*40,3,!1),T(-E*172,E*150,E>0?2:3,!0),v(E*62,0,4,26),v(0,E*62,30,4),v(E*130,-E*20,26,4),v(-E*24,E*118,4,26),v(E*160,E*80,4,30),v(-E*120,E*150,30,4),v(E*40,E*185,4,22),w(E*52,E*52,10),w(E*62.5,E*50,7.5),w(E*53,E*51,7,10),w(-E*48,E*50,8),w(E*150,-E*60,10),w(E*150,-E*71,8),w(-E*100,E*118,9),w(-E*150,E*108,10),w(-E*160,E*104,7.5),w(E*78,E*172,10),w(E*88,E*175,8),w(E*180,E*30,9),w(E*122,E*135,8.5),M(E*34,E*100,B),M(E*40,E*103,G),M(-E*110,E*62,B),M(E*118,E*10,G),M(-E*196,E*80,B),M(E*185,E*160,G),M(E*179,E*163,B);for(let L of[-140,140])u(x,new On(.9,1.3,74,10),L,37,E*(on+9)),u(_,new Ft(18,7,2),L,74,E*(on+8))}for(let[E,L]of h){let U=new He(Bg(L),E);U.castShadow=U.receiveShadow=!0,U.matrixAutoUpdate=!1,n.add(U)}IS();let X=new F(.52,.78,.36).normalize();return{sol:r,segue(E){r.target.position.set(Math.round(E.x/4)*4,0,Math.round(E.z/4)*4),r.position.copy(r.target.position).addScaledVector(X,200)}}}var Fl=2.3,kg=1.7,Nl=(n,e,t,i)=>e+i>n.x0&&e-i<n.x1&&t+i>n.z0&&t-i<n.z1;function Ul(n,e,t,i=Fl*.7){let r=0;for(let s of Nr)s.y1>r&&s.y1<=t+kg&&Nl(s,n,e,i)&&(r=s.y1);return r}var qd=(n,e,t,i)=>Nr.some(r=>r.y1>t+kg&&r.y0<t+i&&Nl(r,n,e,Fl));function to(n,e,t,i){let r=!1,s=Math.max(1,Math.ceil(Math.max(Math.abs(e),Math.abs(t))/1.5));for(let o=0;o<s;o++)qd(n.x+e/s,n.z,n.y,i)?r=!0:n.x+=e/s,qd(n.x,n.z+t/s,n.y,i)?r=!0:n.z+=t/s;let a=on-Fl;return n.x=Math.max(-a,Math.min(a,n.x)),n.z=Math.max(-a,Math.min(a,n.z)),r}function Gg(n,e,t,i){let r=1/0;for(let s of Nr)s.y0>=t+i-1&&s.y0<r&&Nl(s,n,e,Fl*.7)&&(r=s.y0);return r}var PS=new F;function ks(n,e,t=900){let i=t,r=0,s=0;if(e.y<-1e-6){let a=-n.y/e.y;a>=0&&a<i&&(i=a,r=1,s=1)}for(let a of Nr){let o=0,l=i,c=-1,h=0;for(let u=0;u<3;u++){let f=u===0?n.x:u===1?n.y:n.z,d=u===0?e.x:u===1?e.y:e.z,p=u===0?a.x0:u===1?a.y0:a.z0,y=u===0?a.x1:u===1?a.y1:a.z1;if(Math.abs(d)<1e-7){if(f<p||f>y){o=1,l=0;break}continue}let m=(p-f)/d,g=(y-f)/d,b=-1;if(m>g&&([m,g]=[g,m],b=1),m>o&&(o=m,c=u,h=b),g<l&&(l=g),o>l)break}o<=l&&c>=0&&o<i&&(i=o,r=c,s=h)}return{t:i,bateu:i<t,n:PS.set(r===0?s:0,r===1?s:0,r===2?s:0)}}var Xd=new F,Gs=(n,e)=>{Xd.subVectors(e,n);let t=Xd.length();return ks(n,Xd.divideScalar(t||1),t).t>=t-.01},zs=new Float32Array(xt*xt),_u=n=>Math.max(0,Math.min(xt-1,Math.floor((n+on)/Yd))),rs=n=>(n+.5)*Yd-on;function IS(){for(let n=0;n<xt;n++)for(let e=0;e<xt;e++){let t=rs(e),i=rs(n),r=Math.max(0,...Nr.filter(s=>s.y1<=mn+.1&&Nl(s,t,i,.1)).map(s=>s.y1));zs[n*xt+e]=Nr.some(s=>s.y1>r+3.4&&s.y0<r+14&&Nl(s,t,i,Fl+.5))?NaN:r}}function Vg(n,e,t=new Uint16Array(xt*xt)){t.fill(65535);let i=new Int32Array(xt*xt),r=0,s=0,a=_u(e)*xt+_u(n);for(Number.isNaN(zs[a])&&(a=LS(n,e)),t[a]=0,i[s++]=a;r<s;){let o=i[r++],l=o%xt,c=o/xt|0;for(let[h,u]of[[1,0],[-1,0],[0,1],[0,-1]]){let f=l+h,d=c+u;if(f<0||d<0||f>=xt||d>=xt)continue;let p=d*xt+f;t[p]!==65535||Number.isNaN(zs[p])||zs[o]-zs[p]>3.5||(t[p]=t[o]+1,i[s++]=p)}}return t}function LS(n,e){let t=1e9,i=0;for(let r=0;r<xt*xt;r++)if(!Number.isNaN(zs[r])){let s=(rs(r%xt)-n)**2+(rs(r/xt|0)-e)**2;s<t&&(t=s,i=r)}return i}function $d(n,e,t,i){let r=_u(e),s=_u(t),a=n[s*xt+r],o=r,l=s;for(let h=-1;h<=1;h++)for(let u=-1;u<=1;u++){let f=r+u,d=s+h;if(f<0||d<0||f>=xt||d>=xt||u&&h&&(n[s*xt+f]===65535||n[d*xt+r]===65535))continue;let p=n[d*xt+f]+(u&&h?.4:0);p<a&&(a=p,o=f,l=d)}i.x=rs(o)-e,i.z=rs(l)-t;let c=Math.hypot(i.x,i.z);return c>.01&&(i.x/=c,i.z/=c),i}function Zd(n=[],e=110){let t=null,i=-1;for(let r=0;r<40;r++){let s=Math.random()*xt*xt|0;if(zs[s]!==0)continue;let a=rs(s%xt),o=rs(s/xt|0),l=Math.min(999,...n.map(c=>Math.hypot(c.x-a,c.z-o)));if(!qd(a,o,0,15)){if(l>e)return{x:a,z:o};l>i&&(i=l,t={x:a,z:o})}}return t||{x:0,z:90}}var zn={fuzil:{nome:"Fuzil",dano:15,cad:7,pente:30,recarga:100,abre:.013,coice:.0075,zoom:1.6,longe:420,bala:1,sp:2.4,som:[1100,.34,190],apoio:5.2,cano:9.6,ideal:90},sub:{nome:"Submetralhadora",dano:10,cad:4.5,pente:34,recarga:84,abre:.026,coice:.0045,zoom:1.35,longe:260,bala:1,sp:1.7,som:[1700,.24,240],apoio:3.6,cano:6,ideal:55},escopeta:{nome:"Escopeta",dano:9,cad:46,pente:7,recarga:120,abre:.062,coice:.035,zoom:1.25,longe:130,bala:9,sp:1.8,som:[620,.6,110],apoio:5,cano:10,ideal:30},precisao:{nome:"Precis\xE3o",dano:82,cad:74,pente:5,recarga:140,abre:.03,abreMira:6e-4,coice:.03,zoom:4.6,longe:900,bala:1,sp:16,som:[800,.62,90],apoio:5.4,cano:13,ideal:140},pistola:{nome:"Pistola",dano:20,cad:13,pente:14,recarga:64,abre:.014,coice:.012,zoom:1.4,longe:260,bala:1,sp:3,som:[1500,.3,210],apoio:.2,cano:3.6,ideal:60}},yu=["fuzil","sub","escopeta","precisao"],zt=new wt({color:1777186,roughness:.42,metalness:.65}),Ol=new wt({color:4870232,roughness:.35,metalness:.85}),ar=new wt({color:2895926,roughness:.8}),Jd=new wt({color:7160868,roughness:.6}),Kd=new wt({color:4608058,roughness:.75}),jd=new wt({color:797258,roughness:.05,metalness:.9});function Hg(n){let e=new fn,t=(r,s,a,o,l,c,h,u=0)=>{let f=new He(new Ft(s,a,o),r);return f.position.set(l,c,h),f.rotation.x=u,e.add(f),f},i=(r,s,a,o,l,c=s)=>{let h=new He(new On(c,s,a,14).rotateX(Math.PI/2),r);return h.position.set(0,o,l),e.add(h),h};if(n==="pistola")t(Ol,.42,.55,3,0,.75,1.25),t(zt,.38,.3,2.7,0,.38,1.1),t(ar,.42,1.5,.75,0,-.35,.05,.22),i(zt,.13,.5,.78,2.9),t(zt,.1,.18,.14,0,1.1,2.55),t(zt,.28,.18,.14,0,1.1,-.1);else if(n==="sub")t(zt,.62,1.05,4.2,0,.85,1.2),t(ar,.5,1.45,.75,0,-.35,.05,.25),t(zt,.42,2.7,.7,0,-.75,2.05,-.12),i(Ol,.16,2.3,.95,4.4),i(zt,.27,1,.95,5.5),t(ar,.4,.3,2.6,0,1,-2.1),t(ar,.45,1.5,.4,0,.5,-3.3),t(zt,.36,.5,.9,0,1.6,1.3),t(jd,.26,.34,.06,0,1.62,.83);else if(n==="escopeta"){t(zt,.62,1.1,3.6,0,.8,.9),i(Ol,.24,7.4,1.1,6.2),i(zt,.22,6.2,.55,5.6);let r=i(Jd,.42,2.7,.55,5.2);r.scale.x=.9,t(Jd,.55,1.4,.85,0,-.25,-.35,.6),t(Jd,.55,1.15,3.4,0,.1,-2.6,-.14),t(ar,.56,1.4,.3,0,-.1,-4.3,-.1)}else n==="precisao"?(t(Kd,.62,.95,6.4,0,.6,1.9),t(Kd,.55,1.4,.8,0,-.25,-.2,.4),t(Kd,.56,1.3,3.6,0,.25,-2.9,-.06),t(ar,.58,1.6,.3,0,.15,-4.8),i(Ol,.19,8.4,1,8.6,.16),i(zt,.3,1.1,1,12.6),i(zt,.32,3.4,1.95,1.7),i(zt,.5,.9,1.95,3.7,.36),i(zt,.42,.7,1.95,-.2),i(jd,.44,.05,1.95,4.17),t(zt,.3,.5,.35,0,1.45,.9),t(zt,.3,.5,.35,0,1.45,2.6),t(zt,.42,1.2,1.1,0,-.2,2.1)):(t(zt,.6,1.1,4,0,.8,1.2),t(ar,.48,1.45,.75,0,-.35,0,.3),t(zt,.42,2.2,1,0,-.55,2.2,-.22),t(ar,.66,.85,3.4,0,.95,4.9),i(Ol,.17,3,1,7.9),i(zt,.26,.9,1,9.3),t(ar,.5,.45,2.2,0,.95,-1.8),t(ar,.55,1.7,1.1,0,.45,-3.3,-.05),t(zt,.3,.16,5.6,0,1.43,2.6),t(zt,.42,.62,1.2,0,1.8,1.3),t(jd,.3,.4,.05,0,1.82,.68),t(zt,.12,.6,.14,0,1.75,6.3));return e.traverse(r=>{r.isMesh&&(r.castShadow=!0)}),e}var Xg="arena_de_tiro_v1",qg="custom_fighter_studio_v3",ee={versao:3,exagero:!1,elenco:[],p1:null,p2:null,lado:"p1",nivel:"normal",som:!0,sangue:!0,assist:!0,auto:!1,sens:1,arma:"fuzil",modo:"sobrevivencia",recorde:0},Ae=n=>document.getElementById(n),Bl=()=>ee[ee.lado],Mu=0,Wg=0;function kn(n){let e=Ae("aviso");e.textContent=n,e.classList.add("ver"),clearTimeout(Wg),Wg=setTimeout(()=>e.classList.remove("ver"),2600)}function Yg(){clearTimeout(Mu),Mu=0;try{localStorage.setItem(Xg,JSON.stringify(ee))}catch{kn("Sem espa\xE7o para salvar neste navegador. Exporte seus lutadores.")}}var Kt=()=>{Mu||=setTimeout(Yg,500)};addEventListener("pagehide",()=>Mu&&Yg());function Qd(){ee.elenco=Ng(),ee.p1=structuredClone(ee.elenco[0]),ee.p2=structuredClone(ee.elenco[1]),ee.lado="p1"}function ep(){let n=0;try{let e=JSON.parse(localStorage.getItem(qg));for(let t of e?.elenco||[]){if(!t||String(t.id).startsWith("p_")||ee.elenco.some(r=>r.id===t.id))continue;let i=sr(t);i&&(ee.elenco.push(i),n++)}}catch{}return n&&Kt(),n}function $g(){Qd();try{let n=JSON.parse(localStorage.getItem(Xg));if(n){queueMicrotask(ep),ee.elenco=(n.elenco||[]).map(sr).filter(Boolean),ee.p1=sr(n.p1)||ee.p1,ee.p2=sr(n.p2)||ee.p2,ee.nivel=Jn(n.nivel,["parado","facil","normal","dificil","brutal"],"normal"),ee.modo=Jn(n.modo,["sobrevivencia","duelo","todos"],"sobrevivencia"),ee.arma=Jn(n.arma,yu,"fuzil"),ee.sens=Ht(n.sens,1,.3,3),ee.recorde=Ht(n.recorde,0,0,9999)|0,ee.exagero=n.exagero===!0,ee.auto=n.auto===!0;for(let t of["som","sangue","assist"])ee[t]=n[t]!==!1;return}let e=JSON.parse(localStorage.getItem(qg));for(let t of e?.elenco||[]){if(String(t?.id).startsWith("p_"))continue;let i=sr(t);i&&ee.elenco.push(i)}}catch{}}var ln=null,bu=null;function Fr(){if(ee.som)try{ln||(ln=new(window.AudioContext||window.webkitAudioContext),bu=ln.createDynamicsCompressor(),bu.connect(ln.destination)),ln.state==="suspended"&&ln.resume()}catch{ln=null}}var Zg=()=>ee.som&&ln?.state==="running",DS={};function or(n,e,t,i="lowpass",r=0){if(!Zg()||t<.004)return;let s=DS[n]||=(()=>{let h=ln.sampleRate*n|0,u=ln.createBuffer(1,h,ln.sampleRate),f=u.getChannelData(0);for(let d=0;d<h;d++)f[d]=(Math.random()*2-1)*(1-d/h)**2;return u})(),a=ln.createBufferSource(),o=ln.createBiquadFilter(),l=ln.createGain();a.buffer=s,o.type=i,o.frequency.value=e,l.gain.value=t;let c=a.connect(o).connect(l);if(r&&ln.createStereoPanner){let h=ln.createStereoPanner();h.pan.value=r,c=c.connect(h)}c.connect(bu),a.start()}function si(n,e,t,i,r="sine",s=0){if(!Zg()||i<.004)return;let a=ln.currentTime+s,o=ln.createOscillator(),l=ln.createGain();o.type=r,o.frequency.setValueAtTime(n,a),o.frequency.exponentialRampToValueAtTime(e,a+t),l.gain.setValueAtTime(i,a),l.gain.exponentialRampToValueAtTime(.001,a+t),o.connect(l).connect(bu),o.start(a),o.stop(a+t)}var kt={tiro([n,e,t],i=1,r=0){or(e,n*(.4+.6*i),.75*i,"lowpass",r),or(.05,3200,.3*i*i,"highpass",r),si(t,42,.11,.42*i,"triangle")},vazio:()=>si(1400,900,.04,.08,"square"),recarga:()=>{si(700,380,.05,.1,"square"),si(500,900,.05,.08,"square",.22)},pronto:()=>si(900,420,.06,.13,"square"),acerto:n=>{si(n?1900:1150,n?1500:900,.06,n?.2:.12,"triangle")},baque:()=>{or(.12,640,.5),si(140,50,.14,.35)},vento:()=>or(.16,900,.14,"bandpass"),batida:()=>{or(.12,900,.6),si(150,45,.16,.5)},pulo:()=>or(.1,500,.1),passo:n=>or(.05,420,.1*n),parede:n=>or(.05,2400,.12*n,"bandpass"),bum:n=>{or(.9,420,1.1*n),si(95,28,.6,.8*n)},cura:()=>{si(520,780,.14,.14),si(780,1170,.18,.12,"sine",.1)},queda:()=>{si(90,30,.4,.6),or(.3,260,.5)},gongo:()=>[420,633,868].forEach((n,e)=>si(n,n*.99,1.6,.13/(e+1)))};var zl=(n,e)=>{let t=document.createElement("canvas");t.width=t.height=n,e(t.getContext("2d"));let i=new bs(t);return i.colorSpace=Jt,i},tp=new F,np=new nn,Su=new Ve,Jg=new F,ip=new F(0,0,1),Kg=new Ce;function jg(n){let e=zl(128,v=>{let M=v.createRadialGradient(64,64,0,64,64,64);M.addColorStop(0,"rgba(255,255,255,1)"),M.addColorStop(.16,"rgba(255,236,190,.85)"),M.addColorStop(.45,"rgba(255,160,60,.22)"),M.addColorStop(1,"rgba(255,110,30,0)"),v.fillStyle=M,v.fillRect(0,0,128,128)}),t=zl(64,v=>{let M=v.createRadialGradient(32,32,2,32,32,32);M.addColorStop(0,"rgba(255,255,255,.8)"),M.addColorStop(1,"rgba(255,255,255,0)"),v.fillStyle=M,v.fillRect(0,0,64,64)}),i=zl(128,v=>{v.fillStyle="#fff",v.beginPath(),v.arc(64,64,26,0,7),v.fill();for(let M=0;M<16;M++){let R=Math.random()*6.28,C=26+Math.random()*30;v.beginPath(),v.ellipse(64+Math.cos(R)*C,64+Math.sin(R)*C,2+Math.random()*6,2+Math.random()*4,R,0,7),v.fill()}}),r=zl(64,v=>{let M=v.createRadialGradient(32,32,3,32,32,30);M.addColorStop(0,"rgba(0,0,0,1)"),M.addColorStop(.26,"rgba(15,13,12,.95)"),M.addColorStop(.36,"rgba(150,145,135,.6)"),M.addColorStop(1,"rgba(120,115,105,0)"),v.fillStyle=M,v.fillRect(0,0,64,64)}),s=(v,M)=>{let R=new Float32Array(v*3).fill(-999),C=new Float32Array(v*3),I=new Float32Array(v),B=new Lt;B.setAttribute("position",new lt(R,3));let G=new Go(B,M);return G.frustumCulled=!1,n.add(G),{n:v,p:R,v:C,t:I,g:B,i:0}},a=s(240,new $r({map:e,size:.95,transparent:!0,depthWrite:!1,blending:Cs,color:16767392})),o=s(160,new $r({map:t,size:2.2,transparent:!0,depthWrite:!1,color:12169894,opacity:.5})),l=s(220,new $r({map:zl(64,v=>{v.fillStyle="#fff",v.beginPath(),v.arc(32,32,22,0,7),v.fill()}),color:7996680,size:.42,transparent:!0,alphaTest:.3})),c=(v,M,R,C,I,B,G,N)=>{let X=v.i++%v.n;v.p.set([M,R,C],X*3),v.v.set([I,B,G],X*3),v.t[X]=N},h=(v,M,R)=>{let C=new qr(v,M,R);return C.count=0,C.frustumCulled=!1,n.add(C),{m:C,n:R,i:0}},u=new ji(1,1),f=h(u,new wt({map:i,color:6030856,transparent:!0,depthWrite:!1,roughness:.35,polygonOffset:!0,polygonOffsetFactor:-4}),120),d=h(u,new di({map:r,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}),90),p=(v,M,R,C,I,B)=>{let G=v.i++%v.n;np.setFromUnitVectors(ip,I),v.m.setMatrixAt(G,Su.compose(tp.set(M,R,C).addScaledVector(I,.03+G%40*8e-4),np.multiply(new nn().setFromAxisAngle(ip,Math.random()*6.28)),Jg.set(B,B,1))),v.m.count=Math.min(v.n,v.i),v.m.instanceMatrix.needsUpdate=!0},y=48,m=new qr(new Ft(.11,.11,1),new di({color:16777215,transparent:!0,blending:Cs,depthWrite:!1,fog:!1}),y);m.frustumCulled=!1,n.add(m);let g=Array.from({length:y},()=>({v:0,a:new F,d:new F,l:0,x:0})),b=0;for(let v=0;v<y;v++)m.setMatrixAt(v,Su.makeScale(0,0,0)),m.setColorAt(v,Kg.set(16769184));let x=Array.from({length:14},()=>{let v=new zo(new Ea({map:e,blending:Cs,depthWrite:!1,opacity:0,fog:!1}));return v.visible=!1,n.add(v),{s:v,v:0,k:.6,c:1}}),_=0,T=(v,M,R=.55,C=1)=>{let I=x[_++%x.length];I.s.position.copy(v),I.s.scale.setScalar(M),I.s.material.rotation=Math.random()*6,I.v=1,I.k=R,I.c=C,I.s.visible=!0},w=new Es(16756832,0,90,1.6);return n.add(w),{tiro(v){T(v,4.2+Math.random()*2.2,.5),w.position.copy(v),w.intensity=260},risco(v,M,R=16769184){let C=g[b%y];C.a.copy(v),C.d.subVectors(M,v),C.l=C.d.length(),C.d.divideScalar(C.l||1),C.x=0,C.v=C.l>6?1:0,m.setColorAt(b++%y,Kg.set(R)),m.instanceColor.needsUpdate=!0},parede(v,M){for(let R=0;R<5;R++)c(a,v.x,v.y,v.z,M.x*.4+(Math.random()-.5)*.6,M.y*.4+Math.random()*.4,M.z*.4+(Math.random()-.5)*.6,8+Math.random()*10);for(let R=0;R<2;R++)c(o,v.x,v.y,v.z,M.x*.1+(Math.random()-.5)*.08,.05+Math.random()*.06,M.z*.1+(Math.random()-.5)*.08,24);p(d,v.x,v.y,v.z,M,.85+Math.random()*.4)},impacto(v,M=1){for(let R=0;R<6+M*6;R++){let C=Math.random()*6.28,I=.1+Math.random()*.4;c(a,v.x,v.y,v.z,Math.cos(C)*I,.1+Math.random()*.4,Math.sin(C)*I,12+Math.random()*14)}T(v,3+M*2,.6)},sangra(v,M,R){for(let C=0;C<R;C++)c(l,v.x,v.y,v.z,M.x*Math.random()*.55+(Math.random()-.5)*.25,.02+Math.random()*.26,M.z*Math.random()*.55+(Math.random()-.5)*.25,200)},explode(v){T(v,52,.84,1.03),T(v,30,.88,1.05),w.position.copy(v).y+=4,w.intensity=2600;for(let M=0;M<70;M++){let R=Math.random()*6.28,C=.3+Math.random()*1.3;c(a,v.x,v.y+1,v.z,Math.cos(R)*C,.2+Math.random()*1.2,Math.sin(R)*C,24+Math.random()*26)}for(let M=0;M<44;M++)c(o,v.x+(Math.random()-.5)*12,v.y+Math.random()*8,v.z+(Math.random()-.5)*12,(Math.random()-.5)*.4,.08+Math.random()*.25,(Math.random()-.5)*.4,50+Math.random()*40)},limpa(){f.i=d.i=f.m.count=d.m.count=0;for(let v of[a,o,l])v.t.fill(0),v.p.fill(-999),v.g.attributes.position.needsUpdate=!0},passo(v){for(let[M,R]of[[a,.026],[l,.022],[o,-5e-4]]){for(let C=0;C<M.n;C++){if(M.t[C]<=0)continue;let I=C*3;if(M.v[I+1]-=R,M.p[I]+=M.v[I],M.p[I+1]+=M.v[I+1],M.p[I+2]+=M.v[I+2],M===l){let B=v(M.p[I],M.p[I+2],M.p[I+1]+1);M.p[I+1]<B+.05&&(C%2&&p(f,M.p[I],B,M.p[I+2],tp.set(0,1,0).clone(),.7+Math.random()*1.6),M.t[C]=0)}else M.p[I+1]<.05&&(M.p[I+1]=.05);M.t[C]>0&&M.t[C]--,M.t[C]<=0&&(M.p[I+1]=-999)}M.g.attributes.position.needsUpdate=!0}for(let M of x)M.v>0&&(M.v*=M.k,M.s.material.opacity=M.v,M.s.scale.multiplyScalar(M.c),M.v<.03&&(M.v=0,M.s.visible=!1));w.intensity=w.intensity<2?0:w.intensity*.68;for(let M=0;M<y;M++){let R=g[M];if(!R.v)continue;R.x+=32;let C=Math.min(R.l,Math.max(0,R.x-34)),I=Math.min(R.l,R.x);C>=R.l?(R.v=0,m.setMatrixAt(M,Su.makeScale(0,0,0))):m.setMatrixAt(M,Su.compose(tp.copy(R.a).addScaledVector(R.d,(C+I)/2),np.setFromUnitVectors(ip,R.d),Jg.set(1,1,Math.max(.1,I-C))))}m.instanceMatrix.needsUpdate=!0}}}var de={mx:0,mz:0,dx:0,dy:0,tiro:!1,mira:!1,pula:0,chuta:0,forca:!1,toqueForca:0,defende:!1,esquiva:0,rasteira:0,agarrao:0,granada:0,recarrega:0,troca:0,toque:matchMedia("(pointer: coarse)").matches},yi={},no=()=>!1,rp=()=>{},NS=8;function kl(){de.forca=de.defende=!1;for(let e in yi)yi[e]=!1;Object.assign(de,{mx:0,mz:0,dx:0,dy:0,tiro:!1,mira:!1,pula:0,chuta:0,granada:0,recarrega:0,troca:0}),Eu=Tu=0,Vs=null;let n=Ae("pino");n&&(n.style.transform=""),Ae("alavanca")?.classList.remove("on"),document.querySelectorAll(".bt.on").forEach(e=>e.classList.remove("on"))}var Vs=null,Eu=0,Tu=0,wu=0,Au=0,ss=n=>{de[n]=NS},sp=()=>document.pointerLockElement===Ae("jogo");function Qg(n){no=n.jogando,rp=n.pausa;let e=Ae("jogo"),t=Ae("toque"),i=Ae("alavanca"),r=Ae("pino"),s={Space:"pula",ShiftLeft:"esquiva",ShiftRight:"esquiva",KeyV:"rasteira",KeyE:"agarrao",KeyG:"granada",KeyL:"granada",KeyR:"recarrega",KeyQ:"troca",Digit1:"troca",Digit2:"troca"};addEventListener("keydown",c=>{if(!(c.target.matches?.("input,select,textarea")||c.ctrlKey||c.metaKey)){if(c.code==="Escape"||c.code==="KeyP"){c.repeat||rp();return}no()&&(/^Arrow|Space/.test(c.code)&&c.preventDefault(),!c.repeat&&(yi[c.code]=!0,Fr(),c.code==="KeyJ"?de.tiro=!0:c.code==="KeyF"||c.code==="KeyK"?(de.forca=!0,ss("toqueForca")):c.code==="KeyC"?de.defende=!0:s[c.code]&&ss(s[c.code])))}}),addEventListener("keyup",c=>{yi[c.code]=!1,c.code==="KeyJ"&&(de.tiro=!1),(c.code==="KeyF"||c.code==="KeyK")&&(de.forca=!1),c.code==="KeyC"&&(de.defende=!1)}),addEventListener("blur",kl),e.addEventListener("mousedown",c=>{if(!(!no()||de.toque)){if(Fr(),!sp())try{e.requestPointerLock()?.catch?.(()=>{})}catch{}c.button===0&&(de.tiro=!0),c.button===2&&(de.mira=!0)}}),addEventListener("mouseup",c=>{de.toque||(c.button===0&&(de.tiro=!1),c.button===2&&(de.mira=!1))}),e.addEventListener("contextmenu",c=>c.preventDefault()),addEventListener("mousemove",c=>{no()&&!de.toque&&(sp()||c.buttons)&&(de.dx+=c.movementX*.0024,de.dy+=c.movementY*.0024)}),e.addEventListener("wheel",()=>no()&&!de.troca&&ss("troca"),{passive:!0}),document.addEventListener("pointerlockchange",()=>{!sp()&&no()&&!de.toque&&rp(!0)}),addEventListener("pointerdown",c=>{c.pointerType==="touch"&&(de.toque=!0,document.body.classList.add("toque"))},!0);let a=new Map,o=(c,h)=>{let u=a.get(c);if(!u)return;let f=3.4/Math.max(520,Math.min(innerWidth,1e3));de.dx+=(h.clientX-u[0])*f,de.dy+=(h.clientY-u[1])*f,u[0]=h.clientX,u[1]=h.clientY};t.addEventListener("pointerdown",c=>{c.preventDefault(),Fr(),t.setPointerCapture(c.pointerId),Vs===null&&c.clientX<innerWidth*.42&&c.clientY>innerHeight*.28?(Vs=c.pointerId,wu=c.clientX,Au=c.clientY,i.style.left=wu+"px",i.style.top=Au+"px",i.classList.add("on")):a.set(c.pointerId,[c.clientX,c.clientY])}),t.addEventListener("pointermove",c=>{if(c.pointerId===Vs){let h=c.clientX-wu,u=c.clientY-Au,f=Math.hypot(h,u),d=52;f>d&&(h*=d/f,u*=d/f),r.style.transform=`translate(${h}px,${u}px)`;let p=Math.min(1,f/d),y=p<.16?0:Math.min(1,(p-.16)/.6)/(f||1);Eu=(c.clientX-wu)*y,Tu=-(c.clientY-Au)*y}else o(c.pointerId,c)});let l=c=>{c.pointerId===Vs&&(Vs=null,Eu=Tu=0,r.style.transform="",i.classList.remove("on"),i.style.left=i.style.top=""),a.delete(c.pointerId)};t.addEventListener("pointerup",l),t.addEventListener("pointercancel",l),Ae("arma").addEventListener("pointerdown",c=>{c.preventDefault(),c.stopPropagation(),Fr(),ss("troca")}),document.querySelectorAll(".bt[data-a]").forEach(c=>{let h=c.dataset.a,u=h==="tiro",f=h==="tiro"||h==="mira"||h==="pula";c.addEventListener("pointerdown",p=>{p.preventDefault(),p.stopPropagation(),Fr(),c.setPointerCapture(p.pointerId),c.classList.add("on"),f&&a.set(p.pointerId,[p.clientX,p.clientY]),u?de.tiro=!0:h==="forca"?(de.forca=!0,ss("toqueForca")):h==="defende"?de.defende=!0:h==="mira"?de.mira=!de.mira:ss(h)}),c.addEventListener("pointermove",p=>o(p.pointerId,p));let d=p=>{a.delete(p.pointerId),c.classList.remove("on"),u&&(de.tiro=!1),(h==="forca"||h==="defende")&&(de[h]=!1)};c.addEventListener("pointerup",d),c.addEventListener("pointercancel",d),c.addEventListener("contextmenu",p=>p.preventDefault())})}function ev(){let n=(yi.KeyD||yi.ArrowRight?1:0)-(yi.KeyA||yi.ArrowLeft?1:0),e=(yi.KeyW||yi.ArrowUp?1:0)-(yi.KeyS||yi.ArrowDown?1:0);Vs!==null&&(n=Eu,e=Tu);let t=Math.hypot(n,e);t>1&&(n/=t,e/=t),de.mx=n,de.mz=e;for(let i of["pula","chuta","toqueForca","esquiva","rasteira","agarrao","granada","recarrega","troca"])de[i]>0&&de[i]--}var Gl=(n,e,t)=>{let i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)},Hs=(n,e,t)=>Math.min(t,Math.max(e,n)),tv=180/Math.PI,FS={...gu,hipH:.93,hipYaw:-26,chestYaw:-40,lean:7,headY:0,headP:0,pEF:.2,pEL:.13,pEY:-4,pDF:-.22,pDL:-.14,pDY:-42,pDP:14,mao:.86,raiva:.35},lr={extra:{nome:"Chute",t:28,cd:40,dano:38,kb:.9,sobe:.3,sp:22,alcance:12.5,avanca:.28},rasteira:{nome:"Rasteira",t:30,cd:46,dano:30,kb:.35,sobe:.12,sp:18,alcance:13.5,avanca:.95,derruba:"Rasteira!"},agarrao:{nome:"Arremesso",t:30,cd:50,dano:45,kb:1.15,sobe:.55,sp:20,alcance:11.5,avanca:.4,derruba:"Arremesso!"},forte:{nome:"Soco forte",t:24,cd:42,dano:55,kb:1.3,sobe:.25,sp:20,alcance:13,avanca:.55,derruba:"Derrubou!"}},rv=78,Cu=n=>n.caido>0||n.defende||n.carga>12||n.gt>0&&n.golpe!=="extra",Vl=n=>{if(n.gt<=0)return 0;let e=1-n.gt/lr[n.golpe].t;return e<.24?0:e<.42?1-(1-(e-.24)/.18)**2:e<.6?1:1-Gl(.6,1,e)},nv=n=>{let e={...n,hipYaw:-n.hipYaw*.6,chestYaw:-n.chestYaw*.5};for(let t of"FHLYPT"){let i=t==="L"||t==="Y"?-1:1;e["pE"+t]=n["pD"+t]*i,e["pD"+t]=n["pE"+t]*i}return e};function sv(n,e){let t=n.def.falta,i=t.pernaE,r=t.pernaD,s=i&&r,a=(i||r)&&!s;if(n.hp<=0)return n.ko<.38?pn.quedaA:pn.queda;if(n.vence){let p={...pn.vitoria},y=Math.sin(e*.12);return p.hEU+=y*.05,p.hDU+=y*.05,p}if(n.caido>0){let p=n.caido;return p>58?Gi(pn.dorAlto,pn.quedaA,Gl(76,62,p)):p>22?Gi(pn.quedaA,pn.queda,Gl(58,46,p)):Gi(pn.guarda,pn.queda,Gl(0,22,p))}let o={...FS},l=Math.cos(n.yaw),c=Math.sin(n.yaw),h=(n.vx*c+n.vz*l)/.9,u=(n.vx*l-n.vz*c)/.9,f=Hs(Math.hypot(h,u),0,1.4),d=n.amp;if(n.chao){let p=e*.06+n.fase0,y=Math.sin(p);o.hipH+=y*.006*(1-d);let m=Math.sin(n.fase),g=Math.cos(n.fase),b=Hs(h,-1.2,1.4),x=Hs(u,-1.2,1.2),_=d;o.pEF+=(m*.42*b-.13*Math.abs(b))*_,o.pDF+=(-m*.42*b+.16*Math.abs(b))*_,o.pEL+=m*.26*x*_,o.pDL+=-m*.26*x*_,o.pEH+=Math.max(0,g)*.27*f*_,o.pDH+=Math.max(0,-g)*.27*f*_,o.pEP+=Math.max(0,g)*34*f*_,o.pDP+=Math.max(0,-g)*34*f*_-8*_,o.pDY+=26*_,o.hipYaw+=(12+Hs(u,-1,1)*14)*_,o.hipH-=(.03-.035*Math.abs(m))*f*_,o.lean+=7*b*_,o.chestYaw+=m*3*_}else{let p=pn.salto;for(let y of["hipH","pEF","pEH","pEP","pDF","pDH","pDP"])o[y]=p[y]}if(n.gt>0){let p=n.golpe!=="extra"?n.golpe:n.chao?"chute":"aereo",y=pn[p+"P"],m=pn[p];r&&n.golpe==="extra"&&(y=nv(y),m=nv(m));let g=1-n.gt/lr[n.golpe].t,b=Vl(n),x=o;o=g<.24?Gi(x,y,Gl(0,.2,g)):g<.6?Gi(y,m,b):Gi(x,m,b),a&&n.golpe==="extra"&&(o.sobe+=.22*b)}else if(n.esq>0){let p={...pn.esquiva,hipH:.7,lean:6+26*Hs(h,-1,1),hipRoll:-16*Hs(u,-1,1),chestRoll:-26*Hs(u,-1,1)};o=Gi(o,p,Math.sin(Math.min(1,n.esq/13)*Math.PI*.5))}else if(n.defende||n.carga>12){let p=n.defende?pn.defesa:pn.forteP;for(let y in p)/^p[ED]/.test(y)||(o[y]=p[y]);n.carga>30&&(o.hipH+=Math.sin(e*.9)*.004)}else{if(o.lean+=-n.pitch*tv*.32,n.dor>0){let p=n.dor/14;o.lean-=11*p,o.headR=8*p,o.pisca=o.boca=p}o.headP=-n.pitch*tv*.8}if(s)o.hipH=t.pernaE>1&&t.pernaD>1?.02:.46,o.hipF=0,o.pEF=.1,o.pDF=-.05,o.pEH=o.pDH=0,o.sobe=n.chao?Math.abs(Math.sin(n.fase))*.12*d+.4*Vl(n):0;else if(a){let p=i?"pD":"pE",y=i?"pE":"pD";n.chao&&n.gt<=0&&(o[p+"F"]=o.hipF+.02,o[p+"L"]=i?-.05:.05,o[p+"P"]=6,o[p+"H"]=0,o.sobe+=Math.abs(Math.sin(n.fase))*.12*d,o.hipH=Math.min(o.hipH,.93)),o[y+"F"]=o.hipF+.12,o[y+"H"]=.32,o[y+"L"]=i?.12:-.12}return o}var ap=new F,io=new F,iv=new F;function av(n,e,t){let i=n.h3,r=i.Pw,s=i.len.ua+i.len.fa,a=r[re.upperarm_r],o=r[re.upperarm_l];if(!a.lengthSq())return;let l=n.arma==="pistola",c=s/5.2,h=n.abaixa,u=n.pitch-h*.75,f=Math.cos(u),d=Math.sin(u),p=n.coice;iv.set((a.x+o.x)/2,(a.y+o.y)/2,(a.z+o.z)/2);let y=(g,b,x,_)=>g.set(b,x*f+_*d,_*f-x*d).add(iv);if(l?y(ap,-.35*c,.15*c-h*1.2,(4.3-p*1.1)*c):y(ap,-1.35*c,(-.75-h*.9)*c,(2.5-p*.9)*c),l?y(io,.15*c,-.15*c-h*1.2,(4.15-p*1.1)*c):y(io,-.95*c,(-.55-h*.9)*c+.15,(2.5-p*.9)*c+t.apoio-.7),n.recarga>0){let g=Math.sin(Math.min(1,(1-n.recarga/t.recarga)*1.02)*Math.PI);io.y-=2.4*g,io.z-=1.7*g}if(n.lanca>0){let g=1-n.lanca/26;io.set(o.x+.8,o.y+(g<.5?2.2:1.4),o.z+(g<.5?-1.6:4.4))}let m=(g,b,x,_)=>{let T=s*(i.Sw[re["upperarm_"+_]]||1);e[g+"F"]=(b.z-x.z)/T,e[g+"U"]=(b.y-x.y)/T,e[g+"L"]=(b.x-x.x)/T};m("hD",ap,a,"r"),m("hE",io,o,"l")}function ov(n){let e=n.J.at(-1)&&n.bones.findIndex(t=>t.name==="head");for(let t of n.meshes){let i=t.geometry;if(i.userData.lod||!i.index)continue;let r=i.index.array,s=r.length,a=i.attributes.position.array,o=i.attributes.skinIndex.array;if(s<2400){i.userData.lod=[[0,s],[0,s]];continue}let l=new Map,c=new Int32Array(a.length/3).fill(-1),h=[],u=d=>{if(c[d]>=0)return c[d];let p=o[d*4]===e?.13:.4,y=`${o[d*4]},${Math.round(a[d*3]/p)},${Math.round(a[d*3+1]/p)},${Math.round(a[d*3+2]/p)}`;return l.has(y)||l.set(y,d),c[d]=l.get(y)};for(let d=0;d<s;d+=3){let p=u(r[d]),y=u(r[d+1]),m=u(r[d+2]);p!==y&&y!==m&&p!==m&&h.push(p,y,m)}let f=new r.constructor(s+h.length);f.set(r),f.set(h,s),i.setIndex(new lt(f,1)),i.userData.lod=[[0,s],[s,h.length]],i.setDrawRange(0,s)}n.nivelLod=0}function op(n,e){if(n.nivelLod!==e){n.nivelLod=e;for(let t of n.meshes){let i=t.geometry.userData.lod;i&&t.geometry.setDrawRange(...i[e]),t.userData.camada&&(t.visible=!e)}}}var wp={};Xv(wp,{abre:()=>xp,alvo:()=>Gt,anel:()=>Wi,camera:()=>Mp,desfaz:()=>dv,enquadra:()=>Pu,fecha:()=>_p,ligaEditor:()=>bp,orb:()=>Yl,painel:()=>Wt,passoEditor:()=>yp,sorteio:()=>vp,trocaSorteio:()=>Sp});var ke=(n,e={},...t)=>{let i=document.createElement(n);for(let r in e)r.startsWith("on")?i.addEventListener(r.slice(2),e[r]):r in i&&r!=="list"?i[r]=e[r]:i.setAttribute(r,e[r]);return i.append(...t.filter(r=>r!=null)),i},cs=(n,e)=>e.split(".").reduce((t,i)=>t?.[i],n),Zl=(n,e,t)=>{let i=e.split("."),r=i.pop();i.reduce((s,a)=>s[a]||={},n)[r]=t},dp=!1,fv=()=>{dp||(Ln(),dp=!0)},pp=()=>{dp=!1};function ft(n,e,t,i=-1,r=1,s=Xi){ee.exagero&&e.startsWith("d.")&&(i=-4,r=4);let a=cs(n,e)??0;i=Math.min(i,a),r=Math.max(r,a);let o=cs(n,e)??0,l=i<0,c=f=>l?(f>0?"+":"")+Math.round(f*100):Math.round(f*100)+"%",h=ke("output",{},c(o)),u=ke("input",{type:"range",min:i,max:r,step:.01,value:o,oninput:()=>{fv(),Zl(n,e,+u.value),h.textContent=c(+u.value),s()},onchange:pp});return l&&u.addEventListener("dblclick",()=>{u.value=0,u.dispatchEvent(new Event("input")),pp()}),ke("label",{},ke("span",{className:"val"},t,h),u)}var lp=(n,e,t)=>{let i={a:n.giro[e]/100};return ft(i,"a",t,-1.8,1.8,()=>{n.giro[e]=Math.round(i.a*100),Xi()})},Ws=(n,e,t,i=Xi)=>ke("label",{},t,ke("input",{type:"color",value:cs(n,e),oninput:r=>{fv(),Zl(n,e,r.target.value),i()},onchange:pp})),ai=(n,e,t,i,r=Xi)=>{let s=ke("select",{onchange:()=>{Ln(),Zl(n,e,s.value),r()}},...Object.entries(i).map(([a,o])=>new Option(o,a)));return s.value=cs(n,e),ke("label",{},t,s)},Xs=(n,e,t,i=Xi)=>ke("label",{className:"marca"},ke("input",{type:"checkbox",checked:!!cs(n,e),onchange:r=>{Ln(),Zl(n,e,r.target.checked),i()}}),t),cp=(n,e,t,i)=>ke("label",{},t,ke("input",{type:"number",inputMode:"decimal",step:i,min:ja[e][0],max:ja[e][1],value:cs(n,e),oninput:r=>{r.target.value!==""&&(Zl(n,e,Ht(r.target.value,cs(n,e),...ja[e])),Kt())},onchange:r=>{r.target.value=cs(n,e)}})),oi=(...n)=>ke("div",{className:"g2"},...n),Vi=n=>ke("h2",{},n),as=n=>ke("p",{className:"dica"},n),Mi=(n,e,t="")=>ke("button",{className:t,onclick:e},n),hp=(n,e,t="perigo")=>{let i=0,r=Mi(n,()=>{i?(clearTimeout(i),i=0,r.textContent=n,e()):(r.textContent="Toque de novo",i=setTimeout(()=>{i=0,r.textContent=n},2500))},t);return r},up=(n,e,...t)=>ke("details",{open:e},ke("summary",{},n),...t),US={geral:"Personagem",corpo:"Corpo",rosto:"Rosto",cabelo:"Pele e cabelo",roupas:"Roupas",extras:"Membros",esculpir:"Esculpir"},Hi="geral",qs=null;function Xl(n){Ln(),ee[ee.lado]=n,qs=null,so(),Kt(),Wt()}var lv=()=>Xs(ee,"exagero","Sem limites (modo zoeira)",()=>{Kt(),Wt()}),OS={geral(n){let e=ke("select",{onchange:()=>{let i=ee.elenco.find(r=>r.id===e.value);i&&Xl(structuredClone(i))}}),t=ee.elenco.some(i=>i.id===n.id);return t||e.append(new Option("(ainda n\xE3o salvo)","")),ee.elenco.forEach(i=>e.append(new Option(i.nome,i.id))),e.value=t?n.id:"",[oi(ke("label",{},"Personagem salvo",e),ke("label",{},"Nome",ke("input",{type:"text",value:n.nome,maxLength:40,autocomplete:"off",oninput:i=>{n.nome=i.target.value,Kt()}}))),ke("div",{className:"linha"},Mi("Salvar no elenco",()=>{n.nome=n.nome.trim()||"Personagem";let i=ee.elenco.findIndex(r=>r.nome===n.nome);n.id=i>=0?ee.elenco[i].id:ri("c"),i>=0?ee.elenco[i]=structuredClone(n):ee.elenco.push(structuredClone(n)),Kt(),Wt(),kn(`"${n.nome}" salvo no elenco`)},"forte"),t?hp("Excluir do elenco",()=>{ee.elenco=ee.elenco.filter(i=>i.id!==n.id),Kt(),Wt()}):null),Vi("Come\xE7ar do zero"),ke("div",{className:"linha"},Mi("Homem musculoso",()=>Xl(_i({musculo:.95,definicao:.9,roupas:[Se("Cal\xE7a"),Se("Botas de luta"),Se("Colete t\xE1tico")]}))),Mi("Mulher encorpada",()=>Xl(_i({sexo:"f",pele:"f1",musculo:.7,gordura:.62,busto:.35,sobrancelha:"001",cabelo:{tipo:"long01",cor:"#3a2114"},d:{quadril:.5,gluteo:.45,coxaMusculo:.3,cintura:-.25},roupas:[Se("Top esportivo"),Se("Legging"),Se("Botas de luta"),Se("Colete t\xE1tico")]}))),Mi("Sorteio",()=>Xl(vp()))),Vi("Atributos no jogo"),ke("div",{className:"g3"},cp(n,"speed","Velocidade",.2),cp(n,"jumpForce","Pulo",.5),cp(n,"maxHp","Vida m\xE1x.",10)),Vi("Salvar, exportar e importar"),ke("div",{className:"linha"},Mi("Baixar tudo",BS),Mi("Abrir arquivo",()=>Ae("arquivo").click()),hp("Restaurar padr\xF5es",()=>{Qd(),cr.length=0,so(),Wt(),Kt(),kn("Padr\xF5es restaurados")},"")),as("Tudo \xE9 salvo sozinho neste navegador. Baixe o arquivo para guardar uma c\xF3pia ou levar para outro aparelho.")]},corpo(n){let e=ee.exagero;return[lv(),oi(ai(n,"sexo","Corpo",{m:"Homem",f:"Mulher"},()=>{n.pele=n.sexo+n.pele[1],Xi(),Wt()}),ai(n,"traco","Tra\xE7os",{europeu:"Europeus",africano:"Africanos",asiatico:"Asi\xE1ticos"})),oi(ft(n,"musculo","M\xFAsculos",0,e?2.2:1),ft(n,"definicao","Defini\xE7\xE3o",0,e?4:1.5),ft(n,"gordura","Peso",0,e?2.2:1),ft(n,"altura","Altura",-1,e?4:1),ft(n,"proporcao","Propor\xE7\xE3o atl\xE9tica",0,e?2:1),n.sexo==="f"?ft(n,"busto","Busto"):null),...mu.corpo.map(([t,i],r)=>up(t,r===0,oi(...i.map(([s,a])=>ft(n,"d."+s,a))))),as("Dois cliques em um controle o devolvem ao zero.")]},rosto(n){return[lv()].concat(mu.rosto.map(([e,t],i)=>up(e,i<2,oi(...t.map(([r,s])=>ft(n,"d."+r,s))))))},cabelo(n){return[Vi("Pele"),oi(ai(n,"pele","Tipo de pele",Wd),ft(n,"tom","Mais escura / mais clara"),Ws(n,"tinta","Cor por cima"),ft(n,"tintaForca","For\xE7a da cor",0,1),ft(n,"suor","Suor",0,1),ai(n,"olhos","Olhos",vu)),Vi("Cabelo e pelos"),oi(ai(n,"cabelo.tipo","Corte",fu),Ws(n,"cabelo.cor","Cor"),ft(n,"cabelo.volume","Volume",0,1),ai(n,"barba.tipo","Barba",{nenhuma:"Sem barba",rala:"Por fazer",curta:"Curta",media:"M\xE9dia",longa:"Longa"}),ai(n,"sobrancelha","Sobrancelha",{"001":"Fina","006":"M\xE9dia","010":"Grossa",nenhuma:"Sem"}))]},roupas(n){let e=n.roupas.find(s=>s.id===qs)||n.roupas[0];qs=e?.id;let t=()=>{Xi(),Wt()},i=ke("ul",{className:"pecas"},...n.roupas.map((s,a)=>ke("li",{className:s===e?"on":""},ke("button",{className:"nome",onclick:()=>{qs=s.id,Wt()}},ke("i",{style:`background:${s.cor}`}),zi[s.tipo].nome),ke("button",{title:s.oculta?"Vestir":"Tirar",onclick:()=>{Ln(),s.oculta=!s.oculta,t()}},s.oculta?"Vestir":"Tirar"),ke("button",{title:"Colocar por cima",disabled:a===n.roupas.length-1,onclick:()=>{Ln(),[n.roupas[a],n.roupas[a+1]]=[n.roupas[a+1],n.roupas[a]],t()}},"\u2193"),ke("button",{title:"Remover",className:"perigo",onclick:()=>{Ln(),n.roupas.splice(a,1),t()}},"\u2715")))),r=[Vi("Pe\xE7as vestidas"),n.roupas.length?i:as("Nenhuma pe\xE7a. O personagem fica com a roupa de baixo.")];if(n.roupas.length&&r.push(as("Quem est\xE1 mais abaixo na lista fica por cima no corpo.")),e){let s=zi[e.tipo].casca,a=[];(s||e.tipo==="luvas"||e.tipo==="camiseta")&&a.push(Ws(e,"cor","Cor")),(s||e.tipo==="luvas")&&a.push(Ws(e,"cor2","Cor da barra e detalhes")),s&&a.push(ai(e,"estampa","Estampa",{liso:"Lisa",listraLado:"Faixa lateral",listras:"Listras",camuflado:"Camuflado",duas:"Duas cores",raios:"Raios"}),ai(e,"tecido","Tecido",{algodao:"Algod\xE3o",lycra:"Lycra",cetim:"Cetim",couro:"Couro"})),e.tipo==="malha"&&a.push(ft(e,"manga","Manga",0,1),ft(e,"comprimento","Comprimento",0,1),ft(e,"gola","Decote",0,1),ft(e,"folga","Folga",0,1)),e.tipo==="baixo"&&a.push(ft(e,"comprimento","Comprimento",0,1),ft(e,"cintura","Altura da cintura",0,1),ft(e,"folga","Folga",0,1)),["botas","meias","faixas"].includes(e.tipo)&&a.push(ft(e,"comprimento","Altura",0,1)),e.tipo==="luvas"&&a.push(ft(e,"folga","Tamanho",0,1)),!s&&e.tipo!=="luvas"&&a.push(ft(e,"folga","Folga",0,1)),r.push(ke("div",{className:"caixa"},ke("strong",{},zi[e.tipo].nome),oi(...a),s?Xs(e,"semBarra","Sem barra colorida"):null,!s&&!["luvas","camiseta"].includes(e.tipo)?Xs(e,"tingir","Tingir",t):null,e.tingir&&!s?Ws(e,"cor","Cor da tinta"):null,Mi("Duplicar pe\xE7a",()=>{Ln();let o={...e,id:ri("r")};n.roupas.push(o),qs=o.id,t()})))}return r.push(Vi("Adicionar pe\xE7a"),...Hd.map(([s,a],o)=>up(s,o<2,ke("div",{className:"linha"},...a.map(([l])=>Mi("+ "+l,()=>{if(n.roupas.length>=14)return kn("Limite de 14 pe\xE7as.");Ln();let c=Se(l);n.roupas.push(c),qs=c.id,t()})))))),r},extras(n){let e=n.membros,t=e.find(h=>h.id===ls)||e[0],i=()=>{Xi(),Wt()};ls=t?.id;let r=h=>Qa[h.tipo][0],s=(h,u,f)=>ai(n.falta,h,u,f,()=>{n.falta[h]=+n.falta[h],i()}),a=h=>{if(e.length>=16)return kn("Limite de 16 membros.");Ln();let u=e.filter(p=>p.tipo===h&&p.lado==="e").length,f=Lr(h,u>e.filter(p=>p.tipo===h&&p.lado==="d").length?"d":"e"),d=e.filter(p=>p.tipo===h&&p.lado===f.lado).length;d&&(["braco","asa"].includes(h)?f.pos[1]-=.75*d:f.pos[2]-=.5*d),e.push(f),ls=f.id,i()},o=[Vi("Adicionar um membro"),ke("div",{className:"linha"},...Object.keys(Qa).map(h=>Mi("+ "+Qa[h][0],()=>a(h))))];if(e.length&&o.push(as("Arraste o membro na tela para grudar em outro lugar do corpo."),ke("ul",{className:"pecas"},...e.map((h,u)=>ke("li",{className:h===t?"on":""},ke("button",{className:"nome",onclick:()=>{ls=h.id,Wt()}},`${u+1}. ${r(h)}`),ke("button",{className:"perigo",title:"Remover",onclick:()=>{Ln(),e.splice(u,1),i()}},"\u2715"))))),t){let h=["braco","perna","cabeca"].includes(t.tipo);o.push(ke("div",{className:"caixa"},ke("strong",{},r(t)),oi(ft(t,"tam","Tamanho",.1,5),h?null:ft(t,"compr","Comprimento",.2,5),ai(t,"osso","Preso em",Ll),ai(t,"golpe","Usar ao",{none:"Nenhum",punch:"Atirar",extra:"Chutar",special:"Jogar granada"}),["bola","cauda"].includes(t.tipo)||t.tipo==="cabeca"?null:ai(t,"lado","Lado",{e:"Esquerdo",d:"Direito"}),ft(t,"pos.0","Para o lado",-6,6),ft(t,"pos.1","Para cima",-6,6),ft(t,"pos.2","Para a frente",-6,6),lp(t,0,"Inclinar"),lp(t,1,"Virar"),lp(t,2,"Tombar"),!h||t.pintar?Ws(t,"cor","Cor"):null),h?Xs(t,"pintar","Pintar de outra cor",i):null,t.tipo==="braco"?Xs(t,"aberta","M\xE3o aberta"):null,ke("div",{className:"linha"},Mi("Duplicar",()=>{if(e.length>=16)return kn("Limite de 16 membros.");Ln();let u={...structuredClone(t),id:ri("m")};u.pos[1]-=.6,e.push(u),ls=u.id,i()}),Mi("Copiar para o outro lado",()=>{if(e.length>=16)return kn("Limite de 16 membros.");Ln();let u={...structuredClone(t),id:ri("m"),lado:t.lado==="e"?"d":"e",osso:t.osso.replace(/_([lr])$/,(f,d)=>d==="l"?"_r":"_l")};u.pos[0]*=-1,u.giro[1]*=-1,u.giro[2]*=-1,e.push(u),ls=u.id,i()}))))}let l={0:"Inteiro",1:"Sem antebra\xE7o",2:"Sem o bra\xE7o todo"},c={0:"Inteira",1:"Sem canela",2:"Sem a perna toda"};return o.push(Vi("Partes originais do corpo"),oi(s("bracoE","Bra\xE7o esquerdo",l),s("bracoD","Bra\xE7o direito",l),s("pernaE","Perna esquerda",c),s("pernaD","Perna direita",c),s("cabeca","Cabe\xE7a",{0:"Com cabe\xE7a",1:"Sem cabe\xE7a"})),Vi("Tamanho de cada parte"),oi(...[["cabeca","Cabe\xE7a"],["cabecaCompr","Cabe\xE7a comprida"],["bracoE","Bra\xE7o esquerdo"],["bracoD","Bra\xE7o direito"],["maos","M\xE3os"],["pes","P\xE9s"]].map(([h,u])=>ft(n,"esc."+h,u,...pu[h]))),Vi("Garras nos dedos"),Xs(n,"extras.garras","Garras",i)),n.extras.garras&&o.push(oi(Ws(n,"extras.cor","Cor"),ft(n,"extras.tamanho","Tamanho",.3,5))),o},esculpir(n){let e=()=>{},t=Object.keys(n.escultura||{}).length;return[as("Segure ou arraste em cima do corpo para esculpir: enquanto segurar, continua. Arraste fora dele para girar. Use a roda do mouse ou dois dedos para aproximar."),ke("div",{className:"seg4"},...Object.entries({puxar:"Puxar",afundar:"Afundar",alisar:"Alisar",mover:"Mover"}).map(([i,r])=>ke("button",{"aria-pressed":Gn.modo===i,onclick:()=>{Gn.modo=i,Wt()}},r))),as({puxar:"Puxar: faz a pele crescer para fora.",afundar:"Afundar: empurra a pele para dentro.",alisar:"Alisar: suaviza pontas, dobras e calombos, sem criar volume.",mover:"Mover: agarra a regi\xE3o e leva para onde voc\xEA arrastar."}[Gn.modo]),oi(ft(Gn,"raio","Tamanho do pincel",.2,10,e),ft(Gn,"forca","For\xE7a",.05,10,e)),Xs(Gn,"espelho","Esculpir aba dois lados iguais",e),ke("div",{className:"linha"},t?hp("Apagar escultura",()=>{Ln(),n.escultura={},Xi(),Wt()}):null),as("A escultura n\xE3o age na regi\xE3o da virilha.")]}};function Wt(){document.querySelectorAll("[data-lado]").forEach(i=>i.setAttribute("aria-pressed",i.dataset.lado===ee.lado)),Ae("abas").replaceChildren(...Object.entries(US).map(([i,r])=>ke("button",{role:"tab","aria-selected":i===Hi,onclick:()=>{Hi=i,Wi.visible=!1,Pu(i),Wt()}},r)));let n=Ae("pagina"),e=[...n.querySelectorAll("details")].map(i=>[i.firstChild.textContent,i.open]),t=n.dataset.aba===Hi;n.replaceChildren(...OS[Hi](Bl()).filter(Boolean)),n.dataset.aba=Hi,t&&n.querySelectorAll("details").forEach(i=>{let r=e.find(s=>s[0]===i.firstChild.textContent);r&&(i.open=r[1])})}function vp(){let n=Math.random,e=o=>o[n()*o.length|0],t=n()<.5,i=()=>"#"+new Ce().setHSL(n(),.65,.3+n()*.2).getHexString(),r=1+(n()*5|0),s=t?["bob01","bob02","ponytail01","braid01","long01","afro01"]:["short01","short02","short03","short04","afro01","careca","raspado"],a={};return Vd.forEach(o=>{n()<.6&&o!=="orelhaPonta"&&o!=="barriga"&&(a[o]=+((n()-.5)*.9).toFixed(2))}),_i({nome:e(t?["Iara","Rita","Lia","Joana","Nara","Yumi"]:["Caio","Tito","Igor","Otto","Davi","Kenji"]),sexo:t?"f":"m",traco:r>3?"africano":e(["europeu","asiatico","europeu"]),pele:(t?"f":"m")+r,tom:(n()-.6)*.4,musculo:.45+n()*.55,definicao:.3+n(),gordura:.3+n()*.45,altura:n()*1.4-.7,busto:t?n()*.6:0,d:a,olhos:e(Object.keys(vu)),cabelo:{tipo:e(s),cor:e(["#17100d","#2a1a12","#5a3218","#8a5a2b","#7a1f12"])},barba:{tipo:t?"nenhuma":e(["nenhuma","rala","curta","media"])},sobrancelha:t?"001":"006",roupas:[Se(e(["Bermuda","Legging","Cal\xE7a","Cal\xE7a"]),{cor:i(),cor2:i()}),t||n()<.4?Se(e(["Top esportivo","Regata","Camisa justa"]),{cor:i(),cor2:i()}):null,Se(e(["Luvas de MMA","Faixas nas m\xE3os"])),n()<.6?Se(e(["Botas de luta","Sapato"])):null,n()<.6?Se("Colete t\xE1tico",{cor:i(),cor2:i()}):null].filter(Boolean)})}function BS(){let n=ke("a",{href:URL.createObjectURL(new Blob([JSON.stringify({versao:3,elenco:ee.elenco,p1:ee.p1,p2:ee.p2})],{type:"application/json"})),download:"personagens.json"});n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),2e3)}Ae("arquivo").addEventListener("change",async n=>{let e=n.target.files[0];if(n.target.value="",!e)return;let t;try{t=JSON.parse(await e.text())}catch{return kn("Arquivo inv\xE1lido.")}let i=t?.elenco||t?.roster||[],r=(Array.isArray(i)?i:[]).map(sr).filter(Boolean),s=sr(t?.p1||t?.p1Def),a=sr(t?.p2||t?.p2Def);if(!s&&!a&&!r.length)return kn("Nenhum personagem encontrado no arquivo.");s&&(ee.p1=s),a&&(ee.p2=a),r.length&&(ee.elenco=r),cr.length=0,so(),Wt(),Kt(),kn("Personagens importados")});var Hl=(n,e,t)=>Math.min(t,Math.max(e,n)),Gt={a:.35,b:.06,d:46,y:9},Yl={...Gt},cv={corpo:[46,9],rosto:[11.5,0],cabelo:[13,0],roupas:[46,9],extras:[54,9],esculpir:[40,9],geral:[46,9]},cr=[],ls=null,Gn={modo:"puxar",raio:1.1,forca:.5,espelho:!0},Wi=new He(new As(1,.025,8,48),new di({color:16638023,depthTest:!1,transparent:!0,opacity:.9}));Wi.renderOrder=99;Wi.visible=!1;var Dn=null,ro=!1,hv=0,yn=null,Ru=0,Wl=null,fp=!1,os=new Map,mp=new ul,uv=new ye,$l=()=>Dn.gente[ee.lado];function Ln(){let n=JSON.stringify(Bl());cr.at(-1)?.s!==n&&cr.push({lado:ee.lado,s:n}),cr.length>40&&cr.shift(),Ae("desfazer").disabled=!cr.length}function dv(){let n=cr.pop();Ae("desfazer").disabled=!cr.length,n&&(ee.lado=n.lado,ee[n.lado]=JSON.parse(n.s),so(),Wt(),Kt())}function Xi(){ro=!0,Kt()}function so(){ro=!1,Dn.monta("p1"),Dn.monta("p2"),Dn.mostra()}function Pu(n){let[e,t]=cv[n]||cv.geral,i=$l().height;Gt.d=e*(t?Math.max(1,i/17)*1.12:1),Gt.y=t?Math.max(t,i*.53):i-1.2}function xp(){Object.assign(Gt,{a:.35,b:.06}),Pu(Hi),Wt(),Ae("desfazer").disabled=!cr.length}function _p(){Wi.visible=!1,ro&&so(),Hi="geral"}function yp(){if(yn&&Gn.modo!=="mover"){let n=ql(yn.e);n&&gp(yn.e,n)}ro&&performance.now()-hv>70&&(ro=!1,Dn.monta(ee.lado),hv=performance.now())}function Mp(n){for(let s in Gt)Yl[s]+=(Gt[s]-Yl[s])*.2;let{a:e,b:t,d:i,y:r}=Yl;n.position.set(Math.sin(e)*Math.cos(t)*i,mn+Math.max(.8,r+Math.sin(t)*i),Math.cos(e)*Math.cos(t)*i),n.lookAt(0,mn+r,0)}function ql(n){let e=Dn.canvas.getBoundingClientRect();return uv.set((n.clientX-e.left)/e.width*2-1,1-(n.clientY-e.top)/e.height*2),mp.setFromCamera(uv,Dn.cam),$l().pick(mp)}function gp(n,e){let t=$l(),i=Gn.modo==="mover",r=null;if(i){let s=2*Yl.d*Math.tan(Dn.cam.fov*Math.PI/360)/Dn.canvas.clientHeight;r=new F((n.clientX-yn.x)*s,-(n.clientY-yn.y)*s,0).applyQuaternion(Dn.cam.quaternion).applyQuaternion(t.bones.find(a=>a.name===yn.osso).getWorldQuaternion(new nn).invert()),yn.x=n.clientX,yn.y=n.clientY}t.sculpt(Bl(),i?yn.v:e.v,Gn.raio,i?1:.05*Gn.forca,Gn.modo,r,Gn.espelho),yn.mexeu=!0}function bp(n){Dn=n;let e=n.canvas;e.addEventListener("pointerdown",i=>{if(Dn.editando()){if(document.activeElement?.blur?.(),os.set(i.pointerId,[i.clientX,i.clientY]),e.setPointerCapture(i.pointerId),Hi==="extras"&&os.size===1){ql(i);let r=$l().pickMembro(mp);if(r){Ln(),Wl=r,ls!==r&&(ls=r,Wt());return}}if(yn=null,Hi==="esculpir"&&os.size===1){let r=ql(i);r&&(Ln(),yn={v:r.v,osso:r.osso,x:i.clientX,y:i.clientY,e:{clientX:i.clientX,clientY:i.clientY}},Gn.modo!=="mover"&&gp(i,r))}}}),e.addEventListener("pointermove",i=>{if(!Dn.editando())return;if(Hi==="esculpir"&&(i.pointerType==="mouse"||yn)){let o=ql(i);if(Wi.visible=!!o,o&&(Wi.position.copy(o.ponto),Wi.scale.setScalar(Gn.raio),Wi.quaternion.copy(Dn.cam.quaternion)),yn){Gn.modo==="mover"?gp(i,o):yn.e={clientX:i.clientX,clientY:i.clientY};return}}if(Wl){let o=ql(i),l=Bl().membros.find(c=>c.id===Wl);if(o&&l){let c=Ug(o.osso);l.osso=c,l.pos=$l().bones.find(h=>h.name===c).worldToLocal(o.ponto.clone()).toArray().map(h=>+Hl(h,-12,12).toFixed(3)),fp=!0,Xi()}return}let r=os.get(i.pointerId);if(!r)return;let s=i.clientX-r[0],a=i.clientY-r[1];if(os.set(i.pointerId,[i.clientX,i.clientY]),os.size===2){let[o,l]=[...os.values()],c=Math.hypot(o[0]-l[0],o[1]-l[1]);Ru&&(Gt.d=Hl(Gt.d*Ru/c,7,150)),Ru=c;return}Gt.a-=s*.009,i.shiftKey||Gt.d<24?Gt.y=Hl(Gt.y+a*Gt.d*.0011,1,40):Gt.b=Hl(Gt.b+a*.005,-.25,.9)});let t=i=>{os.delete(i.pointerId),Ru=0,yn?.mexeu&&Xi(),yn=null,Wl&&fp&&Wt(),Wl=null,fp=!1};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),e.addEventListener("wheel",i=>{Dn.editando()&&(i.preventDefault(),Gt.d=Hl(Gt.d*(1+i.deltaY*.001),7,150))},{passive:!1}),Ae("desfazer").addEventListener("click",dv),document.querySelectorAll("[data-lado]").forEach(i=>i.addEventListener("click",()=>{ro&&so(),ee.lado=i.dataset.lado,qs=null,Dn.mostra(),Pu(Hi),Wt(),Kt()}))}var Sp=()=>Xl(vp());var $s=window.parent!==window&&!!window.parent.__trocaJogo,pv=1e3/60,bv=.032,Kn=(n,e,t)=>Math.min(t,Math.max(e,n)),zS=n=>n[Math.random()*n.length|0],Or=n=>Math.atan2(Math.sin(n),Math.cos(n)),Ur=Ae("jogo"),kS=matchMedia("(prefers-reduced-motion: reduce)"),hr,li,at,lo,ci,ot="carga",Qt=0,jt=null,we=null,St=[],Br=[],Js=[],$i=[],Si=0,uo=1,Sv=Math.min(2,devicePixelRatio||1),Mn={},us={},Ge={yaw:Math.PI,pitch:0,dist:24,zoom:1,fov:62,lado:3.4},nt=new F,gt=new F,bi=new F,Iu=new F,Vn=new F;function jl(n,e=ee[n]){let t=JSON.stringify(e);if(us[n]!==t){if(!Mn[n]){let i=Mn[n]=new Ig;i.root.visible=!1,li.add(i.root),i.armas={};for(let r in zn){let s=Hg(r);s.visible=!1,i.root.add(s),i.armas[r]=s}}try{Mn[n].build(e),us[n]=t}catch(i){if(console.error(i),us[n]){let r=JSON.parse(us[n]);ee[n]=r,Mn[n].build(r),setTimeout(Wt)}kn("Essa mudan\xE7a deu erro e foi desfeita.")}ov(Mn[n])}}var po=n=>{for(let e in n.h3.armas)n.h3.armas[e].visible=e===n.arma&&n.hp>0&&!n.semArma};function wv(n,e,t){return{corpo:n,def:e,h3:Mn[n],x:0,y:0,z:0,vx:0,vy:0,vz:0,yaw:0,pitch:0,chao:!0,hp:e.maxHp,maxHp:e.maxHp,rastro:e.maxHp,sp:0,dor:0,ko:0,fase:0,fase0:Math.random()*6,amp:0,gt:0,cd:0,chutou:!1,lanca:0,golpe:"extra",caido:0,defende:!1,esq:0,esqCd:0,carga:0,arma:"fuzil",outra:"pistola",pente:{},espera:0,recarga:0,coice:0,abre:0,abaixa:0,mira:!1,abates:0,mortes:0,pose:null,pisca:90,morreu:0,dano:1,ia:null,...t}}function Nu(n,e,t,i){Object.assign(n,{x:e,z:t,y:Ul(e,t,1),vx:0,vy:0,vz:0,yaw:i,pitch:0,hp:n.maxHp,rastro:n.maxHp,ko:0,dor:0,gt:0,cd:0,lanca:0,golpe:"extra",caido:0,defende:!1,esq:0,esqCd:0,carga:0,recarga:0,espera:20,pose:null,chao:!0,morreu:0,vence:!1,escudo:70});for(let r in zn)n.pente[r]=zn[r].pente;n.h3.root.visible=!0,po(n)}var GS=new nn().setFromEuler(new Xn(Math.PI/2,.45,0,"YXZ"));function Ip(n,e){let t=n.h3,i=sv(n,Qt),r=zn[n.arma],s=e||!n.pose?1:n.hp<=0?.13:n.caido>22?.16:n.caido>0?.25:n.gt>0?.62:n.esq>0||n.defende?.45:n.chao?.34:.2,a=n.hp>0&&!n.vence&&!n.semArma,o=a&&!Cu(n);o&&av(n,i,r);let l=s===1?{...i}:Gi(n.pose,i,s);if(o)for(let f of["hDF","hDU","hDL","hEF","hEU","hEL"])l[f]=n.pose&&!e?n.pose[f]+(i[f]-n.pose[f])*.6:i[f];n.pose=l;let c={...l};if(--n.pisca<0&&(n.pisca=90+Math.random()*160),n.pisca<7&&(c.pisca=Math.max(c.pisca,Math.sin(n.pisca/7*Math.PI))),t.golpeAtual=n.gt>0?{tipo:n.golpe==="forte"||n.golpe==="agarrao"?"punch":"extra",ext:Vl(n)}:n.lanca>0?{tipo:"special",ext:Math.sin(n.lanca/26*Math.PI)}:{tipo:"punch",ext:Math.min(1,n.coice)},t.air=!n.chao,t.pose(c,!1,Qt/60,0),t.root.position.set(n.x,n.y-t.floor,n.z),t.root.rotation.y=n.yaw,o){let f=t.armas[n.arma],d=t.points.hD,p=n.pitch-n.abaixa*.75;f.position.set(d.x+.12,d.y+.1,d.z-.1-n.coice*.35),f.rotation.set(-p+n.coice*-.05,0,0),n.recarga>0&&(f.rotation.z=-.35*Math.sin((1-n.recarga/r.recarga)*Math.PI))}else if(a){let f=t.armas[n.arma],d=re.spine_03,p=t.Qw[d];f.quaternion.copy(p).multiply(GS),f.position.set(-.9,1.1,-1.75).applyQuaternion(p).add(t.Pw[d])}let h=ee.sangue&&ot!=="menu"?1-n.hp/n.maxHp:0,u=t.skinMat.userData.u.uDano;u.value+=(h-u.value)*.1}var co=(n,e,t)=>{let i=Math.cos(n.yaw),r=Math.sin(n.yaw);return t.set(n.x+e.x*i+e.z*r,n.y-n.h3.floor+e.y,n.z-e.x*r+e.z*i)},hi=(n,e)=>{let t=n.h3,i=t.Sw[re.head];return Iu.copy(t.Pw[re.head]),Iu.y+=.62*i,Iu.z+=.25*i,co(n,Iu,e)},Ql=(n,e)=>co(n,n.h3.Pw[re.spine_03],e),Lu=new Mr,hs=new F,Jl=new F,mv=new F;function Av(n,e,t,i){if(Lu.origin.copy(e),Lu.direction.copy(t),Lu.distanceSqToPoint(nt.set(n.x,n.y+n.h3.height/2,n.z))>(n.h3.height*.75)**2)return null;let r=null,s=n.h3.Pw,a=(o,l,c,h)=>{let u=Lu.distanceSqToSegment(o,l,mv);if(u<c*c){let f=Math.max(0,mv.sub(e).dot(t)-Math.sqrt(c*c-u));f<i&&f>0&&(!r||f<r.t)&&(r={t:f,parte:h})}};n.def.falta.cabeca||(hi(n,hs),a(hs,Jl.copy(hs).setY(hs.y+.01),1.12*n.h3.Sw[re.head],"cabeca")),co(n,s[re.pelvis],hs),co(n,s[re.neck_01],Jl),a(hs,Jl,1.75,"corpo");for(let o of["l","r"])co(n,s[re["thigh_"+o]],hs),co(n,s[re["foot_"+o]],Jl),a(hs,Jl,.85,"perna");return r}var mo=(n,e)=>n!==e&&n.time!==e.time;function Ev(n){let e=zn[n.arma],t=Math.min(1,Math.hypot(n.vx,n.vz));return(n.mira?e.abreMira??e.abre*.42:e.abre)*(1+t*(n.mira?.35:.9)+(n.chao?0:1.6))+n.abre*(n.mira?.5:1)}function Lp(n,e,t,i){let r=zn[n.arma];if(n.espera>0||n.recarga>0||n.lanca>0||n.hp<=0||n.esq>0||Cu(n))return!1;if(n.pente[n.arma]<=0)return zu(n),!1;n.pente[n.arma]--,n.espera+=r.cad,n.coice=1,n.escudo=0;let s=n.h3.armas[n.arma],a=s.localToWorld(new F(0,1,r.cano)),o=Ev(n),l=we&&n!==we?Kn(-Math.sin(Math.atan2(n.x-we.x,n.z-we.z)-Ge.yaw),-.8,.8):0;ci.tiro(a),kt.tiro(r.som,n===we?.9:Kn(1.1-Math.hypot(n.x-we.x,n.z-we.z)/260,.12,.7),l);let c=new Map;for(let h=0;h<r.bala;h++){let u=o*Math.sqrt(Math.random()),f=Math.random()*6.283;gt.set(-t.z,0,t.x).normalize(),bi.crossVectors(gt,t);let d=Vn.clone().copy(t).addScaledVector(gt,Math.cos(f)*u).addScaledVector(bi,Math.sin(f)*u).normalize(),p=e.clone().addScaledVector(d,i),y=ks(p,d,1200),m=y.n.clone(),g=y.t,b=null,x="";for(let M of St)if(mo(n,M)&&M.hp>0&&M.esq<=6){let R=Av(M,p,d,g);R&&(g=R.t,b=M,x=R.parte)}let _=p.clone().addScaledVector(d,g),T=m;nt.subVectors(_,a);let w=nt.length();nt.divideScalar(w||1);let v=ks(a,nt,w-.6);if(v.bateu&&(_=a.clone().addScaledVector(nt,v.t),T=v.n.clone(),b=null),(r.bala===1||h%2===0)&&ci.risco(a,_,n===we?16770728:16751210),b){let M=Math.hypot(_.x-n.x,_.z-n.z),R=Kn(1.25-M/r.longe,.35,1),C=c.get(b)||{d:0,cab:!1};C.d+=r.dano*R*(x==="cabeca"?2:x==="perna"?.75:1),C.cab||=x==="cabeca",C.p=_,C.dir=d,c.set(b,C)}else(y.t<1100||v.bateu)&&(h<5&&ci.parede(_,T),we&&_.distanceTo(nt.set(we.x,we.y+8,we.z))<40&&n!==we&&kt.parede(1))}for(let[h,u]of c)Xu(h,u.d,n,u.p,u.dir,u.cab,r.nome),n.sp=Math.min(100,n.sp+r.sp*(r.bala>1?u.d/r.dano:1)*(u.cab?1.6:1));return n.abre=Math.min(r.abre*1.6+.012,n.abre+r.coice*.55),n===we&&(Ge.pitch+=r.coice*(n.mira?.7:1)*(.8+Math.random()*.4),Ge.yaw+=r.coice*(Math.random()-.5)*.7,Si=Math.min(.5,Si+r.coice*7)),n.pente[n.arma]<=0&&zu(n),!0}function zu(n){let e=zn[n.arma];n.recarga>0||n.pente[n.arma]>=e.pente||n.lanca>0||(n.recarga=e.recarga,n===we&&kt.recarga())}function VS(n,e){e?(n.outra=n.arma,n.arma=e):[n.arma,n.outra]=[n.outra,n.arma],n.recarga=0,n.espera=14,n.abre=0,po(n),n===we&&kt.pronto()}function Xu(n,e,t,i,r,s,a,o){if(n.hp<=0||jt?.fase!=="jogo")return;e*=t?.dano??1,n.escudo>0&&(e*=.2);let l=n.defende&&!(o===lr.rasteira||o===lr.agarrao)&&r.x*Math.sin(n.yaw)+r.z*Math.cos(n.yaw)<-.25;l&&(e*=o?.15:.4),n.caido>0&&(e*=.5),e=Math.max(1,Math.round(e)),n.hp=Math.max(0,n.hp-e),n.dor=14,n.sp=Math.min(100,n.sp+e*.2),n.ia&&t&&(n.ia.alvo=t,n.ia.alerta=180),n.vx+=r.x*.02*e,n.vz+=r.z*.02*e,l?(n.sp=Math.min(100,n.sp+6),kt.batida(),(t===we||n===we)&&$i.push({t:"defendeu",p:hi(n,new F).setY(n.y+n.h3.height+5),v:40,m:!0})):(n.carga=0,o?.derruba&&n.hp>0&&(n.caido=rv,n.defende=!1,n.recarga=n.gt=n.lanca=0,setTimeout(kt.queda,o===lr.agarrao?450:150),(t===we||n===we)&&$i.push({t:o.derruba,p:hi(n,new F).setY(n.y+n.h3.height+5),v:55,m:!0}))),ee.sangue&&!l?ci.sangra(i,r,3+Math.min(12,e/4)+(n.hp<=0?12:0)):ci.impacto(i,.3),t===we&&n!==we&&($i.push({t:e,p:hi(n,new F).setY(n.y+n.h3.height+1),v:46,c:s}),kt.acerto(s),aw(n.hp<=0?"fim":s?"cab":"ok")),n===we&&(kt.baque(),Si=Math.min(.9,Si+.12+e*.012),ec=Math.min(1,ec+.25+e/60),t&&t!==we&&(Zs={x:t.x,z:t.z,v:60})),n.hp<=0&&HS(n,t,a,s,r)}function HS(n,e,t,i,r){n.morreu=Qt,n.mortes++,n.vy=.34,n.vx=r.x*.55,n.vz=r.z*.55,n.chao=!1,n.gt=n.caido=n.esq=n.carga=0,n.defende=!1,n.mira=!1,po(n),n.yaw=Math.atan2(-r.x,-r.z),setTimeout(kt.queda,420),e&&e!==n&&e.abates++,ow(e&&e!==n?e.def.nome:"",n.def.nome,t+(i?" na cabe\xE7a":""),e===we,n===we),n===we&&(de.mira=!1),jt.caiu(n,e)}function Fu(n,e="extra"){return n.gt>0||n.cd>0||n.hp<=0||n.lanca>0||n.caido>0||n.esq>0||(e==="rasteira"||e==="agarrao")&&!n.chao?!1:(n.golpe=e,n.gt=lr[e].t,n.cd=lr[e].cd,n.chutou=!1,n.defende=!1,n.recarga=n.carga=0,kt.vento(),!0)}function Tp(n,e,t){if(n.esqCd>0||n.gt>0||n.hp<=0||n.caido>0||n.lanca>0||!n.chao)return!1;let i=Math.hypot(e,t);return i<.1?(e=-Math.sin(n.yaw),t=-Math.cos(n.yaw)):(e/=i,t/=i),n.esq=16,n.esqCd=46,n.esqX=e,n.esqZ=t,n.defende=!1,n.carga=0,kt.vento(),!0}function WS(n){if(n.gt<=0)return;let e=lr[n.golpe],t=1-n.gt/e.t;if(t>.12&&t<.55&&n.chao&&to(n,Math.sin(n.yaw)*e.avanca,Math.cos(n.yaw)*e.avanca,14),!n.chutou&&Vl(n)>.7)for(let i of St){if(!mo(n,i)||i.hp<=0||i.caido>0||i.esq>6||Math.abs(i.y-n.y)>12||!i.chao&&(n.golpe==="rasteira"||n.golpe==="agarrao"))continue;let r=i.x-n.x,s=i.z-n.z,a=Math.hypot(r,s)||.01;if(a>e.alcance*Math.max(1,n.h3.height/17)||Math.abs(Or(Math.atan2(r,s)-n.yaw))>1)continue;n.chutou=!0,n.sp=Math.min(100,n.sp+e.sp),nt.set(i.x,i.y+i.h3.height*(n.golpe==="rasteira"?.15:.6),i.z),ci.impacto(nt,1.6),kt.batida(),n===we&&(Si=Math.max(Si,.35));let o=i.defende;Xu(i,e.dano,n,nt.clone(),gt.set(r/a,0,s/a).clone(),!1,e.nome,e);let l=o&&i.defende?.45:1;i.vx+=r/a*e.kb*l,i.vz+=s/a*e.kb*l,l===1&&(i.vy=e.sobe,i.chao=!1);break}n.gt--}function Tv(n,e){n.sp<100||n.lanca>0||n.hp<=0||n.gt>0||n.caido>0||n.esq>0||(n.sp=0,n.lanca=26,n.recarga=0,n.dirG=e.clone(),kt.vento())}var XS=new Zr(.75,14,10),qS=new wt({color:3095076,roughness:.5,emissive:16723984,emissiveIntensity:0});function YS(n){let e=new He(XS,qS.clone());e.castShadow=!0,hi(n,e.position),e.position.x+=Math.cos(n.yaw)*1.5,e.position.z-=Math.sin(n.yaw)*1.5,li.add(e);let t=n.dirG;Br.push({m:e,v:new F(t.x*1.75,t.y*1.75+.42,t.z*1.75),t:88,e:n})}function $S(){Br=Br.filter(n=>{n.v.y-=bv;let e=n.v.length(),t=nt.copy(n.v).divideScalar(e||1),i=ks(n.m.position,t,e+.8);if(i.bateu?(n.m.position.addScaledVector(t,Math.max(0,i.t-.8)),n.v.addScaledVector(i.n,-1.45*n.v.dot(i.n)).multiplyScalar(.62)):n.m.position.add(n.v),n.m.rotation.x+=e*.3,n.m.material.emissiveIntensity=n.t%12<5?2.2:0,--n.t>0)return!0;let r=n.m.position.clone();li.remove(n.m),n.m.material.dispose(),ci.explode(r);let s=Math.hypot(r.x-we.x,r.z-we.z);kt.bum(Kn(1.2-s/240,.25,1)),Si=Math.min(1.6,Si+Kn(1.6-s/70,0,1.4)),r.y+=1;for(let a of St){if(a.hp<=0||a!==n.e&&!mo(n.e,a))continue;Ql(a,gt);let o=gt.distanceTo(r);if(o>34||!Gs(r,gt))continue;let l=1-o/34;bi.subVectors(gt,r).normalize(),Xu(a,130*l*(a===n.e?.4:1),n.e,gt.clone(),bi.clone(),!1,"Granada"),a.vx+=bi.x*l,a.vz+=bi.z*l,a.vy=.5*l,a.chao=!1}return!1})}function ZS(){for(let[n,e]of[[0,0],[130,-110],[-130,118],[178,92],[-178,-92]]){let t=new fn,i=new He(new Ft(4,2.8,2.6),new wt({color:15922164,roughness:.5})),r=new wt({color:13638684,emissive:13638684,emissiveIntensity:.5});t.add(i);for(let a of[1,-1])t.add(new He(new Ft(1.7,.55,.1),r).translateZ(a*1.32),new He(new Ft(.55,1.7,.1),r).translateZ(a*1.32));i.castShadow=!0;let s=Ul(n,e,mn);t.position.set(n,s+2.6,e),t.visible=!1,li.add(t),Js.push({g:t,x:n,y:s,z:e,t:0})}}function JS(){for(let n of Js){if(n.t>0){--n.t===0&&(n.g.visible=!0);continue}n.g.rotation.y+=.025,n.g.position.y=n.y+2.6+Math.sin(Qt*.05)*.3;for(let e of St)if(e.hp>0&&e.hp<e.maxHp&&Math.hypot(e.x-n.x,e.z-n.z)<5&&Math.abs(e.y-n.y)<8){e.hp=Math.min(e.maxHp,e.hp+e.maxHp*.5),n.t=1300,n.g.visible=!1,e===we&&(kt.cura(),kn("Vida recuperada"));break}}}function KS(n){if(n.espera>0&&n.espera--,n.escudo>0&&n.escudo--,n.cd>0&&n.cd--,n.dor>0&&n.dor--,n.esqCd>0&&n.esqCd--,n.caido>0){if(n.caido--,n.chao&&n.caido<62){let l=Math.sin(n.yaw),c=Math.cos(n.yaw),h=n.h3.height*.8;nt.set(n.x,n.y+2,n.z),gt.set(n.x-l*h,n.y+2,n.z-c*h),Gs(nt,gt)||to(n,l*.9,c*.9,14)}n.chao&&(n.vx*=.88,n.vz*=.88)}if(n.esq>0){let l=n.def.speed*.165*(n.esq>5?2.1:.9);n.vx=n.esqX*l,n.vz=n.esqZ*l,n.esq--}n.recarga>0&&--n.recarga<=0&&(n.recarga=0,n.pente[n.arma]=zn[n.arma].pente,n===we&&kt.pronto()),n.lanca>0&&--n.lanca===12&&YS(n),n.coice*=.78,n.abre*=.93,n.dor<=0&&(n.rastro=Math.max(n.hp,n.rastro-n.maxHp*.012)),n.rastro<n.hp&&(n.rastro=n.hp),n.hp<=0&&(n.ko=Math.min(1,n.ko+.022),n.chao&&(n.vx*=.86,n.vz*=.86)),WS(n);let e=Math.max(8,n.h3.height*.92);n.vx||n.vz?n.bateu=to(n,n.vx,n.vz,Math.min(e,21)):n.bateu=!1,n.vy-=bv;let t=n.y,i=n.y+n.vy,r=Gg(n.x,n.z,n.y,e);i+e>r&&n.vy>0&&(i=Math.min(i,r-e),n.vy=0);let s=Ul(n.x,n.z,Math.max(t,i));i<=s||n.chao&&n.vy<=0&&i-s<1.9?(!n.chao&&n.vy<-.3&&n===we&&(kt.passo(2),Si=Math.max(Si,.1)),i=n.chao||n.hp<=0?t+(s-t)*.45:s,Math.abs(i-s)<.02&&(i=s),n.vy=0,n.chao=!0):n.chao=!1,n.y=i;let a=Math.hypot(n.vx,n.vz),o=a>.06&&n.chao&&n.hp>0;if(n.amp+=((o?1:0)-n.amp)*.2,o){let l=n.fase;n.fase+=Kn(.12+a*.13,0,.36),Math.floor(l/Math.PI)!==Math.floor(n.fase/Math.PI)&&kt.passo(n===we?1:Kn(.9-Math.hypot(n.x-we.x,n.z-we.z)/90,0,.8))}}var Cv=n=>{n.vy=n.def.jumpForce*.0635,n.chao=!1,n===we&&kt.pulo()},Rv=n=>n.def.speed*.165*(n.defende||n.carga>12?.35:n.mira?.55:1)*(n.dor>0?.75:1)*(n.def.falta.pernaE||n.def.falta.pernaD?.8:1);function jS(){for(let n=0;n<St.length;n++)for(let e=n+1;e<St.length;e++){let t=St[n],i=St[e];if(t.hp<=0||i.hp<=0||Math.abs(t.y-i.y)>12)continue;let r=i.x-t.x,s=i.z-t.z,a=Math.hypot(r,s)||.01;if(a<4.4){let o=(4.4-a)/2/a;to(t,-r*o,-s*o,14),to(i,r*o,s*o,14)}}}function QS(){ev();let n=we;if(n.hp<=0){n.vx*=.97,n.vz*=.97;return}if(jt.fase!=="jogo"){n.vx*=.7,n.vz*=.7,n.yaw=Ge.yaw,n.pitch=Ge.pitch;return}if(n.caido>0){n.carga=0;return}if(n.mira=de.mira&&n.recarga<=0&&!Cu(n),n.defende=de.defende&&n.chao&&n.gt<=0&&n.esq<=0,(de.forca||de.toqueForca)&&!n.defende)n.gt<=0&&n.cd<=0&&n.esq<=0&&(n.carga++,de.toqueForca=0);else if(n.carga>0){let o=n.carga>=30;n.carga=0,Fu(n,o?"forte":"extra")}if(de.esquiva){let o=Math.sin(Ge.yaw),l=Math.cos(Ge.yaw);Tp(n,o*de.mz-l*de.mx,l*de.mz+o*de.mx)&&(de.esquiva=0)}for(let o of["rasteira","agarrao"])de[o]&&Fu(n,o)&&(de[o]=0);if(n.esq>0){n.pitch=Ge.pitch;return}let e=Rv(n),t=Math.sin(Ge.yaw),i=Math.cos(Ge.yaw),r=n.chao?.28:.07;n.vx+=((t*de.mz-i*de.mx)*e-n.vx)*r,n.vz+=((i*de.mz+t*de.mx)*e-n.vz)*r,Math.hypot(n.vx,n.vz)<.01&&(n.vx=n.vz=0),n.yaw+=Or(Ge.yaw-n.yaw)*.6,n.pitch=Ge.pitch,de.pula&&n.chao&&(de.pula=0,Cv(n)),de.chuta&&n.gt<=0&&n.cd<=0&&(de.chuta=0,Fu(n)),de.granada&&(n.sp>=100?(de.granada=0,ku(Vn),Tv(n,Vn)):de.granada===7&&kn("A granada carrega acertando tiros")),de.recarrega&&(de.recarrega=0,zu(n)),de.troca&&(de.troca=0,VS(n));let s=de.tiro||ee.auto&&Gu;if(s&&n.gt<=0){ku(Vn);let o=Vn.clone();Lp(n,at.position,o,nt.set(n.x,at.position.y,n.z).sub(at.position).dot(o)+1.5)}let a=n.vx===0&&!s&&!n.mira;n.abaixa+=((a&&Qt-(n.ultimo||0)>90?.35:0)-n.abaixa)*.12,a||(n.ultimo=Qt)}var Dp={parado:{v:0,reage:1e9,erro:0,gira:.05,dano:0,pausa:60,bate:0,foge:0,defende:0,quebra:0,forte:0},facil:{v:.5,reage:46,erro:.085,gira:.05,dano:.28,pausa:60,bate:.02,foge:0,defende:0,quebra:0,forte:0},normal:{v:.68,reage:30,erro:.05,gira:.085,dano:.42,pausa:38,bate:.04,foge:.006,defende:.2,quebra:.2,forte:.15},dificil:{v:.9,reage:17,erro:.027,gira:.14,dano:.7,pausa:22,bate:.07,foge:.016,defende:.4,quebra:.6,forte:.3},brutal:{v:1.08,reage:9,erro:.018,gira:.2,dano:.95,pausa:14,bate:.11,foge:.03,defende:.55,quebra:.9,forte:.4}},Cp=()=>({alvo:null,ve:0,lado:Math.random()<.5?-1:1,troca:0,rajada:8,pausa:30,erro:Math.random()*99,preso:0,alerta:0,k:Math.random()*12|0,visto:!1}),Rp=new Map,ao={x:0,z:0};function gv(n){let e=Rp.get(n);return(!e||Qt-e.t>24)&&(e={t:Qt,f:Vg(n.x,n.z,e?.f)},Rp.set(n,e)),e.f}function ew(n){let e=Dp[ee.nivel],t=n.ia;if(n.hp<=0){n.vx*=.97,n.vz*=.97;return}if(jt.fase!=="jogo"){n.vx*=.8,n.vz*=.8;return}if((Qt+t.k)%10===0||!t.alvo||t.alvo.hp<=0){let g=1e9,b=null,x=!1;hi(n,nt);for(let _ of St){if(!mo(n,_)||_.hp<=0)continue;let T=Math.hypot(_.x-n.x,_.z-n.z),w=T<330&&Gs(nt,Ql(_,gt)),v=T+(w?0:130)-(t.alvo===_&&t.alerta>0?60:0);v<g&&(g=v,b=_,x=w)}t.alvo=b,t.visto=x}t.alerta>0&&t.alerta--;let i=t.alvo;if(!i){n.vx*=.8,n.vz*=.8;return}if(ee.nivel==="parado"){n.vx*=.8,n.vz*=.8,n.yaw+=Or(Math.atan2(i.x-n.x,i.z-n.z)-n.yaw)*.05,n.pitch*=.9,n.abaixa=.3;return}if(n.caido>0||n.esq>0){n.defende=!1,t.def=0;return}t.ve=t.visto?t.ve+1:Math.max(0,t.ve-2);let r=i.x-n.x,s=i.z-n.z,a=Math.hypot(r,s),o=zn[n.arma],l=Rv(n)*e.v*1.15,c=0,h=0,u=n.hp<n.maxHp*.35&&Js.filter(g=>g.t<=0).sort((g,b)=>Math.hypot(g.x-n.x,g.z-n.z)-Math.hypot(b.x-n.x,b.z-n.z))[0];if(--t.troca<=0&&(t.troca=35+Math.random()*70,t.lado=Math.random()<.18?0:-t.lado||1),u&&Math.hypot(u.x-n.x,u.z-n.z)<190)$d(gv(u),n.x,n.z,ao),c=ao.x,h=ao.z;else if(!t.visto||a>o.ideal*1.5)$d(gv(i),n.x,n.z,ao),c=ao.x,h=ao.z,t.visto&&(c+=s/a*t.lado*.5,h-=r/a*t.lado*.5);else{let g=a<o.ideal*.55?-.8:a>o.ideal?.6:0;c=r/a*g+s/a*t.lado,h=s/a*g-r/a*t.lado}let f=Math.hypot(c,h)||1;c/=f,h/=f,n.vx+=(c*l-n.vx)*.16,n.vz+=(h*l-n.vz)*.16,n.bateu?(++t.preso===14&&(t.lado=-t.lado||1),t.preso>26&&n.chao&&(Cv(n),t.preso=0)):t.preso>0&&t.preso--;let d=e.erro*(1+Math.min(1,Math.hypot(i.vx,i.vz))*.8)*(t.ve<90?1.5-t.ve/180:1);t.erro+=.035;let p=Math.atan2(r,s),y=0;if(t.visto?(Ql(i,gt),hi(n,nt),y=Math.atan2(gt.y+.4-nt.y,a),p+=Math.sin(t.erro)*d+Math.sin(t.erro*2.7)*d*.5,y+=Math.cos(t.erro*1.3)*d*.6):t.alerta<=0&&(p=Math.atan2(c,h)),n.yaw+=Or(p-n.yaw)*e.gira*(t.visto?1.6:1),n.pitch+=(y-n.pitch)*e.gira*1.6,n.mira=!1,n.abaixa+=((t.visto?0:.3)-n.abaixa)*.1,!t.visto){n.pente[n.arma]<o.pente*.5&&zu(n);return}if(Math.abs(Or(Math.atan2(-r,-s)-i.yaw))<.12&&i.coice>.4&&Math.random()<e.foge){Tp(n,s/a*(t.lado||1),-r/a*(t.lado||1));return}if(i.gt>0&&a<17&&t.viu!==i.gt+Qt&&(Math.random()<e.defende&&(i.golpe==="rasteira"||i.golpe==="agarrao"?Tp(n,-r,-s):t.def=18),t.viu=i.gt+Qt),t.def=Math.max(0,(t.def||0)-1),n.defende=t.def>0&&n.chao&&n.gt<=0,!n.defende){if(a<13&&i.caido<=0&&Math.random()<e.bate*(i.defende?2:1)){let g=Math.random();Fu(n,i.defende&&g<e.quebra?g<e.quebra/2?"rasteira":"agarrao":g<e.forte?Math.random()<.5?"forte":Math.random()<.5?"rasteira":"agarrao":"extra")}if(!(i.caido>0&&ee.nivel!=="brutal"&&ee.nivel!=="dificil")&&(n.sp>=100&&a>45&&a<120&&Math.random()<.012&&t.ve>e.reage&&(bi.set(Math.sin(n.yaw),Kn(a/260,.05,.5),Math.cos(n.yaw)),Tv(n,bi.normalize())),!(t.ve<e.reage||n.gt>0||Math.abs(Or(Math.atan2(r,s)-n.yaw))>.32))){if(t.pausa>0){t.pausa--;return}hi(n,nt),Vn.set(Math.sin(n.yaw)*Math.cos(n.pitch),Math.sin(n.pitch),Math.cos(n.yaw)*Math.cos(n.pitch)),Lp(n,nt.clone(),Vn.clone(),0)&&--t.rajada<=0&&(t.rajada=o.cad>20?1:3+(Math.random()*7|0),t.pausa=e.pausa*(.6+Math.random()*.9))}}}var vv=n=>n===1?"1 abate":n+" abates",tw={sobrevivencia:"Sobreviv\xEAncia",duelo:"Duelo 1 contra 1",todos:"Todos contra todos"},nw={sobrevivencia:"Ondas de rivais cada vez mais fortes. Aguente o m\xE1ximo que puder.",duelo:"Voc\xEA contra o Rival (P2). Vence quem ganhar 3 rounds.",todos:"Quatro na arena, cada um por si. Vence quem fizer 10 abates."},xv=()=>zS(["fuzil","sub","sub","escopeta","fuzil","precisao","pistola"]);function Ys(n,e="",t=110){Ae("anuncio").innerHTML="";let i=document.createElement("strong");i.textContent=n,Ae("anuncio").append(i,e),Ae("anuncio").classList.add("ver"),Pp=t}var Pp=0;function iw(n){let e={modo:n,fase:"espera",conta:100,onda:0,faltam:0,abates:0,tempo:0,rounds:[0,0],depois:0,acao:null},t=(h,u)=>{e.depois=h,e.acao=u},i=()=>St.filter(h=>h!==we),r=h=>Math.atan2(-h.x,-h.z),s=(h,u)=>{Nu(we,h,u,r({x:h,z:u})),Ge.yaw=we.yaw,Ge.pitch=-.04},a=h=>{let u=Zd(St.filter(f=>f!==h&&f.hp>0&&f.time!==h.time),n==="todos"?110:130);h.arma=xv(),h.outra="pistola",h.ia=Cp(),Nu(h,u.x,u.z,r(u))},o=()=>{e.onda++,e.faltam=2+e.onda,e.fase="jogo",Ys("Onda "+e.onda,`${e.faltam} rivais`),kt.gongo(),e.onda>1&&(we.hp=Math.min(we.maxHp,we.hp+we.maxHp*.4));let h=Math.min(3,e.faltam,1+e.onda);i().forEach((u,f)=>{u.hp=0,u.h3.root.visible=!1,f<h&&l(u)})},l=h=>{e.faltam<=0||(e.faltam--,h.maxHp=Math.round(h.def.maxHp*Math.min(1.5,.45+e.onda*.07)),h.dano=Dp[ee.nivel].dano*Math.min(1.4,.65+e.onda*.06),a(h))},c=()=>{Br.forEach(f=>(li.remove(f.m),f.m.material.dispose())),Br=[],ci.limpa();let h=Math.random()<.5?1:-1;s(-h*8,h*185);let u=i()[0];u.arma=xv(),u.ia=Cp(),Nu(u,h*8,-h*185,r({x:h*8,z:-h*185})),e.fase="espera",e.conta=90,Ys("Round "+(e.rounds[0]+e.rounds[1]+1),`${e.rounds[0]} a ${e.rounds[1]}`,90)};return e.comeca=()=>{n==="duelo"?c():(s(n==="todos"?185:-8,n==="todos"?-20:185),n==="todos"?(i().forEach(a),Ys("Todos contra todos","Primeiro a 10 abates")):(i().forEach(h=>{h.hp=0,h.h3.root.visible=!1}),Ys("Prepare-se","Sobreviva \xE0s ondas")))},e.caiu=(h,u)=>{if(n==="sobrevivencia"){if(h===we){e.fase="fim";let f=e.onda>ee.recorde;f&&(ee.recorde=e.onda,Kt()),t(130,()=>Ap(!1,`Voc\xEA chegou \xE0 onda ${e.onda}`,f?"Novo recorde!":`Recorde: onda ${ee.recorde}`));return}e.abates++,h.volta=e.faltam>0?110:0,e.faltam<=0&&i().every(f=>f.hp<=0&&!f.volta)&&(e.fase="entre",Ys("Onda vencida","A pr\xF3xima j\xE1 vem"),t(210,o))}else if(n==="duelo"){let f=h===we?1:0;e.rounds[f]++,e.fase="entre";let d=f?i()[0]:we,p=e.rounds[f]>=3;p&&(e.fase="fim",setTimeout(()=>{jt===e&&(d.vence=!0,po(d),d.semArma=!0,po(d))},900)),Ys(f?"Voc\xEA caiu":"Rival eliminado",`${e.rounds[0]} a ${e.rounds[1]}`),t(p?230:170,()=>p?Ap(!f,`${d.def.nome} venceu!`,`${e.rounds[0]} a ${e.rounds[1]}`):c())}else{if(u&&u.abates>=10){e.fase="fim",t(150,()=>{let f=[...St].sort((d,p)=>p.abates-d.abates);Ap(u===we,`${u.def.nome} venceu!`,f.map(d=>`${d.def.nome}: ${d.abates}`).join(" \xB7 "))});return}h.volta=150,h===we&&Ys("Voc\xEA caiu","Voltando em instantes",120)}},e.passo=()=>{if(e.tempo++,e.depois>0&&--e.depois===0){let h=e.acao;e.acao=null,h();return}if(e.fase==="espera"&&--e.conta<=0&&(n==="sobrevivencia"?o():(e.fase="jogo",kt.gongo())),e.fase==="jogo"){for(let h of St)if(h.volta>0&&--h.volta===0)if(n==="sobrevivencia")l(h);else if(h===we){let u=Zd(St.filter(f=>f!==we&&f.hp>0));s(u.x,u.z)}else a(h)}},e.placar=()=>n==="sobrevivencia"?e.onda?[`Onda ${Math.max(1,e.onda)}`,`${e.faltam+i().filter(h=>h.hp>0).length} restantes \xB7 ${vv(e.abates)}`]:["Sobreviv\xEAncia","Prepare-se"]:n==="duelo"?[`${e.rounds[0]} \xD7 ${e.rounds[1]}`,"Primeiro a 3"]:[vv(we.abates),`L\xEDder: ${Math.max(...St.map(h=>h.abates))} de 10`],e}var Pv=()=>new Promise(n=>{let e=!1,t=()=>{e||(e=!0,n())};requestAnimationFrame(()=>setTimeout(t,0)),setTimeout(t,120)});async function Uu(){if(ot==="monta")return;Fr(),Yi("monta"),rw();let n=ee.modo,e=n==="duelo"?["p1","p2"]:["p1","p2","b1","b2"],t=ee.elenco.filter(r=>r.nome!==ee.p1.nome&&r.nome!==ee.p2.nome).sort(()=>Math.random()-.5),i={p1:ee.p1,p2:ee.p2,b1:us.b1?JSON.parse(us.b1):t[0]||ee.p2,b2:us.b2?JSON.parse(us.b2):t[1]||t[0]||ee.p1};for(let r=0;r<e.length;r++)Ae("carga-txt").textContent=`Preparando a arena\u2026 ${r+1} de ${e.length}`,await Pv(),jl(e[r],i[e[r]]);for(let r in Mn)Mn[r].root.visible=!1;St=e.map((r,s)=>wv(r,i[r],{time:s===0?0:n==="todos"?s:1,dano:s?Dp[ee.nivel].dano:1,ia:s?Cp():null})),we=St[0],we.arma=ee.arma,we.outra="pistola",Rp.clear(),$i=[],Br.forEach(r=>(li.remove(r.m),r.m.material.dispose())),Br=[],ci.limpa(),Js.forEach(r=>{r.t=0,r.g.visible=!0}),Ae("noticias").replaceChildren(),ec=0,jt=iw(n),jt.comeca(),St.forEach(r=>Ip(r,!0)),kl(),Nv(1);for(let r of St)r.h3.root.visible=!0;try{hr.compile(li,at)}catch{}for(let r of St)r.hp<=0&&(r.h3.root.visible=!1);if(Yi("jogo"),!de.toque)try{Ur.requestPointerLock()?.catch?.(()=>{})}catch{}}function Ap(n,e,t){Ae("fim-t").textContent=e,Ae("fim-s").textContent=t,Ae("fim-c").textContent=n?"Vit\xF3ria":jt.modo==="sobrevivencia"?"Fim de jogo":"Derrota",Yi("fim"),document.pointerLockElement&&document.exitPointerLock()}function qu(n){ot==="jogo"?(Yi("pausa"),document.pointerLockElement&&document.exitPointerLock()):ot==="pausa"&&!n&&Iv()}function Iv(){if(Yi("jogo"),!de.toque)try{Ur.requestPointerLock()?.catch?.(()=>{})}catch{}}async function rw(){if(!de.toque)return;let n=$s?parent:window;try{!n.document.fullscreenElement&&!n.matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches&&await n.document.documentElement.requestFullscreen?.({navigationUI:"hide"})}catch{}try{await n.screen.orientation?.lock?.("landscape")}catch{}}function Yi(n){let e=ot;ot=n,document.body.dataset.tela=n,kl(),(n==="menu"||n==="editor")&&(jt=null,Br.forEach(t=>(li.remove(t.m),t.m.material.dispose())),Br=[],Js.forEach(t=>t.g.visible=!1),$i=[],ci.limpa(),Vu()),e==="editor"&&n!=="editor"&&(_p(),ee.lado="p1",Kt(),Vu()),n==="editor"&&xp(),n==="menu"&&fo(),Np(),Lv(n==="jogo")}var Kl=null;async function Lv(n){try{n?Kl||=await navigator.wakeLock?.request("screen"):(await Kl?.release(),Kl=null)}catch{Kl=null}}document.addEventListener("visibilitychange",()=>{document.hidden&&(ot==="jogo"&&qu(!0),Kl=null)});var ku=n=>n.set(Math.sin(Ge.yaw)*Math.cos(Ge.pitch),Math.sin(Ge.pitch),Math.cos(Ge.yaw)*Math.cos(Ge.pitch)),Gu=null,ec=0,Zs=null;function Dv(n){let e=Ge.zoom,t=ee.sens/Math.max(1,e*.85);Gu=null;let i=null,r=de.toque?.085/e:.03;if(jt&&we.hp>0){ku(Vn);for(let s of St){if(!mo(we,s)||s.hp<=0)continue;Ql(s,nt),gt.subVectors(nt,at.position);let a=gt.length();gt.divideScalar(a);let o=Math.acos(Kn(gt.dot(Vn),-1,1)),l=Math.max(0,o-3/a);l<r&&a<340&&Gs(hi(we,bi),nt)&&(r=l,i={q:s,p:nt.clone(),d:a})}if(i&&Av(i.q,at.position,Vn,900)&&(Gu=i.q),i&&ee.assist&&de.toque&&(t*=.62,de.tiro||de.mira||de.dx||de.dy)){gt.subVectors(i.p,at.position);let s=Math.min(1,n/16)*(de.tiro?.075:.035);Ge.yaw+=Or(Math.atan2(gt.x,gt.z)-Ge.yaw)*s,Ge.pitch+=(Math.atan2(gt.y,Math.hypot(gt.x,gt.z))-Ge.pitch)*s}}Ge.yaw=Or(Ge.yaw-de.dx*t),Ge.pitch=Kn(Ge.pitch-de.dy*t,-1.1,1.1),de.dx=de.dy=0}function Nv(n){let e=we,t=zn[e.arma],i=e.mira&&e.hp>0,r=i&&e.arma==="precisao",s=e.h3.height;Ge.zoom+=((i?t.zoom:1)-Ge.zoom)*(n===1?1:.22),Ge.lado+=((i?4:4.4)-Ge.lado)*n;let a=e.hp<=0?34:i?15.5:24;ku(Vn),nt.set(e.x,e.y+s*(e.hp<=0?.6:.95),e.z);let o=-Math.cos(Ge.yaw),l=Math.sin(Ge.yaw);gt.set(o,0,l);let c=ks(nt,gt,Ge.lado+1.2),h=Math.min(Ge.lado,c.t-1.2);bi.copy(nt).addScaledVector(gt,h),gt.copy(Vn).negate(),c=ks(bi,gt,a+1.4);let u=Math.max(1.5,Math.min(a,c.t-1.4));Ge.dist=u<Ge.dist?u:Ge.dist+(u-Ge.dist)*(n===1?1:.12),r&&Ge.zoom>2.6?hi(e,at.position).addScaledVector(Vn,1.5):at.position.copy(bi).addScaledVector(Vn,-Ge.dist),at.position.y=Math.max(.8,at.position.y);let f=kS.matches?0:Si;at.position.x+=(Math.random()-.5)*f,at.position.y+=(Math.random()-.5)*f,at.lookAt(gt.copy(at.position).add(Vn));let d=at.aspect<1?78:60,p=2*Math.atan(Math.tan(d*Math.PI/360)/Ge.zoom)*180/Math.PI;Math.abs(at.fov-p)>.01&&(at.fov=p,at.updateProjectionMatrix());let y=r&&Ge.zoom>2.6;document.body.classList.toggle("luneta",y),e.h3.root.visible=!y&&Ge.dist>5}function Vu(){for(let e in Mn)Mn[e].root.visible=!1;let n=ot==="editor"?ee.lado:"p1";Mn[n]&&(ho=wv(n,ee[n],{y:mn,arma:ee.arma,abaixa:.55}),Mn[n].root.visible=!0)}var ho=null,Ou="parado";function sw(){let n=ho;if(n)if(n.def=ee[n.corpo],n.arma=ee.arma,n.semArma=ot==="editor"&&Ou==="parado",n.yaw=0,n.pitch=0,po(n),ot==="editor"&&yp(),n.gt>0&&n.gt--,n.coice*=.78,n.semArma&&n.gt<=0){let e=n.h3,t={...pn.parado,hipH:.985+Math.sin(Qt*.05)*.002,chestYaw:Math.sin(Qt*.025)*1.2},i=n.def.falta;if(i.pernaE&&i.pernaD)t.hipH=i.pernaE>1&&i.pernaD>1?.02:.46,t.pEH=t.pDH=0;else if(i.pernaE||i.pernaD){let r=i.pernaE?"pD":"pE";t[r+"F"]=0,t[r+"L"]*=.35}n.pose=n.pose?Gi(n.pose,t,.2):t,e.golpeAtual={},e.pose(n.pose,!1,Qt/60,0),e.root.position.set(0,mn-e.floor,0),e.root.rotation.y=0,e.skinMat.userData.u.uDano.value=0}else Ip(n)}var _v={};function qi(n,e,t){if(_v[n]===e)return;_v[n]=e;let i=Ae(n);t?i.style.transform=`scaleX(${e})`:i.textContent=e}var Hu=0;function aw(n){let e=Ae("acerto");e.className=n,Hu=n==="fim"?22:11}function ow(n,e,t,i,r){let s=document.createElement("div");s.className=i?"bom":r?"ruim":"";let a=document.createElement("b"),o=document.createElement("b"),l=document.createElement("span");for(a.textContent=n,o.textContent=e,l.textContent=t,s.append(...n?[a]:[],l,o),Ae("noticias").append(s);Ae("noticias").children.length>4;)Ae("noticias").firstChild.remove();setTimeout(()=>s.remove(),5200)}var Ep=new Map;function lw(){let n=we,e=zn[n.arma];qi("eu-nome",n.def.nome),qi("eu-num",String(Math.ceil(n.hp))),qi("eu-hp",n.hp/n.maxHp,1),qi("eu-ras",n.rastro/n.maxHp,1),qi("eu-sp",n.sp/100,1),Ae("eu-sp").classList.toggle("cheio",n.sp>=100),Ae("bt-granada").classList.toggle("pronta",n.sp>=100),Ae("bt-granada").style.setProperty("--c",n.sp+"%");let t=n.hp>0&&St.some(l=>l!==n&&l.hp>0&&mo(n,l)&&Math.hypot(l.x-n.x,l.z-n.z)<24);Ae("bt-agarrao").classList.toggle("perto",t),Ae("bt-forca").style.setProperty("--c",Kn((n.carga-8)/22*100,0,100)+"%"),qi("arma-nome",e.nome),qi("arma-bala",n.recarga>0?"\xB7\xB7\xB7":String(n.pente[n.arma])),qi("arma-pente","/ "+e.pente),qi("arma-outra",zn[n.outra].nome),Ae("recarga").style.width=n.recarga>0?`${(1-n.recarga/e.recarga)*100}%`:"0",Ae("bt-mira").classList.toggle("ativa",de.mira);let[i,r]=jt.placar();qi("placar-t",i),qi("placar-s",r);let s=n.hp>0?Kn(Math.tan(Ev(n))/Math.tan(at.fov*Math.PI/360)*(Ur.clientHeight/2),3,90):0;Ae("mirinha").style.setProperty("--g",s.toFixed(1)+"px"),Ae("mirinha").classList.toggle("alvo",!!Gu),Ae("mirinha").hidden=n.hp<=0,Ae("acerto").style.opacity=Hu>0?1:0,Ae("dor").style.opacity=Math.max(ec*.85,n.hp>0&&n.hp<n.maxHp*.3?.3+Math.sin(Qt*.1)*.12:0);let a=Ae("seta");if(Zs?.v>0){let l=Or(Ge.yaw-Math.atan2(Zs.x-n.x,Zs.z-n.z));a.style.opacity=Math.min(1,Zs.v/20),a.style.transform=`rotate(${l}rad)`}else a.style.opacity=0;for(let l of St){if(l===n)continue;let c=Ep.get(l.corpo);c||(c=document.createElement("div"),c.className="etq",c.innerHTML="<span></span><i><b></b></i>",Ae("danos").before(c),Ep.set(l.corpo,c)),hi(l,nt).y+=2.6,((Qt+l.fase0*2|0)%8===0||l.vista===void 0)&&(l.vista=l.hp>0&&Gs(at.position,hi(l,gt))),nt.project(at);let h=l.vista&&l.hp>0&&nt.z<1&&Math.abs(nt.x)<1.1;c.hidden=!h,h&&(c.firstChild.textContent=l.def.nome,c.style.transform=`translate(${(nt.x*.5+.5)*Ur.clientWidth}px,${(.5-nt.y*.5)*Ur.clientHeight}px) translate(-50%,-100%)`,c.lastChild.firstChild.style.width=l.hp/l.maxHp*100+"%")}for(let[l,c]of Ep)St.some(h=>h.corpo===l)||(c.hidden=!0);let o=Ae("danos");for(;o.children.length<$i.length;)o.append(document.createElement("b"));for(;o.children.length>$i.length;)o.lastChild.remove();$i.forEach((l,c)=>{let h=o.children[c];nt.copy(l.p).project(at),h.textContent=l.t,h.className=l.m?"msg":l.c?"cab":"",h.style.transform=`translate(${(nt.x*.5+.5)*Ur.clientWidth}px,${(.5-nt.y*.5)*Ur.clientHeight}px) translate(-50%,-50%)`,h.style.opacity=nt.z<1?Math.min(1,l.v/18):0}),cw()}var oo=null,Fv=Ae("radar"),Ut=Fv.getContext("2d");function cw(){if(!oo){oo=document.createElement("canvas"),oo.width=oo.height=420;let i=oo.getContext("2d");i.fillStyle="rgba(20,26,36,.55)",i.fillRect(0,0,420,420);for(let r of Nr)r.y0>1||(i.fillStyle=r.y1>12?"#aeb9c8":"#77859a",i.fillRect(r.x0+on,r.z0+on,r.x1-r.x0,r.z1-r.z0))}let n=Fv.width,e=n/2,t=e/105;Ut.clearRect(0,0,n,n),Ut.save(),Ut.beginPath(),Ut.arc(e,e,e-1,0,7),Ut.clip(),Ut.fillStyle="rgba(8,11,17,.6)",Ut.fillRect(0,0,n,n),Ut.translate(e,e),Ut.rotate(Ge.yaw+Math.PI),Ut.scale(t,t),Ut.drawImage(oo,-on-we.x,-on-we.z);for(let i of Js)i.g.visible&&(Ut.fillStyle="#4ade80",Ut.fillRect(i.x-we.x-4,i.z-we.z-4,8,8));for(let i of St)i===we||i.hp<=0||!(i.vista||Qt-(i.ultimoTiro||-999)<60||jt.modo==="sobrevivencia")||(Ut.fillStyle="#ff4d4d",Ut.beginPath(),Ut.arc(i.x-we.x,i.z-we.z,5.5,0,7),Ut.fill());Ut.restore(),Ut.fillStyle="#fde047",Ut.beginPath(),Ut.moveTo(e,e-8),Ut.lineTo(e+6,e+6),Ut.lineTo(e-6,e+6),Ut.fill()}function fo(){let n=(a,o,l,c)=>Ae(a).replaceChildren(...Object.entries(o).map(([h,u])=>{let f=document.createElement("button");return f.textContent=u,f.setAttribute("aria-pressed",ee[l]===h),f.onclick=()=>{ee[l]=h,Kt(),fo(),c&&kt.pronto()},f}));n("m-modo",tw,"modo"),n("m-nivel",{parado:"Treino",facil:"F\xE1cil",normal:"Normal",dificil:"Dif\xEDcil",brutal:"Muito dif\xEDcil"},"nivel"),n("m-arma",Object.fromEntries(yu.map(a=>[a,zn[a].nome])),"arma",1),Ae("m-dica").textContent=nw[ee.modo]+(ee.modo==="sobrevivencia"&&ee.recorde?` Recorde: onda ${ee.recorde}.`:"");let e=zn[ee.arma];Ae("m-num").replaceChildren(...[["Dano",e.dano*e.bala/90],["Cad\xEAncia",5/e.cad],["Alcance",e.longe/600],["Pente",e.pente/34]].map(([a,o])=>{let l=document.createElement("div");return l.innerHTML=`<span>${a}</span><i><b style="width:${Kn(o,.06,1)*100}%"></b></i>`,l})),Ae("m-nome").textContent=ee.p1.nome;let t=Ae("m-elenco"),i=ee.elenco.some(a=>a.id===ee.p1.id);t.replaceChildren(...i?[]:[new Option(ee.p1.nome,"")],...ee.elenco.map(a=>new Option(a.nome,a.id))),t.value=i?ee.p1.id:"";let r=Ae("m-rival"),s=ee.elenco.some(a=>a.id===ee.p2.id);r.replaceChildren(...s?[]:[new Option(ee.p2.nome,"")],...ee.elenco.map(a=>new Option(a.nome,a.id))),r.value=s?ee.p2.id:"",Ae("m-rival-l").hidden=ee.modo!=="duelo"}function yv(){document.querySelectorAll("[data-op]").forEach(n=>{let e=n.dataset.op;n.type==="checkbox"?n.checked=ee[e]:n.value=ee[e]})}function Np(){let n=innerWidth,e=innerHeight;!n||!e||(hr.setPixelRatio(Sv*uo),hr.setSize(n,e,!1),at.aspect=n/e,at.clearViewOffset(),(ot==="menu"||ot==="editor"||ot==="carga")&&(at.fov=n<e?ot==="editor"?50:42:26,n>=e?at.setViewOffset(n,e,Math.round(n*(ot==="editor"?.23:-.24)),0,n,e):at.setViewOffset(n,e,0,Math.round(e*.24),n,e)),at.updateProjectionMatrix())}function Uv(){if(Qt++,Si*=.86,ec*=.95,Hu>0&&Hu--,Zs&&Zs.v--,Pp>0&&--Pp===0&&Ae("anuncio").classList.remove("ver"),ot==="menu"||ot==="editor"){sw();return}if(!(ot!=="jogo"&&ot!=="fim"||!jt)&&!(ot==="jogo"&&(jt.passo(),ot!=="jogo"))){QS();for(let n of St)n.ia&&n.h3.root.visible&&ew(n);jS();for(let n of St)n!==we&&!n.h3.root.visible||(KS(n),Ip(n),n!==we&&n.hp<=0&&jt.modo==="sobrevivencia"&&Qt-n.morreu>100&&(n.h3.root.visible=!1));$S(),JS(),ci.passo((n,e,t)=>Ul(n,e,t,.1)),$i.forEach(n=>{n.v--,n.p.y+=.05}),$i=$i.filter(n=>n.v>0),Nv(.2)}}var Wu=0,Bu=0,Du=16,Mv=0;function Ov(){if(ot==="menu"||ot==="editor"||ot==="monta"&&!jt){if(ot==="menu"){Gt.a=.42+Math.sin(Qt*.004)*.35,Gt.b=.05;let n=Mn.p1.height;Gt.d=Math.max(46,n*2.75),Gt.y=Math.max(8.4,n*.5)}Mp(at);for(let n in Mn)op(Mn[n],0)}else if(jt)for(let n of St)op(n.h3,n===we?uo<.8?1:0:Math.hypot(n.x-at.position.x,n.z-at.position.z)*(1/Ge.zoom)>(uo<.8?25:55)?1:0);lo.segue(jt&&we?we:{x:0,z:0}),hr.render(li,at),jt&&we&&(ot==="jogo"||ot==="fim")&&lw()}function Bv(n){requestAnimationFrame(Bv);let e=n-Wu;if(Wu=n,document.hidden||window.__oculto||ot==="carga")return;let t=Kn(e,0,100);for(ot==="jogo"&&Dv(t),Bu+=t;Bu>=pv;)Uv(),Bu-=pv;Ov(),e<200&&ot==="jogo"&&(Du=Du*.95+e*.05,++Mv>90&&!window.__fixo&&Du>24&&uo>.45&&(uo*=.84,Mv=0,Du=16,uo<.8&&lo.sol.shadow.mapSize.x>1024&&(lo.sol.shadow.mapSize.set(1024,1024),lo.sol.shadow.map?.dispose(),lo.sol.shadow.map=null),Np()))}function hw(){let n=(r,s)=>Ae(r).addEventListener("click",a=>{a.currentTarget.blur(),Fr(),s()});n("jogar",Uu),n("m-editar",()=>{ee.lado="p1",Yi("editor")}),n("ed-volta",()=>Yi("menu")),n("m-opcoes",()=>{yv(),Ae("opcoes").showModal()}),n("p-opcoes",()=>{yv(),Ae("opcoes").showModal()}),n("op-fecha",()=>Ae("opcoes").close()),n("p-continua",Iv),n("p-sai",()=>Yi("menu")),n("p-reinicia",Uu),n("f-denovo",Uu),n("f-menu",()=>Yi("menu")),n("bt-pausa",()=>qu()),n("m-sorteio",()=>{ee.lado="p1",Sp(),fo()}),Ae("m-elenco").onchange=r=>{let s=ee.elenco.find(a=>a.id===r.target.value);s&&(ee.p1=structuredClone(s),jl("p1"),Vu(),Kt(),fo())},Ae("m-rival").onchange=r=>{let s=ee.elenco.find(a=>a.id===r.target.value);s&&(ee.p2=structuredClone(s),Kt(),fo())},document.querySelectorAll("[data-op]").forEach(r=>r.addEventListener("input",()=>{ee[r.dataset.op]=r.type==="checkbox"?r.checked:+r.value,r.dataset.op==="sangue"&&!ee.sangue&&ci.limpa(),Kt()})),Ae("pose").addEventListener("click",r=>{Ou=Ou==="parado"?"arma":"parado",r.currentTarget.textContent=Ou==="parado"?"Ver com arma":"Ver sem arma"}),document.querySelectorAll("[data-golpe]").forEach(r=>r.addEventListener("click",()=>{ho.gt>0||(ho.golpe=r.dataset.golpe,ho.gt=lr[ho.golpe].t)}));let e=$s&&parent.__convite||null;if(e&&(Ae("instalar").hidden=!1),($s?parent:window).addEventListener("beforeinstallprompt",r=>{r.preventDefault(),e=r,Ae("instalar").hidden=!1}),$s){for(let r of["trocar-jogo","p-trocar"])Ae(r).hidden=!1;n("trocar-jogo",()=>parent.__trocaJogo("luta")),n("p-trocar",()=>parent.__trocaJogo("luta"))}let t=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,i=matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches||navigator.standalone;t&&!i&&(Ae("instalar").hidden=!1),n("instalar",async()=>{e?(e.prompt(),await e.userChoice,e=null,Ae("instalar").hidden=!0):Ae("ajuda-ios").showModal()}),n("ios-fecha",()=>Ae("ajuda-ios").close()),($s?parent:window).addEventListener("appinstalled",()=>Ae("instalar").hidden=!0),addEventListener("resize",Np),!$s&&"serviceWorker"in navigator&&location.protocol.startsWith("http")&&navigator.serviceWorker.register("./service-worker.js").catch(()=>{})}async function uw(){try{hr=new ru({canvas:Ur,preserveDrawingBuffer:!!window.__fixo,antialias:Sv<2,powerPreference:"high-performance"})}catch{Ae("carga-txt").textContent="Este aparelho ou navegador n\xE3o consegue mostrar 3D (WebGL desligado). Tente no Chrome atualizado.";return}hr.toneMapping=dl,hr.toneMappingExposure=.92,hr.shadowMap.enabled=!0,li=new ys,at=new Tn(60,16/9,.5,2e3),lo=zg(li,hr),ci=jg(li),ZS(),$g(),li.add(Wi),document.body.classList.toggle("toque",de.toque),await Pv(),jl("p1"),bp({gente:Mn,canvas:Ur,cam:at,editando:()=>ot==="editor",monta:n=>{(n==="p1"||ot==="editor")&&jl(n)},mostra:Vu}),Qg({jogando:()=>ot==="jogo",pausa:qu}),hw(),Yi("menu"),Wu=performance.now(),requestAnimationFrame(Bv),$s&&parent.__pronto?.("tiro")}window.__ativo=n=>{if(window.__oculto=!n,kl(),!n){ot==="jogo"&&qu(!0),document.pointerLockElement&&document.exitPointerLock(),Lv(!1);return}Wu=performance.now(),Bu=0,ep()&&ot==="menu"&&fo()};window.__tiro={est:ee,gente:Mn,ent:de,olho:Ge,pulso:ss,passo:Uv,desenha:Ov,olha:Dv,comeca:Uu,vaiPara:Yi,monta:jl,get tela(){return ot},get partida(){return jt},get eu(){return we},get vivos(){return St},get R(){return hr},get cam(){return at},get kits(){return Js},fere:Xu,nasce:Nu,livre:Gs,peito:Ql,cabeca:hi,atira:Lp,Ed:wp};requestAnimationFrame(()=>setTimeout(uw,30));})();
