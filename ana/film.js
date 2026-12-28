var N0=0,Od=1,k0=2;var Wl=1,U0=2,Oo=3,ss=0,jn=1,as=2,La=0,Bo=1,Bd=2,zd=3,Vd=4,Js=5;var Da=100,O0=101,B0=102,z0=103,V0=104,Qs=200,yr=201,H0=202,G0=203,Xl=204,ql=205,W0=206,X0=207,q0=208,Y0=209,Z0=210,$0=211,K0=212,J0=213,Q0=214,bu=0,Eu=1,Tu=2,wo=3,wu=4,Au=5,Ru=6,Cu=7,Hd=0,j0=1,tg=2,Mr=0,Gd=1,Wd=2,Xd=3,qd=4,Yd=5,Zd=6,$d=7;var Kd=300,Ts=301,js=302,Yl=303,Zl=304,Ao=1e3,jr=1001,Pu=1002,pn=1003,eh=1004;var Jd=1005;var yn=1006,eg=1007;var Pi=1008;var sr=1009,Qd=1010,jd=1011,zo=1012,nh=1013,ar=1014,Sr=1015,Ii=1016,ih=1017,rh=1018,Fa=1020,tp=35902,ep=35899,np=1021,ip=1022,Wr=1023,es=1026,os=1027,rp=1028,sh=1029,ta=1030,ah=1031;var oh=1033,$l=33776,Kl=33777,Jl=33778,Ql=33779,lh=35840,ch=35841,uh=35842,hh=35843,fh=36196,dh=37492,ph=37496,mh=37488,gh=37489,jl=37490,_h=37491,xh=37808,vh=37809,yh=37810,Mh=37811,Sh=37812,bh=37813,Eh=37814,Th=37815,wh=37816,Ah=37817,Rh=37818,Ch=37819,Ph=37820,Ih=37821,Lh=36492,Dh=36494,Fh=36495,Nh=36283,kh=36284,tc=36285,Uh=36286;var bl=2300,Iu=2301,Mu=2302,Ad=2303,Rd=2400,Cd=2401,Pd=2402;var ng=3200;var sp=0,ig=1,ws="",Vn="srgb",El="srgb-linear",Tl="linear",Fe="srgb";var Su=7680;var rg=519,sg=512,ag=513,og=514,ap=515,lg=516,cg=517,op=518,lp=519,ug=35044;var cp="300 es",xr=2e3,wl=2001;function bx(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}var Ex={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ex.Float16Array=Float16Array);function Tx(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Al(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function hg(){let r=Al("canvas");return r.style.display="block",r}var n0={},Ro=null;function up(...r){let t="THREE."+r.shift();Ro?Ro("log",t,...r):console.log(t,...r)}function fg(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function te(...r){r=fg(r);let t="THREE."+r.shift();if(Ro)Ro("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function Kt(...r){r=fg(r);let t="THREE."+r.shift();if(Ro)Ro("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function ts(...r){let t=r.join(" ");t in n0||(n0[t]=!0,te(...r))}function dg(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var pg={[bu]:bu,[Tu]:Ru,[wu]:wu,[wo]:Au,[Eu]:Eu,[Ru]:Tu,[Cu]:Cu,[Au]:wo},ns=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}},gi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var id=Math.PI/180,Lu=180/Math.PI;function ec(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gi[r&255]+gi[r>>8&255]+gi[r>>16&255]+gi[r>>24&255]+"-"+gi[t&255]+gi[t>>8&255]+"-"+gi[t>>16&15|64]+gi[t>>24&255]+"-"+gi[e&63|128]+gi[e>>8&255]+"-"+gi[e>>16&255]+gi[e>>24&255]+gi[n&255]+gi[n>>8&255]+gi[n>>16&255]+gi[n>>24&255]).toLowerCase()}function Se(r,t,e){return Math.max(t,Math.min(e,r))}function wx(r,t){return(r%t+t)%t}function rd(r,t,e){return(1-e)*r+e*t}function Oh(r){return Math.pow(2,Math.floor(Math.log2(r)))}function hp(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ax(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=hp(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function Rx(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=hp(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}var ne=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},is=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],f=n[i+3],h=s[a+0],d=s[a+1],p=s[a+2],x=s[a+3];if(f!==x||l!==h||c!==d||u!==p){let m=l*h+c*d+u*p+f*x;m<0&&(h=-h,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),b=Math.sin(v);g=Math.sin(g*v)/b,o=Math.sin(o*v)/b,l=l*g+h*o,c=c*g+d*o,u=u*g+p*o,f=f*g+x*o}else{l=l*g+h*o,c=c*g+d*o,u=u*g+p*o,f=f*g+x*o;let v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],f=s[a],h=s[a+1],d=s[a+2],p=s[a+3];return t[e]=o*p+u*f+l*d-c*h,t[e+1]=l*p+u*h+c*f-o*d,t[e+2]=c*p+u*d+o*h-l*f,t[e+3]=u*p-o*f-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),f=o(s/2),h=l(n/2),d=l(i/2),p=l(s/2);switch(a){case"XYZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"YZX":this._x=h*u*f+c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f-h*d*p;break;case"XZY":this._x=h*u*f-c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f+h*d*p;break;default:te("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=n+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(a-i)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(s+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(s-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-i)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+i*c-s*l,this._y=i*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(i0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(i0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),u=2*(o*e-s*i),f=2*(s*n-a*e);return this.x=e+l*c+a*f-o*u,this.y=n+l*u+o*c-s*f,this.z=i+l*f+s*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return sd.copy(this).projectOnVector(t),this.sub(sd)}reflect(t){return this.sub(sd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sd=new K,i0=new is,re=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c)}set(t,e,n,i,s,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=i,u[2]=o,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],p=n[8],x=i[0],m=i[3],g=i[6],v=i[1],b=i[4],M=i[7],T=i[2],E=i[5],_=i[8];return s[0]=a*x+o*v+l*T,s[3]=a*m+o*b+l*E,s[6]=a*g+o*M+l*_,s[1]=c*x+u*v+f*T,s[4]=c*m+u*b+f*E,s[7]=c*g+u*M+f*_,s[2]=h*x+d*v+p*T,s[5]=h*m+d*b+p*E,s[8]=h*g+d*M+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*s*u+n*o*l+i*s*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,h=o*l-u*s,d=c*s-a*l,p=e*f+n*h+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(i*c-u*n)*x,t[2]=(o*n-i*a)*x,t[3]=h*x,t[4]=(u*e-i*l)*x,t[5]=(i*s-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ts("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ad.makeScale(t,e)),this}rotate(t){return ts("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ad.makeRotation(-t)),this}translate(t,e){return ts("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ad.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ad=new re,r0=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),s0=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cx(){let r={enabled:!0,workingColorSpace:El,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Fe&&(i.r=bs(i.r),i.g=bs(i.g),i.b=bs(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Fe&&(i.r=To(i.r),i.g=To(i.g),i.b=To(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ws?Tl:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[El]:{primaries:t,whitePoint:n,transfer:Tl,toXYZ:r0,fromXYZ:s0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Vn},outputColorSpaceConfig:{drawingBufferColorSpace:Vn}},[Vn]:{primaries:t,whitePoint:n,transfer:Fe,toXYZ:r0,fromXYZ:s0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Vn}}}),r}var Me=Cx();function bs(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function To(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var ho,Du=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ho===void 0&&(ho=Al("canvas")),ho.width=t.width,ho.height=t.height;let i=ho.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=ho}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Al("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=bs(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(bs(e[n]/255)*255):e[n]=bs(e[n]);return{data:e,width:t.width,height:t.height}}else return te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Px=0,Co=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Px++}),this.uuid=ec(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(od(i[a].image)):s.push(od(i[a]))}else s=od(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function od(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Du.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(te("Texture: Unable to serialize Texture."),{})}var Ix=0,ld=new K,Jn=class r extends ns{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=jr,i=jr,s=yn,a=Pi,o=Wr,l=sr,c=r.DEFAULT_ANISOTROPY,u=ws){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ix++}),this.uuid=ec(),this.name="",this.source=new Co(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ld).x}get height(){return this.source.getSize(ld).y}get depth(){return this.source.getSize(ld).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){te(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ao:t.x=t.x-Math.floor(t.x);break;case jr:t.x=t.x<0?0:1;break;case Pu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ao:t.y=t.y-Math.floor(t.y);break;case jr:t.y=t.y<0?0:1;break;case Pu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Jn.DEFAULT_IMAGE=null;Jn.DEFAULT_MAPPING=Kd;Jn.DEFAULT_ANISOTROPY=1;var we=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Se(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,M=(d+1)/2,T=(g+1)/2,E=(u+h)/4,_=(f+x)/4,S=(p+m)/4;return b>M&&b>T?b<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(b),i=E/n,s=_/n):M>T?M<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),n=E/i,s=S/i):T<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(T),n=_/s,i=S/s),this.set(n,i,s,e),this}let v=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(f-x)/v,this.z=(h-u)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this.w=Se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this.w=Se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fu=class extends ns{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Jn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Co(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qn=class extends Fu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Rl=class extends Jn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=pn,this.minFilter=pn,this.wrapR=jr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nu=class extends Jn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=pn,this.minFilter=pn,this.wrapR=jr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ie=class r{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,a,o,l,c,u,f,h,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c,u,f,h,d,p,x,m)}set(t,e,n,i,s,a,o,l,c,u,f,h,d,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=h,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/fo.setFromMatrixColumn(t,0).length(),s=1/fo.setFromMatrixColumn(t,1).length(),a=1/fo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let h=a*u,d=a*f,p=o*u,x=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=h-x*c,e[9]=-o*l,e[2]=x-h*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,d=l*f,p=c*u,x=c*f;e[0]=h+x*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=d*o-p,e[6]=x+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,d=l*f,p=c*u,x=c*f;e[0]=h-x*o,e[4]=-a*f,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*u,e[9]=x-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,d=a*f,p=o*u,x=o*f;e[0]=l*u,e[4]=p*c-d,e[8]=h*c+x,e[1]=l*f,e[5]=x*c+h,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*u,e[4]=x-h*f,e[8]=p*f+d,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*f+p,e[10]=h-x*f}else if(t.order==="XZY"){let h=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+x,e[5]=a*u,e[9]=d*f-p,e[2]=p*f-d,e[6]=o*u,e[10]=x*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Lx,t,Dx)}lookAt(t,e,n){let i=this.elements;return tr.subVectors(t,e),tr.lengthSq()===0&&(tr.z=1),tr.normalize(),Vs.crossVectors(n,tr),Vs.lengthSq()===0&&(Math.abs(n.z)===1?tr.x+=1e-4:tr.z+=1e-4,tr.normalize(),Vs.crossVectors(n,tr)),Vs.normalize(),Wc.crossVectors(tr,Vs),i[0]=Vs.x,i[4]=Wc.x,i[8]=tr.x,i[1]=Vs.y,i[5]=Wc.y,i[9]=tr.y,i[2]=Vs.z,i[6]=Wc.z,i[10]=tr.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],v=n[3],b=n[7],M=n[11],T=n[15],E=i[0],_=i[4],S=i[8],A=i[12],y=i[1],D=i[5],L=i[9],F=i[13],U=i[2],V=i[6],q=i[10],N=i[14],X=i[3],W=i[7],I=i[11],lt=i[15];return s[0]=a*E+o*y+l*U+c*X,s[4]=a*_+o*D+l*V+c*W,s[8]=a*S+o*L+l*q+c*I,s[12]=a*A+o*F+l*N+c*lt,s[1]=u*E+f*y+h*U+d*X,s[5]=u*_+f*D+h*V+d*W,s[9]=u*S+f*L+h*q+d*I,s[13]=u*A+f*F+h*N+d*lt,s[2]=p*E+x*y+m*U+g*X,s[6]=p*_+x*D+m*V+g*W,s[10]=p*S+x*L+m*q+g*I,s[14]=p*A+x*F+m*N+g*lt,s[3]=v*E+b*y+M*U+T*X,s[7]=v*_+b*D+M*V+T*W,s[11]=v*S+b*L+M*q+T*I,s[15]=v*A+b*F+M*N+T*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15],v=l*d-c*h,b=o*d-c*f,M=o*h-l*f,T=a*d-c*u,E=a*h-l*u,_=a*f-o*u;return e*(x*v-m*b+g*M)-n*(p*v-m*T+g*E)+i*(p*b-x*T+g*_)-s*(p*M-x*E+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(s*u-o*l)+i*(s*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],v=e*o-n*a,b=e*l-i*a,M=e*c-s*a,T=n*l-i*o,E=n*c-s*o,_=i*c-s*l,S=u*x-f*p,A=u*m-h*p,y=u*g-d*p,D=f*m-h*x,L=f*g-d*x,F=h*g-d*m,U=v*F-b*L+M*D+T*y-E*A+_*S;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/U;return t[0]=(o*F-l*L+c*D)*V,t[1]=(i*L-n*F-s*D)*V,t[2]=(x*_-m*E+g*T)*V,t[3]=(h*E-f*_-d*T)*V,t[4]=(l*y-a*F-c*A)*V,t[5]=(e*F-i*y+s*A)*V,t[6]=(m*M-p*_-g*b)*V,t[7]=(u*_-h*M+d*b)*V,t[8]=(a*L-o*y+c*S)*V,t[9]=(n*y-e*L-s*S)*V,t[10]=(p*E-x*M+g*v)*V,t[11]=(f*M-u*E-d*v)*V,t[12]=(o*A-a*D-l*S)*V,t[13]=(e*D-n*A+i*S)*V,t[14]=(x*b-p*T-m*v)*V,t[15]=(u*T-f*b+h*v)*V,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,u=a+a,f=o+o,h=s*c,d=s*u,p=s*f,x=a*u,m=a*f,g=o*f,v=l*c,b=l*u,M=l*f,T=n.x,E=n.y,_=n.z;return i[0]=(1-(x+g))*T,i[1]=(d+M)*T,i[2]=(p-b)*T,i[3]=0,i[4]=(d-M)*E,i[5]=(1-(h+g))*E,i[6]=(m+v)*E,i[7]=0,i[8]=(p+b)*_,i[9]=(m-v)*_,i[10]=(1-(h+x))*_,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let a=fo.set(i[0],i[1],i[2]).length(),o=fo.set(i[4],i[5],i[6]).length(),l=fo.set(i[8],i[9],i[10]).length();s<0&&(a=-a),Or.copy(this);let c=1/a,u=1/o,f=1/l;return Or.elements[0]*=c,Or.elements[1]*=c,Or.elements[2]*=c,Or.elements[4]*=u,Or.elements[5]*=u,Or.elements[6]*=u,Or.elements[8]*=f,Or.elements[9]*=f,Or.elements[10]*=f,e.setFromRotationMatrix(Or),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,s,a,o=xr,l=!1){let c=this.elements,u=2*s/(e-t),f=2*s/(n-i),h=(e+t)/(e-t),d=(n+i)/(n-i),p,x;if(l)p=s/(a-s),x=a*s/(a-s);else if(o===xr)p=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===wl)p=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=xr,l=!1){let c=this.elements,u=2/(e-t),f=2/(n-i),h=-(e+t)/(e-t),d=-(n+i)/(n-i),p,x;if(l)p=1/(a-s),x=a/(a-s);else if(o===xr)p=-2/(a-s),x=-(a+s)/(a-s);else if(o===wl)p=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},fo=new K,Or=new Ie,Lx=new K(0,0,0),Dx=new K(1,1,1),Vs=new K,Wc=new K,tr=new K,a0=new Ie,o0=new is,rs=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],f=i[2],h=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Se(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return a0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(a0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return o0.setFromEuler(this),this.setFromQuaternion(o0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rs.DEFAULT_ORDER="XYZ";var Po=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Fx=0,l0=new K,po=new is,xs=new Ie,Xc=new K,_l=new K,Nx=new K,kx=new is,c0=new K(1,0,0),u0=new K(0,1,0),h0=new K(0,0,1),f0={type:"added"},Ux={type:"removed"},mo={type:"childadded",child:null},cd={type:"childremoved",child:null},ud=!0,hd=!0,vr=class r extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fx++}),this.uuid=ec(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new K,e=new rs,n=new is,i=new K(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ie},normalMatrix:{value:new re}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=ud,this.matrixWorldAutoUpdate=hd,this.matrixWorldNeedsUpdate=!1,this.layers=new Po,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return po.setFromAxisAngle(t,e),this.quaternion.multiply(po),this}rotateOnWorldAxis(t,e){return po.setFromAxisAngle(t,e),this.quaternion.premultiply(po),this}rotateX(t){return this.rotateOnAxis(c0,t)}rotateY(t){return this.rotateOnAxis(u0,t)}rotateZ(t){return this.rotateOnAxis(h0,t)}translateOnAxis(t,e){return l0.copy(t).applyQuaternion(this.quaternion),this.position.add(l0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(c0,t)}translateY(t){return this.translateOnAxis(u0,t)}translateZ(t){return this.translateOnAxis(h0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Xc.copy(t):Xc.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),_l.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xs.lookAt(_l,Xc,this.up):xs.lookAt(Xc,_l,this.up),this.quaternion.setFromRotationMatrix(xs),i&&(xs.extractRotation(i.matrixWorld),po.setFromRotationMatrix(xs),this.quaternion.premultiply(po.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(f0),mo.child=t,this.dispatchEvent(mo),mo.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ux),cd.child=t,this.dispatchEvent(cd),cd.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xs.multiply(t.parent.matrixWorld)),t.applyMatrix4(xs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(f0),mo.child=t,this.dispatchEvent(mo),mo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_l,t,Nx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_l,kx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),h=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ts('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ud}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ts('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ud=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ts('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ts('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hd=t}};vr.DEFAULT_UP=new K(0,1,0);var ir=class extends vr{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ox={type:"move"},Io=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ir,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ir,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ir,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ox)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ir;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},mg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Br={h:0,s:0,l:0},Sa={h:0,s:0,l:0};function fd(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var Jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Me.workingColorSpace){if(t=wx(t,1),e=Se(e,0,1),n=Se(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=fd(a,s,t+1/3),this.g=fd(a,s,t),this.b=fd(a,s,t-1/3)}return Me.colorSpaceToWorking(this,i),this}setStyle(t,e=Vn){function n(s){s!==void 0&&parseFloat(s)<1&&te("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:te("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Vn){let n=mg[t.toLowerCase()];return n!==void 0?this.setHex(n,e):te("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bs(t.r),this.g=bs(t.g),this.b=bs(t.b),this}copyLinearToSRGB(t){return this.r=To(t.r),this.g=To(t.g),this.b=To(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Vn){return Me.workingToColorSpace(_i.copy(this),t),Math.round(Se(_i.r*255,0,255))*65536+Math.round(Se(_i.g*255,0,255))*256+Math.round(Se(_i.b*255,0,255))}getHexString(t=Vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(_i.copy(this),e);let n=_i.r,i=_i.g,s=_i.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(i-s)/f+(i<s?6:0);break;case i:l=(s-n)/f+2;break;case s:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(_i.copy(this),e),t.r=_i.r,t.g=_i.g,t.b=_i.b,t}getStyle(t=Vn){Me.workingToColorSpace(_i.copy(this),t);let e=_i.r,n=_i.g,i=_i.b;return t!==Vn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Br),this.setHSL(Br.h+t,Br.s+e,Br.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Br),t.getHSL(Sa),Br.s===0&&(Br.h=Sa.h),Sa.s===0&&(Sa.h=Br.h);let n=rd(Br.h,Sa.h,e),i=rd(Br.s,Sa.s,e),s=rd(Br.l,Sa.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_i=new Jt;Jt.NAMES=mg;var Aa=class extends vr{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rs,this.environmentIntensity=1,this.environmentRotation=new rs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},zr=new K,vs=new K,dd=new K,ys=new K,go=new K,_o=new K,d0=new K,pd=new K,md=new K,gd=new K,_d=new we,xd=new we,vd=new we,Cl=class r{constructor(t=new K,e=new K,n=new K){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),zr.subVectors(t,e),i.cross(zr);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){zr.subVectors(i,e),vs.subVectors(n,e),dd.subVectors(t,e);let a=zr.dot(zr),o=zr.dot(vs),l=zr.dot(dd),c=vs.dot(vs),u=vs.dot(dd),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;let h=1/f,d=(c*l-o*u)*h,p=(a*u-o*l)*h;return s.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ys)===null?!1:ys.x>=0&&ys.y>=0&&ys.x+ys.y<=1}static getInterpolation(t,e,n,i,s,a,o,l){return this.getBarycoord(t,e,n,i,ys)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ys.x),l.addScaledVector(a,ys.y),l.addScaledVector(o,ys.z),l)}static getInterpolatedAttribute(t,e,n,i,s,a){return _d.setScalar(0),xd.setScalar(0),vd.setScalar(0),_d.fromBufferAttribute(t,e),xd.fromBufferAttribute(t,n),vd.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(_d,s.x),a.addScaledVector(xd,s.y),a.addScaledVector(vd,s.z),a}static isFrontFacing(t,e,n,i){return zr.subVectors(n,e),vs.subVectors(t,e),zr.cross(vs).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zr.subVectors(this.c,this.b),vs.subVectors(this.a,this.b),zr.cross(vs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,a,o;go.subVectors(i,n),_o.subVectors(s,n),pd.subVectors(t,n);let l=go.dot(pd),c=_o.dot(pd);if(l<=0&&c<=0)return e.copy(n);md.subVectors(t,i);let u=go.dot(md),f=_o.dot(md);if(u>=0&&f<=u)return e.copy(i);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(go,a);gd.subVectors(t,s);let d=go.dot(gd),p=_o.dot(gd);if(p>=0&&d<=p)return e.copy(s);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(_o,o);let m=u*p-d*f;if(m<=0&&f-u>=0&&d-p>=0)return d0.subVectors(s,i),o=(f-u)/(f-u+(d-p)),e.copy(i).addScaledVector(d0,o);let g=1/(m+x+h);return a=x*g,o=h*g,e.copy(n).addScaledVector(go,a).addScaledVector(_o,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Xs=class{constructor(t=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Vr.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Vr.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Vr.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Vr):Vr.fromBufferAttribute(s,a),Vr.applyMatrix4(t.matrixWorld),this.expandByPoint(Vr);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qc.copy(n.boundingBox)),qc.applyMatrix4(t.matrixWorld),this.union(qc)}let i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Vr),Vr.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(xl),Yc.subVectors(this.max,xl),xo.subVectors(t.a,xl),vo.subVectors(t.b,xl),yo.subVectors(t.c,xl),!yd(Bx,xo,vo,yo,Yc)))return!1;Hs.subVectors(vo,xo),Gs.subVectors(yo,vo),ba.subVectors(xo,yo);let e=[0,-Hs.z,Hs.y,0,-Gs.z,Gs.y,0,-ba.z,ba.y,Hs.z,0,-Hs.x,Gs.z,0,-Gs.x,ba.z,0,-ba.x,-Hs.y,Hs.x,0,-Gs.y,Gs.x,0,-ba.y,ba.x,0];return yd(e,xo,vo,yo,Yc)?(Zc.crossVectors(Hs,Gs),e=[Zc.x,Zc.y,Zc.z],yd(e,xo,vo,yo,Yc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vr).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vr).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ms),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ms=[new K,new K,new K,new K,new K,new K,new K,new K],Vr=new K,qc=new Xs,xo=new K,vo=new K,yo=new K,Hs=new K,Gs=new K,ba=new K,xl=new K,Yc=new K,Zc=new K,Ea=new K,Bx=[1,0,0,0,1,0,0,0,1];function yd(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Ea.fromArray(r,s);let o=i.x*Math.abs(Ea.x)+i.y*Math.abs(Ea.y)+i.z*Math.abs(Ea.z),l=t.dot(Ea),c=e.dot(Ea),u=n.dot(Ea);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Nn=new K,$c=new ne,zx=0,xi=class extends ns{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ug,this.updateRanges=[],this.gpuType=Sr,this.version=0,this._normalizationScale=t!==void 0?hp(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)$c.fromBufferAttribute(this,e),$c.applyMatrix3(t),this.setXY(e,$c.x,$c.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyMatrix3(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyMatrix4(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyNormalMatrix(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.transformDirection(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ax(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rx(t,this.array)}};var Pl=class extends xi{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Il=class extends xi{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ye=class extends xi{constructor(t,e,n){super(new Float32Array(t),e,n)}},Vx=new Xs,vl=new K,Md=new K,qs=class{constructor(t=new K,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Vx.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vl.subVectors(t,this.center);let e=vl.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(vl,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Md.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vl.copy(t.center).add(Md)),this.expandByPoint(vl.copy(t.center).sub(Md))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Hx=0,_r=new Ie,Sd=new vr,Mo=new K,er=new Xs,yl=new Xs,Jr=new K,Kc=new K,Jc=new K,kn=class r extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hx++}),this.uuid=ec(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bx(t)?Il:Pl)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new re().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return _r.makeRotationFromQuaternion(t),this.applyMatrix4(_r),this}rotateX(t){return _r.makeRotationX(t),this.applyMatrix4(_r),this}rotateY(t){return _r.makeRotationY(t),this.applyMatrix4(_r),this}rotateZ(t){return _r.makeRotationZ(t),this.applyMatrix4(_r),this}translate(t,e,n){return _r.makeTranslation(t,e,n),this.applyMatrix4(_r),this}scale(t,e,n){return _r.makeScale(t,e,n),this.applyMatrix4(_r),this}lookAt(t){return Sd.lookAt(t),Sd.updateMatrix(),this.applyMatrix4(Sd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mo).negate(),this.translate(Mo.x,Mo.y,Mo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ye(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];er.setFromBufferAttribute(s),this.morphTargetsRelative?(Kc.addVectors(this.boundingBox.min,er.min),Jc.addVectors(this.boundingBox.max,er.max),this.boundingBox.expandByPoint(Kc),this.boundingBox.expandByPoint(Jc)):(this.boundingBox.expandByPoint(er.min),this.boundingBox.expandByPoint(er.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){let n=this.boundingSphere.center;if(er.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];yl.setFromBufferAttribute(o),this.morphTargetsRelative?(Kc.addVectors(er.min,yl.min),Jc.addVectors(er.max,yl.max),er.expandByPoint(Kc),er.expandByPoint(Jc)):(er.expandByPoint(yl.min),er.expandByPoint(yl.max))}er.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)Jr.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Jr));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Jr.fromBufferAttribute(o,c),l&&(Mo.fromBufferAttribute(t,c),Jr.add(Mo)),i=Math.max(i,n.distanceToSquared(Jr))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new xi(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)o[A]=new K,l[A]=new K;let u=new K,f=new K,h=new K,d=new ne,p=new ne,x=new ne,m=new K,g=new K;function v(A,y,D){c[A]=c[y]=c[D]=1,u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,y),h.fromBufferAttribute(n,D),d.fromBufferAttribute(s,A),p.fromBufferAttribute(s,y),x.fromBufferAttribute(s,D),f.sub(u),h.sub(u),p.sub(d),x.sub(d);let L=1/(p.x*x.y-x.x*p.y);isFinite(L)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(L),g.copy(h).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(L),o[A].add(m),o[y].add(m),o[D].add(m),l[A].add(g),l[y].add(g),l[D].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let A=0,y=b.length;A<y;++A){let D=b[A],L=D.start,F=D.count;for(let U=L,V=Math.min(t.count,L+F);U<V;U+=3)v(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let M=new K,T=new K,E=new K,_=new K;function S(A){E.fromBufferAttribute(i,A),_.copy(E);let y=o[A];M.copy(y),M.sub(E.multiplyScalar(E.dot(y))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),T.crossVectors(_,y);let L=T.dot(l[A])<0?-1:1;a.setXYZW(A,M.x,M.y,M.z,L)}for(let A=0,y=n.count;A<y;++A)c[A]&&S(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new xi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let i=new K,s=new K,a=new K,o=new K,l=new K,c=new K,u=new K,f=new K;if(t)for(let h=0,d=t.count;h<d;h+=3){let p=t.getX(h+0),x=t.getX(h+1),m=t.getX(h+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),u.subVectors(a,s),f.subVectors(i,s),u.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)i.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,s),f.subVectors(i,s),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Jr.fromBufferAttribute(t,e),Jr.normalize(),t.setXYZ(e,Jr.x,Jr.y,Jr.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),d=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*u;for(let g=0;g<u;g++)h[p++]=c[d++]}return new xi(h,u,f)}if(this.index===null)return te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=t(h,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(t.data))}u.length>0&&(i[l]=u,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(e))}let s=t.morphAttributes;for(let c in s){let u=[],f=s[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var bd=new K,Gx=new K,Wx=new re,nr=class{constructor(t=new K(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=bd.subVectors(n,e).cross(Gx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(bd),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Wx.getNormalMatrix(t),i=this.coplanarPoint(bd).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Xx=0,Es=class extends ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xx++}),this.uuid=ec(),this.name="",this.type="Material",this.blending=Bo,this.side=ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xl,this.blendDst=ql,this.blendEquation=Da,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=wo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Su,this.stencilZFail=Su,this.stencilZPass=Su,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){te(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new nr().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ne().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ne().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ss=new K,Ed=new K,Qc=new K,jc=new K,Ra=class{constructor(t=new K,e=new K(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ss)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ss.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ss.copy(this.origin).addScaledVector(this.direction,e),Ss.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ed.copy(t).add(e).multiplyScalar(.5),Qc.copy(e).sub(t).normalize(),jc.copy(this.origin).sub(Ed);let s=t.distanceTo(e)*.5,a=-this.direction.dot(Qc),o=jc.dot(this.direction),l=-jc.dot(Qc),c=jc.lengthSq(),u=Math.abs(1-a*a),f,h,d,p;if(u>0)if(f=a*l-o,h=a*o-l,p=s*u,f>=0)if(h>=-p)if(h<=p){let x=1/u;f*=x,h*=x,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-p?(f=Math.max(0,-(-a*s+o)),h=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c):h<=p?(f=0,h=Math.min(Math.max(-s,-l),s),d=h*(h+2*l)+c):(f=Math.max(0,-(a*s+o)),h=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c);else h=a>0?-s:s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Ed).addScaledVector(Qc,h),d}intersectSphere(t,e){if(t.radius<0)return null;Ss.subVectors(t.center,this.origin);let n=Ss.dot(this.direction),i=Ss.dot(Ss)-n*n,s=t.radius*t.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,i=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,i=(t.min.x-h.x)*c),u>=0?(s=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(s=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),f>=0?(o=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(o=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ss)!==null}intersectTriangle(t,e,n,i,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=t.x-a.x,h=t.y-a.y,d=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=n.x-a.x,v=n.y-a.y,b=n.z-a.z,M=Math.abs(l),T=Math.abs(c),E=Math.abs(u),_,S,A,y,D,L,F,U,V,q,N,X;if(M>=T&&M>=E?(A=l,L=f,V=p,X=g,l>=0?(_=c,S=u,y=h,D=d,F=x,U=m,q=v,N=b):(_=u,S=c,y=d,D=h,F=m,U=x,q=b,N=v)):T>=E?(A=c,L=h,V=x,X=v,c>=0?(_=u,S=l,y=d,D=f,F=m,U=p,q=b,N=g):(_=l,S=u,y=f,D=d,F=p,U=m,q=g,N=b)):(A=u,L=d,V=m,X=b,u>=0?(_=l,S=c,y=f,D=h,F=p,U=x,q=g,N=v):(_=c,S=l,y=h,D=f,F=x,U=p,q=v,N=g)),A===0)return null;let W=_/A,I=S/A,lt=1/A,_t=y-W*L,kt=D-I*L,H=F-W*V,dt=U-I*V,it=q-W*X,Ct=N-I*X,yt=it*dt-Ct*H,pt=_t*Ct-kt*it,Gt=H*kt-dt*_t;if(i){if(yt<0||pt<0||Gt<0)return null}else if((yt<0||pt<0||Gt<0)&&(yt>0||pt>0||Gt>0))return null;let Dt=yt+pt+Gt;if(Dt===0)return null;let qt=lt*(yt*L+pt*V+Gt*X);return(Dt>0?qt<0:qt>0)?null:this.at(qt/Dt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ku=class extends Es{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.combine=Hd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},p0=new Ie,Ta=new Ra,tu=new qs,m0=new K,eu=new K,nu=new K,iu=new K,g0=new K,_0=new K,x0=new K,ru=new ne,su=new ne,au=new ne,Td=new we,ou=new we,v0=new K,lu=new K,Ge=class extends vr{constructor(t=new kn,e=new ku){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,s=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(a&&l){ou.setScalar(0);for(let c=0,u=a.length;c<u;c++){let f=l[c];f!==0&&(Td.fromBufferAttribute(a[c],e),o?ou.addScaledVector(Td,f):ou.addScaledVector(Td.sub(n),f))}n.add(ou)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tu.copy(n.boundingSphere),tu.applyMatrix4(s),Ta.copy(t.ray).recast(t.near),!(tu.containsPoint(Ta.origin)===!1&&(Ta.intersectSphere(tu,m0)===null||Ta.origin.distanceToSquared(m0)>(t.far-t.near)**2))&&(p0.copy(s).invert(),Ta.copy(t.ray).applyMatrix4(p0),!(n.boundingBox!==null&&Ta.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ta)))}_computeIntersections(t,e,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),b=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,T=b;M<T;M+=3){let E=o.getX(M),_=o.getX(M+1),S=o.getX(M+2);i=cu(this,g,t,n,c,u,f,E,_,S),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let v=o.getX(m),b=o.getX(m+1),M=o.getX(m+2);i=cu(this,a,t,n,c,u,f,v,b,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,T=b;M<T;M+=3){let E=M,_=M+1,S=M+2;i=cu(this,g,t,n,c,u,f,E,_,S),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let v=m,b=m+1,M=m+2;i=cu(this,a,t,n,c,u,f,v,b,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function qx(r,t,e,n,i,s,a,o){let l;if(t.side===jn?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,t.side===ss,o),l===null)return null;lu.copy(o),lu.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(lu);return c<e.near||c>e.far?null:{distance:c,point:lu.clone(),object:r}}function cu(r,t,e,n,i,s,a,o,l,c){r.getVertexAttribute("position",o,eu),r.getVertexAttribute("position",l,nu),r.getVertexAttribute("position",c,iu);let u=qx(r,t,e,n,eu,nu,iu,v0);if(u){let f=new K;Cl.getBarycoord(v0,eu,nu,iu,f),i&&(r.getVertexAttribute("uv",o,ru),r.getVertexAttribute("uv",l,su),r.getVertexAttribute("uv",c,au),u.uv=new ne().addScaledVector(ru,f.x).addScaledVector(su,f.y).addScaledVector(au,f.z)),s&&(r.getVertexAttribute("uv1",o,ru),r.getVertexAttribute("uv1",l,su),r.getVertexAttribute("uv1",c,au),u.uv1=new ne().addScaledVector(ru,f.x).addScaledVector(su,f.y).addScaledVector(au,f.z)),a&&(r.getVertexAttribute("normal",o,g0),r.getVertexAttribute("normal",l,_0),r.getVertexAttribute("normal",c,x0),u.normal=new K().addScaledVector(g0,f.x).addScaledVector(_0,f.y).addScaledVector(x0,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new K,materialIndex:0};Cl.getNormal(eu,nu,iu,h.normal),u.face=h,u.barycoord=f}return u}var Ys=class extends Jn{constructor(t=null,e=1,n=1,i,s,a,o,l,c=pn,u=pn,f,h){super(null,a,o,l,c,u,i,s,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ca=class extends xi{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var wa=new qs,Yx=new ne(.5,.5),uu=new K,Pa=class{constructor(t=new nr,e=new nr,n=new nr,i=new nr,s=new nr,a=new nr){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=xr,n=!1){let i=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],f=s[5],h=s[6],d=s[7],p=s[8],x=s[9],m=s[10],g=s[11],v=s[12],b=s[13],M=s[14],T=s[15];if(i[0].setComponents(c-a,d-u,g-p,T-v).normalize(),i[1].setComponents(c+a,d+u,g+p,T+v).normalize(),i[2].setComponents(c+o,d+f,g+x,T+b).normalize(),i[3].setComponents(c-o,d-f,g-x,T-b).normalize(),n)i[4].setComponents(l,h,m,M).normalize(),i[5].setComponents(c-l,d-h,g-m,T-M).normalize();else if(i[4].setComponents(c-l,d-h,g-m,T-M).normalize(),e===xr)i[5].setComponents(c+l,d+h,g+m,T+M).normalize();else if(e===wl)i[5].setComponents(l,h,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wa.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wa.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wa)}intersectsSprite(t){wa.center.set(0,0,0);let e=Yx.distanceTo(t.center);return wa.radius=.7071067811865476+e,wa.applyMatrix4(t.matrixWorld),this.intersectsSphere(wa)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(uu.x=i.normal.x>0?t.max.x:t.min.x,uu.y=i.normal.y>0?t.max.y:t.min.y,uu.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(uu)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},y0=new Ie,Uu=class r{constructor(){this.coordinateSystem=xr,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];y0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new Pa),n[i].setFromProjectionMatrix(y0,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Pa),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new r().copy(this)}};var Lo=class extends Es{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ou=new K,Bu=new K,M0=new Ie,Ml=new Ra,hu=new qs,wd=new K,S0=new K,Ll=class extends vr{constructor(t=new kn,e=new Lo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Ou.fromBufferAttribute(e,i-1),Bu.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Ou.distanceTo(Bu);t.setAttribute("lineDistance",new Ye(n,1))}else te("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hu.copy(n.boundingSphere),hu.applyMatrix4(i),hu.radius+=s,t.ray.intersectsSphere(hu)===!1)return;M0.copy(i).invert(),Ml.copy(t.ray).applyMatrix4(M0);let o=s/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=c){let g=u.getX(x),v=u.getX(x+1),b=fu(this,t,Ml,l,g,v,x);b&&e.push(b)}if(this.isLineLoop){let x=u.getX(p-1),m=u.getX(d),g=fu(this,t,Ml,l,x,m,p-1);g&&e.push(g)}}else{let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=c){let g=fu(this,t,Ml,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=fu(this,t,Ml,l,p-1,d,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function fu(r,t,e,n,i,s,a){let o=r.geometry.attributes.position;if(Ou.fromBufferAttribute(o,i),Bu.fromBufferAttribute(o,s),e.distanceSqToSegment(Ou,Bu,wd,S0)>n)return;wd.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(wd);if(!(c<t.near||c>t.far))return{distance:c,point:S0.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}var zu=class extends Es{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},b0=new Ie,Id=new Ra,du=new qs,pu=new K,Dl=class extends vr{constructor(t=new kn,e=new zu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),du.copy(n.boundingSphere),du.applyMatrix4(i),du.radius+=s,t.ray.intersectsSphere(du)===!1)return;b0.copy(i).invert(),Id.copy(t.ray).applyMatrix4(b0);let o=s/i.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=h,x=d;p<x;p++){let m=c.getX(p);pu.fromBufferAttribute(f,m),E0(pu,m,l,i,t,e,this)}}else{let h=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=h,x=d;p<x;p++)pu.fromBufferAttribute(f,p),E0(pu,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function E0(r,t,e,n,i,s,a){let o=Id.distanceSqToPoint(r);if(o<e){let l=new K;Id.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Fl=class extends Jn{constructor(t=[],e=Ts,n,i,s,a,o,l,c,u){super(t,e,n,i,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Hr=class extends Jn{constructor(t,e,n,i,s,a,o,l,c){super(t,e,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Gr=class extends Jn{constructor(t,e,n=ar,i,s,a,o=pn,l=pn,c,u=es,f=1){if(u!==es&&u!==os)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:f};super(h,i,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Co(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Nl=class extends Gr{constructor(t,e=ar,n=Ts,i,s,a=pn,o=pn,l,c=es){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,i,s,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},kl=class extends Jn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Do=class r extends kn{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,n,e,t,a,s,0),p("z","y","x",1,-1,n,e,-t,a,s,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(u,3)),this.setAttribute("uv",new Ye(f,2));function p(x,m,g,v,b,M,T,E,_,S,A){let y=M/_,D=T/S,L=M/2,F=T/2,U=E/2,V=_+1,q=S+1,N=0,X=0,W=new K;for(let I=0;I<q;I++){let lt=I*D-F;for(let _t=0;_t<V;_t++){let kt=_t*y-L;W[x]=kt*v,W[m]=lt*b,W[g]=U,c.push(W.x,W.y,W.z),W[x]=0,W[m]=0,W[g]=E>0?1:-1,u.push(W.x,W.y,W.z),f.push(_t/_),f.push(1-I/S),N+=1}}for(let I=0;I<S;I++)for(let lt=0;lt<_;lt++){let _t=h+lt+V*I,kt=h+lt+V*(I+1),H=h+(lt+1)+V*(I+1),dt=h+(lt+1)+V*I;l.push(_t,kt,dt),l.push(kt,H,dt),X+=6}o.addGroup(d,X,A),d+=X,h+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Zx(r,t,e=2){let n=t&&t.length,i=n?t[0]*e:r.length,s=gg(r,0,i,e,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=jx(r,t,s,e)),r.length>80*e){o=r[0],l=r[1];let u=o,f=l;for(let h=e;h<i;h+=e){let d=r[h],p=r[h+1];d<o&&(o=d),p<l&&(l=p),d>u&&(u=d),p>f&&(f=p)}c=Math.max(u-o,f-l),c=c!==0?32767/c:0}return Ul(s,a,e,o,l,c,0),a}function gg(r,t,e,n,i){let s;if(i===uv(r,t,e,n)>0)for(let a=t;a<e;a+=n)s=T0(a/n|0,r[a],r[a+1],s);else for(let a=e-n;a>=t;a-=n)s=T0(a/n|0,r[a],r[a+1],s);return s&&Fo(s,s.next)&&(Bl(s),s=s.next),s}function Ia(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(Fo(e,e.next)||dn(e.prev,e,e.next)===0)){if(Bl(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ul(r,t,e,n,i,s,a){if(!r)return;!a&&s&&rv(r,n,i,s);let o=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?Kx(r,n,i,s):$x(r)){t.push(l.i,r.i,c.i),Bl(r),r=c.next,o=c.next;continue}if(r=c,r===o){a?a===1?(r=Jx(Ia(r),t),Ul(r,t,e,n,i,s,2)):a===2&&Qx(r,t,e,n,i,s):Ul(Ia(r),t,e,n,i,s,1);break}}}function $x(r){let t=r.prev,e=r,n=r.next;if(dn(t,e,n)>=0)return!1;let i=t.x,s=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(i,s,a),f=Math.min(o,l,c),h=Math.max(i,s,a),d=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=h&&p.y>=f&&p.y<=d&&Sl(i,o,s,l,a,c,p.x,p.y)&&dn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Kx(r,t,e,n){let i=r.prev,s=r,a=r.next;if(dn(i,s,a)>=0)return!1;let o=i.x,l=s.x,c=a.x,u=i.y,f=s.y,h=a.y,d=Math.min(o,l,c),p=Math.min(u,f,h),x=Math.max(o,l,c),m=Math.max(u,f,h),g=Ld(d,p,t,e,n),v=Ld(x,m,t,e,n),b=r.prevZ,M=r.nextZ;for(;b&&b.z>=g&&M&&M.z<=v;){if(b.x>=d&&b.x<=x&&b.y>=p&&b.y<=m&&b!==i&&b!==a&&Sl(o,u,l,f,c,h,b.x,b.y)&&dn(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==i&&M!==a&&Sl(o,u,l,f,c,h,M.x,M.y)&&dn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=g;){if(b.x>=d&&b.x<=x&&b.y>=p&&b.y<=m&&b!==i&&b!==a&&Sl(o,u,l,f,c,h,b.x,b.y)&&dn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=v;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==i&&M!==a&&Sl(o,u,l,f,c,h,M.x,M.y)&&dn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Jx(r,t){let e=r;do{let n=e.prev,i=e.next.next;!Fo(n,i)&&xg(n,e,e.next,i)&&Ol(n,i)&&Ol(i,n)&&(t.push(n.i,e.i,i.i),Bl(e),Bl(e.next),e=r=i),e=e.next}while(e!==r);return Ia(e)}function Qx(r,t,e,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ov(a,o)){let l=vg(a,o);a=Ia(a,a.next),l=Ia(l,l.next),Ul(a,t,e,n,i,s,0),Ul(l,t,e,n,i,s,0);return}o=o.next}a=a.next}while(a!==r)}function jx(r,t,e,n){let i=[];for(let s=0,a=t.length;s<a;s++){let o=t[s]*n,l=s<a-1?t[s+1]*n:r.length,c=gg(r,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(av(c))}i.sort(tv);for(let s=0;s<i.length;s++)e=ev(i[s],e);return e}function tv(r,t){let e=r.x-t.x;if(e===0&&(e=r.y-t.y,e===0)){let n=(r.next.y-r.y)/(r.next.x-r.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function ev(r,t){let e=nv(r,t);if(!e)return t;let n=vg(e,r);return Ia(n,n.next),Ia(e,e.next)}function nv(r,t){let e=t,n=r.x,i=r.y,s=-1/0,a;if(Fo(r,e))return e;do{if(Fo(r,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let f=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>s&&(s=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&_g(i<c?n:s,i,l,c,i<c?s:n,i,e.x,e.y)){let f=Math.abs(i-e.y)/(n-e.x);Ol(e,r)&&(f<u||f===u&&(e.x>a.x||e.x===a.x&&iv(a,e)))&&(a=e,u=f)}e=e.next}while(e!==o);return a}function iv(r,t){return dn(r.prev,r,t.prev)<0&&dn(t.next,r,r.next)<0}function rv(r,t,e,n){let i=r;do i.z===0&&(i.z=Ld(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,sv(i)}function sv(r){let t,e=1;do{let n=r,i;r=null;let s=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=a}s.nextZ=null,e*=2}while(t>1);return r}function Ld(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function av(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function _g(r,t,e,n,i,s,a,o){return(i-a)*(t-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(i-a)*(n-o)}function Sl(r,t,e,n,i,s,a,o){return!(r===a&&t===o)&&_g(r,t,e,n,i,s,a,o)}function ov(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!lv(r,t)&&(Ol(r,t)&&Ol(t,r)&&cv(r,t)&&(dn(r.prev,r,t.prev)||dn(r,t.prev,t))||Fo(r,t)&&dn(r.prev,r,r.next)>0&&dn(t.prev,t,t.next)>0)}function dn(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Fo(r,t){return r.x===t.x&&r.y===t.y}function xg(r,t,e,n){let i=gu(dn(r,t,e)),s=gu(dn(r,t,n)),a=gu(dn(e,n,r)),o=gu(dn(e,n,t));return!!(i!==s&&a!==o||i===0&&mu(r,e,t)||s===0&&mu(r,n,t)||a===0&&mu(e,r,n)||o===0&&mu(e,t,n))}function mu(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function gu(r){return r>0?1:r<0?-1:0}function lv(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&xg(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function Ol(r,t){return dn(r.prev,r,r.next)<0?dn(r,t,r.next)>=0&&dn(r,r.prev,t)>=0:dn(r,t,r.prev)<0||dn(r,r.next,t)<0}function cv(r,t){let e=r,n=!1,i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function vg(r,t){let e=Dd(r.i,r.x,r.y),n=Dd(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function T0(r,t,e,n){let i=Dd(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Bl(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Dd(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function uv(r,t,e,n){let i=0;for(let s=t,a=e-n;s<e;s+=n)i+=(r[a]-r[s])*(r[s+1]+r[a+1]),a=s;return i}var Fd=class{static triangulate(t,e,n=2){return Zx(t,e,n)}},zl=class r{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];w0(t),A0(n,t);let a=t.length;e.forEach(w0);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,A0(n,e[l]);let o=Fd.triangulate(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function w0(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function A0(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var Hi=class r extends kn{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,f=t/o,h=e/l,d=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let v=g*h-a;for(let b=0;b<c;b++){let M=b*f-s;p.push(M,-v,0),x.push(0,0,1),m.push(b/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let b=v+c*g,M=v+c*(g+1),T=v+1+c*(g+1),E=v+1+c*g;d.push(b,M,E),d.push(M,T,E)}this.setIndex(d),this.setAttribute("position",new Ye(p,3)),this.setAttribute("normal",new Ye(x,3)),this.setAttribute("uv",new Ye(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};function Na(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];if(R0(i))i.isRenderTargetTexture?(te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(R0(i[0])){let s=[];for(let a=0,o=i.length;a<o;a++)s[a]=i[a].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function vi(r){let t={};for(let e=0;e<r.length;e++){let n=Na(r[e]);for(let i in n)t[i]=n[i]}return t}function R0(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function hv(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function fp(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var yg={clone:Na,merge:vi},fv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Je=class extends Es{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fv,this.fragmentShader=dv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Na(t.uniforms),this.uniformsGroups=hv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Jt().setHex(i.value);break;case"v2":this.uniforms[n].value=new ne().fromArray(i.value);break;case"v3":this.uniforms[n].value=new K().fromArray(i.value);break;case"v4":this.uniforms[n].value=new we().fromArray(i.value);break;case"m3":this.uniforms[n].value=new re().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ie().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Vu=class extends Je{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Hu=class extends Es{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ng,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Gu=class extends Es{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function So(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function _u(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var Zs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let a=0;a!==i;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wu=class extends Zs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rd,endingEnd:Rd}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,a=t+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Cd:s=t,o=2*e-n;break;case Pd:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Cd:a=t,l=2*n-e;break;case Pd:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),x=p*p,m=x*p,g=-h*m+2*h*x-h*p,v=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*p+1,b=(-1-d)*m+(1.5+d)*x+.5*p,M=d*m-d*x;for(let T=0;T!==o;++T)s[T]=g*a[u+T]+v*a[c+T]+b*a[l+T]+M*a[f+T];return s}},Xu=class extends Zs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(i-e),f=1-u;for(let h=0;h!==o;++h)s[h]=a[c+h]*f+a[l+h]*u;return s}},qu=class extends Zs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Yu=class extends Zs{interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-e)/(i-e),x=1-p;for(let m=0;m!==o;++m)s[m]=a[c+m]*x+a[l+m]*p;return s}let h=o*2,d=t-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=d*h+p*2,v=f[g],b=f[g+1],M=t*h+p*2,T=u[M],E=u[M+1],_=mv(n,e,v,T,i);s[p]=Mg(_,x,b,E,m)}return s}};function Mg(r,t,e,n,i){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*n+r*r*r*i}function pv(r,t,e,n,i){let s=1-r;return 3*s*s*(e-t)+6*s*r*(n-e)+3*r*r*(i-n)}function mv(r,t,e,n,i){let s=(r-t)/(i-t);for(let a=0;a<8;a++){let o=Mg(s,t,e,n,i)-r;if(Math.abs(o)<1e-10)break;let l=pv(s,t,e,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var rr=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=So(e,this.TimeBufferType),this.values=So(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:So(t.times,Array),values:So(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),_u(t.settings)&&(n.settings={inTangents:So(t.settings.inTangents,Array),outTangents:So(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new qu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Yu(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case bl:e=this.InterpolantFactoryMethodDiscrete;break;case Iu:e=this.InterpolantFactoryMethodLinear;break;case Mu:e=this.InterpolantFactoryMethodSmooth;break;case Ad:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return te("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bl;case this.InterpolantFactoryMethodLinear:return Iu;case this.InterpolantFactoryMethodSmooth:return Mu;case this.InterpolantFactoryMethodBezier:return Ad}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;_u(this.settings)&&(C0(this.settings.inTangents,t),C0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;_u(this.settings)&&(P0(this.settings.inTangents,t),P0(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Kt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Kt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Tx(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Kt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Mu,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(i)l=!0;else{let f=o*n,h=f-n,d=f+n;for(let p=0;p!==n;++p){let x=e[f+p];if(x!==e[h+p]||x!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,h=a*n;for(let d=0;d!==n;++d)e[h+d]=e[f+d]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,_u(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function C0(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]+=t}function P0(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]*=t}rr.prototype.ValueTypeName="";rr.prototype.TimeBufferType=Float32Array;rr.prototype.ValueBufferType=Float32Array;rr.prototype.DefaultInterpolation=Iu;var $s=class extends rr{constructor(t,e,n){super(t,e,n)}};$s.prototype.ValueTypeName="bool";$s.prototype.ValueBufferType=Array;$s.prototype.DefaultInterpolation=bl;$s.prototype.InterpolantFactoryMethodLinear=void 0;$s.prototype.InterpolantFactoryMethodSmooth=void 0;var Zu=class extends rr{constructor(t,e,n,i){super(t,e,n,i)}};Zu.prototype.ValueTypeName="color";var $u=class extends rr{constructor(t,e,n,i){super(t,e,n,i)}};$u.prototype.ValueTypeName="number";var Ku=class extends Zs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let u=c+o;c!==u;c+=4)is.slerpFlat(s,0,a,c-o,a,c,l);return s}},Vl=class extends rr{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Ku(this.times,this.values,this.getValueSize(),t)}};Vl.prototype.ValueTypeName="quaternion";Vl.prototype.InterpolantFactoryMethodSmooth=void 0;var Ks=class extends rr{constructor(t,e,n){super(t,e,n)}};Ks.prototype.ValueTypeName="string";Ks.prototype.ValueBufferType=Array;Ks.prototype.DefaultInterpolation=bl;Ks.prototype.InterpolantFactoryMethodLinear=void 0;Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Ju=class extends rr{constructor(t,e,n,i){super(t,e,n,i)}};Ju.prototype.ValueTypeName="vector";var Qu=class{constructor(t,e,n){let i=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,s===!1&&i.onStart!==void 0&&i.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Sg=new Qu,ju=class{constructor(t){this.manager=t!==void 0?t:Sg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ju.DEFAULT_MATERIAL_NAME="__DEFAULT";var xu=new K,vu=new is,Qr=new K,Hl=class extends vr{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=xr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(xu,vu,Qr),Qr.x===1&&Qr.y===1&&Qr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xu,vu,Qr.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(xu,vu,Qr),Qr.x===1&&Qr.y===1&&Qr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xu,vu,Qr.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Ws=new K,I0=new ne,L0=new ne,Ci=class extends Hl{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Lu*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(id*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Lu*2*Math.atan(Math.tan(id*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ws.x,Ws.y).multiplyScalar(-t/Ws.z),Ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ws.x,Ws.y).multiplyScalar(-t/Ws.z)}getViewSize(t,e){return this.getViewBounds(t,I0,L0),e.subVectors(L0,I0)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(id*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var No=class extends Hl{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ko=class extends kn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var bo=-90,Eo=1,Uo=class extends vr{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ci(bo,Eo,t,e);i.layers=this.layers,this.add(i);let s=new Ci(bo,Eo,t,e);s.layers=this.layers,this.add(s);let a=new Ci(bo,Eo,t,e);a.layers=this.layers,this.add(a);let o=new Ci(bo,Eo,t,e);o.layers=this.layers,this.add(o);let l=new Ci(bo,Eo,t,e);l.layers=this.layers,this.add(l);let c=new Ci(bo,Eo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===xr)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===wl)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,h,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},th=class extends Ci{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var dp="\\[\\]\\.:\\/",gv=new RegExp("["+dp+"]","g"),pp="[^"+dp+"]",_v="[^"+dp.replace("\\.","")+"]",xv=/((?:WC+[\/:])*)/.source.replace("WC",pp),vv=/(WCOD+)?/.source.replace("WCOD",_v),yv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pp),Mv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pp),Sv=new RegExp("^"+xv+vv+yv+Mv+"$"),bv=["material","materials","bones","map"],yu=["__proto__","constructor","prototype"],Nd=class{constructor(t,e,n){let i=n||rn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},rn=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(gv,"")}static parseTrackName(t){let e=Sv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);bv.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){te("PropertyBinding: No target node found for track: "+this.path+".");return}if(yu.includes(n)||yu.includes(e.objectIndex)||yu.includes(i)||yu.includes(s)){Kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(a[s]===void 0){Kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rn.Composite=Nd;rn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rn.prototype.GetterByBindingType=[rn.prototype._getValue_direct,rn.prototype._getValue_array,rn.prototype._getValue_arrayElement,rn.prototype._getValue_toArray];rn.prototype.SetterByBindingTypeAndVersioning=[[rn.prototype._setValue_direct,rn.prototype._setValue_direct_setNeedsUpdate,rn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_array,rn.prototype._setValue_array_setNeedsUpdate,rn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_arrayElement,rn.prototype._setValue_arrayElement_setNeedsUpdate,rn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_fromArray,rn.prototype._setValue_fromArray_setNeedsUpdate,rn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jb=new Float32Array(1);var D0=new Ie,Gl=class{constructor(t,e,n=0,i=1/0){this.ray=new Ra(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Po,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Kt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return D0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(D0),this}intersectObject(t,e=!0,n=[]){return kd(t,this,n,e),n.sort(F0),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)kd(t[i],this,n,e);return n.sort(F0),n}};function F0(r,t){return r.distance-t.distance}function kd(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let a=0,o=s.length;a<o;a++)kd(s[a],t,e,!0)}}var Ud=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}};function mp(r,t,e,n){let i=Ev(n);switch(e){case np:return r*t;case rp:return r*t/i.components*i.byteLength;case sh:return r*t/i.components*i.byteLength;case ta:return r*t*2/i.components*i.byteLength;case ah:return r*t*2/i.components*i.byteLength;case ip:return r*t*3/i.components*i.byteLength;case Wr:return r*t*4/i.components*i.byteLength;case oh:return r*t*4/i.components*i.byteLength;case $l:case Kl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Jl:case Ql:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ch:case hh:return Math.max(r,16)*Math.max(t,8)/4;case lh:case uh:return Math.max(r,8)*Math.max(t,8)/2;case fh:case dh:case mh:case gh:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ph:case jl:case _h:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case xh:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case vh:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case yh:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Mh:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Sh:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case bh:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Eh:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Th:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case wh:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Ah:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Rh:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Ch:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Ph:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Ih:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Lh:case Dh:case Fh:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Nh:case kh:return Math.ceil(r/4)*Math.ceil(t/4)*8;case tc:case Uh:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ev(r){switch(r){case sr:case Qd:return{byteLength:1,components:1};case zo:case jd:case Ii:return{byteLength:2,components:1};case ih:case rh:return{byteLength:2,components:4};case ar:case nh:case Sr:return{byteLength:4,components:1};case tp:case ep:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Wg(){let r=null,t=!1,e=null,n=null;function i(s,a){n=r.requestAnimationFrame(i),e(s,a)}return{start:function(){t!==!0&&e!==null&&r!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Av(r){let t=new WeakMap;function e(l,c){let u=l.array,f=l.usage,h=u.byteLength,d=r.createBuffer();r.bindBuffer(c,d),r.bufferData(c,u,f),l.onUploadCallback();let p;if(u instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=r.HALF_FLOAT;else if(u instanceof Uint16Array)p=r.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=r.SHORT;else if(u instanceof Uint32Array)p=r.UNSIGNED_INT;else if(u instanceof Int32Array)p=r.INT;else if(u instanceof Int8Array)p=r.BYTE;else if(u instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let f=c.array,h=c.updateRanges;if(r.bindBuffer(u,l),h.length===0)r.bufferSubData(u,0,f);else{h.sort(i);let d=0;for(let p=1;p<h.length;p++){let x=h[d],m=h[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,h[d]=m)}h.length=d+1;for(let p=0,x=h.length;p<x;p++){let m=h[p];r.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(r.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:s,remove:a,update:o}}var Rv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cv=`#ifdef USE_ALPHAHASH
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
#endif`,Pv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Iv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Nv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kv=`#ifdef USE_BATCHING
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
#endif`,Uv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ov=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vv=`#ifdef USE_IRIDESCENCE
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
#endif`,Hv=`#ifdef USE_BUMPMAP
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
#endif`,Gv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Zv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$v=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Kv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jv=`#define PI 3.141592653589793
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
} // validated`,Qv=`vec3 transformedNormal = objectNormal;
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
#endif`,jv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ty=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ey=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ny=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,iy="gl_FragColor = linearToOutputTexel( gl_FragColor );",ry=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sy=`#ifdef USE_ENVMAP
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
#endif`,ay=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,oy=`#ifdef USE_ENVMAP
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
#endif`,ly=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cy=`#ifdef USE_ENVMAP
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
#endif`,uy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,py=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,my=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_y=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xy=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,vy=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,yy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,My=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,by=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ey=`PhysicalMaterial material;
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
#endif`,Ty=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,wy=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ay=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Ry=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cy=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Py=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Iy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ly=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ny=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ky=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Uy=`#if defined( USE_POINTS_UV )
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
#endif`,Oy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,By=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vy=`#if defined( USE_MORPHCOLORS )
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
#endif`,Hy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gy=`#ifdef USE_MORPHTARGETS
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
#endif`,Wy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$y=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ky=`#ifdef USE_NORMALMAP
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
#endif`,Jy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,t2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,e2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,n2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,i2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,r2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,s2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,a2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,o2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,l2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,c2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,u2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,f2=`float getShadowMask() {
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
}`,d2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,p2=`#ifdef USE_SKINNING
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
#endif`,m2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,g2=`#ifdef USE_SKINNING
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
#endif`,_2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,x2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,v2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,y2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,M2=`#ifdef USE_TRANSMISSION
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
#endif`,S2=`#ifdef USE_TRANSMISSION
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
#endif`,b2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,A2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,R2=`uniform sampler2D t2D;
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
}`,C2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P2=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D2=`#include <common>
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
}`,F2=`#if DEPTH_PACKING == 3200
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
}`,N2=`#define DISTANCE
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
}`,k2=`#define DISTANCE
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
}`,U2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,O2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B2=`uniform float scale;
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
}`,z2=`uniform vec3 diffuse;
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
}`,V2=`#include <common>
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
}`,H2=`uniform vec3 diffuse;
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
}`,G2=`#define LAMBERT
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
}`,W2=`#define LAMBERT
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
}`,X2=`#define MATCAP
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
}`,q2=`#define MATCAP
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
}`,Y2=`#define NORMAL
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
}`,Z2=`#define NORMAL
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
}`,$2=`#define PHONG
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
}`,K2=`#define PHONG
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
}`,J2=`#define STANDARD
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
}`,Q2=`#define STANDARD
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
}`,j2=`#define TOON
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
}`,t3=`#define TOON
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
}`,e3=`uniform float size;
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
}`,n3=`uniform vec3 diffuse;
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
}`,i3=`#include <common>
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
}`,r3=`uniform vec3 color;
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
}`,s3=`uniform float rotation;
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
}`,a3=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:Rv,alphahash_pars_fragment:Cv,alphamap_fragment:Pv,alphamap_pars_fragment:Iv,alphatest_fragment:Lv,alphatest_pars_fragment:Dv,aomap_fragment:Fv,aomap_pars_fragment:Nv,batching_pars_vertex:kv,batching_vertex:Uv,begin_vertex:Ov,beginnormal_vertex:Bv,bsdfs:zv,iridescence_fragment:Vv,bumpmap_pars_fragment:Hv,clipping_planes_fragment:Gv,clipping_planes_pars_fragment:Wv,clipping_planes_pars_vertex:Xv,clipping_planes_vertex:qv,color_fragment:Yv,color_pars_fragment:Zv,color_pars_vertex:$v,color_vertex:Kv,common:Jv,defaultnormal_vertex:Qv,displacementmap_pars_vertex:jv,displacementmap_vertex:ty,emissivemap_fragment:ey,emissivemap_pars_fragment:ny,colorspace_fragment:iy,colorspace_pars_fragment:ry,envmap_fragment:sy,envmap_common_pars_fragment:ay,envmap_pars_fragment:oy,envmap_pars_vertex:ly,envmap_physical_pars_fragment:vy,envmap_vertex:cy,fog_vertex:uy,fog_pars_vertex:hy,fog_fragment:fy,fog_pars_fragment:dy,gradientmap_pars_fragment:py,lightmap_pars_fragment:my,lights_lambert_fragment:gy,lights_lambert_pars_fragment:_y,lights_pars_begin:xy,lights_toon_fragment:yy,lights_toon_pars_fragment:My,lights_phong_fragment:Sy,lights_phong_pars_fragment:by,lights_physical_fragment:Ey,lights_physical_pars_fragment:Ty,lights_fragment_begin:wy,lights_fragment_maps:Ay,lights_fragment_end:Ry,lightprobes_pars_fragment:Cy,logdepthbuf_fragment:Py,logdepthbuf_pars_fragment:Iy,logdepthbuf_pars_vertex:Ly,logdepthbuf_vertex:Dy,map_fragment:Fy,map_pars_fragment:Ny,map_particle_fragment:ky,map_particle_pars_fragment:Uy,metalnessmap_fragment:Oy,metalnessmap_pars_fragment:By,morphinstance_vertex:zy,morphcolor_vertex:Vy,morphnormal_vertex:Hy,morphtarget_pars_vertex:Gy,morphtarget_vertex:Wy,normal_fragment_begin:Xy,normal_fragment_maps:qy,normal_pars_fragment:Yy,normal_pars_vertex:Zy,normal_vertex:$y,normalmap_pars_fragment:Ky,clearcoat_normal_fragment_begin:Jy,clearcoat_normal_fragment_maps:Qy,clearcoat_pars_fragment:jy,iridescence_pars_fragment:t2,opaque_fragment:e2,packing:n2,premultiplied_alpha_fragment:i2,project_vertex:r2,dithering_fragment:s2,dithering_pars_fragment:a2,roughnessmap_fragment:o2,roughnessmap_pars_fragment:l2,shadowmap_pars_fragment:c2,shadowmap_pars_vertex:u2,shadowmap_vertex:h2,shadowmask_pars_fragment:f2,skinbase_vertex:d2,skinning_pars_vertex:p2,skinning_vertex:m2,skinnormal_vertex:g2,specularmap_fragment:_2,specularmap_pars_fragment:x2,tonemapping_fragment:v2,tonemapping_pars_fragment:y2,transmission_fragment:M2,transmission_pars_fragment:S2,uv_pars_fragment:b2,uv_pars_vertex:E2,uv_vertex:T2,worldpos_vertex:w2,background_vert:A2,background_frag:R2,backgroundCube_vert:C2,backgroundCube_frag:P2,cube_vert:I2,cube_frag:L2,depth_vert:D2,depth_frag:F2,distance_vert:N2,distance_frag:k2,equirect_vert:U2,equirect_frag:O2,linedashed_vert:B2,linedashed_frag:z2,meshbasic_vert:V2,meshbasic_frag:H2,meshlambert_vert:G2,meshlambert_frag:W2,meshmatcap_vert:X2,meshmatcap_frag:q2,meshnormal_vert:Y2,meshnormal_frag:Z2,meshphong_vert:$2,meshphong_frag:K2,meshphysical_vert:J2,meshphysical_frag:Q2,meshtoon_vert:j2,meshtoon_frag:t3,points_vert:e3,points_frag:n3,shadow_vert:i3,shadow_frag:r3,sprite_vert:s3,sprite_frag:a3},rc=class extends Qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Fl(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Do(5,5,5),s=new Je({name:"CubemapFromEquirect",uniforms:Na(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jn,blending:La});s.uniforms.tEquirect.value=e;let a=new Ge(i,s),o=e.minFilter;return e.minFilter===Pi&&(e.minFilter=yn),new Uo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}},Vh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Uo(1,10,null),this._boxMesh=new Ge(new Do(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ts||t.mapping===js?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Hh(r,t,e){return new rc(r,{minFilter:Pi,generateMipmaps:t,type:Ii,colorSpace:El,depthBuffer:e})}function Ho(r,t,e){return new Je({name:r,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:jn,blending:La,depthTest:!1,depthWrite:!1})}function bg(r){return Ho(r+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Eg(r){return Ho(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var o3=256,Tg=256,l3=512,xp=class{constructor(t){this._cubeMapGenerator=new Vh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Oh(6/s),16),o3),o=Math.min(2*a,Tg),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Hh(a,!1,!1),n.texture.minFilter=yn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=c3());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Ts||t.mapping===js?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Oh(i),Tg),l3);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Hh(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function c3(){return Ho("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Nt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},cs={basic:{uniforms:vi([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:vi([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Jt(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:vi([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:vi([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:vi([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:vi([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:vi([Nt.points,Nt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:vi([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:vi([Nt.common,Nt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:vi([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:vi([Nt.sprite,Nt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:vi([Nt.common,Nt.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:vi([Nt.lights,Nt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};cs.physical={uniforms:vi([cs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var Bh={r:0,b:0,g:0},u3=new Ie,Xg=new re;Xg.set(-1,0,0,0,1,0,0,0,1);function h3(r,t,e,n,i,s){let a=new Jt(0),o=i===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,p=null;function x(T){let E=T.isScene===!0?T.background:null;if(E&&E.isTexture){let _=E.mapping;(_===Ts||_===js||_===Yl||_===Zl)&&T.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=m(T):E=t.get(E)}return E}function m(T){let E=T.background,_=d.get(T);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(T,_));let S=T.backgroundBlurriness;if(_.texture!==E||_.version!==E.pmremVersion||_.blurriness!==S){let A=E.image;if(!(A&&(E.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;p===null&&(p=new xp(r)),_.renderTarget=p.fromTexture(E,S,_.renderTarget),_.texture!==E&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),E.addEventListener("dispose",_.onTextureDispose),_.texture=E),_.version=E.pmremVersion,_.blurriness=S}return _.renderTarget.texture}function g(T){let E=!1,_=x(T);_===null?b(a,o):_&&_.isColor&&(b(_,1),E=!0);let S=r.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function v(T,E){let _=x(E);_&&_.isCubeTexture?(c===void 0&&(c=new Ge(new Do(1,1,1),new Je({name:"BackgroundCubeMaterial",uniforms:Na(cs.backgroundCube.uniforms),vertexShader:cs.backgroundCube.vertexShader,fragmentShader:cs.backgroundCube.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,A,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(u3.makeRotationFromEuler(E.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Xg),c.material.toneMapped=Me.getTransfer(_.colorSpace)!==Fe,(u!==_||f!==_.version||h!==r.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,h=r.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ge(new Hi(2,2),new Je({name:"BackgroundMaterial",uniforms:Na(cs.background.uniforms),vertexShader:cs.background.vertexShader,fragmentShader:cs.background.fragmentShader,side:ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Me.getTransfer(_.colorSpace)!==Fe,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||h!==r.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,h=r.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function b(T,E){T.getRGB(Bh,fp(r)),e.buffers.color.setClear(Bh.r,Bh.g,Bh.b,E,s)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(T,E=1){a.set(T),o=E,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,b(a,o)},render:g,addToRenderList:v,dispose:M}}function f3(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=h(null),s=i,a=!1;function o(D,L,F,U,V){let q=!1,N=f(D,U,F,L);s!==N&&(s=N,c(s.object)),q=d(D,U,F,V),q&&p(D,U,F,V),V!==null&&t.update(V,r.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,M(D,L,F,U),V!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return r.createVertexArray()}function c(D){return r.bindVertexArray(D)}function u(D){return r.deleteVertexArray(D)}function f(D,L,F,U){let V=U.wireframe===!0,q=n[L.id];q===void 0&&(q={},n[L.id]=q);let N=D.isInstancedMesh===!0?D.id:0,X=q[N];X===void 0&&(X={},q[N]=X);let W=X[F.id];W===void 0&&(W={},X[F.id]=W);let I=W[V];return I===void 0&&(I=h(l()),W[V]=I),I}function h(D){let L=[],F=[],U=[];for(let V=0;V<e;V++)L[V]=0,F[V]=0,U[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:U,object:D,attributes:{},index:null}}function d(D,L,F,U){let V=s.attributes,q=L.attributes,N=0,X=F.getAttributes();for(let W in X)if(X[W].location>=0){let lt=V[W],_t=q[W];if(_t===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(_t=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(_t=D.instanceColor)),lt===void 0||lt.attribute!==_t||_t&&lt.data!==_t.data)return!0;N++}return s.attributesNum!==N||s.index!==U}function p(D,L,F,U){let V={},q=L.attributes,N=0,X=F.getAttributes();for(let W in X)if(X[W].location>=0){let lt=q[W];lt===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(lt=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(lt=D.instanceColor));let _t={};_t.attribute=lt,lt&&lt.data&&(_t.data=lt.data),V[W]=_t,N++}s.attributes=V,s.attributesNum=N,s.index=U}function x(){let D=s.newAttributes;for(let L=0,F=D.length;L<F;L++)D[L]=0}function m(D){g(D,0)}function g(D,L){let F=s.newAttributes,U=s.enabledAttributes,V=s.attributeDivisors;F[D]=1,U[D]===0&&(r.enableVertexAttribArray(D),U[D]=1),V[D]!==L&&(r.vertexAttribDivisor(D,L),V[D]=L)}function v(){let D=s.newAttributes,L=s.enabledAttributes;for(let F=0,U=L.length;F<U;F++)L[F]!==D[F]&&(r.disableVertexAttribArray(F),L[F]=0)}function b(D,L,F,U,V,q,N){N===!0?r.vertexAttribIPointer(D,L,F,V,q):r.vertexAttribPointer(D,L,F,U,V,q)}function M(D,L,F,U){x();let V=U.attributes,q=F.getAttributes(),N=L.defaultAttributeValues;for(let X in q){let W=q[X];if(W.location>=0){let I=V[X];if(I===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(I=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(I=D.instanceColor)),I!==void 0){let lt=I.normalized,_t=I.itemSize,kt=t.get(I);if(kt===void 0)continue;let H=kt.buffer,dt=kt.type,it=kt.bytesPerElement,Ct=dt===r.INT||dt===r.UNSIGNED_INT||I.gpuType===nh;if(I.isInterleavedBufferAttribute){let yt=I.data,pt=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,Gt=I.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let Dt=0;Dt<W.locationSize;Dt++)g(W.location+Dt,yt.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Dt=0;Dt<W.locationSize;Dt++)m(W.location+Dt);r.bindBuffer(r.ARRAY_BUFFER,H);for(let Dt=0;Dt<W.locationSize;Dt++)b(W.location+Dt,_t/W.locationSize,dt,lt,pt*it,(Gt+_t/W.locationSize*Dt)*it,Ct)}else{if(I.isInstancedBufferAttribute){for(let yt=0;yt<W.locationSize;yt++)g(W.location+yt,I.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let yt=0;yt<W.locationSize;yt++)m(W.location+yt);r.bindBuffer(r.ARRAY_BUFFER,H);for(let yt=0;yt<W.locationSize;yt++)b(W.location+yt,_t/W.locationSize,dt,lt,_t*it,_t/W.locationSize*yt*it,Ct)}}else if(N!==void 0){let lt=N[X];if(lt!==void 0)switch(lt.length){case 2:r.vertexAttrib2fv(W.location,lt);break;case 3:r.vertexAttrib3fv(W.location,lt);break;case 4:r.vertexAttrib4fv(W.location,lt);break;default:r.vertexAttrib1fv(W.location,lt)}}}}v()}function T(){A();for(let D in n){let L=n[D];for(let F in L){let U=L[F];for(let V in U){let q=U[V];for(let N in q)u(q[N].object),delete q[N];delete U[V]}}delete n[D]}}function E(D){if(n[D.id]===void 0)return;let L=n[D.id];for(let F in L){let U=L[F];for(let V in U){let q=U[V];for(let N in q)u(q[N].object),delete q[N];delete U[V]}}delete n[D.id]}function _(D){for(let L in n){let F=n[L];for(let U in F){let V=F[U];if(V[D.id]===void 0)continue;let q=V[D.id];for(let N in q)u(q[N].object),delete q[N];delete V[D.id]}}}function S(D){for(let L in n){let F=n[L],U=D.isInstancedMesh===!0?D.id:0,V=F[U];if(V!==void 0){for(let q in V){let N=V[q];for(let X in N)u(N[X].object),delete N[X];delete V[q]}delete F[U],Object.keys(F).length===0&&delete n[L]}}}function A(){y(),a=!0,s!==i&&(s=i,c(s.object))}function y(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:A,resetDefaultState:y,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function d3(r,t,e){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(r.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];e.update(h,n,1)}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function p3(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(_){return!(_!==Wr&&n.convert(_)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let S=_===Ii&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==sr&&_!==Sr&&!S&&n.convert(_)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(te("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),b=r.getParameter(r.MAX_VARYING_VECTORS),M=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),T=r.getParameter(r.MAX_SAMPLES),E=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:M,maxSamples:T,samples:E}}function m3(r){let t=this,e=null,n=0,i=!1,s=!1,a=new nr,o=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||i;return i=h,n=f.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=r.get(f);if(!i||p===null||p.length===0||s&&!m)s?u(null):c();else{let v=s?0:n,b=v*4,M=g.clippingState||null;l.value=M,M=u(p,h,b,d);for(let T=0;T!==b;++T)M[T]=e[T];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,h,d,p){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,M=d;b!==x;++b,M+=4)a.copy(f[b]).applyMatrix4(v,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var wg=256,g3=3,_3=20,qg=256,Yg=16,x3=3,v3=new K,y3=new Jt,Gh=class r{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Vh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,s={}){let{size:a=256,position:o=v3}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(y3));let m=new Uo(n,i,u);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(wg,Oh(t))}_fromTexture(t,e){t.mapping===Ts||t.mapping===js?this._setSize(t.image.length===0?wg:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Hh(t,!1,!1),n=Math.log2(t)-g3;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Hh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=M3(),this._integrationMaterial=S3());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Yg);for(let a=0;a<=n;a++){let o=r.lodToRoughness(a,n);if(a>n-x3)s.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(qg*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=b3());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}};function M3(){return Ho("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qg}u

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
	`)}function S3(){return Ho("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Yg}},`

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
	`)}function b3(){return Ho("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_3}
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
	`)}function E3(r){let t=new WeakMap,e=new WeakMap,n=null;function i(h,d=!1){return h==null?null:d?a(h):s(h)}function s(h){if(h&&h.isTexture){let d=h.mapping;if(d===Yl||d===Zl)if(t.has(h)){let p=t.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let x=new rc(p.height);return x.fromEquirectangularTexture(r,h),t.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===Yl||d===Zl,x=d===Ts||d===js;if(p||x){let m=e.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Gh(r)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let v=h.image;return p&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Gh(r)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,d){return d===Yl?h.mapping=Ts:d===Zl&&(h.mapping=js),h}function l(h){let d=0,p=6;for(let x=0;x<p;x++)h[x]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function T3(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=r.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&ts("WebGLRenderer: "+n+" extension not supported."),i}}}function w3(r,t,e,n){let i={},s=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let x=s.get(p);x&&(t.remove(x),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function u(p){let x=p.attributes;for(let m in x)t.update(x[m],r.ARRAY_BUFFER)}function f(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,b=m.count>=65535?Il:Pl,M=new b(Math.ceil(v/3)*6,1),T=M.array;if(x!==null){let _=x.array;g=x.version;for(let S=0,A=0;S<v;S+=3){let y=_[S+0],D=_[S+1],L=_[S+2];T[A++]=y,T[A++]=D,T[A++]=D,T[A++]=L,T[A++]=L,T[A++]=y}}else{g=m.version;for(let _=0,S=0;_<v;_+=3){let A=_+0,y=_+1,D=_+2;T[S++]=A,T[S++]=y,T[S++]=y,T[S++]=D,T[S++]=D,T[S++]=A}}M.version=g;let E=s.get(p);E&&t.remove(E),s.set(p,M)}function h(p){let x=s.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&f(p)}else f(p);return s.get(p)}function d(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function A3(r,t,e){let n;function i(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,h){r.drawElements(n,h,s,f*a),e.update(h,n,1)}function c(f,h,d){d!==0&&(r.drawElementsInstanced(n,h,s,f*a,d),e.update(h,n,d))}function u(f,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,f,0,d);let x=0;for(let m=0;m<d;m++)x+=h[m];e.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function R3(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:Kt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function C3(r,t,e){let n=new WeakMap,i=new we;function s(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==f){let A=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",A)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],b=0;d===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let M=o.attributes.position.count*b,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let E=new Float32Array(M*T*4*f),_=new Rl(E,M,T,f);_.type=Sr,_.needsUpdate=!0;let S=b*4;for(let y=0;y<f;y++){let D=m[y],L=g[y],F=v[y],U=M*T*4*y;for(let V=0;V<D.count;V++){let q=V*S;d===!0&&(i.fromBufferAttribute(D,V),E[U+q+0]=i.x,E[U+q+1]=i.y,E[U+q+2]=i.z,E[U+q+3]=0),p===!0&&(i.fromBufferAttribute(L,V),E[U+q+4]=i.x,E[U+q+5]=i.y,E[U+q+6]=i.z,E[U+q+7]=0),x===!0&&(i.fromBufferAttribute(F,V),E[U+q+8]=i.x,E[U+q+9]=i.y,E[U+q+10]=i.z,E[U+q+11]=F.itemSize===4?i.w:1)}}h={count:f,texture:_,size:new ne(M,T)},n.set(o,h),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",h.size)}return{update:s}}function P3(r,t,e,n,i){let s=new WeakMap;function a(c){let u=i.render.frame,f=c.geometry,h=t.get(c,f);if(s.get(h)!==u&&(t.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return h}function o(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var I3={[Gd]:"LINEAR_TONE_MAPPING",[Wd]:"REINHARD_TONE_MAPPING",[Xd]:"CINEON_TONE_MAPPING",[qd]:"ACES_FILMIC_TONE_MAPPING",[Zd]:"AGX_TONE_MAPPING",[$d]:"NEUTRAL_TONE_MAPPING",[Yd]:"CUSTOM_TONE_MAPPING"};function L3(r,t,e,n,i,s){let a=new Qn(t,e,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new kn;u.setAttribute("position",new Ye([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ye([0,2,0,0,2,0],2));let f=new Vu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ge(u,f),d=new No(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,v=null,b=[],M=!1,T=performance.now();this.setSize=function(E,_){a.setSize(E,_),o!==null&&o.setSize(E,_),l!==null&&l.setSize(E,_);for(let S=0;S<b.length;S++){let A=b[S];A.setSize&&A.setSize(E,_)}},this.setEffects=function(E){b=E,M=b.length>0&&b[0].isRenderPass===!0;let _=a.width,S=a.height;b.length>0&&o===null&&(o=new Qn(_,S,{type:Ii,depthBuffer:!1,stencilBuffer:!1}),l=new Qn(_,S,{type:Ii,depthBuffer:!1,stencilBuffer:!1}));let A=i===!0&&b.some(y=>y.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&c===null&&(c=new Gr(_,S),s===!0&&(c.format=os,c.type=Fa)),a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let y=0;y<b.length;y++){let D=b[y];D.setSize&&D.setSize(_,S),A&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(E,_){if(m||E.toneMapping===Mr&&b.length===0)return!1;if(v=_,_!==null){let S=_.width,A=_.height;(a.width!==S||a.height!==A)&&this.setSize(S,A)}return M===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=Mr,!0},this.hasRenderPass=function(){return M},this.end=function(E){E.toneMapping=g,m=!0;let _=performance.now(),S=(_-T)/1e3;T=_;let A=a,y=o;for(let D=0;D<b.length;D++){let L=b[D];L.enabled!==!1&&(L.render(E,y,A,S),L.needsSwap!==!1&&(A=y,y=y===o?l:o))}if(p!==E.outputColorSpace||x!==E.toneMapping){p=E.outputColorSpace,x=E.toneMapping,f.defines={},Me.getTransfer(p)===Fe&&(f.defines.SRGB_TRANSFER="");let D=I3[x];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=A.texture,E.setRenderTarget(v),E.render(h,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var Zg=new Jn,$g=new Gr(1,1),Kg=new Nl(1),Jg=new Rl,Qg=new Nu,jg=new Fl,Ag=[],Rg=[],Cg=new Float32Array(16),Pg=new Float32Array(9),Ig=new Float32Array(4);function Go(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=Ag[i];if(s===void 0&&(s=new Float32Array(i),Ag[i]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function Hn(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Gn(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Xh(r,t){let e=Rg[t];e===void 0&&(e=new Int32Array(t),Rg[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function D3(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function F3(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Hn(e,t))return;r.uniform2fv(this.addr,t),Gn(e,t)}}function N3(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Hn(e,t))return;r.uniform3fv(this.addr,t),Gn(e,t)}}function k3(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Hn(e,t))return;r.uniform4fv(this.addr,t),Gn(e,t)}}function U3(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Hn(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Gn(e,t)}else{if(Hn(e,n))return;Ig.set(n),r.uniformMatrix2fv(this.addr,!1,Ig),Gn(e,n)}}function O3(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Hn(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Gn(e,t)}else{if(Hn(e,n))return;Pg.set(n),r.uniformMatrix3fv(this.addr,!1,Pg),Gn(e,n)}}function B3(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Hn(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Gn(e,t)}else{if(Hn(e,n))return;Cg.set(n),r.uniformMatrix4fv(this.addr,!1,Cg),Gn(e,n)}}function z3(r,t){let e=this.cache;t=Number(t),e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function V3(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Hn(e,t))return;r.uniform2iv(this.addr,t),Gn(e,t)}}function H3(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Hn(e,t))return;r.uniform3iv(this.addr,t),Gn(e,t)}}function G3(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Hn(e,t))return;r.uniform4iv(this.addr,t),Gn(e,t)}}function W3(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function X3(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Hn(e,t))return;r.uniform2uiv(this.addr,t),Gn(e,t)}}function q3(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Hn(e,t))return;r.uniform3uiv(this.addr,t),Gn(e,t)}}function Y3(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Hn(e,t))return;r.uniform4uiv(this.addr,t),Gn(e,t)}}function qh(r){return r.version===0&&(r.compareFunction=lp,r.needsUpdate=!0),r}function Z3(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=qh($g):s=Zg,e.setTexture2D(t||s,i)}function $3(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Qg,i)}function K3(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=qh(Kg):s=jg,e.setTextureCube(t||s,i)}function J3(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Jg,i)}function Q3(r){switch(r){case 5126:return D3;case 35664:return F3;case 35665:return N3;case 35666:return k3;case 35674:return U3;case 35675:return O3;case 35676:return B3;case 5124:case 35670:return z3;case 35667:case 35671:return V3;case 35668:case 35672:return H3;case 35669:case 35673:return G3;case 5125:return W3;case 36294:return X3;case 36295:return q3;case 36296:return Y3;case 35678:case 36198:case 36298:case 36306:case 35682:return Z3;case 35679:case 36299:case 36307:return $3;case 35680:case 36300:case 36308:case 36293:return K3;case 36289:case 36303:case 36311:case 36292:return J3}}function j3(r,t){r.uniform1fv(this.addr,t)}function tM(r,t){let e=Go(t,this.size,2);r.uniform2fv(this.addr,e)}function eM(r,t){let e=Go(t,this.size,3);r.uniform3fv(this.addr,e)}function nM(r,t){let e=Go(t,this.size,4);r.uniform4fv(this.addr,e)}function iM(r,t){let e=Go(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function rM(r,t){let e=Go(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function sM(r,t){let e=Go(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function aM(r,t){r.uniform1iv(this.addr,t)}function oM(r,t){r.uniform2iv(this.addr,t)}function lM(r,t){r.uniform3iv(this.addr,t)}function cM(r,t){r.uniform4iv(this.addr,t)}function uM(r,t){r.uniform1uiv(this.addr,t)}function hM(r,t){r.uniform2uiv(this.addr,t)}function fM(r,t){r.uniform3uiv(this.addr,t)}function dM(r,t){r.uniform4uiv(this.addr,t)}function pM(r,t,e){let n=this.cache,i=t.length,s=Xh(e,i);Hn(n,s)||(r.uniform1iv(this.addr,s),Gn(n,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=qh($g):a=Zg;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,s[o])}function mM(r,t,e){let n=this.cache,i=t.length,s=Xh(e,i);Hn(n,s)||(r.uniform1iv(this.addr,s),Gn(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Qg,s[a])}function gM(r,t,e){let n=this.cache,i=t.length,s=Xh(e,i);Hn(n,s)||(r.uniform1iv(this.addr,s),Gn(n,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=qh(Kg):a=jg;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,s[o])}function _M(r,t,e){let n=this.cache,i=t.length,s=Xh(e,i);Hn(n,s)||(r.uniform1iv(this.addr,s),Gn(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Jg,s[a])}function xM(r){switch(r){case 5126:return j3;case 35664:return tM;case 35665:return eM;case 35666:return nM;case 35674:return iM;case 35675:return rM;case 35676:return sM;case 5124:case 35670:return aM;case 35667:case 35671:return oM;case 35668:case 35672:return lM;case 35669:case 35673:return cM;case 5125:return uM;case 36294:return hM;case 36295:return fM;case 36296:return dM;case 35678:case 36198:case 36298:case 36306:case 35682:return pM;case 35679:case 36299:case 36307:return mM;case 35680:case 36300:case 36308:case 36293:return gM;case 36289:case 36303:case 36311:case 36292:return _M}}var vp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Q3(e.type)}},yp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=xM(e.type)}},Mp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(t,e[o.id],n)}}},gp=/(\w+)(\])?(\[|\.)?/g;function Lg(r,t){r.seq.push(t),r.map[t.id]=t}function vM(r,t,e){let n=r.name,i=n.length;for(gp.lastIndex=0;;){let s=gp.exec(n),a=gp.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Lg(e,c===void 0?new vp(o,r,t):new yp(o,r,t));break}else{let f=e.map[o];f===void 0&&(f=new Mp(o),Lg(e,f)),e=f}}}var Vo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);vM(o,l,this)}let i=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):s.push(a);i.length>0&&(this.seq=i.concat(s))}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Dg(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var yM=37297,MM=0;function SM(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=i;a<s;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Fg=new re;function bM(r){Me._getMatrix(Fg,Me.workingColorSpace,r);let t=`mat3( ${Fg.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(r)){case Tl:return[t,"LinearTransferOETF"];case Fe:return[t,"sRGBTransferOETF"];default:return te("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Ng(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+SM(r.getShaderSource(t),o)}else return s}function EM(r,t){let e=bM(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var TM={[Gd]:"Linear",[Wd]:"Reinhard",[Xd]:"Cineon",[qd]:"ACESFilmic",[Zd]:"AgX",[$d]:"Neutral",[Yd]:"Custom"};function wM(r,t){let e=TM[t];return e===void 0?(te("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var zh=new K;function AM(){Me.getLuminanceCoefficients(zh);let r=zh.x.toFixed(4),t=zh.y.toFixed(4),e=zh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function RM(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ic).join(`
`)}function CM(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function PM(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function ic(r){return r!==""}function kg(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ug(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var IM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sp(r){return r.replace(IM,LM)}function LM(r,t){let e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Sp(e)}var DM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Og(r){return r.replace(DM,FM)}function FM(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Bg(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var NM={[Wl]:"SHADOWMAP_TYPE_PCF",[Oo]:"SHADOWMAP_TYPE_VSM"};function kM(r){return NM[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var UM={[js]:"ENVMAP_MODE_REFRACTION"};function OM(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":UM[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var BM={[Hd]:"ENVMAP_BLENDING_MULTIPLY",[j0]:"ENVMAP_BLENDING_MIX",[tg]:"ENVMAP_BLENDING_ADD"};function zM(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":BM[r.combine]||"ENVMAP_BLENDING_NONE"}function VM(r,t,e,n){let i=r.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=kM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=OM(e),f=zM(e),h=RM(e),d=CM(s),p=i.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ic).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ic).join(`
`),m.length>0&&(m+=`
`)):(x=[Bg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ic).join(`
`),m=[Bg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mr?"#define TONE_MAPPING":"",e.toneMapping!==Mr?he.tonemapping_pars_fragment:"",e.toneMapping!==Mr?wM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,EM("linearToOutputTexel",e.outputColorSpace),AM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ic).join(`
`)),a=Sp(a),a=kg(a,e),a=Ug(a,e),o=Sp(o),o=kg(o,e),o=Ug(o,e),a=Og(a),o=Og(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===cp?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+a,b=g+m+o,M=Dg(i,i.VERTEX_SHADER,v),T=Dg(i,i.FRAGMENT_SHADER,b);i.attachShader(p,M),i.attachShader(p,T),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function E(y){if(r.debug.checkShaderErrors){let D=i.getProgramInfoLog(p)||"",L=i.getShaderInfoLog(M)||"",F=i.getShaderInfoLog(T)||"",U=D.trim(),V=L.trim(),q=F.trim(),N=!0,X=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(N=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,p,M,T);else{let W=Ng(i,M,"vertex"),I=Ng(i,T,"fragment");Kt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+U+`
`+W+`
`+I)}else U!==""?te("WebGLProgram: Program Info Log:",U):(V===""||q==="")&&(X=!1);X&&(y.diagnostics={runnable:N,programLog:U,vertexShader:{log:V,prefix:x},fragmentShader:{log:q,prefix:m}})}i.deleteShader(M),i.deleteShader(T),_=new Vo(i,p),S=PM(i,p)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=i.getProgramParameter(p,yM)),A},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=MM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=T,this}var HM=0,bp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ep(t),e.set(t,n)),n}},Ep=class{constructor(t){this.id=HM++,this.code=t,this.usedTimes=0}};function GM(r){return r===ta||r===jl||r===tc}function WM(r,t,e,n,i,s){let a=new Po,o=new bp,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,S,A,y,D,L){let F=y.fog,U=D.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?y.environment:null,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,N=t.get(_.envMap||V,q),X=h[_.type],W=n.precision;_.precision!==null&&(W=n.getMaxPrecision(_.precision),W!==_.precision&&te("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));let I=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,lt=I!==void 0?I.length:0,_t=0;U.morphAttributes.position!==void 0&&(_t=1),U.morphAttributes.normal!==void 0&&(_t=2),U.morphAttributes.color!==void 0&&(_t=3);let kt,H,dt,it;if(X){let ot=cs[X];kt=ot.vertexShader,H=ot.fragmentShader}else{kt=_.vertexShader,H=_.fragmentShader;let ot=o.getVertexShaderStage(_),wt=o.getFragmentShaderStage(_);o.update(_,ot,wt),dt=ot.id,it=wt.id}let Ct=r.getRenderTarget(),yt=r.state.buffers.depth.getReversed(),pt=D.isInstancedMesh===!0,Gt=D.isBatchedMesh===!0,Dt=!!_.map,qt=!!_.matcap,Bt=!!N,Wt=Bt&&N.isPMREMTexture===!0,ae=!!_.aoMap,pe=!!_.lightMap,nt=!!_.bumpMap&&_.wireframe===!1,oe=!!_.normalMap,xe=!!_.displacementMap,Le=!!_.emissiveMap,le=!!_.metalnessMap,Ve=!!_.roughnessMap,en=_.anisotropy>0,G=_.clearcoat>0,Ce=_.diffuseRoughness>0,Yt=_.dispersion>0,Qt=_.retroreflectivity>0,Mt=_.iridescence>0,ve=_.sheen>0,zt=_.transmission>0,Ht=en&&!!_.anisotropyMap,P=G&&!!_.clearcoatMap,w=G&&!!_.clearcoatNormalMap,Z=G&&!!_.clearcoatRoughnessMap,ft=Ce&&!!_.diffuseRoughnessMap,rt=Mt&&!!_.iridescenceMap,St=Mt&&!!_.iridescenceThicknessMap,Tt=ve&&!!_.sheenColorMap,J=ve&&!!_.sheenRoughnessMap,at=!!_.specularMap,vt=!!_.specularColorMap,Lt=!!_.specularIntensityMap,k=zt&&!!_.transmissionMap,st=zt&&!!_.thicknessMap,tt=!!_.gradientMap,xt=!!_.alphaMap,At=_.alphaTest>0,ct=!!_.alphaHash,gt=!!_.extensions,Q=Mr;_.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(Q=r.toneMapping);let ht=Wt?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,mt={shaderID:X,shaderType:_.type,shaderName:_.name,vertexShader:kt,fragmentShader:H,defines:_.defines,customVertexShaderID:dt,customFragmentShaderID:it,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:Gt,batchingColor:Gt&&D._colorsTexture!==null,instancing:pt,instancingColor:pt&&D.instanceColor!==null,instancingMorph:pt&&D.morphTexture!==null,outputColorSpace:Ct===null?r.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:Me.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Dt,matcap:qt,envMap:Bt,envMapMode:Bt&&N.mapping,envMapPMREM:Wt,envMapMaxLod:Wt?ht.length-1:null,envMapSize:Wt?ht[0].width:null,aoMap:ae,lightMap:pe,bumpMap:nt,normalMap:oe,displacementMap:xe,emissiveMap:Le,normalMapObjectSpace:oe&&_.normalMapType===ig,normalMapTangentSpace:oe&&_.normalMapType===sp,packedNormalMap:oe&&_.normalMapType===sp&&GM(_.normalMap.format),metalnessMap:le,roughnessMap:Ve,anisotropy:en,anisotropyMap:Ht,clearcoat:G,clearcoatMap:P,clearcoatNormalMap:w,clearcoatRoughnessMap:Z,diffuseRoughness:Ce,diffuseRoughnessMap:ft,dispersion:Yt,retroreflection:Qt,iridescence:Mt,iridescenceMap:rt,iridescenceThicknessMap:St,sheen:ve,sheenColorMap:Tt,sheenRoughnessMap:J,specularMap:at,specularColorMap:vt,specularIntensityMap:Lt,transmission:zt,transmissionMap:k,thicknessMap:st,gradientMap:tt,opaque:_.transparent===!1&&_.blending===Bo&&_.alphaToCoverage===!1,alphaMap:xt,alphaTest:At,alphaHash:ct,combine:_.combine,mapUv:Dt&&d(_.map.channel),aoMapUv:ae&&d(_.aoMap.channel),lightMapUv:pe&&d(_.lightMap.channel),bumpMapUv:nt&&d(_.bumpMap.channel),normalMapUv:oe&&d(_.normalMap.channel),displacementMapUv:xe&&d(_.displacementMap.channel),emissiveMapUv:Le&&d(_.emissiveMap.channel),metalnessMapUv:le&&d(_.metalnessMap.channel),roughnessMapUv:Ve&&d(_.roughnessMap.channel),anisotropyMapUv:Ht&&d(_.anisotropyMap.channel),clearcoatMapUv:P&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ft&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:St&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(_.sheenRoughnessMap.channel),specularMapUv:at&&d(_.specularMap.channel),specularColorMapUv:vt&&d(_.specularColorMap.channel),specularIntensityMapUv:Lt&&d(_.specularIntensityMap.channel),transmissionMapUv:k&&d(_.transmissionMap.channel),thicknessMapUv:st&&d(_.thicknessMap.channel),alphaMapUv:xt&&d(_.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(oe||en),vertexNormals:!!U.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!U.attributes.uv&&(Dt||xt),fog:!!F,useFog:_.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||U.attributes.normal===void 0&&oe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:yt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:_t,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(ot=>ot.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:r.shadowMap.enabled&&A.length>0,shadowMapType:r.shadowMap.type,toneMapping:Q,decodeVideoTexture:Dt&&_.map.isVideoTexture===!0&&Me.getTransfer(_.map.colorSpace)===Fe,decodeVideoTextureEmissive:Le&&_.emissiveMap.isVideoTexture===!0&&Me.getTransfer(_.emissiveMap.colorSpace)===Fe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===as,flipSided:_.side===jn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:gt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(gt&&_.extensions.multiDraw===!0||Gt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return mt.vertexUv1s=l.has(1),mt.vertexUv2s=l.has(2),mt.vertexUv3s=l.has(3),l.clear(),mt}function x(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let A in _.defines)S.push(A),S.push(_.defines[A]);return _.isRawShaderMaterial===!1&&(m(S,_),g(S,_)),S.push(_.customProgramCacheKey),S.join()}function m(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function g(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let S=h[_.type],A;if(S){let y=cs[S];A=yg.clone(y.uniforms)}else A=_.uniforms;return A}function b(_,S){let A=u.get(S);return A!==void 0?++A.usedTimes:(A=new VM(r,S,_,i),c.push(A),u.set(S,A)),A}function M(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function T(_){o.remove(_)}function E(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:b,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:E}}function XM(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function qM(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function zg(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Vg(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,p,x,m,g){let v=r[t];return v===void 0?(v={id:h.id,object:h,geometry:d,material:p,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:g},r[t]=v):(v.id=h.id,v.object=h,v.geometry=d,v.material=p,v.materialVariant=a(h),v.groupOrder=x,v.renderOrder=h.renderOrder,v.z=m,v.group=g),t++,v}function l(h,d,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);let b=o(h,d,p,x,m,g);p.transmission>0?n.push(b):p.transparent===!0?i.push(b):e.push(b)}function c(h,d,p,x,m,g){let v=o(h,d,p,x,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):e.unshift(v)}function u(h,d){e.length>1&&e.sort(h||qM),n.length>1&&n.sort(d||zg),i.length>1&&i.sort(d||zg)}function f(){for(let h=t,d=r.length;h<d;h++){let p=r[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:f,sort:u}}function YM(){let r=new WeakMap;function t(n,i){let s=r.get(n),a;return s===void 0?(a=new Vg,r.set(n,[a])):i>=s.length?(a=new Vg,s.push(a)):a=s[i],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function ZM(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new K,color:new Jt};break;case"SpotLight":e={position:new K,direction:new K,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new K,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new K,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new K,halfWidth:new K,halfHeight:new K};break}return r[t.id]=e,e}}}function $M(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var KM=0;function JM(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function QM(r){let t=new ZM,e=$M(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new K,s=new Ie,a=new Ie;function o(c){let u=0,f=0,h=0,d=0,p=0,x=0,m=0,g=0,v=0,b=0,M=0,T=0,E=0,_=0,S=0,A=0;c.sort(JM);for(let D=0,L=c.length;D<L;D++){let F=c[D],U=F.color,V=F.intensity,q=F.distance,N=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===ta?N=F.shadow.map.texture:N=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)u+=U.r*V,f+=U.g*V,h+=U.b*V;else if(F.isSunLight){let X=t.get(F);if(X.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let W=F.shadow,I=e.get(F);I.shadowIntensity=W.intensity,I.shadowBias=W.bias,I.shadowNormalBias=W.normalBias,I.shadowRadius=W.radius,I.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=I,n.sunShadowMap[p]=N;let lt=W.getViewportCount();for(let _t=0;_t<lt;_t++)n.sunShadowMatrix[x+_t]=W.getMatrix(_t),n.sunShadowCascade[x+_t]=W._cascadeData[_t];x+=lt,p++}n.sun[d]=X,d++}else if(F.isDirectionalLight){let X=t.get(F);if(X.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let W=F.shadow,I=e.get(F);I.shadowIntensity=W.intensity,I.shadowBias=W.bias,I.shadowNormalBias=W.normalBias,I.shadowRadius=W.radius,I.shadowMapSize=W.mapSize,n.directionalShadow[m]=I,n.directionalShadowMap[m]=N,n.directionalShadowMatrix[m]=F.shadow.matrix,T++}n.directional[m]=X,m++}else if(F.isSpotLight){let X=t.get(F);X.position.setFromMatrixPosition(F.matrixWorld),X.color.copy(U).multiplyScalar(V),X.distance=q,X.coneCos=Math.cos(F.angle),X.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),X.decay=F.decay,n.spot[v]=X;let W=F.shadow;if(F.map&&(n.spotLightMap[S]=F.map,S++,W.updateMatrices(F),F.castShadow&&A++),n.spotLightMatrix[v]=W.matrix,F.castShadow){let I=e.get(F);I.shadowIntensity=W.intensity,I.shadowBias=W.bias,I.shadowNormalBias=W.normalBias,I.shadowRadius=W.radius,I.shadowMapSize=W.mapSize,n.spotShadow[v]=I,n.spotShadowMap[v]=N,_++}v++}else if(F.isRectAreaLight){let X=t.get(F);X.color.copy(U).multiplyScalar(V),X.halfWidth.set(F.width*.5,0,0),X.halfHeight.set(0,F.height*.5,0),n.rectArea[b]=X,b++}else if(F.isPointLight){let X=t.get(F);if(X.color.copy(F.color).multiplyScalar(F.intensity),X.distance=F.distance,X.decay=F.decay,F.castShadow){let W=F.shadow,I=e.get(F);I.shadowIntensity=W.intensity,I.shadowBias=W.bias,I.shadowNormalBias=W.normalBias,I.shadowRadius=W.radius,I.shadowMapSize=W.mapSize,I.shadowCameraNear=W.camera.near,I.shadowCameraFar=W.camera.far,n.pointShadow[g]=I,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=F.shadow.matrix,E++}n.point[g]=X,g++}else if(F.isHemisphereLight){let X=t.get(F);X.skyColor.copy(F.color).multiplyScalar(V),X.groundColor.copy(F.groundColor).multiplyScalar(V),n.hemi[M]=X,M++}}b>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let y=n.hash;(y.sunLength!==d||y.directionalLength!==m||y.pointLength!==g||y.spotLength!==v||y.rectAreaLength!==b||y.hemiLength!==M||y.numSunShadows!==p||y.numDirectionalShadows!==T||y.numPointShadows!==E||y.numSpotShadows!==_||y.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=b,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-A,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=A,y.sunLength=d,y.directionalLength=m,y.pointLength=g,y.spotLength=v,y.rectAreaLength=b,y.hemiLength=M,y.numSunShadows=p,y.numDirectionalShadows=T,y.numPointShadows=E,y.numSpotShadows=_,y.numSpotMaps=S,n.version=KM++)}function l(c,u){let f=0,h=0,d=0,p=0,x=0,m=0,g=u.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let M=c[v];if(M.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),f++}else if(M.isDirectionalLight){let T=n.directional[h];T.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(g),h++}else if(M.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),a.identity(),s.copy(M.matrixWorld),s.premultiply(g),a.extractRotation(s),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Hg(r){let t=new QM(r),e=[],n=[],i=[];function s(f){u.camera=f,e.length=0,n.length=0,i.length=0}function a(f){f.isLightProbeGrid?i.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),i.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function jM(r){let t=new WeakMap;function e(i,s=0){let a=t.get(i),o;return a===void 0?(o=new Hg(r),t.set(i,[o])):s>=a.length?(o=new Hg(r),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var tS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eS=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,nS=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],iS=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],Gg=new Ie,nc=new K,_p=new K;function rS(r,t,e){let n=new Pa,i=new ne,s=new ne,a=new we,o=new Hu,l=new Gu,c={},u=e.maxTextureSize,f={[ss]:jn,[jn]:ss,[as]:as},h=new Je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:tS,fragmentShader:eS}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new kn;p.setAttribute("position",new xi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ge(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wl;let g=this.type;this.render=function(E,_,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===U0&&(te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Wl);let A=r.getRenderTarget(),y=r.getActiveCubeFace(),D=r.getActiveMipmapLevel(),L=r.state;L.setBlending(La),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let F=g!==this.type;F&&_.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(V=>V.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,V=E.length;U<V;U++){let q=E[U],N=q.shadow;if(N===void 0){te("WebGLShadowMap:",q,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;i.copy(N.mapSize);let X=N.getFrameExtents();i.multiply(X),s.copy(N.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/X.x),i.x=s.x*X.x,N.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/X.y),i.y=s.y*X.y,N.mapSize.y=s.y));let W=r.state.buffers.depth.getReversed();if(N.camera._reversedDepth=W,N.map===null||F===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Oo){if(q.isPointLight){te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Qn(i.x,i.y,{format:ta,type:Ii,minFilter:yn,magFilter:yn,generateMipmaps:!1}),N.map.texture.name=q.name+".shadowMap",N.map.depthTexture=new Gr(i.x,i.y,Sr),N.map.depthTexture.name=q.name+".shadowMapDepth",N.map.depthTexture.format=es,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=pn,N.map.depthTexture.magFilter=pn}else q.isPointLight?(N.map=new rc(i.x),N.map.depthTexture=new Nl(i.x,ar)):(N.map=new Qn(i.x,i.y),N.map.depthTexture=new Gr(i.x,i.y,ar)),N.map.depthTexture.name=q.name+".shadowMap",N.map.depthTexture.format=es,this.type===Wl?(N.map.depthTexture.compareFunction=W?op:ap,N.map.depthTexture.minFilter=yn,N.map.depthTexture.magFilter=yn):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=pn,N.map.depthTexture.magFilter=pn);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==i.x||N.map.height!==i.y)&&N.map.setSize(i.x,i.y);let I=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();q.isPointLight!==!0&&N.updateMatrices(q,S);let lt=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:S.layers;for(let _t=0;_t<I;_t++){let kt=N.getCamera(_t);if(q.isPointLight){let H=N.camera,dt=N.matrix,it=q.distance||H.far;it!==H.far&&(H.far=it,H.updateProjectionMatrix()),nc.setFromMatrixPosition(q.matrixWorld),H.position.copy(nc),_p.copy(H.position),_p.add(nS[_t]),H.up.copy(iS[_t]),H.lookAt(_p),H.updateMatrixWorld(),dt.makeTranslation(-nc.x,-nc.y,-nc.z),Gg.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Gg,H.coordinateSystem,H.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)r.setRenderTarget(N.map,_t),r.clear();else{_t===0&&(r.setRenderTarget(N.map),r.clear());let H=N.getViewport(_t);a.set(s.x*H.x,s.y*H.y,s.x*H.z,s.y*H.w),L.viewport(a)}n=N.getFrustum(_t),M(_,S,kt,q,lt,this.type)}N.isPointLightShadow!==!0&&this.type===Oo&&v(N,S),N.needsUpdate=!1}g=this.type,m.needsUpdate=!1,r.setRenderTarget(A,y,D)};function v(E,_){let S=t.update(x);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new Qn(i.x,i.y,{format:ta,type:Ii}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(_,null,S,h,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(_,null,S,d,x,null)}function b(E,_,S,A){let y=null,D=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)y=D;else if(y=S.isPointLight===!0?l:o,r.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let L=y.uuid,F=_.uuid,U=c[L];U===void 0&&(U={},c[L]=U);let V=U[F];V===void 0&&(V=y.clone(),U[F]=V,_.addEventListener("dispose",T)),y=V}if(y.visible=_.visible,y.wireframe=_.wireframe,A===Oo?y.side=_.shadowSide!==null?_.shadowSide:_.side:y.side=_.shadowSide!==null?_.shadowSide:f[_.side],y.alphaMap=_.alphaMap,y.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,y.map=_.map,y.clipShadows=_.clipShadows,y.clippingPlanes=_.clippingPlanes,y.clipIntersection=_.clipIntersection,y.displacementMap=_.displacementMap,y.displacementScale=_.displacementScale,y.displacementBias=_.displacementBias,y.wireframeLinewidth=_.wireframeLinewidth,y.linewidth=_.linewidth,S.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let L=r.properties.get(y);L.light=S}return y}function M(E,_,S,A,y,D){if(E.visible===!1)return;if(E.layers.test(y)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===Oo)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let U=t.update(E),V=E.material;if(Array.isArray(V)){let q=U.groups;for(let N=0,X=q.length;N<X;N++){let W=q[N],I=V[W.materialIndex];if(I&&I.visible){let lt=b(E,I,A,D);E.onBeforeShadow(r,E,_,S,U,lt,W),r.renderBufferDirect(S,null,U,lt,E,W),E.onAfterShadow(r,E,_,S,U,lt,W)}}}else if(V.visible){let q=b(E,V,A,D);E.onBeforeShadow(r,E,_,S,U,q,null),r.renderBufferDirect(S,null,U,q,E,null),E.onAfterShadow(r,E,_,S,U,q,null)}}let F=E.children;for(let U=0,V=F.length;U<V;U++)M(F[U],_,S,A,y,D)}function T(E){E.target.removeEventListener("dispose",T);for(let S in c){let A=c[S],y=E.target.uuid;y in A&&(A[y].dispose(),delete A[y])}}}function sS(r,t){function e(){let k=!1,st=new we,tt=null,xt=new we(0,0,0,0);return{setMask:function(At){tt!==At&&!k&&(r.colorMask(At,At,At,At),tt=At)},setLocked:function(At){k=At},setClear:function(At,ct,gt,Q,ht){ht===!0&&(At*=Q,ct*=Q,gt*=Q),st.set(At,ct,gt,Q),xt.equals(st)===!1&&(r.clearColor(At,ct,gt,Q),xt.copy(st))},reset:function(){k=!1,tt=null,xt.set(-1,0,0,0)}}}function n(){let k=!1,st=!1,tt=null,xt=null,At=null;return{setReversed:function(ct){if(st!==ct){let gt=t.get("EXT_clip_control");ct?gt.clipControlEXT(gt.LOWER_LEFT_EXT,gt.ZERO_TO_ONE_EXT):gt.clipControlEXT(gt.LOWER_LEFT_EXT,gt.NEGATIVE_ONE_TO_ONE_EXT),st=ct;let Q=At;At=null,this.setClear(Q)}},getReversed:function(){return st},setTest:function(ct){ct?yt(r.DEPTH_TEST):pt(r.DEPTH_TEST)},setMask:function(ct){tt!==ct&&!k&&(r.depthMask(ct),tt=ct)},setFunc:function(ct){if(st&&(ct=pg[ct]),xt!==ct){switch(ct){case bu:r.depthFunc(r.NEVER);break;case Eu:r.depthFunc(r.ALWAYS);break;case Tu:r.depthFunc(r.LESS);break;case wo:r.depthFunc(r.LEQUAL);break;case wu:r.depthFunc(r.EQUAL);break;case Au:r.depthFunc(r.GEQUAL);break;case Ru:r.depthFunc(r.GREATER);break;case Cu:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}xt=ct}},setLocked:function(ct){k=ct},setClear:function(ct){At!==ct&&(At=ct,st&&(ct=1-ct),r.clearDepth(ct))},reset:function(){k=!1,tt=null,xt=null,At=null,st=!1}}}function i(){let k=!1,st=null,tt=null,xt=null,At=null,ct=null,gt=null,Q=null,ht=null;return{setTest:function(mt){k||(mt?yt(r.STENCIL_TEST):pt(r.STENCIL_TEST))},setMask:function(mt){st!==mt&&!k&&(r.stencilMask(mt),st=mt)},setFunc:function(mt,ot,wt){(tt!==mt||xt!==ot||At!==wt)&&(r.stencilFunc(mt,ot,wt),tt=mt,xt=ot,At=wt)},setOp:function(mt,ot,wt){(ct!==mt||gt!==ot||Q!==wt)&&(r.stencilOp(mt,ot,wt),ct=mt,gt=ot,Q=wt)},setLocked:function(mt){k=mt},setClear:function(mt){ht!==mt&&(r.clearStencil(mt),ht=mt)},reset:function(){k=!1,st=null,tt=null,xt=null,At=null,ct=null,gt=null,Q=null,ht=null}}}let s=new e,a=new n,o=new i,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,b=null,M=null,T=null,E=null,_=null,S=new Jt(0,0,0),A=0,y=!1,D=null,L=null,F=null,U=null,V=null,q=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,X=0,W=r.getParameter(r.VERSION);W.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(W)[1]),N=X>=1):W.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),N=X>=2);let I=null,lt={},_t=r.getParameter(r.SCISSOR_BOX),kt=r.getParameter(r.VIEWPORT),H=new we().fromArray(_t),dt=new we().fromArray(kt);function it(k,st,tt,xt){let At=new Uint8Array(4),ct=r.createTexture();r.bindTexture(k,ct),r.texParameteri(k,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(k,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let gt=0;gt<tt;gt++)k===r.TEXTURE_3D||k===r.TEXTURE_2D_ARRAY?r.texImage3D(st,0,r.RGBA,1,1,xt,0,r.RGBA,r.UNSIGNED_BYTE,At):r.texImage2D(st+gt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,At);return ct}let Ct={};Ct[r.TEXTURE_2D]=it(r.TEXTURE_2D,r.TEXTURE_2D,1),Ct[r.TEXTURE_CUBE_MAP]=it(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[r.TEXTURE_2D_ARRAY]=it(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Ct[r.TEXTURE_3D]=it(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),yt(r.DEPTH_TEST),a.setFunc(wo),oe(!1),xe(Od),yt(r.CULL_FACE),pe(La);function yt(k){u[k]!==!0&&(r.enable(k),u[k]=!0)}function pt(k){u[k]!==!1&&(r.disable(k),u[k]=!1)}function Gt(k,st){return k===r.FRAMEBUFFER?h[r.DRAW_FRAMEBUFFER]===st&&h[r.READ_FRAMEBUFFER]===st?!1:(r.bindFramebuffer(r.FRAMEBUFFER,st),h[r.DRAW_FRAMEBUFFER]=st,h[r.READ_FRAMEBUFFER]=st,!0):h[k]===st?!1:(r.bindFramebuffer(k,st),h[k]=st,!0)}function Dt(k){return k===r.FRAMEBUFFER&&(k=r.DRAW_FRAMEBUFFER),h[k]||null}function qt(k,st){let tt=p,xt=!1;if(k){tt=d.get(st),tt===void 0&&(tt=[],d.set(st,tt));let At=k.textures;if(tt.length!==At.length||tt[0]!==r.COLOR_ATTACHMENT0){for(let ct=0,gt=At.length;ct<gt;ct++)tt[ct]=r.COLOR_ATTACHMENT0+ct;tt.length=At.length,xt=!0}}else tt[0]!==r.BACK&&(tt[0]=r.BACK,xt=!0);xt&&r.drawBuffers(tt)}function Bt(k){return x!==k?(r.useProgram(k),x=k,!0):!1}let Wt={[Da]:r.FUNC_ADD,[O0]:r.FUNC_SUBTRACT,[B0]:r.FUNC_REVERSE_SUBTRACT};Wt[z0]=r.MIN,Wt[V0]=r.MAX;let ae={[Qs]:r.ZERO,[yr]:r.ONE,[H0]:r.SRC_COLOR,[Xl]:r.SRC_ALPHA,[Z0]:r.SRC_ALPHA_SATURATE,[q0]:r.DST_COLOR,[W0]:r.DST_ALPHA,[G0]:r.ONE_MINUS_SRC_COLOR,[ql]:r.ONE_MINUS_SRC_ALPHA,[Y0]:r.ONE_MINUS_DST_COLOR,[X0]:r.ONE_MINUS_DST_ALPHA,[$0]:r.CONSTANT_COLOR,[K0]:r.ONE_MINUS_CONSTANT_COLOR,[J0]:r.CONSTANT_ALPHA,[Q0]:r.ONE_MINUS_CONSTANT_ALPHA};function pe(k,st,tt,xt,At,ct,gt,Q,ht,mt){if(k===La){m===!0&&(pt(r.BLEND),m=!1);return}if(m===!1&&(yt(r.BLEND),m=!0),k!==Js){if(k!==g||mt!==y){if((v!==Da||T!==Da)&&(r.blendEquation(r.FUNC_ADD),v=Da,T=Da),mt)switch(k){case Bo:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Bd:r.blendFunc(r.ONE,r.ONE);break;case zd:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Vd:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Kt("WebGLState: Invalid blending: ",k);break}else switch(k){case Bo:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Bd:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case zd:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vd:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",k);break}b=null,M=null,E=null,_=null,S.set(0,0,0),A=0,g=k,y=mt}return}At=At||st,ct=ct||tt,gt=gt||xt,(st!==v||At!==T)&&(r.blendEquationSeparate(Wt[st],Wt[At]),v=st,T=At),(tt!==b||xt!==M||ct!==E||gt!==_)&&(r.blendFuncSeparate(ae[tt],ae[xt],ae[ct],ae[gt]),b=tt,M=xt,E=ct,_=gt),(Q.equals(S)===!1||ht!==A)&&(r.blendColor(Q.r,Q.g,Q.b,ht),S.copy(Q),A=ht),g=k,y=!1}function nt(k,st){k.side===as?pt(r.CULL_FACE):yt(r.CULL_FACE);let tt=k.side===jn;st&&(tt=!tt),oe(tt),k.blending===Bo&&k.transparent===!1?pe(La):pe(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),s.setMask(k.colorWrite);let xt=k.stencilWrite;o.setTest(xt),xt&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),le(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?yt(r.SAMPLE_ALPHA_TO_COVERAGE):pt(r.SAMPLE_ALPHA_TO_COVERAGE)}function oe(k){D!==k&&(k?r.frontFace(r.CW):r.frontFace(r.CCW),D=k)}function xe(k){k!==N0?(yt(r.CULL_FACE),k!==L&&(k===Od?r.cullFace(r.BACK):k===k0?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):pt(r.CULL_FACE),L=k}function Le(k){k!==F&&(N&&r.lineWidth(k),F=k)}function le(k,st,tt){k?(yt(r.POLYGON_OFFSET_FILL),(U!==st||V!==tt)&&(U=st,V=tt,a.getReversed()&&(st=-st,tt=-tt),r.polygonOffset(st,tt))):pt(r.POLYGON_OFFSET_FILL)}function Ve(k){k?yt(r.SCISSOR_TEST):pt(r.SCISSOR_TEST)}function en(k){k===void 0&&(k=r.TEXTURE0+q-1),I!==k&&(r.activeTexture(k),I=k)}function G(k,st,tt){tt===void 0&&(I===null?tt=r.TEXTURE0+q-1:tt=I);let xt=lt[tt];xt===void 0&&(xt={type:void 0,texture:void 0},lt[tt]=xt),(xt.type!==k||xt.texture!==st)&&(I!==tt&&(r.activeTexture(tt),I=tt),r.bindTexture(k,st||Ct[k]),xt.type=k,xt.texture=st)}function Ce(){let k=lt[I];k!==void 0&&k.type!==void 0&&(r.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Yt(){try{r.compressedTexImage2D(...arguments)}catch(k){Kt("WebGLState:",k)}}function Qt(){try{r.compressedTexImage3D(...arguments)}catch(k){Kt("WebGLState:",k)}}function Mt(){try{r.texSubImage2D(...arguments)}catch(k){Kt("WebGLState:",k)}}function ve(){try{r.texSubImage3D(...arguments)}catch(k){Kt("WebGLState:",k)}}function zt(){try{r.compressedTexSubImage2D(...arguments)}catch(k){Kt("WebGLState:",k)}}function Ht(){try{r.compressedTexSubImage3D(...arguments)}catch(k){Kt("WebGLState:",k)}}function P(){try{r.texStorage2D(...arguments)}catch(k){Kt("WebGLState:",k)}}function w(){try{r.texStorage3D(...arguments)}catch(k){Kt("WebGLState:",k)}}function Z(){try{r.texImage2D(...arguments)}catch(k){Kt("WebGLState:",k)}}function ft(){try{r.texImage3D(...arguments)}catch(k){Kt("WebGLState:",k)}}function rt(k){return f[k]!==void 0?f[k]:r.getParameter(k)}function St(k,st){f[k]!==st&&(r.pixelStorei(k,st),f[k]=st)}function Tt(k){H.equals(k)===!1&&(r.scissor(k.x,k.y,k.z,k.w),H.copy(k))}function J(k){dt.equals(k)===!1&&(r.viewport(k.x,k.y,k.z,k.w),dt.copy(k))}function at(k,st){let tt=c.get(st);tt===void 0&&(tt=new WeakMap,c.set(st,tt));let xt=tt.get(k);xt===void 0&&(xt=r.getUniformBlockIndex(st,k.name),r.uniformBlockBinding(st,xt,xt),tt.set(k,xt))}function vt(k,st,tt){let At=c.get(st).get(k);l[At]!==tt&&(r.bindBufferBase(r.UNIFORM_BUFFER,At,tt),l[At]=tt)}function Lt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),u={},f={},I=null,lt={},h={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,b=null,M=null,T=null,E=null,_=null,S=new Jt(0,0,0),A=0,y=!1,D=null,L=null,F=null,U=null,V=null,H.set(0,0,r.canvas.width,r.canvas.height),dt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:yt,disable:pt,bindFramebuffer:Gt,getBoundFramebuffer:Dt,drawBuffers:qt,useProgram:Bt,setBlending:pe,setMaterial:nt,setFlipSided:oe,setCullFace:xe,setLineWidth:Le,setPolygonOffset:le,setScissorTest:Ve,activeTexture:en,bindTexture:G,unbindTexture:Ce,compressedTexImage2D:Yt,compressedTexImage3D:Qt,texImage2D:Z,texImage3D:ft,pixelStorei:St,getParameter:rt,updateUBOMapping:at,uniformBlockBinding:vt,texStorage2D:P,texStorage3D:w,texSubImage2D:Mt,texSubImage3D:ve,compressedTexSubImage2D:zt,compressedTexSubImage3D:Ht,scissor:Tt,viewport:J,reset:Lt}}function aS(r,t,e,n,i,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ne,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,x=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,w){return m?new OffscreenCanvas(P,w):Al("canvas")}function v(P,w,Z){let ft=1,rt=Ht(P);if((rt.width>Z||rt.height>Z)&&(ft=Z/Math.max(rt.width,rt.height)),ft<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let St=Math.floor(ft*rt.width),Tt=Math.floor(ft*rt.height);h===void 0&&(h=g(St,Tt));let J=w?g(St,Tt):h;return J.width=St,J.height=Tt,J.getContext("2d").drawImage(P,0,0,St,Tt),te("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+St+"x"+Tt+")."),J}else return"data"in P&&te("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),P;return P}function b(P){return P.type===Sr&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function M(P){r.generateMipmap(P)}function T(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function E(P,w,Z,ft,rt,St=!1){if(P!==null){if(r[P]!==void 0)return r[P];te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Tt;ft&&(Tt=t.get("EXT_texture_norm16"),Tt||te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=w;if(w===r.RED&&(Z===r.FLOAT&&(J=r.R32F),Z===r.HALF_FLOAT&&(J=r.R16F),Z===r.UNSIGNED_BYTE&&(J=r.R8),Z===r.UNSIGNED_SHORT&&Tt&&(J=Tt.R16_EXT),Z===r.SHORT&&Tt&&(J=Tt.R16_SNORM_EXT)),w===r.RED_INTEGER&&(Z===r.UNSIGNED_BYTE&&(J=r.R8UI),Z===r.UNSIGNED_SHORT&&(J=r.R16UI),Z===r.UNSIGNED_INT&&(J=r.R32UI),Z===r.BYTE&&(J=r.R8I),Z===r.SHORT&&(J=r.R16I),Z===r.INT&&(J=r.R32I)),w===r.RG&&(Z===r.FLOAT&&(J=r.RG32F),Z===r.HALF_FLOAT&&(J=r.RG16F),Z===r.UNSIGNED_BYTE&&(J=r.RG8),Z===r.UNSIGNED_SHORT&&Tt&&(J=Tt.RG16_EXT),Z===r.SHORT&&Tt&&(J=Tt.RG16_SNORM_EXT)),w===r.RG_INTEGER&&(Z===r.UNSIGNED_BYTE&&(J=r.RG8UI),Z===r.UNSIGNED_SHORT&&(J=r.RG16UI),Z===r.UNSIGNED_INT&&(J=r.RG32UI),Z===r.BYTE&&(J=r.RG8I),Z===r.SHORT&&(J=r.RG16I),Z===r.INT&&(J=r.RG32I)),w===r.RGB_INTEGER&&(Z===r.UNSIGNED_BYTE&&(J=r.RGB8UI),Z===r.UNSIGNED_SHORT&&(J=r.RGB16UI),Z===r.UNSIGNED_INT&&(J=r.RGB32UI),Z===r.BYTE&&(J=r.RGB8I),Z===r.SHORT&&(J=r.RGB16I),Z===r.INT&&(J=r.RGB32I)),w===r.RGBA_INTEGER&&(Z===r.UNSIGNED_BYTE&&(J=r.RGBA8UI),Z===r.UNSIGNED_SHORT&&(J=r.RGBA16UI),Z===r.UNSIGNED_INT&&(J=r.RGBA32UI),Z===r.BYTE&&(J=r.RGBA8I),Z===r.SHORT&&(J=r.RGBA16I),Z===r.INT&&(J=r.RGBA32I)),w===r.RGB&&(Z===r.UNSIGNED_SHORT&&Tt&&(J=Tt.RGB16_EXT),Z===r.SHORT&&Tt&&(J=Tt.RGB16_SNORM_EXT),Z===r.UNSIGNED_INT_5_9_9_9_REV&&(J=r.RGB9_E5),Z===r.UNSIGNED_INT_10F_11F_11F_REV&&(J=r.R11F_G11F_B10F)),w===r.RGBA){let at=St?Tl:Me.getTransfer(rt);Z===r.FLOAT&&(J=r.RGBA32F),Z===r.HALF_FLOAT&&(J=r.RGBA16F),Z===r.UNSIGNED_BYTE&&(J=at===Fe?r.SRGB8_ALPHA8:r.RGBA8),Z===r.UNSIGNED_SHORT&&Tt&&(J=Tt.RGBA16_EXT),Z===r.SHORT&&Tt&&(J=Tt.RGBA16_SNORM_EXT),Z===r.UNSIGNED_SHORT_4_4_4_4&&(J=r.RGBA4),Z===r.UNSIGNED_SHORT_5_5_5_1&&(J=r.RGB5_A1)}return(J===r.R16F||J===r.R32F||J===r.RG16F||J===r.RG32F||J===r.RGBA16F||J===r.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function _(P,w){let Z;return P?w===null||w===ar||w===Fa?Z=r.DEPTH24_STENCIL8:w===Sr?Z=r.DEPTH32F_STENCIL8:w===zo&&(Z=r.DEPTH24_STENCIL8,te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ar||w===Fa?Z=r.DEPTH_COMPONENT24:w===Sr?Z=r.DEPTH_COMPONENT32F:w===zo&&(Z=r.DEPTH_COMPONENT16),Z}function S(P,w){return b(P)===!0||P.isFramebufferTexture&&P.minFilter!==pn&&P.minFilter!==yn?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function A(P){let w=new WeakRef(P);n.get(P).__ref=w,p.add(w),x.register(P,w,w)}function y(P){let w=n.get(P).__ref;w!==void 0&&(p.delete(w),x.unregister(w))}function D(P){F(P.target)}function L(P){U(P.target)}function F(P){P.removeEventListener("dispose",D),y(P),q(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&f.delete(P)}function U(P){P.removeEventListener("dispose",L),y(P),X(P)}function V(){for(let P of p){let w=P.deref();w!==void 0&&(w.isRenderTarget===!0?U(w):F(w))}p.clear(),f.clear()}function q(P){let w=n.get(P);if(w.__webglInit===void 0)return;let Z=P.source,ft=d.get(Z);if(ft){let rt=ft[w.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&N(P),Object.keys(ft).length===0&&d.delete(Z)}n.remove(P)}function N(P){let w=n.get(P);r.deleteTexture(w.__webglTexture);let Z=P.source,ft=d.get(Z);delete ft[w.__cacheKey],a.memory.textures--}function X(P){let w=n.get(P);w.__depthDisposeCallback&&w.__depthDisposeCallback();let Z=P.depthTexture;if(Z&&Z.renderTarget===P&&F(Z),P.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(w.__webglFramebuffer[rt]))for(let St=0;St<w.__webglFramebuffer[rt].length;St++)r.deleteFramebuffer(w.__webglFramebuffer[rt][St]);else r.deleteFramebuffer(w.__webglFramebuffer[rt]);w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer[rt])}else{if(Array.isArray(w.__webglFramebuffer))for(let rt=0;rt<w.__webglFramebuffer.length;rt++)r.deleteFramebuffer(w.__webglFramebuffer[rt]);else r.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&r.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let rt=0;rt<w.__webglColorRenderbuffer.length;rt++)w.__webglColorRenderbuffer[rt]&&r.deleteRenderbuffer(w.__webglColorRenderbuffer[rt]);w.__webglDepthRenderbuffer&&r.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ft=P.textures;for(let rt=0,St=ft.length;rt<St;rt++){let Tt=n.get(ft[rt]);Tt.__webglTexture&&(r.deleteTexture(Tt.__webglTexture),a.memory.textures--),n.remove(ft[rt])}n.remove(P)}let W=0;function I(){W=0}function lt(){return W}function _t(P){W=P}function kt(){let P=W;return P>=i.maxTextures&&te("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+i.maxTextures),W+=1,P}function H(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.mipmapsAutoUpdate),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function dt(P,w){let Z=n.get(P);if(P.isVideoTexture&&ve(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Z.__version!==P.version){let ft=P.image;if(ft===null)te("WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)te("WebGLRenderer: Texture marked for update but image is incomplete");else{pe(Z,P,w);return}}else P.isExternalTexture&&(Z.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,Z.__webglTexture,r.TEXTURE0+w)}function it(P,w){let Z=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Z.__version!==P.version){pe(Z,P,w);return}else P.isExternalTexture&&(Z.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,Z.__webglTexture,r.TEXTURE0+w)}function Ct(P,w){let Z=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Z.__version!==P.version){pe(Z,P,w);return}e.bindTexture(r.TEXTURE_3D,Z.__webglTexture,r.TEXTURE0+w)}function yt(P,w){let Z=n.get(P);if(P.version>0&&Z.__version!==P.version){nt(Z,P,w);return}e.bindTexture(r.TEXTURE_CUBE_MAP,Z.__webglTexture,r.TEXTURE0+w)}let pt={[Ao]:r.REPEAT,[jr]:r.CLAMP_TO_EDGE,[Pu]:r.MIRRORED_REPEAT},Gt={[pn]:r.NEAREST,[eh]:r.NEAREST_MIPMAP_NEAREST,[Jd]:r.NEAREST_MIPMAP_LINEAR,[yn]:r.LINEAR,[eg]:r.LINEAR_MIPMAP_NEAREST,[Pi]:r.LINEAR_MIPMAP_LINEAR},Dt={[sg]:r.NEVER,[lp]:r.ALWAYS,[ag]:r.LESS,[ap]:r.LEQUAL,[og]:r.EQUAL,[op]:r.GEQUAL,[lg]:r.GREATER,[cg]:r.NOTEQUAL};function qt(P,w){let Z=w.magFilter,ft=w.minFilter;if(w.type===Sr&&w.format!==es&&w.format!==os&&t.has("OES_texture_float_linear")===!1&&((Z!==pn||ft!==pn&&ft!==eh)&&ts("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=pn,ft=ft!==pn&&ft!==yn&&w.mipmaps.length>0?eh:pn),r.texParameteri(P,r.TEXTURE_WRAP_S,pt[w.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,pt[w.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,pt[w.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,Gt[Z]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,Gt[ft]),w.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,Dt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===pn||w.minFilter!==Jd&&w.minFilter!==Pi||w.type===Sr&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");r.texParameterf(P,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Bt(P,w){let Z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",D),A(w));let ft=w.source,rt=d.get(ft);rt===void 0&&(rt={},d.set(ft,rt));let St=H(w);if(St!==P.__cacheKey){rt[St]===void 0&&(rt[St]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),rt[St].usedTimes++;let Tt=rt[P.__cacheKey];Tt!==void 0&&(rt[P.__cacheKey].usedTimes--,Tt.usedTimes===0&&N(w)),P.__cacheKey=St,P.__webglTexture=rt[St].texture}return Z}function Wt(P,w,Z){return Math.floor(Math.floor(P/Z)/w)}function ae(P,w,Z,ft){let St=P.updateRanges;if(St.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,w.width,w.height,Z,ft,w.data);else{St.sort((Lt,k)=>Lt.start-k.start);let Tt=0;for(let Lt=1;Lt<St.length;Lt++){let k=St[Tt],st=St[Lt],tt=k.start+k.count,xt=Wt(st.start,w.width,4),At=Wt(k.start,w.width,4);st.start<=tt+1&&xt===At&&Wt(st.start+st.count-1,w.width,4)===xt?k.count=Math.max(k.count,st.start+st.count-k.start):(++Tt,St[Tt]=st)}St.length=Tt+1;let J=e.getParameter(r.UNPACK_ROW_LENGTH),at=e.getParameter(r.UNPACK_SKIP_PIXELS),vt=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,w.width);for(let Lt=0,k=St.length;Lt<k;Lt++){let st=St[Lt],tt=Math.floor(st.start/4),xt=Math.ceil(st.count/4),At=tt%w.width,ct=Math.floor(tt/w.width),gt=xt,Q=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,At),e.pixelStorei(r.UNPACK_SKIP_ROWS,ct),e.texSubImage2D(r.TEXTURE_2D,0,At,ct,gt,Q,Z,ft,w.data)}P.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,J),e.pixelStorei(r.UNPACK_SKIP_PIXELS,at),e.pixelStorei(r.UNPACK_SKIP_ROWS,vt)}}function pe(P,w,Z){let ft=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ft=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ft=r.TEXTURE_3D);let rt=Bt(P,w),St=w.source;e.bindTexture(ft,P.__webglTexture,r.TEXTURE0+Z);let Tt=n.get(St);if(St.version!==Tt.__version||rt===!0){if(e.activeTexture(r.TEXTURE0+Z),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let Q=Me.getPrimaries(Me.workingColorSpace),ht=w.colorSpace===ws?null:Me.getPrimaries(w.colorSpace),mt=w.colorSpace===ws||Q===ht?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt)}e.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment);let at=v(w.image,!1,i.maxTextureSize);at=zt(w,at);let vt=s.convert(w.format,w.colorSpace),Lt=s.convert(w.type),k=E(w.internalFormat,vt,Lt,w.normalized,w.colorSpace,w.isVideoTexture);qt(ft,w);let st,tt=w.mipmaps,xt=w.isVideoTexture!==!0,At=Tt.__version===void 0||rt===!0,ct=St.dataReady,gt=S(w,at);if(w.isDepthTexture)k=_(w.format===os,w.type),At&&(xt?e.texStorage2D(r.TEXTURE_2D,1,k,at.width,at.height):e.texImage2D(r.TEXTURE_2D,0,k,at.width,at.height,0,vt,Lt,null));else if(w.isDataTexture)if(tt.length>0){xt&&At&&e.texStorage2D(r.TEXTURE_2D,gt,k,tt[0].width,tt[0].height);for(let Q=0,ht=tt.length;Q<ht;Q++)st=tt[Q],xt?ct&&e.texSubImage2D(r.TEXTURE_2D,Q,0,0,st.width,st.height,vt,Lt,st.data):e.texImage2D(r.TEXTURE_2D,Q,k,st.width,st.height,0,vt,Lt,st.data);w.generateMipmaps=!1}else xt?(At&&e.texStorage2D(r.TEXTURE_2D,gt,k,at.width,at.height),ct&&ae(w,at,vt,Lt)):e.texImage2D(r.TEXTURE_2D,0,k,at.width,at.height,0,vt,Lt,at.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){xt&&At&&e.texStorage3D(r.TEXTURE_2D_ARRAY,gt,k,tt[0].width,tt[0].height,at.depth);for(let Q=0,ht=tt.length;Q<ht;Q++)if(st=tt[Q],w.format!==Wr)if(vt!==null)if(xt){if(ct)if(w.layerUpdates.size>0){let mt=mp(st.width,st.height,w.format,w.type);for(let ot of w.layerUpdates){let wt=st.data.subarray(ot*mt/st.data.BYTES_PER_ELEMENT,(ot+1)*mt/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Q,0,0,ot,st.width,st.height,1,vt,wt)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Q,0,0,0,st.width,st.height,at.depth,vt,st.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Q,k,st.width,st.height,at.depth,0,st.data,0,0);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?ct&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,Q,0,0,0,st.width,st.height,at.depth,vt,Lt,st.data):e.texImage3D(r.TEXTURE_2D_ARRAY,Q,k,st.width,st.height,at.depth,0,vt,Lt,st.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{xt&&At&&e.texStorage2D(r.TEXTURE_2D,gt,k,tt[0].width,tt[0].height);for(let Q=0,ht=tt.length;Q<ht;Q++)st=tt[Q],w.format!==Wr?vt!==null?xt?ct&&e.compressedTexSubImage2D(r.TEXTURE_2D,Q,0,0,st.width,st.height,vt,st.data):e.compressedTexImage2D(r.TEXTURE_2D,Q,k,st.width,st.height,0,st.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?ct&&e.texSubImage2D(r.TEXTURE_2D,Q,0,0,st.width,st.height,vt,Lt,st.data):e.texImage2D(r.TEXTURE_2D,Q,k,st.width,st.height,0,vt,Lt,st.data)}else if(w.isDataArrayTexture)if(xt){if(At&&e.texStorage3D(r.TEXTURE_2D_ARRAY,gt,k,at.width,at.height,at.depth),ct)if(w.layerUpdates.size>0){let Q=mp(at.width,at.height,w.format,w.type);for(let ht of w.layerUpdates){let mt=at.data.subarray(ht*Q/at.data.BYTES_PER_ELEMENT,(ht+1)*Q/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ht,at.width,at.height,1,vt,Lt,mt)}w.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,vt,Lt,at.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,k,at.width,at.height,at.depth,0,vt,Lt,at.data);else if(w.isData3DTexture)xt?(At&&e.texStorage3D(r.TEXTURE_3D,gt,k,at.width,at.height,at.depth),ct&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,vt,Lt,at.data)):e.texImage3D(r.TEXTURE_3D,0,k,at.width,at.height,at.depth,0,vt,Lt,at.data);else if(w.isFramebufferTexture){if(At)if(xt)e.texStorage2D(r.TEXTURE_2D,gt,k,at.width,at.height);else{let Q=at.width,ht=at.height;for(let mt=0;mt<gt;mt++)e.texImage2D(r.TEXTURE_2D,mt,k,Q,ht,0,vt,Lt,null),Q>>=1,ht>>=1}}else if(w.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let Q=r.canvas;if(Q.getAttribute("content")!=="drawable"&&Q.setAttribute("content","drawable"),at.hasAttribute("drawable")||at.setAttribute("drawable",""),at.parentNode!==Q){Q.appendChild(at),f.add(w),Q.onpaint=wt=>{let se=wt.changedElements;for(let jt of f)se.includes(jt.image)&&(jt.needsUpdate=!0)},Q.requestPaint();return}let ht;try{ht=Q.getElementImageDefaultSize(at)}catch(wt){if(wt.name!=="InvalidStateError")throw wt;Q.requestPaint();return}let mt=Math.ceil(ht.width),ot=Math.ceil(ht.height);if(mt===0||ot===0)return;(At||P.__width!==mt||P.__height!==ot)&&(e.texImage2D(r.TEXTURE_2D,0,r.RGBA8,mt,ot,0,r.RGBA,r.UNSIGNED_BYTE,null),P.__width=mt,P.__height=ot),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,at,{width:mt,height:ot}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(tt.length>0){if(xt&&At){let Q=Ht(tt[0]);e.texStorage2D(r.TEXTURE_2D,gt,k,Q.width,Q.height)}for(let Q=0,ht=tt.length;Q<ht;Q++)st=tt[Q],xt?ct&&e.texSubImage2D(r.TEXTURE_2D,Q,0,0,vt,Lt,st):e.texImage2D(r.TEXTURE_2D,Q,k,vt,Lt,st);w.generateMipmaps=!1}else if(xt){if(At){let Q=Ht(at);e.texStorage2D(r.TEXTURE_2D,gt,k,Q.width,Q.height)}ct&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,vt,Lt,at)}else e.texImage2D(r.TEXTURE_2D,0,k,vt,Lt,at);b(w)&&w.mipmapsAutoUpdate===!0&&M(ft),Tt.__version=St.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function nt(P,w,Z){if(w.image.length!==6)return;let ft=Bt(P,w),rt=w.source;e.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+Z);let St=n.get(rt);if(rt.version!==St.__version||ft===!0){e.activeTexture(r.TEXTURE0+Z);let Tt=Me.getPrimaries(Me.workingColorSpace),J=w.colorSpace===ws?null:Me.getPrimaries(w.colorSpace),at=w.colorSpace===ws||Tt===J?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let vt=w.isCompressedTexture||w.image[0].isCompressedTexture,Lt=w.image[0]&&w.image[0].isDataTexture,k=[];for(let ot=0;ot<6;ot++)!vt&&!Lt?k[ot]=v(w.image[ot],!0,i.maxCubemapSize):k[ot]=Lt?w.image[ot].image:w.image[ot],k[ot]=zt(w,k[ot]);let st=k[0],tt=s.convert(w.format,w.colorSpace),xt=s.convert(w.type),At=E(w.internalFormat,tt,xt,w.normalized,w.colorSpace),ct=w.isVideoTexture!==!0,gt=St.__version===void 0||ft===!0,Q=rt.dataReady,ht=S(w,st);qt(r.TEXTURE_CUBE_MAP,w);let mt;if(w.isDepthTexture){if(At=_(w.format===os,w.type),gt)if(ct)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,At,st.width,st.height);else for(let ot=0;ot<6;ot++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,At,st.width,st.height,0,tt,xt,null)}else if(vt){ct&&gt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,ht,At,st.width,st.height);for(let ot=0;ot<6;ot++){mt=k[ot].mipmaps;for(let wt=0;wt<mt.length;wt++){let se=mt[wt];w.format!==Wr?tt!==null?ct?Q&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt,0,0,se.width,se.height,tt,se.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt,At,se.width,se.height,0,se.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ct?Q&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt,0,0,se.width,se.height,tt,xt,se.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt,At,se.width,se.height,0,tt,xt,se.data)}}}else{if(mt=w.mipmaps,ct&&gt){mt.length>0&&ht++;let ot=Ht(k[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,ht,At,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(Lt){ct?Q&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,k[ot].width,k[ot].height,tt,xt,k[ot].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,At,k[ot].width,k[ot].height,0,tt,xt,k[ot].data);for(let wt=0;wt<mt.length;wt++){let jt=mt[wt].image[ot].image;ct?Q&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt+1,0,0,jt.width,jt.height,tt,xt,jt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt+1,At,jt.width,jt.height,0,tt,xt,jt.data)}}else{ct?Q&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,tt,xt,k[ot]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,At,tt,xt,k[ot]);for(let wt=0;wt<mt.length;wt++){let se=mt[wt];ct?Q&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt+1,0,0,tt,xt,se.image[ot]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt+1,At,tt,xt,se.image[ot])}}}b(w)&&w.mipmapsAutoUpdate===!0&&M(r.TEXTURE_CUBE_MAP),St.__version=rt.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function oe(P,w,Z,ft,rt,St){let Tt=s.convert(Z.format,Z.colorSpace),J=s.convert(Z.type),at=E(Z.internalFormat,Tt,J,Z.normalized,Z.colorSpace),vt=n.get(w),Lt=n.get(Z);if(Lt.__renderTarget=w,!vt.__hasExternalTextures){let k=Math.max(1,w.width>>St),st=Math.max(1,w.height>>St);rt===r.TEXTURE_3D||rt===r.TEXTURE_2D_ARRAY?e.texImage3D(rt,St,at,k,st,w.depth,0,Tt,J,null):e.texImage2D(rt,St,at,k,st,0,Tt,J,null)}e.bindFramebuffer(r.FRAMEBUFFER,P),Mt(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ft,rt,Lt.__webglTexture,0,Qt(w)):(rt===r.TEXTURE_2D||rt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ft,rt,Lt.__webglTexture,St),e.bindFramebuffer(r.FRAMEBUFFER,null)}function xe(P,w,Z){if(r.bindRenderbuffer(r.RENDERBUFFER,P),w.depthBuffer){let ft=w.depthTexture,rt=ft&&ft.isDepthTexture?ft.type:null,St=_(w.stencilBuffer,rt),Tt=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;Mt(w)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Qt(w),St,w.width,w.height):Z?r.renderbufferStorageMultisample(r.RENDERBUFFER,Qt(w),St,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,St,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Tt,r.RENDERBUFFER,P)}else{let ft=w.textures;for(let rt=0;rt<ft.length;rt++){let St=ft[rt],Tt=s.convert(St.format,St.colorSpace),J=s.convert(St.type),at=E(St.internalFormat,Tt,J,St.normalized,St.colorSpace);Mt(w)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Qt(w),at,w.width,w.height):Z?r.renderbufferStorageMultisample(r.RENDERBUFFER,Qt(w),at,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,at,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Le(P,w,Z){let ft=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=n.get(w.depthTexture);rt.__renderTarget=w;let St=ft?w.depthTexture.image[0]:w.depthTexture.image;(!rt.__webglTexture||St.width!==w.width||St.height!==w.height)&&(St.width=w.width,St.height=w.height,w.depthTexture.needsUpdate=!0),ft?yt(w.depthTexture,0):dt(w.depthTexture,0);let Tt=rt.__webglTexture,J=Qt(w),at=ft?r.TEXTURE_CUBE_MAP_POSITIVE_X+Z:r.TEXTURE_2D,vt=w.depthTexture.format===os?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(w.depthTexture.format===es)Mt(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,vt,at,Tt,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,vt,at,Tt,0);else if(w.depthTexture.format===os)Mt(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,vt,at,Tt,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,vt,at,Tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function le(P){let w=n.get(P),Z=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let ft=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ft){let rt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ft.removeEventListener("dispose",rt)};ft.addEventListener("dispose",rt),w.__depthDisposeCallback=rt}w.__boundDepthTexture=ft}if(P.depthTexture&&!w.__autoAllocateDepthBuffer)if(Z)for(let ft=0;ft<6;ft++)Le(w.__webglFramebuffer[ft],P,ft);else P.texture.mipmaps.length>0?Le(w.__webglFramebuffer[0],P,0):Le(w.__webglFramebuffer,P,0);else if(Z){w.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[ft]),w.__webglDepthbuffer[ft]===void 0)w.__webglDepthbuffer[ft]=r.createRenderbuffer(),xe(w.__webglDepthbuffer[ft],P,!1);else{let rt=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,St=w.__webglDepthbuffer[ft];r.bindRenderbuffer(r.RENDERBUFFER,St),r.framebufferRenderbuffer(r.FRAMEBUFFER,rt,r.RENDERBUFFER,St)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),xe(w.__webglDepthbuffer,P,!1);else{let rt=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,St=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,St),r.framebufferRenderbuffer(r.FRAMEBUFFER,rt,r.RENDERBUFFER,St)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Ve(P,w,Z){let ft=n.get(P);w!==void 0&&oe(ft.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),Z!==void 0&&le(P)}function en(P){let w=P.texture,Z=n.get(P),ft=n.get(w);P.addEventListener("dispose",L),A(P);let rt=P.textures,St=P.isWebGLCubeRenderTarget===!0,Tt=rt.length>1;if(Tt||(ft.__webglTexture===void 0&&(ft.__webglTexture=r.createTexture()),ft.__version=w.version,a.memory.textures++),St){Z.__webglFramebuffer=[];for(let J=0;J<6;J++)if(w.mipmaps.length>0){Z.__webglFramebuffer[J]=[];for(let at=0;at<w.mipmaps.length;at++)Z.__webglFramebuffer[J][at]=r.createFramebuffer()}else Z.__webglFramebuffer[J]=r.createFramebuffer()}else{if(w.mipmaps.length>0){Z.__webglFramebuffer=[];for(let J=0;J<w.mipmaps.length;J++)Z.__webglFramebuffer[J]=r.createFramebuffer()}else Z.__webglFramebuffer=r.createFramebuffer();if(Tt)for(let J=0,at=rt.length;J<at;J++){let vt=n.get(rt[J]);vt.__webglTexture===void 0&&(vt.__webglTexture=r.createTexture(),a.memory.textures++)}if(P.samples>0&&Mt(P)===!1){Z.__webglMultisampledFramebuffer=r.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let J=0;J<rt.length;J++){let at=rt[J];Z.__webglColorRenderbuffer[J]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,Z.__webglColorRenderbuffer[J]);let vt=s.convert(at.format,at.colorSpace),Lt=s.convert(at.type),k=E(at.internalFormat,vt,Lt,at.normalized,at.colorSpace,P.isXRRenderTarget===!0),st=Qt(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,st,k,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+J,r.RENDERBUFFER,Z.__webglColorRenderbuffer[J])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(Z.__webglDepthRenderbuffer=r.createRenderbuffer(),xe(Z.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(St){e.bindTexture(r.TEXTURE_CUBE_MAP,ft.__webglTexture),qt(r.TEXTURE_CUBE_MAP,w);for(let J=0;J<6;J++)if(w.mipmaps.length>0)for(let at=0;at<w.mipmaps.length;at++)oe(Z.__webglFramebuffer[J][at],P,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+J,at);else oe(Z.__webglFramebuffer[J],P,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);b(w)?M(r.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(Tt){for(let J=0,at=rt.length;J<at;J++){let vt=rt[J],Lt=n.get(vt),k=r.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(k=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(k,Lt.__webglTexture),qt(k,vt),oe(Z.__webglFramebuffer,P,vt,r.COLOR_ATTACHMENT0+J,k,0),b(vt)&&M(k)}e.unbindTexture()}else{let J=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(J=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(J,ft.__webglTexture),qt(J,w),w.mipmaps.length>0)for(let at=0;at<w.mipmaps.length;at++)oe(Z.__webglFramebuffer[at],P,w,r.COLOR_ATTACHMENT0,J,at);else oe(Z.__webglFramebuffer,P,w,r.COLOR_ATTACHMENT0,J,0);b(w)?M(J):w.mipmaps.length>0&&r.texParameteri(J,r.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&le(P)}function G(P){let w=P.textures;for(let Z=0,ft=w.length;Z<ft;Z++){let rt=w[Z];if(b(rt)&&rt.mipmapsAutoUpdate===!0){let St=T(P),Tt=n.get(rt).__webglTexture;e.bindTexture(St,Tt),M(St),e.unbindTexture()}}}let Ce=[];function Yt(P){if(P.samples>0){if(Mt(P)===!1){let w=P.textures,Z=P.width,ft=P.height,rt=r.COLOR_BUFFER_BIT,St=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Tt=n.get(P),J=w.length>1;if(J)for(let vt=0;vt<w.length;vt++)e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+vt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+vt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let vt=0;vt<w.length;vt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(rt|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(rt|=r.STENCIL_BUFFER_BIT)),J){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Tt.__webglColorRenderbuffer[vt]);let Lt=n.get(w[vt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Lt,0)}r.blitFramebuffer(0,0,Z,ft,0,0,Z,ft,rt,r.NEAREST),l===!0&&(Ce.length=0,Ce.push(r.COLOR_ATTACHMENT0+vt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Ce.push(St),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Ce))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),J)for(let vt=0;vt<w.length;vt++){e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+vt,r.RENDERBUFFER,Tt.__webglColorRenderbuffer[vt]);let Lt=n.get(w[vt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+vt,r.TEXTURE_2D,Lt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let w=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}}function Qt(P){return Math.min(i.maxSamples,P.samples)}function Mt(P){let w=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ve(P){let w=a.render.frame;u.get(P)!==w&&(u.set(P,w),P.update())}function zt(P,w){let Z=P.colorSpace,ft=P.format,rt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Z!==El&&Z!==ws&&(Me.getTransfer(Z)===Fe?(ft!==Wr||rt!==sr)&&te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",Z)),w}function Ht(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=kt,this.resetTextureUnits=I,this.getTextureUnits=lt,this.setTextureUnits=_t,this.setTexture2D=dt,this.setTexture2DArray=it,this.setTexture3D=Ct,this.setTextureCube=yt,this.rebindTextures=Ve,this.setupRenderTarget=en,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Yt,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=Mt,this.dispose=V}function oS(r,t){function e(n,i=ws){let s,a=Me.getTransfer(i);if(n===sr)return r.UNSIGNED_BYTE;if(n===ih)return r.UNSIGNED_SHORT_4_4_4_4;if(n===rh)return r.UNSIGNED_SHORT_5_5_5_1;if(n===tp)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===ep)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qd)return r.BYTE;if(n===jd)return r.SHORT;if(n===zo)return r.UNSIGNED_SHORT;if(n===nh)return r.INT;if(n===ar)return r.UNSIGNED_INT;if(n===Sr)return r.FLOAT;if(n===Ii)return r.HALF_FLOAT;if(n===np)return r.ALPHA;if(n===ip)return r.RGB;if(n===Wr)return r.RGBA;if(n===es)return r.DEPTH_COMPONENT;if(n===os)return r.DEPTH_STENCIL;if(n===rp)return r.RED;if(n===sh)return r.RED_INTEGER;if(n===ta)return r.RG;if(n===ah)return r.RG_INTEGER;if(n===oh)return r.RGBA_INTEGER;if(n===$l||n===Kl||n===Jl||n===Ql)if(a===Fe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===$l)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Kl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Jl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ql)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===$l)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Kl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Jl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ql)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lh||n===ch||n===uh||n===hh)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===lh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ch)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===uh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fh||n===dh||n===ph||n===mh||n===gh||n===jl||n===_h)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===fh||n===dh)return a===Fe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ph)return a===Fe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===mh)return s.COMPRESSED_R11_EAC;if(n===gh)return s.COMPRESSED_SIGNED_R11_EAC;if(n===jl)return s.COMPRESSED_RG11_EAC;if(n===_h)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===xh||n===vh||n===yh||n===Mh||n===Sh||n===bh||n===Eh||n===Th||n===wh||n===Ah||n===Rh||n===Ch||n===Ph||n===Ih)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===xh)return a===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vh)return a===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yh)return a===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Mh)return a===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sh)return a===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bh)return a===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Eh)return a===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Th)return a===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wh)return a===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ah)return a===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rh)return a===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ch)return a===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ph)return a===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ih)return a===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Lh||n===Dh||n===Fh)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Lh)return a===Fe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Dh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nh||n===kh||n===tc||n===Uh)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Nh)return s.COMPRESSED_RED_RGTC1_EXT;if(n===kh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===tc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Uh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fa?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var lS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cS=`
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

}`,Tp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new kl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Je({vertexShader:lS,fragmentShader:cS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ge(new Hi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wp=class extends ns{constructor(t,e){super();let n=this,i=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new Tp,g={},v=e.getContextAttributes(),b=null,M=null,T=[],E=[],_=new ne,S=null,A=null,y=new Ci;y.viewport=new we;let D=new Ci;D.viewport=new we;let L=[y,D],F=new th,U=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let dt=T[H];return dt===void 0&&(dt=new Io,T[H]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(H){let dt=T[H];return dt===void 0&&(dt=new Io,T[H]=dt),dt.getGripSpace()},this.getHand=function(H){let dt=T[H];return dt===void 0&&(dt=new Io,T[H]=dt),dt.getHandSpace()};function q(H){let dt=E.indexOf(H.inputSource);if(dt===-1)return;let it=T[dt];it!==void 0&&(it.update(H.inputSource,H.frame,c||a),it.dispatchEvent({type:H.type,data:H.inputSource}))}function N(){i.removeEventListener("select",q),i.removeEventListener("selectstart",q),i.removeEventListener("selectend",q),i.removeEventListener("squeeze",q),i.removeEventListener("squeezestart",q),i.removeEventListener("squeezeend",q),i.removeEventListener("end",N),i.removeEventListener("inputsourceschange",X);for(let H=0;H<T.length;H++){let dt=E[H];dt!==null&&(E[H]=null,T[H].disconnect(dt))}U=null,V=null,m.reset();for(let H in g)delete g[H];if(t.setRenderTarget(b),d=null,h=null,f=null,i=null,M=null,kt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(_.width,_.height,!1),A!==null){let H=A.camera;H.fov=A.fov,H.zoom=A.zoom,H.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){s=H,n.isPresenting===!0&&te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,n.isPresenting===!0&&te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(i,e)),f},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(H){if(i=H,i!==null){if(b=t.getRenderTarget(),i.addEventListener("select",q),i.addEventListener("selectstart",q),i.addEventListener("selectend",q),i.addEventListener("squeeze",q),i.addEventListener("squeezestart",q),i.addEventListener("squeezeend",q),i.addEventListener("end",N),i.addEventListener("inputsourceschange",X),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let it=null,Ct=null,yt=null;v.depth&&(yt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=v.stencil?os:es,Ct=v.stencil?Fa:ar);let pt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(pt),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new Qn(h.textureWidth,h.textureHeight,{format:Wr,type:sr,depthTexture:new Gr(h.textureWidth,h.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let it={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,it),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Qn(d.framebufferWidth,d.framebufferHeight,{format:Wr,type:sr,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),kt.setContext(i),kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(H){for(let dt=0;dt<H.removed.length;dt++){let it=H.removed[dt],Ct=E.indexOf(it);Ct>=0&&(E[Ct]=null,T[Ct].disconnect(it))}for(let dt=0;dt<H.added.length;dt++){let it=H.added[dt],Ct=E.indexOf(it);if(Ct===-1){for(let pt=0;pt<T.length;pt++)if(pt>=E.length){E.push(it),Ct=pt;break}else if(E[pt]===null){E[pt]=it,Ct=pt;break}if(Ct===-1)break}let yt=T[Ct];yt&&yt.connect(it)}}function W(H,dt){dt===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(dt.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(i===null)return;let dt=H.near,it=H.far;m.texture!==null&&(m.depthNear>0&&(dt=m.depthNear),m.depthFar>0&&(it=m.depthFar)),F.near=D.near=y.near=dt,F.far=D.far=y.far=it,(U!==F.near||V!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),U=F.near,V=F.far),F.layers.mask=H.layers.mask|6,y.layers.mask=F.layers.mask&-5,D.layers.mask=F.layers.mask&-3;let Ct=H.parent,yt=F.cameras;W(F,Ct);for(let pt=0;pt<yt.length;pt++)W(yt[pt],Ct);F.projectionMatrix.copy(y.projectionMatrix),F.projectionMatrixInverse.copy(y.projectionMatrixInverse),A===null&&H.isPerspectiveCamera&&(A={camera:H,fov:H.fov,zoom:H.zoom}),I(H,F,Ct)};function I(H,dt,it){it===null?H.matrix.copy(dt.matrixWorld):(H.matrix.copy(it.matrixWorld),H.matrix.invert(),H.matrix.multiply(dt.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(dt.projectionMatrix),H.projectionMatrixInverse.copy(dt.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Lu*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(H){l=H,h!==null&&(h.fixedFoveation=H),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(H){return g[H]};let lt=null;function _t(H,dt){if(u=dt.getViewerPose(c||a),p=dt,u!==null){let it=u.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Ct=!1;it.length!==F.cameras.length&&(F.cameras.length=0,Ct=!0);for(let Dt=0;Dt<it.length;Dt++){let qt=it[Dt],Bt=null;if(d!==null)Bt=d.getViewport(qt);else{let ae=f.getViewSubImage(h,qt);Bt=ae.viewport,Dt===0&&(t.setRenderTargetTextures(M,ae.colorTexture,ae.depthStencilTexture),t.setRenderTarget(M))}let Wt=L[Dt];Wt===void 0&&(Wt=new Ci,Wt.layers.enable(Dt),Wt.viewport=new we,L[Dt]=Wt),Wt.matrix.fromArray(qt.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(qt.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),Dt===0&&(F.matrix.copy(Wt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ct===!0&&F.cameras.push(Wt)}let yt=i.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let Dt=f.getDepthInformation(it[0]);Dt&&Dt.isValid&&Dt.texture&&m.init(Dt,i.renderState)}if(yt&&yt.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let Dt=0;Dt<it.length;Dt++){let qt=it[Dt].camera;if(qt){let Bt=g[qt];Bt||(Bt=new kl,g[qt]=Bt);let Wt=f.getCameraImage(qt);Bt.sourceTexture=Wt}}}}for(let it=0;it<T.length;it++){let Ct=E[it],yt=T[it];Ct!==null&&yt!==void 0&&yt.update(Ct,dt,c||a)}lt&&lt(H,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),p=null}let kt=new Wg;kt.setAnimationLoop(_t),this.setAnimationLoop=function(H){lt=H},this.dispose=function(){}}},uS=new Ie,t_=new re;t_.set(-1,0,0,0,1,0,0,0,1);function hS(r,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,fp(r)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,v,b,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),f(m,g)):g.isMeshPhongMaterial?(s(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),h(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),x(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===jn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===jn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),b=v.envMap,M=v.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(uS.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(t_),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=b*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===jn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function fS(r,t,e,n){let i={},s={};function a(v,b){let M=b.program;n.uniformBlockBinding(v,M,i[v.id])}function o(v,b){let M=i[v.id];M===void 0&&(p(v),M=l(v),i[v.id]=M,v.addEventListener("dispose",m));let T=b.program;n.updateUBOMapping(v,T);let E=t.render.frame;s[v.id]!==E&&(c(v),s[v.id]=E)}function l(v){let b=r.createBuffer(),M=v.__size,T=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,b),r.bufferData(r.UNIFORM_BUFFER,M,T),r.bindBuffer(r.UNIFORM_BUFFER,null),b}function c(v){let b=i[v.id],M=v.uniforms,T=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,b);for(let E=0,_=M.length;E<_;E++){let S=M[E];if(Array.isArray(S))for(let A=0,y=S.length;A<y;A++)u(S[A],E,A,T);else u(S,E,0,T)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function u(v,b,M,T){if(h(v,b,M,T)===!0){let E=v.__offset,_=v.value;if(Array.isArray(_)){let S=0;for(let A=0;A<_.length;A++){let y=_[A],D=x(y,!0);f(y,v.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,v.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,E,v.__data)}}function f(v,b,M){typeof v=="number"||typeof v=="boolean"?b[M]=v:v.isMatrix3?(b[M]=v.elements[0],b[M+1]=v.elements[1],b[M+2]=v.elements[2],b[M+3]=0,b[M+4]=v.elements[3],b[M+5]=v.elements[4],b[M+6]=v.elements[5],b[M+7]=0,b[M+8]=v.elements[6],b[M+9]=v.elements[7],b[M+10]=v.elements[8],b[M+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-M),M):v.toArray(b,M)}function h(v,b,M,T){let E=v.value,_=b+"_"+M;if(Array.isArray(E)){T[_]===void 0&&(T[_]=[]);let S=T[_],A=!1;for(let y=0;y<E.length;y++)d(E[y],S,y)===!0&&(A=!0);return A}return d(E,T,_)}function d(v,b,M){if(b[M]===void 0)return typeof v=="number"||typeof v=="boolean"?b[M]=v:ArrayBuffer.isView(v)?b[M]=v.slice():b[M]=v.clone(),!0;{let T=b[M];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return b[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function p(v){let b=v.uniforms,M=0,T=16;for(let _=0,S=b.length;_<S;_++){let A=Array.isArray(b[_])?b[_]:[b[_]];for(let y=0,D=A.length;y<D;y++){let L=A[y],F=Array.isArray(L.value)?L.value:[L.value],U=Array.isArray(b[_])||Array.isArray(L.value),V=M;for(let N=0,X=F.length;N<X;N++){let W=F[N],I=x(W,U),lt=M%T,_t=lt%I.boundary,kt=lt+_t;M+=_t,kt!==0&&T-kt<I.storage&&(M+=T-kt),N===0&&(V=M),M+=I.storage}let q=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new q((M-V)/Float32Array.BYTES_PER_ELEMENT),L.__offset=V}}let E=M%T;return E>0&&(M+=T-E),v.__size=M,v.__cache={},this}function x(v,b){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):te("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let b=v.target;b.removeEventListener("dispose",m),r.deleteBuffer(i[b.id]),delete i[b.id],delete s[b.id]}function g(){for(let v in i)r.deleteBuffer(i[v]);i={},s={}}return{bind:a,update:o,dispose:g}}var dS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ls=null;function pS(){return ls===null&&(ls=new Ys(dS,16,16,ta,Ii),ls.name="DFG_LUT",ls.minFilter=yn,ls.magFilter=yn,ls.wrapS=jr,ls.wrapT=jr,ls.generateMipmaps=!1,ls.needsUpdate=!0),ls}var Wh=class{constructor(t={}){let{canvas:e=hg(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=sr}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=d,m=new Set([oh,ah,sh]),g=new Set([sr,ar,zo,Fa,ih,rh]),v=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,E=null,_=[],S=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,D=!1,L=null,F=null,U=null,V=null;this._outputColorSpace=Vn;let q=0,N=0,X=null,W=-1,I=null,lt=new we,_t=new we,kt=null,H=new Jt(0),dt=0,it=e.width,Ct=e.height,yt=1,pt=null,Gt=null,Dt=new we(0,0,it,Ct),qt=new we(0,0,it,Ct),Bt=!1,Wt=new Pa,ae=new Uu,pe=!1,nt=!1,oe=new Ie,xe=new K,Le=new we,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function en(){return X===null?yt:1}let G=n;function Ce(R,z){return e.getContext(R,z)}let Yt,Qt,Mt,ve,zt,Ht,P,w,Z,ft,rt,St,Tt,J,at,vt,Lt,k,st,tt,xt,At,ct;try{let R={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",ot,!1),G===null){let z="webgl2";if(G=Ce(z,R),G===null)throw Ce(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}gt()}catch(R){throw e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),Kt("WebGLRenderer: "+R.message),R}function gt(){Yt=new T3(G),Yt.init(),xt=new oS(G,Yt),Qt=new p3(G,Yt,t,xt),Mt=new sS(G,Yt),Qt.reversedDepthBuffer&&h&&Mt.buffers.depth.setReversed(!0),F=G.createFramebuffer(),U=G.createFramebuffer(),V=G.createFramebuffer(),ve=new R3(G),zt=new XM,Ht=new aS(G,Yt,Mt,zt,Qt,xt,ve),P=new E3(y),w=new Av(G),At=new f3(G,w),Z=new w3(G,w,ve,At),ft=new P3(G,Z,w,At,ve),k=new C3(G,Qt,Ht),at=new m3(zt),rt=new WM(y,P,Yt,Qt,At,at),St=new hS(y,zt),Tt=new YM,J=new jM(Yt),Lt=new h3(y,P,Mt,ft,p,l),vt=new rS(y,ft,Qt),ct=new fS(G,ve,Qt,Mt),st=new d3(G,Yt,ve),tt=new A3(G,Yt,ve),ve.programs=rt.programs,y.capabilities=Qt,y.extensions=Yt,y.properties=zt,y.renderLists=Tt,y.shadowMap=vt,y.state=Mt,y.info=ve}x!==sr&&(A=new L3(x,e.width,e.height,o,i,s));let Q=new wp(y,G);this.xr=Q,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let R=Yt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Yt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(R){R===void 0||R===yt||(yt=R,this.setSize(it,Ct,!1))},this.getSize=function(R){return R.set(it,Ct)},this.setSize=function(R,z,et=!0){if(Q.isPresenting){te("WebGLRenderer: Can't change size while VR device is presenting.");return}it=R,Ct=z,e.width=Math.floor(R*yt),e.height=Math.floor(z*yt),et===!0&&(e.style.width=R+"px",e.style.height=z+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,R,z)},this.getDrawingBufferSize=function(R){return R.set(it*yt,Ct*yt).floor()},this.setDrawingBufferSize=function(R,z,et){it=R,Ct=z,yt=et,e.width=Math.floor(R*et),e.height=Math.floor(z*et),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,R,z)},this.setEffects=function(R){if(x===sr){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let z=0;z<R.length;z++)if(R[z].isOutputPass===!0){te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(lt)},this.getViewport=function(R){return R.copy(Dt)},this.setViewport=function(R,z,et,Y){R.isVector4?Dt.set(R.x,R.y,R.z,R.w):Dt.set(R,z,et,Y),Mt.viewport(lt.copy(Dt).multiplyScalar(en()).round())},this.getScissor=function(R){return R.copy(qt)},this.setScissor=function(R,z,et,Y){R.isVector4?qt.set(R.x,R.y,R.z,R.w):qt.set(R,z,et,Y),Mt.scissor(_t.copy(qt).multiplyScalar(en()).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(R){Mt.setScissorTest(Bt=R)},this.setOpaqueSort=function(R){pt=R},this.setTransparentSort=function(R){Gt=R},this.getClearColor=function(R){return R.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(R=!0,z=!0,et=!0){let Y=0;if(R){let j=!1;if(X!==null){let Rt=X.texture.format;j=m.has(Rt)}if(j){let Rt=X.texture.type,Ut=g.has(Rt),Pt=Lt.getClearColor(),Ft=Lt.getClearAlpha(),Xt=Pt.r,$t=Pt.g,_e=Pt.b;Ut?(v[0]=Xt,v[1]=$t,v[2]=_e,v[3]=Ft,G.clearBufferuiv(G.COLOR,0,v)):(b[0]=Xt,b[1]=$t,b[2]=_e,b[3]=Ft,G.clearBufferiv(G.COLOR,0,b))}else Y|=G.COLOR_BUFFER_BIT}z&&(Y|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(Y|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&G.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),L=R},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),A!==null&&A.dispose(),Lt.dispose(),Tt.dispose(),J.dispose(),Ht.dispose(),zt.dispose(),P.dispose(),ft.dispose(),Z.dispose(),At.dispose(),ct.dispose(),rt.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",ie),Q.removeEventListener("sessionend",be),xn.stop()};function ht(R){R.preventDefault(),up("WebGLRenderer: Context Lost."),D=!0}function mt(){up("WebGLRenderer: Context Restored."),D=!1;let R=ve.autoReset,z=vt.enabled,et=vt.autoUpdate,Y=vt.needsUpdate,j=vt.type;gt(),ve.autoReset=R,vt.enabled=z,vt.autoUpdate=et,vt.needsUpdate=Y,vt.type=j}function ot(R){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function wt(R){let z=R.target;z.removeEventListener("dispose",wt),se(z)}function se(R){jt(R),zt.remove(R)}function jt(R){let z=zt.get(R).programs;z!==void 0&&(z.forEach(function(et){rt.releaseProgram(et)}),(R.isShaderMaterial||R.isNodeMaterial)&&rt.releaseShaderCache(R))}this.renderBufferDirect=function(R,z,et,Y,j,Rt){z===null&&(z=le);let Ut=j.isMesh&&j.matrixWorld.determinantAffine()<0,Pt=qn(R,z,et,Y,j);Mt.setMaterial(Y,Ut);let Ft=et.index,Xt=1;if(Y.wireframe===!0){if(Ft=Z.getWireframeAttribute(et),Ft===void 0)return;Xt=2}let $t=et.drawRange,_e=et.attributes.position,Vt=$t.start*Xt,ue=($t.start+$t.count)*Xt;Rt!==null&&(Vt=Math.max(Vt,Rt.start*Xt),ue=Math.min(ue,(Rt.start+Rt.count)*Xt)),Ft!==null?(Vt=Math.max(Vt,0),ue=Math.min(ue,Ft.count)):_e!=null&&(Vt=Math.max(Vt,0),ue=Math.min(ue,_e.count));let on=ue-Vt;if(on<0||on===1/0)return;At.setup(j,Y,Pt,et,Ft);let Pe,Oe=st;if(Ft!==null&&(Pe=w.get(Ft),Oe=tt,Oe.setIndex(Pe)),j.isMesh)Y.wireframe===!0?(Mt.setLineWidth(Y.wireframeLinewidth*en()),Oe.setMode(G.LINES)):Oe.setMode(G.TRIANGLES);else if(j.isLine){let Bn=Y.linewidth;Bn===void 0&&(Bn=1),Mt.setLineWidth(Bn*en()),j.isLineSegments?Oe.setMode(G.LINES):j.isLineLoop?Oe.setMode(G.LINE_LOOP):Oe.setMode(G.LINE_STRIP)}else j.isPoints?Oe.setMode(G.POINTS):j.isSprite&&Oe.setMode(G.TRIANGLES);if(j.isBatchedMesh)if(Yt.get("WEBGL_multi_draw"))Oe.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Bn=j._multiDrawStarts,B=j._multiDrawCounts,$e=j._multiDrawCount,Ee=Ft?w.get(Ft).bytesPerElement:1,Dr=zt.get(Y).currentProgram.getUniforms();for(let Yn=0;Yn<$e;Yn++)Dr.setValue(G,"_gl_DrawID",Yn),Oe.render(Bn[Yn]/Ee,B[Yn])}else if(j.isInstancedMesh)Oe.renderInstances(Vt,on,j.count);else if(et.isInstancedBufferGeometry){let Bn=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,B=Math.min(et.instanceCount,Bn);Oe.renderInstances(Vt,on,B)}else Oe.render(Vt,on)};function Xe(R,z,et,Y){L!==null&&R.isNodeMaterial&&L.setObject(Y,R),pe===!0&&at.setState(R,et,!1),R.transparent===!0&&R.side===as&&R.forceSinglePass===!1?(R.side=jn,R.needsUpdate=!0,Ri(R,z,Y),R.side=ss,R.needsUpdate=!0,Ri(R,z,Y),R.side=as):Ri(R,z,Y)}this.compile=function(R,z,et=null){et===null&&(et=R),L!==null&&L.renderStart(R,z,et),E=J.get(et),E.init(z),S.push(E),et.traverseVisible(function(j){j.isLight&&j.layers.test(z.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),R!==et&&R.traverseVisible(function(j){j.isLight&&j.layers.test(z.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),E.setupLights(),L!==null&&L.updateLights(E.state.lightsArray),nt=this.localClippingEnabled,pe=at.init(this.clippingPlanes,nt),pe===!0&&at.setGlobalState(this.clippingPlanes,z),L!==null&&vt.render(E.state.shadowsArray,et,z);let Y=new Set;return R.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Rt=j.material;if(Rt)if(Array.isArray(Rt))for(let Ut=0;Ut<Rt.length;Ut++){let Pt=Rt[Ut];Xe(Pt,et,z,j),Y.add(Pt)}else Xe(Rt,et,z,j),Y.add(Rt)}),E=S.pop(),L!==null&&L.renderEnd(),Y},this.compileAsync=function(R,z,et=null){let Y=this.compile(R,z,et);return new Promise(j=>{function Rt(){if(Y.forEach(function(Ut){let Ft=zt.get(Ut).currentProgram;(Ft===void 0||Ft.isReady())&&Y.delete(Ut)}),Y.size===0){j(R);return}setTimeout(Rt,10)}Yt.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let un=null;function ye(R){un&&un(R)}function ie(){xn.stop()}function be(){xn.start()}let xn=new Wg;xn.setAnimationLoop(ye),typeof self<"u"&&xn.setContext(self),this.setAnimationLoop=function(R){un=R,Q.setAnimationLoop(R),R===null?xn.stop():xn.start()},Q.addEventListener("sessionstart",ie),Q.addEventListener("sessionend",be),this.render=function(R,z){if(z!==void 0&&z.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;L!==null&&L.renderStart(R,z);let et=Q.enabled===!0&&Q.isPresenting===!0,Y=A!==null&&(X===null||et)&&A.begin(y,X);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(z),z=Q.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,z,X),E=J.get(R,S.length),E.init(z),E.state.textureUnits=Ht.getTextureUnits(),S.push(E),oe.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?ae.setFromArrayCamera(z):Wt.setFromProjectionMatrix(oe,xr,z.reversedDepth),nt=this.localClippingEnabled,pe=at.init(this.clippingPlanes,nt),T=Tt.get(R,_.length),T.init(),_.push(T),this.info.render.frame++,Q.enabled===!0&&Q.isPresenting===!0){let Ut=y.xr.getDepthSensingMesh();Ut!==null&&Ue(Ut,z,-1/0,y.sortObjects)}Ue(R,z,0,y.sortObjects),T.finish(),L!==null&&L.updateLights(E.state.lightsArray),y.sortObjects===!0&&T.sort(pt,Gt),Ve=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,Ve&&Lt.addToRenderList(T,R),this.info.autoReset===!0&&this.info.reset(),pe===!0&&at.beginShadows();let j=E.state.shadowsArray;if(vt.render(j,R,z),pe===!0&&at.endShadows(),(Y&&A.hasRenderPass())===!1){let Ut=T.opaque,Pt=T.transmissive;if(E.setupLights(),z.isArrayCamera){let Ft=z.cameras;if(Pt.length>0)for(let Xt=0,$t=Ft.length;Xt<$t;Xt++){let _e=Ft[Xt];Kn(Ut,Pt,R,_e)}Ve&&Lt.render(R);for(let Xt=0,$t=Ft.length;Xt<$t;Xt++){let _e=Ft[Xt];In(T,R,_e,_e.viewport)}}else Pt.length>0&&Kn(Ut,Pt,R,z),Ve&&Lt.render(R),In(T,R,z)}X!==null&&N===0&&(Ht.updateMultisampleRenderTarget(X),Ht.updateRenderTargetMipmap(X)),Y&&A.end(y),R.isScene===!0&&R.onAfterRender(y,R,z),At.resetDefaultState(),W=-1,I=null,S.pop(),S.length>0?(E=S[S.length-1],Ht.setTextureUnits(E.state.textureUnits),pe===!0&&at.setGlobalState(y.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,L!==null&&L.renderEnd()};function Ue(R,z,et,Y){if(R.visible===!1)return;if(R.layers.test(z.layers)){if(R.isGroup)et=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(z);else if(R.isLight)E.pushLight(R),R.castShadow&&E.pushShadow(R);else if(R.isSprite){let Ut=z.isArrayCamera?ae:Wt;if(!R.frustumCulled||R.intersectsFrustum(Ut)){Y&&Le.setFromMatrixPosition(R.matrixWorld).applyMatrix4(oe);let Pt=ft.update(R),Ft=R.material;Ft.visible&&T.push(R,Pt,Ft,et,Le.z,null,z)}}else if(R.isMesh||R.isLine||R.isPoints){let Ut=z.isArrayCamera?ae:Wt;if(!R.frustumCulled||R.intersectsFrustum(Ut)){let Pt=ft.update(R),Ft=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Le.copy(R.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),Le.copy(Pt.boundingSphere.center)),Le.applyMatrix4(R.matrixWorld).applyMatrix4(oe)),Array.isArray(Ft)){let Xt=Pt.groups;for(let $t=0,_e=Xt.length;$t<_e;$t++){let Vt=Xt[$t],ue=Ft[Vt.materialIndex];ue&&ue.visible&&T.push(R,Pt,ue,et,Le.z,Vt,z)}}else Ft.visible&&T.push(R,Pt,Ft,et,Le.z,null,z)}}}let Rt=R.children;for(let Ut=0,Pt=Rt.length;Ut<Pt;Ut++)Ue(Rt[Ut],z,et,Y)}function In(R,z,et,Y){let{opaque:j,transmissive:Rt,transparent:Ut}=R;E.setupLightsView(et),pe===!0&&at.setGlobalState(y.clippingPlanes,et),Y&&Mt.viewport(lt.copy(Y)),j.length>0&&sn(j,z,et),Rt.length>0&&sn(Rt,z,et),Ut.length>0&&sn(Ut,z,et),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Kn(R,z,et,Y){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Y.id]===void 0){let Vt=Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Y.id]=new Qn(1,1,{generateMipmaps:!0,type:Vt?Ii:sr,minFilter:Pi,samples:Math.max(4,Qt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Me.workingColorSpace})}let Rt=E.state.transmissionRenderTarget[Y.id],Ut=Y.viewport||lt;Rt.setSize(Ut.z*y.transmissionResolutionScale,Ut.w*y.transmissionResolutionScale);let Pt=y.getRenderTarget(),Ft=y.getActiveCubeFace(),Xt=y.getActiveMipmapLevel();y.setRenderTarget(Rt),y.getClearColor(H),dt=y.getClearAlpha(),dt<1&&y.setClearColor(16777215,.5),y.clear(),Ve&&Lt.render(et);let $t=y.toneMapping;y.toneMapping=Mr;let _e=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),E.setupLightsView(Y),pe===!0&&at.setGlobalState(y.clippingPlanes,Y),sn(R,et,Y),Ht.updateMultisampleRenderTarget(Rt),Ht.updateRenderTargetMipmap(Rt),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let ue=0,on=z.length;ue<on;ue++){let Pe=z[ue],{object:Oe,geometry:Bn,material:B,group:$e}=Pe;if(B.side===as&&Oe.layers.test(Y.layers)){let Ee=B.side;B.side=jn,B.needsUpdate=!0,an(Oe,et,Y,Bn,B,$e),B.side=Ee,B.needsUpdate=!0,Vt=!0}}Vt===!0&&(Ht.updateMultisampleRenderTarget(Rt),Ht.updateRenderTargetMipmap(Rt))}y.setRenderTarget(Pt,Ft,Xt),y.setClearColor(H,dt),_e!==void 0&&(Y.viewport=_e),y.toneMapping=$t}function sn(R,z,et){let Y=z.isScene===!0?z.overrideMaterial:null;for(let j=0,Rt=R.length;j<Rt;j++){let Ut=R[j],{object:Pt,geometry:Ft,group:Xt}=Ut,$t=Ut.material;$t.allowOverride===!0&&Y!==null&&($t=Y),Pt.layers.test(et.layers)&&an(Pt,z,et,Ft,$t,Xt)}}function an(R,z,et,Y,j,Rt){L!==null&&j.isNodeMaterial&&L.setObject(R,j),R.onBeforeRender(y,z,et,Y,j,Rt),R.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),j.onBeforeRender(y,z,et,Y,R,Rt),j.transparent===!0&&j.side===as&&j.forceSinglePass===!1?(j.side=jn,j.needsUpdate=!0,y.renderBufferDirect(et,z,Y,j,R,Rt),j.side=ss,j.needsUpdate=!0,y.renderBufferDirect(et,z,Y,j,R,Rt),j.side=as):y.renderBufferDirect(et,z,Y,j,R,Rt),R.onAfterRender(y,z,et,Y,j,Rt)}function hn(R){let z=0;for(let et of R)et.texture!==null&&z++;return z}function Ri(R,z,et){z.isScene!==!0&&(z=le);let Y=zt.get(R),j=E.state.lights,Rt=E.state.shadowsArray,Ut=j.state.version,Pt=rt.getParameters(R,j.state,Rt,z,et,E.state.lightProbeGridArray),Ft=rt.getProgramCacheKey(Pt),Xt=Y.programs;Y.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?z.environment:null,Y.fog=z.fog;let $t=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Y.envMap=P.get(R.envMap||Y.environment,$t),Y.envMapRotation=Y.environment!==null&&R.envMap===null?z.environmentRotation:R.envMapRotation,Xt===void 0&&(R.addEventListener("dispose",wt),Xt=new Map,Y.programs=Xt,Y.programVariants=new Map);let _e=Xt.get(Ft);if(_e!==void 0){if(Y.currentProgram===_e&&Y.lightsStateVersion===Ut)return ee(R,Pt),_e}else Pt.uniforms=rt.getUniforms(R),L!==null&&R.isNodeMaterial&&L.build(R,et,Pt),R.onBeforeCompile(Pt,y),_e=rt.acquireProgram(Pt,Ft),Xt.set(Ft,_e),Y.uniforms=Pt.uniforms;let Vt=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Vt.clippingPlanes=at.uniform),ee(R,Pt),Y.needsLights=_s(R),Y.lightsStateVersion=Ut,Y.needsLights&&(Vt.ambientLightColor.value=j.state.ambient,Vt.sunLights.value=j.state.sun,Vt.sunLightShadows.value=j.state.sunShadow,Vt.directionalLights.value=j.state.directional,Vt.directionalLightShadows.value=j.state.directionalShadow,Vt.spotLights.value=j.state.spot,Vt.spotLightShadows.value=j.state.spotShadow,Vt.rectAreaLights.value=j.state.rectArea,Vt.ltc_1.value=j.state.rectAreaLTC1,Vt.ltc_2.value=j.state.rectAreaLTC2,Vt.pointLights.value=j.state.point,Vt.pointLightShadows.value=j.state.pointShadow,Vt.hemisphereLights.value=j.state.hemi,Vt.sunShadowMatrix.value=j.state.sunShadowMatrix,Vt.sunShadowCascade.value=j.state.sunShadowCascade,Vt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Vt.spotLightMatrix.value=j.state.spotLightMatrix,Vt.spotLightMap.value=j.state.spotLightMap,Vt.pointShadowMatrix.value=j.state.pointShadowMatrix),Y.numLightProbeGrids=hn(E.state.lightProbeGridArray),Y.currentProgram=_e,Y.uniformsList=null,_e}function Bs(R,z,et,Y,j){let Rt=zt.get(R),Ut=Rt.currentProgram.id+","+Y+","+j,Pt=Rt.programVariants.get(Ut);return Pt===void 0?(Pt=Ri(R,z,et),Rt.programVariants.set(Ut,Pt)):(Rt.currentProgram=Pt,Rt.uniformsList=null,Rt.outputColorSpace=Y,Rt.toneMapping=j),Pt}function En(R){if(R.uniformsList===null){let z=R.currentProgram.getUniforms();R.uniformsList=Vo.seqWithValue(z.seq,R.uniforms)}return R.uniformsList}function ee(R,z){let et=zt.get(R);et.outputColorSpace=z.outputColorSpace,et.batching=z.batching,et.batchingColor=z.batchingColor,et.instancing=z.instancing,et.instancingColor=z.instancingColor,et.instancingMorph=z.instancingMorph,et.skinning=z.skinning,et.morphTargets=z.morphTargets,et.morphNormals=z.morphNormals,et.morphColors=z.morphColors,et.morphTargetsCount=z.morphTargetsCount,et.numClippingPlanes=z.numClippingPlanes,et.numIntersection=z.numClipIntersection,et.vertexAlphas=z.vertexAlphas,et.vertexTangents=z.vertexTangents,et.toneMapping=z.toneMapping}function qn(R,z,et,Y,j){z.isScene!==!0&&(z=le),Ht.resetTextureUnits();let Rt=z.fog,Ut=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?z.environment:null,Pt=X===null?y.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Me.workingColorSpace,Ft=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Xt=P.get(Y.envMap||Ut,Ft),$t=Y.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,_e=!!et.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Vt=!!et.morphAttributes.position,ue=!!et.morphAttributes.normal,on=!!et.morphAttributes.color,Pe=Mr;Y.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Pe=y.toneMapping);let Oe=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Bn=Oe!==void 0?Oe.length:0,B=zt.get(Y),$e=E.state.lights;if(pe===!0&&(nt===!0||R!==I)){let He=R===I&&Y.id===W;at.setState(Y,R,He)}let Ee=!1,Dr=!1;Y.version===B.__version?B.needsLights&&B.lightsStateVersion!==$e.state.version||j.isBatchedMesh&&B.batching===!1||!j.isBatchedMesh&&B.batching===!0||j.isBatchedMesh&&B.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&B.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&B.instancing===!1||!j.isInstancedMesh&&B.instancing===!0||j.isSkinnedMesh&&B.skinning===!1||!j.isSkinnedMesh&&B.skinning===!0||j.isInstancedMesh&&B.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&B.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&B.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&B.instancingMorph===!1&&j.morphTexture!==null||B.envMap!==Xt||Y.fog===!0&&B.fog!==Rt||B.numClippingPlanes!==void 0&&(B.numClippingPlanes!==at.numPlanes||B.numIntersection!==at.numIntersection)||B.vertexAlphas!==$t||B.vertexTangents!==_e||B.morphTargets!==Vt||B.morphNormals!==ue||B.morphColors!==on||B.morphTargetsCount!==Bn||B.numLightProbeGrids!==hn(E.state.lightProbeGridArray)?Ee=!0:(B.outputColorSpace!==Pt||B.toneMapping!==Pe)&&(Dr=!0):(Ee=!0,B.__version=Y.version);let Yn=B.currentProgram;(Ee===!0||Dr===!0)&&(Yn=Dr===!0?Bs(Y,z,j,Pt,Pe):Ri(Y,z,j),L&&Y.isNodeMaterial&&L.onUpdateProgram(Y,Yn,B));let co=!1,Fr=!1,ci=!1,Te=Yn.getUniforms(),Tn=B.uniforms;if(Mt.useProgram(Yn.program)&&(co=!0,Fr=!0,ci=!0),Y.id!==W&&(W=Y.id,Fr=!0),co||I!==R){Mt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Te.setValue(G,"projectionMatrix",R.projectionMatrix),Te.setValue(G,"viewMatrix",R.matrixWorldInverse);let nn=Te.map.cameraPosition;nn!==void 0&&nn.setValue(G,xe.setFromMatrixPosition(R.matrixWorld)),Qt.logarithmicDepthBuffer&&Te.setValue(G,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Te.setValue(G,"isOrthographic",R.isOrthographicCamera===!0),I!==R&&(I=R,Fr=!0,ci=!0)}if(B.needsLights&&($e.state.sunShadowMap.length>0&&Te.setValue(G,"sunShadowMap",$e.state.sunShadowMap,Ht),$e.state.directionalShadowMap.length>0&&Te.setValue(G,"directionalShadowMap",$e.state.directionalShadowMap,Ht),$e.state.spotShadowMap.length>0&&Te.setValue(G,"spotShadowMap",$e.state.spotShadowMap,Ht),$e.state.pointShadowMap.length>0&&Te.setValue(G,"pointShadowMap",$e.state.pointShadowMap,Ht)),j.isSkinnedMesh){Te.setOptional(G,j,"bindMatrix"),Te.setOptional(G,j,"bindMatrixInverse");let He=j.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),Te.setValue(G,"boneTexture",He.boneTexture,Ht))}j.isBatchedMesh&&(Te.setOptional(G,j,"batchingTexture"),Te.setValue(G,"batchingTexture",j._matricesTexture,Ht),Te.setOptional(G,j,"batchingIdTexture"),Te.setValue(G,"batchingIdTexture",j._indirectTexture,Ht),Te.setOptional(G,j,"batchingColorTexture"),j._colorsTexture!==null&&Te.setValue(G,"batchingColorTexture",j._colorsTexture,Ht));let Ji=et.morphAttributes;if((Ji.position!==void 0||Ji.normal!==void 0||Ji.color!==void 0)&&k.update(j,et,Yn),(Fr||B.receiveShadow!==j.receiveShadow)&&(B.receiveShadow=j.receiveShadow,Te.setValue(G,"receiveShadow",j.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&z.environment!==null&&(Tn.envMapIntensity.value=z.environmentIntensity),Tn.dfgLUT!==void 0&&(Tn.dfgLUT.value=pS()),Fr){if(Te.setValue(G,"toneMappingExposure",y.toneMappingExposure),B.needsLights&&$r(Tn,ci),Rt&&Y.fog===!0&&St.refreshFogUniforms(Tn,Rt),St.refreshMaterialUniforms(Tn,Y,yt,Ct,E.state.transmissionRenderTarget[R.id]),B.needsLights&&B.numLightProbeGrids>0){let He=M,nn=0;for(let pr of E.state.lightProbeGridArray)pr.texture!==null&&(He.textures[nn]=pr.texture,He.min[nn]=pr.boundingBox.min,He.max[nn]=pr.boundingBox.max,He.resolution[nn]=pr.resolution,He.intensity[nn]=pr.intensity,nn++);for(let pr in He)He[pr].length=nn;Tn.probesSH.value=He.textures,Tn.probesMin.value=He.min,Tn.probesMax.value=He.max,Tn.probesResolution.value=He.resolution,Tn.probesIntensity.value=He.intensity}Vo.upload(G,En(B),Tn,Ht)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Vo.upload(G,En(B),Tn,Ht),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Te.setValue(G,"center",j.center),Te.setValue(G,"modelViewMatrix",j.modelViewMatrix),Te.setValue(G,"normalMatrix",j.normalMatrix),Te.setValue(G,"modelMatrix",j.matrixWorld),Y.uniformsGroups!==void 0){let He=Y.uniformsGroups;for(let nn=0,pr=He.length;nn<pr;nn++){let ml=He[nn];ct.update(ml,Yn),ct.bind(ml,Yn)}}return Yn}function $r(R,z){R.ambientLightColor.needsUpdate=z,R.sunLights.needsUpdate=z,R.sunLightShadows.needsUpdate=z,R.directionalLights.needsUpdate=z,R.directionalLightShadows.needsUpdate=z,R.pointLights.needsUpdate=z,R.pointLightShadows.needsUpdate=z,R.spotLights.needsUpdate=z,R.spotLightShadows.needsUpdate=z,R.rectAreaLights.needsUpdate=z,R.hemisphereLights.needsUpdate=z}function _s(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(R,z,et){let Y=zt.get(R);Y.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),zt.get(R.texture).__webglTexture=z,zt.get(R.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:et,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,z){let et=zt.get(R);et.__webglFramebuffer=z,et.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(R,z=0,et=0){X=R,q=z,N=et;let Y=null,j=!1,Rt=!1;if(R){let Pt=zt.get(R);if(Pt.__useDefaultFramebuffer!==void 0){Mt.bindFramebuffer(G.FRAMEBUFFER,Pt.__webglFramebuffer),lt.copy(R.viewport),_t.copy(R.scissor),kt=R.scissorTest,Mt.viewport(lt),Mt.scissor(_t),Mt.setScissorTest(kt),W=-1;return}else if(Pt.__webglFramebuffer===void 0)Ht.setupRenderTarget(R);else if(Pt.__hasExternalTextures)Ht.rebindTextures(R,zt.get(R.texture).__webglTexture,zt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let $t=R.depthTexture;if(Pt.__boundDepthTexture!==$t){if($t!==null&&zt.has($t)&&(R.width!==$t.image.width||R.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(R)}}let Ft=R.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(Rt=!0);let Xt=zt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Xt[z])?Y=Xt[z][et]:Y=Xt[z],j=!0):R.samples>0&&Ht.useMultisampledRTT(R)===!1?Y=zt.get(R).__webglMultisampledFramebuffer:Array.isArray(Xt)?Y=Xt[et]:Y=Xt,lt.copy(R.viewport),_t.copy(R.scissor),kt=R.scissorTest}else lt.copy(Dt).multiplyScalar(yt).round(),_t.copy(qt).multiplyScalar(yt).round(),kt=Bt;if(et!==0&&(Y=F),Mt.bindFramebuffer(G.FRAMEBUFFER,Y)&&Mt.drawBuffers(R,Y),Mt.viewport(lt),Mt.scissor(_t),Mt.setScissorTest(kt),j){let Pt=zt.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+z,Pt.__webglTexture,et)}else if(Rt){let Pt=z;for(let Ft=0;Ft<R.textures.length;Ft++){let Xt=zt.get(R.textures[Ft]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ft,Xt.__webglTexture,et,Pt)}}else if(R!==null&&et!==0){let Pt=zt.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Pt.__webglTexture,et)}W=-1};function zi(R){let z=zt.get(R);return(z.__readFormat!==R.format||z.__readType!==R.type)&&(z.__readFormat=R.format,z.__readType=R.type,z.__formatReadable=Qt.textureFormatReadable(R.format),z.__typeReadable=Qt.textureTypeReadable(R.type)),z}this.readRenderTargetPixels=function(R,z,et,Y,j,Rt,Ut,Pt=0){if(!(R&&R.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=zt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ut!==void 0&&(Ft=Ft[Ut]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft){let Xt=Mt.getBoundFramebuffer(G.READ_FRAMEBUFFER);Mt.bindFramebuffer(G.READ_FRAMEBUFFER,Ft);try{let $t=R.textures[Pt],_e=$t.format,Vt=$t.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Pt);let ue=zi($t);if(ue.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ue.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=R.width-Y&&et>=0&&et<=R.height-j&&G.readPixels(z,et,Y,j,xt.convert(_e),xt.convert(Vt),Rt)}finally{Mt.bindFramebuffer(G.READ_FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(R,z,et,Y,j,Rt,Ut,Pt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=zt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ut!==void 0&&(Ft=Ft[Ut]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft)if(z>=0&&z<=R.width-Y&&et>=0&&et<=R.height-j){let Xt=Mt.getBoundFramebuffer(G.READ_FRAMEBUFFER);Mt.bindFramebuffer(G.READ_FRAMEBUFFER,Ft);let $t=R.textures[Pt],_e=$t.format,Vt=$t.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Pt);let ue=zi($t);if(ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let on=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,on),G.bufferData(G.PIXEL_PACK_BUFFER,Rt.byteLength,G.STREAM_READ),G.readPixels(z,et,Y,j,xt.convert(_e),xt.convert(Vt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),Mt.bindFramebuffer(G.READ_FRAMEBUFFER,Xt);let Pe=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await dg(G,Pe,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,on),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Rt),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(on),G.deleteSync(Pe),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,z=null,et=0){let Y=Math.pow(2,-et),j=Math.floor(R.image.width*Y),Rt=Math.floor(R.image.height*Y),Ut=z!==null?z.x:0,Pt=z!==null?z.y:0;Ht.setTexture2D(R,0),Mt.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,et,0,0,Ut,Pt,j,Rt),Mt.unbindTexture()},this.copyTextureToTexture=function(R,z,et=null,Y=null,j=0,Rt=0){let Ut,Pt,Ft,Xt,$t,_e,Vt,ue,on,Pe=R.isCompressedTexture?R.mipmaps[Rt]:R.image;if(et!==null)Ut=et.max.x-et.min.x,Pt=et.max.y-et.min.y,Ft=et.isBox3?et.max.z-et.min.z:1,Xt=et.min.x,$t=et.min.y,_e=et.isBox3?et.min.z:0;else{let Te=Math.pow(2,-j);Ut=Math.floor(R.width*Te),Pt=Math.floor(R.height*Te),R.isDataArrayTexture?Ft=Pe.depth:R.isData3DTexture?Ft=Math.floor(Pe.depth*Te):Ft=1,Xt=0,$t=0,_e=0}Y!==null?(Vt=Y.x,ue=Y.y,on=Y.z):(Vt=0,ue=0,on=0);let Oe=xt.convert(z.format),Bn=xt.convert(z.type),B;z.isData3DTexture?(Ht.setTexture3D(z,0),B=G.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Ht.setTexture2DArray(z,0),B=G.TEXTURE_2D_ARRAY):(Ht.setTexture2D(z,0),B=G.TEXTURE_2D),Mt.activeTexture(G.TEXTURE0),Mt.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,z.flipY),Mt.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Mt.pixelStorei(G.UNPACK_ALIGNMENT,z.unpackAlignment);let $e=Mt.getParameter(G.UNPACK_ROW_LENGTH),Ee=Mt.getParameter(G.UNPACK_IMAGE_HEIGHT),Dr=Mt.getParameter(G.UNPACK_SKIP_PIXELS),Yn=Mt.getParameter(G.UNPACK_SKIP_ROWS),co=Mt.getParameter(G.UNPACK_SKIP_IMAGES);Mt.pixelStorei(G.UNPACK_ROW_LENGTH,Pe.width),Mt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Pe.height),Mt.pixelStorei(G.UNPACK_SKIP_PIXELS,Xt),Mt.pixelStorei(G.UNPACK_SKIP_ROWS,$t),Mt.pixelStorei(G.UNPACK_SKIP_IMAGES,_e);let Fr=R.isDataArrayTexture||R.isData3DTexture,ci=z.isDataArrayTexture||z.isData3DTexture;if(R.isDepthTexture){let Te=zt.get(R),Tn=zt.get(z),Ji=zt.get(Te.__renderTarget),He=zt.get(Tn.__renderTarget);Mt.bindFramebuffer(G.READ_FRAMEBUFFER,Ji.__webglFramebuffer),Mt.bindFramebuffer(G.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let nn=0;nn<Ft;nn++)Fr&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,zt.get(R).__webglTexture,j,_e+nn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,zt.get(z).__webglTexture,Rt,on+nn)),G.blitFramebuffer(Xt,$t,Xt+Ut,$t+Pt,Vt,ue,Vt+Ut,ue+Pt,G.DEPTH_BUFFER_BIT,G.NEAREST);Mt.bindFramebuffer(G.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(j!==0||R.isRenderTargetTexture||zt.has(R)){let Te=zt.get(R),Tn=zt.get(z);Mt.bindFramebuffer(G.READ_FRAMEBUFFER,U),Mt.bindFramebuffer(G.DRAW_FRAMEBUFFER,V);for(let Ji=0;Ji<Ft;Ji++)Fr?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Te.__webglTexture,j,_e+Ji):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Te.__webglTexture,j),ci?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Tn.__webglTexture,Rt,on+Ji):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Tn.__webglTexture,Rt),j!==0?G.blitFramebuffer(Xt,$t,Xt+Ut,$t+Pt,Vt,ue,Vt+Ut,ue+Pt,G.COLOR_BUFFER_BIT,G.NEAREST):ci?G.copyTexSubImage3D(B,Rt,Vt,ue,on+Ji,Xt,$t,Ut,Pt):G.copyTexSubImage2D(B,Rt,Vt,ue,Xt,$t,Ut,Pt);Mt.bindFramebuffer(G.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else ci?R.isDataTexture||R.isData3DTexture?G.texSubImage3D(B,Rt,Vt,ue,on,Ut,Pt,Ft,Oe,Bn,Pe.data):z.isCompressedArrayTexture?G.compressedTexSubImage3D(B,Rt,Vt,ue,on,Pe.width,Pe.height,Ft,Oe,Pe.data):G.texSubImage3D(B,Rt,Vt,ue,on,Ut,Pt,Ft,Oe,Bn,Pe):R.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Rt,Vt,ue,Ut,Pt,Oe,Bn,Pe.data):R.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Rt,Vt,ue,Pe.width,Pe.height,Oe,Pe.data):G.texSubImage2D(G.TEXTURE_2D,Rt,Vt,ue,Ut,Pt,Oe,Bn,Pe);Mt.pixelStorei(G.UNPACK_ROW_LENGTH,$e),Mt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ee),Mt.pixelStorei(G.UNPACK_SKIP_PIXELS,Dr),Mt.pixelStorei(G.UNPACK_SKIP_ROWS,Yn),Mt.pixelStorei(G.UNPACK_SKIP_IMAGES,co),Rt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&G.generateMipmap(B),Mt.unbindTexture()},this.initRenderTarget=function(R){zt.get(R).__webglFramebuffer===void 0&&Ht.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Ht.setTextureCube(R,0):R.isData3DTexture?Ht.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ht.setTexture2DArray(R,0):Ht.setTexture2D(R,0),Mt.unbindTexture()},this.resetState=function(){q=0,N=0,X=null,Mt.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}};function As(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function c_(r,t){r.prototype=Object.create(t.prototype),r.prototype.constructor=r,r.__proto__=t}var qi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},uc={duration:.5,overwrite:!1,delay:0},Hp,ti,cn,Er=1e8,We=1/Er,Fp=Math.PI*2,mS=Fp/4,gS=0,u_=Math.sqrt,_S=Math.cos,xS=Math.sin,Wn=function(t){return typeof t=="string"},Mn=function(t){return typeof t=="function"},Cs=function(t){return typeof t=="number"},sf=function(t){return typeof t>"u"},fs=function(t){return typeof t=="object"},Xi=function(t){return t!==!1},Gp=function(){return typeof window<"u"},Yh=function(t){return Mn(t)||Wn(t)},h_=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Mi=Array.isArray,vS=/random\([^)]+\)/g,yS=/,\s*/g,e_=/(?:-?\.?\d|\.)+/gi,Wp=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Ba=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Ap=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Xp=/[+-]=-?[.\d]+/,MS=/[^,'"\[\]\s]+/gi,SS=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,gn,us,Np,qp,lr={},Jh={},f_,d_=function(t){return(Jh=Xo(t,lr))&&Si},af=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},hc=function(t,e){return!e&&console.warn(t)},p_=function(t,e){return t&&(lr[t]=e)&&Jh&&(Jh[t]=e)||lr},fc=function(){return 0},bS={suppressEvents:!0,isStart:!0,kill:!1},Zh={suppressEvents:!0,kill:!1},ES={suppressEvents:!0},Yp={},ia=[],kp={},m_,Gi={},Rp={},n_=30,$h=[],Zp="",$p=function(t){var e=t[0],n,i;if(fs(e)||Mn(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=$h.length;i--&&!$h[i].targetTest(e););n=$h[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new jp(t[i],n)))||t.splice(i,1);return t},ra=function(t){return t._gsap||$p(Tr(t))[0]._gsap},Kp=function(t,e,n){return(n=t[e])&&Mn(n)?t[e]():sf(n)&&t.getAttribute&&t.getAttribute(e)||n},Li=function(t,e){return(t=t.split(",")).forEach(e)||t},Sn=function(t){return Math.round(t*1e5)/1e5||0},mn=function(t){return Math.round(t*1e7)/1e7||0},za=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},TS=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},Qh=function(){var t=ia.length,e=ia.slice(0),n,i;for(kp={},ia.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Jp=function(t){return!!(t._initted||t._startAt||t.add)},g_=function(t,e,n,i){ia.length&&!ti&&Qh(),t.render(e,n,i||!!(ti&&e<0&&Jp(t))),ia.length&&!ti&&Qh()},__=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(MS).length<2?e:Wn(t)?t.trim():t},x_=function(t){return t},cr=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},wS=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},Xo=function(t,e){for(var n in e)t[n]=e[n];return t},i_=function r(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=fs(e[n])?r(t[n]||(t[n]={}),e[n]):e[n]);return t},jh=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},oc=function(t){var e=t.parent||gn,n=t.keyframes?wS(Mi(t.keyframes)):cr;if(Xi(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},AS=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},v_=function(t,e,n,i,s){n===void 0&&(n="_first"),i===void 0&&(i="_last");var a=t[i],o;if(s)for(o=e[s];a&&a[s]>o;)a=a._prev;return a?(e._next=a._next,a._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=a,e.parent=e._dp=t,e},of=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=e._prev,a=e._next;s?s._next=a:t[n]===e&&(t[n]=a),a?a._prev=s:t[i]===e&&(t[i]=s),e._next=e._prev=e.parent=null},sa=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},ka=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},RS=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},Up=function(t,e,n,i){return t._startAt&&(ti?t._startAt.revert(Zh):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},CS=function r(t){return!t||t._ts&&r(t.parent)},r_=function(t){return t._repeat?qo(t._tTime,t=t.duration()+t._rDelay)*t:0},qo=function(t,e){var n=Math.floor(t=mn(t/e));return t&&n===t?n-1:n},tf=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},lf=function(t){return t._end=mn(t._start+(t._tDur/Math.abs(t._ts||t._rts||We)||0))},cf=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=mn(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),lf(t),n._dirty||ka(n,t)),t},y_=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=tf(t.rawTime(),e),(!e._dur||gc(0,e.totalDuration(),n)-e._tTime>We)&&e.render(n,!0)),ka(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-We}},hs=function(t,e,n,i){return e.parent&&sa(e),e._start=mn((Cs(n)?n:!n&&ef(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==gn?br(t,n,e):t._time)+e._delay),e._end=mn(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),v_(t,e,"_first","_last",t._sort?"_start":0),ef(e)||(t._recent=e),i||y_(t,e),t._ts<0&&cf(t,t._tTime),t},M_=function(t,e){return(lr.ScrollTrigger||af("scrollTrigger",e))&&lr.ScrollTrigger.create(e,t)},S_=function(t,e,n,i,s){if(nm(t,e,s),!t._initted)return 1;if(!n&&t._pt&&!ti&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&m_!==Wi.frame)return ia.push(t),t._lazy=[s,i],1},PS=function r(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||r(e))},ef=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},IS=function(t,e,n,i){var s=t.ratio,a=e<0||!e&&(!t._start&&PS(t)&&!(!t._initted&&ef(t))||(t._ts<0||t._dp._ts<0)&&!ef(t))?0:1,o=t._rDelay,l=0,c,u,f;if(o&&t._repeat&&(l=gc(0,t._tDur,e),u=qo(l,o),t._yoyo&&u&1&&(a=1-a),u!==qo(t._tTime,o)&&(s=1-a,t.vars.repeatRefresh&&t._initted&&t.invalidate())),a!==s||ti||i||t._zTime===We||!e&&t._zTime){if(!t._initted&&S_(t,e,i,n,l))return;for(f=t._zTime,t._zTime=e||(n?We:0),n||(n=e&&!f),t.ratio=a,t._from&&(a=1-a),t._time=0,t._tTime=l,c=t._pt;c;)c.r(a,c.d),c=c._next;e<0&&Up(t,e,n,!0),t._onUpdate&&!n&&or(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&or(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===a&&(a&&sa(t,1),!n&&!ti&&(or(t,a?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},LS=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},Yo=function(t,e,n,i){var s=t._repeat,a=mn(e)||0,o=t._tTime/t._tDur;return o&&!i&&(t._time*=a/t._dur),t._dur=a,t._tDur=s?s<0?1e10:mn(a*(s+1)+t._rDelay*s):a,o>0&&!i&&cf(t,t._tTime=t._tDur*o),t.parent&&lf(t),n||ka(t.parent,t),t},s_=function(t){return t instanceof yi?ka(t):Yo(t,t._dur)},DS={_start:0,endTime:fc,totalDuration:fc},br=function r(t,e,n){var i=t.labels,s=t._recent||DS,a=t.duration()>=Er?s.endTime(!1):t._dur,o,l,c;return Wn(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",o=e.indexOf("="),l==="<"||l===">"?(o>=0&&(e=e.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(o<0?s:n).totalDuration()/100:1)):o<0?(e in i||(i[e]=a),i[e]):(l=parseFloat(e.charAt(o-1)+e.substr(o+1)),c&&n&&(l=l/100*(Mi(n)?n[0]:n).totalDuration()),o>1?r(t,e.substr(0,o-1),n)+l:a+l)):e==null?a:+e},lc=function(t,e,n){var i=Cs(e[1]),s=(i?2:1)+(t<2?0:1),a=e[s],o,l;if(i&&(a.duration=e[1]),a.parent=n,t){for(o=a,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=Xi(l.vars.inherit)&&l.parent;a.immediateRender=Xi(o.immediateRender),t<2?a.runBackwards=1:a.startAt=e[s-1]}return new Cn(e[0],a,e[s+1])},aa=function(t,e){return t||t===0?e(t):e},gc=function(t,e,n){return n<t?t:n>e?e:n},ei=function(t,e){return!Wn(t)||!(e=SS.exec(t))?"":e[1]},FS=function(t,e,n){return aa(n,function(i){return gc(t,e,i)})},Op=[].slice,b_=function(t,e){return t&&fs(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&fs(t[0]))&&!t.nodeType&&t!==us},NS=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var s;return Wn(i)&&!e||b_(i,1)?(s=n).push.apply(s,Tr(i)):n.push(i)})||n},Tr=function(t,e,n){return cn&&!e&&cn.selector?cn.selector(t):Wn(t)&&!n&&(Np||!Zo())?Op.call((e||qp).querySelectorAll(t),0):Mi(t)?NS(t,n):b_(t)?Op.call(t,0):t?[t]:[]},Bp=function(t){return t=Tr(t)[0]||hc("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return Tr(e,n.querySelectorAll?n:n===t?hc("Invalid scope")||qp.createElement("div"):t)}},E_=function(t){return t.sort(function(){return .5-Math.random()})},T_=function(t){if(Mn(t))return t;var e=fs(t)?t:{each:t},n=Ua(e.ease),i=e.from||0,s=parseFloat(e.base)||0,a={},o=i>0&&i<1,l=isNaN(i)||o,c=e.axis,u=i,f=i;return Wn(i)?u=f={center:.5,edges:.5,end:1}[i]||0:!o&&l&&(u=i[0],f=i[1]),function(h,d,p){var x=(p||e).length,m=a[x],g,v,b,M,T,E,_,S,A;if(!m){if(A=e.grid==="auto"?0:(e.grid||[1,Er])[1],!A){for(_=-Er;_<(_=p[A++].getBoundingClientRect().left)&&A<x;);A<x&&A--}for(m=a[x]=[],g=l?Math.min(A,x)*u-.5:i%A,v=A===Er?0:l?x*f/A-.5:i/A|0,_=0,S=Er,E=0;E<x;E++)b=E%A-g,M=v-(E/A|0),m[E]=T=c?Math.abs(c==="y"?M:b):u_(b*b+M*M),T>_&&(_=T),T<S&&(S=T);i==="random"&&E_(m),m.max=_-S,m.min=S,m.v=x=(parseFloat(e.amount)||parseFloat(e.each)*(A>x?x-1:c?c==="y"?x/A:A:Math.max(A,x/A))||0)*(i==="edges"?-1:1),m.b=x<0?s-x:s,m.u=ei(e.amount||e.each)||0,n=n&&x<0?ZS(n):n}return x=(m[h]-m.min)/m.max||0,mn(m.b+(n?n(x):x)*m.v)+m.u}},zp=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=mn(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(Cs(n)?0:ei(n))}},w_=function(t,e){var n=Mi(t),i,s;return!n&&fs(t)&&(i=n=t.radius||Er,t.values?(t=Tr(t.values),(s=!Cs(t[0]))&&(i*=i)):t=zp(t.increment)),aa(e,n?Mn(t)?function(a){return s=t(a),Math.abs(s-a)<=i?s:a}:function(a){for(var o=parseFloat(s?a.x:a),l=parseFloat(s?a.y:0),c=Er,u=0,f=t.length,h,d;f--;)s?(h=t[f].x-o,d=t[f].y-l,h=h*h+d*d):h=Math.abs(t[f]-o),h<c&&(c=h,u=f);return u=!i||c<=i?t[u]:a,s||u===a||Cs(a)?u:u+ei(a)}:zp(t))},A_=function(t,e,n,i){return aa(Mi(t)?!e:n===!0?!!(n=0):!i,function(){return Mi(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},kS=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(s,a){return a(s)},i)}},US=function(t,e){return function(n){return t(parseFloat(n))+(e||ei(n))}},OS=function(t,e,n){return C_(t,e,0,1,n)},R_=function(t,e,n){return aa(n,function(i){return t[~~e(i)]})},BS=function r(t,e,n){var i=e-t;return Mi(t)?R_(t,r(0,t.length),e):aa(n,function(s){return(i+(s-t)%i)%i+t})},zS=function r(t,e,n){var i=e-t,s=i*2;return Mi(t)?R_(t,r(0,t.length-1),e):aa(n,function(a){return a=(s+(a-t)%s)%s||0,t+(a>i?s-a:a)})},$o=function(t){return t.replace(vS,function(e){var n=e.indexOf("[")+1,i=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(yS);return A_(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},C_=function(t,e,n,i,s){var a=e-t,o=i-n;return aa(s,function(l){return n+((l-t)/a*o||0)})},VS=function r(t,e,n,i){var s=isNaN(t+e)?0:function(d){return(1-d)*t+d*e};if(!s){var a=Wn(t),o={},l,c,u,f,h;if(n===!0&&(i=1)&&(n=null),a)t={p:t},e={p:e};else if(Mi(t)&&!Mi(e)){for(u=[],f=t.length,h=f-2,c=1;c<f;c++)u.push(r(t[c-1],t[c]));f--,s=function(p){p*=f;var x=Math.min(h,~~p);return u[x](p-x)},n=e}else i||(t=Xo(Mi(t)?[]:{},t));if(!u){for(l in e)tm.call(o,t,l,"get",e[l]);s=function(p){return sm(p,o)||(a?t.p:t)}}}return aa(n,s)},a_=function(t,e,n){var i=t.labels,s=Er,a,o,l;for(a in i)o=i[a]-e,o<0==!!n&&o&&s>(o=Math.abs(o))&&(l=a,s=o);return l},or=function(t,e,n){var i=t.vars,s=i[e],a=cn,o=t._ctx,l,c,u;if(s)return l=i[e+"Params"],c=i.callbackScope||t,n&&ia.length&&Qh(),o&&(cn=o),u=l?s.apply(c,l):s.call(c),cn=a,u},sc=function(t){return sa(t),t.scrollTrigger&&t.scrollTrigger.kill(!!ti),t.progress()<1&&or(t,"onInterrupt"),t},Wo,P_=[],I_=function(t){if(t)if(t=!t.name&&t.default||t,Gp()||t.headless){var e=t.name,n=Mn(t),i=e&&!n&&t.init?function(){this._props=[]}:t,s={init:fc,render:sm,add:tm,kill:r5,modifier:i5,rawVars:0},a={targetTest:0,get:0,getSetter:uf,aliases:{},register:0};if(Zo(),t!==i){if(Gi[e])return;cr(i,cr(jh(t,s),a)),Xo(i.prototype,Xo(s,jh(t,a))),Gi[i.prop=e]=i,t.targetTest&&($h.push(i),Yp[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}p_(e,i),t.register&&t.register(Si,i,Di)}else P_.push(t)},Ze=255,ac={aqua:[0,Ze,Ze],lime:[0,Ze,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ze],navy:[0,0,128],white:[Ze,Ze,Ze],olive:[128,128,0],yellow:[Ze,Ze,0],orange:[Ze,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ze,0,0],pink:[Ze,192,203],cyan:[0,Ze,Ze],transparent:[Ze,Ze,Ze,0]},Cp=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*Ze+.5|0},L_=function(t,e,n){var i=t?Cs(t)?[t>>16,t>>8&Ze,t&Ze]:0:ac.black,s,a,o,l,c,u,f,h,d,p;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),ac[t])i=ac[t];else if(t.charAt(0)==="#"){if(t.length<6&&(s=t.charAt(1),a=t.charAt(2),o=t.charAt(3),t="#"+s+s+a+a+o+o+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&Ze,i&Ze,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&Ze,t&Ze]}else if(t.substr(0,3)==="hsl"){if(i=p=t.match(e_),!e)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,a=u<=.5?u*(c+1):u+c-u*c,s=u*2-a,i.length>3&&(i[3]*=1),i[0]=Cp(l+1/3,s,a),i[1]=Cp(l,s,a),i[2]=Cp(l-1/3,s,a);else if(~t.indexOf("="))return i=t.match(Wp),n&&i.length<4&&(i[3]=1),i}else i=t.match(e_)||ac.transparent;i=i.map(Number)}return e&&!p&&(s=i[0]/Ze,a=i[1]/Ze,o=i[2]/Ze,f=Math.max(s,a,o),h=Math.min(s,a,o),u=(f+h)/2,f===h?l=c=0:(d=f-h,c=u>.5?d/(2-f-h):d/(f+h),l=f===s?(a-o)/d+(a<o?6:0):f===a?(o-s)/d+2:(s-a)/d+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},D_=function(t){var e=[],n=[],i=-1;return t.split(Rs).forEach(function(s){var a=s.match(Ba)||[];e.push.apply(e,a),n.push(i+=a.length+1)}),e.c=n,e},o_=function(t,e,n){var i="",s=(t+i).match(Rs),a=e?"hsla(":"rgba(",o=0,l,c,u,f;if(!s)return t;if(s=s.map(function(h){return(h=L_(h,e,1))&&a+(e?h[0]+","+h[1]+"%,"+h[2]+"%,"+h[3]:h.join(","))+")"}),n&&(u=D_(t),l=n.c,l.join(i)!==u.c.join(i)))for(c=t.replace(Rs,"1").split(Ba),f=c.length-1;o<f;o++)i+=c[o]+(~l.indexOf(o)?s.shift()||a+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=t.split(Rs),f=c.length-1;o<f;o++)i+=c[o]+s[o];return i+c[f]},Rs=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in ac)r+="|"+t+"\\b";return new RegExp(r+")","gi")})(),HS=/hsl[a]?\(/,Qp=function(t){var e=t.join(" "),n;if(Rs.lastIndex=0,Rs.test(e))return n=HS.test(e),t[1]=o_(t[1],n),t[0]=o_(t[0],n,D_(t[1])),!0},dc,Wi=(function(){var r=Date.now,t=500,e=33,n=r(),i=n,s=1e3/240,a=s,o=[],l,c,u,f,h,d,p=function x(m){var g=r()-i,v=m===!0,b,M,T,E;if((g>t||g<0)&&(n+=g-e),i+=g,T=i-n,b=T-a,(b>0||v)&&(E=++f.frame,h=T-f.time*1e3,f.time=T=T/1e3,a+=b+(b>=s?0:s-b),M=1),v||(l=c(x)),M)for(d=0;d<o.length;d++)o[d](T,h,E,m)};return f={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(m){return h/(1e3/(m||60))},wake:function(){f_&&(!Np&&Gp()&&(us=Np=window,qp=us.document||{},lr.gsap=Si,(us.gsapVersions||(us.gsapVersions=[])).push(Si.version),d_(Jh||us.GreenSockGlobals||!us.gsap&&us||{}),P_.forEach(I_)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&f.sleep(),c=u||function(m){return setTimeout(m,a-f.time*1e3+1|0)},dc=1,p(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),dc=0,c=fc},lagSmoothing:function(m,g){t=m||1/0,e=Math.min(g||33,t)},fps:function(m){s=1e3/(m||240),a=f.time*1e3+s},add:function(m,g,v){var b=g?function(M,T,E,_){m(M,T,E,_),f.remove(b)}:m;return f.remove(m),o[v?"unshift":"push"](b),Zo(),b},remove:function(m,g){~(g=o.indexOf(m))&&o.splice(g,1)&&d>=g&&d--},_listeners:o},f})(),Zo=function(){return!dc&&Wi.wake()},Ae={},GS=/^[\d.\-M][\d.\-,\s]/,WS=/["']/g,XS=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],s=1,a=n.length,o,l,c;s<a;s++)l=n[s],o=s!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),e[i]=isNaN(c)?c.replace(WS,"").trim():+c,i=l.substr(o+1).trim();return e},qS=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},YS=function(t){var e=(t+"").split("("),n=Ae[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[XS(e[1])]:qS(t).split(",").map(__)):Ae._CE&&GS.test(t)?Ae._CE("",t):n},ZS=function(t){return function(e){return 1-t(1-e)}},Ua=function(t,e){return t&&(Mn(t)?t:Ae[t]||YS(t))||e},Va=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var s={easeIn:e,easeOut:n,easeInOut:i},a;return Li(t,function(o){Ae[o]=lr[o]=s,Ae[a=o.toLowerCase()]=n;for(var l in s)Ae[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Ae[o+"."+l]=s[l]}),s},F_=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},Pp=function r(t,e,n){var i=e>=1?e:1,s=(n||(t?.3:.45))/(e<1?e:1),a=s/Fp*(Math.asin(1/i)||0),o=function(u){return u===1?1:i*Math.pow(2,-10*u)*xS((u-a)*s)+1},l=t==="out"?o:t==="in"?function(c){return 1-o(1-c)}:F_(o);return s=Fp/s,l.config=function(c,u){return r(t,c,u)},l},Ip=function r(t,e){e===void 0&&(e=1.70158);var n=function(a){return a?--a*a*((e+1)*a+e)+1:0},i=t==="out"?n:t==="in"?function(s){return 1-n(1-s)}:F_(n);return i.config=function(s){return r(t,s)},i};Li("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,t){var e=t<5?t+1:t;Va(r+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});Ae.Linear.easeNone=Ae.none=Ae.Linear.easeIn;Va("Elastic",Pp("in"),Pp("out"),Pp());(function(r,t){var e=1/t,n=2*e,i=2.5*e,s=function(o){return o<e?r*o*o:o<n?r*Math.pow(o-1.5/t,2)+.75:o<i?r*(o-=2.25/t)*o+.9375:r*Math.pow(o-2.625/t,2)+.984375};Va("Bounce",function(a){return 1-s(1-a)},s)})(7.5625,2.75);Va("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});Va("Circ",function(r){return-(u_(1-r*r)-1)});Va("Sine",function(r){return r===1?1:-_S(r*mS)+1});Va("Back",Ip("in"),Ip("out"),Ip());Ae.SteppedEase=Ae.steps=lr.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),s=e?1:0,a=1-We;return function(o){return((i*gc(0,a,o)|0)+s)*n}}};uc.ease=Ae["quad.out"];Li("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return Zp+=r+","+r+"Params,"});var jp=function(t,e){this.id=gS++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:Kp,this.set=e?e.getSetter:uf},pc=(function(){function r(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,Yo(this,+e.duration,1,1),this.data=e.data,cn&&(this._ctx=cn,cn.data.push(this)),dc||Wi.wake()}var t=r.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,Yo(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(Zo(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(cf(this,n),!s._dp||s.parent||y_(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&hs(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===We||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),g_(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+r_(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+r_(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?qo(this._tTime,s)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-We?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?tf(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-We?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||s>0&&s<o)&&this.totalTime(gc(-Math.abs(this._delay),o,s),i!==!1),lf(this),RS(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Zo(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==We,a;if(s)for(this._tTime-=We,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=i+We){s=!1;break}a=a._next}this.totalTime(i,s)}return this},t.startTime=function(n){if(arguments.length){this._start=mn(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&hs(i,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(Xi(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?tf(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=ES);var i=ti;return ti=n,Jp(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),ti=i,this},t.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,s_(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,s_(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(br(this,n),Xi(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Xi(i)),this._dur||(this._zTime=-We),this},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-We:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-We,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-We)},t.eventCallback=function(n,i,s){var a=this.vars;return arguments.length>1?(i?(a[n]=i,s&&(a[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete a[n],this):a[n]},t.then=function(n){var i=this,s=i._prom;return new Promise(function(a){var o=Mn(n)?n:x_,l=function(){var u=i.then;i.then=null,s&&s(),Mn(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=u),a(o),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},t.kill=function(){sc(this)},r})();cr(pc.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-We,_prom:0,_ps:!1,_rts:1});var yi=(function(r){c_(t,r);function t(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=Xi(n.sortChildren),gn&&hs(n.parent||gn,As(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&M_(As(s),n.scrollTrigger),s}var e=t.prototype;return e.to=function(i,s,a){return lc(0,arguments,this),this},e.from=function(i,s,a){return lc(1,arguments,this),this},e.fromTo=function(i,s,a,o){return lc(2,arguments,this),this},e.set=function(i,s,a){return s.duration=0,s.parent=this,oc(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new Cn(i,s,br(this,a),1),this},e.call=function(i,s,a){return hs(this,Cn.delayedCall(0,i,s),a)},e.staggerTo=function(i,s,a,o,l,c,u){return a.duration=s,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=u,a.parent=this,new Cn(i,a,br(this,l)),this},e.staggerFrom=function(i,s,a,o,l,c,u){return a.runBackwards=1,oc(a).immediateRender=Xi(a.immediateRender),this.staggerTo(i,s,a,o,l,c,u)},e.staggerFromTo=function(i,s,a,o,l,c,u,f){return o.startAt=a,oc(o).immediateRender=Xi(o.immediateRender),this.staggerTo(i,s,o,l,c,u,f)},e.render=function(i,s,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:mn(i),f=this._zTime<0!=i<0&&(this._initted||!c),h,d,p,x,m,g,v,b,M,T,E,_;if(this!==gn&&u>l&&i>=0&&(u=l),u!==this._tTime||a||f){if(o!==this._time&&c&&(u+=this._time-o,i+=this._time-o),h=u,M=this._start,b=this._ts,g=!b,f&&(c||(o=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(E=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,s,a);if(h=mn(u%m),u===l?(x=this._repeat,h=c):(T=mn(u/m),x=~~T,x&&x===T&&(h=c,x--),h>c&&(h=c)),T=qo(this._tTime,m),!o&&this._tTime&&T!==x&&this._tTime-T*m-this._dur<=0&&(T=x),E&&x&1&&(h=c-h,_=1),x!==T&&!this._lock){var S=E&&T&1,A=S===(E&&x&1);if(x<T&&(S=!S),o=S?0:u%c?c:u,this._lock=1,this.render(o||(_?0:mn(x*m)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&or(this,"onRepeat"),this.vars.repeatRefresh&&!_&&(this.invalidate()._lock=1,T=x),o&&o!==this._time||g!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,A&&(this._lock=2,o=S?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!_&&this.invalidate()),this._lock=0,!this._ts&&!g)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=LS(this,mn(o),mn(h)),v&&(u-=h-(h=v._start))),this._tTime=u,this._time=h,this._act=!!b,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,o=0),!o&&u&&c&&!s&&!T&&(or(this,"onStart"),this._tTime!==u))return this;if(h>=o&&i>=0)for(d=this._first;d;){if(p=d._next,(d._act||h>=d._start)&&d._ts&&v!==d){if(d.parent!==this)return this.render(i,s,a);if(d.render(d._ts>0?(h-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(h-d._start)*d._ts,s,a),h!==this._time||!this._ts&&!g){v=0,p&&(u+=this._zTime=-We);break}}d=p}else{d=this._last;for(var y=i<0?i:h;d;){if(p=d._prev,(d._act||y<=d._end)&&d._ts&&v!==d){if(d.parent!==this)return this.render(i,s,a);if(d.render(d._ts>0?(y-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(y-d._start)*d._ts,s,a||ti&&Jp(d)),h!==this._time||!this._ts&&!g){v=0,p&&(u+=this._zTime=y?-We:We);break}}d=p}}if(v&&!s&&(this.pause(),v.render(h>=o?0:-We)._zTime=h>=o?1:-1,this._ts))return this._start=M,lf(this),this.render(i,s,a);this._onUpdate&&!s&&or(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&o)&&(M===this._start||Math.abs(b)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&sa(this,1),!s&&!(i<0&&!o)&&(u||o||!l)&&(or(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,s){var a=this;if(Cs(s)||(s=br(this,s,i)),!(i instanceof pc)){if(Mi(i))return i.forEach(function(o){return a.add(o,s)}),this;if(Wn(i))return this.addLabel(i,s);if(Mn(i))i=Cn.delayedCall(0,i);else return this}return this!==i?hs(this,i,s):this},e.getChildren=function(i,s,a,o){i===void 0&&(i=!0),s===void 0&&(s=!0),a===void 0&&(a=!0),o===void 0&&(o=-Er);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof Cn?s&&l.push(c):(a&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,a)))),c=c._next;return l},e.getById=function(i){for(var s=this.getChildren(1,1,1),a=s.length;a--;)if(s[a].vars.id===i)return s[a]},e.remove=function(i){return Wn(i)?this.removeLabel(i):Mn(i)?this.killTweensOf(i):(i.parent===this&&of(this,i),i===this._recent&&(this._recent=this._last),ka(this))},e.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=mn(Wi.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},e.addLabel=function(i,s){return this.labels[i]=br(this,s),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,s,a){var o=Cn.delayedCall(0,s||fc,a);return o.data="isPause",this._hasPause=1,hs(this,o,br(this,i))},e.removePause=function(i){var s=this._first;for(i=br(this,i);s;)s._start===i&&s.data==="isPause"&&sa(s),s=s._next},e.killTweensOf=function(i,s,a){for(var o=this.getTweensOf(i,a),l=o.length;l--;)na!==o[l]&&o[l].kill(i,s);return this},e.getTweensOf=function(i,s){for(var a=[],o=Tr(i),l=this._first,c=Cs(s),u;l;)l instanceof Cn?TS(l._targets,o)&&(c?(!na||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&a.push(l):(u=l.getTweensOf(o,s)).length&&a.push.apply(a,u),l=l._next;return a},e.tweenTo=function(i,s){s=s||{};var a=this,o=br(a,i),l=s,c=l.startAt,u=l.onStart,f=l.onStartParams,h=l.immediateRender,d,p=Cn.to(a,cr({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||We,onStart:function(){if(a.pause(),!d){var m=s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());p._dur!==m&&Yo(p,m,0,1).render(p._time,!0,!0),d=1}u&&u.apply(p,f||[])}},s));return h?p.render(0):p},e.tweenFromTo=function(i,s,a){return this.tweenTo(s,cr({startAt:{time:br(this,i)}},a))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),a_(this,br(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),a_(this,br(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+We)},e.shiftChildren=function(i,s,a){a===void 0&&(a=0);var o=this._first,l=this.labels,c;for(i=mn(i);o;)o._start>=a&&(o._start+=i,o._end+=i),o=o._next;if(s)for(c in l)l[c]>=a&&(l[c]+=i);return ka(this)},e.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,a;s;)a=s._next,this.remove(s),s=a;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),ka(this)},e.totalDuration=function(i){var s=0,a=this,o=a._last,l=Er,c,u,f;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-i:i));if(a._dirty){for(f=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),u=o._start,u>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,hs(a,o,u-o._delay,1)._lock=0):l=u,u<0&&o._ts&&(s-=u,(!f&&!a._dp||f&&f.smoothChildTiming)&&(a._start+=mn(u/a._ts),a._time-=u,a._tTime-=u),a.shiftChildren(-u,!1,-1/0),l=0),o._end>s&&o._ts&&(s=o._end),o=c;Yo(a,a===gn&&a._time>s?a._time:s,1,1),a._dirty=0}return a._tDur},t.updateRoot=function(i){if(gn._ts&&(g_(gn,tf(i,gn)),m_=Wi.frame),Wi.frame>=n_){n_+=qi.autoSleep||120;var s=gn._first;if((!s||!s._ts)&&qi.autoSleep&&Wi._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||Wi.sleep()}}},t})(pc);cr(yi.prototype,{_lock:0,_hasPause:0,_forcing:0});var $S=function(t,e,n,i,s,a,o){var l=new Di(this._pt,t,e,0,1,rm,null,s),c=0,u=0,f,h,d,p,x,m,g,v;for(l.b=n,l.e=i,n+="",i+="",(g=~i.indexOf("random("))&&(i=$o(i)),a&&(v=[n,i],a(v,t,e),n=v[0],i=v[1]),h=n.match(Ap)||[];f=Ap.exec(i);)p=f[0],x=i.substring(c,f.index),d?d=(d+1)%5:x.substr(-5)==="rgba("&&(d=1),p!==h[u++]&&(m=parseFloat(h[u-1])||0,l._pt={_next:l._pt,p:x||u===1?x:",",s:m,c:p.charAt(1)==="="?za(m,p)-m:parseFloat(p)-m,m:d&&d<4?Math.round:0},c=Ap.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=o,(Xp.test(i)||g)&&(l.e=0),this._pt=l,l},tm=function(t,e,n,i,s,a,o,l,c,u){Mn(i)&&(i=i(s||0,t,a));var f=t[e],h=n!=="get"?n:Mn(f)?c?t[e.indexOf("set")||!Mn(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():f,d=Mn(f)?c?t5:k_:im,p;if(Wn(i)&&(~i.indexOf("random(")&&(i=$o(i)),i.charAt(1)==="="&&(p=za(h,i)+(ei(h)||0),(p||p===0)&&(i=p))),!u||h!==i||Vp)return!isNaN(h*i)&&i!==""?(p=new Di(this._pt,t,e,+h||0,i-(h||0),typeof f=="boolean"?n5:U_,0,d),c&&(p.fp=c),o&&p.modifier(o,this,t),this._pt=p):(!f&&!(e in t)&&af(e,i),$S.call(this,t,e,h,i,d,l||qi.stringFilter,c))},KS=function(t,e,n,i,s){if(Mn(t)&&(t=cc(t,s,e,n,i)),!fs(t)||t.style&&t.nodeType||Mi(t)||h_(t))return Wn(t)?cc(t,s,e,n,i):t;var a={},o;for(o in t)a[o]=cc(t[o],s,e,n,i);return a},em=function(t,e,n,i,s,a){var o,l,c,u;if(Gi[t]&&(o=new Gi[t]).init(s,o.rawVars?e[t]:KS(e[t],i,s,a,n),n,i,a)!==!1&&(n._pt=l=new Di(n._pt,s,t,0,1,o.render,o,0,o.priority),n!==Wo))for(c=n._ptLookup[n._targets.indexOf(s)],u=o._props.length;u--;)c[o._props[u]]=l;return o},na,Vp,nm=function r(t,e,n){var i=t.vars,s=i.ease,a=i.startAt,o=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,f=i.yoyoEase,h=i.keyframes,d=i.autoRevert,p=t._dur,x=t._startAt,m=t._targets,g=t.parent,v=g&&g.data==="nested"?g.vars.targets:m,b=t._overwrite==="auto"&&!Hp,M=t.timeline,T=i.easeReverse||f,E,_,S,A,y,D,L,F,U,V,q,N,X;if(M&&(!h||!s)&&(s="none"),t._ease=Ua(s,uc.ease),t._rEase=T&&(Ua(T)||t._ease),t._from=!M&&!!i.runBackwards,t._from&&(t.ratio=1),!M||h&&!i.stagger){if(F=m[0]?ra(m[0]).harness:0,N=F&&i[F.prop],E=jh(i,Yp),x&&(x._zTime<0&&x.progress(1),e<0&&u&&o&&!d?x.render(-1,!0):x.revert(u&&p?Zh:bS),x._lazy=0),a){if(sa(t._startAt=Cn.set(m,cr({data:"isStart",overwrite:!1,parent:g,immediateRender:!0,lazy:!x&&Xi(l),startAt:null,delay:0,onUpdate:c&&function(){return or(t,"onUpdate")},stagger:0},a))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(ti||!o&&!d)&&t._startAt.revert(Zh),o&&p&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(u&&p&&!x){if(e&&(o=!1),S=cr({overwrite:!1,data:"isFromStart",lazy:o&&!x&&Xi(l),immediateRender:o,stagger:0,parent:g},E),N&&(S[F.prop]=N),sa(t._startAt=Cn.set(m,S)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(ti?t._startAt.revert(Zh):t._startAt.render(-1,!0)),t._zTime=e,!o)r(t._startAt,We,We);else if(!e)return}for(t._pt=t._ptCache=0,l=p&&Xi(l)||l&&!p,_=0;_<m.length;_++){if(y=m[_],L=y._gsap||$p(m)[_]._gsap,t._ptLookup[_]=V={},kp[L.id]&&ia.length&&Qh(),q=v===m?_:v.indexOf(y),F&&(U=new F).init(y,N||E,t,q,v)!==!1&&(t._pt=A=new Di(t._pt,y,U.name,0,1,U.render,U,0,U.priority),U._props.forEach(function(W){V[W]=A}),U.priority&&(D=1)),!F||N)for(S in E)Gi[S]&&(U=em(S,E,t,q,y,v))?U.priority&&(D=1):V[S]=A=tm.call(t,y,S,"get",E[S],q,v,0,i.stringFilter);t._op&&t._op[_]&&t.kill(y,t._op[_]),b&&t._pt&&(na=t,gn.killTweensOf(y,V,t.globalTime(e)),X=!t.parent,na=0),t._pt&&l&&(kp[L.id]=1)}D&&am(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!X,h&&e<=0&&M.render(Er,!0,!0)},JS=function(t,e,n,i,s,a,o,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],u,f,h,d;if(!c)for(c=t._ptCache[e]=[],h=t._ptLookup,d=t._targets.length;d--;){if(u=h[d][e],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==e&&u.fp!==e;)u=u._next;if(!u)return Vp=1,t.vars[e]="+=0",nm(t,o),Vp=0,l?hc(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(d=c.length;d--;)f=c[d],u=f._pt||f,u.s=(i||i===0)&&!s?i:u.s+(i||0)+a*u.c,u.c=n-u.s,f.e&&(f.e=Sn(n)+ei(f.e)),f.b&&(f.b=u.s+ei(f.b))},QS=function(t,e){var n=t[0]?ra(t[0]).harness:0,i=n&&n.aliases,s,a,o,l;if(!i)return e;s=Xo({},e);for(a in i)if(a in s)for(l=i[a].split(","),o=l.length;o--;)s[l[o]]=s[a];return s},jS=function(t,e,n,i){var s=e.ease||i||"power1.inOut",a,o;if(Mi(e))o=n[t]||(n[t]=[]),e.forEach(function(l,c){return o.push({t:c/(e.length-1)*100,v:l,e:s})});else for(a in e)o=n[a]||(n[a]=[]),a==="ease"||o.push({t:parseFloat(t),v:e[a],e:s})},cc=function(t,e,n,i,s){return Mn(t)?t.call(e,n,i,s):Wn(t)&&~t.indexOf("random(")?$o(t):t},nf=Zp+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",N_={};Li(nf+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return N_[r]=1});nf=nf.split(",");var Cn=(function(r){c_(t,r);function t(n,i,s,a){var o;typeof i=="number"&&(s.duration=i,i=s,s=null),o=r.call(this,a?i:oc(i))||this;var l=o.vars,c=l.duration,u=l.delay,f=l.immediateRender,h=l.stagger,d=l.overwrite,p=l.keyframes,x=l.defaults,m=l.scrollTrigger,g=i.parent||gn,v=(Mi(n)||h_(n)?Cs(n[0]):"length"in i)?[n]:Tr(n),b,M,T,E,_,S,A,y;if(o._targets=v.length?$p(v):hc("GSAP target "+n+" not found. https://gsap.com",!qi.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=d,p||h||Yh(c)||Yh(u)){i=o.vars;var D=i.easeReverse||i.yoyoEase;if(b=o.timeline=new yi({data:"nested",defaults:x||{},targets:g&&g.data==="nested"?g.vars.targets:v}),b.kill(),b.parent=b._dp=As(o),b._start=0,h||Yh(c)||Yh(u)){if(E=v.length,A=h&&T_(h),fs(h))for(_ in h)~nf.indexOf(_)&&(y||(y={}),y[_]=h[_]);for(M=0;M<E;M++)T=jh(i,N_),T.stagger=0,D&&(T.easeReverse=D),y&&Xo(T,y),S=v[M],T.duration=+cc(c,As(o),M,S,v),T.delay=(+cc(u,As(o),M,S,v)||0)-o._delay,!h&&E===1&&T.delay&&(o._delay=u=T.delay,o._start+=u,T.delay=0),b.to(S,T,A?A(M,S,v):0),b._ease=Ae.none;b.duration()?c=u=0:o.timeline=0}else if(p){oc(cr(b.vars.defaults,{ease:"none"})),b._ease=Ua(p.ease||i.ease||"none");var L=0,F,U,V;if(Mi(p))p.forEach(function(q){return b.to(v,q,">")}),b.duration();else{T={};for(_ in p)_==="ease"||_==="easeEach"||jS(_,p[_],T,p.easeEach);for(_ in T)for(F=T[_].sort(function(q,N){return q.t-N.t}),L=0,M=0;M<F.length;M++)U=F[M],V={ease:U.e,duration:(U.t-(M?F[M-1].t:0))/100*c},V[_]=U.v,b.to(v,V,L),L+=V.duration;b.duration()<c&&b.to({},{duration:c-b.duration()})}}c||o.duration(c=b.duration())}else o.timeline=0;return d===!0&&!Hp&&(na=As(o),gn.killTweensOf(v),na=0),hs(g,As(o),s),i.reversed&&o.reverse(),i.paused&&o.paused(!0),(f||!c&&!p&&o._start===mn(g._time)&&Xi(f)&&CS(As(o))&&g.data!=="nested")&&(o._tTime=-We,o.render(Math.max(0,-u)||0)),m&&M_(As(o),m),o}var e=t.prototype;return e.render=function(i,s,a){var o=this._time,l=this._tDur,c=this._dur,u=i<0,f=i>l-We&&!u?l:i<We?0:i,h,d,p,x,m,g,v,b;if(!c)IS(this,i,s,a);else if(f!==this._tTime||!i||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(h=f,b=this.timeline,this._repeat){if(x=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(x*100+i,s,a);if(h=mn(f%x),f===l?(p=this._repeat,h=c):(m=mn(f/x),p=~~m,p&&p===m?(h=c,p--):h>c&&(h=c)),g=this._yoyo&&p&1,g&&(h=c-h),m=qo(this._tTime,x),h===o&&!a&&this._initted&&p===m)return this._tTime=f,this;p!==m&&this.vars.repeatRefresh&&!g&&!this._lock&&h!==x&&this._initted&&(this._lock=a=1,this.render(mn(x*p),!0).invalidate()._lock=0)}if(!this._initted){if(S_(this,u?i:h,a,s,f))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&p!==m))return this;if(c!==this._dur)return this.render(i,s,a)}if(this._rEase){var M=h<o;if(M!==this._inv){var T=M?o:c-o;this._inv=M,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=T?(M?-1:1)/T:0,this._invScale=M?-this.ratio:1-this.ratio,this._invEase=M?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((h-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(h/c);if(this._from&&(this.ratio=v=1-v),this._tTime=f,this._time=h,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&f&&!s&&!m&&(or(this,"onStart"),this._tTime!==f))return this;for(d=this._pt;d;)d.r(v,d.d),d=d._next;b&&b.render(i<0?i:b._dur*b._ease(h/this._dur),s,a)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(u&&Up(this,i,s,a),or(this,"onUpdate")),this._repeat&&p!==m&&this.vars.onRepeat&&!s&&this.parent&&or(this,"onRepeat"),(f===this._tDur||!f)&&this._tTime===f&&(u&&!this._onUpdate&&Up(this,i,!0,!0),(i||!c)&&(f===this._tDur&&this._ts>0||!f&&this._ts<0)&&sa(this,1),!s&&!(u&&!o)&&(f||o||g)&&(or(this,f===l?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},e.resetTo=function(i,s,a,o,l){dc||Wi.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||nm(this,c),u=this._ease(c/this._dur),JS(this,i,s,a,o,u,c,l)?this.resetTo(i,s,a,o,1):(cf(this,0),this.parent||v_(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?sc(this):this.scrollTrigger&&this.scrollTrigger.kill(!!ti),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,na&&na.vars.overwrite!==!0)._first||sc(this),this.parent&&a!==this.timeline.totalDuration()&&Yo(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=i?Tr(i):o,c=this._ptLookup,u=this._pt,f,h,d,p,x,m,g;if((!s||s==="all")&&AS(o,l))return s==="all"&&(this._pt=0),sc(this);for(f=this._op=this._op||[],s!=="all"&&(Wn(s)&&(x={},Li(s,function(v){return x[v]=1}),s=x),s=QS(o,s)),g=o.length;g--;)if(~l.indexOf(o[g])){h=c[g],s==="all"?(f[g]=s,p=h,d={}):(d=f[g]=f[g]||{},p=s);for(x in p)m=h&&h[x],m&&((!("kill"in m.d)||m.d.kill(x)===!0)&&of(this,m,"_pt"),delete h[x]),d!=="all"&&(d[x]=1)}return this._initted&&!this._pt&&u&&sc(this),this},t.to=function(i,s){return new t(i,s,arguments[2])},t.from=function(i,s){return lc(1,arguments)},t.delayedCall=function(i,s,a,o){return new t(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},t.fromTo=function(i,s,a){return lc(2,arguments)},t.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new t(i,s)},t.killTweensOf=function(i,s,a){return gn.killTweensOf(i,s,a)},t})(pc);cr(Cn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Li("staggerTo,staggerFrom,staggerFromTo",function(r){Cn[r]=function(){var t=new yi,e=Op.call(arguments,0);return e.splice(r==="staggerFromTo"?5:4,0,0),t[r].apply(t,e)}});var im=function(t,e,n){return t[e]=n},k_=function(t,e,n){return t[e](n)},t5=function(t,e,n,i){return t[e](i.fp,n)},e5=function(t,e,n){return t.setAttribute(e,n)},uf=function(t,e){return Mn(t[e])?k_:sf(t[e])&&t.setAttribute?e5:im},U_=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},n5=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},rm=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},sm=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},i5=function(t,e,n,i){for(var s=this._pt,a;s;)a=s._next,s.p===i&&s.modifier(t,e,n),s=a},r5=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?of(this,e,"_pt"):e.dep||(n=1),e=i;return!n},s5=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},am=function(t){for(var e=t._pt,n,i,s,a;e;){for(n=e._next,i=s;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:a)?e._prev._next=e:s=e,(e._next=i)?i._prev=e:a=e,e=n}t._pt=s},Di=(function(){function r(e,n,i,s,a,o,l,c,u){this.t=n,this.s=s,this.c=a,this.p=i,this.r=o||U_,this.d=l||this,this.set=c||im,this.pr=u||0,this._next=e,e&&(e._prev=this)}var t=r.prototype;return t.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=s5,this.m=n,this.mt=s,this.tween=i},r})();Li(Zp+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return Yp[r]=1});lr.TweenMax=lr.TweenLite=Cn;lr.TimelineLite=lr.TimelineMax=yi;gn=new yi({sortChildren:!1,defaults:uc,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});qi.stringFilter=Qp;var Oa=[],Kh={},a5=[],l_=0,o5=0,Lp=function(t){return(Kh[t]||a5).map(function(e){return e()})},mc=function(){var t=Date.now(),e=[];t-l_>2&&(Lp("matchMediaInit"),Oa.forEach(function(n){var i=n.queries,s=n.conditions,a,o,l,c;for(o in i)a=us.matchMedia(i[o]).matches,a&&(l=1),a!==s[o]&&(s[o]=a,c=1);c&&(n.revert(),l&&e.push(n))}),Lp("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),l_=t,Lp("matchMedia"))},O_=(function(){function r(e,n){this.selector=n&&Bp(n),this.data=[],this._r=[],this.isReverted=!1,this.id=o5++,e&&this.add(e)}var t=r.prototype;return t.add=function(n,i,s){Mn(n)&&(s=i,i=n,n=Mn);var a=this,o=function(){var c=cn,u=a.selector,f;return c&&c!==a&&c.data.push(a),s&&(a.selector=Bp(s)),cn=a,f=i.apply(a,arguments),Mn(f)&&a._r.push(f),cn=c,a.selector=u,a.isReverted=!1,f};return a.last=o,n===Mn?o(a,function(l){return a.add(null,l)}):n?a[n]=o:o},t.ignore=function(n){var i=cn;cn=null,n(this),cn=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof Cn&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var s=this;if(n?(function(){for(var o=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return o.splice(o.indexOf(u),1)}));for(o.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,f){return f.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof yi?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Cn)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),i){for(var a=Oa.length;a--;)Oa[a].id===this.id&&Oa.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(mc):o.removeEventListener("change",mc)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},r})(),l5=(function(){function r(e){this.contexts=[],this.scope=e,cn&&cn.data.push(this)}var t=r.prototype;return t.add=function(n,i,s){fs(n)||(n={matches:n});var a=new O_(0,s||this.scope),o=a.conditions={},l,c,u;cn&&!a.selector&&(a.selector=cn.selector),this.contexts.push(a),i=a.add("onMatch",i),a.queries=n;for(c in n)c==="all"?u=1:(l=us.matchMedia(n[c]),l&&(Oa.indexOf(a)<0&&Oa.push(a),(o[c]=l.matches)&&(u=1),l.addListener?l.addListener(mc):l.addEventListener("change",mc),(a._mqs||(a._mqs=[])).push(l)));return u&&i(a,function(f){return a.add(null,f)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),rf={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return I_(i)})},timeline:function(t){return new yi(t)},getTweensOf:function(t,e){return gn.getTweensOf(t,e)},getProperty:function(t,e,n,i){Wn(t)&&(t=Tr(t)[0]);var s=ra(t||{}).get,a=n?x_:__;return n==="native"&&(n=""),t&&(e?a((Gi[e]&&Gi[e].get||s)(t,e,n,i)):function(o,l,c){return a((Gi[o]&&Gi[o].get||s)(t,o,l,c))})},quickSetter:function(t,e,n){if(t=Tr(t),t.length>1){var i=t.map(function(u){return Si.quickSetter(u,e,n)}),s=i.length;return function(u){for(var f=s;f--;)i[f](u)}}t=t[0]||{};var a=Gi[e],o=ra(t),l=o.harness&&(o.harness.aliases||{})[e]||e,c=a?function(u){var f=new a;Wo._pt=0,f.init(t,n?u+n:u,Wo,0,[t]),f.render(1,f),Wo._pt&&sm(1,Wo)}:o.set(t,l);return a?c:function(u){return c(t,l,n?u+n:u,o,1)}},quickTo:function(t,e,n){var i,s=Si.to(t,cr((i={},i[e]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),a=function(l,c,u){return s.resetTo(e,l,c,u)};return a.tween=s,a},isTweening:function(t){return gn.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=Ua(t.ease,uc.ease)),i_(uc,t||{})},config:function(t){return i_(qi,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,s=t.defaults,a=t.extendTimeline;(i||"").split(",").forEach(function(o){return o&&!Gi[o]&&!lr[o]&&hc(e+" effect requires "+o+" plugin.")}),Rp[e]=function(o,l,c){return n(Tr(o),cr(l||{},s),c)},a&&(yi.prototype[e]=function(o,l,c){return this.add(Rp[e](o,fs(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){Ae[t]=Ua(e)},parseEase:function(t,e){return arguments.length?Ua(t,e):Ae},getById:function(t){return gn.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new yi(t),i,s;for(n.smoothChildTiming=Xi(t.smoothChildTiming),gn.remove(n),n._dp=0,n._time=n._tTime=gn._time,i=gn._first;i;)s=i._next,(e||!(!i._dur&&i instanceof Cn&&i.vars.onComplete===i._targets[0]))&&hs(n,i,i._start-i._delay),i=s;return hs(gn,n,0),n},context:function(t,e){return t?new O_(t,e):cn},matchMedia:function(t){return new l5(t)},matchMediaRefresh:function(){return Oa.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||mc()},addEventListener:function(t,e){var n=Kh[t]||(Kh[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=Kh[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:BS,wrapYoyo:zS,distribute:T_,random:A_,snap:w_,normalize:OS,getUnit:ei,clamp:FS,splitColor:L_,toArray:Tr,selector:Bp,mapRange:C_,pipe:kS,unitize:US,interpolate:VS,shuffle:E_},install:d_,effects:Rp,ticker:Wi,updateRoot:yi.updateRoot,plugins:Gi,globalTimeline:gn,core:{PropTween:Di,globals:p_,Tween:Cn,Timeline:yi,Animation:pc,getCache:ra,_removeLinkedListItem:of,reverting:function(){return ti},context:function(t){return t&&cn&&(cn.data.push(t),t._ctx=cn),cn},suppressOverwrites:function(t){return Hp=t}}};Li("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return rf[r]=Cn[r]});Wi.add(yi.updateRoot);Wo=rf.to({},{duration:0});var c5=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},u5=function(t,e){var n=t._targets,i,s,a;for(i in e)for(s=n.length;s--;)a=t._ptLookup[s][i],a&&(a=a.d)&&(a._pt&&(a=c5(a,i)),a&&a.modifier&&a.modifier(e[i],t,n[s],i))},Dp=function(t,e){return{name:t,headless:1,rawVars:1,init:function(i,s,a){a._onInit=function(o){var l,c;if(Wn(s)&&(l={},Li(s,function(u){return l[u]=1}),s=l),e){l={};for(c in s)l[c]=e(s[c]);s=l}u5(o,s)}}}},Si=rf.registerPlugin({name:"attr",init:function(t,e,n,i,s){var a,o,l;this.tween=n;for(a in e)l=t.getAttribute(a)||"",o=this.add(t,"setAttribute",(l||0)+"",e[a],i,s,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(t,e){for(var n=e._pt;n;)ti?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},Dp("roundProps",zp),Dp("modifiers"),Dp("snap",w_))||rf;Cn.version=yi.version=Si.version="3.15.1";f_=1;Gp()&&Zo();var h5=Ae.Power0,f5=Ae.Power1,d5=Ae.Power2,p5=Ae.Power3,m5=Ae.Power4,g5=Ae.Linear,_5=Ae.Quad,x5=Ae.Cubic,v5=Ae.Quart,y5=Ae.Quint,M5=Ae.Strong,S5=Ae.Elastic,b5=Ae.Back,E5=Ae.SteppedEase,T5=Ae.Bounce,w5=Ae.Sine,A5=Ae.Expo,R5=Ae.Circ;var B_,oa,Jo,fm,Xa,C5,z_,dm,P5=function(){return typeof window<"u"},Is={},Wa=180/Math.PI,Qo=Math.PI/180,Ko=Math.atan2,V_=1e8,pm=/([A-Z])/g,I5=/(left|right|width|margin|padding|x)/i,L5=/[\s,\(]\S/,ds={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},lm=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},D5=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},F5=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},N5=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},k5=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},$_=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},K_=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},U5=function(t,e,n){return t.style[e]=n},O5=function(t,e,n){return t.style.setProperty(e,n)},B5=function(t,e,n){return t._gsap[e]=n},z5=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},V5=function(t,e,n,i,s){var a=t._gsap;a.scaleX=a.scaleY=n,a.renderTransform(s,a)},H5=function(t,e,n,i,s){var a=t._gsap;a[e]=n,a.renderTransform(s,a)},_n="transform",Yi=_n+"Origin",G5=function r(t,e){var n=this,i=this.target,s=i.style,a=i._gsap;if(t in Is&&s){if(this.tfm=this.tfm||{},t!=="transform")t=ds[t]||t,~t.indexOf(",")?t.split(",").forEach(function(o){return n.tfm[o]=Ps(i,o)}):this.tfm[t]=a.x?a[t]:Ps(i,t),t===Yi&&(this.tfm.zOrigin=a.zOrigin);else return ds.transform.split(",").forEach(function(o){return r.call(n,o,e)});if(this.props.indexOf(_n)>=0)return;a.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(Yi,e,"")),t=_n}(s||e)&&this.props.push(t,e,s[t])},J_=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},W5=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,s,a;for(s=0;s<t.length;s+=3)t[s+1]?t[s+1]===2?e[t[s]](t[s+2]):e[t[s]]=t[s+2]:t[s+2]?n[t[s]]=t[s+2]:n.removeProperty(t[s].substr(0,2)==="--"?t[s]:t[s].replace(pm,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)i[a]=this.tfm[a];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),s=dm(),(!s||!s.isStart)&&!n[_n]&&(J_(n),i.zOrigin&&n[Yi]&&(n[Yi]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},Q_=function(t,e){var n={target:t,props:[],revert:W5,save:G5};return t._gsap||Si.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(i){return n.save(i)}),n},j_,cm=function(t,e){var n=oa.createElementNS?oa.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):oa.createElement(t);return n&&n.style?n:oa.createElement(t)},ur=function r(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(pm,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&r(t,jo(e)||e,1)||""},H_="O,Moz,ms,Ms,Webkit".split(","),jo=function(t,e,n){var i=e||Xa,s=i.style,a=5;if(t in s&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);a--&&!(H_[a]+t in s););return a<0?null:(a===3?"ms":a>=0?H_[a]:"")+t},um=function(){P5()&&window.document&&(B_=window,oa=B_.document,Jo=oa.documentElement,Xa=cm("div")||{style:{}},C5=cm("div"),_n=jo(_n),Yi=_n+"Origin",Xa.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",j_=!!jo("perspective"),dm=Si.core.reverting,fm=1)},G_=function(t){var e=t.ownerSVGElement,n=cm("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=t.cloneNode(!0),s;i.style.display="block",n.appendChild(i),Jo.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),Jo.removeChild(n),s},W_=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},t1=function(t){var e,n;try{e=t.getBBox()}catch{e=G_(t),n=1}return e&&(e.width||e.height)||n||(e=G_(t)),e&&!e.width&&!e.x&&!e.y?{x:+W_(t,["x","cx","x1"])||0,y:+W_(t,["y","cy","y1"])||0,width:0,height:0}:e},e1=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&t1(t))},ca=function(t,e){if(e){var n=t.style,i;e in Is&&e!==Yi&&(e=_n),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(pm,"-$1").toLowerCase())):n.removeAttribute(e)}},la=function(t,e,n,i,s,a){var o=new Di(t._pt,e,n,0,1,a?K_:$_);return t._pt=o,o.b=i,o.e=s,t._props.push(n),o},X_={deg:1,rad:1,turn:1},X5={grid:1,flex:1},ua=function r(t,e,n,i){var s=parseFloat(n)||0,a=(n+"").trim().substr((s+"").length)||"px",o=Xa.style,l=I5.test(e),c=t.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),f=100,h=i==="px",d=i==="%",p,x,m,g;if(i===a||!s||X_[i]||X_[a])return s;if(a!=="px"&&!h&&(s=r(t,e,n,"px")),g=t.getCTM&&e1(t),(d||a==="%")&&(Is[e]||~e.indexOf("adius")))return p=g?t.getBBox()[l?"width":"height"]:t[u],Sn(d?s/p*f:s/100*p);if(o[l?"width":"height"]=f+(h?a:i),x=i!=="rem"&&~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,g&&(x=(t.ownerSVGElement||{}).parentNode),(!x||x===oa||!x.appendChild)&&(x=oa.body),m=x._gsap,m&&d&&m.width&&l&&m.time===Wi.time&&!m.uncache)return Sn(s/m.width*f);if(d&&(e==="height"||e==="width")){var v=t.style[e];t.style[e]=f+i,p=t[u],v?t.style[e]=v:ca(t,e)}else(d||a==="%")&&!X5[ur(x,"display")]&&(o.position=ur(t,"position")),x===t&&(o.position="static"),x.appendChild(Xa),p=Xa[u],x.removeChild(Xa),o.position="absolute";return l&&d&&(m=ra(x),m.time=Wi.time,m.width=x[u]),Sn(h?p*s/f:p&&s?f/p*s:0)},Ps=function(t,e,n,i){var s;return fm||um(),e in ds&&e!=="transform"&&(e=ds[e],~e.indexOf(",")&&(e=e.split(",")[0])),Is[e]&&e!=="transform"?(s=vc(t,i),s=e!=="transformOrigin"?s[e]:s.svg?s.origin:ff(ur(t,Yi))+" "+s.zOrigin+"px"):(s=t.style[e],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=hf[e]&&hf[e](t,e,n)||ur(t,e)||Kp(t,e)||(e==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?ua(t,e,s,n)+n:s},q5=function(t,e,n,i){if(!n||n==="none"){var s=jo(e,t,1),a=s&&ur(t,s,1);a&&a!==n?(e=s,n=a):e==="borderColor"&&(n=ur(t,"borderTopColor"))}var o=new Di(this._pt,t.style,e,0,1,rm),l=0,c=0,u,f,h,d,p,x,m,g,v,b,M,T;if(o.b=n,o.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=ur(t,i.substring(4,i.indexOf(")")))),i==="auto"&&(x=t.style[e],t.style[e]=i,i=ur(t,e)||i,x?t.style[e]=x:ca(t,e)),u=[n,i],Qp(u),n=u[0],i=u[1],h=n.match(Ba)||[],T=i.match(Ba)||[],T.length){for(;f=Ba.exec(i);)m=f[0],v=i.substring(l,f.index),p?p=(p+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(p=1),m!==(x=h[c++]||"")&&(d=parseFloat(x)||0,M=x.substr((d+"").length),m.charAt(1)==="="&&(m=za(d,m)+M),g=parseFloat(m),b=m.substr((g+"").length),l=Ba.lastIndex-b.length,b||(b=b||qi.units[e]||M,l===i.length&&(i+=b,o.e+=b)),M!==b&&(d=ua(t,e,x,b)||0),o._pt={_next:o._pt,p:v||c===1?v:",",s:d,c:g-d,m:p&&p<4||e==="zIndex"?Math.round:0});o.c=l<i.length?i.substring(l,i.length):""}else o.r=e==="display"&&i==="none"?K_:$_;return Xp.test(i)&&(o.e=0),this._pt=o,o},q_={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Y5=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=q_[n]||n,e[1]=q_[i]||i,e.join(" ")},Z5=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,s=e.u,a=n._gsap,o,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)o=s[c],Is[o]&&(l=1,o=o==="transformOrigin"?Yi:_n),ca(n,o);l&&(ca(n,_n),a&&(a.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",vc(n,1),a.uncache=1,J_(i)))}},hf={clearProps:function(t,e,n,i,s){if(s.data!=="isFromStart"){var a=t._pt=new Di(t._pt,e,n,0,0,Z5);return a.u=i,a.pr=-10,a.tween=s,t._props.push(n),1}}},xc=[1,0,0,1,0,0],n1={},i1=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},Y_=function(t){var e=ur(t,_n);return i1(e)?xc:e.substr(7).match(Wp).map(Sn)},mm=function(t,e){var n=t._gsap||ra(t),i=t.style,s=Y_(t),a,o,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?xc:s):(s===xc&&!t.offsetParent&&t!==Jo&&!n.svg&&(l=i.display,i.display="block",a=t.parentNode,(!a||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,o=t.nextElementSibling,Jo.appendChild(t)),s=Y_(t),l?i.display=l:ca(t,"display"),c&&(o?a.insertBefore(t,o):a?a.appendChild(t):Jo.removeChild(t))),e&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},hm=function(t,e,n,i,s,a){var o=t._gsap,l=s||mm(t,!0),c=o.xOrigin||0,u=o.yOrigin||0,f=o.xOffset||0,h=o.yOffset||0,d=l[0],p=l[1],x=l[2],m=l[3],g=l[4],v=l[5],b=e.split(" "),M=parseFloat(b[0])||0,T=parseFloat(b[1])||0,E,_,S,A;n?l!==xc&&(_=d*m-p*x)&&(S=M*(m/_)+T*(-x/_)+(x*v-m*g)/_,A=M*(-p/_)+T*(d/_)-(d*v-p*g)/_,M=S,T=A):(E=t1(t),M=E.x+(~b[0].indexOf("%")?M/100*E.width:M),T=E.y+(~(b[1]||b[0]).indexOf("%")?T/100*E.height:T)),i||i!==!1&&o.smooth?(g=M-c,v=T-u,o.xOffset=f+(g*d+v*x)-g,o.yOffset=h+(g*p+v*m)-v):o.xOffset=o.yOffset=0,o.xOrigin=M,o.yOrigin=T,o.smooth=!!i,o.origin=e,o.originIsAbsolute=!!n,t.style[Yi]="0px 0px",a&&(la(a,o,"xOrigin",c,M),la(a,o,"yOrigin",u,T),la(a,o,"xOffset",f,o.xOffset),la(a,o,"yOffset",h,o.yOffset)),t.setAttribute("data-svg-origin",M+" "+T)},vc=function(t,e){var n=t._gsap||new jp(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,s=n.scaleX<0,a="px",o="deg",l=getComputedStyle(t),c=ur(t,Yi)||"0",u,f,h,d,p,x,m,g,v,b,M,T,E,_,S,A,y,D,L,F,U,V,q,N,X,W,I,lt,_t,kt,H,dt;return u=f=h=x=m=g=v=b=M=0,d=p=1,n.svg=!!(t.getCTM&&e1(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[_n]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[_n]!=="none"?l[_n]:"")),i.scale=i.rotate=i.translate="none"),_=mm(t,n.svg),n.svg&&(n.uncache?(X=t.getBBox(),c=n.xOrigin-X.x+"px "+(n.yOrigin-X.y)+"px",N=""):N=!e&&t.getAttribute("data-svg-origin"),hm(t,N||c,!!N||n.originIsAbsolute,n.smooth!==!1,_)),T=n.xOrigin||0,E=n.yOrigin||0,_!==xc&&(D=_[0],L=_[1],F=_[2],U=_[3],u=V=_[4],f=q=_[5],_.length===6?(d=Math.sqrt(D*D+L*L),p=Math.sqrt(U*U+F*F),x=D||L?Ko(L,D)*Wa:0,v=F||U?Ko(F,U)*Wa+x:0,v&&(p*=Math.abs(Math.cos(v*Qo))),n.svg&&(u-=T-(T*D+E*F),f-=E-(T*L+E*U))):(dt=_[6],kt=_[7],I=_[8],lt=_[9],_t=_[10],H=_[11],u=_[12],f=_[13],h=_[14],S=Ko(dt,_t),m=S*Wa,S&&(A=Math.cos(-S),y=Math.sin(-S),N=V*A+I*y,X=q*A+lt*y,W=dt*A+_t*y,I=V*-y+I*A,lt=q*-y+lt*A,_t=dt*-y+_t*A,H=kt*-y+H*A,V=N,q=X,dt=W),S=Ko(-F,_t),g=S*Wa,S&&(A=Math.cos(-S),y=Math.sin(-S),N=D*A-I*y,X=L*A-lt*y,W=F*A-_t*y,H=U*y+H*A,D=N,L=X,F=W),S=Ko(L,D),x=S*Wa,S&&(A=Math.cos(S),y=Math.sin(S),N=D*A+L*y,X=V*A+q*y,L=L*A-D*y,q=q*A-V*y,D=N,V=X),m&&Math.abs(m)+Math.abs(x)>359.9&&(m=x=0,g=180-g),d=Sn(Math.sqrt(D*D+L*L+F*F)),p=Sn(Math.sqrt(q*q+dt*dt)),S=Ko(V,q),v=Math.abs(S)>2e-4?S*Wa:0,M=H?1/(H<0?-H:H):0),n.svg&&(N=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!i1(ur(t,_n)),N&&t.setAttribute("transform",N))),Math.abs(v)>90&&Math.abs(v)<270&&(s?(d*=-1,v+=x<=0?180:-180,x+=x<=0?180:-180):(p*=-1,v+=v<=0?180:-180)),e=e||n.uncache,n.x=u-((n.xPercent=u&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-u)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+a,n.y=f-((n.yPercent=f&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-f)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+a,n.z=h+a,n.scaleX=Sn(d),n.scaleY=Sn(p),n.rotation=Sn(x)+o,n.rotationX=Sn(m)+o,n.rotationY=Sn(g)+o,n.skewX=v+o,n.skewY=b+o,n.transformPerspective=M+a,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[Yi]=ff(c)),n.xOffset=n.yOffset=0,n.force3D=qi.force3D,n.renderTransform=n.svg?K5:j_?r1:$5,n.uncache=0,n},ff=function(t){return(t=t.split(" "))[0]+" "+t[1]},om=function(t,e,n){var i=ei(e);return Sn(parseFloat(e)+parseFloat(ua(t,"x",n+"px",i)))+i},$5=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,r1(t,e)},Ha="0deg",_c="0px",Ga=") ",r1=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.z,c=n.rotation,u=n.rotationY,f=n.rotationX,h=n.skewX,d=n.skewY,p=n.scaleX,x=n.scaleY,m=n.transformPerspective,g=n.force3D,v=n.target,b=n.zOrigin,M="",T=g==="auto"&&t&&t!==1||g===!0;if(b&&(f!==Ha||u!==Ha)){var E=parseFloat(u)*Qo,_=Math.sin(E),S=Math.cos(E),A;E=parseFloat(f)*Qo,A=Math.cos(E),a=om(v,a,_*A*-b),o=om(v,o,-Math.sin(E)*-b),l=om(v,l,S*A*-b+b)}m!==_c&&(M+="perspective("+m+Ga),(i||s)&&(M+="translate("+i+"%, "+s+"%) "),(T||a!==_c||o!==_c||l!==_c)&&(M+=l!==_c||T?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+Ga),c!==Ha&&(M+="rotate("+c+Ga),u!==Ha&&(M+="rotateY("+u+Ga),f!==Ha&&(M+="rotateX("+f+Ga),(h!==Ha||d!==Ha)&&(M+="skew("+h+", "+d+Ga),(p!==1||x!==1)&&(M+="scale("+p+", "+x+Ga),v.style[_n]=M||"translate(0, 0)"},K5=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.rotation,c=n.skewX,u=n.skewY,f=n.scaleX,h=n.scaleY,d=n.target,p=n.xOrigin,x=n.yOrigin,m=n.xOffset,g=n.yOffset,v=n.forceCSS,b=parseFloat(a),M=parseFloat(o),T,E,_,S,A;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=Qo,c*=Qo,T=Math.cos(l)*f,E=Math.sin(l)*f,_=Math.sin(l-c)*-h,S=Math.cos(l-c)*h,c&&(u*=Qo,A=Math.tan(c-u),A=Math.sqrt(1+A*A),_*=A,S*=A,u&&(A=Math.tan(u),A=Math.sqrt(1+A*A),T*=A,E*=A)),T=Sn(T),E=Sn(E),_=Sn(_),S=Sn(S)):(T=f,S=h,E=_=0),(b&&!~(a+"").indexOf("px")||M&&!~(o+"").indexOf("px"))&&(b=ua(d,"x",a,"px"),M=ua(d,"y",o,"px")),(p||x||m||g)&&(b=Sn(b+p-(p*T+x*_)+m),M=Sn(M+x-(p*E+x*S)+g)),(i||s)&&(A=d.getBBox(),b=Sn(b+i/100*A.width),M=Sn(M+s/100*A.height)),A="matrix("+T+","+E+","+_+","+S+","+b+","+M+")",d.setAttribute("transform",A),v&&(d.style[_n]=A)},J5=function(t,e,n,i,s){var a=360,o=Wn(s),l=parseFloat(s)*(o&&~s.indexOf("rad")?Wa:1),c=l-i,u=i+c+"deg",f,h;return o&&(f=s.split("_")[1],f==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-a)),f==="cw"&&c<0?c=(c+a*V_)%a-~~(c/a)*a:f==="ccw"&&c>0&&(c=(c-a*V_)%a-~~(c/a)*a)),t._pt=h=new Di(t._pt,e,n,i,c,D5),h.e=u,h.u="deg",t._props.push(n),h},Z_=function(t,e){for(var n in e)t[n]=e[n];return t},Q5=function(t,e,n){var i=Z_({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",a=n.style,o,l,c,u,f,h,d,p;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),a[_n]=e,o=vc(n,1),ca(n,_n),n.setAttribute("transform",c)):(c=getComputedStyle(n)[_n],a[_n]=e,o=vc(n,1),a[_n]=c);for(l in Is)c=i[l],u=o[l],c!==u&&s.indexOf(l)<0&&(d=ei(c),p=ei(u),f=d!==p?ua(n,l,c,p):parseFloat(c),h=parseFloat(u),t._pt=new Di(t._pt,o,l,f,h-f,lm),t._pt.u=p||0,t._props.push(l));Z_(o,i)};Li("padding,margin,Width,Radius",function(r,t){var e="Top",n="Right",i="Bottom",s="Left",a=(t<3?[e,n,i,s]:[e+s,e+n,i+n,i+s]).map(function(o){return t<2?r+o:"border"+o+r});hf[t>1?"border"+r:r]=function(o,l,c,u,f){var h,d;if(arguments.length<4)return h=a.map(function(p){return Ps(o,p,c)}),d=h.join(" "),d.split(h[0]).length===5?h[0]:d;h=(u+"").split(" "),d={},a.forEach(function(p,x){return d[p]=h[x]=h[x]||h[(x-1)/2|0]}),o.init(l,d,f)}});var gm={name:"css",register:um,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,s){var a=this._props,o=t.style,l=n.vars.startAt,c,u,f,h,d,p,x,m,g,v,b,M,T,E,_,S,A;fm||um(),this.styles=this.styles||Q_(t),S=this.styles.props,this.tween=n;for(x in e)if(x!=="autoRound"&&(u=e[x],!(Gi[x]&&em(x,e,n,i,t,s)))){if(d=typeof u,p=hf[x],d==="function"&&(u=u.call(n,i,t,s),d=typeof u),d==="string"&&~u.indexOf("random(")&&(u=$o(u)),p)p(this,t,x,u,n)&&(_=1);else if(x.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(x)+"").trim(),u+="",Rs.lastIndex=0,Rs.test(c)||(m=ei(c),g=ei(u),g?m!==g&&(c=ua(t,x,c,g)+g):m&&(u+=m)),this.add(o,"setProperty",c,u,i,s,0,0,x),a.push(x),S.push(x,0,o[x]);else if(d!=="undefined"){if(l&&x in l?(c=typeof l[x]=="function"?l[x].call(n,i,t,s):l[x],Wn(c)&&~c.indexOf("random(")&&(c=$o(c)),ei(c+"")||c==="auto"||(c+=qi.units[x]||ei(Ps(t,x))||""),(c+"").charAt(1)==="="&&(c=Ps(t,x))):c=Ps(t,x),h=parseFloat(c),v=d==="string"&&u.charAt(1)==="="&&u.substr(0,2),v&&(u=u.substr(2)),f=parseFloat(u),x in ds&&(x==="autoAlpha"&&(h===1&&Ps(t,"visibility")==="hidden"&&f&&(h=0),S.push("visibility",0,o.visibility),la(this,o,"visibility",h?"inherit":"hidden",f?"inherit":"hidden",!f)),x!=="scale"&&x!=="transform"&&(x=ds[x],~x.indexOf(",")&&(x=x.split(",")[0]))),b=x in Is,b){if(this.styles.save(x),A=u,d==="string"&&u.substring(0,6)==="var(--"){if(u=ur(t,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var y=t.style.perspective;t.style.perspective=u,u=ur(t,"perspective"),y?t.style.perspective=y:ca(t,"perspective")}f=parseFloat(u)}if(M||(T=t._gsap,T.renderTransform&&!e.parseTransform||vc(t,e.parseTransform),E=e.smoothOrigin!==!1&&T.smooth,M=this._pt=new Di(this._pt,o,_n,0,1,T.renderTransform,T,0,-1),M.dep=1),x==="scale")this._pt=new Di(this._pt,T,"scaleY",T.scaleY,(v?za(T.scaleY,v+f):f)-T.scaleY||0,lm),this._pt.u=0,a.push("scaleY",x),x+="X";else if(x==="transformOrigin"){S.push(Yi,0,o[Yi]),u=Y5(u),T.svg?hm(t,u,0,E,0,this):(g=parseFloat(u.split(" ")[2])||0,g!==T.zOrigin&&la(this,T,"zOrigin",T.zOrigin,g),la(this,o,x,ff(c),ff(u)));continue}else if(x==="svgOrigin"){hm(t,u,1,E,0,this);continue}else if(x in n1){J5(this,T,x,h,v?za(h,v+u):u);continue}else if(x==="smoothOrigin"){la(this,T,"smooth",T.smooth,u);continue}else if(x==="force3D"){T[x]=u;continue}else if(x==="transform"){Q5(this,u,t);continue}}else x in o||(x=jo(x)||x);if(b||(f||f===0)&&(h||h===0)&&!L5.test(u)&&x in o)m=(c+"").substr((h+"").length),f||(f=0),g=ei(u)||(x in qi.units?qi.units[x]:m),m!==g&&(h=ua(t,x,c,g)),this._pt=new Di(this._pt,b?T:o,x,h,(v?za(h,v+f):f)-h,!b&&(g==="px"||x==="zIndex")&&e.autoRound!==!1?k5:lm),this._pt.u=g||0,b&&A!==u?(this._pt.b=c,this._pt.e=A,this._pt.r=N5):m!==g&&g!=="%"&&(this._pt.b=c,this._pt.r=F5);else if(x in o)q5.call(this,t,x,c,v?v+u:u);else if(x in t)this.add(t,x,c||t[x],v?v+u:u,i,s);else if(x!=="parseTransform"){af(x,u);continue}b||(x in o?S.push(x,0,o[x]):typeof t[x]=="function"?S.push(x,2,t[x]()):S.push(x,1,c||t[x])),a.push(x)}}_&&am(this)},render:function(t,e){if(e.tween._time||!dm())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:Ps,aliases:ds,getSetter:function(t,e,n){var i=ds[e];return i&&i.indexOf(",")<0&&(e=i),e in Is&&e!==Yi&&(t._gsap.x||Ps(t,"x"))?n&&z_===n?e==="scale"?z5:B5:(z_=n||{})&&(e==="scale"?V5:H5):t.style&&!sf(t.style[e])?U5:~e.indexOf("-")?O5:uf(t,e)},core:{_removeProperty:ca,_getMatrix:mm}};Si.utils.checkPrefix=jo;Si.core.getStyleSaver=Q_;(function(r,t,e,n){var i=Li(r+","+t+","+e,function(s){Is[s]=1});Li(t,function(s){qi.units[s]="deg",n1[s]=1}),ds[i[13]]=r+","+t,Li(n,function(s){var a=s.split(":");ds[a[1]]=i[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Li("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){qi.units[r]="px"});Si.registerPlugin(gm);var bi=Si.registerPlugin(gm)||Si,zA=bi.core.Tween;function s1(r,t){for(var e=0;e<t.length;e++){var n=t[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function j5(r,t,e){return t&&s1(r.prototype,t),e&&s1(r,e),r}var ni,mf,tb,Zi,ha,fa,el,o1,qa,nl,l1,Ls,Xr,c1,u1=function(){return ni||typeof window<"u"&&(ni=window.gsap)&&ni.registerPlugin&&ni},h1=1,tl=[],fe=[],qr=[],Mc=Date.now,_m=function(t,e){return e},eb=function(){var t=nl.core,e=t.bridge||{},n=t._scrollers,i=t._proxies;n.push.apply(n,fe),i.push.apply(i,qr),fe=n,qr=i,_m=function(a,o){return e[a](o)}},Fs=function(t,e){return~qr.indexOf(t)&&qr[qr.indexOf(t)+1][e]},Sc=function(t){return!!~l1.indexOf(t)},Ni=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:i!==!1,capture:!!s})},Fi=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},df="scrollLeft",pf="scrollTop",xm=function(){return Ls&&Ls.isPressed||fe.cache++},gf=function(t,e){var n=function i(s){if(s||s===0){h1&&Zi.history.scrollRestoration!=="manual"&&(Zi.history.scrollRestoration="manual");var a=Ls&&Ls.isPressed;s=i.v=Math.round(s)||(Ls&&Ls.iOS?1:0),t(s),i.cacheID=fe.cache,a&&_m("ss",s)}else(e||fe.cache!==i.cacheID||_m("ref"))&&(i.cacheID=fe.cache,i.v=t());return i.v+i.offset};return n.offset=0,t&&n},Ei={s:df,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:gf(function(r){return arguments.length?Zi.scrollTo(r,Un.sc()):Zi.pageXOffset||ha[df]||fa[df]||el[df]||0})},Un={s:pf,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Ei,sc:gf(function(r){return arguments.length?Zi.scrollTo(Ei.sc(),r):Zi.pageYOffset||ha[pf]||fa[pf]||el[pf]||0})},ki=function(t,e){return(e&&e._ctx&&e._ctx.selector||ni.utils.toArray)(t)[0]||(typeof t=="string"&&ni.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},nb=function(t,e){for(var n=e.length;n--;)if(e[n]===t||e[n].contains(t))return!0;return!1},Ds=function(t,e){var n=e.s,i=e.sc;Sc(t)&&(t=ha.scrollingElement||fa);var s=fe.indexOf(t),a=i===Un.sc?1:2;!~s&&(s=fe.push(t)-1),fe[s+a]||Ni(t,"scroll",xm);var o=fe[s+a],l=o||(fe[s+a]=gf(Fs(t,n),!0)||(Sc(t)?i:gf(function(c){return arguments.length?t[n]=c:t[n]})));return l.target=t,o||(l.smooth=ni.getProperty(t,"scrollBehavior")==="smooth"),l},_f=function(t,e,n){var i=t,s=t,a=Mc(),o=a,l=e||50,c=Math.max(500,l*3),u=function(p,x){var m=Mc();x||m-a>l?(s=i,i=p,o=a,a=m):n?i+=p:i=s+(p-s)/(m-o)*(a-o)},f=function(){s=i=n?0:i,o=a=0},h=function(p){var x=o,m=s,g=Mc();return(p||p===0)&&p!==i&&u(p),a===o||g-o>c?0:(i+(n?m:-m))/((n?g:a)-x)*1e3};return{update:u,reset:f,getVelocity:h}},yc=function(t,e){return e&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},a1=function(t){var e=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(n)?e:n},f1=function(){nl=ni.core.globals().ScrollTrigger,nl&&nl.core&&eb()},d1=function(t){return ni=t||u1(),!mf&&ni&&typeof document<"u"&&document.body&&(Zi=window,ha=document,fa=ha.documentElement,el=ha.body,l1=[Zi,ha,fa,el],tb=ni.utils.clamp,c1=ni.core.context||function(){},qa="onpointerenter"in el?"pointer":"mouse",o1=bn.isTouch=Zi.matchMedia&&Zi.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Zi||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Xr=bn.eventTypes=("ontouchstart"in fa?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in fa?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return h1=0},500),mf=1),nl||f1(),mf};Ei.op=Un;fe.cache=0;var bn=(function(){function r(e){this.init(e)}var t=r.prototype;return t.init=function(n){mf||d1(ni)||console.warn("Please gsap.registerPlugin(Observer)"),nl||f1();var i=n.tolerance,s=n.dragMinimum,a=n.type,o=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,f=n.onStop,h=n.onStopDelay,d=n.ignore,p=n.wheelSpeed,x=n.event,m=n.onDragStart,g=n.onDragEnd,v=n.onDrag,b=n.onPress,M=n.onRelease,T=n.onRight,E=n.onLeft,_=n.onUp,S=n.onDown,A=n.onChangeX,y=n.onChangeY,D=n.onChange,L=n.onToggleX,F=n.onToggleY,U=n.onHover,V=n.onHoverEnd,q=n.onMove,N=n.ignoreCheck,X=n.isNormalizer,W=n.onGestureStart,I=n.onGestureEnd,lt=n.onWheel,_t=n.onEnable,kt=n.onDisable,H=n.onClick,dt=n.scrollSpeed,it=n.capture,Ct=n.allowClicks,yt=n.lockAxis,pt=n.onLockAxis;this.target=o=ki(o)||fa,this.vars=n,d&&(d=ni.utils.toArray(d)),i=i||1e-9,s=s||0,p=p||1,dt=dt||1,a=a||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(Zi.getComputedStyle(el).lineHeight)||22);var Gt,Dt,qt,Bt,Wt,ae,pe,nt=this,oe=0,xe=0,Le=n.passive||!u&&n.passive!==!1,le=Ds(o,Ei),Ve=Ds(o,Un),en=le(),G=Ve(),Ce=~a.indexOf("touch")&&!~a.indexOf("pointer")&&Xr[0]==="pointerdown",Yt=Sc(o),Qt=o.ownerDocument||ha,Mt=[0,0,0],ve=[0,0,0],zt=0,Ht=function(){return zt=Mc()},P=function(gt,Q){return(nt.event=gt)&&d&&nb(gt.target,d)||Q&&Ce&&gt.pointerType!=="touch"||N&&N(gt,Q)},w=function(){nt._vx.reset(),nt._vy.reset(),Dt.pause(),f&&f(nt)},Z=function(){var gt=nt.deltaX=a1(Mt),Q=nt.deltaY=a1(ve),ht=Math.abs(gt)>=i,mt=Math.abs(Q)>=i;D&&(ht||mt)&&D(nt,gt,Q,Mt,ve),ht&&(T&&nt.deltaX>0&&T(nt),E&&nt.deltaX<0&&E(nt),A&&A(nt),L&&nt.deltaX<0!=oe<0&&L(nt),oe=nt.deltaX,Mt[0]=Mt[1]=Mt[2]=0),mt&&(S&&nt.deltaY>0&&S(nt),_&&nt.deltaY<0&&_(nt),y&&y(nt),F&&nt.deltaY<0!=xe<0&&F(nt),xe=nt.deltaY,ve[0]=ve[1]=ve[2]=0),(Bt||qt)&&(q&&q(nt),qt&&(m&&qt===1&&m(nt),v&&v(nt),qt=0),Bt=!1),ae&&!(ae=!1)&&pt&&pt(nt),Wt&&(lt(nt),Wt=!1),Gt=0},ft=function(gt,Q,ht){Mt[ht]+=gt,ve[ht]+=Q,nt._vx.update(gt),nt._vy.update(Q),c?Gt||(Gt=requestAnimationFrame(Z)):Z()},rt=function(gt,Q){yt&&!pe&&(nt.axis=pe=Math.abs(gt)>Math.abs(Q)?"x":"y",ae=!0),pe!=="y"&&(Mt[2]+=gt,nt._vx.update(gt,!0)),pe!=="x"&&(ve[2]+=Q,nt._vy.update(Q,!0)),c?Gt||(Gt=requestAnimationFrame(Z)):Z()},St=function(gt){if(!P(gt,1)){gt=yc(gt,u);var Q=gt.clientX,ht=gt.clientY,mt=Q-nt.x,ot=ht-nt.y,wt=nt.isDragging;nt.x=Q,nt.y=ht,(wt||(mt||ot)&&(Math.abs(nt.startX-Q)>=s||Math.abs(nt.startY-ht)>=s))&&(qt||(qt=wt?2:1),wt||(nt.isDragging=!0),rt(mt,ot))}},Tt=nt.onPress=function(ct){P(ct,1)||ct&&ct.button||(nt.axis=pe=null,Dt.pause(),nt.isPressed=!0,ct=yc(ct),oe=xe=0,nt.startX=nt.x=ct.clientX,nt.startY=nt.y=ct.clientY,nt._vx.reset(),nt._vy.reset(),Ni(X?o:Qt,Xr[1],St,Le,!0),nt.deltaX=nt.deltaY=0,b&&b(nt))},J=nt.onRelease=function(ct){if(!P(ct,1)){Fi(X?o:Qt,Xr[1],St,!0);var gt=!isNaN(nt.y-nt.startY),Q=nt.isDragging,ht=Q&&(Math.abs(nt.x-nt.startX)>3||Math.abs(nt.y-nt.startY)>3),mt=yc(ct);!ht&&gt&&(nt._vx.reset(),nt._vy.reset(),u&&Ct&&ni.delayedCall(.08,function(){if(Mc()-zt>300&&!ct.defaultPrevented){if(ct.target.click)ct.target.click();else if(Qt.createEvent){var ot=Qt.createEvent("MouseEvents");ot.initMouseEvent("click",!0,!0,Zi,1,mt.screenX,mt.screenY,mt.clientX,mt.clientY,!1,!1,!1,!1,0,null),ct.target.dispatchEvent(ot)}}})),nt.isDragging=nt.isGesturing=nt.isPressed=!1,f&&Q&&!X&&Dt.restart(!0),qt&&Z(),g&&Q&&g(nt),M&&M(nt,ht)}},at=function(gt){return gt.touches&&gt.touches.length>1&&(nt.isGesturing=!0)&&W(gt,nt.isDragging)},vt=function(){return(nt.isGesturing=!1)||I(nt)},Lt=function(gt){if(!P(gt)){var Q=le(),ht=Ve();ft((Q-en)*dt,(ht-G)*dt,1),en=Q,G=ht,f&&Dt.restart(!0)}},k=function(gt){if(!P(gt)){gt=yc(gt,u),lt&&(Wt=!0);var Q=(gt.deltaMode===1?l:gt.deltaMode===2?Zi.innerHeight:1)*p;ft(gt.deltaX*Q,gt.deltaY*Q,0),f&&!X&&Dt.restart(!0)}},st=function(gt){if(!P(gt)){var Q=gt.clientX,ht=gt.clientY,mt=Q-nt.x,ot=ht-nt.y;nt.x=Q,nt.y=ht,Bt=!0,f&&Dt.restart(!0),(mt||ot)&&rt(mt,ot)}},tt=function(gt){nt.event=gt,U(nt)},xt=function(gt){nt.event=gt,V(nt)},At=function(gt){return P(gt)||yc(gt,u)&&H(nt)};Dt=nt._dc=ni.delayedCall(h||.25,w).pause(),nt.deltaX=nt.deltaY=0,nt._vx=_f(0,50,!0),nt._vy=_f(0,50,!0),nt.scrollX=le,nt.scrollY=Ve,nt.isDragging=nt.isGesturing=nt.isPressed=!1,c1(this),nt.enable=function(ct){return nt.isEnabled||(Ni(Yt?Qt:o,"scroll",xm),a.indexOf("scroll")>=0&&Ni(Yt?Qt:o,"scroll",Lt,Le,it),a.indexOf("wheel")>=0&&Ni(o,"wheel",k,Le,it),(a.indexOf("touch")>=0&&o1||a.indexOf("pointer")>=0)&&(Ni(o,Xr[0],Tt,Le,it),Ni(Qt,Xr[2],J),Ni(Qt,Xr[3],J),Ct&&Ni(o,"click",Ht,!0,!0),H&&Ni(o,"click",At),W&&Ni(Qt,"gesturestart",at),I&&Ni(Qt,"gestureend",vt),U&&Ni(o,qa+"enter",tt),V&&Ni(o,qa+"leave",xt),q&&Ni(o,qa+"move",st)),nt.isEnabled=!0,nt.isDragging=nt.isGesturing=nt.isPressed=Bt=qt=!1,nt._vx.reset(),nt._vy.reset(),en=le(),G=Ve(),ct&&ct.type&&Tt(ct),_t&&_t(nt)),nt},nt.disable=function(){nt.isEnabled&&(tl.filter(function(ct){return ct!==nt&&Sc(ct.target)}).length||Fi(Yt?Qt:o,"scroll",xm),nt.isPressed&&(nt._vx.reset(),nt._vy.reset(),Fi(X?o:Qt,Xr[1],St,!0)),Fi(Yt?Qt:o,"scroll",Lt,it),Fi(o,"wheel",k,it),Fi(o,Xr[0],Tt,it),Fi(Qt,Xr[2],J),Fi(Qt,Xr[3],J),Fi(o,"click",Ht,!0),Fi(o,"click",At),Fi(Qt,"gesturestart",at),Fi(Qt,"gestureend",vt),Fi(o,qa+"enter",tt),Fi(o,qa+"leave",xt),Fi(o,qa+"move",st),nt.isEnabled=nt.isPressed=nt.isDragging=!1,kt&&kt(nt))},nt.kill=nt.revert=function(){nt.disable();var ct=tl.indexOf(nt);ct>=0&&tl.splice(ct,1),Ls===nt&&(Ls=0)},tl.push(nt),X&&Sc(o)&&(Ls=nt),nt.enable(x)},j5(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();bn.version="3.15.1";bn.create=function(r){return new bn(r)};bn.register=d1;bn.getAll=function(){return tl.slice()};bn.getById=function(r){return tl.filter(function(t){return t.vars.id===r})[0]};u1()&&ni.registerPlugin(bn);var Ot,al,ge,ze,dr,Ne,Lm,Df,Nc,Cc,Ec,xf,Ti,kf,Tm,Oi,p1,m1,ol,I1,vm,L1,Ui,wm,D1,F1,da,Am,Dm,ll,Fm,pa,Rm,ym,vf=1,wi=Date.now,Mm=wi(),Rr=0,Tc=0,g1=function(t,e,n){var i=fr(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+e+"Clamp"]=i,i?t.substr(6,t.length-7):t},_1=function(t,e){return e&&(!fr(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},ib=function r(){return Tc&&requestAnimationFrame(r)},x1=function(){return kf=1},v1=function(){return kf=0},ps=function(t){return t},wc=function(t){return Math.round(t*1e5)/1e5||0},N1=function(){return typeof window<"u"},k1=function(){return Ot||N1()&&(Ot=window.gsap)&&Ot.registerPlugin&&Ot},Qa=function(t){return!!~Lm.indexOf(t)},U1=function(t){return(t==="Height"?Fm:ge["inner"+t])||dr["client"+t]||Ne["client"+t]},O1=function(t){return Fs(t,"getBoundingClientRect")||(Qa(t)?function(){return Lf.width=ge.innerWidth,Lf.height=Fm,Lf}:function(){return Ns(t)})},rb=function(t,e,n){var i=n.d,s=n.d2,a=n.a;return(a=Fs(t,"getBoundingClientRect"))?function(){return a()[i]}:function(){return(e?U1(s):t["client"+s])||0}},sb=function(t,e){return!e||~qr.indexOf(t)?O1(t):function(){return Lf}},ms=function(t,e){var n=e.s,i=e.d2,s=e.d,a=e.a;return Math.max(0,(n="scroll"+i)&&(a=Fs(t,n))?a()-O1(t)()[s]:Qa(t)?(dr[n]||Ne[n])-U1(i):t[n]-t["offset"+i])},yf=function(t,e){for(var n=0;n<ol.length;n+=3)(!e||~e.indexOf(ol[n+1]))&&t(ol[n],ol[n+1],ol[n+2])},fr=function(t){return typeof t=="string"},Ai=function(t){return typeof t=="function"},Ac=function(t){return typeof t=="number"},Ya=function(t){return typeof t=="object"},bc=function(t,e,n){return t&&t.progress(e?0:1)&&n&&t.pause()},il=function(t,e,n){if(t.enabled){var i=t._ctx?t._ctx.add(function(){return e(t,n)}):e(t,n);i&&i.totalTime&&(t.callbackAnimation=i)}},rl=Math.abs,B1="left",z1="top",Nm="right",km="bottom",$a="width",Ka="height",Pc="Right",Ic="Left",Lc="Top",Dc="Bottom",On="padding",wr="margin",ul="Width",Um="Height",Xn="px",Ar=function(t){return ge.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},ab=function(t){var e=Ar(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},y1=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},Ns=function(t,e){var n=e&&Ar(t)[Tm]!=="matrix(1, 0, 0, 1, 0, 0)"&&Ot.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},Ff=function(t,e){var n=e.d2;return t["offset"+n]||t["client"+n]||0},V1=function(t){var e=[],n=t.labels,i=t.duration(),s;for(s in n)e.push(n[s]/i);return e},ob=function(t){return function(e){return Ot.utils.snap(V1(t),e)}},Om=function(t){var e=Ot.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(i,s){return i-s});return n?function(i,s,a){a===void 0&&(a=.001);var o;if(!s)return e(i);if(s>0){for(i-=a,o=0;o<n.length;o++)if(n[o]>=i)return n[o];return n[o-1]}else for(o=n.length,i+=a;o--;)if(n[o]<=i)return n[o];return n[0]}:function(i,s,a){a===void 0&&(a=.001);var o=e(i);return!s||Math.abs(o-i)<a||o-i<0==s<0?o:e(s<0?i-t:i+t)}},lb=function(t){return function(e,n){return Om(V1(t))(e,n.direction)}},Mf=function(t,e,n,i){return n.split(",").forEach(function(s){return t(e,s,i)})},$n=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:!i,capture:!!s})},Zn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},Sf=function(t,e,n){n=n&&n.wheelHandler,n&&(t(e,"wheel",n),t(e,"touchmove",n))},M1={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},bf={toggleActions:"play",anticipatePin:0},Nf={top:0,left:0,center:.5,bottom:1,right:1},Rf=function(t,e){if(fr(t)){var n=t.indexOf("="),i=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(i*=e/100),t=t.substr(0,n-1)),t=i+(t in Nf?Nf[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},Ef=function(t,e,n,i,s,a,o,l){var c=s.startColor,u=s.endColor,f=s.fontSize,h=s.indent,d=s.fontWeight,p=ze.createElement("div"),x=Qa(n)||Fs(n,"pinType")==="fixed",m=t.indexOf("scroller")!==-1,g=x?Ne:n.tagName==="IFRAME"?n.contentDocument.body:n,v=t.indexOf("start")!==-1,b=v?c:u,M="border-color:"+b+";font-size:"+f+";color:"+b+";font-weight:"+d+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return M+="position:"+((m||l)&&x?"fixed;":"absolute;"),(m||l||!x)&&(M+=(i===Un?Nm:km)+":"+(a+parseFloat(h))+"px;"),o&&(M+="box-sizing:border-box;text-align:left;width:"+o.offsetWidth+"px;"),p._isStart=v,p.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),p.style.cssText=M,p.innerText=e||e===0?t+"-"+e:t,g.children[0]?g.insertBefore(p,g.children[0]):g.appendChild(p),p._offset=p["offset"+i.op.d2],Cf(p,0,i,v),p},Cf=function(t,e,n,i){var s={display:"block"},a=n[i?"os2":"p2"],o=n[i?"p2":"os2"];t._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+a+ul]=1,s["border"+o+ul]=0,s[n.p]=e+"px",Ot.set(t,s)},me=[],Cm={},kc,S1=function(){return wi()-Rr>34&&(kc||(kc=requestAnimationFrame(ks)))},sl=function(){(!Ui||!Ui.isPressed||Ui.startX>Ne.clientWidth)&&(fe.cache++,Ui?kc||(kc=requestAnimationFrame(ks)):ks(),Rr||to("scrollStart"),Rr=wi())},Sm=function(){F1=ge.innerWidth,D1=ge.innerHeight},Rc=function(t){fe.cache++,(t===!0||!Ti&&!L1&&!ze.fullscreenElement&&!ze.webkitFullscreenElement&&(!wm||F1!==ge.innerWidth||Math.abs(ge.innerHeight-D1)>ge.innerHeight*.25))&&Df.restart(!0)},ja={},cb=[],H1=function r(){return Zn(de,"scrollEnd",r)||Za(!0)},to=function(t){return ja[t]&&ja[t].map(function(e){return e()})||cb},hr=[],G1=function(t){for(var e=0;e<hr.length;e+=5)(!t||hr[e+4]&&hr[e+4].query===t)&&(hr[e].style.cssText=hr[e+1],hr[e].getBBox&&hr[e].setAttribute("transform",hr[e+2]||""),hr[e+3].uncache=1)},W1=function(){fe.cache++,fe.forEach(function(t){return Ai(t)&&(t.rec=t())})},Bm=function(t,e){var n;for(Oi=0;Oi<me.length;Oi++)n=me[Oi],n&&(!e||n._ctx===e)&&(t?n.kill(1):n.revert(!0,!0));pa=!0,e&&G1(e),e||to("revert")},X1=function(t,e){fe.cache++,(e||!Bi)&&fe.forEach(function(n){return Ai(n)&&n.cacheID++&&(n.rec=0)}),fr(t)&&(Dm=t,ge.history.scrollRestoration!==t&&(ge.history.scrollRestoration=t))},Bi,Ja=0,b1,ub=function(){if(b1!==Ja){var t=b1=Ja;requestAnimationFrame(function(){return t===Ja&&Za(!0)})}},q1=function(){Ne.appendChild(ll),Fm=!Ui&&ll.offsetHeight||ge.innerHeight,Ne.removeChild(ll)},E1=function(t){return Nc(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},Za=function(t,e){if(dr=ze.documentElement,Ne=ze.body,Lm=[ge,ze,dr,Ne],Rr&&!t&&!pa){$n(de,"scrollEnd",H1);return}q1(),Bi=de.isRefreshing=!0,pa||W1();var n=to("refreshInit");I1&&de.sort(),e||Bm(),fe.forEach(function(i){Ai(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),me.slice(0).forEach(function(i){return i.refresh()}),pa=!1,me.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",a=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-a),i.refresh()}}),Rm=1,E1(!0),me.forEach(function(i){var s=ms(i.scroller,i._dir),a=i.vars.end==="max"||i._endClamp&&i.end>s,o=i._startClamp&&i.start>=s;(a||o)&&i.setPositions(o?s-1:i.start,a?Math.max(o?s:i.start+1,s):i.end,!0)}),E1(!1),Rm=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),fe.forEach(function(i){Ai(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),X1(Dm,1),Df.pause(),Ja++,Bi=2,ks(2),me.forEach(function(i){return Ai(i.vars.onRefresh)&&i.vars.onRefresh(i)}),Bi=de.isRefreshing=!1,to("refresh")},Pm=0,Pf=1,Fc,ks=function(t){if(t===2||!Bi&&!pa){de.isUpdating=!0,Fc&&Fc.update(0);var e=me.length,n=wi(),i=n-Mm>=50,s=e&&me[0].scroll();if(Pf=Pm>s?-1:1,Bi||(Pm=s),i&&(Rr&&!kf&&n-Rr>200&&(Rr=0,to("scrollEnd")),Ec=Mm,Mm=n),Pf<0){for(Oi=e;Oi-- >0;)me[Oi]&&me[Oi].update(0,i);Pf=1}else for(Oi=0;Oi<e;Oi++)me[Oi]&&me[Oi].update(0,i);de.isUpdating=!1}kc=0},Im=[B1,z1,km,Nm,wr+Dc,wr+Pc,wr+Lc,wr+Ic,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],If=Im.concat([$a,Ka,"boxSizing","max"+ul,"max"+Um,"position",wr,On,On+Lc,On+Pc,On+Dc,On+Ic]),hb=function(t,e,n){cl(n);var i=t._gsap;if(i.spacerIsNative)cl(i.spacerState);else if(t._gsap.swappedIn){var s=e.parentNode;s&&(s.insertBefore(t,e),s.removeChild(e))}t._gsap.swappedIn=!1},bm=function(t,e,n,i){if(!t._gsap.swappedIn){for(var s=Im.length,a=e.style,o=t.style,l;s--;)l=Im[s],a[l]=n[l];a.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(a.display="inline-block"),o[km]=o[Nm]="auto",a.flexBasis=n.flexBasis||"auto",a.overflow="visible",a.boxSizing="border-box",a[$a]=Ff(t,Ei)+Xn,a[Ka]=Ff(t,Un)+Xn,a[On]=o[wr]=o[z1]=o[B1]="0",cl(i),o[$a]=o["max"+ul]=n[$a],o[Ka]=o["max"+Um]=n[Ka],o[On]=n[On],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},fb=/([A-Z])/g,cl=function(t){if(t){var e=t.t.style,n=t.length,i=0,s,a;for((t.t._gsap||Ot.core.getCache(t.t)).uncache=1;i<n;i+=2)a=t[i+1],s=t[i],a?e[s]=a:e[s]&&e.removeProperty(s.replace(fb,"-$1").toLowerCase())}},Tf=function(t){for(var e=If.length,n=t.style,i=[],s=0;s<e;s++)i.push(If[s],n[If[s]]);return i.t=t,i},db=function(t,e,n){for(var i=[],s=t.length,a=n?8:0,o;a<s;a+=2)o=t[a],i.push(o,o in e?e[o]:t[a+1]);return i.t=t.t,i},Lf={left:0,top:0},T1=function(t,e,n,i,s,a,o,l,c,u,f,h,d,p){Ai(t)&&(t=t(l)),fr(t)&&t.substr(0,3)==="max"&&(t=h+(t.charAt(4)==="="?Rf("0"+t.substr(3),n):0));var x=d?d.time():0,m,g,v;if(d&&d.seek(0),isNaN(t)||(t=+t),Ac(t))d&&(t=Ot.utils.mapRange(d.scrollTrigger.start,d.scrollTrigger.end,0,h,t)),o&&Cf(o,n,i,!0);else{Ai(e)&&(e=e(l));var b=(t||"0").split(" "),M,T,E,_;v=ki(e,l)||Ne,M=Ns(v)||{},(!M||!M.left&&!M.top)&&Ar(v).display==="none"&&(_=v.style.display,v.style.display="block",M=Ns(v),_?v.style.display=_:v.style.removeProperty("display")),T=Rf(b[0],M[i.d]),E=Rf(b[1]||"0",n),t=M[i.p]-c[i.p]-u+T+s-E,o&&Cf(o,E,i,n-E<20||o._isStart&&E>20),n-=n-E}if(p&&(l[p]=t||-.001,t<0&&(t=0)),a){var S=t+n,A=a._isStart;m="scroll"+i.d2,Cf(a,S,i,A&&S>20||!A&&(f?Math.max(Ne[m],dr[m]):a.parentNode[m])<=S+1),f&&(c=Ns(o),f&&(a.style[i.op.p]=c[i.op.p]-i.op.m-a._offset+Xn))}return d&&v&&(m=Ns(v),d.seek(h),g=Ns(v),d._caScrollDist=m[i.p]-g[i.p],t=t/d._caScrollDist*h),d&&d.seek(x),d?t:Math.round(t)},pb=/(webkit|moz|length|cssText|inset)/i,w1=function(t,e,n,i){if(t.parentNode!==e){var s=t.style,a,o;if(e===Ne){t._stOrig=s.cssText,o=Ar(t);for(a in o)!+a&&!pb.test(a)&&o[a]&&typeof s[a]=="string"&&a!=="0"&&(s[a]=o[a]);s.top=n,s.left=i}else s.cssText=t._stOrig;Ot.core.getCache(t).uncache=1,e.appendChild(t)}},Y1=function(t,e,n){var i=e,s=i;return function(a){var o=Math.round(t());return o!==i&&o!==s&&Math.abs(o-i)>3&&Math.abs(o-s)>3&&(a=o,n&&n()),s=i,i=Math.round(a),i}},wf=function(t,e,n){var i={};i[e.p]="+="+n,Ot.set(t,i)},A1=function(t,e){var n=Ds(t,e),i="_scroll"+e.p2,s=function a(o,l,c,u,f){var h=a.tween,d=l.onComplete,p={};c=c||n();var x=Y1(n,c,function(){h.kill(),a.tween=0});return f=u&&f||0,u=u||o-c,h&&h.kill(),l[i]=o,l.inherit=!1,l.modifiers=p,p[i]=function(){return x(c+u*h.ratio+f*h.ratio*h.ratio)},l.onUpdate=function(){fe.cache++,a.tween&&ks()},l.onComplete=function(){a.tween=0,d&&d.call(h)},h=a.tween=Ot.to(t,l),h};return t[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},$n(t,"wheel",n.wheelHandler),de.isTouch&&$n(t,"touchmove",n.wheelHandler),s},de=(function(){function r(e,n){al||r.register(Ot)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Am(this),this.init(e,n)}var t=r.prototype;return t.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Tc){this.update=this.refresh=this.kill=ps;return}n=y1(fr(n)||Ac(n)||n.nodeType?{trigger:n}:n,bf);var s=n,a=s.onUpdate,o=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,f=s.scrub,h=s.trigger,d=s.pin,p=s.pinSpacing,x=s.invalidateOnRefresh,m=s.anticipatePin,g=s.onScrubComplete,v=s.onSnapComplete,b=s.once,M=s.snap,T=s.pinReparent,E=s.pinSpacer,_=s.containerAnimation,S=s.fastScrollEnd,A=s.preventOverlaps,y=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Ei:Un,D=!f&&f!==0,L=ki(n.scroller||ge),F=Ot.core.getCache(L),U=Qa(L),V=("pinType"in n?n.pinType:Fs(L,"pinType")||U&&"fixed")==="fixed",q=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],N=D&&n.toggleActions.split(" "),X="markers"in n?n.markers:bf.markers,W=U?0:parseFloat(Ar(L)["border"+y.p2+ul])||0,I=this,lt=n.onRefreshInit&&function(){return n.onRefreshInit(I)},_t=rb(L,U,y),kt=sb(L,U),H=0,dt=0,it=0,Ct=Ds(L,y),yt,pt,Gt,Dt,qt,Bt,Wt,ae,pe,nt,oe,xe,Le,le,Ve,en,G,Ce,Yt,Qt,Mt,ve,zt,Ht,P,w,Z,ft,rt,St,Tt,J,at,vt,Lt,k,st,tt,xt;if(I._startClamp=I._endClamp=!1,I._dir=y,m*=45,I.scroller=L,I.scroll=_?_.time.bind(_):Ct,Dt=Ct(),pa&&Ct.rec==null&&(Ct.rec=Dt),I.vars=n,i=i||n.animation,"refreshPriority"in n&&(I1=1,n.refreshPriority===-9999&&(Fc=I)),F.tweenScroll=F.tweenScroll||{top:A1(L,Un),left:A1(L,Ei)},I.tweenTo=yt=F.tweenScroll[y.p],I.scrubDuration=function(ht){at=Ac(ht)&&ht,at?J?J.duration(ht):J=Ot.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:at,paused:!0,onComplete:function(){return g&&g(I)}}):(J&&J.progress(1).kill(),J=0)},i&&(i.vars.lazy=!1,i._initted&&!I.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),I.animation=i.pause(),i.scrollTrigger=I,I.scrubDuration(f),St=0,l||(l=i.vars.id)),M&&((!Ya(M)||M.push)&&(M={snapTo:M}),"scrollBehavior"in Ne.style&&Ot.set(U?[Ne,dr]:L,{scrollBehavior:"auto"}),fe.forEach(function(ht){return Ai(ht)&&ht.target===(U?ze.scrollingElement||dr:L)&&(ht.smooth=!1)}),Gt=Ai(M.snapTo)?M.snapTo:M.snapTo==="labels"?ob(i):M.snapTo==="labelsDirectional"?lb(i):M.directional!==!1?function(ht,mt){return Om(M.snapTo)(ht,wi()-dt<500?0:mt.direction)}:Ot.utils.snap(M.snapTo),vt=M.duration||{min:.1,max:2},vt=Ya(vt)?Cc(vt.min,vt.max):Cc(vt,vt),Lt=Ot.delayedCall(M.delay||at/2||.1,function(){var ht=Ct(),mt=wi()-dt<500,ot=yt.tween;if((mt||Math.abs(I.getVelocity())<10)&&!ot&&!kf&&H!==ht){var wt=(ht-Bt)/le,se=i&&!D?i.totalProgress():wt,jt=mt?0:(se-Tt)/(wi()-Ec)*1e3||0,Xe=Ot.utils.clamp(-wt,1-wt,rl(jt/2)*jt/.185),un=wt+(M.inertia===!1?0:Xe),ye,ie,be=M,xn=be.onStart,Ue=be.onInterrupt,In=be.onComplete;if(ye=Gt(un,I),Ac(ye)||(ye=un),ie=Math.max(0,Math.round(Bt+ye*le)),ht<=Wt&&ht>=Bt&&ie!==ht){if(ot&&!ot._initted&&ot.data<=rl(ie-ht))return;M.inertia===!1&&(Xe=ye-wt),yt(ie,{duration:vt(rl(Math.max(rl(un-se),rl(ye-se))*.185/jt/.05||0)),ease:M.ease||"power3",data:rl(ie-ht),onInterrupt:function(){return Lt.restart(!0)&&Ue&&il(I,Ue)},onComplete:function(){I.update(),H=Ct(),i&&!D&&(J?J.resetTo("totalProgress",ye,i._tTime/i._tDur):i.progress(ye)),St=Tt=i&&!D?i.totalProgress():I.progress,v&&v(I),In&&il(I,In)}},ht,Xe*le,ie-ht-Xe*le),xn&&il(I,xn,yt.tween)}}else I.isActive&&H!==ht&&Lt.restart(!0)}).pause()),l&&(Cm[l]=I),h=I.trigger=ki(h||d!==!0&&d),xt=h&&h._gsap&&h._gsap.stRevert,xt&&(xt=xt(I)),d=d===!0?h:ki(d),fr(o)&&(o={targets:h,className:o}),d&&(p===!1||p===wr||(p=!p&&d.parentNode&&d.parentNode.style&&Ar(d.parentNode).display==="flex"?!1:On),I.pin=d,pt=Ot.core.getCache(d),pt.spacer?Ve=pt.pinState:(E&&(E=ki(E),E&&!E.nodeType&&(E=E.current||E.nativeElement),pt.spacerIsNative=!!E,E&&(pt.spacerState=Tf(E))),pt.spacer=Ce=E||ze.createElement("div"),Ce.classList.add("pin-spacer"),l&&Ce.classList.add("pin-spacer-"+l),pt.pinState=Ve=Tf(d)),n.force3D!==!1&&Ot.set(d,{force3D:!0}),I.spacer=Ce=pt.spacer,rt=Ar(d),Ht=rt[p+y.os2],Qt=Ot.getProperty(d),Mt=Ot.quickSetter(d,y.a,Xn),bm(d,Ce,rt),G=Tf(d)),X){xe=Ya(X)?y1(X,M1):M1,nt=Ef("scroller-start",l,L,y,xe,0),oe=Ef("scroller-end",l,L,y,xe,0,nt),Yt=nt["offset"+y.op.d2];var At=ki(Fs(L,"content")||L);ae=this.markerStart=Ef("start",l,At,y,xe,Yt,0,_),pe=this.markerEnd=Ef("end",l,At,y,xe,Yt,0,_),_&&(tt=Ot.quickSetter([ae,pe],y.a,Xn)),!V&&!(qr.length&&Fs(L,"fixedMarkers")===!0)&&(ab(U?Ne:L),Ot.set([nt,oe],{force3D:!0}),w=Ot.quickSetter(nt,y.a,Xn),ft=Ot.quickSetter(oe,y.a,Xn))}if(_){var ct=_.vars.onUpdate,gt=_.vars.onUpdateParams;_.eventCallback("onUpdate",function(){I.update(0,0,1),ct&&ct.apply(_,gt||[])})}if(I.previous=function(){return me[me.indexOf(I)-1]},I.next=function(){return me[me.indexOf(I)+1]},I.revert=function(ht,mt){if(!mt)return I.kill(!0);var ot=ht!==!1||!I.enabled,wt=Ti;ot!==I.isReverted&&(ot&&(k=Math.max(Ct(),I.scroll.rec||0),it=I.progress,st=i&&i.progress()),ae&&[ae,pe,nt,oe].forEach(function(se){return se.style.display=ot?"none":"block"}),ot&&(Ti=I,I.update(ot)),d&&(!T||!I.isActive)&&(ot?hb(d,Ce,Ve):bm(d,Ce,Ar(d),P)),ot||I.update(ot),Ti=wt,I.isReverted=ot)},I.refresh=function(ht,mt,ot,wt){if(!((Ti||!I.enabled)&&!mt)){if(d&&ht&&Rr){$n(r,"scrollEnd",H1);return}!Bi&&lt&&lt(I),Ti=I,yt.tween&&!ot&&(yt.tween.kill(),yt.tween=0),J&&J.pause(),x&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(Y){return Y.vars.immediateRender&&Y.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),I.isReverted||I.revert(!0,!0),I._subPinOffset=!1;var se=_t(),jt=kt(),Xe=_?_.duration():ms(L,y),un=le<=.01||!le,ye=0,ie=wt||0,be=Ya(ot)?ot.end:n.end,xn=n.endTrigger||h,Ue=Ya(ot)?ot.start:n.start||(n.start===0||!h?0:d?"0 0":"0 100%"),In=I.pinnedContainer=n.pinnedContainer&&ki(n.pinnedContainer,I),Kn=h&&Math.max(0,me.indexOf(I))||0,sn=Kn,an,hn,Ri,Bs,En,ee,qn,$r,_s,zi,R,z,et;for(X&&Ya(ot)&&(z=Ot.getProperty(nt,y.p),et=Ot.getProperty(oe,y.p));sn-- >0;)ee=me[sn],ee.end||ee.refresh(0,1)||(Ti=I),qn=ee.pin,qn&&(qn===h||qn===d||qn===In)&&!ee.isReverted&&(zi||(zi=[]),zi.unshift(ee),ee.revert(!0,!0)),ee!==me[sn]&&(Kn--,sn--);for(Ai(Ue)&&(Ue=Ue(I)),Ue=g1(Ue,"start",I),Bt=T1(Ue,h,se,y,Ct(),ae,nt,I,jt,W,V,Xe,_,I._startClamp&&"_startClamp")||(d?-.001:0),Ai(be)&&(be=be(I)),fr(be)&&!be.indexOf("+=")&&(~be.indexOf(" ")?be=(fr(Ue)?Ue.split(" ")[0]:"")+be:(ye=Rf(be.substr(2),se),be=fr(Ue)?Ue:(_?Ot.utils.mapRange(0,_.duration(),_.scrollTrigger.start,_.scrollTrigger.end,Bt):Bt)+ye,xn=h)),be=g1(be,"end",I),Wt=Math.max(Bt,T1(be||(xn?"100% 0":Xe),xn,se,y,Ct()+ye,pe,oe,I,jt,W,V,Xe,_,I._endClamp&&"_endClamp"))||-.001,ye=0,sn=Kn;sn--;)ee=me[sn]||{},qn=ee.pin,qn&&ee.start-ee._pinPush<=Bt&&!_&&ee.end>0&&(an=ee.end-(I._startClamp?Math.max(0,ee.start):ee.start),(qn===h&&ee.start-ee._pinPush<Bt||qn===In)&&isNaN(Ue)&&(ye+=an*(1-ee.progress)),qn===d&&(ie+=an));if(Bt+=ye,Wt+=ye,I._startClamp&&(I._startClamp+=ye),I._endClamp&&!Bi&&(I._endClamp=Wt||-.001,Wt=Math.min(Wt,ms(L,y))),le=Wt-Bt||(Bt-=.01)&&.001,un&&(it=Ot.utils.clamp(0,1,Ot.utils.normalize(Bt,Wt,k))),I._pinPush=ie,ae&&ye&&(an={},an[y.a]="+="+ye,In&&(an[y.p]="-="+Ct()),Ot.set([ae,pe],an)),d&&!(Rm&&I.end>=ms(L,y)))an=Ar(d),Bs=y===Un,Ri=Ct(),ve=parseFloat(Qt(y.a))+ie,!Xe&&Wt>1&&(R=(U?ze.scrollingElement||dr:L).style,R={style:R,value:R["overflow"+y.a.toUpperCase()]},U&&Ar(Ne)["overflow"+y.a.toUpperCase()]!=="scroll"&&(R.style["overflow"+y.a.toUpperCase()]="scroll")),bm(d,Ce,an),G=Tf(d),hn=Ns(d,!0),$r=V&&Ds(L,Bs?Ei:Un)(),p?(P=[p+y.os2,le+ie+Xn],P.t=Ce,sn=p===On?Ff(d,y)+le+ie:0,sn&&(P.push(y.d,sn+Xn),Ce.style.flexBasis!=="auto"&&(Ce.style.flexBasis=sn+Xn)),cl(P),In&&me.forEach(function(Y){Y.pin===In&&Y.vars.pinSpacing!==!1&&(Y._subPinOffset=!0)}),V&&Ct(k)):(sn=Ff(d,y),sn&&Ce.style.flexBasis!=="auto"&&(Ce.style.flexBasis=sn+Xn)),V&&(En={top:hn.top+(Bs?Ri-Bt:$r)+Xn,left:hn.left+(Bs?$r:Ri-Bt)+Xn,boxSizing:"border-box",position:"fixed"},En[$a]=En["max"+ul]=Math.ceil(hn.width)+Xn,En[Ka]=En["max"+Um]=Math.ceil(hn.height)+Xn,En[wr]=En[wr+Lc]=En[wr+Pc]=En[wr+Dc]=En[wr+Ic]="0",En[On]=an[On],En[On+Lc]=an[On+Lc],En[On+Pc]=an[On+Pc],En[On+Dc]=an[On+Dc],En[On+Ic]=an[On+Ic],en=db(Ve,En,T),Bi&&Ct(0)),i?(_s=i._initted,vm(1),i.render(i.duration(),!0,!0),zt=Qt(y.a)-ve+le+ie,Z=Math.abs(le-zt)>1,V&&Z&&en.splice(en.length-2,2),i.render(0,!0,!0),_s||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),vm(0)):zt=le,R&&(R.value?R.style["overflow"+y.a.toUpperCase()]=R.value:R.style.removeProperty("overflow-"+y.a));else if(h&&Ct()&&!_)for(hn=h.parentNode;hn&&hn!==Ne;)hn._pinOffset&&(Bt-=hn._pinOffset,Wt-=hn._pinOffset),hn=hn.parentNode;zi&&zi.forEach(function(Y){return Y.revert(!1,!0)}),I.start=Bt,I.end=Wt,Dt=qt=Bi?k:Ct(),!_&&!Bi&&!pa&&(Dt<k&&Ct(k),I.scroll.rec=0),I.revert(!1,!0),dt=wi(),Lt&&(H=-1,Lt.restart(!0)),Ti=0,i&&D&&(i._initted||st)&&i.progress()!==st&&i.progress(st||0,!0).render(i.time(),!0,!0),(un||it!==I.progress||_||x||i&&!i._initted)&&(i&&!D&&(i._initted||it||i.vars.immediateRender!==!1)&&i.totalProgress(_&&Bt<-.001&&!it?Ot.utils.normalize(Bt,Wt,0):it,!0),I.progress=un||(Dt-Bt)/le===it?0:it),d&&p&&(Ce._pinOffset=Math.round(I.progress*zt)),J&&J.invalidate(),isNaN(z)||(z-=Ot.getProperty(nt,y.p),et-=Ot.getProperty(oe,y.p),wf(nt,y,z),wf(ae,y,z-(wt||0)),wf(oe,y,et),wf(pe,y,et-(wt||0))),un&&!Bi&&I.update(),u&&!Bi&&!Le&&(Le=!0,u(I),Le=!1)}},I.getVelocity=function(){return(Ct()-qt)/(wi()-Ec)*1e3||0},I.endAnimation=function(){bc(I.callbackAnimation),i&&(J?J.progress(1):i.paused()?D||bc(i,I.direction<0,1):bc(i,i.reversed()))},I.labelToScroll=function(ht){return i&&i.labels&&(Bt||I.refresh()||Bt)+i.labels[ht]/i.duration()*le||0},I.getTrailing=function(ht){var mt=me.indexOf(I),ot=I.direction>0?me.slice(0,mt).reverse():me.slice(mt+1);return(fr(ht)?ot.filter(function(wt){return wt.vars.preventOverlaps===ht}):ot).filter(function(wt){return I.direction>0?wt.end<=Bt:wt.start>=Wt})},I.update=function(ht,mt,ot){if(!(_&&!ot&&!ht)){var wt=Bi===!0?k:I.scroll(),se=ht?0:(wt-Bt)/le,jt=se<0?0:se>1?1:se||0,Xe=I.progress,un,ye,ie,be,xn,Ue,In,Kn;if(mt&&(qt=Dt,Dt=_?Ct():wt,M&&(Tt=St,St=i&&!D?i.totalProgress():jt)),m&&d&&!Ti&&!vf&&Rr&&(!jt&&Bt<wt+(wt-qt)/(wi()-Ec)*m?jt=1e-4:jt===1&&Wt>wt+(wt-qt)/(wi()-Ec)*m&&(jt=.9999)),jt!==Xe&&I.enabled){if(un=I.isActive=!!jt&&jt<1,ye=!!Xe&&Xe<1,Ue=un!==ye,xn=Ue||!!jt!=!!Xe,I.direction=jt>Xe?1:-1,I.progress=jt,xn&&!Ti&&(ie=jt&&!Xe?0:jt===1?1:Xe===1?2:3,D&&(be=!Ue&&N[ie+1]!=="none"&&N[ie+1]||N[ie],Kn=i&&(be==="complete"||be==="reset"||be in i))),A&&(Ue||Kn)&&(Kn||f||!i)&&(Ai(A)?A(I):I.getTrailing(A).forEach(function(Ri){return Ri.endAnimation()})),D||(J&&!Ti&&!vf?(J._dp._time-J._start!==J._time&&J.render(J._dp._time-J._start),J.resetTo?J.resetTo("totalProgress",jt,i._tTime/i._tDur):(J.vars.totalProgress=jt,J.invalidate().restart())):i&&i.totalProgress(jt,!!(Ti&&(dt||ht)))),d){if(ht&&p&&(Ce.style[p+y.os2]=Ht),!V)Mt(wc(ve+zt*jt));else if(xn){if(In=!ht&&jt>Xe&&Wt+1>wt&&wt+1>=ms(L,y),T)if(!ht&&(un||In)){var sn=Ns(d,!0),an=wt-Bt;w1(d,Ne,sn.top+(y===Un?an:0)+Xn,sn.left+(y===Un?0:an)+Xn)}else w1(d,Ce);cl(un||In?en:G),Z&&jt<1&&un||Mt(ve+(jt===1&&!In?zt:0))}}M&&!yt.tween&&!Ti&&!vf&&Lt.restart(!0),o&&(Ue||b&&jt&&(jt<1||!ym))&&Nc(o.targets).forEach(function(Ri){return Ri.classList[un||b?"add":"remove"](o.className)}),a&&!D&&!ht&&a(I),xn&&!Ti?(D&&(Kn&&(be==="complete"?i.pause().totalProgress(1):be==="reset"?i.restart(!0).pause():be==="restart"?i.restart(!0):i[be]()),a&&a(I)),(Ue||!ym)&&(c&&Ue&&il(I,c),q[ie]&&il(I,q[ie]),b&&(jt===1?I.kill(!1,1):q[ie]=0),Ue||(ie=jt===1?1:3,q[ie]&&il(I,q[ie]))),S&&!un&&Math.abs(I.getVelocity())>(Ac(S)?S:2500)&&(bc(I.callbackAnimation),J?J.progress(1):bc(i,be==="reverse"?1:!jt,1))):D&&a&&!Ti&&a(I)}if(ft){var hn=_?wt/_.duration()*(_._caScrollDist||0):wt;w(hn+(nt._isFlipped?1:0)),ft(hn)}tt&&tt(-wt/_.duration()*(_._caScrollDist||0))}},I.enable=function(ht,mt){I.enabled||(I.enabled=!0,$n(L,"resize",Rc),U||$n(L,"scroll",sl),lt&&$n(r,"refreshInit",lt),ht!==!1&&(I.progress=it=0,Dt=qt=H=Ct()),mt!==!1&&I.refresh())},I.getTween=function(ht){return ht&&yt?yt.tween:J},I.setPositions=function(ht,mt,ot,wt){if(_){var se=_.scrollTrigger,jt=_.duration(),Xe=se.end-se.start;ht=se.start+Xe*ht/jt,mt=se.start+Xe*mt/jt}I.refresh(!1,!1,{start:_1(ht,ot&&!!I._startClamp),end:_1(mt,ot&&!!I._endClamp)},wt),I.update()},I.adjustPinSpacing=function(ht){if(P&&ht){var mt=P.indexOf(y.d)+1;P[mt]=parseFloat(P[mt])+ht+Xn,P[1]=parseFloat(P[1])+ht+Xn,cl(P)}},I.disable=function(ht,mt){if(ht!==!1&&I.revert(!0,!0),I.enabled&&(I.enabled=I.isActive=!1,mt||J&&J.pause(),k=0,pt&&(pt.uncache=1),lt&&Zn(r,"refreshInit",lt),Lt&&(Lt.pause(),yt.tween&&yt.tween.kill()&&(yt.tween=0)),!U)){for(var ot=me.length;ot--;)if(me[ot].scroller===L&&me[ot]!==I)return;Zn(L,"resize",Rc),U||Zn(L,"scroll",sl)}},I.kill=function(ht,mt){I.disable(ht,mt),J&&!mt&&J.kill(),l&&delete Cm[l];var ot=me.indexOf(I);ot>=0&&me.splice(ot,1),ot===Oi&&Pf>0&&Oi--,ot=0,me.forEach(function(wt){return wt.scroller===I.scroller&&(ot=1)}),ot||Bi||pa||(I.scroll.rec=0),i&&(i.scrollTrigger=null,ht&&i.revert({kill:!1}),mt||i.kill()),ae&&[ae,pe,nt,oe].forEach(function(wt){return wt.parentNode&&wt.parentNode.removeChild(wt)}),Fc===I&&(Fc=0),d&&(pt&&(pt.uncache=1),ot=0,me.forEach(function(wt){return wt.pin===d&&ot++}),ot||(pt.spacer=0)),n.onKill&&n.onKill(I)},me.push(I),I.enable(!1,!1),xt&&xt(I),i&&i.add&&!le){var Q=I.update;I.update=function(){I.update=Q,fe.cache++,Bt||Wt||I.refresh()},Ot.delayedCall(.01,I.update),le=.01,Bt=Wt=0}else I.refresh();d&&ub()},r.register=function(n){return al||(Ot=n||k1(),N1()&&window.document&&r.enable(),al=Tc),al},r.defaults=function(n){if(n)for(var i in n)bf[i]=n[i];return bf},r.disable=function(n,i){Tc=0,me.forEach(function(a){return a[i?"kill":"disable"](n)}),Zn(ge,"wheel",sl),Zn(ze,"scroll",sl),clearInterval(xf),Zn(ze,"touchcancel",ps),Zn(Ne,"touchstart",ps),Mf(Zn,ze,"pointerdown,touchstart,mousedown",x1),Mf(Zn,ze,"pointerup,touchend,mouseup",v1),Df.kill(),yf(Zn);for(var s=0;s<fe.length;s+=3)Sf(Zn,fe[s],fe[s+1]),Sf(Zn,fe[s],fe[s+2])},r.enable=function(){if(ge=window,ze=document,dr=ze.documentElement,Ne=ze.body,Ot){if(Nc=Ot.utils.toArray,Cc=Ot.utils.clamp,Am=Ot.core.context||ps,vm=Ot.core.suppressOverwrites||ps,Dm=ge.history.scrollRestoration||"auto",Pm=ge.pageYOffset||0,Ot.core.globals("ScrollTrigger",r),Ne){Tc=1,ll=document.createElement("div"),ll.style.height="100vh",ll.style.position="absolute",q1(),ib(),bn.register(Ot),r.isTouch=bn.isTouch,da=bn.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),wm=bn.isTouch===1,$n(ge,"wheel",sl),Lm=[ge,ze,dr,Ne],Ot.matchMedia?(r.matchMedia=function(u){var f=Ot.matchMedia(),h;for(h in u)f.add(h,u[h]);return f},Ot.addEventListener("matchMediaInit",function(){W1(),Bm()}),Ot.addEventListener("matchMediaRevert",function(){return G1()}),Ot.addEventListener("matchMedia",function(){Za(0,1),to("matchMedia")}),Ot.matchMedia().add("(orientation: portrait)",function(){return Sm(),Sm})):console.warn("Requires GSAP 3.11.0 or later"),Sm(),$n(ze,"scroll",sl);var n=Ne.hasAttribute("style"),i=Ne.style,s=i.borderTopStyle,a=Ot.core.Animation.prototype,o,l;for(a.revert||Object.defineProperty(a,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",o=Ns(Ne),Un.m=Math.round(o.top+Un.sc())||0,Ei.m=Math.round(o.left+Ei.sc())||0,s?i.borderTopStyle=s:i.removeProperty("border-top-style"),n||(Ne.setAttribute("style",""),Ne.removeAttribute("style")),xf=setInterval(S1,250),Ot.delayedCall(.5,function(){return vf=0}),$n(ze,"touchcancel",ps),$n(Ne,"touchstart",ps),Mf($n,ze,"pointerdown,touchstart,mousedown",x1),Mf($n,ze,"pointerup,touchend,mouseup",v1),Tm=Ot.utils.checkPrefix("transform"),If.push(Tm),al=wi(),Df=Ot.delayedCall(.2,Za).pause(),ol=[ze,"visibilitychange",function(){var u=ge.innerWidth,f=ge.innerHeight;ze.hidden?(p1=u,m1=f):(p1!==u||m1!==f)&&Rc()},ze,"DOMContentLoaded",Za,ge,"load",Za,ge,"resize",Rc],yf($n),me.forEach(function(u){return u.enable(0,1)}),l=0;l<fe.length;l+=3)Sf(Zn,fe[l],fe[l+1]),Sf(Zn,fe[l],fe[l+2])}else if(ze){var c=function u(){r.enable(),ze.removeEventListener("DOMContentLoaded",u)};ze.addEventListener("DOMContentLoaded",c)}}},r.config=function(n){"limitCallbacks"in n&&(ym=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(xf)||(xf=i)&&setInterval(S1,i),"ignoreMobileResize"in n&&(wm=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(yf(Zn)||yf($n,n.autoRefreshEvents||"none"),L1=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=ki(n),a=fe.indexOf(s),o=Qa(s);~a&&fe.splice(a,o?6:2),i&&(o?qr.unshift(ge,i,Ne,i,dr,i):qr.unshift(s,i))},r.clearMatchMedia=function(n){me.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var a=(fr(n)?ki(n):n).getBoundingClientRect(),o=a[s?$a:Ka]*i||0;return s?a.right-o>0&&a.left+o<ge.innerWidth:a.bottom-o>0&&a.top+o<ge.innerHeight},r.positionInViewport=function(n,i,s){fr(n)&&(n=ki(n));var a=n.getBoundingClientRect(),o=a[s?$a:Ka],l=i==null?o/2:i in Nf?Nf[i]*o:~i.indexOf("%")?parseFloat(i)*o/100:parseFloat(i)||0;return s?(a.left+l)/ge.innerWidth:(a.top+l)/ge.innerHeight},r.killAll=function(n){if(me.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=ja.killAll||[];ja={},i.forEach(function(s){return s()})}},r})();de.version="3.15.1";de.saveStyles=function(r){return r?Nc(r).forEach(function(t){if(t&&t.style){var e=hr.indexOf(t);e>=0&&hr.splice(e,5),hr.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),Ot.core.getCache(t),Am())}}):hr};de.revert=function(r,t){return Bm(!r,t)};de.create=function(r,t){return new de(r,t)};de.refresh=function(r){return r?Rc(!0):(al||de.register())&&Za(!0)};de.update=function(r){return++fe.cache&&ks(r===!0?2:0)};de.clearScrollMemory=X1;de.maxScroll=function(r,t){return ms(r,t?Ei:Un)};de.getScrollFunc=function(r,t){return Ds(ki(r),t?Ei:Un)};de.getById=function(r){return Cm[r]};de.getAll=function(){return me.filter(function(r){return r.vars.id!=="ScrollSmoother"})};de.isScrolling=function(){return!!Rr};de.snapDirectional=Om;de.addEventListener=function(r,t){var e=ja[r]||(ja[r]=[]);~e.indexOf(t)||e.push(t)};de.removeEventListener=function(r,t){var e=ja[r],n=e&&e.indexOf(t);n>=0&&e.splice(n,1)};de.batch=function(r,t){var e=[],n={},i=t.interval||.016,s=t.batchMax||1e9,a=function(c,u){var f=[],h=[],d=Ot.delayedCall(i,function(){u(f,h),f=[],h=[]}).pause();return function(p){f.length||d.restart(!0),f.push(p.trigger),h.push(p),s<=f.length&&d.progress(1)}},o;for(o in t)n[o]=o.substr(0,2)==="on"&&Ai(t[o])&&o!=="onRefreshInit"?a(o,t[o]):t[o];return Ai(s)&&(s=s(),$n(de,"refresh",function(){return s=t.batchMax()})),Nc(r).forEach(function(l){var c={};for(o in n)c[o]=n[o];c.trigger=l,e.push(de.create(c))}),e};var R1=function(t,e,n,i){return e>i?t(i):e<0&&t(0),n>i?(i-e)/(n-e):n<0?e/(e-n):1},Em=function r(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(bn.isTouch?" pinch-zoom":""):"none",t===dr&&r(Ne,e)},Af={auto:1,scroll:1},mb=function(t){var e=t.event,n=t.target,i=t.axis,s=(e.changedTouches?e.changedTouches[0]:e).target,a=s._gsap||Ot.core.getCache(s),o=wi(),l;if(!a._isScrollT||o-a._isScrollT>2e3){for(;s&&s!==Ne&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(Af[(l=Ar(s)).overflowY]||Af[l.overflowX]));)s=s.parentNode;a._isScroll=s&&s!==n&&!Qa(s)&&(Af[(l=Ar(s)).overflowY]||Af[l.overflowX]),a._isScrollT=o}(a._isScroll||i==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},Z1=function(t,e,n,i){return bn.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:i=i&&mb,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&$n(ze,bn.eventTypes[0],P1,!1,!0)},onDisable:function(){return Zn(ze,bn.eventTypes[0],P1,!0)}})},gb=/(input|label|select|textarea)/i,C1,P1=function(t){var e=gb.test(t.target.tagName);(e||C1)&&(t._gsapAllow=!0,C1=e)},_b=function(t){Ya(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,n=e.normalizeScrollX,i=e.momentum,s=e.allowNestedScroll,a=e.onRelease,o,l,c=ki(t.target)||dr,u=Ot.core.globals().ScrollSmoother,f=u&&u.get(),h=da&&(t.content&&ki(t.content)||f&&t.content!==!1&&!f.smooth()&&f.content()),d=Ds(c,Un),p=Ds(c,Ei),x=1,m=(bn.isTouch&&ge.visualViewport?ge.visualViewport.scale*ge.visualViewport.width:ge.outerWidth)/ge.innerWidth,g=0,v=Ai(i)?function(){return i(o)}:function(){return i||2.8},b,M,T=Z1(c,t.type,!0,s),E=function(){return M=!1},_=ps,S=ps,A=function(){l=ms(c,Un),S=Cc(da?1:0,l),n&&(_=Cc(0,ms(c,Ei))),b=Ja},y=function(){h._gsap.y=wc(parseFloat(h._gsap.y)+d.offset)+"px",h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(h._gsap.y)+", 0, 1)",d.offset=d.cacheID=0},D=function(){if(M){requestAnimationFrame(E);var X=wc(o.deltaY/2),W=S(d.v-X);if(h&&W!==d.v+d.offset){d.offset=W-d.v;var I=wc((parseFloat(h&&h._gsap.y)||0)-d.offset);h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+I+", 0, 1)",h._gsap.y=I+"px",d.cacheID=fe.cache,ks()}return!0}d.offset&&y(),M=!0},L,F,U,V,q=function(){A(),L.isActive()&&L.vars.scrollY>l&&(d()>l?L.progress(1)&&d(l):L.resetTo("scrollY",l))};return h&&Ot.set(h,{y:"+=0"}),t.ignoreCheck=function(N){return da&&N.type==="touchmove"&&D(N)||x>1.05&&N.type!=="touchstart"||o.isGesturing||N.touches&&N.touches.length>1},t.onPress=function(){M=!1;var N=x;x=wc((ge.visualViewport&&ge.visualViewport.scale||1)/m),L.pause(),N!==x&&Em(c,x>1.01?!0:n?!1:"x"),F=p(),U=d(),A(),b=Ja},t.onRelease=t.onGestureStart=function(N,X){if(d.offset&&y(),!X)V.restart(!0);else{fe.cache++;var W=v(),I,lt;n&&(I=p(),lt=I+W*.05*-N.velocityX/.227,W*=R1(p,I,lt,ms(c,Ei)),L.vars.scrollX=_(lt)),I=d(),lt=I+W*.05*-N.velocityY/.227,W*=R1(d,I,lt,ms(c,Un)),L.vars.scrollY=S(lt),L.invalidate().duration(W).play(.01),(da&&L.vars.scrollY>=l||I>=l-1)&&Ot.to({},{onUpdate:q,duration:W})}a&&a(N)},t.onWheel=function(){L._ts&&L.pause(),wi()-g>1e3&&(b=0,g=wi())},t.onChange=function(N,X,W,I,lt){if(Ja!==b&&A(),X&&n&&p(_(I[2]===X?F+(N.startX-N.x):p()+X-I[1])),W){d.offset&&y();var _t=lt[2]===W,kt=_t?U+N.startY-N.y:d()+W-lt[1],H=S(kt);_t&&kt!==H&&(U+=H-kt),d(H)}(W||X)&&ks()},t.onEnable=function(){Em(c,n?!1:"x"),de.addEventListener("refresh",q),$n(ge,"resize",q),d.smooth&&(d.target.style.scrollBehavior="auto",d.smooth=p.smooth=!1),T.enable()},t.onDisable=function(){Em(c,!0),Zn(ge,"resize",q),de.removeEventListener("refresh",q),T.kill()},t.lockAxis=t.lockAxis!==!1,o=new bn(t),o.iOS=da,da&&!d()&&d(1),da&&Ot.ticker.add(ps),V=o._dc,L=Ot.to(o,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:Y1(d,d(),function(){return L.pause()})},onUpdate:ks,onComplete:V.vars.onComplete}),o};de.sort=function(r){if(Ai(r))return me.sort(r);var t=ge.pageYOffset||0;return de.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+ge.innerHeight}),me.sort(r||function(e,n){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};de.observe=function(r){return new bn(r)};de.normalizeScroll=function(r){if(typeof r>"u")return Ui;if(r===!0&&Ui)return Ui.enable();if(r===!1){Ui&&Ui.kill(),Ui=r;return}var t=r instanceof bn?r:_b(r);return Ui&&Ui.target===t.target&&Ui.kill(),Qa(t.target)&&(Ui=t),t};de.core={_getVelocityProp:_f,_inputObserver:Z1,_scrollers:fe,_proxies:qr,bridge:{ss:function(){Rr||to("scrollStart"),Rr=wi()},ref:function(){return Ti}}};k1()&&Ot.registerPlugin(de);var xb=/[achlmqstvz]|(-?\d*\.?\d*(?:e[\-+]?\d+)?)[0-9]/ig;var vb=/[\+\-]?\d*\.?\d+e[\+\-]?\d+/ig;var yb=Math.PI/180,XA=180/Math.PI,Uf=Math.sin,Of=Math.cos,Oc=Math.abs,Uc=Math.sqrt;var Mb=function(t){return typeof t=="number"};var $1=1e5;var ma=function(t){return Math.round(t*$1)/$1||0};var K1=function(t){return t.closed=Math.abs(t[0]-t[t.length-2])<.001&&Math.abs(t[1]-t[t.length-1])<.001};function J1(r,t,e,n,i,s,a){for(var o=r.length,l,c,u,f,h;--o>-1;)for(l=r[o],c=l.length,u=0;u<c;u+=2)f=l[u],h=l[u+1],l[u]=f*t+h*n+s,l[u+1]=f*e+h*i+a;return r._dirty=1,r}function Sb(r,t,e,n,i,s,a,o,l){if(!(r===o&&t===l)){e=Oc(e),n=Oc(n);var c=i%360*yb,u=Of(c),f=Uf(c),h=Math.PI,d=h*2,p=(r-o)/2,x=(t-l)/2,m=u*p+f*x,g=-f*p+u*x,v=m*m,b=g*g,M=v/(e*e)+b/(n*n);M>1&&(e=Uc(M)*e,n=Uc(M)*n);var T=e*e,E=n*n,_=(T*E-T*b-E*v)/(T*b+E*v);_<0&&(_=0);var S=(s===a?-1:1)*Uc(_),A=S*(e*g/n),y=S*-(n*m/e),D=(r+o)/2,L=(t+l)/2,F=D+(u*A-f*y),U=L+(f*A+u*y),V=(m-A)/e,q=(g-y)/n,N=(-m-A)/e,X=(-g-y)/n,W=V*V+q*q,I=(q<0?-1:1)*Math.acos(V/Uc(W)),lt=(V*X-q*N<0?-1:1)*Math.acos((V*N+q*X)/Uc(W*(N*N+X*X)));isNaN(lt)&&(lt=h),!a&&lt>0?lt-=d:a&&lt<0&&(lt+=d),I%=d,lt%=d;var _t=Math.ceil(Oc(lt)/(d/4)),kt=[],H=lt/_t,dt=4/3*Uf(H/2)/(1+Of(H/2)),it=u*e,Ct=f*e,yt=f*-n,pt=u*n,Gt;for(Gt=0;Gt<_t;Gt++)i=I+Gt*H,m=Of(i),g=Uf(i),V=Of(i+=H),q=Uf(i),kt.push(m-dt*g,g+dt*m,V+dt*q,q-dt*V,V,q);for(Gt=0;Gt<kt.length;Gt+=2)m=kt[Gt],g=kt[Gt+1],kt[Gt]=m*it+g*yt+F,kt[Gt+1]=m*Ct+g*pt+U;return kt[Gt-2]=o,kt[Gt-1]=l,kt}}function Q1(r){var t=(r+"").replace(vb,function(A){var y=+A;return y<1e-4&&y>-1e-4?0:y}).match(xb)||[],e=[],n=0,i=0,s=2/3,a=t.length,o=0,l="ERROR: malformed path: "+r,c,u,f,h,d,p,x,m,g,v,b,M,T,E,_,S=function(y,D,L,F){v=(L-y)/3,b=(F-D)/3,x.push(y+v,D+b,L-v,F-b,L,F)};if(!r||!isNaN(t[0])||isNaN(t[1]))return console.log(l),e;for(c=0;c<a;c++)if(T=d,isNaN(t[c])?(d=t[c].toUpperCase(),p=d!==t[c]):c--,f=+t[c+1],h=+t[c+2],p&&(f+=n,h+=i),c||(m=f,g=h),d==="M")x&&(x.length<8?e.length-=1:o+=x.length,K1(x)),n=m=f,i=g=h,x=[f,h],e.push(x),c+=2,d="L";else if(d==="C")x||(x=[0,0]),p||(n=i=0),x.push(f,h,n+t[c+3]*1,i+t[c+4]*1,n+=t[c+5]*1,i+=t[c+6]*1),c+=6;else if(d==="S")v=n,b=i,(T==="C"||T==="S")&&(v+=n-x[x.length-4],b+=i-x[x.length-3]),p||(n=i=0),x.push(v,b,f,h,n+=t[c+3]*1,i+=t[c+4]*1),c+=4;else if(d==="Q")v=n+(f-n)*s,b=i+(h-i)*s,p||(n=i=0),n+=t[c+3]*1,i+=t[c+4]*1,x.push(v,b,n+(f-n)*s,i+(h-i)*s,n,i),c+=4;else if(d==="T")v=n-x[x.length-4],b=i-x[x.length-3],x.push(n+v,i+b,f+(n+v*1.5-f)*s,h+(i+b*1.5-h)*s,n=f,i=h),c+=2;else if(d==="H")S(n,i,n=f,i),c+=1;else if(d==="V")S(n,i,n,i=f+(p?i-n:0)),c+=1;else if(d==="L"||d==="Z")d==="Z"&&(f=m,h=g,x.closed=!0),(d==="L"||Oc(n-f)>.5||Oc(i-h)>.5)&&(S(n,i,f,h),d==="L"&&(c+=2)),n=f,i=h;else if(d==="A"){if(E=t[c+4],_=t[c+5],v=t[c+6],b=t[c+7],u=7,E.length>1&&(E.length<3?(b=v,v=_,u--):(b=_,v=E.substr(2),u-=2),_=E.charAt(1),E=E.charAt(0)),M=Sb(n,i,+t[c+1],+t[c+2],+t[c+3],+E,+_,(p?n:0)+v*1,(p?i:0)+b*1),c+=u,M)for(u=0;u<M.length;u++)x.push(M[u]);n=x[x.length-2],i=x[x.length-1]}else console.log(l);return c=x.length,c<6?(e.pop(),c=0):K1(x),e.totalPoints=o+c,e}function j1(r){Mb(r[0])&&(r=[r]);var t="",e=r.length,n,i,s,a;for(i=0;i<e;i++){for(a=r[i],t+="M"+ma(a[0])+","+ma(a[1])+" C",n=a.length,s=2;s<n;s++)t+=ma(a[s++])+","+ma(a[s++])+" "+ma(a[s++])+","+ma(a[s++])+" "+ma(a[s++])+","+ma(a[s])+" ";a.closed&&(t+="z")}return t}var $i,ex,nx=function(){return $i||typeof window<"u"&&($i=window.gsap)&&$i.registerPlugin&&$i},tx=function(){$i=nx(),$i?($i.registerEase("_CE",ga.create),ex=1):console.warn("Please gsap.registerPlugin(CustomEase)")},bb=1e20,Bf=function(t){return~~(t*1e3+(t<0?-.5:.5))/1e3},Eb=1,Tb=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/gi,wb=/[cLlsSaAhHvVtTqQ]/g,Ab=function(t){var e=t.length,n=bb,i;for(i=1;i<e;i+=6)+t[i]<n&&(n=+t[i]);return n},Rb=function(t,e,n){!n&&n!==0&&(n=Math.max(+t[t.length-1],+t[1]));var i=+t[0]*-1,s=-n,a=t.length,o=1/(+t[a-2]+i),l=-e||(Math.abs(+t[a-1]-+t[1])<.01*(+t[a-2]-+t[0])?Ab(t)+s:+t[a-1]+s),c;for(l?l=1/l:l=-o,c=0;c<a;c+=2)t[c]=(+t[c]+i)*o,t[c+1]=(+t[c+1]+s)*l},Cb=function r(t,e,n,i,s,a,o,l,c,u,f){var h=(t+n)/2,d=(e+i)/2,p=(n+s)/2,x=(i+a)/2,m=(s+o)/2,g=(a+l)/2,v=(h+p)/2,b=(d+x)/2,M=(p+m)/2,T=(x+g)/2,E=(v+M)/2,_=(b+T)/2,S=o-t,A=l-e,y=Math.abs((n-o)*A-(i-l)*S),D=Math.abs((s-o)*A-(a-l)*S),L;return u||(u=[{x:t,y:e},{x:o,y:l}],f=1),u.splice(f||u.length-1,0,{x:E,y:_}),(y+D)*(y+D)>c*(S*S+A*A)&&(L=u.length,r(t,e,h,d,v,b,E,_,c,u,f),r(E,_,M,T,m,g,o,l,c,u,f+1+(u.length-L))),u},ga=(function(){function r(e,n,i){ex||tx(),this.id=e,Eb&&this.setData(n,i)}var t=r.prototype;return t.setData=function(n,i){i=i||{},n=n||"0,0,1,1";var s=n.match(Tb),a=1,o=[],l=[],c=i.precision||1,u=c<=1,f,h,d,p,x,m,g,v,b;if(this.data=n,(wb.test(n)||~n.indexOf("M")&&n.indexOf("C")<0)&&(s=Q1(n)[0]),f=s.length,f===4)s.unshift(0,0),s.push(1,1),f=8;else if((f-2)%6)throw"Invalid CustomEase";for((+s[0]!=0||+s[f-2]!=1)&&Rb(s,i.height,i.originY),this.segment=s,p=2;p<f;p+=6)h={x:+s[p-2],y:+s[p-1]},d={x:+s[p+4],y:+s[p+5]},o.push(h,d),Cb(h.x,h.y,+s[p],+s[p+1],+s[p+2],+s[p+3],d.x,d.y,1/(c*2e5),o,o.length-1);for(f=o.length,p=0;p<f;p++)g=o[p],v=o[p-1]||g,(g.x>v.x||v.y!==g.y&&v.x===g.x||g===v)&&g.x<=1?(v.cx=g.x-v.x,v.cy=g.y-v.y,v.n=g,v.nx=g.x,u&&p>1&&Math.abs(v.cy/v.cx-o[p-2].cy/o[p-2].cx)>2&&(u=0),v.cx<a&&(v.cx?a=v.cx:(v.cx=.001,p===f-1&&(v.x-=.001,a=Math.min(a,.001),u=0)))):(o.splice(p--,1),f--);if(f=1/a+1|0,x=1/f,m=0,g=o[0],u){for(p=0;p<f;p++)b=p*x,g.nx<b&&(g=o[++m]),h=g.y+(b-g.x)/g.cx*g.cy,l[p]={x:b,cx:x,y:h,cy:0,nx:9},p&&(l[p-1].cy=h-l[p-1].y);m=o[o.length-1],l[f-1].cy=m.y-h,l[f-1].cx=m.x-l[l.length-1].x}else{for(p=0;p<f;p++)g.nx<p*x&&(g=o[++m]),l[p]=g;m<o.length-1&&(l[p-1]=o[o.length-2])}return this.ease=function(M){var T=l[M*f|0]||l[f-1];return T.nx<M&&(T=T.n),T.y+(M-T.x)/T.cx*T.cy},this.ease.custom=this,this.id&&$i&&$i.registerEase(this.id,this.ease),this},t.getSVGData=function(n){return r.getSVGData(this,n)},r.create=function(n,i,s){return new r(n,i,s).ease},r.register=function(n){$i=n,tx()},r.get=function(n){return $i.parseEase(n)},r.getSVGData=function(n,i){i=i||{};var s=i.width||100,a=i.height||100,o=i.x||0,l=(i.y||0)+a,c=$i.utils.toArray(i.path)[0],u,f,h,d,p,x,m,g,v,b;if(i.invert&&(a=-a,l=0),typeof n=="string"&&(n=$i.parseEase(n)),n.custom&&(n=n.custom),n instanceof r)u=j1(J1([n.segment.slice(0)],s,0,0,-a,o,l));else{for(u=[o,l],m=Math.max(5,(i.precision||1)*200),d=1/m,m+=2,g=5/m,v=Bf(o+d*s),b=Bf(l+n(d)*-a),f=(b-l)/(v-o),h=2;h<m;h++)p=Bf(o+h*d*s),x=Bf(l+n(h*d)*-a),(Math.abs((x-b)/(p-v)-f)>g||h===m-1)&&(u.push(v,b),f=(x-b)/(p-v)),v=p,b=x;u="M"+u.join(",")}return c&&c.setAttribute("d",u),u},r})();ga.version="3.15.1";ga.headless=!0;nx()&&$i.registerPlugin(ga);var Bc=5,io=20,no=()=>new K,Qe={kC:{value:Array.from({length:Bc},no)},kU:{value:Array.from({length:Bc},no)},kV:{value:Array.from({length:Bc},no)},kR:{value:Array.from({length:Bc},no)},fP:{value:Array.from({length:io},()=>new we)},fA:{value:0},ort:{value:new Jt(.012,.012,.013)},dolgu:{value:new Jt(.085,.085,.09)},puruz:{value:null},lP:{value:new we(0,0,10,0)},lR:{value:new Jt(1,.86,.7)}},Yr=`
#define NK ${Bc}
#define NF ${io}
uniform vec3 kC[NK],kU[NK],kV[NK],kR[NK],ort,dolgu;uniform vec4 fP[NF];uniform float fA;uniform sampler2D puruz;uniform vec4 lP;uniform vec3 lR;
float kenar(float h,float b,float x){return 1.-smoothstep(h-b,h+b,x);}
vec3 kutu(int i,vec3 P,vec3 R,float rg){
  float hu=length(kU[i]),hv=length(kV[i]);vec3 u=kU[i]/hu,v=kV[i]/hv,n=cross(u,v);
  float dn=dot(R,n);if(abs(dn)<1e-4)return vec3(0.);float t=dot(kC[i]-P,n)/dn;if(t<=0.)return vec3(0.);
  vec3 q=P+R*t-kC[i];float b=rg*t+.03,x=abs(dot(q,u)),y=abs(dot(q,v));
  float g=kenar(hu,b,x)*kenar(hv,b,y)*min(1.,hu/b*1.6)*min(1.,hv/b*1.6);
  return kR[i]*g*(.62+.38*exp(-1.6*x*x/(hu*hu)));}
vec3 kutular(vec3 P,vec3 R,float rg,int n){vec3 s=vec3(0.);for(int i=0;i<n;i++)s+=kutu(i,P,R,rg);return s;}
vec3 yumusak(vec3 P,vec3 N){vec3 s=vec3(0.);for(int i=0;i<4;i++){vec3 L=kC[i]-P;float d2=dot(L,L);L/=sqrt(d2);
  s+=kR[i]*max(0.,dot(N,L)*.85+.15)*length(kU[i])*length(kV[i])*4./(d2*3.1416+1.);}return s;}
vec3 ortam(vec3 R){return ort*(.35+.65*smoothstep(-.6,1.,R.y));}
vec3 yanlar(vec3 R){return dolgu*(smoothstep(.45,1.,abs(R.x))*(.55+.45*R.y)+.55*smoothstep(.5,1.,R.y));} // two big dim walls beside the set: the metal always has an outline
const vec3 FENER=vec3(1.,.47,.14);
vec3 fenerAyna(vec3 P,vec3 N,vec3 V,float rg){vec3 s=vec3(0.);if(fA<=0.)return s;float a=rg*rg,a2=max(a*a,1e-4);
  for(int i=0;i<NF;i++){float I=fP[i].w;if(I<=.001)continue;vec3 L=fP[i].xyz-P;float d2=dot(L,L);L/=sqrt(d2);float nl=dot(N,L);if(nl<=0.)continue;
    vec3 H=normalize(L+V);float nh=max(0.,dot(N,H)),w=a2+.09/(d2+.2),d=nh*nh*(w-1.)+1.;s+=FENER*I*nl*(w/(3.1416*d*d))/(d2*.30+1.);}return s*fA;}
vec3 fenerMat(vec3 P,vec3 N){vec3 s=vec3(0.);if(fA<=0.)return s;for(int i=0;i<NF;i++){float I=fP[i].w;if(I<=.001)continue;vec3 L=fP[i].xyz-P;float d2=dot(L,L);
    s+=FENER*I*max(0.,dot(N,L/sqrt(d2)))/(d2*.55+1.);}return s*fA;}
// the lamp is a warm disc the size of a hand, so its highlight has a core and a skirt
vec3 lambaAyna(vec3 P,vec3 N,vec3 V,float rg){if(lP.w<=.001)return vec3(0.);vec3 L=lP.xyz-P;float d2=dot(L,L);L/=sqrt(d2);float nl=dot(N,L);if(nl<=0.)return vec3(0.);
  vec3 H=normalize(L+V);float nh=max(0.,dot(N,H)),a=rg*rg,a2=max(a*a,1e-4)+.10/(d2+1.),d=nh*nh*(a2-1.)+1.;return lR*lP.w*nl*(a2/(3.1416*d*d))/(1.+d2*.045);}
vec3 lambaMat(vec3 P,vec3 N){vec3 L=lP.xyz-P;float d2=dot(L,L);return lR*lP.w*max(0.,dot(N,L/sqrt(d2))*.9+.1)/(1.+d2*.05);}
`,zf=no(),eo=no(),Vf=no(),Pb=new K(0,1,0);function zc(r,{az:t,el:e,d:n,w:i,h:s,rl:a=0,r:o=[1,1,1],a:l=1,x:c=0,y:u=0,z:f=0}){let h=t*Math.PI/180,d=e*Math.PI/180;zf.set(Math.sin(h)*Math.cos(d),Math.sin(d),Math.cos(h)*Math.cos(d)),Qe.kC.value[r].copy(zf).multiplyScalar(n).add(Vf.set(c,u,f)),eo.crossVectors(Pb,zf),eo.lengthSq()<1e-4&&eo.set(1,0,0),eo.normalize(),Vf.crossVectors(zf,eo).normalize();let p=Math.cos(a*Math.PI/180),x=Math.sin(a*Math.PI/180),m=Qe.kU.value[r],g=Qe.kV.value[r];m.set(0,0,0).addScaledVector(eo,p).addScaledVector(Vf,x).multiplyScalar(i/2),g.set(0,0,0).addScaledVector(Vf,p).addScaledVector(eo,-x).multiplyScalar(s/2),Qe.kR.value[r].set(o[0]*l,o[1]*l,o[2]*l)}function ix(r=256){let t=new Uint8Array(r*r*4),e=7,n=()=>(e=e*16807%2147483647)/2147483647,i=new Float32Array(64);for(let o=0;o<64;o++)i[o]=n();let s=(o,l)=>{let c=o/r*8,u=l/r*8,f=c|0,h=u|0,d=c-f,p=u-h,x=g=>g*g*(3-2*g),m=(g,v)=>i[(g&7)+(v&7)*8];return m(f,h)*(1-x(d))*(1-x(p))+m(f+1,h)*x(d)*(1-x(p))+m(f,h+1)*(1-x(d))*x(p)+m(f+1,h+1)*x(d)*x(p)};for(let o=0;o<r;o++)for(let l=0;l<r;l++){let c=(o*r+l)*4;t[c]=n()*255,t[c+1]=(n()+n()+n())/3*255,t[c+2]=s(l,o)*255,t[c+3]=n()*255}let a=new Ys(t,r,r);return a.wrapS=a.wrapT=Ao,a.magFilter=yn,a.minFilter=Pi,a.generateMipmaps=!0,a.anisotropy=8,a.needsUpdate=!0,Qe.puruz.value=a,a}var Cr=7.19,Pr=15,so=.875,Ib=1.19,ii={w:6.79,h:14.6,r:1},tn=.4492,je={metal:0,cam:1,sirt:2,bant:3,delik:4,mercek:5,flas:6,plato:7};function Zr(r,t,e,n=2.6,i=26){let s=n>2.1?e*1.25:e,a=[];return[[1,1],[-1,1],[-1,-1],[1,-1]].forEach(([o,l],c)=>{for(let u=0;u<=i;u++){let f=u/i*Math.PI/2;c%2&&(f=Math.PI/2-f);let h=Math.max(0,Math.cos(f)),d=Math.max(0,Math.sin(f)),p=h**(2-2/n),x=d**(2-2/n),m=Math.hypot(p,x);a.push([o*(r/2-s+s*h**(2/n)),l*(t/2-s+s*d**(2/n)),o*p/m,l*x/m])}}),a}var Us=(r,t=16)=>Zr(2*r,2*r,r,2,t),ro=(r,t,e,n,i,s,a)=>Array.from({length:a+1},(o,l)=>{let c=(i+(s-i)*l/a)*Math.PI/180;return[r-e*Math.cos(c),t+n*Math.sin(c)]}),Hf=class{p=[];n=[];u=[];m=[];x=[];mat=new Ie;_v=new K;_k(t,e,n,i,s,a,o,l,c){let u=this._v;u.set(t,e,n).applyMatrix4(this.mat),this.p.push(u.x,u.y,u.z),u.set(i,s,a).transformDirection(this.mat),this.n.push(u.x,u.y,u.z),this.u.push(o,l),this.m.push(c)}supur(t,e,n,i=!0){let s=e.map((f,h)=>{let d=e[Math.max(0,h-1)],p=e[Math.min(e.length-1,h+1)],x=-(p[0]-d[0]),m=p[1]-d[1],g=Math.hypot(x,m)||1;return[-m/g,x/g]}),a=this.p.length/3,o=i?[...t,t[0]]:t,l=0,c=0,u=e.length;o.forEach((f,h)=>{h&&(l+=Math.hypot(f[0]-o[h-1][0],f[1]-o[h-1][1])),c=0,e.forEach(([d,p],x)=>{x&&(c+=Math.hypot(d-e[x-1][0],p-e[x-1][1])),this._k(f[0]-f[2]*d,f[1]-f[3]*d,p,f[2]*s[x][0],f[3]*s[x][0],s[x][1],l,c,n)})});for(let f=0;f<o.length-1;f++)for(let h=0;h<u-1;h++){let d=a+f*u+h,p=d+1,x=d+u,m=x+1;this.x.push(d,p,x,x,p,m)}return this}kapak(t,e,n,i,s=0){let a=this.p.length/3;this._k(0,0,n,0,0,1,0,0,i),t.forEach(o=>{let l=o[0]-o[2]*e,c=o[1]-o[3]*e;this._k(l,c,n,0,0,1,s?c:l,s?l:c,i)});for(let o=1;o<=t.length;o++)this.x.push(a,a+o,a+o%t.length+1);return this}don(t){return this.mat.copy(t),this}bitir(){let t=new kn;return t.setAttribute("position",new Ye(this.p,3)),t.setAttribute("normal",new Ye(this.n,3)),t.setAttribute("uv",new Ye(this.u,2)),t.setAttribute("mt",new Ye(this.m,1)),t.setIndex(this.x),t}},_a=(r,t,e,n=0,i=0,s=0)=>new Ie().makeRotationFromEuler(new rs(n,i,s)).setPosition(r,t,e),zm;function Lb(){if(zm)return zm;let r=new Hf,t=so/2,e=Zr(Cr,Pr,Ib),n=[[.15,t-.05],[.142,t-.008],[.134,t],...ro(.13,t-.13,.13,.13,90,0,10).slice(1),[-.0025,.12],[-.0035,0],[-.0025,-.12],...ro(.13,-t+.13,.13,.13,0,-90,10),[.2,-t]];r.supur(e,n,je.metal),r.kapak(e.map(u=>[-u[0],u[1],-u[2],u[3]]).reverse(),0,0,je.metal);let i=_a(0,0,0,0,Math.PI);r.don(i).kapak(e,.2,t,je.plato),r.don(_a(0,0,0)).supur(e,[...ro(.165,t-.03,.03,.042,0,90,6),[.2,t+.0115]],je.cam).kapak(e,.198,t+.0115,je.cam);for(let[u,f]of[[1,5.25],[-1,5.85],[1,-5.55],[-1,-5.55]]){let d=u>0?[[Cr/2,f-.055,1,0],[Cr/2,f+.055,1,0]]:[[-Cr/2,f+.055,-1,0],[-Cr/2,f-.055,-1,0]];r.supur(d,n.slice(2,-1).map(([p,x])=>[p-.0016,x*1.0015]),je.bant,!1)}let s=(u,f,h,d=.27)=>{let p=_a(u*(Cr/2+.001),f,0,0,u*Math.PI/2),x=Zr(d,h,d/2,2,10),m=Zr(d+.035,h+.035,d/2+.0175,2,10);r.don(p).kapak(m,0,.0035,je.delik).supur(x,[[0,-.01],...ro(.03,.018,.03,.026,0,90,5)],je.metal).kapak(x,.03,.044,je.metal,1)};s(1,2.35,1.95),s(-1,4.55,.62),s(-1,3.1,1.12),s(-1,1.65,1.12);{let u=Zr(.2,1.35,.1,2,10);r.don(_a(Cr/2+.001,-2.3,0,0,Math.PI/2)).kapak(Zr(.235,1.385,.117,2,10),0,.0035,je.delik).kapak(u,0,.006,je.metal,1)}let a=_a(0,-Pr/2-.001,0,Math.PI/2);r.don(a).supur(Zr(.94,.33,.165,2,10),[[0,.004],[.03,.006],[.045,-.05]],je.metal).kapak(Zr(.9,.29,.145,2,10),0,.0045,je.delik);for(let u of[-1,1]){for(let f=0;f<5;f++)r.don(_a(u*(1.35+f*.25),-Pr/2-.001,0,Math.PI/2)).kapak(Us(.07,6),0,.004,je.delik);r.don(_a(u*.78,-Pr/2-.001,0,Math.PI/2)).kapak(Us(.075,6),0,.004,je.bant)}let o=(u,f,h)=>_a(u,f,-t-h,0,Math.PI),l=Zr(Cr-.62,9.35,.95);r.don(o(0,-2.42,0)).supur(l,[[-.012,.0015],[0,.002],...ro(.03,-.02,.03,.03,0,90,4)],je.sirt).kapak(l,.03,.01,je.sirt);let c=Zr(Cr-.34,4.35,1.12);r.don(o(0,5.06,0)).supur(c,[[-.16,0],[-.1,.006],[-.05,.024],[-.015,.06],[0,.1],...ro(.12,.12,.12,.11,0,90,9)],je.plato).kapak(c,.12,.23,je.plato);for(let[u,f]of[[2.2,6.05],[2.2,4.07],[.42,5.06]]){let h=Us(.93,20);r.don(o(u,f,.23)).supur(h,[[-.03,0],[-.008,.012],[0,.04],...ro(.05,.17,.05,.05,0,90,5),[.12,.22],[.15,.205],[.165,.16]],je.metal).kapak(Us(.93,20),.16,.168,je.mercek)}return r.don(o(-2.35,6.2,.23)).supur(Us(.3),[[0,0],[0,.008],[.03,.012]],je.metal).kapak(Us(.3),.03,.01,je.flas),r.don(o(-2.35,3.95,.23)).supur(Us(.3),[[0,0],[0,.008],[.03,.012]],je.metal).kapak(Us(.3),.03,.01,je.cam),r.don(o(-2.35,5.06,.23)).kapak(Us(.06,6),0,.002,je.delik),zm=r.bitir()}var Db=`attribute float mt;uniform float uz,duz;varying vec3 vO;varying vec3 vP,vN,vE;varying vec2 vU;varying float vM;
void main(){vec3 q=position;q.z=mix(q.z,max(q.z,-.450),duz);if(q.y>0.)q.y+=uz;vO=q;vec4 p=modelMatrix*vec4(q,1.);vP=p.xyz;vN=mat3(modelMatrix)*normal;vE=mat3(modelMatrix)*vec3(0.,0.,1.);vU=uv;vM=mt;gl_Position=projectionMatrix*viewMatrix*p;}`,Fb=`precision highp float;varying vec3 vP,vN,vE,vO;varying vec2 vU;varying float vM;uniform vec3 govde;uniform float ic;${Yr}
void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vP);int m=int(vM+.5);float fw=max(length(dFdx(vU)),length(dFdy(vU)));vec3 c=vec3(0.);
  if(m==0||m==7){ // metal: brushed along the frame, bead-blasted on the back
    float yakin=1./(1.+fw*55.);vec2 uu=m==0?vec2(vO.x+vO.y,vU.y):vU;vec4 a=texture2D(puruz,uu*vec2(.010,1.7)),b=texture2D(puruz,uu*vec2(2.3,2.9)),s=texture2D(puruz,uu*.045);
    float rg=m==0?.115:.26;vec3 T=normalize(cross(N,vE)+1e-5);
    vec3 n=N;if(m==0){n+=vE*((a.r-.5)*.030+(b.g-.5)*.022)*yakin+T*(b.r-.5)*.010*yakin;}else n+=(b.rgb-.5)*.05*yakin;n=normalize(n);
    float nv=max(.02,dot(n,V));vec3 F=govde+(1.-govde)*pow(1.-nv,5.);vec3 Rr=reflect(-V,n);rg*=.86+.28*s.b;rg=max(rg,min(.9,length(fwidth(N))*1.1));
    vec3 L=kutular(vP,Rr,rg,4)*.62+kutular(vP,Rr,rg*3.4,4)*.38;c=F*(L+ortam(Rr)*1.6+yanlar(Rr)+fenerAyna(vP,n,V,m==0?.42:.55)+lambaAyna(vP,n,V,m==0?.36:.5)*.9);}
  else if(m==1){float nv=max(0.,dot(N,V));vec3 Rr=reflect(-V,N);float F=.04+.96*pow(1.-nv,5.);c=vec3(.0012)+F*(kutular(vP,Rr,.012,4)+ortam(Rr)+fenerAyna(vP,N,V,.16)*.6+lambaAyna(vP,N,V,.13)*.5);}
  else if(m==2){vec4 b=texture2D(puruz,vU*4.);vec3 n=normalize(N+(b.rgb-.5)*.05/(1.+fw*50.));float nv=max(0.,dot(n,V));vec3 Rr=reflect(-V,n);float F=.05+.95*pow(1.-nv,5.);
    c=govde*.20*(yumusak(vP,n)*.35+fenerMat(vP,n)*.5+lambaMat(vP,n)*.6+ort)+F*(lambaAyna(vP,n,V,.42)*.7+kutular(vP,Rr,.16,4)*.9+fenerAyna(vP,n,V,.5)*.6)+govde*(.12*kutular(vP,Rr,.5,4)+.30*yanlar(Rr));}
  else if(m==3){c=govde*.32*(yumusak(vP,N)*.5+ort*2.+fenerMat(vP,N)+lambaMat(vP,N))+.03*kutular(vP,reflect(-V,N),.4,4);}
  else if(m==4){c=vec3(.0008);}
  else if(m==5){ // lens: coated front element, a curved second element, the barrel and the pupil
    float r=length(vU)/.77;vec2 q=vU/.77;vec3 X=normalize(cross(vec3(0.,1.,0.),N)),Y=cross(N,X);vec3 n1=normalize(N-(X*q.x+Y*q.y)*-.10),n2=normalize(N+(X*q.x+Y*q.y)*-.55);
    float nv=max(0.,dot(N,V));vec3 R1=reflect(-V,n1),R2=reflect(-V,n2);
    float gz=smoothstep(.70,.685,r);vec3 kap=mix(vec3(.25,.55,.62),vec3(.52,.36,.62),smoothstep(.0,.7,r));
    float hal=.5+.5*sin(r*95.);c=vec3(.0035+.004*hal*smoothstep(.68,.74,r))*(1.+8.*dot(yumusak(vP,N),vec3(.33)));
    c+=(.045+.9*pow(1.-nv,5.))*(kutular(vP,R1,.01,4)+fenerAyna(vP,n1,V,.14)*.5+lambaAyna(vP,n1,V,.10)*.8);c+=gz*kap*.10*kutular(vP,R2,.02,4);c+=gz*kap*.03*kutular(vP,reflect(-V,normalize(N+(X*q.x+Y*q.y)*.9)),.03,4);
    c*=mix(.35,1.,smoothstep(.27,.34,r))*(1.-.7*smoothstep(.94,1.,r));}
  else if(m==6){float r=length(vU)/.27;c=vec3(.9,.78,.55)*(.10+.12*sin(atan(vU.y,vU.x)*12.)*r*.3)*(yumusak(vP,N)*2.+ort*2.)+.08*kutular(vP,reflect(-V,N),.05,4);}
  gl_FragColor=vec4(c*ic,1.);}`;function Vc(r,t=[.5,.475,.445]){let e=new ir;e.rotation.order="YXZ";let n=new Je({vertexShader:Db,fragmentShader:Fb,uniforms:{...Qe,uz:{value:0},duz:{value:0},govde:{value:new Jt(...t)},ic:{value:1}}}),i=new Ge(Lb(),n);if(i.frustumCulled=!1,e.add(i),!Vc.eg){let a=new Hf,o=Zr(ii.w,ii.h,ii.r,2.6,30);a.kapak(o,0,0,0),Vc.eg=a.bitir()}let s=new Ge(Vc.eg,r);return s.position.z=tn,s.renderOrder=1,e.add(s),e.userData={ekran:s,mat:n},e}var ri=ii.w/1206,Ir=r=>(r-603)*ri,Lr=r=>(1311-r)*ri,hl='-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",system-ui,sans-serif',fl='ui-serif,"New York","Source Serif 4 Variable",Georgia,serif',Vm='ui-rounded,"SF Pro Rounded","Nunito Variable",system-ui,sans-serif',Hm=(()=>{let r=new Ys(new Uint8Array([0,0,0,255]),1,1);return r.needsUpdate=!0,r})(),si={dv:{value:[0,1,2,3].map(()=>new Jt)},yon:{value:new ne(.6,.8)},perde:{value:0},lE:{value:new we(0,0,3,0)},foto:{value:Hm},fK:{value:0},fO:{value:new we(1,1,0,0)}},Gm="varying vec3 vP,vN;varying vec2 vU;void main(){vec4 p=modelMatrix*vec4(position,1.);vP=p.xyz;vN=mat3(modelMatrix)*normal;vU=uv;gl_Position=projectionMatrix*viewMatrix*p;}",Wm=`uniform vec3 dv[4];uniform vec2 yon;uniform float perde,fK;uniform vec4 lE,fO;uniform sampler2D foto;
void levha(inout vec3 c,vec2 p,vec2 m,float r,float s,vec3 k0,vec3 k1,float fw){ // one thick sheet with a rolled rim: s=1 disc, s=-1 everything outside
  vec2 q=p-m;float l=length(q),d=(l-r)*s;vec2 n=q/l*s,ly=lE.xy-p;float ld=length(ly);vec2 yo=normalize(mix(yon,ly/(ld+.6)*1.25,lE.w)+1e-4);float g=dot(n,yo);
  float golge=smoothstep(2.6,0.,d)*(.62-.38*g);c*=1.-.72*max(golge,0.)*step(0.,d);
  float e=max(-d,0.),rim=exp(-e*5.5),govde=exp(-e*.62);float yuz=.5+.5*g;
  vec3 k=mix(k0,k1,clamp(yuz*govde*.95+.10*sin(e*1.7+l*.35),0.,1.));
  k*=.42+.58*smoothstep(-.2,1.,yuz*.6+govde*.55);
  k+=k1*rim*pow(max(g,0.),2.5)*.85;k*=1.-.55*rim*pow(max(-g,0.),1.4);
  c=mix(c,k,smoothstep(fw,-fw,d));}
vec3 duvarY(vec2 p,float fw){vec3 c;if(fK<1.){c=mix(dv[0],dv[1],smoothstep(-7.,8.,p.y)*.55);
  levha(c,p,vec2(-7.6,8.8),9.1,1.,dv[1],dv[2],fw);
  levha(c,p,vec2(10.3,1.2),7.7,1.,dv[1],dv[3],fw);
  levha(c,p,vec2(-9.6,-3.6),9.9,1.,dv[0],dv[2],fw);
  levha(c,p,vec2(6.4,-11.6),9.6,1.,dv[0],dv[1]*1.25,fw);
  float lh=exp(-dot(p-lE.xy,p-lE.xy)*.035);c*=1.+lE.w*(lh*1.15-.30);}
  if(fK>0.){vec3 f=texture2D(foto,(p/vec2(${ii.w.toFixed(3)},${ii.h.toFixed(3)}))*fO.xy+.5+fO.zw).rgb;f*=1.-.40*smoothstep(-1.4,3.4,p.y);f*=1.+lE.w*(exp(-dot(p-lE.xy,p-lE.xy)*.05)*.30-.06);c=mix(c,f,fK);}
  c*=1.-perde*smoothstep(1.6,-1.6,p.y-1.0)*.72;return c;}
vec3 duvar(vec2 p){return duvarY(p,length(fwidth(p))*.75+1e-4);}`,Nb=`precision highp float;varying vec3 vP,vN;varying vec2 vU;${Yr}${Wm}
uniform sampler2D uA,uB;uniform float uK,uyg,parlak,ada,cam;
float hap(vec2 p,vec2 h,float r){vec2 q=abs(p)-h+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vP);vec2 p=vU;vec3 c=vec3(0.);
  if(parlak>0.){vec2 t=p/vec2(${ii.w.toFixed(3)},${ii.h.toFixed(3)})+.5;if(uyg<1.)c=duvar(p);
    if(uyg>0.){vec3 a=texture2D(uA,t).rgb;if(uK>0.)a=mix(a,texture2D(uB,t).rgb,uK);c=mix(c,a,uyg);}
    float d=hap(p-vec2(0.,${(ii.h/2-.7).toFixed(3)}),vec2(1.01,.295),.295);c*=mix(1.,smoothstep(-fwidth(d),fwidth(d),d),ada);c*=parlak;}
  if(cam>0.){float nv=max(0.,dot(N,V));vec3 R=reflect(-V,N);float F=.035+.96*pow(1.-nv,5.);c+=cam*F*(kutular(vP,R,.012,4)+ortam(R)+fenerAyna(vP,N,V,.34)*.10+lambaAyna(vP,N,V,.30)*.16);}
  gl_FragColor=vec4(c,1.);}`;function Xm(){return new Je({vertexShader:Gm,fragmentShader:Nb,uniforms:{...Qe,...si,uA:{value:Hm},uB:{value:Hm},uK:{value:0},uyg:{value:0},parlak:{value:1},ada:{value:1},cam:{value:1}}})}var kb=`precision highp float;varying vec2 vU;uniform sampler2D map;uniform float alfa,parlak,lod,cizgi,sag;uniform vec2 boy;
void main(){vec4 t=lod>0.?textureLod(map,vU,lod)*.5+textureLod(map,vU+vec2(.006,.012),lod)*.25+textureLod(map,vU-vec2(.006,.012),lod)*.25:texture2D(map,vU);
  if(lod>0.)t=vec4(0.,0.,0.,t.a);t.rgb*=parlak;
  if(cizgi>0.){vec2 q=vU*boy,e=min(q,vec2(boy.x*sag,boy.y)-q),w=fwidth(q)*1.1;float k=.34;float a=max(step(e.x,w.x)*step(e.y,k),step(e.y,w.y)*step(e.x,k))*cizgi*step(0.,min(e.x,e.y));t=mix(t,vec4(1.),a*(1.-t.a));}
  gl_FragColor=t*alfa;}`,dl=class{constructor(t,e,n,i,s){this.k=s,this.x0=t,this.y0=e;let a=this.c=document.createElement("canvas");a.width=(n-t)*s|0,a.height=(i-e)*s|0,this.g=a.getContext("2d");let o=this.t=new Hr(a);o.colorSpace=Vn,o.premultiplyAlpha=!0,o.anisotropy=8,o.minFilter=Pi;let l=(n-t)*ri,c=(i-e)*ri;this.ev=new K(Ir((t+n)/2),Lr((e+i)/2),tn+.004),this.mat=new Je({vertexShader:Gm,fragmentShader:kb,transparent:!0,premultipliedAlpha:!0,depthWrite:!1,uniforms:{map:{value:o},alfa:{value:1},parlak:{value:1},lod:{value:0},cizgi:{value:0},sag:{value:1},boy:{value:new ne(l,c)}}}),this.mesh=new Ge(new Hi(l,c),this.mat),this.mesh.position.copy(this.ev),this.mesh.renderOrder=3}bas(){let t=this.g;return t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,this.c.width,this.c.height),t.setTransform(this.k,0,0,this.k,-this.x0*this.k,-this.y0*this.k),t}bit(){this.t.needsUpdate=!0}golge(){let t=new Ge(this.mesh.geometry,this.mat.clone());return t.material.uniforms.map=this.mat.uniforms.map,t.material.uniforms.lod.value=4.6,t.material.uniforms.alfa.value=0,t.renderOrder=2,t}},xa=112,ao=784,qf=46,rx=[1008,810],Wf=class{constructor({kal:t=1,ortakSaat:e=null,yerel:n="tr-TR",on2:i=!1}={}){this.yerel=n,this.on2=i,e||(this.durum=new dl(120,70,1110,150,1.6*t),this.saat=new dl(60,250,1146,650,1.7*t),this._durum()),this.kelime=new dl(90,718,860,920,3.6*t),this.daire=new dl(904,706,1112,914,2.6*t)}_durum(){let t=this.durum.bas();t.fillStyle="#fff";for(let e=0;e<4;e++)t.beginPath(),t.roundRect(866+e*14,121-(e+1)*8.5,9.5,(e+1)*8.5,2.6),t.fill();t.save(),t.translate(958,121);for(let[e,n]of[[34,8],[21,8]])t.beginPath(),t.arc(0,0,e,-Math.PI*.76,-Math.PI*.24),t.lineWidth=n,t.strokeStyle="#fff",t.stroke();t.beginPath(),t.moveTo(0,0),t.arc(0,0,12,-Math.PI*.76,-Math.PI*.24),t.fill(),t.restore(),t.globalAlpha=.4,t.fillStyle="#fff",t.beginPath(),t.roundRect(1006,87,74,36,11),t.fill(),t.globalAlpha=1,t.beginPath(),t.roundRect(1006,87,60,36,[11,4,4,11]),t.fill(),t.globalAlpha=.5,t.beginPath(),t.roundRect(1083,98,5,14,3),t.fill(),t.globalAlpha=1,this.durum.bit()}tarihYaz(t){return new Intl.DateTimeFormat(this.yerel,{weekday:"short",day:"numeric",month:"short"}).format(t).replace(/,/g,"")}saatYaz(t){return this.on2?(t.getHours()+11)%12+1+":"+String(t.getMinutes()).padStart(2,"0"):String(t.getHours()).padStart(2,"0")+":"+String(t.getMinutes()).padStart(2,"0")}setSaat(t){let e=this.tarihYaz(t)+this.saatYaz(t);if(e===this._s)return;this._s=e;let n=this.saat.bas();n.fillStyle="#fff",n.textAlign="center",n.font=`600 62px ${hl}`,n.globalAlpha=.94,n.fillText(this.tarihYaz(t),603,330),n.font=`600 300px ${hl}`;try{n.letterSpacing="-6px"}catch{}n.globalAlpha=1,n.fillText(this.saatYaz(t),603,610);try{n.letterSpacing="0px"}catch{}this.saat.bit()}setKelime(t,e){if(t===this._k&&!e)return;this._k=t;let n=this.kelime.bas(),i=xa,s=ao;n.fillStyle="#fff",n.textAlign="left",n.font=`600 ${qf}px ${fl}`,n.fillText(t.k,i,s);let a=n.measureText(t.k).width;n.font=`italic 700 39px ${fl}`;let o=846-i-a-20,l=b=>{if(n.measureText(b).width>o){for(;b&&n.measureText(b+"\u2026").width>o;)b=b.slice(0,-1);b=b.trim()+"\u2026"}return b},c=l(t.a);e&&e.t<1?(n.save(),n.beginPath(),n.rect(i+a,s-42,o+20,58),n.clip(),n.globalAlpha=.96*(1-e.t),n.fillText(l(e.a),i+a+15,s-44*e.t),n.globalAlpha=.96*e.t,n.fillText(c,i+a+15,s+44*(1-e.t)),n.restore()):(n.globalAlpha=.96,n.fillText(c,i+a+15,s)),this.genis=a+15+n.measureText(c).width,n.font=`italic 400 34.5px ${fl}`,n.globalAlpha=1;let u="",f=s+44,h=0;for(let b of(t.c||"").split(" ")){if(u&&n.measureText(u+b).width>430){if(h){u=u.trim()+"\u2026";break}n.fillText(u,i,f),f+=41,u="",h=1}u+=b+" "}let d=this.genis;if(n.fillText(u,i,f),d=Math.max(d,Math.min(430,n.measureText(t.c||"").width)),this.kelime.mat.uniforms.sag.value=Math.min(1,(i-90+d+26)/770),n.globalAlpha=1,this.kelime.bit(),e)return;let p=this.daire.bas(),x=rx[0],m=rx[1];p.fillStyle="#fff",p.globalAlpha=.16,p.beginPath(),p.arc(x,m,88,0,7),p.fill(),p.globalAlpha=1,p.textAlign="center";let g=t.k.replace(/^(der|die|das|el|la|le|les|los|las|l’|l')\s?/i,""),v=46;do p.font=`600 ${v}px ${fl}`,v-=2;while(p.measureText(g).width>146&&v>16);p.fillText(g,x,m-10),p.globalAlpha=.68,p.fillRect(x-36,m+9,22,3),p.fillRect(x+14,m+9,22,3),p.save(),p.translate(x,m+10.5),p.rotate(Math.PI/4),p.fillRect(-5,-5,10,10),p.restore(),p.globalAlpha=.68,p.font=`800 26px ${Vm}`;try{p.letterSpacing="2.4px"}catch{}p.fillText(t.s,x+2,m+49);try{p.letterSpacing="0px"}catch{}p.globalAlpha=1,this.daire.bit()}get hepsi(){return[this.durum,this.saat,this.kelime,this.daire].filter(Boolean)}};function sx(){let n=document.createElement("canvas");n.width=6.2*100*2.2|0,n.height=1.7*100*2.2|0;let i=n.getContext("2d"),s=new Hr(n);s.anisotropy=8,s.minFilter=Pi;let a=new Je({vertexShader:Gm,transparent:!0,premultipliedAlpha:!0,depthWrite:!1,uniforms:{...Qe,map:{value:s},a:{value:1}},fragmentShader:`precision highp float;varying vec3 vP,vN;varying vec2 vU;uniform sampler2D map;uniform float a;${Yr}
    void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vP),R=reflect(-V,N);float m=texture2D(map,vU).a*a;if(m<.004)discard;vec2 e=vec2(.0016,.006);float d=texture2D(map,vU+e).a-texture2D(map,vU-e).a;
      vec3 c=vec3(.62,.55,.47)*(.10+.55*yumusak(vP,N)+.9*lambaMat(vP,N))+.55*kutular(vP,R,.35,4)+vec3(.9,.75,.6)*max(0.,-d)*.35;gl_FragColor=vec4(c*m,m);}`}),o=new Ge(new Hi(6.2,1.7),a);o.rotation.y=Math.PI,o.position.set(0,-2.2,-so/2-.016),o.renderOrder=3;let l="";return{mesh:o,koy(c){a.uniforms.a.value=c,o.visible=c>0},yaz(c){if(c===l)return;l=c,i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,n.width,n.height),i.fillStyle="#fff",i.textAlign="center";let u=92*2.2;do i.font=`italic 600 ${u}px "Source Serif 4 Variable",Georgia,serif`,u*=.94;while(i.measureText(c).width>n.width*.94);i.fillText(c,n.width/2,n.height*.64),s.needsUpdate=!0}}}var Gf=[];["QWERTYUIOP","ASDFGHJKL","ZXCVBNM<"].forEach((r,t)=>{let e=t<2?r.length:7,n=100,i=15.6,s=603-(t===2?7*n+7*i+152:e*n+(e-1)*i)/2;[...r].forEach((a,o)=>Gf.push([a,s+o*(n+i),2041+t*160,a==="<"?152:n]))});var Xf=class{constructor(t=.7){this.k=t;let e=this.c=document.createElement("canvas");e.width=1206*t|0,e.height=2622*t|0,this.g=e.getContext("2d");let n=this.t=new Hr(e);n.colorSpace=Vn,n.anisotropy=8,n.minFilter=Pi}yer(t){for(let[e,n,i,s]of Gf)if(e===t)return[n+s/2,i+67];return[603,1930]}tus(t,e){if(t>30&&t<1176&&e>1840&&e<2020)return"PAS";for(let[n,i,s,a]of Gf)if(t>i-8&&t<i+a+8&&e>s-13&&e<s+148)return n;return""}ciz({harf:t,uzun:e,ipucu:n,girdi:i="",saniye:s=180,seri:a=0,m:o,bas:l="",sade:c=!1}){let u=this.g;u.setTransform(this.k,0,0,this.k,0,0);let f=1206,h=2622,d=u.createLinearGradient(0,0,0,h);[["#0E1033",0],["#1E2158",.46],["#30357F",.78],["#4A3B7C",1]].forEach(([S,A])=>d.addColorStop(A,S)),u.fillStyle=d,u.fillRect(0,0,f,h);let p=(S,A,y,D,L,F)=>{u.save(),u.translate(S,A),u.scale(y,D);let U=u.createRadialGradient(0,0,0,0,0,1);U.addColorStop(0,`rgba(${L},${F})`),U.addColorStop(1,`rgba(${L},0)`),u.fillStyle=U,u.fillRect(-1,-1,2,2),u.restore()};p(603,h*.38,850,1300,"108,114,214",.36),p(603,h*1.06,720,1100,"233,120,58",.42);let x=11,m=()=>(x=x*16807%2147483647)/2147483647;for(let S=0;S<46;S++)u.fillStyle=S%5?"#fff":"#FFDFA6",u.globalAlpha=.25+m()*.4,u.beginPath(),u.arc(m()*f,m()*h*.62,1.5+m()*2.6,0,7),u.fill();if(u.globalAlpha=1,u.fillStyle="#FBF1E2",u.textAlign="center",u.font=`600 52px ${hl}`,!c){u.fillText("9:41",228,107),[15,22,29,36].forEach((S,A)=>{u.beginPath(),u.roundRect(856+A*16,109-S,11,S,3),u.fill()}),u.strokeStyle="#FBF1E2";for(let[S,A]of[[34,8],[21,8]])u.beginPath(),u.arc(966,112,S,-Math.PI*.76,-Math.PI*.24),u.lineWidth=A,u.stroke();u.beginPath(),u.moveTo(966,112),u.arc(966,112,11,-Math.PI*.76,-Math.PI*.24),u.fill(),u.beginPath(),u.roundRect(1012,73,74,36,11),u.fill()}u.fillStyle="rgba(10,12,44,.5)",u.strokeStyle="rgba(255,255,255,.18)",u.lineWidth=3,u.beginPath(),u.arc(114,264,59,0,7),u.fill(),u.stroke(),u.strokeStyle="#FBF1E2",u.lineWidth=8,u.lineCap="round",u.beginPath(),u.moveTo(94,244),u.lineTo(134,284),u.moveTo(134,244),u.lineTo(94,284),u.stroke(),u.fillStyle="#FBF1E2",u.font=`800 108px ${Vm}`,u.fillText(`${s/60|0}:${String(s%60).padStart(2,"0")}`,603,303),u.fillStyle="rgba(255,255,255,.12)",u.beginPath(),u.roundRect(984,205,173,118,59),u.fill(),u.fillStyle="#FFDFA6",u.beginPath(),u.moveTo(1042,232),u.bezierCurveTo(1075,258,1064,298,1040,298),u.bezierCurveTo(1012,298,1012,270,1028,256),u.bezierCurveTo(1032,266,1042,262,1042,232),u.fill(),u.font=`700 54px ${Vm}`,u.fillText(a,1105,283),u.fillStyle="rgba(255,255,255,.14)",u.beginPath(),u.roundRect(54,348,1098,11,6),u.fill(),u.fillStyle="#F7A84A",u.beginPath(),u.roundRect(54,348,1098*s/180,11,6),u.fill(),u.fillStyle="#D9DBFA",u.font=`600 39px ${hl}`,u.fillText(o.ile.replace("%h",t).replace("%n",e),603,872),u.fillStyle="#FBF1E2";let g=86,v=[],b=()=>{u.font=`600 ${g}px ${fl}`,v.length=0;let S="";for(let A of n.split(" "))S&&u.measureText(S+" "+A).width>640?(v.push(S),S=A):S=S?S+" "+A:A;v.push(S)};for(b();(v.length>3||v.length>1&&g>60)&&g>50;)g-=4,b();v.forEach((S,A)=>u.fillText(S,603,972+A*g*1.08));let M=125,T=16,E=e*M+(e-1)*T;for(let S=0;S<e;S++){let A=603-E/2+S*(M+T),y=i[S];if(u.beginPath(),u.roundRect(A,1627,M,135,26),y){let D=u.createLinearGradient(0,1627,0,1762);D.addColorStop(0,S?"#fffdf6":"#ffe6b0"),D.addColorStop(1,S?"#f1eadb":"#f3c66f"),u.fillStyle=D,u.fill(),u.fillStyle=S?"#1E2158":"#5E230C",u.font=`600 66px ${fl}`,u.fillText(y,A+M/2,1718)}else u.fillStyle="rgba(10,12,44,.5)",u.fill(),u.lineWidth=S===i.length?5:3,u.strokeStyle=S===i.length?"#FFDFA6":"rgba(255,255,255,.16)",u.stroke()}u.beginPath(),u.roundRect(50,1861,1106,140,70),u.fillStyle="#245672",u.fill(),u.lineWidth=3,u.strokeStyle="#4FA9A6",u.stroke(),u.fillStyle="#FBF1E2",u.font=`600 50px ${hl}`,u.fillText(o.pas,633,1949);let _=u.measureText(o.pas).width;for(let S of[0,27])u.beginPath(),u.moveTo(633-_/2-82+S,1913),u.lineTo(633-_/2-55+S,1931),u.lineTo(633-_/2-82+S,1949),u.fill();Gf.forEach(([S,A,y,D])=>{u.beginPath(),u.roundRect(A,y,D,135,26),u.fillStyle=S===l?"rgba(255,223,166,.9)":"rgba(74,80,170,.62)",u.fill(),u.lineWidth=2,u.strokeStyle="rgba(255,255,255,.12)",u.stroke(),u.fillStyle=S===l?"#1E2158":"#FBF1E2",u.font=`500 58px ${hl}`,u.fillText(S==="<"?"\u232B":S,A+D/2,y+88)}),this.t.needsUpdate=!0}};var ax="ABCDEFGHIJKLNOPQRSWY".split(""),Yf=3*ri;function Ub(){let r=[],t=[],e=[],n=[],s=(c,u)=>{let f=r.length/3,h=c.length;for(let d=0;d<=30;d++){let p=d/30*Math.PI*2,x=Math.cos(p),m=Math.sin(p);c.forEach(([g,v],b)=>{let M=c[Math.max(0,b-1)],T=c[Math.min(h-1,b+1)],E=T[0]-M[0],_=T[1]-M[1],S=Math.hypot(E,_)||1;r.push(x*g,v,m*g),t.push(x*_/S,-E/S,m*_/S),e.push(u)})}for(let d=0;d<30;d++)for(let p=0;p<h-1;p++){let x=f+d*h+p,m=x+1,g=x+h,v=g+1;n.push(x,m,g,g,m,v)}},o=[];for(let c=0;c<=22;c++){let u=(c/22-.5)*Math.PI,f=Math.max(0,Math.cos(u)),h=Math.sin(u);o.push([18*f**(2/3.1),19*Math.sign(h)*Math.abs(h)**(2/3.1)])}s(o,0);for(let c of[-1,1]){let u=[[0,c*18.2],[8.6,c*18.2],[9,c*19],[8.6,c*22.6],[7.6,c*23.2],[0,c*23.2]];c<0&&u.reverse(),s(u,1)}let l=new ko;return l.setAttribute("position",new Ye(r,3)),l.setAttribute("normal",new Ye(t,3)),l.setAttribute("mt",new Ye(e,1)),l.setIndex(n),l}var Zf=class{constructor(){let t=io;this.g=new ir,this.ort=new Ca(new Float32Array(t*4),4),this.dur=new Ca(new Float32Array(t*4),4),this.sol=new Ca(new Float32Array(t),1);let e=document.createElement("canvas");e.width=640,e.height=512;let n=e.getContext("2d");n.fillStyle="#fff",n.textAlign="center",n.font='700 84px ui-serif,"New York","Source Serif 4 Variable",Georgia,serif',ax.forEach((l,c)=>n.fillText(l,(c%5+.5)*128,(c/5|0)*128+92));let i=new Hr(e);i.anisotropy=4;let s=Ub();s.setAttribute("ort",this.ort),s.setAttribute("dur",this.dur),s.setAttribute("sol",this.sol),s.instanceCount=t,this.mat=new Je({transparent:!0,uniforms:{...Qe,atlas:{value:i},gor:{value:0}},vertexShader:`attribute float mt,sol;attribute vec4 ort,dur;varying vec3 vP,vN;varying vec2 vQ;varying float vM,vS;varying vec4 vD;varying vec2 vO;uniform float gor;
        void main(){vec3 w=ort.xyz+position*ort.w;vP=w;vN=normal;vec4 v=viewMatrix*vec4(w,1.),o=viewMatrix*vec4(ort.xyz,1.);vQ=(v.xy-o.xy)/ort.w;vM=mt;vD=dur;vS=sol;float h=dur.w;vO=vec2(mod(h,5.),floor(h/5.+.001));gl_Position=projectionMatrix*v;}`,fragmentShader:`precision highp float;varying vec3 vP,vN;varying vec2 vQ;varying float vM,vS;varying vec4 vD;varying vec2 vO;uniform sampler2D atlas;uniform float gor;${Yr}
        vec3 sr(vec3 c){return pow(c,vec3(2.2));}
        void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vP);float nv=max(0.,dot(N,V));vec3 c;
          if(vM>.5){vec3 b=mix(sr(vec3(.914,.745,.451)),sr(vec3(.557,.353,.133)),smoothstep(.4,-.8,vN.y));vec3 R=reflect(-V,N);c=b*(kutular(vP,R,.3,4)*.8+yanlar(R)*2.+.42*max(vD.x,vD.y)*(1.-nv*.5)+.05+.10*nv);}
          else{float r=clamp(length(vQ-vec2(0.,1.))/26.,0.,1.);
            vec3 acik=mix(sr(vec3(.29,.30,.60)),sr(vec3(.18,.195,.43)),smoothstep(12.,-16.,vQ.y));
            vec3 yan=r<.5?mix(sr(vec3(1.,.906,.65)),sr(vec3(.97,.66,.29)),r*2.):mix(sr(vec3(.97,.66,.29)),sr(vec3(.85,.41,.165)),r*2.-1.);
            vec3 sim=r<.5?mix(sr(vec3(1.,.992,.957)),sr(vec3(1.,.914,.72)),r*2.):mix(sr(vec3(1.,.914,.72)),sr(vec3(.965,.77,.42)),r*2.-1.);
            vec3 pas=mix(sr(vec3(.165,.5,.47)),sr(vec3(.086,.31,.333)),smoothstep(12.,-16.,vQ.y));
            c=acik*(1.+1.2*yumusak(vP,N));c=mix(c,pas,vD.z);c=mix(c,yan*1.25,vD.x);c=mix(c,sim*1.35,vD.y);
            float rb=abs(fract(vQ.y/7.5+.5)-.5)*7.5;c*=1.-.16*smoothstep(.9,.2,rb);c*=.55+.45*smoothstep(0.,.55,nv);c+=(.04+.5*pow(1.-nv,4.))*kutular(vP,reflect(-V,N),.12,4)*.5;
            vec2 q=vQ/vec2(27.,27.)+.5;q.y=1.-q.y;if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){vec2 a=(vO+q)/vec2(5.,4.);float h=texture2D(atlas,vec2(a.x,1.-a.y)).a;vec3 mk=mix(vec3(.6,.62,.93),vec3(.10,.016,.004),max(vD.x,vD.y));mk=mix(mk,vec3(.8,.95,.9),vD.z);c=mix(c,mk,h*smoothstep(.2,.5,nv));}}
          c=mix(c*vec3(.55,.6,.9),c,vS);gl_FragColor=vec4(c,gor);}`}),this.govde=new Ge(s,this.mat),this.govde.frustumCulled=!1,this.govde.renderOrder=5;let a=new ko,o=new Hi(2,2);a.index=o.index,a.setAttribute("position",o.attributes.position),a.setAttribute("ort",this.ort),a.setAttribute("dur",this.dur),a.instanceCount=t,this.hale=new Ge(a,new Je({transparent:!0,depthWrite:!1,blending:Js,blendSrc:yr,blendDst:yr,blendSrcAlpha:Qs,blendDstAlpha:yr,uniforms:{gor:this.mat.uniforms.gor},vertexShader:"attribute vec4 ort,dur;varying vec2 q;varying vec4 d;void main(){q=position.xy;d=dur;vec4 v=viewMatrix*vec4(ort.xyz,1.);v.xy+=q*ort.w*62.;v.z-=ort.w*6.;gl_Position=projectionMatrix*v;}",fragmentShader:"precision highp float;varying vec2 q;varying vec4 d;uniform float gor;void main(){float r=length(q);float g=pow(max(0.,1.-r),2.4);vec3 c=(vec3(1.,.36,.07)*d.x*.42+vec3(1.,.62,.24)*d.y*.60+vec3(.05,.4,.34)*d.z*.10)*g;gl_FragColor=vec4(c*gor,1.);}"})),this.hale.frustumCulled=!1,this.hale.renderOrder=6,this.tel=new Ll(new kn().setAttribute("position",new xi(new Float32Array(387),3)),new Lo({color:9069872,transparent:!0})),this.tel.frustumCulled=!1,this.tel.renderOrder=4,this.g.add(this.tel,this.govde,this.hale),this.g.visible=!1,this.at=0,this.isi=ax.map(()=>({yan:0,sim:0,pas:0})),this._v=new K,this._w=new K}koy({cik:t,gor:e,at:n,telefon:i,rx:s=8.4,rz:a=6.6,cy:o=-1.1,egim:l=.34,buyuk:c=1.62,sr:u=1}){let f=io,h=this._v,d=this._w;if(this.g.visible=e>.002,this.mat.uniforms.gor.value=e,this.tel.material.opacity=e*.8,!this.g.visible){for(let v=0;v<f;v++)Qe.fP.value[v].w=0;return}let p=(v,b)=>.62+(1.04-.62)*v+(1.7-1.04)*b,x=v=>v*v*(3-2*v);for(let v=0;v<f;v++){let b=(v-n)/f,M=b*Math.PI*2,T=(Math.cos(M)+1)/2,E=Math.abs(b-Math.round(b))*f,_=Math.max(0,1-E);h.set(Ir(603)+485*ri*Math.sin(M),Lr(957)-395*ri*Math.cos(M)-_*10*Yf,tn+.05+T*.02).applyMatrix4(i);let S=s*Math.sin(M),A=a*Math.cos(M);d.set(S,o-A*Math.sin(l)-_*.35,A*Math.cos(l)+_*.5);let y=x(Math.min(1,Math.max(0,t*1.55-(1-T)*.55))),D=Math.sin(y*Math.PI);h.lerp(d,y),h.z+=D*2.4,h.y+=D*.5;let L=p(T,_)*Yf,F=(.92+.12*T+.55*_)*Yf*c*u,U=L+(F-L)*y;this.ort.setXYZW(v,h.x,h.y,h.z,U*(e<1?.6+.4*e:1));let V=this.isi[v];this.dur.setXYZW(v,V.yan,V.sim,V.pas,v),this.sol.setX(v,1-(1-(.55+.45*T))*(1-y)),Qe.fP.value[v].set(h.x,h.y,h.z,(V.yan*1+V.sim*1.5)*e*y)}this.ort.needsUpdate=this.dur.needsUpdate=this.sol.needsUpdate=!0;let m=this.tel.geometry.attributes.position,g=x(Math.min(1,Math.max(0,t)));for(let v=0;v<129;v++){let b=v/128*Math.PI*2;h.set(485*ri*1.01*Math.sin(b),Lr(897)-402*ri*Math.cos(b),tn+.03).applyMatrix4(i);let M=a*Math.cos(b);d.set(s*Math.sin(b),o-M*Math.sin(l)+23*Yf*c,M*Math.cos(l)),h.lerp(d,g),m.setXYZ(v,h.x,h.y,h.z)}m.needsUpdate=!0}};var $f=class{constructor(t,e){let n=document.createElement("canvas");this.rt=null,this.n=e,this.u={tR:{value:null},tD:{value:null},dof:{value:0},odak:{value:10},yk:{value:new ne(.1,100)},px:{value:new ne},arka:{value:new K},arkaY:{value:new ne(.5,.5)},kU:{value:new K},kA_:{value:new K},kI:{value:new K},lam:{value:new K}},this.s=new Aa,this.k=new No(-1,1,1,-1,0,1);let i=new Je({uniforms:this.u,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`precision highp float;varying vec2 v;uniform sampler2D tR,tD;uniform float dof,odak;uniform vec2 yk,px;uniform vec3 arka,kU,kA_,kI,lam;uniform vec2 arkaY;
        float der(vec2 q){float d=texture2D(tD,q).r*2.-1.;return 2.*yk.x*yk.y/(yk.y+yk.x-d*(yk.y-yk.x));}
        float coc(float z){return clamp((z-odak)/z*px.y*dof*.075,-px.y*.015,px.y*.015);}
        vec3 al(vec2 q){return min(texture2D(tR,q).rgb,vec3(9.));}
        vec3 ton(vec3 c){float p=max(c.r,max(c.g,c.b));if(p<.76)return c;float d=.24,np=1.-d*d/(p+d-.76);c*=np/p;float g=1.-1./(.15*(p-np)+1.);return mix(c,vec3(np),g);}
        float rnd(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}
        void main(){vec3 c=al(v);
          if(dof>.004){float z0=der(v),c0=abs(coc(z0)),Rm=px.y*.015*dof,R=c0;for(int i=0;i<8;i++){float b=float(i)*.785398;vec2 q=v+vec2(cos(b),sin(b))*Rm*(i%2==0?.45:.9)/px;float z=der(q),k=abs(coc(z));R=max(R,z>z0?min(k,c0*1.6):k);}R=min(R+.6,Rm+.6);vec3 s=c;float w=1.;float a=.6+.9*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));for(int i=1;i<=${e};i++){float r=sqrt(float(i)/${e}.)*R;a+=2.399963;vec2 q=v+vec2(cos(a),sin(a))*r/px;float z=der(q),k=abs(coc(z));if(z>z0)k=min(k,c0*1.6);float g=smoothstep(r-1.6,r+1.6,k+.8);s+=al(q)*g;w+=g;}c=mix(c,s/w,smoothstep(1.6,4.6,c0));}
          vec2 q=(v-arkaY)*vec2(px.x/px.y,1.);float nesne=clamp(texture2D(tR,v).a,0.,1.),bg=smoothstep(odak+3.,odak+46.,der(v));c+=arka*bg*exp(-dot(q,q)*2.4);
          c=ton(max(c,0.));c=mix(c*12.92,1.055*pow(max(c,vec3(1e-6)),vec3(1./2.4))-.055,step(.0031308,c));
          c+=(rnd(gl_FragCoord.xy*.71+3.)+rnd(gl_FragCoord.xy+17.)-1.)*.0105;float gn=px.x/px.y;vec2 w=(v-lam.xy)*vec2(gn,1.)/vec2(max(.85,gn*.62),.95);vec3 kagit=mix(kA_*.62,kA_,smoothstep(0.,.9,v.y))+(kI*1.15+kU*.35)*lam.z*exp(-dot(w,w)*3.2);c=1.-(1.-c)*(1.-kagit*mix(1.,.16,nesne));gl_FragColor=vec4(c,1.);}`});this.s.add(new Ge(new Hi(2,2),i))}boyutla(t,e){this.rt&&this.rt.dispose();let n=this.rt=new Qn(t,e,{type:Ii,samples:4,minFilter:yn,magFilter:yn});n.depthTexture=new Gr(t,e,ar),this.u.tR.value=n.texture,this.u.tD.value=n.depthTexture,this.u.px.value.set(t,e)}ciz(t,e,n){t.info.reset(),t.setRenderTarget(this.rt),t.render(e,n),t.setRenderTarget(null),t.render(this.s,this.k)}},Hc=5;function ox(){return new Je({transparent:!0,depthWrite:!0,blending:Js,blendSrc:Xl,blendDst:ql,blendSrcAlpha:Qs,blendDstAlpha:yr,uniforms:{...Qe,...si,gor:{value:0},tM:{value:Array.from({length:Hc},()=>new Ie)},tP:{value:new Array(Hc).fill(0)},nt:{value:1},eR:{value:new Jt},isik:{value:0},kB:{value:new we},kP:{value:new ne}},vertexShader:"varying vec3 vP;void main(){vec4 p=modelMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`precision highp float;varying vec3 vP;uniform float gor,isik;uniform vec4 kB;uniform vec2 kP;uniform mat4 tM[${Hc}];uniform float tP[${Hc}];uniform int nt;uniform vec3 eR;${Yr}${Wm}
    void main(){vec3 V=normalize(cameraPosition-vP),N=vec3(0.,1.,0.);float uzk=length(cameraPosition-vP);vec4 b=texture2D(puruz,vP.xz*.09),y=texture2D(puruz,vP.xz*.013+.3);N=normalize(N+vec3(b.g-.5,0.,b.r-.5)*.010);vec3 R=reflect(-V,N);float nv=max(.03,dot(N,V)),F=min(.05+.95*pow(1.-nv,5.),.42);
      vec3 L=kC[0]-vP;float d2=dot(L,L);L/=sqrt(d2);float gol=1.;vec3 c=vec3(0.),tas=vec3(0.);float rg=.085+.09*y.b,sac=0.;
      for(int i=0;i<${Hc};i++){if(i>=nt)break;vec3 o=(tM[i]*vec4(vP,1.)).xyz,d=normalize((tM[i]*vec4(R,0.)).xyz),l=normalize((tM[i]*vec4(L,0.)).xyz);
        // the lit screen, mirrored in polished stone: sharp at the foot, softer the further the ray travels
        float t=(${tn.toFixed(3)}-o.z)/d.z;if(t>0.&&d.z<0.){vec2 q=o.xy+d.xy*t;float s=rg*t*1.2+.03;float m=kenar(${(ii.w/2).toFixed(3)},s,abs(q.x))*kenar(${(ii.h/2).toFixed(3)},s,abs(q.y));if(m>.001)c+=(i==0?duvarY(q,s*.8+.05):eR)*m*tP[i]*exp(-t*.075);}
        // shadow of the slab from the key light, soft with distance
        float g=clamp(-o.z/(abs(l.z)<.03?.03*sign(l.z+1e-4):l.z),0.,60.);vec2 h=o.xy+l.xy*g;float s=.10+g*.075;float kal=.45/max(abs(l.x),.05);
        vec2 hq=abs(h)-vec2(${(Cr/2-1.1).toFixed(2)},${(Pr/2-1.1).toFixed(2)});gol*=1.-.94*kenar(0.,s,length(max(hq,0.))+min(max(hq.x,hq.y),0.)-1.1)*step(0.,g);
        vec2 eq=max(abs(o.xy)-vec2(${(Cr/2-1.1).toFixed(2)},${(Pr/2-1.1).toFixed(2)}),0.);vec2 e=vec2(max(length(eq)-.95,0.),max(abs(o.z)-${(so/2-.12).toFixed(2)},0.));gol*=1.-.86*exp(-dot(e,e)*1.5);sac+=tP[i]*max(0.,o.z)*exp(-dot(o.xz*vec2(.12,.10),o.xz*vec2(.12,.10)));}
      if(kB.w>0.){vec2 q=vP.xz-kP;float cs=cos(kB.z),sn=sin(kB.z);q=vec2(cs*q.x-sn*q.y,sn*q.x+cs*q.y);vec2 lk=vec2(cs*L.x-sn*L.z,sn*L.x+cs*L.z)/max(L.y,.25);vec2 h=abs(q)-kB.xy;float dd=length(max(h,0.))+min(max(h.x,h.y),0.);
        vec2 g=abs(q+lk*1.1)-kB.xy;float dg=length(max(g,0.))+min(max(g.x,g.y),0.);gol*=1.-kB.w*(.62*smoothstep(.9,-.35,dd)+.45*smoothstep(1.9,-.9,dg));}
      c*=F*1.1;float u=length(vP.xz);
      float havuz=exp(-dot(vP.xz-vec2(0.,1.),vP.xz-vec2(0.,1.))*.0042);tas+=kR[0]*isik*gol*havuz*(.35+.65*L.y)*(.9+.2*y.b);
      tas+=eR*.055*sac;tas+=.10*fenerMat(vP,N)+.55*lambaMat(vP,N)*(.5+.5*gol);c+=tas*vec3(.094,.059,.040)*(.88+.24*b.b)+F*(fenerAyna(vP,N,V,.3)*.4+lambaAyna(vP,N,V,.62)*.30);
      gl_FragColor=vec4(c*gor,gor*smoothstep(62.,26.,u));}`})}var qm={F:[579,[[36,0,36,50,117.5,58.5,118.5,102,118.5,127.5,119,153.5,119,506,118.5,532,118.5,558,117.5,603.5,36,612,36,661,547,661,554,488,479,488,459,607,265,607,263.5,533.5,263.5,508,263,482,263,367,389,367,402,451,456,451,456,219,402,219,389,312,263,312,263,182.5,263.5,156.5,263.5,130,265,59.5,356,50,356,0]]],R:[673,[[36,0,36,50,117.5,58.5,118.5,102,118.5,127.5,119,153.5,119,506,118.5,532,118.5,558,117.5,603.5,36,612,36,661,347,661,379.5,660,409.5,657.5,437.5,653,463,646.5,487,638.5,508.5,628.5,527.5,616.5,547,600.5,563,583,575,563.5,584,542,589,518.5,591,493,588.5,466.5,581.5,441,569.5,416.5,557,399,541,383,522,368,499,355,478,346,454.5,338,428.5,332,415.5,330.5,427.5,328.5,452,323,473.5,315.5,492,306,508,294.5,521.5,281,533,265.5,542.5,247.5,550.5,227.5,557,205.5,563,181,588.5,58.5,665,50,665,0,622,-9,602.5,-11.5,592,-12.5,580.5,-13,567,-13,539.5,-12,515.5,-8,494,-2,476,6.5,457,23,443,46.5,435,77,410,207,405,229.5,399,248.5,391,264.5,381.5,277.5,370,288,357,295.5,341.5,301,323,304,302,305,261,305,261,182.5,261.5,156.5,261.5,130,263,59,346,50,346,0],[263,608,261.5,532.5,261.5,507,261,480.5,261,357,312,357,343.5,359,371,365,393.5,374.5,412,387.5,426.5,403,437.5,421,445,441,449.5,462.5,451,485,449,513.5,443,538.5,432.5,559.5,418,577,399.5,590.5,377,600.5,350,606,319,608]]],S:[532,[[246,-17,218,-16,190,-13.5,161.5,-9.5,133,-3.5,105.5,4,80.5,13,57,23,36,35,42,181,125,181,145,59,151.5,56,168.5,50,186,45,204,41.5,224,39.5,245,39,269.5,40.5,292,45,311.5,52,328.5,62,342.5,74,354,88.5,362.5,105,367.5,123,369,143,368,160.5,364.5,176.5,358.5,190,350.5,202,339.5,213.5,326.5,224,311,234,292.5,243.5,229,272,202,284.5,177,297.5,153.5,311.5,132.5,326,113.5,341.5,96.5,358.5,82,376.5,70,395.5,60.5,416,53.5,438.5,49.5,462.5,48,488,50,517,55.5,543.5,65,568,78.5,590.5,95,610.5,115,628,137.5,643.5,163,656,185.5,664.5,209,670.5,234.5,675.5,261,678,289,679,314.5,678,340,675.5,364,671.5,388,665.5,411,658,432,649.5,452,639.5,470,628,462,490,381,490,361,607,338,615.5,314,620.5,289,622,269,620.5,250,617,232,610.5,216,601.5,202,590.5,190.5,577,182,561.5,176.5,543.5,175,524,176.5,506.5,180.5,491,187,476.5,196,463.5,207,451,220.5,440,236,429.5,254,419.5,274,410,343,380,366,369,387,357.5,405.5,346,422.5,334,446.5,313,466,291,480.5,267,488.5,247.5,494.5,227,498,204,499,180,497,151.5,491.5,124.5,482,99.5,469,76.5,452.5,55.5,432.5,37,409,21,382.5,7.5,359,-1.5,333.5,-8,306,-13,277,-16]]],T:[624,[[148,0,148,50,238.5,59.5,239.5,102,239.5,127.5,240,153.5,240,506,239.5,532,239.5,558,238.5,607,115,607,95,478,20,478,25,661,600,661,604,478,529,478,510,607,386,607,384.5,533.5,384.5,508,384,482,384,181,384.5,155,384.5,129.5,386,59.5,477,50,477,0]]],a:[524,[[167,-14,140,-12,115.5,-6,93,4.5,73,18.5,56.5,36.5,44.5,58,37.5,83.5,35,112,36.5,134,41.5,155,50,174.5,63,193,81,210.5,105,227.5,122.5,237,142.5,246.5,165.5,255.5,191.5,264,273.5,287,291,291.5,308,296.5,308,329,307,357.5,304.5,381,300,400,293.5,415,284.5,426.5,273.5,435,259.5,440.5,243,444,223,445,210.5,444.5,187,442.5,173.5,367,166,347,155.5,332,142.5,321.5,127.5,315,111,313,95.5,314.5,82,318.5,70.5,325.5,61.5,335,54.5,347,50,361,55,384,64,405.5,77,424.5,94,442.5,114.5,458,134.5,469.5,157,478.5,181.5,486,208.5,491,237.5,494,269,495,298,494,324,490.5,347.5,484.5,367.5,476.5,390.5,461.5,408.5,442,422.5,417.5,430,395.5,435.5,371,439,343,440,312,440,91,441,79,443.5,69,447.5,61.5,453,56,459.5,53,467,52,473.5,52.5,479,54.5,484.5,57.5,489.5,62,500,74,525,55,512,32.5,497,15,480.5,2.5,461.5,-6,439.5,-11.5,415,-13,385.5,-10,360,-1.5,339.5,13,324,32.5,313.5,56,312.5,61.5,287.5,37.5,272.5,24,258,12.5,242.5,3,226.5,-4.5,209,-10,189,-13],[308,255,254,237,232.5,229,214,220,199.5,209.5,188,198,178.5,186,172,173.5,167.5,160,165,146,164,131,166,109,172.5,91.5,183.5,78.5,197.5,69.5,213.5,64,231,62,241.5,62.5,251.5,64,261.5,67,272,71,283.5,77,296,84.5,308,92.5]]],b:[599,[[29,0,29,43,90,54,91,88.5,91,637,23,646,23,686,212,731,227,721,223,580,223,427,234,438.5,252,454,270.5,467,289.5,477,309,485,329,490.5,350,494,371,495,397.5,493,422.5,488,446.5,479,469,466.5,490,450.5,508.5,431,525,408.5,539,382,547,362.5,553.5,342,558.5,319.5,562,296,564.5,270.5,565,244,564,218.5,562,193.5,558,170.5,552,148,545,127,536,107,523.5,85,510,65,494.5,47,477.5,31,459,17.5,434.5,3.5,409,-6,382,-12,354,-14,332.5,-13,312,-9.5,292,-4,273,4,255.5,15,238.5,29,220,49,206,-13],[226,377,226,99.5,228.5,97,244,84,265,71,287,63.5,310,61,330.5,63,349.5,69.5,367,80.5,382.5,96,395.5,115.5,406.5,140,413,161.5,417.5,185,420,211.5,421,240,420,269,417.5,295.5,413.5,319,407.5,340,400,358.5,391,374.5,375,393.5,356.5,407,336,415.5,313,418,297.5,416.5,282,412,266.5,405,251,395.5,235.5,384.5]]],c:[505,[[280,-14,251,-13,223,-9,197,-3,172.5,5,149.5,16,128.5,29,109,44,92,61.5,77,80.5,64,102,53,125.5,45,150.5,39,177,35,205.5,34,236,35,263,37.5,288.5,42.5,312.5,48.5,335.5,57,356.5,67,376.5,81,398.5,97.5,418,115.5,436,135.5,451,157.5,464.5,181,475.5,205.5,484,231.5,490,258,494,286,495,311,494,334.5,490.5,357,484.5,378,476,403.5,462,426,445,445,425.5,460,403.5,470,380,475,355,469.5,340,462.5,327.5,453.5,318.5,443,312,430,308.5,415,307,397.5,309,381.5,315,368,325.5,357,340.5,349.5,361,345,387,334.5,443,319.5,444.5,305,445,283.5,443,262.5,436,242,425,223.5,409,207.5,388.5,194,363,186,340.5,180.5,315.5,177,287,176,256,177,226,181,198.5,187,174,195.5,152,210,127,227.5,106.5,248.5,91,271.5,80,296.5,73,323,71,338.5,71.5,354,73.5,368.5,76.5,382.5,81,396.5,87,409.5,94.5,422.5,104,435,115,447,128,478,103,464,79,448,57.5,430.5,39,411,23,389.5,10,366,-.5,340,-8,311.5,-12.5]]],d:[585,[[235,-14,207,-12,180,-6.5,155,2.5,131.5,15.5,110,32,91,51.5,74,74.5,60,101,50.5,124.5,43.5,149.5,38,176.5,35,205.5,34,236,35,262,37.5,287,41.5,310.5,47.5,333,55,354,64.5,374,77.5,396,92,416,108,434,125.5,450,144.5,463.5,170,477.5,196,487,223.5,493,252,495,272.5,494,291.5,491,309,486,325.5,479,341,469.5,356.5,458,371,444,376,438.5,376,636,301,646,301,686,495,731,510,721,506,580,506,54,565,43,565,0,383,-11,375,50.5,370.5,45,354.5,29,337.5,15.5,319.5,5,300.5,-3.5,280,-9.5,258.5,-13],[371,387,369,389,351,402.5,333,411.5,314.5,417,295,419,273.5,417,254,410.5,235.5,399.5,219,384,205,364.5,193.5,340,186.5,318.5,182,294.5,179,267.5,178,238,179,210,181.5,185,186,161.5,192.5,141,203.5,117,217,97.5,233.5,82.5,252,71.5,271.5,65,293,63,316.5,65.5,338,73,357.5,85,371,97]]],e:[518,[[282,-14,253.5,-13,226.5,-9.5,200.5,-3.5,176,4.5,153,15,131.5,27.5,112,42.5,94.5,59.5,79,78.5,65.5,99.5,56,118.5,48,139,42,161,37.5,184.5,35,209,34,235,35,261.5,37.5,286.5,42,310.5,48,333,56,354,66,374,79.5,396,95.5,416,113,434,132,450,153.5,463.5,176,475,200,483.5,224.5,490,250.5,493.5,277,495,307.5,493.5,336,488.5,362,480.5,386,469,407.5,455,427,438,443.5,419,457.5,397,468.5,373,476.5,347.5,481.5,319.5,483,290,483,279.5,482.5,270,480.5,252.5,479,244,477,236,176.5,236,177,224,181,197,187,173,195.5,151.5,210,127,228.5,106.5,250,91,274,80,300,73,328,71,354,72.5,378,77,400,85,420,96,438.5,110.5,456,128,486,103,471.5,79.5,455,58.5,437.5,39.5,418,23.5,396,10,372,-.5,352,-6.5,330.5,-10.5,307,-13],[177,285,292,285,314.5,286.5,331.5,291.5,342.5,299.5,349.5,311,353.5,325.5,355,344,354,366,350.5,385,345,401.5,337.5,415,328,426,317,434.5,304.5,440.5,291,444,276,445,259.5,443,243.5,437,228,427,213.5,412.5,201,392.5,190.5,367.5,184,345,179.5,318]]],f:[359,[[32,0,32,43,94,55,95,93.5,95,116.5,96,163.5,96,417,26,417,26,472,99,481.5,102,505,106.5,534,112,560,119,584,127.5,606,138,626.5,150.5,645.5,165,664,182,681,205,700,229.5,715,255.5,726.5,282.5,734.5,309.5,739.5,336,741,362,739.5,386,734,408,725.5,426.5,713,440,696,448,675,446,659,440,645,430,632.5,416.5,623,400,617,380,615,365,616.5,350.5,621,337,628,323.5,639,310,654,296,673,281.5,689,275,682.5,266,671,258.5,659,252,646.5,246,633.5,241,620,237,604.5,234,588,231.5,569.5,230,548,229.5,524.5,229.5,504.5,230,481,347,481,347,417,232,417,232,163.5,233,116.5,233,93.5,234,58.5,315,43,315,0]]],g:[535,[[214,-231,181,-230,151,-227,125,-222,102,-215,76.5,-203,56,-189,41,-173,30.5,-155,24,-136.5,22,-117,23.5,-99.5,28,-83,36,-67.5,47,-53,62,-39.5,80.5,-27,102.5,-15.5,121.5,-8,103.5,-1.5,84.5,10,69.5,23.5,58.5,39.5,52,58,50,79,52.5,100,59.5,121,71,142,83,157.5,98,173.5,116,189.5,125.5,197,113.5,203,95.5,216,80,231,67,248,57,267,50,287.5,45.5,309.5,44,333,45.5,356.5,50,378,57,398.5,67,417.5,80,435,95.5,450,113.5,463.5,134.5,474.5,158,483.5,184,490,213,493.5,244,495,268.5,494.5,291.5,492,312.5,488.5,332,483.5,350,477,366.5,469,381.5,460,393.5,450.5,505,497,521,487,521,414,423.5,414,428,405.5,435,389,440,371,443,352.5,444,333,442.5,309.5,438.5,288,431,267.5,421,248.5,408,231.5,392.5,216,374.5,203,353.5,192,330,183.5,304,177,275,173.5,244,172,213,173.5,184,177,160,183,155.5,177.5,149.5,168,145.5,158.5,143,148.5,142,138,143.5,123.5,149,111.5,157.5,102.5,170,96,186,92.5,206,91,321,91,354.5,90,384,87,410.5,81.5,433,74,458.5,61,479,45,494,26,504.5,4,511,-20,513,-46,511,-69.5,504,-92.5,493,-115,477.5,-136.5,458.5,-156,435,-174.5,415,-187,392.5,-198,368,-208,341.5,-216,318.5,-221.5,294.5,-225.5,269,-228.5,242,-230.5],[153.5,-18,142,-30,135.5,-39,130,-48,126,-57.5,123,-67.5,121.5,-79,121,-91,122.5,-108,127,-123.5,134,-137.5,144,-149.5,157.5,-159,174,-166.5,193.5,-172,216.5,-175,243,-176,269.5,-175.5,293,-173,314.5,-170,333.5,-165,355,-157,372.5,-147,386,-135,395.5,-122,401,-107.5,403,-92,401,-72,394,-55,383,-40.5,366.5,-29.5,344,-23,315,-21,195,-21,179.5,-20.5,165,-19.5],[243,214,259.5,215.5,274,221,287,229.5,298,241,307,255.5,314,272,319,291,322,312,323,335,322,358,319,379,314,397.5,307,414,298.5,427.5,288,438,275.5,446,261.5,450.5,245,452,229.5,450.5,215.5,445.5,203,437.5,192,426.5,183,413,175.5,396.5,170,377.5,167,356.5,166,333,167,310,170,289,175,270.5,182,254,190.5,240.5,201,229,213,220.5,227,215.5]]],h:[612,[[29,0,29,43,89.5,55.5,90,86,90,112,91,164.5,91,636,23,646,23,686,212,731,227,721,223,580,223,409,244,430.5,263.5,448,283.5,462.5,303.5,474.5,324.5,483.5,346,490,367.5,493.5,390,495,415,493.5,438,488,459,479.5,477,467.5,493,452,504.5,436.5,513.5,418,521,397.5,526,374,529,347.5,530,319,530,163.5,531,111,531,85,531.5,54.5,588,43,588,0,335,0,335,43,393.5,55,394,85,394,111,395,163.5,395,308,393.5,341.5,389,367,381,385,369.5,396.5,353,403.5,332,406,318.5,405,305,402,291,397.5,277,391,262.5,382.5,248,372,233,359.5,226,353,226,164.5,227,112,227,86,227.5,54.5,282,43,282,0]]],i:[311,[[32,0,32,43,91.5,55,92,86,92,112,93,164.5,93,305.5,92,344,90,383,23,392,23,430,215,495,232,485,229,342,229,164.5,230,112,230,86,230.5,54.5,286,43,286,0],[157,576,136,578.5,117.5,585.5,101,597,88,612.5,80.5,630.5,78,651,80.5,671,88,689,101,704,117.5,715.5,136,722.5,157,725,177.5,722.5,196,715.5,212.5,704,225.5,689,233.5,671,236,651,233.5,630.5,225.5,612.5,212.5,597,196,585.5,177.5,578.5]]],k:[582,[[26,0,26,43,90,56,90,81,91,120,91,636,23,646,23,686,215,731,230,721,226,580,226,259.5,304,338,391,424,316,438,316,481,554,481,554,438,463,425,367,332.5,516,58,581,43,581,0,398,0,273,242,226,196.5,226,121,227,82,227,63.5,227.5,55,290,43,290,0]]],l:[315,[[26,0,26,43,89,55.5,90,93.5,90,116.5,91,163.5,91,636,23,646,23,686,215,731,230,721,226,580,226,163.5,227,116.5,227,93.5,228,55,291,43,291,0]]],m:[905,[[32,0,32,43,92.5,55.5,93,86,93,112,94,164.5,94,298,93,323.5,93,335.5,91,383,24,392,24,430,203,495,219,485,226,408.5,243,427,261.5,444.5,281,459.5,301,472,322,482,343.5,489,365.5,493.5,388,495,414.5,493.5,438.5,488,459,479.5,477.5,467.5,492.5,452,503,436.5,511.5,418,516.5,404,520.5,409.5,540.5,431.5,560,449.5,579.5,464.5,599.5,476,620,484.5,641,490.5,662,494,684,495,711,493.5,735,488,756,479.5,774,467.5,789.5,452,800,436.5,808.5,418,815.5,397.5,820,374,823,347.5,824,319,824,163.5,825,111,825,85,825.5,55,882,43,882,0,633,0,633,43,689.5,55.5,690,85,690,111,691,163.5,691,304,689.5,340,684.5,367.5,676,385.5,663.5,397,646.5,403.5,625,406,611,405,597,402.5,583,398,569,392,555,384,541,374.5,527,363,524.5,360.5,526,347.5,527,319,527,163.5,528,111,528,85,528.5,54.5,583,43,583,0,333,0,333,43,392.5,55.5,393,85,393,111,394,163.5,394,303,392.5,337,387.5,364,379.5,383,367.5,396,350,403.5,328,406,313.5,405,298.5,402,284,397,269.5,390,255,381.5,241,371.5,229,361.5,229,164.5,230,112,230,86,230.5,54.5,285,43,285,0]]],n:[613,[[32,0,32,43,92.5,55.5,93,86,93,112,94,164.5,94,298,93,323.5,93,335.5,91,383,24,392,24,430,203,495,219,485,225.5,409.5,249,434,268.5,450.5,288.5,464,308.5,475.5,329,484,350,490,371,494,392,495,417,493.5,439.5,488,460,479.5,478,467.5,494,452,505.5,436.5,514.5,418,522,397.5,527,374,530,347.5,531,319,531,163.5,532,111,532,85,532.5,54.5,589,43,589,0,335,0,335,43,394.5,55.5,395,85,395,111,396,163.5,396,308,394.5,341.5,389.5,367,381,385,369,396.5,352,403.5,331,406,318,405,304.5,402.5,290,398,275.5,392,260.5,384,245.5,374.5,230.5,363,229,361.5,229,164.5,230,112,230,86,230.5,54.5,285,43,285,0]]],o:[560,[[280,-14,252,-13,225,-9,199.5,-3,175.5,5.5,152.5,16.5,131.5,30,112,45.5,94.5,63,79,83,65.5,105,56,125,48,146,42,168,37.5,191,35,215.5,34,241,35,266.5,37.5,291,42.5,314.5,49,336.5,57.5,357.5,67.5,377,82,398.5,98,418.5,116,436,135.5,451,157,464.5,180,475.5,203.5,484,228,490,253.5,494,280,495,306.5,494,332,490,356.5,484,380,475.5,403,464.5,424.5,451,444,436,462,418.5,478,398.5,492.5,377,502.5,357.5,511,336.5,517.5,314.5,522.5,291,525,266.5,526,241,525,215.5,522.5,190.5,518,167.5,512,145,504,124.5,494,104.5,480.5,82.5,464.5,63,447,45,428,30,406.5,16.5,383.5,5.5,359.5,-3,334.5,-9,308,-13],[280,35,301,37.5,319,45,335,57,348.5,74,360,96.5,369,124,374.5,148,378,175.5,380.5,205.5,381,239,380.5,266.5,379,291.5,376.5,315,373.5,336,369,355,360,382.5,348.5,405,335,422.5,319,435,301,442.5,280,445,259,442.5,240.5,435,224.5,422.5,210.5,405,199.5,382.5,190.5,355,186.5,336,183,315,181,291.5,179.5,266.5,179,239,179.5,205.5,182,175.5,185.5,148,190.5,124,199.5,96.5,210.5,74,224.5,57,240.5,45,259,37.5]]],p:[602,[[31,-231,31,-188,94,-175.5,95,-127,95,-102.5,96,-56,96,298,95,323.5,95,335.5,93,383,26,392,26,430,204,495,220,486,225.5,425.5,234.5,435,252.5,451,271,464.5,290.5,475.5,310.5,484,331,490,352.5,494,374,495,400.5,493,425.5,488,449.5,478.5,472,466,493,450,511.5,430,528,407,542,380.5,550,361,556.5,340,561.5,317.5,565,294,567.5,268.5,568,242,567,216.5,565,191.5,561,168.5,555,146,548,125.5,539,105.5,526.5,83.5,513,63.5,497.5,46,481,30.5,462.5,17,438,3.5,412.5,-6,385.5,-12,357,-14,335.5,-13,315,-9.5,296,-4,277.5,4,260,14.5,243.5,27.5,229,42,229,-55,230,-101.5,230,-126,231,-173,304,-188,304,-231],[232,379.5,232,96,245.5,84,266,71,288,63.5,312,61,332.5,63,352,69.5,369.5,80,385.5,95,398.5,114.5,409.5,138.5,416,159.5,420.5,183,423,209.5,424,238,423,267,420.5,293.5,416.5,317.5,411,338.5,403.5,357.5,394.5,373.5,378.5,393,360.5,407,340,415,317,418,301,416.5,285,412,269.5,405,254,395.5,238.5,384.5]]],q:[575,[[301,-231,301,-188,374.5,-173,376,-66.5,376,52,370,45,353.5,29,336,15.5,318,5,299,-3.5,279,-9.5,257.5,-13,235,-14,207,-12,180,-6.5,155,2.5,131.5,15.5,110,32,91,51.5,74,74.5,60,100.5,50.5,123.5,43.5,148.5,38,175.5,35,204.5,34,235,35,261.5,37.5,286.5,41.5,310.5,47.5,333,55,354,64,374,77,396,91.5,416,107.5,434,125,450,144.5,463.5,165,475,186.5,483.5,208.5,490,231.5,493.5,255,495,273.5,494,291,491,308.5,486.5,325.5,479.5,342,470.5,358,459,374,445,385,433.5,486,495,511,485,508,350,508,-66.5,509,-113.5,509,-137,510,-176,569,-188,569,-231],[373,390.5,372,391.5,352,404,333,412.5,314,417.5,296,419,274,417,254,410.5,235.5,399.5,219,384,205,364,193.5,339.5,186.5,318,182,293.5,179,266.5,178,237,179,209,181.5,184,186,160.5,192.5,140,203.5,116,217,97,233.5,82,252,71.5,271.5,65,293,63,316.5,65.5,338,73,357.5,85,373,99]]],r:[452,[[32,0,32,43,92.5,55,93,86,93,112,94,164.5,94,298.5,93,324.5,93,336,91,383,24,392,24,430,203,495,219,485,228.5,365.5,238.5,390,248,409.5,259,427.5,275,448,292,465,310.5,478,329.5,487.5,348.5,493,367,495,385.5,493.5,403,488,419,479.5,432.5,467.5,442.5,452,449,433,446.5,410,440,391,430,375,416.5,363.5,400.5,356.5,382,354,368.5,355,355.5,358.5,343.5,364,332,372,320.5,382,309,394,301.5,403,283.5,385,266,361.5,254.5,342,244,321.5,235.5,299.5,229,279,229,164.5,230,112,230,86,230.5,59,311,43,311,0]]],s:[448,[[203,-14,172.5,-13,143.5,-9.5,116,-3.5,89.5,5,63,15.5,37,29,37,148,110,148,127,53,141.5,47,161,41.5,182,38,204,37,224,38,242,40.5,257.5,44.5,270.5,50.5,281.5,57.5,290,66.5,296,77,300,88.5,301,102,299,118.5,292.5,133,281.5,146,265,157.5,242.5,168,213,178,162,194,138.5,203.5,117,214,97.5,226.5,80.5,240.5,66.5,256.5,55.5,274,47.5,293.5,42.5,315.5,41,339,43.5,367,51,393,64,417.5,77,434.5,92.5,449.5,110.5,462.5,131,474,154.5,483,180,490,208.5,493.5,239,495,267,494,293.5,490.5,318.5,485,343,477,367,467,391,455,385,347,314,347,295,432.5,289.5,435,273.5,439.5,255.5,442,236,443,212.5,441.5,192.5,436,176.5,427.5,164.5,415.5,157.5,401,155,383,157,367.5,163,353.5,172.5,342,188,331.5,210.5,320.5,241,310,284,297,314.5,286,340.5,273.5,362.5,259.5,380.5,244,394.5,227,405.5,208.5,413,188.5,417.5,167,419,144,417.5,121,412.5,99,404.5,79,393.5,60.5,379.5,44,362.5,29,342.5,16.5,320,5.5,300,-1.5,278,-7,255,-11,230,-13]]],t:[348,[[216.5,481,331,481,331,417,216,417,216,127,217.5,105,222.5,87.5,230.5,74.5,241,65.5,254,60,269,58,279,58.5,288.5,60.5,297.5,64,307,68.5,316.5,74,327,81,351,57,341.5,42.5,331,29.5,318.5,18,305,8,289.5,0,273,-6,255,-10.5,235,-13,214,-14,184.5,-12,158.5,-6,135.5,3.5,116,17,100.5,35,89,57.5,82.5,84.5,80,116,80,147,81,176.5,81,417,10,417,10,472,89,482,132,620,220,620]]],u:[599,[[217,-14,193,-12.5,170.5,-7.5,150.5,.5,132.5,12,116.5,26.5,105,41.5,96,60,88.5,81.5,83.5,106.5,80.5,134.5,80,166,83,411.5,21,425,21,465,207,489,220,479,215,342,215,168,217,136.5,222.5,112,231.5,94.5,244,83,259.5,76.5,278,74,292.5,75,307.5,78.5,322.5,84.5,337.5,92.5,352.5,102,367,113.5,382,127,385,412,325,425,325,463,507,489,521,479,518,342,518,55,575,43,575,0,391,-10,384.5,78,373.5,64,354,43.5,333.5,26,312,11.5,289.5,.5,266,-7.5,242,-12.5]]],v:[520,[[226,-3,46,428,-5,438,-5,481,266,481,266,438,194.5,425.5,298,148.5,392,425.5,324,438,324,481,513,481,513,438,455,426.5,292,-3]]],w:[781,[[203,-3,44,430,-5,438,-5,481,247,481,247,438,182.5,429,269,156.5,364.5,428.5,301,438,301,481,538,481,538,438,476.5,428,569,161,654,428,591,438,591,481,774,481,774,438,718.5,428,567,-3,505,-3,385,329.5,265,-3]]],y:[527,[[100,-241,83,-240,67,-237,51.5,-231.5,37.5,-224.5,25.5,-215.5,15.5,-205.5,8,-194,2.5,-182,0,-169,6,-151,15.5,-136,28.5,-125,44,-117,60.5,-112.5,78,-111,91.5,-112,105,-115,119,-119.5,133,-127,146.5,-138.5,160,-154,166.5,-163,173,-156.5,187,-140,200.5,-122.5,212.5,-103,223.5,-82.5,233,-61,241,-38,242.5,-34.5,49,431,0,439,0,481,270,481,270,439,195.5,428,303,135.5,357,287,406,427,334,439,334,481,525,481,525,439,468,428.5,293,-27,271.5,-80,260.5,-104,249.5,-126,238.5,-146,224.5,-168.5,209.5,-188,194,-204,178,-217.5,154.5,-230.5,128.5,-238.5]]],z:[462,[[22,0,22,38,283.5,436,126,436,99,325,28,329,36,481,432,481,432,443,176,45,343,45,372,166,444,166,434,0]]],\u00EA:[518,[[282,-14,253.5,-13,226.5,-9.5,200.5,-3.5,176,4.5,153,15,131.5,27.5,112,42.5,94.5,59.5,79,78.5,65.5,99.5,56,118.5,48,139,42,161,37.5,184.5,35,209,34,235,35,261.5,37.5,286.5,42,310.5,48,333,56,354,66,374,79.5,396,95.5,416,113,434,132,450,153.5,463.5,176,475,200,483.5,224.5,490,250.5,493.5,277,495,307.5,493.5,336,488.5,362,480.5,386,469,407.5,455,427,438,443.5,419,457.5,397,468.5,373,476.5,347.5,481.5,319.5,483,290,483,279.5,482.5,270,480.5,252.5,479,244,477,236,176.5,236,177,224,181,197,187,173,195.5,151.5,210,127,228.5,106.5,250,91,274,80,300,73,328,71,354,72.5,378,77,400,85,420,96,438.5,110.5,456,128,486,103,471.5,79.5,455,58.5,437.5,39.5,418,23.5,396,10,372,-.5,352,-6.5,330.5,-10.5,307,-13],[177,285,292,285,314.5,286.5,331.5,291.5,342.5,299.5,349.5,311,353.5,325.5,355,344,354,366,350.5,385,345,401.5,337.5,415,328,426,317,434.5,304.5,440.5,291,444,276,445,259.5,443,243.5,437,228,427,213.5,412.5,201,392.5,190.5,367.5,184,345,179.5,318],[405,545,278,650.5,151,545,120,575,251,750,305,750,436,575]]],\u00ED:[311,[[32,0,32,43,91.5,55,92,86,92,112,93,164.5,93,305.5,92,344,90,383,23,392,23,430,215,495,232,485,229,342,229,164.5,230,112,230,86,230.5,54.5,286,43,286,0],[88,581,118.5,631.5,136.5,660,146.5,676.5,158,694.5,170,715,182,733,193,747.5,204,758,215,765,227.5,769.5,241,771,252.5,769.5,264,765,274.5,758,283,748,288.5,735.5,290,720,288.5,708,284,696,276.5,684.5,266,672.5,252.5,659.5,219.5,632.5,204,620.5,123,555]]],\u00F1:[613,[[32,0,32,43,92.5,55.5,93,86,93,112,94,164.5,94,298,93,323.5,93,335.5,91,383,24,392,24,430,203,495,219,485,225.5,409.5,249,434,268.5,450.5,288.5,464,308.5,475.5,329,484,350,490,371,494,392,495,417,493.5,439.5,488,460,479.5,478,467.5,494,452,505.5,436.5,514.5,418,522,397.5,527,374,530,347.5,531,319,531,163.5,532,111,532,85,532.5,54.5,589,43,589,0,335,0,335,43,394.5,55.5,395,85,395,111,396,163.5,396,308,394.5,341.5,389.5,367,381,385,369,396.5,352,403.5,331,406,318,405,304.5,402.5,290,398,275.5,392,260.5,384,245.5,374.5,230.5,363,229,361.5,229,164.5,230,112,230,86,230.5,54.5,285,43,285,0],[149,585,154,617.5,162,645.5,171.5,669,184,688.5,203.5,707.5,226,719,252,723,267,722,280.5,719,293,714.5,304.5,708.5,315,701.5,357,669,367.5,662.5,378.5,658.5,390,657,403.5,659,415,665,425.5,674.5,434.5,687.5,442.5,704,449,723,487,711,481.5,679,474,651.5,464,627.5,452,608,433,588.5,411,577,386,573,371,574,357.5,577,344.5,581.5,332.5,587.5,321,594,310,601,290.5,618,280,626,269,632.5,257.5,636.5,245,638,232.5,636,221,630,211,620.5,202,607.5,194,591.5,187,573]]],\u00FC:[599,[[217,-14,193,-12.5,170.5,-7.5,150.5,.5,132.5,12,116.5,26.5,105,41.5,96,60,88.5,81.5,83.5,106.5,80.5,134.5,80,166,83,411.5,21,425,21,465,207,489,220,479,215,342,215,168,217,136.5,222.5,112,231.5,94.5,244,83,259.5,76.5,278,74,292.5,75,307.5,78.5,322.5,84.5,337.5,92.5,352.5,102,367,113.5,382,127,385,412,325,425,325,463,507,489,521,479,518,342,518,55,575,43,575,0,391,-10,384.5,78,373.5,64,354,43.5,333.5,26,312,11.5,289.5,.5,266,-7.5,242,-12.5],[187,582,169,584,152.5,590,137.5,600,125.5,613.5,118.5,630,116,650,118.5,668.5,125.5,685,137.5,698.5,152.5,709,169,715,187,717,205.5,715,222,709,237,698.5,248.5,685,255.5,668.5,258,650,255.5,630,248.5,613.5,237,600,222,590,205.5,584],[407,582,389,584,372.5,590,357.5,600,345.5,613.5,338.5,630,336,650,338.5,668.5,345.5,685,357.5,698.5,372.5,709,389,715,407,717,425.5,715,442,709,457,698.5,468.5,685,475.5,668.5,478,650,475.5,630,468.5,613.5,457,600,442,590,425.5,584]]],\u011F:[535,[[214,-231,181,-230,151,-227,125,-222,102,-215,76.5,-203,56,-189,41,-173,30.5,-155,24,-136.5,22,-117,23.5,-99.5,28,-83,36,-67.5,47,-53,62,-39.5,80.5,-27,102.5,-15.5,121.5,-8,103.5,-1.5,84.5,10,69.5,23.5,58.5,39.5,52,58,50,79,52.5,100,59.5,121,71,142,83,157.5,98,173.5,116,189.5,125.5,197,113.5,203,95.5,216,80,231,67,248,57,267,50,287.5,45.5,309.5,44,333,45.5,356.5,50,378,57,398.5,67,417.5,80,435,95.5,450,113.5,463.5,134.5,474.5,158,483.5,184,490,213,493.5,244,495,268.5,494.5,291.5,492,312.5,488.5,332,483.5,350,477,366.5,469,381.5,460,393.5,450.5,505,497,521,487,521,414,423.5,414,428,405.5,435,389,440,371,443,352.5,444,333,442.5,309.5,438.5,288,431,267.5,421,248.5,408,231.5,392.5,216,374.5,203,353.5,192,330,183.5,304,177,275,173.5,244,172,213,173.5,184,177,160,183,155.5,177.5,149.5,168,145.5,158.5,143,148.5,142,138,143.5,123.5,149,111.5,157.5,102.5,170,96,186,92.5,206,91,321,91,354.5,90,384,87,410.5,81.5,433,74,458.5,61,479,45,494,26,504.5,4,511,-20,513,-46,511,-69.5,504,-92.5,493,-115,477.5,-136.5,458.5,-156,435,-174.5,415,-187,392.5,-198,368,-208,341.5,-216,318.5,-221.5,294.5,-225.5,269,-228.5,242,-230.5],[153.5,-18,142,-30,135.5,-39,130,-48,126,-57.5,123,-67.5,121.5,-79,121,-91,122.5,-108,127,-123.5,134,-137.5,144,-149.5,157.5,-159,174,-166.5,193.5,-172,216.5,-175,243,-176,269.5,-175.5,293,-173,314.5,-170,333.5,-165,355,-157,372.5,-147,386,-135,395.5,-122,401,-107.5,403,-92,401,-72,394,-55,383,-40.5,366.5,-29.5,344,-23,315,-21,195,-21,179.5,-20.5,165,-19.5],[243,214,259.5,215.5,274,221,287,229.5,298,241,307,255.5,314,272,319,291,322,312,323,335,322,358,319,379,314,397.5,307,414,298.5,427.5,288,438,275.5,446,261.5,450.5,245,452,229.5,450.5,215.5,445.5,203,437.5,192,426.5,183,413,175.5,396.5,170,377.5,167,356.5,166,333,167,310,170,289,175,270.5,182,254,190.5,240.5,201,229,213,220.5,227,215.5],[111,723,153,736,165,712,179.5,691,196.5,672.5,217,658.5,241,650,269,647,297.5,650,322,658.5,342.5,673,359.5,691.5,373.5,712.5,385,736,427,723,425,705,421,687,415,668.5,407.5,651,397.5,634.5,386,619,372.5,605,356.5,593,338.5,583,318,575,295,570.5,269,569,243.5,570.5,220.5,575,200,583,182,593,166,605,152,619,140.5,634.5,130.5,651,123,668.5,117,687,113,705]]]};var Bb='"Source Serif 4 Variable"',lx=document.createElement("canvas").getContext("2d"),Ym=new Map;function zb(r){lx.font=`640 200px ${Bb}`;let t=n=>lx.measureText(n).width*5,e=0;return[...r].map((n,i)=>{let s=qm[n]||qm.n;i&&(e+=t(r[i-1]+n)-t(r[i-1])-t(n));let a=e;return e+=s[0],[s,a]}).concat([[null,e]])}function Vb(r){if(Ym.has(r))return Ym.get(r);let t=zb(r),e=t.pop()[1],n=[],i=[],s=[],a=[],o=[],l=0,c=0,u=5,f=[];for(let x=0;x<=u;x++){let m=(1-x/u)*Math.PI/2;f.push([1-Math.cos(m),-(1-Math.sin(m)),Math.cos(m),Math.sin(m),0])}for(let x=0;x<=3;x++){let m=x/3*Math.PI/2;f.push([1-Math.cos(m),1-Math.sin(m),Math.cos(m),-Math.sin(m),1])}let h=(x,m,g,v,b,M,T,E,_,S,A)=>{n.push(x,m,_),i.push(g,v,b),s.push(M,T,E),a.push(S,A)};for(let[x,m]of t){let g=[],v=[];for(let M of x[1]){let T=[];for(let _=0;_<M.length;_+=2)T.push([(M[_]+m)/1e3,M[_+1]/1e3]),l=Math.min(l,M[_+1]/1e3),c=Math.max(c,M[_+1]/1e3);let E=0;T.forEach((_,S)=>{let A=T[(S+1)%T.length];E+=_[0]*A[1]-A[0]*_[1]}),(E<0?g:v).push({p:T,al:E})}let b=M=>{let T=M.p,E=T.length,_=[];for(let S=0;S<E;S++){let A=T[(S+E-1)%E],y=T[S],D=T[(S+1)%E],L=y[0]-A[0],F=y[1]-A[1],U=D[0]-y[0],V=D[1]-y[1],q=Math.hypot(L,F)||1,N=Math.hypot(U,V)||1;L/=q,F/=q,U/=N,V/=N;let X=[-F,L],W=[-V,U],I=X[0]*W[0]+X[1]*W[1],lt=X[0]+W[0],_t=X[1]+W[1],kt=Math.hypot(lt,_t)||1;lt/=kt,_t/=kt;let H=Math.min(1.5,1/Math.max(.4,lt*W[0]+_t*W[1]));M.m=M.m||[],M.m.push([lt*H,_t*H]),I<.86?_.push([y,X,[lt*H,_t*H]],[y,W,[lt*H,_t*H]]):_.push([y,[lt,_t],[lt*H,_t*H]])}return _};for(let M of[...g,...v]){let T=b(M),E=n.length/3,_=f.length,S=[...T,T[0]];for(let[A,y,D]of S)for(let[L,F,U,V,q]of f)h(A[0],A[1],y[0]*U,y[1]*U,V,D[0],D[1],L,F,q,1);for(let A=0;A<S.length-1;A++)for(let y=0;y<_-1;y++){let D=E+A*_+y,L=D+1,F=D+_,U=F+1;o.push(D,F,L,F,U,L)}}for(let M of g){let T=v.filter(A=>Hb(A.p[0],M.p)),E=A=>A.map(y=>new ne(y[0],y[1])),_=zl.triangulateShape(E(M.p),T.map(A=>E(A.p))),S=[M,...T];for(let[A,y,D]of[[0,1,0],[0,-1,1]]){let L=n.length/3;for(let F of S)F.p.forEach((U,V)=>h(U[0],U[1],0,0,y,F.m[V][0],F.m[V][1],1,A,D,0));for(let[F,U,V]of _){let q=Gb(S,F,U,V);y>0==q>0?o.push(L+F,L+U,L+V):o.push(L+F,L+V,L+U)}}}}let d=new kn;d.setAttribute("position",new Ye(n,3)),d.setAttribute("normal",new Ye(i,3)),d.setAttribute("ic",new Ye(s,3)),d.setAttribute("ak",new Ye(a,2)),d.setIndex(o);let p={g:d,en:e/1e3,alt:l,ust:c};return Ym.set(r,p),p}var Hb=(r,t)=>{let e=!1;for(let n=0,i=t.length-1;n<t.length;i=n++)t[n][1]>r[1]!=t[i][1]>r[1]&&r[0]<(t[i][0]-t[n][0])*(r[1]-t[n][1])/(t[i][1]-t[n][1])+t[n][0]&&(e=!e);return e},Gb=(r,t,e,n)=>{let i=[];r.forEach(l=>i.push(...l.p));let[s,a,o]=[i[t],i[e],i[n]];return(a[0]-s[0])*(o[1]-s[1])-(o[0]-s[0])*(a[1]-s[1])},Wb=`attribute vec3 ic;attribute vec2 ak;uniform float derin,yuv,en,ayna,yer;varying vec3 vP,vN,vC;varying vec4 vK;varying float vZ;
void main(){float b=min(yuv,derin*.46);vec3 q=vec3(position.xy-ic.xy*ic.z*b,position.z*b);if(ak.x>.5)q.z=-derin+position.z*b;q.x-=en*.5;q.z+=derin*.5;
  vec4 w=modelMatrix*vec4(q,1.);vP=w.xyz;vN=mat3(modelMatrix)*normal;vK=vec4(position.xy,ic.z,ak.y);vZ=ak.x;vC=cameraPosition;
  if(ayna>0.){w.y=2.*yer-w.y;vC.y=2.*yer-vC.y;}gl_Position=projectionMatrix*viewMatrix*w;}`,Xb=`precision highp float;varying vec3 vP,vN,vC;varying vec4 vK;varying float vZ;uniform float ag,isi,parla,gor,ayna,yer,isik,sac,sonme;uniform vec3 renk;${Yr}
void main(){vec3 N=normalize(vN),V=normalize(vC-vP);if(!gl_FrontFacing&&ayna<.5)N=-N;float nv=max(.02,dot(N,V));vec3 R=reflect(-V,N);
  float tel=1.-smoothstep(.9,2.4,ag),maden=smoothstep(2.7,4.4,ag),cam=(1.-tel)*(1.-maden);
  float yan=vK.w,kir=yan*smoothstep(.0,.35,vK.z)*(1.-vZ),fw=length(fwidth(vP));
  vec4 pa=texture2D(puruz,vK.xy*vec2(1.3,1.7)),pb=texture2D(puruz,vec2(vP.x*.02+vK.x,vP.z*.7+vK.y));float yk=1./(1.+fw*26.);
  vec3 tx=normalize(cross(N,vec3(.01,.02,1.))+1e-5),nb=normalize(N+((yan>.5?tx*(pb.r-.5)*.20:(pa.rgb-.5)*.10))*yk*maden);
  // copper: the light of the wire, set into metal
  float rg=max(yan>.5?.22:.20,min(.7,length(fwidth(N))*.9));vec3 Rm=reflect(-V,nb),g=vec3(.78,.37,.17),F=g+(1.-g)*pow(1.-nv,5.);
  vec3 m=F*(kutular(vP,Rm,rg,4)*.75+kutular(vP,Rm,rg*2.6,4)*.35+ortam(Rm)*2.4+yanlar(Rm)*1.2+lambaAyna(vP,nb,V,.46)*1.1+fenerAyna(vP,nb,V,.45))+g*.10*(yumusak(vP,nb)+lambaMat(vP,nb)*1.4+ort*3.);
  // the face is satin: it takes the whole room, so the word reads from every side; the depth behind it stays darker
  float yuz_=(1.-yan)*(1.-vZ);// a band of light crosses the face while the word grows, and comes to rest on it
  float sz=vK.x*.55+vK.y*.9-sac,serit=exp(-sz*sz*2.6)*yuz_;
  // the depth is lit from above: every rib shows how far back the days go, and fades with distance
  float tepe=yan*(1.-kir),ust_=smoothstep(-.35,.95,nb.y),uz_=exp(-max(0.,-(vZ-0.))*1.)*(.55+.45*pow(clamp(gl_FragCoord.w*22.,0.,1.),1.));
  m=m*mix(.9,1.,yuz_)+yuz_*g*(2.5*yumusak(vP,nb)+.5*kutular(vP,Rm,.85,4)+1.5*lambaMat(vP,nb)+.24*(.6+.7*vK.y))*parla+serit*vec3(1.,.62,.36)*.62*parla
    +tepe*g*uz_*(.035+.30*pow(ust_,4.)+.10*pow(max(0.,nb.x),3.))*(.7+.6*pb.r)*parla+yan*kir*vec3(1.,.62,.36)*(yumusak(vP,nb)*1.3+.42)*parla;
  // glass: dark amber body, bright rim, sharp reflections
  float fr=.05+.95*pow(1.-nv,4.);vec3 c=fr*(kutular(vP,R,.03,4)*1.1+yanlar(R)*2.)+lambaAyna(vP,N,V,.16)*.8+vec3(.30,.105,.03)*(.18+.9*lambaMat(vP,N)+.5*yumusak(vP,-N))+vec3(1.,.50,.18)*(kir*1.05+pow(1.-nv,3.)*.34)*isik;
  // wire: only the edge carries light
  vec3 t=vec3(1.,.50,.17)*(kir*3.4+yan*(1.-vZ)*.42+.030)*isik;
  vec3 o=m*maden+c*cam+t*tel;float a=clamp(maden+cam*(.42+.5*fr+.4*kir)+tel*(kir*.95+yan*.32+.05),0.,1.);
  // lit from inside: the word the lamp has found
  o+=isi*vec3(1.,.47,.15)*(yan>.5?.34+kir*1.6:1.25);a=max(a,isi*.9);
  a*=gor;if(ayna>.5){float d=max(0.,vP.y-yer);d*=sonme;a*=.28*exp(-d*.62)*mix(1.,.30,smoothstep(1.2,3.6,d));}
  gl_FragColor=vec4(o*a,a);}`,oo=class{constructor(t){this.g=new ir,this.u={...Qe,derin:{value:.19},yuv:{value:.03},en:{value:1},ag:{value:0},isi:{value:0},parla:{value:1},isik:{value:1},gor:{value:1},yer:{value:-7.51},sac:{value:0},sonme:{value:1},renk:{value:new Jt}};let e=n=>new Je({vertexShader:Wb,fragmentShader:Xb,transparent:!0,premultipliedAlpha:!0,depthWrite:!0,side:n?jn:ss,uniforms:{...this.u,ayna:{value:n}}});this.m=new Ge(new kn,e(0)),this.y=new Ge(this.m.geometry,e(1)),this.y.material.depthWrite=!1,this.y.renderOrder=0,this.m.renderOrder=1;for(let n of[this.m,this.y])n.frustumCulled=!1,this.g.add(n);t&&this.yaz(t)}yaz(t){if(t===this.metin)return this;this.metin=t;let e=this.k=Vb(t);return this.m.geometry=this.y.geometry=e.g,this.u.en.value=e.en,this}koy({x:t=0,y:e=null,z:n=0,boy:i=4,parla:s=1,don:a=0,ag:o=0,derin:l=null,isi:c=0,isik:u=1,gor:f=1,yer:h=-7.51,ayna:d=1,sonme:p=1}){let x=this.k,m=l??.19*2**o;if(this.boy=i,this.g.visible=f>.003,!this.g.visible)return;for(let v of[this.m,this.y])v.position.set(t,e??h-x.alt*i,n),v.scale.setScalar(i),v.rotation.y=a;let g=this.u;g.derin.value=m/i,g.ag.value=o,g.isi.value=c,g.parla.value=s,g.sac.value=-.3+Math.min(1,Math.max(0,(o-3.2)/2.2))*1.75,g.isik.value=u,g.sonme.value=p,g.gor.value=f,g.yer.value=h,this.m.material.depthWrite=o>3.6||c>.6,this.y.visible=d>0}};var Kf=class{constructor(t=110){let e=new Float32Array(t*3),n=new Float32Array(t),i=5,s=()=>(i=i*16807%2147483647)/2147483647;for(let o=0;o<t;o++)e.set([s(),s(),s()],o*3),n[o]=s();let a=new kn;a.setAttribute("position",new xi(e,3)),a.setAttribute("t",new xi(n,1)),this.u={m:{value:new K},b:{value:10},z:{value:0},l:{value:new we},k:{value:0},px:{value:1},a:{value:1.6}},this.p=new Dl(a,new Je({transparent:!0,depthWrite:!1,blending:Js,blendSrc:yr,blendDst:yr,blendSrcAlpha:Qs,blendDstAlpha:yr,uniforms:this.u,vertexShader:`attribute float t;uniform vec3 m;uniform float b,z,px,k,a;uniform vec4 l;varying float v;void main(){vec3 q=fract(position+vec3(sin(z*.13+t*40.)*.05,-z*.006*(.4+t),cos(z*.11+t*31.)*.04)-m/(b*1.7));vec3 w=m+(q-.5)*b*1.7;vec4 c=viewMatrix*vec4(w,1.);gl_Position=projectionMatrix*c;
        vec2 n=gl_Position.xy/gl_Position.w,d=(n-l.xy)*vec2(a,1.);v=k*exp(-dot(d,d)*5.)*(.35+.65*t)*(.6+.4*sin(z*(.5+t)+t*60.));gl_PointSize=px*(1.1+2.6*t*t);}`,fragmentShader:"varying float v;void main(){vec2 q=gl_PointCoord-.5;float g=smoothstep(.5,.1,length(q));gl_FragColor=vec4(vec3(1.,.78,.52)*g*v*.55,1.);}"})),this.p.frustumCulled=!1,this.p.renderOrder=8}};function cx(r,t,e,n){let i=N=>document.querySelector(N),s=r.oyun,a=20,o=r.m,l=Array(a).fill(""),c=0,u=s[0].k[0].toUpperCase(),f=0,h=0,d=!1,p="",x=!1,m=i(".kutular"),g=i(".oyna input"),v=i(".ipucu"),b=i(".oyna label span"),M=i(".oyun-durum"),T=()=>{for(let N=0;N<a;N++){let X=(c+N)%a;if(!l[X])return X}for(let N=0;N<a;N++){let X=(c+N)%a;if(l[X]==="pas")return X}return-1},E=()=>l.filter(N=>N==="dogru").length;function _(){let N=s[c];b.textContent=o.ile.replace("%h",N.k[0].toUpperCase()).replace("%n",N.k.length),v.textContent=N.i,m.style.setProperty("--n",N.k.length),m.innerHTML=[...N.k].map((X,W)=>`<i${u[W]?" data-d":""}${W===u.length?" data-s":""}>${u[W]||""}</i>`).join(""),g.maxLength=N.k.length,g.value.toUpperCase()!==u&&(g.value=u)}let S=!1;function A(N,X){let W=s[N],I=Math.max(E(),Math.floor(f)),lt=N+X+I+U+S;lt!==p&&(p=lt,t.ciz({harf:W.k[0].toUpperCase(),uzun:W.k.length,ipucu:W.i,girdi:X,saniye:180-Math.min(170,I*7),seri:I,m:o,bas:U,sade:S}),n())}function y(N){l[c]=N;let X=T();if(X<0){M.textContent=o.hepsi,g.blur(),D();return}N!=="pas"&&l[X]==="pas"&&!x&&(x=!0,M.textContent=o.geri),c=X,u=s[c].k[0].toUpperCase(),_(),A(c,u)}function D(){u=s[c].k.toUpperCase(),_(),g.disabled=!0,i(".oyna .pas").disabled=!0}g.addEventListener("focus",()=>{d||(d=!0,c=0),g.setSelectionRange(g.value.length,g.value.length),m.toggleAttribute("data-odak",!0)}),g.addEventListener("blur",()=>m.removeAttribute("data-odak"));let L=()=>{let N=s[c],X=N.k[0].toUpperCase();d=!0;let W=g.value.toLocaleUpperCase("en").replace(/İ/g,"I").replace(/[^A-Z]/g,"");if(W[0]!==X&&(W=X+W),u===X&&W===X+X&&N.k[1].toUpperCase()!==X&&(W=X),u=W.slice(0,N.k.length),_(),A(c,u),u.length===N.k.length){let I=u===N.k.toUpperCase(),lt=c;M.textContent=I?o.yandi.replace("%h",X):o.degil.replace("%k",N.k),m.dataset.sonuc=I?"d":"y",g.readOnly=!0,setTimeout(()=>{delete m.dataset.sonuc,g.readOnly=!1,c===lt&&y(I?"dogru":"yanlis")},I?520:1100),I&&bi.fromTo(e.isi[lt],{sim:1.7},{sim:1,duration:.5,onUpdate:n})}};g.addEventListener("input",L);let F=0,U="";i(".oyna").addEventListener("submit",N=>{N.preventDefault()}),i(".oyna .pas").addEventListener("click",()=>{d=!0,M.textContent=o.pasGec,y("pas"),g.focus({preventScroll:!0})});let V=N=>{if(!(g.disabled||g.readOnly)){if(d||(d=!0,c=0,u=s[0].k[0].toUpperCase()),U=N,clearTimeout(F),F=setTimeout(()=>{U="",A(c,u)},130),N==="PAS"){M.textContent=o.pasGec,y("pas");return}g.value=N==="<"?u.slice(0,-1):u+N,L()}};_(),A(0,u);let q=0;return{bas:V,dalis(N){S=N,!g.disabled&&A(c,u)},get at(){return h},st:l,ilerle(N){f=N.yak},canli(N,X){if(N.fg<=.001)return!1;f=N.yak;let W=1-Math.exp(-X/130),I=Math.floor(f+.001),lt=d?Math.max(c,0):Math.min(19,I),_t=0,kt=((lt-h)%a+a)%a;return kt>a/2&&(kt-=a),h+=kt*(1-Math.exp(-X/190)),_t+=Math.abs(kt),d||A(lt,I>=20?s[19].k.toUpperCase():s[lt].k.slice(0,1+Math.floor((f-I)*(s[lt].k.length-.01))).toUpperCase()),e.isi.forEach((H,dt)=>{let it=l[dt],Ct=it==="dogru"||(!it||it==="pas")&&d&&dt<I-0&&dt!==c||!d&&dt<I?1:0,yt=dt===lt&&(d?l[dt]!=="dogru":I<20)?1:0,pt=it==="pas"&&!Ct&&dt!==c?1:0;for(let[Gt,Dt]of[["yan",Ct],["sim",yt],["pas",pt]]){let qt=Dt-H[Gt];Math.abs(qt)>.004?(H[Gt]+=qt*W,_t+=.01):H[Gt]=Dt}}),_t>.0012}}}var qb=Math.log,ux=(r,t,e)=>{let n=r/t;return n>1.15?e&&r<1500?"Y":"G":n>.62?"T":"M"};function Zm(r,t,e){let n=f=>f/t,i=r==="M"?Math.min(1,Math.max(0,(t-.462)/.03)):0,s=r==="G"&&t<1.5?1.5/t:1,a=Math.min(6.62/t,14.1),o=Ir(xa),l=Lr(ao),c=f=>{let{g:h,...d}=f;return{tx:0,ty:0,tz:0,ya:0,pi:0,ro:0,kx:0,ky:0,...d,lg:qb(h)}},u=(f,h,d,p)=>c(r==="G"?{...f,g:f.g*s}:r==="Y"?{...f,...h}:r==="T"?d:p);return{ac:c({ty:{G:1.5,Y:1.5,T:.4,M:.12}[r],tz:tn,g:a}),el:u({g:18.6,ya:-13,pi:4,kx:.3},{g:17.6,kx:.22},{g:20.5,ya:-11,pi:4,ky:.12},{ty:-.1,g:n(9.3),ya:-9,pi:3,ky:.07}),el2:u({ty:2.75,g:11.4,ya:-7,pi:2,kx:.36},{ty:2.6,g:12.2,ya:-7,kx:.28},{ty:1.9,g:15.2,ya:-6,pi:2,ky:.16},{ty:1.5,g:n(7.5),ya:-5,pi:2,ky:.13}),kenar1:u({tx:3.2,ty:4.5,tz:.05,g:5.2,ya:64,pi:9,ro:-7,kx:.54},{g:5.4,kx:.58},{tx:3.3,ty:4.6,tz:.05,g:6.8,ya:78,pi:7,ro:-3,kx:.56,ky:-.05},{tx:3.42,ty:5.4,g:n(3.3),ya:82,pi:3,kx:.7}),kenar2:u({tx:3.35,ty:.9,tz:.05,g:4.3,ya:73,pi:-3,ro:3,kx:.5},{g:4.5},{tx:3.35,ty:.6,tz:.05,g:5.8,ya:82,pi:-3,ro:1,kx:.6,ky:-.05},{tx:3.42,ty:-1.6,g:n(3),ya:86,pi:-2,kx:.72}),mer1:u({tx:1.9,ty:5.3,tz:-.75,g:3.7,ya:-158,pi:14,ro:14,kx:.42},{},{tx:1.9,ty:5.2,tz:-.75,g:6,ya:-158,pi:14,ro:6,kx:.72,ky:.12},{tx:1.95,ty:5.35,tz:-.75,g:n(3.15),ya:-160,pi:12,ro:16}),mer2:u({tx:1.75,ty:5.2,tz:-.75,g:3.4,ya:-148,pi:9,ro:10,kx:.46},{},{tx:1.8,ty:5.2,tz:-.75,g:5.6,ya:-149,pi:9,ro:4,kx:.74,ky:.12},{tx:1.5,ty:4.9,tz:-.75,g:n(2.75),ya:-150,pi:7,ro:9}),kose1:u({tx:-2.75,ty:6.75,tz:.35,g:2.7,ya:-38,pi:34,ro:-20,kx:.36},{},{tx:-2.75,ty:6.7,tz:.35,g:4.4,ya:-38,pi:34,ro:-20,kx:.62},{tx:2.75,ty:6.5,tz:.35,g:n(2.7),ya:36,pi:34,ro:34}),kose2:u({tx:-2.6,ty:6.7,tz:.35,g:2.5,ya:-28,pi:28,ro:-15,kx:.36},{},{tx:-2.6,ty:6.6,tz:.35,g:4.1,ya:-28,pi:28,ro:-15,kx:.62},{tx:2.6,ty:6.6,tz:.35,g:n(2.4),ya:26,pi:28,ro:26}),bak1:u({tx:0,ty:l+.62,tz:tn,g:7,ya:-27,pi:-8,ro:-3,kx:-.45,ky:.03},{g:7.6,kx:-.46},{tx:-.5,ty:l+.9,tz:tn,g:8.9,ya:-22,pi:-7,ro:-3,ky:.2},{ty:4.8,g:n(6),ya:-15,pi:33,ro:-6,ky:-.04}),bak2:u({tx:0,ty:l+.56,tz:tn,g:6.7,ya:-15,pi:-4,ro:-1,kx:-.43,ky:.02},{g:7.4,kx:-.45},{tx:-.4,ty:l+.85,tz:tn,g:8.2,ya:-9,pi:-4,ro:-1,ky:.2},{ty:4.6,g:n(5.4),ya:9,pi:26,ro:3,ky:-.04}),kat1:u({tx:.9,ty:1.7,tz:3.6,g:14.4,ya:-38,pi:9,kx:-.24,ky:-.02},{g:14.8},{tx:.5,ty:.8,tz:3.4,g:19.6,ya:-40,pi:11,ky:.15},{ty:-6.4,g:n(11.4),pi:52,ya:-20,ky:.1}),kat2:u({tx:1.4,ty:2,tz:4.6,g:13.4,ya:-30,pi:8,kx:-.24,ky:-.02},{g:13.8},{tx:.7,ty:.9,tz:4.2,g:18.6,ya:-32,pi:10,ky:.15},{ty:-.6,g:n(14.2+i*1.2),pi:42,ya:-22,ky:.185+i*.035}),kat3:u({tx:1.4,ty:2,tz:4.6,g:13.4,ya:-30,pi:8,kx:-.24,ky:-.02},{g:13.8},{tx:.7,ty:.9,tz:4.2,g:18.6,ya:-32,pi:10,ky:.15},{ty:-.5,g:n(13.8+i*1.2),pi:40,ya:-14,ky:.185+i*.035}),soz1:u({ty:-5.7,g:10.2,ya:-5,pi:9,ky:.02},{g:11.6},{ty:-5.6,g:18.6,ya:-5,pi:11,ky:.02},{ty:-5.7,g:n(12.2),ya:-4,pi:13,ky:.04}),soz2:u({ty:-5.9,g:12.6,ya:6,pi:14,ky:.02},{g:13.8},{ty:-5.8,g:21.5,ya:5,pi:15,ky:.02},{ty:-5.9,g:n(14),ya:4,pi:17,ky:.04}),bes1:u({tx:-1,ty:-6.2,tz:-23,g:23,ya:-9,pi:36,kx:.24,ky:-.05},{g:23.6},{ty:-6,tz:-23,g:29,ya:-5,pi:36,ky:.17},{ty:-5.6,tz:-23.4,g:n(14.2+i*2.2),ya:-4,pi:38,ky:.03+i*.07}),bes2:u({tx:-1,ty:-6.2,tz:-23,g:22,ya:3,pi:34,kx:.24,ky:-.05},{g:22.6},{ty:-6,tz:-23,g:27.6,ya:4,pi:34,ky:.17},{ty:-5.6,tz:-23.4,g:n(13.6+i*2),ya:3,pi:35,ky:.03+i*.07}),sen1:u({ty:3,g:10.8,ya:-14,pi:2,kx:.36},{ty:1.5,g:14.6,kx:0},{ty:2.4,g:14.2,ya:-10,pi:2,ky:.22},{ty:2.6,g:n(8),ya:-9,pi:2,ky:.36}),sen2:u({ty:3.15,g:10,ya:-7,pi:1,kx:.36},{ty:1.65,g:13.8,kx:0},{ty:2.5,g:13.4,ya:-5,pi:1,ky:.22},{ty:2.75,g:n(7.5),ya:-4,pi:1,ky:.36}),oyun0:u({ty:.6,g:15.5,ya:-9,pi:2,kx:.36},{kx:.3},{ty:.4,g:19,ya:-6,pi:2,ky:.14},{ty:.3,g:n(9.6),ya:-10,pi:3}),dal:u({ty:.6,g:15.5,ya:-9,pi:2,kx:.36},{kx:.3},{ty:.4,g:19,ya:-6,pi:2,ky:.14},{ty:Math.max(0,Math.min(.32,(14.39-a)/2)),tz:tn,g:a}),oyun1:u({ty:-1.6,g:21.8,ya:-15,pi:15,kx:.38,ky:-.03},{g:23.4,kx:.37},{ty:-1.7,g:27.5,ya:-10,pi:15,ky:.22},{ty:-1.4,g:n(16.2+i*1.6),ya:-11,pi:15,ky:.19+i*.06}),oyun2:u({ty:-1.6,g:20.8,ya:14,pi:12,kx:.38,ky:-.03},{g:22.4,kx:.37},{ty:-1.7,g:26,ya:10,pi:12,ky:.22},{ty:-1.4,g:n(15+i*1.8),ya:10,pi:12,ky:.18+i*.06}),uyg1:u({ty:.95,g:16.4,ya:-13,pi:3,kx:.4},{ty:.95,g:16.4,ya:-12,kx:.36},{ty:.2,g:19.6,ya:-11,pi:3,ky:.1},{ty:1.1,g:n(8.5),ya:-10,pi:3,ky:.15}),uyg2:u({ty:1,g:15.8,ya:11,pi:1,kx:.4},{ty:1,g:15.8,ya:10,kx:.36},{ty:.2,g:19,ya:9,pi:1,ky:.09},{ty:1.1,g:n(8.3),ya:9,pi:1,ky:.15}),ince:u({g:19},{},{g:22},{g:n(8.4)}),bit:u({ty:-1.6,g:22.6,ya:-13,pi:6,kx:.36,ky:.02},{ty:-1.1,g:21,kx:.3},{ty:-1.2,g:27,ya:-11,pi:6,ky:.22},{ty:0,g:n(9.4),ya:-9,pi:3}),resim:c({ty:-1,g:20.4,ya:-11,pi:6,ky:.02})}}function hx({D:r,sec:t,kelimeSec:e,resim:n,duvar:i,foto:s,ciz:a}){let o=A=>document.querySelector(A),l=A=>[...document.querySelectorAll(A)],c=r.m,u=o(".senin .durum"),f=A=>{u.textContent=A,clearTimeout(f.t),f.t=setTimeout(()=>{u.textContent=""},6e3)},h=o(".senin .ad b"),d=o(".senin .ad i"),p=A=>{h.textContent=A.k,h.lang=A.d,d.textContent=A.a,l(".senin [name=ogren]").forEach(y=>{y.checked=y.value===A.d})},x=()=>{let{k:A,d:y,son:D}=JSON.parse(localStorage.getItem("verba-nesne")||"{}");return{k:A,d:y,son:D}},m=A=>{if(r.hatirla)try{localStorage.setItem("verba-nesne",JSON.stringify({...x(),...A}))}catch{}};document.documentElement.addEventListener("kelime",A=>{p(A.detail),m({k:A.detail.i})}),p(t());let g=()=>r.sozluk.filter(A=>A.d===t().d),v=A=>{let y=g();e(y[(y.indexOf(t())+A+y.length)%y.length])};if(o(".senin .ileri").addEventListener("click",()=>v(1)),o(".senin .geri").addEventListener("click",()=>v(-1)),l(".senin [name=ogren]").forEach(A=>A.addEventListener("change",()=>{e(r.sozluk.find(y=>y.d===A.value))})),l(".senin [name=duvar]").forEach(A=>A.addEventListener("change",()=>{A.value!=="foto"&&(i(A.value),m({d:A.value}))})),r.hatirla)try{let A=x(),y=A.d&&l(".senin [name=duvar]").find(D=>D.value===A.d);y&&(y.checked=!0,i(A.d))}catch{}let b=o("#foto");b.addEventListener("change",async()=>{let A=b.files[0];if(b.value="",!!A)try{let y=await createImageBitmap(A),D=Math.min(1,1536/Math.max(y.width,y.height)),L=document.createElement("canvas");L.width=y.width*D|0,L.height=y.height*D|0,L.getContext("2d").drawImage(y,0,0,L.width,L.height),y.close(),l(".senin [name=duvar]").forEach(F=>{F.checked=!1}),o(".foto").dataset.var="",o(".foto").style.backgroundImage=`url(${L.toDataURL("image/jpeg",.5)})`,s(L,L.width,L.height),f(c.fotoOldu)}catch{f(c.fotoOlmadi)}});let M=()=>r.adres+"?k="+t().i;function T(){let A=n(),y=A.getContext("2d");return y.textAlign="center",y.fillStyle="rgba(245,237,225,.82)",y.font='600 34px "Source Serif 4 Variable",Georgia,serif',y.fillText("verbavocab.com",540,1846),new Promise(D=>A.toBlob(D,"image/jpeg",.92))}async function E(){let A=await T(),y=`verba-${t().i}.jpg`,D=new File([A],y,{type:"image/jpeg"});if(matchMedia("(pointer:coarse)").matches&&navigator.canShare?.({files:[D]}))try{await navigator.share({files:[D]})}catch(L){L.name!=="AbortError"&&_(A,y)}else _(A,y)}let _=(A,y)=>{let D=document.createElement("a");D.href=URL.createObjectURL(A),D.download=y,D.click(),setTimeout(()=>URL.revokeObjectURL(D.href),4e3),f(c.resimOldu)};async function S(A){let y=A.currentTarget;try{await navigator.clipboard.writeText(M());let D=y.querySelector("span")||y,L=D.dataset.o??=D.textContent;D.textContent=c.kopyalandi,setTimeout(()=>{D.textContent=L},2200),f(c.kopyalandi)}catch{f(M())}}l("[data-resim]").forEach(A=>A.addEventListener("click",E)),l("[data-bag]").forEach(A=>A.addEventListener("click",S))}var Jf={kaynak:"3cb553d 2026-12-27",renk:{background:["#FAF5EC","#1A1411"],surface:["#FFFDF9","#2B221D"],surfaceSunken:["#F1E7D8","#1A1411"],separator:["#E6DACA","#3A2F28"],scrim:["rgba(0,0,0,0.40)","rgba(0,0,0,0.55)"],textPrimary:["#1F1B16","#F5EDE1"],textSecondary:["#5C534A","#B4A899"],textTertiary:["#8A8076","#8A7F73"],accentText:["#9A4320","#EE9668"],accentFill:["#B4532A","#B4532A"],accentTint:["#B4532A","#C8612F"],onAccent:["#FFFFFF","#FFFFFF"],positive:["#23662F","#4CC27E"],negative:["#B83227","#FF7A6E"],warningText:["#8A5A00","#F2B84B"],proFill:["#F6E7C1","#3A2F17"],proText:["#6B4A00","#F2C76B"],paperTop:["#FAF5EC","#1A1411"],paperBottom:["#F1E6D5","#0F0C0A"],paperGlow:["rgba(236,146,96,0.34)","rgba(206,102,51,0.26)"],vellumTop:["#FFFDF9","#2B221D"],vellumBottom:["#FFF8EE","#221A16"],vellumEdge:["rgba(140,96,56,0.14)","rgba(255,214,180,0.075)"],vellumHighlight:["rgba(255,255,255,0.95)","rgba(255,236,214,0.085)"],sunkEdge:["rgba(120,80,40,0.10)","rgba(255,214,180,0.06)"],ctaFace:["#A94B22","#9A411B"],ctaLip:["#7E3314","#5E240C"],shadowInk:["#6B3F1F","#6B3F1F"],bronzeMark:["#3E2700","#3E2700"]},aile:{review:{h1:"#F0A066",h2:"#B9562B",h3:"#94401C",h4:"#5E230C",text:"#A34A24",textDark:"#F0A57E"},hard:{h1:"#F59382",h2:"#DA5145",h3:"#AE322A",h4:"#701B17",text:"#A8302A",textDark:"#FF9D92"},listen:{h1:"#6FD3C4",h2:"#2F968C",h3:"#1E6F68",h4:"#0E3F3B",text:"#1F6E67",textDark:"#6CCBC1"},speak:{h1:"#93C9F6",h2:"#3D92DC",h3:"#2469AA",h4:"#123B66",text:"#2468A8",textDark:"#8CC0F0"},read:{h1:"#A9AAF8",h2:"#5D5EDB",h3:"#4344B8",h4:"#24257A",text:"#4344B8",textDark:"#A9AAF5"},write:{h1:"#F8D277",h2:"#DCA024",h3:"#AA700A",h4:"#6A4300",text:"#8A5A00",textDark:"#F2C76B"},ochre:{h1:"#E8B95A",h2:"#9A6A10",h3:"#714C06",h4:"#3E2800",text:"#8A5A00",textDark:"#F2C76B"},level:{h1:"#A8D7A1",h2:"#619E5C",h3:"#3F7A3C",h4:"#224A20",text:"#356A32",textDark:"#98CC93"},games:{h1:"#E89AD6",h2:"#A2498D",h3:"#7E3170",h4:"#4A1A40",text:"#8A3A77",textDark:"#E29BD2"},quick:{h1:"#FFBF66",h2:"#D9741A",h3:"#A8500A",h4:"#6A3204",text:"#A44E0A",textDark:"#FFB866"},grid:{h1:"#BBA2FF",h2:"#7C58E2",h3:"#5A37B8",h4:"#33207A",text:"#5A37B8",textDark:"#BCA6FF"},night:{h1:"#6C72D6",h2:"#30357F",h3:"#1E2158",h4:"#0E1033",text:"#30357F",textDark:"#AEB3F5"},gold:{h1:"#FBE7A8",h2:"#DDB24C",h3:"#A87A1A",h4:"#5E4000",text:"#7A5300",textDark:"#F2C76B"},clay:{h1:"#F0B08C",h2:"#C9764B",h3:"#9A5330",h4:"#5C2E18",text:"#9A4A22",textDark:"#F0B08C"}},olcu:{Space:{xxs:4,xs:8,sm:12,md:16,lg:20,xl:24,xxl:32,xxxl:40,page:20,pageAccessibility:16,block:24,list:12,card:16,hero:20},Radius:{control:14,row:16,card:20,hero:28,boardCell:8,boardMark:6},Size:{minTouch:44,rowMinHeight:56,answerMinHeight:56,iconTileRow:32,iconTileCard:44,iconTileHero:56,glyphTile:50,signatureGlyph:92,buttonLarge:54,buttonRegular:46,buttonSmall:36,progressBar:6,progressBarThick:8,ringSmall:44,ringLarge:56,ringLineWidth:5,chip:32,micButton:72,sessionHeader:52,summaryMascot:120,readableWidth:600,readableWidthWide:840,outline:.5,outlineIncreasedContrast:1.5}},widget:{terracotta:{look:"stage",light:{top:"#AD5029",bottom:"#8F3B19",stageInk:"#FBF0E2",card:"#FBF4EA",ink:"#1F1B16",muted:"#6E6358",accent:"#B04F27"},dark:{top:"#A94B21",bottom:"#5C2611",stageInk:"#FBF0E2",card:"#2B2622",ink:"#F3ECDF",muted:"#AFA598",accent:"#EE9A6C"}},dusk:{look:"stage",light:{top:"#9C4787",bottom:"#6B2A5C",stageInk:"#FCEFF8",card:"#FCF5F9",ink:"#2A1626",muted:"#6E5A68",accent:"#8E3A7A"},dark:{top:"#8A3D78",bottom:"#4E1E43",stageInk:"#FCEFF8",card:"#2C2329",ink:"#F4EAF0",muted:"#B6A2AE",accent:"#E79AD3"}},sage:{look:"stage",light:{top:"#41783C",bottom:"#2F5A2C",stageInk:"#F1F7EE",card:"#F7F9F2",ink:"#1C2A1B",muted:"#5C6B5A",accent:"#45733F"},dark:{top:"#3F6E3A",bottom:"#24421F",stageInk:"#F1F7EE",card:"#232822",ink:"#EEF2EA",muted:"#A2AF9F",accent:"#9CCB95"}},ember:{look:"stage",light:{top:"#F08A3C",bottom:"#D96A2A",stageInk:"#2B1406",card:"#FFF7EB",ink:"#2B1A0D",muted:"#76624F",accent:"#A84E17"},dark:{top:"#E07B30",bottom:"#CC6E22",stageInk:"#2B1406",card:"#2D2520",ink:"#F6ECDF",muted:"#B3A391",accent:"#F2A066"}},noir:{look:"stage",light:{top:"#2C2925",bottom:"#161412",stageInk:"#EE9A6C",card:"#24211E",ink:"#F3ECDF",muted:"#A69C90",accent:"#EE9A6C"},dark:{top:"#24211E",bottom:"#0F0E0C",stageInk:"#EE9A6C",card:"#1F1C1A",ink:"#F3ECDF",muted:"#A0968A",accent:"#EE9A6C"}},gold:{look:"stage",light:{top:"#E4B24C",bottom:"#C08A22",stageInk:"#2A1C08",card:"#FFF9EA",ink:"#2A1C08",muted:"#6F6047",accent:"#8A5A06"},dark:{top:"#C4932F",bottom:"#B8841C",stageInk:"#2A1C08",card:"#2C261C",ink:"#F6EEDC",muted:"#B5A78A",accent:"#E8C26B"}},snow:{look:"page",light:{top:"#F4F8FC",bottom:"#E0EAF4",ink:"#14202C",muted:"#55677A",accent:"#2D6A9C",stageInk:"#14202C",card:"#F4F8FC"},dark:{top:"#12171D",bottom:"#0B0F13",ink:"#E8F0F7",muted:"#98A8B8",accent:"#8DBBE3",stageInk:"#E8F0F7",card:"#12171D"}},frost:{look:"stage",light:{top:"#8CC3EA",bottom:"#6AA6D4",stageInk:"#0B2238",card:"#F4FAFE",ink:"#10202E",muted:"#52667A",accent:"#2A6496"},dark:{top:"#2C628E",bottom:"#173C5E",stageInk:"#F0F8FF",card:"#1F262D",ink:"#E9F2FA",muted:"#A3B3C2",accent:"#8EC6F0"}},pine:{look:"stage",light:{top:"#2A6A5A",bottom:"#14453A",stageInk:"#F0F8F3",card:"#F4F8F2",ink:"#14221A",muted:"#566A5D",accent:"#A03838"},dark:{top:"#24584A",bottom:"#113229",stageInk:"#F0F8F3",card:"#202823",ink:"#E9F1EA",muted:"#A0B0A5",accent:"#E69A94"}},aurora:{look:"stage",light:{top:"#1F7A74",bottom:"#4B3F96",stageInk:"#F6FFFD",card:"#F3F8F8",ink:"#10202A",muted:"#566670",accent:"#4A3FA0"},dark:{top:"#1A6B66",bottom:"#35296F",stageInk:"#F3FFFC",card:"#1F2628",ink:"#E8F3F3",muted:"#A0B2B4",accent:"#9BE0D4"}},cranberry:{look:"stage",light:{top:"#B02A4A",bottom:"#7E1631",stageInk:"#FFF0F3",card:"#FFF6F7",ink:"#2A1017",muted:"#6E5059",accent:"#A31F40"},dark:{top:"#9A2443",bottom:"#5A0F26",stageInk:"#FFF0F3",card:"#2B2024",ink:"#F6E9EC",muted:"#B39AA2",accent:"#F09AB0"}},cinnamon:{look:"stage",light:{top:"#8A5A3C",bottom:"#5E3A26",stageInk:"#FBF0E4",card:"#FAF3EA",ink:"#23170E",muted:"#6B5848",accent:"#8A4A22"},dark:{top:"#74482F",bottom:"#45281A",stageInk:"#FBF0E4",card:"#2A2420",ink:"#F4EADF",muted:"#B0A290",accent:"#E0A57C"}},midnight:{look:"stage",light:{top:"#1E2F5C",bottom:"#0F1A38",stageInk:"#F3F0E4",card:"#F2F4FA",ink:"#121A2E",muted:"#535C74",accent:"#2F4E9E"},dark:{top:"#16224A",bottom:"#090F26",stageInk:"#F3F0E4",card:"#1B2033",ink:"#EDF0F8",muted:"#9EA8C0",accent:"#F2D27A"}},silver:{look:"page",light:{top:"#F2F3F5",bottom:"#DADDE2",ink:"#1B1E23",muted:"#5A6068",accent:"#3E4A5E",stageInk:"#1B1E23",card:"#F2F3F5"},dark:{top:"#1E2024",bottom:"#131417",ink:"#EDEEF0",muted:"#A0A4AB",accent:"#C5CBD6",stageInk:"#EDEEF0",card:"#1E2024"}},paper:{look:"page",light:{top:"#F8F3E9",bottom:"#EFE7D7",ink:"#1B1814",muted:"#655C52",accent:"#A8492A",stageInk:"#1B1814",card:"#F8F3E9"},dark:{top:"#1C1915",bottom:"#13110E",ink:"#F0E9DB",muted:"#A59C8C",accent:"#D58C64",stageInk:"#F0E9DB",card:"#1C1915"}},mono:{look:"page",light:{top:"#FBFBFA",bottom:"#F0EFEC",ink:"#1F1F1F",muted:"#666666",accent:"#1F1F1F",stageInk:"#1F1F1F",card:"#FBFBFA"},dark:{top:"#161616",bottom:"#0D0D0D",ink:"#F1F1F1",muted:"#9C9C9C",accent:"#F1F1F1",stageInk:"#F1F1F1",card:"#161616"}}},kumas:[["#A94C24","#7C3216"],["#24786F","#14544E"],["#8C620E","#684606"],["#8E3E7E","#66285A"],["#57504A","#2F2A26"],["#3F7A3C","#2A5828"],["#4B4FA8","#2F3278"],["#8F3B19","#5E230C"]],fener:{ink:"#FBF1E2",quiet:"#C9CCF6",gold:"#FFDFA6",brass:"#E9BE73",pass:"#6FD3C4",wrong:"#FF9D92",night:"#1E2158",sky:[["#0E1033",0],["#1E2158",.46],["#30357F",.78],["#4A3B7C",1]]},hareket:{quick:["150ms","ease-out"],standard:["350ms","linear(0,0.0546,0.1773,0.3245,0.4702,0.6007,0.7102,0.7975,0.8644,0.9137,0.9486,0.9725,0.988,0.9975,1.0028,1.0054,1.0063,1.0061,1.0054,1.0045,1.0036,1.0027,1.002,1.0014,1)"],emphasized:["650ms","linear(0,0.0651,0.2065,0.3695,0.5242,0.6568,0.7629,0.8433,0.9017,0.9422,0.9692,0.9862,0.9963,1.0017,1.0042,1.005,1.0048,1.0041,1.0033,1.0025,1.0018,1.0013,1.0009,1.0005,1)"],celebrate:["1100ms","linear(0,0.1117,0.3554,0.6238,0.8513,1.0094,1.0965,1.1257,1.1166,1.0877,1.0536,1.0235,1.0018,0.9892,0.9844,0.9848,0.9882,0.9925,0.9964,0.9994,1.0011,1.0019,1.002,1.0016,1)"]}};bi.registerPlugin(de,ga);bi.config({nullTargetWarn:!1});ga.create("kamera","M0,0 C.5,0 .12,1 1,1");ga.create("agir","M0,0 C.62,0 .18,1.035 .72,1.008 .86,1 .92,1 1,1");var ke=(r,t=document)=>t.querySelector(r),pl=(r,t=document)=>[...t.querySelectorAll(r)],li=(r,t=0,e=1)=>Math.min(e,Math.max(t,r)),Pn=(r,t,e)=>r+(t-r)*e,Ki=r=>(r=li(r),r*r*(3-2*r)),ai=Math.PI*2,lo=Math.PI/180,Os=()=>new K,oi=()=>new Promise(r=>globalThis.scheduler?.postTask?scheduler.postTask(r,{priority:"background"}):setTimeout(r,0)),gs=-Pr/2-.012,Yb=[0,1,2,4,8,16,32],Zb=[0,1,3,7,15,31,63],$b={G:42,Y:42,T:41,M:38},fx=.3;async function U4(r){let t=document.documentElement,e=ke("#tuval");t.dispatchEvent(new Event("film-geliyor"));let n;try{n=new Wh({canvas:e,antialias:!1,alpha:!1,powerPreference:"high-performance"})}catch{return!1}let i=matchMedia("(pointer:coarse)").matches,s=Math.min(devicePixelRatio||1,i||innerWidth<700?1.5:1.75);n.setClearColor(0,0),n.toneMapping=Mr,n.info.autoReset=!1,await Promise.all(["600 40px","640 40px","700 40px","italic 700 40px","italic 400 40px"].map(O=>document.fonts.load(O+' "Source Serif 4 Variable"',"a\u015F\u011F")).concat(document.fonts.load('800 40px "Nunito Variable"',"A1"))),await oi(),ix(),await oi();let a=new Aa,o=new Ci(22,1,.1,300),l=new $f(n,i?14:30);{let O=Jf.renk,$=ut=>[1,3,5].map(It=>parseInt(ut.slice(It,It+2),16)/255);l.u.kU.value.set(...$(O.paperTop[1])),l.u.kA_.value.set(...$(O.paperBottom[1]));let C=O.paperGlow[1].match(/[\d.]+/g).map(Number);l.u.kI.value.set(C[0]/255*C[3],C[1]/255*C[3],C[2]/255*C[3])}let c=i?.8:1,u=Xm(),f=Vc(u);a.add(f),await oi();let h=new Wf({kal:c,yerel:r.yerel,on2:r.on2}),d=Xm(),p=new Ge(f.userData.ekran.geometry,d);p.renderOrder=1,f.add(p),h.hepsi.forEach(O=>f.add(O.mesh));let x=h.saat.golge(),m=h.kelime.golge(),g=h.daire.golge();[x,m,g].forEach(O=>f.add(O));let v=sx();f.add(v.mesh),await oi();let b=new Ge(new Hi(240,240),ox());b.rotation.x=-Math.PI/2,b.position.y=gs,b.renderOrder=-1,a.add(b);let M=new Xf(i?.6:.72),T=new Zf;a.add(T.g),await oi();let E=new Kf(i?70:120);a.add(E.p);let _=new oo,S=[0,1,2,3,4].map(()=>new oo);[_,...S].forEach(O=>a.add(O.g));let A={tx:0,ty:1.5,tz:tn,lg:Math.log(4),ya:0,pi:0,ro:0,kx:0,ky:0,rx:0,ry:0,rz:0,px:0,py:0,pz:0,gun:0,parlak:1,kA:1,dA:0,ac:1,soy:0,vur:-1,uyg:0,dof:0,odak:0,ox:0,oy:0,k0az:-35,k0el:28,k0a:.55,sy:0,saz:78,sel:0,sa:0,sh:7,r2a:.25,r2az:150,ust:.25,arka:0,zemin:0,gisik:0,perde:1,zaman:-1,uyku:0,bas:0,lk:.7,la:1,kl:0,kg:0,tur:0,kn:0,bg:0,bi:0,bs:0,sen:0,cik:0,fg:0,yak:0,oyna:0,cz:0,par:0,le:0,lx:-.2,ly:.7,ek:-1,bb:0},y={...A},D={...A},L=y,F=O=>new Jt(O),U=Jf.aile,V=Jf.renk,q=(O,$,C)=>F(O).lerp(F($),C),N=V.paperBottom[1],X=(O,$=.6)=>[q(U[O].h4,N,$),q(U[O].h3,U[O].h4,.35),F(U[O].h2),F(U[O].h1)],W=[[q(U.review.h4,N,.72),q(U.review.h3,U.review.h4,.3),F(U.review.h2),F(U.review.h1)],[q(U.clay.h4,N,.45),F(U.clay.h3),F(U.clay.h2),F(V.paperBottom[0])],[q(U.quick.h4,N,.62),q(U.quick.h3,U.review.h4,.45),F(U.quick.h2),F(U.quick.h1)],[F(N),q(U.review.h4,V.vellumTop[1],.62),q(U.review.h3,V.vellumTop[1],.4),q(U.review.h1,U.review.h2,.45)]],I={bakir:W[0],kum:W[1],cam:X("level"),deniz:X("listen"),gece:X("night",.4)},lt=[[1,.7,.46],[1,.84,.66],[1,.52,.24],[1,.6,.33]],_t=[1,1,1],kt=new Jt,H=!0,dt=!0,it={w:1,h:1,a:1},Ct=performance.now(),yt=0,pt="G",Gt=null,Dt=0,qt=7,Bt=r.sozluk,Wt=null,ae=Bt[r.bas||0],pe=()=>t.classList.contains("sakli")?Wt||={...ae,a:r.m.hatirla,c:""}:ae,nt=null,oe=!1,xe={a:1,y:0,oto:!1};function Le(O,$=!0){ae=O,h.setKelime(O),_.yaz(O.w),v.yaz(O.a),$&&t.dispatchEvent(new CustomEvent("kelime",{detail:O})),H=!0}let le=u.uniforms,Ve=d.uniforms;[le,Ve].forEach(O=>{O.uA={value:M.t}});let en=0,G=()=>{let O=r.besli[en];S.forEach(($,C)=>$.yaz(O[C].w))},Ce=pl(".diller li"),Yt={s:Os(),so:1,k:Os(),ko:1},Qt=document.createElement("canvas").getContext("2d");function Mt(O){let $=getComputedStyle(O),C=O.getBoundingClientRect(),ut=parseFloat($.fontSize);Qt.font=`${$.fontStyle} ${$.fontWeight} ${ut}px ${$.fontFamily}`;let It=Qt.measureText("H"),bt=It.fontBoundingBoxAscent,Zt=It.fontBoundingBoxDescent;return{y:C.top+C.height/2+(bt-Zt)/2,x:C.left,cx:C.left+C.width/2,f:ut}}function ve(){if(!Gt)return;let O=ke("#sahne").getBoundingClientRect(),$=Math.exp(Gt.ac.lg),C=$/it.h,ut=Mt(ke(".o-s")),It=Mt(ke(".o-k b")),bt=ce=>Gt.ac.tx+(ce-it.w/2)*C,Zt=ce=>Gt.ac.ty-(ce-O.top-it.h/2)*C;Yt.so=ut.f*C/(300*ri),Yt.s.set(bt(ut.cx),Zt(ut.y),0),Yt.ko=It.f*C/(qf*ri),Yt.k.set(bt(It.x),Zt(It.y),0),Yt.s.set(Yt.s.x+Yt.so*(h.saat.ev.x-Ir(603)),Yt.s.y+Yt.so*(h.saat.ev.y-Lr(610)),tn+.004),Yt.k.set(Yt.k.x+Yt.ko*(h.kelime.ev.x-Ir(xa)),Yt.k.y+Yt.ko*(h.kelime.ev.y-Lr(ao)),tn+.004)}let zt=null,Ht=null,P=null,w=ke("#film"),Z=ke("#son"),ft=O=>`.k[data-k="${O}"]`,rt={},St=(O=!0)=>{let $=Ht?Ht.scrollTrigger.progress:null;zt&&zt.revert(),pt=ux(it.w,it.h,i),t.dataset.duzen=pt,Gt=Zm(pt,it.a,it.h);let C=pt==="M";zt=bi.context(()=>{Object.assign(y,A,Gt.ac,{par:C||pt==="T"||pt==="Y"?6:0}),ve();let ut=Ht=bi.timeline({defaults:{ease:"kamera",duration:1},onUpdate:()=>{H=!0},scrollTrigger:{trigger:w,start:"top top",end:"bottom bottom",scrub:i?.6:.9,onUpdate:()=>{H=!0},invalidateOnRefresh:!1}}),It=(ln,qe,fn,gr)=>ut.to(y,{...Gt[ln],duration:fn,ease:gr||"kamera"},qe),bt=(ln,qe,fn=.6,gr="sine.inOut")=>ut.to(y,{...ln,duration:fn,ease:gr},qe),Zt=(ln,qe)=>ut.set(y,ln,qe),ce=(ln,qe,fn,gr,Qf={})=>{ut.set(y,{...Gt[ln],...Qf},fn),ut.to(y,{...Gt[qe],duration:gr,ease:"none"},fn+.001)},De=(ln,qe,fn=.5,gr=".isik")=>{ut.set(ft(ln),{attr:{"data-on":1}},qe),ut.fromTo(ft(ln)+" "+gr,{"--i":0},{"--i":1,duration:fn,stagger:.09,ease:"sine.out"},qe)},Re=(ln,qe,fn=.3,gr=".isik")=>{ut.to(ft(ln)+" "+gr,{"--c":1,duration:fn,stagger:.03,ease:"sine.in"},qe),ut.set(ft(ln),{attr:{"data-on":0}},qe+fn+.1)},vn=(ln,qe,fn)=>{ut.set(y,{par:ln},qe),ut.set(y,{par:0},fn)};ut.set(ft("ac"),{attr:{"data-on":1}},0),Re("ac",.1,.32),Zt({par:0},.12),rt.el=1.9,It("el",.12,1.05,"power2.inOut"),It("el2",1.12,1.25,"sine.inOut"),bt({ac:0},.1,.95,"power3.inOut"),bt({perde:0},.1,.5),bt({dA:1},.8,.35),bt({k0a:.55,r2a:.95,ust:.4,lk:1,la:1.15},.5,.8),De("lamba",.62,.4),pt!=="G"&&vn(1,1,2.1),Re("lamba",2.06,.22),bt({le:.85},.9,.4),ut.fromTo(y,{lx:-.05},{lx:.82,duration:1.5,ease:"sine.inOut"},.9),ut.fromTo(y,{ly:.75},{ly:-.25,duration:1.5,ease:"sine.in"},.9),bt({le:0},2.3,.3),bt({parlak:.62,kA:.4},2.2,.4),bt({k0a:.1,ust:.05,r2a:.2},2.2,.4),It("kenar1",2.2,.95),bt(C?{sa:3.2,sy:9,saz:102,sel:3,sh:5}:{sa:2.6,sy:8,saz:112,sel:4,sh:5},2.2,.1,"none"),bt({sy:C?5:4.4},2.4,.75),De("kenar",C?2.62:2.5,.36),It("kenar2",3.1,1.2,"sine.inOut"),bt({sy:C?-3.5:-1.4},3.1,1.2),C&&bt({saz:95},3,1.3,"none"),rt.kenar=3.55;let ui=4.3,Nr=-1,Qi=C?1:-1;ce("mer1","mer2",ui,.62,{dof:.55,ox:0,oy:0,saz:150,sel:32,sy:0,sh:4,sa:0,k0a:.95,k0az:Nr*120,k0el:40,r2a:1,r2az:Nr*-150,ust:.5}),ut.fromTo(y,{k0az:Nr*120},{k0az:Nr*195,duration:.62,ease:"none"},ui+.001),ce("kose1","kose2",ui+.62,.5,{dof:.35,k0a:.35,k0az:Qi*60,k0el:50,sa:3.2,sel:40,sy:5,sh:3.4,r2a:.7,r2az:Qi*140,ust:.35,parlak:.9,kA:.8}),ut.fromTo(y,{saz:Qi*96},{saz:Qi*30,duration:.5,ease:"none"},ui+.621),Re("kenar",ui+.93,.16),C&&(ut.fromTo(ft("kenar"),{"--z":0},{"--z":1,duration:.3,ease:"sine.out"},2.4),ut.set(ft("kenar"),{"--z":0},ui+1.12));let wn=ui+1.12;rt.bak=wn+1.2,ce("bak1","bak2",wn,2.9,{sa:0,dof:C?0:.6,ox:Ir(xa)+1.5,oy:Lr(ao)+.25,ust:.3,r2a:.4,r2az:150,k0a:.9,k0az:-70,k0el:16,perde:pt==="T"?.9:0,parlak:1,kA:1,dA:1,zaman:.02,gun:0,uyku:0,...C?{rx:-Math.PI/2+.42,py:-1,zemin:0,arka:.2}:{}}),C?(ut.set(y,{parlak:fx,kA:.5,uyku:1},wn),vn(2,wn+.3,wn+2.8),[.1,.95,1.7,2.35].forEach((ln,qe)=>{let fn=wn+ln;Zt({zaman:(qe+.5)/4,gun:qe},fn-.05),bt({parlak:1,kA:1},fn,.12,"power1.out"),qe<3&&bt({parlak:fx,kA:.5},fn+[.62,.54,.44][qe],.12,"power1.in")})):ut.to(y,{zaman:1,gun:3,duration:2.5,ease:"none"},wn+.25),ut.to(y,{k0az:70,duration:2.8,ease:"none"},wn+.05),ut.to(y,{k0el:58,duration:1.4,ease:"sine.out",yoyo:!0,repeat:1},wn+.05),De("bak",wn+.04,.32),Re("bak",wn+1.24,.2),De("gun",wn+1.42,.35),Re("gun",wn+2.66,.2);let Ke=wn+2.9;rt.kat=Ke+2,C&&Zt({uyku:0,rx:-Math.PI/2,py:-6.78,...Gt.kat1},Ke),bt({dof:0,perde:0},Ke,.4),It("kat1",Ke,.85),bt({k0a:.95,k0az:-50,k0el:48,r2a:1,ust:.6,gun:3},Ke,.5),C&&bt({zemin:1,gisik:.6},Ke,.4),C?(bt({soy:.13},Ke+.25,.4,"agir"),Zt({bas:1},Ke+.35),vn(3,Ke+.45,Ke+1.4),It("kat2",Ke+1.2,.8),bt({soy:1},Ke+1.25,.75,"agir"),Zt({bas:0},Ke+1.4)):(bt({soy:1},Ke+.15,.85,"agir"),It("kat2",Ke+.85,1.7,"sine.inOut")),De("kat",Ke+.05,.4,".bas");let Kr=Ke+(C?1.75:.75);[0,1,3,2].forEach((ln,qe)=>{let fn=Kr+qe*.4;bt({vur:ln},fn-.06,.14),ut.fromTo(`.et[data-i="${ln}"]`,{"--i":0},{"--i":1,duration:.24,ease:"sine.out"},fn),(C||pt==="T")&&qe<3&&ut.to(`.et[data-i="${ln}"]`,{"--c":1,duration:.1},fn+.32)}),C&&It("kat3",Ke+2,1.4,"sine.inOut"),Re("kat",Kr+1.9,.2),!C&&pt!=="T"&&ut.to(ft("kat")+" .et",{"--c":1,duration:.2},Kr+1.9);let An=Kr+1.95;Zt({kl:0,kg:0,tur:0},An-.01),bt({kl:1},An,.1),bt({kA:0},An,.08),bt({kg:1},An+.05,.85,"power2.inOut"),It("soz1",An+.02,.95,"power2.inOut"),bt({soy:0},An+.1,.35),bt({parlak:C?.35:0},An+.05,.35),bt({k0a:.8,k0az:-48,k0el:34,r2a:1.1,r2az:150,ust:.9,vur:-1,arka:.1},An+.05,.5),bt({pz:-34,py:C?-20:-6},An,C?.36:.7,"power1.in"),C&&bt({rx:0},An+.05,.6),bt({zemin:1,gisik:.4},An+.3,.5),Zt({pz:-400},An+(C?.36:.72)),De("soz",An+.42,.4),pt!=="G"&&vn(5,An+1,An+2.4);let mr=An+.95,kr=mr+3.55;ut.to(y,{tur:6,duration:2.95,ease:"none"},mr),rt.soz=kr-.25,It("soz2",mr+.6,kr-mr-.6,"sine.inOut"),bt({k0az:-20,k0el:30},mr,kr-mr,"none"),Re("soz",kr,.2);let hi=kr-.02;rt.bes=hi+1.75,Zt({bs:1,bg:0,bi:0},hi),It("bes1",hi,.95,"power2.inOut"),bt({k0a:.9,k0az:-44,k0el:40,r2a:1.2,r2az:155,ust:.9,gisik:.34},hi,.8),bt({kl:0},hi+.1,.3,"none"),ut.to(y,{bg:5,duration:.46,ease:"none"},hi+(C?.36:.5)),It("bes2",hi+.96,2,"none"),De("bes",hi+.16,.4,".isik:not(.diller)"),De("bes",hi+1,.3,".diller"),ut.to(y,{bi:4,duration:1.5,ease:"sine.inOut"},hi+.9),Re("bes",hi+2.24,.18);let Ln=hi+2.55;rt.sen=Ln+1.6,bt({bg:0},Ln-.08,.26,"power1.in"),Zt({pz:C?-3:-4,py:C?-19:-21,ry:-.9,rx:0,rz:0,gun:0,zaman:-1,parlak:1,kA:1,dA:1,soy:0},Ln-.2),ut.to(y,{pz:0,py:0,ry:0,duration:.85,ease:"power3.out"},Ln-.18),It("sen1",Ln-.05,1),Zt({sen:1},Ln),Zt({bs:0},Ln+.6),bt({k0a:.85,k0az:-52,k0el:24,r2a:.9,r2az:150,ust:.5,gisik:.4,arka:.3},Ln+.1,.8),De("senin",Ln+.2,.35,pt==="Y"?".isik:not(.p-sag)":".isik"),pt==="Y"&&ut.fromTo(".senin .p-sag",{"--i":0},{"--i":1,duration:.35,ease:"sine.out"},Ln+.62),It("sen2",Ln+1.02,2.5,"sine.inOut"),Re("senin",Ln+3.4,.22);let zn=Ln+3.55;rt.oyun=zn+2.9,It("oyun0",zn-.1,.8),bt({uyg:1},zn+.05,.32),bt({kA:0},zn,.2),bt({k0a:.1,ust:.08,arka:0,k0az:-60,zemin:0,gisik:0,la:.5,sen:0},zn,.5),bt({fg:1},zn+.1,.26),C&&(Zt({bb:1},zn+.62),It("dal",zn+.55,.75,"power2.inOut"),Zt({oyna:1},zn+1.2),vn(7,zn+1.3,zn+2.9),ut.to(y,{yak:2.99,duration:1.6,ease:"none"},zn+1.5),Zt({oyna:0},zn+3.05));let Dn=C?zn+3.1:zn+.55;rt.oyun=Dn+2.1,C&&Zt({bb:0},Dn+.42),It("oyun1",Dn,.95),bt({cik:1},Dn,C?.7:.95,"none"),bt({r2a:.12},Dn,.5),De("oyun",C?Dn+.3:zn+.22,.4,".isik:not(.not)"),De("oyun",C?Dn+.3:zn+.22,.08,".not"),ut.set(".oyna",{pointerEvents:"auto"},Dn+.5),ut.to(y,{yak:20,duration:1.7,ease:"power1.in"},Dn+.85),It("oyun2",Dn+1,1.9,"sine.inOut"),ut.set(".oyna",{pointerEvents:"none"},Dn+2.8),Re("oyun",Dn+2.8,.22);let Vi=Dn+2.95,Ur=7,Rn=.52;rt.uyg=[...Array(Ur)].map((ln,qe)=>Vi+.45+(qe+.55)*Rn),bt({fg:0},Vi-.12,.3,"power2.in"),Zt({ek:0},Vi),It("uyg1",Vi-.05,.8),bt({k0a:.75,k0az:-50,k0el:26,r2a:1.1,r2az:148,ust:.55,arka:.42,la:1},Vi,.5),De("uyg",Vi+.1,.4,".isik:not(.davet)"),De("uyg",Vi+.1,.08,".davet"),ut.to(y,{ek:Ur-.01,duration:Ur*Rn,ease:"none"},Vi+.45),It("uyg2",Vi+.75,Ur*Rn-.3,"sine.inOut");let fi=Vi+.45+Ur*Rn;ut.to(ft("uyg"),{attr:{"data-son":1},duration:.01},fi-.02),Re("uyg",pt==="G"||pt==="Y"?fi+.1:fi-.02,.22),It("ince",fi,.7),ut.fromTo(".fiyat",{opacity:0},{opacity:1,duration:.32,ease:"none"},fi+.24),ut.to(y,{ry:-Math.PI/2,duration:.72,ease:"power2.inOut"},fi+.02),bt({uyg:0,parlak:0},fi+.42,.25),bt({k0a:.1,k0az:0,k0el:0,ust:.12,r2a:.05,r2az:90,sa:1.5,saz:0,sel:0,sy:0,sh:30,la:1.25,arka:0},fi+.15,.5),bt({cz:1},fi+.42,.75,"power2.inOut"),ut.to({},{duration:.02},fi+1.16)}),w.style.height=Ht.duration()*$b[pt]+100+"vh",O&&Tt($)},Tt=(O=null)=>{let $=pt==="M",C=pt==="G"||pt==="Y";Object.assign(D,A,Gt.bit,{ac:0,perde:0,dA:1,parlak:0,kA:0,gun:0,ry:-Math.PI/2,k0a:.1,k0az:0,k0el:0,ust:.12,r2a:.05,r2az:90,sa:1.5,saz:0,sel:0,sy:0,sh:30,la:1.25,cz:1,zemin:0,gisik:0,sen:1,kn:0,kl:0}),zt.add(()=>{P=bi.timeline({onUpdate:()=>{H=!0},scrollTrigger:{trigger:Z,start:()=>"top "+Math.round(it.h*J()),end:"bottom bottom",scrub:.6,onUpdate:()=>{H=!0}}});let ut=bi.timeline({defaults:{ease:"sine.inOut"}});ut.to(D,{cz:0,duration:C?.24:.2,ease:"power2.inOut"},0).to(D,{ry:0,duration:C?.34:.36,ease:"power2.inOut"},C?.02:.12).to(D,{parlak:1,kA:1,duration:.12},.05).to(D,{sa:0,duration:.3},.12).to(D,{k0a:.85,k0az:-48,k0el:26,r2a:.8,r2az:150,ust:.5,arka:$?.2:.3,duration:.36},.08),C&&ut.fromTo(".sss",{opacity:1},{opacity:0,duration:.08,ease:"none"},0).fromTo(".son-m .isik",{"--i":0},{"--i":1,duration:.16,stagger:.03,ease:"sine.out"},.08),$?ut.to(D,{...Gt.ac,duration:.5,ease:"power2.inOut"},.4).to(D,{ac:1,dA:0,perde:1,duration:.42,ease:"power2.inOut"},.46):ut.to(D,{zemin:1,gisik:.42,duration:.3},.24).to(D,{kn:1,duration:.4,ease:"power2.out"},.4).fromTo(".cevir",{"--i":0},{"--i":1,duration:.2},.7),ut.to({},{duration:.02},1),P.add(ut,$?.3:C?0:.16)}),de.refresh(),O!==null&&scrollY<w.offsetHeight&&scrollTo(0,O*(w.offsetHeight-it.h)),Lt(),H=!0};function J(){return pt==="G"||pt==="Y"?.66:0}let at=0,vt=1;function Lt(){at=w.offsetTop+w.offsetHeight-it.h,vt=Z.offsetTop-Math.round(it.h*J());let O=ke(".omurga"),$=O.getBoundingClientRect();qt=so*it.h/Math.max(8,$.width),rt.kx=2*($.left+$.width/2)/it.w-1}function k(O){let $=qt/it.h,C=li(scrollY,at,vt),ut=.5-Math.min(.16*it.h,150)/it.h,It=-Pr/2+qt*.12,bt=(vt-at)*$;Dt=Math.max(0,bt+It-Pr/2+ut*qt);let Zt={tx:0,ty:Pr/2+Dt-ut*qt-(C-at)*$,tz:0,ya:0,pi:0,ro:0,kx:rt.kx,ky:0,lg:Math.log(qt)},ce=O.cz,De=L===D?0:Dt*(1-ce);Dt*=ce;for(let Re in Zt)O[Re]=Pn(O[Re],Re==="ty"&&L===y?Zt.ty-De:Zt[Re],ce)}function st(O=!0){let $=t.clientWidth,C=ke("#olcu").offsetHeight||innerHeight;$===it.w&&Math.abs(C-it.h)<2||(it={w:$,h:C,a:$/C},n.setPixelRatio(s),n.setSize($,C,!1),e.style.width=$+"px",e.style.height=C+"px",l.boyutla($*s|0,C*s|0),o.aspect=$/C,O&&St())}let tt={x:-.35,y:.4,hx:-.35,hy:.4,e:0,he:0,vx:0,vy:0},xt=(O,$)=>{tt.hx=li(O/it.w*2-1,-1,1),tt.hy=li(1-$/it.h*2,-1,1),!tt.he&&tt.e<.02&&(tt.x=tt.hx,tt.y=tt.hy),tt.he=1,H=!0};addEventListener("pointermove",O=>{O.pointerType!=="touch"&&xt(O.clientX,O.clientY)},{passive:!0}),document.addEventListener("pointerleave",()=>{tt.he=0,H=!0});for(let O of["touchstart","touchmove"])addEventListener(O,$=>{let C=$.touches[0];C&&xt(C.clientX,C.clientY-36)},{passive:!0});for(let O of["touchend","touchcancel"])addEventListener(O,$=>{$.touches.length||(tt.he=0,H=!0)},{passive:!0});function At(O){let $=0;for(let ut=Math.ceil(O/8),It=O/1e3/ut;ut-- >0;)tt.vx+=((tt.hx-tt.x)*95-tt.vx*17)*It,tt.vy+=((tt.hy-tt.y)*95-tt.vy*17)*It,tt.x+=tt.vx*It,tt.y+=tt.vy*It;Math.abs(tt.hx-tt.x)+Math.abs(tt.hy-tt.y)+Math.abs(tt.vx)*.1>.002&&($=1);let C=tt.he-tt.e;Math.abs(C)>.004?(tt.e+=C*(1-Math.exp(-O/(tt.he?180:900))),$=1):tt.e=tt.he,$&&(H=!0)}let ct=Os(),gt=Os(),Q=Os(),ht=Os(),mt=Os(),ot=Os(),wt=[],se=new Ie,jt=0,Xe=-1,un=0,ye={tur:0,v:0},ie={at:-1,p:0,yon:1},be=[],xn=0;function Ue(){xn||(xn=1,(async()=>{let O=Math.max(0,Math.floor(y.ek)),$=r.uyg.length;for(let C=0;C<$;C++){let ut=(O+C)%$,It=new Image;It.src=r.uyg[ut];try{await It.decode()}catch{continue}await new Promise(requestAnimationFrame);let bt=new Jn(It);bt.colorSpace=Vn,bt.anisotropy=8,bt.minFilter=Pi,bt.needsUpdate=!0,n.initTexture(bt),be[ut]=bt,H=!0}})())}let In=O=>{ie.at=O;let $=O<0?M.t:be[O];le.uA.value=Ve.uA.value=$};function Kn(O,$=!1){let C=y.kl>.01?R():0;if($||y.kg<.5)ye.tur=y.kl>.01?C:0,ye.v=0;else if(Math.abs(C-ye.tur)+Math.abs(ye.v)>.002){for(let bt=Math.ceil(O/8),Zt=O/1e3/bt;bt-- >0;)ye.v+=((C-ye.tur)*62-ye.v*14.5)*Zt,ye.tur+=ye.v*Zt;H=!0}else ye.tur=C;let ut=Math.min(6,Math.floor(y.ek));if(Ht&&Ht.time()>rt.sen&&Ue(),ut!==ie.at||ie.p){let bt=ut<0||be[ut];if($)bt&&In(ut),ie.p=0;else if(!ie.p&&y.uyg<.5)bt&&In(ut);else if(!ie.p&&bt&&(ie.p=1e-4,ie.yon=ut>ie.at?1:-1),ie.p){let Zt=ie.p;ie.p+=O/560,Zt<.5&&ie.p>=.5&&In(ut<0||be[ut]?ut:ie.at),ie.p>=1&&(ie.p=0)}H=!0}let It=ut<0?0:ut;if(It!==Kn.l){Kn.l=It;let bt=ke("span",Rt[It]).offsetHeight;Rt[It].parentNode.style.setProperty("--uz",bt+"px"),Rt.forEach((Zt,ce)=>{Zt.toggleAttribute("data-on",ce===It);let De=ke("button",Zt);ce===It?De.setAttribute("aria-current","true"):De.removeAttribute("aria-current")})}}let sn=()=>{let O=ie.p;return O?ie.yon*(O<.5?-Math.PI/2*(O*2)**1.7:Math.PI/2*(2-O*2)**2.2):0},an=[new oo,new oo],hn=[{a:0,m:null},{a:0,m:null}];an.forEach(O=>a.add(O.g));let Ri=pl(".duran b");function Bs(O){let $=Math.exp(O.lg)/it.h,C=ce=>(ce/it.w*2-1-O.kx)*it.a*Math.exp(O.lg)/2,ut=ce=>O.ty+(.5-ce/it.h)*Math.exp(O.lg),It=ke(".seviyeler [data-isik] b[data-k3]"),bt=[It,null],Zt=1e9;for(let ce of Ri){let De=ce.getBoundingClientRect(),Re=Math.abs(De.top-it.h*.42);De.bottom>40&&De.top<it.h&&Re<Zt&&(Zt=Re,bt[1]=ce)}an.forEach((ce,De)=>{let Re=bt[De],vn=hn[De],ui=Re&&Re.getBoundingClientRect();if(!Re||O.cz<.97||ui.bottom<40||ui.top>it.h+40){ce.g.visible=!1,vn.m=null;return}vn.m!==Re&&(vn.m=Re,vn.a=1,ce.yaz(Re.textContent));let Nr=getComputedStyle(Re),Qi=parseFloat(Nr.fontSize)*(parseFloat(Nr.scale)||1),wn=Math.min(Qi,(Re.parentElement.clientWidth||Qi*ce.k.en)/ce.k.en),Ke=wn*$,Kr=pt==="G"||pt==="Y"||pt==="T"&&Re.dataset.k3==="sag",An=Kr?ui.right-ce.k.en*wn/2:ui.left+ce.k.en*wn/2,mr=ut(ui.top+Qi*.8),kr=(ui.top+Qi/2)/it.h-.5;ce.koy({x:C(An),y:mr,z:0,boy:Ke,don:(Kr?.34:-.34)+kr*.5+vn.a*vn.a*1.5,ag:4.6,derin:Ke*.42,isik:1,parla:2.2,gor:Ki(1.15-vn.a),ayna:De?1:0,sonme:9/Ke,yer:mr+ce.k.alt*Ke})})}let En={},ee={x:0,y:0,e:0},qn=new Gl,$r=new ne,_s=new nr,zi=Os(),R=()=>li(Math.round(y.tur),0,6),z=O=>li(O.tur-($e()?B.a/ai:0),0,6),et=O=>{let $=Math.floor(O);return $-1+Ki((O-$-.28)/.44)};function Y(){let O=L===y,$=pt==="M",C=Object.assign(En,L),ut=new Date;if(ee.e=Math.max(tt.e,O?C.le:0),ee.x=Pn(C.lx,tt.x,O&&C.le>.001?tt.e:1),ee.y=Pn(C.ly,tt.y,O&&C.le>.001?tt.e:1),O&&(C.tur=ye.tur),O&&(B.h>5e-4&&(C.soy=Math.max(C.soy,B.h),B.h>.55&&y.soy<.5&&(C.vur=B.vur),y.soy<.5&&(C.ky-=.055*B.h,C.lg+=.05*B.h)),B.uy>.002&&C.uyku&&(C.parlak=Math.max(C.parlak,B.uy),C.kA=Math.max(C.kA,B.uy))),Dt=0,C.cz>0){k(C);let Et=C.cz;ee.x=Pn(ee.x,rt.kx,Et),ee.y=Pn(ee.y,1-2*(uo??it.h*.4)/it.h,Et),ee.e=Pn(ee.e,1,Et)}let It=ee.e*C.lk*(1-C.uyg*.7),bt=C.cz>.98,Zt=Math.exp(C.lg),ce=Zt/(2*Math.tan(11*lo)),De=(1-C.ac)*(1-C.cz)*($?.6:1),Re=(C.ya+ee.x*ee.e*2.4*De)*lo,vn=(C.pi+ee.y*ee.e*1.5*De)*lo;ct.set(C.tx,C.ty,C.tz),gt.set(Math.sin(Re)*Math.cos(vn),Math.sin(vn),Math.cos(Re)*Math.cos(vn)),o.position.copy(ct).addScaledVector(gt,ce),o.up.set(0,1,0),o.lookAt(ct),o.rotateZ(C.ro*lo),o.near=Math.max(.05,ce*.12),o.far=ce+140,o.updateProjectionMatrix(),o.projectionMatrix.elements[8]=-C.kx,o.projectionMatrix.elements[9]=-C.ky,o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.updateMatrixWorld();let ui=$e()?0:B.a*(1-C.cz);f.visible=C.pz>-60,f.position.set(C.px,C.py,C.pz),f.rotation.set(C.rx+B.b*(1-C.cz),C.ry+ui+(O&&C.uyg>.5?sn():0),C.rz),f.userData.mat.uniforms.uz.value=Dt,f.userData.mat.uniforms.duz.value=Ki(C.cz*3),f.userData.ekran.visible=Dt<.01||!O,f.updateMatrixWorld(!0);let Nr=(C.gun%4+4)%4,Qi=Math.floor(Nr)%4,wn=(Qi+1)%4,Ke=Ki(Nr-Math.floor(Nr)),Kr=nt&&!oe?C.sen:0;for(let Et=0;Et<4;Et++)si.dv.value[Et].copy(W[Qi][Et]).lerp(W[wn][Et],Ke),Kr>0&&si.dv.value[Et].lerp(I[nt][Et],Kr);for(let Et=0;Et<3;Et++)_t[Et]=Pn(lt[Qi][Et],lt[wn][Et],Ke);si.fK.value=oe?C.sen:0;let An=C.k0az+ee.x*46*It*(1-C.cz),mr=C.k0el+(ee.y*34-4)*It*(1-C.cz),kr=An*lo,hi=mr*lo;si.yon.value.set(Math.sin(kr)*Math.cos(hi)*1.1,Math.sin(hi)+.25).normalize(),si.perde.value=C.perde;let Ln=z(C),zn=Math.cos(Ln*ai),Dn=C.kl>.01?Pn(1,.62+.38*Ki((zn+.15)/1),C.kg):1;zc(0,{az:An,el:mr,d:26,w:15,h:15,y:C.ty*C.cz,r:_t,a:C.k0a*1.5*Dn}),zc(1,{az:C.saz+(O&&C.cz<.5?ee.x*10*It:0),el:C.sel,d:15,w:1.5,h:C.sh,y:(C.cz>.5?C.ty:0)+C.sy+(C.cz<.5?ee.y*3.4*It:0),r:[1,.985,.96],a:C.sa*2.2*(C.cz>.5?.42:1)}),zc(2,{az:C.r2az,el:10,d:24,w:3.4,h:26,y:C.cz>.5?C.ty:0,r:[1,.94,.86],a:C.r2a*2.2*Dn}),zc(3,{az:-12,el:78,d:20,w:20,h:3.2,y:C.ty*C.cz,r:[1,.98,.95],a:C.ust*2*Dn}),$r.set(ee.x,ee.y),qn.setFromCamera($r,o),_s.setFromNormalAndCoplanarPoint(gt,ct),qn.ray.intersectPlane(_s,ot)||ot.copy(ct),ot.addScaledVector(ht.copy(o.position).sub(ot).normalize(),C.cz>.5?1.5:Zt*.2+.4),Qe.lP.value.set(ot.x,ot.y,ot.z,It*C.la*(.55+Zt*.062)*(1-C.ac)*(C.cz>.5?1.5:1)),se.copy(f.matrixWorld).invert(),Q.copy(o.position).applyMatrix4(se),ht.copy(qn.ray.direction).transformDirection(se);{let Et=Math.abs(ht.z)>1e-4?(tn-Q.z)/ht.z:0;si.lE.value.set(li(Q.x+ht.x*Et,-9,9),li(Q.y+ht.y*Et,-12,12),0,Et>0?It*(C.ac>.5?.95:.7):0)}let Vi=C.parlak,Ur=C.soy>5e-4;le.parlak.value=Ur?0:Vi,Ve.parlak.value=Vi*(C.vur>.5?Pn(1,$?.8:.5,li(C.vur+.5)):1),p.visible=Ur,le.uyg.value=Ve.uyg.value=C.uyg,le.ada.value=1-Ki((C.ac-.35)*2.2),Ve.ada.value=Ur?0:1;let Rn=C.soy,fi=$?1.35:1;p.position.z=tn+Rn*2.4*fi;let ln=[1.2,4.4,8.2,6.4].map(Et=>Et*fi);if([h.durum,h.saat,h.kelime,h.daire].forEach((Et,Be)=>{let Fn=Et.mat.uniforms,di=C.ac;if(Et.mesh.position.copy(Et.ev),Et.mesh.scale.setScalar(1),di>0&&(Be===1&&(Et.mesh.position.lerp(Yt.s,di),Et.mesh.scale.setScalar(Math.pow(Yt.so,di))),Be===2&&(Et.mesh.position.lerp(Yt.k,di),Et.mesh.scale.setScalar(Math.pow(Yt.ko,di)))),Be===2&&Rn>0){let mi=1+Rn*($?1.35:1.15);Et.mesh.scale.multiplyScalar(mi),Et.mesh.position.x+=(Et.ev.x-Ir(xa))*(mi-1),Et.mesh.position.y-=Rn*($?.6:1.5)}Be===3&&Rn>0&&!$&&(Et.mesh.position.x+=Rn*.9,Et.mesh.position.y-=Rn*3.3),Et.mesh.position.z+=Rn*(Be===0?2.4*fi:ln[Be]);let pi=C.kA*(Be===0||Be===3?C.dA:1);(Be===2||Be===3)&&(pi*=xe.a),Be===2&&C.kl>0&&O&&(pi*=1-C.kl),Fn.alfa.value=pi,Be===2&&(Et.mesh.position.y+=xe.y*Et.mesh.scale.x);let ya=Be===0?1:Be,Ma=Math.abs(C.vur-ya)<.5;Fn.parlak.value=Rn>0&&C.vur>-.5?Pn(1,Ma?1:$?.6:.42,Rn):1,Fn.cizgi.value=Be===0?0:Rn*.5*(Ma?1:.3),Et.mesh.visible=pi>.003}),[[x,h.saat],[m,h.kelime],[g,h.daire]].forEach(([Et,Be])=>{Et.visible=Ur,Ur&&(Et.position.copy(Be.ev),Et.position.z=tn+Rn*2.4*fi+.01,Et.position.x-=si.yon.value.x*Rn*1.1,Et.position.y-=si.yon.value.y*Rn*.9,Et.scale.setScalar(1+Rn*.05),Et.material.uniforms.alfa.value=Rn*.75*C.kA)}),v.koy(!O||C.sen>.5?1:0),C.zaman>=0&&C.kl<.4){let Et=C.uyku?B.vs:0,Be=450+Math.round(C.zaman*186)*5+Et*205;ut.setHours(0,Be,0,0);let Fn=r.gunKelime.concat([ae]),di=Fn.length,pi=Math.min(di-1,Math.floor(C.zaman*di)),ya=C.zaman*di-pi;if(h.setKelime(Et?Bt[(Bt.indexOf(ae)+Et+pi)%r.ilkDil]:Fn[pi]),!C.uyku){let Ma=Math.min(pi?ya:1,pi<di-1?1-ya:1);xe.a=Ki(Ma*12),xe.oto=xe.a<1}}else xe.oto&&(xe.a=1,xe.oto=!1),xe.el||h.setKelime(pe());h.setSaat(ut);let qe=!O&&C.kn>.001,fn={G:12.4,Y:12,T:11.4,M:11.2}[pt],gr=Math.min(5,fn/(_.k?_.k.en:3)),Qf=gs-(_.k?_.k.alt:0)*gr;if(O&&C.kl>.002){let Et=1+($?1.35:1.15),Be=qf*ri*Et,Fn=Ki(C.kg),di=h.kelime.ev;Q.set(Ir(xa)+_.k.en*Be/2,Lr(ao)-($?.6:1.5),di.z+8.2*fi),$&&(Q.applyMatrix4(se.makeRotationX(-Math.PI/2*(1-Fn))),Q.y-=6.78*(1-Fn));let pi=Math.exp(Pn(Math.log(Be),Math.log(gr),Fn));_.koy({x:Pn(Q.x,0,Fn),y:Pn(Q.y,Qf,Fn),z:Pn(Q.z,0,Fn),boy:pi,don:Pn(0,.4+Ln*ai,Fn),ag:et(Ln),derin:Ln<.28?.05+.05*Fn:null,isik:Dn*(1.25-.35*li(Ln)),gor:C.kl,yer:gs,ayna:C.zemin>.01?1:0}),_.m.rotation.x=$?-Math.PI/2*(1-Fn):0}else if(qe){let Et=Math.min(3.4,($?7:9.2)/_.k.en);_.koy({x:$?0:Pn(3,1.2,C.kn),y:gs-_.k.alt*Et,z:Pn(9,4.6,C.kn),boy:Et,don:.24+(1-C.kn)*.62,ag:5,derin:1.3,isik:1,gor:Ki(C.kn*1.6),yer:gs}),_.m.rotation.x=0}else _.g.visible=!1;if(C.bs){let Et={G:3.1,Y:3.1,T:3.4,M:2.75}[pt],Be={G:4.9,Y:4.9,T:5,M:4.7}[pt],Fn={G:-10.5,Y:-10.2,T:-6.4,M:-5.6}[pt],di={G:2.3,Y:2.2,T:1,M:.5}[pt],pi=-14,ya=(mi,ji)=>Fn+ji*di+mi.k.en*Et/2;tt.e>.5&&tt.he&&O?j(Be):B.bi=null;let Ma=B.bi??C.bi;B.bs+=(Ma-B.bs)*.16,Math.abs(Ma-B.bs)>.004&&(H=!0),S.forEach((mi,ji)=>{let td=li(C.bg-ji),ed=Ki(1.15-Math.abs(B.bs-ji)*1.3)*Ki(C.bg-4.2);mi.koy({x:ya(mi,ji),z:pi-ji*Be,y:gs-mi.k.alt*Et,boy:Et,don:.1,ag:Pn(3,4.6,Ki(td)),derin:.9,isi:ed,parla:.42,isik:1,gor:Ki(td*3),yer:gs});let gl=Ce[ji];if(gl){let e0=(Mx,Sx=.5)=>Q.set(Mx,gs+mi.k.ust*Et*Sx-mi.k.alt*Et,pi-ji*Be).project(o),nd=!1;pt==="M"&&(e0(Fn+ji*di+mi.k.en*Et,.3),nd=(Q.x*.5+.5)*it.w>it.w-84),(nd||pt!=="M")&&e0(Fn+ji*di),gl.toggleAttribute("data-ust",nd),gl.style.transform=`translate3d(${((Q.x*.5+.5)*it.w).toFixed(1)}px,${((.5-Q.y*.5)*it.h).toFixed(1)}px,0)`,gl.style.setProperty("--l",ed.toFixed(2)),gl.style.opacity=Ki(td*2)}Qe.fP.value[ji].set(ya(mi,ji),gs+1.3,pi-ji*Be+1.5,ed*1.6)});for(let mi=5;mi<io;mi++)Qe.fP.value[mi].w=0;Qe.fA.value=2.2,T.g.visible=!1}else S.forEach(Et=>{Et.g.visible=!1});let zs=b.material.uniforms,xx=_.g.visible||C.bs;b.visible=C.zemin>.002,b.material.depthWrite=!xx,zs.gor.value=C.zemin,zs.tM.value[0].copy(f.matrixWorld).invert(),zs.tP.value[0]=f.visible?Vi*(1-C.uyg):0,zs.isik.value=C.gisik*Dn,zs.eR.value.copy(si.dv.value[1]).lerp(si.dv.value[2],.5).multiplyScalar(.8),zs.nt.value=f.visible?1:0;{let Et=_.g.visible?_:null;zs.kB.value.set(Et?Et.k.en*Et.boy/2:0,Et?Et.u.derin.value*Et.boy/2:0,Et?Et.m.rotation.y:0,Et?li(Et.u.ag.value*.22+.35)*Et.u.gor.value*(O?C.kg:1):0),Et&&zs.kP.value.set(Et.m.position.x,Et.m.position.z)}C.bs||(C.fg>.001||T.g.visible?(Pe.ilerle(C),T.koy({cik:C.cik,gor:C.fg,at:Pe.at,telefon:f.matrixWorld,...{G:{rx:8.8,rz:7.4,cy:-3.5,egim:.6},Y:{rx:8.8,rz:7.4,cy:-3.5,egim:.6},M:{rx:6.4,rz:6.6,cy:-3.4,egim:.66,buyuk:1.5},T:{rx:8.2,rz:7.2,cy:-3.6,egim:.62}}[pt]}),Qe.fA.value=C.fg*7):Qe.fA.value=0),l.u.dof.value=C.dof,l.u.odak.value=-Q.set(C.dof>0&&C.ox?C.ox:C.tx,C.dof>0&&C.ox?C.oy:C.ty,C.tz).applyMatrix4(o.matrixWorldInverse).z+C.odak,l.u.yk.value.set(o.near,o.far);let vx=.5+.6*Math.sin(kr)*(Math.cos(kr)<0?.7:1),yx=.52+.62*Math.sin(hi),Gc=It*(1-C.ac);l.u.lam.value.set(Pn(vx,ee.x*.5+.5,Gc),Pn(yx,ee.y*.5+.5,Gc),Pn(.12+C.k0a*.95*Dn,.55+.45*C.k0a,Gc*.85)),mt.set(C.px,C.py+1,C.pz).project(o),l.u.arka.value.set(_t[0],_t[1]*.66,_t[2]*.44).multiplyScalar(C.arka*.05),l.u.arkaY.value.set(mt.x*.5+.5,mt.y*.5+.5);let jf=Gc*(1-C.fg)*(C.dof>.5?.3:1);if(E.p.visible=jf>.02,jf>.02){let Et=E.u;Et.m.value.copy(ct),Et.b.value=Zt,Et.z.value=un,Et.l.value.set(ee.x,ee.y,0,0),Et.k.value=jf,Et.px.value=s*(it.h/900)*1.5,Et.a.value=it.a}O&&C.cz>.9?Bs(C):an.forEach((Et,Be)=>{Et.g.visible=!1,hn[Be].m=null}),O&&(Ft(C),on(C,Ln))}function j(O){let $=1e9,C=0;S.forEach((ut,It)=>{Q.set(0,gs+1.1,-14-It*O).project(o);let bt=Math.abs(Q.y-tt.y);bt<$&&($=bt,C=It)}),B.bi=C}let Rt=pl(".uyg li"),Ut=pl(".et"),Pt=[0,1,3,2];function Ft(O){pt!=="G"&&pt!=="Y"||O.soy<.02||O.kl>.5||[0,1,2,3].forEach($=>{let C=Ut[$];if($===0)Q.set(ii.w/2*.96,5.6,tn+2.4*O.soy);else{let ce=[0,h.saat,h.kelime,h.daire][$].mesh;Q.copy(ce.position),Q.x+=($===2?(h.kelime.mat.uniforms.sag.value-.5)*770*ri+.15:[0,1.8,0,.6][$])*ce.scale.x}Q.applyMatrix4(f.matrixWorld).project(o);let ut=(Q.x*.5+.5)*it.w,It=(-Q.y*.5+.5)*it.h,bt=C._x??=C.parentElement.offsetLeft,Zt=it.h*(.45+$*.122);C.style.transform=`translate3d(0,${Zt.toFixed(1)}px,0)`,C.style.setProperty("--v",(It-Zt-13).toFixed(1)+"px"),C.style.setProperty("--u",Math.max(0,bt-ut-14).toFixed(1)+"px")})}let Xt=ke(".cetvel"),$t=Xt?pl("li",Xt):[],_e=ke(".donus b"),Vt=ke(".donus small"),ue=ke(".donus time");function on(O,$){if(O.kl<=0)return;Xt.style.setProperty("--x",$.toFixed(4));let C=Math.round($);if(C!==Xe){Xe=C,$t.forEach((It,bt)=>It.toggleAttribute("data-on",bt===C));let ut=new Date;ut.setDate(ut.getDate()+Zb[C]),_e.textContent=Yb[C],Vt.textContent=C?C===1?r.m.gun1:r.m.gunN:r.m.bugun,ue.textContent=new Intl.DateTimeFormat(r.yerel,{day:"numeric",month:"long",weekday:"long"}).format(ut),ke(".donus").toggleAttribute("data-bugun",!C)}}let Pe=cx(r,M,T,()=>{H=!0}),Oe=()=>{if(L.ac<.5)return;let O=Bt.indexOf(ae),$=Bt[(O<r.ilkDil?O+1:0)%r.ilkDil];xe.el=1,bi.timeline({onUpdate:()=>{H=!0}}).to(xe,{a:0,y:.1,duration:.16,ease:"power2.in"}).add(()=>{xe.el=0,Le($),ve()}).fromTo(xe,{y:-.12},{a:1,y:0,duration:.5,ease:"power3.out",immediateRender:!1})},Bn=null;t.addEventListener("anlam",O=>{va(6),ve(),v.yaz(ae.a),Bn?.kill();let $={t:0,a:O.detail};Bn=bi.to($,{t:1,duration:.45,ease:"power3.inOut",onUpdate:()=>{xe.el||h.setKelime(ae,$),H=!0}})}),ke(".o-k").addEventListener("click",()=>{va(6),t.classList.contains("sakli")?t.dispatchEvent(new Event("ac-anlam")):Oe()}),t.addEventListener("kelime-yaz",()=>{ve(),bi.fromTo(xe,{a:0,y:-.06},{a:1,y:0,duration:.6,ease:"power2.out",onUpdate:()=>{H=!0}})});let B={h:0,hv:0,basH:0,vur:0,vurT:0,uy:0,uyH:0,vs:0,bi:null,bs:0,dx:0,x0:0,y0:0,a:0,b:0,va:0,vb:0,ha:0,hb:0,tut:0,x:0,y:0,fold:!1,n0:0,hd:null};function $e(){return L===y&&y.kl>.5&&y.kg>.5&&!y.bs}let Ee=()=>L===y&&(y.uyg>.5||y.bs||y.cz>.02||y.ac>.35)||L===D&&D.cz>.4?0:li((Math.exp(L.lg)-4)/9,.12,1),Dr="a,button,input,label,form,summary,select",Yn=O=>{if(!(L.ac>.35||O.button>0||!O.isPrimary||O.target.closest(Dr))&&(B.x0=O.clientX,B.y0=O.clientY,!(L===y&&y.oyna))){if(L===y&&y.bas){B.basH=1,va(3),H=!0;return}Ee()&&(B.tut=1,B.n0=Math.round((B.hd??B.a)/ai),B.x=O.clientX,B.y=O.clientY,B.ha=B.a,B.hb=B.b,t.classList.add("tuttu"))}},co=O=>{if(B.basH&&Math.abs(O.clientX-B.x0)+Math.abs(O.clientY-B.y0)>40&&(B.basH=0),B.tut!==1)return;Math.abs(O.clientX-B.x0)>24&&va($e()?5:1);let $=Ee();B.ha+=(O.clientX-B.x)*($e()?{M:.03,T:.016}[pt]||.0095:.0092*$),O.pointerType==="mouse"&&!$e()&&(B.hb=li(B.hb+(O.clientY-B.y)*.004*$,-.45,.45)),B.x=O.clientX,B.y=O.clientY,H=!0},Fr=()=>{if(B.basH=0,B.tut===1){if(B.va=li(B.va,-9,9),B.hdT=$e(),!B.hdT)B.hd=Math.round((B.a+li(B.va*.25,-2.4,2.4))/ai)*ai;else{let O=pt==="M",$=B.x-B.x0,C=B.n0+(Math.abs($)<(O?30:80)?0:Math.sign($)*Math.max(1,Math.round(Math.abs($)/(O?260:680))));B.hd=li(C*ai,-(6-R())*ai,R()*ai)}B.tut=0,t.classList.remove("tuttu")}};for(let O of[ke("#sahne"),ke(".son-y")])O.addEventListener("pointerdown",Yn);addEventListener("pointermove",co,{passive:!0}),addEventListener("pointerup",Fr),addEventListener("pointercancel",Fr);let ci=ke(".cevir input");ci.addEventListener("input",()=>{B.tut=2,B.hd=null,B.ha=ci.value*lo,H=!0});for(let O of["change","blur"])ci.addEventListener(O,()=>{B.tut===2&&setTimeout(()=>{(document.activeElement!==ci||O==="blur"||matchMedia("(pointer:fine)").matches&&!ci.matches(":focus-visible"))&&(B.tut=0)},O==="blur"?0:500)});function Te(O){if((B.fold||B.hdT!==$e())&&(B.hd=null),!$e()&&!B.tut){let $=Math.round(B.a/ai)*ai;$&&(B.a-=$,B.hd!==null&&(B.hd-=$))}if(!B.tut){let $=B.hd??(B.fold?0:Math.round(B.a/ai)*ai);if(Math.abs(B.a-$)+Math.abs(B.b)+(Math.abs(B.va)+Math.abs(B.vb))*.2<.0012){(B.a!==$||B.b)&&(B.a=$,B.b=0,H=!0),B.va=B.vb=0;return}}for(let $=Math.ceil(O/8),C=O/1e3/$;$-- >0;){if(B.tut)B.va+=((B.ha-B.a)*210-B.va*26)*C,B.vb+=((B.hb-B.b)*210-B.vb*26)*C;else if(B.hd!==null)B.va+=((B.hd-B.a)*52-B.va*12)*C,B.vb+=(-B.b*34-B.vb*8)*C;else{let ut=B.fold?0:Math.round(B.a/ai)*ai;B.va+=((ut-B.a)*20-B.va*6.4)*C,B.vb+=(-B.b*34-B.vb*8)*C}B.a+=B.va*C,B.b+=B.vb*C}$e()&&(B.a=Math.max(-(6-R())*ai,Math.min(R()*ai,B.a))),!B.tut&&document.activeElement===ci?ci.value=0:!B.tut&&L===D&&(ci.value=Math.round(((B.a*180/Math.PI+540)%360+360)%360-180)),H=!0}let Tn=0;function Ji(O){return $r.set(O.clientX/it.w*2-1,1-O.clientY/it.h*2),qn.setFromCamera($r,o),_s.setFromNormalAndCoplanarPoint(Q.set(0,0,1).transformDirection(f.matrixWorld),zi.set(0,0,tn).applyMatrix4(f.matrixWorld)),qn.ray.intersectPlane(_s,zi)?(f.worldToLocal(zi),[zi.x/ri+603,1311-zi.y/ri]):null}ke("#sahne").addEventListener("click",O=>{if(!(L!==y||O.target.closest(Dr)))if(y.oyna){let $=Ji(O),C=$&&M.tus(...$);C&&(va(7),Pe.bas(C))}else y.uyku?(va(2),(B.uyH||y.parlak>.5)&&B.vs++,B.uyH=1,clearTimeout(Tn),Tn=setTimeout(()=>{B.uyH=0,H=!0},3600),H=!0):y.bs&&y.bg>4.5&&(va(4),He())});let He=()=>{en=(en+1)%r.besli.length,G(),bi.fromTo(y,{bg:0},{bg:5,duration:.55,ease:"none",overwrite:!1,onUpdate:()=>{H=!0}})};ke(".kume")?.addEventListener("click",He),ke("#sahne").addEventListener("contextmenu",O=>{(y.bas||y.oyna||pt==="M"&&!O.target.closest(Dr))&&O.preventDefault()});let nn=ke(".parmak"),pr=ke("span",nn),ml=new Set,$m=-1;function va(O){ml.add(O)}let Km=!1;function dx(){let O=pt==="M"&&L===y&&y.bb>0;O!==Km&&(Km=O,t.classList.toggle("dalis",O),Pe.dalis(O));let $=L===y&&!ml.has(y.par)?y.par:0;if($!==$m&&($m=$,nn.dataset.m=$,$&&(pr.textContent=r.par[$-1])),!!$)if($===7||$===2)$===7?Q.set(Ir(M.yer("L")[0]),Lr(M.yer("L")[1]),tn):Q.set(1.6,.2,tn),Q.applyMatrix4(f.matrixWorld).project(o),nn.style.translate=`${((Q.x*.5+.5)*it.w).toFixed(1)}px ${((.5-Q.y*.5)*it.h).toFixed(1)}px`;else if($===6){let C=ke(".o-k").getBoundingClientRect();nn.style.translate=`${Math.min(it.w-40,C.right+22)}px ${C.top+C.height/2}px`}else nn.style.translate=`${it.w*($===1&&pt!=="M"?.62:.5)}px ${it.h*($===1?.5:$===3?.4:$===4?.52:.66)}px`}function px(O){let $=bt=>1-Math.exp(-O/bt),C=0,ut=B.basH?1:0;for(let bt=Math.ceil(O/8),Zt=O/1e3/bt;bt-- >0;)B.hv+=((ut-B.h)*(ut?60:150)-B.hv*(ut?13:20))*Zt,B.h+=B.hv*Zt;if(Math.abs(ut-B.h)+Math.abs(B.hv)>.0012?C=1:B.h=ut,!y.bas&&B.basH&&(B.basH=0),ut){B.vurT+=O;let bt=Pt[Math.floor(Math.max(0,B.vurT-520)/850)%4];(bt!==B.vur||!t.classList.contains("basili"))&&(B.vur=bt,t.classList.add("basili"),Ut.forEach((Zt,ce)=>Zt.toggleAttribute("data-tut",ce===bt))),C=1}else B.vurT&&(B.vurT=0,B.vur=0,t.classList.remove("basili"));let It=B.uyH&&y.uyku?1:0;Math.abs(It-B.uy)>.003?(B.uy+=(It-B.uy)*$(It?55:220),C=1):B.uy=It,!y.uyku&&B.vs&&(B.vs=0,B.uyH=0),C&&(H=!0)}function mx(O,$,C={}){let ut=it,It=n.getPixelRatio(),bt=L,Zt={...tt},ce=[B.a,B.b],De={...y};C.t&&(L=C.t),n.setPixelRatio(1),n.setSize(O,$,!1),l.boyutla(O,$),o.aspect=O/$,it={w:O,h:$,a:O/$};let Re={...L};Object.assign(L,C.s||{}),C.lamba&&Object.assign(tt,C.lamba),C.duz&&(B.a=B.b=0),Y(),C.ek&&C.ek({kilit:h,tel:f,taban:b,kam:o,soz:_}),l.ciz(n,a,o);let vn=document.createElement("canvas");return vn.width=O,vn.height=$,vn.getContext("2d").drawImage(e,0,0,O,$),Object.assign(L,Re),L=bt,Object.assign(tt,Zt),[B.a,B.b]=ce,it=ut,n.setPixelRatio(It),n.setSize(ut.w,ut.h,!1),l.boyutla(ut.w*It|0,ut.h*It|0),o.aspect=ut.a,Y(),l.ciz(n,a,o),vn}hx({D:r,sec:()=>ae,kelimeSec:Le,resim:()=>{let O=Zm(pt,.5625,1920).resim;return mx(1080,1920,{t:D,duz:1,s:{...A,...O,ac:0,perde:0,dA:1,ry:0,parlak:1,kA:1,kn:1,zemin:1,gisik:.45,k0a:.95,k0az:-46,k0el:26,r2a:.9,r2az:150,ust:.5,arka:.3,sen:1,cz:0},lamba:{x:-.5,y:.35,e:.7,he:1}})},duvar:O=>{nt=O,oe=!1,H=!0},foto:(O,$,C)=>{let ut=new Hr(O);ut.colorSpace=Vn,ut.minFilter=yn,ut.generateMipmaps=!1,si.foto.value.dispose?.(),si.foto.value=ut;let It=$/C,bt=ii.w/ii.h;si.fO.value.set(It>bt?bt/It:1,It>bt?1:It/bt,0,0),oe=!0,H=!0},ciz:()=>{H=!0}}),Rt.forEach((O,$)=>ke("button",O).addEventListener("click",()=>scrollTo({top:rt.uyg[$]/Ht.duration()*(w.offsetHeight-it.h)+w.offsetTop,behavior:"smooth"})));let uo=null;function gx(O){let $=L===y&&y.cz>.9?ke("#icerik [data-isik]"):null;if(!$){uo=null;return}let C=$.getBoundingClientRect(),ut=C.top+Math.min(C.height/2,24);uo===null&&(uo=ut);let It=ut-uo;Math.abs(It)>.4&&(uo+=It*(1-Math.exp(-O/110)),H=!0)}t.addEventListener("satir",()=>{H=!0}),ke("#sahne").addEventListener("focusin",O=>{let $=O.target.closest(".k")?.dataset.k,C={ac:0,bes:rt.bes+.3,senin:rt.sen,oyun:rt.oyun-.6,uyg:rt.uyg?.[0]}[$];C===void 0||O.target.closest(".k").dataset.on==="1"||scrollTo({top:C/Ht.duration()*(w.offsetHeight-it.h)+w.offsetTop,behavior:"instant"})});let Jm;addEventListener("resize",()=>{clearTimeout(Jm),Jm=setTimeout(st,i?250:120)}),new ResizeObserver(()=>{Ht&&(Lt(),de.refresh(),H=!0)}).observe(ke("#icerik"));let Qm=()=>{scrollY>it.h*.5&&t.classList.contains("sakli")&&t.dispatchEvent(new Event("ac-anlam")),(scrollY>it.h*.25||t.dataset.yer>.01)&&t.classList.add("ortada"),L=scrollY>=vt-1?D:y,t.classList.toggle("elde",Ee()>.2&&L.ac<.3),t.classList.toggle("ic",scrollY>at+it.h*.5&&scrollY<vt+it.h*(pt==="M"?.56:pt==="T"?.46:.34))};addEventListener("scroll",()=>{Qm(),B.fold=!B.tut&&Math.abs(B.a)>.6&&!$e(),H=!0},{passive:!0}),document.addEventListener("visibilitychange",()=>{dt=!document.hidden,Ct=performance.now(),H=!0});let jm=-1;function t0(){if(!dt)return;let O=performance.now(),$=Math.min(60,O-Ct);Ct=O;let C=new Date().getMinutes();C!==jm&&(jm=C,H=!0,pl("[data-saat]").forEach(ut=>ut.textContent=h.saatYaz(new Date))),At($),Te($),px($),Kn($),gx($),hn.forEach(ut=>{ut.a>0&&(ut.a=Math.max(0,ut.a-$/620),H=!0)}),Pe.canli(L,$)&&(H=!0),H&&(H=!1,un+=$/1e3,Y(),dx(),l.ciz(n,a,o),jt++,wt.push($),wt.length>90&&wt.shift(),$>24&&$<60?yt++:yt=Math.max(0,yt-.5),yt>40&&s>1&&(yt=0,s=Math.max(1,s-.25),n.setPixelRatio(s),n.setSize(it.w,it.h,!1),l.boyutla(it.w*s|0,it.h*s|0)))}await oi(),h.setKelime(pe()),await oi(),Le(ae,!1),await oi();for(let O=0;O<5;O++)S[O].yaz(r.besli[0][O].w),O%2&&await oi();await oi(),t.classList.add("film"),st(!1),await oi(),St(!1),await oi(),Tt(),await oi(),[_.g,...S.map(O=>O.g),b,T.g,p,E.p].forEach(O=>{O.visible=!0}),n.setRenderTarget(l.rt);let _x=n.compileAsync(a,o);n.setRenderTarget(null),await Promise.all([_x,n.compileAsync(l.s,l.k)]),await oi();for(let O of[Qe.puruz.value,...h.hepsi.map($=>$.t),M.t,v.mesh.material.uniforms.map.value])n.initTexture(O),await oi();{let O=new Qn(8,8,{type:Ii}),$=a.children.map(C=>[C,C.visible]);for(let[C]of $){for(let[ut]of $)ut.visible=ut===C;n.setRenderTarget(O),n.render(a,o),n.setRenderTarget(null),await oi()}for(let[C,ut]of $)C.visible=ut;O.dispose()}Qm(),Y(),await oi(),l.ciz(n,a,o),bi.ticker.add(t0),e.addEventListener("webglcontextlost",O=>{O.preventDefault(),bi.ticker.remove(t0),t.classList.remove("film","hazir"),t.classList.add("durgun")});let Qb=O=>{let $=O&&O();$&&$.progress(1)};return await new Promise(O=>{requestAnimationFrame(()=>requestAnimationFrame(O)),setTimeout(O,250)}),t.classList.add("hazir"),!0}export{U4 as filmKur};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

gsap/gsap-core.js:
  (*!
   * GSAP 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/CSSPlugin.js:
  (*!
   * CSSPlugin 3.15.1
   * https://gsap.com
   *
   * Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/Observer.js:
  (*!
   * Observer 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/ScrollTrigger.js:
  (*!
   * ScrollTrigger 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/utils/paths.js:
  (*!
   * paths 3.15.1
   * https://gsap.com
   *
   * Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/CustomEase.js:
  (*!
   * CustomEase 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)
*/
