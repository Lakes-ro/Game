(()=>{var op=0,Au=1,lp=2;var ns=1,cp=2,ca=3,Di=0,Xt=1,sn=2,is=0,ha=1,rs=2,Ru=3,Cu=4,hp=5;var ss=100,up=101,dp=102,fp=103,pp=104,mp=200,gp=201,xp=202,_p=203,Pu=204,Iu=205,vp=206,yp=207,Mp=208,Sp=209,bp=210,Ep=211,wp=212,Tp=213,Ap=214,Vl=0,Wl=1,Xl=2,Xs=3,ql=4,Yl=5,Zl=6,Jl=7,Sc=0,Rp=1,Cp=2,Li=0,Du=1,Lu=2,Nu=3,Io=4,Fu=5,Uu=6,Ou=7,uu="attached",Pp="detached",Bu=300,as=301,ua=302,bc=303,Ec=304,qr=1e3,Ci=1001,$l=1002,jt=1003,Ip=1004;var Do=1005;var Wt=1006,wc=1007;var _i=1008;var Ln=1009,zu=1010,ku=1011,da=1012,Tc=1013,vi=1014,Vn=1015,yi=1016,Ac=1017,Rc=1018,os=1020,Hu=35902,Gu=35899,Vu=1021,Wu=1022,jn=1023,$i=1026,tr=1027,Cc=1028,Pc=1029,Ar=1030,Ic=1031;var Dc=1033,Lo=33776,No=33777,Fo=33778,Uo=33779,Lc=35840,Nc=35841,Fc=35842,Uc=35843,Oc=36196,Bc=37492,zc=37496,kc=37488,Hc=37489,Oo=37490,Gc=37491,Vc=37808,Wc=37809,Xc=37810,qc=37811,Yc=37812,Zc=37813,Jc=37814,$c=37815,Kc=37816,Qc=37817,jc=37818,eh=37819,th=37820,nh=37821,ih=36492,rh=36494,sh=36495,ah=36283,oh=36284,Bo=36285,lh=36286;var Za=2300,Kl=2301,kl=2302,du=2303,fu=2400,pu=2401,mu=2402;var Dp=3200;var zo=0,Lp=1,Mi="",Qt="srgb",Ja="srgb-linear",$a="linear",ft="srgb";var Hl=7680;var Np=519,Fp=512,Up=513,Op=514,Xu=515,Bp=516,zp=517,qu=518,Yu=519,Zu=35044;var Ju="300 es",$n=2e3,qs=2001;function H0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function G0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ys(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function kp(){let n=Ys("canvas");return n.style.display="block",n}var xf={},Zs=null;function Ka(...n){let e="THREE."+n.shift();Zs?Zs("log",e,...n):console.log(e,...n)}function Hp(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ze(...n){n=Hp(n);let e="THREE."+n.shift();if(Zs)Zs("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function He(...n){n=Hp(n);let e="THREE."+n.shift();if(Zs)Zs("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Xr(...n){let e=n.join(" ");e in xf||(xf[e]=!0,ze(...n))}function Gp(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Vp={[Vl]:Vl,[Xl]:Zl,[ql]:ql,[Xs]:Yl,[Wl]:Wl,[Zl]:Xl,[Jl]:Jl,[Yl]:Xs},Pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Oh=Math.PI/180,Qa=180/Math.PI;function nr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]).toLowerCase()}function tt(n,e,t){return Math.max(e,Math.min(t,n))}function V0(n,e){return(n%e+e)%e}function Bh(n,e,t){return(1-t)*n+t*e}function Wp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ch(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Xp(n,e){if(e.constructor===Float32Array)return n;let t=ch(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function qp(n,e){if(e.constructor===Float32Array)return n;let t=ch(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var td=class td{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};td.prototype.isVector2=!0;var Se=td,pn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],d=s[a+0],f=s[a+1],p=s[a+2],v=s[a+3];if(u!==v||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*v;m<0&&(d=-d,f=-f,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){let M=Math.acos(m),y=Math.sin(M);g=Math.sin(g*M)/y,o=Math.sin(o*M)/y,l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+v*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+v*o;let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=s[a],d=s[a+1],f=s[a+2],p=s[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),u=o(s/2),d=l(i/2),f=l(r/2),p=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-r*o,this._w=a*h-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},nd=class nd{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_f.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_f.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),h=2*(o*t-s*r),u=2*(s*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return zh.copy(this).projectOnVector(e),this.sub(zh)}reflect(e){return this.sub(zh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};nd.prototype.isVector3=!0;var L=nd,zh=new L,_f=new pn,id=class id{constructor(e,t,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],v=r[0],m=r[3],g=r[6],M=r[1],y=r[4],x=r[7],w=r[2],T=r[5],_=r[8];return s[0]=a*v+o*M+l*w,s[3]=a*m+o*y+l*T,s[6]=a*g+o*x+l*_,s[1]=c*v+h*M+u*w,s[4]=c*m+h*y+u*T,s[7]=c*g+h*x+u*_,s[2]=d*v+f*M+p*w,s[5]=d*m+f*y+p*T,s[8]=d*g+f*x+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*s*h+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,f=c*s-a*l,p=t*u+i*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=u*v,e[1]=(r*c-h*i)*v,e[2]=(o*i-r*a)*v,e[3]=d*v,e[4]=(h*t-r*l)*v,e[5]=(r*s-o*t)*v,e[6]=f*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Xr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kh.makeScale(e,t)),this}rotate(e){return Xr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kh.makeRotation(-e)),this}translate(e,t){return Xr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};id.prototype.isMatrix3=!0;var Xe=id,kh=new Xe,vf=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yf=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function W0(){let n={enabled:!0,workingColorSpace:Ja,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ft&&(r.r=Ji(r.r),r.g=Ji(r.g),r.b=Ji(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ft&&(r.r=Vs(r.r),r.g=Vs(r.g),r.b=Vs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Mi?$a:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ja]:{primaries:e,whitePoint:i,transfer:$a,toXYZ:vf,fromXYZ:yf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Qt},outputColorSpaceConfig:{drawingBufferColorSpace:Qt}},[Qt]:{primaries:e,whitePoint:i,transfer:ft,toXYZ:vf,fromXYZ:yf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Qt}}}),n}var rt=W0();function Ji(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Vs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Es,Ql=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Es===void 0&&(Es=Ys("canvas")),Es.width=e.width,Es.height=e.height;let r=Es.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Es}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ys("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Ji(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ji(t[i]/255)*255):t[i]=Ji(t[i]);return{data:t,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},X0=0,Js=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=nr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Hh(r[a].image)):s.push(Hh(r[a]))}else s=Hh(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Hh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ql.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}var q0=0,Gh=new L,mn=class n extends Pi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ci,r=Ci,s=Wt,a=_i,o=jn,l=Ln,c=n.DEFAULT_ANISOTROPY,h=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=nr(),this.name="",this.source=new Js(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gh).x}get height(){return this.source.getSize(Gh).y}get depth(){return this.source.getSize(Gh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ze(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qr:e.x=e.x-Math.floor(e.x);break;case Ci:e.x=e.x<0?0:1;break;case $l:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qr:e.y=e.y-Math.floor(e.y);break;case Ci:e.y=e.y<0?0:1;break;case $l:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Bu;mn.DEFAULT_ANISOTROPY=1;var rd=class rd{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,x=(f+1)/2,w=(g+1)/2,T=(h+d)/4,_=(u+v)/4,b=(p+m)/4;return y>x&&y>w?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=T/i,s=_/i):x>w?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=T/r,s=b/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=_/s,r=b/s),this.set(i,r,s,t),this}let M=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(u-v)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};rd.prototype.isVector4=!0;var xt=rd,jl=class extends Pi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new mn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Js(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends jl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ja=class extends mn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=jt,this.minFilter=jt,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ec=class extends mn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=jt,this.minFilter=jt,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Mc=class Mc{constructor(e,t,i,r,s,a,o,l,c,h,u,d,f,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,h,u,d,f,p,v,m)}set(e,t,i,r,s,a,o,l,c,h,u,d,f,p,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Mc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/ws.setFromMatrixColumn(e,0).length(),s=1/ws.setFromMatrixColumn(e,1).length(),a=1/ws.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,v=c*u;t[0]=d+v*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,v=c*u;t[0]=d-v*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,v=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Y0,e,Z0)}lookAt(e,t,i){let r=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),mr.crossVectors(i,Bn),mr.lengthSq()===0&&(Math.abs(i.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),mr.crossVectors(i,Bn)),mr.normalize(),ul.crossVectors(Bn,mr),r[0]=mr.x,r[4]=ul.x,r[8]=Bn.x,r[1]=mr.y,r[5]=ul.y,r[9]=Bn.y,r[2]=mr.z,r[6]=ul.z,r[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],v=i[6],m=i[10],g=i[14],M=i[3],y=i[7],x=i[11],w=i[15],T=r[0],_=r[4],b=r[8],P=r[12],R=r[1],D=r[5],F=r[9],B=r[13],C=r[2],H=r[6],W=r[10],V=r[14],ne=r[3],U=r[7],X=r[11],J=r[15];return s[0]=a*T+o*R+l*C+c*ne,s[4]=a*_+o*D+l*H+c*U,s[8]=a*b+o*F+l*W+c*X,s[12]=a*P+o*B+l*V+c*J,s[1]=h*T+u*R+d*C+f*ne,s[5]=h*_+u*D+d*H+f*U,s[9]=h*b+u*F+d*W+f*X,s[13]=h*P+u*B+d*V+f*J,s[2]=p*T+v*R+m*C+g*ne,s[6]=p*_+v*D+m*H+g*U,s[10]=p*b+v*F+m*W+g*X,s[14]=p*P+v*B+m*V+g*J,s[3]=M*T+y*R+x*C+w*ne,s[7]=M*_+y*D+x*H+w*U,s[11]=M*b+y*F+x*W+w*X,s[15]=M*P+y*B+x*V+w*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],v=e[7],m=e[11],g=e[15],M=l*f-c*d,y=o*f-c*u,x=o*d-l*u,w=a*f-c*h,T=a*d-l*h,_=a*u-o*h;return t*(v*M-m*y+g*x)-i*(p*M-m*w+g*T)+r*(p*y-v*w+g*_)-s*(p*x-v*T+m*_)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(s*h-o*l)+r*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],v=e[13],m=e[14],g=e[15],M=t*o-i*a,y=t*l-r*a,x=t*c-s*a,w=i*l-r*o,T=i*c-s*o,_=r*c-s*l,b=h*v-u*p,P=h*m-d*p,R=h*g-f*p,D=u*m-d*v,F=u*g-f*v,B=d*g-f*m,C=M*B-y*F+x*D+w*R-T*P+_*b;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/C;return e[0]=(o*B-l*F+c*D)*H,e[1]=(r*F-i*B-s*D)*H,e[2]=(v*_-m*T+g*w)*H,e[3]=(d*T-u*_-f*w)*H,e[4]=(l*R-a*B-c*P)*H,e[5]=(t*B-r*R+s*P)*H,e[6]=(m*x-p*_-g*y)*H,e[7]=(h*_-d*x+f*y)*H,e[8]=(a*F-o*R+c*b)*H,e[9]=(i*R-t*F-s*b)*H,e[10]=(p*T-v*x+g*M)*H,e[11]=(u*x-h*T-f*M)*H,e[12]=(o*P-a*D-l*b)*H,e[13]=(t*D-i*P+r*b)*H,e[14]=(v*y-p*w-m*M)*H,e[15]=(h*w-u*y+d*M)*H,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,f=s*h,p=s*u,v=a*h,m=a*u,g=o*u,M=l*c,y=l*h,x=l*u,w=i.x,T=i.y,_=i.z;return r[0]=(1-(v+g))*w,r[1]=(f+x)*w,r[2]=(p-y)*w,r[3]=0,r[4]=(f-x)*T,r[5]=(1-(d+g))*T,r[6]=(m+M)*T,r[7]=0,r[8]=(p+y)*_,r[9]=(m-M)*_,r[10]=(1-(d+v))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=ws.set(r[0],r[1],r[2]).length(),o=ws.set(r[4],r[5],r[6]).length(),l=ws.set(r[8],r[9],r[10]).length();s<0&&(a=-a),ui.copy(this);let c=1/a,h=1/o,u=1/l;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=h,ui.elements[5]*=h,ui.elements[6]*=h,ui.elements[8]*=u,ui.elements[9]*=u,ui.elements[10]*=u,t.setFromRotationMatrix(ui),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=$n,l=!1){let c=this.elements,h=2*s/(t-e),u=2*s/(i-r),d=(t+e)/(t-e),f=(i+r)/(i-r),p,v;if(l)p=s/(a-s),v=a*s/(a-s);else if(o===$n)p=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===qs)p=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=$n,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-r),d=-(t+e)/(t-e),f=-(i+r)/(i-r),p,v;if(l)p=1/(a-s),v=a/(a-s);else if(o===$n)p=-2/(a-s),v=-(a+s)/(a-s);else if(o===qs)p=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Mc.prototype.isMatrix4=!0;var Ve=Mc,ws=new L,ui=new Ve,Y0=new L(0,0,0),Z0=new L(1,1,1),mr=new L,ul=new L,Bn=new L,Mf=new Ve,Sf=new pn,Kn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Mf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sf.setFromEuler(this),this.setFromQuaternion(Sf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";var $s=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},J0=0,bf=new L,Ts=new pn,Vi=new Ve,dl=new L,Fa=new L,$0=new L,K0=new pn,Ef=new L(1,0,0),wf=new L(0,1,0),Tf=new L(0,0,1),Af={type:"added"},Q0={type:"removed"},As={type:"childadded",child:null},Vh={type:"childremoved",child:null},Dt=class n extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new Kn,i=new pn,r=new L(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ve},normalMatrix:{value:new Xe}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $s,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.premultiply(Ts),this}rotateX(e){return this.rotateOnAxis(Ef,e)}rotateY(e){return this.rotateOnAxis(wf,e)}rotateZ(e){return this.rotateOnAxis(Tf,e)}translateOnAxis(e,t){return bf.copy(e).applyQuaternion(this.quaternion),this.position.add(bf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ef,e)}translateY(e){return this.translateOnAxis(wf,e)}translateZ(e){return this.translateOnAxis(Tf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?dl.copy(e):dl.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(Fa,dl,this.up):Vi.lookAt(dl,Fa,this.up),this.quaternion.setFromRotationMatrix(Vi),r&&(Vi.extractRotation(r.matrixWorld),Ts.setFromRotationMatrix(Vi),this.quaternion.premultiply(Ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(He("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Af),As.child=e,this.dispatchEvent(As),As.child=null):He("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Q0),Vh.child=e,this.dispatchEvent(Vh),Vh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Af),As.child=e,this.dispatchEvent(As),As.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fa,e,$0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fa,K0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=r,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Dt.DEFAULT_UP=new L(0,1,0);Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dn=class extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},j0={type:"move"},Ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(j0)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Dn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Yp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gr={h:0,s:0,l:0},fl={h:0,s:0,l:0};function Wh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Pe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=rt.workingColorSpace){return this.r=e,this.g=t,this.b=i,rt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=rt.workingColorSpace){if(e=V0(e,1),t=tt(t,0,1),i=tt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Wh(a,s,e+1/3),this.g=Wh(a,s,e),this.b=Wh(a,s,e-1/3)}return rt.colorSpaceToWorking(this,r),this}setStyle(e,t=Qt){function i(s){s!==void 0&&parseFloat(s)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ze("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qt){let i=Yp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}copyLinearToSRGB(e){return this.r=Vs(e.r),this.g=Vs(e.g),this.b=Vs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return rt.workingToColorSpace(fn.copy(this),e),Math.round(tt(fn.r*255,0,255))*65536+Math.round(tt(fn.g*255,0,255))*256+Math.round(tt(fn.b*255,0,255))}getHexString(e=Qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(fn.copy(this),t);let i=fn.r,r=fn.g,s=fn.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=Qt){rt.workingToColorSpace(fn.copy(this),e);let t=fn.r,i=fn.g,r=fn.b;return e!==Qt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(gr),this.setHSL(gr.h+e,gr.s+t,gr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(gr),e.getHSL(fl);let i=Bh(gr.h,fl.h,t),r=Bh(gr.s,fl.s,t),s=Bh(gr.l,fl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new Pe;Pe.NAMES=Yp;var eo=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Pe(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Yr=class extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},di=new L,Wi=new L,Xh=new L,Xi=new L,Rs=new L,Cs=new L,Rf=new L,qh=new L,Yh=new L,Zh=new L,Jh=new xt,$h=new xt,Kh=new xt,Zi=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),di.subVectors(e,t),r.cross(di);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){di.subVectors(r,t),Wi.subVectors(i,t),Xh.subVectors(e,t);let a=di.dot(di),o=di.dot(Wi),l=di.dot(Xh),c=Wi.dot(Wi),h=Wi.dot(Xh),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return s.set(1-f-p,p,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,Xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Xi.x),l.addScaledVector(a,Xi.y),l.addScaledVector(o,Xi.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return Jh.setScalar(0),$h.setScalar(0),Kh.setScalar(0),Jh.fromBufferAttribute(e,t),$h.fromBufferAttribute(e,i),Kh.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Jh,s.x),a.addScaledVector($h,s.y),a.addScaledVector(Kh,s.z),a}static isFrontFacing(e,t,i,r){return di.subVectors(i,t),Wi.subVectors(e,t),di.cross(Wi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return di.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),di.cross(Wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;Rs.subVectors(r,i),Cs.subVectors(s,i),qh.subVectors(e,i);let l=Rs.dot(qh),c=Cs.dot(qh);if(l<=0&&c<=0)return t.copy(i);Yh.subVectors(e,r);let h=Rs.dot(Yh),u=Cs.dot(Yh);if(h>=0&&u<=h)return t.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(Rs,a);Zh.subVectors(e,s);let f=Rs.dot(Zh),p=Cs.dot(Zh);if(p>=0&&f<=p)return t.copy(s);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(Cs,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Rf.subVectors(s,r),o=(u-h)/(u-h+(f-p)),t.copy(r).addScaledVector(Rf,o);let g=1/(m+v+d);return a=v*g,o=d*g,t.copy(i).addScaledVector(Rs,a).addScaledVector(Cs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mi=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,fi):fi.fromBufferAttribute(s,a),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),pl.copy(i.boundingBox)),pl.applyMatrix4(e.matrixWorld),this.union(pl)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ua),ml.subVectors(this.max,Ua),Ps.subVectors(e.a,Ua),Is.subVectors(e.b,Ua),Ds.subVectors(e.c,Ua),xr.subVectors(Is,Ps),_r.subVectors(Ds,Is),Hr.subVectors(Ps,Ds);let t=[0,-xr.z,xr.y,0,-_r.z,_r.y,0,-Hr.z,Hr.y,xr.z,0,-xr.x,_r.z,0,-_r.x,Hr.z,0,-Hr.x,-xr.y,xr.x,0,-_r.y,_r.x,0,-Hr.y,Hr.x,0];return!Qh(t,Ps,Is,Ds,ml)||(t=[1,0,0,0,1,0,0,0,1],!Qh(t,Ps,Is,Ds,ml))?!1:(gl.crossVectors(xr,_r),t=[gl.x,gl.y,gl.z],Qh(t,Ps,Is,Ds,ml))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qi=[new L,new L,new L,new L,new L,new L,new L,new L],fi=new L,pl=new mi,Ps=new L,Is=new L,Ds=new L,xr=new L,_r=new L,Hr=new L,Ua=new L,ml=new L,gl=new L,Gr=new L;function Qh(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Gr.fromArray(n,s);let o=r.x*Math.abs(Gr.x)+r.y*Math.abs(Gr.y)+r.z*Math.abs(Gr.z),l=e.dot(Gr),c=t.dot(Gr),h=i.dot(Gr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ht=new L,xl=new Se,eg=0,ut=class extends Pi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:eg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Zu,this.updateRanges=[],this.gpuType=Vn,this.version=0,this._normalizationScale=e!==void 0?ch(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)xl.fromBufferAttribute(this,t),xl.applyMatrix3(e),this.setXY(t,xl.x,xl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Xp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):qp(e,this.array)}};var to=class extends ut{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var no=class extends ut{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var pt=class extends ut{constructor(e,t,i){super(new Float32Array(e),t,i)}},tg=new mi,Oa=new L,jh=new L,gi=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):tg.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Oa.subVectors(e,this.center);let t=Oa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Oa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Oa.copy(e.center).add(jh)),this.expandByPoint(Oa.copy(e.center).sub(jh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ng=0,Jn=new Ve,eu=new Dt,Ls=new L,zn=new mi,Ba=new mi,Kt=new L,Lt=class n extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(H0(e)?no:to)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Xe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,i){return Jn.makeTranslation(e,t,i),this.applyMatrix4(Jn),this}scale(e,t,i){return Jn.makeScale(e,t,i),this.applyMatrix4(Jn),this}lookAt(e){return eu.lookAt(e),eu.updateMatrix(),this.applyMatrix4(eu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];zn.setFromBufferAttribute(s),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&He('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Ba.setFromBufferAttribute(o),this.morphTargetsRelative?(Kt.addVectors(zn.min,Ba.min),zn.expandByPoint(Kt),Kt.addVectors(zn.max,Ba.max),zn.expandByPoint(Kt)):(zn.expandByPoint(Ba.min),zn.expandByPoint(Ba.max))}zn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Kt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Kt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Kt.fromBufferAttribute(o,c),l&&(Ls.fromBufferAttribute(e,c),Kt.add(Ls)),r=Math.max(r,i.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&He('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){He("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ut(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new L,l[P]=new L;let h=new L,u=new L,d=new L,f=new Se,p=new Se,v=new Se,m=new L,g=new L;function M(P,R,D){c[P]=c[R]=c[D]=1,h.fromBufferAttribute(i,P),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,D),f.fromBufferAttribute(s,P),p.fromBufferAttribute(s,R),v.fromBufferAttribute(s,D),u.sub(h),d.sub(h),p.sub(f),v.sub(f);let F=1/(p.x*v.y-v.x*p.y);isFinite(F)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(F),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(F),o[P].add(m),o[R].add(m),o[D].add(m),l[P].add(g),l[R].add(g),l[D].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let P=0,R=y.length;P<R;++P){let D=y[P],F=D.start,B=D.count;for(let C=F,H=F+B;C<H;C+=3)M(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let x=new L,w=new L,T=new L,_=new L;function b(P){T.fromBufferAttribute(r,P),_.copy(T);let R=o[P];x.copy(R),x.sub(T.multiplyScalar(T.dot(R))).normalize(),w.crossVectors(_,R);let F=w.dot(l[P])<0?-1:1;a.setXYZW(P,x.x,x.y,x.z,F)}for(let P=0,R=i.count;P<R;++P)c[P]&&b(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new ut(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let r=new L,s=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new ut(d,h,u)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},tc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Zu,this.updateRanges=[],this.version=0,this.uuid=nr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Cf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Cf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Cf(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=nr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var wn=new L,io=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?ch(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Ka("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ka("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Xp(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):qp(e,this.data.array)}},tu=new L,ig=new L,rg=new Xe,pi=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=tu.subVectors(i,t).cross(ig.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(tu),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||rg.getNormalMatrix(e),r=this.coplanarPoint(tu).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},sg=0,xi=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=nr(),this.name="",this.type="Material",this.blending=ha,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pu,this.blendDst=Iu,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Np,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hl,this.stencilZFail=Hl,this.stencilZPass=Hl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ze(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Pe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new pi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Se().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Zr=class extends xi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ns,za=new L,Fs=new L,Us=new L,Os=new Se,ka=new Se,Zp=new Ve,_l=new L,Ha=new L,vl=new L,Pf=new Se,nu=new Se,If=new Se,Qs=class extends Dt{constructor(e=new Zr){if(super(),this.isSprite=!0,this.type="Sprite",Ns===void 0){Ns=new Lt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new tc(t,5);Ns.setIndex([0,1,2,0,2,3]),Ns.setAttribute("position",new io(i,3,0,!1)),Ns.setAttribute("uv",new io(i,2,3,!1))}this.geometry=Ns,this.material=e,this.center=new Se(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&He('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fs.setFromMatrixScale(this.matrixWorld),Zp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Us.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fs.multiplyScalar(-Us.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let a=this.center;yl(_l.set(-.5,-.5,0),Us,a,Fs,r,s),yl(Ha.set(.5,-.5,0),Us,a,Fs,r,s),yl(vl.set(.5,.5,0),Us,a,Fs,r,s),Pf.set(0,0),nu.set(1,0),If.set(1,1);let o=e.ray.intersectTriangle(_l,Ha,vl,!1,za);if(o===null&&(yl(Ha.set(-.5,.5,0),Us,a,Fs,r,s),nu.set(0,1),o=e.ray.intersectTriangle(_l,vl,Ha,!1,za),o===null))return;let l=e.ray.origin.distanceTo(za);l<e.near||l>e.far||t.push({distance:l,point:za.clone(),uv:Zi.getInterpolation(za,_l,Ha,vl,Pf,nu,If,new Se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function yl(n,e,t,i,r,s){Os.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(ka.x=s*Os.x-r*Os.y,ka.y=r*Os.x+s*Os.y):ka.copy(Os),n.copy(e),n.x+=ka.x,n.y+=ka.y,n.applyMatrix4(Zp)}var Yi=new L,iu=new L,Ml=new L,Sl=new L,Jr=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yi.copy(this.origin).addScaledVector(this.direction,t),Yi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){iu.copy(e).add(t).multiplyScalar(.5),Ml.copy(t).sub(e).normalize(),Sl.copy(this.origin).sub(iu);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Ml),o=Sl.dot(this.direction),l=-Sl.dot(Ml),c=Sl.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=s*h,u>=0)if(d>=-p)if(d<=p){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(iu).addScaledVector(Ml,d),f}intersectSphere(e,t){if(e.radius<0)return null;Yi.subVectors(e.center,this.origin);let i=Yi.dot(this.direction),r=Yi.dot(Yi)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Yi)!==null}intersectTriangle(e,t,i,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,v=t.y-a.y,m=t.z-a.z,g=i.x-a.x,M=i.y-a.y,y=i.z-a.z,x=Math.abs(l),w=Math.abs(c),T=Math.abs(h),_,b,P,R,D,F,B,C,H,W,V,ne;if(x>=w&&x>=T?(P=l,F=u,H=p,ne=g,l>=0?(_=c,b=h,R=d,D=f,B=v,C=m,W=M,V=y):(_=h,b=c,R=f,D=d,B=m,C=v,W=y,V=M)):w>=T?(P=c,F=d,H=v,ne=M,c>=0?(_=h,b=l,R=f,D=u,B=m,C=p,W=y,V=g):(_=l,b=h,R=u,D=f,B=p,C=m,W=g,V=y)):(P=h,F=f,H=m,ne=y,h>=0?(_=l,b=c,R=u,D=d,B=p,C=v,W=g,V=M):(_=c,b=l,R=d,D=u,B=v,C=p,W=M,V=g)),P===0)return null;let U=_/P,X=b/P,J=1/P,le=R-U*F,Ce=D-X*F,Y=B-U*H,ae=C-X*H,ve=W-U*ne,Te=V-X*ne,re=ve*ae-Te*Y,Ue=le*Te-Ce*ve,K=Y*Ce-ae*le;if(r){if(re<0||Ue<0||K<0)return null}else if((re<0||Ue<0||K<0)&&(re>0||Ue>0||K>0))return null;let te=re+Ue+K;if(te===0)return null;let De=J*(re*F+Ue*H+K*ne);return(te>0?De<0:De>0)?null:this.at(De/te,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yr=class extends xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=Sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Df=new Ve,Vr=new Jr,bl=new gi,Lf=new L,El=new L,wl=new L,Tl=new L,ru=new L,Al=new L,Nf=new L,Rl=new L,$e=class extends Dt{constructor(e=new Lt,t=new yr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Al.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(ru.fromBufferAttribute(u,e),a?Al.addScaledVector(ru,h):Al.addScaledVector(ru.sub(t),h))}t.add(Al)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),bl.copy(i.boundingSphere),bl.applyMatrix4(s),Vr.copy(e.ray).recast(e.near),!(bl.containsPoint(Vr.origin)===!1&&(Vr.intersectSphere(bl,Lf)===null||Vr.origin.distanceToSquared(Lf)>(e.far-e.near)**2))&&(Df.copy(s).invert(),Vr.copy(e.ray).applyMatrix4(Df),!(i.boundingBox!==null&&Vr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Vr)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=a[m.materialIndex],M=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=M,w=y;x<w;x+=3){let T=o.getX(x),_=o.getX(x+1),b=o.getX(x+2);r=Cl(this,g,e,i,c,h,u,T,_,b),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let M=o.getX(m),y=o.getX(m+1),x=o.getX(m+2);r=Cl(this,a,e,i,c,h,u,M,y,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=a[m.materialIndex],M=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=M,w=y;x<w;x+=3){let T=x,_=x+1,b=x+2;r=Cl(this,g,e,i,c,h,u,T,_,b),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let M=m,y=m+1,x=m+2;r=Cl(this,a,e,i,c,h,u,M,y,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function ag(n,e,t,i,r,s,a,o){let l;if(e.side===Xt?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Di,o),l===null)return null;Rl.copy(o),Rl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Rl);return c<t.near||c>t.far?null:{distance:c,point:Rl.clone(),object:n}}function Cl(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,El),n.getVertexPosition(l,wl),n.getVertexPosition(c,Tl);let h=ag(n,e,t,i,El,wl,Tl,Nf);if(h){let u=new L;Zi.getBarycoord(Nf,El,wl,Tl,u),r&&(h.uv=Zi.getInterpolatedAttribute(r,o,l,c,u,new Se)),s&&(h.uv1=Zi.getInterpolatedAttribute(s,o,l,c,u,new Se)),a&&(h.normal=Zi.getInterpolatedAttribute(a,o,l,c,u,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new L,materialIndex:0};Zi.getNormal(El,wl,Tl,d.normal),h.face=d,h.barycoord=u}return h}var Ga=new xt,Ff=new xt,Uf=new xt,og=new xt,Of=new Ve,Pl=new L,su=new gi,Bf=new Ve,au=new Jr,ro=class extends $e{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=uu,this.bindMatrix=new Ve,this.bindMatrixInverse=new Ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new mi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Pl),this.boundingBox.expandByPoint(Pl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new gi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Pl),this.boundingSphere.expandByPoint(Pl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),su.copy(this.boundingSphere),su.applyMatrix4(r),e.ray.intersectsSphere(su)!==!1&&(Bf.copy(r).invert(),au.copy(e.ray).applyMatrix4(Bf),!(this.boundingBox!==null&&au.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,au)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new xt,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===uu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Pp?this.bindMatrixInverse.copy(this.bindMatrix).invert():ze("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;Ff.fromBufferAttribute(r.attributes.skinIndex,e),Uf.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Ga.copy(t),t.set(0,0,0,0)):(Ga.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ga.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=Uf.getComponent(s);if(a!==0){let o=Ff.getComponent(s);Of.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(og.copy(Ga).applyMatrix4(Of),a)}}return t.isVector4&&(t.w=Ga.w),t.applyMatrix4(this.bindMatrixInverse)}},$r=class extends Dt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ki=class extends mn{constructor(e=null,t=1,i=1,r,s,a,o,l,c=jt,h=jt,u,d){super(null,a,o,l,c,h,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},zf=new Ve,lg=new Ve,js=class n{constructor(e=[],t=[]){this.uuid=nr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ze("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new Ve)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ve;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:lg;zf.multiplyMatrices(o,t[s]),zf.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Ki(t,e,e,jn,Vn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let s=e.bones[i],a=t[s];a===void 0&&(ze("Skeleton: No bone found with UUID:",s),a=new $r),this.bones.push(a),this.boneInverses.push(new Ve().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let a=t[r];e.bones.push(a.uuid);let o=i[r];e.boneInverses.push(o.toArray())}return e}},so=class extends ut{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Bs=new Ve,kf=new Ve,Il=[],Hf=new mi,cg=new Ve,Va=new $e,Wa=new gi,Kr=class extends $e{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new so(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,cg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Bs),Hf.copy(e.boundingBox).applyMatrix4(Bs),this.boundingBox.union(Hf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new gi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Bs),Wa.copy(e.boundingSphere).applyMatrix4(Bs),this.boundingSphere.union(Wa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Va.geometry=this.geometry,Va.material=this.material,Va.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wa.copy(this.boundingSphere),Wa.applyMatrix4(i),e.ray.intersectsSphere(Wa)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Bs),kf.multiplyMatrices(i,Bs),Va.matrixWorld=kf,Va.raycast(e,Il);for(let a=0,o=Il.length;a<o;a++){let l=Il[a];l.instanceId=s,l.object=this,t.push(l)}Il.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new so(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ki(new Float32Array(r*this.count),r,this.count,Cc,Vn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Wr=new gi,hg=new Se(.5,.5),Dl=new L,Mr=class{constructor(e=new pi,t=new pi,i=new pi,r=new pi,s=new pi,a=new pi){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=$n,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],p=s[8],v=s[9],m=s[10],g=s[11],M=s[12],y=s[13],x=s[14],w=s[15];if(r[0].setComponents(c-a,f-h,g-p,w-M).normalize(),r[1].setComponents(c+a,f+h,g+p,w+M).normalize(),r[2].setComponents(c+o,f+u,g+v,w+y).normalize(),r[3].setComponents(c-o,f-u,g-v,w-y).normalize(),i)r[4].setComponents(l,d,m,x).normalize(),r[5].setComponents(c-l,f-d,g-m,w-x).normalize();else if(r[4].setComponents(c-l,f-d,g-m,w-x).normalize(),t===$n)r[5].setComponents(c+l,f+d,g+m,w+x).normalize();else if(t===qs)r[5].setComponents(l,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wr)}intersectsSprite(e){Wr.center.set(0,0,0);let t=hg.distanceTo(e.center);return Wr.radius=.7071067811865476+t,Wr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Dl.x=r.normal.x>0?e.max.x:e.min.x,Dl.y=r.normal.y>0?e.max.y:e.min.y,Dl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Dl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gf=new Ve,nc=class n{constructor(){this.coordinateSystem=$n,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];Gf.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Mr),i[r].setFromProjectionMatrix(Gf,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Mr),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Qr=class extends xi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vf=new Ve,gu=new Jr,Ll=new gi,Nl=new L,ea=class extends Dt{constructor(e=new Lt,t=new Qr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ll.copy(i.boundingSphere),Ll.applyMatrix4(r),Ll.radius+=s,e.ray.intersectsSphere(Ll)===!1)return;Vf.copy(r).invert(),gu.copy(e.ray).applyMatrix4(Vf);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,v=f;p<v;p++){let m=c.getX(p);Nl.fromBufferAttribute(u,m),Wf(Nl,m,l,r,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,v=f;p<v;p++)Nl.fromBufferAttribute(u,p),Wf(Nl,p,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Wf(n,e,t,i,r,s,a){let o=gu.distanceSqToPoint(n);if(o<t){let l=new L;gu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ao=class extends mn{constructor(e=[],t=as,i,r,s,a,o,l,c,h){super(e,t,i,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},oo=class extends mn{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qi=class extends mn{constructor(e,t,i=vi,r,s,a,o=jt,l=jt,c,h=$i,u=1){if(h!==$i&&h!==tr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,r,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Js(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},lo=class extends Qi{constructor(e,t=vi,i=as,r,s,a=jt,o=jt,l,c=$i){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,r,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},co=class extends mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Qn=class n extends Lt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,t,e,a,s,0),p("z","y","x",1,-1,i,t,-e,a,s,1),p("x","z","y",1,1,e,i,t,r,a,2),p("x","z","y",1,-1,e,i,-t,r,a,3),p("x","y","z",1,-1,e,t,i,r,s,4),p("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(u,2));function p(v,m,g,M,y,x,w,T,_,b,P){let R=x/_,D=w/b,F=x/2,B=w/2,C=T/2,H=_+1,W=b+1,V=0,ne=0,U=new L;for(let X=0;X<W;X++){let J=X*D-B;for(let le=0;le<H;le++){let Ce=le*R-F;U[v]=Ce*M,U[m]=J*y,U[g]=C,c.push(U.x,U.y,U.z),U[v]=0,U[m]=0,U[g]=T>0?1:-1,h.push(U.x,U.y,U.z),u.push(le/_),u.push(1-X/b),V+=1}}for(let X=0;X<b;X++)for(let J=0;J<_;J++){let le=d+J+H*X,Ce=d+J+H*(X+1),Y=d+(J+1)+H*(X+1),ae=d+(J+1)+H*X;l.push(le,Ce,ae),l.push(Ce,Y,ae),ne+=6}o.addGroup(f,ne,P),f+=ne,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ho=class n extends Lt{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=i*2+s,v=r+1,m=new L,g=new L;for(let M=0;M<=p;M++){let y=0,x=0,w=0,T=0;if(M<=i){let P=M/i,R=P*Math.PI/2;x=-h-e*Math.cos(R),w=e*Math.sin(R),T=-e*Math.cos(R),y=P*u}else if(M<=i+s){let P=(M-i)/s;x=-h+P*t,w=e,T=0,y=u+P*d}else{let P=(M-i-s)/i,R=P*Math.PI/2;x=h+e*Math.sin(R),w=e*Math.cos(R),T=e*Math.sin(R),y=u+d+P*u}let _=Math.max(0,Math.min(1,y/f)),b=0;M===0?b=.5/r:M===p&&(b=-.5/r);for(let P=0;P<=r;P++){let R=P/r,D=R*Math.PI*2,F=Math.sin(D),B=Math.cos(D);g.x=-w*B,g.y=x,g.z=w*F,o.push(g.x,g.y,g.z),m.set(-w*B,T,w*F),m.normalize(),l.push(m.x,m.y,m.z),c.push(R+b,_)}if(M>0){let P=(M-1)*v;for(let R=0;R<r;R++){let D=P+R,F=P+R+1,B=M*v+R,C=M*v+R+1;a.push(D,F,B),a.push(F,C,B)}}}this.setIndex(a),this.setAttribute("position",new pt(o,3)),this.setAttribute("normal",new pt(l,3)),this.setAttribute("uv",new pt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var ji=class n extends Lt{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],f=[],p=0,v=[],m=i/2,g=0;M(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new pt(u,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(f,2));function M(){let x=new L,w=new L,T=0,_=(t-e)/i;for(let b=0;b<=s;b++){let P=[],R=b/s,D=R*(t-e)+e;for(let F=0;F<=r;F++){let B=F/r,C=B*l+o,H=Math.sin(C),W=Math.cos(C);w.x=D*H,w.y=-R*i+m,w.z=D*W,u.push(w.x,w.y,w.z),x.set(H,_,W).normalize(),d.push(x.x,x.y,x.z),f.push(B,1-R),P.push(p++)}v.push(P)}for(let b=0;b<r;b++)for(let P=0;P<s;P++){let R=v[P][b],D=v[P+1][b],F=v[P+1][b+1],B=v[P][b+1];(e>0||P!==0)&&(h.push(R,D,B),T+=3),(t>0||P!==s-1)&&(h.push(D,F,B),T+=3)}c.addGroup(g,T,0),g+=T}function y(x){let w=p,T=new Se,_=new L,b=0,P=x===!0?e:t,R=x===!0?1:-1;for(let F=1;F<=r;F++)u.push(0,m*R,0),d.push(0,R,0),f.push(.5,.5),p++;let D=p;for(let F=0;F<=r;F++){let C=F/r*l+o,H=Math.cos(C),W=Math.sin(C);_.x=P*W,_.y=m*R,_.z=P*H,u.push(_.x,_.y,_.z),d.push(0,R,0),T.x=H*.5+.5,T.y=W*.5*R+.5,f.push(T.x,T.y),p++}for(let F=0;F<r;F++){let B=w+F,C=D+F;x===!0?h.push(C,C+1,B):h.push(C+1,C,B),b+=3}c.addGroup(g,b,x===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,a;t?a=t:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);let h=i[r],d=i[r+1]-h,f=(a-h)/d;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new Se:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new L,r=[],s=[],a=[],o=new L,l=new Ve;for(let f=0;f<=e;f++){let p=f/e;r[f]=this.getTangentAt(p,new L)}s[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(tt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(tt(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],f*p)),a[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ta=class extends Hn{constructor(e=0,t=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Se){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ic=class extends ta{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function $u(){let n=0,e=0,t=0,i=0;function r(s,a,o,l){n=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,r(a,o,d,f)},calc:function(s){let a=s*s,o=a*s;return n+e*s+t*a+i*o}}}var Xf=new L,qf=new L,ou=new $u,lu=new $u,cu=new $u,er=class extends Hn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new L){let i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(qf.subVectors(r[0],r[1]).add(r[0]),c=qf);let u=r[o%s],d=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(Xf.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Xf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),ou.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,v,m),lu.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,v,m),cu.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(ou.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),lu.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),cu.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(ou.calc(l),lu.calc(l),cu.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new L().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Yf(n,e,t,i,r){let s=(i-e)*.5,a=(r-t)*.5,o=n*n,l=n*o;return(2*t-2*i+s+a)*l+(-3*t+3*i-2*s-a)*o+s*n+t}function ug(n,e){let t=1-n;return t*t*e}function dg(n,e){return 2*(1-n)*n*e}function fg(n,e){return n*n*e}function qa(n,e,t,i){return ug(n,e)+dg(n,t)+fg(n,i)}function pg(n,e){let t=1-n;return t*t*t*e}function mg(n,e){let t=1-n;return 3*t*t*n*e}function gg(n,e){return 3*(1-n)*n*n*e}function xg(n,e){return n*n*n*e}function Ya(n,e,t,i,r){return pg(n,e)+mg(n,t)+gg(n,i)+xg(n,r)}var uo=class extends Hn{constructor(e=new Se,t=new Se,i=new Se,r=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Se){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Ya(e,r.x,s.x,a.x,o.x),Ya(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rc=class extends Hn{constructor(e=new L,t=new L,i=new L,r=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new L){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Ya(e,r.x,s.x,a.x,o.x),Ya(e,r.y,s.y,a.y,o.y),Ya(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fo=class extends Hn{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sc=class extends Hn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},po=class extends Hn{constructor(e=new Se,t=new Se,i=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Se){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(qa(e,r.x,s.x,a.x),qa(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mo=class extends Hn{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(qa(e,r.x,s.x,a.x),qa(e,r.y,s.y,a.y),qa(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},go=class extends Hn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return i.set(Yf(o,l.x,c.x,h.x,u.x),Yf(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Se().fromArray(r))}return this}},xu=Object.freeze({__proto__:null,ArcCurve:ic,CatmullRomCurve3:er,CubicBezierCurve:uo,CubicBezierCurve3:rc,EllipseCurve:ta,LineCurve:fo,LineCurve3:sc,QuadraticBezierCurve:po,QuadraticBezierCurve3:mo,SplineCurve:go}),ac=class extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xu[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new xu[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},xo=class extends ac{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new fo(this.currentPoint.clone(),new Se(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new po(this.currentPoint.clone(),new Se(e,t),new Se(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,a){let o=new uo(this.currentPoint.clone(),new Se(e,t),new Se(i,r),new Se(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new go(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,s,a),this}absarc(e,t,i,r,s,a){return this.absellipse(e,t,i,i,r,s,a),this}ellipse(e,t,i,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,r,s,a,o,l),this}absellipse(e,t,i,r,s,a,o,l){let c=new ta(e,t,i,r,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},na=class extends xo{constructor(e){super(e),this.uuid=nr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new xo().fromJSON(r))}return this}};function _g(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=Jp(n,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(i&&(s=bg(n,e,s,t)),n.length>80*t){o=n[0],l=n[1];let h=o,u=l;for(let d=t;d<r;d+=t){let f=n[d],p=n[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return _o(s,a,t,o,l,c,0),a}function Jp(n,e,t,i,r){let s;if(r===Ng(n,e,t,i)>0)for(let a=e;a<t;a+=i)s=Zf(a/i|0,n[a],n[a+1],s);else for(let a=t-i;a>=e;a-=i)s=Zf(a/i|0,n[a],n[a+1],s);return s&&ia(s,s.next)&&(yo(s),s=s.next),s}function jr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ia(t,t.next)||It(t.prev,t,t.next)===0)){if(yo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function _o(n,e,t,i,r,s,a){if(!n)return;!a&&s&&Rg(n,i,r,s);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(s?yg(n,i,r,s):vg(n)){e.push(l.i,n.i,c.i),yo(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Mg(jr(n),e),_o(n,e,t,i,r,s,2)):a===2&&Sg(n,e,t,i,r,s):_o(jr(n),e,t,i,r,s,1);break}}}function vg(n){let e=n.prev,t=n,i=n.next;if(It(e,t,i)>=0)return!1;let r=e.x,s=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(r,s,a),u=Math.min(o,l,c),d=Math.max(r,s,a),f=Math.max(o,l,c),p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Xa(r,o,s,l,a,c,p.x,p.y)&&It(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function yg(n,e,t,i){let r=n.prev,s=n,a=n.next;if(It(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,u=s.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),v=Math.max(o,l,c),m=Math.max(h,u,d),g=_u(f,p,e,t,i),M=_u(v,m,e,t,i),y=n.prevZ,x=n.nextZ;for(;y&&y.z>=g&&x&&x.z<=M;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=m&&y!==r&&y!==a&&Xa(o,h,l,u,c,d,y.x,y.y)&&It(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=f&&x.x<=v&&x.y>=p&&x.y<=m&&x!==r&&x!==a&&Xa(o,h,l,u,c,d,x.x,x.y)&&It(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=g;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=m&&y!==r&&y!==a&&Xa(o,h,l,u,c,d,y.x,y.y)&&It(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=M;){if(x.x>=f&&x.x<=v&&x.y>=p&&x.y<=m&&x!==r&&x!==a&&Xa(o,h,l,u,c,d,x.x,x.y)&&It(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Mg(n,e){let t=n;do{let i=t.prev,r=t.next.next;!ia(i,r)&&Kp(i,t,t.next,r)&&vo(i,r)&&vo(r,i)&&(e.push(i.i,t.i,r.i),yo(t),yo(t.next),t=n=r),t=t.next}while(t!==n);return jr(t)}function Sg(n,e,t,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ig(a,o)){let l=Qp(a,o);a=jr(a,a.next),l=jr(l,l.next),_o(a,e,t,i,r,s,0),_o(l,e,t,i,r,s,0);return}o=o.next}a=a.next}while(a!==n)}function bg(n,e,t,i){let r=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*i,l=s<a-1?e[s+1]*i:n.length,c=Jp(n,o,l,i,!1);c===c.next&&(c.steiner=!0),r.push(Pg(c))}r.sort(Eg);for(let s=0;s<r.length;s++)t=wg(r[s],t);return t}function Eg(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function wg(n,e){let t=Tg(n,e);if(!t)return e;let i=Qp(t,n);return jr(i,i.next),jr(t,t.next)}function Tg(n,e){let t=e,i=n.x,r=n.y,s=-1/0,a;if(ia(n,t))return t;do{if(ia(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>s&&(s=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&$p(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){let u=Math.abs(r-t.y)/(i-t.x);vo(t,n)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Ag(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Ag(n,e){return It(n.prev,n,e.prev)<0&&It(e.next,n,n.next)<0}function Rg(n,e,t,i){let r=n;do r.z===0&&(r.z=_u(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Cg(r)}function Cg(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=a}s.nextZ=null,t*=2}while(e>1);return n}function _u(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Pg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function $p(n,e,t,i,r,s,a,o){return(r-a)*(e-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(i-o)}function Xa(n,e,t,i,r,s,a,o){return!(n===a&&e===o)&&$p(n,e,t,i,r,s,a,o)}function Ig(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Dg(n,e)&&(vo(n,e)&&vo(e,n)&&Lg(n,e)&&(It(n.prev,n,e.prev)||It(n,e.prev,e))||ia(n,e)&&It(n.prev,n,n.next)>0&&It(e.prev,e,e.next)>0)}function It(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ia(n,e){return n.x===e.x&&n.y===e.y}function Kp(n,e,t,i){let r=Ul(It(n,e,t)),s=Ul(It(n,e,i)),a=Ul(It(t,i,n)),o=Ul(It(t,i,e));return!!(r!==s&&a!==o||r===0&&Fl(n,t,e)||s===0&&Fl(n,i,e)||a===0&&Fl(t,n,i)||o===0&&Fl(t,e,i))}function Fl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ul(n){return n>0?1:n<0?-1:0}function Dg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Kp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function vo(n,e){return It(n.prev,n,n.next)<0?It(n,e,n.next)>=0&&It(n,n.prev,e)>=0:It(n,e,n.prev)<0||It(n,n.next,e)<0}function Lg(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Qp(n,e){let t=vu(n.i,n.x,n.y),i=vu(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Zf(n,e,t,i){let r=vu(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function yo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function vu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ng(n,e,t,i){let r=0;for(let s=e,a=t-i;s<t;s+=i)r+=(n[a]-n[s])*(n[s+1]+n[a+1]),a=s;return r}var yu=class{static triangulate(e,t,i=2){return _g(e,t,i)}},Ws=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];Jf(e),$f(i,e);let a=e.length;t.forEach(Jf);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,$f(i,t[l]);let o=yu.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Jf(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function $f(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Sr=class n extends Lt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],v=[],m=[];for(let g=0;g<h;g++){let M=g*d-a;for(let y=0;y<c;y++){let x=y*u-s;p.push(x,-M,0),v.push(0,0,1),m.push(y/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<o;M++){let y=M+c*g,x=M+c*(g+1),w=M+1+c*(g+1),T=M+1+c*g;f.push(y,x,T),f.push(x,w,T)}this.setIndex(f),this.setAttribute("position",new pt(p,3)),this.setAttribute("normal",new pt(v,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Mo=class n extends Lt{constructor(e=new na([new Se(0,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new pt(r,3)),this.setAttribute("normal",new pt(s,3)),this.setAttribute("uv",new pt(a,2));function c(h){let u=r.length/3,d=h.extractPoints(t),f=d.shape,p=d.holes;Ws.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let M=p[m];Ws.isClockWise(M)===!0&&(p[m]=M.reverse())}let v=Ws.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let M=p[m];f=f.concat(M)}for(let m=0,g=f.length;m<g;m++){let M=f[m];r.push(M.x,M.y,0),s.push(0,0,1),a.push(M.x,M.y)}for(let m=0,g=v.length;m<g;m++){let M=v[m],y=M[0]+u,x=M[1]+u,w=M[2]+u;i.push(y,x,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Fg(t,e)}static fromJSON(e,t){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];i.push(a)}return new n(i,e.curveSegments)}};function Fg(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}var ra=class n extends Lt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new L,d=new L,f=[],p=[],v=[],m=[];for(let g=0;g<=i;g++){let M=[],y=g/i,x=a+y*o,w=e*Math.cos(x),T=Math.sqrt(e*e-w*w),_=0;g===0&&a===0?_=.5/t:g===i&&l===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){let P=b/t,R=r+P*s;u.x=-T*Math.cos(R),u.y=w,u.z=T*Math.sin(R),p.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(P+_,1-y),M.push(c++)}h.push(M)}for(let g=0;g<i;g++)for(let M=0;M<t;M++){let y=h[g][M+1],x=h[g][M],w=h[g+1][M],T=h[g+1][M+1];(g!==0||a>0)&&f.push(y,x,T),(g!==i-1||l<Math.PI)&&f.push(x,w,T)}this.setIndex(f),this.setAttribute("position",new pt(p,3)),this.setAttribute("normal",new pt(v,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var es=class n extends Lt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);let l=[],c=[],h=[],u=[],d=new L,f=new L,p=new L;for(let v=0;v<=i;v++){let m=a+v/i*o;for(let g=0;g<=r;g++){let M=g/r*s;f.x=(e+t*Math.cos(m))*Math.cos(M),f.y=(e+t*Math.cos(m))*Math.sin(M),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(M),d.y=e*Math.sin(M),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/r),u.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=r;m++){let g=(r+1)*v+m-1,M=(r+1)*(v-1)+m-1,y=(r+1)*(v-1)+m,x=(r+1)*v+m;l.push(g,M,x),l.push(M,y,x)}this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var br=class n extends Lt{constructor(e=new mo(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,l=new L,c=new Se,h=new L,u=[],d=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new pt(u,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(f,2));function v(){for(let y=0;y<t;y++)m(y);m(s===!1?t:0),M(),g()}function m(y){h=e.getPointAt(y/t,h);let x=a.normals[y],w=a.binormals[y];for(let T=0;T<=r;T++){let _=T/r*Math.PI*2,b=Math.sin(_),P=-Math.cos(_);l.x=P*x.x+b*w.x,l.y=P*x.y+b*w.y,l.z=P*x.z+b*w.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let y=1;y<=t;y++)for(let x=1;x<=r;x++){let w=(r+1)*(y-1)+(x-1),T=(r+1)*y+(x-1),_=(r+1)*y+x,b=(r+1)*(y-1)+x;p.push(w,T,b),p.push(T,_,b)}}function M(){for(let y=0;y<=t;y++)for(let x=0;x<=r;x++)c.x=y/t,c.y=x/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new xu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ls(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(Kf(r))r.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Kf(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function xn(n){let e={};for(let t=0;t<n.length;t++){let i=ls(n[t]);for(let r in i)e[r]=i[r]}return e}function Kf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Ug(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ku(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var jp={clone:ls,merge:xn},Og=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ii=class extends xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Og,this.fragmentShader=Bg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ls(e.uniforms),this.uniformsGroups=Ug(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Pe().setHex(r.value);break;case"v2":this.uniforms[i].value=new Se().fromArray(r.value);break;case"v3":this.uniforms[i].value=new L().fromArray(r.value);break;case"v4":this.uniforms[i].value=new xt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Xe().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Ve().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},oc=class extends Ii{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},rn=class extends xi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zo,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},gn=class extends rn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Se(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Xr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Xr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var So=class extends xi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zo,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=Sc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},lc=class extends xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cc=class extends xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function zs(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ol(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Er=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},hc=class extends Er{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fu,endingEnd:fu}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case pu:s=e,o=2*t-i;break;case mu:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case pu:a=e,l=2*i-t;break;case mu:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-t)/(r-t),v=p*p,m=v*p,g=-d*m+2*d*v-d*p,M=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*p+1,y=(-1-f)*m+(1.5+f)*v+.5*p,x=f*m-f*v;for(let w=0;w!==o;++w)s[w]=g*a[h+w]+M*a[c+w]+y*a[l+w]+x*a[u+w];return s}},uc=class extends Er{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(r-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},dc=class extends Er{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},fc=class extends Er{interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-t)/(r-t),v=1-p;for(let m=0;m!==o;++m)s[m]=a[c+m]*v+a[l+m]*p;return s}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let v=a[c+p],m=a[l+p],g=f*d+p*2,M=u[g],y=u[g+1],x=e*d+p*2,w=h[x],T=h[x+1],_=kg(i,t,M,w,r);s[p]=em(_,v,y,T,m)}return s}};function em(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function zg(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function kg(n,e,t,i,r){let s=(n-e)/(r-e);for(let a=0;a<8;a++){let o=em(s,e,t,i,r)-n;if(Math.abs(o)<1e-10)break;let l=zg(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Gn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zs(t,this.TimeBufferType),this.values=zs(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:zs(e.times,Array),values:zs(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Ol(e.settings)&&(i.settings={inTangents:zs(e.settings.inTangents,Array),outTangents:zs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Za:t=this.InterpolantFactoryMethodDiscrete;break;case Kl:t=this.InterpolantFactoryMethodLinear;break;case kl:t=this.InterpolantFactoryMethodSmooth;break;case du:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ze("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Za;case this.InterpolantFactoryMethodLinear:return Kl;case this.InterpolantFactoryMethodSmooth:return kl;case this.InterpolantFactoryMethodBezier:return du}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Ol(this.settings)&&(Qf(this.settings.inTangents,e),Qf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Ol(this.settings)&&(jf(this.settings.inTangents,e),jf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(He("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(He("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){He("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){He("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&G0(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){He("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===kl,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(r)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let v=t[u+p];if(v!==t[d+p]||v!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Ol(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Qf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function jf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=Kl;var wr=class extends Gn{constructor(e,t,i){super(e,t,i)}};wr.prototype.ValueTypeName="bool";wr.prototype.ValueBufferType=Array;wr.prototype.DefaultInterpolation=Za;wr.prototype.InterpolantFactoryMethodLinear=void 0;wr.prototype.InterpolantFactoryMethodSmooth=void 0;var pc=class extends Gn{constructor(e,t,i,r){super(e,t,i,r)}};pc.prototype.ValueTypeName="color";var mc=class extends Gn{constructor(e,t,i,r){super(e,t,i,r)}};mc.prototype.ValueTypeName="number";var gc=class extends Er{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)pn.slerpFlat(s,0,a,c-o,a,c,l);return s}},bo=class extends Gn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new gc(this.times,this.values,this.getValueSize(),e)}};bo.prototype.ValueTypeName="quaternion";bo.prototype.InterpolantFactoryMethodSmooth=void 0;var Tr=class extends Gn{constructor(e,t,i){super(e,t,i)}};Tr.prototype.ValueTypeName="string";Tr.prototype.ValueBufferType=Array;Tr.prototype.DefaultInterpolation=Za;Tr.prototype.InterpolantFactoryMethodLinear=void 0;Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var xc=class extends Gn{constructor(e,t,i,r){super(e,t,i,r)}};xc.prototype.ValueTypeName="vector";var Gl={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(ep(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!ep(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function ep(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var _c=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},tm=new _c,sa=class{constructor(e){this.manager=e!==void 0?e:tm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};sa.DEFAULT_MATERIAL_NAME="__DEFAULT";var ks=new WeakMap,vc=class extends sa{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Gl.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let u=ks.get(a);u===void 0&&(u=[],ks.set(a,u)),u.push({onLoad:t,onError:r})}return a}let o=Ys("img");function l(){h(),t&&t(this);let u=ks.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}ks.delete(this),s.manager.itemEnd(e)}function c(u){h(),r&&r(u),Gl.remove(`image:${e}`);let d=ks.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}ks.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Gl.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Eo=class extends sa{constructor(e){super(e)}load(e,t,i,r){let s=new mn,a=new vc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}},ts=class extends Dt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},wo=class extends ts{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},hu=new Ve,tp=new L,np=new L,aa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mr,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;tp.setFromMatrixPosition(e.matrixWorld),t.position.copy(tp),np.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(np),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){hu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(hu,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===qs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(hu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Bl=new L,zl=new pn,Ri=new L,To=class extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Bl,zl,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bl,zl,Ri.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Bl,zl,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bl,zl,Ri.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},vr=new L,ip=new Se,rp=new Se,nn=class extends To{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Qa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Oh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qa*2*Math.atan(Math.tan(Oh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){vr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vr.x,vr.y).multiplyScalar(-e/vr.z),vr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vr.x,vr.y).multiplyScalar(-e/vr.z)}getViewSize(e,t){return this.getViewBounds(e,ip,rp),t.subVectors(rp,ip)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Oh*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Mu=class extends aa{constructor(){super(new nn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Qa*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ao=class extends ts{constructor(e,t,i=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Mu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Su=class extends aa{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0}},Ro=class extends ts{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Su}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Co=class extends To{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bu=class extends aa{constructor(){super(new Co(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oa=class extends ts{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.shadow=new bu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Hs=-90,Gs=1,la=class extends Dt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new nn(Hs,Gs,e,t);r.layers=this.layers,this.add(r);let s=new nn(Hs,Gs,e,t);s.layers=this.layers,this.add(s);let a=new nn(Hs,Gs,e,t);a.layers=this.layers,this.add(a);let o=new nn(Hs,Gs,e,t);o.layers=this.layers,this.add(o);let l=new nn(Hs,Gs,e,t);l.layers=this.layers,this.add(l);let c=new nn(Hs,Gs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===$n)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===qs)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},yc=class extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Qu="\\[\\]\\.:\\/",Hg=new RegExp("["+Qu+"]","g"),ju="[^"+Qu+"]",Gg="[^"+Qu.replace("\\.","")+"]",Vg=/((?:WC+[\/:])*)/.source.replace("WC",ju),Wg=/(WCOD+)?/.source.replace("WCOD",Gg),Xg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ju),qg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ju),Yg=new RegExp("^"+Vg+Wg+Xg+qg+"$"),Zg=["material","materials","bones","map"],Eu=class{constructor(e,t,i){let r=i||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},At=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Hg,"")}static parseTrackName(e){let t=Yg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Zg.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){He("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){He("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){He("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){He("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){He("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;He("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=Eu;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var OS=new Float32Array(1);var sp=new Ve,Po=class{constructor(e,t,i=0,r=1/0){this.ray=new Jr(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new $s,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):He("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return sp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sp),this}intersectObject(e,t=!0,i=[]){return wu(e,this,i,t),i.sort(ap),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)wu(e[r],this,i,t);return i.sort(ap),i}};function ap(n,e){return n.distance-e.distance}function wu(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,o=s.length;a<o;a++)wu(s[a],e,t,!0)}}var sd=class sd{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};sd.prototype.isMatrix2=!0;var Tu=sd;function ed(n,e,t,i){let r=Jg(i);switch(t){case Vu:return n*e;case Cc:return n*e/r.components*r.byteLength;case Pc:return n*e/r.components*r.byteLength;case Ar:return n*e*2/r.components*r.byteLength;case Ic:return n*e*2/r.components*r.byteLength;case Wu:return n*e*3/r.components*r.byteLength;case jn:return n*e*4/r.components*r.byteLength;case Dc:return n*e*4/r.components*r.byteLength;case Lo:case No:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Fo:case Uo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nc:case Uc:return Math.max(n,16)*Math.max(e,8)/4;case Lc:case Fc:return Math.max(n,8)*Math.max(e,8)/2;case Oc:case Bc:case kc:case Hc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case zc:case Oo:case Gc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Xc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case qc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Yc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Zc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case $c:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Kc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case jc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case eh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case th:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case nh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ih:case rh:case sh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ah:case oh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Bo:case lh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jg(n){switch(n){case Ln:case zu:return{byteLength:1,components:1};case da:case ku:case yi:return{byteLength:2,components:1};case Ac:case Rc:return{byteLength:2,components:4};case vi:case Tc:case Vn:return{byteLength:4,components:1};case Hu:case Gu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function bm(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Kg(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],v=u[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let v=u[f];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Qg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jg=`#ifdef USE_ALPHAHASH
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
#endif`,ex=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ix=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rx=`#ifdef USE_AOMAP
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
#endif`,sx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ax=`#ifdef USE_BATCHING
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
#endif`,ox=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ux=`#ifdef USE_IRIDESCENCE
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
#endif`,dx=`#ifdef USE_BUMPMAP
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
#endif`,fx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,px=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_x=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Mx=`#define PI 3.141592653589793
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
} // validated`,Sx=`vec3 transformedNormal = objectNormal;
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
#endif`,bx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ex=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ax="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cx=`#ifdef USE_ENVMAP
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
#endif`,Px=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ix=`#ifdef USE_ENVMAP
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
#endif`,Dx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lx=`#ifdef USE_ENVMAP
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
#endif`,Nx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ux=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ox=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bx=`#ifdef USE_GRADIENTMAP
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
}`,zx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Vx=`#ifdef USE_ENVMAP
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
#endif`,Wx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zx=`PhysicalMaterial material;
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
#endif`,Jx=`uniform sampler2D dfgLUT;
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
}`,$x=`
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
#endif`,Kx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,e_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,t_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,r_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,s_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,a_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,o_=`#if defined( USE_POINTS_UV )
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
#endif`,l_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,c_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,h_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,u_=`#if defined( USE_MORPHCOLORS )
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
#endif`,d_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f_=`#ifdef USE_MORPHTARGETS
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
#endif`,p_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,g_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,x_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,__=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,y_=`#ifdef USE_NORMALMAP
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
#endif`,M_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,S_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,b_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,E_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,w_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,T_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,A_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,R_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,C_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,I_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,D_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,U_=`float getShadowMask() {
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
}`,O_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B_=`#ifdef USE_SKINNING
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
#endif`,z_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,k_=`#ifdef USE_SKINNING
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
#endif`,H_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,G_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,V_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,W_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,X_=`#ifdef USE_TRANSMISSION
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
#endif`,q_=`#ifdef USE_TRANSMISSION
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
#endif`,Y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,K_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Q_=`uniform sampler2D t2D;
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
}`,j_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ev=`uniform float backgroundBlurriness;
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
}`,tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iv=`#include <common>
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
}`,rv=`#if DEPTH_PACKING == 3200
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
}`,sv=`#define DISTANCE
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
}`,av=`#define DISTANCE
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
}`,ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cv=`uniform float scale;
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
}`,hv=`uniform vec3 diffuse;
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
}`,uv=`#include <common>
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
}`,dv=`uniform vec3 diffuse;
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
}`,fv=`#define LAMBERT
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
}`,pv=`#define LAMBERT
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
}`,mv=`#define MATCAP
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
}`,gv=`#define MATCAP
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
}`,xv=`#define NORMAL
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
}`,_v=`#define NORMAL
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
}`,vv=`#define PHONG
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
}`,yv=`#define PHONG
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
}`,Mv=`#define STANDARD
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
}`,Sv=`#define STANDARD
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
}`,bv=`#define TOON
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
}`,Ev=`#define TOON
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
}`,wv=`uniform float size;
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
}`,Tv=`uniform vec3 diffuse;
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
}`,Av=`#include <common>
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
}`,Rv=`uniform vec3 color;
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
}`,Cv=`uniform float rotation;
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
}`,Pv=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Qg,alphahash_pars_fragment:jg,alphamap_fragment:ex,alphamap_pars_fragment:tx,alphatest_fragment:nx,alphatest_pars_fragment:ix,aomap_fragment:rx,aomap_pars_fragment:sx,batching_pars_vertex:ax,batching_vertex:ox,begin_vertex:lx,beginnormal_vertex:cx,bsdfs:hx,iridescence_fragment:ux,bumpmap_pars_fragment:dx,clipping_planes_fragment:fx,clipping_planes_pars_fragment:px,clipping_planes_pars_vertex:mx,clipping_planes_vertex:gx,color_fragment:xx,color_pars_fragment:_x,color_pars_vertex:vx,color_vertex:yx,common:Mx,defaultnormal_vertex:Sx,displacementmap_pars_vertex:bx,displacementmap_vertex:Ex,emissivemap_fragment:wx,emissivemap_pars_fragment:Tx,colorspace_fragment:Ax,colorspace_pars_fragment:Rx,envmap_fragment:Cx,envmap_common_pars_fragment:Px,envmap_pars_fragment:Ix,envmap_pars_vertex:Dx,envmap_physical_pars_fragment:Vx,envmap_vertex:Lx,fog_vertex:Nx,fog_pars_vertex:Fx,fog_fragment:Ux,fog_pars_fragment:Ox,gradientmap_pars_fragment:Bx,lightmap_pars_fragment:zx,lights_lambert_fragment:kx,lights_lambert_pars_fragment:Hx,lights_pars_begin:Gx,lights_toon_fragment:Wx,lights_toon_pars_fragment:Xx,lights_phong_fragment:qx,lights_phong_pars_fragment:Yx,lights_physical_fragment:Zx,lights_physical_pars_fragment:Jx,lights_fragment_begin:$x,lights_fragment_maps:Kx,lights_fragment_end:Qx,lightprobes_pars_fragment:jx,logdepthbuf_fragment:e_,logdepthbuf_pars_fragment:t_,logdepthbuf_pars_vertex:n_,logdepthbuf_vertex:i_,map_fragment:r_,map_pars_fragment:s_,map_particle_fragment:a_,map_particle_pars_fragment:o_,metalnessmap_fragment:l_,metalnessmap_pars_fragment:c_,morphinstance_vertex:h_,morphcolor_vertex:u_,morphnormal_vertex:d_,morphtarget_pars_vertex:f_,morphtarget_vertex:p_,normal_fragment_begin:m_,normal_fragment_maps:g_,normal_pars_fragment:x_,normal_pars_vertex:__,normal_vertex:v_,normalmap_pars_fragment:y_,clearcoat_normal_fragment_begin:M_,clearcoat_normal_fragment_maps:S_,clearcoat_pars_fragment:b_,iridescence_pars_fragment:E_,opaque_fragment:w_,packing:T_,premultiplied_alpha_fragment:A_,project_vertex:R_,dithering_fragment:C_,dithering_pars_fragment:P_,roughnessmap_fragment:I_,roughnessmap_pars_fragment:D_,shadowmap_pars_fragment:L_,shadowmap_pars_vertex:N_,shadowmap_vertex:F_,shadowmask_pars_fragment:U_,skinbase_vertex:O_,skinning_pars_vertex:B_,skinning_vertex:z_,skinnormal_vertex:k_,specularmap_fragment:H_,specularmap_pars_fragment:G_,tonemapping_fragment:V_,tonemapping_pars_fragment:W_,transmission_fragment:X_,transmission_pars_fragment:q_,uv_pars_fragment:Y_,uv_pars_vertex:Z_,uv_vertex:J_,worldpos_vertex:$_,background_vert:K_,background_frag:Q_,backgroundCube_vert:j_,backgroundCube_frag:ev,cube_vert:tv,cube_frag:nv,depth_vert:iv,depth_frag:rv,distance_vert:sv,distance_frag:av,equirect_vert:ov,equirect_frag:lv,linedashed_vert:cv,linedashed_frag:hv,meshbasic_vert:uv,meshbasic_frag:dv,meshlambert_vert:fv,meshlambert_frag:pv,meshmatcap_vert:mv,meshmatcap_frag:gv,meshnormal_vert:xv,meshnormal_frag:_v,meshphong_vert:vv,meshphong_frag:yv,meshphysical_vert:Mv,meshphysical_frag:Sv,meshtoon_vert:bv,meshtoon_frag:Ev,points_vert:wv,points_frag:Tv,shadow_vert:Av,shadow_frag:Rv,sprite_vert:Cv,sprite_frag:Pv},be={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Fi={basic:{uniforms:xn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:xn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Pe(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:xn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:xn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:xn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Pe(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:xn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:xn([be.points,be.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:xn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:xn([be.common,be.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:xn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:xn([be.sprite,be.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:xn([be.common,be.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:xn([be.lights,be.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Fi.physical={uniforms:xn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var hh={r:0,b:0,g:0},Iv=new Ve,Em=new Xe;Em.set(-1,0,0,0,1,0,0,0,1);function Dv(n,e,t,i,r,s){let a=new Pe(0),o=r===!0?0:1,l,c,h=null,u=0,d=null;function f(M){let y=M.isScene===!0?M.background:null;if(y&&y.isTexture){let x=M.backgroundBlurriness>0;y=e.get(y,x)}return y}function p(M){let y=!1,x=f(M);x===null?m(a,o):x&&x.isColor&&(m(x,1),y=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(M,y){let x=f(y);x&&x.isCubeTexture?(c===void 0&&(c=new $e(new Qn(1,1,1),new Ii({name:"BackgroundCubeMaterial",uniforms:ls(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Iv.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Em),c.material.toneMapped=rt.getTransfer(x.colorSpace)!==ft,(h!==x||u!==x.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new $e(new Sr(2,2),new Ii({name:"BackgroundMaterial",uniforms:ls(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=rt.getTransfer(x.colorSpace)!==ft,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,y){M.getRGB(hh,Ku(n)),t.buffers.color.setClear(hh.r,hh.g,hh.b,y,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),o=y,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,m(a,o)},render:p,addToRenderList:v,dispose:g}}function Lv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,a=!1;function o(D,F,B,C,H){let W=!1,V=u(D,C,B,F);s!==V&&(s=V,c(s.object)),W=f(D,C,B,H),W&&p(D,C,B,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,x(D,F,B,C),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function u(D,F,B,C){let H=C.wireframe===!0,W=i[F.id];W===void 0&&(W={},i[F.id]=W);let V=D.isInstancedMesh===!0?D.id:0,ne=W[V];ne===void 0&&(ne={},W[V]=ne);let U=ne[B.id];U===void 0&&(U={},ne[B.id]=U);let X=U[H];return X===void 0&&(X=d(l()),U[H]=X),X}function d(D){let F=[],B=[],C=[];for(let H=0;H<t;H++)F[H]=0,B[H]=0,C[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:B,attributeDivisors:C,object:D,attributes:{},index:null}}function f(D,F,B,C){let H=s.attributes,W=F.attributes,V=0,ne=B.getAttributes();for(let U in ne)if(ne[U].location>=0){let J=H[U],le=W[U];if(le===void 0&&(U==="instanceMatrix"&&D.instanceMatrix&&(le=D.instanceMatrix),U==="instanceColor"&&D.instanceColor&&(le=D.instanceColor)),J===void 0||J.attribute!==le||le&&J.data!==le.data)return!0;V++}return s.attributesNum!==V||s.index!==C}function p(D,F,B,C){let H={},W=F.attributes,V=0,ne=B.getAttributes();for(let U in ne)if(ne[U].location>=0){let J=W[U];J===void 0&&(U==="instanceMatrix"&&D.instanceMatrix&&(J=D.instanceMatrix),U==="instanceColor"&&D.instanceColor&&(J=D.instanceColor));let le={};le.attribute=J,J&&J.data&&(le.data=J.data),H[U]=le,V++}s.attributes=H,s.attributesNum=V,s.index=C}function v(){let D=s.newAttributes;for(let F=0,B=D.length;F<B;F++)D[F]=0}function m(D){g(D,0)}function g(D,F){let B=s.newAttributes,C=s.enabledAttributes,H=s.attributeDivisors;B[D]=1,C[D]===0&&(n.enableVertexAttribArray(D),C[D]=1),H[D]!==F&&(n.vertexAttribDivisor(D,F),H[D]=F)}function M(){let D=s.newAttributes,F=s.enabledAttributes;for(let B=0,C=F.length;B<C;B++)F[B]!==D[B]&&(n.disableVertexAttribArray(B),F[B]=0)}function y(D,F,B,C,H,W,V){V===!0?n.vertexAttribIPointer(D,F,B,H,W):n.vertexAttribPointer(D,F,B,C,H,W)}function x(D,F,B,C){v();let H=C.attributes,W=B.getAttributes(),V=F.defaultAttributeValues;for(let ne in W){let U=W[ne];if(U.location>=0){let X=H[ne];if(X===void 0&&(ne==="instanceMatrix"&&D.instanceMatrix&&(X=D.instanceMatrix),ne==="instanceColor"&&D.instanceColor&&(X=D.instanceColor)),X!==void 0){let J=X.normalized,le=X.itemSize,Ce=e.get(X);if(Ce===void 0)continue;let Y=Ce.buffer,ae=Ce.type,ve=Ce.bytesPerElement,Te=ae===n.INT||ae===n.UNSIGNED_INT||X.gpuType===Tc;if(X.isInterleavedBufferAttribute){let re=X.data,Ue=re.isInterleavedBuffer===!0?re.stride:re.itemSize,K=X.offset;if(re.isInstancedInterleavedBuffer||re.isInstancedBufferAttribute){for(let te=0;te<U.locationSize;te++)g(U.location+te,re.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let te=0;te<U.locationSize;te++)m(U.location+te);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let te=0;te<U.locationSize;te++)y(U.location+te,le/U.locationSize,ae,J,Ue*ve,(K+le/U.locationSize*te)*ve,Te)}else{if(X.isInstancedBufferAttribute){for(let re=0;re<U.locationSize;re++)g(U.location+re,X.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let re=0;re<U.locationSize;re++)m(U.location+re);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let re=0;re<U.locationSize;re++)y(U.location+re,le/U.locationSize,ae,J,le*ve,le/U.locationSize*re*ve,Te)}}else if(V!==void 0){let J=V[ne];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(U.location,J);break;case 3:n.vertexAttrib3fv(U.location,J);break;case 4:n.vertexAttrib4fv(U.location,J);break;default:n.vertexAttrib1fv(U.location,J)}}}}M()}function w(){P();for(let D in i){let F=i[D];for(let B in F){let C=F[B];for(let H in C){let W=C[H];for(let V in W)h(W[V].object),delete W[V];delete C[H]}}delete i[D]}}function T(D){if(i[D.id]===void 0)return;let F=i[D.id];for(let B in F){let C=F[B];for(let H in C){let W=C[H];for(let V in W)h(W[V].object),delete W[V];delete C[H]}}delete i[D.id]}function _(D){for(let F in i){let B=i[F];for(let C in B){let H=B[C];if(H[D.id]===void 0)continue;let W=H[D.id];for(let V in W)h(W[V].object),delete W[V];delete H[D.id]}}}function b(D){for(let F in i){let B=i[F],C=D.isInstancedMesh===!0?D.id:0,H=B[C];if(H!==void 0){for(let W in H){let V=H[W];for(let ne in V)h(V[ne].object),delete V[ne];delete H[W]}delete B[C],Object.keys(B).length===0&&delete i[F]}}}function P(){R(),a=!0,s!==r&&(s=r,c(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function Nv(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function Fv(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(_){return!(_!==jn&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let b=_===yi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Ln&&_!==Vn&&!b&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ze("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:x,maxSamples:w,samples:T}}function Uv(n){let e=this,t=null,i=0,r=!1,s=!1,a=new pi,o=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||r;return r=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!r||p===null||p.length===0||s&&!m)s?h(null):c();else{let M=s?0:i,y=M*4,x=g.clippingState||null;l.value=x,x=h(p,d,y,f);for(let w=0;w!==y;++w)x[w]=t[w];g.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,p){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=f+v*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,x=f;y!==v;++y,x+=4)a.copy(u[y]).applyMatrix4(M,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var Go=class extends kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ao(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Qn(5,5,5),s=new Ii({name:"CubemapFromEquirect",uniforms:ls(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xt,blending:is});s.uniforms.tEquirect.value=t;let a=new $e(r,s),o=t.minFilter;return t.minFilter===_i&&(t.minFilter=Wt),new la(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},nm=256,Ov=3,Bv=20,wm=256,Tm=16,zv=3,kv=new L,Hv=new Pe,pa=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new la(1,10,null),this._boxMesh=new $e(new Qn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:a=256,position:o=kv}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Hv));let m=new la(i,r,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(nm,Wp(e))}_fromTexture(e,t){e.mapping===as||e.mapping===ua?this._setSize(e.image.length===0?nm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=im(e,!1,!1),i=Math.log2(e)-Ov;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=im(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===as||e.mapping===ua?(this._cubemapMaterial===null&&(this._cubemapMaterial=sm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Gv(),this._integrationMaterial=Vv());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Tm);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-zv)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(wm*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Wv());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}};function im(n,e,t){return new Go(n,{minFilter:_i,generateMipmaps:e,type:yi,colorSpace:Ja,depthBuffer:t})}function Vo(n,e,t){return new Ii({name:n,uniforms:e,vertexShader:je.cube_vert,fragmentShader:t,side:Xt,blending:is,depthTest:!1,depthWrite:!1})}function Gv(){return Vo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wm}u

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
	`)}function Vv(){return Vo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tm}},`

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
	`)}function Wv(){return Vo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Bv}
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
	`)}function rm(){return Vo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sm(){return Vo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Xv(n){let e=new WeakMap,t=new WeakMap,i=null;function r(d,f=!1){return d==null?null:f?a(d):s(d)}function s(d){if(d&&d.isTexture){let f=d.mapping;if(f===bc||f===Ec)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let v=new Go(p.height);return v.fromEquirectangularTexture(n,d),e.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===bc||f===Ec,v=f===as||f===ua;if(p||v){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new pa(n)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let M=d.image;return p&&M&&M.height>0||v&&M&&l(M)?(i===null&&(i=new pa(n)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===bc?d.mapping=as:f===Ec&&(d.mapping=ua),d}function l(d){let f=0,p=6;for(let v=0;v<p;v++)d[v]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:u}}function qv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Xr("WebGLRenderer: "+i+" extension not supported."),r}}}function Yv(n,e,t,i){let r={},s=new WeakMap,a=new FinalizationRegistry(p=>delete r[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete r[p.id],a.unregister(p);let v=s.get(p);v&&(e.remove(v),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return r[v.id]!==void 0||(v.addEventListener("dispose",o),r[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(p){let v=p.attributes;for(let m in v)e.update(v[m],n.ARRAY_BUFFER)}function u(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let M=v!==null?v.array.length:m.array.length/3-1,y=m.count>=65535?no:to,x=new y(Math.ceil(M/3)*6,1),w=x.array;if(v!==null){let _=v.array;g=v.version;for(let b=0,P=0;b<M;b+=3){let R=_[b+0],D=_[b+1],F=_[b+2];w[P++]=R,w[P++]=D,w[P++]=D,w[P++]=F,w[P++]=F,w[P++]=R}}else{g=m.version;for(let _=0,b=0;_<M;_+=3){let P=_+0,R=_+1,D=_+2;w[b++]=P,w[b++]=R,w[b++]=R,w[b++]=D,w[b++]=D,w[b++]=P}}x.version=g;let T=s.get(p);T&&e.remove(T),s.set(p,x)}function d(p){let v=s.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&u(p)}else u(p);return s.get(p)}function f(){for(let p in r){let v=r[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Zv(n,e,t){let i;function r(u){i=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,s,u*a),t.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,s,u*a,f),t.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,u,0,f);let v=0;for(let m=0;m<f;m++)v+=d[m];t.update(v,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Jv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:He("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function $v(n,e,t){let i=new WeakMap,r=new xt;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let P=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],y=0;f===!0&&(y=1),p===!0&&(y=2),v===!0&&(y=3);let x=o.attributes.position.count*y,w=1;x>e.maxTextureSize&&(w=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let T=new Float32Array(x*w*4*u),_=new ja(T,x,w,u);_.type=Vn,_.needsUpdate=!0;let b=y*4;for(let R=0;R<u;R++){let D=m[R],F=g[R],B=M[R],C=x*w*4*R;for(let H=0;H<D.count;H++){let W=H*b;f===!0&&(r.fromBufferAttribute(D,H),T[C+W+0]=r.x,T[C+W+1]=r.y,T[C+W+2]=r.z,T[C+W+3]=0),p===!0&&(r.fromBufferAttribute(F,H),T[C+W+4]=r.x,T[C+W+5]=r.y,T[C+W+6]=r.z,T[C+W+7]=0),v===!0&&(r.fromBufferAttribute(B,H),T[C+W+8]=r.x,T[C+W+9]=r.y,T[C+W+10]=r.z,T[C+W+11]=B.itemSize===4?r.w:1)}}d={count:u,texture:_,size:new Se(x,w)},i.set(o,d),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function Kv(n,e,t,i,r){let s=new WeakMap;function a(c){let h=r.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==h&&(e.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return d}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Qv={[Du]:"LINEAR_TONE_MAPPING",[Lu]:"REINHARD_TONE_MAPPING",[Nu]:"CINEON_TONE_MAPPING",[Io]:"ACES_FILMIC_TONE_MAPPING",[Uu]:"AGX_TONE_MAPPING",[Ou]:"NEUTRAL_TONE_MAPPING",[Fu]:"CUSTOM_TONE_MAPPING"};function jv(n,e,t,i,r,s){let a=new kn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Lt;h.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new pt([0,2,0,0,2,0],2));let u=new oc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new $e(h,u),f=new Co(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,M=null,y=[],x=!1;this.setSize=function(w,T){a.setSize(w,T),o!==null&&o.setSize(w,T),l!==null&&l.setSize(w,T);for(let _=0;_<y.length;_++){let b=y[_];b.setSize&&b.setSize(w,T)}},this.setEffects=function(w){y=w,x=y.length>0&&y[0].isRenderPass===!0;let T=a.width,_=a.height;y.length>0&&o===null&&(o=new kn(T,_,{type:yi,depthBuffer:!1,stencilBuffer:!1}),l=new kn(T,_,{type:yi,depthBuffer:!1,stencilBuffer:!1}));let b=r===!0&&y.some(P=>P.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new Qi(T,_),s===!0&&(c.format=tr,c.type=os)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let P=0;P<y.length;P++){let R=y[P];R.setSize&&R.setSize(T,_),b&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(w,T){if(m||w.toneMapping===Li&&y.length===0)return!1;if(M=T,T!==null){let _=T.width,b=T.height;(a.width!==_||a.height!==b)&&this.setSize(_,b)}return x===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=Li,!0},this.hasRenderPass=function(){return x},this.end=function(w,T){w.toneMapping=g,m=!0;let _=a,b=o;for(let P=0;P<y.length;P++){let R=y[P];R.enabled!==!1&&(R.render(w,b,_,T),R.needsSwap!==!1&&(_=b,b=b===o?l:o))}if(p!==w.outputColorSpace||v!==w.toneMapping){p=w.outputColorSpace,v=w.toneMapping,u.defines={},rt.getTransfer(p)===ft&&(u.defines.SRGB_TRANSFER="");let P=Qv[v];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,w.setRenderTarget(M),w.render(d,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Am=new mn,Rm=new Qi(1,1),Cm=new lo(1),Pm=new ja,Im=new ec,Dm=new ao,am=[],om=[],lm=new Float32Array(16),cm=new Float32Array(9),hm=new Float32Array(4);function ma(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=am[r];if(s===void 0&&(s=new Float32Array(r),am[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Yt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function fh(n,e){let t=om[e];t===void 0&&(t=new Int32Array(e),om[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ey(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ty(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2fv(this.addr,e),Yt(t,e)}}function ny(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;n.uniform3fv(this.addr,e),Yt(t,e)}}function iy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4fv(this.addr,e),Yt(t,e)}}function ry(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;hm.set(i),n.uniformMatrix2fv(this.addr,!1,hm),Yt(t,i)}}function sy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;cm.set(i),n.uniformMatrix3fv(this.addr,!1,cm),Yt(t,i)}}function ay(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;lm.set(i),n.uniformMatrix4fv(this.addr,!1,lm),Yt(t,i)}}function oy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function ly(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2iv(this.addr,e),Yt(t,e)}}function cy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3iv(this.addr,e),Yt(t,e)}}function hy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4iv(this.addr,e),Yt(t,e)}}function uy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function dy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2uiv(this.addr,e),Yt(t,e)}}function fy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3uiv(this.addr,e),Yt(t,e)}}function py(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4uiv(this.addr,e),Yt(t,e)}}function ph(n){return n.version===0&&(n.compareFunction=Yu,n.needsUpdate=!0),n}function my(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=ph(Rm):s=Am,t.setTexture2D(e||s,r)}function gy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Im,r)}function xy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=ph(Cm):s=Dm,t.setTextureCube(e||s,r)}function _y(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Pm,r)}function vy(n){switch(n){case 5126:return ey;case 35664:return ty;case 35665:return ny;case 35666:return iy;case 35674:return ry;case 35675:return sy;case 35676:return ay;case 5124:case 35670:return oy;case 35667:case 35671:return ly;case 35668:case 35672:return cy;case 35669:case 35673:return hy;case 5125:return uy;case 36294:return dy;case 36295:return fy;case 36296:return py;case 35678:case 36198:case 36298:case 36306:case 35682:return my;case 35679:case 36299:case 36307:return gy;case 35680:case 36300:case 36308:case 36293:return xy;case 36289:case 36303:case 36311:case 36292:return _y}}function yy(n,e){n.uniform1fv(this.addr,e)}function My(n,e){let t=ma(e,this.size,2);n.uniform2fv(this.addr,t)}function Sy(n,e){let t=ma(e,this.size,3);n.uniform3fv(this.addr,t)}function by(n,e){let t=ma(e,this.size,4);n.uniform4fv(this.addr,t)}function Ey(n,e){let t=ma(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function wy(n,e){let t=ma(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ty(n,e){let t=ma(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Ay(n,e){n.uniform1iv(this.addr,e)}function Ry(n,e){n.uniform2iv(this.addr,e)}function Cy(n,e){n.uniform3iv(this.addr,e)}function Py(n,e){n.uniform4iv(this.addr,e)}function Iy(n,e){n.uniform1uiv(this.addr,e)}function Dy(n,e){n.uniform2uiv(this.addr,e)}function Ly(n,e){n.uniform3uiv(this.addr,e)}function Ny(n,e){n.uniform4uiv(this.addr,e)}function Fy(n,e,t){let i=this.cache,r=e.length,s=fh(t,r);qt(i,s)||(n.uniform1iv(this.addr,s),Yt(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=ph(Rm):a=Am;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function Uy(n,e,t){let i=this.cache,r=e.length,s=fh(t,r);qt(i,s)||(n.uniform1iv(this.addr,s),Yt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Im,s[a])}function Oy(n,e,t){let i=this.cache,r=e.length,s=fh(t,r);qt(i,s)||(n.uniform1iv(this.addr,s),Yt(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ph(Cm):a=Dm;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function By(n,e,t){let i=this.cache,r=e.length,s=fh(t,r);qt(i,s)||(n.uniform1iv(this.addr,s),Yt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Pm,s[a])}function zy(n){switch(n){case 5126:return yy;case 35664:return My;case 35665:return Sy;case 35666:return by;case 35674:return Ey;case 35675:return wy;case 35676:return Ty;case 5124:case 35670:return Ay;case 35667:case 35671:return Ry;case 35668:case 35672:return Cy;case 35669:case 35673:return Py;case 5125:return Iy;case 36294:return Dy;case 36295:return Ly;case 36296:return Ny;case 35678:case 36198:case 36298:case 36306:case 35682:return Fy;case 35679:case 36299:case 36307:return Uy;case 35680:case 36300:case 36308:case 36293:return Oy;case 36289:case 36303:case 36311:case 36292:return By}}var ld=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=vy(t.type)}},cd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zy(t.type)}},hd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},ad=/(\w+)(\])?(\[|\.)?/g;function um(n,e){n.seq.push(e),n.map[e.id]=e}function ky(n,e,t){let i=n.name,r=i.length;for(ad.lastIndex=0;;){let s=ad.exec(i),a=ad.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){um(t,c===void 0?new ld(o,n,e):new cd(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new hd(o),um(t,u)),t=u}}}var fa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);ky(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function dm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Hy=37297,Gy=0;function Vy(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var fm=new Xe;function Wy(n){rt._getMatrix(fm,rt.workingColorSpace,n);let e=`mat3( ${fm.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(n)){case $a:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function pm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Vy(n.getShaderSource(e),o)}else return s}function Xy(n,e){let t=Wy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var qy={[Du]:"Linear",[Lu]:"Reinhard",[Nu]:"Cineon",[Io]:"ACESFilmic",[Uu]:"AgX",[Ou]:"Neutral",[Fu]:"Custom"};function Yy(n,e){let t=qy[e];return t===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var uh=new L;function Zy(){rt.getLuminanceCoefficients(uh);let n=uh.x.toFixed(4),e=uh.y.toFixed(4),t=uh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ho).join(`
`)}function $y(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Ky(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ho(n){return n!==""}function mm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function gm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Qy=/^[ \t]*#include +<([\w\d./]+)>/gm;function ud(n){return n.replace(Qy,jy)}function jy(n,e){let t=je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ud(t)}var eM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xm(n){return n.replace(eM,tM)}function tM(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function _m(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var nM={[ns]:"SHADOWMAP_TYPE_PCF",[ca]:"SHADOWMAP_TYPE_VSM"};function iM(n){return nM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var rM={[ua]:"ENVMAP_MODE_REFRACTION"};function sM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":rM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var aM={[Sc]:"ENVMAP_BLENDING_MULTIPLY",[Rp]:"ENVMAP_BLENDING_MIX",[Cp]:"ENVMAP_BLENDING_ADD"};function oM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":aM[n.combine]||"ENVMAP_BLENDING_NONE"}function lM(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=iM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=sM(t),u=oM(t),d=Jy(t),f=$y(s),p=r.createProgram(),v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ho).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ho).join(`
`),m.length>0&&(m+=`
`)):(v=[_m(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ho).join(`
`),m=[_m(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Li?"#define TONE_MAPPING":"",t.toneMapping!==Li?je.tonemapping_pars_fragment:"",t.toneMapping!==Li?Yy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Xy("linearToOutputTexel",t.outputColorSpace),Zy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ho).join(`
`)),a=ud(a),a=mm(a,t),a=gm(a,t),o=ud(o),o=mm(o,t),o=gm(o,t),a=xm(a),o=xm(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Ju?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ju?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=g+v+a,y=g+m+o,x=dm(r,r.VERTEX_SHADER,M),w=dm(r,r.FRAGMENT_SHADER,y);r.attachShader(p,x),r.attachShader(p,w),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function T(R){if(n.debug.checkShaderErrors){let D=r.getProgramInfoLog(p)||"",F=r.getShaderInfoLog(x)||"",B=r.getShaderInfoLog(w)||"",C=D.trim(),H=F.trim(),W=B.trim(),V=!0,ne=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,x,w);else{let U=pm(r,x,"vertex"),X=pm(r,w,"fragment");He("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+C+`
`+U+`
`+X)}else C!==""?ze("WebGLProgram: Program Info Log:",C):(H===""||W==="")&&(ne=!1);ne&&(R.diagnostics={runnable:V,programLog:C,vertexShader:{log:H,prefix:v},fragmentShader:{log:W,prefix:m}})}r.deleteShader(x),r.deleteShader(w),_=new fa(r,p),b=Ky(r,p)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(p,Hy)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Gy++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=x,this.fragmentShader=w,this}var cM=0,dd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new fd(e),t.set(e,i)),i}},fd=class{constructor(e){this.id=cM++,this.code=e,this.usedTimes=0}};function hM(n){return n===Ar||n===Oo||n===Bo}function uM(n,e,t,i,r,s){let a=new $s,o=new dd,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,b,P,R,D,F){let B=R.fog,C=D.geometry,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,V=e.get(_.envMap||H,W),ne=d[_.type],U=i.precision;_.precision!==null&&(U=i.getMaxPrecision(_.precision),U!==_.precision&&ze("WebGLProgram.getParameters:",_.precision,"not supported, using",U,"instead."));let X=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,J=X!==void 0?X.length:0,le=0;C.morphAttributes.position!==void 0&&(le=1),C.morphAttributes.normal!==void 0&&(le=2),C.morphAttributes.color!==void 0&&(le=3);let Ce,Y,ae,ve;if(ne){let Me=Fi[ne];Ce=Me.vertexShader,Y=Me.fragmentShader}else{Ce=_.vertexShader,Y=_.fragmentShader;let Me=o.getVertexShaderStage(_),gt=o.getFragmentShaderStage(_);o.update(_,Me,gt),ae=Me.id,ve=gt.id}let Te=n.getRenderTarget(),re=n.state.buffers.depth.getReversed(),Ue=D.isInstancedMesh===!0,K=D.isBatchedMesh===!0,te=!!_.map,De=!!_.matcap,Ae=!!V,Ee=Ae&&V.isPMREMTexture===!0,Ze=!!_.aoMap,Je=!!_.lightMap,ct=!!_.bumpMap&&_.wireframe===!1,Mt=!!_.normalMap,Mn=!!_.displacementMap,Ut=!!_.emissiveMap,Sn=!!_.metalnessMap,cn=!!_.roughnessMap,bn=_.anisotropy>0,O=_.clearcoat>0,In=_.diffuseRoughness>0,Et=_.dispersion>0,wt=_.retroreflectivity>0,ye=_.iridescence>0,Vt=_.sheen>0,ke=_.transmission>0,qe=bn&&!!_.anisotropyMap,A=O&&!!_.clearcoatMap,S=O&&!!_.clearcoatNormalMap,k=O&&!!_.clearcoatRoughnessMap,ie=In&&!!_.diffuseRoughnessMap,ee=ye&&!!_.iridescenceMap,ce=ye&&!!_.iridescenceThicknessMap,ge=Vt&&!!_.sheenColorMap,$=Vt&&!!_.sheenRoughnessMap,Q=!!_.specularMap,ue=!!_.specularColorMap,I=!!_.specularIntensityMap,j=ke&&!!_.transmissionMap,Z=ke&&!!_.thicknessMap,de=!!_.gradientMap,oe=!!_.alphaMap,he=_.alphaTest>0,Oe=!!_.alphaHash,Qe=!!_.extensions,se=Li;_.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(se=n.toneMapping);let Be=Ee?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ke={shaderID:ne,shaderType:_.type,shaderName:_.name,vertexShader:Ce,fragmentShader:Y,defines:_.defines,customVertexShaderID:ae,customFragmentShaderID:ve,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:U,batching:K,batchingColor:K&&D._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&D.instanceColor!==null,instancingMorph:Ue&&D.morphTexture!==null,outputColorSpace:Te===null?n.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:te,matcap:De,envMap:Ae,envMapMode:Ae&&V.mapping,envMapPMREM:Ee,envMapMaxLod:Ee?Be.length-1:null,envMapSize:Ee?Be[0].width:null,aoMap:Ze,lightMap:Je,bumpMap:ct,normalMap:Mt,displacementMap:Mn,emissiveMap:Ut,normalMapObjectSpace:Mt&&_.normalMapType===Lp,normalMapTangentSpace:Mt&&_.normalMapType===zo,packedNormalMap:Mt&&_.normalMapType===zo&&hM(_.normalMap.format),metalnessMap:Sn,roughnessMap:cn,anisotropy:bn,anisotropyMap:qe,clearcoat:O,clearcoatMap:A,clearcoatNormalMap:S,clearcoatRoughnessMap:k,diffuseRoughness:In,diffuseRoughnessMap:ie,dispersion:Et,retroreflection:wt,iridescence:ye,iridescenceMap:ee,iridescenceThicknessMap:ce,sheen:Vt,sheenColorMap:ge,sheenRoughnessMap:$,specularMap:Q,specularColorMap:ue,specularIntensityMap:I,transmission:ke,transmissionMap:j,thicknessMap:Z,gradientMap:de,opaque:_.transparent===!1&&_.blending===ha&&_.alphaToCoverage===!1,alphaMap:oe,alphaTest:he,alphaHash:Oe,combine:_.combine,mapUv:te&&f(_.map.channel),aoMapUv:Ze&&f(_.aoMap.channel),lightMapUv:Je&&f(_.lightMap.channel),bumpMapUv:ct&&f(_.bumpMap.channel),normalMapUv:Mt&&f(_.normalMap.channel),displacementMapUv:Mn&&f(_.displacementMap.channel),emissiveMapUv:Ut&&f(_.emissiveMap.channel),metalnessMapUv:Sn&&f(_.metalnessMap.channel),roughnessMapUv:cn&&f(_.roughnessMap.channel),anisotropyMapUv:qe&&f(_.anisotropyMap.channel),clearcoatMapUv:A&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(_.sheenRoughnessMap.channel),specularMapUv:Q&&f(_.specularMap.channel),specularColorMapUv:ue&&f(_.specularColorMap.channel),specularIntensityMapUv:I&&f(_.specularIntensityMap.channel),transmissionMapUv:j&&f(_.transmissionMap.channel),thicknessMapUv:Z&&f(_.thicknessMap.channel),alphaMapUv:oe&&f(_.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Mt||bn),vertexNormals:!!C.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!C.attributes.uv&&(te||oe),fog:!!B,useFog:_.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||C.attributes.normal===void 0&&Mt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:re,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:le,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:F.filter(Me=>Me.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:se,decodeVideoTexture:te&&_.map.isVideoTexture===!0&&rt.getTransfer(_.map.colorSpace)===ft,decodeVideoTextureEmissive:Ut&&_.emissiveMap.isVideoTexture===!0&&rt.getTransfer(_.emissiveMap.colorSpace)===ft,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===sn,flipSided:_.side===Xt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Qe&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&_.extensions.multiDraw===!0||K)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ke.vertexUv1s=l.has(1),Ke.vertexUv2s=l.has(2),Ke.vertexUv3s=l.has(3),l.clear(),Ke}function v(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)b.push(P),b.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(m(b,_),g(b,_),b.push(n.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function m(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function g(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function M(_){let b=d[_.type],P;if(b){let R=Fi[b];P=jp.clone(R.uniforms)}else P=_.uniforms;return P}function y(_,b){let P=h.get(b);return P!==void 0?++P.usedTimes:(P=new lM(n,b,_,r),c.push(P),h.set(b,P)),P}function x(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:M,acquireProgram:y,releaseProgram:x,releaseShaderCache:w,programs:c,dispose:T}}function dM(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function fM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function vm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ym(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,v,m,g){let M=n[e];return M===void 0?(M={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:g},n[e]=M):(M.id=d.id,M.object=d,M.geometry=f,M.material=p,M.materialVariant=a(d),M.groupOrder=v,M.renderOrder=d.renderOrder,M.z=m,M.group=g),e++,M}function l(d,f,p,v,m,g,M){M.reversedDepth===!0&&(m=-m);let y=o(d,f,p,v,m,g);p.transmission>0?i.push(y):p.transparent===!0?r.push(y):t.push(y)}function c(d,f,p,v,m,g){let M=o(d,f,p,v,m,g);p.transmission>0?i.unshift(M):p.transparent===!0?r.unshift(M):t.unshift(M)}function h(d,f){t.length>1&&t.sort(d||fM),i.length>1&&i.sort(f||vm),r.length>1&&r.sort(f||vm)}function u(){for(let d=e,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:u,sort:h}}function pM(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new ym,n.set(i,[a])):r>=s.length?(a=new ym,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function mM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Pe};break;case"SpotLight":t={position:new L,direction:new L,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function gM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var xM=0;function _M(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function vM(n){let e=new mM,t=gM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);let r=new L,s=new Ve,a=new Ve;function o(c){let h=0,u=0,d=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let f=0,p=0,v=0,m=0,g=0,M=0,y=0,x=0,w=0,T=0,_=0,b=0,P=0,R=0;c.sort(_M);for(let F=0,B=c.length;F<B;F++){let C=c[F],H=C.color,W=C.intensity,V=C.distance,ne=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ar?ne=C.shadow.map.texture:ne=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=H.r*W,u+=H.g*W,d+=H.b*W;else if(C.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(C.sh.coefficients[U],W);R++}else if(C.isSunLight){let U=e.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let X=C.shadow,J=t.get(C);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[p]=J,i.sunShadowMap[p]=ne;let le=X.getViewportCount();for(let Ce=0;Ce<le;Ce++)i.sunShadowMatrix[v+Ce]=X.getMatrix(Ce),i.sunShadowCascade[v+Ce]=X._cascadeData[Ce];v+=le,p++}i.sun[f]=U,f++}else if(C.isDirectionalLight){let U=e.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let X=C.shadow,J=t.get(C);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,i.directionalShadow[m]=J,i.directionalShadowMap[m]=ne,i.directionalShadowMatrix[m]=C.shadow.matrix,w++}i.directional[m]=U,m++}else if(C.isSpotLight){let U=e.get(C);U.position.setFromMatrixPosition(C.matrixWorld),U.color.copy(H).multiplyScalar(W),U.distance=V,U.coneCos=Math.cos(C.angle),U.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),U.decay=C.decay,i.spot[M]=U;let X=C.shadow;if(C.map&&(i.spotLightMap[b]=C.map,b++,X.updateMatrices(C),C.castShadow&&P++),i.spotLightMatrix[M]=X.matrix,C.castShadow){let J=t.get(C);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,i.spotShadow[M]=J,i.spotShadowMap[M]=ne,_++}M++}else if(C.isRectAreaLight){let U=e.get(C);U.color.copy(H).multiplyScalar(W),U.halfWidth.set(C.width*.5,0,0),U.halfHeight.set(0,C.height*.5,0),i.rectArea[y]=U,y++}else if(C.isPointLight){let U=e.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),U.distance=C.distance,U.decay=C.decay,C.castShadow){let X=C.shadow,J=t.get(C);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,J.shadowCameraNear=X.camera.near,J.shadowCameraFar=X.camera.far,i.pointShadow[g]=J,i.pointShadowMap[g]=ne,i.pointShadowMatrix[g]=C.shadow.matrix,T++}i.point[g]=U,g++}else if(C.isHemisphereLight){let U=e.get(C);U.skyColor.copy(C.color).multiplyScalar(W),U.groundColor.copy(C.groundColor).multiplyScalar(W),i.hemi[x]=U,x++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let D=i.hash;(D.sunLength!==f||D.directionalLength!==m||D.pointLength!==g||D.spotLength!==M||D.rectAreaLength!==y||D.hemiLength!==x||D.numSunShadows!==p||D.numDirectionalShadows!==w||D.numPointShadows!==T||D.numSpotShadows!==_||D.numSpotMaps!==b||D.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=m,i.spot.length=M,i.rectArea.length=y,i.point.length=g,i.hemi.length=x,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+b-P,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=R,D.sunLength=f,D.directionalLength=m,D.pointLength=g,D.spotLength=M,D.rectAreaLength=y,D.hemiLength=x,D.numSunShadows=p,D.numDirectionalShadows=w,D.numPointShadows=T,D.numSpotShadows=_,D.numSpotMaps=b,D.numLightProbes=R,i.version=xM++)}function l(c,h){let u=0,d=0,f=0,p=0,v=0,m=0,g=h.matrixWorldInverse;for(let M=0,y=c.length;M<y;M++){let x=c[M];if(x.isSunLight){let w=i.sun[u];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(g),u++}else if(x.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(g),d++}else if(x.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(g),p++}else if(x.isRectAreaLight){let w=i.rectArea[v];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(g),a.identity(),s.copy(x.matrixWorld),s.premultiply(g),a.extractRotation(s),w.halfWidth.set(x.width*.5,0,0),w.halfHeight.set(0,x.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(x.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(g),f++}else if(x.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function Mm(n){let e=new vM(n),t=[],i=[],r=[];function s(u){h.camera=u,t.length=0,i.length=0,r.length=0}function a(u){u.isLightProbeGrid?r.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),r.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function yM(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Mm(n),e.set(r,[o])):s>=a.length?(o=new Mm(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var MM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,SM=`uniform sampler2D shadow_pass;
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
}`,bM=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],EM=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Sm=new Ve,ko=new L,od=new L;function wM(n,e,t){let i=new Mr,r=new Se,s=new Se,a=new xt,o=new lc,l=new cc,c={},h=t.maxTextureSize,u={[Di]:Xt,[Xt]:Di,[sn]:sn},d=new Ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:MM,fragmentShader:SM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Lt;p.setAttribute("position",new ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new $e(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ns;let g=this.type;this.render=function(T,_,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===cp&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ns);let P=n.getRenderTarget(),R=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),F=n.state;F.setBlending(is),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let B=g!==this.type;B&&_.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(H=>H.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,H=T.length;C<H;C++){let W=T[C],V=W.shadow;if(V===void 0){ze("WebGLShadowMap:",W,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);let ne=V.getFrameExtents();r.multiply(ne),s.copy(V.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/ne.x),r.x=s.x*ne.x,V.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/ne.y),r.y=s.y*ne.y,V.mapSize.y=s.y));let U=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=U,V.map===null||B===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===ca){if(W.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new kn(r.x,r.y,{format:Ar,type:yi,minFilter:Wt,magFilter:Wt,generateMipmaps:!1}),V.map.texture.name=W.name+".shadowMap",V.map.depthTexture=new Qi(r.x,r.y,Vn),V.map.depthTexture.name=W.name+".shadowMapDepth",V.map.depthTexture.format=$i,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=jt,V.map.depthTexture.magFilter=jt}else W.isPointLight?(V.map=new Go(r.x),V.map.depthTexture=new lo(r.x,vi)):(V.map=new kn(r.x,r.y),V.map.depthTexture=new Qi(r.x,r.y,vi)),V.map.depthTexture.name=W.name+".shadowMap",V.map.depthTexture.format=$i,this.type===ns?(V.map.depthTexture.compareFunction=U?qu:Xu,V.map.depthTexture.minFilter=Wt,V.map.depthTexture.magFilter=Wt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=jt,V.map.depthTexture.magFilter=jt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==r.x||V.map.height!==r.y)&&V.map.setSize(r.x,r.y);let X=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();W.isPointLight!==!0&&V.updateMatrices(W,b);let J=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:b.layers;for(let le=0;le<X;le++){let Ce=V.getCamera(le);if(W.isPointLight){let Y=V.camera,ae=V.matrix,ve=W.distance||Y.far;ve!==Y.far&&(Y.far=ve,Y.updateProjectionMatrix()),ko.setFromMatrixPosition(W.matrixWorld),Y.position.copy(ko),od.copy(Y.position),od.add(bM[le]),Y.up.copy(EM[le]),Y.lookAt(od),Y.updateMatrixWorld(),ae.makeTranslation(-ko.x,-ko.y,-ko.z),Sm.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Sm,Y.coordinateSystem,Y.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,le),n.clear();else{le===0&&(n.setRenderTarget(V.map),n.clear());let Y=V.getViewport(le);a.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),F.viewport(a)}i=V.getFrustum(le),x(_,b,Ce,W,J,this.type)}V.isPointLightShadow!==!0&&this.type===ca&&M(V,b),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(P,R,D)};function M(T,_){let b=e.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new kn(r.x,r.y,{format:Ar,type:yi}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(_,null,b,d,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(_,null,b,f,v,null)}function y(T,_,b,P){let R=null,D=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)R=D;else if(R=b.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let F=R.uuid,B=_.uuid,C=c[F];C===void 0&&(C={},c[F]=C);let H=C[B];H===void 0&&(H=R.clone(),C[B]=H,_.addEventListener("dispose",w)),R=H}if(R.visible=_.visible,R.wireframe=_.wireframe,P===ca?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:u[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=n.properties.get(R);F.light=b}return R}function x(T,_,b,P,R,D){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&D===ca)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let C=e.update(T),H=T.material;if(Array.isArray(H)){let W=C.groups;for(let V=0,ne=W.length;V<ne;V++){let U=W[V],X=H[U.materialIndex];if(X&&X.visible){let J=y(T,X,P,D);T.onBeforeShadow(n,T,_,b,C,J,U),n.renderBufferDirect(b,null,C,J,T,U),T.onAfterShadow(n,T,_,b,C,J,U)}}}else if(H.visible){let W=y(T,H,P,D);T.onBeforeShadow(n,T,_,b,C,W,null),n.renderBufferDirect(b,null,C,W,T,null),T.onAfterShadow(n,T,_,b,C,W,null)}}let B=T.children;for(let C=0,H=B.length;C<H;C++)x(B[C],_,b,P,R,D)}function w(T){T.target.removeEventListener("dispose",w);for(let b in c){let P=c[b],R=T.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function TM(n,e){function t(){let I=!1,j=new xt,Z=null,de=new xt(0,0,0,0);return{setMask:function(oe){Z!==oe&&!I&&(n.colorMask(oe,oe,oe,oe),Z=oe)},setLocked:function(oe){I=oe},setClear:function(oe,he,Oe,Qe,se){se===!0&&(oe*=Qe,he*=Qe,Oe*=Qe),j.set(oe,he,Oe,Qe),de.equals(j)===!1&&(n.clearColor(oe,he,Oe,Qe),de.copy(j))},reset:function(){I=!1,Z=null,de.set(-1,0,0,0)}}}function i(){let I=!1,j=!1,Z=null,de=null,oe=null;return{setReversed:function(he){if(j!==he){let Oe=e.get("EXT_clip_control");he?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),j=he;let Qe=oe;oe=null,this.setClear(Qe)}},getReversed:function(){return j},setTest:function(he){he?re(n.DEPTH_TEST):Ue(n.DEPTH_TEST)},setMask:function(he){Z!==he&&!I&&(n.depthMask(he),Z=he)},setFunc:function(he){if(j&&(he=Vp[he]),de!==he){switch(he){case Vl:n.depthFunc(n.NEVER);break;case Wl:n.depthFunc(n.ALWAYS);break;case Xl:n.depthFunc(n.LESS);break;case Xs:n.depthFunc(n.LEQUAL);break;case ql:n.depthFunc(n.EQUAL);break;case Yl:n.depthFunc(n.GEQUAL);break;case Zl:n.depthFunc(n.GREATER);break;case Jl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}de=he}},setLocked:function(he){I=he},setClear:function(he){oe!==he&&(oe=he,j&&(he=1-he),n.clearDepth(he))},reset:function(){I=!1,Z=null,de=null,oe=null,j=!1}}}function r(){let I=!1,j=null,Z=null,de=null,oe=null,he=null,Oe=null,Qe=null,se=null;return{setTest:function(Be){I||(Be?re(n.STENCIL_TEST):Ue(n.STENCIL_TEST))},setMask:function(Be){j!==Be&&!I&&(n.stencilMask(Be),j=Be)},setFunc:function(Be,Ke,Me){(Z!==Be||de!==Ke||oe!==Me)&&(n.stencilFunc(Be,Ke,Me),Z=Be,de=Ke,oe=Me)},setOp:function(Be,Ke,Me){(he!==Be||Oe!==Ke||Qe!==Me)&&(n.stencilOp(Be,Ke,Me),he=Be,Oe=Ke,Qe=Me)},setLocked:function(Be){I=Be},setClear:function(Be){se!==Be&&(n.clearStencil(Be),se=Be)},reset:function(){I=!1,j=null,Z=null,de=null,oe=null,he=null,Oe=null,Qe=null,se=null}}}let s=new t,a=new i,o=new r,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],v=null,m=!1,g=null,M=null,y=null,x=null,w=null,T=null,_=null,b=new Pe(0,0,0),P=0,R=!1,D=null,F=null,B=null,C=null,H=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,ne=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(U)[1]),V=ne>=1):U.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),V=ne>=2);let X=null,J={},le=n.getParameter(n.SCISSOR_BOX),Ce=n.getParameter(n.VIEWPORT),Y=new xt().fromArray(le),ae=new xt().fromArray(Ce);function ve(I,j,Z,de){let oe=new Uint8Array(4),he=n.createTexture();n.bindTexture(I,he),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Oe=0;Oe<Z;Oe++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,de,0,n.RGBA,n.UNSIGNED_BYTE,oe):n.texImage2D(j+Oe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,oe);return he}let Te={};Te[n.TEXTURE_2D]=ve(n.TEXTURE_2D,n.TEXTURE_2D,1),Te[n.TEXTURE_CUBE_MAP]=ve(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[n.TEXTURE_2D_ARRAY]=ve(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Te[n.TEXTURE_3D]=ve(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),re(n.DEPTH_TEST),a.setFunc(Xs),ct(!1),Mt(Au),re(n.CULL_FACE),Ze(is);function re(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function Ue(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function K(I,j){return d[I]!==j?(n.bindFramebuffer(I,j),d[I]=j,I===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=j),I===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=j),!0):!1}function te(I,j){let Z=p,de=!1;if(I){Z=f.get(j),Z===void 0&&(Z=[],f.set(j,Z));let oe=I.textures;if(Z.length!==oe.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let he=0,Oe=oe.length;he<Oe;he++)Z[he]=n.COLOR_ATTACHMENT0+he;Z.length=oe.length,de=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,de=!0);de&&n.drawBuffers(Z)}function De(I){return v!==I?(n.useProgram(I),v=I,!0):!1}let Ae={[ss]:n.FUNC_ADD,[up]:n.FUNC_SUBTRACT,[dp]:n.FUNC_REVERSE_SUBTRACT};Ae[fp]=n.MIN,Ae[pp]=n.MAX;let Ee={[mp]:n.ZERO,[gp]:n.ONE,[xp]:n.SRC_COLOR,[Pu]:n.SRC_ALPHA,[bp]:n.SRC_ALPHA_SATURATE,[Mp]:n.DST_COLOR,[vp]:n.DST_ALPHA,[_p]:n.ONE_MINUS_SRC_COLOR,[Iu]:n.ONE_MINUS_SRC_ALPHA,[Sp]:n.ONE_MINUS_DST_COLOR,[yp]:n.ONE_MINUS_DST_ALPHA,[Ep]:n.CONSTANT_COLOR,[wp]:n.ONE_MINUS_CONSTANT_COLOR,[Tp]:n.CONSTANT_ALPHA,[Ap]:n.ONE_MINUS_CONSTANT_ALPHA};function Ze(I,j,Z,de,oe,he,Oe,Qe,se,Be){if(I===is){m===!0&&(Ue(n.BLEND),m=!1);return}if(m===!1&&(re(n.BLEND),m=!0),I!==hp){if(I!==g||Be!==R){if((M!==ss||w!==ss)&&(n.blendEquation(n.FUNC_ADD),M=ss,w=ss),Be)switch(I){case ha:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rs:n.blendFunc(n.ONE,n.ONE);break;case Ru:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Cu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:He("WebGLState: Invalid blending: ",I);break}else switch(I){case ha:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ru:He("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cu:He("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:He("WebGLState: Invalid blending: ",I);break}y=null,x=null,T=null,_=null,b.set(0,0,0),P=0,g=I,R=Be}return}oe=oe||j,he=he||Z,Oe=Oe||de,(j!==M||oe!==w)&&(n.blendEquationSeparate(Ae[j],Ae[oe]),M=j,w=oe),(Z!==y||de!==x||he!==T||Oe!==_)&&(n.blendFuncSeparate(Ee[Z],Ee[de],Ee[he],Ee[Oe]),y=Z,x=de,T=he,_=Oe),(Qe.equals(b)===!1||se!==P)&&(n.blendColor(Qe.r,Qe.g,Qe.b,se),b.copy(Qe),P=se),g=I,R=!1}function Je(I,j){I.side===sn?Ue(n.CULL_FACE):re(n.CULL_FACE);let Z=I.side===Xt;j&&(Z=!Z),ct(Z),I.blending===ha&&I.transparent===!1?Ze(is):Ze(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);let de=I.stencilWrite;o.setTest(de),de&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Ut(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?re(n.SAMPLE_ALPHA_TO_COVERAGE):Ue(n.SAMPLE_ALPHA_TO_COVERAGE)}function ct(I){D!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),D=I)}function Mt(I){I!==op?(re(n.CULL_FACE),I!==F&&(I===Au?n.cullFace(n.BACK):I===lp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ue(n.CULL_FACE),F=I}function Mn(I){I!==B&&(V&&n.lineWidth(I),B=I)}function Ut(I,j,Z){I?(re(n.POLYGON_OFFSET_FILL),(C!==j||H!==Z)&&(C=j,H=Z,a.getReversed()&&(j=-j,Z=-Z),n.polygonOffset(j,Z))):Ue(n.POLYGON_OFFSET_FILL)}function Sn(I){I?re(n.SCISSOR_TEST):Ue(n.SCISSOR_TEST)}function cn(I){I===void 0&&(I=n.TEXTURE0+W-1),X!==I&&(n.activeTexture(I),X=I)}function bn(I,j,Z){Z===void 0&&(X===null?Z=n.TEXTURE0+W-1:Z=X);let de=J[Z];de===void 0&&(de={type:void 0,texture:void 0},J[Z]=de),(de.type!==I||de.texture!==j)&&(X!==Z&&(n.activeTexture(Z),X=Z),n.bindTexture(I,j||Te[I]),de.type=I,de.texture=j)}function O(){let I=J[X];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function In(){try{n.compressedTexImage2D(...arguments)}catch(I){He("WebGLState:",I)}}function Et(){try{n.compressedTexImage3D(...arguments)}catch(I){He("WebGLState:",I)}}function wt(){try{n.texSubImage2D(...arguments)}catch(I){He("WebGLState:",I)}}function ye(){try{n.texSubImage3D(...arguments)}catch(I){He("WebGLState:",I)}}function Vt(){try{n.compressedTexSubImage2D(...arguments)}catch(I){He("WebGLState:",I)}}function ke(){try{n.compressedTexSubImage3D(...arguments)}catch(I){He("WebGLState:",I)}}function qe(){try{n.texStorage2D(...arguments)}catch(I){He("WebGLState:",I)}}function A(){try{n.texStorage3D(...arguments)}catch(I){He("WebGLState:",I)}}function S(){try{n.texImage2D(...arguments)}catch(I){He("WebGLState:",I)}}function k(){try{n.texImage3D(...arguments)}catch(I){He("WebGLState:",I)}}function ie(I){return u[I]!==void 0?u[I]:n.getParameter(I)}function ee(I,j){u[I]!==j&&(n.pixelStorei(I,j),u[I]=j)}function ce(I){Y.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),Y.copy(I))}function ge(I){ae.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),ae.copy(I))}function $(I,j){let Z=c.get(j);Z===void 0&&(Z=new WeakMap,c.set(j,Z));let de=Z.get(I);de===void 0&&(de=n.getUniformBlockIndex(j,I.name),n.uniformBlockBinding(j,de,de),Z.set(I,de))}function Q(I,j,Z){let oe=c.get(j).get(I);l[oe]!==Z&&(n.bindBufferBase(n.UNIFORM_BUFFER,oe,Z),l[oe]=Z)}function ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},X=null,J={},d={},l={},f=new WeakMap,p=[],v=null,m=!1,g=null,M=null,y=null,x=null,w=null,T=null,_=null,b=new Pe(0,0,0),P=0,R=!1,D=null,F=null,B=null,C=null,H=null,Y.set(0,0,n.canvas.width,n.canvas.height),ae.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:re,disable:Ue,bindFramebuffer:K,drawBuffers:te,useProgram:De,setBlending:Ze,setMaterial:Je,setFlipSided:ct,setCullFace:Mt,setLineWidth:Mn,setPolygonOffset:Ut,setScissorTest:Sn,activeTexture:cn,bindTexture:bn,unbindTexture:O,compressedTexImage2D:In,compressedTexImage3D:Et,texImage2D:S,texImage3D:k,pixelStorei:ee,getParameter:ie,updateUBOMapping:$,uniformBlockBinding:Q,texStorage2D:qe,texStorage3D:A,texSubImage2D:wt,texSubImage3D:ye,compressedTexSubImage2D:Vt,compressedTexSubImage3D:ke,scissor:ce,viewport:ge,reset:ue}}function AM(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Se,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,v=new FinalizationRegistry(A=>p.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,S){return m?new OffscreenCanvas(A,S):Ys("canvas")}function M(A,S,k){let ie=1,ee=qe(A);if((ee.width>k||ee.height>k)&&(ie=k/Math.max(ee.width,ee.height)),ie<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ce=Math.floor(ie*ee.width),ge=Math.floor(ie*ee.height);d===void 0&&(d=g(ce,ge));let $=S?g(ce,ge):d;return $.width=ce,$.height=ge,$.getContext("2d").drawImage(A,0,0,ce,ge),ze("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+ce+"x"+ge+")."),$}else return"data"in A&&ze("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),A;return A}function y(A){return A.generateMipmaps}function x(A){n.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(A,S,k,ie,ee,ce=!1){if(A!==null){if(n[A]!==void 0)return n[A];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ge;ie&&(ge=e.get("EXT_texture_norm16"),ge||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=S;if(S===n.RED&&(k===n.FLOAT&&($=n.R32F),k===n.HALF_FLOAT&&($=n.R16F),k===n.UNSIGNED_BYTE&&($=n.R8),k===n.UNSIGNED_SHORT&&ge&&($=ge.R16_EXT),k===n.SHORT&&ge&&($=ge.R16_SNORM_EXT)),S===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.R8UI),k===n.UNSIGNED_SHORT&&($=n.R16UI),k===n.UNSIGNED_INT&&($=n.R32UI),k===n.BYTE&&($=n.R8I),k===n.SHORT&&($=n.R16I),k===n.INT&&($=n.R32I)),S===n.RG&&(k===n.FLOAT&&($=n.RG32F),k===n.HALF_FLOAT&&($=n.RG16F),k===n.UNSIGNED_BYTE&&($=n.RG8),k===n.UNSIGNED_SHORT&&ge&&($=ge.RG16_EXT),k===n.SHORT&&ge&&($=ge.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.RG8UI),k===n.UNSIGNED_SHORT&&($=n.RG16UI),k===n.UNSIGNED_INT&&($=n.RG32UI),k===n.BYTE&&($=n.RG8I),k===n.SHORT&&($=n.RG16I),k===n.INT&&($=n.RG32I)),S===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.RGB8UI),k===n.UNSIGNED_SHORT&&($=n.RGB16UI),k===n.UNSIGNED_INT&&($=n.RGB32UI),k===n.BYTE&&($=n.RGB8I),k===n.SHORT&&($=n.RGB16I),k===n.INT&&($=n.RGB32I)),S===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.RGBA8UI),k===n.UNSIGNED_SHORT&&($=n.RGBA16UI),k===n.UNSIGNED_INT&&($=n.RGBA32UI),k===n.BYTE&&($=n.RGBA8I),k===n.SHORT&&($=n.RGBA16I),k===n.INT&&($=n.RGBA32I)),S===n.RGB&&(k===n.UNSIGNED_SHORT&&ge&&($=ge.RGB16_EXT),k===n.SHORT&&ge&&($=ge.RGB16_SNORM_EXT),k===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),S===n.RGBA){let Q=ce?$a:rt.getTransfer(ee);k===n.FLOAT&&($=n.RGBA32F),k===n.HALF_FLOAT&&($=n.RGBA16F),k===n.UNSIGNED_BYTE&&($=Q===ft?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT&&ge&&($=ge.RGBA16_EXT),k===n.SHORT&&ge&&($=ge.RGBA16_SNORM_EXT),k===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function _(A,S){let k;return A?S===null||S===vi||S===os?k=n.DEPTH24_STENCIL8:S===Vn?k=n.DEPTH32F_STENCIL8:S===da&&(k=n.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===vi||S===os?k=n.DEPTH_COMPONENT24:S===Vn?k=n.DEPTH_COMPONENT32F:S===da&&(k=n.DEPTH_COMPONENT16),k}function b(A,S){return y(A)===!0||A.isFramebufferTexture&&A.minFilter!==jt&&A.minFilter!==Wt?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function P(A){let S=new WeakRef(A);i.get(A).__ref=S,p.add(S),v.register(A,S,S)}function R(A){let S=i.get(A).__ref;S!==void 0&&(p.delete(S),v.unregister(S))}function D(A){B(A.target)}function F(A){C(A.target)}function B(A){A.removeEventListener("dispose",D),R(A),W(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function C(A){A.removeEventListener("dispose",F),R(A),ne(A)}function H(){for(let A of p){let S=A.deref();S!==void 0&&(S.isRenderTarget===!0?C(S):B(S))}p.clear(),u.clear()}function W(A){let S=i.get(A);if(S.__webglInit===void 0)return;let k=A.source,ie=f.get(k);if(ie){let ee=ie[S.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&V(A),Object.keys(ie).length===0&&f.delete(k)}i.remove(A)}function V(A){let S=i.get(A);n.deleteTexture(S.__webglTexture);let k=A.source,ie=f.get(k);delete ie[S.__cacheKey],a.memory.textures--}function ne(A){let S=i.get(A);S.__depthDisposeCallback&&S.__depthDisposeCallback();let k=A.depthTexture;if(k&&k.renderTarget===A&&B(k),A.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(S.__webglFramebuffer[ee]))for(let ce=0;ce<S.__webglFramebuffer[ee].length;ce++)n.deleteFramebuffer(S.__webglFramebuffer[ee][ce]);else n.deleteFramebuffer(S.__webglFramebuffer[ee]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[ee])}else{if(Array.isArray(S.__webglFramebuffer))for(let ee=0;ee<S.__webglFramebuffer.length;ee++)n.deleteFramebuffer(S.__webglFramebuffer[ee]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ee=0;ee<S.__webglColorRenderbuffer.length;ee++)S.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[ee]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ie=A.textures;for(let ee=0,ce=ie.length;ee<ce;ee++){let ge=i.get(ie[ee]);ge.__webglTexture&&(n.deleteTexture(ge.__webglTexture),a.memory.textures--),i.remove(ie[ee])}i.remove(A)}let U=0;function X(){U=0}function J(){return U}function le(A){U=A}function Ce(){let A=U;return A>=r.maxTextures&&ze("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+r.maxTextures),U+=1,A}function Y(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.mipmapsAutoUpdate),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function ae(A,S){let k=i.get(A);if(A.isVideoTexture&&Vt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){let ie=A.image;if(ie===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{Je(k,A,S);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+S)}function ve(A,S){let k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){Je(k,A,S);return}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+S)}function Te(A,S){let k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){Je(k,A,S);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+S)}function re(A,S){let k=i.get(A);if(A.version>0&&k.__version!==A.version){ct(k,A,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+S)}let Ue={[qr]:n.REPEAT,[Ci]:n.CLAMP_TO_EDGE,[$l]:n.MIRRORED_REPEAT},K={[jt]:n.NEAREST,[Ip]:n.NEAREST_MIPMAP_NEAREST,[Do]:n.NEAREST_MIPMAP_LINEAR,[Wt]:n.LINEAR,[wc]:n.LINEAR_MIPMAP_NEAREST,[_i]:n.LINEAR_MIPMAP_LINEAR},te={[Fp]:n.NEVER,[Yu]:n.ALWAYS,[Up]:n.LESS,[Xu]:n.LEQUAL,[Op]:n.EQUAL,[qu]:n.GEQUAL,[Bp]:n.GREATER,[zp]:n.NOTEQUAL};function De(A,S){if(S.type===Vn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Wt||S.magFilter===wc||S.magFilter===Do||S.magFilter===_i||S.minFilter===Wt||S.minFilter===wc||S.minFilter===Do||S.minFilter===_i)&&ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,Ue[S.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,Ue[S.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,Ue[S.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,K[S.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,K[S.minFilter]),S.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,te[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===jt||S.minFilter!==Do&&S.minFilter!==_i||S.type===Vn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Ae(A,S){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",D),P(S));let ie=S.source,ee=f.get(ie);ee===void 0&&(ee={},f.set(ie,ee));let ce=Y(S);if(ce!==A.__cacheKey){ee[ce]===void 0&&(ee[ce]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),ee[ce].usedTimes++;let ge=ee[A.__cacheKey];ge!==void 0&&(ee[A.__cacheKey].usedTimes--,ge.usedTimes===0&&V(S)),A.__cacheKey=ce,A.__webglTexture=ee[ce].texture}return k}function Ee(A,S,k){return Math.floor(Math.floor(A/k)/S)}function Ze(A,S,k,ie){let ce=A.updateRanges;if(ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,k,ie,S.data);else{ce.sort((I,j)=>I.start-j.start);let ge=0;for(let I=1;I<ce.length;I++){let j=ce[ge],Z=ce[I],de=j.start+j.count,oe=Ee(Z.start,S.width,4),he=Ee(j.start,S.width,4);Z.start<=de+1&&oe===he&&Ee(Z.start+Z.count-1,S.width,4)===oe?j.count=Math.max(j.count,Z.start+Z.count-j.start):(++ge,ce[ge]=Z)}ce.length=ge+1;let $=t.getParameter(n.UNPACK_ROW_LENGTH),Q=t.getParameter(n.UNPACK_SKIP_PIXELS),ue=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let I=0,j=ce.length;I<j;I++){let Z=ce[I],de=Math.floor(Z.start/4),oe=Math.ceil(Z.count/4),he=de%S.width,Oe=Math.floor(de/S.width),Qe=oe,se=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,he),t.pixelStorei(n.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(n.TEXTURE_2D,0,he,Oe,Qe,se,k,ie,S.data)}A.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,$),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(n.UNPACK_SKIP_ROWS,ue)}}function Je(A,S,k){let ie=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ie=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ie=n.TEXTURE_3D);let ee=Ae(A,S),ce=S.source;t.bindTexture(ie,A.__webglTexture,n.TEXTURE0+k);let ge=i.get(ce);if(ce.version!==ge.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+k),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let se=rt.getPrimaries(rt.workingColorSpace),Be=S.colorSpace===Mi?null:rt.getPrimaries(S.colorSpace),Ke=S.colorSpace===Mi||se===Be?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke)}t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let Q=M(S.image,!1,r.maxTextureSize);Q=ke(S,Q);let ue=s.convert(S.format,S.colorSpace),I=s.convert(S.type),j=T(S.internalFormat,ue,I,S.normalized,S.colorSpace,S.isVideoTexture);De(ie,S);let Z,de=S.mipmaps,oe=S.isVideoTexture!==!0,he=ge.__version===void 0||ee===!0,Oe=ce.dataReady,Qe=b(S,Q);if(S.isDepthTexture)j=_(S.format===tr,S.type),he&&(oe?t.texStorage2D(n.TEXTURE_2D,1,j,Q.width,Q.height):t.texImage2D(n.TEXTURE_2D,0,j,Q.width,Q.height,0,ue,I,null));else if(S.isDataTexture)if(de.length>0){oe&&he&&t.texStorage2D(n.TEXTURE_2D,Qe,j,de[0].width,de[0].height);for(let se=0,Be=de.length;se<Be;se++)Z=de[se],oe?Oe&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,Z.width,Z.height,ue,I,Z.data):t.texImage2D(n.TEXTURE_2D,se,j,Z.width,Z.height,0,ue,I,Z.data);S.generateMipmaps=!1}else oe?(he&&t.texStorage2D(n.TEXTURE_2D,Qe,j,Q.width,Q.height),Oe&&Ze(S,Q,ue,I)):t.texImage2D(n.TEXTURE_2D,0,j,Q.width,Q.height,0,ue,I,Q.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){oe&&he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Qe,j,de[0].width,de[0].height,Q.depth);for(let se=0,Be=de.length;se<Be;se++)if(Z=de[se],S.format!==jn)if(ue!==null)if(oe){if(Oe)if(S.layerUpdates.size>0){let Ke=ed(Z.width,Z.height,S.format,S.type);for(let Me of S.layerUpdates){let gt=Z.data.subarray(Me*Ke/Z.data.BYTES_PER_ELEMENT,(Me+1)*Ke/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,Me,Z.width,Z.height,1,ue,gt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,Z.width,Z.height,Q.depth,ue,Z.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,j,Z.width,Z.height,Q.depth,0,Z.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?Oe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,Z.width,Z.height,Q.depth,ue,I,Z.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,j,Z.width,Z.height,Q.depth,0,ue,I,Z.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{oe&&he&&t.texStorage2D(n.TEXTURE_2D,Qe,j,de[0].width,de[0].height);for(let se=0,Be=de.length;se<Be;se++)Z=de[se],S.format!==jn?ue!==null?oe?Oe&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,Z.width,Z.height,ue,Z.data):t.compressedTexImage2D(n.TEXTURE_2D,se,j,Z.width,Z.height,0,Z.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?Oe&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,Z.width,Z.height,ue,I,Z.data):t.texImage2D(n.TEXTURE_2D,se,j,Z.width,Z.height,0,ue,I,Z.data)}else if(S.isDataArrayTexture)if(oe){if(he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Qe,j,Q.width,Q.height,Q.depth),Oe)if(S.layerUpdates.size>0){let se=ed(Q.width,Q.height,S.format,S.type);for(let Be of S.layerUpdates){let Ke=Q.data.subarray(Be*se/Q.data.BYTES_PER_ELEMENT,(Be+1)*se/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Be,Q.width,Q.height,1,ue,I,Ke)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ue,I,Q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,j,Q.width,Q.height,Q.depth,0,ue,I,Q.data);else if(S.isData3DTexture)oe?(he&&t.texStorage3D(n.TEXTURE_3D,Qe,j,Q.width,Q.height,Q.depth),Oe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ue,I,Q.data)):t.texImage3D(n.TEXTURE_3D,0,j,Q.width,Q.height,Q.depth,0,ue,I,Q.data);else if(S.isFramebufferTexture){if(he)if(oe)t.texStorage2D(n.TEXTURE_2D,Qe,j,Q.width,Q.height);else{let se=Q.width,Be=Q.height;for(let Ke=0;Ke<Qe;Ke++)t.texImage2D(n.TEXTURE_2D,Ke,j,se,Be,0,ue,I,null),se>>=1,Be>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){let se=n.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),Q.parentNode!==se){se.appendChild(Q),u.add(S),se.onpaint=Be=>{let Ke=Be.changedElements;for(let Me of u)Ke.includes(Me.image)&&(Me.needsUpdate=!0)},se.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Q);else{let Ke=n.RGBA,Me=n.RGBA,gt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ke,Me,gt,Q)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(de.length>0){if(oe&&he){let se=qe(de[0]);t.texStorage2D(n.TEXTURE_2D,Qe,j,se.width,se.height)}for(let se=0,Be=de.length;se<Be;se++)Z=de[se],oe?Oe&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,ue,I,Z):t.texImage2D(n.TEXTURE_2D,se,j,ue,I,Z);S.generateMipmaps=!1}else if(oe){if(he){let se=qe(Q);t.texStorage2D(n.TEXTURE_2D,Qe,j,se.width,se.height)}Oe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,I,Q)}else t.texImage2D(n.TEXTURE_2D,0,j,ue,I,Q);y(S)&&S.mipmapsAutoUpdate===!0&&x(ie),ge.__version=ce.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function ct(A,S,k){if(S.image.length!==6)return;let ie=Ae(A,S),ee=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+k);let ce=i.get(ee);if(ee.version!==ce.__version||ie===!0){t.activeTexture(n.TEXTURE0+k);let ge=rt.getPrimaries(rt.workingColorSpace),$=S.colorSpace===Mi?null:rt.getPrimaries(S.colorSpace),Q=S.colorSpace===Mi||ge===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ue=S.isCompressedTexture||S.image[0].isCompressedTexture,I=S.image[0]&&S.image[0].isDataTexture,j=[];for(let Me=0;Me<6;Me++)!ue&&!I?j[Me]=M(S.image[Me],!0,r.maxCubemapSize):j[Me]=I?S.image[Me].image:S.image[Me],j[Me]=ke(S,j[Me]);let Z=j[0],de=s.convert(S.format,S.colorSpace),oe=s.convert(S.type),he=T(S.internalFormat,de,oe,S.normalized,S.colorSpace),Oe=S.isVideoTexture!==!0,Qe=ce.__version===void 0||ie===!0,se=ee.dataReady,Be=b(S,Z);De(n.TEXTURE_CUBE_MAP,S);let Ke;if(S.isDepthTexture){if(he=_(S.format===tr,S.type),Qe)if(Oe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,he,Z.width,Z.height);else for(let Me=0;Me<6;Me++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,he,Z.width,Z.height,0,de,oe,null)}else if(ue){Oe&&Qe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,he,Z.width,Z.height);for(let Me=0;Me<6;Me++){Ke=j[Me].mipmaps;for(let gt=0;gt<Ke.length;gt++){let Jt=Ke[gt];S.format!==jn?de!==null?Oe?se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,gt,0,0,Jt.width,Jt.height,de,Jt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,gt,he,Jt.width,Jt.height,0,Jt.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,gt,0,0,Jt.width,Jt.height,de,oe,Jt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,gt,he,Jt.width,Jt.height,0,de,oe,Jt.data)}}}else{if(Ke=S.mipmaps,Oe&&Qe){Ke.length>0&&Be++;let Me=qe(j[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,he,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(I){Oe?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,j[Me].width,j[Me].height,de,oe,j[Me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,he,j[Me].width,j[Me].height,0,de,oe,j[Me].data);for(let gt=0;gt<Ke.length;gt++){let fr=Ke[gt].image[Me].image;Oe?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,gt+1,0,0,fr.width,fr.height,de,oe,fr.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,gt+1,he,fr.width,fr.height,0,de,oe,fr.data)}}else{Oe?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,de,oe,j[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,he,de,oe,j[Me]);for(let gt=0;gt<Ke.length;gt++){let Jt=Ke[gt];Oe?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,gt+1,0,0,de,oe,Jt.image[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,gt+1,he,de,oe,Jt.image[Me])}}}y(S)&&S.mipmapsAutoUpdate===!0&&x(n.TEXTURE_CUBE_MAP),ce.__version=ee.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Mt(A,S,k,ie,ee,ce){let ge=s.convert(k.format,k.colorSpace),$=s.convert(k.type),Q=T(k.internalFormat,ge,$,k.normalized,k.colorSpace),ue=i.get(S),I=i.get(k);if(I.__renderTarget=S,!ue.__hasExternalTextures){let j=Math.max(1,S.width>>ce),Z=Math.max(1,S.height>>ce);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,ce,Q,j,Z,S.depth,0,ge,$,null):t.texImage2D(ee,ce,Q,j,Z,0,ge,$,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),ye(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,ee,I.__webglTexture,0,wt(S)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ie,ee,I.__webglTexture,ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Mn(A,S,k){if(n.bindRenderbuffer(n.RENDERBUFFER,A),S.depthBuffer){let ie=S.depthTexture,ee=ie&&ie.isDepthTexture?ie.type:null,ce=_(S.stencilBuffer,ee),ge=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ye(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,wt(S),ce,S.width,S.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,wt(S),ce,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ce,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,A)}else{let ie=S.textures;for(let ee=0;ee<ie.length;ee++){let ce=ie[ee],ge=s.convert(ce.format,ce.colorSpace),$=s.convert(ce.type),Q=T(ce.internalFormat,ge,$,ce.normalized,ce.colorSpace);ye(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,wt(S),Q,S.width,S.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,wt(S),Q,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Q,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ut(A,S,k){let ie=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(S.depthTexture);ee.__renderTarget=S;let ce=ie?S.depthTexture.image[0]:S.depthTexture.image;(!ee.__webglTexture||ce.width!==S.width||ce.height!==S.height)&&(ce.width=S.width,ce.height=S.height,S.depthTexture.needsUpdate=!0),ie?re(S.depthTexture,0):ae(S.depthTexture,0);let ge=ee.__webglTexture,$=wt(S),Q=ie?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,ue=S.depthTexture.format===tr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===$i)ye(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,Q,ge,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,ue,Q,ge,0);else if(S.depthTexture.format===tr)ye(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,Q,ge,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,ue,Q,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Sn(A){let S=i.get(A),k=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let ie=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ie){let ee=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ie.removeEventListener("dispose",ee)};ie.addEventListener("dispose",ee),S.__depthDisposeCallback=ee}S.__boundDepthTexture=ie}if(A.depthTexture&&!S.__autoAllocateDepthBuffer)if(k)for(let ie=0;ie<6;ie++)Ut(S.__webglFramebuffer[ie],A,ie);else A.texture.mipmaps.length>0?Ut(S.__webglFramebuffer[0],A,0):Ut(S.__webglFramebuffer,A,0);else if(k){S.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[ie]),S.__webglDepthbuffer[ie]===void 0)S.__webglDepthbuffer[ie]=n.createRenderbuffer(),Mn(S.__webglDepthbuffer[ie],A,!1);else{let ee=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=S.__webglDepthbuffer[ie];n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,ce)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Mn(S.__webglDepthbuffer,A,!1);else{let ee=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function cn(A,S,k){let ie=i.get(A);S!==void 0&&Mt(ie.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&Sn(A)}function bn(A){let S=A.texture,k=i.get(A),ie=i.get(S);A.addEventListener("dispose",F),P(A);let ee=A.textures,ce=A.isWebGLCubeRenderTarget===!0,ge=ee.length>1;if(ge||(ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture()),ie.__version=S.version,a.memory.textures++),ce){k.__webglFramebuffer=[];for(let $=0;$<6;$++)if(S.mipmaps.length>0){k.__webglFramebuffer[$]=[];for(let Q=0;Q<S.mipmaps.length;Q++)k.__webglFramebuffer[$][Q]=n.createFramebuffer()}else k.__webglFramebuffer[$]=n.createFramebuffer()}else{if(S.mipmaps.length>0){k.__webglFramebuffer=[];for(let $=0;$<S.mipmaps.length;$++)k.__webglFramebuffer[$]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(ge)for(let $=0,Q=ee.length;$<Q;$++){let ue=i.get(ee[$]);ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&ye(A)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let $=0;$<ee.length;$++){let Q=ee[$];k.__webglColorRenderbuffer[$]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[$]);let ue=s.convert(Q.format,Q.colorSpace),I=s.convert(Q.type),j=T(Q.internalFormat,ue,I,Q.normalized,Q.colorSpace,A.isXRRenderTarget===!0),Z=wt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,j,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,k.__webglColorRenderbuffer[$])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Mn(k.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ce){t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),De(n.TEXTURE_CUBE_MAP,S);for(let $=0;$<6;$++)if(S.mipmaps.length>0)for(let Q=0;Q<S.mipmaps.length;Q++)Mt(k.__webglFramebuffer[$][Q],A,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Q);else Mt(k.__webglFramebuffer[$],A,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);y(S)?x(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let $=0,Q=ee.length;$<Q;$++){let ue=ee[$],I=i.get(ue),j=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(j=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,I.__webglTexture),De(j,ue),Mt(k.__webglFramebuffer,A,ue,n.COLOR_ATTACHMENT0+$,j,0),y(ue)&&x(j)}t.unbindTexture()}else{let $=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&($=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture($,ie.__webglTexture),De($,S),S.mipmaps.length>0)for(let Q=0;Q<S.mipmaps.length;Q++)Mt(k.__webglFramebuffer[Q],A,S,n.COLOR_ATTACHMENT0,$,Q);else Mt(k.__webglFramebuffer,A,S,n.COLOR_ATTACHMENT0,$,0);y(S)?x($):S.mipmaps.length>0&&n.texParameteri($,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&Sn(A)}function O(A){let S=A.textures;for(let k=0,ie=S.length;k<ie;k++){let ee=S[k];if(y(ee)&&ee.mipmapsAutoUpdate===!0){let ce=w(A),ge=i.get(ee).__webglTexture;t.bindTexture(ce,ge),x(ce),t.unbindTexture()}}}let In=[];function Et(A){if(A.samples>0){if(ye(A)===!1){let S=A.textures,k=A.width,ie=A.height,ee=n.COLOR_BUFFER_BIT,ce=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=i.get(A),$=S.length>1;if($)for(let ue=0;ue<S.length;ue++)t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let ue=0;ue<S.length;ue++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),$){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ge.__webglColorRenderbuffer[ue]);let I=i.get(S[ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,I,0)}n.blitFramebuffer(0,0,k,ie,0,0,k,ie,ee,n.NEAREST),l===!0&&(In.length=0,In.push(n.COLOR_ATTACHMENT0+ue),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&In.push(ce),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,In))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),$)for(let ue=0;ue<S.length;ue++){t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,ge.__webglColorRenderbuffer[ue]);let I=i.get(S[ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,I,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let S=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function wt(A){return Math.min(r.maxSamples,A.samples)}function ye(A){let S=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Vt(A){let S=a.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function ke(A,S){let k=A.colorSpace,ie=A.format,ee=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==Ja&&k!==Mi&&(rt.getTransfer(k)===ft?(ie!==jn||ee!==Ln)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):He("WebGLTextures: Unsupported texture color space:",k)),S}function qe(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Ce,this.resetTextureUnits=X,this.getTextureUnits=J,this.setTextureUnits=le,this.setTexture2D=ae,this.setTexture2DArray=ve,this.setTexture3D=Te,this.setTextureCube=re,this.rebindTextures=cn,this.setupRenderTarget=bn,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=Sn,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=ye,this.dispose=H}function RM(n,e){function t(i,r=Mi){let s,a=rt.getTransfer(r);if(i===Ln)return n.UNSIGNED_BYTE;if(i===Ac)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Rc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Hu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Gu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===zu)return n.BYTE;if(i===ku)return n.SHORT;if(i===da)return n.UNSIGNED_SHORT;if(i===Tc)return n.INT;if(i===vi)return n.UNSIGNED_INT;if(i===Vn)return n.FLOAT;if(i===yi)return n.HALF_FLOAT;if(i===Vu)return n.ALPHA;if(i===Wu)return n.RGB;if(i===jn)return n.RGBA;if(i===$i)return n.DEPTH_COMPONENT;if(i===tr)return n.DEPTH_STENCIL;if(i===Cc)return n.RED;if(i===Pc)return n.RED_INTEGER;if(i===Ar)return n.RG;if(i===Ic)return n.RG_INTEGER;if(i===Dc)return n.RGBA_INTEGER;if(i===Lo||i===No||i===Fo||i===Uo)if(a===ft)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Lo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===No)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Uo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Lo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===No)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Uo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Lc||i===Nc||i===Fc||i===Uc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Lc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Nc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Uc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Oc||i===Bc||i===zc||i===kc||i===Hc||i===Oo||i===Gc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Oc||i===Bc)return a===ft?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===zc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===kc)return s.COMPRESSED_R11_EAC;if(i===Hc)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Oo)return s.COMPRESSED_RG11_EAC;if(i===Gc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Vc||i===Wc||i===Xc||i===qc||i===Yc||i===Zc||i===Jc||i===$c||i===Kc||i===Qc||i===jc||i===eh||i===th||i===nh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Vc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Jc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$c)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Kc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Qc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===jc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===eh)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===th)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nh)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ih||i===rh||i===sh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===ih)return a===ft?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===rh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===sh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ah||i===oh||i===Bo||i===lh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===ah)return s.COMPRESSED_RED_RGTC1_EXT;if(i===oh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Bo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===lh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===os?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var CM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,PM=`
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

}`,pd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new co(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ii({vertexShader:CM,fragmentShader:PM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new Sr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},md=class extends Pi{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,v=typeof XRWebGLBinding<"u",m=new pd,g={},M=t.getContextAttributes(),y=null,x=null,w=[],T=[],_=new Se,b=null,P=null,R=new nn;R.viewport=new xt;let D=new nn;D.viewport=new xt;let F=[R,D],B=new yc,C=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ae=w[Y];return ae===void 0&&(ae=new Ks,w[Y]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(Y){let ae=w[Y];return ae===void 0&&(ae=new Ks,w[Y]=ae),ae.getGripSpace()},this.getHand=function(Y){let ae=w[Y];return ae===void 0&&(ae=new Ks,w[Y]=ae),ae.getHandSpace()};function W(Y){let ae=T.indexOf(Y.inputSource);if(ae===-1)return;let ve=w[ae];ve!==void 0&&(ve.update(Y.inputSource,Y.frame,c||a),ve.dispatchEvent({type:Y.type,data:Y.inputSource}))}function V(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",ne);for(let Y=0;Y<w.length;Y++){let ae=T[Y];ae!==null&&(T[Y]=null,w[Y].disconnect(ae))}C=null,H=null,m.reset();for(let Y in g)delete g[Y];if(e.setRenderTarget(y),f=null,d=null,u=null,r=null,x=null,Ce.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),P!==null){let Y=P.camera;Y.fov=P.fov,Y.zoom=P.zoom,Y.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",V),r.addEventListener("inputsourceschange",ne),M.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Te=null,re=null;M.depth&&(re=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=M.stencil?tr:$i,Te=M.stencil?os:vi);let Ue={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Ue),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new kn(d.textureWidth,d.textureHeight,{format:jn,type:Ln,depthTexture:new Qi(d.textureWidth,d.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ve={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,ve),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new kn(f.framebufferWidth,f.framebufferHeight,{format:jn,type:Ln,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Ce.setContext(r),Ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ne(Y){for(let ae=0;ae<Y.removed.length;ae++){let ve=Y.removed[ae],Te=T.indexOf(ve);Te>=0&&(T[Te]=null,w[Te].disconnect(ve))}for(let ae=0;ae<Y.added.length;ae++){let ve=Y.added[ae],Te=T.indexOf(ve);if(Te===-1){for(let Ue=0;Ue<w.length;Ue++)if(Ue>=T.length){T.push(ve),Te=Ue;break}else if(T[Ue]===null){T[Ue]=ve,Te=Ue;break}if(Te===-1)break}let re=w[Te];re&&re.connect(ve)}}function U(Y,ae){ae===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ae.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let ae=Y.near,ve=Y.far;m.texture!==null&&(m.depthNear>0&&(ae=m.depthNear),m.depthFar>0&&(ve=m.depthFar)),B.near=D.near=R.near=ae,B.far=D.far=R.far=ve,(C!==B.near||H!==B.far)&&(r.updateRenderState({depthNear:B.near,depthFar:B.far}),C=B.near,H=B.far),B.layers.mask=Y.layers.mask|6,R.layers.mask=B.layers.mask&-5,D.layers.mask=B.layers.mask&-3;let Te=Y.parent,re=B.cameras;U(B,Te);for(let Ue=0;Ue<re.length;Ue++)U(re[Ue],Te);B.projectionMatrix.copy(R.projectionMatrix),B.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&Y.isPerspectiveCamera&&(P={camera:Y,fov:Y.fov,zoom:Y.zoom}),X(Y,B,Te)};function X(Y,ae,ve){ve===null?Y.matrix.copy(ae.matrixWorld):(Y.matrix.copy(ve.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ae.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ae.projectionMatrix),Y.projectionMatrixInverse.copy(ae.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Qa*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(Y){return g[Y]};let J=null;function le(Y,ae){if(h=ae.getViewerPose(c||a),p=ae,h!==null){let ve=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let Te=!1;ve.length!==B.cameras.length&&(B.cameras.length=0,Te=!0);for(let te=0;te<ve.length;te++){let De=ve[te],Ae=null;if(f!==null)Ae=f.getViewport(De);else{let Ze=u.getViewSubImage(d,De);Ae=Ze.viewport,te===0&&(e.setRenderTargetTextures(x,Ze.colorTexture,Ze.depthStencilTexture),e.setRenderTarget(x))}let Ee=F[te];Ee===void 0&&(Ee=new nn,Ee.layers.enable(te),Ee.viewport=new xt,F[te]=Ee),Ee.matrix.fromArray(De.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(De.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),te===0&&(B.matrix.copy(Ee.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Te===!0&&B.cameras.push(Ee)}let re=r.enabledFeatures;if(re&&re.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let te=u.getDepthInformation(ve[0]);te&&te.isValid&&te.texture&&m.init(te,r.renderState)}if(re&&re.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let te=0;te<ve.length;te++){let De=ve[te].camera;if(De){let Ae=g[De];Ae||(Ae=new co,g[De]=Ae);let Ee=u.getCameraImage(De);Ae.sourceTexture=Ee}}}}for(let ve=0;ve<w.length;ve++){let Te=T[ve],re=w[ve];Te!==null&&re!==void 0&&re.update(Te,ae,c||a)}J&&J(Y,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),p=null}let Ce=new bm;Ce.setAnimationLoop(le),this.setAnimationLoop=function(Y){J=Y},this.dispose=function(){}}},IM=new Ve,Lm=new Xe;Lm.set(-1,0,0,0,1,0,0,0,1);function DM(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Ku(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,M,y,x){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),u(m,g)):g.isMeshPhongMaterial?(s(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,x)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),v(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,M,y):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Xt&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Xt&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let M=e.get(g),y=M.envMap,x=M.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(IM.makeRotationFromEuler(x)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Lm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=y*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Xt&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let M=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function LM(n,e,t,i){let r={},s={};function a(M,y){let x=y.program;i.uniformBlockBinding(M,x,r[M.id])}function o(M,y){let x=r[M.id];x===void 0&&(p(M),x=l(M),r[M.id]=x,M.addEventListener("dispose",m));let w=y.program;i.updateUBOMapping(M,w);let T=e.render.frame;s[M.id]!==T&&(c(M),s[M.id]=T)}function l(M){let y=n.createBuffer(),x=M.__size,w=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,x,w),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function c(M){let y=r[M.id],x=M.uniforms,w=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let T=0,_=x.length;T<_;T++){let b=x[T];if(Array.isArray(b))for(let P=0,R=b.length;P<R;P++)h(b[P],T,P,w);else h(b,T,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(M,y,x,w){if(d(M,y,x,w)===!0){let T=M.__offset,_=M.value;if(Array.isArray(_)){let b=0;for(let P=0;P<_.length;P++){let R=_[P],D=v(R,!0);u(R,M.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,M.__data)}}function u(M,y,x){typeof M=="number"||typeof M=="boolean"?y[x]=M:M.isMatrix3?(y[x]=M.elements[0],y[x+1]=M.elements[1],y[x+2]=M.elements[2],y[x+3]=0,y[x+4]=M.elements[3],y[x+5]=M.elements[4],y[x+6]=M.elements[5],y[x+7]=0,y[x+8]=M.elements[6],y[x+9]=M.elements[7],y[x+10]=M.elements[8],y[x+11]=0):ArrayBuffer.isView(M)?y.set(M.subarray(0,y.length-x),x):M.toArray(y,x)}function d(M,y,x,w){let T=M.value,_=y+"_"+x;if(Array.isArray(T)){w[_]===void 0&&(w[_]=[]);let b=w[_],P=!1;for(let R=0;R<T.length;R++)f(T[R],b,R)===!0&&(P=!0);return P}return f(T,w,_)}function f(M,y,x){if(y[x]===void 0)return typeof M=="number"||typeof M=="boolean"?y[x]=M:ArrayBuffer.isView(M)?y[x]=M.slice():y[x]=M.clone(),!0;{let w=y[x];if(typeof M=="number"||typeof M=="boolean"){if(w!==M)return y[x]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(w.equals(M)===!1)return w.copy(M),!0}}return!1}function p(M){let y=M.uniforms,x=0,w=16;for(let _=0,b=y.length;_<b;_++){let P=Array.isArray(y[_])?y[_]:[y[_]];for(let R=0,D=P.length;R<D;R++){let F=P[R],B=Array.isArray(F.value)?F.value:[F.value],C=Array.isArray(y[_])||Array.isArray(F.value),H=x;for(let V=0,ne=B.length;V<ne;V++){let U=B[V],X=v(U,C),J=x%w,le=J%X.boundary,Ce=J+le;x+=le,Ce!==0&&w-Ce<X.storage&&(x+=w-Ce),V===0&&(H=x),x+=X.storage}let W=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new W((x-H)/Float32Array.BYTES_PER_ELEMENT),F.__offset=H}}let T=x%w;return T>0&&(x+=w-T),M.__size=x,M.__cache={},this}function v(M,y){let x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=16,x.storage=48):M.isMatrix4?(x.boundary=16,x.storage=64):M.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(x.boundary=16,x.storage=M.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",M),y===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function m(M){let y=M.target;y.removeEventListener("dispose",m),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function g(){for(let M in r)n.deleteBuffer(r[M]);r={},s={}}return{bind:a,update:o,dispose:g}}var NM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ni=null;function FM(){return Ni===null&&(Ni=new Ki(NM,16,16,Ar,yi),Ni.name="DFG_LUT",Ni.minFilter=Wt,Ni.magFilter=Wt,Ni.wrapS=Ci,Ni.wrapT=Ci,Ni.generateMipmaps=!1,Ni.needsUpdate=!0),Ni}var dh=class{constructor(e={}){let{canvas:t=kp(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ln}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let v=f,m=new Set([Dc,Ic,Pc]),g=new Set([Ln,vi,da,os,Ac,Rc]),M=new Uint32Array(4),y=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},w=null,T=null,_=[],b=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,F=null,B=null,C=null,H=null;this._outputColorSpace=Qt;let W=0,V=0,ne=null,U=-1,X=null,J=new xt,le=new xt,Ce=null,Y=new Pe(0),ae=0,ve=t.width,Te=t.height,re=1,Ue=null,K=null,te=new xt(0,0,ve,Te),De=new xt(0,0,ve,Te),Ae=!1,Ee=new Mr,Ze=new nc,Je=!1,ct=!1,Mt=new Ve,Mn=new L,Ut=new xt,Sn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},cn=!1;function bn(){return ne===null?re:1}let O=i;function In(E,N){return t.getContext(E,N)}let Et,wt,ye,Vt,ke,qe,A,S,k,ie,ee,ce,ge,$,Q,ue,I,j,Z,de,oe,he,Oe;try{let E={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Be,!1),t.addEventListener("webglcontextrestored",Ke,!1),t.addEventListener("webglcontextcreationerror",Me,!1),O===null){let N="webgl2";if(O=In(N,E),O===null)throw In(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qe()}catch(E){throw t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),He("WebGLRenderer: "+E.message),E}function Qe(){Et=new qv(O),Et.init(),oe=new RM(O,Et),wt=new Fv(O,Et,e,oe),ye=new TM(O,Et),wt.reversedDepthBuffer&&d&&ye.buffers.depth.setReversed(!0),B=O.createFramebuffer(),C=O.createFramebuffer(),H=O.createFramebuffer(),Vt=new Jv(O),ke=new dM,qe=new AM(O,Et,ye,ke,wt,oe,Vt),A=new Xv(R),S=new Kg(O),he=new Lv(O,S),k=new Yv(O,S,Vt,he),ie=new Kv(O,k,S,he,Vt),j=new $v(O,wt,qe),Q=new Uv(ke),ee=new uM(R,A,Et,wt,he,Q),ce=new DM(R,ke),ge=new pM,$=new yM(Et),I=new Dv(R,A,ye,ie,p,l),ue=new wM(R,ie,wt),Oe=new LM(O,Vt,wt,ye),Z=new Nv(O,Et,Vt),de=new Zv(O,Et,Vt),Vt.programs=ee.programs,R.capabilities=wt,R.extensions=Et,R.properties=ke,R.renderLists=ge,R.shadowMap=ue,R.state=ye,R.info=Vt}v!==Ln&&(P=new jv(v,t.width,t.height,o,r,s));let se=new md(R,O);this.xr=se,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=Et.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Et.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(E){E!==void 0&&(re=E,this.setSize(ve,Te,!1))},this.getSize=function(E){return E.set(ve,Te)},this.setSize=function(E,N,q=!0){if(se.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=E,Te=N,t.width=Math.floor(E*re),t.height=Math.floor(N*re),q===!0&&(t.style.width=E+"px",t.style.height=N+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(ve*re,Te*re).floor()},this.setDrawingBufferSize=function(E,N,q){ve=E,Te=N,re=q,t.width=Math.floor(E*q),t.height=Math.floor(N*q),this.setViewport(0,0,E,N)},this.setEffects=function(E){if(v===Ln){He("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let N=0;N<E.length;N++)if(E[N].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(J)},this.getViewport=function(E){return E.copy(te)},this.setViewport=function(E,N,q,z){E.isVector4?te.set(E.x,E.y,E.z,E.w):te.set(E,N,q,z),ye.viewport(J.copy(te).multiplyScalar(bn()).round())},this.getScissor=function(E){return E.copy(De)},this.setScissor=function(E,N,q,z){E.isVector4?De.set(E.x,E.y,E.z,E.w):De.set(E,N,q,z),ye.scissor(le.copy(De).multiplyScalar(bn()).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(E){ye.setScissorTest(Ae=E)},this.setOpaqueSort=function(E){Ue=E},this.setTransparentSort=function(E){K=E},this.getClearColor=function(E){return E.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(E=!0,N=!0,q=!0){let z=0;if(E){let G=!1;if(ne!==null){let xe=ne.texture.format;G=m.has(xe)}if(G){let xe=ne.texture.type,Ie=g.has(xe),pe=I.getClearColor(),we=I.getClearAlpha(),Fe=pe.r,Ye=pe.g,nt=pe.b;Ie?(M[0]=Fe,M[1]=Ye,M[2]=nt,M[3]=we,O.clearBufferuiv(O.COLOR,0,M)):(y[0]=Fe,y[1]=Ye,y[2]=nt,y[3]=we,O.clearBufferiv(O.COLOR,0,y))}else z|=O.COLOR_BUFFER_BIT}N&&(z|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(z|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&O.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),F=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),I.dispose(),ge.dispose(),$.dispose(),qe.dispose(),ke.dispose(),A.dispose(),ie.dispose(),k.dispose(),he.dispose(),Oe.dispose(),ee.dispose(),se.dispose(),se.removeEventListener("sessionstart",of),se.removeEventListener("sessionend",lf),Br.stop()};function Be(E){E.preventDefault(),Ka("WebGLRenderer: Context Lost."),D=!0}function Ke(){Ka("WebGLRenderer: Context Restored."),D=!1;let E=Vt.autoReset,N=ue.enabled,q=ue.autoUpdate,z=ue.needsUpdate,G=ue.type;Qe(),Vt.autoReset=E,ue.enabled=N,ue.autoUpdate=q,ue.needsUpdate=z,ue.type=G}function Me(E){He("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function gt(E){let N=E.target;N.removeEventListener("dispose",gt),Jt(N)}function Jt(E){fr(E),ke.remove(E)}function fr(E){let N=ke.get(E).programs;N!==void 0&&(N.forEach(function(q){ee.releaseProgram(q)}),E.isShaderMaterial&&ee.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,q,z,G,xe){N===null&&(N=Sn);let Ie=G.isMesh&&G.matrixWorld.determinantAffine()<0,pe=B0(E,N,q,z,G);ye.setMaterial(z,Ie);let we=q.index,Fe=1;if(z.wireframe===!0){if(we=k.getWireframeAttribute(q),we===void 0)return;Fe=2}let Ye=q.drawRange,nt=q.attributes.position,Le=Ye.start*Fe,it=(Ye.start+Ye.count)*Fe;xe!==null&&(Le=Math.max(Le,xe.start*Fe),it=Math.min(it,(xe.start+xe.count)*Fe)),we!==null?(Le=Math.max(Le,0),it=Math.min(it,we.count)):nt!=null&&(Le=Math.max(Le,0),it=Math.min(it,nt.count));let kt=it-Le;if(kt<0||kt===1/0)return;he.setup(G,z,pe,q,we);let Tt,St=Z;if(we!==null&&(Tt=S.get(we),St=de,St.setIndex(Tt)),G.isMesh)z.wireframe===!0?(ye.setLineWidth(z.wireframeLinewidth*bn()),St.setMode(O.LINES)):St.setMode(O.TRIANGLES);else if(G.isLine){let hn=z.linewidth;hn===void 0&&(hn=1),ye.setLineWidth(hn*bn()),G.isLineSegments?St.setMode(O.LINES):G.isLineLoop?St.setMode(O.LINE_LOOP):St.setMode(O.LINE_STRIP)}else G.isPoints?St.setMode(O.POINTS):G.isSprite&&St.setMode(O.TRIANGLES);if(G.isBatchedMesh)if(Et.get("WEBGL_multi_draw"))St.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let hn=G._multiDrawStarts,Ne=G._multiDrawCounts,En=G._multiDrawCount,ht=we?S.get(we).bytesPerElement:1,zr=ke.get(z).currentProgram.getUniforms();for(let un=0;un<En;un++)zr.setValue(O,"_gl_DrawID",un),St.render(hn[un]/ht,Ne[un])}else if(G.isInstancedMesh)St.renderInstances(Le,kt,G.count);else if(q.isInstancedBufferGeometry){let hn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ne=Math.min(q.instanceCount,hn);St.renderInstances(Le,kt,Ne)}else St.render(Le,kt)};function af(E,N,q,z){F!==null&&E.isNodeMaterial&&F.setObject(z,E),Je===!0&&Q.setState(E,q,!1),E.transparent===!0&&E.side===sn&&E.forceSinglePass===!1?(E.side=Xt,E.needsUpdate=!0,Na(E,N,z),E.side=Di,E.needsUpdate=!0,Na(E,N,z),E.side=sn):Na(E,N,z)}this.compile=function(E,N,q=null){q===null&&(q=E),F!==null&&F.renderStart(E,N,q),T=$.get(q),T.init(N),b.push(T),q.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),E!==q&&E.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),T.setupLights(),F!==null&&F.updateLights(T.state.lightsArray),ct=this.localClippingEnabled,Je=Q.init(this.clippingPlanes,ct),Je===!0&&Q.setGlobalState(this.clippingPlanes,N),F!==null&&ue.render(T.state.shadowsArray,q,N);let z=new Set;return E.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let xe=G.material;if(xe)if(Array.isArray(xe))for(let Ie=0;Ie<xe.length;Ie++){let pe=xe[Ie];af(pe,q,N,G),z.add(pe)}else af(xe,q,N,G),z.add(xe)}),T=b.pop(),F!==null&&F.renderEnd(),z},this.compileAsync=function(E,N,q=null){let z=this.compile(E,N,q);return new Promise(G=>{function xe(){if(z.forEach(function(Ie){let we=ke.get(Ie).currentProgram;(we===void 0||we.isReady())&&z.delete(Ie)}),z.size===0){G(E);return}setTimeout(xe,10)}Et.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Fh=null;function U0(E){Fh&&Fh(E)}function of(){Br.stop()}function lf(){Br.start()}let Br=new bm;Br.setAnimationLoop(U0),typeof self<"u"&&Br.setContext(self),this.setAnimationLoop=function(E){Fh=E,se.setAnimationLoop(E),E===null?Br.stop():Br.start()},se.addEventListener("sessionstart",of),se.addEventListener("sessionend",lf),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){He("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;F!==null&&F.renderStart(E,N);let q=se.enabled===!0&&se.isPresenting===!0,z=P!==null&&(ne===null||q)&&P.begin(R,ne);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(N),N=se.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,N,ne),T=$.get(E,b.length),T.init(N),T.state.textureUnits=qe.getTextureUnits(),b.push(T),Mt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Ze.setFromArrayCamera(N):Ee.setFromProjectionMatrix(Mt,$n,N.reversedDepth),ct=this.localClippingEnabled,Je=Q.init(this.clippingPlanes,ct),w=ge.get(E,_.length),w.init(),_.push(w),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let Ie=R.xr.getDepthSensingMesh();Ie!==null&&Uh(Ie,N,-1/0,R.sortObjects)}Uh(E,N,0,R.sortObjects),w.finish(),F!==null&&F.updateLights(T.state.lightsArray),R.sortObjects===!0&&w.sort(Ue,K),cn=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,cn&&I.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),Je===!0&&Q.beginShadows();let G=T.state.shadowsArray;if(ue.render(G,E,N),Je===!0&&Q.endShadows(),(z&&P.hasRenderPass())===!1){let Ie=w.opaque,pe=w.transmissive;if(T.setupLights(),N.isArrayCamera){let we=N.cameras;if(pe.length>0)for(let Fe=0,Ye=we.length;Fe<Ye;Fe++){let nt=we[Fe];hf(Ie,pe,E,nt)}cn&&I.render(E);for(let Fe=0,Ye=we.length;Fe<Ye;Fe++){let nt=we[Fe];cf(w,E,nt,nt.viewport)}}else pe.length>0&&hf(Ie,pe,E,N),cn&&I.render(E),cf(w,E,N)}ne!==null&&V===0&&(qe.updateMultisampleRenderTarget(ne),qe.updateRenderTargetMipmap(ne)),z&&P.end(R),E.isScene===!0&&E.onAfterRender(R,E,N),he.resetDefaultState(),U=-1,X=null,b.pop(),b.length>0?(T=b[b.length-1],qe.setTextureUnits(T.state.textureUnits),Je===!0&&Q.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,F!==null&&F.renderEnd()};function Uh(E,N,q,z){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)T.pushLight(E),E.castShadow&&T.pushShadow(E);else if(E.isSprite){let Ie=N.isArrayCamera?Ze:Ee;if(!E.frustumCulled||E.intersectsFrustum(Ie)){z&&Ut.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Mt);let pe=ie.update(E),we=E.material;we.visible&&w.push(E,pe,we,q,Ut.z,null,N)}}else if(E.isMesh||E.isLine||E.isPoints){let Ie=N.isArrayCamera?Ze:Ee;if(!E.frustumCulled||E.intersectsFrustum(Ie)){let pe=ie.update(E),we=E.material;if(z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ut.copy(E.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Ut.copy(pe.boundingSphere.center)),Ut.applyMatrix4(E.matrixWorld).applyMatrix4(Mt)),Array.isArray(we)){let Fe=pe.groups;for(let Ye=0,nt=Fe.length;Ye<nt;Ye++){let Le=Fe[Ye],it=we[Le.materialIndex];it&&it.visible&&w.push(E,pe,it,q,Ut.z,Le,N)}}else we.visible&&w.push(E,pe,we,q,Ut.z,null,N)}}}let xe=E.children;for(let Ie=0,pe=xe.length;Ie<pe;Ie++)Uh(xe[Ie],N,q,z)}function cf(E,N,q,z){let{opaque:G,transmissive:xe,transparent:Ie}=E;T.setupLightsView(q),Je===!0&&Q.setGlobalState(R.clippingPlanes,q),z&&ye.viewport(J.copy(z)),G.length>0&&cl(G,N,q),xe.length>0&&cl(xe,N,q),Ie.length>0&&cl(Ie,N,q),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function hf(E,N,q,z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[z.id]===void 0){let Le=Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[z.id]=new kn(1,1,{generateMipmaps:!0,type:Le?yi:Ln,minFilter:_i,samples:Math.max(4,wt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}let xe=T.state.transmissionRenderTarget[z.id],Ie=z.viewport||J;xe.setSize(Ie.z*R.transmissionResolutionScale,Ie.w*R.transmissionResolutionScale);let pe=R.getRenderTarget(),we=R.getActiveCubeFace(),Fe=R.getActiveMipmapLevel();R.setRenderTarget(xe),R.getClearColor(Y),ae=R.getClearAlpha(),ae<1&&R.setClearColor(16777215,.5),R.clear(),cn&&I.render(q);let Ye=R.toneMapping;R.toneMapping=Li;let nt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),T.setupLightsView(z),Je===!0&&Q.setGlobalState(R.clippingPlanes,z),cl(E,q,z),qe.updateMultisampleRenderTarget(xe),qe.updateRenderTargetMipmap(xe),Et.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let it=0,kt=N.length;it<kt;it++){let Tt=N[it],{object:St,geometry:hn,material:Ne,group:En}=Tt;if(Ne.side===sn&&St.layers.test(z.layers)){let ht=Ne.side;Ne.side=Xt,Ne.needsUpdate=!0,uf(St,q,z,hn,Ne,En),Ne.side=ht,Ne.needsUpdate=!0,Le=!0}}Le===!0&&(qe.updateMultisampleRenderTarget(xe),qe.updateRenderTargetMipmap(xe))}R.setRenderTarget(pe,we,Fe),R.setClearColor(Y,ae),nt!==void 0&&(z.viewport=nt),R.toneMapping=Ye}function cl(E,N,q){let z=N.isScene===!0?N.overrideMaterial:null;for(let G=0,xe=E.length;G<xe;G++){let Ie=E[G],{object:pe,geometry:we,group:Fe}=Ie,Ye=Ie.material;Ye.allowOverride===!0&&z!==null&&(Ye=z),pe.layers.test(q.layers)&&uf(pe,N,q,we,Ye,Fe)}}function uf(E,N,q,z,G,xe){F!==null&&G.isNodeMaterial&&F.setObject(E,G),E.onBeforeRender(R,N,q,z,G,xe),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),G.onBeforeRender(R,N,q,z,E,xe),G.transparent===!0&&G.side===sn&&G.forceSinglePass===!1?(G.side=Xt,G.needsUpdate=!0,R.renderBufferDirect(q,N,z,G,E,xe),G.side=Di,G.needsUpdate=!0,R.renderBufferDirect(q,N,z,G,E,xe),G.side=sn):R.renderBufferDirect(q,N,z,G,E,xe),E.onAfterRender(R,N,q,z,G,xe)}function df(E){let N=0;for(let q of E)q.texture!==null&&N++;return N}function Na(E,N,q){N.isScene!==!0&&(N=Sn);let z=ke.get(E),G=T.state.lights,xe=T.state.shadowsArray,Ie=G.state.version,pe=ee.getParameters(E,G.state,xe,N,q,T.state.lightProbeGridArray),we=ee.getProgramCacheKey(pe),Fe=z.programs;z.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?N.environment:null,z.fog=N.fog;let Ye=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;z.envMap=A.get(E.envMap||z.environment,Ye),z.envMapRotation=z.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,Fe===void 0&&(E.addEventListener("dispose",gt),Fe=new Map,z.programs=Fe,z.programVariants=new Map);let nt=Fe.get(we);if(nt!==void 0){if(z.currentProgram===nt&&z.lightsStateVersion===Ie)return pf(E,pe),nt}else pe.uniforms=ee.getUniforms(E),F!==null&&E.isNodeMaterial&&F.build(E,q,pe),E.onBeforeCompile(pe,R),nt=ee.acquireProgram(pe,we),Fe.set(we,nt),z.uniforms=pe.uniforms;let Le=z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Le.clippingPlanes=Q.uniform),pf(E,pe),z.needsLights=k0(E),z.lightsStateVersion=Ie,z.needsLights&&(Le.ambientLightColor.value=G.state.ambient,Le.lightProbe.value=G.state.probe,Le.sunLights.value=G.state.sun,Le.sunLightShadows.value=G.state.sunShadow,Le.directionalLights.value=G.state.directional,Le.directionalLightShadows.value=G.state.directionalShadow,Le.spotLights.value=G.state.spot,Le.spotLightShadows.value=G.state.spotShadow,Le.rectAreaLights.value=G.state.rectArea,Le.ltc_1.value=G.state.rectAreaLTC1,Le.ltc_2.value=G.state.rectAreaLTC2,Le.pointLights.value=G.state.point,Le.pointLightShadows.value=G.state.pointShadow,Le.hemisphereLights.value=G.state.hemi,Le.sunShadowMatrix.value=G.state.sunShadowMatrix,Le.sunShadowCascade.value=G.state.sunShadowCascade,Le.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Le.spotLightMatrix.value=G.state.spotLightMatrix,Le.spotLightMap.value=G.state.spotLightMap,Le.pointShadowMatrix.value=G.state.pointShadowMatrix),z.numLightProbeGrids=df(T.state.lightProbeGridArray),z.currentProgram=nt,z.uniformsList=null,nt}function O0(E,N,q,z,G){let xe=ke.get(E),Ie=xe.currentProgram.id+","+z+","+G,pe=xe.programVariants.get(Ie);return pe===void 0?(pe=Na(E,N,q),xe.programVariants.set(Ie,pe)):(xe.currentProgram=pe,xe.uniformsList=null,xe.outputColorSpace=z,xe.toneMapping=G),pe}function ff(E){if(E.uniformsList===null){let N=E.currentProgram.getUniforms();E.uniformsList=fa.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function pf(E,N){let q=ke.get(E);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function B0(E,N,q,z,G){N.isScene!==!0&&(N=Sn),qe.resetTextureUnits();let xe=N.fog,Ie=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?N.environment:null,pe=ne===null?R.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:rt.workingColorSpace,we=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Fe=A.get(z.envMap||Ie,we),Ye=z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,nt=!!q.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Le=!!q.morphAttributes.position,it=!!q.morphAttributes.normal,kt=!!q.morphAttributes.color,Tt=Li;z.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Tt=R.toneMapping);let St=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,hn=St!==void 0?St.length:0,Ne=ke.get(z),En=T.state.lights;if(Je===!0&&(ct===!0||E!==X)){let Pt=E===X&&z.id===U;Q.setState(z,E,Pt)}let ht=!1,zr=!1;z.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==En.state.version||G.isBatchedMesh&&Ne.batching===!1||!G.isBatchedMesh&&Ne.batching===!0||G.isBatchedMesh&&Ne.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Ne.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Ne.instancing===!1||!G.isInstancedMesh&&Ne.instancing===!0||G.isSkinnedMesh&&Ne.skinning===!1||!G.isSkinnedMesh&&Ne.skinning===!0||G.isInstancedMesh&&Ne.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ne.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ne.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ne.instancingMorph===!1&&G.morphTexture!==null||Ne.envMap!==Fe||z.fog===!0&&Ne.fog!==xe||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==Q.numPlanes||Ne.numIntersection!==Q.numIntersection)||Ne.vertexAlphas!==Ye||Ne.vertexTangents!==nt||Ne.morphTargets!==Le||Ne.morphNormals!==it||Ne.morphColors!==kt||Ne.morphTargetsCount!==hn||Ne.numLightProbeGrids!==df(T.state.lightProbeGridArray)?ht=!0:(Ne.outputColorSpace!==pe||Ne.toneMapping!==Tt)&&(zr=!0):(ht=!0,Ne.__version=z.version);let un=Ne.currentProgram;(ht===!0||zr===!0)&&(un=zr===!0?O0(z,N,G,pe,Tt):Na(z,N,G),F&&z.isNodeMaterial&&F.onUpdateProgram(z,un,Ne));let hl=!1,pr=!1,kr=!1,st=un.getUniforms(),tn=Ne.uniforms;if(ye.useProgram(un.program)&&(hl=!0,pr=!0,kr=!0),z.id!==U&&(U=z.id,pr=!0),hl||X!==E){ye.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),st.setValue(O,"projectionMatrix",E.projectionMatrix),st.setValue(O,"viewMatrix",E.matrixWorldInverse);let $t=st.map.cameraPosition;$t!==void 0&&$t.setValue(O,Mn.setFromMatrixPosition(E.matrixWorld)),wt.logarithmicDepthBuffer&&st.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&st.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),X!==E&&(X=E,pr=!0,kr=!0)}if(Ne.needsLights&&(En.state.sunShadowMap.length>0&&st.setValue(O,"sunShadowMap",En.state.sunShadowMap,qe),En.state.directionalShadowMap.length>0&&st.setValue(O,"directionalShadowMap",En.state.directionalShadowMap,qe),En.state.spotShadowMap.length>0&&st.setValue(O,"spotShadowMap",En.state.spotShadowMap,qe),En.state.pointShadowMap.length>0&&st.setValue(O,"pointShadowMap",En.state.pointShadowMap,qe)),G.isSkinnedMesh){st.setOptional(O,G,"bindMatrix"),st.setOptional(O,G,"bindMatrixInverse");let Pt=G.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),st.setValue(O,"boneTexture",Pt.boneTexture,qe))}G.isBatchedMesh&&(st.setOptional(O,G,"batchingTexture"),st.setValue(O,"batchingTexture",G._matricesTexture,qe),st.setOptional(O,G,"batchingIdTexture"),st.setValue(O,"batchingIdTexture",G._indirectTexture,qe),st.setOptional(O,G,"batchingColorTexture"),G._colorsTexture!==null&&st.setValue(O,"batchingColorTexture",G._colorsTexture,qe));let hi=q.morphAttributes;if((hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)&&j.update(G,q,un),(pr||Ne.receiveShadow!==G.receiveShadow)&&(Ne.receiveShadow=G.receiveShadow,st.setValue(O,"receiveShadow",G.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&N.environment!==null&&(tn.envMapIntensity.value=N.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=FM()),pr){if(st.setValue(O,"toneMappingExposure",R.toneMappingExposure),Ne.needsLights&&z0(tn,kr),xe&&z.fog===!0&&ce.refreshFogUniforms(tn,xe),ce.refreshMaterialUniforms(tn,z,re,Te,T.state.transmissionRenderTarget[E.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let Pt=x,$t=0;for(let Gi of T.state.lightProbeGridArray)Gi.texture!==null&&(Pt.textures[$t]=Gi.texture,Pt.min[$t]=Gi.boundingBox.min,Pt.max[$t]=Gi.boundingBox.max,Pt.resolution[$t]=Gi.resolution,$t++);for(let Gi in Pt)Pt[Gi].length=$t;tn.probesSH.value=Pt.textures,tn.probesMin.value=Pt.min,tn.probesMax.value=Pt.max,tn.probesResolution.value=Pt.resolution}fa.upload(O,ff(Ne),tn,qe)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(fa.upload(O,ff(Ne),tn,qe),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&st.setValue(O,"center",G.center),st.setValue(O,"modelViewMatrix",G.modelViewMatrix),st.setValue(O,"normalMatrix",G.normalMatrix),st.setValue(O,"modelMatrix",G.matrixWorld),z.uniformsGroups!==void 0){let Pt=z.uniformsGroups;for(let $t=0,Gi=Pt.length;$t<Gi;$t++){let gf=Pt[$t];Oe.update(gf,un),Oe.bind(gf,un)}}return un}function z0(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.sunLights.needsUpdate=N,E.sunLightShadows.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function k0(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(E,N,q){let z=ke.get(E);z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),ke.get(E.texture).__webglTexture=N,ke.get(E.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:q,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,N){let q=ke.get(E);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(E,N=0,q=0){ne=E,W=N,V=q;let z=null,G=!1,xe=!1;if(E){let pe=ke.get(E);if(pe.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(O.FRAMEBUFFER,pe.__webglFramebuffer),J.copy(E.viewport),le.copy(E.scissor),Ce=E.scissorTest,ye.viewport(J),ye.scissor(le),ye.setScissorTest(Ce),U=-1;return}else if(pe.__webglFramebuffer===void 0)qe.setupRenderTarget(E);else if(pe.__hasExternalTextures)qe.rebindTextures(E,ke.get(E.texture).__webglTexture,ke.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ye=E.depthTexture;if(pe.__boundDepthTexture!==Ye){if(Ye!==null&&ke.has(Ye)&&(E.width!==Ye.image.width||E.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(E)}}let we=E.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(xe=!0);let Fe=ke.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Fe[N])?z=Fe[N][q]:z=Fe[N],G=!0):E.samples>0&&qe.useMultisampledRTT(E)===!1?z=ke.get(E).__webglMultisampledFramebuffer:Array.isArray(Fe)?z=Fe[q]:z=Fe,J.copy(E.viewport),le.copy(E.scissor),Ce=E.scissorTest}else J.copy(te).multiplyScalar(re).floor(),le.copy(De).multiplyScalar(re).floor(),Ce=Ae;if(q!==0&&(z=B),ye.bindFramebuffer(O.FRAMEBUFFER,z)&&ye.drawBuffers(E,z),ye.viewport(J),ye.scissor(le),ye.setScissorTest(Ce),G){let pe=ke.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,pe.__webglTexture,q)}else if(xe){let pe=N;for(let we=0;we<E.textures.length;we++){let Fe=ke.get(E.textures[we]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+we,Fe.__webglTexture,q,pe)}}else if(E!==null&&q!==0){let pe=ke.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,pe.__webglTexture,q)}U=-1};function mf(E){let N=ke.get(E);return(N.__readFormat!==E.format||N.__readType!==E.type)&&(N.__readFormat=E.format,N.__readType=E.type,N.__formatReadable=wt.textureFormatReadable(E.format),N.__typeReadable=wt.textureTypeReadable(E.type)),N}this.readRenderTargetPixels=function(E,N,q,z,G,xe,Ie,pe=0){if(!(E&&E.isWebGLRenderTarget)){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=ke.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ie!==void 0&&(we=we[Ie],Array.isArray(we)&&(we=we[0])),we){ye.bindFramebuffer(O.FRAMEBUFFER,we);try{let Fe=E.textures[pe],Ye=Fe.format,nt=Fe.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+pe);let Le=mf(Fe);if(Le.__formatReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Le.__typeReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-z&&q>=0&&q<=E.height-G&&O.readPixels(N,q,z,G,oe.convert(Ye),oe.convert(nt),xe)}finally{let Fe=ne!==null?ke.get(ne).__webglFramebuffer:null;ye.bindFramebuffer(O.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(E,N,q,z,G,xe,Ie,pe=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=ke.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ie!==void 0&&(we=we[Ie],Array.isArray(we)&&(we=we[0])),we)if(N>=0&&N<=E.width-z&&q>=0&&q<=E.height-G){ye.bindFramebuffer(O.FRAMEBUFFER,we);let Fe=E.textures[pe],Ye=Fe.format,nt=Fe.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+pe);let Le=mf(Fe);if(Le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,it),O.bufferData(O.PIXEL_PACK_BUFFER,xe.byteLength,O.STREAM_READ),O.readPixels(N,q,z,G,oe.convert(Ye),oe.convert(nt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let kt=ne!==null?ke.get(ne).__webglFramebuffer:null;ye.bindFramebuffer(O.FRAMEBUFFER,kt);let Tt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Gp(O,Tt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,it),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,xe),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(it),O.deleteSync(Tt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,N=null,q=0){let z=Math.pow(2,-q),G=Math.floor(E.image.width*z),xe=Math.floor(E.image.height*z),Ie=N!==null?N.x:0,pe=N!==null?N.y:0;qe.setTexture2D(E,0),O.copyTexSubImage2D(O.TEXTURE_2D,q,0,0,Ie,pe,G,xe),ye.unbindTexture()},this.copyTextureToTexture=function(E,N,q=null,z=null,G=0,xe=0){let Ie,pe,we,Fe,Ye,nt,Le,it,kt,Tt=E.isCompressedTexture?E.mipmaps[xe]:E.image;if(q!==null)Ie=q.max.x-q.min.x,pe=q.max.y-q.min.y,we=q.isBox3?q.max.z-q.min.z:1,Fe=q.min.x,Ye=q.min.y,nt=q.isBox3?q.min.z:0;else{let st=Math.pow(2,-G);Ie=Math.floor(Tt.width*st),pe=Math.floor(Tt.height*st),E.isDataArrayTexture?we=Tt.depth:E.isData3DTexture?we=Math.floor(Tt.depth*st):we=1,Fe=0,Ye=0,nt=0}z!==null?(Le=z.x,it=z.y,kt=z.z):(Le=0,it=0,kt=0);let St=oe.convert(N.format),hn=oe.convert(N.type),Ne;N.isData3DTexture?(qe.setTexture3D(N,0),Ne=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(qe.setTexture2DArray(N,0),Ne=O.TEXTURE_2D_ARRAY):(qe.setTexture2D(N,0),Ne=O.TEXTURE_2D),ye.activeTexture(O.TEXTURE0),ye.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),ye.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ye.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);let En=ye.getParameter(O.UNPACK_ROW_LENGTH),ht=ye.getParameter(O.UNPACK_IMAGE_HEIGHT),zr=ye.getParameter(O.UNPACK_SKIP_PIXELS),un=ye.getParameter(O.UNPACK_SKIP_ROWS),hl=ye.getParameter(O.UNPACK_SKIP_IMAGES);ye.pixelStorei(O.UNPACK_ROW_LENGTH,Tt.width),ye.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Tt.height),ye.pixelStorei(O.UNPACK_SKIP_PIXELS,Fe),ye.pixelStorei(O.UNPACK_SKIP_ROWS,Ye),ye.pixelStorei(O.UNPACK_SKIP_IMAGES,nt);let pr=E.isDataArrayTexture||E.isData3DTexture,kr=N.isDataArrayTexture||N.isData3DTexture;if(E.isDepthTexture){let st=ke.get(E),tn=ke.get(N),hi=ke.get(st.__renderTarget),Pt=ke.get(tn.__renderTarget);ye.bindFramebuffer(O.READ_FRAMEBUFFER,hi.__webglFramebuffer),ye.bindFramebuffer(O.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let $t=0;$t<we;$t++)pr&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ke.get(E).__webglTexture,G,nt+$t),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ke.get(N).__webglTexture,xe,kt+$t)),O.blitFramebuffer(Fe,Ye,Fe+Ie,Ye+pe,Le,it,Le+Ie,it+pe,O.DEPTH_BUFFER_BIT,O.NEAREST);ye.bindFramebuffer(O.READ_FRAMEBUFFER,null),ye.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(G!==0||E.isRenderTargetTexture||ke.has(E)){let st=ke.get(E),tn=ke.get(N);ye.bindFramebuffer(O.READ_FRAMEBUFFER,C),ye.bindFramebuffer(O.DRAW_FRAMEBUFFER,H);for(let hi=0;hi<we;hi++)pr?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,st.__webglTexture,G,nt+hi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,st.__webglTexture,G),kr?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,tn.__webglTexture,xe,kt+hi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,tn.__webglTexture,xe),G!==0?O.blitFramebuffer(Fe,Ye,Fe+Ie,Ye+pe,Le,it,Le+Ie,it+pe,O.COLOR_BUFFER_BIT,O.NEAREST):kr?O.copyTexSubImage3D(Ne,xe,Le,it,kt+hi,Fe,Ye,Ie,pe):O.copyTexSubImage2D(Ne,xe,Le,it,Fe,Ye,Ie,pe);ye.bindFramebuffer(O.READ_FRAMEBUFFER,null),ye.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else kr?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(Ne,xe,Le,it,kt,Ie,pe,we,St,hn,Tt.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(Ne,xe,Le,it,kt,Ie,pe,we,St,Tt.data):O.texSubImage3D(Ne,xe,Le,it,kt,Ie,pe,we,St,hn,Tt):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,xe,Le,it,Ie,pe,St,hn,Tt.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,xe,Le,it,Tt.width,Tt.height,St,Tt.data):O.texSubImage2D(O.TEXTURE_2D,xe,Le,it,Ie,pe,St,hn,Tt);ye.pixelStorei(O.UNPACK_ROW_LENGTH,En),ye.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ht),ye.pixelStorei(O.UNPACK_SKIP_PIXELS,zr),ye.pixelStorei(O.UNPACK_SKIP_ROWS,un),ye.pixelStorei(O.UNPACK_SKIP_IMAGES,hl),xe===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&O.generateMipmap(Ne),ye.unbindTexture()},this.initRenderTarget=function(E){ke.get(E).__webglFramebuffer===void 0&&qe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?qe.setTextureCube(E,0):E.isData3DTexture?qe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?qe.setTexture2DArray(E,0):qe.setTexture2D(E,0),ye.unbindTexture()},this.resetState=function(){W=0,V=0,ne=null,ye.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};var ei=Uint8Array,ga=Uint16Array,UM=Int32Array,Nm=new ei([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Fm=new ei([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),OM=new ei([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Um=function(n,e){for(var t=new ga(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new UM(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},Om=Um(Nm,2),Bm=Om.b,BM=Om.r;Bm[28]=258,BM[258]=28;var zm=Um(Fm,0),zM=zm.b,DE=zm.r,vd=new ga(32768);for(dt=0;dt<32768;++dt)ir=(dt&43690)>>1|(dt&21845)<<1,ir=(ir&52428)>>2|(ir&13107)<<2,ir=(ir&61680)>>4|(ir&3855)<<4,vd[dt]=((ir&65280)>>8|(ir&255)<<8)>>1;var ir,dt,Wo=(function(n,e,t){for(var i=n.length,r=0,s=new ga(e);r<i;++r)n[r]&&++s[n[r]-1];var a=new ga(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new ga(1<<e);var l=15-e;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],h=e-n[r],u=a[n[r]-1]++<<h,d=u|(1<<h)-1;u<=d;++u)o[vd[u]>>l]=c}else for(o=new ga(i),r=0;r<i;++r)n[r]&&(o[r]=vd[a[n[r]-1]++]>>15-n[r]);return o}),Xo=new ei(288);for(dt=0;dt<144;++dt)Xo[dt]=8;var dt;for(dt=144;dt<256;++dt)Xo[dt]=9;var dt;for(dt=256;dt<280;++dt)Xo[dt]=7;var dt;for(dt=280;dt<288;++dt)Xo[dt]=8;var dt,km=new ei(32);for(dt=0;dt<32;++dt)km[dt]=5;var dt;var kM=Wo(Xo,9,1);var HM=Wo(km,5,1),xd=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},Si=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},_d=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},GM=function(n){return(n+7)/8|0},VM=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new ei(n.subarray(e,t))};var WM=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],rr=function(n,e,t){var i=new Error(e||WM[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,rr),!t)throw i;return i},XM=function(n,e,t,i){var r=n.length,s=i?i.length:0,a=r*8,o=!t,l=e.i,c=o||l!=2,h=e.f||0,u=e.p||0,d=e.b||0,f=e.l,p=e.d,v=e.m,m=e.n;if(!r||h&&!f)return o?new ei(0):t.subarray(0,e.b||0);o&&(t=new ei(r*3));var g=function(te){var De=t.length;if(te>De){var Ae=new ei(Math.max(De*2,te));Ae.set(t),t=Ae}};do{if(!f){h=Si(n,u,1);var M=Si(n,u+1,3);if(u+=3,M)if(M==1)f=kM,p=HM,v=9,m=5;else if(M==2){var T=Si(n,u,31)+257,_=Si(n,u+10,15)+4,b=T+Si(n,u+5,31)+1;u+=14;for(var P=new ei(b),R=new ei(19),D=0;D<_;++D)R[OM[D]]=Si(n,u+D*3,7);u+=_*3;for(var F=xd(R),B=(1<<F)-1,C=Wo(R,F,1),D=0;D<b;){var H=C[Si(n,u,B)];u+=H&15;var y=H>>4;if(y<16)P[D++]=y;else{var W=0,V=0;for(y==16?(V=3+Si(n,u,3),u+=2,W=P[D-1]):y==17?(V=3+Si(n,u,7),u+=3):y==18&&(V=11+Si(n,u,127),u+=7);V--;)P[D++]=W}}var ne=P.subarray(0,T),U=P.subarray(T);v=xd(ne),m=xd(U),f=Wo(ne,v,1),p=Wo(U,m,1)}else rr(1);else{var y=GM(u)+4,x=n[y-4]|n[y-3]<<8,w=y+x;if(w>r){l&&rr(0);break}c&&g(d+x),t.set(n.subarray(y,Math.min(w,y+t.length-d)),d),e.b=d+=x,e.p=u=w*8,e.f=h;continue}if(u>a){l&&rr(0);break}}c&&g(d+131072);for(var X=(1<<v)-1,J=(1<<m)-1,le=u;;le=u){var W=f[_d(n,u)&X],Ce=W>>4;if(u+=W&15,u>a){l&&rr(0);break}if(W||rr(2),Ce<256)t[d++]=Ce;else if(Ce==256){le=u,f=null;break}else{var Y=Ce-254;if(Ce>264){var D=Ce-257,ae=Nm[D];Y=Si(n,u,(1<<ae)-1)+Bm[D],u+=ae}var ve=p[_d(n,u)&J],Te=ve>>4;ve||rr(3),u+=ve&15;var U=zM[Te];if(Te>3){var ae=Fm[Te];U+=_d(n,u)&(1<<ae)-1,u+=ae}if(u>a){l&&rr(0);break}c&&g(d+131072);var re=d+Y;if(d<U){var Ue=s-U,K=Math.min(U,re);for(Ue+d<0&&rr(3);d<K;++d)t[d]=i[Ue+d]}for(;d<re;++d)t[d]=t[d-U]}}e.l=f,e.p=le,e.b=d,e.f=h,f&&(h=1,e.m=v,e.d=p,e.n=m)}while(!h&&(c||d<t.length));return d!=t.length&&o?VM(t,0,d):t.subarray(0,d)};var qM=new ei(0);function Hm(n,e){return XM(n,{i:2},e&&e.out,e&&e.dictionary)}var YM=typeof TextDecoder<"u"&&new TextDecoder,ZM=0;try{YM.decode(qM,{stream:!0}),ZM=1}catch{}var us=window.RECURSOS,fs=us.meta,Xm=fs.q,We=fs.nb,JM=us._buf||(us._buf=(()=>{let n=atob(us.bin),e=new Uint8Array(n.length);for(let t=0;t<n.length;t++)e[t]=n.charCodeAt(t);return us.bin="",Hm(e).buffer})()),$M={int16:Int16Array,uint16:Uint16Array,uint8:Uint8Array,float32:Float32Array},qm=n=>n in fs.arr,vn=n=>{let[e,t,i]=fs.arr[n];return new $M[e](JM,t,i)},or=(n,e,t)=>Math.min(t,Math.max(e,n)),ot=(n,e,t)=>n+(e-n)*t,zt=(n,e,t)=>{let i=or((t-n)/(e-n),0,1);return i*i*(3-2*i)},Nn=Float32Array.from(vn("base"),n=>n*Xm),KM=Nn.length/3,ri=vn("body.v"),ni=vn("body.i"),Yo=Float32Array.from(vn("body.uv"),n=>n/65535),vh=vn("skin.i"),Cd=vn("skin.w"),Ot=new Uint16Array(ni.length);for(let n=0;n<ni.length;n++)Ot[n]=ri[ni[n]];var yd={};function QM(n){if(yd[n])return yd[n];if(!qm("t."+n+".i"))return null;let e=vn("t."+n+".i"),t=vn("t."+n+".d"),i=e.length,r=new Uint16Array(i),s=new Float32Array(i*3);for(let a=0,o=0;a<i;a++)o+=e[a],r[a]=o;for(let a=0;a<3;a++)for(let o=0,l=0;o<i;o++)l=l+t[a*i+o]<<16>>16,s[o*3+a]=l*Xm;return yd[n]={idx:r,d:s}}function cs(n,e,t){if(Math.abs(t)<1e-4)return;let i=QM(e);if(!i)return;let{idx:r,d:s}=i;for(let a=0;a<r.length;a++){let o=r[a]*3;n[o]+=s[a*3]*t,n[o+1]+=s[a*3+1]*t,n[o+2]+=s[a*3+2]*t}}var Tn=fs.bones,_e={};Tn.forEach((n,e)=>{_e[n.n]=e});var Ym=n=>Tn.map(e=>{let t=new L;return e.h.forEach(i=>{t.x+=n[i*3],t.y+=n[i*3+1],t.z+=n[i*3+2]}),t.divideScalar(e.h.length)}),xh=Ym(Nn),Oi=n=>xh[_e[n]];function Rr(n){let e=new Set(n.map(i=>_e[i])),t=new Float32Array(We);for(let i=0;i<We;i++)for(let r=0;r<4;r++)e.has(vh[i*4+r])&&(t[i]+=Cd[i*4+r]/255);return t}var ar=n=>Tn.map(e=>e.n).filter(e=>/^(index|middle|ring|pinky|thumb)/.test(e)&&e.endsWith(n)),mt={arm:Rr(["upperarm_l","lowerarm_l","hand_l",...ar("_l"),"upperarm_r","lowerarm_r","hand_r",...ar("_r")]),hand:Rr(["hand_l","hand_r",...ar("_l"),...ar("_r")]),finger:Rr([...ar("_l"),...ar("_r")]),head:Rr(["head"]),neck:Rr(["neck_01","head"]),leg:Rr(["thigh_l","calf_l","foot_l","ball_l","thigh_r","calf_r","foot_r","ball_r"]),foot:Rr(["foot_l","ball_l","foot_r","ball_r"]),clav:Rr(["clavicle_l","upperarm_l","lowerarm_l","hand_l",...ar("_l"),"clavicle_r","upperarm_r","lowerarm_r","hand_r",...ar("_r")])},ii=(()=>{let n=Array.from({length:We},()=>new Set);for(let r=0;r<Ot.length;r+=3){let s=Ot[r],a=Ot[r+1],o=Ot[r+2];n[s].add(a).add(o),n[a].add(s).add(o),n[o].add(s).add(a)}let e=new Uint32Array(We+1),t=0;n.forEach((r,s)=>{e[s]=t,t+=r.size}),e[We]=t;let i=new Uint16Array(t);return t=0,n.forEach(r=>r.forEach(s=>{i[t++]=s})),{start:e,list:i}})();function ya(n,e,t){let i=new Float32Array(t*3);for(let r=0;r<e.length;r+=3){let s=e[r]*3,a=e[r+1]*3,o=e[r+2]*3,l=n[a]-n[s],c=n[a+1]-n[s+1],h=n[a+2]-n[s+2],u=n[o]-n[s],d=n[o+1]-n[s+1],f=n[o+2]-n[s+2],p=c*f-h*d,v=h*u-l*f,m=l*d-c*u;for(let g of[s,a,o])i[g]+=p,i[g+1]+=v,i[g+2]+=m}for(let r=0;r<i.length;r+=3){let s=Math.hypot(i[r],i[r+1],i[r+2])||1;i[r]/=s,i[r+1]/=s,i[r+2]/=s}return i}var jM=ya(Nn,Ot,We),_n={crotch:Oi("thigh_l").y-.75,neck:Oi("neck_01").y-.35,knee:Oi("calf_l").y,ankle:Oi("foot_l").y,sole:-8.17,waist:1.9},Cr=(()=>{let n=new Float32Array(We),e=new Float32Array(We);for(let t=0;t<We;t++){let i=Math.abs(Nn[t*3]),r=Nn[t*3+1],s=Nn[t*3+2],a=i<.3?6.83:6.62+(i-.3)*1.25,o=(Math.hypot(i/.33,(r-6.6)/.13)-1)*.12;n[t]=mt.head[t]>.35?Math.min(a-r,o,s-.3,r-6.02+(s-1)*.25,1.72-Math.abs(s)):-1;let l=s>.25?7.45+(s-.25)*.62:ot(6.62,7.45,zt(-.35,.25,s));e[t]=mt.head[t]>.5?r-l:-1}return{beard:n,scalp:e}})(),Zm=[["sola",-8.17],["foot_l",0],["calf_l",0],["thigh_l",-.75],["spine_02",0],["neck_01",-.35],["head",0]],Jm=(n,e,[t,i])=>t==="sola"?e:n[_e[t]].y+i,Md=Zm.map(n=>Jm(xh,-8.17,n));function eS(n,e,t){let i=Zm.map(x=>Jm(e,t,x)),r=new Float32Array(We*3),s=new Float32Array(We),a=new Float32Array(We),o=e[_e.upperarm_l],l=e[_e.lowerarm_l],c=e[_e.hand_l],h=xh[_e.upperarm_l].x/o.x,u=e[_e.spine_02].z-xh[_e.spine_02].z,d=o.distanceTo(l),f=l.distanceTo(c),p=l.clone().sub(o).normalize(),v=c.clone().sub(l).normalize(),m=new L,g=new L,M=hs/(d+f);for(let x=0;x<We;x++){let w=Math.abs(n[x*3]),T=n[x*3+1],_=n[x*3+2],b=0;for(;b<i.length-2&&T>i[b+1];)b++;let P=Md[b]+(T-i[b])/(i[b+1]-i[b])*(Md[b+1]-Md[b]);r[x*3]=n[x*3]*h,r[x*3+1]=P,r[x*3+2]=_-u,m.set(w,T,_);let R=g.copy(m).sub(o).dot(p),D=g.copy(m).sub(l).dot(v),F=(D>0?d+D:Math.min(R,d))*M,B=(w-o.x)*h-Math.max(0,4.45-P)*3;s[x]=ot(B,F,zt(.25,.75,mt.arm[x]));let C=Math.max(0,_n.neck+.25-P);a[x]=P>_n.neck+.75?-1:Math.hypot(w*h*1.05,_-u>.1?C:C*1.9)}let y=s.slice();for(let x=0;x<7;x++){for(let w=0;w<We;w++)if(Math.abs(s[w])<1.1){let T=0,_=ii.start[w],b=ii.start[w+1];for(let P=_;P<b;P++)T+=Math.max(-1.6,s[ii.list[P]]);y[w]=ot(s[w],T/(b-_),.6)}s.set(y)}return{C:r,arm:s,neck:a}}var ti=null,Ma=Nn,hs=Oi("upperarm_l").distanceTo(Oi("lowerarm_l"))+Oi("lowerarm_l").distanceTo(Oi("hand_l"));mt.corpo=Float32Array.from(mt.head,(n,e)=>(1-n)*(1-mt.hand[e])*(1-mt.foot[e])*(1-mt.neck[e]*.5));function mh(n,e,t){let i=e||Uint16Array.from({length:We},(s,a)=>a),r=new Float32Array(i.length*3);for(let s=0;s<t;s++){for(let a=0;a<i.length;a++){let o=i[a],l=ii.start[o],c=ii.start[o+1],h=0,u=0,d=0;for(let p=l;p<c;p++){let v=ii.list[p]*3;h+=n[v],u+=n[v+1],d+=n[v+2]}let f=c-l;r[a*3]=h/f,r[a*3+1]=u/f,r[a*3+2]=d/f}for(let a=0;a<i.length;a++){let o=i[a]*3;for(let l=0;l<3;l++)n[o+l]=ot(n[o+l],r[a*3+l],.7)}}}var $m=n=>{let e=new Set;for(let t=0;t<ri.length;t++){let i=Yo[t*2],r=1-Yo[t*2+1];(Math.hypot(i-.322,r-.302)<n||Math.hypot(i-.436,r-.302)<n)&&e.add(ri[t])}return Uint16Array.from(e)},tS=$m(.03),nS=$m(.07),Km=Float32Array.from({length:We},()=>1);for(let n=0;n<ri.length;n++){let e=Yo[n*2],t=1-Yo[n*2+1],i=Math.min(Math.hypot(e-.322,t-.302),Math.hypot(e-.436,t-.302));Km[ri[n]]=zt(.05,.1,i)}var qo=Uint8Array.from({length:We},(n,e)=>Math.abs(Nn[e*3])<.95&&Nn[e*3+1]>_n.crotch-.7&&Nn[e*3+1]<_n.crotch+1.25&&mt.arm[e]<.3?1:0),iS=Uint16Array.from([...qo.keys()].filter(n=>qo[n])),rS=new Eo,Sd={};function Pr(n,e=!0){if(!us.img[n])return null;if(!Sd[n]){let t=rS.load(us.img[n]);t.colorSpace=e?Qt:Mi,t.anisotropy=8,Sd[n]=t}return Sd[n]}function wd(n,e,t,i){let r=e,s=()=>(r=r*16807%2147483647)/2147483647,a=new Float32Array(n*n);for(let o=0,l=i,c=1;o<t;o++,l*=2,c*=.5){let h=Float32Array.from({length:l*l},s);for(let u=0;u<n;u++)for(let d=0;d<n;d++){let f=d/n*l,p=u/n*l,v=f|0,m=p|0,g=zt(0,1,f-v),M=zt(0,1,p-m),y=(v+1)%l,x=(m+1)%l;a[u*n+d]+=c*ot(ot(h[m*l+v],h[m*l+y],g),ot(h[x*l+v],h[x*l+y],g),M)}}return a}function gh(n,e,t){let i=new Uint8Array(n*n*4);for(let s=0;s<n;s++)for(let a=0;a<n;a++){let o=(d,f)=>e[(f+n)%n*n+(d+n)%n],l=(o(a-1,s)-o(a+1,s))*t,c=(o(a,s-1)-o(a,s+1))*t,h=Math.hypot(l,c,1),u=(s*n+a)*4;i[u]=(l/h*.5+.5)*255,i[u+1]=(c/h*.5+.5)*255,i[u+2]=(1/h*.5+.5)*255,i[u+3]=255}let r=new Ki(i,n,n);return r.wrapS=r.wrapT=qr,r.generateMipmaps=!0,r.minFilter=_i,r.magFilter=Wt,r.anisotropy=8,r.needsUpdate=!0,r}var lr={pores:gh(256,wd(256,7,3,64),1.6)};{let e=new Float32Array(16384),t=wd(256,31,4,4),i=wd(256,11,4,24);for(let r=0;r<128;r++)for(let s=0;s<128;s++){let a=s/128*16*Math.PI,o=r/128*16*Math.PI;e[r*128+s]=Math.abs(Math.sin(a))*(Math.sin(a/2+o/2)>0?1:.55)+Math.abs(Math.sin(o))*.5}lr.weave=gh(128,e,.7),lr.wrinkle=gh(256,t,5),lr.leather=gh(256,i,2.4)}function Gm(){let n=new gn({roughness:.56,metalness:0,normalMap:lr.pores,specularIntensity:.6,clearcoat:.12,clearcoatRoughness:.45,bumpScale:1.1});n.normalScale.set(.11,.11);let e=n.userData.u={uTint:{value:new Pe(1,1,1)},uMedia:{value:new Pe(1,1,1)},uCabelo:{value:new Pe(0,0,0)},uCareca:{value:0},uRaspa:{value:0},uBarba:{value:0},uSuor:{value:.3},uDano:{value:0}};return n.normalMap.repeat.set(1,1),n.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
        #include <opaque_fragment>`)},n}var Qm={liso:0,listraLado:1,listras:2,camuflado:3,duas:4,raios:5},Td={algodao:{roughness:.92,n:"weave",rep:40,s:.4,sheen:.12},lycra:{roughness:.68,n:"weave",rep:44,s:.25,sheen:.1},cetim:{roughness:.56,n:"wrinkle",rep:3,s:.26,sheen:.3},couro:{roughness:.42,n:"leather",rep:16,s:.22,sheen:0}},Pd={PATTERNS:Object.keys(Qm),FABRICS:Object.keys(Td)};function sS(n,e,t){let i=Td[n.tecido]||Td.algodao,r=lr[i.n].clone();r.repeat.set(i.rep,i.rep),r.needsUpdate=!0;let s=new gn({color:16777215,roughness:i.roughness,normalMap:r,side:sn,sheen:i.sheen,sheenRoughness:.5,sheenColor:new Pe(n.cor).lerp(new Pe(1,1,1),.4)});s.normalScale.set(i.s,i.s),s.polygonOffset=!0,s.polygonOffsetFactor=-e,s.polygonOffsetUnits=-e;let a={uCor:{value:new Pe(n.cor)},uCor2:{value:new Pe(n.cor2)},uEst:{value:Qm[n.estampa]||0},uBanda:{value:t},uSola:{value:n.tipo==="botas"?1:0}};return s.customProgramCacheKey=()=>"casca",s.onBeforeCompile=o=>{Object.assign(o.uniforms,a),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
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
        diffuseColor.rgb = cc * mix(.55, 1., smoothstep(0., .05, kk));`)},s}var aS=n=>Math.max(0,_n.crotch-n),oS=_n.crotch-_n.ankle,Ui=n=>[Math.abs(Ma[n*3]),Ma[n*3+1],Ma[n*3+2]],va={malha:{nome:"Camisa / regata / top",area:"cima",sm:8,banda:.09,f(n,e){let[,t]=Ui(n),i=ot(4,.2,e.comprimento),r=ot(-.42,hs-.1,e.manga),s=ot(0,.32,e.folga),a=zt(4.2,1.2,t);return[.05+s*ot(.35,1,a)*(mt.arm[n]>.5?.7:1),r-ti.arm[n],mt.arm[n]>.5?1:t-i,ti.neck[n]-ot(.62,1.75,e.gola)]}},baixo:{nome:"Short / cal\xE7a",area:"baixo",sm:5,banda:.1,f(n,e){let[,t,i]=Ui(n),r=aS(t),s=ot(.35,oS-.25,e.comprimento);return[.06+e.folga*(.06+.42*zt(-1.2,Math.min(s,3.2),_n.crotch-t)),s-(_n.crotch-t)-(e.comprimento<.12?(Math.abs(Ma[n*3])-.9)*.9:0),mt.arm[n]>.45?-1:ot(1.2,2.5,e.cintura)-t,1]}},roupaBaixo:{oculta:!0,area:"baixo",sm:4,banda:.06,f(n){let[e,t]=Ui(n);return[.025,.5-(_n.crotch-t)-(e-.8)*1.1,mt.arm[n]>.45?-1:1.25-t,1]}},topBase:{oculta:!0,area:"cima",sm:9,banda:.06,f(n){return[.03,-.35-ti.arm[n],mt.arm[n]>.5?1:Ui(n)[1]-3,ti.neck[n]-1.35]}},faixas:{nome:"Faixas nas m\xE3os",area:"maos",sm:1,banda:.05,f(n,e){return[.045+.02*Math.sin(ti.arm[n]*14),ti.arm[n]-(hs-ot(.5,2.1,e.comprimento)),.62-mt.finger[n],mt.arm[n]-.5]}},luvaMMA:{nome:"Luvas de MMA",area:"maos",sm:4,banda:.06,f(n){return[.07+.16*zt(hs+.15,hs+.7,ti.arm[n]),ti.arm[n]-(hs-.75),.75-mt.finger[n],mt.arm[n]-.5]}},cotoveleira:{nome:"Cotoveleiras",area:"braco",sm:3,banda:.07,f(n){let e=Oi("upperarm_l").distanceTo(Oi("lowerarm_l"));return[.1,.62-Math.abs(ti.arm[n]-e),mt.arm[n]-.5,1]}},munhequeira:{nome:"Munhequeiras",area:"braco",sm:2,banda:.06,f(n){return[.09,.35-Math.abs(ti.arm[n]-(hs-.45)),mt.arm[n]-.5,1]}},joelheira:{nome:"Joelheiras",area:"perna",sm:3,banda:.08,f(n){let[,e,t]=Ui(n);return[.1+.12*zt(.2,.9,t)*zt(.8,.2,Math.abs(e-_n.knee)),.95-Math.abs(e-_n.knee),mt.leg[n]-.5,1]}},caneleira:{nome:"Caneleiras",area:"perna",sm:4,banda:.1,f(n){let[,e]=Ui(n),t=jM[n*3+2];return[.08+.3*zt(-.1,.8,t),e-(_n.ankle+.35),_n.knee-.35-e,(t+.55)*.5]}},botas:{nome:"Botas de luta",area:"pes",sm:14,banda:.12,f(n,e){let[,t]=Ui(n);return[.12+.07*zt(-7.2,-8,t),_n.ankle+ot(.4,3.2,e.comprimento)-t,mt.leg[n]-.5,1]}},meias:{nome:"Meias",area:"pes",sm:4,banda:.14,f(n,e){let[,t]=Ui(n);return[.04,_n.ankle+ot(.3,3.4,e.comprimento)-t,mt.leg[n]-.5,1]}},cinturao:{nome:"Cintur\xE3o / faixa",area:"cintura",sm:4,banda:.05,f(n){let[e,t,i]=Ui(n);return[.16+.12*zt(.8,.2,e)*(i>0?1:0),.34-Math.abs(t-1.75),mt.arm[n]>.4?-1:1,1]}},faixaCabeca:{nome:"Faixa na cabe\xE7a",area:"cabeca",sm:5,banda:.03,f(n){let[,e,t]=Ui(n);return[.07,.17-Math.abs(e-(7.88+(t-1.3)*.16)),mt.head[n]-.5,1]}}},Sa={camiseta:{nome:"Camiseta larga",area:"cima",lisa:1},camisa:{nome:"Camisa listrada",area:"cima"},jaqueta:{nome:"Jaqueta",area:"cima"},paleto:{nome:"Palet\xF3 e gravata",area:"cima"},macacao:{nome:"Macac\xE3o",area:"tudo"},jeans:{nome:"Cal\xE7a jeans",area:"baixo"},shortJeans:{nome:"Short jeans",area:"baixo"},saia:{nome:"Saia",area:"saia"},calcaSocial:{nome:"Cal\xE7a social",area:"baixo",img:"paleto"},sapato:{nome:"Sapato",area:"pes"},sapatoSocial:{nome:"Sapato social",area:"pes"},chapeu:{nome:"Chap\xE9u",area:"cabeca"}},Bi={luvas:{nome:"Luvas de boxe",area:"maos"}};for(let n in va)va[n].oculta||(Bi[n]={nome:va[n].nome,area:va[n].area,casca:!0});for(let n in Sa)Bi[n]={nome:Sa[n].nome,area:Sa[n].area};function lS(n,e,t,i,r){let{P:s,N:a}=n,o=va[e],l=new Float32Array(We*3),c=new Float32Array(We),h=new Uint8Array(We);for(let m=0;m<We;m++){let[g,M,y,x]=o.f(m,t);c[m]=g+i,l[m*3]=M,l[m*3+1]=y,l[m*3+2]=x,h[m]=Math.min(M,y,x)>-.02?1:0}if(n.coberto&&o.sm>1&&!(t.folga>.3&&e==="baixo"))for(let m=0;m<We;m++)Math.min(l[m*3],l[m*3+1],l[m*3+2])>.3&&(n.coberto[m]=1);let u=[];for(let m=0;m<Ot.length;m+=3){let g=Ot[m],M=Ot[m+1],y=Ot[m+2];!(h[g]|h[M]|h[y])||r&&r[g]&&r[M]&&r[y]||u.push(ni[m],ni[m+1],ni[m+2])}let d=new Uint8Array(We);u.forEach(m=>{d[ri[m]]=1});let f=s.slice(0,We*3),p=f.slice(),v=e==="botas"?34:o.sm;for(let m=0;m<v;m++){for(let g=0;g<We;g++){if(!d[g]||m>=o.sm&&mt.foot[g]<.5)continue;let M=0,y=0,x=0,w=ii.start[g],T=ii.start[g+1];for(let P=w;P<T;P++){let R=ii.list[P]*3;M+=f[R],y+=f[R+1],x+=f[R+2]}let _=g*3,b=T-w;p[_]=ot(f[_],M/b,.6),p[_+1]=ot(f[_+1],y/b,.6),p[_+2]=ot(f[_+2],x/b,.6)}f.set(p)}for(let m=0;m<We;m++){let g=m*3,M=e==="botas"&&mt.foot[m]>.5?1:zt(-.05,.5,Math.min(l[g],l[g+1],l[g+2]));for(let b=0;b<3;b++)f[g+b]=ot(s[g+b],f[g+b],M);let y=f[g]-s[g],x=f[g+1]-s[g+1],w=f[g+2]-s[g+2],T=y*a[g]+x*a[g+1]+w*a[g+2],_=c[m]+(e==="botas"?0:Math.max(0,-T)*(n.coberto&&n.coberto[m]?.72:1));f[g]+=a[g]*_,f[g+1]+=a[g+1]*_,f[g+2]+=a[g+2]*_,e==="botas"&&(f[g+1]=Math.max(f[g+1],n.floor-.12))}return Ad(f,ya(f,Ot,We),u,{corte:[l,3],orig:[Ma,3]})}var Ea=ri.length;function ba(n,e){let t=new Float32Array(Ea*e);for(let i=0;i<Ea;i++)for(let r=0;r<e;r++)t[i*e+r]=n[ri[i]*e+r];return t}var jm=new Uint8Array(Ea*4),e0=new Uint8Array(Ea*4);for(let n=0;n<Ea;n++)for(let e=0;e<4;e++)jm[n*4+e]=vh[ri[n]*4+e],e0[n*4+e]=Cd[ri[n]*4+e];function Ad(n,e,t,i={}){let r=new Lt;r.setAttribute("position",new ut(ba(n,3),3)),r.setAttribute("normal",new ut(ba(e,3),3)),r.setAttribute("uv",new ut(Yo,2)),r.setAttribute("skinIndex",new ut(jm,4)),r.setAttribute("skinWeight",new ut(e0,4,!0));for(let s in i)r.setAttribute(s,new ut(ba(...i[s]),i[s][1]));return r.setIndex(t),r}var cS=["x.pisca","x.raiva","x.boca"],t0=cS.map(n=>{let e=new Float32Array(KM*3);return cs(e,n,1),e}),bd={};function hS(n){if(bd[n])return bd[n];let e=vn(`p.${n}.r`),t=vn(`p.${n}.w`),i=e.length/3,r=new Uint8Array(i*4),s=new Uint8Array(i*4),a=new Float32Array(Tn.length);for(let o=0;o<i;o++){a.fill(0);for(let u=0;u<3;u++)for(let d=0;d<4;d++)a[vh[e[o*3+u]*4+d]]+=Math.max(0,t[o*3+u])*Cd[e[o*3+u]*4+d];let l=[...a.keys()].sort((u,d)=>a[d]-a[u]).slice(0,4),c=l.reduce((u,d)=>u+a[d],0)||1,h=255;l.forEach((u,d)=>{r[o*4+d]=u,s[o*4+d]=Math.round(a[u]/c*255),h-=s[o*4+d]}),s[o*4]+=h}return bd[n]=[r,s]}function xa(n,e,{puff:t=0,morph:i=!1}={}){let r=vn(`p.${e}.r`),s=vn(`p.${e}.w`),a=vn(`p.${e}.o`),o=r.length/3,l=fs.pecas[e].s,c=["x","y","z"].map((y,x)=>{let w=l[y];return w?Math.abs(n[w[0]*3+x]-n[w[1]*3+x])/w[2]:1}),h=new Float32Array(o*3),u=new Lt,d=vn(`p.${e}.i`);for(let y=0;y<o;y++)for(let x=0;x<3;x++)h[y*3+x]=s[y*3]*n[r[y*3]*3+x]+s[y*3+1]*n[r[y*3+1]*3+x]+s[y*3+2]*n[r[y*3+2]*3+x]+a[y*3+x]*c[x];u.setAttribute("position",new ut(h,3)),u.setAttribute("uv",new ut(vn(`p.${e}.uv`),2));let[f,p]=hS(e);u.setAttribute("skinIndex",new ut(f,4)),u.setAttribute("skinWeight",new ut(p,4,!0)),u.setIndex(new ut(d,1));let v=new Map,m=new Uint16Array(o);for(let y=0;y<o;y++){let x=`${r[y*3]},${r[y*3+1]},${r[y*3+2]},${a[y*3]},${a[y*3+1]}`;v.has(x)||v.set(x,y),m[y]=v.get(x)}let g=new Uint16Array(d.length);for(let y=0;y<d.length;y++)g[y]=m[d[y]];let M=ya(h,g,o);for(let y=0;y<o;y++)if(m[y]!==y)for(let x=0;x<3;x++)M[y*3+x]=M[m[y]*3+x];if(t)for(let y=0;y<h.length;y++)h[y]+=M[y]*t;return u.setAttribute("normal",new ut(M,3)),i&&(u.morphTargetsRelative=!0,u.morphAttributes.position=t0.map(y=>{let x=new Float32Array(o*3);for(let w=0;w<o;w++)for(let T=0;T<3;T++)x[w*3+T]=s[w*3]*y[r[w*3]*3+T]+s[w*3+1]*y[r[w*3+1]*3+T]+s[w*3+2]*y[r[w*3+2]*3+T];return new ut(x,3)})),u}var _t=L,Ir=pn,Vm=new _t(0,1,0),FE=new _t(1,0,0),UE=new _t(0,0,1),ds=Math.PI/180,uS=new Ve,dS=new Ve;function Rd(n,e,t){let i=e.clone().normalize(),r=t.clone().addScaledVector(i,-t.dot(i)).normalize();return n.makeBasis(r,i,new _t().crossVectors(r,i))}var _a=(n,e,t,i)=>new Ir().setFromRotationMatrix(Rd(dS,t,i).multiply(Rd(uS,n,e).transpose())),bi=(n,e,t)=>new Ir().setFromEuler(new Kn(n*ds,e*ds,t*ds,"YXZ"));function Ed(n,e,t,i,r){let s=e.clone().sub(n),a=s.length()||.001,o=or(a,Math.abs(t-i)+.05,(t+i)*.998);s.divideScalar(a);let l=(t*t-i*i+o*o)/(2*o),c=Math.sqrt(Math.max(0,t*t-l*l)),h=r.clone().addScaledVector(s,-r.dot(s));return h.lengthSq()<1e-6&&h.set(0,0,1),h.normalize(),{mid:n.clone().addScaledVector(s,l).addScaledVector(h,c),end:n.clone().addScaledVector(s,o)}}function Wm(n,e,t){let i=new er(Array.from({length:9},(o,l)=>{let c=l/8;return new _t(0,Math.sin(c*t)*n/t,(1-Math.cos(c*t))*n/t)})),r=new br(i,16,1,12),s=r.attributes.position,a=new _t;for(let o=0;o<s.count;o++){let l=Math.floor(o/13)/16,c=i.getPointAt(l);a.fromBufferAttribute(s,o).sub(c).multiplyScalar(e*(1-l)**.8+.004).add(c),s.setXYZ(o,a.x,a.y,a.z)}return r.computeVertexNormals(),r}var sr;function fS(){if(sr)return sr;let n=256,e=new Uint8Array(n*n*4),t=5,i=()=>(t=t*16807%2147483647)/2147483647;for(let r=0;r<5200;r++){let s=i()*n|0,a=i()*n|0,o=80+i()*175;for(let[l,c,h]of[[0,0,1],[1,0,.75],[0,1,.75]]){let u=((a+c)%n*n+(s+l)%n)*4;e[u]=e[u+1]=e[u+2]=Math.max(e[u],o*h),e[u+3]=255}}return sr=new Ki(e,n,n),sr.wrapS=sr.wrapT=qr,sr.magFilter=Wt,sr.minFilter=Wt,sr.needsUpdate=!0,sr}var Id={careca:"Careca",raspado:"Raspado",short04:"Curto baixo",short02:"Curto",short01:"Arrepiado",afro01:"Crespo",short03:"Tigela",bob01:"Chanel repicado",bob02:"Chanel liso",ponytail01:"Rabo de cavalo",braid01:"Tran\xE7a",long01:"Longo"},_h=class{constructor(){this.root=new Dn,this.inner=new Dn,this.root.add(this.inner),this.bones=Tn.map(e=>{let t=new $r;return t.name=e.n,t}),Tn.forEach((e,t)=>{e.p>=0?this.bones[e.p].add(this.bones[t]):this.inner.add(this.bones[t])}),this.skeleton=new js(this.bones,this.bones.map(()=>new Ve)),this.meshes=[],this.expr=[0,0,0],this.Qw=this.bones.map(()=>new Ir),this.Pw=this.bones.map(()=>new _t),this.Sw=this.bones.map(()=>1),this.skinMat=Gm(),this.strike=new _t}clear(e){this.meshes=this.meshes.filter(t=>e&&t.userData.kind!==e?!0:(t.removeFromParent(),t.geometry.dispose(),t.material!==this.skinMat&&(t.material.normalMap&&t.material.normalMap.userData?.own&&t.material.normalMap.dispose(),t.material.dispose()),!1))}mesh(e,t,i,r={}){let s=new ro(e,t);return s.userData.kind=i,s.frustumCulled=!1,s.castShadow=r.shadow!==!1,s.receiveShadow=!0,s.bind(r.skeleton||this.skeleton,new Ve),this.inner.add(s),this.meshes.push(s),e.morphAttributes.position&&(s.morphTargetInfluences=[0,0,0],s.userData.morph=!0),r.order&&(s.renderOrder=r.order),s}shape(e){let t=Nn.slice(),i=e.sexo==="f"?"female":"male",r=e.musculo,s=e.gordura,a=p=>({min:Math.max(0,1-2*p),average:p>1?2-2*p:1-Math.abs(2*p-1),max:Math.max(0,2*p-1)}),o=a(r),l=a(s),c={average:1-o.max,max:o.max},h={average:1-l.max,max:l.max};cs(t,`${{europeu:"caucasian",africano:"african",asiatico:"asian"}[e.traco]}.${i}`,1);for(let p in o)for(let v in l)cs(t,`u.${i}.${p}.${v}`,o[p]*l[v]);for(let p in c)cs(t,`h.${i}.${p}.${e.altura<0?"min":"max"}`,c[p]*Math.abs(e.altura)*.45),cs(t,`prop.${i}.${p}`,c[p]*e.proporcao);if(i==="female")for(let p in c)for(let v in h)cs(t,`cup.${p}.${v}.${e.busto<0?"min":"max"}`,c[p]*h[v]*Math.abs(e.busto));for(let p in e.d)cs(t,p+(e.d[p]<0?"-":"+"),Math.abs(e.d[p]));if(e.escultura)for(let p in e.escultura){let v=+p,m=e.escultura[p];if(v<We&&!qo[v])for(let g=0;g<3;g++)t[v*3+g]+=m[g]/1e3}i==="female"&&(mh(t,tS,40),mh(t,nS,16)),mh(t,iS,14);let u=t.slice(0,We*3);mh(u,null,7),this.relevo=new Float32Array(We),this.N=ya(t,Ot,We);for(let p=0;p<We;p++){let v=p*3,m=mt.corpo[p]*(i==="female"?Km[p]:1)*(qo[p]?0:1),g=t[v]-u[v],M=t[v+1]-u[v+1],y=t[v+2]-u[v+2],x=g*this.N[v]+M*this.N[v+1]+y*this.N[v+2];this.relevo[p]=x*m;let w=or(x*e.definicao*1.5*m,-.09,.09);t[v]+=this.N[v]*w,t[v+1]+=this.N[v+1]*w,t[v+2]+=this.N[v+2]*w}this.P=t,this.N=ya(t,Ot,We),this.floor=1/0;for(let p=0;p<We;p++)this.floor=Math.min(this.floor,t[p*3+1]);let d=this.J=Ym(t);this.skeleton.boneInverses.forEach((p,v)=>p.makeTranslation(-d[v].x,-d[v].y,-d[v].z)),Tn.forEach((p,v)=>{this.bones[v].position.copy(d[v]),p.p>=0&&this.bones[v].position.sub(d[p.p])});let f=(p,v)=>d[_e[p]].distanceTo(d[_e[v]]);this.len={ua:f("upperarm_l","lowerarm_l"),fa:f("lowerarm_l","hand_l"),th:f("thigh_l","calf_l"),sh:f("calf_l","foot_l")},this.ankle=d[_e.foot_l].y-this.floor,this.zonas=eS(t,d,this.floor),this.height=d[_e.head].y+1.55-this.floor}build(e,t){this.def=e,(!t||t==="forma")&&(this.shape(e),t=null);let{P:i,N:r}=this;ti=this.zonas,Ma=ti.C,this.scaleBones(e);let s=this.dressing(e),a=new Uint8Array(We),o=x=>{qm(`p.${x}.d`)&&vn(`p.${x}.d`).forEach(w=>{a[w]=1})};s.forEach(x=>{Sa[x.tipo]&&o(x.tipo)});let l=s.find(x=>x.tipo==="luvas"),c=s.some(x=>x.tipo==="botas"),h=a.slice();if(l)for(let x=0;x<We;x++)mt.hand[x]>.62&&(h[x]=1);if(c)for(let x=0;x<We;x++)mt.foot[x]>.7&&(h[x]=1);this.clear(),this.rigid&&this.rigid.forEach(x=>{x.removeFromParent(),x.traverse(w=>{w.geometry?.dispose()})}),this.rigid=[],this.luvas={},this.extras=[],this.coberto=new Uint8Array(We),s.forEach((x,w)=>{if(x.tipo==="luvas")return this.boxingGloves(x);if(Sa[x.tipo])return this.readyPiece(x,w);let T=a.some(R=>R)?a:null,_=lS(this,x.tipo,x,x.base?0:.028*w,T),b=sS(x,w+1,x.semBarra?0:va[x.tipo].banda);b.normalMap.userData={own:!0};let P=this.mesh(_,b,"roupa");P.userData.peca=x.id});for(let x=0;x<We;x++)this.coberto[x]&&(h[x]=1);let u=[];for(let x=0;x<Ot.length;x+=3){let w=Ot[x],T=Ot[x+1],_=Ot[x+2];h[w]&&h[T]&&h[_]||u.push(ni[x],ni[x+1],ni[x+2])}let d=new Float32Array(We*3);for(let x=0;x<We;x++)d[x*3]=Cr.scalp[x],d[x*3+1]=Cr.beard[x],d[x*3+2]=this.relevo[x]*(.5+e.definicao);let f=Ad(i,r,u,{pelo:[d,3],rosto:[Nn,3]});f.morphTargetsRelative=!0,f.morphAttributes.position=t0.map(x=>new ut(ba(x,3),3));let p=this.skinMat,v=p.userData.u,m=Pr("pele."+e.pele);p.map!==m&&(p.map=m,p.bumpMap=null,p.needsUpdate=!0),p.normalMap=this.pores||(this.pores=(()=>{let x=lr.pores.clone();return x.repeat.set(26,26),x.needsUpdate=!0,x})());let g=fs.media[e.pele];v.uMedia.value.setRGB(g[0]/255,g[1]/255,g[2]/255,Qt);let M=e.tom;v.uTint.value.set(e.tinta).lerp(new Pe(1,1,1),1-e.tintaForca).multiplyScalar(M<0?1+M*.6:1+M*.7).multiply(new Pe(1,.945,.9)),v.uCabelo.value.set(e.cabelo.cor),v.uCareca.value=e.cabelo.tipo==="careca"||e.cabelo.tipo==="raspado"?1:0,v.uRaspa.value=e.cabelo.tipo==="careca"?0:e.cabelo.tipo==="raspado"?.75:.9,v.uBarba.value=e.barba.tipo==="nenhuma"?0:e.barba.tipo==="rala"?.5:.75,p.roughness=ot(.62,.34,e.suor),p.clearcoat=ot(.02,.5,e.suor),this.body=this.mesh(f,p,"pele");let y=x=>new gn(x);this.mesh(xa(i,"olhos"),y({map:Pr("o."+e.olhos),roughness:.08,clearcoat:1,clearcoatRoughness:.03,transparent:!1,alphaTest:.2}),"rosto",{shadow:!1}),this.mesh(xa(i,"dentes",{morph:!0}),y({map:Pr("dentes"),roughness:.35}),"rosto",{shadow:!1}),this.mesh(xa(i,"cilios",{morph:!0}),y({map:Pr("cilios"),color:789001,transparent:!0,opacity:e.sexo==="f"?.9:.5,depthWrite:!1,side:sn,roughness:1}),"rosto",{shadow:!1,order:3}),e.sobrancelha!=="nenhuma"&&this.mesh(xa(i,"s."+e.sobrancelha,{puff:.006,morph:!0}),y({map:Pr("s."+e.sobrancelha),color:new Pe(e.cabelo.cor).multiplyScalar(.6),transparent:!0,depthWrite:!1,roughness:.9,polygonOffset:!0,polygonOffsetFactor:-2}),"rosto",{shadow:!1,order:2}),this.hair(e),this.beard(e),this.garras(e),this.montaMembros(e),this.applyExpr()}dressing(e){let t=e.roupas.filter(o=>Bi[o.tipo]&&!o.oculta),i=[],r=o=>t.some(l=>Bi[l.tipo].area===o||Bi[l.tipo].area==="tudo"),s=(t.find(o=>o.tipo==="baixo"||o.tipo==="malha")||{}).cor||"#15171c",a=o=>({id:"_"+o,base:!0,tipo:o,cor:s,cor2:"#0c0d10",estampa:"liso",tecido:"lycra"});return r("baixo")||i.push(a("roupaBaixo")),e.sexo==="f"&&!t.some(o=>["camiseta","camisa","jaqueta","paleto"].includes(o.tipo))&&i.push(a("topBase")),i.concat(t)}readyPiece(e){let t=Sa[e.tipo],i=t.img||e.tipo,r=Pr("n."+i,!1),s=new gn({map:t.lisa?null:Pr("r."+i),normalMap:r,roughness:e.tipo.startsWith("sapato")?.35:.88,side:sn,sheen:.15,color:t.lisa||e.tingir?new Pe(e.cor):16777215});!t.lisa&&e.tingir&&s.color.multiplyScalar(1.5);let a=this.mesh(xa(this.P,e.tipo,{puff:.03+.12*(e.folga??0)}),s,"roupa");a.userData.peca=e.id}hair(e){let t=e.cabelo.tipo;if(t==="careca"||t==="raspado")return;let i=new gn({map:Pr("h."+t),color:new Pe(e.cabelo.cor).multiplyScalar(1.5),alphaTest:t==="afro01"?.12:.4,side:sn,roughness:.6,specularIntensity:.45,sheen:.15,sheenRoughness:.4,sheenColor:new Pe(e.cabelo.cor).lerp(new Pe(1,1,1),.12),alphaToCoverage:!0});this.mesh(xa(this.P,"h."+t,{puff:.02*(e.cabelo.volume??0)*6}),i,"cabelo")}beard(e){let t={curta:.09,media:.2,longa:.42}[e.barba.tipo];if(!t)return;let{P:i,N:r}=this,s=[],a=new Float32Array(We*3),o=12;for(let l=0;l<We;l++)a[l*3]=Cr.beard[l];for(let l=0;l<Ot.length;l+=3)Math.max(Cr.beard[Ot[l]],Cr.beard[Ot[l+1]],Cr.beard[Ot[l+2]])>0&&s.push(ni[l],ni[l+1],ni[l+2]);for(let l=1;l<=o;l++){let c=l/o,h=i.slice(0,We*3);for(let p=0;p<We;p++)if(Cr.beard[p]>-.3){let v=c*t*zt(0,.25,Cr.beard[p]),m=zt(6.6,6.2,Nn[p*3+1])*zt(.7,1.2,Nn[p*3+2]);h[p*3]+=r[p*3]*v*.8,h[p*3+1]+=r[p*3+1]*v*.6-v*c*(.5+m*1.4),h[p*3+2]+=r[p*3+2]*v+v*m*.2}let u=Ad(h,r,s,{corte:[a,3]}),d=new rn({color:new Pe(e.cabelo.cor).multiplyScalar(.7+.5*c),roughness:.85,side:sn}),f={uFio:{value:fS()},uH:{value:c}};d.customProgramCacheKey=()=>"barba",d.onBeforeCompile=p=>{Object.assign(p.uniforms,f),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 corte; varying float vK; varying vec2 vU;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vK = corte.x; vU = uv;`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uFio; uniform float uH; varying float vK; varying vec2 vU;`).replace("#include <map_fragment>","float fio = texture2D(uFio, vU * 21.0).r; if (vK < 0.015 || fio < .02 + uH * uH * .62) discard;")},this.mesh(u,d,"cabelo",{shadow:!1})}}attach(e,t){return this.bones[_e[t]].add(e),this.rigid.push(e),e.traverse(i=>{i.isMesh&&(i.castShadow=i.receiveShadow=!0,i.frustumCulled=!1)}),e}boxingGloves(e){let t=new gn({color:e.cor,roughness:.32,normalMap:lr.leather,clearcoat:.35,clearcoatRoughness:.35});t.normalScale.set(.35,.35);let i=new gn({color:e.cor2,roughness:.6,normalMap:lr.leather}),r=ot(.85,1.35,e.folga??.4)*(this.len.fa/2.26);["l","r"].forEach(s=>{let a=s[0],o=this.J[_e["hand_"+a]],l=this.J[_e["middle_01_"+a]],c=this.J[_e["lowerarm_"+a]],h=this.J[_e["index_01_"+a]],u=this.J[_e["pinky_01_"+a]],d=l.clone().sub(o).normalize(),f=h.clone().sub(u),p=o.clone().sub(c).normalize(),v=new Dn;v.quaternion.setFromRotationMatrix(Rd(new Ve,d,f)),v.scale.setScalar(r);let m=new ra(1,36,28),g=m.attributes.position,M=new _t,y=a==="l"?-1:1;for(let _=0;_<g.count;_++){M.fromBufferAttribute(g,_);let b=(F,B)=>Math.sign(F)*Math.abs(F)**B,P=b(M.x,.82)*.62,R=b(M.y,.8)*.72,D=b(M.z,.85)*.56;if(R<-.2){let F=zt(-.2,-.75,R);P*=1-.38*F,D*=1-.3*F}D+=-y*.1*zt(-.3,.6,R),D*y>0&&(D*=1-.18*zt(.6,0,Math.abs(R-.1))),g.setXYZ(_,P,R+.72,D)}m.computeVertexNormals(),v.add(new $e(m,t));let x=new $e(new ho(.21,.42,8,16),t);x.position.set(.52,.62,y*.22),x.rotation.set(y*.35,0,-.18),v.add(x);let w=new $e(new ji(.4,.46,.72,28,1),i);w.position.set(0,-.22,0),w.quaternion.setFromUnitVectors(Vm,p.clone().applyQuaternion(v.quaternion.clone().invert())),v.add(w);let T=new $e(new es(.42,.05,10,28),t);T.rotation.x=Math.PI/2,T.position.y=.36,w.add(T),v.userData.peca=e.id,this.attach(v,"hand_"+a),this.luvas[a]=v})}garras(e){let t=e.extras;if(!t.garras)return;let i=new gn({color:t.cor,roughness:.4,clearcoat:.3}),r=s=>this.J[_e[s]];for(let s of["l","r"])for(let a of["index","middle","ring","pinky"]){let o=r(`${a}_03_${s}`).clone().sub(r(`${a}_02_${s}`)).normalize(),l=new $e(Wm(.55*t.tamanho,.06,.7),i);l.quaternion.setFromUnitVectors(Vm,o),l.position.copy(o).multiplyScalar(.12),this.attach(l,`${a}_03_${s}`)}}montaMembros(e){let t=this.meshes.slice();(e.membros||[]).forEach(i=>{let r=new Dn;r.userData.membro=i.id,r.position.fromArray(i.pos),r.scale.setScalar(i.tam),r.quaternion.copy(bi(i.giro[0],i.giro[1],i.giro[2])),this.bones[_e[i.osso]].add(r),this.rigid.push(r);let s={m:i,G:r,golpe:0},a=i.lado==="d"?"r":"l",o={braco:["upperarm_"+a,"lowerarm_"+a,"hand_"+a,...ar("_"+a)],perna:["thigh_"+a,"calf_"+a,"foot_"+a,"ball_"+a],cabeca:["neck_01","head"]}[i.tipo];if(o){let l=new Set(o.map(d=>_e[d])),c=_e[o[0]],h={};o.forEach(d=>{h[_e[d]]=new $r}),o.forEach(d=>{let f=_e[d];if(f===c){r.add(h[f]);return}h[f].position.copy(this.J[f]).sub(this.J[Tn[f].p]),h[Tn[f].p].add(h[f])});let u=new js(Tn.map((d,f)=>h[f]||h[c]),this.skeleton.boneInverses.map((d,f)=>(h[f]?d:this.skeleton.boneInverses[c]).clone()));s.B=h,s.s=a,s.ponta=h[_e[{braco:"hand_"+a,perna:"foot_"+a,cabeca:"head"}[i.tipo]]],t.forEach(d=>{let f=d.geometry,p=f.attributes.skinIndex,v=f.attributes.skinWeight,m=new Float32Array(p.count),g=f.index.array,M=[];for(let _=0;_<p.count;_++)for(let b=0;b<4;b++)l.has(p.array[_*4+b])&&(m[_]+=v.array[_*4+b]/255);for(let _=0;_<g.length;_+=3)m[g[_]]+m[g[_+1]]+m[g[_+2]]>.9&&M.push(g[_],g[_+1],g[_+2]);if(!M.length)return;let y=new Lt;for(let _ in f.attributes)y.setAttribute(_,f.attributes[_]);let x=f.attributes.position.array.slice(),w=this.J[c];for(let _=0;_<m.length;_++)if(m[_]<.8){let b=zt(.8,.3,m[_]);x[_*3]=ot(x[_*3],w.x,b),x[_*3+1]=ot(x[_*3+1],w.y,b),x[_*3+2]=ot(x[_*3+2],w.z,b)}y.setAttribute("position",new ut(x,3)),y.setIndex(M),y.morphAttributes=f.morphAttributes,y.morphTargetsRelative=f.morphTargetsRelative;let T=this.mesh(y,d.material===this.skinMat&&i.pintar?this.peleCor(i.cor):d.material,"membro",{skeleton:u,shadow:d.castShadow,order:d.renderOrder});T.userData.membro=i.id}),i.tipo==="braco"&&this.luvas[a]&&h[_e["hand_"+a]].add(this.luvas[a].clone())}else this.pecaRigida(i,r,s);r.traverse(l=>{l.isMesh&&(l.userData.membro=i.id,l.frustumCulled=!1,l.castShadow=l.receiveShadow=!0)}),this.extras.push(s)})}peleCor(e){let t=Gm(),i=this.skinMat,r=t.userData.u,s=i.userData.u;t.map=i.map,t.normalMap=i.normalMap,t.roughness=i.roughness,t.clearcoat=i.clearcoat;for(let a in r)r[a].value=s[a].value?.clone?s[a].value.clone():s[a].value;return r.uTint.value.set(e).multiplyScalar(1.5),t}pecaRigida(e,t,i){let r=new gn({color:e.cor,roughness:.45,normalMap:lr.leather,clearcoat:.25,side:e.tipo==="asa"?sn:Di});r.normalScale.set(.4,.4);let s=e.lado==="d"?-1:1;if(e.tipo==="chifre"){let a=new $e(Wm(1.1*e.compr,.17,1.5),r);a.rotation.set(-.15,Math.PI,-s*.42),t.add(a)}else if(e.tipo==="bola"){let a=new $e(new ra(.3,28,20),new gn({color:e.cor,roughness:.35,clearcoat:.5}));a.scale.z=e.compr,t.add(a)}else if(e.tipo==="cauda"){let a=new ji(1,1,1,14,28,!1);i.cauda=new $e(a,r),i.rest=a.attributes.position.clone(),i.len=7*e.compr,t.add(i.cauda)}else if(e.tipo==="asa"){let a=new na;a.moveTo(0,0),a.quadraticCurveTo(.5,1.6,1.6,2.6),a.quadraticCurveTo(3.2,3.5,4.6,3.4),a.quadraticCurveTo(5.8,2.6,6.2,1.2),a.quadraticCurveTo(5.4,.2,5.6,-1.4),a.quadraticCurveTo(4.5,-.9,3.8,-2.2),a.quadraticCurveTo(2.8,-1,1.8,-1.7),a.quadraticCurveTo(1,-.6,0,-.9);let o=new Mo(a,14),l=o.attributes.position;for(let u=0;u<l.count;u++)l.setZ(u,-.025*(l.getX(u)-1)**2);o.computeVertexNormals();let c=new Dn,h=new Dn;h.add(new $e(o,r)),h.scale.set(s*.95*e.compr,.95,1),c.add(h),t.add(c),i.asa=c,i.sinal=s,[[0,0,1.6,2.6,.11],[1.6,2.6,4.6,3.4,.08],[1.6,2.6,6.2,1.2,.06],[1.6,2.6,5.6,-1.4,.06],[1.6,2.6,3.8,-2.2,.06],[1.6,2.6,1.8,-1.7,.05]].forEach(([u,d,f,p,v])=>{let m=g=>{let M=ot(u,f,g);return new _t(M,ot(d,p,g),-.025*(M-1)**2)};h.add(new $e(new br(new er([0,.33,.66,1].map(m)),10,v,7),r))})}}poseMembros(e,t,i){let r=this.J,s=this.len,a=s.ua+s.fa,o=s.th+s.sh,l=this.golpeAtual||{};this.extras.forEach((c,h)=>{let{m:u,B:d,s:f}=c,p=h*1.7,v=l.tipo===u.golpe?l.ext:0;c.ext=v;let m=this.Qw[_e[u.osso]].clone().multiply(c.G.quaternion).invert(),g=new _t(0,0,1).applyQuaternion(m),M=f==="r"?-1:1,y=Math.sin(t*2.2+p),x=(w,T,_,b,P,R,D,F)=>{let{mid:B,end:C}=Ed(new _t,b,R,D,P),H=r[_e[T]].clone().sub(r[_e[w]]),W=r[_e[_]].clone().sub(r[_e[T]]),V=C.clone().sub(B),ne=F||H.clone().cross(W),U=B.clone().cross(V);U.lengthSq()<.02&&(U=P.clone().cross(B).negate());let X=_a(H,ne,B,U),J=_a(W,ne,V,U);return d[_e[w]].quaternion.copy(X),d[_e[T]].quaternion.copy(X.clone().invert().multiply(J)),J};if(u.tipo==="braco"){let w=new _t(.2*M,.02+y*.03,.56+y*.03).multiplyScalar(a).lerp(g.clone().multiplyScalar(a*.99),v);x("upperarm_"+f,"lowerarm_"+f,"hand_"+f,w,new _t(.45*M,-1,-.2),s.ua,s.fa),this.fingers(f,u.aberta?.15:1,c.fing||=Object.assign([],d))}else if(u.tipo==="perna"){let w=new _t(.05*M,-.93,.1+Math.sin(t*2+p)*.05+or(i*.01,-.1,.1)).multiplyScalar(o).lerp(g.clone().multiplyScalar(o*.99),v),T=x("thigh_"+f,"calf_"+f,"foot_"+f,w,new _t(0,.2,1),s.th,s.sh,new _t(1,0,0));d[_e["foot_"+f]].quaternion.copy(T.invert()).slerp(new Ir,.4+.6*v)}else if(u.tipo==="cabeca")d[_e.neck_01].quaternion.copy(bi(y*4+38*v,Math.sin(t*.9+p)*14*(1-v),0)),d[_e.head].quaternion.copy(bi(-y*3-12*v,Math.sin(t*.7+p)*10*(1-v),0));else if(c.asa)c.asa.rotation.set(.1,c.sinal*(.55+Math.sin(t*3)*.16+(this.air?Math.sin(t*16)*.5:0)-v*.9),0);else if(c.cauda){let w=c.cauda.geometry,T=c.rest,_=w.attributes.position,b=[],P=c.len/28,R=0,D=0,F=0;for(let B=0;B<=28;B++){let C=B/28;b.push([R,D,F]);let H=ot(-.7,.75,C)+Math.sin(t*2.4-C*3+p)*.25+v*C*3.6,W=Math.sin(t*1.9-C*4+p)*.6*C*(1-v);R+=Math.sin(W)*P,D+=Math.sin(H)*P,F-=Math.cos(H)*Math.cos(W)*P}for(let B=0;B<_.count;B++){let C=or(.5-T.getY(B),0,1),H=Math.round(C*28),W=b[H],V=b[Math.min(28,H+1)],ne=b[Math.max(0,H-1)],U=V[1]-ne[1],X=V[2]-ne[2],J=Math.hypot(U,X)||1,le=ot(.42,.05,C**.8),Ce=T.getX(B)*le,Y=T.getZ(B)*le;_.setXYZ(B,W[0]+Ce,W[1]-X/J*Y,W[2]+U/J*Y)}_.needsUpdate=!0,w.computeVertexNormals(),c.fim=b[28]}})}pontas(){let e=[];this.root.updateMatrixWorld(!0);for(let t of this.extras)t.ext>.7&&e.push(t.ponta?t.ponta.getWorldPosition(new _t):t.fim?t.G.localToWorld(new _t(...t.fim)):t.G.localToWorld(new _t(0,.4,0)));return e}pickMembro(e){this.root.updateMatrixWorld(!0);let t=this.meshes.filter(s=>s.userData.membro);t.forEach(s=>{s.boundingSphere=s.boundingBox=null}),this.extras.forEach(s=>s.G.traverse(a=>{a.isMesh&&t.push(a)}));let i=e.intersectObjects(t,!1)[0];if(!i)return null;let r=this.pick(e);return r&&r.dist<i.distance-.3?null:i.object.userData.membro}scaleBones(e){let t=e.esc,i=e.falta,r=a=>this.bones[_e[a]],s=(a,o)=>r(a).scale.setScalar(o);for(let a of["l","r"]){let o=a==="l"?"E":"D";s("upperarm_"+a,i["braco"+o]>1?.001:t["braco"+o]),s("lowerarm_"+a,i["braco"+o]?.001:1),s("hand_"+a,t.maos),s("thigh_"+a,i["perna"+o]>1?.001:1),s("calf_"+a,i["perna"+o]?.001:1),s("foot_"+a,t.pes)}i.cabeca?r("head").scale.setScalar(.001):r("head").scale.set(t.cabeca,t.cabeca,t.cabeca*t.cabecaCompr)}sculpt(e,t,i,r,s,a,o){let l=e.escultura||={},c=this.P,h=this.N,u=[c[t*3],c[t*3+1],c[t*3+2]];for(let f of o&&Math.abs(u[0])>.03?[1,-1]:[1])for(let p=0;p<We;p++){if(qo[p])continue;let v=p*3,m=Math.hypot(c[v]-u[0]*f,c[v+1]-u[1],c[v+2]-u[2]);if(m>=i)continue;let g=(1-(m/i)**2)**2*r,M;if(s==="alisar"){let x=0,w=0,T=0,_=ii.start[p],b=ii.start[p+1];for(let D=_;D<b;D++){let F=ii.list[D]*3;x+=c[F],w+=c[F+1],T+=c[F+2]}let P=b-_,R=Math.min(.9,g*6);M=[(x/P-c[v])*R,(w/P-c[v+1])*R,(T/P-c[v+2])*R]}else if(s==="mover")M=[a.x*f*g,a.y*g,a.z*g];else{let x=(s==="afundar"?-1:1)*g;M=[h[v]*x,h[v+1]*x,h[v+2]*x]}let y=l[p]||[0,0,0];l[p]=y.map((x,w)=>{let T=or(x+M[w]*1e3,-1e6,1e6);return c[v+w]+=(T-x)/1e3,Math.round(T)})}this.N=ya(c,Ot,We);let d=this.body.geometry;d.attributes.position.array.set(ba(c,3)),d.attributes.normal.array.set(ba(this.N,3)),d.attributes.position.needsUpdate=d.attributes.normal.needsUpdate=!0}pick(e){this.root.updateMatrixWorld(!0);let t=this.meshes.filter(r=>r.geometry.attributes.position.count===Ea&&r.skeleton===this.skeleton);t.forEach(r=>{r.boundingSphere=null,r.boundingBox=null});let i=e.intersectObjects(t,!1)[0];return i?{v:ri[i.face.a],ponto:i.point,dist:i.distance,osso:Tn[vh[ri[i.face.a]*4]].n}:null}applyExpr(){this.meshes.forEach(e=>{(e.userData.morph||e===this.body)&&(e.morphTargetInfluences=this.expr)})}pose(e,t,i,r=0){let{J:s,Qw:a,Pw:o,len:l,def:c}=this,h=t?-1:1,u=c.esc,d=l.th+l.sh,f=l.ua+l.fa,p=(U,X,J)=>new _t(J*h,X,U),v=(U,X)=>{let J=_e[U];a[J].copy(X)},m=U=>{let X=_e[U],J=Tn[X].p;o[X].copy(s[X]).sub(s[J]).multiplyScalar(this.Sw[J]).applyQuaternion(a[J]).add(o[J])};this.bones.forEach((U,X)=>{let J=Tn[X].p;this.Sw[X]=(J>=0?this.Sw[J]:1)*U.scale.x});let g=bi(e.tomba,e.giro*h,0),M=g.clone().multiply(bi(e.lean*.35,e.hipYaw*h,e.hipRoll*h)),y=this.floor,x=p(e.hipF*d,0,e.hipL*d);x.y=y+this.ankle+e.hipH*d+(s[_e.pelvis].y-s[_e.thigh_l].y);let w=new _t(0,y,0);x.sub(w).applyQuaternion(g).add(w),x.y+=e.sobe*d,v("Root",new Ir),o[0].copy(s[0]),v("pelvis",M),o[_e.pelvis].copy(x);let T=(U,X)=>{m(U),v(U,g.clone().multiply(bi(e.lean*ot(.35,1,X),(e.hipYaw+(e.chestYaw-e.hipYaw)*X)*h,(e.hipRoll+(e.chestRoll-e.hipRoll)*X)*h)))};T("spine_01",.25),T("spine_02",.6),T("spine_03",1),m("neck_01"),m("head");let _=g.clone().multiply(bi(e.headP,e.headY*h,e.headR*h));v("neck_01",a[_e.spine_03].clone().slerp(_,.5)),m("neck_01"),m("head"),v("head",_);let b=a[_e.spine_03],P=g,R=(U,X,J,le,Ce,Y,ae)=>{let ve="clavicle_"+U,Te="upperarm_"+U,re="lowerarm_"+U,Ue="hand_"+U,K=U==="l"?1:-1;m(ve),ae&&o[_e[ve]].add(new _t(0,-ae,0).applyQuaternion(b));let te=or(X.u,-.4,1)*16,De=or(X.f-.4,-.3,.7)*22,Ae=b.clone().multiply(bi(0,-K*De,K*te));v(ve,Ae),m(Te);let Ee=this.Sw[_e[Te]],Ze=o[_e[Te]].clone(),Je=p(X.f,X.u,X.l).multiplyScalar(f*Ee).applyQuaternion(P).add(Ze),{mid:ct,end:Mt}=Ed(Ze,Je,l.ua*Ee,l.fa*Ee,J.clone().applyQuaternion(P)),Mn=s[_e[re]].clone().sub(s[_e[Te]]),Ut=s[_e[Ue]].clone().sub(s[_e[re]]),Sn=Mn.clone().cross(Ut),cn=ct.clone().sub(Ze),bn=Mt.clone().sub(ct),O=cn.clone().cross(bn);O.lengthSq()<1e-4&&O.copy(J).applyQuaternion(P).cross(cn).negate(),v(Te,_a(Mn,Sn,cn,O)),v(re,_a(Ut,Sn,bn,O)),o[_e[re]].copy(ct),o[_e[Ue]].copy(Mt);let In=s[_e["middle_01_"+U]].clone().sub(s[_e[Ue]]),Et=new Ir().setFromUnitVectors(In.clone().normalize(),Ut.clone().normalize());v(Ue,a[_e[re]].clone().multiply(new Ir().slerp(Et,.75))),this.fingers(U,le,Y);let wt=_e["middle_01_"+U];m("middle_01_"+U),Ce&&Ce.copy(o[wt]),Y&&this.commit([ve,Te,re,Ue],Y)},D=U=>({f:e[U+"F"],u:e[U+"U"],l:e[U+"L"]}),F=U=>t?U==="hE"?"r":"l":U==="hE"?"l":"r",B=p(-.25,-1,.35),C=p(-.25,-1,-.35),H={l:new _t,r:new _t};R(F("hE"),D("hE"),B,e.mao,H[F("hE")]),R(F("hD"),D("hD"),C,e.mao,H[F("hD")]);let W={l:new _t,r:new _t},V=(U,X)=>{let J="thigh_"+X,le="calf_"+X,Ce="foot_"+X,Y="ball_"+X;m(J);let ae=o[_e[J]].clone(),ve=p(e[U+"F"]*d,0,e[U+"L"]*d);ve.y=y+this.ankle*u.pes+e[U+"H"]*d+Math.sin(Math.max(0,e[U+"P"])*ds)*1.1,ve.sub(w).applyQuaternion(g).add(w),ve.y+=e.sobe*d;let Te=e[U+"Y"],re=p(1,.05,Math.tan(or(Te,-60,60)*ds)*.8).applyQuaternion(g),{mid:Ue,end:K}=Ed(ae,ve,l.th,l.sh,re),te=s[_e[le]].clone().sub(s[_e[J]]),De=s[_e[Ce]].clone().sub(s[_e[le]]),Ae=new _t(1,0,0),Ee=Ue.clone().sub(ae),Ze=K.clone().sub(Ue),Je=Ee.clone().cross(Ze);Je.lengthSq()<.15&&(Je=re.clone().cross(Ee).negate()),v(J,_a(te,Ae,Ee,Je)),v(le,_a(De,Ae,Ze,Je)),o[_e[le]].copy(Ue),o[_e[Ce]].copy(K);let ct=g.clone().multiply(bi(e[U+"P"],Te*h,0));v(Ce,e[U+"T"]?ct.slerp(a[_e[le]].clone().multiply(bi(e[U+"P"],0,0)),e[U+"T"]):ct),v(Y,a[_e[Ce]].clone().multiply(bi(-Math.max(0,e[U+"P"])*.75*(1-e[U+"T"]),0,0))),W[X].copy(K)},ne=U=>t?U==="pE"?"r":"l":U==="pE"?"l":"r";V("pE",ne("pE")),V("pD",ne("pD")),this.commit(Tn.map(U=>U.n).filter(U=>!/^(index|middle|ring|pinky|thumb)/.test(U)),this.bones),this.bones[_e.pelvis].position.copy(o[_e.pelvis]).sub(s[0]),this.points={hE:H[F("hE")],hD:H[F("hD")],pE:W[ne("pE")],pD:W[ne("pD")],cabeca:o[_e.head].clone().add(new _t(0,.6,1.2).applyQuaternion(_))},this.expr[0]=e.pisca,this.expr[1]=e.raiva,this.expr[2]=e.boca,this.poseMembros(e,i,r)}commit(e,t){let i=new Ir;e.forEach(r=>{let s=_e[r],a=Tn[s].p;a<0||t[s].quaternion.copy(i.copy(this.Qw[a]).invert().multiply(this.Qw[s]))})}fingers(e,t,i=this.bones){let r=this.J,s=r[_e["index_01_"+e]],a=r[_e["pinky_01_"+e]],o=r[_e["hand_"+e]],l=s.clone().sub(a).normalize(),c=r[_e["middle_01_"+e]].clone().sub(o),h=l.clone().cross(c).normalize(),u=h.y<0?1:-1;["index","middle","ring","pinky"].forEach((m,g)=>[78,95,62].forEach((M,y)=>i[_e[`${m}_0${y+1}_${e}`]].quaternion.setFromAxisAngle(l,u*M*ds*(.12+.88*t)*(1-.03*g))));let d=r[_e["thumb_01_"+e]],f=r[_e["thumb_03_"+e]],p=f.clone().sub(d).normalize(),v=p.clone().cross(h.clone().multiplyScalar(u).add(l.clone().multiplyScalar(-.9))).normalize();[18,38,55].forEach((m,g)=>i[_e[`thumb_0${g+1}_${e}`]].quaternion.setFromAxisAngle(v,m*ds*t))}};var yh=class extends Yr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Qn;e.deleteAttribute("uv");let t=new rn({side:Xt}),i=new rn,r=new Ro(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new $e(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new Kr(e,i,6),o=new Dt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new $e(e,wa(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new $e(e,wa(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new $e(e,wa(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new $e(e,wa(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new $e(e,wa(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new $e(e,wa(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function wa(n){return new So({color:0,emissive:16777215,emissiveIntensity:n})}var Rt=(()=>{let n=99;return()=>(n=n*16807%2147483647)/2147483647})(),Zo=(n,e,t)=>{let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let r=new oo(i);return r.colorSpace=Qt,r.anisotropy=8,r};function n0(n){let e=matchMedia("(pointer: coarse)").matches,t=new dh({canvas:n,antialias:!e,powerPreference:"high-performance"});t.toneMapping=Io,t.toneMappingExposure=.95,t.shadowMap.enabled=!0,t.shadowMap.type=ns;let i=new Yr;i.background=new Pe(329483),i.fog=new eo(329483,140,330);let r=new pa(t);i.environment=r.fromScene(new yh,.04).texture,i.environmentIntensity=.24;let s=new Ao(16772310,3500,160,.62,.6,1.75);s.position.set(16,56,42),s.castShadow=!0,s.shadow.mapSize.set(e?1024:2048,e?1024:2048),s.shadow.bias=-6e-4,s.shadow.normalBias=.05,s.shadow.camera.near=20,s.shadow.camera.far=130,s.shadow.radius=3;let a=new oa(8366335,1.7);a.position.set(-40,34,-46);let o=new oa(16757370,1.1);o.position.set(46,26,-40),i.add(s,s.target,a,o,new wo(9413572,2760985,.35));let l=Zo(1024,1024,(K,te,De)=>{K.fillStyle="#66707e",K.fillRect(0,0,te,De);for(let Ae=0;Ae<5200;Ae++){K.fillStyle=`rgba(${Rt()>.5?"20,24,32":"235,238,245"},${Rt()*.05})`;let Ee=Rt()*60+4;K.fillRect(Rt()*te,Rt()*De,Ee,Rt()*3+1)}for(let Ae=0;Ae<26;Ae++){let Ee=Rt()*te,Ze=Rt()*De,Je=20+Rt()*90,ct=K.createRadialGradient(Ee,Ze,0,Ee,Ze,Je);ct.addColorStop(0,`rgba(40,34,34,${.05+Rt()*.1})`),ct.addColorStop(1,"rgba(40,34,34,0)"),K.fillStyle=ct,K.fillRect(Ee-Je,Ze-Je,Je*2,Je*2)}K.strokeStyle="rgba(20,40,90,.55)",K.lineWidth=16,K.beginPath(),K.arc(te/2,De/2,210,0,7),K.stroke(),K.lineWidth=5,K.beginPath(),K.arc(te/2,De/2,180,0,7),K.stroke()}),c=92,h=40,u=new $e(new Qn(c*2,1.2,h*2),[0,1,2,3,4,5].map(K=>K===2?new rn({map:l,roughness:.93}):new rn({color:924211,roughness:.85})));u.position.y=-.6,u.receiveShadow=!0,i.add(u);let d=new $e(new Qn(c*2-1,9,h*2-1),new rn({color:725800,roughness:.95}));d.position.y=-5.7,i.add(d);let f=new $e(new Sr(900,500),new rn({color:724242,roughness:.6}));f.rotation.x=-Math.PI/2,f.position.y=-10.2,i.add(f);let p=new rn({color:10134706,metalness:.9,roughness:.35}),v=[11540504,1916830];[[-1,-1],[1,-1]].forEach(([K,te],De)=>{let Ae=K*(c-5),Ee=te*(h-5),Ze=new $e(new ji(.7,.7,16,20),p);Ze.position.set(Ae,8,Ee),i.add(Ze);let Je=new $e(new Qn(2.6,11.5,2.6),new gn({color:v[De],roughness:.45,clearcoat:.3}));Je.position.set(Ae-K*1.4,7.4,Ee+1.4),Je.castShadow=!0,i.add(Je)});let m=(K,te,De,Ae)=>{let Ee=K.clone().lerp(te,.5);Ee.y-=.35;let Ze=new $e(new br(new er([K,Ee,te]),30,.24,10),new rn({color:Ae,roughness:.55}));Ze.castShadow=!0,i.add(Ze)};[[4.4,11540504],[7.4,15263978],[10.4,15263978],[13.2,1916830]].forEach(([K,te])=>{let De=new L(-c+5,K,-h+5),Ae=new L(c-5,K,-h+5);m(De,Ae,K,te),m(De,new L(-c+5,K,h),K,te),m(Ae,new L(c-5,K,h),K,te)});let g=Zo(2048,512,(K,te,De)=>{let Ae=K.createLinearGradient(0,0,0,De);Ae.addColorStop(0,"#05070b"),Ae.addColorStop(.55,"#0c1322"),Ae.addColorStop(1,"#0a0d14"),K.fillStyle=Ae,K.fillRect(0,0,te,De),K.filter="blur(5px)";for(let Ee=0;Ee<9;Ee++)for(let Ze=-20;Ze<te+20;Ze+=25+Rt()*13){let Je=150+Ee*42+Rt()*10,ct=8+Ee*1.6,Mt=.16+Ee*.03+Rt()*.12,Mn=[215,20,0,250,35][Rt()*5|0];K.fillStyle=`hsl(${Mn} 28% ${Mt*60}%)`,K.beginPath(),K.ellipse(Ze,Je+ct*2.7,ct*1.55,ct*2,0,0,7),K.fill(),K.fillStyle=`hsl(${18+Rt()*12} 38% ${(.2+Rt()*.35)*(45+Ee*4)}%)`,K.beginPath(),K.ellipse(Ze,Je,ct*.72,ct,0,0,7),K.fill()}K.filter="blur(2px)";for(let Ee=0;Ee<60;Ee++)K.fillStyle=`rgba(255,255,255,${.2+Rt()*.6})`,K.beginPath(),K.arc(Rt()*te,170+Rt()*330,1+Rt()*2.4,0,7),K.fill()}),M=new $e(new ji(190,175,110,48,1,!0,Math.PI*.62,Math.PI*.76),new yr({map:g,side:Xt,fog:!1,color:10134192}));M.position.set(0,34,40),i.add(M);let y=Zo(128,128,K=>{let te=K.createRadialGradient(64,64,0,64,64,64);te.addColorStop(0,"rgba(255,255,255,1)"),te.addColorStop(.12,"rgba(220,235,255,.75)"),te.addColorStop(.4,"rgba(140,175,255,.16)"),te.addColorStop(1,"rgba(90,130,255,0)"),K.fillStyle=te,K.fillRect(0,0,128,128)});for(let K=-4;K<=4;K++){let te=new Qs(new Zr({map:y,blending:rs,depthWrite:!1,fog:!1,opacity:.75}));te.position.set(K*27,62-Math.abs(K)*1.5,-95),te.scale.setScalar(26),i.add(te)}let x=260,w=new Float32Array(x*3).fill(-999),T=new Float32Array(x*3),_=new Float32Array(x),b=new Lt;b.setAttribute("position",new ut(w,3));let P=new ea(b,new Qr({map:y,size:.62,transparent:!0,depthWrite:!1,blending:rs,color:14674687,opacity:.85}));P.frustumCulled=!1,i.add(P);let R=0,D=220,F=new Float32Array(D*3).fill(-999),B=new Float32Array(D*3),C=new Float32Array(D),H=new Lt;H.setAttribute("position",new ut(F,3));let W=Zo(64,64,K=>{K.fillStyle="#fff",K.beginPath(),K.arc(32,32,22,0,7),K.fill()}),V=new ea(H,new Qr({map:W,color:7996680,size:.34,transparent:!0,alphaTest:.3}));V.frustumCulled=!1,i.add(V);let ne=0,U=Zo(128,128,K=>{K.fillStyle="#fff",K.beginPath(),K.arc(64,64,26,0,7),K.fill();for(let te=0;te<16;te++){let De=Rt()*6.28,Ae=26+Rt()*30;K.beginPath(),K.ellipse(64+Math.cos(De)*Ae,64+Math.sin(De)*Ae,2+Rt()*6,2+Rt()*4,De,0,7),K.fill()}}),X=140,J=new Sr(1,1).rotateX(-Math.PI/2),le=new Kr(J,new rn({map:U,color:6030856,transparent:!0,depthWrite:!1,roughness:.35,polygonOffset:!0,polygonOffsetFactor:-4}),X);le.count=0,le.frustumCulled=!1,le.receiveShadow=!0,i.add(le);let Ce=0,Y=new Ve,ae=new pn,ve=new L(0,1,0),Te=(K,te)=>{let De=.35+Math.random()*.75,Ae=Ce++%X;le.setMatrixAt(Ae,Y.compose(new L(K,.02+Ae*2e-4,te),ae.setFromAxisAngle(ve,Math.random()*6.28),new L(De,1,De))),le.count=Math.min(X,Ce),le.instanceMatrix.needsUpdate=!0},re=new Qs(new Zr({map:y,blending:rs,depthWrite:!1,depthTest:!1,opacity:0}));i.add(re);let Ue=new nn(26,16/9,1,700);return{r:t,s:i,cam:Ue,key:s,impacto(K,te,De){for(let Ae=0;Ae<10+De*6;Ae++){let Ee=R++%x,Ze=Math.random()*6.28,Je=.12+Math.random()*.42;w.set([K.x,K.y,K.z],Ee*3),T.set([te*(.1+Math.random()*.45)+Math.cos(Ze)*Je*.5,.1+Math.random()*.4,Math.sin(Ze)*Je],Ee*3),_[Ee]=22+Math.random()*24}re.position.copy(K),re.material.opacity=.9,re.scale.setScalar(3+De)},sangra(K,te,De){for(let Ae=0;Ae<De;Ae++){let Ee=ne++%D;F.set([K.x,K.y,K.z],Ee*3),B.set([te*(.08+Math.random()*.5),.02+Math.random()*.3,(Math.random()-.4)*.35],Ee*3),C[Ee]=1}},limpa(){le.count=Ce=0,C.fill(0),F.fill(-999),H.attributes.position.needsUpdate=!0},passo(){for(let K=0;K<D;K++){if(!C[K])continue;let te=K*3;B[te+1]-=.022,F[te]+=B[te],F[te+1]+=B[te+1],F[te+2]+=B[te+2],F[te+1]<.05&&(K%2===0&&Te(F[te],F[te+2]),C[K]=0,F[te+1]=-999)}H.attributes.position.needsUpdate=!0;for(let K=0;K<x;K++){if(_[K]<=0)continue;let te=K*3;if(--_[K]<=0){w[te+1]=-999;continue}T[te+1]-=.022,w[te]+=T[te],w[te+1]=Math.max(.05,w[te+1]+T[te+1]),w[te+2]+=T[te+2]}b.attributes.position.needsUpdate=!0,re.material.opacity*=.72}}}var Mh={corpo:[["Ombros e bra\xE7os",[["ombroLargura","Largura dos ombros"],["ombroMusculo","M\xFAsculo dos ombros"],["bracoMusculo","B\xEDceps e tr\xEDceps"],["bracoGrossura","Grossura do bra\xE7o"],["antebraco","Antebra\xE7o"],["bracoCompr","Comprimento do bra\xE7o"],["antebracoCompr","Comprimento do antebra\xE7o"],["mao","Tamanho das m\xE3os"]]],["Tronco",[["peitoral","Peitoral"],["costas","Costas (dorsal)"],["troncoV","Tronco em V"],["troncoFundo","Profundidade do tronco"],["troncoAltura","Altura do tronco"],["cintura","Cintura"],["abdomen","Abd\xF4men"],["barriga","Barriga"],["pescocoGrossura","Grossura do pesco\xE7o"],["pescocoAltura","Altura do pesco\xE7o"]]],["Quadril e pernas",[["quadril","Quadril"],["gluteo","Gl\xFAteos"],["coxaMusculo","M\xFAsculo da coxa"],["coxaGrossura","Grossura da coxa"],["panturrilha","Panturrilha"],["coxaCompr","Comprimento da coxa"],["canelaCompr","Comprimento da canela"],["pe","Tamanho dos p\xE9s"]]]],rosto:[["Formato",[["rostoIdade","Idade"],["rostoLargura","Largura"],["rostoAltura","Altura"],["rostoQuadrado","Oval / quadrado"],["rostoGordura","Rosto cheio"],["testa","Testa"],["macas","Ma\xE7\xE3s do rosto"],["bochecha","Bochechas"]]],["Queixo",[["mandibula","Mand\xEDbula"],["queixoLargura","Largura do queixo"],["queixoAltura","Altura do queixo"],["queixoFrente","Queixo para a frente"]]],["Nariz e boca",[["narizLargura","Largura do nariz"],["narizCompr","Comprimento do nariz"],["narizFrente","Nariz para a frente"],["narizOsso","Osso do nariz"],["narizPonta","Ponta do nariz"],["bocaLargura","Largura da boca"],["labioCima","L\xE1bio de cima"],["labioBaixo","L\xE1bio de baixo"]]],["Olhos e orelhas",[["olhoTamanho","Tamanho dos olhos"],["olhoAbertura","Abertura dos olhos"],["olhoDistancia","Dist\xE2ncia dos olhos"],["olhoCanto","Canto dos olhos"],["sobrancelhaAltura","Altura da sobrancelha"],["sobrancelhaAngulo","\xC2ngulo da sobrancelha"],["orelhaTamanho","Tamanho das orelhas"],["orelhaAbano","Orelhas de abano"],["orelhaPonta","Orelha pontuda"]]]]},Dd=Object.values(Mh).flat().flatMap(n=>n[1].map(e=>e[0])),pS=0,Wn=n=>n+Date.now().toString(36)+(pS++).toString(36)+Math.random().toString(36).slice(2,5),Jo={cor:"#1f2937",cor2:"#e5e7eb",estampa:"liso",tecido:"algodao",manga:.2,comprimento:.5,gola:.2,folga:.2,cintura:.35,tingir:!1,semBarra:!1,oculta:!1},mS=(n,e={})=>({...Jo,id:Wn("r"),tipo:n,...e}),Ld=[["Partes de cima",[["Regata","malha",{manga:.055,comprimento:.9,gola:.5,folga:.15}],["Camisa justa","malha",{manga:.4,comprimento:.95,gola:.15,folga:.05,tecido:"lycra"}],["Manga longa","malha",{manga:1,comprimento:.95,gola:.1,folga:.05,tecido:"lycra"}],["Top esportivo","malha",{manga:.035,comprimento:.3,gola:.42,folga:0,tecido:"lycra"}],["Camiseta larga","camiseta",{cor:"#d1d5db"}],["Camisa listrada","camisa",{}],["Jaqueta","jaqueta",{}],["Palet\xF3 e gravata","paleto",{}],["Macac\xE3o","macacao",{}]]],["Partes de baixo",[["Short de luta","baixo",{comprimento:.24,cintura:.4,folga:.55,tecido:"cetim",estampa:"listraLado"}],["Short curto","baixo",{comprimento:.13,cintura:.35,folga:0,tecido:"lycra"}],["Bermuda","baixo",{comprimento:.47,cintura:.35,folga:.6}],["Legging","baixo",{comprimento:.97,cintura:.5,folga:0,tecido:"lycra"}],["Cal\xE7a","baixo",{comprimento:1,cintura:.4,folga:.35}],["Cal\xE7a jeans","jeans",{}],["Short jeans","shortJeans",{}],["Saia","saia",{}],["Cal\xE7a social","calcaSocial",{}]]],["M\xE3os e bra\xE7os",[["Luvas de boxe","luvas",{cor:"#b91c1c",folga:.4}],["Luvas de MMA","luvaMMA",{cor:"#111318",cor2:"#b91c1c",tecido:"couro"}],["Faixas nas m\xE3os","faixas",{cor:"#e7e2d6",cor2:"#cfc8b6",comprimento:.5}],["Munhequeiras","munhequeira",{cor:"#111318"}],["Cotoveleiras","cotoveleira",{cor:"#111318"}]]],["Pernas e p\xE9s",[["Botas de luta","botas",{cor:"#111318",comprimento:.45,tecido:"couro"}],["Caneleiras","caneleira",{cor:"#111318",tecido:"couro"}],["Joelheiras","joelheira",{cor:"#111318"}],["Meias","meias",{cor:"#f3f4f6",cor2:"#1f2937",comprimento:.4}],["Sapato","sapato",{}],["Sapato social","sapatoSocial",{}]]],["Acess\xF3rios",[["Cintur\xE3o","cinturao",{cor:"#111318",cor2:"#d4a017",tecido:"couro"}],["Faixa na cabe\xE7a","faixaCabeca",{cor:"#b91c1c"}],["Chap\xE9u","chapeu",{}]]]],et=(n,e)=>{for(let[,t]of Ld)for(let[i,r,s]of t)if(i===n)return mS(r,{...s,...e})},Ta={versao:3,nome:"Novo lutador",speed:4.8,jumpForce:14,maxHp:100,sexo:"m",traco:"europeu",musculo:.7,definicao:.5,gordura:.45,altura:.1,proporcao:.6,busto:0,pele:"m1",tom:0,tinta:"#ffffff",tintaForca:0,suor:.35,olhos:"brown",sobrancelha:"006",cabelo:{tipo:"short02",cor:"#2a1a12",volume:0},barba:{tipo:"nenhuma"},esc:{cabeca:1,cabecaCompr:1,bracoE:1,bracoD:1,maos:1,pes:1},falta:{bracoE:0,bracoD:0,pernaE:0,pernaD:0,cabeca:0},extras:{garras:!1,cor:"#3b2a24",tamanho:1}},Aa={braco:["Bra\xE7o","spine_03",[1.3,1,.25],[0,0,0]],perna:["Perna","pelvis",[.75,-.3,-.45],[0,0,0]],cabeca:["Cabe\xE7a","spine_03",[1.15,2.6,0],[0,0,-16]],cauda:["Cauda","pelvis",[0,.35,-.75],[0,0,0]],asa:["Asa","spine_03",[.45,1.1,-.75],[0,0,0]],chifre:["Chifre","head",[.45,1.12,.62],[0,0,0]],bola:["Bola (nariz de palha\xE7o)","head",[0,0,1.62],[0,0,0]]},cr=(n,e="e",t={})=>{let[,i,r,s]=Aa[n],a=e==="d"?-1:1;return{id:Wn("m"),tipo:n,lado:e,osso:i,pos:[r[0]*a,r[1],r[2]],giro:[s[0],s[1]*a,s[2]*a],tam:1,compr:1,golpe:{braco:"punch",perna:"extra",cabeca:"none",cauda:"extra"}[n]||"none",cor:{bola:"#d01818",braco:"#c99472",perna:"#c99472",cabeca:"#c99472"}[n]||"#3b2a24",pintar:!1,aberta:!1,...t}},Nd=(n={})=>{let e=n.cor?{cor:n.cor}:{},t={tam:n.tamanho||1,...e},i=[];if(n.bracos)for(let r of["e","d"])i.push(cr("braco",r,{pos:[r==="e"?1.3:-1.3,.75,.25],golpe:r==="e"?"special":"punch"}));return n.cauda&&i.push(cr("cauda","e",t)),n.asas&&i.push(cr("asa","e",t),cr("asa","d",t)),n.chifres&&i.push(cr("chifre","e",t),cr("chifre","d",t)),i},si=(n={})=>{let e=structuredClone(Ta);for(let t in n)e[t]=n[t]&&typeof n[t]=="object"&&!Array.isArray(n[t])&&e[t]?{...e[t],...n[t]}:n[t];return e.membros=n.membros||Nd(n.extras),e.id=n.id||Wn("c"),e.d=n.d||{},e.roupas=n.roupas||[],e},i0=()=>[si({id:"p_bruno",nome:"Bruno Touro",definicao:.9,musculo:1,gordura:.42,altura:.25,proporcao:.9,speed:4.6,jumpForce:13.5,maxHp:110,d:{peitoral:.5,ombroMusculo:.5,bracoMusculo:.5,costas:.4,troncoV:.5,abdomen:.5,mandibula:.4,antebraco:.4},cabelo:{tipo:"short02",cor:"#2a1a12"},barba:{tipo:"curta"},pele:"m1",tom:-.12,roupas:[et("Short de luta",{cor:"#14161b",cor2:"#c81e1e"}),et("Luvas de boxe",{cor:"#b01818",cor2:"#14161b"}),et("Botas de luta",{cor:"#14161b",cor2:"#c81e1e"})]}),si({id:"p_dandara",nome:"Dandara F\xFAria",sexo:"f",traco:"africano",pele:"f4",musculo:.72,gordura:.6,altura:.2,proporcao:.8,busto:.35,speed:5,jumpForce:14.5,d:{quadril:.45,gluteo:.4,coxaMusculo:.4,cintura:-.3,abdomen:.4,ombroMusculo:.3},cabelo:{tipo:"afro01",cor:"#17100d",volume:.6},sobrancelha:"001",suor:.45,roupas:[et("Legging",{cor:"#4c1d95",cor2:"#eab308"}),et("Top esportivo",{cor:"#d98a06",cor2:"#15803d"}),et("Faixas nas m\xE3os")]}),si({id:"p_ravi",nome:"Ravi A\xE7o",definicao:1,traco:"africano",pele:"m4",musculo:.92,gordura:.38,altura:.45,proporcao:.9,maxHp:105,d:{troncoV:.5,abdomen:.6,peitoral:.3},cabelo:{tipo:"raspado",cor:"#0e0b0a"},barba:{tipo:"rala"},roupas:[et("Regata",{cor:"#d8dade",cor2:"#9ca3af"}),et("Bermuda",{cor:"#1c3b2a",cor2:"#0f1f17",estampa:"camuflado"}),et("Luvas de MMA",{cor2:"#eab308"}),et("Caneleiras")]}),si({id:"p_marina",nome:"Marina Trov\xE3o",sexo:"f",pele:"f1",musculo:.75,gordura:.52,altura:.1,proporcao:.8,busto:.25,speed:5.2,jumpForce:14.5,maxHp:95,olhos:"green",d:{quadril:.35,gluteo:.4,coxaMusculo:.5,cintura:-.3,abdomen:.4},cabelo:{tipo:"ponytail01",cor:"#6d2f16"},sobrancelha:"001",roupas:[et("Short de luta",{cor:"#14161b",cor2:"#0e9fb5",folga:.35,comprimento:.19}),et("Top esportivo",{cor:"#0e9fb5",cor2:"#14161b"}),et("Luvas de MMA",{cor2:"#0e9fb5"}),et("Joelheiras")]}),si({id:"p_cabeca",nome:"Cabe\xE7a Comprida",pele:"m2",musculo:.8,gordura:.4,altura:-.1,esc:{cabeca:1.12,cabecaCompr:1.55},cabelo:{tipo:"short04",cor:"#7f1d1d"},d:{queixoAltura:.5,narizFrente:.4},roupas:[et("Regata",{cor:"#1d4ed8"}),et("Short de luta",{cor:"#1f2937",cor2:"#ef4444"}),et("Faixas nas m\xE3os")]}),si({id:"p_4bracos",nome:"4 Bra\xE7os + 1 Perna",definicao:.9,pele:"m5",traco:"africano",musculo:1,gordura:.45,altura:.3,jumpForce:15,speed:5.2,maxHp:110,extras:{bracos:!0},falta:{pernaE:!0},cabelo:{tipo:"careca",cor:"#17100d"},barba:{tipo:"media"},d:{coxaMusculo:.8,panturrilha:.6,peitoral:.4},roupas:[et("Short de luta",{cor:"#065f46",cor2:"#f59e0b"}),et("Faixas nas m\xE3os"),et("Cintur\xE3o")]}),si({id:"p_cauda",nome:"Cauda + Bra\xE7o Gigante",sexo:"f",pele:"f3",musculo:.85,gordura:.5,altura:.2,busto:.1,speed:4.5,maxHp:115,esc:{bracoE:1.4},extras:{cauda:!0,garras:!0,cor:"#7a1d4f",tamanho:1},cabelo:{tipo:"long01",cor:"#3b1a6b"},sobrancelha:"001",olhos:"grey",roupas:[et("Regata",{cor:"#5b21b6",cor2:"#ec4899"}),et("Short curto",{cor:"#1e1b4b"}),et("Botas de luta",{comprimento:.8})]})],r0={hipF:0,hipL:0,hipH:.915,hipYaw:-38,hipRoll:0,lean:9,chestYaw:-46,chestRoll:0,headP:6,headY:-8,headR:0,tomba:0,giro:0,sobe:0,hEF:.52,hEU:.06,hEL:-.2,hDF:.4,hDU:.1,hDL:.16,pEF:.27,pEH:0,pEL:.12,pEY:-14,pEP:0,pET:0,pDF:-.3,pDH:0,pDL:-.14,pDY:-48,pDP:18,pDT:0,mao:1,golpeBraco:0,pisca:0,raiva:.55,boca:0},vt=(n,e=r0)=>({...e,...n}),Nt={guarda:r0,salto:vt({hipH:1.02,lean:14,pEF:.24,pEH:.46,pEP:25,pDF:-.2,pDH:.26,pDP:50,hDF:.3,hDU:-.1}),jabP:vt({hipF:-.04,chestYaw:-36,hEF:.36,hEU:0}),jab:vt({hipF:.13,hipH:.9,lean:13,hipYaw:-50,chestYaw:-64,headY:-6,hEF:1,hEU:.1,hEL:-.13,hDF:.34,hDU:.12,hDL:.24,pEF:.44,pDP:32,raiva:1,boca:.25,golpeBraco:1}),cruzadoP:vt({hipF:-.03,hipH:.9,chestYaw:-62,hDF:.24,hDU:-.02,hDL:0}),cruzado:vt({hipF:.2,hipH:.88,lean:18,hipYaw:18,chestYaw:44,headY:4,hDF:1,hDU:.08,hDL:.16,hEF:.3,hEU:.08,hEL:-.12,pEF:.42,pDF:-.28,pDY:10,pDP:52,raiva:1,boca:.45,golpeBraco:1}),ganchoP:vt({hipF:.06,hipH:.76,lean:26,chestYaw:-66,chestRoll:-8,hDF:.22,hDU:-.5,hDL:-.02}),gancho:vt({hipF:.24,hipH:.97,lean:-4,hipYaw:26,chestYaw:48,headP:-4,hDF:.66,hDU:.34,hDL:.14,hEF:.28,hEU:.04,pEF:.4,pDF:-.16,pDY:20,pDP:55,raiva:1,boca:.6,golpeBraco:1}),chuteP:vt({hipF:.05,hipYaw:4,chestYaw:-20,lean:0,pEF:.12,pEY:-50,pDF:.22,pDH:.6,pDL:-.34,pDY:20,pDP:40,pDT:1}),chute:vt({hipF:.14,hipH:.95,hipYaw:66,hipRoll:-14,chestYaw:26,chestRoll:-26,lean:-16,headP:8,headY:6,pEF:.1,pEY:90,pEP:14,pDF:1.16,pDH:1.02,pDL:.06,pDY:60,pDP:58,pDT:1,hDF:-.35,hDU:-.42,hDL:-.3,hEF:.38,hEU:.06,raiva:1,boca:.6}),aereoP:vt({hipH:1.04,hipYaw:-10,lean:14,pEF:.18,pEH:.5,pDF:.1,pDH:.55,pDT:1,pDP:30}),aereo:vt({hipH:1.06,hipYaw:20,chestYaw:0,lean:-14,pEF:.05,pEH:.52,pEP:40,pET:.6,pDF:.98,pDH:.66,pDL:0,pDT:1,pDP:-20,hDF:-.25,hDU:-.35,hDL:-.3,hEF:.42,hEU:0,raiva:1,boca:.7}),cabecadaP:vt({lean:-14,headP:-20}),cabecada:vt({hipF:.24,hipH:.84,lean:46,headP:34,chestYaw:0,hipYaw:0,pEF:.4,raiva:1,boca:.5}),especialP:vt({hipF:-.08,hipH:.74,lean:24,chestYaw:-80,hipYaw:-60,hEF:.25,hEU:-.3,hDF:.1,hDU:-.45,raiva:1}),especial:vt({hipF:.3,hipH:1,hipYaw:70,hipRoll:-20,chestYaw:34,chestRoll:-30,lean:-14,pEF:.18,pEH:.12,pEY:70,pEP:45,pDF:1.3,pDH:1,pDL:0,pDT:1,pDP:58,hDF:-.4,hDU:-.2,hDL:-.5,hEF:.3,hEU:.05,raiva:1,boca:1}),dorAlto:vt({hipF:-.12,lean:-20,chestYaw:-20,headP:-34,headY:24,headR:10,hEF:.42,hEU:-.22,hDF:.25,hDU:-.4,hDL:-.1,pDF:-.4,raiva:1,pisca:1,boca:.8,mao:.6}),dorBaixo:vt({hipF:-.22,hipH:.84,lean:40,chestYaw:-30,headP:38,hEF:.42,hEU:-.55,hEL:-.2,hDF:.36,hDU:-.6,hDL:.2,pDF:-.4,raiva:1,pisca:1,boca:1,mao:.7}),quedaA:vt({tomba:-42,sobe:.16,lean:-14,headP:-10,hipYaw:-10,chestYaw:-10,hEF:.4,hEU:.2,hEL:.3,hDF:.35,hDU:.25,hDL:-.3,pEF:.3,pEH:.2,pDF:.02,pDH:.05,pDP:0,mao:.2,raiva:.6,pisca:1,boca:.8}),queda:vt({tomba:-88,sobe:.13,lean:0,hipH:.96,headP:4,headY:34,hipYaw:-8,chestYaw:-4,hEF:.02,hEU:.1,hEL:.95,hDF:.02,hDU:-.55,hDL:-.72,pEF:.12,pEH:.16,pEL:.18,pEY:20,pDF:-.06,pDH:.02,pDL:-.2,pDY:-30,pDP:10,mao:.25,raiva:0,pisca:1,boca:.35}),defesa:vt({hipH:.88,lean:15,headP:18,headY:-4,chestYaw:-30,hEF:.3,hEU:.25,hEL:-.04,hDF:.27,hDU:.21,hDL:.07,raiva:.8}),esquiva:vt({hipF:-.18,hipH:.86,lean:-16,headP:-12,chestYaw:-50,hEF:.3,hEU:.18,hDF:.22,hDU:.15,pEF:.12,pDF:-.42,pDP:30,raiva:.7}),rasteiraP:vt({hipH:.55,lean:30,chestYaw:-10,hipYaw:-10,hEF:.45,hEU:-.55,hDF:.25,hDU:-.55,pEF:.25,pDF:-.25,pDP:20}),rasteira:vt({hipF:-.05,hipH:.42,lean:36,hipYaw:10,chestYaw:0,headP:10,hEF:.5,hEU:-.62,hEL:-.1,hDF:.05,hDU:-.65,hDL:.12,pEF:-.1,pEH:0,pEY:-40,pDF:1,pDH:.02,pDL:.04,pDY:10,pDP:-6,pDT:1,raiva:1,boca:.5}),agarraoP:vt({hipF:.04,lean:12,chestYaw:-10,hipYaw:-20,hEF:.55,hEU:.05,hEL:-.1,hDF:.5,hDU:.05,hDL:.1,mao:.3}),agarrao:vt({hipF:.24,hipH:.84,lean:20,chestYaw:20,hipYaw:10,headP:10,hEF:.92,hEU:.14,hEL:-.04,hDF:.9,hDU:.12,hDL:.12,pEF:.45,pDF:-.32,pDP:40,mao:.9,raiva:1,boca:.6}),forteP:vt({hipF:-.1,hipH:.82,lean:6,chestYaw:-95,hipYaw:-70,headY:-12,hEF:.38,hEU:.12,hDF:-.05,hDU:.02,hDL:-.12,pEF:.35,pDF:-.4,pDP:30,raiva:1,boca:.2}),forte:vt({hipF:.3,hipH:.86,lean:24,hipYaw:30,chestYaw:62,headY:6,hDF:1.02,hDU:.1,hDL:.18,hEF:.25,hEU:.05,hEL:-.15,pEF:.5,pDF:-.26,pDY:20,pDP:60,raiva:1,boca:.8,golpeBraco:1}),vitoria:vt({hipH:.975,lean:-3,hipYaw:10,chestYaw:10,headP:-8,headY:14,hEF:.1,hEU:.94,hEL:.3,hDF:.1,hDU:.92,hDL:-.3,pEF:.05,pEL:.19,pEY:12,pDF:-.05,pDL:-.19,pDY:-12,pDP:0,raiva:.4,boca:.9}),parado:vt({hipH:.985,lean:0,hipYaw:0,chestYaw:0,headP:0,headY:0,hEF:.12,hEU:-.86,hEL:.36,hDF:.12,hDU:-.86,hDL:-.36,pEF:.02,pEL:.15,pEY:10,pDF:-.02,pDL:-.15,pDY:-10,pDP:0,mao:.35,raiva:0,boca:0})},zi=(n,e,t)=>{let i={};for(let r in n)i[r]=n[r]+(e[r]-n[r])*t;return i};var at=n=>document.getElementById(n),Un=(n,e,t)=>Math.min(t,Math.max(e,n));var gs=(n,e,t)=>{let i=Un((t-n)/(e-n),0,1);return i*i*(3-2*i)},x0="custom_fighter_studio_v3",gS="custom_fighter_studio_v1",xS="arena_de_tiro_v1",Ss=window.parent!==window&&!!window.parent.__trocaJogo,li=820,Fn=380,_S=.72,s0=1e3/60,Gt=.1875,Th={punch:{t:18,cd:22,dmg:10,kb:6.5,sp:15,stop:4},extra:{t:28,cd:34,dmg:15,kb:9,sp:22,stop:7},rasteira:{t:26,cd:38,dmg:12,kb:3,sp:18,stop:6},agarrao:{t:30,cd:46,dmg:18,kb:7,sp:20,stop:8},forte:{t:24,cd:38,dmg:22,kb:12,sp:20,stop:10},special:{t:46,cd:56,dmg:26,kb:14,sp:0,stop:12}},nl={parado:null,facil:{v:.5,a:.02,p:.005,le:0,pu:0,t:30,c:.1,d:.85,b:0,ru:0},normal:{v:.72,a:.05,p:.008,le:.15,pu:.25,t:16,c:.35,d:1,b:.2,ru:.2},dificil:{v:1,a:.14,p:.006,le:.35,pu:.75,t:7,c:.8,d:1.15,b:.4,ru:.6,esperto:!0},brutal:{v:1.12,a:.22,p:.006,le:.4,pu:.95,t:3,c:1,d:1.35,b:.55,ru:.9,esperto:!0}},en=(n,e,t,i)=>typeof n!="boolean"&&n!==null&&n!==""&&Number.isFinite(+n)?Un(+n,t,i):e,Ti=(n,e)=>/^#[0-9a-f]{6}$/i.test(n)?n:e,wi=(n,e,t)=>e.includes(n)?n:t,il=(n,e)=>typeof n=="string"?n.slice(0,40):e,_0={m1:"Clara (homem)",m2:"Rosada (homem)",m3:"Clara madura (homem)",m4:"Negra (homem)",m5:"Negra madura (homem)",f1:"Clara (mulher)",f2:"Dourada (mulher)",f3:"Clara madura (mulher)",f4:"Negra (mulher)",f5:"Negra madura (mulher)"},Kd={brown:"Castanho",brownlight:"Mel",blue:"Azul",deepblue:"Azul escuro",green:"Verde",grey:"Cinza"},jo={speed:[.5,20],jumpForce:[1,30],maxHp:[10,999],musculo:[0,2.2],definicao:[0,4],gordura:[0,2.2],altura:[-1,4],proporcao:[0,2],busto:[-1,1],tom:[-1,1],tintaForca:[0,1],suor:[0,1]},Hd={cabeca:[.3,4],cabecaCompr:[.4,4],bracoE:[.3,4],bracoD:[.3,4],maos:[.3,5],pes:[.4,4]},a0={l:" esquerdo",r:" direito"},Rh={head:"Cabe\xE7a",spine_03:"Peito e costas",spine_01:"Barriga",pelvis:"Quadril"};for(let n of["l","r"])for(let[e,t]of[["upperarm","Bra\xE7o"],["lowerarm","Antebra\xE7o"],["hand","M\xE3o"],["thigh","Coxa"],["calf","Canela"],["foot","P\xE9"]])Rh[`${e}_${n}`]=t+(/[aã]$|ão$/.test(t)&&t!=="P\xE9"&&!/ço$/.test(t)?a0[n].replace(/o$/,"a"):a0[n]);var vS=n=>Rh[n]?n:/^neck|head/.test(n)?"head":n==="spine_02"||/^clavicle/.test(n)?"spine_03":/^ball/.test(n)?"foot_"+n.slice(-1):/_[lr]$/.test(n)?"hand_"+n.slice(-1):"pelvis";function yS(n){if(!n||typeof n!="object"||!Object.hasOwn(Aa,n.tipo))return null;let e=(i,r,s)=>[0,1,2].map(a=>en(Array.isArray(i)?i[a]:null,r[a],-s,s)),t=cr(n.tipo,n.lado==="d"?"d":"e");return{...t,id:il(n.id,"")||t.id,osso:Object.hasOwn(Rh,n.osso)?n.osso:t.osso,pos:e(n.pos,t.pos,12),giro:e(n.giro,t.giro,180),tam:en(n.tam,1,.1,5),compr:en(n.compr,1,.2,5),golpe:wi(n.golpe,["none","punch","extra","special"],t.golpe),cor:Ti(n.cor,t.cor),pintar:n.pintar===!0,aberta:n.aberta===!0}}function MS(n){if(!n||typeof n!="object"||!Object.hasOwn(Bi,n.tipo))return null;let e={id:il(n.id,Wn("r"))||Wn("r"),tipo:n.tipo,cor:Ti(n.cor,Jo.cor),cor2:Ti(n.cor2,Jo.cor2),estampa:wi(n.estampa,Pd.PATTERNS,"liso"),tecido:wi(n.tecido,Pd.FABRICS,"algodao"),tingir:n.tingir===!0,semBarra:n.semBarra===!0,oculta:n.oculta===!0};for(let t of["manga","comprimento","gola","folga","cintura"])e[t]=en(n[t],Jo[t],0,1);return e}function Fr(n){if(!n||typeof n!="object")return null;if(n.versao!==3)return Qd(n);let e=structuredClone(Ta),t=r=>n[r]&&typeof n[r]=="object"?n[r]:{};e.id=il(n.id,"")||Wn("c"),e.nome=il(n.nome,Ta.nome);for(let r in jo)e[r]=en(n[r],Ta[r],...jo[r]);e.sexo=wi(n.sexo,["m","f"],"m"),e.traco=wi(n.traco,["europeu","africano","asiatico"],"europeu"),e.pele=wi(n.pele,Object.keys(_0),"m1"),e.tinta=Ti(n.tinta,"#ffffff"),e.olhos=wi(n.olhos,Object.keys(Kd),"brown"),e.sobrancelha=wi(n.sobrancelha,["nenhuma","001","006","010"],"006"),e.cabelo={tipo:wi(t("cabelo").tipo,Object.keys(Id),"short02"),cor:Ti(t("cabelo").cor,"#2a1a12"),volume:en(t("cabelo").volume,0,0,1)},e.barba={tipo:wi(t("barba").tipo,["nenhuma","rala","curta","media","longa"],"nenhuma")};for(let r in Hd)e.esc[r]=en(t("esc")[r],1,...Hd[r]);for(let r in e.falta){let s=t("falta")[r];e.falta[r]=s===!0?1:en(s,0,0,2)|0}e.extras.garras=t("extras").garras===!0,e.membros=Array.isArray(n.membros)?n.membros.slice(0,16).map(yS).filter(Boolean):Nd(t("extras"));{let r=new Set;e.membros.forEach(s=>{r.has(s.id)&&(s.id=Wn("m")),r.add(s.id)})}e.extras.cor=Ti(t("extras").cor,Ta.extras.cor),e.extras.tamanho=en(t("extras").tamanho,1,.3,5),e.d={};for(let r of Dd){let s=en(t("d")[r],0,-5,5);s&&(e.d[r]=s)}e.roupas=(Array.isArray(n.roupas)?n.roupas:[]).slice(0,14).map(MS).filter(Boolean);let i=new Set;e.roupas.forEach(r=>{i.has(r.id)&&(r.id=Wn("r")),i.add(r.id)}),e.escultura={};for(let r in t("escultura")){let s=n.escultura[r];/^\d{1,5}$/.test(r)&&+r<13380&&Array.isArray(s)&&s.length===3&&(e.escultura[r]=s.map(a=>Math.round(en(a,0,-1e6,1e6))))}return e}function Qd(n){if(!Array.isArray(n.limbs)&&!n.body)return null;let e=n.body||{},t=e.kind==="mulher",i=Array.isArray(n.limbs)?n.limbs:[],r=(v,m=1.4)=>Un(((+v||1)-1)*m,-1,1),s=v=>i.filter(m=>m?.type===v).length,a=!e.kind||e.kind==="livre",o=/^#(..)(..)(..)$/.exec(Ti(n.skinColor,"#d9a679")),l=[1,2,3].reduce((v,m)=>v+parseInt(o[m],16),0)/765,c=l<.5,h=Ti(n.clothColor,"#1d4ed8"),u=Ti(n.accentColor,"#dc2626"),d=Ti(e.pantsColor,a?"#1f2937":h),f=[];f.push(et(e.bottom==="calca"?t?"Legging":"Cal\xE7a":"Short de luta",{cor:d,cor2:u}));let p=a?"regata":e.top;return p==="top"||t&&p==="sem"?f.push(et("Top esportivo",{cor:h,cor2:u})):p==="regata"?f.push(et("Regata",{cor:h,cor2:u})):p==="camiseta"&&f.push(et("Camisa justa",{cor:h,cor2:u})),e.hands==="luvas"?f.push(et("Luvas de boxe",{cor:u})):e.hands==="faixas"&&f.push(et("Faixas nas m\xE3os")),e.feet==="bota"&&f.push(et("Botas de luta",{cor:u})),si({nome:il(n.name,"Lutador"),speed:en(n.speed,4.8,.5,20),jumpForce:en(n.jumpForce,14,1,30),maxHp:en(n.maxHp,100,10,999),sexo:t?"f":"m",traco:c?"africano":"europeu",pele:(t?"f":"m")+(c?4:1),musculo:t?.7:.9,definicao:.8,busto:t?.25:0,altura:r(e.height,3),d:{ombroLargura:r(e.shoulders),peitoral:r(e.chest),cintura:r(e.waist),quadril:r(e.hips),bracoMusculo:r(e.arms),coxaMusculo:r(e.legs)},esc:{cabeca:en(e.headSize,1,.6,1.8),cabecaCompr:en(e.headLong,1,.8,2),bracoE:en(e.leadArm,1,.5,1.9)},falta:{pernaE:e.oneLeg===!0||a&&s("leg")===1,bracoE:a&&s("arm")===1,bracoD:!1},extras:{bracos:s("arm")>=(a?3:1),cauda:s("tail")>0,asas:s("wing")>0,garras:s("claw")>0,cor:u},cabelo:{tipo:{curto:"short02",raspado:"raspado",careca:"careca",moicano:"short01",longo:"long01",rabo:"ponytail01",coque:"bob02",black:"afro01"}[e.hair]||(t?"long01":"short04"),cor:Ti(e.hairColor,"#2a1a12")},barba:{tipo:e.beard?"media":"nenhuma"},sobrancelha:t?"001":"006",roupas:f})}var fe={versao:3,exagero:!1,elenco:[],p1:null,p2:null,lado:"p1",nivel:"normal",som:!0,sangue:!0},rl=0,v0=()=>{clearTimeout(rl),rl=0;try{localStorage.setItem(x0,JSON.stringify(fe))}catch{oi("Sem espa\xE7o para salvar neste navegador. Exporte seus lutadores.")}},An=()=>{rl||(rl=setTimeout(v0,500))};addEventListener("pagehide",()=>rl&&v0());function y0(){fe.elenco=i0(),fe.p1=structuredClone(fe.elenco[0]),fe.p2=structuredClone(fe.elenco[1]),fe.lado="p1"}function SS(){y0();try{let n=JSON.parse(localStorage.getItem(x0));if(n){fe.elenco=(n.elenco||[]).map(Fr).filter(Boolean),fe.p1=Fr(n.p1)||fe.p1,fe.p2=Fr(n.p2)||fe.p2,fe.lado=n.lado==="p2"?"p2":"p1",fe.nivel=wi(n.nivel,Object.keys(nl),"normal"),fe.exagero=n.exagero===!0,fe.som=n.som!==!1,fe.sangue=n.sangue!==!1;return}let e=JSON.parse(localStorage.getItem(gS));if(e)for(let t of[e.p1Def,e.p2Def,...e.roster||[]]){if(!t||String(t.id).startsWith("preset_"))continue;let i=Qd(t);i&&!fe.elenco.some(r=>r.nome===i.nome)&&fe.elenco.push(i)}}catch{}}function M0(){let n=0;try{let e=JSON.parse(localStorage.getItem(xS));for(let t of e?.elenco||[]){if(!t||String(t.id).startsWith("p_")||fe.elenco.some(r=>r.id===t.id))continue;let i=Fr(t);i&&(fe.elenco.push(i),n++)}}catch{}return n&&An(),n}var Ch=()=>fe[fe.lado],o0;function oi(n){let e=at("aviso");e.textContent=n,e.classList.add("ver"),clearTimeout(o0),o0=setTimeout(()=>e.classList.remove("ver"),2600)}var an=null;function Ph(){if(fe.som)try{an||=new(window.AudioContext||window.webkitAudioContext),an.state==="suspended"&&an.resume()}catch{an=null}}function $o(n,e,t,i="lowpass"){if(!fe.som||an?.state!=="running")return;let r=an.sampleRate*n|0,s=an.createBuffer(1,r,an.sampleRate),a=s.getChannelData(0);for(let h=0;h<r;h++)a[h]=(Math.random()*2-1)*(1-h/r)**2;let o=an.createBufferSource(),l=an.createBiquadFilter(),c=an.createGain();o.buffer=s,l.type=i,l.frequency.value=e,c.gain.value=t,o.connect(l).connect(c).connect(an.destination),o.start()}function Fd(n,e,t,i,r="sine"){if(!fe.som||an?.state!=="running")return;let s=an.currentTime,a=an.createOscillator(),o=an.createGain();a.type=r,a.frequency.setValueAtTime(n,s),a.frequency.exponentialRampToValueAtTime(e,s+t),o.gain.setValueAtTime(i,s),o.gain.exponentialRampToValueAtTime(.001,s+t),a.connect(o).connect(an.destination),a.start(s),a.stop(s+t)}var hr={vento:()=>$o(.16,900,.12,"bandpass"),batida:n=>{$o(.12,520+n*60,.55),Fd(150,45,.16,.5),$o(.05,2600,.18,"highpass")},pulo:()=>$o(.1,500,.1),queda:()=>{Fd(90,30,.4,.7),$o(.3,260,.6)},gongo:()=>{[420,633,868].forEach((n,e)=>Fd(n,n*.99,1.6,.13/(e+1)))}},Yn={},yt={},S0={ArrowLeft:"KeyA",ArrowRight:"KeyD",ArrowUp:"KeyW",ArrowDown:"KeyS",ShiftLeft:"KeyQ",ShiftRight:"KeyQ"},Ih=n=>{Yn[n]=!0,yt[n]=8,Ph()},jd=()=>{for(let n in Yn)Yn[n]=!1;for(let n in yt)yt[n]=0;document.querySelectorAll(".pad.on").forEach(n=>n.classList.remove("on"))};addEventListener("keydown",n=>{let e=n.target;if((n.ctrlKey||n.metaKey)&&n.code==="KeyZ"&&Bt==="editar"&&!e.matches?.("input[type=text],textarea")){n.preventDefault(),P0();return}if(n.ctrlKey||n.metaKey||n.altKey||e.matches?.("input[type=text],input[type=number],textarea,select"))return;let t=/^Arrow/.test(n.code);t&&e.matches?.("input")||(t&&n.preventDefault(),!n.repeat&&(n.code==="KeyP"?La(Bt==="editar"?"luta":"editar"):n.code==="Enter"&&On&&Bt==="luta"&&!e.matches?.("button")?bs():Ih(S0[n.code]||n.code)))});addEventListener("keyup",n=>{Yn[S0[n.code]||n.code]=!1});addEventListener("blur",jd);var bS=matchMedia("(pointer: coarse)").matches,Gd=!1;async function ef(n){if(!bS||Gd===n)return;Gd=n;let e=Ss?parent:window;try{n&&!e.document.fullscreenElement&&!e.matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches&&await e.document.documentElement.requestFullscreen?.({navigationUI:"hide"})}catch{}try{n?await e.screen.orientation?.lock?.("landscape"):e.screen.orientation?.unlock?.()}catch{}n&&innerHeight>innerWidth&&setTimeout(()=>{Bt==="luta"&&innerHeight>innerWidth&&!window.__oculto&&oi("Vire o celular para jogar deitado")},700)}document.querySelectorAll(".pad").forEach(n=>{let e=n.dataset.key,t=()=>{Yn[e]=!1,n.classList.remove("on")};n.addEventListener("pointerdown",i=>{i.preventDefault(),n.setPointerCapture(i.pointerId),Ih(e),n.classList.add("on"),Bt==="luta"&&ef(!0)}),["pointerup","pointercancel","lostpointercapture"].forEach(i=>n.addEventListener(i,t)),n.addEventListener("contextmenu",i=>i.preventDefault())});var Bt="luta",On=null,Pa=0,Dh=0,Rn=0,me,Re,el=0,Cn={p1:null,p2:null},Ai=[],bt,Vd=(n,e,t)=>{let i=fe[n].maxHp;return{lado:n,get def(){return fe[n]},get h3(){return Cn[n]},x:e,y:Fn,vx:0,vy:0,dir:t,chao:!0,hp:i,maxHp:i,rastro:i,sp:0,golpe:null,gt:0,cd:0,acertou:!1,dor:0,dorBaixo:!1,fase:0,amp:0,ko:0,combo:2,comboT:0,recuo:0,caido:0,defende:!1,esq:0,esqCd:0,carga:0,segura:0,pose:null,pisca:60+Math.random()*120}};function bs(){me=Vd("p1",li/2-95,1),Re=Vd("p2",li/2+95,-1),On=null,Pa=Dh=el=0,Ai.length=0,bt.limpa();for(let n of[me,Re])Or(n,!0);if(Bt==="luta")for(let n=0;n<150;n++)R0();hr.gongo()}function tf(){for(let n of[me,Re]){let e=n.def.maxHp;e!==n.maxHp&&(n.hp=n.hp/n.maxHp*e,n.rastro=n.hp,n.maxHp=e)}}var nf=n=>n.dir===1?{E:"E",D:"D"}:{E:"D",D:"E"};function b0(n){let e=n.def.falta,t=nf(n),i=e["braco"+t.E],r=e["braco"+t.D],s=n.def.membros.some(l=>l.golpe===n.golpe);if(e.pernaE&&e.pernaD&&n.golpe!=="punch")return s?"jab":"cabecada";if(n.golpe==="rasteira"||n.golpe==="agarrao"||n.golpe==="forte")return n.golpe;if(n.golpe==="special")return"especial";if(n.golpe==="extra")return n.chao?"chute":"aereo";if(i&&r)return s?"jab":"cabecada";let o=["jab","cruzado","gancho"][n.combo];return o==="jab"&&i?"cruzado":o!=="jab"&&r?"jab":o}function vs(n,e,t){if(n.gt>0||n.cd>0||n.dor>0||n.esq>0||(e==="rasteira"||e==="agarrao")&&!n.chao)return!1;if(n.defende=!1,n.carga=0,e==="special"&&!t){if(n.sp<100)return!1;n.sp=0}return e==="punch"&&(n.combo=n.comboT>0?(n.combo+1)%3:0,n.comboT=50),n.golpe=e,n.acertou=!1,n.gt=Th[e].t,n.cd=Th[e].cd,hr.vento(),!0}var ys=n=>1-n.gt/Th[n.golpe].t,xs=n=>{if(!n.golpe||n.gt<=0)return 0;let e=ys(n);return e<.24?0:e<.42?1-(1-(e-.24)/.18)**2:e<.6?1:1-gs(.6,1,e)},l0=n=>{let e={...n,hipYaw:-n.hipYaw*.6,chestYaw:-n.chestYaw*.5};for(let t of"FHLYPT")e["pE"+t]=n["pD"+t]*(t==="L"||t==="Y"?-1:1),e["pD"+t]=n["pE"+t]*(t==="L"||t==="Y"?-1:1);return e},Wd=(n,e)=>{let t=n.def.falta.pernaE>1&&n.def.falta.pernaD>1;e.hipH=t?.02:.46,e.hipF=0,e.pEF=.1,e.pDF=-.05,e.pEH=e.pDH=0,e.sobe=n.chao?Math.abs(Math.sin(n.fase))*.12*n.amp:0};function E0(n){let e=n.def.falta,t=nf(n),i=e["perna"+t.E],r=e["perna"+t.D],s=i&&r,a=(i||r)&&!s;if(n.hp<=0)return n.ko<.38?Nt.quedaA:Nt.queda;if(n.caido>0){let c=n.caido;return c>58?zi(Nt.dorAlto,Nt.quedaA,gs(76,62,c)):c>22?zi(Nt.quedaA,Nt.queda,gs(58,46,c)):zi(Nt.guarda,Nt.queda,gs(0,22,c))}if(n.esq>0)return Nt.esquiva;if(n.carga>0&&n.gt<=0){let c=zi(Nt.guarda,Nt.forteP,gs(0,14,n.carga));return c.hipH+=Math.sin(Rn*.9)*.004*(n.carga>30?1:0),c}if(n.defende&&n.chao&&n.gt<=0&&n.dor<=0)return Nt.defesa;let o=n.chao?Nt.guarda:Nt.salto,l;if(n.gt>0){let c=b0(n),h=ys(n),u=Nt[c+"P"],d=Nt[c],f=u;return(c==="chute"||c==="aereo"||c==="especial")&&r&&(d=l0(d),f=l0(f)),l=h<.24?zi(o,f,gs(0,.2,h)):h<.6?zi(f,d,xs(n)):zi(o,d,xs(n)),a&&(c==="chute"||c==="especial")&&(l.sobe+=.22*xs(n)),s&&(Wd(n,l),l.hipF=.75*xs(n),l.sobe+=.45*xs(n)),l}if(n.dor>0)l={...n.dorBaixo?Nt.dorBaixo:Nt.dorAlto};else if(!n.chao)l={...Nt.salto};else if(On===n&&Bt==="luta"&&Rn-Lh>70){l={...Nt.vitoria};let c=Math.sin(Rn*.12);l.hEU+=c*.05,l.hDU+=c*.05,l.hipH-=Math.abs(c)*.012}else{l={...Nt.guarda};let c=Rn*.085+(n.lado==="p2"?2:0),h=Math.sin(c),u=Math.cos(c*.5);l.hipH+=h*.012,l.hipF+=u*.02,l.hEU+=h*.02,l.hDU-=h*.015,l.hEF+=u*.03,l.chestYaw+=u*3,l.headY+=u*2;let d=Math.sin(n.fase),f=Math.cos(n.fase),p=n.amp;l.pEF+=d*.17*p,l.pEH+=Math.max(0,f)*.13*p,l.pDF-=d*.17*p,l.pDH+=Math.max(0,-f)*.13*p,l.hipH-=Math.abs(d)*.02*p,l.pEP+=Math.max(0,f)*14*p,l.chestYaw+=d*5*p}if(s&&Wd(n,l),a){let c=i?"pD":"pE",h=i?"pE":"pD";n.chao&&(l[c+"F"]=l.hipF+.02,l[c+"L"]=i?-.05:.05,l[c+"P"]=6,l.sobe+=Math.abs(Math.sin(n.fase))*.1*n.amp,l.hipH=Math.min(l.hipH,.93)),l[c+"H"]=n.chao?0:l[c+"H"],l[h+"F"]=l.hipF+.12,l[h+"H"]=.32,l[h+"L"]=i?.12:-.12}return l}var Zn=new L;function Or(n,e){let t=n.h3;if(!t)return;let i=E0(n),r=e||!n.pose?1:n.hp<=0||n.caido>22?.16:n.caido>0?.25:n.gt>0?.62:n.esq>0||n.defende?.45:n.dor>0?.42:.2;n.pose=r===1?{...i}:zi(n.pose,i,r),--n.pisca<0&&(n.pisca=90+Math.random()*160);let s={...n.pose};n.pisca<7&&(s.pisca=Math.max(s.pisca,Math.sin(n.pisca/7*Math.PI))),n.golpe==="special"&&n.gt>0&&(s.giro=-360*gs(.06,.44,ys(n))*(ys(n)<.999?1:0),s.sobe+=Math.sin(Un(ys(n)/.6,0,1)*Math.PI)*.12),t.golpeAtual={tipo:n.golpe,ext:xs(n)},t.air=!n.chao,t.pose(s,n.dir===-1,Rn/60,n.vx),ES(n)}function ES(n){let e=n.h3;e.root.position.set((n.x-li/2)*Gt,(Fn-n.y)*Gt-e.floor,n.lado==="p1"?.35:-.35),e.root.rotation.y=n.dir*Math.PI/2}var wS=n=>{let e=b0(n),t=n.h3.points,i=n.def.falta,r=nf(n);return e==="jab"?t.hE:e==="cabecada"?t.cabeca:e==="agarrao"?t.hD:e==="chute"||e==="aereo"||e==="especial"||e==="rasteira"?i["perna"+r.D]?t.pE:t.pD:t.hD},Lh=0;function c0(n,e){if(n.acertou||n.hp<=0||e.hp<=0||!n.golpe||xs(n)<.72)return;let t=wS(n),i=t.z/Gt,r=n.y-(t.y-n.h3.floor)/Gt,s=e.h3.height/Gt,a=(e.x-n.x)*n.dir,o=n.golpe==="special"?20:13,l=(m,g)=>m>-6&&m+o>=a-13&&m-o<=a+40&&g+14>=e.y-s&&g-14<=e.y,c=a>=-6&&i+o>=a-13&&r+12>=e.y-s&&r-12<=e.y,h=r;if(!c)for(let m of n.h3.pontas()){let g=(m.x/Gt+li/2-n.x)*n.dir,M=Fn-m.y/Gt;if(l(g,M)){c=!0,h=M;break}}let u=n.golpe;if(u==="agarrao"&&(c=a>-6&&a<60&&Math.abs(e.y-n.y)<24),u==="rasteira"&&!e.chao&&(c=!1),!c||e.caido>0||e.esq>6)return;let d=Th[u],f=e.defende&&e.chao&&e.dor<=0&&e.dir===-n.dir&&u!=="rasteira"&&u!=="agarrao",p=!f&&(u==="rasteira"||u==="agarrao"||u==="forte"),v=Math.round(d.dmg*(n===Re&&nl[fe.nivel]?nl[fe.nivel].d:1));f&&(v=Math.max(1,Math.round(v*.15)),n.acertou=!0,e.hp=Math.max(0,e.hp-v),e.vx=n.dir*d.kb*.45,e.sp=Math.min(100,e.sp+6),n.cd+=6,Pa=3,hr.batida(1),Ai.push({t:"defendeu",p:new L((e.x-li/2)*Gt,(Fn-e.y+s)*Gt+1.2,0),v:40}),e.hp>0)||(n.acertou=!0,e.hp=Math.max(0,e.hp-(f?0:v)),e.dor=p?78:u==="punch"?16:24,e.caido=p?78:0,e.defende=!1,e.carga=0,u==="agarrao"&&(e.vy=-7.5,e.chao=!1,e.vx=n.dir*d.kb),e.dorBaixo=n.golpe==="rasteira"||(n.golpe!=="punch"?r>e.y-s*.68:n.combo===1&&Math.random()<.4),e.gt=0,e.golpe=null,e.recuo=0,e.vx=n.dir*d.kb,n.sp=Math.min(100,n.sp+d.sp),e.sp=Math.min(100,e.sp+8),Pa=d.stop,Dh=d.stop*.09,Zn.set((e.x-li/2)*Gt-n.dir*1.5,Un((Fn-h)*Gt,(Fn-e.y)*Gt+2,(Fn-e.y+s)*Gt-1),1.4),bt.impacto(Zn,n.dir,d.stop/3),hr.batida(d.stop),fe.sangue&&!e.dorBaixo&&(e.hp<e.maxHp*.75||d.dmg>12)&&(Zn.y=Math.min(Zn.y,(Fn-e.y+s)*Gt-2.2),bt.sangra(Zn,n.dir,4+d.stop+(e.hp<=0?14:0))),Ai.push({t:"-"+v,p:new L(Zn.x,(Fn-e.y+s)*Gt+1.2,0),v:48}),p&&e.hp>0&&(setTimeout(hr.queda,u==="agarrao"?450:150),Ai.push({t:{rasteira:"Rasteira!",agarrao:"Arremesso!",forte:"Derrubou!"}[u],p:new L((e.x-li/2)*Gt,(Fn-e.y+s)*Gt+3.4,0),v:55})),e.hp<=0&&(On=n,Lh=Rn,Pa=10,el=70,e.vy=-5.5,e.vx=n.dir*5,e.chao=!1,setTimeout(hr.queda,700),setTimeout(hr.gongo,900)))}var Xd=n=>{n.vy=-n.def.jumpForce,n.chao=!1,hr.pulo()};function w0(n){return n.esqCd>0||n.gt>0||n.dor>0||!n.chao?!1:(n.esq=16,n.esqCd=40,n.defende=!1,n.carga=0,hr.vento(),!0)}function TS(){if(me.dor>0||me.esq>0){me.defende=!1;return}if(Yn.KeyJ?++me.segura>16&&me.gt<=0&&me.cd<=0&&me.chao&&me.carga++:(me.carga>=30&&vs(me,"forte")&&(yt.KeyJ=0),me.segura=0,me.carga=0),me.defende=!!Yn.KeyS&&me.chao&&me.gt<=0&&me.carga<=0,yt.KeyQ&&w0(me)){yt.KeyQ=0;return}if(yt.KeyJ&&yt.KeyK&&(me.golpe==="punch"||me.golpe==="extra")&&ys(me)<.33&&!me.acertou&&(me.gt=me.cd=0,me.golpe=null),(yt.KeyI||yt.KeyJ&&yt.KeyK)&&vs(me,"agarrao")){yt.KeyI=yt.KeyJ=yt.KeyK=0;return}if((yt.KeyU||Yn.KeyS&&yt.KeyK)&&vs(me,"rasteira")){yt.KeyU=yt.KeyK=0;return}if(me.defende||me.carga>0){me.vx*=.6,me.gt<=0&&(me.dir=Re.x>=me.x?1:-1);return}let n=(Yn.KeyD?1:0)-(Yn.KeyA?1:0);n?me.vx=n*me.def.speed*(n===me.dir?1:.8):me.vx*=.75,me.gt<=0&&(me.dir=Re.x>=me.x?1:-1),(Yn.KeyW||yt.KeyW)&&me.chao&&(yt.KeyW=0,Xd(me));for(let[e,t]of[["KeyL","special"],["KeyK","extra"],["KeyJ","punch"]])(e==="KeyJ"?yt[e]:Yn[e]||yt[e])&&vs(me,t)&&e==="KeyL"&&(yt[e]=0)}var Ct={viu:0,plano:0,alvo:70};function AS(){if(Re.defende=Ct.def>0&&Re.chao&&Re.gt<=0&&Re.dor<=0,Ct.def>0&&Ct.def--,Re.dor>0||Re.esq>0){Ct.viu=0,Ct.def=0;return}let n=nl[fe.nivel],e=me.x-Re.x,t=Math.abs(e),i=Math.sign(e)||1;if(Re.gt<=0&&(Re.dir=i),!n){Re.vx*=.72;return}let r=Re.def.speed*n.v,s=c=>vs(Re,c),a=()=>Re.sp>=100&&t<88?"special":t>60?"extra":Math.random()<.7?"punch":"extra";if(!n.esperto){Re.recuo>0?(Re.recuo--,Re.vx=-i*r*.75):t>62?Re.vx=i*r:(Re.vx*=.72,Math.random()<.012?Re.recuo=22:Re.comboT>28&&Re.combo<2&&Re.gt<=0&&Math.random()<n.a*4*n.c?s("punch"):Math.random()<n.a&&s(a())),me.gt>0&&t<70&&Math.random()<n.le/20&&(Re.recuo=12),me.gt>0&&t<80&&Math.random()<n.b/12&&(Ct.def=20),me.defende&&t<58&&Math.random()<n.ru/25&&s(Math.random()<.5?"rasteira":"agarrao"),Re.chao&&Math.random()<n.p&&Xd(Re);return}if(me.gt>0&&me.golpe&&!Ct.viu){let c=Math.random(),h=me.golpe==="rasteira"||me.golpe==="agarrao";Ct.viu={em:Rn+n.t,foge:c<n.le||h&&c<n.le+n.b,def:!h&&c>=n.le&&c<n.le+n.b,esq:Math.random()<.5}}me.golpe||(Ct.viu=0);let o=me.golpe==="special"?100:80;if(Ct.viu&&Rn>=Ct.viu.em&&t<o&&Re.gt<=0){if(Ct.viu.def){Ct.def=14,Re.vx*=.6;return}if(Ct.viu.foge){if(Ct.viu.esq&&w0(Re))return;Re.vx=-i*r*1.5;return}}if(me.defende&&t<58&&Re.gt<=0&&Math.random()<n.ru*.25){s(Math.random()<.5?"rasteira":"agarrao");return}if(me.caido>0){Re.vx=t<70?-i*r*.6:Re.vx*.7;return}if(me.gt<=0&&me.cd>3&&me.dor<=0&&t<115&&Math.random()<n.pu){t>56?Re.vx=i*r*1.45:s(me.cd>14&&Math.random()<.3?"forte":a());return}if(me.dor>0&&t<70){s(Re.comboT>0&&Math.random()<n.c?"punch":a());return}if(Re.comboT>0&&Re.combo<2&&Re.gt<=0&&t<64&&Math.random()<n.c){s("punch");return}if(!me.chao&&t<90){t<66&&Math.random()<.35?s("extra"):Re.vx=-i*r;return}--Ct.plano<=0&&(Ct.plano=18+Math.random()*40,Ct.alvo=Math.random()<.6?74+Math.random()*18:52),t>Ct.alvo+6?Re.vx=i*r:t<Ct.alvo-10&&Ct.alvo>60?Re.vx=-i*r*.8:Re.vx*=.7,t<62&&Math.random()<n.a?s(a()):t<90&&me.gt<=0&&Math.random()<n.a*.35&&(Ct.alvo=50,Ct.plano=25),Re.chao&&Math.random()<n.p&&Xd(Re)}function T0(n){n.cd>0&&n.cd--,n.dor>0&&n.dor--,n.caido>0&&n.caido--,n.esq>0&&n.esq--,n.esqCd>0&&n.esqCd--,n.comboT>0&&n.comboT--,n.gt>0&&--n.gt===0&&(n.golpe=null)}function h0(n){if(T0(n),On&&n.chao?n.vx*=.86:n.dor>0&&(n.vx*=.92),n.hp<=0&&(n.ko=Math.min(1,n.ko+.022)),n.dor<=0&&(n.rastro=Math.max(n.hp,n.rastro-n.maxHp*.012)),n.esq>0&&(n.esq>5?n.vx=-n.dir*n.def.speed*2.1:n.vx*=.6),n.caido>0&&n.chao&&(n.vx*=.85),n.gt>0&&n.chao){n.vx*=.8;let t=ys(n);t>.2&&t<.42&&(n.x+=n.dir*({special:3.4,extra:.5,agarrao:2,rasteira:1.4,forte:2.4}[n.golpe]||.9))}n.vy+=_S,n.x+=n.vx,n.y+=n.vy,n.y>=Fn&&(n.y=Fn,n.vy=0,n.chao=!0);let e=Math.abs(n.vx)>.5&&n.chao&&n.dor<=0&&n.hp>0&&n.esq<=0;n.amp+=((e?1:0)-n.amp)*.22,e&&(n.fase+=.2*Math.sign(n.vx*n.dir)),n.x=Un(n.x,40,li-40)}function RS(){if(me.hp<=0||Re.hp<=0||Math.abs(me.y-Re.y)>70)return;let n=Re.x-me.x,e=46-Math.abs(n);if(e<=0)return;let t=(n||me.dir)>0?1:-1,i=Math.min(e/2,4);me.x=Un(me.x-t*i,40,li-40),Re.x=Un(Re.x+t*i,40,li-40)}function A0(){for(Rn++,R0(),bt.passo(),Dh*=.86,Ai.forEach(n=>{n.v--,n.p.y+=.045});Ai[0]?.v<=0;)Ai.shift();if(Bt==="editar"){let n=rf;T0(n);for(let[e,t]of[["KeyJ","punch"],["KeyK","extra"],["KeyL","special"],["KeyU","rasteira"],["KeyI","agarrao"],["KeyO","forte"]])yt[e]&&n.gt<=0&&(n.dir=1,vs(n,t,!0),yt[e]=0)}else{if(Pa>0){Pa--;return}if(el>0&&(el--,el%3))return;On||((window.__bot||TS)(),AS()),h0(me),h0(Re),RS(),Or(me),Or(Re),On||(c0(me,Re),c0(Re,me))}for(let n in yt)yt[n]>0&&yt[n]--}var Dr=new L(0,12,60),Sh=new L(0,9,0),Zt={a:.35,b:.06,d:46,y:9,x:0},tl={...Zt};function R0(){let n=bt.cam,e=n.aspect,t=Math.tan(n.fov*Math.PI/360);if(Bt==="editar"){for(let p in Zt)tl[p]+=(Zt[p]-tl[p])*.22;let{a:h,b:u,d,y:f}=tl;Sh.set(0,f,0),Dr.set(Math.sin(h)*Math.cos(u)*d,f+Math.sin(u)*d,Math.cos(h)*Math.cos(u)*d),Dr.y=Math.max(.8,Dr.y),n.position.copy(Dr),n.lookAt(Sh);return}let i=Math.abs(me.x-Re.x)*Gt,r=Math.max(Fn-me.y,Fn-Re.y)*Gt,s=i+(On?48:27),a=Math.max(On?31:24,r+24),o=Math.max(a/2/t,s/2/t/e),l=((me.x+Re.x)/2-li/2)*Gt;Zn.set(l,(On?11:9)+r*.42,0),Sh.lerp(Zn,.09),Zn.set(l*.9,11+r*.35,o),Dr.lerp(Zn,.07);let c=CS.matches?0:Dh;n.position.set(Dr.x+(Math.random()-.5)*c,Dr.y+(Math.random()-.5)*c,Dr.z),n.lookAt(Sh)}var CS=matchMedia("(prefers-reduced-motion: reduce)"),Pn=at("jogo"),Ko=Math.min(matchMedia("(pointer: coarse)").matches?1.5:2,devicePixelRatio||1);function qd(){let n=Pn.clientWidth,e=Pn.clientHeight;!n||!e||(bt.r.setPixelRatio(Ko),bt.r.setSize(n,e,!1),bt.cam.aspect=n/e,bt.cam.updateProjectionMatrix())}var u0={};function Ra(n,e,t){u0[n]!==e&&(u0[n]=e,t?at(n).style.transform=`scaleX(${e})`:at(n).textContent=e)}function PS(){for(let t of[me,Re]){let i=t.h3.skinMat.userData.u.uDano,r=Bt==="luta"&&fe.sangue?1-t.hp/t.maxHp:0;i.value+=(r-i.value)*.08,r||(i.value=0)}for(let t of[me,Re]){let i=t.lado;Ra(i+"-nome",t.def.nome),Ra(i+"-num",String(Math.ceil(t.hp))),Ra(i+"-hp",t.hp/t.maxHp,1),Ra(i+"-ras",t.rastro/t.maxHp,1),Ra(i+"-sp",t.sp/100,1),at(i+"-sp").classList.toggle("cheio",t.sp>=100)}let n=Bt==="luta"&&On&&Rn-Lh>60;at("fim").hidden=!n,n&&Ra("fim-nome",`${On.def.nome||"Lutador"} venceu!`);let e=at("danos");for(;e.children.length<Ai.length;)e.append(document.createElement("b"));for(;e.children.length>Ai.length;)e.lastChild.remove();Ai.forEach((t,i)=>{let r=e.children[i];Zn.copy(t.p).project(bt.cam),r.textContent=t.t,r.style.transform=`translate(${(Zn.x*.5+.5)*Pn.clientWidth}px, ${Math.max(22,(.5-Zn.y*.5)*Pn.clientHeight)}px) translate(-50%,-50%)`,r.style.opacity=Math.min(1,t.v/18)})}var Ah=0,Qo=0,bh=16,d0=0;function C0(n){requestAnimationFrame(C0);let e=n-Ah;if(Ah=n,!(document.hidden||window.__oculto)){for(Qo+=Un(e,0,100),window.__trava&&(Qo=0);Qo>=s0;)A0(),Qo-=s0;Bt==="editar"&&IS(),bt.r.render(bt.s,bt.cam),PS(),e<200&&(bh=bh*.95+e*.05,++d0>90&&!window.__fixo&&bh>27&&Ko>.7&&(Ko=Math.max(.7,Ko*.8),d0=0,bh=16,Ko<1&&bt.key.shadow.mapSize.x>1024&&(bt.key.shadow.mapSize.set(1024,1024),bt.key.shadow.map?.dispose(),bt.key.shadow.map=null),qd()))}}var rf,Ia="parado",Ms=!1,f0=0,ur=[],yn=()=>{let n=JSON.stringify(Ch());ur.at(-1)?.s!==n&&ur.push({lado:fe.lado,s:n}),ur.length>40&&ur.shift(),at("desfazer").disabled=!ur.length};function P0(){let n=ur.pop();at("desfazer").disabled=!ur.length,n&&(fe.lado=n.lado,fe[n.lado]=JSON.parse(n.s),Nh(),Ft(),tf(),An())}function IS(){if(ln&&on.modo!=="mover"){let t=al(ln.e);t&&sf(ln.e,t)}Ms&&performance.now()-f0>70&&(Ms=!1,Da(fe.lado),f0=performance.now());let n=rf,e=n.h3;if(n.gt>0)Or(n),e.root.rotation.y=0;else{let t=Ia==="guarda"?E0(n):{...Nt.parado,hipH:.985+Math.sin(Rn*.05)*.002,chestYaw:Math.sin(Rn*.025)*1.2};if(Ia!=="guarda"&&n.def.falta.pernaE&&n.def.falta.pernaD)Wd(n,t);else if(Ia!=="guarda"&&(n.def.falta.pernaE||n.def.falta.pernaD)){let i=n.def.falta.pernaE?"pD":"pE";t[i+"F"]=0,t[i+"L"]*=.35}n.pose=n.pose?zi(n.pose,t,.2):t,e.golpeAtual={},e.pose(n.pose,!1,Rn/60,0)}e.root.position.set(0,-e.floor,0),e.root.rotation.y=0}var Ud={};function Da(n){try{Cn[n].build(fe[n]),Ud[n]=JSON.stringify(fe[n])}catch(e){console.error(e),Ud[n]&&(fe[n]=JSON.parse(Ud[n]),Cn[n].build(fe[n]),setTimeout(Ft)),oi("Essa mudan\xE7a deu erro e foi desfeita.")}}function Nh(n){if(Da(fe.lado),n)for(let e of["p1","p2"])Da(e);Bt==="editar"?ol():(Or(me,!0),Or(Re,!0))}function ol(){rf=Vd(fe.lado,li/2,1),Cn.p1.root.visible=fe.lado==="p1",Cn.p2.root.visible=fe.lado==="p2"}function La(n){n!==Bt&&(Bt=n,jd(),n==="editar"&&ef(!1),document.body.classList.toggle("editando",n==="editar"),at("modo").textContent=n==="editar"?"Voltar \xE0 luta":"Personalizar",n==="editar"?(ol(),Object.assign(tl,Zt),Ai.length=0):(Cn.p1.root.visible=Cn.p2.root.visible=!0,Hi.visible=!1,Ms&&(Ms=!1,Da(fe.lado)),Or(me,!0),Or(Re,!0)))}var p0={corpo:[46,9],rosto:[11.5,0],cabelo:[13,0],roupas:[46,9],extras:[54,9],esculpir:[40,9],geral:[46,9]};function I0(n){let[e,t]=p0[n]||p0.geral,i=Cn[fe.lado].height;Zt.d=e,Zt.y=t||i-1.2,bt.cam.aspect<1.2&&(Zt.d*=1.05)}var ci=()=>{La("editar"),Ms=!0,An()},dr=new Map,Yd=new Po,m0=new Se,Hi=new $e(new es(1,.025,8,48),new yr({color:16638023,depthTest:!1,transparent:!0,opacity:.9}));Hi.renderOrder=99;Hi.visible=!1;var on={modo:"puxar",raio:1.1,forca:.5,espelho:!0},ln=null,wh=0,sl=null,Zd=!1,Nr=null,al=n=>{let e=Pn.getBoundingClientRect();return m0.set((n.clientX-e.left)/e.width*2-1,1-(n.clientY-e.top)/e.height*2),Yd.setFromCamera(m0,bt.cam),Cn[fe.lado].pick(Yd)};function sf(n,e){let t=Cn[fe.lado],i=on.modo==="mover"?1:.05*on.forca,r=null;if(on.modo==="mover"){let s=2*tl.d*Math.tan(bt.cam.fov*Math.PI/360)/Pn.clientHeight;r=new L((n.clientX-ln.x)*s,-(n.clientY-ln.y)*s,0).applyQuaternion(bt.cam.quaternion).applyQuaternion(t.bones.find(a=>a.name===ln.osso).getWorldQuaternion(new pn).invert()),ln.x=n.clientX,ln.y=n.clientY}t.sculpt(Ch(),on.modo==="mover"?ln.v:e.v,on.raio,i,on.modo,r,on.espelho),ln.mexeu=!0}Pn.addEventListener("pointerdown",n=>{if(document.activeElement?.blur?.(),Ph(),Bt==="luta"){ef(!0),On&&Rn-Lh>70&&bs();return}if(dr.set(n.pointerId,[n.clientX,n.clientY]),Pn.setPointerCapture(n.pointerId),ki==="extras"&&dr.size===1){al(n);let e=Cn[fe.lado].pickMembro(Yd);if(e){yn(),sl=e,Nr!==e&&(Nr=e,Ft());return}}if(ki==="esculpir"&&dr.size===1){let e=al(n);e&&(yn(),ln={v:e.v,osso:e.osso,x:n.clientX,y:n.clientY,e:{clientX:n.clientX,clientY:n.clientY}},on.modo!=="mover"&&sf(n,e))}else ln=null});Pn.addEventListener("pointermove",n=>{if(Bt!=="editar")return;if(ki==="esculpir"&&(n.pointerType==="mouse"||ln)){let i=al(n);if(Hi.visible=!!i,i&&(Hi.position.copy(i.ponto),Hi.scale.setScalar(on.raio),Hi.quaternion.copy(bt.cam.quaternion)),ln){on.modo==="mover"?sf(n,i):ln.e={clientX:n.clientX,clientY:n.clientY};return}}if(sl){let i=al(n),r=Ch().membros.find(s=>s.id===sl);if(i&&r){let s=vS(i.osso),a=Cn[fe.lado].bones.find(o=>o.name===s);r.osso=s,r.pos=a.worldToLocal(i.ponto.clone()).toArray().map(o=>+Un(o,-12,12).toFixed(3)),Zd=!0,ci()}return}let e=dr.get(n.pointerId);if(!e)return;if(dr.size===2){dr.set(n.pointerId,[n.clientX,n.clientY]);let[i,r]=[...dr.values()],s=Math.hypot(i[0]-r[0],i[1]-r[1]);wh&&(Zt.d=Un(Zt.d*wh/s,7,220)),wh=s;return}Zt.a-=(n.clientX-e[0])*.009;let t=n.clientY-e[1];n.shiftKey||Zt.d<24?Zt.y=Un(Zt.y+t*Zt.d*.0011,1,24):Zt.b=Un(Zt.b+t*.005,-.25,.9),dr.set(n.pointerId,[n.clientX,n.clientY])});var D0=n=>{dr.delete(n.pointerId),wh=0,ln?.mexeu&&ci(),ln=null,sl&&Zd&&Ft(),sl=null,Zd=!1};Pn.addEventListener("pointerup",D0);Pn.addEventListener("pointercancel",D0);Pn.addEventListener("pointerleave",()=>{Hi.visible=!1});Pn.addEventListener("wheel",n=>{Bt==="editar"&&(n.preventDefault(),Zt.d=Un(Zt.d*(1+n.deltaY*.001),7,220))},{passive:!1});var Ge=(n,e={},...t)=>{let i=document.createElement(n);for(let r in e)r.startsWith("on")?i.addEventListener(r.slice(2),e[r]):r in i&&r!=="list"?i[r]=e[r]:i.setAttribute(r,e[r]);return i.append(...t.filter(r=>r!=null)),i},Ur=(n,e)=>e.split(".").reduce((t,i)=>t?.[i],n),ll=(n,e,t)=>{let i=e.split("."),r=i.pop();i.reduce((s,a)=>s[a]||={},n)[r]=t},Jd=!1,L0=()=>{Jd||(yn(),Jd=!0)},$d=()=>{Jd=!1};function lt(n,e,t,i=-1,r=1,s=ci){fe.exagero&&e.startsWith("d.")&&(i=-4,r=4);let a=Ur(n,e)??0;i=Math.min(i,a),r=Math.max(r,a);let o=Ur(n,e)??0,l=i<0,c=d=>l?(d>0?"+":"")+Math.round(d*100):Math.round(d*100)+"%",h=Ge("output",{},c(o)),u=Ge("input",{type:"range",min:i,max:r,step:.01,value:o,oninput:()=>{L0(),ll(n,e,+u.value),h.textContent=c(+u.value),s()},onchange:$d});return l&&u.addEventListener("dblclick",()=>{u.value=0,u.dispatchEvent(new Event("input")),$d()}),Ge("label",{},Ge("span",{className:"val"},t,h),u)}var Od=(n,e,t)=>{let i={a:n.giro[e]/100};return lt(i,"a",t,-1.8,1.8,()=>{n.giro[e]=Math.round(i.a*100),ci()})},ps=(n,e,t,i=ci)=>Ge("label",{},t,Ge("input",{type:"color",value:Ur(n,e),oninput:r=>{L0(),ll(n,e,r.target.value),i()},onchange:$d})),Xn=(n,e,t,i,r=ci)=>{let s=Ge("select",{onchange:()=>{yn(),ll(n,e,s.value),r()}},...Object.entries(i).map(([a,o])=>new Option(o,a)));return s.value=Ur(n,e),Ge("label",{},t,s)},ms=(n,e,t,i=ci)=>Ge("label",{className:"marca"},Ge("input",{type:"checkbox",checked:!!Ur(n,e),onchange:r=>{yn(),ll(n,e,r.target.checked),i()}}),t),Bd=(n,e,t,i)=>Ge("label",{},t,Ge("input",{type:"number",inputMode:"decimal",step:i,min:jo[e][0],max:jo[e][1],value:Ur(n,e),oninput:r=>{r.target.value!==""&&(ll(n,e,en(r.target.value,Ur(n,e),...jo[e])),tf(),An())},onchange:r=>{r.target.value=Ur(n,e)}})),qn=(...n)=>Ge("div",{className:"g2"},...n),Ei=n=>Ge("h2",{},n),Lr=n=>Ge("p",{className:"dica"},n),ai=(n,e,t="")=>Ge("button",{className:t,onclick:e},n),zd=(n,e,t="perigo")=>{let i=0,r=ai(n,()=>{i?(clearTimeout(i),i=0,r.textContent=n,e()):(r.textContent="Toque de novo",i=setTimeout(()=>{i=0,r.textContent=n},2500))},t);return r},kd=(n,e,...t)=>Ge("details",{open:e},Ge("summary",{},n),...t),DS={geral:"Lutador",corpo:"Corpo",rosto:"Rosto",cabelo:"Pele e cabelo",roupas:"Roupas",extras:"Membros",esculpir:"Esculpir"},ki="geral",_s=null;function Eh(n){yn(),fe[fe.lado]=n,_s=null,Nh(),tf(),An(),Ft()}var g0=()=>ms(fe,"exagero","Sem limites (modo zoeira)",()=>{An(),Ft()}),LS={geral(n){let e=Ge("select",{onchange:()=>{let i=fe.elenco.find(r=>r.id===e.value);i&&Eh(structuredClone(i))}}),t=fe.elenco.some(i=>i.id===n.id);return t||e.append(new Option("(ainda n\xE3o salvo)","")),fe.elenco.forEach(i=>e.append(new Option(i.nome,i.id))),e.value=t?n.id:"",[qn(Ge("label",{},"Lutador salvo",e),Ge("label",{},"Nome",Ge("input",{type:"text",value:n.nome,maxLength:40,autocomplete:"off",oninput:i=>{n.nome=i.target.value,An()}}))),Ge("div",{className:"linha"},ai("Salvar no elenco",()=>{n.nome=n.nome.trim()||"Lutador";let i=fe.elenco.findIndex(r=>r.nome===n.nome);n.id=i>=0?fe.elenco[i].id:Wn("c"),i>=0?fe.elenco[i]=structuredClone(n):fe.elenco.push(structuredClone(n)),An(),Ft(),oi(`"${n.nome}" salvo no elenco`)},"forte"),t?zd("Excluir do elenco",()=>{fe.elenco=fe.elenco.filter(i=>i.id!==n.id),An(),Ft()}):null),Ei("Come\xE7ar do zero"),Ge("div",{className:"linha"},ai("Homem musculoso",()=>Eh(si({musculo:.95,definicao:.9,roupas:[et("Short de luta")]}))),ai("Mulher encorpada",()=>Eh(si({sexo:"f",pele:"f1",musculo:.7,gordura:.62,busto:.35,sobrancelha:"001",cabelo:{tipo:"long01",cor:"#3a2114"},d:{quadril:.5,gluteo:.45,coxaMusculo:.3,cintura:-.25},roupas:[et("Top esportivo"),et("Legging")]}))),ai("Sorteio",()=>Eh(NS()))),Ei("For\xE7a na luta"),Ge("div",{className:"g3"},Bd(n,"speed","Velocidade",.2),Bd(n,"jumpForce","Pulo",.5),Bd(n,"maxHp","Vida m\xE1x.",10)),Ei("Salvar, exportar e importar"),Ge("div",{className:"linha"},ai("Baixar tudo",FS),ai("Abrir arquivo",()=>at("arquivo").click()),zd("Restaurar padr\xF5es",()=>{y0(),ur.length=0,Nh(!0),bs(),Bt==="editar"&&ol(),Ft(),An(),oi("Padr\xF5es restaurados")},"")),Lr("Tudo \xE9 salvo sozinho neste navegador. Baixe o arquivo para guardar uma c\xF3pia ou levar para outro aparelho.")]},corpo(n){let e=fe.exagero;return[g0(),qn(Xn(n,"sexo","Corpo",{m:"Homem",f:"Mulher"},()=>{n.pele=n.sexo+n.pele[1],ci(),Ft()}),Xn(n,"traco","Tra\xE7os",{europeu:"Europeus",africano:"Africanos",asiatico:"Asi\xE1ticos"})),qn(lt(n,"musculo","M\xFAsculos",0,e?2.2:1),lt(n,"definicao","Defini\xE7\xE3o",0,e?4:1.5),lt(n,"gordura","Peso",0,e?2.2:1),lt(n,"altura","Altura",-1,e?4:1),lt(n,"proporcao","Propor\xE7\xE3o atl\xE9tica",0,e?2:1),n.sexo==="f"?lt(n,"busto","Busto"):null),...Mh.corpo.map(([t,i],r)=>kd(t,r===0,qn(...i.map(([s,a])=>lt(n,"d."+s,a))))),Lr("Dois cliques em um controle o devolvem ao zero.")]},rosto(n){return[g0()].concat(Mh.rosto.map(([e,t],i)=>kd(e,i<2,qn(...t.map(([r,s])=>lt(n,"d."+r,s))))))},cabelo(n){return[Ei("Pele"),qn(Xn(n,"pele","Tipo de pele",_0),lt(n,"tom","Mais escura / mais clara"),ps(n,"tinta","Cor por cima"),lt(n,"tintaForca","For\xE7a da cor",0,1),lt(n,"suor","Suor",0,1),Xn(n,"olhos","Olhos",Kd)),Ei("Cabelo e pelos"),qn(Xn(n,"cabelo.tipo","Corte",Id),ps(n,"cabelo.cor","Cor"),lt(n,"cabelo.volume","Volume",0,1),Xn(n,"barba.tipo","Barba",{nenhuma:"Sem barba",rala:"Por fazer",curta:"Curta",media:"M\xE9dia",longa:"Longa"}),Xn(n,"sobrancelha","Sobrancelha",{"001":"Fina","006":"M\xE9dia","010":"Grossa",nenhuma:"Sem"}))]},roupas(n){let e=n.roupas.find(s=>s.id===_s)||n.roupas[0];_s=e?.id;let t=()=>{ci(),Ft()},i=Ge("ul",{className:"pecas"},...n.roupas.map((s,a)=>Ge("li",{className:s===e?"on":""},Ge("button",{className:"nome",onclick:()=>{_s=s.id,Ft()}},Ge("i",{style:`background:${s.cor}`}),Bi[s.tipo].nome),Ge("button",{title:s.oculta?"Vestir":"Tirar",onclick:()=>{yn(),s.oculta=!s.oculta,t()}},s.oculta?"Vestir":"Tirar"),Ge("button",{title:"Colocar por cima",disabled:a===n.roupas.length-1,onclick:()=>{yn(),[n.roupas[a],n.roupas[a+1]]=[n.roupas[a+1],n.roupas[a]],t()}},"\u2193"),Ge("button",{title:"Remover",className:"perigo",onclick:()=>{yn(),n.roupas.splice(a,1),t()}},"\u2715")))),r=[Ei("Pe\xE7as vestidas"),n.roupas.length?i:Lr("Nenhuma pe\xE7a. O lutador fica com a roupa de baixo.")];if(n.roupas.length&&r.push(Lr("Quem est\xE1 mais abaixo na lista fica por cima no corpo.")),e){let s=Bi[e.tipo].casca,a=[];(s||e.tipo==="luvas"||e.tipo==="camiseta")&&a.push(ps(e,"cor","Cor")),(s||e.tipo==="luvas")&&a.push(ps(e,"cor2","Cor da barra e detalhes")),s&&a.push(Xn(e,"estampa","Estampa",{liso:"Lisa",listraLado:"Faixa lateral",listras:"Listras",camuflado:"Camuflado",duas:"Duas cores",raios:"Raios"}),Xn(e,"tecido","Tecido",{algodao:"Algod\xE3o",lycra:"Lycra",cetim:"Cetim",couro:"Couro"})),e.tipo==="malha"&&a.push(lt(e,"manga","Manga",0,1),lt(e,"comprimento","Comprimento",0,1),lt(e,"gola","Decote",0,1),lt(e,"folga","Folga",0,1)),e.tipo==="baixo"&&a.push(lt(e,"comprimento","Comprimento",0,1),lt(e,"cintura","Altura da cintura",0,1),lt(e,"folga","Folga",0,1)),["botas","meias","faixas"].includes(e.tipo)&&a.push(lt(e,"comprimento","Altura",0,1)),e.tipo==="luvas"&&a.push(lt(e,"folga","Tamanho",0,1)),!s&&e.tipo!=="luvas"&&a.push(lt(e,"folga","Folga",0,1)),r.push(Ge("div",{className:"caixa"},Ge("strong",{},Bi[e.tipo].nome),qn(...a),s?ms(e,"semBarra","Sem barra colorida"):null,!s&&!["luvas","camiseta"].includes(e.tipo)?ms(e,"tingir","Tingir",t):null,e.tingir&&!s?ps(e,"cor","Cor da tinta"):null,ai("Duplicar pe\xE7a",()=>{yn();let o={...e,id:Wn("r")};n.roupas.push(o),_s=o.id,t()})))}return r.push(Ei("Adicionar pe\xE7a"),...Ld.map(([s,a],o)=>kd(s,o<2,Ge("div",{className:"linha"},...a.map(([l])=>ai("+ "+l,()=>{if(n.roupas.length>=14)return oi("Limite de 14 pe\xE7as.");yn();let c=et(l);n.roupas.push(c),_s=c.id,t()})))))),r},extras(n){let e=n.membros,t=e.find(h=>h.id===Nr)||e[0],i=()=>{ci(),Ft()};Nr=t?.id;let r=h=>Aa[h.tipo][0],s=(h,u,d)=>Xn(n.falta,h,u,d,()=>{n.falta[h]=+n.falta[h],i()}),a=h=>{if(e.length>=16)return oi("Limite de 16 membros.");yn();let u=e.filter(p=>p.tipo===h&&p.lado==="e").length,d=cr(h,u>e.filter(p=>p.tipo===h&&p.lado==="d").length?"d":"e"),f=e.filter(p=>p.tipo===h&&p.lado===d.lado).length;f&&(["braco","asa"].includes(h)?d.pos[1]-=.75*f:d.pos[2]-=.5*f),e.push(d),Nr=d.id,i()},o=[Ei("Adicionar um membro"),Ge("div",{className:"linha"},...Object.keys(Aa).map(h=>ai("+ "+Aa[h][0],()=>a(h))))];if(e.length&&o.push(Lr("Arraste o membro na tela para grudar em outro lugar do corpo."),Ge("ul",{className:"pecas"},...e.map((h,u)=>Ge("li",{className:h===t?"on":""},Ge("button",{className:"nome",onclick:()=>{Nr=h.id,Ft()}},`${u+1}. ${r(h)}`),Ge("button",{className:"perigo",title:"Remover",onclick:()=>{yn(),e.splice(u,1),i()}},"\u2715"))))),t){let h=["braco","perna","cabeca"].includes(t.tipo);o.push(Ge("div",{className:"caixa"},Ge("strong",{},r(t)),qn(lt(t,"tam","Tamanho",.1,5),h?null:lt(t,"compr","Comprimento",.2,5),Xn(t,"osso","Preso em",Rh),Xn(t,"golpe","Usar no golpe",{none:"Nenhum",punch:"Golpe 1 (J)",extra:"Golpe 2 (K)",special:"Especial (L)"}),["bola","cauda"].includes(t.tipo)||t.tipo==="cabeca"?null:Xn(t,"lado","Lado",{e:"Esquerdo",d:"Direito"}),lt(t,"pos.0","Para o lado",-6,6),lt(t,"pos.1","Para cima",-6,6),lt(t,"pos.2","Para a frente",-6,6),Od(t,0,"Inclinar"),Od(t,1,"Virar"),Od(t,2,"Tombar"),!h||t.pintar?ps(t,"cor","Cor"):null),h?ms(t,"pintar","Pintar de outra cor",i):null,t.tipo==="braco"?ms(t,"aberta","M\xE3o aberta"):null,Ge("div",{className:"linha"},ai("Duplicar",()=>{if(e.length>=16)return oi("Limite de 16 membros.");yn();let u={...structuredClone(t),id:Wn("m")};u.pos[1]-=.6,e.push(u),Nr=u.id,i()}),ai("Copiar para o outro lado",()=>{if(e.length>=16)return oi("Limite de 16 membros.");yn();let u={...structuredClone(t),id:Wn("m"),lado:t.lado==="e"?"d":"e",osso:t.osso.replace(/_([lr])$/,(d,f)=>f==="l"?"_r":"_l")};u.pos[0]*=-1,u.giro[1]*=-1,u.giro[2]*=-1,e.push(u),Nr=u.id,i()}))))}let l={0:"Inteiro",1:"Sem antebra\xE7o",2:"Sem o bra\xE7o todo"},c={0:"Inteira",1:"Sem canela",2:"Sem a perna toda"};return o.push(Ei("Partes originais do corpo"),qn(s("bracoE","Bra\xE7o esquerdo",l),s("bracoD","Bra\xE7o direito",l),s("pernaE","Perna esquerda",c),s("pernaD","Perna direita",c),s("cabeca","Cabe\xE7a",{0:"Com cabe\xE7a",1:"Sem cabe\xE7a"})),Ei("Tamanho de cada parte"),qn(...[["cabeca","Cabe\xE7a"],["cabecaCompr","Cabe\xE7a comprida"],["bracoE","Bra\xE7o esquerdo"],["bracoD","Bra\xE7o direito"],["maos","M\xE3os"],["pes","P\xE9s"]].map(([h,u])=>lt(n,"esc."+h,u,...Hd[h]))),Ei("Garras nos dedos"),ms(n,"extras.garras","Garras",i)),n.extras.garras&&o.push(qn(ps(n,"extras.cor","Cor"),lt(n,"extras.tamanho","Tamanho",.3,5))),o},esculpir(n){let e=()=>{},t=Object.keys(n.escultura||{}).length;return[Lr("Segure ou arraste em cima do corpo para esculpir: enquanto segurar, continua. Arraste fora dele para girar. Use a roda do mouse ou dois dedos para aproximar."),Ge("div",{className:"seg4"},...Object.entries({puxar:"Puxar",afundar:"Afundar",alisar:"Alisar",mover:"Mover"}).map(([i,r])=>Ge("button",{"aria-pressed":on.modo===i,onclick:()=>{on.modo=i,Ft()}},r))),Lr({puxar:"Puxar: faz a pele crescer para fora.",afundar:"Afundar: empurra a pele para dentro.",alisar:"Alisar: suaviza pontas, dobras e calombos, sem criar volume.",mover:"Mover: agarra a regi\xE3o e leva para onde voc\xEA arrastar."}[on.modo]),qn(lt(on,"raio","Tamanho do pincel",.2,10,e),lt(on,"forca","For\xE7a",.05,10,e)),ms(on,"espelho","Esculpir os dois lados iguais",e),Ge("div",{className:"linha"},t?zd("Apagar escultura",()=>{yn(),n.escultura={},ci(),Ft()}):null),Lr("A escultura n\xE3o age na regi\xE3o da virilha.")]}};function Ft(){document.querySelectorAll("[data-lado]").forEach(i=>i.setAttribute("aria-pressed",i.dataset.lado===fe.lado)),at("abas").replaceChildren(...Object.entries(DS).map(([i,r])=>Ge("button",{role:"tab","aria-selected":i===ki,onclick:()=>{ki=i,Hi.visible=!1,i!=="geral"&&La("editar"),I0(i),Ft()}},r)));let n=at("pagina"),e=[...n.querySelectorAll("details")].map(i=>[i.firstChild.textContent,i.open]),t=n.dataset.aba===ki;n.replaceChildren(...LS[ki](Ch()).filter(Boolean)),n.dataset.aba=ki,t&&n.querySelectorAll("details").forEach(i=>{let r=e.find(s=>s[0]===i.firstChild.textContent);r&&(i.open=r[1])})}function NS(){let n=Math.random,e=o=>o[n()*o.length|0],t=n()<.5,i=()=>"#"+new Pe().setHSL(n(),.65,.3+n()*.2).getHexString(),r=1+(n()*5|0),s=t?["bob01","bob02","ponytail01","braid01","long01","afro01"]:["short01","short02","short03","short04","afro01","careca","raspado"],a={};return Dd.forEach(o=>{n()<.6&&o!=="orelhaPonta"&&o!=="barriga"&&(a[o]=+((n()-.5)*.9).toFixed(2))}),si({nome:e(t?["Iara","Rita","Lia","Joana","Nara","Yumi"]:["Caio","Tito","Igor","Otto","Davi","Kenji"]),sexo:t?"f":"m",traco:r>3?"africano":e(["europeu","asiatico","europeu"]),pele:(t?"f":"m")+r,tom:(n()-.6)*.4,musculo:.45+n()*.55,definicao:.3+n(),gordura:.3+n()*.45,altura:n()*1.4-.7,busto:t?n()*.6:0,d:a,olhos:e(Object.keys(Kd)),cabelo:{tipo:e(s),cor:e(["#17100d","#2a1a12","#5a3218","#8a5a2b","#7a1f12"])},barba:{tipo:t?"nenhuma":e(["nenhuma","rala","curta","media"])},sobrancelha:t?"001":"006",roupas:[et(e(["Short de luta","Bermuda","Legging","Short curto","Cal\xE7a"]),{cor:i(),cor2:i()}),t||n()<.4?et(e(["Top esportivo","Regata","Camisa justa"]),{cor:i(),cor2:i()}):null,et(e(["Luvas de boxe","Luvas de MMA","Faixas nas m\xE3os"])),n()<.6?et(e(["Botas de luta","Caneleiras","Joelheiras"])):null].filter(Boolean)})}function FS(){let n=Ge("a",{href:URL.createObjectURL(new Blob([JSON.stringify({versao:3,elenco:fe.elenco,p1:fe.p1,p2:fe.p2})],{type:"application/json"})),download:"lutadores.json"});n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),2e3)}at("arquivo").addEventListener("change",async n=>{let e=n.target.files[0];if(n.target.value="",!e)return;let t;try{t=JSON.parse(await e.text())}catch{return oi("Arquivo inv\xE1lido.")}let i=t?.elenco||t?.roster||[],r=(Array.isArray(i)?i:[]).map(Fr).filter(Boolean),s=Fr(t?.p1||t?.p1Def),a=Fr(t?.p2||t?.p2Def);if(!s&&!a&&!r.length)return oi("Nenhum lutador encontrado no arquivo.");s&&(fe.p1=s),a&&(fe.p2=a),r.length&&(fe.elenco=r),ur.length=0,Nh(!0),bs(),Bt==="editar"&&ol(),Ft(),An(),oi("Lutadores importados")});at("modo").addEventListener("click",n=>{n.currentTarget.blur(),La(Bt==="editar"?"luta":"editar")});at("reiniciar").addEventListener("click",n=>{n.currentTarget.blur(),Ph(),bs()});at("desfazer").addEventListener("click",P0);at("pose").addEventListener("click",n=>{Ia=Ia==="parado"?"guarda":"parado",n.currentTarget.textContent=Ia==="parado"?"Ver em guarda":"Ver parado"});document.querySelectorAll("[data-testa]").forEach(n=>n.addEventListener("click",()=>Ih(n.dataset.testa)));document.querySelectorAll("[data-lado]").forEach(n=>n.addEventListener("click",()=>{if(fe.lado=n.dataset.lado,_s=null,Bt==="editar"){if(Ms){Ms=!1;for(let e of["p1","p2"])Da(e)}ol()}Ft(),An()}));var N0=()=>{at("som").textContent=fe.som?"Som ligado":"Som desligado"};at("som").addEventListener("click",n=>{n.currentTarget.blur(),fe.som=!fe.som,N0(),Ph(),An()});var F0=()=>{at("sangue").textContent=fe.sangue?"Sangue ligado":"Sangue desligado"};at("sangue").addEventListener("click",n=>{n.currentTarget.blur(),fe.sangue=!fe.sangue,fe.sangue||bt.limpa(),F0(),An()});at("nivel").addEventListener("change",n=>{fe.nivel=n.target.value,n.target.blur(),An()});var Ca=Ss&&parent.__convite||null;Ca&&(at("instalar").hidden=!1);(Ss?parent:window).addEventListener("beforeinstallprompt",n=>{n.preventDefault(),Ca=n,at("instalar").hidden=!1});at("instalar").addEventListener("click",async()=>{Ca&&(Ca.prompt(),await Ca.userChoice,Ca=null,at("instalar").hidden=!0,Ss&&(parent.__convite=null))});Ss&&(at("trocar-jogo").hidden=!1,at("trocar-jogo").addEventListener("click",()=>parent.__trocaJogo("tiro")));window.__ativo=n=>{window.__oculto=!n,jd(),n||(Gd=!1),n&&(Ah=performance.now(),Qo=0,M0()&&ki==="geral"&&Ft())};!Ss&&"serviceWorker"in navigator&&location.protocol.startsWith("http")&&navigator.serviceWorker.register(location.pathname.includes("/luta/")?"../service-worker.js":"./service-worker.js").catch(()=>{});function US(){try{bt=n0(Pn)}catch{at("carga").textContent="Este aparelho ou navegador n\xE3o consegue mostrar 3D (WebGL desligado). Tente no Chrome atualizado.";return}SS(),M0(),bt.s.add(Hi);for(let n of["p1","p2"])Cn[n]=new _h,bt.s.add(Cn[n].root),Da(n);at("nivel").value=fe.nivel,N0(),F0(),qd(),new ResizeObserver(qd).observe(Pn),bs(),Ft(),at("desfazer").disabled=!0,at("carga").remove(),document.body.classList.add("pronto"),Ah=performance.now(),requestAnimationFrame(C0),Ss&&parent.__pronto?.("luta")}window.__jogo={st:fe,gente:Cn,aperta:Ih,keys:Yn,toque:yt,RIVAL:nl,IA:Ct,get quadro(){return Rn},get cam(){return bt.cam},orb:Zt,passo:A0,setModo:La,painel:Ft,bate:vs,muda:ci,limpa:Fr,migra:Qd,reinicia:bs,get p1(){return me},get p2(){return Re},get venceu(){return On},aba(n){ki=n,La("editar"),I0(n),Ft()}};requestAnimationFrame(()=>setTimeout(US,30));})();
