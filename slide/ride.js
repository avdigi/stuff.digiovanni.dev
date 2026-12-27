var tp=0,fh=1,ip=2;var mh=1,np=2,ji=3,ms=0,Jt=1,_t=2,kn=0,xa=1,gh=2,vh=3,xh=4,rp=5,gs=100,sp=101,ap=102,op=103,lp=104,cp=200,hp=201,up=202,dp=203,pp=204,fp=205,mp=206,gp=207,vp=208,xp=209,yp=210,_p=211,Mp=212,bp=213,Sp=214,al=0,ol=1,ll=2,ya=3,cl=4,hl=5,ul=6,dl=7,wp=0,Tp=1,Ep=2,gn=0,Ap=1,Cp=2,Rp=3,Pp=4,Ip=5,Lp=6,Dp=7;var yh=300,vs=301,fr=302,pl=303,fl=304,_a=306,Kr=1e3,$r=1001,Qr=1002,Xi=1003,Up=1004;var Ma=1005;var pi=1006,ml=1007;var vn=1008;var qi=1009,_h=1010,Mh=1011,xs=1012,gl=1013,mr=1014,Pi=1015,ys=1016,vl=1017,xl=1018,_s=1020,bh=35902,Sh=35899,Np=1021,Fp=1022,Ii=1023,ba=1026,Sa=1027,yl=1028,_l=1029,Op=1030,wh=1031;var Th=1033,Ml=33776,bl=33777,Sl=33778,wl=33779,Eh=35840,Ah=35841,Ch=35842,Rh=35843,Ph=36196,Ih=37492,Lh=37496,Dh=37808,Uh=37809,Nh=37810,Fh=37811,Oh=37812,Bh=37813,kh=37814,zh=37815,Gh=37816,Vh=37817,Hh=37818,Wh=37819,Xh=37820,jh=37821,qh=36492,Yh=36494,Zh=36495,Jh=36283,Kh=36284,$h=36285,Qh=36286;var Zs=2300,So=2301,Mo=2302,ih=2400,nh=2401,rh=2402;var Bp=3201;var kp=0,zp=1,gr="",It="srgb",or="srgb-linear",Js="linear",tt="srgb";var ar=7680;var Gp=512,Vp=513,Hp=514,eu=515,Wp=516,Xp=517,jp=518,qp=519,sh=35044,Tl=35048;var tu="300 es",ln=2e3,Ks=2001;var cn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i!==void 0&&i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wd=1234567,Zr=Math.PI/180,es=180/Math.PI;function vr(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(Gt[255&n]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]+"-"+Gt[255&e]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[63&t|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[255&i]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]).toLowerCase()}function ke(n,e,t){return Math.max(e,Math.min(t,n))}function ah(n,e){return(n%e+e)%e}function js(n,e,t){return(1-t)*n+t*e}function Yr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function qt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid component type.")}}var El={DEG2RAD:Zr,RAD2DEG:es,generateUUID:vr,clamp:ke,euclideanModulo:ah,mapLinear:function(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)},inverseLerp:function(n,e,t){return n!==e?(t-n)/(e-n):0},lerp:js,damp:function(n,e,t,i){return js(n,e,1-Math.exp(-t*i))},pingpong:function(n,e=1){return e-Math.abs(ah(n,2*e)-e)},smoothstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*(3-2*n)},smootherstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*n*(n*(6*n-15)+10)},randInt:function(n,e){return n+Math.floor(Math.random()*(e-n+1))},randFloat:function(n,e){return n+Math.random()*(e-n)},randFloatSpread:function(n){return n*(.5-Math.random())},seededRandom:function(n){n!==void 0&&(wd=n);let e=wd+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(n){return n*Zr},radToDeg:function(n){return n*es},isPowerOfTwo:function(n){return!(n&n-1)&&n!==0},ceilPowerOfTwo:function(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))},floorPowerOfTwo:function(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))},setQuaternionFromProperEuler:function(n,e,t,i,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+i)/2),h=a((e+i)/2),d=s((e-i)/2),u=a((e-i)/2),p=s((i-e)/2),f=a((i-e)/2);switch(r){case"XYX":n.set(o*h,l*d,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*d,o*c);break;case"ZXZ":n.set(l*d,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*f,l*p,o*c);break;case"YXY":n.set(l*p,o*h,l*f,o*c);break;case"ZYZ":n.set(l*f,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:qt,denormalize:Yr},ee=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ke(this.x,e.x,t.x),this.y=ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ke(this.x,e,t),this.y=ke(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ti=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],h=i[r+2],d=i[r+3],u=s[a+0],p=s[a+1],f=s[a+2],g=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=d);if(o===1)return e[t+0]=u,e[t+1]=p,e[t+2]=f,void(e[t+3]=g);if(d!==g||l!==u||c!==p||h!==f){let m=1-o,v=l*u+c*p+h*f+d*g,y=v>=0?1:-1,x=1-v*v;if(x>Number.EPSILON){let M=Math.sqrt(x),b=Math.atan2(M,v*y);m=Math.sin(m*b)/M,o=Math.sin(o*b)/M}let _=o*y;if(l=l*m+u*_,c=c*m+p*_,h=h*m+f*_,d=d*m+g*_,m===1-o){let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],d=s[a],u=s[a+1],p=s[a+2],f=s[a+3];return e[t]=o*f+h*d+l*p-c*u,e[t+1]=l*f+h*u+c*d-o*p,e[t+2]=c*f+h*p+o*u-l*d,e[t+3]=h*f-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),d=o(s/2),u=l(i/2),p=l(r/2),f=l(s/2);switch(a){case"XYZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"YXZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"ZXY":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"ZYX":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"YZX":this._x=u*h*d+c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d-u*p*f;break;case"XZY":this._x=u*h*d-c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d+u*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ke(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-r*o,this._w=a*h-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*d+this._w*u,this._x=i*d+this._x*u,this._y=r*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Td.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Td.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),h=2*(o*t-s*r),d=2*(s*i-a*t);return this.x=t+l*c+a*d-o*h,this.y=i+l*h+o*c-s*d,this.z=r+l*d+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ke(this.x,e.x,t.x),this.y=ke(this.y,e.y,t.y),this.z=ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ke(this.x,e,t),this.y=ke(this.y,e,t),this.z=ke(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Cc.copy(this).projectOnVector(e),this.sub(Cc)}reflect(e){return this.sub(Cc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cc=new A,Td=new Ti,Ne=class n{constructor(e,t,i,r,s,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],p=i[5],f=i[8],g=r[0],m=r[3],v=r[6],y=r[1],x=r[4],_=r[7],M=r[2],b=r[5],P=r[8];return s[0]=a*g+o*y+l*M,s[3]=a*m+o*x+l*b,s[6]=a*v+o*_+l*P,s[1]=c*g+h*y+d*M,s[4]=c*m+h*x+d*b,s[7]=c*v+h*_+d*P,s[2]=u*g+p*y+f*M,s[5]=u*m+p*x+f*b,s[8]=u*v+p*_+f*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*s*h+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*s,p=c*s-a*l,f=t*d+i*u+r*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/f;return e[0]=d*g,e[1]=(r*c-h*i)*g,e[2]=(o*i-r*a)*g,e[3]=u*g,e[4]=(h*t-r*l)*g,e[5]=(r*s-o*t)*g,e[6]=p*g,e[7]=(i*l-c*t)*g,e[8]=(a*t-i*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Rc.makeScale(e,t)),this}rotate(e){return this.premultiply(Rc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Rc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Rc=new Ne;function iu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ts(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Yp(){let n=ts("canvas");return n.style.display="block",n}var Ed={};function is(n){n in Ed||(Ed[n]=!0,console.warn(n))}function Zp(n,e,t){return new Promise(function(i,r){setTimeout(function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}},t)})}var Ad=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cd=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zm(){let n={enabled:!0,workingColorSpace:or,spaces:{},convert:function(r,s,a){return this.enabled!==!1&&s!==a&&s&&a&&(this.spaces[s].transfer===tt&&(r.r=on(r.r),r.g=on(r.g),r.b=on(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===tt&&(r.r=Jr(r.r),r.g=Jr(r.g),r.b=Jr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?Js:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return is("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return is("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[or]:{primaries:e,whitePoint:i,transfer:Js,toXYZ:Ad,fromXYZ:Cd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:e,whitePoint:i,transfer:tt,toXYZ:Ad,fromXYZ:Cd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:It}}}),n}var qe=zm();function on(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function Jr(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var Nr,wo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Nr===void 0&&(Nr=ts("canvas")),Nr.width=e.width,Nr.height=e.height;let r=Nr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Nr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ts("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=255*on(s[a]/255);return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*on(t[i]/255)):t[i]=on(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gm=0,ns=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=vr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Pc(r[a].image)):s.push(Pc(r[a]))}else s=Pc(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Pc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?wo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Vm=0,Ic=new A,Ht=class n extends cn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,s=1006,a=1008,o=1023,l=1009,c=n.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=vr(),this.name="",this.source=new ns(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ic).x}get height(){return this.source.getSize(Ic).y}get depth(){return this.source.getSize(Ic).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i:console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Kr:e.x=e.x-Math.floor(e.x);break;case $r:e.x=e.x<0?0:1;break;case Qr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Kr:e.y=e.y-Math.floor(e.y);break;case $r:e.y=e.y<0?0:1;break;case Qr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null,Ht.DEFAULT_MAPPING=yh,Ht.DEFAULT_ANISOTROPY=1;var Ke=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],f=l[9],g=l[2],m=l[6],v=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-g)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+g)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,_=(p+1)/2,M=(v+1)/2,b=(h+u)/4,P=(d+g)/4,I=(f+m)/4;return x>_&&x>M?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=b/i,s=P/i):_>M?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=b/r,s=I/r):M<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),i=P/s,r=I/s),this.set(i,r,s,t),this}let y=Math.sqrt((m-f)*(m-f)+(d-g)*(d-g)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-f)/y,this.y=(d-g)/y,this.z=(u-h)/y,this.w=Math.acos((c+p+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ke(this.x,e.x,t.x),this.y=ke(this.y,e.y,t.y),this.z=ke(this.z,e.z,t.z),this.w=ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ke(this.x,e,t),this.y=ke(this.y,e,t),this.z=ke(this.z,e,t),this.w=ke(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},To=class extends cn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ke(0,0,e,t),this.scissorTest=!1,this.viewport=new Ke(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new Ht(r);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:pi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new ns(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},$t=class extends To{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},$s=class extends Ht{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Xi,this.minFilter=Xi,this.wrapR=$r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Eo=class extends Ht{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Xi,this.minFilter=Xi,this.wrapR=$r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fi=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,bi):bi.fromBufferAttribute(s,a),bi.applyMatrix4(e.matrixWorld),this.expandByPoint(bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qa.copy(i.boundingBox)),qa.applyMatrix4(e.matrixWorld),this.union(qa)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bi),bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Bs),Ya.subVectors(this.max,Bs),Fr.subVectors(e.a,Bs),Or.subVectors(e.b,Bs),Br.subVectors(e.c,Bs),Rn.subVectors(Or,Fr),Pn.subVectors(Br,Or),ir.subVectors(Fr,Br);let t=[0,-Rn.z,Rn.y,0,-Pn.z,Pn.y,0,-ir.z,ir.y,Rn.z,0,-Rn.x,Pn.z,0,-Pn.x,ir.z,0,-ir.x,-Rn.y,Rn.x,0,-Pn.y,Pn.x,0,-ir.y,ir.x,0];return!!Lc(t,Fr,Or,Br,Ya)&&(t=[1,0,0,0,1,0,0,0,1],!!Lc(t,Fr,Or,Br,Ya)&&(Za.crossVectors(Rn,Pn),t=[Za.x,Za.y,Za.z],Lc(t,Fr,Or,Br,Ya)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(bi).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(tn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),tn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),tn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),tn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),tn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),tn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),tn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),tn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(tn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},tn=[new A,new A,new A,new A,new A,new A,new A,new A],bi=new A,qa=new fi,Fr=new A,Or=new A,Br=new A,Rn=new A,Pn=new A,ir=new A,Bs=new A,Ya=new A,Za=new A,nr=new A;function Lc(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){nr.fromArray(n,s);let o=r.x*Math.abs(nr.x)+r.y*Math.abs(nr.y)+r.z*Math.abs(nr.z),l=e.dot(nr),c=t.dot(nr),h=i.dot(nr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Hm=new fi,ks=new A,Dc=new A,mi=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Hm.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ks.subVectors(e,this.center);let t=ks.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(ks,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ks.copy(e.center).add(Dc)),this.expandByPoint(ks.copy(e.center).sub(Dc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},nn=new A,Uc=new A,Ja=new A,In=new A,Nc=new A,Ka=new A,Fc=new A,hn=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,nn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=nn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(nn.copy(this.origin).addScaledVector(this.direction,t),nn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Uc.copy(e).add(t).multiplyScalar(.5),Ja.copy(t).sub(e).normalize(),In.copy(this.origin).sub(Uc);let s=.5*e.distanceTo(t),a=-this.direction.dot(Ja),o=In.dot(this.direction),l=-In.dot(Ja),c=In.lengthSq(),h=Math.abs(1-a*a),d,u,p,f;if(h>0)if(d=a*l-o,u=a*o-l,f=s*h,d>=0)if(u>=-f)if(u<=f){let g=1/h;d*=g,u*=g,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-f?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c):u<=f?(d=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Uc).addScaledVector(Ja,u),p}intersectSphere(e,t){nn.subVectors(e.center,this.origin);let i=nn.dot(this.direction),r=nn.dot(nn)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||s>r?null:((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>r?null:((o>i||i!=i)&&(i=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){return this.intersectBox(e,nn)!==null}intersectTriangle(e,t,i,r,s){Nc.subVectors(t,e),Ka.subVectors(i,e),Fc.crossVectors(Nc,Ka);let a,o=this.direction.dot(Fc);if(o>0){if(r)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}In.subVectors(this.origin,e);let l=a*this.direction.dot(Ka.crossVectors(In,Ka));if(l<0)return null;let c=a*this.direction.dot(Nc.cross(In));if(c<0||l+c>o)return null;let h=-a*In.dot(Fc);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Se=class n{constructor(e,t,i,r,s,a,o,l,c,h,d,u,p,f,g,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,h,d,u,p,f,g,m)}set(e,t,i,r,s,a,o,l,c,h,d,u,p,f,g,m){let v=this.elements;return v[0]=e,v[4]=t,v[8]=i,v[12]=r,v[1]=s,v[5]=a,v[9]=o,v[13]=l,v[2]=c,v[6]=h,v[10]=d,v[14]=u,v[3]=p,v[7]=f,v[11]=g,v[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/kr.setFromMatrixColumn(e,0).length(),s=1/kr.setFromMatrixColumn(e,1).length(),a=1/kr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=a*h,p=a*d,f=o*h,g=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+f*c,t[5]=u-g*c,t[9]=-o*l,t[2]=g-u*c,t[6]=f+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,f=c*h,g=c*d;t[0]=u+g*o,t[4]=f*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-f,t[6]=g+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,f=c*h,g=c*d;t[0]=u-g*o,t[4]=-a*d,t[8]=f+p*o,t[1]=p+f*o,t[5]=a*h,t[9]=g-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,p=a*d,f=o*h,g=o*d;t[0]=l*h,t[4]=f*c-p,t[8]=u*c+g,t[1]=l*d,t[5]=g*c+u,t[9]=p*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,f=o*l,g=o*c;t[0]=l*h,t[4]=g-u*d,t[8]=f*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+f,t[10]=u-g*d}else if(e.order==="XZY"){let u=a*l,p=a*c,f=o*l,g=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+g,t[5]=a*h,t[9]=p*d-f,t[2]=f*d-p,t[6]=o*h,t[10]=g*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wm,e,Xm)}lookAt(e,t,i){let r=this.elements;return ni.subVectors(e,t),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),Ln.crossVectors(i,ni),Ln.lengthSq()===0&&(Math.abs(i.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),Ln.crossVectors(i,ni)),Ln.normalize(),$a.crossVectors(ni,Ln),r[0]=Ln.x,r[4]=$a.x,r[8]=ni.x,r[1]=Ln.y,r[5]=$a.y,r[9]=ni.y,r[2]=Ln.z,r[6]=$a.z,r[10]=ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],p=i[13],f=i[2],g=i[6],m=i[10],v=i[14],y=i[3],x=i[7],_=i[11],M=i[15],b=r[0],P=r[4],I=r[8],w=r[12],L=r[1],N=r[5],D=r[9],G=r[13],U=r[2],V=r[6],X=r[10],J=r[14],K=r[3],de=r[7],Me=r[11],me=r[15];return s[0]=a*b+o*L+l*U+c*K,s[4]=a*P+o*N+l*V+c*de,s[8]=a*I+o*D+l*X+c*Me,s[12]=a*w+o*G+l*J+c*me,s[1]=h*b+d*L+u*U+p*K,s[5]=h*P+d*N+u*V+p*de,s[9]=h*I+d*D+u*X+p*Me,s[13]=h*w+d*G+u*J+p*me,s[2]=f*b+g*L+m*U+v*K,s[6]=f*P+g*N+m*V+v*de,s[10]=f*I+g*D+m*X+v*Me,s[14]=f*w+g*G+m*J+v*me,s[3]=y*b+x*L+_*U+M*K,s[7]=y*P+x*N+_*V+M*de,s[11]=y*I+x*D+_*X+M*Me,s[15]=y*w+x*G+_*J+M*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14];return e[3]*(+s*l*d-r*c*d-s*o*u+i*c*u+r*o*p-i*l*p)+e[7]*(+t*l*p-t*c*u+s*a*u-r*a*p+r*c*h-s*l*h)+e[11]*(+t*c*d-t*o*p-s*a*d+i*a*p+s*o*h-i*c*h)+e[15]*(-r*o*h-t*l*d+t*o*u+r*a*d-i*a*u+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],f=e[12],g=e[13],m=e[14],v=e[15],y=d*m*c-g*u*c+g*l*p-o*m*p-d*l*v+o*u*v,x=f*u*c-h*m*c-f*l*p+a*m*p+h*l*v-a*u*v,_=h*g*c-f*d*c+f*o*p-a*g*p-h*o*v+a*d*v,M=f*d*l-h*g*l-f*o*u+a*g*u+h*o*m-a*d*m,b=t*y+i*x+r*_+s*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/b;return e[0]=y*P,e[1]=(g*u*s-d*m*s-g*r*p+i*m*p+d*r*v-i*u*v)*P,e[2]=(o*m*s-g*l*s+g*r*c-i*m*c-o*r*v+i*l*v)*P,e[3]=(d*l*s-o*u*s-d*r*c+i*u*c+o*r*p-i*l*p)*P,e[4]=x*P,e[5]=(h*m*s-f*u*s+f*r*p-t*m*p-h*r*v+t*u*v)*P,e[6]=(f*l*s-a*m*s-f*r*c+t*m*c+a*r*v-t*l*v)*P,e[7]=(a*u*s-h*l*s+h*r*c-t*u*c-a*r*p+t*l*p)*P,e[8]=_*P,e[9]=(f*d*s-h*g*s-f*i*p+t*g*p+h*i*v-t*d*v)*P,e[10]=(a*g*s-f*o*s+f*i*c-t*g*c-a*i*v+t*o*v)*P,e[11]=(h*o*s-a*d*s-h*i*c+t*d*c+a*i*p-t*o*p)*P,e[12]=M*P,e[13]=(h*g*r-f*d*r+f*i*u-t*g*u-h*i*m+t*d*m)*P,e[14]=(f*o*r-a*g*r-f*i*l+t*g*l+a*i*m-t*o*m)*P,e[15]=(a*d*r-h*o*r+h*i*l-t*d*l-a*i*u+t*o*u)*P,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,d=o+o,u=s*c,p=s*h,f=s*d,g=a*h,m=a*d,v=o*d,y=l*c,x=l*h,_=l*d,M=i.x,b=i.y,P=i.z;return r[0]=(1-(g+v))*M,r[1]=(p+_)*M,r[2]=(f-x)*M,r[3]=0,r[4]=(p-_)*b,r[5]=(1-(u+v))*b,r[6]=(m+y)*b,r[7]=0,r[8]=(f+x)*P,r[9]=(m-y)*P,r[10]=(1-(u+g))*P,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=kr.set(r[0],r[1],r[2]).length(),a=kr.set(r[4],r[5],r[6]).length(),o=kr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Si.copy(this);let l=1/s,c=1/a,h=1/o;return Si.elements[0]*=l,Si.elements[1]*=l,Si.elements[2]*=l,Si.elements[4]*=c,Si.elements[5]*=c,Si.elements[6]*=c,Si.elements[8]*=h,Si.elements[9]*=h,Si.elements[10]*=h,t.setFromRotationMatrix(Si),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=2e3,l=!1){let c=this.elements,h=2*s/(t-e),d=2*s/(i-r),u=(t+e)/(t-e),p=(i+r)/(i-r),f,g;if(l)f=s/(a-s),g=a*s/(a-s);else if(o===ln)f=-(a+s)/(a-s),g=-2*a*s/(a-s);else{if(o!==Ks)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);f=-a/(a-s),g=-a*s/(a-s)}return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=2e3,l=!1){let c=this.elements,h=2/(t-e),d=2/(i-r),u=-(t+e)/(t-e),p=-(i+r)/(i-r),f,g;if(l)f=1/(a-s),g=a/(a-s);else if(o===ln)f=-2/(a-s),g=-(a+s)/(a-s);else{if(o!==Ks)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=-1/(a-s),g=-s/(a-s)}return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},kr=new A,Si=new Se,Wm=new A(0,0,0),Xm=new A(1,1,1),Ln=new A,$a=new A,ni=new A,Rd=new Se,Pd=new Ti,ai=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],d=r[2],u=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ke(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Rd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pd.setFromEuler(this),this.setFromQuaternion(Pd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var Qs=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},jm=0,Id=new A,zr=new Ti,rn=new Se,Qa=new A,zs=new A,qm=new A,Ym=new Ti,Ld=new A(1,0,0),Dd=new A(0,1,0),Ud=new A(0,0,1),Nd={type:"added"},Zm={type:"removed"},Gr={type:"childadded",child:null},Oc={type:"childremoved",child:null},wt=class n extends cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new A,t=new ai,i=new Ti,r=new A(1,1,1);t._onChange(function(){i.setFromEuler(t,!1)}),i._onChange(function(){t.setFromQuaternion(i,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Se},normalMatrix:{value:new Ne}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zr.setFromAxisAngle(e,t),this.quaternion.multiply(zr),this}rotateOnWorldAxis(e,t){return zr.setFromAxisAngle(e,t),this.quaternion.premultiply(zr),this}rotateX(e){return this.rotateOnAxis(Ld,e)}rotateY(e){return this.rotateOnAxis(Dd,e)}rotateZ(e){return this.rotateOnAxis(Ud,e)}translateOnAxis(e,t){return Id.copy(e).applyQuaternion(this.quaternion),this.position.add(Id.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ld,e)}translateY(e){return this.translateOnAxis(Dd,e)}translateZ(e){return this.translateOnAxis(Ud,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Qa.copy(e):Qa.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rn.lookAt(zs,Qa,this.up):rn.lookAt(Qa,zs,this.up),this.quaternion.setFromRotationMatrix(rn),r&&(rn.extractRotation(r.matrixWorld),zr.setFromRotationMatrix(rn),this.quaternion.premultiply(zr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nd),Gr.child=e,this.dispatchEvent(Gr),Gr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zm),Oc.child=e,this.dispatchEvent(Oc),Oc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rn.multiply(e.parent.matrixWorld)),e.applyMatrix4(rn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nd),Gr.child=e,this.dispatchEvent(Gr),Gr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,e,qm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,Ym,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),f=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=r,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};wt.DEFAULT_UP=new A(0,1,0),wt.DEFAULT_MATRIX_AUTO_UPDATE=!0,wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wi=new A,sn=new A,Bc=new A,an=new A,Vr=new A,Hr=new A,Fd=new A,kc=new A,zc=new A,Gc=new A,Vc=new Ke,Hc=new Ke,Wc=new Ke,Kt=class n{constructor(e=new A,t=new A,i=new A){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),wi.subVectors(e,t),r.cross(wi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){wi.subVectors(r,t),sn.subVectors(i,t),Bc.subVectors(e,t);let a=wi.dot(wi),o=wi.dot(sn),l=wi.dot(Bc),c=sn.dot(sn),h=sn.dot(Bc),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,f=(a*h-o*l)*u;return s.set(1-p-f,f,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,an)!==null&&an.x>=0&&an.y>=0&&an.x+an.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,an)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,an.x),l.addScaledVector(a,an.y),l.addScaledVector(o,an.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return Vc.setScalar(0),Hc.setScalar(0),Wc.setScalar(0),Vc.fromBufferAttribute(e,t),Hc.fromBufferAttribute(e,i),Wc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Vc,s.x),a.addScaledVector(Hc,s.y),a.addScaledVector(Wc,s.z),a}static isFrontFacing(e,t,i,r){return wi.subVectors(i,t),sn.subVectors(e,t),wi.cross(sn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),sn.subVectors(this.a,this.b),.5*wi.cross(sn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;Vr.subVectors(r,i),Hr.subVectors(s,i),kc.subVectors(e,i);let l=Vr.dot(kc),c=Hr.dot(kc);if(l<=0&&c<=0)return t.copy(i);zc.subVectors(e,r);let h=Vr.dot(zc),d=Hr.dot(zc);if(h>=0&&d<=h)return t.copy(r);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(Vr,a);Gc.subVectors(e,s);let p=Vr.dot(Gc),f=Hr.dot(Gc);if(f>=0&&p<=f)return t.copy(s);let g=p*c-l*f;if(g<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(i).addScaledVector(Hr,o);let m=h*f-p*d;if(m<=0&&d-h>=0&&p-f>=0)return Fd.subVectors(s,r),o=(d-h)/(d-h+(p-f)),t.copy(r).addScaledVector(Fd,o);let v=1/(m+g+u);return a=g*v,o=u*v,t.copy(i).addScaledVector(Vr,a).addScaledVector(Hr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},eo={h:0,s:0,l:0};function Xc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}var xe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,qe.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,qe.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=qe.workingColorSpace){if(e=ah(e,1),t=ke(t,0,1),i=ke(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Xc(a,s,e+1/3),this.g=Xc(a,s,e),this.b=Xc(a,s,e-1/3)}return qe.colorSpaceToWorking(this,r),this}setStyle(e,t=It){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){let i=Jp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=on(e.r),this.g=on(e.g),this.b=on(e.b),this}copyLinearToSRGB(e){return this.r=Jr(e.r),this.g=Jr(e.g),this.b=Jr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return qe.workingToColorSpace(Vt.copy(this),e),65536*Math.round(ke(255*Vt.r,0,255))+256*Math.round(ke(255*Vt.g,0,255))+Math.round(ke(255*Vt.b,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.workingToColorSpace(Vt.copy(this),t);let i=Vt.r,r=Vt.g,s=Vt.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=qe.workingColorSpace){return qe.workingToColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=It){qe.workingToColorSpace(Vt.copy(this),e);let t=Vt.r,i=Vt.g,r=Vt.b;return e!==It?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(Dn),this.setHSL(Dn.h+e,Dn.s+t,Dn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Dn),e.getHSL(eo);let i=js(Dn.h,eo.h,t),r=js(Dn.s,eo.s,t),s=js(Dn.l,eo.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vt=new xe;xe.NAMES=Jp;var Jm=0,Ei=class extends cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=vr(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ar,this.stencilZFail=ar,this.stencilZPass=ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ar&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ar&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ar&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Yt=class extends Ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},$v=Km();function Km(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,r[l]=24,r[256|l]=24):(i[l]=31744,i[256|l]=64512,r[l]=13,r[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}var yt=new A,to=new ee,$m=0,Tt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$m++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=sh,this.updateRanges=[],this.gpuType=Pi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)to.fromBufferAttribute(this,t),to.applyMatrix3(e),this.setXY(t,to.x,to.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Yr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=qt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Yr(t,this.array)),t}setX(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Yr(t,this.array)),t}setY(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Yr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Yr(t,this.array)),t}setW(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),i=qt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),i=qt(i,this.array),r=qt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),i=qt(i,this.array),r=qt(r,this.array),s=qt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==sh&&(e.usage=this.usage),e}};var ea=class extends Tt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ta=class extends Tt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ye=class extends Tt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Qm=0,di=new Se,jc=new wt,Wr=new A,ri=new fi,Gs=new fi,Pt=new A,je=class n extends cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(iu(e)?ta:ea)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ne().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return di.makeRotationFromQuaternion(e),this.applyMatrix4(di),this}rotateX(e){return di.makeRotationX(e),this.applyMatrix4(di),this}rotateY(e){return di.makeRotationY(e),this.applyMatrix4(di),this}rotateZ(e){return di.makeRotationZ(e),this.applyMatrix4(di),this}translate(e,t,i){return di.makeTranslation(e,t,i),this.applyMatrix4(di),this}scale(e,t,i){return di.makeScale(e,t,i),this.applyMatrix4(di),this}lookAt(e){return jc.lookAt(e),jc.updateMatrix(),this.applyMatrix4(jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wr).negate(),this.translate(Wr.x,Wr.y,Wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ye(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];ri.setFromBufferAttribute(s),this.morphTargetsRelative?(Pt.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(Pt),Pt.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(Pt)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new A,1/0);if(e){let i=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Gs.setFromBufferAttribute(o),this.morphTargetsRelative?(Pt.addVectors(ri.min,Gs.min),ri.expandByPoint(Pt),Pt.addVectors(ri.max,Gs.max),ri.expandByPoint(Pt)):(ri.expandByPoint(Gs.min),ri.expandByPoint(Gs.max))}ri.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Pt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Pt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Pt.fromBufferAttribute(o,c),l&&(Wr.fromBufferAttribute(e,c),Pt.add(Wr)),r=Math.max(r,i.distanceToSquared(Pt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<i.count;I++)o[I]=new A,l[I]=new A;let c=new A,h=new A,d=new A,u=new ee,p=new ee,f=new ee,g=new A,m=new A;function v(I,w,L){c.fromBufferAttribute(i,I),h.fromBufferAttribute(i,w),d.fromBufferAttribute(i,L),u.fromBufferAttribute(s,I),p.fromBufferAttribute(s,w),f.fromBufferAttribute(s,L),h.sub(c),d.sub(c),p.sub(u),f.sub(u);let N=1/(p.x*f.y-f.x*p.y);isFinite(N)&&(g.copy(h).multiplyScalar(f.y).addScaledVector(d,-p.y).multiplyScalar(N),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-f.x).multiplyScalar(N),o[I].add(g),o[w].add(g),o[L].add(g),l[I].add(m),l[w].add(m),l[L].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let I=0,w=y.length;I<w;++I){let L=y[I],N=L.start;for(let D=N,G=N+L.count;D<G;D+=3)v(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let x=new A,_=new A,M=new A,b=new A;function P(I){M.fromBufferAttribute(r,I),b.copy(M);let w=o[I];x.copy(w),x.sub(M.multiplyScalar(M.dot(w))).normalize(),_.crossVectors(b,w);let L=_.dot(l[I])<0?-1:1;a.setXYZW(I,x.x,x.y,x.z,L)}for(let I=0,w=y.length;I<w;++I){let L=y[I],N=L.start;for(let D=N,G=N+L.count;D<G;D+=3)P(e.getX(D+0)),P(e.getX(D+1)),P(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Tt(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let r=new A,s=new A,a=new A,o=new A,l=new A,c=new A,h=new A,d=new A;if(e)for(let u=0,p=e.count;u<p;u+=3){let f=e.getX(u+0),g=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,f),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),o.fromBufferAttribute(i,f),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Pt.fromBufferAttribute(e,t),Pt.normalize(),e.setXYZ(t,Pt.x,Pt.y,Pt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,f=0;for(let g=0,m=l.length;g<m;g++){p=o.isInterleavedBufferAttribute?l[g]*o.data.stride+o.offset:l[g]*h;for(let v=0;v<h;v++)u[f++]=c[p++]}return new Tt(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],i);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){let u=e(c[h],i);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],d=s[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Od=new Se,rr=new hn,io=new mi,Bd=new A,no=new A,ro=new A,so=new A,qc=new A,ao=new A,kd=new A,oo=new A,$e=class extends wt{constructor(e=new je,t=new Yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){ao.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],d=s[l];h!==0&&(qc.fromBufferAttribute(d,e),a?ao.addScaledVector(qc,h):ao.addScaledVector(qc.sub(t),h))}t.add(ao)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),io.copy(i.boundingSphere),io.applyMatrix4(s),rr.copy(e.ray).recast(e.near),io.containsPoint(rr.origin)===!1&&(rr.intersectSphere(io,Bd)===null||rr.origin.distanceToSquared(Bd)>(e.far-e.near)**2))return;Od.copy(s).invert(),rr.copy(e.ray).applyMatrix4(Od),i.boundingBox!==null&&rr.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,rr)}}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,g=u.length;f<g;f++){let m=u[f],v=a[m.materialIndex];for(let y=Math.max(m.start,p.start),x=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));y<x;y+=3)r=lo(this,v,e,i,c,h,d,o.getX(y),o.getX(y+1),o.getX(y+2)),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let f=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);f<g;f+=3)r=lo(this,a,e,i,c,h,d,o.getX(f),o.getX(f+1),o.getX(f+2)),r&&(r.faceIndex=Math.floor(f/3),t.push(r));else if(l!==void 0)if(Array.isArray(a))for(let f=0,g=u.length;f<g;f++){let m=u[f],v=a[m.materialIndex];for(let y=Math.max(m.start,p.start),x=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));y<x;y+=3)r=lo(this,v,e,i,c,h,d,y,y+1,y+2),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let f=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);f<g;f+=3)r=lo(this,a,e,i,c,h,d,f,f+1,f+2),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}};function lo(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,no),n.getVertexPosition(l,ro),n.getVertexPosition(c,so);let h=(function(d,u,p,f,g,m,v,y){let x;if(x=u.side===1?f.intersectTriangle(v,m,g,!0,y):f.intersectTriangle(g,m,v,u.side===0,y),x===null)return null;oo.copy(y),oo.applyMatrix4(d.matrixWorld);let _=p.ray.origin.distanceTo(oo);return _<p.near||_>p.far?null:{distance:_,point:oo.clone(),object:d}})(n,e,t,i,no,ro,so,kd);if(h){let d=new A;Kt.getBarycoord(kd,no,ro,so,d),r&&(h.uv=Kt.getInterpolatedAttribute(r,o,l,c,d,new ee)),s&&(h.uv1=Kt.getInterpolatedAttribute(s,o,l,c,d,new ee)),a&&(h.normal=Kt.getInterpolatedAttribute(a,o,l,c,d,new A),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new A,materialIndex:0};Kt.getNormal(no,ro,so,u.normal),h.face=u,h.barycoord=d}return h}var Lt=class n extends je{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,p=0;function f(g,m,v,y,x,_,M,b,P,I,w){let L=_/P,N=M/I,D=_/2,G=M/2,U=b/2,V=P+1,X=I+1,J=0,K=0,de=new A;for(let Me=0;Me<X;Me++){let me=Me*N-G;for(let Te=0;Te<V;Te++){let re=Te*L-D;de[g]=re*y,de[m]=me*x,de[v]=U,c.push(de.x,de.y,de.z),de[g]=0,de[m]=0,de[v]=b>0?1:-1,h.push(de.x,de.y,de.z),d.push(Te/P),d.push(1-Me/I),J+=1}}for(let Me=0;Me<I;Me++)for(let me=0;me<P;me++){let Te=u+me+V*Me,re=u+me+V*(Me+1),se=u+(me+1)+V*(Me+1),Q=u+(me+1)+V*Me;l.push(Te,re,Q),l.push(re,se,Q),K+=6}o.addGroup(p,K,w),p+=K,u+=J}f("z","y","x",-1,-1,i,t,e,a,s,0),f("z","y","x",1,-1,i,t,-e,a,s,1),f("x","z","y",1,1,e,i,t,r,a,2),f("x","z","y",1,-1,e,i,-t,r,a,3),f("x","y","z",1,-1,e,t,i,r,s,4),f("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function xr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Wt(n){let e={};for(let t=0;t<n.length;t++){let i=xr(n[t]);for(let r in i)e[r]=i[r]}return e}function nu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}var Kp={clone:xr,merge:Wt},ot=class extends Ei{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xr(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},rs=class extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Un=new A,zd=new ee,Gd=new ee,mt=class extends rs{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*es*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Zr*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*es*Math.atan(Math.tan(.5*Zr*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Un.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Un.x,Un.y).multiplyScalar(-e/Un.z),Un.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Un.x,Un.y).multiplyScalar(-e/Un.z)}getViewSize(e,t){return this.getViewBounds(e,zd,Gd),t.subVectors(Gd,zd)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Zr*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Xr=-90,Ao=class extends wt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new mt(Xr,1,e,t);r.layers=this.layers,this.add(r);let s=new mt(Xr,1,e,t);s.layers=this.layers,this.add(s);let a=new mt(Xr,1,e,t);a.layers=this.layers,this.add(a);let o=new mt(Xr,1,e,t);o.layers=this.layers,this.add(o);let l=new mt(Xr,1,e,t);l.layers=this.layers,this.add(l);let c=new mt(Xr,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===ln)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==Ks)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},ia=class extends Ht{constructor(e=[],t=301,i,r,s,a,o,l,c,h){super(e,t,i,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Co=class extends $t{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ia(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Lt(5,5,5),s=new ot({name:"CubemapFromEquirect",uniforms:xr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new $e(r,s),o=t.minFilter;return t.minFilter===vn&&(t.minFilter=pi),new Ao(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},it=class extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},e0={type:"move"},ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new it,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new it,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new it,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,i),v=this._getHandJoint(c,g);m!==null&&(v.matrix.fromArray(m.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=m.radius),v.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,f=.005;c.inputState.pinching&&u>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(e0)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new it;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var oi=class extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Qv=new A;var ex=new A,tx=new A,ix=new A,nx=new ee,rx=new ee,sx=new Se,ax=new A,ox=new A,lx=new A,cx=new ee,hx=new ee,ux=new ee;var dx=new A,px=new A;var fx=new A,mx=new Ke,gx=new Ke,vx=new A,xx=new Se,yx=new A,_x=new mi,Mx=new Se,bx=new hn;var as=class extends Ht{constructor(e=null,t=1,i=1,r,s,a,o,l,c=1003,h=1003,d,u){super(null,a,o,l,c,h,r,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Sx=new Se,wx=new Se;var Ai=class extends Tt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},jr=new Se,Vd=new Se,co=[],Hd=new fi,t0=new Se,Vs=new $e,Hs=new mi,un=class extends $e{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ai(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,t0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,jr),Hd.copy(e.boundingBox).applyMatrix4(jr),this.boundingBox.union(Hd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,jr),Hs.copy(e.boundingSphere).applyMatrix4(jr),this.boundingSphere.union(Hs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=e*(i.length+1)+1;for(let a=0;a<i.length;a++)i[a]=r[s+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Vs.geometry=this.geometry,Vs.material=this.material,Vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hs.copy(this.boundingSphere),Hs.applyMatrix4(i),e.ray.intersectsSphere(Hs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,jr),Vd.multiplyMatrices(i,jr),Vs.matrixWorld=Vd,Vs.raycast(e,co);for(let a=0,o=co.length;a<o;a++){let l=co[a];l.instanceId=s,l.object=this,t.push(l)}co.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ai(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new as(new Float32Array(r*this.count),r,this.count,yl,Pi));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Yc=new A,i0=new A,n0=new Ne,Hi=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Yc.subVectors(i,t).cross(i0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Yc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||n0.getNormalMatrix(e),r=this.coplanarPoint(Yc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},sr=new mi,r0=new ee(.5,.5),ho=new A,On=class{constructor(e=new Hi,t=new Hi,i=new Hi,r=new Hi,s=new Hi,a=new Hi){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],d=s[5],u=s[6],p=s[7],f=s[8],g=s[9],m=s[10],v=s[11],y=s[12],x=s[13],_=s[14],M=s[15];if(r[0].setComponents(c-a,p-h,v-f,M-y).normalize(),r[1].setComponents(c+a,p+h,v+f,M+y).normalize(),r[2].setComponents(c+o,p+d,v+g,M+x).normalize(),r[3].setComponents(c-o,p-d,v-g,M-x).normalize(),i)r[4].setComponents(l,u,m,_).normalize(),r[5].setComponents(c-l,p-u,v-m,M-_).normalize();else if(r[4].setComponents(c-l,p-u,v-m,M-_).normalize(),t===ln)r[5].setComponents(c+l,p+u,v+m,M+_).normalize();else{if(t!==Ks)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);r[5].setComponents(l,u,m,_).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),sr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(e){sr.center.set(0,0,0);let t=r0.distanceTo(e.center);return sr.radius=.7071067811865476+t,sr.applyMatrix4(e.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(ho.x=r.normal.x>0?e.max.x:e.min.x,ho.y=r.normal.y>0?e.max.y:e.min.y,ho.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ho)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gi=new Se,Vi=new On,Ro=class n{constructor(){this.coordinateSystem=ln}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Gi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Vi.setFromProjectionMatrix(Gi,r.coordinateSystem,r.reversedDepth),Vi.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Gi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Vi.setFromProjectionMatrix(Gi,r.coordinateSystem,r.reversedDepth),Vi.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Gi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Vi.setFromProjectionMatrix(Gi,r.coordinateSystem,r.reversedDepth),Vi.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Gi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Vi.setFromProjectionMatrix(Gi,r.coordinateSystem,r.reversedDepth),Vi.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Gi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Vi.setFromProjectionMatrix(Gi,r.coordinateSystem,r.reversedDepth),Vi.containsPoint(e))return!0}return!1}clone(){return new n}};var oh=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=r}reset(){this.list.length=0,this.index=0}},Tx=new Se,Ex=new xe(1,1,1),Ax=new On,Cx=new Ro,Rx=new fi,Px=new mi,Ix=new A,Lx=new A,Dx=new A,Ux=new oh,Nx=new $e;var Fx=new A,Ox=new A,Bx=new Se,kx=new hn,zx=new mi,Gx=new A,Vx=new A;var Hx=new A,Wx=new A;var Po=class extends Ei{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wd=new Se,lh=new hn,uo=new mi,po=new A,na=class extends wt{constructor(e=new je,t=new Po){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),uo.copy(i.boundingSphere),uo.applyMatrix4(r),uo.radius+=s,e.ray.intersectsSphere(uo)===!1)return;Wd.copy(r).invert(),lh.copy(e.ray).applyMatrix4(Wd);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null)for(let d=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);d<u;d++){let p=c.getX(d);po.fromBufferAttribute(h,p),Xd(po,p,l,r,e,t,this)}else for(let d=Math.max(0,a.start),u=Math.min(h.count,a.start+a.count);d<u;d++)po.fromBufferAttribute(h,d),Xd(po,d,l,r,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Xd(n,e,t,i,r,s,a){let o=lh.distanceSqToPoint(n);if(o<t){let l=new A;lh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ra=class extends Ht{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},lr=class extends Ht{constructor(e,t,i=1014,r,s,a,o=1003,l=1003,c,h=1026,d=1){if(h!==ba&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:d},r,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ns(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},sa=class extends Ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},os=class n extends je{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],c=[],h=t/2,d=Math.PI/2*e,u=t,p=2*d+u,f=2*i+s,g=r+1,m=new A,v=new A;for(let y=0;y<=f;y++){let x=0,_=0,M=0,b=0;if(y<=i){let w=y/i,L=w*Math.PI/2;_=-h-e*Math.cos(L),M=e*Math.sin(L),b=-e*Math.cos(L),x=w*d}else if(y<=i+s){let w=(y-i)/s;_=w*t-h,M=e,b=0,x=d+w*u}else{let w=(y-i-s)/i,L=w*Math.PI/2;_=h+e*Math.sin(L),M=e*Math.cos(L),b=e*Math.sin(L),x=d+u+w*d}let P=Math.max(0,Math.min(1,x/p)),I=0;y===0?I=.5/r:y===f&&(I=-.5/r);for(let w=0;w<=r;w++){let L=w/r,N=L*Math.PI*2,D=Math.sin(N),G=Math.cos(N);v.x=-M*G,v.y=_,v.z=M*D,o.push(v.x,v.y,v.z),m.set(-M*G,b,M*D),m.normalize(),l.push(m.x,m.y,m.z),c.push(L+I,P)}if(y>0){let w=(y-1)*g;for(let L=0;L<r;L++){let N=w+L,D=w+L+1,G=y*g+L,U=y*g+L+1;a.push(N,D,G),a.push(D,U,G)}}}this.setIndex(a),this.setAttribute("position",new ye(o,3)),this.setAttribute("normal",new ye(l,3)),this.setAttribute("uv",new ye(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Io=class n extends je{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new A,h=new ee;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=i+d/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new ye(a,3)),this.setAttribute("normal",new ye(o,3)),this.setAttribute("uv",new ye(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Zt=class n extends je{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],d=[],u=[],p=[],f=0,g=[],m=i/2,v=0;function y(x){let _=f,M=new ee,b=new A,P=0,I=x===!0?e:t,w=x===!0?1:-1;for(let N=1;N<=r;N++)d.push(0,m*w,0),u.push(0,w,0),p.push(.5,.5),f++;let L=f;for(let N=0;N<=r;N++){let D=N/r*l+o,G=Math.cos(D),U=Math.sin(D);b.x=I*U,b.y=m*w,b.z=I*G,d.push(b.x,b.y,b.z),u.push(0,w,0),M.x=.5*G+.5,M.y=.5*U*w+.5,p.push(M.x,M.y),f++}for(let N=0;N<r;N++){let D=_+N,G=L+N;x===!0?h.push(G,G+1,D):h.push(G+1,G,D),P+=3}c.addGroup(v,P,x===!0?1:2),v+=P}(function(){let x=new A,_=new A,M=0,b=(t-e)/i;for(let P=0;P<=s;P++){let I=[],w=P/s,L=w*(t-e)+e;for(let N=0;N<=r;N++){let D=N/r,G=D*l+o,U=Math.sin(G),V=Math.cos(G);_.x=L*U,_.y=-w*i+m,_.z=L*V,d.push(_.x,_.y,_.z),x.set(U,b,V).normalize(),u.push(x.x,x.y,x.z),p.push(D,1-w),I.push(f++)}g.push(I)}for(let P=0;P<r;P++)for(let I=0;I<s;I++){let w=g[I][P],L=g[I+1][P],N=g[I+1][P+1],D=g[I][P+1];(e>0||I!==0)&&(h.push(w,L,D),M+=3),(t>0||I!==s-1)&&(h.push(L,N,D),M+=3)}c.addGroup(v,M,0),v+=M})(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ye(d,3)),this.setAttribute("normal",new ye(u,3)),this.setAttribute("uv",new ye(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ls=class n extends Zt{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Bn=class n extends je{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],a=[];function o(p,f,g,m){let v=m+1,y=[];for(let x=0;x<=v;x++){y[x]=[];let _=p.clone().lerp(g,x/v),M=f.clone().lerp(g,x/v),b=v-x;for(let P=0;P<=b;P++)y[x][P]=P===0&&x===v?_:_.clone().lerp(M,P/b)}for(let x=0;x<v;x++)for(let _=0;_<2*(v-x)-1;_++){let M=Math.floor(_/2);_%2==0?(l(y[x][M+1]),l(y[x+1][M]),l(y[x][M])):(l(y[x][M+1]),l(y[x+1][M+1]),l(y[x+1][M]))}}function l(p){s.push(p.x,p.y,p.z)}function c(p,f){let g=3*p;f.x=e[g+0],f.y=e[g+1],f.z=e[g+2]}function h(p,f,g,m){m<0&&p.x===1&&(a[f]=p.x-1),g.x===0&&g.z===0&&(a[f]=m/2/Math.PI+.5)}function d(p){return Math.atan2(p.z,-p.x)}function u(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let f=new A,g=new A,m=new A;for(let v=0;v<t.length;v+=3)c(t[v+0],f),c(t[v+1],g),c(t[v+2],m),o(f,g,m,p)})(r),(function(p){let f=new A;for(let g=0;g<s.length;g+=3)f.x=s[g+0],f.y=s[g+1],f.z=s[g+2],f.normalize().multiplyScalar(p),s[g+0]=f.x,s[g+1]=f.y,s[g+2]=f.z})(i),(function(){let p=new A;for(let f=0;f<s.length;f+=3){p.x=s[f+0],p.y=s[f+1],p.z=s[f+2];let g=d(p)/2/Math.PI+.5,m=u(p)/Math.PI+.5;a.push(g,1-m)}(function(){let f=new A,g=new A,m=new A,v=new A,y=new ee,x=new ee,_=new ee;for(let M=0,b=0;M<s.length;M+=9,b+=6){f.set(s[M+0],s[M+1],s[M+2]),g.set(s[M+3],s[M+4],s[M+5]),m.set(s[M+6],s[M+7],s[M+8]),y.set(a[b+0],a[b+1]),x.set(a[b+2],a[b+3]),_.set(a[b+4],a[b+5]),v.copy(f).add(g).add(m).divideScalar(3);let P=d(v);h(y,b+0,f,P),h(x,b+2,g,P),h(_,b+4,m,P)}})(),(function(){for(let f=0;f<a.length;f+=6){let g=a[f+0],m=a[f+2],v=a[f+4],y=Math.max(g,m,v),x=Math.min(g,m,v);y>.9&&x<.1&&(g<.2&&(a[f+0]+=1),m<.2&&(a[f+2]+=1),v<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new ye(s,3)),this.setAttribute("normal",new ye(s.slice(),3)),this.setAttribute("uv",new ye(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},Lo=class n extends Bn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},fo=new A,mo=new A,Zc=new A,go=new Kt,Do=class extends je{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(Zr*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u={},p=[];for(let f=0;f<l;f+=3){a?(c[0]=a.getX(f),c[1]=a.getX(f+1),c[2]=a.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:g,b:m,c:v}=go;if(g.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),v.fromBufferAttribute(o,c[2]),go.getNormal(Zc),d[0]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,d[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,d[2]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let y=0;y<3;y++){let x=(y+1)%3,_=d[y],M=d[x],b=go[h[y]],P=go[h[x]],I=`${_}_${M}`,w=`${M}_${_}`;w in u&&u[w]?(Zc.dot(u[w].normal)<=s&&(p.push(b.x,b.y,b.z),p.push(P.x,P.y,P.z)),u[w]=null):I in u||(u[I]={index0:c[y],index1:c[x],normal:Zc.clone()})}}for(let f in u)if(u[f]){let{index0:g,index1:m}=u[f];fo.fromBufferAttribute(o,g),mo.fromBufferAttribute(o,m),p.push(fo.x,fo.y,fo.z),p.push(mo.x,mo.y,mo.z)}this.setAttribute("position",new ye(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,a;a=t||e*i[s-1];let o,l=0,c=s-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=i[r]-a,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,i[r]===a)return r/(s-1);let h=i[r];return(r+(a-h)/(i[r+1]-h))/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new ee:new A);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new A,r=[],s=[],a=[],o=new A,l=new Se;for(let p=0;p<=e;p++){let f=p/e;r[p]=this.getTangentAt(f,new A)}s[0]=new A,a[0]=new A;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),d=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(ke(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,f))}a[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(ke(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let f=1;f<=e;f++)s[f].applyMatrix4(l.makeRotationAxis(r[f],p*f)),a[f].crossVectors(r[f],s[f])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},cs=class extends li{constructor(e=0,t=0,i=1,r=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ee){let i=t,r=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(s=a?0:r),this.aClockwise!==!0||a||(s===r?s=-r:s-=r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Uo=class extends cs{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ru(){let n=0,e=0,t=0,i=0;function r(s,a,o,l){n=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,d){let u=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,p*=h,r(a,o,u,p)},calc:function(s){let a=s*s;return n+e*s+t*a+i*(a*s)}}}var vo=new A,Jc=new ru,Kc=new ru,$c=new ru,dn=class extends li{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new A){let i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=r[(c-1)%s]:(vo.subVectors(r[0],r[1]).add(r[0]),o=vo);let d=r[c%s],u=r[(c+1)%s];if(this.closed||c+2<s?l=r[(c+2)%s]:(vo.subVectors(r[s-1],r[s-2]).add(r[s-1]),l=vo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(l),p);g<1e-4&&(g=1),f<1e-4&&(f=g),m<1e-4&&(m=g),Jc.initNonuniformCatmullRom(o.x,d.x,u.x,l.x,f,g,m),Kc.initNonuniformCatmullRom(o.y,d.y,u.y,l.y,f,g,m),$c.initNonuniformCatmullRom(o.z,d.z,u.z,l.z,f,g,m)}else this.curveType==="catmullrom"&&(Jc.initCatmullRom(o.x,d.x,u.x,l.x,this.tension),Kc.initCatmullRom(o.y,d.y,u.y,l.y,this.tension),$c.initCatmullRom(o.z,d.z,u.z,l.z,this.tension));return i.set(Jc.calc(h),Kc.calc(h),$c.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new A().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function jd(n,e,t,i,r){let s=.5*(i-e),a=.5*(r-t),o=n*n;return(2*t-2*i+s+a)*(n*o)+(-3*t+3*i-2*s-a)*o+s*n+t}function qs(n,e,t,i){return(function(r,s){let a=1-r;return a*a*s})(n,e)+(function(r,s){return 2*(1-r)*r*s})(n,t)+(function(r,s){return r*r*s})(n,i)}function Ys(n,e,t,i,r){return(function(s,a){let o=1-s;return o*o*o*a})(n,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(n,t)+(function(s,a){return 3*(1-s)*s*s*a})(n,i)+(function(s,a){return s*s*s*a})(n,r)}var aa=class extends li{constructor(e=new ee,t=new ee,i=new ee,r=new ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ee){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Ys(e,r.x,s.x,a.x,o.x),Ys(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},No=class extends li{constructor(e=new A,t=new A,i=new A,r=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new A){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Ys(e,r.x,s.x,a.x,o.x),Ys(e,r.y,s.y,a.y,o.y),Ys(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oa=class extends li{constructor(e=new ee,t=new ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ee){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cr=class extends li{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},la=class extends li{constructor(e=new ee,t=new ee,i=new ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ee){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(qs(e,r.x,s.x,a.x),qs(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ca=class extends li{constructor(e=new A,t=new A,i=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new A){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(qs(e,r.x,s.x,a.x),qs(e,r.y,s.y,a.y),qs(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ha=class extends li{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ee){let i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return i.set(jd(o,l.x,c.x,h.x,d.x),jd(o,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new ee().fromArray(r))}return this}},Fo=Object.freeze({__proto__:null,ArcCurve:Uo,CatmullRomCurve3:dn,CubicBezierCurve:aa,CubicBezierCurve3:No,EllipseCurve:cs,LineCurve:oa,LineCurve3:cr,QuadraticBezierCurve:la,QuadraticBezierCurve3:ca,SplineCurve:ha}),Oo=class extends li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fo[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Fo[r.type]().fromJSON(r))}return this}},ua=class extends Oo{constructor(e){super(),this.type="Path",this.currentPoint=new ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new oa(this.currentPoint.clone(),new ee(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new la(this.currentPoint.clone(),new ee(e,t),new ee(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,a){let o=new aa(this.currentPoint.clone(),new ee(e,t),new ee(i,r),new ee(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ha(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,s,a),this}absarc(e,t,i,r,s,a){return this.absellipse(e,t,i,i,r,s,a),this}ellipse(e,t,i,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,r,s,a,o,l),this}absellipse(e,t,i,r,s,a,o,l){let c=new cs(e,t,i,r,s,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},da=class extends ua{constructor(e){super(e),this.uuid=vr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new ua().fromJSON(r))}return this}};function s0(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=qd(n,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(i&&(s=(function(h,d,u,p){let f=[];for(let g=0,m=d.length;g<m;g++){let v=qd(h,d[g]*p,g<m-1?d[g+1]*p:h.length,p,!1);v===v.next&&(v.steiner=!0),f.push(p0(v))}f.sort(h0);for(let g=0;g<f.length;g++)u=u0(f[g],u);return u})(n,e,s,t)),n.length>80*t){o=1/0,l=1/0;let h=-1/0,d=-1/0;for(let u=t;u<r;u+=t){let p=n[u],f=n[u+1];p<o&&(o=p),f<l&&(l=f),p>h&&(h=p),f>d&&(d=f)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return pa(s,a,t,o,l,c,0),a}function qd(n,e,t,i,r){let s;if(r===(function(a,o,l,c){let h=0;for(let d=o,u=l-c;d<l;d+=c)h+=(a[u]-a[d])*(a[d+1]+a[u+1]),u=d;return h})(n,e,t,i)>0)for(let a=e;a<t;a+=i)s=Yd(a/i|0,n[a],n[a+1],s);else for(let a=t-i;a>=e;a-=i)s=Yd(a/i|0,n[a],n[a+1],s);return s&&hs(s,s.next)&&(ma(s),s=s.next),s}function hr(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!hs(i,i.next)&&pt(i.prev,i,i.next)!==0)i=i.next;else{if(ma(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function pa(n,e,t,i,r,s,a){if(!n)return;!a&&s&&(function(l,c,h,d){let u=l;do u.z===0&&(u.z=ch(u.x,u.y,c,h,d)),u.prevZ=u.prev,u.nextZ=u.next,u=u.next;while(u!==l);u.prevZ.nextZ=null,u.prevZ=null,(function(p){let f,g=1;do{let m,v=p;p=null;let y=null;for(f=0;v;){f++;let x=v,_=0;for(let b=0;b<g&&(_++,x=x.nextZ,x);b++);let M=g;for(;_>0||M>0&&x;)_!==0&&(M===0||!x||v.z<=x.z)?(m=v,v=v.nextZ,_--):(m=x,x=x.nextZ,M--),y?y.nextZ=m:p=m,m.prevZ=y,y=m;v=x}y.nextZ=null,g*=2}while(f>1)})(u)})(n,i,r,s);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(s?o0(n,i,r,s):a0(n))e.push(l.i,n.i,c.i),ma(n),n=c.next,o=c.next;else if((n=c)===o){a?a===1?pa(n=l0(hr(n),e),e,t,i,r,s,2):a===2&&c0(n,e,t,i,r,s):pa(hr(n),e,t,i,r,s,1);break}}}function a0(n){let e=n.prev,t=n,i=n.next;if(pt(e,t,i)>=0)return!1;let r=e.x,s=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(r,s,a),d=Math.min(o,l,c),u=Math.max(r,s,a),p=Math.max(o,l,c),f=i.next;for(;f!==e;){if(f.x>=h&&f.x<=u&&f.y>=d&&f.y<=p&&Xs(r,o,s,l,a,c,f.x,f.y)&&pt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function o0(n,e,t,i){let r=n.prev,s=n,a=n.next;if(pt(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,d=s.y,u=a.y,p=Math.min(o,l,c),f=Math.min(h,d,u),g=Math.max(o,l,c),m=Math.max(h,d,u),v=ch(p,f,e,t,i),y=ch(g,m,e,t,i),x=n.prevZ,_=n.nextZ;for(;x&&x.z>=v&&_&&_.z<=y;){if(x.x>=p&&x.x<=g&&x.y>=f&&x.y<=m&&x!==r&&x!==a&&Xs(o,h,l,d,c,u,x.x,x.y)&&pt(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=p&&_.x<=g&&_.y>=f&&_.y<=m&&_!==r&&_!==a&&Xs(o,h,l,d,c,u,_.x,_.y)&&pt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=v;){if(x.x>=p&&x.x<=g&&x.y>=f&&x.y<=m&&x!==r&&x!==a&&Xs(o,h,l,d,c,u,x.x,x.y)&&pt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=y;){if(_.x>=p&&_.x<=g&&_.y>=f&&_.y<=m&&_!==r&&_!==a&&Xs(o,h,l,d,c,u,_.x,_.y)&&pt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function l0(n,e){let t=n;do{let i=t.prev,r=t.next.next;!hs(i,r)&&Qp(i,t,t.next,r)&&fa(i,r)&&fa(r,i)&&(e.push(i.i,t.i,r.i),ma(t),ma(t.next),t=n=r),t=t.next}while(t!==n);return hr(t)}function c0(n,e,t,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&f0(a,o)){let l=ef(a,o);return a=hr(a,a.next),l=hr(l,l.next),pa(a,e,t,i,r,s,0),void pa(l,e,t,i,r,s,0)}o=o.next}a=a.next}while(a!==n)}function h0(n,e){let t=n.x-e.x;return t===0&&(t=n.y-e.y,t===0)&&(t=(n.next.y-n.y)/(n.next.x-n.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function u0(n,e){let t=(function(r,s){let a=s,o=r.x,l=r.y,c,h=-1/0;if(hs(r,a))return a;do{if(hs(r,a.next))return a.next;if(l<=a.y&&l>=a.next.y&&a.next.y!==a.y){let g=a.x+(l-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(g<=o&&g>h&&(h=g,c=a.x<a.next.x?a:a.next,g===o))return c}a=a.next}while(a!==s);if(!c)return null;let d=c,u=c.x,p=c.y,f=1/0;a=c;do{if(o>=a.x&&a.x>=u&&o!==a.x&&$p(l<p?o:h,l,u,p,l<p?h:o,l,a.x,a.y)){let g=Math.abs(l-a.y)/(o-a.x);fa(a,r)&&(g<f||g===f&&(a.x>c.x||a.x===c.x&&d0(c,a)))&&(c=a,f=g)}a=a.next}while(a!==d);return c})(n,e);if(!t)return e;let i=ef(t,n);return hr(i,i.next),hr(t,t.next)}function d0(n,e){return pt(n.prev,n,e.prev)<0&&pt(e.next,n,n.next)<0}function ch(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function p0(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function $p(n,e,t,i,r,s,a,o){return(r-a)*(e-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(i-o)}function Xs(n,e,t,i,r,s,a,o){return!(n===a&&e===o)&&$p(n,e,t,i,r,s,a,o)}function f0(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==i.i&&r.next.i!==i.i&&Qp(r,r.next,t,i))return!0;r=r.next}while(r!==t);return!1})(n,e)&&(fa(n,e)&&fa(e,n)&&(function(t,i){let r=t,s=!1,a=(t.x+i.x)/2,o=(t.y+i.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&a<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(s=!s),r=r.next;while(r!==t);return s})(n,e)&&(pt(n.prev,n,e.prev)||pt(n,e.prev,e))||hs(n,e)&&pt(n.prev,n,n.next)>0&&pt(e.prev,e,e.next)>0)}function pt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function hs(n,e){return n.x===e.x&&n.y===e.y}function Qp(n,e,t,i){let r=yo(pt(n,e,t)),s=yo(pt(n,e,i)),a=yo(pt(t,i,n)),o=yo(pt(t,i,e));return r!==s&&a!==o||!(r!==0||!xo(n,t,e))||!(s!==0||!xo(n,i,e))||!(a!==0||!xo(t,n,i))||!(o!==0||!xo(t,e,i))}function xo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function yo(n){return n>0?1:n<0?-1:0}function fa(n,e){return pt(n.prev,n,n.next)<0?pt(n,e,n.next)>=0&&pt(n,n.prev,e)>=0:pt(n,e,n.prev)<0||pt(n,n.next,e)<0}function ef(n,e){let t=hh(n.i,n.x,n.y),i=hh(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Yd(n,e,t,i){let r=hh(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function ma(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function hh(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var uh=class{static triangulate(e,t,i=2){return s0(e,t,i)}},Wi=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];Zd(e),Jd(i,e);let a=e.length;t.forEach(Zd);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,Jd(i,t[l]);let o=uh.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Zd(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Jd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Bo=class n extends je{constructor(e=new da([new ee(.5,.5),new ee(-.5,.5),new ee(-.5,-.5),new ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:m0,x,_,M,b,P,I=!1;v&&(x=v.getSpacedPoints(h),I=!0,u=!1,_=v.computeFrenetFrames(h,!1),M=new A,b=new A,P=new A),u||(m=0,p=0,f=0,g=0);let w=o.extractPoints(c),L=w.shape,N=w.holes;if(!Wi.isClockWise(L)){L=L.reverse();for(let O=0,S=N.length;O<S;O++){let R=N[O];Wi.isClockWise(R)&&(N[O]=R.reverse())}}function D(O){let S=10000000000000001e-36,R=O[0];for(let B=1;B<=O.length;B++){let F=B%O.length,Y=O[F],H=Y.x-R.x,W=Y.y-R.y,ie=H*H+W*W,le=Math.max(Math.abs(Y.x),Math.abs(Y.y),Math.abs(R.x),Math.abs(R.y));ie<=S*le*le?(O.splice(F,1),B--):R=Y}}D(L),N.forEach(D);let G=N.length,U=L;for(let O=0;O<G;O++){let S=N[O];L=L.concat(S)}function V(O,S,R){return S||console.error("THREE.ExtrudeGeometry: vec does not exist"),O.clone().addScaledVector(S,R)}let X=L.length;function J(O,S,R){let B,F,Y,H=O.x-S.x,W=O.y-S.y,ie=R.x-O.x,le=R.y-O.y,ne=H*H+W*W,pe=H*le-W*ie;if(Math.abs(pe)>Number.EPSILON){let _e=Math.sqrt(ne),Ee=Math.sqrt(ie*ie+le*le),Ge=S.x-W/_e,Ye=S.y+H/_e,Ze=((R.x-le/Ee-Ge)*le-(R.y+ie/Ee-Ye)*ie)/(H*le-W*ie);B=Ge+H*Ze-O.x,F=Ye+W*Ze-O.y;let he=B*B+F*F;if(he<=2)return new ee(B,F);Y=Math.sqrt(he/2)}else{let _e=!1;H>Number.EPSILON?ie>Number.EPSILON&&(_e=!0):H<-Number.EPSILON?ie<-Number.EPSILON&&(_e=!0):Math.sign(W)===Math.sign(le)&&(_e=!0),_e?(B=-W,F=H,Y=Math.sqrt(ne)):(B=H,F=W,Y=Math.sqrt(ne/2))}return new ee(B/Y,F/Y)}let K=[];for(let O=0,S=U.length,R=S-1,B=O+1;O<S;O++,R++,B++)R===S&&(R=0),B===S&&(B=0),K[O]=J(U[O],U[R],U[B]);let de=[],Me,me,Te=K.concat();for(let O=0,S=G;O<S;O++){let R=N[O];Me=[];for(let B=0,F=R.length,Y=F-1,H=B+1;B<F;B++,Y++,H++)Y===F&&(Y=0),H===F&&(H=0),Me[B]=J(R[B],R[Y],R[H]);de.push(Me),Te=Te.concat(Me)}if(m===0)me=Wi.triangulateShape(U,N);else{let O=[],S=[];for(let R=0;R<m;R++){let B=R/m,F=p*Math.cos(B*Math.PI/2),Y=f*Math.sin(B*Math.PI/2)+g;for(let H=0,W=U.length;H<W;H++){let ie=V(U[H],K[H],Y);ge(ie.x,ie.y,-F),B===0&&O.push(ie)}for(let H=0,W=G;H<W;H++){let ie=N[H];Me=de[H];let le=[];for(let ne=0,pe=ie.length;ne<pe;ne++){let _e=V(ie[ne],Me[ne],Y);ge(_e.x,_e.y,-F),B===0&&le.push(_e)}B===0&&S.push(le)}}me=Wi.triangulateShape(O,S)}let re=me.length,se=f+g;for(let O=0;O<X;O++){let S=u?V(L[O],Te[O],se):L[O];I?(b.copy(_.normals[0]).multiplyScalar(S.x),M.copy(_.binormals[0]).multiplyScalar(S.y),P.copy(x[0]).add(b).add(M),ge(P.x,P.y,P.z)):ge(S.x,S.y,0)}for(let O=1;O<=h;O++)for(let S=0;S<X;S++){let R=u?V(L[S],Te[S],se):L[S];I?(b.copy(_.normals[O]).multiplyScalar(R.x),M.copy(_.binormals[O]).multiplyScalar(R.y),P.copy(x[O]).add(b).add(M),ge(P.x,P.y,P.z)):ge(R.x,R.y,d/h*O)}for(let O=m-1;O>=0;O--){let S=O/m,R=p*Math.cos(S*Math.PI/2),B=f*Math.sin(S*Math.PI/2)+g;for(let F=0,Y=U.length;F<Y;F++){let H=V(U[F],K[F],B);ge(H.x,H.y,d+R)}for(let F=0,Y=N.length;F<Y;F++){let H=N[F];Me=de[F];for(let W=0,ie=H.length;W<ie;W++){let le=V(H[W],Me[W],B);I?ge(le.x,le.y+x[h-1].y,x[h-1].x+R):ge(le.x,le.y,d+R)}}}function Q(O,S){let R=O.length;for(;--R>=0;){let B=R,F=R-1;F<0&&(F=O.length-1);for(let Y=0,H=h+2*m;Y<H;Y++){let W=X*Y,ie=X*(Y+1);E(S+B+W,S+F+W,S+F+ie,S+B+ie)}}}function ge(O,S,R){l.push(O),l.push(S),l.push(R)}function Re(O,S,R){T(O),T(S),T(R);let B=r.length/3,F=y.generateTopUV(i,r,B-3,B-2,B-1);z(F[0]),z(F[1]),z(F[2])}function E(O,S,R,B){T(O),T(S),T(B),T(S),T(R),T(B);let F=r.length/3,Y=y.generateSideWallUV(i,r,F-6,F-3,F-2,F-1);z(Y[0]),z(Y[1]),z(Y[3]),z(Y[1]),z(Y[2]),z(Y[3])}function T(O){r.push(l[3*O+0]),r.push(l[3*O+1]),r.push(l[3*O+2])}function z(O){s.push(O.x),s.push(O.y)}(function(){let O=r.length/3;if(u){let S=0,R=X*S;for(let B=0;B<re;B++){let F=me[B];Re(F[2]+R,F[1]+R,F[0]+R)}S=h+2*m,R=X*S;for(let B=0;B<re;B++){let F=me[B];Re(F[0]+R,F[1]+R,F[2]+R)}}else{for(let S=0;S<re;S++){let R=me[S];Re(R[2],R[1],R[0])}for(let S=0;S<re;S++){let R=me[S];Re(R[0]+X*h,R[1]+X*h,R[2]+X*h)}}i.addGroup(O,r.length/3-O,0)})(),(function(){let O=r.length/3,S=0;Q(U,S),S+=U.length;for(let R=0,B=N.length;R<B;R++){let F=N[R];Q(F,S),S+=F.length}i.addGroup(O,r.length/3-O,1)})()}this.setAttribute("position",new ye(r,3)),this.setAttribute("uv",new ye(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,r){if(r.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Fo[r.type]().fromJSON(r)),new n(i,e.options)}},m0={generateTopUV:function(n,e,t,i,r){let s=e[3*t],a=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*r],h=e[3*r+1];return[new ee(s,a),new ee(o,l),new ee(c,h)]},generateSideWallUV:function(n,e,t,i,r,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],d=e[3*i+2],u=e[3*r],p=e[3*r+1],f=e[3*r+2],g=e[3*s],m=e[3*s+1],v=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new ee(a,1-l),new ee(c,1-d),new ee(u,1-f),new ee(g,1-v)]:[new ee(o,1-l),new ee(h,1-d),new ee(p,1-f),new ee(m,1-v)]}},ko=class n extends Bn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},zo=class n extends je{constructor(e=[new ee(0,-.5),new ee(.5,0),new ee(0,.5)],t=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=ke(r,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,d=new A,u=new ee,p=new A,f=new A,g=new A,m=0,v=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,v=e[y+1].y-e[y].y,p.x=1*v,p.y=-m,p.z=0*v,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:m=e[y+1].x-e[y].x,v=e[y+1].y-e[y].y,p.x=1*v,p.y=-m,p.z=0*v,f.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(f)}for(let y=0;y<=t;y++){let x=i+y*h*r,_=Math.sin(x),M=Math.cos(x);for(let b=0;b<=e.length-1;b++){d.x=e[b].x*_,d.y=e[b].y,d.z=e[b].x*M,a.push(d.x,d.y,d.z),u.x=y/t,u.y=b/(e.length-1),o.push(u.x,u.y);let P=l[3*b+0]*_,I=l[3*b+1],w=l[3*b+0]*M;c.push(P,I,w)}}for(let y=0;y<t;y++)for(let x=0;x<e.length-1;x++){let _=x+y*e.length,M=_,b=_+e.length,P=_+e.length+1,I=_+1;s.push(M,b,I),s.push(P,I,b)}this.setIndex(s),this.setAttribute("position",new ye(a,3)),this.setAttribute("uv",new ye(o,2)),this.setAttribute("normal",new ye(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Go=class n extends Bn{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ci=class n extends je{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,d=e/o,u=t/l,p=[],f=[],g=[],m=[];for(let v=0;v<h;v++){let y=v*u-a;for(let x=0;x<c;x++){let _=x*d-s;f.push(_,-y,0),g.push(0,0,1),m.push(x/o),m.push(1-v/l)}}for(let v=0;v<l;v++)for(let y=0;y<o;y++){let x=y+c*v,_=y+c*(v+1),M=y+1+c*(v+1),b=y+1+c*v;p.push(x,_,b),p.push(_,M,b)}this.setIndex(p),this.setAttribute("position",new ye(f,3)),this.setAttribute("normal",new ye(g,3)),this.setAttribute("uv",new ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Vo=class n extends je{constructor(e=.5,t=1,i=32,r=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/(r=Math.max(1,r)),p=new A,f=new ee;for(let g=0;g<=r;g++){for(let m=0;m<=i;m++){let v=s+m/i*a;p.x=d*Math.cos(v),p.y=d*Math.sin(v),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}d+=u}for(let g=0;g<r;g++){let m=g*(i+1);for(let v=0;v<i;v++){let y=v+m,x=y,_=y+i+1,M=y+i+2,b=y+1;o.push(x,_,b),o.push(_,M,b)}}this.setIndex(o),this.setAttribute("position",new ye(l,3)),this.setAttribute("normal",new ye(c,3)),this.setAttribute("uv",new ye(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ho=class n extends je{constructor(e=new da([new ee(0,.5),new ee(-.5,-.5),new ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let d=r.length/3,u=h.extractPoints(t),p=u.shape,f=u.holes;Wi.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,v=f.length;m<v;m++){let y=f[m];Wi.isClockWise(y)===!0&&(f[m]=y.reverse())}let g=Wi.triangulateShape(p,f);for(let m=0,v=f.length;m<v;m++){let y=f[m];p=p.concat(y)}for(let m=0,v=p.length;m<v;m++){let y=p[m];r.push(y.x,y.y,0),s.push(0,0,1),a.push(y.x,y.y)}for(let m=0,v=g.length;m<v;m++){let y=g[m],x=y[0]+d,_=y[1]+d,M=y[2]+d;i.push(x,_,M),l+=3}}this.setIndex(i),this.setAttribute("position",new ye(r,3)),this.setAttribute("normal",new ye(s,3)),this.setAttribute("uv",new ye(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let r=0,s=t.length;r<s;r++){let a=t[r];i.shapes.push(a.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];i.push(a)}return new n(i,e.curveSegments)}},Qt=class n extends je{constructor(e=1,t=32,i=16,r=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new A,u=new A,p=[],f=[],g=[],m=[];for(let v=0;v<=i;v++){let y=[],x=v/i,_=0;v===0&&a===0?_=.5/t:v===i&&l===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){let b=M/t;d.x=-e*Math.cos(r+b*s)*Math.sin(a+x*o),d.y=e*Math.cos(a+x*o),d.z=e*Math.sin(r+b*s)*Math.sin(a+x*o),f.push(d.x,d.y,d.z),u.copy(d).normalize(),g.push(u.x,u.y,u.z),m.push(b+_,1-x),y.push(c++)}h.push(y)}for(let v=0;v<i;v++)for(let y=0;y<t;y++){let x=h[v][y+1],_=h[v][y],M=h[v+1][y],b=h[v+1][y+1];(v!==0||a>0)&&p.push(x,_,b),(v!==i-1||l<Math.PI)&&p.push(_,M,b)}this.setIndex(p),this.setAttribute("position",new ye(f,3)),this.setAttribute("normal",new ye(g,3)),this.setAttribute("uv",new ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Wo=class n extends Bn{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},pn=class n extends je{constructor(e=1,t=.4,i=12,r=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let a=[],o=[],l=[],c=[],h=new A,d=new A,u=new A;for(let p=0;p<=i;p++)for(let f=0;f<=r;f++){let g=f/r*s,m=p/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(g),d.y=(e+t*Math.cos(m))*Math.sin(g),d.z=t*Math.sin(m),o.push(d.x,d.y,d.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(f/r),c.push(p/i)}for(let p=1;p<=i;p++)for(let f=1;f<=r;f++){let g=(r+1)*p+f-1,m=(r+1)*(p-1)+f-1,v=(r+1)*(p-1)+f,y=(r+1)*p+f;a.push(g,m,y),a.push(m,v,y)}this.setIndex(a),this.setAttribute("position",new ye(o,3)),this.setAttribute("normal",new ye(l,3)),this.setAttribute("uv",new ye(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Xo=class n extends je{constructor(e=1,t=.4,i=64,r=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:s,q:a},i=Math.floor(i),r=Math.floor(r);let o=[],l=[],c=[],h=[],d=new A,u=new A,p=new A,f=new A,g=new A,m=new A,v=new A;for(let x=0;x<=i;++x){let _=x/i*s*Math.PI*2;y(_,s,a,e,p),y(_+.01,s,a,e,f),m.subVectors(f,p),v.addVectors(f,p),g.crossVectors(m,v),v.crossVectors(g,m),g.normalize(),v.normalize();for(let M=0;M<=r;++M){let b=M/r*Math.PI*2,P=-t*Math.cos(b),I=t*Math.sin(b);d.x=p.x+(P*v.x+I*g.x),d.y=p.y+(P*v.y+I*g.y),d.z=p.z+(P*v.z+I*g.z),l.push(d.x,d.y,d.z),u.subVectors(d,p).normalize(),c.push(u.x,u.y,u.z),h.push(x/i),h.push(M/r)}}for(let x=1;x<=i;x++)for(let _=1;_<=r;_++){let M=(r+1)*(x-1)+(_-1),b=(r+1)*x+(_-1),P=(r+1)*x+_,I=(r+1)*(x-1)+_;o.push(M,b,I),o.push(b,P,I)}function y(x,_,M,b,P){let I=Math.cos(x),w=Math.sin(x),L=M/_*x,N=Math.cos(L);P.x=b*(2+N)*.5*I,P.y=b*(2+N)*w*.5,P.z=b*Math.sin(L)*.5}this.setIndex(o),this.setAttribute("position",new ye(l,3)),this.setAttribute("normal",new ye(c,3)),this.setAttribute("uv",new ye(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},jo=class n extends je{constructor(e=new ca(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new A,l=new A,c=new ee,h=new A,d=[],u=[],p=[],f=[];function g(m){h=e.getPointAt(m/t,h);let v=a.normals[m],y=a.binormals[m];for(let x=0;x<=r;x++){let _=x/r*Math.PI*2,M=Math.sin(_),b=-Math.cos(_);l.x=b*v.x+M*y.x,l.y=b*v.y+M*y.y,l.z=b*v.z+M*y.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,d.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)g(m);g(s===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let v=0;v<=r;v++)c.x=m/t,c.y=v/r,p.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let v=1;v<=r;v++){let y=(r+1)*(m-1)+(v-1),x=(r+1)*m+(v-1),_=(r+1)*m+v,M=(r+1)*(m-1)+v;f.push(y,x,M),f.push(x,_,M)}})()})(),this.setIndex(f),this.setAttribute("position",new ye(d,3)),this.setAttribute("normal",new ye(u,3)),this.setAttribute("uv",new ye(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Fo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},qo=class extends je{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new A,s=new A;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let d=l[c],u=d.start;for(let p=u,f=u+d.count;p<f;p+=3)for(let g=0;g<3;g++){let m=o.getX(p+g),v=o.getX(p+(g+1)%3);r.fromBufferAttribute(a,m),s.fromBufferAttribute(a,v),Kd(r,s,i)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,d=3*o+(c+1)%3;r.fromBufferAttribute(a,h),s.fromBufferAttribute(a,d),Kd(r,s,i)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new ye(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Kd(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}var Xx=Object.freeze({__proto__:null,BoxGeometry:Lt,CapsuleGeometry:os,CircleGeometry:Io,ConeGeometry:ls,CylinderGeometry:Zt,DodecahedronGeometry:Lo,EdgesGeometry:Do,ExtrudeGeometry:Bo,IcosahedronGeometry:ko,LatheGeometry:zo,OctahedronGeometry:Go,PlaneGeometry:Ci,PolyhedronGeometry:Bn,RingGeometry:Vo,ShapeGeometry:Ho,SphereGeometry:Qt,TetrahedronGeometry:Wo,TorusGeometry:pn,TorusKnotGeometry:Xo,TubeGeometry:jo,WireframeGeometry:qo});var ei=class extends Ei{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ga=class extends Ei{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new xe(16777215),this.specular=new xe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ur=class extends Ei{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},us=class extends Ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Yo=class extends Ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _o(n,e){return n&&n.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n):n}function g0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var dr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];i:{e:{let a;t:{n:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break i}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Zo=class extends dr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ih,endingEnd:ih}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case nh:s=e,o=2*t-i;break;case rh:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case nh:a=e,l=2*i-t;break;case rh:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,f=(i-t)/(r-t),g=f*f,m=g*f,v=-u*m+2*u*g-u*f,y=(1+u)*m+(-1.5-2*u)*g+(-.5+u)*f+1,x=(-1-p)*m+(1.5+p)*g+.5*f,_=p*m-p*g;for(let M=0;M!==o;++M)s[M]=v*a[h+M]+y*a[c+M]+x*a[l+M]+_*a[d+M];return s}},Jo=class extends dr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(r-t),d=1-h;for(let u=0;u!==o;++u)s[u]=a[c+u]*d+a[l+u]*h;return s}},Ko=class extends dr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},si=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_o(t,this.TimeBufferType),this.values=_o(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:_o(e.times,Array),values:_o(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Zs:t=this.InterpolantFactoryMethodDiscrete;break;case So:t=this.InterpolantFactoryMethodLinear;break;case Mo:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zs;case this.InterpolantFactoryMethodLinear:return So;case this.InterpolantFactoryMethodSmooth:return Mo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&g0(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Mo,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*i,d=h-i,u=h+i;for(let p=0;p!==i;++p){let f=t[h+p];if(f!==t[d+p]||f!==t[u+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,d=a*i;for(let u=0;u!==i;++u)t[d+u]=t[h+u]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};si.prototype.ValueTypeName="",si.prototype.TimeBufferType=Float32Array,si.prototype.ValueBufferType=Float32Array,si.prototype.DefaultInterpolation=So;var Nn=class extends si{constructor(e,t,i){super(e,t,i)}};Nn.prototype.ValueTypeName="bool",Nn.prototype.ValueBufferType=Array,Nn.prototype.DefaultInterpolation=Zs,Nn.prototype.InterpolantFactoryMethodLinear=void 0,Nn.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends si{constructor(e,t,i,r){super(e,t,i,r)}};$o.prototype.ValueTypeName="color";var Qo=class extends si{constructor(e,t,i,r){super(e,t,i,r)}};Qo.prototype.ValueTypeName="number";var el=class extends dr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ti.slerpFlat(s,0,a,c-o,a,c,l);return s}},va=class extends si{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new el(this.times,this.values,this.getValueSize(),e)}};va.prototype.ValueTypeName="quaternion",va.prototype.InterpolantFactoryMethodSmooth=void 0;var Fn=class extends si{constructor(e,t,i){super(e,t,i)}};Fn.prototype.ValueTypeName="string",Fn.prototype.ValueBufferType=Array,Fn.prototype.DefaultInterpolation=Zs,Fn.prototype.InterpolantFactoryMethodLinear=void 0,Fn.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends si{constructor(e,t,i,r){super(e,t,i,r)}};tl.prototype.ValueTypeName="vector";var bo={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},il=class{constructor(e,t,i){let r=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){l++,a===!1&&r.onStart!==void 0&&r.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],f=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},tf=new il,ds=class{constructor(e){this.manager=e!==void 0?e:tf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ds.DEFAULT_MATERIAL_NAME="__DEFAULT";var qr=new WeakMap,nl=class extends ds{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=bo.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let d=qr.get(a);d===void 0&&(d=[],qr.set(a,d)),d.push({onLoad:t,onError:r})}return a}let o=ts("img");function l(){h(),t&&t(this);let d=qr.get(this)||[];for(let u=0;u<d.length;u++){let p=d[u];p.onLoad&&p.onLoad(this)}qr.delete(this),s.manager.itemEnd(e)}function c(d){h(),r&&r(d),bo.remove(`image:${e}`);let u=qr.get(this)||[];for(let p=0;p<u.length;p++){let f=u[p];f.onError&&f.onError(d)}qr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),bo.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}};var pr=class extends ds{constructor(e){super(e)}load(e,t,i,r){let s=new Ht,a=new nl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}},ps=class extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ri=class extends ps{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Qc=new Se,$d=new A,Qd=new A,rl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.mapType=qi,this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new On,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;$d.setFromMatrixPosition(e.matrixWorld),t.position.copy($d),Qd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qd),t.updateMatrixWorld(),Qc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Qc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ep=new Se,Ws=new A,eh=new A,dh=class extends rl{constructor(){super(new mt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ee(4,2),this._viewportCount=6,this._viewports=[new Ke(2,1,1,1),new Ke(0,1,1,1),new Ke(3,1,1,1),new Ke(1,1,1,1),new Ke(3,0,1,1),new Ke(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Ws.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ws),eh.copy(i.position),eh.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(eh),i.updateMatrixWorld(),r.makeTranslation(-Ws.x,-Ws.y,-Ws.z),ep.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ep,i.coordinateSystem,i.reversedDepth)}},fs=class extends ps{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new dh}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},fn=class extends rs{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ph=class extends rl{constructor(){super(new fn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mn=class extends ps{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new ph}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var jx=new Se,qx=new Se,Yx=new Se;var sl=class extends mt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Zx=new A,Jx=new Ti,Kx=new A,$x=new A,Qx=new A;var ey=new A,ty=new Ti,iy=new A,ny=new A;var su="\\[\\]\\.:\\/",v0=new RegExp("["+su+"]","g"),th="[^"+su+"]",x0="[^"+su.replace("\\.","")+"]",y0=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",th)+/(WCOD+)?/.source.replace("WCOD",x0)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",th)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",th)+"$"),_0=["material","materials","bones","map"],at=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(v0,"")}static parseTrackName(e){let t=y0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);_0.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};at.Composite=class{constructor(n,e,t){let i=t||at.parseTrackName(e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=t.length;i!==r;++i)t[i].setValue(n,e)}bind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].unbind()}},at.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},at.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},at.prototype.GetterByBindingType=[at.prototype._getValue_direct,at.prototype._getValue_array,at.prototype._getValue_arrayElement,at.prototype._getValue_toArray],at.prototype.SetterByBindingTypeAndVersioning=[[at.prototype._setValue_direct,at.prototype._setValue_direct_setNeedsUpdate,at.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[at.prototype._setValue_array,at.prototype._setValue_array_setNeedsUpdate,at.prototype._setValue_array_setMatrixWorldNeedsUpdate],[at.prototype._setValue_arrayElement,at.prototype._setValue_arrayElement_setNeedsUpdate,at.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[at.prototype._setValue_fromArray,at.prototype._setValue_fromArray_setNeedsUpdate,at.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ry=new Float32Array(1);var sy=new Se;var ay=new ee;var oy=new A,ly=new A,cy=new A,hy=new A,uy=new A,dy=new A,py=new A;var fy=new A;var my=new A,gy=new Se,vy=new Se;var xy=new A,yy=new xe,_y=new xe;var My=new A,by=new A,Sy=new A;var wy=new A,Ty=new rs;var Ey=new fi;var Ay=new A;function au(n,e,t,i){let r=(function(s){switch(s){case qi:case _h:return{byteLength:1,components:1};case xs:case Mh:case ys:return{byteLength:2,components:1};case vl:case xl:return{byteLength:2,components:4};case mr:case gl:case Pi:return{byteLength:4,components:1};case bh:case Sh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(i);switch(t){case 1021:return n*e;case yl:case _l:return n*e/r.components*r.byteLength;case 1030:case 1031:return n*e*2/r.components*r.byteLength;case 1022:return n*e*3/r.components*r.byteLength;case Ii:case 1033:return n*e*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(n,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(n,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(n/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(n/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Ef(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function b0(n){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(n.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=n.createBuffer(),d;if(n.bindBuffer(a,h),n.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)d=n.HALF_FLOAT;else if(o instanceof Uint16Array)d=s.isFloat16BufferAttribute?n.HALF_FLOAT:n.UNSIGNED_SHORT;else if(o instanceof Int16Array)d=n.SHORT;else if(o instanceof Uint32Array)d=n.UNSIGNED_INT;else if(o instanceof Int32Array)d=n.INT;else if(o instanceof Int8Array)d=n.BYTE;else if(o instanceof Uint8Array)d=n.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);d=n.UNSIGNED_BYTE}return{buffer:h,type:d,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(t,i));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(n.bindBuffer(o,s),c.length===0)n.bufferSubData(o,0,l);else{c.sort((d,u)=>d.start-u.start);let h=0;for(let d=1;d<c.length;d++){let u=c[h],p=c[d];p.start<=u.start+u.count+1?u.count=Math.max(u.count,p.start+p.count-u.start):(++h,c[h]=p)}c.length=h+1;for(let d=0,u=c.length;d<u;d++){let p=c[d];n.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(r.buffer,t,i),r.version=t.version}}}}var Fe={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},oe={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},Yi={basic:{uniforms:Wt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:Wt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new xe(0)}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:Wt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:Wt([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:Wt([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new xe(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:Wt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:Wt([oe.points,oe.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:Wt([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:Wt([oe.common,oe.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:Wt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:Wt([oe.sprite,oe.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distanceRGBA:{uniforms:Wt([oe.common,oe.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distanceRGBA_vert,fragmentShader:Fe.distanceRGBA_frag},shadow:{uniforms:Wt([oe.lights,oe.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};Yi.physical={uniforms:Wt([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};var Al={r:0,b:0,g:0},yr=new ai,S0=new Se;function w0(n,e,t,i,r,s,a){let o=new xe(0),l,c,h=s===!0?0:1,d=null,u=0,p=null;function f(m){let v=m.isScene===!0?m.background:null;return v&&v.isTexture&&(v=(m.backgroundBlurriness>0?t:e).get(v)),v}function g(m,v){m.getRGB(Al,nu(n)),i.buffers.color.setClear(Al.r,Al.g,Al.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(m,v=1){o.set(m),h=v,g(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,g(o,h)},render:function(m){let v=!1,y=f(m);y===null?g(o,h):y&&y.isColor&&(g(y,1),v=!0);let x=n.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,a):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))},addToRenderList:function(m,v){let y=f(v);y&&(y.isCubeTexture||y.mapping===_a)?(c===void 0&&(c=new $e(new Lt(1,1,1),new ot({name:"BackgroundCubeMaterial",uniforms:xr(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,_,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),yr.copy(v.backgroundRotation),yr.x*=-1,yr.y*=-1,yr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(yr.y*=-1,yr.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(S0.makeRotationFromEuler(yr)),c.material.toneMapped=qe.getTransfer(y.colorSpace)!==tt,d===y&&u===y.version&&p===n.toneMapping||(c.material.needsUpdate=!0,d=y,u=y.version,p=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new $e(new Ci(2,2),new ot({name:"BackgroundMaterial",uniforms:xr(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=qe.getTransfer(y.colorSpace)!==tt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),d===y&&u===y.version&&p===n.toneMapping||(l.material.needsUpdate=!0,d=y,u=y.version,p=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}}}function T0(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=c(null),s=r,a=!1;function o(v){return n.bindVertexArray(v)}function l(v){return n.deleteVertexArray(v)}function c(v){let y=[],x=[],_=[];for(let M=0;M<t;M++)y[M]=0,x[M]=0,_[M]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:x,attributeDivisors:_,object:v,attributes:{},index:null}}function h(){let v=s.newAttributes;for(let y=0,x=v.length;y<x;y++)v[y]=0}function d(v){u(v,0)}function u(v,y){let x=s.newAttributes,_=s.enabledAttributes,M=s.attributeDivisors;x[v]=1,_[v]===0&&(n.enableVertexAttribArray(v),_[v]=1),M[v]!==y&&(n.vertexAttribDivisor(v,y),M[v]=y)}function p(){let v=s.newAttributes,y=s.enabledAttributes;for(let x=0,_=y.length;x<_;x++)y[x]!==v[x]&&(n.disableVertexAttribArray(x),y[x]=0)}function f(v,y,x,_,M,b,P){P===!0?n.vertexAttribIPointer(v,y,x,M,b):n.vertexAttribPointer(v,y,x,_,M,b)}function g(){m(),a=!0,s!==r&&(s=r,o(s.object))}function m(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(v,y,x,_,M){let b=!1,P=(function(I,w,L){let N=L.wireframe===!0,D=i[I.id];D===void 0&&(D={},i[I.id]=D);let G=D[w.id];G===void 0&&(G={},D[w.id]=G);let U=G[N];return U===void 0&&(U=c(n.createVertexArray()),G[N]=U),U})(_,x,y);s!==P&&(s=P,o(s.object)),b=(function(I,w,L,N){let D=s.attributes,G=w.attributes,U=0,V=L.getAttributes();for(let X in V)if(V[X].location>=0){let J=D[X],K=G[X];if(K===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(K=I.instanceColor)),J===void 0||J.attribute!==K||K&&J.data!==K.data)return!0;U++}return s.attributesNum!==U||s.index!==N})(v,_,x,M),b&&(function(I,w,L,N){let D={},G=w.attributes,U=0,V=L.getAttributes();for(let X in V)if(V[X].location>=0){let J=G[X];J===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(J=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(J=I.instanceColor));let K={};K.attribute=J,J&&J.data&&(K.data=J.data),D[X]=K,U++}s.attributes=D,s.attributesNum=U,s.index=N})(v,_,x,M),M!==null&&e.update(M,n.ELEMENT_ARRAY_BUFFER),(b||a)&&(a=!1,(function(I,w,L,N){h();let D=N.attributes,G=L.getAttributes(),U=w.defaultAttributeValues;for(let V in G){let X=G[V];if(X.location>=0){let J=D[V];if(J===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(J=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(J=I.instanceColor)),J!==void 0){let K=J.normalized,de=J.itemSize,Me=e.get(J);if(Me===void 0)continue;let me=Me.buffer,Te=Me.type,re=Me.bytesPerElement,se=Te===n.INT||Te===n.UNSIGNED_INT||J.gpuType===gl;if(J.isInterleavedBufferAttribute){let Q=J.data,ge=Q.stride,Re=J.offset;if(Q.isInstancedInterleavedBuffer){for(let E=0;E<X.locationSize;E++)u(X.location+E,Q.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let E=0;E<X.locationSize;E++)d(X.location+E);n.bindBuffer(n.ARRAY_BUFFER,me);for(let E=0;E<X.locationSize;E++)f(X.location+E,de/X.locationSize,Te,K,ge*re,(Re+de/X.locationSize*E)*re,se)}else{if(J.isInstancedBufferAttribute){for(let Q=0;Q<X.locationSize;Q++)u(X.location+Q,J.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Q=0;Q<X.locationSize;Q++)d(X.location+Q);n.bindBuffer(n.ARRAY_BUFFER,me);for(let Q=0;Q<X.locationSize;Q++)f(X.location+Q,de/X.locationSize,Te,K,de*re,de/X.locationSize*Q*re,se)}}else if(U!==void 0){let K=U[V];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(X.location,K);break;case 3:n.vertexAttrib3fv(X.location,K);break;case 4:n.vertexAttrib4fv(X.location,K);break;default:n.vertexAttrib1fv(X.location,K)}}}}p()})(v,y,x,_),M!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(M).buffer))},reset:g,resetDefaultState:m,dispose:function(){g();for(let v in i){let y=i[v];for(let x in y){let _=y[x];for(let M in _)l(_[M].object),delete _[M];delete y[x]}delete i[v]}},releaseStatesOfGeometry:function(v){if(i[v.id]===void 0)return;let y=i[v.id];for(let x in y){let _=y[x];for(let M in _)l(_[M].object),delete _[M];delete y[x]}delete i[v.id]},releaseStatesOfProgram:function(v){for(let y in i){let x=i[y];if(x[v.id]===void 0)continue;let _=x[v.id];for(let M in _)l(_[M].object),delete _[M];delete x[v.id]}},initAttributes:h,enableAttribute:d,disableUnusedAttributes:p}}function E0(n,e,t){let i;function r(s,a,o){o!==0&&(n.drawArraysInstanced(i,s,a,o),t.update(a,i,o))}this.setMode=function(s){i=s},this.render=function(s,a){n.drawArrays(i,s,a),t.update(a,i,1)},this.renderInstances=r,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];t.update(l,i,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)r(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(i,s,0,a,0,l,0,o);let h=0;for(let d=0;d<o;d++)h+=a[d]*l[d];t.update(h,i,1)}}}function A0(n,e,t,i){let r;function s(u){if(u==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,c=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:s,textureFormatReadable:function(u){return u===Ii||i.convert(u)===n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(u){let p=u===ys&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==qi&&i.convert(u)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&u!==Pi&&!p)},precision:a,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:h,maxVertexTextures:d,maxTextureSize:n.getParameter(n.MAX_TEXTURE_SIZE),maxCubemapSize:n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:n.getParameter(n.MAX_VERTEX_ATTRIBS),maxVertexUniforms:n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:n.getParameter(n.MAX_VARYING_VECTORS),maxFragmentUniforms:n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:d>0,maxSamples:n.getParameter(n.MAX_SAMPLES)}}function C0(n){let e=this,t=null,i=0,r=!1,s=!1,a=new Hi,o=new Ne,l={value:null,needsUpdate:!1};function c(h,d,u,p){let f=h!==null?h.length:0,g=null;if(f!==0){if(g=l.value,p!==!0||g===null){let m=u+4*f,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,x=u;y!==f;++y,x+=4)a.copy(h[y]).applyMatrix4(v,o),a.normal.toArray(g,x),g[x+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,g}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||i!==0||r;return r=d,i=h.length,u},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=c(h,d,0)},this.setState=function(h,d,u){let p=h.clippingPlanes,f=h.clipIntersection,g=h.clipShadows,m=n.get(h);if(!r||p===null||p.length===0||s&&!g)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let v=s?0:i,y=4*v,x=m.clippingState||null;l.value=x,x=c(p,d,y,u);for(let _=0;_!==y;++_)x[_]=t[_];m.clippingState=x,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=v}}}function R0(n){let e=new WeakMap;function t(r,s){return s===pl?r.mapping=vs:s===fl&&(r.mapping=fr),r}function i(r){let s=r.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping;if(s===pl||s===fl){if(e.has(r))return t(e.get(r).texture,r.mapping);{let a=r.image;if(a&&a.height>0){let o=new Co(a.height);return o.fromEquirectangularTexture(n,r),e.set(r,o),r.addEventListener("dispose",i),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var nf=[.125,.215,.35,.446,.526,.582],wa=20,ou=new fn,rf=new xe,lu=null,cu=0,hu=0,uu=!1,Mr=(1+Math.sqrt(5))/2,Ms=1/Mr,sf=[new A(-Mr,Ms,0),new A(Mr,Ms,0),new A(-Ms,0,Mr),new A(Ms,0,Mr),new A(0,Mr,-Ms),new A(0,Mr,Ms),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],P0=new A,Pl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:a=256,position:o=P0}=s;lu=this._renderer.getRenderTarget(),cu=this._renderer.getActiveCubeFace(),hu=this._renderer.getActiveMipmapLevel(),uu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=of(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(lu,cu,hu),this._renderer.xr.enabled=uu,e.scissorTest=!1,Cl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===vs||e.mapping===fr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),lu=this._renderer.getRenderTarget(),cu=this._renderer.getActiveCubeFace(),hu=this._renderer.getActiveMipmapLevel(),uu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:pi,minFilter:pi,generateMipmaps:!1,type:ys,format:Ii,colorSpace:or,depthBuffer:!1},r=af(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=af(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,d=a-4+1+nf.length;for(let u=0;u<d;u++){let p=Math.pow(2,h);l.push(p);let f=1/p;u>a-4?f=nf[u-a+4-1]:u===0&&(f=0),c.push(f);let g=1/(p-2),m=-g,v=1+g,y=[m,m,v,m,v,v,m,m,v,v,m,v],x=6,_=6,M=3,b=2,P=1,I=new Float32Array(M*_*x),w=new Float32Array(b*_*x),L=new Float32Array(P*_*x);for(let D=0;D<x;D++){let G=D%3*2/3-1,U=D>2?0:-1,V=[G,U,0,G+2/3,U,0,G+2/3,U+1,0,G,U,0,G+2/3,U+1,0,G,U+1,0];I.set(V,M*_*D),w.set(y,b*_*D);let X=[D,D,D,D,D,D];L.set(X,P*_*D)}let N=new je;N.setAttribute("position",new Tt(I,M)),N.setAttribute("uv",new Tt(w,b)),N.setAttribute("faceIndex",new Tt(L,P)),o.push(N),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(wa),h=new A(0,1,0);return new ot({name:"SphericalGaussianBlur",defines:{n:wa,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Mu(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})})(s,e,t)}return r}_compileMaterial(e){let t=new $e(this._lodPlanes[0],e);this._renderer.compile(t,ou)}_sceneToCubeUV(e,t,i,r,s){let a=new mt(90,1,t,i),o=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,h=c.autoClear,d=c.toneMapping;c.getClearColor(rf),c.toneMapping=gn,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null));let u=new Yt({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1}),p=new $e(new Lt,u),f=!1,g=e.background;g?g.isColor&&(u.color.copy(g),e.background=null,f=!0):(u.color.copy(rf),f=!0);for(let m=0;m<6;m++){let v=m%3;v===0?(a.up.set(0,o[m],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+l[m],s.y,s.z)):v===1?(a.up.set(0,0,o[m]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+l[m],s.z)):(a.up.set(0,o[m],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+l[m]));let y=this._cubeSize;Cl(r,v*y,m>2?y:0,y,y),c.setRenderTarget(r),f&&c.render(p,a),c.render(e,a)}p.geometry.dispose(),p.material.dispose(),c.toneMapping=d,c.autoClear=h,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===vs||e.mapping===fr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=lf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=of());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new $e(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;Cl(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,ou)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=sf[(r-s-1)%sf.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new $e(this._lodPlanes[r],c),d=c.uniforms,u=this._sizeLods[i]-1,p=isFinite(s)?Math.PI/(2*u):2*Math.PI/39,f=s/p,g=isFinite(s)?1+Math.floor(3*f):wa;g>wa&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to 20`);let m=[],v=0;for(let _=0;_<wa;++_){let M=_/f,b=Math.exp(-M*M/2);m.push(b),_===0?v+=b:_<g&&(v+=2*b)}for(let _=0;_<m.length;_++)m[_]=m[_]/v;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=p,d.mipInt.value=y-i;let x=this._sizeLods[r];Cl(t,3*x*(r>y-4?r-y+4:0),4*(this._cubeSize-x),3*x,2*x),l.setRenderTarget(t),l.render(h,ou)}};function af(n,e,t){let i=new $t(n,e,t);return i.texture.mapping=_a,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Cl(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function of(){return new ot({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mu(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function lf(){return new ot({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:kn,depthTest:!1,depthWrite:!1})}function Mu(){return`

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
	`}function I0(n){let e=new WeakMap,t=null;function i(r){let s=r.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping,a=s===pl||s===fl,o=s===vs||s===fr;if(a||o){let l=e.get(r),c=l!==void 0?l.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==c)return t===null&&(t=new Pl(n)),l=a?t.fromEquirectangular(r,l):t.fromCubemap(r,l),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),l.texture;if(l!==void 0)return l.texture;{let h=r.image;return a&&h&&h.height>0||o&&h&&(function(d){let u=0,p=6;for(let f=0;f<p;f++)d[f]!==void 0&&u++;return u===p})(h)?(t===null&&(t=new Pl(n)),l=a?t.fromEquirectangular(r):t.fromCubemap(r),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),r.addEventListener("dispose",i),l.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function L0(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&is("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function D0(n,e,t,i){let r={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let d in c.attributes)e.remove(c.attributes[d]);c.removeEventListener("dispose",a),delete r[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,d=l.attributes.position,u=0;if(h!==null){let g=h.array;u=h.version;for(let m=0,v=g.length;m<v;m+=3){let y=g[m+0],x=g[m+1],_=g[m+2];c.push(y,x,x,_,_,y)}}else{if(d===void 0)return;{let g=d.array;u=d.version;for(let m=0,v=g.length/3-1;m<v;m+=3){let y=m+0,x=m+1,_=m+2;c.push(y,x,x,_,_,y)}}}let p=new(iu(c)?ta:ea)(c,1);p.version=u;let f=s.get(l);f&&e.remove(f),s.set(l,p)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",a),r[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let h in c)e.update(c[h],n.ARRAY_BUFFER)},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function U0(n,e,t){let i,r,s;function a(o,l,c){c!==0&&(n.drawElementsInstanced(i,l,r,o*s,c),t.update(l,i,c))}this.setMode=function(o){i=o},this.setIndex=function(o){r=o.type,s=o.bytesPerElement},this.render=function(o,l){n.drawElements(i,l,r,o*s),t.update(l,i,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,r,o,0,c);let h=0;for(let d=0;d<c;d++)h+=l[d];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<o.length;u++)a(o[u]/s,l[u],h[u]);else{d.multiDrawElementsInstancedWEBGL(i,l,0,r,o,0,h,0,c);let u=0;for(let p=0;p<c;p++)u+=l[p]*h[p];t.update(u,i,1)}}}function N0(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function F0(n,e,t){let i=new WeakMap,r=new Ke;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,d=i.get(a);if(d===void 0||d.count!==h){let I=function(){b.dispose(),i.delete(a),a.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;u===!0&&(y=1),p===!0&&(y=2),f===!0&&(y=3);let x=a.attributes.position.count*y,_=1;x>e.maxTextureSize&&(_=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let M=new Float32Array(x*_*4*h),b=new $s(M,x,_,h);b.type=Pi,b.needsUpdate=!0;let P=4*y;for(let w=0;w<h;w++){let L=g[w],N=m[w],D=v[w],G=x*_*4*w;for(let U=0;U<L.count;U++){let V=U*P;u===!0&&(r.fromBufferAttribute(L,U),M[G+V+0]=r.x,M[G+V+1]=r.y,M[G+V+2]=r.z,M[G+V+3]=0),p===!0&&(r.fromBufferAttribute(N,U),M[G+V+4]=r.x,M[G+V+5]=r.y,M[G+V+6]=r.z,M[G+V+7]=0),f===!0&&(r.fromBufferAttribute(D,U),M[G+V+8]=r.x,M[G+V+9]=r.y,M[G+V+10]=r.z,M[G+V+11]=D.itemSize===4?r.w:1)}}d={count:h,texture:b,size:new ee(x,_)},i.set(a,d),a.addEventListener("dispose",I)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let u=0;for(let f=0;f<l.length;f++)u+=l[f];let p=a.morphTargetsRelative?1:1-u;o.getUniforms().setValue(n,"morphTargetBaseInfluence",p),o.getUniforms().setValue(n,"morphTargetInfluences",l)}o.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}}}function O0(n,e,t,i){let r=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,l=a.geometry,c=e.get(a,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),r.get(a)!==o&&(t.update(a.instanceMatrix,n.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,n.ARRAY_BUFFER),r.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return c},dispose:function(){r=new WeakMap}}}var Af=new Ht,cf=new lr(1,1),Cf=new $s,Rf=new Eo,Pf=new ia,hf=[],uf=[],df=new Float32Array(16),pf=new Float32Array(9),ff=new Float32Array(4);function Ss(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=hf[r];if(s===void 0&&(s=new Float32Array(r),hf[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Et(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function At(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ll(n,e){let t=uf[e];t===void 0&&(t=new Int32Array(e),uf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function B0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function k0(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2fv(this.addr,e),At(t,e)}}function z0(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;n.uniform3fv(this.addr,e),At(t,e)}}function G0(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4fv(this.addr,e),At(t,e)}}function V0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),At(t,e)}else{if(Et(t,i))return;ff.set(i),n.uniformMatrix2fv(this.addr,!1,ff),At(t,i)}}function H0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),At(t,e)}else{if(Et(t,i))return;pf.set(i),n.uniformMatrix3fv(this.addr,!1,pf),At(t,i)}}function W0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),At(t,e)}else{if(Et(t,i))return;df.set(i),n.uniformMatrix4fv(this.addr,!1,df),At(t,i)}}function X0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function j0(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2iv(this.addr,e),At(t,e)}}function q0(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;n.uniform3iv(this.addr,e),At(t,e)}}function Y0(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4iv(this.addr,e),At(t,e)}}function Z0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function J0(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2uiv(this.addr,e),At(t,e)}}function K0(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;n.uniform3uiv(this.addr,e),At(t,e)}}function $0(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4uiv(this.addr,e),At(t,e)}}function Q0(n,e,t){let i=this.cache,r=t.allocateTextureUnit(),s;i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),this.type===n.SAMPLER_2D_SHADOW?(cf.compareFunction=eu,s=cf):s=Af,t.setTexture2D(e||s,r)}function eg(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Rf,r)}function tg(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Pf,r)}function ig(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Cf,r)}function ng(n,e){n.uniform1fv(this.addr,e)}function rg(n,e){let t=Ss(e,this.size,2);n.uniform2fv(this.addr,t)}function sg(n,e){let t=Ss(e,this.size,3);n.uniform3fv(this.addr,t)}function ag(n,e){let t=Ss(e,this.size,4);n.uniform4fv(this.addr,t)}function og(n,e){let t=Ss(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function lg(n,e){let t=Ss(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function cg(n,e){let t=Ss(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function hg(n,e){n.uniform1iv(this.addr,e)}function ug(n,e){n.uniform2iv(this.addr,e)}function dg(n,e){n.uniform3iv(this.addr,e)}function pg(n,e){n.uniform4iv(this.addr,e)}function fg(n,e){n.uniform1uiv(this.addr,e)}function mg(n,e){n.uniform2uiv(this.addr,e)}function gg(n,e){n.uniform3uiv(this.addr,e)}function vg(n,e){n.uniform4uiv(this.addr,e)}function xg(n,e,t){let i=this.cache,r=e.length,s=Ll(t,r);Et(i,s)||(n.uniform1iv(this.addr,s),At(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Af,s[a])}function yg(n,e,t){let i=this.cache,r=e.length,s=Ll(t,r);Et(i,s)||(n.uniform1iv(this.addr,s),At(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Rf,s[a])}function _g(n,e,t){let i=this.cache,r=e.length,s=Ll(t,r);Et(i,s)||(n.uniform1iv(this.addr,s),At(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Pf,s[a])}function Mg(n,e,t){let i=this.cache,r=e.length,s=Ll(t,r);Et(i,s)||(n.uniform1iv(this.addr,s),At(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Cf,s[a])}var pu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return B0;case 35664:return k0;case 35665:return z0;case 35666:return G0;case 35674:return V0;case 35675:return H0;case 35676:return W0;case 5124:case 35670:return X0;case 35667:case 35671:return j0;case 35668:case 35672:return q0;case 35669:case 35673:return Y0;case 5125:return Z0;case 36294:return J0;case 36295:return K0;case 36296:return $0;case 35678:case 36198:case 36298:case 36306:case 35682:return Q0;case 35679:case 36299:case 36307:return eg;case 35680:case 36300:case 36308:case 36293:return tg;case 36289:case 36303:case 36311:case 36292:return ig}})(t.type)}},fu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return ng;case 35664:return rg;case 35665:return sg;case 35666:return ag;case 35674:return og;case 35675:return lg;case 35676:return cg;case 5124:case 35670:return hg;case 35667:case 35671:return ug;case 35668:case 35672:return dg;case 35669:case 35673:return pg;case 5125:return fg;case 36294:return mg;case 36295:return gg;case 36296:return vg;case 35678:case 36198:case 36298:case 36306:case 35682:return xg;case 35679:case 36299:case 36307:return yg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return Mg}})(t.type)}},mu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},du=/(\w+)(\])?(\[|\.)?/g;function mf(n,e){n.seq.push(e),n.map[e.id]=e}function bg(n,e,t){let i=n.name,r=i.length;for(du.lastIndex=0;;){let s=du.exec(i),a=du.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===r){mf(t,c===void 0?new pu(o,n,e):new fu(o,n,e));break}{let h=t.map[o];h===void 0&&(h=new mu(o),mf(t,h)),t=h}}}var bs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r);bg(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function gf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Sg=0,vf=new Ne;function xf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),h=[],d=Math.max(l-6,0),u=Math.min(l+6,c.length);for(let p=d;p<u;p++){let f=p+1;h.push(`${f===l?">":" "} ${f}: ${c[p]}`)}return h.join(`
`)})(n.getShaderSource(e),a)}return r}function wg(n,e){let t=(function(i){qe._getMatrix(vf,qe.workingColorSpace,i);let r=`mat3( ${vf.elements.map(s=>s.toFixed(4))} )`;switch(qe.getTransfer(i)){case Js:return[r,"LinearTransferOETF"];case tt:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Tg(n,e){let t;switch(e){case Ap:t="Linear";break;case Cp:t="Reinhard";break;case Rp:t="Cineon";break;case Pp:t="ACESFilmic";break;case Lp:t="AgX";break;case Dp:t="Neutral";break;case Ip:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Rl=new A;function Eg(){return qe.getLuminanceCoefficients(Rl),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Rl.x.toFixed(4)}, ${Rl.y.toFixed(4)}, ${Rl.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ta(n){return n!==""}function yf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function _f(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ag=/^[ \t]*#include +<([\w\d./]+)>/gm;function gu(n){return n.replace(Ag,Rg)}var Cg=new Map;function Rg(n,e){let t=Fe[e];if(t===void 0){let i=Cg.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=Fe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return gu(t)}var Pg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mf(n){return n.replace(Pg,Ig)}function Ig(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function bf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Lg(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(N){let D="SHADOWMAP_TYPE_BASIC";return N.shadowMapType===mh?D="SHADOWMAP_TYPE_PCF":N.shadowMapType===np?D="SHADOWMAP_TYPE_PCF_SOFT":N.shadowMapType===ji&&(D="SHADOWMAP_TYPE_VSM"),D})(t),c=(function(N){let D="ENVMAP_TYPE_CUBE";if(N.envMap)switch(N.envMapMode){case vs:case fr:D="ENVMAP_TYPE_CUBE";break;case _a:D="ENVMAP_TYPE_CUBE_UV"}return D})(t),h=(function(N){let D="ENVMAP_MODE_REFLECTION";return N.envMap&&N.envMapMode===fr&&(D="ENVMAP_MODE_REFRACTION"),D})(t),d=(function(N){let D="ENVMAP_BLENDING_NONE";if(N.envMap)switch(N.combine){case wp:D="ENVMAP_BLENDING_MULTIPLY";break;case Tp:D="ENVMAP_BLENDING_MIX";break;case Ep:D="ENVMAP_BLENDING_ADD"}return D})(t),u=(function(N){let D=N.envMapCubeUVHeight;if(D===null)return null;let G=Math.log2(D)-2,U=1/D;return{texelWidth:1/(3*Math.max(Math.pow(2,G),112)),texelHeight:U,maxMip:G}})(t),p=(function(N){return[N.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",N.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ta).join(`
`)})(t),f=(function(N){let D=[];for(let G in N){let U=N[G];U!==!1&&D.push("#define "+G+" "+U)}return D.join(`
`)})(s),g=r.createProgram(),m,v,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ta).join(`
`),m.length>0&&(m+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ta).join(`
`),v.length>0&&(v+=`
`)):(m=[bf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ta).join(`
`),v=[bf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gn?"#define TONE_MAPPING":"",t.toneMapping!==gn?Fe.tonemapping_pars_fragment:"",t.toneMapping!==gn?Tg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,wg("linearToOutputTexel",t.outputColorSpace),Eg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ta).join(`
`)),a=gu(a),a=yf(a,t),a=_f(a,t),o=gu(o),o=yf(o,t),o=_f(o,t),a=Mf(a),o=Mf(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,v=["#define varying in",t.glslVersion===tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let x=y+m+a,_=y+v+o,M=gf(r,r.VERTEX_SHADER,x),b=gf(r,r.FRAGMENT_SHADER,_);function P(N){if(n.debug.checkShaderErrors){let D=r.getProgramInfoLog(g)||"",G=r.getShaderInfoLog(M)||"",U=r.getShaderInfoLog(b)||"",V=D.trim(),X=G.trim(),J=U.trim(),K=!0,de=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,M,b);else{let Me=xf(r,M,"vertex"),me=xf(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+V+`
`+Me+`
`+me)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):X!==""&&J!==""||(de=!1);de&&(N.diagnostics={runnable:K,programLog:V,vertexShader:{log:X,prefix:m},fragmentShader:{log:J,prefix:v}})}r.deleteShader(M),r.deleteShader(b),I=new bs(r,g),w=(function(D,G){let U={},V=D.getProgramParameter(G,D.ACTIVE_ATTRIBUTES);for(let X=0;X<V;X++){let J=D.getActiveAttrib(G,X),K=J.name,de=1;J.type===D.FLOAT_MAT2&&(de=2),J.type===D.FLOAT_MAT3&&(de=3),J.type===D.FLOAT_MAT4&&(de=4),U[K]={type:J.type,location:D.getAttribLocation(G,K),locationSize:de}}return U})(r,g)}let I,w;r.attachShader(g,M),r.attachShader(g,b),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g),this.getUniforms=function(){return I===void 0&&P(this),I},this.getAttributes=function(){return w===void 0&&P(this),w};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=r.getProgramParameter(g,37297)),L},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Sg++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=b,this}var Dg=0,vu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new xu(e),t.set(e,i)),i}},xu=class{constructor(e){this.id=Dg++,this.code=e,this.usedTimes=0}};function Ug(n,e,t,i,r,s,a){let o=new Qs,l=new vu,c=new Set,h=[],d=r.logarithmicDepthBuffer,u=r.vertexTextures,p=r.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return c.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,v,y,x,_){let M=x.fog,b=_.geometry,P=m.isMeshStandardMaterial?x.environment:null,I=(m.isMeshStandardMaterial?t:e).get(m.envMap||P),w=I&&I.mapping===_a?I.image.height:null,L=f[m.type];m.precision!==null&&(p=r.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let N=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,D=N!==void 0?N.length:0,G,U,V,X,J=0;if(b.morphAttributes.position!==void 0&&(J=1),b.morphAttributes.normal!==void 0&&(J=2),b.morphAttributes.color!==void 0&&(J=3),L){let zt=Yi[L];G=zt.vertexShader,U=zt.fragmentShader}else G=m.vertexShader,U=m.fragmentShader,l.update(m),V=l.getVertexShaderID(m),X=l.getFragmentShaderID(m);let K=n.getRenderTarget(),de=n.state.buffers.depth.getReversed(),Me=_.isInstancedMesh===!0,me=_.isBatchedMesh===!0,Te=!!m.map,re=!!m.matcap,se=!!I,Q=!!m.aoMap,ge=!!m.lightMap,Re=!!m.bumpMap,E=!!m.normalMap,T=!!m.displacementMap,z=!!m.emissiveMap,O=!!m.metalnessMap,S=!!m.roughnessMap,R=m.anisotropy>0,B=m.clearcoat>0,F=m.dispersion>0,Y=m.iridescence>0,H=m.sheen>0,W=m.transmission>0,ie=R&&!!m.anisotropyMap,le=B&&!!m.clearcoatMap,ne=B&&!!m.clearcoatNormalMap,pe=B&&!!m.clearcoatRoughnessMap,_e=Y&&!!m.iridescenceMap,Ee=Y&&!!m.iridescenceThicknessMap,Ge=H&&!!m.sheenColorMap,Ye=H&&!!m.sheenRoughnessMap,Ze=!!m.specularMap,he=!!m.specularColorMap,Ae=!!m.specularIntensityMap,ze=W&&!!m.transmissionMap,kt=W&&!!m.thicknessMap,ve=!!m.gradientMap,Je=!!m.alphaMap,Ve=m.alphaTest>0,xi=!!m.alphaHash,Qi=!!m.extensions,k=gn;m.toneMapped&&(K!==null&&K.isXRRenderTarget!==!0||(k=n.toneMapping));let Rt={shaderID:L,shaderType:m.type,shaderName:m.name,vertexShader:G,fragmentShader:U,defines:m.defines,customVertexShaderID:V,customFragmentShaderID:X,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:me,batchingColor:me&&_._colorsTexture!==null,instancing:Me,instancingColor:Me&&_.instanceColor!==null,instancingMorph:Me&&_.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:or,alphaToCoverage:!!m.alphaToCoverage,map:Te,matcap:re,envMap:se,envMapMode:se&&I.mapping,envMapCubeUVHeight:w,aoMap:Q,lightMap:ge,bumpMap:Re,normalMap:E,displacementMap:u&&T,emissiveMap:z,normalMapObjectSpace:E&&m.normalMapType===zp,normalMapTangentSpace:E&&m.normalMapType===kp,metalnessMap:O,roughnessMap:S,anisotropy:R,anisotropyMap:ie,clearcoat:B,clearcoatMap:le,clearcoatNormalMap:ne,clearcoatRoughnessMap:pe,dispersion:F,iridescence:Y,iridescenceMap:_e,iridescenceThicknessMap:Ee,sheen:H,sheenColorMap:Ge,sheenRoughnessMap:Ye,specularMap:Ze,specularColorMap:he,specularIntensityMap:Ae,transmission:W,transmissionMap:ze,thicknessMap:kt,gradientMap:ve,opaque:m.transparent===!1&&m.blending===xa&&m.alphaToCoverage===!1,alphaMap:Je,alphaTest:Ve,alphaHash:xi,combine:m.combine,mapUv:Te&&g(m.map.channel),aoMapUv:Q&&g(m.aoMap.channel),lightMapUv:ge&&g(m.lightMap.channel),bumpMapUv:Re&&g(m.bumpMap.channel),normalMapUv:E&&g(m.normalMap.channel),displacementMapUv:T&&g(m.displacementMap.channel),emissiveMapUv:z&&g(m.emissiveMap.channel),metalnessMapUv:O&&g(m.metalnessMap.channel),roughnessMapUv:S&&g(m.roughnessMap.channel),anisotropyMapUv:ie&&g(m.anisotropyMap.channel),clearcoatMapUv:le&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:ne&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&g(m.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:Ye&&g(m.sheenRoughnessMap.channel),specularMapUv:Ze&&g(m.specularMap.channel),specularColorMapUv:he&&g(m.specularColorMap.channel),specularIntensityMapUv:Ae&&g(m.specularIntensityMap.channel),transmissionMapUv:ze&&g(m.transmissionMap.channel),thicknessMapUv:kt&&g(m.thicknessMap.channel),alphaMapUv:Je&&g(m.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(E||R),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!b.attributes.uv&&(Te||Je),fog:!!M,useFog:m.fog===!0,fogExp2:!!M&&M.isFogExp2,flatShading:m.flatShading===!0&&m.wireframe===!1,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:de,skinning:_.isSkinnedMesh===!0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:J,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&y.length>0,shadowMapType:n.shadowMap.type,toneMapping:k,decodeVideoTexture:Te&&m.map.isVideoTexture===!0&&qe.getTransfer(m.map.colorSpace)===tt,decodeVideoTextureEmissive:z&&m.emissiveMap.isVideoTexture===!0&&qe.getTransfer(m.emissiveMap.colorSpace)===tt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===_t,flipSided:m.side===Jt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Qi&&m.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qi&&m.extensions.multiDraw===!0||me)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Rt.vertexUv1s=c.has(1),Rt.vertexUv2s=c.has(2),Rt.vertexUv3s=c.has(3),c.clear(),Rt},getProgramCacheKey:function(m){let v=[];if(m.shaderID?v.push(m.shaderID):(v.push(m.customVertexShaderID),v.push(m.customFragmentShaderID)),m.defines!==void 0)for(let y in m.defines)v.push(y),v.push(m.defines[y]);return m.isRawShaderMaterial===!1&&((function(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)})(v,m),(function(y,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),x.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),y.push(o.mask)})(v,m),v.push(n.outputColorSpace)),v.push(m.customProgramCacheKey),v.join()},getUniforms:function(m){let v=f[m.type],y;if(v){let x=Yi[v];y=Kp.clone(x.uniforms)}else y=m.uniforms;return y},acquireProgram:function(m,v){let y;for(let x=0,_=h.length;x<_;x++){let M=h[x];if(M.cacheKey===v){y=M,++y.usedTimes;break}}return y===void 0&&(y=new Lg(n,v,m,s),h.push(y)),y},releaseProgram:function(m){if(--m.usedTimes===0){let v=h.indexOf(m);h[v]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:h,dispose:function(){l.dispose()}}}function Ng(){let n=new WeakMap;return{has:function(e){return n.has(e)},get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function Fg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Sf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function wf(){let n=[],e=0,t=[],i=[],r=[];function s(a,o,l,c,h,d){let u=n[e];return u===void 0?(u={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:d},n[e]=u):(u.id=a.id,u.object=a,u.geometry=o,u.material=l,u.groupOrder=c,u.renderOrder=a.renderOrder,u.z=h,u.group=d),e++,u}return{opaque:t,transmissive:i,transparent:r,init:function(){e=0,t.length=0,i.length=0,r.length=0},push:function(a,o,l,c,h,d){let u=s(a,o,l,c,h,d);l.transmission>0?i.push(u):l.transparent===!0?r.push(u):t.push(u)},unshift:function(a,o,l,c,h,d){let u=s(a,o,l,c,h,d);l.transmission>0?i.unshift(u):l.transparent===!0?r.unshift(u):t.unshift(u)},finish:function(){for(let a=e,o=n.length;a<o;a++){let l=n[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||Fg),i.length>1&&i.sort(o||Sf),r.length>1&&r.sort(o||Sf)}}}function Og(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===void 0?(r=new wf,n.set(e,[r])):t>=i.length?(r=new wf,i.push(r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function Bg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new xe};break;case"SpotLight":t={position:new A,direction:new A,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":t={color:new xe,position:new A,halfWidth:new A,halfHeight:new A}}return n[e.id]=t,t}}}var kg=0;function zg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Gg(n){let e=new Bg,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new A);let r=new A,s=new Se,a=new Se;return{setup:function(o){let l=0,c=0,h=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let d=0,u=0,p=0,f=0,g=0,m=0,v=0,y=0,x=0,_=0,M=0;o.sort(zg);for(let P=0,I=o.length;P<I;P++){let w=o[P],L=w.color,N=w.intensity,D=w.distance,G=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)l+=L.r*N,c+=L.g*N,h+=L.b*N;else if(w.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(w.sh.coefficients[U],N);M++}else if(w.isDirectionalLight){let U=e.get(w);if(U.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let V=w.shadow,X=t.get(w);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize=V.mapSize,i.directionalShadow[d]=X,i.directionalShadowMap[d]=G,i.directionalShadowMatrix[d]=w.shadow.matrix,m++}i.directional[d]=U,d++}else if(w.isSpotLight){let U=e.get(w);U.position.setFromMatrixPosition(w.matrixWorld),U.color.copy(L).multiplyScalar(N),U.distance=D,U.coneCos=Math.cos(w.angle),U.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),U.decay=w.decay,i.spot[p]=U;let V=w.shadow;if(w.map&&(i.spotLightMap[x]=w.map,x++,V.updateMatrices(w),w.castShadow&&_++),i.spotLightMatrix[p]=V.matrix,w.castShadow){let X=t.get(w);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize=V.mapSize,i.spotShadow[p]=X,i.spotShadowMap[p]=G,y++}p++}else if(w.isRectAreaLight){let U=e.get(w);U.color.copy(L).multiplyScalar(N),U.halfWidth.set(.5*w.width,0,0),U.halfHeight.set(0,.5*w.height,0),i.rectArea[f]=U,f++}else if(w.isPointLight){let U=e.get(w);if(U.color.copy(w.color).multiplyScalar(w.intensity),U.distance=w.distance,U.decay=w.decay,w.castShadow){let V=w.shadow,X=t.get(w);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize=V.mapSize,X.shadowCameraNear=V.camera.near,X.shadowCameraFar=V.camera.far,i.pointShadow[u]=X,i.pointShadowMap[u]=G,i.pointShadowMatrix[u]=w.shadow.matrix,v++}i.point[u]=U,u++}else if(w.isHemisphereLight){let U=e.get(w);U.skyColor.copy(w.color).multiplyScalar(N),U.groundColor.copy(w.groundColor).multiplyScalar(N),i.hemi[g]=U,g++}}f>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=oe.LTC_FLOAT_1,i.rectAreaLTC2=oe.LTC_FLOAT_2):(i.rectAreaLTC1=oe.LTC_HALF_1,i.rectAreaLTC2=oe.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=h;let b=i.hash;b.directionalLength===d&&b.pointLength===u&&b.spotLength===p&&b.rectAreaLength===f&&b.hemiLength===g&&b.numDirectionalShadows===m&&b.numPointShadows===v&&b.numSpotShadows===y&&b.numSpotMaps===x&&b.numLightProbes===M||(i.directional.length=d,i.spot.length=p,i.rectArea.length=f,i.point.length=u,i.hemi.length=g,i.directionalShadow.length=m,i.directionalShadowMap.length=m,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=m,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+x-_,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=_,i.numLightProbes=M,b.directionalLength=d,b.pointLength=u,b.spotLength=p,b.rectAreaLength=f,b.hemiLength=g,b.numDirectionalShadows=m,b.numPointShadows=v,b.numSpotShadows=y,b.numSpotMaps=x,b.numLightProbes=M,i.version=kg++)},setupView:function(o,l){let c=0,h=0,d=0,u=0,p=0,f=l.matrixWorldInverse;for(let g=0,m=o.length;g<m;g++){let v=o[g];if(v.isDirectionalLight){let y=i.directional[c];y.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(f),c++}else if(v.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(f),y.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(f),d++}else if(v.isRectAreaLight){let y=i.rectArea[u];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(f),a.identity(),s.copy(v.matrixWorld),s.premultiply(f),a.extractRotation(s),y.halfWidth.set(.5*v.width,0,0),y.halfHeight.set(0,.5*v.height,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),u++}else if(v.isPointLight){let y=i.point[h];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(f),h++}else if(v.isHemisphereLight){let y=i.hemi[p];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(f),p++}}},state:i}}function Tf(n){let e=new Gg(n),t=[],i=[],r={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){r.camera=s,t.length=0,i.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){i.push(s)}}}function Vg(n){let e=new WeakMap;return{get:function(t,i=0){let r=e.get(t),s;return r===void 0?(s=new Tf(n),e.set(t,[s])):i>=r.length?(s=new Tf(n),r.push(s)):s=r[i],s},dispose:function(){e=new WeakMap}}}function Hg(n,e,t){let i=new On,r=new ee,s=new ee,a=new Ke,o=new us({depthPacking:Bp}),l=new Yo,c={},h=t.maxTextureSize,d={[ms]:Jt,[Jt]:ms,[_t]:_t},u=new ot({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let f=new je;f.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new $e(f,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mh;let v=this.type;function y(b,P){let I=e.update(g);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new $t(r.x,r.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(P,null,I,u,g,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(P,null,I,p,g,null)}function x(b,P,I,w){let L=null,N=I.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(N!==void 0)L=N;else if(L=I.isPointLight===!0?l:o,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let D=L.uuid,G=P.uuid,U=c[D];U===void 0&&(U={},c[D]=U);let V=U[G];V===void 0&&(V=L.clone(),U[G]=V,P.addEventListener("dispose",M)),L=V}return L.visible=P.visible,L.wireframe=P.wireframe,L.side=w===ji?P.shadowSide!==null?P.shadowSide:P.side:P.shadowSide!==null?P.shadowSide:d[P.side],L.alphaMap=P.alphaMap,L.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,L.map=P.map,L.clipShadows=P.clipShadows,L.clippingPlanes=P.clippingPlanes,L.clipIntersection=P.clipIntersection,L.displacementMap=P.displacementMap,L.displacementScale=P.displacementScale,L.displacementBias=P.displacementBias,L.wireframeLinewidth=P.wireframeLinewidth,L.linewidth=P.linewidth,I.isPointLight===!0&&L.isMeshDistanceMaterial===!0&&(n.properties.get(L).light=I),L}function _(b,P,I,w,L){if(b.visible===!1)return;if(b.layers.test(P.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===ji)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,b.matrixWorld);let D=e.update(b),G=b.material;if(Array.isArray(G)){let U=D.groups;for(let V=0,X=U.length;V<X;V++){let J=U[V],K=G[J.materialIndex];if(K&&K.visible){let de=x(b,K,w,L);b.onBeforeShadow(n,b,P,I,D,de,J),n.renderBufferDirect(I,null,D,de,b,J),b.onAfterShadow(n,b,P,I,D,de,J)}}}else if(G.visible){let U=x(b,G,w,L);b.onBeforeShadow(n,b,P,I,D,U,null),n.renderBufferDirect(I,null,D,U,b,null),b.onAfterShadow(n,b,P,I,D,U,null)}}let N=b.children;for(let D=0,G=N.length;D<G;D++)_(N[D],P,I,w,L)}function M(b){b.target.removeEventListener("dispose",M);for(let P in c){let I=c[P],w=b.target.uuid;w in I&&(I[w].dispose(),delete I[w])}}this.render=function(b,P,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let w=n.getRenderTarget(),L=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),D=n.state;D.setBlending(kn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let G=v!==ji&&this.type===ji,U=v===ji&&this.type!==ji;for(let V=0,X=b.length;V<X;V++){let J=b[V],K=J.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;r.copy(K.mapSize);let de=K.getFrameExtents();if(r.multiply(de),s.copy(K.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/de.x),r.x=s.x*de.x,K.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/de.y),r.y=s.y*de.y,K.mapSize.y=s.y)),K.map===null||G===!0||U===!0){let me=this.type!==ji?{minFilter:Xi,magFilter:Xi}:{};K.map!==null&&K.map.dispose(),K.map=new $t(r.x,r.y,me),K.map.texture.name=J.name+".shadowMap",K.camera.updateProjectionMatrix()}n.setRenderTarget(K.map),n.clear();let Me=K.getViewportCount();for(let me=0;me<Me;me++){let Te=K.getViewport(me);a.set(s.x*Te.x,s.y*Te.y,s.x*Te.z,s.y*Te.w),D.viewport(a),K.updateMatrices(J,me),i=K.getFrustum(),_(P,I,K.camera,J,this.type)}K.isPointLightShadow!==!0&&this.type===ji&&y(K,I),K.needsUpdate=!1}v=this.type,m.needsUpdate=!1,n.setRenderTarget(w,L,N)}}var Wg={[al]:ol,[ll]:ul,[cl]:dl,[ya]:hl,[ol]:al,[ul]:ll,[dl]:cl,[hl]:ya};function Xg(n,e){let t=new function(){let S=!1,R=new Ke,B=null,F=new Ke(0,0,0,0);return{setMask:function(Y){B===Y||S||(n.colorMask(Y,Y,Y,Y),B=Y)},setLocked:function(Y){S=Y},setClear:function(Y,H,W,ie,le){le===!0&&(Y*=ie,H*=ie,W*=ie),R.set(Y,H,W,ie),F.equals(R)===!1&&(n.clearColor(Y,H,W,ie),F.copy(R))},reset:function(){S=!1,B=null,F.set(-1,0,0,0)}}},i=new function(){let S=!1,R=!1,B=null,F=null,Y=null;return{setReversed:function(H){if(R!==H){let W=e.get("EXT_clip_control");H?W.clipControlEXT(W.LOWER_LEFT_EXT,W.ZERO_TO_ONE_EXT):W.clipControlEXT(W.LOWER_LEFT_EXT,W.NEGATIVE_ONE_TO_ONE_EXT),R=H;let ie=Y;Y=null,this.setClear(ie)}},getReversed:function(){return R},setTest:function(H){H?se(n.DEPTH_TEST):Q(n.DEPTH_TEST)},setMask:function(H){B===H||S||(n.depthMask(H),B=H)},setFunc:function(H){if(R&&(H=Wg[H]),F!==H){switch(H){case al:n.depthFunc(n.NEVER);break;case ol:n.depthFunc(n.ALWAYS);break;case ll:n.depthFunc(n.LESS);break;case ya:n.depthFunc(n.LEQUAL);break;case cl:n.depthFunc(n.EQUAL);break;case hl:n.depthFunc(n.GEQUAL);break;case ul:n.depthFunc(n.GREATER);break;case dl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}F=H}},setLocked:function(H){S=H},setClear:function(H){Y!==H&&(R&&(H=1-H),n.clearDepth(H),Y=H)},reset:function(){S=!1,B=null,F=null,Y=null,R=!1}}},r=new function(){let S=!1,R=null,B=null,F=null,Y=null,H=null,W=null,ie=null,le=null;return{setTest:function(ne){S||(ne?se(n.STENCIL_TEST):Q(n.STENCIL_TEST))},setMask:function(ne){R===ne||S||(n.stencilMask(ne),R=ne)},setFunc:function(ne,pe,_e){B===ne&&F===pe&&Y===_e||(n.stencilFunc(ne,pe,_e),B=ne,F=pe,Y=_e)},setOp:function(ne,pe,_e){H===ne&&W===pe&&ie===_e||(n.stencilOp(ne,pe,_e),H=ne,W=pe,ie=_e)},setLocked:function(ne){S=ne},setClear:function(ne){le!==ne&&(n.clearStencil(ne),le=ne)},reset:function(){S=!1,R=null,B=null,F=null,Y=null,H=null,W=null,ie=null,le=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],d=null,u=!1,p=null,f=null,g=null,m=null,v=null,y=null,x=null,_=new xe(0,0,0),M=0,b=!1,P=null,I=null,w=null,L=null,N=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,U=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(V)[1]),G=U>=1):V.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),G=U>=2);let X=null,J={},K=n.getParameter(n.SCISSOR_BOX),de=n.getParameter(n.VIEWPORT),Me=new Ke().fromArray(K),me=new Ke().fromArray(de);function Te(S,R,B,F){let Y=new Uint8Array(4),H=n.createTexture();n.bindTexture(S,H),n.texParameteri(S,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(S,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let W=0;W<B;W++)S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY?n.texImage3D(R,0,n.RGBA,1,1,F,0,n.RGBA,n.UNSIGNED_BYTE,Y):n.texImage2D(R+W,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Y);return H}let re={};function se(S){o[S]!==!0&&(n.enable(S),o[S]=!0)}function Q(S){o[S]!==!1&&(n.disable(S),o[S]=!1)}re[n.TEXTURE_2D]=Te(n.TEXTURE_2D,n.TEXTURE_2D,1),re[n.TEXTURE_CUBE_MAP]=Te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[n.TEXTURE_2D_ARRAY]=Te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),re[n.TEXTURE_3D]=Te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),r.setClear(0),se(n.DEPTH_TEST),i.setFunc(ya),T(!1),z(fh),se(n.CULL_FACE),E(kn);let ge={[gs]:n.FUNC_ADD,[sp]:n.FUNC_SUBTRACT,[ap]:n.FUNC_REVERSE_SUBTRACT};ge[op]=n.MIN,ge[lp]=n.MAX;let Re={[cp]:n.ZERO,[hp]:n.ONE,[up]:n.SRC_COLOR,[pp]:n.SRC_ALPHA,[yp]:n.SRC_ALPHA_SATURATE,[vp]:n.DST_COLOR,[mp]:n.DST_ALPHA,[dp]:n.ONE_MINUS_SRC_COLOR,[fp]:n.ONE_MINUS_SRC_ALPHA,[xp]:n.ONE_MINUS_DST_COLOR,[gp]:n.ONE_MINUS_DST_ALPHA,[_p]:n.CONSTANT_COLOR,[Mp]:n.ONE_MINUS_CONSTANT_COLOR,[bp]:n.CONSTANT_ALPHA,[Sp]:n.ONE_MINUS_CONSTANT_ALPHA};function E(S,R,B,F,Y,H,W,ie,le,ne){if(S!==kn){if(u===!1&&(se(n.BLEND),u=!0),S===rp)Y=Y||R,H=H||B,W=W||F,R===f&&Y===v||(n.blendEquationSeparate(ge[R],ge[Y]),f=R,v=Y),B===g&&F===m&&H===y&&W===x||(n.blendFuncSeparate(Re[B],Re[F],Re[H],Re[W]),g=B,m=F,y=H,x=W),ie.equals(_)!==!1&&le===M||(n.blendColor(ie.r,ie.g,ie.b,le),_.copy(ie),M=le),p=S,b=!1;else if(S!==p||ne!==b){if(f===gs&&v===gs||(n.blendEquation(n.FUNC_ADD),f=gs,v=gs),ne)switch(S){case xa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gh:n.blendFunc(n.ONE,n.ONE);break;case vh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}else switch(S){case xa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case vh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}g=null,m=null,y=null,x=null,_.set(0,0,0),M=0,p=S,b=ne}}else u===!0&&(Q(n.BLEND),u=!1)}function T(S){P!==S&&(S?n.frontFace(n.CW):n.frontFace(n.CCW),P=S)}function z(S){S!==tp?(se(n.CULL_FACE),S!==I&&(S===fh?n.cullFace(n.BACK):S===ip?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Q(n.CULL_FACE),I=S}function O(S,R,B){S?(se(n.POLYGON_OFFSET_FILL),L===R&&N===B||(n.polygonOffset(R,B),L=R,N=B)):Q(n.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:r},enable:se,disable:Q,bindFramebuffer:function(S,R){return l[S]!==R&&(n.bindFramebuffer(S,R),l[S]=R,S===n.DRAW_FRAMEBUFFER&&(l[n.FRAMEBUFFER]=R),S===n.FRAMEBUFFER&&(l[n.DRAW_FRAMEBUFFER]=R),!0)},drawBuffers:function(S,R){let B=h,F=!1;if(S){B=c.get(R),B===void 0&&(B=[],c.set(R,B));let Y=S.textures;if(B.length!==Y.length||B[0]!==n.COLOR_ATTACHMENT0){for(let H=0,W=Y.length;H<W;H++)B[H]=n.COLOR_ATTACHMENT0+H;B.length=Y.length,F=!0}}else B[0]!==n.BACK&&(B[0]=n.BACK,F=!0);F&&n.drawBuffers(B)},useProgram:function(S){return d!==S&&(n.useProgram(S),d=S,!0)},setBlending:E,setMaterial:function(S,R){S.side===_t?Q(n.CULL_FACE):se(n.CULL_FACE);let B=S.side===Jt;R&&(B=!B),T(B),S.blending===xa&&S.transparent===!1?E(kn):E(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),i.setFunc(S.depthFunc),i.setTest(S.depthTest),i.setMask(S.depthWrite),t.setMask(S.colorWrite);let F=S.stencilWrite;r.setTest(F),F&&(r.setMask(S.stencilWriteMask),r.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),r.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass)),O(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):Q(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:T,setCullFace:z,setLineWidth:function(S){S!==w&&(G&&n.lineWidth(S),w=S)},setPolygonOffset:O,setScissorTest:function(S){S?se(n.SCISSOR_TEST):Q(n.SCISSOR_TEST)},activeTexture:function(S){S===void 0&&(S=n.TEXTURE0+D-1),X!==S&&(n.activeTexture(S),X=S)},bindTexture:function(S,R,B){B===void 0&&(B=X===null?n.TEXTURE0+D-1:X);let F=J[B];F===void 0&&(F={type:void 0,texture:void 0},J[B]=F),F.type===S&&F.texture===R||(X!==B&&(n.activeTexture(B),X=B),n.bindTexture(S,R||re[S]),F.type=S,F.texture=R)},unbindTexture:function(){let S=J[X];S!==void 0&&S.type!==void 0&&(n.bindTexture(S.type,null),S.type=void 0,S.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexImage3D:function(){try{n.compressedTexImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage2D:function(){try{n.texImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage3D:function(){try{n.texImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},updateUBOMapping:function(S,R){let B=a.get(R);B===void 0&&(B=new WeakMap,a.set(R,B));let F=B.get(S);F===void 0&&(F=n.getUniformBlockIndex(R,S.name),B.set(S,F))},uniformBlockBinding:function(S,R){let B=a.get(R).get(S);s.get(R)!==B&&(n.uniformBlockBinding(R,B,S.__bindingPointIndex),s.set(R,B))},texStorage2D:function(){try{n.texStorage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texStorage3D:function(){try{n.texStorage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage2D:function(){try{n.texSubImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage3D:function(){try{n.texSubImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},scissor:function(S){Me.equals(S)===!1&&(n.scissor(S.x,S.y,S.z,S.w),Me.copy(S))},viewport:function(S){me.equals(S)===!1&&(n.viewport(S.x,S.y,S.z,S.w),me.copy(S))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),i.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),o={},X=null,J={},l={},c=new WeakMap,h=[],d=null,u=!1,p=null,f=null,g=null,m=null,v=null,y=null,x=null,_=new xe(0,0,0),M=0,b=!1,P=null,I=null,w=null,L=null,N=null,Me.set(0,0,n.canvas.width,n.canvas.height),me.set(0,0,n.canvas.width,n.canvas.height),t.reset(),i.reset(),r.reset()}}}function jg(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new ee,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(E,T){return p?new OffscreenCanvas(E,T):ts("canvas")}function g(E,T,z){let O=1,S=Re(E);if((S.width>z||S.height>z)&&(O=z/Math.max(S.width,S.height)),O<1){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let R=Math.floor(O*S.width),B=Math.floor(O*S.height);d===void 0&&(d=f(R,B));let F=T?f(R,B):d;return F.width=R,F.height=B,F.getContext("2d").drawImage(E,0,0,R,B),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+S.width+"x"+S.height+") to ("+R+"x"+B+")."),F}return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+S.width+"x"+S.height+")."),E}return E}function m(E){return E.generateMipmaps}function v(E){n.generateMipmap(E)}function y(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(E,T,z,O,S=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let R=T;if(T===n.RED&&(z===n.FLOAT&&(R=n.R32F),z===n.HALF_FLOAT&&(R=n.R16F),z===n.UNSIGNED_BYTE&&(R=n.R8)),T===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(R=n.R8UI),z===n.UNSIGNED_SHORT&&(R=n.R16UI),z===n.UNSIGNED_INT&&(R=n.R32UI),z===n.BYTE&&(R=n.R8I),z===n.SHORT&&(R=n.R16I),z===n.INT&&(R=n.R32I)),T===n.RG&&(z===n.FLOAT&&(R=n.RG32F),z===n.HALF_FLOAT&&(R=n.RG16F),z===n.UNSIGNED_BYTE&&(R=n.RG8)),T===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(R=n.RG8UI),z===n.UNSIGNED_SHORT&&(R=n.RG16UI),z===n.UNSIGNED_INT&&(R=n.RG32UI),z===n.BYTE&&(R=n.RG8I),z===n.SHORT&&(R=n.RG16I),z===n.INT&&(R=n.RG32I)),T===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(R=n.RGB8UI),z===n.UNSIGNED_SHORT&&(R=n.RGB16UI),z===n.UNSIGNED_INT&&(R=n.RGB32UI),z===n.BYTE&&(R=n.RGB8I),z===n.SHORT&&(R=n.RGB16I),z===n.INT&&(R=n.RGB32I)),T===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(R=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(R=n.RGBA16UI),z===n.UNSIGNED_INT&&(R=n.RGBA32UI),z===n.BYTE&&(R=n.RGBA8I),z===n.SHORT&&(R=n.RGBA16I),z===n.INT&&(R=n.RGBA32I)),T===n.RGB&&(z===n.UNSIGNED_INT_5_9_9_9_REV&&(R=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(R=n.R11F_G11F_B10F)),T===n.RGBA){let B=S?Js:qe.getTransfer(O);z===n.FLOAT&&(R=n.RGBA32F),z===n.HALF_FLOAT&&(R=n.RGBA16F),z===n.UNSIGNED_BYTE&&(R=B===tt?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(R=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(R=n.RGB5_A1)}return R!==n.R16F&&R!==n.R32F&&R!==n.RG16F&&R!==n.RG32F&&R!==n.RGBA16F&&R!==n.RGBA32F||e.get("EXT_color_buffer_float"),R}function _(E,T){let z;return E?T===null||T===mr||T===_s?z=n.DEPTH24_STENCIL8:T===Pi?z=n.DEPTH32F_STENCIL8:T===xs&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===mr||T===_s?z=n.DEPTH_COMPONENT24:T===Pi?z=n.DEPTH_COMPONENT32F:T===xs&&(z=n.DEPTH_COMPONENT16),z}function M(E,T){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Xi&&E.minFilter!==pi?Math.log2(Math.max(T.width,T.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?T.mipmaps.length:1}function b(E){let T=E.target;T.removeEventListener("dispose",b),(function(z){let O=i.get(z);if(O.__webglInit===void 0)return;let S=z.source,R=u.get(S);if(R){let B=R[O.__cacheKey];B.usedTimes--,B.usedTimes===0&&I(z),Object.keys(R).length===0&&u.delete(S)}i.remove(z)})(T),T.isVideoTexture&&h.delete(T)}function P(E){let T=E.target;T.removeEventListener("dispose",P),(function(z){let O=i.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),i.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let R=0;R<6;R++){if(Array.isArray(O.__webglFramebuffer[R]))for(let B=0;B<O.__webglFramebuffer[R].length;B++)n.deleteFramebuffer(O.__webglFramebuffer[R][B]);else n.deleteFramebuffer(O.__webglFramebuffer[R]);O.__webglDepthbuffer&&n.deleteRenderbuffer(O.__webglDepthbuffer[R])}else{if(Array.isArray(O.__webglFramebuffer))for(let R=0;R<O.__webglFramebuffer.length;R++)n.deleteFramebuffer(O.__webglFramebuffer[R]);else n.deleteFramebuffer(O.__webglFramebuffer);if(O.__webglDepthbuffer&&n.deleteRenderbuffer(O.__webglDepthbuffer),O.__webglMultisampledFramebuffer&&n.deleteFramebuffer(O.__webglMultisampledFramebuffer),O.__webglColorRenderbuffer)for(let R=0;R<O.__webglColorRenderbuffer.length;R++)O.__webglColorRenderbuffer[R]&&n.deleteRenderbuffer(O.__webglColorRenderbuffer[R]);O.__webglDepthRenderbuffer&&n.deleteRenderbuffer(O.__webglDepthRenderbuffer)}let S=z.textures;for(let R=0,B=S.length;R<B;R++){let F=i.get(S[R]);F.__webglTexture&&(n.deleteTexture(F.__webglTexture),a.memory.textures--),i.remove(S[R])}i.remove(z)})(T)}function I(E){let T=i.get(E);n.deleteTexture(T.__webglTexture);let z=E.source;delete u.get(z)[T.__cacheKey],a.memory.textures--}let w=0;function L(E,T){let z=i.get(E);if(E.isVideoTexture&&(function(O){let S=a.render.frame;h.get(O)!==S&&(h.set(O,S),O.update())})(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&z.__version!==E.version){let O=E.image;if(O===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(O.complete!==!1)return void J(z,E,T);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}else E.isExternalTexture&&(z.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+T)}let N={[Kr]:n.REPEAT,[$r]:n.CLAMP_TO_EDGE,[Qr]:n.MIRRORED_REPEAT},D={[Xi]:n.NEAREST,[Up]:n.NEAREST_MIPMAP_NEAREST,[Ma]:n.NEAREST_MIPMAP_LINEAR,[pi]:n.LINEAR,[ml]:n.LINEAR_MIPMAP_NEAREST,[vn]:n.LINEAR_MIPMAP_LINEAR},G={[Gp]:n.NEVER,[qp]:n.ALWAYS,[Vp]:n.LESS,[eu]:n.LEQUAL,[Hp]:n.EQUAL,[jp]:n.GEQUAL,[Wp]:n.GREATER,[Xp]:n.NOTEQUAL};function U(E,T){if(T.type!==Pi||e.has("OES_texture_float_linear")!==!1||T.magFilter!==pi&&T.magFilter!==ml&&T.magFilter!==Ma&&T.magFilter!==vn&&T.minFilter!==pi&&T.minFilter!==ml&&T.minFilter!==Ma&&T.minFilter!==vn||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,N[T.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,N[T.wrapT]),E!==n.TEXTURE_3D&&E!==n.TEXTURE_2D_ARRAY||n.texParameteri(E,n.TEXTURE_WRAP_R,N[T.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,D[T.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,D[T.minFilter]),T.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,G[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Xi||T.minFilter!==Ma&&T.minFilter!==vn||T.type===Pi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function V(E,T){let z=!1;E.__webglInit===void 0&&(E.__webglInit=!0,T.addEventListener("dispose",b));let O=T.source,S=u.get(O);S===void 0&&(S={},u.set(O,S));let R=(function(B){let F=[];return F.push(B.wrapS),F.push(B.wrapT),F.push(B.wrapR||0),F.push(B.magFilter),F.push(B.minFilter),F.push(B.anisotropy),F.push(B.internalFormat),F.push(B.format),F.push(B.type),F.push(B.generateMipmaps),F.push(B.premultiplyAlpha),F.push(B.flipY),F.push(B.unpackAlignment),F.push(B.colorSpace),F.join()})(T);if(R!==E.__cacheKey){S[R]===void 0&&(S[R]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),S[R].usedTimes++;let B=S[E.__cacheKey];B!==void 0&&(S[E.__cacheKey].usedTimes--,B.usedTimes===0&&I(T)),E.__cacheKey=R,E.__webglTexture=S[R].texture}return z}function X(E,T,z){return Math.floor(Math.floor(E/z)/T)}function J(E,T,z){let O=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(O=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(O=n.TEXTURE_3D);let S=V(E,T),R=T.source;t.bindTexture(O,E.__webglTexture,n.TEXTURE0+z);let B=i.get(R);if(R.version!==B.__version||S===!0){t.activeTexture(n.TEXTURE0+z);let F=qe.getPrimaries(qe.workingColorSpace),Y=T.colorSpace===gr?null:qe.getPrimaries(T.colorSpace),H=T.colorSpace===gr||F===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);let W=g(T.image,!1,r.maxTextureSize);W=ge(T,W);let ie=s.convert(T.format,T.colorSpace),le=s.convert(T.type),ne,pe=x(T.internalFormat,ie,le,T.colorSpace,T.isVideoTexture);U(O,T);let _e=T.mipmaps,Ee=T.isVideoTexture!==!0,Ge=B.__version===void 0||S===!0,Ye=R.dataReady,Ze=M(T,W);if(T.isDepthTexture)pe=_(T.format===Sa,T.type),Ge&&(Ee?t.texStorage2D(n.TEXTURE_2D,1,pe,W.width,W.height):t.texImage2D(n.TEXTURE_2D,0,pe,W.width,W.height,0,ie,le,null));else if(T.isDataTexture)if(_e.length>0){Ee&&Ge&&t.texStorage2D(n.TEXTURE_2D,Ze,pe,_e[0].width,_e[0].height);for(let he=0,Ae=_e.length;he<Ae;he++)ne=_e[he],Ee?Ye&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,ne.width,ne.height,ie,le,ne.data):t.texImage2D(n.TEXTURE_2D,he,pe,ne.width,ne.height,0,ie,le,ne.data);T.generateMipmaps=!1}else Ee?(Ge&&t.texStorage2D(n.TEXTURE_2D,Ze,pe,W.width,W.height),Ye&&(function(he,Ae,ze,kt){let ve=he.updateRanges;if(ve.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ae.width,Ae.height,ze,kt,Ae.data);else{ve.sort((k,Rt)=>k.start-Rt.start);let Je=0;for(let k=1;k<ve.length;k++){let Rt=ve[Je],zt=ve[k],ut=Rt.start+Rt.count,$n=X(zt.start,Ae.width,4),Qn=X(Rt.start,Ae.width,4);zt.start<=ut+1&&$n===Qn&&X(zt.start+zt.count-1,Ae.width,4)===$n?Rt.count=Math.max(Rt.count,zt.start+zt.count-Rt.start):(++Je,ve[Je]=zt)}ve.length=Je+1;let Ve=n.getParameter(n.UNPACK_ROW_LENGTH),xi=n.getParameter(n.UNPACK_SKIP_PIXELS),Qi=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,Ae.width);for(let k=0,Rt=ve.length;k<Rt;k++){let zt=ve[k],ut=Math.floor(zt.start/4),$n=Math.ceil(zt.count/4),Qn=ut%Ae.width,Fs=Math.floor(ut/Ae.width),Ha=$n;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Qn),n.pixelStorei(n.UNPACK_SKIP_ROWS,Fs),t.texSubImage2D(n.TEXTURE_2D,0,Qn,Fs,Ha,1,ze,kt,Ae.data)}he.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Ve),n.pixelStorei(n.UNPACK_SKIP_PIXELS,xi),n.pixelStorei(n.UNPACK_SKIP_ROWS,Qi)}})(T,W,ie,le)):t.texImage2D(n.TEXTURE_2D,0,pe,W.width,W.height,0,ie,le,W.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ee&&Ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ze,pe,_e[0].width,_e[0].height,W.depth);for(let he=0,Ae=_e.length;he<Ae;he++)if(ne=_e[he],T.format!==Ii)if(ie!==null)if(Ee){if(Ye)if(T.layerUpdates.size>0){let ze=au(ne.width,ne.height,T.format,T.type);for(let kt of T.layerUpdates){let ve=ne.data.subarray(kt*ze/ne.data.BYTES_PER_ELEMENT,(kt+1)*ze/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,kt,ne.width,ne.height,1,ie,ve)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,ne.width,ne.height,W.depth,ie,ne.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,he,pe,ne.width,ne.height,W.depth,0,ne.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?Ye&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,ne.width,ne.height,W.depth,ie,le,ne.data):t.texImage3D(n.TEXTURE_2D_ARRAY,he,pe,ne.width,ne.height,W.depth,0,ie,le,ne.data)}else{Ee&&Ge&&t.texStorage2D(n.TEXTURE_2D,Ze,pe,_e[0].width,_e[0].height);for(let he=0,Ae=_e.length;he<Ae;he++)ne=_e[he],T.format!==Ii?ie!==null?Ee?Ye&&t.compressedTexSubImage2D(n.TEXTURE_2D,he,0,0,ne.width,ne.height,ie,ne.data):t.compressedTexImage2D(n.TEXTURE_2D,he,pe,ne.width,ne.height,0,ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?Ye&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,ne.width,ne.height,ie,le,ne.data):t.texImage2D(n.TEXTURE_2D,he,pe,ne.width,ne.height,0,ie,le,ne.data)}else if(T.isDataArrayTexture)if(Ee){if(Ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ze,pe,W.width,W.height,W.depth),Ye)if(T.layerUpdates.size>0){let he=au(W.width,W.height,T.format,T.type);for(let Ae of T.layerUpdates){let ze=W.data.subarray(Ae*he/W.data.BYTES_PER_ELEMENT,(Ae+1)*he/W.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ae,W.width,W.height,1,ie,le,ze)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,W.width,W.height,W.depth,ie,le,W.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,pe,W.width,W.height,W.depth,0,ie,le,W.data);else if(T.isData3DTexture)Ee?(Ge&&t.texStorage3D(n.TEXTURE_3D,Ze,pe,W.width,W.height,W.depth),Ye&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,W.width,W.height,W.depth,ie,le,W.data)):t.texImage3D(n.TEXTURE_3D,0,pe,W.width,W.height,W.depth,0,ie,le,W.data);else if(T.isFramebufferTexture){if(Ge)if(Ee)t.texStorage2D(n.TEXTURE_2D,Ze,pe,W.width,W.height);else{let he=W.width,Ae=W.height;for(let ze=0;ze<Ze;ze++)t.texImage2D(n.TEXTURE_2D,ze,pe,he,Ae,0,ie,le,null),he>>=1,Ae>>=1}}else if(_e.length>0){if(Ee&&Ge){let he=Re(_e[0]);t.texStorage2D(n.TEXTURE_2D,Ze,pe,he.width,he.height)}for(let he=0,Ae=_e.length;he<Ae;he++)ne=_e[he],Ee?Ye&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,ie,le,ne):t.texImage2D(n.TEXTURE_2D,he,pe,ie,le,ne);T.generateMipmaps=!1}else if(Ee){if(Ge){let he=Re(W);t.texStorage2D(n.TEXTURE_2D,Ze,pe,he.width,he.height)}Ye&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ie,le,W)}else t.texImage2D(n.TEXTURE_2D,0,pe,ie,le,W);m(T)&&v(O),B.__version=R.version,T.onUpdate&&T.onUpdate(T)}E.__version=T.version}function K(E,T,z,O,S,R){let B=s.convert(z.format,z.colorSpace),F=s.convert(z.type),Y=x(z.internalFormat,B,F,z.colorSpace),H=i.get(T),W=i.get(z);if(W.__renderTarget=T,!H.__hasExternalTextures){let ie=Math.max(1,T.width>>R),le=Math.max(1,T.height>>R);S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY?t.texImage3D(S,R,Y,ie,le,T.depth,0,B,F,null):t.texImage2D(S,R,Y,ie,le,0,B,F,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),Q(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,O,S,W.__webglTexture,0,se(T)):(S===n.TEXTURE_2D||S>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&S<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,O,S,W.__webglTexture,R),t.bindFramebuffer(n.FRAMEBUFFER,null)}function de(E,T,z){if(n.bindRenderbuffer(n.RENDERBUFFER,E),T.depthBuffer){let O=T.depthTexture,S=O&&O.isDepthTexture?O.type:null,R=_(T.stencilBuffer,S),B=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,F=se(T);Q(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,F,R,T.width,T.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,F,R,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,R,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,B,n.RENDERBUFFER,E)}else{let O=T.textures;for(let S=0;S<O.length;S++){let R=O[S],B=s.convert(R.format,R.colorSpace),F=s.convert(R.type),Y=x(R.internalFormat,B,F,R.colorSpace),H=se(T);z&&Q(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,H,Y,T.width,T.height):Q(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,H,Y,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Y,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Me(E,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,E),!T.depthTexture||!T.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let z=i.get(T.depthTexture);z.__renderTarget=T,z.__webglTexture&&T.depthTexture.image.width===T.width&&T.depthTexture.image.height===T.height||(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),L(T.depthTexture,0);let O=z.__webglTexture,S=se(T);if(T.depthTexture.format===ba)Q(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,O,0,S):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,O,0);else{if(T.depthTexture.format!==Sa)throw new Error("Unknown depthTexture format");Q(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,O,0,S):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,O,0)}}function me(E){let T=i.get(E),z=E.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==E.depthTexture){let O=E.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),O){let S=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,O.removeEventListener("dispose",S)};O.addEventListener("dispose",S),T.__depthDisposeCallback=S}T.__boundDepthTexture=O}if(E.depthTexture&&!T.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let O=E.texture.mipmaps;O&&O.length>0?Me(T.__webglFramebuffer[0],E):Me(T.__webglFramebuffer,E)}else if(z){T.__webglDepthbuffer=[];for(let O=0;O<6;O++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[O]),T.__webglDepthbuffer[O]===void 0)T.__webglDepthbuffer[O]=n.createRenderbuffer(),de(T.__webglDepthbuffer[O],E,!1);else{let S=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,R=T.__webglDepthbuffer[O];n.bindRenderbuffer(n.RENDERBUFFER,R),n.framebufferRenderbuffer(n.FRAMEBUFFER,S,n.RENDERBUFFER,R)}}else{let O=E.texture.mipmaps;if(O&&O.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),de(T.__webglDepthbuffer,E,!1);else{let S=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,R=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,R),n.framebufferRenderbuffer(n.FRAMEBUFFER,S,n.RENDERBUFFER,R)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}let Te=[],re=[];function se(E){return Math.min(r.maxSamples,E.samples)}function Q(E){let T=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ge(E,T){let z=E.colorSpace,O=E.format,S=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||z!==or&&z!==gr&&(qe.getTransfer(z)===tt?O===Ii&&S===qi||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),T}function Re(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=function(){let E=w;return E>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+r.maxTextures),w+=1,E},this.resetTextureUnits=function(){w=0},this.setTexture2D=L,this.setTexture2DArray=function(E,T){let z=i.get(E);E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version?J(z,E,T):t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+T)},this.setTexture3D=function(E,T){let z=i.get(E);E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version?J(z,E,T):t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+T)},this.setTextureCube=function(E,T){let z=i.get(E);E.version>0&&z.__version!==E.version?(function(O,S,R){if(S.image.length!==6)return;let B=V(O,S),F=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+R);let Y=i.get(F);if(F.version!==Y.__version||B===!0){t.activeTexture(n.TEXTURE0+R);let H=qe.getPrimaries(qe.workingColorSpace),W=S.colorSpace===gr?null:qe.getPrimaries(S.colorSpace),ie=S.colorSpace===gr||H===W?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let le=S.isCompressedTexture||S.image[0].isCompressedTexture,ne=S.image[0]&&S.image[0].isDataTexture,pe=[];for(let ve=0;ve<6;ve++)pe[ve]=le||ne?ne?S.image[ve].image:S.image[ve]:g(S.image[ve],!0,r.maxCubemapSize),pe[ve]=ge(S,pe[ve]);let _e=pe[0],Ee=s.convert(S.format,S.colorSpace),Ge=s.convert(S.type),Ye=x(S.internalFormat,Ee,Ge,S.colorSpace),Ze=S.isVideoTexture!==!0,he=Y.__version===void 0||B===!0,Ae=F.dataReady,ze,kt=M(S,_e);if(U(n.TEXTURE_CUBE_MAP,S),le){Ze&&he&&t.texStorage2D(n.TEXTURE_CUBE_MAP,kt,Ye,_e.width,_e.height);for(let ve=0;ve<6;ve++){ze=pe[ve].mipmaps;for(let Je=0;Je<ze.length;Je++){let Ve=ze[Je];S.format!==Ii?Ee!==null?Ze?Ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Je,0,0,Ve.width,Ve.height,Ee,Ve.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Je,Ye,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Je,0,0,Ve.width,Ve.height,Ee,Ge,Ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Je,Ye,Ve.width,Ve.height,0,Ee,Ge,Ve.data)}}}else{if(ze=S.mipmaps,Ze&&he){ze.length>0&&kt++;let ve=Re(pe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,kt,Ye,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(ne){Ze?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,pe[ve].width,pe[ve].height,Ee,Ge,pe[ve].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Ye,pe[ve].width,pe[ve].height,0,Ee,Ge,pe[ve].data);for(let Je=0;Je<ze.length;Je++){let Ve=ze[Je].image[ve].image;Ze?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Je+1,0,0,Ve.width,Ve.height,Ee,Ge,Ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Je+1,Ye,Ve.width,Ve.height,0,Ee,Ge,Ve.data)}}else{Ze?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,Ee,Ge,pe[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Ye,Ee,Ge,pe[ve]);for(let Je=0;Je<ze.length;Je++){let Ve=ze[Je];Ze?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Je+1,0,0,Ee,Ge,Ve.image[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Je+1,Ye,Ee,Ge,Ve.image[ve])}}}m(S)&&v(n.TEXTURE_CUBE_MAP),Y.__version=F.version,S.onUpdate&&S.onUpdate(S)}O.__version=S.version})(z,E,T):t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+T)},this.rebindTextures=function(E,T,z){let O=i.get(E);T!==void 0&&K(O.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&me(E)},this.setupRenderTarget=function(E){let T=E.texture,z=i.get(E),O=i.get(T);E.addEventListener("dispose",P);let S=E.textures,R=E.isWebGLCubeRenderTarget===!0,B=S.length>1;if(B||(O.__webglTexture===void 0&&(O.__webglTexture=n.createTexture()),O.__version=T.version,a.memory.textures++),R){z.__webglFramebuffer=[];for(let F=0;F<6;F++)if(T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer[F]=[];for(let Y=0;Y<T.mipmaps.length;Y++)z.__webglFramebuffer[F][Y]=n.createFramebuffer()}else z.__webglFramebuffer[F]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer=[];for(let F=0;F<T.mipmaps.length;F++)z.__webglFramebuffer[F]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(B)for(let F=0,Y=S.length;F<Y;F++){let H=i.get(S[F]);H.__webglTexture===void 0&&(H.__webglTexture=n.createTexture(),a.memory.textures++)}if(E.samples>0&&Q(E)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let F=0;F<S.length;F++){let Y=S[F];z.__webglColorRenderbuffer[F]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[F]);let H=s.convert(Y.format,Y.colorSpace),W=s.convert(Y.type),ie=x(Y.internalFormat,H,W,Y.colorSpace,E.isXRRenderTarget===!0),le=se(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,le,ie,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+F,n.RENDERBUFFER,z.__webglColorRenderbuffer[F])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),de(z.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(R){t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture),U(n.TEXTURE_CUBE_MAP,T);for(let F=0;F<6;F++)if(T.mipmaps&&T.mipmaps.length>0)for(let Y=0;Y<T.mipmaps.length;Y++)K(z.__webglFramebuffer[F][Y],E,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+F,Y);else K(z.__webglFramebuffer[F],E,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+F,0);m(T)&&v(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(B){for(let F=0,Y=S.length;F<Y;F++){let H=S[F],W=i.get(H),ie=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ie=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,W.__webglTexture),U(ie,H),K(z.__webglFramebuffer,E,H,n.COLOR_ATTACHMENT0+F,ie,0),m(H)&&v(ie)}t.unbindTexture()}else{let F=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(F=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(F,O.__webglTexture),U(F,T),T.mipmaps&&T.mipmaps.length>0)for(let Y=0;Y<T.mipmaps.length;Y++)K(z.__webglFramebuffer[Y],E,T,n.COLOR_ATTACHMENT0,F,Y);else K(z.__webglFramebuffer,E,T,n.COLOR_ATTACHMENT0,F,0);m(T)&&v(F),t.unbindTexture()}E.depthBuffer&&me(E)},this.updateRenderTargetMipmap=function(E){let T=E.textures;for(let z=0,O=T.length;z<O;z++){let S=T[z];if(m(S)){let R=y(E),B=i.get(S).__webglTexture;t.bindTexture(R,B),v(R),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(E){if(E.samples>0){if(Q(E)===!1){let T=E.textures,z=E.width,O=E.height,S=n.COLOR_BUFFER_BIT,R=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,B=i.get(E),F=T.length>1;if(F)for(let H=0;H<T.length;H++)t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,B.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,B.__webglMultisampledFramebuffer);let Y=E.texture.mipmaps;Y&&Y.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,B.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,B.__webglFramebuffer);for(let H=0;H<T.length;H++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(S|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(S|=n.STENCIL_BUFFER_BIT)),F){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,B.__webglColorRenderbuffer[H]);let W=i.get(T[H]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,W,0)}n.blitFramebuffer(0,0,z,O,0,0,z,O,S,n.NEAREST),l===!0&&(Te.length=0,re.length=0,Te.push(n.COLOR_ATTACHMENT0+H),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Te.push(R),re.push(R),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,re)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Te))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),F)for(let H=0;H<T.length;H++){t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.RENDERBUFFER,B.__webglColorRenderbuffer[H]);let W=i.get(T[H]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,B.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.TEXTURE_2D,W,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,B.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let T=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}},this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=K,this.useMultisampledRTT=Q}function qg(n,e){return{convert:function(t,i=gr){let r,s=qe.getTransfer(i);if(t===qi)return n.UNSIGNED_BYTE;if(t===vl)return n.UNSIGNED_SHORT_4_4_4_4;if(t===xl)return n.UNSIGNED_SHORT_5_5_5_1;if(t===bh)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===Sh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(t===_h)return n.BYTE;if(t===Mh)return n.SHORT;if(t===xs)return n.UNSIGNED_SHORT;if(t===gl)return n.INT;if(t===mr)return n.UNSIGNED_INT;if(t===Pi)return n.FLOAT;if(t===ys)return n.HALF_FLOAT;if(t===Np)return n.ALPHA;if(t===Fp)return n.RGB;if(t===Ii)return n.RGBA;if(t===ba)return n.DEPTH_COMPONENT;if(t===Sa)return n.DEPTH_STENCIL;if(t===yl)return n.RED;if(t===_l)return n.RED_INTEGER;if(t===Op)return n.RG;if(t===wh)return n.RG_INTEGER;if(t===Th)return n.RGBA_INTEGER;if(t===Ml||t===bl||t===Sl||t===wl)if(s===tt){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===Ml)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===bl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Sl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===wl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===Ml)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===bl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Sl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===wl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Eh||t===Ah||t===Ch||t===Rh){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===Eh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Ah)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Ch)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Rh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Ph||t===Ih||t===Lh){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===Ph||t===Ih)return s===tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===Lh)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===Dh||t===Uh||t===Nh||t===Fh||t===Oh||t===Bh||t===kh||t===zh||t===Gh||t===Vh||t===Hh||t===Wh||t===Xh||t===jh){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===Dh)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Uh)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Nh)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Fh)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Oh)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Bh)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===kh)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===zh)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Gh)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Vh)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Hh)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Wh)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Xh)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===jh)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===qh||t===Yh||t===Zh){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===qh)return s===tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Yh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Zh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Jh||t===Kh||t===$h||t===Qh){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===Jh)return r.COMPRESSED_RED_RGTC1_EXT;if(t===Kh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===$h)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Qh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===_s?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}}}var yu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new sa(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ot({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new Ci(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_u=class extends cn{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,f=null,g=typeof XRWebGLBinding<"u",m=new yu,v={},y=t.getContextAttributes(),x=null,_=null,M=[],b=[],P=new ee,I=null,w=new mt;w.viewport=new Ke;let L=new mt;L.viewport=new Ke;let N=[w,L],D=new sl,G=null,U=null;function V(re){let se=b.indexOf(re.inputSource);if(se===-1)return;let Q=M[se];Q!==void 0&&(Q.update(re.inputSource,re.frame,c||a),Q.dispatchEvent({type:re.type,data:re.inputSource}))}function X(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",X),r.removeEventListener("inputsourceschange",J);for(let re=0;re<M.length;re++){let se=b[re];se!==null&&(b[re]=null,M[re].disconnect(se))}G=null,U=null,m.reset();for(let re in v)delete v[re];e.setRenderTarget(x),p=null,u=null,d=null,r=null,_=null,Te.stop(),i.isPresenting=!1,e.setPixelRatio(I),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}function J(re){for(let se=0;se<re.removed.length;se++){let Q=re.removed[se],ge=b.indexOf(Q);ge>=0&&(b[ge]=null,M[ge].disconnect(Q))}for(let se=0;se<re.added.length;se++){let Q=re.added[se],ge=b.indexOf(Q);if(ge===-1){for(let E=0;E<M.length;E++){if(E>=b.length){b.push(Q),ge=E;break}if(b[E]===null){b[E]=Q,ge=E;break}}if(ge===-1)break}let Re=M[ge];Re&&Re.connect(Q)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let se=M[re];return se===void 0&&(se=new ss,M[re]=se),se.getTargetRaySpace()},this.getControllerGrip=function(re){let se=M[re];return se===void 0&&(se=new ss,M[re]=se),se.getGripSpace()},this.getHand=function(re){let se=M[re];return se===void 0&&(se=new ss,M[re]=se),se.getHandSpace()},this.setFramebufferScaleFactor=function(re){s=re,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){o=re,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(re){c=re},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(re){if(r=re,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",X),r.addEventListener("inputsourceschange",J),y.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(P),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,Q=null,ge=null;y.depth&&(ge=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=y.stencil?Sa:ba,Q=y.stencil?_s:mr);let Re={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(Re),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new $t(u.textureWidth,u.textureHeight,{format:Ii,type:qi,depthTexture:new lr(u.textureWidth,u.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let se={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,se),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new $t(p.framebufferWidth,p.framebufferHeight,{format:Ii,type:qi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Te.setContext(r),Te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};let K=new A,de=new A;function Me(re,se){se===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(se.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(r===null)return;let se=re.near,Q=re.far;m.texture!==null&&(m.depthNear>0&&(se=m.depthNear),m.depthFar>0&&(Q=m.depthFar)),D.near=L.near=w.near=se,D.far=L.far=w.far=Q,G===D.near&&U===D.far||(r.updateRenderState({depthNear:D.near,depthFar:D.far}),G=D.near,U=D.far),D.layers.mask=6|re.layers.mask,w.layers.mask=3&D.layers.mask,L.layers.mask=5&D.layers.mask;let ge=re.parent,Re=D.cameras;Me(D,ge);for(let E=0;E<Re.length;E++)Me(Re[E],ge);Re.length===2?(function(E,T,z){K.setFromMatrixPosition(T.matrixWorld),de.setFromMatrixPosition(z.matrixWorld);let O=K.distanceTo(de),S=T.projectionMatrix.elements,R=z.projectionMatrix.elements,B=S[14]/(S[10]-1),F=S[14]/(S[10]+1),Y=(S[9]+1)/S[5],H=(S[9]-1)/S[5],W=(S[8]-1)/S[0],ie=(R[8]+1)/R[0],le=B*W,ne=B*ie,pe=O/(-W+ie),_e=pe*-W;if(T.matrixWorld.decompose(E.position,E.quaternion,E.scale),E.translateX(_e),E.translateZ(pe),E.matrixWorld.compose(E.position,E.quaternion,E.scale),E.matrixWorldInverse.copy(E.matrixWorld).invert(),S[10]===-1)E.projectionMatrix.copy(T.projectionMatrix),E.projectionMatrixInverse.copy(T.projectionMatrixInverse);else{let Ee=B+pe,Ge=F+pe,Ye=le-_e,Ze=ne+(O-_e),he=Y*F/Ge*Ee,Ae=H*F/Ge*Ee;E.projectionMatrix.makePerspective(Ye,Ze,he,Ae,Ee,Ge),E.projectionMatrixInverse.copy(E.projectionMatrix).invert()}})(D,w,L):D.projectionMatrix.copy(w.projectionMatrix),(function(E,T,z){z===null?E.matrix.copy(T.matrixWorld):(E.matrix.copy(z.matrixWorld),E.matrix.invert(),E.matrix.multiply(T.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(T.projectionMatrix),E.projectionMatrixInverse.copy(T.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=2*es*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)})(re,D,ge)},this.getCamera=function(){return D},this.getFoveation=function(){if(u!==null||p!==null)return l},this.setFoveation=function(re){l=re,u!==null&&(u.fixedFoveation=re),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=re)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(re){return v[re]};let me=null,Te=new Ef;Te.setAnimationLoop(function(re,se){if(h=se.getViewerPose(c||a),f=se,h!==null){let Q=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let ge=!1;Q.length!==D.cameras.length&&(D.cameras.length=0,ge=!0);for(let E=0;E<Q.length;E++){let T=Q[E],z=null;if(p!==null)z=p.getViewport(T);else{let S=d.getViewSubImage(u,T);z=S.viewport,E===0&&(e.setRenderTargetTextures(_,S.colorTexture,S.depthStencilTexture),e.setRenderTarget(_))}let O=N[E];O===void 0&&(O=new mt,O.layers.enable(E),O.viewport=new Ke,N[E]=O),O.matrix.fromArray(T.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.projectionMatrix.fromArray(T.projectionMatrix),O.projectionMatrixInverse.copy(O.projectionMatrix).invert(),O.viewport.set(z.x,z.y,z.width,z.height),E===0&&(D.matrix.copy(O.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ge===!0&&D.cameras.push(O)}let Re=r.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){d=i.getBinding();let E=d.getDepthInformation(Q[0]);E&&E.isValid&&E.texture&&m.init(E,r.renderState)}if(Re&&Re.includes("camera-access")&&g){e.state.unbindTexture(),d=i.getBinding();for(let E=0;E<Q.length;E++){let T=Q[E].camera;if(T){let z=v[T];z||(z=new sa,v[T]=z);let O=d.getCameraImage(T);z.sourceTexture=O}}}}for(let Q=0;Q<M.length;Q++){let ge=b[Q],Re=M[Q];ge!==null&&Re!==void 0&&Re.update(ge,se,c||a)}me&&me(re,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),f=null}),this.setAnimationLoop=function(re){me=re},this.dispose=function(){}}},_r=new ai,Yg=new Se;function Zg(n,e){function t(r,s){r.matrixAutoUpdate===!0&&r.updateMatrix(),s.value.copy(r.matrix)}function i(r,s){r.opacity.value=s.opacity,s.color&&r.diffuse.value.copy(s.color),s.emissive&&r.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(r.map.value=s.map,t(s.map,r.mapTransform)),s.alphaMap&&(r.alphaMap.value=s.alphaMap,t(s.alphaMap,r.alphaMapTransform)),s.bumpMap&&(r.bumpMap.value=s.bumpMap,t(s.bumpMap,r.bumpMapTransform),r.bumpScale.value=s.bumpScale,s.side===Jt&&(r.bumpScale.value*=-1)),s.normalMap&&(r.normalMap.value=s.normalMap,t(s.normalMap,r.normalMapTransform),r.normalScale.value.copy(s.normalScale),s.side===Jt&&r.normalScale.value.negate()),s.displacementMap&&(r.displacementMap.value=s.displacementMap,t(s.displacementMap,r.displacementMapTransform),r.displacementScale.value=s.displacementScale,r.displacementBias.value=s.displacementBias),s.emissiveMap&&(r.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,r.emissiveMapTransform)),s.specularMap&&(r.specularMap.value=s.specularMap,t(s.specularMap,r.specularMapTransform)),s.alphaTest>0&&(r.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,l=a.envMapRotation;o&&(r.envMap.value=o,_r.copy(l),_r.x*=-1,_r.y*=-1,_r.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(_r.y*=-1,_r.z*=-1),r.envMapRotation.value.setFromMatrix4(Yg.makeRotationFromEuler(_r)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=s.reflectivity,r.ior.value=s.ior,r.refractionRatio.value=s.refractionRatio),s.lightMap&&(r.lightMap.value=s.lightMap,r.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,r.lightMapTransform)),s.aoMap&&(r.aoMap.value=s.aoMap,r.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,s){s.color.getRGB(r.fogColor.value,nu(n)),s.isFog?(r.fogNear.value=s.near,r.fogFar.value=s.far):s.isFogExp2&&(r.fogDensity.value=s.density)},refreshMaterialUniforms:function(r,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?i(r,s):s.isMeshToonMaterial?(i(r,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,s)):s.isMeshPhongMaterial?(i(r,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,s)):s.isMeshStandardMaterial?(i(r,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,s),s.isMeshPhysicalMaterial&&(function(c,h,d){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Jt&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=d.texture,c.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,s,l)):s.isMeshMatcapMaterial?(i(r,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,s)):s.isMeshDepthMaterial?i(r,s):s.isMeshDistanceMaterial?(i(r,s),(function(c,h){let d=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(d.matrixWorld),c.nearDistance.value=d.shadow.camera.near,c.farDistance.value=d.shadow.camera.far})(r,s)):s.isMeshNormalMaterial?i(r,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(r,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,s)):s.isPointsMaterial?(function(c,h,d,u){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*d,c.scale.value=.5*u,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s):s.isShadowMaterial?(r.color.value.copy(s.color),r.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function Jg(n,e,t,i){let r={},s={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(d,u,p,f){let g=d.value,m=u+"_"+p;if(f[m]===void 0)return f[m]=typeof g=="number"||typeof g=="boolean"?g:g.clone(),!0;{let v=f[m];if(typeof g=="number"||typeof g=="boolean"){if(v!==g)return f[m]=g,!0}else if(v.equals(g)===!1)return v.copy(g),!0}return!1}function c(d){let u={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(u.boundary=4,u.storage=4):d.isVector2?(u.boundary=8,u.storage=8):d.isVector3||d.isColor?(u.boundary=16,u.storage=12):d.isVector4?(u.boundary=16,u.storage=16):d.isMatrix3?(u.boundary=48,u.storage=48):d.isMatrix4?(u.boundary=64,u.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),u}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=a.indexOf(u.__bindingPointIndex);a.splice(p,1),n.deleteBuffer(r[u.id]),delete r[u.id],delete s[u.id]}return{bind:function(d,u){let p=u.program;i.uniformBlockBinding(d,p)},update:function(d,u){let p=r[d.id];p===void 0&&((function(m){let v=m.uniforms,y=0,x=16;for(let M=0,b=v.length;M<b;M++){let P=Array.isArray(v[M])?v[M]:[v[M]];for(let I=0,w=P.length;I<w;I++){let L=P[I],N=Array.isArray(L.value)?L.value:[L.value];for(let D=0,G=N.length;D<G;D++){let U=c(N[D]),V=y%x,X=V%U.boundary,J=V+X;y+=X,J!==0&&x-J<U.storage&&(y+=x-J),L.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=y,y+=U.storage}}}let _=y%x;_>0&&(y+=x-_),m.__size=y,m.__cache={}})(d),p=(function(m){let v=(function(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=v;let y=n.createBuffer(),x=m.__size,_=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,x,_),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y})(d),r[d.id]=p,d.addEventListener("dispose",h));let f=u.program;i.updateUBOMapping(d,f);let g=e.render.frame;s[d.id]!==g&&((function(m){let v=r[m.id],y=m.uniforms,x=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let _=0,M=y.length;_<M;_++){let b=Array.isArray(y[_])?y[_]:[y[_]];for(let P=0,I=b.length;P<I;P++){let w=b[P];if(l(w,_,P,x)===!0){let L=w.__offset,N=Array.isArray(w.value)?w.value:[w.value],D=0;for(let G=0;G<N.length;G++){let U=N[G],V=c(U);typeof U=="number"||typeof U=="boolean"?(w.__data[0]=U,n.bufferSubData(n.UNIFORM_BUFFER,L+D,w.__data)):U.isMatrix3?(w.__data[0]=U.elements[0],w.__data[1]=U.elements[1],w.__data[2]=U.elements[2],w.__data[3]=0,w.__data[4]=U.elements[3],w.__data[5]=U.elements[4],w.__data[6]=U.elements[5],w.__data[7]=0,w.__data[8]=U.elements[6],w.__data[9]=U.elements[7],w.__data[10]=U.elements[8],w.__data[11]=0):(U.toArray(w.__data,D),D+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,w.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(d),s[d.id]=g)},dispose:function(){for(let d in r)n.deleteBuffer(r[d]);a=[],r={},s={}}}}var Il=class{constructor(e={}){let{canvas:t=Yp(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=e,p;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let f=new Uint32Array(4),g=new Int32Array(4),m=null,v=null,y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,M=!1;this._outputColorSpace=It;let b=0,P=0,I=null,w=-1,L=null,N=new Ke,D=new Ke,G=null,U=new xe(0),V=0,X=t.width,J=t.height,K=1,de=null,Me=null,me=new Ke(0,0,X,J),Te=new Ke(0,0,X,J),re=!1,se=new On,Q=!1,ge=!1,Re=new Se,E=new A,T=new Ke,z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},O=!1;function S(){return I===null?K:1}let R,B,F,Y,H,W,ie,le,ne,pe,_e,Ee,Ge,Ye,Ze,he,Ae,ze,kt,ve,Je,Ve,xi,Qi,k=i;function Rt(C,j){return t.getContext(C,j)}try{let C={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",$n,!1),t.addEventListener("webglcontextrestored",Qn,!1),t.addEventListener("webglcontextcreationerror",Fs,!1),k===null){let j="webgl2";if(k=Rt(j,C),k===null)throw Rt(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}function zt(){R=new L0(k),R.init(),Ve=new qg(k,R),B=new A0(k,R,e,Ve),F=new Xg(k,R),B.reversedDepthBuffer&&u&&F.buffers.depth.setReversed(!0),Y=new N0(k),H=new Ng,W=new jg(k,R,F,H,B,Ve,Y),ie=new R0(_),le=new I0(_),ne=new b0(k),xi=new T0(k,ne),pe=new D0(k,ne,Y,xi),_e=new O0(k,pe,ne,Y),kt=new F0(k,B,W),he=new C0(H),Ee=new Ug(_,ie,le,R,B,xi,he),Ge=new Zg(_,H),Ye=new Og,Ze=new Vg(R),ze=new w0(_,ie,le,F,_e,p,l),Ae=new Hg(_,_e,B),Qi=new Jg(k,Y,B,F),ve=new E0(k,R,Y),Je=new U0(k,R,Y),Y.programs=Ee.programs,_.capabilities=B,_.extensions=R,_.properties=H,_.renderLists=Ye,_.shadowMap=Ae,_.state=F,_.info=Y}zt();let ut=new _u(_,k);function $n(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Qn(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let C=Y.autoReset,j=Ae.enabled,Z=Ae.autoUpdate,$=Ae.needsUpdate,q=Ae.type;zt(),Y.autoReset=C,Ae.enabled=j,Ae.autoUpdate=Z,Ae.needsUpdate=$,Ae.type=q}function Fs(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ha(C){let j=C.target;j.removeEventListener("dispose",Ha),(function(Z){(function($){let q=H.get($).programs;q!==void 0&&(q.forEach(function(te){Ee.releaseProgram(te)}),$.isShaderMaterial&&Ee.releaseShaderCache($))})(Z),H.remove(Z)})(j)}function _c(C,j,Z){C.transparent===!0&&C.side===_t&&C.forceSinglePass===!1?(C.side=Jt,C.needsUpdate=!0,Xa(C,j,Z),C.side=ms,C.needsUpdate=!0,Xa(C,j,Z),C.side=_t):Xa(C,j,Z)}this.xr=ut,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let C=R.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=R.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(C){C!==void 0&&(K=C,this.setSize(X,J,!1))},this.getSize=function(C){return C.set(X,J)},this.setSize=function(C,j,Z=!0){ut.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(X=C,J=j,t.width=Math.floor(C*K),t.height=Math.floor(j*K),Z===!0&&(t.style.width=C+"px",t.style.height=j+"px"),this.setViewport(0,0,C,j))},this.getDrawingBufferSize=function(C){return C.set(X*K,J*K).floor()},this.setDrawingBufferSize=function(C,j,Z){X=C,J=j,K=Z,t.width=Math.floor(C*Z),t.height=Math.floor(j*Z),this.setViewport(0,0,C,j)},this.getCurrentViewport=function(C){return C.copy(N)},this.getViewport=function(C){return C.copy(me)},this.setViewport=function(C,j,Z,$){C.isVector4?me.set(C.x,C.y,C.z,C.w):me.set(C,j,Z,$),F.viewport(N.copy(me).multiplyScalar(K).round())},this.getScissor=function(C){return C.copy(Te)},this.setScissor=function(C,j,Z,$){C.isVector4?Te.set(C.x,C.y,C.z,C.w):Te.set(C,j,Z,$),F.scissor(D.copy(Te).multiplyScalar(K).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(C){F.setScissorTest(re=C)},this.setOpaqueSort=function(C){de=C},this.setTransparentSort=function(C){Me=C},this.getClearColor=function(C){return C.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(C=!0,j=!0,Z=!0){let $=0;if(C){let q=!1;if(I!==null){let te=I.texture.format;q=te===Th||te===wh||te===_l}if(q){let te=I.texture.type,ue=te===qi||te===mr||te===xs||te===_s||te===vl||te===xl,fe=ze.getClearColor(),be=ze.getClearAlpha(),Pe=fe.r,Le=fe.g,Ie=fe.b;ue?(f[0]=Pe,f[1]=Le,f[2]=Ie,f[3]=be,k.clearBufferuiv(k.COLOR,0,f)):(g[0]=Pe,g[1]=Le,g[2]=Ie,g[3]=be,k.clearBufferiv(k.COLOR,0,g))}else $|=k.COLOR_BUFFER_BIT}j&&($|=k.DEPTH_BUFFER_BIT),Z&&($|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",$n,!1),t.removeEventListener("webglcontextrestored",Qn,!1),t.removeEventListener("webglcontextcreationerror",Fs,!1),ze.dispose(),Ye.dispose(),Ze.dispose(),H.dispose(),ie.dispose(),le.dispose(),_e.dispose(),xi.dispose(),Qi.dispose(),Ee.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",pd),ut.removeEventListener("sessionend",fd),er.stop()},this.renderBufferDirect=function(C,j,Z,$,q,te){j===null&&(j=z);let ue=q.isMesh&&q.matrixWorld.determinant()<0,fe=(function(He,dt,Nt,Be,De){dt.isScene!==!0&&(dt=z),W.resetTextureUnits();let yi=dt.fog,Sc=Be.isMeshStandardMaterial?dt.environment:null,ja=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:or,An=(Be.isMeshStandardMaterial?le:ie).get(Be.envMap||Sc),ki=Be.vertexColors===!0&&!!Nt.attributes.color&&Nt.attributes.color.itemSize===4,Dr=!!Nt.attributes.tangent&&(!!Be.normalMap||Be.anisotropy>0),en=!!Nt.morphAttributes.position,wc=!!Nt.morphAttributes.normal,Ur=!!Nt.morphAttributes.color,_d=gn;Be.toneMapped&&(I!==null&&I.isXRRenderTarget!==!0||(_d=_.toneMapping));let Md=Nt.morphAttributes.position||Nt.morphAttributes.normal||Nt.morphAttributes.color,Om=Md!==void 0?Md.length:0,We=H.get(Be),Bm=v.state.lights;if(Q===!0&&(ge===!0||He!==L)){let ui=He===L&&Be.id===w;he.setState(Be,He,ui)}let _i=!1;Be.version===We.__version?We.needsLights&&We.lightsStateVersion!==Bm.state.version||We.outputColorSpace!==ja||De.isBatchedMesh&&We.batching===!1?_i=!0:De.isBatchedMesh||We.batching!==!0?De.isBatchedMesh&&We.batchingColor===!0&&De.colorTexture===null||De.isBatchedMesh&&We.batchingColor===!1&&De.colorTexture!==null||De.isInstancedMesh&&We.instancing===!1?_i=!0:De.isInstancedMesh||We.instancing!==!0?De.isSkinnedMesh&&We.skinning===!1?_i=!0:De.isSkinnedMesh||We.skinning!==!0?De.isInstancedMesh&&We.instancingColor===!0&&De.instanceColor===null||De.isInstancedMesh&&We.instancingColor===!1&&De.instanceColor!==null||De.isInstancedMesh&&We.instancingMorph===!0&&De.morphTexture===null||De.isInstancedMesh&&We.instancingMorph===!1&&De.morphTexture!==null||We.envMap!==An||Be.fog===!0&&We.fog!==yi?_i=!0:We.numClippingPlanes===void 0||We.numClippingPlanes===he.numPlanes&&We.numIntersection===he.numIntersection?(We.vertexAlphas!==ki||We.vertexTangents!==Dr||We.morphTargets!==en||We.morphNormals!==wc||We.morphColors!==Ur||We.toneMapping!==_d||We.morphTargetsCount!==Om)&&(_i=!0):_i=!0:_i=!0:_i=!0:_i=!0:(_i=!0,We.__version=Be.version);let tr=We.currentProgram;_i===!0&&(tr=Xa(Be,dt,De));let bd=!1,Os=!1,Tc=!1,xt=tr.getUniforms(),Cn=We.uniforms;if(F.useProgram(tr.program)&&(bd=!0,Os=!0,Tc=!0),Be.id!==w&&(w=Be.id,Os=!0),bd||L!==He){F.buffers.depth.getReversed()&&He.reversedDepth!==!0&&(He._reversedDepth=!0,He.updateProjectionMatrix()),xt.setValue(k,"projectionMatrix",He.projectionMatrix),xt.setValue(k,"viewMatrix",He.matrixWorldInverse);let ui=xt.map.cameraPosition;ui!==void 0&&ui.setValue(k,E.setFromMatrixPosition(He.matrixWorld)),B.logarithmicDepthBuffer&&xt.setValue(k,"logDepthBufFC",2/(Math.log(He.far+1)/Math.LN2)),(Be.isMeshPhongMaterial||Be.isMeshToonMaterial||Be.isMeshLambertMaterial||Be.isMeshBasicMaterial||Be.isMeshStandardMaterial||Be.isShaderMaterial)&&xt.setValue(k,"isOrthographic",He.isOrthographicCamera===!0),L!==He&&(L=He,Os=!0,Tc=!0)}if(De.isSkinnedMesh){xt.setOptional(k,De,"bindMatrix"),xt.setOptional(k,De,"bindMatrixInverse");let ui=De.skeleton;ui&&(ui.boneTexture===null&&ui.computeBoneTexture(),xt.setValue(k,"boneTexture",ui.boneTexture,W))}De.isBatchedMesh&&(xt.setOptional(k,De,"batchingTexture"),xt.setValue(k,"batchingTexture",De._matricesTexture,W),xt.setOptional(k,De,"batchingIdTexture"),xt.setValue(k,"batchingIdTexture",De._indirectTexture,W),xt.setOptional(k,De,"batchingColorTexture"),De._colorsTexture!==null&&xt.setValue(k,"batchingColorTexture",De._colorsTexture,W));let Ec=Nt.morphAttributes;Ec.position===void 0&&Ec.normal===void 0&&Ec.color===void 0||kt.update(De,Nt,tr),(Os||We.receiveShadow!==De.receiveShadow)&&(We.receiveShadow=De.receiveShadow,xt.setValue(k,"receiveShadow",De.receiveShadow)),Be.isMeshGouraudMaterial&&Be.envMap!==null&&(Cn.envMap.value=An,Cn.flipEnvMap.value=An.isCubeTexture&&An.isRenderTargetTexture===!1?-1:1),Be.isMeshStandardMaterial&&Be.envMap===null&&dt.environment!==null&&(Cn.envMapIntensity.value=dt.environmentIntensity),Os&&(xt.setValue(k,"toneMappingExposure",_.toneMappingExposure),We.needsLights&&(Mi=Tc,(zi=Cn).ambientLightColor.needsUpdate=Mi,zi.lightProbe.needsUpdate=Mi,zi.directionalLights.needsUpdate=Mi,zi.directionalLightShadows.needsUpdate=Mi,zi.pointLights.needsUpdate=Mi,zi.pointLightShadows.needsUpdate=Mi,zi.spotLights.needsUpdate=Mi,zi.spotLightShadows.needsUpdate=Mi,zi.rectAreaLights.needsUpdate=Mi,zi.hemisphereLights.needsUpdate=Mi),yi&&Be.fog===!0&&Ge.refreshFogUniforms(Cn,yi),Ge.refreshMaterialUniforms(Cn,Be,K,J,v.state.transmissionRenderTarget[He.id]),bs.upload(k,xd(We),Cn,W));var zi,Mi;if(Be.isShaderMaterial&&Be.uniformsNeedUpdate===!0&&(bs.upload(k,xd(We),Cn,W),Be.uniformsNeedUpdate=!1),Be.isSpriteMaterial&&xt.setValue(k,"center",De.center),xt.setValue(k,"modelViewMatrix",De.modelViewMatrix),xt.setValue(k,"normalMatrix",De.normalMatrix),xt.setValue(k,"modelMatrix",De.matrixWorld),Be.isShaderMaterial||Be.isRawShaderMaterial){let ui=Be.uniformsGroups;for(let Ac=0,km=ui.length;Ac<km;Ac++){let Sd=ui[Ac];Qi.update(Sd,tr),Qi.bind(Sd,tr)}}return tr})(C,j,Z,$,q);F.setMaterial($,ue);let be=Z.index,Pe=1;if($.wireframe===!0){if(be=pe.getWireframeAttribute(Z),be===void 0)return;Pe=2}let Le=Z.drawRange,Ie=Z.attributes.position,Oe=Le.start*Pe,ct=(Le.start+Le.count)*Pe;te!==null&&(Oe=Math.max(Oe,te.start*Pe),ct=Math.min(ct,(te.start+te.count)*Pe)),be!==null?(Oe=Math.max(Oe,0),ct=Math.min(ct,be.count)):Ie!=null&&(Oe=Math.max(Oe,0),ct=Math.min(ct,Ie.count));let ft=ct-Oe;if(ft<0||ft===1/0)return;let vt;xi.setup(q,$,fe,Z,be);let ht=ve;if(be!==null&&(vt=ne.get(be),ht=Je,ht.setIndex(vt)),q.isMesh)$.wireframe===!0?(F.setLineWidth($.wireframeLinewidth*S()),ht.setMode(k.LINES)):ht.setMode(k.TRIANGLES);else if(q.isLine){let He=$.linewidth;He===void 0&&(He=1),F.setLineWidth(He*S()),q.isLineSegments?ht.setMode(k.LINES):q.isLineLoop?ht.setMode(k.LINE_LOOP):ht.setMode(k.LINE_STRIP)}else q.isPoints?ht.setMode(k.POINTS):q.isSprite&&ht.setMode(k.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)is("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ht.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(R.get("WEBGL_multi_draw"))ht.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let He=q._multiDrawStarts,dt=q._multiDrawCounts,Nt=q._multiDrawCount,Be=be?ne.get(be).bytesPerElement:1,De=H.get($).currentProgram.getUniforms();for(let yi=0;yi<Nt;yi++)De.setValue(k,"_gl_DrawID",yi),ht.render(He[yi]/Be,dt[yi])}else if(q.isInstancedMesh)ht.renderInstances(Oe,ft,q.count);else if(Z.isInstancedBufferGeometry){let He=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,dt=Math.min(Z.instanceCount,He);ht.renderInstances(Oe,ft,dt)}else ht.render(Oe,ft)},this.compile=function(C,j,Z=null){Z===null&&(Z=C),v=Ze.get(Z),v.init(j),x.push(v),Z.traverseVisible(function(q){q.isLight&&q.layers.test(j.layers)&&(v.pushLight(q),q.castShadow&&v.pushShadow(q))}),C!==Z&&C.traverseVisible(function(q){q.isLight&&q.layers.test(j.layers)&&(v.pushLight(q),q.castShadow&&v.pushShadow(q))}),v.setupLights();let $=new Set;return C.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let te=q.material;if(te)if(Array.isArray(te))for(let ue=0;ue<te.length;ue++){let fe=te[ue];_c(fe,Z,q),$.add(fe)}else _c(te,Z,q),$.add(te)}),v=x.pop(),$},this.compileAsync=function(C,j,Z=null){let $=this.compile(C,j,Z);return new Promise(q=>{function te(){$.forEach(function(ue){H.get(ue).currentProgram.isReady()&&$.delete(ue)}),$.size!==0?setTimeout(te,10):q(C)}R.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let Mc=null;function pd(){er.stop()}function fd(){er.start()}let er=new Ef;function bc(C,j,Z,$){if(C.visible===!1)return;if(C.layers.test(j.layers)){if(C.isGroup)Z=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(j);else if(C.isLight)v.pushLight(C),C.castShadow&&v.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||se.intersectsSprite(C)){$&&T.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Re);let te=_e.update(C),ue=C.material;ue.visible&&m.push(C,te,ue,Z,T.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||se.intersectsObject(C))){let te=_e.update(C),ue=C.material;if($&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),T.copy(C.boundingSphere.center)):(te.boundingSphere===null&&te.computeBoundingSphere(),T.copy(te.boundingSphere.center)),T.applyMatrix4(C.matrixWorld).applyMatrix4(Re)),Array.isArray(ue)){let fe=te.groups;for(let be=0,Pe=fe.length;be<Pe;be++){let Le=fe[be],Ie=ue[Le.materialIndex];Ie&&Ie.visible&&m.push(C,te,Ie,Z,T.z,Le)}}else ue.visible&&m.push(C,te,ue,Z,T.z,null)}}let q=C.children;for(let te=0,ue=q.length;te<ue;te++)bc(q[te],j,Z,$)}function md(C,j,Z,$){let q=C.opaque,te=C.transmissive,ue=C.transparent;v.setupLightsView(Z),Q===!0&&he.setGlobalState(_.clippingPlanes,Z),$&&F.viewport(N.copy($)),q.length>0&&Wa(q,j,Z),te.length>0&&Wa(te,j,Z),ue.length>0&&Wa(ue,j,Z),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function gd(C,j,Z,$){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[$.id]===void 0&&(v.state.transmissionRenderTarget[$.id]=new $t(1,1,{generateMipmaps:!0,type:R.has("EXT_color_buffer_half_float")||R.has("EXT_color_buffer_float")?ys:qi,minFilter:vn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace}));let q=v.state.transmissionRenderTarget[$.id],te=$.viewport||N;q.setSize(te.z*_.transmissionResolutionScale,te.w*_.transmissionResolutionScale);let ue=_.getRenderTarget(),fe=_.getActiveCubeFace(),be=_.getActiveMipmapLevel();_.setRenderTarget(q),_.getClearColor(U),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),O&&ze.render(Z);let Pe=_.toneMapping;_.toneMapping=gn;let Le=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),v.setupLightsView($),Q===!0&&he.setGlobalState(_.clippingPlanes,$),Wa(C,Z,$),W.updateMultisampleRenderTarget(q),W.updateRenderTargetMipmap(q),R.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let Oe=0,ct=j.length;Oe<ct;Oe++){let ft=j[Oe],vt=ft.object,ht=ft.geometry,He=ft.material,dt=ft.group;if(He.side===_t&&vt.layers.test($.layers)){let Nt=He.side;He.side=Jt,He.needsUpdate=!0,vd(vt,Z,$,ht,He,dt),He.side=Nt,He.needsUpdate=!0,Ie=!0}}Ie===!0&&(W.updateMultisampleRenderTarget(q),W.updateRenderTargetMipmap(q))}_.setRenderTarget(ue,fe,be),_.setClearColor(U,V),Le!==void 0&&($.viewport=Le),_.toneMapping=Pe}function Wa(C,j,Z){let $=j.isScene===!0?j.overrideMaterial:null;for(let q=0,te=C.length;q<te;q++){let ue=C[q],fe=ue.object,be=ue.geometry,Pe=ue.group,Le=ue.material;Le.allowOverride===!0&&$!==null&&(Le=$),fe.layers.test(Z.layers)&&vd(fe,j,Z,be,Le,Pe)}}function vd(C,j,Z,$,q,te){C.onBeforeRender(_,j,Z,$,q,te),C.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),q.onBeforeRender(_,j,Z,$,C,te),q.transparent===!0&&q.side===_t&&q.forceSinglePass===!1?(q.side=Jt,q.needsUpdate=!0,_.renderBufferDirect(Z,j,$,q,C,te),q.side=ms,q.needsUpdate=!0,_.renderBufferDirect(Z,j,$,q,C,te),q.side=_t):_.renderBufferDirect(Z,j,$,q,C,te),C.onAfterRender(_,j,Z,$,q,te)}function Xa(C,j,Z){j.isScene!==!0&&(j=z);let $=H.get(C),q=v.state.lights,te=v.state.shadowsArray,ue=q.state.version,fe=Ee.getParameters(C,q.state,te,j,Z),be=Ee.getProgramCacheKey(fe),Pe=$.programs;$.environment=C.isMeshStandardMaterial?j.environment:null,$.fog=j.fog,$.envMap=(C.isMeshStandardMaterial?le:ie).get(C.envMap||$.environment),$.envMapRotation=$.environment!==null&&C.envMap===null?j.environmentRotation:C.envMapRotation,Pe===void 0&&(C.addEventListener("dispose",Ha),Pe=new Map,$.programs=Pe);let Le=Pe.get(be);if(Le!==void 0){if($.currentProgram===Le&&$.lightsStateVersion===ue)return yd(C,fe),Le}else fe.uniforms=Ee.getUniforms(C),C.onBeforeCompile(fe,_),Le=Ee.acquireProgram(fe,be),Pe.set(be,Le),$.uniforms=fe.uniforms;let Ie=$.uniforms;return(C.isShaderMaterial||C.isRawShaderMaterial)&&C.clipping!==!0||(Ie.clippingPlanes=he.uniform),yd(C,fe),$.needsLights=(function(Oe){return Oe.isMeshLambertMaterial||Oe.isMeshToonMaterial||Oe.isMeshPhongMaterial||Oe.isMeshStandardMaterial||Oe.isShadowMaterial||Oe.isShaderMaterial&&Oe.lights===!0})(C),$.lightsStateVersion=ue,$.needsLights&&(Ie.ambientLightColor.value=q.state.ambient,Ie.lightProbe.value=q.state.probe,Ie.directionalLights.value=q.state.directional,Ie.directionalLightShadows.value=q.state.directionalShadow,Ie.spotLights.value=q.state.spot,Ie.spotLightShadows.value=q.state.spotShadow,Ie.rectAreaLights.value=q.state.rectArea,Ie.ltc_1.value=q.state.rectAreaLTC1,Ie.ltc_2.value=q.state.rectAreaLTC2,Ie.pointLights.value=q.state.point,Ie.pointLightShadows.value=q.state.pointShadow,Ie.hemisphereLights.value=q.state.hemi,Ie.directionalShadowMap.value=q.state.directionalShadowMap,Ie.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ie.spotShadowMap.value=q.state.spotShadowMap,Ie.spotLightMatrix.value=q.state.spotLightMatrix,Ie.spotLightMap.value=q.state.spotLightMap,Ie.pointShadowMap.value=q.state.pointShadowMap,Ie.pointShadowMatrix.value=q.state.pointShadowMatrix),$.currentProgram=Le,$.uniformsList=null,Le}function xd(C){if(C.uniformsList===null){let j=C.currentProgram.getUniforms();C.uniformsList=bs.seqWithValue(j.seq,C.uniforms)}return C.uniformsList}function yd(C,j){let Z=H.get(C);Z.outputColorSpace=j.outputColorSpace,Z.batching=j.batching,Z.batchingColor=j.batchingColor,Z.instancing=j.instancing,Z.instancingColor=j.instancingColor,Z.instancingMorph=j.instancingMorph,Z.skinning=j.skinning,Z.morphTargets=j.morphTargets,Z.morphNormals=j.morphNormals,Z.morphColors=j.morphColors,Z.morphTargetsCount=j.morphTargetsCount,Z.numClippingPlanes=j.numClippingPlanes,Z.numIntersection=j.numClipIntersection,Z.vertexAlphas=j.vertexAlphas,Z.vertexTangents=j.vertexTangents,Z.toneMapping=j.toneMapping}er.setAnimationLoop(function(C){Mc&&Mc(C)}),typeof self<"u"&&er.setContext(self),this.setAnimationLoop=function(C){Mc=C,ut.setAnimationLoop(C),C===null?er.stop():er.start()},ut.addEventListener("sessionstart",pd),ut.addEventListener("sessionend",fd),this.render=function(C,j){if(j!==void 0&&j.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(M===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(j),j=ut.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,j,I),v=Ze.get(C,x.length),v.init(j),x.push(v),Re.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),se.setFromProjectionMatrix(Re,ln,j.reversedDepth),ge=this.localClippingEnabled,Q=he.init(this.clippingPlanes,ge),m=Ye.get(C,y.length),m.init(),y.push(m),ut.enabled===!0&&ut.isPresenting===!0){let te=_.xr.getDepthSensingMesh();te!==null&&bc(te,j,-1/0,_.sortObjects)}bc(C,j,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(de,Me),O=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,O&&ze.addToRenderList(m,C),this.info.render.frame++,Q===!0&&he.beginShadows();let Z=v.state.shadowsArray;Ae.render(Z,C,j),Q===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=m.opaque,q=m.transmissive;if(v.setupLights(),j.isArrayCamera){let te=j.cameras;if(q.length>0)for(let ue=0,fe=te.length;ue<fe;ue++)gd($,q,C,te[ue]);O&&ze.render(C);for(let ue=0,fe=te.length;ue<fe;ue++){let be=te[ue];md(m,C,be,be.viewport)}}else q.length>0&&gd($,q,C,j),O&&ze.render(C),md(m,C,j);I!==null&&P===0&&(W.updateMultisampleRenderTarget(I),W.updateRenderTargetMipmap(I)),C.isScene===!0&&C.onAfterRender(_,C,j),xi.resetDefaultState(),w=-1,L=null,x.pop(),x.length>0?(v=x[x.length-1],Q===!0&&he.setGlobalState(_.clippingPlanes,v.state.camera)):v=null,y.pop(),m=y.length>0?y[y.length-1]:null},this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(C,j,Z){let $=H.get(C);$.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),H.get(C.texture).__webglTexture=j,H.get(C.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Z,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,j){let Z=H.get(C);Z.__webglFramebuffer=j,Z.__useDefaultFramebuffer=j===void 0};let Um=k.createFramebuffer();this.setRenderTarget=function(C,j=0,Z=0){I=C,b=j,P=Z;let $=!0,q=null,te=!1,ue=!1;if(C){let fe=H.get(C);if(fe.__useDefaultFramebuffer!==void 0)F.bindFramebuffer(k.FRAMEBUFFER,null),$=!1;else if(fe.__webglFramebuffer===void 0)W.setupRenderTarget(C);else if(fe.__hasExternalTextures)W.rebindTextures(C,H.get(C.texture).__webglTexture,H.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Le=C.depthTexture;if(fe.__boundDepthTexture!==Le){if(Le!==null&&H.has(Le)&&(C.width!==Le.image.width||C.height!==Le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");W.setupDepthRenderbuffer(C)}}let be=C.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(ue=!0);let Pe=H.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(q=Array.isArray(Pe[j])?Pe[j][Z]:Pe[j],te=!0):q=C.samples>0&&W.useMultisampledRTT(C)===!1?H.get(C).__webglMultisampledFramebuffer:Array.isArray(Pe)?Pe[Z]:Pe,N.copy(C.viewport),D.copy(C.scissor),G=C.scissorTest}else N.copy(me).multiplyScalar(K).floor(),D.copy(Te).multiplyScalar(K).floor(),G=re;if(Z!==0&&(q=Um),F.bindFramebuffer(k.FRAMEBUFFER,q)&&$&&F.drawBuffers(C,q),F.viewport(N),F.scissor(D),F.setScissorTest(G),te){let fe=H.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+j,fe.__webglTexture,Z)}else if(ue){let fe=j;for(let be=0;be<C.textures.length;be++){let Pe=H.get(C.textures[be]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+be,Pe.__webglTexture,Z,fe)}}else if(C!==null&&Z!==0){let fe=H.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,fe.__webglTexture,Z)}w=-1},this.readRenderTargetPixels=function(C,j,Z,$,q,te,ue,fe=0){if(!C||!C.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=H.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ue!==void 0&&(be=be[ue]),be){F.bindFramebuffer(k.FRAMEBUFFER,be);try{let Pe=C.textures[fe],Le=Pe.format,Ie=Pe.type;if(!B.textureFormatReadable(Le))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!B.textureTypeReadable(Ie))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");j>=0&&j<=C.width-$&&Z>=0&&Z<=C.height-q&&(C.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+fe),k.readPixels(j,Z,$,q,Ve.convert(Le),Ve.convert(Ie),te))}finally{let Pe=I!==null?H.get(I).__webglFramebuffer:null;F.bindFramebuffer(k.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(C,j,Z,$,q,te,ue,fe=0){if(!C||!C.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=H.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ue!==void 0&&(be=be[ue]),be){if(j>=0&&j<=C.width-$&&Z>=0&&Z<=C.height-q){F.bindFramebuffer(k.FRAMEBUFFER,be);let Pe=C.textures[fe],Le=Pe.format,Ie=Pe.type;if(!B.textureFormatReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!B.textureTypeReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Oe=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Oe),k.bufferData(k.PIXEL_PACK_BUFFER,te.byteLength,k.STREAM_READ),C.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+fe),k.readPixels(j,Z,$,q,Ve.convert(Le),Ve.convert(Ie),0);let ct=I!==null?H.get(I).__webglFramebuffer:null;F.bindFramebuffer(k.FRAMEBUFFER,ct);let ft=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Zp(k,ft,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Oe),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,te),k.deleteBuffer(Oe),k.deleteSync(ft),te}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,j=null,Z=0){let $=Math.pow(2,-Z),q=Math.floor(C.image.width*$),te=Math.floor(C.image.height*$),ue=j!==null?j.x:0,fe=j!==null?j.y:0;W.setTexture2D(C,0),k.copyTexSubImage2D(k.TEXTURE_2D,Z,0,0,ue,fe,q,te),F.unbindTexture()};let Nm=k.createFramebuffer(),Fm=k.createFramebuffer();this.copyTextureToTexture=function(C,j,Z=null,$=null,q=0,te=null){let ue,fe,be,Pe,Le,Ie,Oe,ct,ft;te===null&&(q!==0?(is("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=q,q=0):te=0);let vt=C.isCompressedTexture?C.mipmaps[te]:C.image;if(Z!==null)ue=Z.max.x-Z.min.x,fe=Z.max.y-Z.min.y,be=Z.isBox3?Z.max.z-Z.min.z:1,Pe=Z.min.x,Le=Z.min.y,Ie=Z.isBox3?Z.min.z:0;else{let ki=Math.pow(2,-q);ue=Math.floor(vt.width*ki),fe=Math.floor(vt.height*ki),be=C.isDataArrayTexture?vt.depth:C.isData3DTexture?Math.floor(vt.depth*ki):1,Pe=0,Le=0,Ie=0}$!==null?(Oe=$.x,ct=$.y,ft=$.z):(Oe=0,ct=0,ft=0);let ht=Ve.convert(j.format),He=Ve.convert(j.type),dt;j.isData3DTexture?(W.setTexture3D(j,0),dt=k.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(W.setTexture2DArray(j,0),dt=k.TEXTURE_2D_ARRAY):(W.setTexture2D(j,0),dt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,j.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,j.unpackAlignment);let Nt=k.getParameter(k.UNPACK_ROW_LENGTH),Be=k.getParameter(k.UNPACK_IMAGE_HEIGHT),De=k.getParameter(k.UNPACK_SKIP_PIXELS),yi=k.getParameter(k.UNPACK_SKIP_ROWS),Sc=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,vt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,vt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Pe),k.pixelStorei(k.UNPACK_SKIP_ROWS,Le),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ie);let ja=C.isDataArrayTexture||C.isData3DTexture,An=j.isDataArrayTexture||j.isData3DTexture;if(C.isDepthTexture){let ki=H.get(C),Dr=H.get(j),en=H.get(ki.__renderTarget),wc=H.get(Dr.__renderTarget);F.bindFramebuffer(k.READ_FRAMEBUFFER,en.__webglFramebuffer),F.bindFramebuffer(k.DRAW_FRAMEBUFFER,wc.__webglFramebuffer);for(let Ur=0;Ur<be;Ur++)ja&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,H.get(C).__webglTexture,q,Ie+Ur),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,H.get(j).__webglTexture,te,ft+Ur)),k.blitFramebuffer(Pe,Le,ue,fe,Oe,ct,ue,fe,k.DEPTH_BUFFER_BIT,k.NEAREST);F.bindFramebuffer(k.READ_FRAMEBUFFER,null),F.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(q!==0||C.isRenderTargetTexture||H.has(C)){let ki=H.get(C),Dr=H.get(j);F.bindFramebuffer(k.READ_FRAMEBUFFER,Nm),F.bindFramebuffer(k.DRAW_FRAMEBUFFER,Fm);for(let en=0;en<be;en++)ja?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ki.__webglTexture,q,Ie+en):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ki.__webglTexture,q),An?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Dr.__webglTexture,te,ft+en):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Dr.__webglTexture,te),q!==0?k.blitFramebuffer(Pe,Le,ue,fe,Oe,ct,ue,fe,k.COLOR_BUFFER_BIT,k.NEAREST):An?k.copyTexSubImage3D(dt,te,Oe,ct,ft+en,Pe,Le,ue,fe):k.copyTexSubImage2D(dt,te,Oe,ct,Pe,Le,ue,fe);F.bindFramebuffer(k.READ_FRAMEBUFFER,null),F.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else An?C.isDataTexture||C.isData3DTexture?k.texSubImage3D(dt,te,Oe,ct,ft,ue,fe,be,ht,He,vt.data):j.isCompressedArrayTexture?k.compressedTexSubImage3D(dt,te,Oe,ct,ft,ue,fe,be,ht,vt.data):k.texSubImage3D(dt,te,Oe,ct,ft,ue,fe,be,ht,He,vt):C.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,te,Oe,ct,ue,fe,ht,He,vt.data):C.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,te,Oe,ct,vt.width,vt.height,ht,vt.data):k.texSubImage2D(k.TEXTURE_2D,te,Oe,ct,ue,fe,ht,He,vt);k.pixelStorei(k.UNPACK_ROW_LENGTH,Nt),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Be),k.pixelStorei(k.UNPACK_SKIP_PIXELS,De),k.pixelStorei(k.UNPACK_SKIP_ROWS,yi),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Sc),te===0&&j.generateMipmaps&&k.generateMipmap(dt),F.unbindTexture()},this.initRenderTarget=function(C){H.get(C).__webglFramebuffer===void 0&&W.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?W.setTextureCube(C,0):C.isData3DTexture?W.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?W.setTexture2DArray(C,0):W.setTexture2D(C,0),F.unbindTexture()},this.resetState=function(){b=0,P=0,I=null,F.reset(),xi.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}};var If=(n,e)=>-Math.expm1(-e*n)/e,Dl=3.6;function bu(n,e){let{carryX:t=0,carryZ:i=0}=n.recovery,r=If(e,Dl),s=If(e,1.06)-r;return{d:r,x:n.x+n.vx*r+t*s,z:n.travel+n.airForward*r+i*s}}var lt=18,Df=n=>Math.max(25,n*.85);function Es(n,e,t=0,i=0){let{sin:r,cos:s}=n.recovery,{d:a,x:o,z:l}=bu(n,e),{carryX:c=0,carryZ:h=0}=n.recovery,d=Math.exp(-1.06*e)-Math.exp(-Dl*e),u=(n.recovery.crest||n.recovery.bounced?13:Df(n.v))/Math.max(1,Math.hypot(t,i)),p=u*(t*s+i*r),f=u*(i*s-t*r);return{x:o+p*(e-a),forward:l+f*(e-a),y:n.y+(n.vy-.5*lt*e)*e,vx:n.vx+(p-n.vx)*Dl*a+c*d,airForward:n.airForward+(f-n.airForward)*Dl*a+h*d,vy:n.vy-lt*e}}var ws=new hn,Ts=new A,br=new A;function Kg(n,e,t){let i=n.arc*e/22,r=n.r*Math.sin(i),s=t(n,r,n.r*(1-Math.cos(i))),a=new A(s.x,s.y,-s.forward);return a.s=n.s,a.offset=r,a}function Lf(n,e){return n.strip||(n.strip=Array.from({length:45},(t,i)=>Kg(n,i-22,e))),n.strip}var Ul=class{constructor(e,t,i){this.place=i,this.section=e,this.bins=new Map,this.segments=[];for(let r of e.lanes){let s;for(let a of t(e,r)){if(s){let o=1.45*Math.max(a.r,s.r),l={lane:r,prev:s,row:a,low:Math.min(a.y,s.y)-o,high:Math.max(a.y,s.y)+o,left:Math.min(a.x,s.x)-o,right:Math.max(a.x,s.x)+o,near:Math.min(a.forward,s.forward)-o,far:Math.max(a.forward,s.forward)+o};this.segments.push(l);for(let c=Math.floor(l.low/12);c<=Math.floor(l.high/12);c++)this.bins.has(c)||this.bins.set(c,[]),this.bins.get(c).push(l)}s=a}}}reachable(e){let t=Df(e.v);for(let i of this.segments){if(i.high<e.terrain||i.low>e.y+Math.max(0,e.vy)**2/(2*lt))continue;let r=e.y-Math.max(i.low,e.terrain),s=(e.vy+Math.sqrt(Math.max(0,e.vy*e.vy+2*lt*r)))/lt;if(s<=0)continue;let{x:a,z:o,d:l}=bu(e,s),c=t*(s-l),h=Math.min(e.y,i.high),d=h===e.y?0:(e.vy+Math.sqrt(e.vy*e.vy+2*lt*(e.y-h)))/lt,{x:u,z:p}=bu(e,d),f=Math.max(0,i.left-Math.max(a,u),Math.min(a,u)-i.right),g=Math.max(0,i.near-Math.max(o,p),Math.min(o,p)-i.far);if(f*f+g*g<=c*c)return!0}return!1}sweep(e,t,i=null,r){ws.origin.set(e.x,e.y,-e.forward),ws.direction.set(t.x-e.x,t.y-e.y,e.forward-t.forward);let s=ws.direction.length();if(s<1e-8)return i;ws.direction.divideScalar(s);let a=Math.min(e.y,t.y),o=Math.max(e.y,t.y),l=Math.min(e.x,t.x),c=Math.max(e.x,t.x),h=Math.min(e.forward,t.forward),d=Math.max(e.forward,t.forward),u=(p,f,g,m)=>{if(!ws.intersectTriangle(f,g,m,!0,Ts))return;let v=Ts.distanceTo(ws.origin)/s;if(v>1||i&&v>=i.fraction||!Kt.getBarycoord(Ts,f,g,m,br))return;let y=br.x*f.s+br.y*g.s+br.z*m.s;if(r?.(this.section,p,y))return;let x=br.x*f.offset+br.y*g.offset+br.z*m.offset,_=Kt.getNormal(f,g,m,new A);i={normal:{x:_.x,y:_.y,forward:-_.z},section:this.section,lane:p,s:y,offset:x,fraction:v,x:Ts.x,y:Ts.y,forward:-Ts.z}};for(let p=Math.floor(a/12);p<=Math.floor(o/12);p++)for(let f of this.bins.get(p)??[]){if(f.low>o||f.high<a||f.left>c||f.right<l||f.near>d||f.far<h)continue;let g=Lf(f.prev,this.place),m=Lf(f.row,this.place);for(let v=0;v<44;v++)u(f.lane,g[v],g[v+1],m[v+1]),u(f.lane,g[v],m[v+1],m[v])}return i}};var Mt={};function Ea(n,e){for(let[t,i,r,s,a,o="coins",l=1]of e)Mt[t]={id:t,slot:n,name:i,color:r,cost:s,detail:a,currency:o,tier:l}}Ea("tube",[["float","Lifeguard","#ff5038",100,"Striped rescue ring"],["berry","Berry glaze","#fc5fa2",350,"Frosting and sprinkles"],["mint","Mint twist","#17edbc",700,"Mint and lemon stripes","coins",2],["orbit","Supernova","#9258ff",400,"Violet ring with bright studs","gems",3],["sun","Sun flare","#ffaa1e",600,"Orange ring with bright studs","gems",4]]);Ea("pet",[["duck","Ducky","#ffc82c",155,"5% more coins"],["turtle","Pebble","#45d699",325,"Wider coin reach"],["penguin","Pip","#67aeff",950,"10% more coins","coins",2],["axolotl","Lotl","#ff7099",100,"Airborne coin magnet","gems",2],["dragon","Cirrus","#a788ff",500,"25% more coins","gems",3],["whale","Cosmo","#3776fa",800,"25% more coins and wider reach","gems",4]]);Ea("skin",[["reef","Reef racer","#17daca",190,"Turquoise suit and watch"],["solar","Solar suit","#ffac23",650,"Gold suit and watch","coins",2],["alien","Stardust","#c589ff",300,"Violet suit and watch","gems",3],["arctic","Polar glow","#82dbff",650,"Ice suit and blue band","gems",4]]);Ea("room",[["rose","Sunset suite","#ff847a",240,"Warm sunset bedroom"],["lagoon","Lagoon","#2beebc",550,"Lagoon-blue bedding","coins",2],["night","Deep space","#8669ff",350,"Midnight violet bedroom","gems",3]]);Ea("boost",[["skip","Head start","#59caff",35,"Start on slide 2"],["magnet","Coin magnet","#ff6d85",25,"Wide reach for 30 seconds"],["double","Double coins","#ffbf25",15,"Twice the coins this run"],["slow","Slow motion","#67d3ff",15,"Extra time to aim in flight"],["bubble","Safety bubble","#7ef3ee",60,"One automatic rescue"],["luck","Lucky run","#9be55c",20,"Extra blue coins between lines"]]);var Zi={starter:{name:"Splash pack",detail:"Berry glaze + Ducky + 300 gems",cents:299,once:!0,gear:["berry","duck"],gems:300},twice:{name:"Permanent 2\xD7",detail:"Double pickup earnings forever",cents:499,once:!0},pass:{name:"Sunset pass",detail:"Sunset suite + 300 gems, then 75 gems per tier for 10 tiers",cents:699,once:!0,gear:["rose"],gems:300},ultimate:{name:"Sky club",detail:"Cosmo + Supernova + 2,500 gems",cents:1999,once:!0,gear:["whale","orbit"],gems:2500},...Object.fromEntries([[100,99],[600,499],[1400,999],[3500,1999]].map(([n,e])=>["gems"+n,{name:n+" gems",detail:"Spend on gear in the shop",gems:n,cents:e}]))},Nf=["Beach","Tropical","Storm","Celestial"],As=[1,4,10,18],zn=(n=Date.now())=>new Date(n).toISOString().slice(0,10),Su=n=>Number(n.replaceAll("-","")),Sr=n=>n.slice(0,7);function Ff(n=0){return{coins:100,gems:0,keys:1,owned:[],gear:{},xp:0,petXP:{},wins:{classic:n,boosted:0},scores:[],paid:[],day:"",missions:[],landings:0,runs:0,stage:0,month:"",stars:0,revives:1,selected:"",version:1}}function Ft(n,e="Invalid action"){if(!n)throw Error(e)}function Uf(n,e){n.owned.includes(e)||n.owned.push(e)}function Of(n,e){let t={coins:0,gems:0};for(let i of Zi[e].gear||[])if(n.owned.includes(i)){let r=Mt[i];t[r.currency]+=r.cost}return t}function Nl(n,e){return Object.values(Mt).filter(t=>t.slot!=="boost"&&t.tier===e+1&&!n.owned.includes(t.id))}function wu(n,e,t=Math.random){if(e.type==="chest"){let r=e.index;Ft(Number.isInteger(r)&&n.keys>=As[r],"Earn more keys in Classic");let s=Nl(n,r);Ft(s.length,"Collection complete");let a=s[Math.floor(t()*s.length)];return n.keys-=As[r],Uf(n,a.id),a.id}if(e.type==="clear"){n.selected="";return}if(e.type==="revive"){n.revives?n.revives--:(Ft(n.coins>=75,"Need 75 coins"),n.coins-=75);return}Ft(e.type==="item"&&Object.hasOwn(Mt,e.id));let i=Mt[e.id];if(i.slot==="boost"){Ft(n.selected===i.id||n.coins>=i.cost,"Earn more coins"),n.selected=n.selected===i.id?"":i.id;return}n.owned.includes(i.id)?n.gear[i.slot]===i.id?delete n.gear[i.slot]:n.gear[i.slot]=i.id:(Ft(n[i.currency]>=i.cost,"Earn more "+i.currency),n[i.currency]-=i.cost,Uf(n,i.id),n.gear[i.slot]=i.id)}function Bf(n,e=!1){let t=e?"":n.selected;t&&(Ft(n.coins>=Mt[t].cost,"Choose another boost"),n.coins-=Mt[t].cost,n.selected="");let i=n.gear.pet;return{boost:t,pet:i,level:Math.min(5,Math.floor((n.petXP[i]||0)/50)),twice:n.paid.includes("twice")}}var kf=["Pick up 5 coins","Survive 5 seconds","Survive 2s on the daily course"];function zf(n,e,t=zn()){let{seed:i,time:r,boosted:s,earned:a,count:o,stage:l,pet:c}=e,h=s?"boosted":"classic",d={...n},u=r>n.wins[h];u&&(n.wins[h]=r),n.scores=[...n.scores,{seed:i,time:r,board:h,day:t}].sort((v,y)=>y.time-v.time).slice(0,200),n.coins+=a+(!e.prior&&r>=2&&o?3:0),n.runs++,n.stage=Math.max(l,n.stage);let p=5+o+Math.floor(r-(e.prior||0));c&&(n.petXP[c]=(n.petXP[c]||0)+o);let f=Math.floor(n.xp/100);n.xp+=p,n.gems+=10*(Math.floor(n.xp/100)-f),n.day!==t&&(n.day=t,n.missions=[],n.landings=0),n.month!==Sr(t)&&(n.month=Sr(t),n.stars=0);let g=()=>Math.min(10,Math.floor(n.stars/40)),m=g();if(n.stars+=p,n.coins+=25*(g()-m),n.paid.includes("pass"+n.month)&&(n.gems+=75*(g()-m)),!s){[(e.baseCount??o)>=5,r>=5,i===Su(t)&&r>=2].forEach((_,M)=>{_&&!n.missions.includes(M)&&(n.missions.push(M),n.keys++,n.coins+=10,n.gems+=5)});let y=n.landings||0,x=Math.min(3-y,l);n.keys+=x,n.landings=y+x}return{board:h,record:u,coins:n.coins-d.coins,gems:n.gems-d.gems,keys:n.keys-d.keys}}function Gf(n,e,t,i,r){let{track:s,s:a,lane:o,v:l}=n,c=s.end-a;if(c<=0)return 0;let h=Math.min(c,.18/t.scale),d=i(s,a+h,o),u=d.x-t.x,p=d.y-t.y,f=d.forward-t.forward,g=Math.max(1e-8,Math.hypot(u,p,f)),m=-p/g,v=l*(1+.14*n.thrust),y=n.waterSpeed,x=Math.max(0,y*y-v*v),_=Math.max(0,1-1.6*Math.abs(m)),M=r*m-.0011*x+_*(v-y)*2.2,b=Math.max(v*.87,y+e*M),P=Math.max(.45,s.launch.duration),I=c/l;if(I<P+.42){let G=Math.min(1,(P+.42-I)/.42),U=l*g/(h*t.scale);b+=(U-b)*G*G*(3-2*G)}n.waterSpeed=b;let w=(y+b)*.5*e,L=Math.min(c,w*h/g),N=i(s,a+L,o),D=Math.hypot(N.x-t.x,N.y-t.y,N.forward-t.forward);return D>1e-8&&(L=Math.min(c,L*w/D)),L}function Vf(n,e,t,i,r,s){let a=n.track;if(a.spiral&&n.s>a.spiral.entry||e.inKnot||Math.abs(e.twist)>.08||Math.abs(e.bank)>.5||a.end-n.s<n.v*1.25||e.y-t.y>=0)return!1;let l=n.rateS*i,c=r(a,n.s+l,n.lane),h=(f,g)=>Math.atan2(g.y-f.y,Math.hypot(g.x-f.x,g.forward-f.forward)),d=h(t,e);if(s*Math.cos(d)+n.waterSpeed*(h(e,c)-d)/i>=0||d<-.85||d>-.27)return!1;let p=r(a,n.s+4/e.scale,n.lane);return h(e,p)<-1.14}function Tu(n,e,t){let i=e.normal,r=-(i.x*t.vx+i.y*t.vy+i.forward*t.airForward);if(r<10||n.airTime<.22)return!1;let s=Math.min(12,.38*r),a=.56-.48*Math.min(1,r/55),o=s+a*r;return n.vx=a*t.vx+o*i.x,n.vy=a*t.vy+o*i.y,n.airForward=a*t.airForward+o*i.forward,n.x=e.x+.04*i.x,n.y=e.y+.04*i.y,n.travel=e.forward+.04*i.forward,!0}var Ce=(n,e,t)=>Math.min(t,Math.max(e,n)),Di=n=>n*n*(3-2*n);function gt(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0,n/4294967296)}var rt=n=>Math.min(38,23+13*Math.log1p(n/12)),$g=n=>Math.min(2.8,1.2+n/68);var Ui=.115,Qg=.38,wr=n=>(n.r+.075)*Math.sin(Math.min(n.arc,Math.PI/2))+.075,Cs=1.36,Xf=.48,kl=(n,e)=>e*(1-Math.sqrt(Math.max(0,1-(n/e)**2))),bt=Math.PI*2,ev={lightning:6,sidewinder:8,terraces:11,camelback:9,slalom:4.4,auger:10,pendulum:12};function we(n,e,t){return Di(Ce((n-e)/(t-e),0,1))}function tv(n,e){let t=gt(n.seed^626481),i=t(),r=rt(n.i+1),s=[{kind:"ramp",lift:15,duration:Xf},{kind:"cut",lift:0,duration:0},{kind:"crest",lift:r*Ui,duration:.77,height:14+10*t()},{kind:"plunge",lift:-19-11*t(),duration:.56},{kind:"catapult",lift:28+7*t(),duration:.66}],a=s.filter(o=>o.kind!==(e?.launch.kind??"ramp"));return!n.i&&i<.36?s[0]:a[Math.floor((n.i?i:(i-.36)/.64)*a.length)]}function jf(n,e){let{lift:t,duration:i,height:r}=n.launch;if(!i)return 0;let s=Ce(1-e/(rt(n.i+1)*i),0,1);return r===void 0?.5*t*i*s*s:r*Di(s)+t*i*s*s*(s-1)}function qf(n,e,t){let i=n.length-e.begin-e.tail,r=Ce((t-e.begin)/i,0,1);return{run:t+e.arc*Di(r),scale:1+e.arc*6*r*(1-r)/i}}function zl(n,e,t){let i=n.routes[e];if(!i?.arc||t<=i.begin)return n.s+t;if(t>=n.length+i.arc-i.tail)return n.s+t-i.arc;let r=i.begin,s=n.length-i.tail;for(let a=0;a<19;a++){let o=(r+s)*.5;qf(n,i,o).run<t?r=o:s=o}return n.s+(r+s)*.5}function Aa(n,e,t=0){n.i&&!n.routes[t]&&(t=n.lanes[0]);let i=n.routes[t];if(!n.i&&!t)return Rs(n,e);if(!n.i&&n.spiral){let G=Rs(n,e),U=we(e,i.begin,n.length-rt(0)*.52),V=Math.sin(U*Math.PI)**2,{entry:X,arc:J}=n.spiral,K=8*we(e,X-2,X+8)*(1-we(e,X+J,n.end-4));return Object.assign(G,St(G,t*(n.spacing+K+12*V),V*(28*Math.sin(U*bt)-14))),G}let r=e-n.s,{run:s,scale:a}=qf(n,i,r),o=Ce(s-i.entry,0,i.arc),l=s-o,c=i.span,h=l/c,d=rt(n.i),u=o/i.radius,{side:p,exit:f,kind:g}=i,m=i.arc?o/i.arc:0,v=o>0&&o<i.arc,y,x,_,M=0,b=0,P=0,I=0,w=n.forward+l;if(n.i){let{cx:G,turnIn:U,turnOut:V,first:X,last:J}=i,K=n.x+t*n.spacing,de=n.turn+f*n.spacing,Me=i.loop?p*i.shift:0,me=G-Me*.5,Te=me+Me,re=we(h,U,.334),se=we(h,.6,V);y=K+(me-K)*re+(de-Te)*se,_=((me-K)*Fl(h,U,.334)+(de-Te)*Fl(h,.6,V))/c;let Q=Ce((h-.305)/.282,0,1),ge=Math.sin(Q*Math.PI)**2,Re=Q*bt;if(!i.arc){let S=g==="lightning"?2.5:g==="slalom"||g==="sidewinder"?2:1,R=S*bt*Q,B=p*(ev[g]??3.4),F=g==="lightning",Y=F?Math.asin(.96*Math.sin(R)):Math.sin(R),H=Math.cos(R)/(F?Math.sqrt(1-(.96*Math.sin(R))**2)/.96:1);y+=B*ge*Y,_+=B*(Math.PI*Math.sin(Re)*Y+ge*S*bt*H)/(.282*c)}let E=X*we(l,1.36*d,c*.313),T=(1-J)*we(h,.834,n.launch.approach),z;i.spiral?z=.035*we(h,.32,i.entry/c)+.31*m+.655*we(h,i.entry/c,.615):i.loop?z=we(h,i.entry/c+.035,.6):g==="terraces"?z=(we(Q,.15,.24)+we(Q,.42,.51)+we(Q,.68,.77)+we(Q,.9,1))*.25:g==="camelback"?z=we(Q,.68,1):g==="sidewinder"?z=we(Q,.65,1):g==="waterfall"?z=we(h,.49,.578):g==="cascade"?z=.45*we(h,.34,.416)+.55*we(h,.5,.6):z=we(h,.396,.59),x=n.y-Ui*l-n.drop*(E+(J-X)*z+T)+jf(n,c-l),i.arc||(x+=i.wave*ge*Math.sin(Q*bt),g==="camelback"&&(x+=Math.sin(Re)**2*(30+29*Q)),g==="lightning"&&(b=1.16*ge*Math.sin(Re*2.5)),g==="sidewinder"&&(x+=ge*21*Math.cos(2*Re),I=-p*bt*2*Di(Q)),g==="auger"&&(x+=12*ge*Math.cos(bt*Q)),g==="skyhook"&&(x+=68*ge),g==="pendulum"&&(b=1.45*Math.sin(bt*Q)*ge),(g==="barrel"||g==="twister"||g==="auger")&&(I=p*bt*(g==="twister"?2:1)*we(h,.302,.57)));let O=n.mouths[t];r<O.join&&(x+=(1-we(r,O.blend,O.join))*(O.height+O.pitch*(r-O.hit)))}else{let G=Rs(n,n.s+l),U=we(l,i.begin,i.entry),V=we(l,i.entry,c-d*.49),X=G.x,J=i.cx-t*n.spacing;if(y=X+t*n.spacing+J*(U-V)-p*i.shift*V,_=J*Fl(l,i.begin,i.entry)-(J+p*i.shift)*Fl(l,i.entry,c-d*.49),x=G.y+(i.loop?26:i.wave)*(U-V),i.loop&&n.start==="cascade"){let K=Rs(n,i.entry).y+26;x+=(K-x)*we(l,i.begin,i.entry-8)*(1-V)}if(n.rolls){let K=(1-we(l,i.begin,i.begin+d*.56))*G.bank;y+=t*n.spacing*(Math.cos(K)-1),x+=t*n.spacing*Math.sin(K),I=K}if(l<=i.begin)return Object.assign(G,St(G,t*n.spacing,0)),G}if(M=Math.atan(_),b+=I-.29*Math.sin(M),i.loop){P=u,y+=p*i.shift*m;let G=1-Math.cos(u),U=Math.sin(u),V=G;g==="diamond"?(U*=1-.42*Math.cos(u)**2,V=1-Math.cos(u)*(1-.42*Math.sin(u)**2)):g==="keyhole"?(U*=.52+.68*G,V=1.37*G):g==="hourglass"&&(U*=.55+1.38*Math.cos(u)**2,V=1.55*G),x+=i.radius*V,n.i&&(y+=p*(t===0?.46:g==="halo"?1.02:g==="loop"||g==="doubleLoop"?.56:.85)*i.radius*(g==="diamond"?V:G),g==="halo"&&(x+=i.radius*.85*(1-Math.cos(u)))),w+=i.radius*U}else if(i.spiral){let G=g==="eight"&&u>bt,U=G?-p:p;M+=p*(G?2*bt-u:u);let V=i.radius*(g==="drain"?1.58-.98*Di(m):g==="bloom"?1+.53*Math.sin(u*2)**2:1),X=Math.cos(u),J=Math.sin(u);if(g==="square")y+=U*V*(1-X*(1+.465*J*J)),w+=V*J*(1+.465*X*X);else if(g==="rotor")y+=U*V*(1.24-X-.24*Math.cos(2*u)),w+=V*(J-.24*Math.sin(2*u)),b+=.58*Math.sin(3*u);else if(g==="conch"){let K=.77+.55*Di(m);y+=U*V*(K*(1-X)+.44*Math.sin(m*Math.PI)**2),w+=V*K*J}else y+=U*V*(1-X),w+=V*J;g==="bloom"&&(b+=.68*Math.sin(u*3)),b+=U*.33*we(o,0,6)*(1-we(o,i.arc-6,i.arc))*(g==="eight"?we(Math.abs(o-bt*i.radius),0,6):1),n.i||(x-=i.plunge*(m-we(l,i.entry,c-d*.49)))}let L=Math.sin(Math.PI*Ce(h,0,1))**2,N=Math.sin(h*bt+i.phase),D=Math.min(n.r*(1+L*we(r/d,1.38,1.95)*(.06+.19*N))+(n.i?n.flare*(1-we(r/d,1.38,1.95)):0),(n.spacing-(n.i?.55:1.15))*.5);return{x:y,y:x,forward:w,r:D,bank:b,heading:M,invert:P,twist:I,arc:1.22+L*we(r/d,1.38,1.95)*(.12-.24*N),scale:a,inKnot:v,travel:o,branch:!0}}function Fl(n,e,t){let i=Ce((n-e)/(t-e),0,1);return 6*i*(1-i)/(t-e)}function Rs(n,e){let t=e-n.s,i=Ce(t/n.length,0,1),r=Xf*rt(0)/n.length,s=Math.sin(i*Math.PI)**2*we(i,0,.1)*(1-we(i,.9-r,1-r)),a=n.forward+t,o=n.x,l=0,c=0,h=0,d=0;if(n.spiral){let{radius:v,entry:y,side:x,arc:_}=n.spiral,M=Ce(t-y,0,_),b=M/v;l=x*b,o+=x*v*(1-Math.cos(b)),a+=v*Math.sin(b)-M,c=x*.33*we(M,0,6)*(1-we(M,_-6,_)),d=n.drop*(.51*we(i,n.crest*.55,y/n.length+.06)+.49*we(i,y/n.length,.86))+n.wave*s*Math.sin(b*2)}else{o+=n.bend*s*Math.sin(i*Math.PI*n.freq+n.phase)+n.turn*we(i,.3,.78);let v=n.crest,y=.033*we(i,.036,v)+(n.pattern===3?.49*we(i,v,v+.166)+.417*we(i,.48,.7):.907*we(i,v,v+(n.rolls?.32:.255)))+.06*we(i,.46,.74);d=n.drop*y-n.wave*s*Math.sin(i*Math.PI*(n.pattern===3?5:3)),n.rolls&&(h=c=bt*n.rolls*we(i,.32,1-r-.04))}let u=18.5+16*(n.crest-.115),p=.14*t,f=we(t,u,u+9);d=p+(d-p)*f;let g=Math.sin(i*bt+n.phase),m=Math.min(n.r*(1+s*(.11+.25*g)),(n.spacing-(n.i?.55:1.15))*.5);return{x:o,y:n.y-Ui*t+jf(n,n.length-t)-d,r:m,forward:a,heading:l,bank:c,arc:1.22+s*(.13-.32*g),invert:0,twist:h,scale:1}}function Ca(n,e,t){let i=e*Math.cos(n.bank)-t*Math.sin(n.bank),r=t*Math.cos(n.bank)+e*Math.sin(n.bank),s=n.invert+(n.pitch??0),a=-r*Math.sin(s);return{x:i*Math.cos(n.heading)+a*Math.sin(n.heading),y:r*Math.cos(s),forward:a*Math.cos(n.heading)-i*Math.sin(n.heading)}}function St(n,e,t=kl(e,n.r)){let i=Ca(n,e,t);return i.x+=n.x,i.y+=n.y,i.forward+=n.forward,i}function iv(n,e,t,i){let r=gt(n.seed^3836838857),s={},a=n.lanes.slice();for(let l=a.length-1;l>0;l--){let c=Math.floor(r()*(l+1));[a[l],a[c]]=[a[c],a[l]]}let o=r()<.5?-1:1;for(let[l,c]of a.entries()){let h=a.length===1?r()-.5:l*2/(a.length-1)-1,d=h*(.138+.046*r())+(r()-.5)*.06,u=(.54+d)*t,p=n.s+t*(h*.34+(r()-.5)*.074),f=(i-lt*e)*d-.5*lt*d*d,g=(-.08+h*o*(.29+.16*r())+(r()-.5)*.12)*Math.min(1,29/t);s[c]={start:p,hit:u,height:f,pitch:g,blend:t*1.01,join:t*1.85}}return s}function Vn(n,e){return n.mouths?.[e]?.start??n.s}function Hf(n,e,t=n.s){let i=n.lanes[0],r=1/0;for(let s of n.lanes){let a=Qe(n,t,s).x-e;Math.abs(a)<Math.abs(r)&&(i=s,r=a)}return{lane:i,dx:r}}function Gn(n,e){return kl(Math.min(Math.abs(e),wr(n)-.15),n.r)}var Bl=["square","rotor","conch"],Cu=["diamond","keyhole","hourglass"],Ru=["lightning","terraces","camelback","sidewinder"],Yf=[...Bl,...Cu,...Ru],nv=[...Yf,"orbit","eight","whirlpool","loop","doubleLoop","barrel","levitate","braid","fork","twister","waterfall","slalom","tidal","drain","bloom","skyhook","halo","pendulum","auger"];function rv(n,e){if(!n)return"plunge";let t=n.i===0?["orbit","whirlpool","eight","loop","braid","barrel","fork","twister","waterfall","slalom","tidal"].filter(i=>!(n.spiral&&["orbit","whirlpool","eight"].includes(i))&&!(n.rolls&&["barrel","twister"].includes(i))):nv.filter(i=>!n.recent.includes(i));return t[Math.floor(e()*t.length)]}function sv(n,e){let t=gt(n.seed^1512626737),i=t()<.5?-1:1,r={};if(!n.i){let v=n.length-(n.spiral?.arc||0);for(let y of n.lanes.filter(Boolean)){let x=!n.spiral&&y===i,_=!n.spiral&&!x,M=9.5+t()*2;r[y]={kind:x?"orbit":_?"loop":"cascade",loop:_,spiral:x,side:y,arc:_||x?bt*M:0,radius:M,shift:_?10.3:0,begin:n.rolls?n.length*.236:e*(n.start==="switchback"?2.27:2.05),tail:e*.48,entry:v*.676,span:v,cx:y*(_?12:14),wave:9+10*t(),phase:t()*bt,plunge:31}}return r}let s=n.lanes.length===2,a=s?[1,-1]:[[1,0,-1],[0,1,-1],[1,-1,0]][Math.floor(t()*3)],o=t()<.5?1:-1,l=[...Bl,"orbit","whirlpool","eight","drain","bloom"],c=["loop","doubleLoop","halo",...Cu],h=["waterfall","cascade","tidal","barrel","twister","levitate","slalom","skyhook","auger","pendulum"],d=v=>v[Math.floor(t()*v.length)],u={};n.kind==="eight"?(u[0]="eight",u[i]=d(c),u[-i]=d(h)):(u[i]=l.includes(n.kind)?n.kind:d(["whirlpool","orbit"]),u[-i]=c.includes(n.kind)?n.kind:d(n.i>1?c:["loop"]),u[0]=h.includes(n.kind)||Ru.includes(n.kind)?n.kind:d(h),!s&&t()<.42&&([u[0],u[-i]]=[u[-i],u[0]]));let p=gt(n.seed^3238788260);for(let v in u)if(p()<.52&&!Yf.includes(u[v])&&u[v]!=="eight"){let y=l.includes(u[v])?["drain","bloom"]:c.includes(u[v])?["halo"]:["auger","pendulum","skyhook"];u[v]=y[Math.floor(p()*y.length)]}let f=gt(n.seed^799493);if(f()>.42)for(let v in u){if(f()>.7||u[v]==="eight")continue;let y=l.includes(u[v])?Bl:c.includes(u[v])?Cu:Ru;u[v]=y[Math.floor(f()*y.length)]}let g=u[a[1]],m=!s&&l.includes(g);for(let[v,y]of n.lanes.entries()){let x=a[v],_=u[x],M=l.includes(_),b=c.includes(_),P=y||i,I=_==="conch"||_==="whirlpool"||_==="eight"||_==="doubleLoop"||_==="drain"?2:1,w=Math.min(_==="eight"?11:_==="drain"||_==="bloom"||Bl.includes(_)?12:M?15:19,e/(1.48+.32*t())),L=M||b?I*bt*w:0,N=y*o;r[y]={kind:_,slot:x,exit:-y,side:P,spiral:M,loop:b,turns:I,radius:w,arc:L,span:n.length,begin:1.36*e,tail:.55*e,entry:n.length*(.38+.046*t()),cx:y*(m&&(g==="eight"||y===i)?g==="eight"?46:57:(_==="eight"?48:33)+3*t()),shift:12.6*I,turnIn:1.36*e/n.length+.013*t(),turnOut:.818+.017*t(),first:.06+.056*N,last:.575+.213*N,phase:t()*bt,wave:_==="levitate"?44:_==="tidal"?30:_==="waterfall"?0:8+t()*7}}return r}function av(n,e){let t=n?n.i+1:0,i=rt(t),r=rv(n,e),s=[r,...n?.recent||[]].slice(0,4),a=r==="braid",o=t>1&&(a||r==="fork")?11.7+e()*1.2:0,l=e()<.5?-1:1,c=t>1&&e()<.36,h=n?.launch.lift??0,u=(t===1?154+32*e():(c?208:135)+e()*43)+Math.max(0,-h)*3.85,p=(h+Math.sqrt(h*h+2*lt*u))/lt,f=t?rt(t)*(p-.54):0,g=n?Qe(n,n.end):{x:0,y:0,forward:0};n?.i&&(g.x=n.turn);let m=t&&!o?(t===1?12.5+1.75*e():7+Math.min(6,t*.39)+e()*4)*(Math.abs(g.x)>20?-Math.sign(g.x):l):0,v=n?n.end+f:0,y=g.x+m;t||(e(),e());let x=i*(t?8.62+1.18*e():3.8+.17*e()),_=Math.floor(e()*4),M={s:v,forward:g.forward+f,pattern:_,kind:r,recent:s,end:v+x,length:x,i:t,gap:f,fall:u,fork:o,x:y,y:n?g.y-Ui*f-u:0,r:t?Math.max(2.56,3.17-t*.026)+e()*.27:2.8+e()*.15,flare:Math.max(.67,1.35-t*.06),turn:t?(e()-.5)*8:l*(4.55+e()*.85),bend:a?.65:t?(1.55+1.8*e())*l:.34+e()*.27,freq:t?1+Math.floor(e()*2):2,phase:e()*6,drop:t?308+e()*84:e(),wave:2.2+e()*2,color:t?1+Math.floor(5*e()):0,seed:e()*4294967295};if(t||ov(M,i),M.lanes=o?[-1,1]:M.spiral?[0,-M.spiral.side]:[-1,0,1],M.spacing=o||(t?11.8:7.65)+gt(M.seed)()*.68,M.launch=tv(M,n),M.launch.approach=Math.min(.94,1-M.launch.duration*rt(t+1)/M.length),t&&(M.mouths=iv(M,p,i,h)),M.routes=sv(M,i),!Au(M)){if(!t)M.spacing+=.8;else for(let I of M.lanes)I&&(M.routes[I].cx+=I*9);if(!Au(M)){M.spacing+=1.4;for(let I of M.lanes)I&&(M.routes[I].cx+=I*5)}for(;M.lanes.length>1&&!Au(M);){let I=M.lanes.find(Boolean);M.lanes.splice(M.lanes.indexOf(I),1),delete M.routes[I],t&&delete M.mouths[I]}}let b=gt(M.seed^3023672963),P=[0,1,2,3,4,5,6];M.colors={};for(let I of M.lanes)M.colors[I]=P.splice(Math.floor(b()*P.length),1)[0];return M}function ov(n,e){let t=gt(n.seed),i=["precipice","cascade","switchback","corkscrew","sinkhole","maelstrom"];if(n.start=i[Math.floor(t()*i.length)],n.drop=310+t()*114,n.crest=.115+.085*t(),n.color=Math.floor(t()*7),n.r=3.05+t()*.45,n.pattern=n.start==="cascade"?3:0,n.start==="switchback"&&(n.turn*=.82,n.bend=-Math.sign(n.turn)*3.3,n.freq=1,n.phase=0),n.start==="corkscrew"&&(n.rolls=Math.sign(n.turn),n.length=e*(5.4+t()*.8)),n.start==="sinkhole"||n.start==="maelstrom"){let r=e/(1.8+.35*t()),s=n.start==="maelstrom"?2:1,a=bt*r*s,o=e*(1.3+.5*t());n.spiral={radius:r,arc:a,entry:o,turns:s,side:Math.sign(n.turn),cross:!1,reverseGravity:!1},n.length=o+a+e*1.36,n.drop+=s*28}n.end=n.length}var lv=n=>Math.ceil(n/1.04),Eu=new WeakMap,Wf=new WeakMap;function Hn(n,e){let t=Wf.get(n);t||Wf.set(n,t=new Map);let i=n.routes[e],r=t.get(e);if(r&&r.spacing===n.spacing&&r.route===i&&r.cx===i?.cx)return r.rows;let s=Vn(n,e),a=n.end-s+(i?.arc??0),o=lv(a),l=[];for(let u=0;u<=o;u++){let p=zl(n,e,s-n.s+a*u/o),f=Aa(n,p,e),g=l.at(-1),m=g?Math.ceil(Math.abs(f.y-g.y)/3.5):1;for(let v=1;v<m;v++){let y=g.s+(p-g.s)*v/m,x=Aa(n,y,e);x.s=y,l.push(x)}f.s=p,l.push(f)}let c=l.length-1,h=rt(n.i);for(let u=0;u<=c;u++){let p=l[u],f=l[Math.max(0,u-1)],g=l[Math.min(c,u+1)],m=Math.atan2(g.y-f.y,Math.hypot(g.x-f.x,g.forward-f.forward)),v=n.i?we((p.s-n.s)/h,Cs,Cs+.36):1;p.pitch=i?.loop&&p.inKnot?0:v*m}function d(u,p){let g=Math.hypot(u.x-p.x,u.y-p.y,u.forward-p.forward)/(1.75*Math.max(u.r,p.r));u.pitch>0?u.pitch=Math.min(u.pitch,Math.max(0,p.pitch)+g):u.pitch<0&&(u.pitch=Math.max(u.pitch,Math.min(0,p.pitch)-g))}for(let u=1;u<=c;u++)d(l[u],l[u-1]);for(let u=c-1;u>=0;u--)d(l[u],l[u+1]);for(let u of l)Zf(u);return t.set(e,{rows:l,route:i,cx:i?.cx,spacing:n.spacing}),l}function Zf(n){n.arc+=Math.max(0,1.46-n.arc)*we(Math.abs(n.pitch),.25,1.24)}function Qe(n,e,t=0){n.i&&!n.routes[t]&&(t=n.lanes[0]);let i=Aa(n,e,t),r=Hn(n,t),s=0,a=r.length-1;for(;a-s>1;){let c=s+a>>1;r[c].s<e?s=c:a=c}let o=r[s],l=r[a];return i.pitch=o.pitch+(l.pitch-o.pitch)*Ce((e-o.s)/(l.s-o.s),0,1),Zf(i),i}function Pu(n){let e=wr(n)+.025,t=n.r*(1-Math.cos(n.arc))*.5+.16,i=St(n,0,t-.16),r=Ca(n,e,0),s=Ca(n,0,t),a=Math.abs(r.x)+Math.abs(s.x)+.095,o=Math.abs(r.y)+Math.abs(s.y)+.095,l=Math.abs(r.forward)+Math.abs(s.forward)+.095;return[i.x-a,i.x+a,i.y-o,i.y+o,i.forward-l,i.forward+l]}function Au(n){let e=new Map;for(let t of n.lanes){let i;for(let r of Hn(n,t)){let s=Pu(r);if(i){let a=[Math.min(i[0],s[0]),Math.max(i[1],s[1]),Math.min(i[2],s[2]),Math.max(i[3],s[3]),Math.min(i[4],s[4]),Math.max(i[5],s[5]),t];for(let o=Math.floor(a[4]/5);o<=Math.floor(a[5]/5);o++){e.has(o)||e.set(o,[]);let l=e.get(o);for(let c of l){if(c[6]===t)break;if(a[1]>=c[0]&&a[0]<=c[1]&&a[3]>=c[2]&&a[2]<=c[3]&&a[5]>=c[4]&&a[4]<=c[5])return!1}l.push(a)}}i=s}}return!0}function Ol(n){return Eu.has(n)||Eu.set(n,new Ul(n,Hn,St)),Eu.get(n)}var Tr=class{constructor(e,t=()=>{}){this.notify=t,this.seed=e>>>0,this.rng=gt(e),this.list=[],this.s=0,this.elapsed=this.budget=0,this.travel=0,this.invert=0,this.extend(),this.track=this.list[0],this.lane=0,this.x=this.y=this.offset=this.vx=this.vy=this.time=0,this.air=!1,this.v=this.waterSpeed=rt(0),this.steer=0,this.pitch=-.115,this.yaw=0,this.dead="",this.twist=0,this.outside=0,this.rescueView=0,this.recovery=null,this.crossing=null,this.wash=0,this.clearance=0,this.surfacePitch=0,this.heading=0,this.flight=!1,this.airTime=0,this.thrust=0,this.airForward=this.v,this.impact=0,this.roll=0}extend(){for(;!this.list.length||this.list.at(-1).end<this.s+440||this.list.length<6;)this.list.push(av(this.list.at(-1),this.rng))}takeoff(){this.vy=this.track.launch.lift-Ui*this.v,this.airForward=this.v,this.flight=this.air=!0,this.airTime=0,this.notify("launch")}die(e){this.dead=e,this.notify("death")}forecast(){let e=this.list[1],t;for(let i of e.lanes){let r=e.mouths[i],s=r.pitch-Ui,a=this.y-e.y-r.height+r.pitch*r.hit-s*(this.s-e.s),o=this.vy-s*this.v,l=Math.max(0,(o+Math.sqrt(Math.max(0,o*o+2*lt*a)))/lt),c,h,d,u,p;for(let v=0;v<5;v++)if(c=this.x+this.vx*(1-Math.exp(-3.1*l))/3.1,h=this.s-e.s+this.v*l+(this.airForward-this.v)*(1-Math.exp(-2*l))/2,u=Qe(e,e.s+h,i),d=u.x-c,p=u.y+Gn(u,d),v<4){let y=this.y+(this.vy-.5*lt*(l+.008333333333333333))*l-p;l=Math.max(0,l+y/Math.max(5,lt*l-this.vy+s*this.v))}let f=e.s+h>=r.start&&h<Cs*rt(e.i)&&this.y>=p-.4,g=f&&Math.abs(d)<wr(u)-.13,m=Math.abs(d)+(f?0:25);(!t||m<t.cost)&&(t={x:c,dist:h,t:l,lane:i,dx:d,y:p,aligned:g,cost:m})}return t}leaveRim(e){this.air=!0,this.outside=0,this.crossing={height:Gn(e,this.offset),up:5.6},this.notify("launch")}cross(e,t,i,r){let s=this.crossing;this.outside+=e;let a=this.steer*(this.steer*this.offset<0?10.5:8.5);this.vx+=(a-this.vx)*(1-Math.exp(-e*7)),this.vx-=r*Math.sin(i)*.42,this.offset+=this.vx*e,s.up-=lt*e,s.height+=s.up*e;let o=this.offset,l=Gn(t,o);return Math.abs(o)<=wr(t)&&s.up<0&&s.height<=l&&s.height>=l-.58?(this.crossing=null,this.outside=0,this.air=!1,this.vx*=this.vx*o<0?.67:.3,this.impact=Ce(-s.up/23,.23,.8),this.notify("land")):this.outside>=Qg&&s.height<-.6&&(s.missed=!0),t}detach(e,t,i=!1){this.recovery={reason:e,heading:t,crest:i,sin:Math.sin(t),cos:Math.cos(t),age:0},i&&(this.recovery.carryX=this.vx,this.recovery.carryZ=this.airForward),this.outside=0,this.crossing=null,this.flight=!1,this.air=!0,this.clearance=0,this.surfacePitch=0,this.invert=this.twist=0,this.terrain=this.cityLevel??Math.min(this.y-285,this.track.y-this.track.drop-180),this.checkRecovery()}fling(e,t,i){this.vy=(t.y-e.y)/i,this.airForward=(t.forward-e.forward)/i-this.vx*Math.sin(t.heading),this.vx=this.vx*Math.cos(t.heading)+(t.x-e.x)/i,this.airTime=0,this.y+=.05,this.freeAfter=this.s+9,this.detach("Missed the slide",t.heading,!0),this.notify("fling")}checkRecovery(){this.y>this.terrain&&this.list.slice(0,2).some(e=>Ol(e).reachable(this))||this.die(this.recovery.reason)}catchWater(e){let{section:t,lane:i,s:r,offset:s}=e,a=Qe(t,r,i),o=St(a,s,Gn(a,s)),l=!!this.recovery,c=Math.hypot(this.vx,this.vy,this.airForward),h=this.vx*Math.cos(a.heading)-this.airForward*Math.sin(a.heading);t!==this.track&&(this.list.shift(),this.track=t),this.s=r,this.waterSpeed=Math.max(rt(t.i),c*Math.abs(Math.sin(a.pitch))*.87),this.lane=i,this.offset=s,this.x=o.x,this.y=o.y,this.travel=o.forward,this.impact=l?Ce(-this.vy/37,.46,1.35):.43,this.vx=Ce((l?h:this.vx)*.14,-3.5,3.5),this.vy=this.airTime=this.outside=0,this.invert=a.invert,this.heading=a.heading,this.surfacePitch=a.pitch,this.twist=a.twist,l&&(this.clearance=.5,this.roll=-a.bank+a.twist),this.flight=this.air=!1,this.recovery=this.crossing=null,this.extend(),this.notify("land")}sweep(e,t,i){let r=Ol(this.track).sweep(e,t,null,i),s=this.list[1];return Math.max(e.forward,t.forward)>s.forward-rt(s.i)*.45-6&&(r=Ol(s).sweep(e,t,r,i)),r}coastHit(){let e={x:this.x,y:this.y,forward:this.travel};for(let t=1;e.y>this.terrain&&t<=90;t++){let i=Es(this,t*.08),r=this.sweep(e,i);if(r)return r;e=i}return null}bounce(){let e=this.recovery;e.carryX=e.carryZ=0,e.bounced=!0,e.crest=!1,this.airTime=0,this.impact=1.32,this.wash=1,this.notify("bounce")}fall(e){let t=this.recovery;this.wash*=Math.exp(-e*5);let i=Es(this,e,this.steer,this.thrust),r=this.sweep({x:this.x,y:this.y,forward:this.travel},i);if(r&&r.y>this.terrain){let a=Es(this,e*r.fraction,this.steer,this.thrust);if(!t.bounced&&Tu(this,r,a))return this.bounce();this.freeAfter=r.s+6,this.catchWater(r);return}if(t.crest){let a=Math.exp(-1.06*e);t.carryX*=a,t.carryZ*=a}this.x=i.x,this.y=i.y,this.travel=i.forward,this.vx=i.vx,this.vy=i.vy,this.airForward=i.airForward,this.airTime+=e,t.age+=e;let s=t.crest?Math.atan2(this.vy-17,Math.max(1.6,Math.hypot(this.vx,this.airForward)*.56)):-1.49;this.pitch+=Math.atan2(Math.sin(s-this.pitch),Math.cos(s-this.pitch))*(1-Math.exp(-e*8)),this.yaw+=Math.atan2(Math.sin(t.heading-this.yaw),Math.cos(t.heading-this.yaw))*(1-Math.exp(-e*7)),this.roll+=(-this.steer*.09-this.roll)*(1-Math.exp(-e*7)),(t.age>=.06||this.y<=this.terrain)&&(t.age=0,this.checkRecovery())}advance(e){if(!this.dead)for(this.budget+=e*$g(this.elapsed),this.elapsed+=e;this.budget>=1/120&&!this.dead;)this.budget-=1/120,this.tick(1/120)}tick(e){if(this.dead)return;if(this.time+=e,this.impact*=Math.exp(-e*6),this.rescueView+=((this.recovery?1:0)-this.rescueView)*(1-Math.exp(-e*9)),this.recovery)return this.fall(e);let t=this.track;if(this.v=rt(t.i+Ce((this.s-t.s)/t.length,0,1)),this.flight){this.airTime+=e,this.vx+=(this.steer*12.5-this.vx)*e*3.1,this.airForward+=(this.v+this.thrust*7-this.airForward)*e*2,this.travel+=e*this.airForward,this.s+=e*this.airForward,this.vy-=lt*e,this.y+=this.vy*e,this.x+=this.vx*e;let d=this.list[1],{lane:u}=Hf(d,this.x,this.s),p=Qe(d,this.s,u),f=this.x-p.x;if(this.vy<-86&&this.s>=Vn(d,u)-2&&this.s<d.s+rt(d.i)*Cs){let M=Ol(d).sweep({x:this.x-this.vx*e,y:this.y-this.vy*e,forward:this.travel-this.airForward*e},{x:this.x,y:this.y,forward:this.travel});if(M&&Tu(this,M,this))return this.detach("Missed the slide",0),this.bounce()}let g=wr(p),m=p.y+Gn(p,f),v=Math.abs(f)<=g,y=this.s>=Vn(d,u)&&this.s<=d.s+rt(d.i)*Cs,x=Qe(d,this.s-e*this.airForward,u),_=x.y+Gn(x,this.x-this.vx*e-x.x);if(this.vy<0&&y&&v&&this.y<=m&&this.y-this.vy*e>=_-.03)this.outside=0,this.offset=f,this.y=m,this.travel=p.forward,this.vx*=.14,this.lane=u,this.flight=this.air=!1,this.impact=Ce(-this.vy/34,.55,1.32),this.list.shift(),this.extend(),this.waterSpeed=this.v,this.track=t=d,this.invert=p.invert,this.notify("land");else if(this.vy<0&&(this.s>d.s+rt(d.i)*Cs||d.lanes.every(M=>{let b=Qe(d,this.s,M),P=Math.abs(b.x-this.x),I=P-wr(b);return I<=0?this.y<b.y-.68:this.y<=b.y+Gn(b,P)?!0:I>1&&this.y<b.y+b.r*.7}))){if(y&&!v&&Math.abs(f)-g<.14&&Math.abs(this.y-m)<.64){this.die("Clipped the rim");return}this.detach(this.s<Vn(d,u)?"Came up short":Math.abs(f)<p.r+1?"Clipped the rim":"Missed the slide",0);return}}else{let d=Qe(t,this.s,this.lane),u=Gf(this,e,d,Aa,lt);this.rateS=u/e;let p=Math.min(this.v,this.rateS*d.scale);this.s+=u;let f=Qe(t,this.s,this.lane);if(!this.crossing&&this.s>(this.freeAfter??0)&&Vf(this,f,d,e,Aa,lt))return this.s-=u,this.fling(d,f,e);let g=f.heading-d.heading,m=Math.atan2(Math.sin(g),Math.cos(g)),v=f.branch?f.inKnot||d.inKnot?0:(f.x-d.x)*.12*Math.cos(f.twist)*we((this.s-t.s)/this.v,2,2.45):t.spiral?0:t.rolls?Rs(t,this.s).x-Rs(t,this.s-u).x:f.x-d.x;if(this.crossing)this.offset-=v,f=this.cross(e,f,m,p);else{let _=this.steer*this.v*(t.spiral||f.inKnot&&!f.invert?.275:.335),M=m?Math.max(10.8,Math.abs(m)/e*4.9):Math.abs(_)<.01||_*this.vx<0?15:11;this.vx+=(_-this.vx)*(1-Math.exp(-M*e)),this.vx=this.vx*Math.cos(m)-p*Math.sin(Ce(m,-2.3*e,2.3*e));let b=wr(f);if(this.vx*this.offset>0){let P=we(Math.abs(this.offset)/b,.48,.96);this.vx*=Math.exp(-e*P*(Math.abs(this.steer)>.62?20:52))}this.offset+=this.vx*e-v,Math.abs(this.offset)>b&&this.leaveRim(f)}let y=this.crossing&&this.outside>0?{x:this.x,y:this.y,forward:this.travel}:null;this.invert=f.invert,this.twist=f.twist;let x=St(f,this.offset,this.crossing?.height??Gn(f,this.offset));if(this.x=x.x,this.y=x.y,this.travel=x.forward,y){let _=this.sweep(y,x,(M,b,P)=>M===t&&b===this.lane&&Math.abs(P-this.s)<4);if(_)return this.catchWater(_)}if(this.crossing?.missed){this.airForward=(f.forward-d.forward)/e-this.vx*Math.sin(f.heading),this.vx=this.vx*Math.cos(f.heading)+(f.x-d.x)/e,this.vy=(f.y-d.y)/e+this.crossing.up,this.detach("Over the edge",f.heading);return}this.s>=t.end&&(this.outside=0,this.crossing=null,this.takeoff())}let i=Qe(t,this.s,this.lane),r=Qe(t,Math.min(t.end,this.s+3/i.scale),this.lane),s=Math.max(.01,Math.min(3,(t.end-this.s)*i.scale)),a=i.inKnot&&i.invert>0?r.invert-.1:Ce(Math.atan((r.y-i.y)/s)-.1,-1.48,.86),o=i.heading+Math.atan2(this.vx,this.v)*.64,l=-Ce(this.offset,-3.6,3.6)*.1-(i.bank-i.twist)-this.steer*.075;if((i.branch||t.spiral)&&!this.flight&&(o+=Qe(t,Math.min(t.end,this.s+this.v*.235/i.scale),this.lane).heading-i.heading),i.twist&&(o*=Math.cos(this.twist)),this.flight){let d=this.list[1],u=Math.max(6,d.s-this.s+this.v*.65),p=Qe(d,Math.max(this.s,d.s+this.v*.54),Hf(d,this.x).lane),f=we(this.y-p.y,9,67);a=Ce(Math.atan2(p.y-this.y-2-9*f,u+f*38),-1.42,-.14),o=Ce(Math.atan2(d.x-this.x,u+f*82)*.58,-.34,.34),l=-this.vx*.018}this.surfacePitch=this.flight?0:i.pitch;let c=-1.34*Math.sin(this.surfacePitch)*Math.cos(i.twist);this.heading=i.heading,this.clearance+=(c-this.clearance)*(1-Math.exp(-e*24));let h=Math.atan2(Math.sin(a-this.pitch),Math.cos(a-this.pitch));this.wash=Math.max(this.wash*Math.exp(-e*4),this.flight?0:Ce(h*1.55,0,1)),this.pitch+=h*e*(this.flight?5:12),this.yaw+=Math.atan2(Math.sin(o-this.yaw),Math.cos(o-this.yaw))*e*9,this.roll+=(l-this.roll)*e*7}};function cv(){let e=gt(44),t=new Uint8Array(512*512*4),i=new Float32Array(512*512);for(let s=8;s<=256;s*=2){let a=Float32Array.from({length:s*s},e),o=(l,c)=>a[c%s*s+l%s];for(let l=0;l<512;l++)for(let c=0;c<512;c++){let h=c*s/512,d=l*s/512,u=h|0,p=d|0,f=h-u,g=d-p;f*=f*(3-2*f),g*=g*(3-2*g),i[l*512+c]+=((o(u,p)*(1-f)+o(u+1,p)*f)*(1-g)+(o(u,p+1)*(1-f)+o(u+1,p+1)*f)*g)*.4*(8/s)**.62}}for(let s=0;s<i.length;s++)t[s*4]=i[s]*255,t[s*4+1]=128+1200*(i[s]-i[(s+1)%i.length]),t[s*4+2]=128+1200*(i[s]-i[(s+512)%i.length]),t[s*4+3]=255;let r=new as(t,512,512);return r.wrapS=r.wrapT=Kr,r.generateMipmaps=!0,r.magFilter=pi,r.minFilter=vn,r.needsUpdate=!0,r}var Gl=`
uniform sampler2D coast;
uniform float dream,theme;
vec3 tintDistrict(vec3 c){
 if(theme==1.)return c*vec3(.52,.37,.82)+vec3(.06,.025,.12);
 if(theme==2.)return c*vec3(.51,1.06,.96)+vec3(.01,.04,.06);
 if(theme==3.)return mix(c,vec3(c.r,c.b,c.g),.65)*vec3(1.18,.84,1.15)+vec3(.12,.0,.03);
 return c;
}
vec3 sky(vec3 d){
  float x=atan(d.x,-d.z);
  float y=asin(clamp(d.y,-1.,1.));
  vec2 uv=vec2(.5+x*.38,min(.985,.596+max(0.,y)*.65));
  vec3 c=texture2D(coast,uv).rgb;
  c=mix(vec3(.8,.93,1.),c,smoothstep(.0,.115,y));
  c=mix(c,vec3(.025,.32,.72),smoothstep(.92,1.6,uv.y));
  c=mix(c,vec3(.10,.42,.53),smoothstep(.04,.64,-y));
  vec3 dusk=mix(c*vec3(1.08,.57,.94),vec3(1.,.64,.51),.67*exp(-abs(y)*3.));
  vec3 base=mix(c,dusk,dream);
  if(theme==1.){
    vec2 grid=floor(vec2(x,y)*460.);
    float star=step(.997,fract(sin(dot(grid,vec2(12.31,51.1)))*4375.8));
    float sun=length(vec2(x-.25,y-.22));
    return mix(mix(vec3(.96,.21,.62),vec3(.045,.03,.24),smoothstep(0.,.48,abs(y)))+star*smoothstep(.24,.45,y),
       vec3(1.,.8,.37),1.-smoothstep(.145,.15,sun));
  }
  if(theme==2.)return mix(vec3(.04,.72,.8),base*vec3(.35,1.,.87),.73);
  if(theme==3.)return mix(base.brg,vec3(1.,.55,.78),.42);
  return base;
}`;function Jf(n){let e=new pr().load("assets/coast.png");e.wrapS=e.wrapT=Qr;let t={coast:{value:e},noiseTex:{value:cv()},clock:{value:0},wash:{value:0},rescue:{value:0},bodyPoint:{value:new A(0,9999,0)},dream:{value:0},theme:{value:0}},i=new $e(new Qt(600,48,32),new ot({side:Jt,depthWrite:!1,uniforms:t,vertexShader:`varying vec3 dir;
      void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:Gl+"varying vec3 dir;void main(){gl_FragColor=vec4(sky(normalize(dir)),1.);}"}));i.renderOrder=-10,n.add(i);let r=new ot({side:_t,uniforms:t,vertexShader:`
    uniform float clock;
    attribute vec3 tint;
    varying vec3 P,N,C;
    varying vec2 U;
    void main(){
      N=normal;P=(modelMatrix*vec4(position,1.)).xyz;C=tint;U=uv;
      // A shallow, convex film rides on the wet part of the trough.
      float stream=1.-smoothstep(.08,.46,abs(uv.x));
      float crest=.058+.021*sin(uv.y*1.47-8.4*clock+uv.x*9.)
           +.012*sin(uv.y*.81-5.4*clock-uv.x*18.);
      P+=N*stream*crest;
      gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
    }`,fragmentShader:Gl+`
    varying vec3 P,N,C;
    varying vec2 U;
    uniform sampler2D noiseTex;
    uniform float clock,wash,rescue;
    uniform vec3 bodyPoint;

    void main(){

      vec3 n=normalize(N);
      vec3 eye=normalize(cameraPosition-P);
      float dist=distance(cameraPosition,P);
      float edge=abs(U.x);
      float rim=step(1.01,edge);
      float far=smoothstep(7.,42.,dist);
      // Advect long ripples and short breaking crests at different rates.
      vec2 uv=vec2(U.x*1.25,U.y*.077-clock*.53);
      float current=texture2D(noiseTex,uv*vec2(.36,.69)+clock*.035).r-.46;
      uv.x+=current*.14;
      vec3 a=texture2D(noiseTex,uv).rgb;
      vec3 b=texture2D(noiseTex,uv*vec2(2.8,3.5)+vec2(clock*.15,clock*.32)).rgb;
      float h=a.r*.55+b.r*.45;
      // Sunlight concentrates where the two moving wave trains meet.
      float caustic=pow(max(0.,1.-abs(a.r+b.r-1.02)),19.);
      float breaker=smoothstep(.5,.76,a.r*.52+b.r*.48+current*.3);
      float surge=wash*(1.-smoothstep(1.,6.,dist));
      float bank=edge+.36*current+.18*(h-.5)-.13*surge;
      float water=(1.-smoothstep(.27,.58,bank))*(1.-rim);
      float foam=water*smoothstep(.24,.44,bank);
      vec2 rip=(a.gb-.5)+(b.gb-.5)*.62;
      vec3 tangent=normalize(cross(n,abs(n.x)<.95?vec3(1.,0.,0.):vec3(0.,1.,0.)));
      n=normalize(n+(tangent*rip.y+cross(n,tangent)*rip.x)*(.011+water*.66)*(1.-far));
      vec3 sun=normalize(vec3(-.62,.91,-.38));
      float light=max(0.,dot(n,sun));
      vec3 reflected=reflect(-eye,n);
      vec3 env=sky(reflected);
      float fresnel=pow(1.-min(1.,abs(dot(n,eye))),3.);
      float glint=max(0.,dot(sun,reflected));
      vec3 col=C*(vec3(.57,.62,.75)+vec3(.69,.58,.49)*light);
      col*=1.-.13*exp(-pow(abs(edge-.35)*4.,2.));
      col+=vec3(.03,.11,.17)*max(n.y,0.);
      // Sky light scattered through a thin, turbulent film above the fiberglass.
      vec3 pool=mix(col*vec3(.61,.84,.96),vec3(.024,.48,.69),.38);
      pool+=vec3(.19,.29,.3)*caustic*light*(1.-far);
      pool=mix(pool,env,.25*fresnel+.09);
      pool+=vec3(.08,.23,.26)*smoothstep(.38,.68,h);
      col=mix(col,pool,water);
      float race=texture2D(noiseTex,uv*vec2(4.3,.86)+vec2(rip.y*.11,clock*.25)).r;
      float streak=texture2D(noiseTex,uv*vec2(4.7,.7)+vec2(0.,-clock*.61)).r;
      float bubbles=smoothstep(.50,.79,h*.37+race*.27+streak*.36+abs(rip.y)*.27+.14*surge);
      col=mix(col,vec3(.93,.99,1.),water*clamp(.72*bubbles+.36*breaker,0.,1.));
      float seam=abs(fract(U.y*.25+.5)-.5);
      float width=.0016+fwidth(U.y)*.12;
      col*=1.-.32*(1.-smoothstep(.0,width,seam))*(1.-water)*(1.-far*.88);
      col+=.13*exp(-abs(seam-.004)*500.)*(1.-water)*(1.-far);
      col=mix(col,env,(.04+.36*fresnel+.06*water)*(1.-far*.63));
      col+=vec3(.74,.96,1.)*(pow(glint,18.)*.24+pow(glint,170.)*1.35);
      col+=vec3(.64,.88,1.)*water*(.25*pow(abs(rip.x)+abs(rip.y),1.4)
        +.26*smoothstep(.13,.29,rip.x+rip.y)+.18*pow(1.-abs(h-.57),47.));
      col=mix(col,vec3(.87,1.,1.),foam*smoothstep(.37,.68,h)*.93);
      // Damp fiberglass near the waterline picks up thin reflected highlights.
      float sheen=pow(max(0.,1.-abs(bank-.43)),24.);
      col+=vec3(.28,.38,.42)*sheen*(.24+fresnel)*(1.-rim);
      col*=1.-.14*smoothstep(.38,.92,edge)*(1.-rim);
      float gleam=smoothstep(.45,1.,edge)*(1.-smoothstep(.98,1.10,edge));
      col+=gleam*pow(fresnel,2.)*vec3(.32,.34,.37);
      col+=vec3(.18,.19,.15)*rim*min(1.,C.r+C.g+C.b)*max(0.,n.y);
      // Glossy gelcoat curves up into the rolled edge. The broad sky
      // reflection and the lip remain visible while looking down a shaft.
      float wall=smoothstep(.38,.98,edge)*(1.-smoothstep(1.09,1.2,edge));
      float shine=exp(-pow(abs(edge-.79)*8.,2.));
      col*=1.-.21*wall;
      col+=vec3(.64,.81,1.)*(.19*shine+.28*wall*wall)*(1.-far);
      float trim=smoothstep(.93,.956,edge)*(1.-smoothstep(.974,1.,edge));
      col=mix(col,vec3(.9,.98,1.),trim*.62*(1.-far));
      // Sun shadow from the rider projects onto the curved wet trough.
      vec3 shadowRay=P-bodyPoint;
      vec2 footprint=shadowRay.xz-sun.xz*shadowRay.y/sun.y;
      col*=1.-.48*exp(-dot(footprint,footprint)*3.)*(1.-smoothstep(.4,3.5,abs(shadowRay.y)));
      vec3 q=P-cameraPosition;
      vec2 projected=q.xz-sun.xz*q.y/sun.y;
      float head=1.-smoothstep(.15,.24,length(projected));
      float body=1.-smoothstep(.28,.42,length((projected+vec2(.29,.23))*vec2(1.,.69)));
      col*=1.-vec3(.37,.29,.22)*max(head,body)*smoothstep(.1,.6,-q.y)*(1.-smoothstep(2.,3.,dist));
      col=mix(col,col*vec3(1.,.82,.94)+vec3(.08,.02,.06),dream);
      float alpha=1.;
      if(edge>1.9){
        // Transparent depth fade prevents the back of the streaming window
        // from cutting into the skyline when the camera looks behind.
        alpha=1.-smoothstep(170.,302.,dist);
        if(alpha<.001)discard;
        col=mix(col,vec3(.69,.87,.98),.72*smoothstep(36.,315.,dist));
      }else col=mix(col,vec3(.69,.87,.98),smoothstep(36.,510.,dist)*.82);
      // Reduce the contrast of decorative pipes while the rider is
      // looking straight down for a rideable surface.
      if(edge>1.27)col=mix(col,vec3(.58,.74,.83),.78*rescue);
      else col+=rescue*gleam*.32;
      gl_FragColor=vec4(col,alpha);
    }`});return{uniforms:t,dome:i,pipe:r}}function Kf(n,e=!1){return new ot({uniforms:n,defines:e?{NO_SHADOW:1}:{},vertexShader:`
 attribute vec2 finish;
 varying vec3 P,N,C,L,S;
 varying vec2 F;
 varying vec4 shadowCoord;
 uniform mat4 sunMatrix;
 void main(){
   P=(instanceMatrix*vec4(position,1.)).xyz;
   N=normalize(mat3(instanceMatrix)*(normal/vec3(dot(instanceMatrix[0].xyz,instanceMatrix[0].xyz),
       dot(instanceMatrix[1].xyz,instanceMatrix[1].xyz),dot(instanceMatrix[2].xyz,instanceMatrix[2].xyz))));
   S=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
   L=position*S; C=instanceColor; F=finish;

   shadowCoord=sunMatrix*vec4(P,1.);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);
   // Ocean vertices move with the camera once. Sample waves in world space.
   if(F.x==7.)P.z+=modelMatrix[3].z;
 }`,fragmentShader:Gl+`
 varying vec3 P,N,C,L,S;
 varying vec2 F;
 varying vec4 shadowCoord;
 uniform float datum,clock;
 uniform vec3 impact;
 uniform sampler2D noiseTex,shadowDepth;
 uniform vec2 texel;
 float hash(vec2 p){
   vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
   q+=dot(q,q.yzx+33.33);
   return fract((q.x+q.y)*q.z);
 }
 float shadow(){
   #ifdef NO_SHADOW
   // Contact shade at the feet of towers on devices without a depth map.
   return .68+.32*smoothstep(.0,22.,P.y);
   #else
   vec3 uv=shadowCoord.xyz*.5+.5;
   float weight=1.-smoothstep(.39,.50,max(abs(uv.x-.5),abs(uv.y-.5)));
   if(weight==0.||uv.z>=1.||uv.z<=0.)return 1.;
   float shade=0.;
   for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){
     shade+=step(uv.z-.00052,texture2D(shadowDepth,uv.xy+vec2(float(x),float(y))*texel).x);
   }
   return mix(1.,shade/9.,weight);
   #endif
 }
 float line(float q,float w){
   float aa=min(.24,max(fwidth(q)*.52,.0005));
   return 1.-smoothstep(w-aa,w+aa,abs(fract(q+.5)-.5));
 }
 void main(){
   vec3 n=normalize(N), col=C;
   vec3 eye=cameraPosition-vec3(0.,datum,0.)-P;
   float dist=length(eye);
   eye/=dist;
   vec3 sun=normalize(vec3(-.62,.91,-.38));
   float sunlit=shadow();
   float key=max(0.,dot(n,sun));
   float ambient=.59+.13*n.y;
   float id=F.x,seed=F.y;
   float shiny=0.;
   vec2 horizontal=P.xz;
   vec2 uv=abs(n.y)>.65?P.xz:vec2(abs(n.x)>.6?P.z:P.x,P.y);
   vec3 R=reflect(-eye,n);
   float noise=texture2D(noiseTex,uv*.14).r-.48;
   float grain=texture2D(noiseTex,uv*1.74).r-.48;
   if(id>.5&&id<3.5&&abs(n.y)<.7){
     // Recessed windows with slab edges, interior curtains and reflected skyline.
     float along=abs(n.x)>.6?L.z:L.x;
     float width=abs(n.x)>.6?S.z:S.x;
     float bay=id<1.5?1.55:2.35;
     vec2 b=vec2((along+width*.5)*max(1.,floor(width/bay))/width,
       (L.y+S.y*.5)*max(1.,floor(S.y/3.32))/S.y);
     vec2 pane=fract(b);
     float curtain=hash(floor(b)+seed*48.);
     float level=hash(vec2(seed,floor(b.y)));
     float edge=line(b.x,.022);
     float slab=line(b.y,id<1.5?.041:.085);
     float inset=1.-smoothstep(.04,.23,pane.y);
     float vane=step(.57,curtain)*(.12+line(uv.y*8.,.36)*.09)*step(.39,pane.y);
     // Slight differences in glass alignment break up the reflected sky.
     float refX=atan(R.x,R.z)+seed*.16+.018*(curtain-.5);
     float skyline=.07+.38*hash(vec2(floor(refX*14.),1.));
     vec3 reflection=mix(vec3(.105,.218,.286)+.08*line(refX*81.,.15),sky(R),smoothstep(skyline-.018,skyline+.018,R.y));
     vec3 glass=C*(.55+curtain*.29+.12*level)+reflection*.29+vane;
     glass*=1.-.28*inset;
     if(id>1.5){
       float lip=line(b.y-.17,.018);
       glass=mix(glass,vec3(.50,.69,.73),.42*step(pane.y,.17));
       glass+=.3*lip;
       edge=max(edge,line(b.x*.25,.029));
       glass*=.77+.23*smoothstep(.0,.66,1.-pane.y);
     }
     if(id>2.5)edge=max(edge,line(b.x,.137));
     vec3 structure=id<1.5?vec3(.58,.68,.73):vec3(.97,.95,.88);
     col=mix(glass,structure,max(edge*.91,slab));
     float shade=step(.68,seed)*smoothstep(.38,.49,abs(along/width));
     col=mix(col,structure*.93,shade);
     shiny=.83*(1.-max(edge,slab));
     col=mix(col,C*.74+vec3(.16,.16,.17),.58*smoothstep(310.,700.,dist));
     col*=.74+.26*smoothstep(0.,14.,P.y);
   }else if(id==4.){
     // Roads. Markings remain locked to each road segment.
     vec2 q=seed<.5?L.xz:L.zx;
     float curb=seed<.5?S.x*.5:S.z*.5;
     float axis=abs(q.x);
     float divider=1.-smoothstep(.048,.092,abs(axis-.125));
     float lane=(1.-smoothstep(.047,.092,abs(axis-curb*.51)))*step(.5,fract((q.y+15.)/5.));
     col+=noise*.13+grain*.27-.05*line((q.x+.95)*.49,.125);
     col=mix(col,vec3(.87,.84,.73),max(lane,step(curb-.19,axis)));
     col=mix(col,vec3(.99,.77,.31),divider);
     if(seed<.5&&abs(q.y)>S.z*.5-3.)col=mix(col,vec3(.92,.9,.80),line(q.x*.86,.28));
     shiny=.07;
   }else if(id==5.||id==6.){
     vec2 tile=uv*(id==5.?1.1:.44);
     col+=.105*(hash(floor(tile))-.5)+noise*.18+grain*.16;
     col*=1.-.38*max(line(tile.x,.009),line(tile.y,.009))*(1.-smoothstep(7.,42.,dist));
     vec2 border=S.xz*.5-abs(L.xz);
     col*=.80+.2*smoothstep(.0,1.3,min(border.x,border.y));
   }else if(id==7.){
     // Open bay, with long wind waves over small moving capillary ripples.
     vec2 ripple=texture2D(noiseTex,P.xz*.041+clock*.018).gb+texture2D(noiseTex,P.xz*.009-clock*.013).gb-1.;
     vec3 waterN=normalize(vec3(ripple.x,.81,ripple.y));
     vec3 V=reflect(-eye,waterN);
     float fres=pow(1.-clamp(dot(waterN,eye),0.,1.),4.);
     float swell=texture2D(noiseTex,P.xz*.003+vec2(clock*.004,0.)).r;
     vec3 lagoon=mix(vec3(.025,.29,.43),vec3(.06,.74,.74),smoothstep(.27,.71,swell));
     col=mix(lagoon+noise*.09,sky(V),.13+.68*fres);
     col+=1.45*pow(max(0.,dot(sun,V)),110.);
     col+=.38*pow(max(0.,dot(sun,V)),17.);
     col+=vec3(.29,.51,.51)*smoothstep(.58,.74,grain+.38+noise*.45);
     col+=.16*pow(abs(ripple.x)+abs(ripple.y),1.7);
   }else if(id==12.){
     vec2 ripples=texture2D(noiseTex,uv*.083+clock*.037).gb-.5;
     col+=vec3(.44,.63,.69)*abs(ripples.x+ripples.y);
     col=mix(col,sky(R),.18);
   }else if(id==8.){
     col+=.13*noise+.24*grain;col*=.66+.34*smoothstep(.0,2.,P.y);
   }else if(id==9.){
     col*=.72+.29*line(uv.y*3.,.24);shiny=.28;
   }else if(id==10.){
     // Painted landing circles on the roofs of service towers.
     vec2 q=L.xz/min(S.x,S.z);
     float ring=1.-smoothstep(.009,.02,abs(length(q)-.37));
     float H=max(step(abs(abs(q.x)-.108),.025)*step(abs(q.y),.164),step(abs(q.y),.025)*step(abs(q.x),.108));
     col=mix(col,vec3(1.,.85,.38),max(ring,H));
   }else{
     col+=.12*noise+.07*grain;
     if(id==11.)shiny=.82;
   }
   col*=ambient*vec3(.89,.965,1.055)+vec3(.61,.53,.38)*key*sunlit;
   col+=shiny*sunlit*pow(max(0.,dot(R,sun)),145.)*1.25;
   col*=1.-.38*exp(-dot(P.xz-impact.xz,P.xz-impact.xz)*1.6)*exp(-abs(P.y-impact.y));
   col=mix(col,col*vec3(1.,.81,.86)+vec3(.09,.015,.045),dream);
   vec3 air=mix(vec3(.72,.875,.97),vec3(.96,.77,.74),dream);
   float haze=1.-exp(-dist*.00065);
   col=mix(col,air,max(haze,smoothstep(650.,1120.,dist)));
   if(dist>870.)col=mix(col,sky(-eye),smoothstep(870.,1240.,dist));
   gl_FragColor=vec4(tintDistrict(col),1.);
 }`})}var xn=84,hv=[2713470,5343642,2187904,5410718,3166576,4496554,7575464],uv=[16052193,15263964,13291474,14537924,15134193],dv=[15921906,2109506,7543841,14538956,16759588,3165562,3882048],Iu=A,pv=[new Lt,new Zt(.5,.5,1,12),new Qt(.5,7,5)],Er=14868178,Vl=class{constructor(e,t,i=!0){this.index=t,this.solids=[],this.batches=[[],[],[]];let r=gt((e^Math.imul(2654435761,t))>>>0),s=-t*xn,a=gt(e^188979881),o=(a()-.5)*42,l=(a()-.5)*xn,c=f=>f[Math.floor(r()*f.length)],h=(f,g,m,v,y,x,_,M=0,b=0,P="",I=0,w=0,L=0)=>{f+=o,m+=l,this.batches[I].push({x:f,y:g,z:m,w:v,h:y,d:x,c:_,kind:M,variant:b,angle:w,tilt:L}),P&&this.solids.push({x:f,z:m,rx:v*.5,rz:x*.5,top:g+y*.5,shape:I,kind:P})},d=(f,g,m,v,y,x,_=!1)=>{let M=1+Math.floor(r()*3),b=c(hv),P=c(uv),I=r(),w=_?1:0,L=y>93&&r()<.69?3:1;for(let N=0;N<L;N++){let D=N*y/L,G=(N+1)*y/L;if(h(f,(D+G)*.5,g,m,G-D,v,b,M,I,"roof",w),h(f,G-.28,g,m+.48,.65,v+.48,P,0,0,"roof",w),x&&!_)for(let U of[-1,1]){for(let V of[-1,1])h(f+U*(m*.5-.19),(G+D)*.5,g+V*(v*.5-.19),.75,G-D,.75,P);y>42&&h(f+U*m*.5,(G+D)*.5,g,.58,G-D,1.6,P)}if(x&&y>32&&I>.49)for(let U=D+3.3;U<G-.5;U+=6.6)h(f,U,g,m+.78,.31,v+.78,P,0,0,"",w);N+1<L&&(m*=.85,v*=.84)}if(h(f,y+.08,g,m,.12,v,11974839,6,0,"roof",w),y>88&&I>.37&&(h(f,y+2.3,g,m*.78,4.5,v*.78,11057343,9,0,"crown",w),h(f,y+4.6,g,m*.8,.23,v*.8,P,0,0,"crown",w),h(f+m*.24,y+11.1,g-v*.25,.28,20,.28,15854310)),x){if(!_)for(let N of[-1,1])h(f+N*m*.5,y+.39,g,.19,.82,v,Er,0,0,"parapet"),h(f,y+.39,g+N*v*.5,m,.82,.19,Er,0,0,"parapet");if(I>.28&&I<.45&&!_&&m>14){h(f,y+.14,g,m*.91,.22,v*.9,7701851,8,0,"terrace");for(let N=-1;N<=1;N++)for(let D=-1;D<=1;D++){let G=f+m*.24*D,U=g+v*.24*N;h(G,y+.73,U,m*.224,.13,v*.175,2308166,0,0,"solar panel",0,0,.16),h(G,y+.74,U,.065,.17,v*.176,12895935,0,0,"",0,0,.16)}}else if(I<.26&&!_&&y<90){h(f,y+.23,g,m*.79,.25,v*.51,15724e3,0,0,"pool surround"),h(f,y+.37,g,m*.73,.06,v*.44,498618,12,0,"pool");for(let N of[-1,1])for(let D=-1;D<=1;D++)h(f+D*m*.23,y+.38,g+N*v*.34,1.85,.33,.79,16446169,0,0,"lounger")}else if(I>.79&&m>13){let N=Math.min(m,v)*.85;h(f,y+.2,g,N,.16,N,5398111,10,0,"helipad")}else{h(f-m*.2,y+1.49,g-v*.2,m*.28,2.87,v*.31,P,9,0,"plant room");for(let N=0;N<4;N++){let D=f+m*.26,G=g+v*(N*.135-.26);h(D,y+.71,G,2.65,1.16,1.6,12041664,9,0,"vent"),h(D,y+1.31,G,2.29,.072,1.21,3822178,0,0,"vent")}}y>92&&(h(f,y+2.55,g,m*.44,5,v*.5,12438735,9,0,"spire",w),h(f,y+9,g,.4,18,.4,Er),h(f,y+20,g,.13,11,.13,11318466))}},u=(f,g,m)=>{let v=m*6.7;h(f,v*.5,g,.29,v,.29,9139288,9,0,"",1);for(let y=0;y<9;y++){let x=y*2.4+f,_=m*(.9+y*.092);h(f+Math.sin(x)*_,v+.69-y*.18,g+Math.cos(x)*_,.78*m,.32,_*2.42,[6324534,4288314,6655282,3367735][y%4],8,0,"",2,x,(y-3)*.135)}},p=(f,g)=>{let m=c(dv);h(f,.56,g,1.92,.77,4.48,m,11,0,"car"),h(f,1.17,g,1.65,.55,2.56,2112075,11,0,"car"),h(f,1.47,g,1.61,.12,2.17,m,11,0,"car");for(let v of[-1,1]){h(f+v*.59,.71,g+2.25,.56,.17,.089,12787221);for(let y of[-1,1])h(f+v*.92,.33,g+y*1.38,.19,.71,.71,1844266)}};h(0,-3.05,s,144,6,xn,10593439,6,0,"foundation"),h(0,-.16,s,144,.32,14,5068121,4,1,"cross street");for(let f of[-1,1]){let g=s+f*24.5;h(0,-.16,g,16,.32,35,5002589,4,0,"boulevard"),h(40,.015,g,64,.35,35,13816004,5,0,"pavement"),h(-40,.015,g,64,.35,35,14539471,5,0,"pavement");for(let m of[-1,1]){let v=r()<.26,y=10+r()**1.47*72;if(v){if(h(m*27,.21,g,27,.18,24,7971404,8,0,"garden"),h(m*27,.31,g,28,.08,3.2,Er,5,0,"garden path"),i)for(let x=0;x<8;x++){let _=m*(16+x%4*7),M=g+(x<4?1:-1)*7;u(_,M,.82),h(_,.74,M,3.6,1.04,3.6,4746294,8,0,"hedge",2)}}else d(m*(25+r()*4),g,17+r()*9,17+r()*8,y,i);if(d(m*56,g,17+r()*6,19+r()*8,18+r()**2*86,i,r()>.67),i){for(let x=-1;x<2;x++)u(m*10.1,g+x*10.4,.75+.48*r()),r()>.44&&p(m*6.45,g+x*9.33);h(m*8.46,4.6,g+6,.16,9,.16,4611686),h(m*7.46,9.08,g+6,2.3,.18,.28,5464684),h(m*6.2,9.04,g+6,1.05,.27,.58,10265511),h(m*32,.66,g+f*13.7,32,.94,1.22,5075240,8,0,"hedge")}else for(let x=-1;x<2;x++)r(),r()>.44&&r()}}for(let f of[-1,1]){let g=f*(110+Math.floor(1.85+1.7*Math.sin(t*.6+f))*14),m=Math.abs(g)-72;if(t%3===0){h((72+m/2)*f,-.51,s,m,1,13,6845049,4,1,"bridge");for(let y of[-1,1]){h((72+m/2)*f,.32,s+y*6.4,m,.75,.25,Er);for(let x of[.22,.78]){let _=f*(72+x*m);h(_,4.2,s+y*6.28,.83,9.3,.85,15920864),h(_,-2,s+y*5,2.2,3,2.2,11906466);for(let M of[-1,1]){let b=m*(M===y?.2:.16);h(_+M*b*.5,4.45,s+y*6.22,.12,Math.hypot(8.25,b),.12,Er,0,0,"",0,Math.PI/2,-Math.atan2(M*b,8.25))}}}}if(!i)for(let y=0;y<15;y++)r();if(i)for(let y=0;y<7;y++){let x=s+(y-3)*11;h(f*69,.3,x,4.1,.31,9.4,6719559,8),u(f*69,x,.7+.39*r()),y%2===0&&h(f*74,-.93,x,8.8,.74,1.55,11834487)}if(i)for(let y=0;y<4;y++){let x=f*(85+(m-20)*r()),_=s+(y<2?-1:1)*(14+r()*22);h(x,-1.8,_,3.3,1.56,8.65,15986663),h(x,-.5,_,2.96,1.14,4.69,2838118),h(x,.16,_,3,.3,5,Er)}if(h(g+f*485,-3.5,s,970,7,xn,12762032,5,0,"quay"),h(g+f*9,.05,s,10,.12,xn,4671819,4,0,"quayside road"),i)for(let y=-4;y<=4;y++)u(g+f*2,s+y*9,1.12);for(let y=0;y<10;y++){let x=g+f*(36+y*91);h(x,-.21,s,82,.53,15,6779513,4,1);for(let _=0;_<2;_++){let M=.5+.5*Math.sin(t*.52+y*1.85+f*1.4),b=y===0?46+(60+M*95)*r():13+(53+M*214)*r()**1.53,P=24+r()*18;d(x+r()*25-12,s+(_?1:-1)*22,P,20+r()*14,b,y<2&&i,y<3&&r()>.68)}}}}bake(e){let t=new it,i=new wt,r=new xe;return this.batches.forEach((s,a)=>{if(!s.length)return;let o=pv[a].clone(),l=new un(o,e,s.length),c=new Float32Array(s.length*2);s.forEach((h,d)=>{i.position.set(h.x,h.y,h.z),i.scale.set(h.w,h.h,h.d),i.rotation.set(h.tilt,h.angle,0,"YXZ"),i.updateMatrix(),l.setMatrixAt(d,i.matrix),l.setColorAt(d,r.setHex(h.c).convertLinearToSRGB()),c[2*d]=h.kind,c[2*d+1]=h.variant}),o.setAttribute("finish",new Ai(c,2)),t.add(l)}),this.batches=null,this.group=t,t}};function Hl(n,e,t){let i=n.track,r=Ce((n.s-i.s)/i.length,0,1),s=i.y-(i.length*Ui+i.drop)*r-(395+(i.i?0:Math.max(0,i.drop-144)*(1-r)))-Math.max(0,n.s-i.end)*(n.list[1].fall/n.list[1].gap+Ui);if(t==null||n.s<e)return s;let a=Ce(n.s-(e??0),0,n.cityLevel==null?1/0:1.25);return t+(s-t)*(1-Math.exp(-a/28))}var Ps=class{constructor(e,t,i,r=!1){if(this.compact=r,this.root=new it,this.rows=new Map,this.datum=-225,!e)return;this.scene=e,e.add(this.root),this.renderer=i,this.uniforms=t;let s=innerWidth<650?1024:2048;r||(this.map=new $t(s,s,{depthTexture:new lr(s,s)})),this.sun=new fn(-185,185,185,-185,1,810),this.depth=new us,this.sunPass=new oi,this.sunPass.overrideMaterial=this.depth,Object.assign(t,{shadowDepth:{value:this.map?.depthTexture??null},sunMatrix:{value:new Se},texel:{value:new ee(1/s,1/s)},datum:{value:this.datum},impact:{value:new Iu(0,1e4,0)}}),this.material=Kf(t,r);let a=new un(new Lt,this.material,1);a.setMatrixAt(0,new Se().makeScale(3200,.1,3400)),a.setColorAt(0,new xe(42177).convertLinearToSRGB()),a.geometry.setAttribute("finish",new Ai(new Float32Array([7,0]),2)),this.water=a,e.add(a)}simplify(){this.material.dispose(),this.material=new ur({color:11977680}),this.root.traverse(e=>{e.isMesh&&(e.material=this.material)}),this.water.material=this.material,this.map?.dispose(),this.map=null}rebuildShadow(e){let t=new Iu(0,26,-e*xn-28);this.sun.position.copy(t).addScaledVector(new Iu(-.62,.91,-.38),355),this.sun.lookAt(t),this.sun.updateMatrixWorld(),this.uniforms.sunMatrix.value.multiplyMatrices(this.sun.projectionMatrix,this.sun.matrixWorldInverse),this.sunPass.add(this.root),this.root.position.y=0;let i=this.renderer.getRenderTarget();this.renderer.setRenderTarget(this.map),this.renderer.clear(),this.renderer.render(this.sunPass,this.sun),this.renderer.setRenderTarget(i),this.scene.add(this.root)}update(e){if(e.dead)return;let t=e.travel??e.s,i=Math.round(t/xn);this.datum=e.cityLevel??Hl(e,this.lastS,this.seed===e.seed?this.datum:null),this.lastS=e.s;let r=this.compact?4:6,s=this.compact?9:15,a=this.compact?3:5;if(i!==this.index||this.seed!==e.seed){for(let[o,l]of this.rows)(o<i-r||o>i+s||this.seed!==e.seed||!l.rich&&Math.abs(i-o)<=a)&&(l.group&&(this.root.remove(l.group),l.group.children.forEach(c=>{c.geometry.dispose(),c.dispose()})),this.rows.delete(o));this.seed=e.seed,this.index=i;for(let o=i-r;o<=i+s;o++){if(this.rows.has(o))continue;let l=Math.abs(o-i)<=a,c=new Vl(this.seed,o,l);c.rich=l,this.material&&this.root.add(c.bake(this.material)),this.rows.set(o,c)}this.map&&this.rebuildShadow(i)}this.renderer&&(this.root.position.y=this.datum,this.water.position.set(0,this.datum-2,-t),this.uniforms.datum.value=this.datum,this.uniforms.impact.value.set(0,1e4,0))}recoverySurface(e){let t=Math.round(e.travel/xn);if(this.index!==t||this.seed!==e.seed){this.seed!==e.seed&&this.rows.clear(),this.index=t,this.seed=e.seed;for(let i of this.rows.keys())Math.abs(i-t)>1&&this.rows.delete(i);for(let i=t-1;i<=t+1;i++)this.rows.has(i)||this.rows.set(i,{solids:new Vl(e.seed,i,!0).solids})}return this.datum=e.cityLevel,this.surface(e.x,-e.travel)}surface(e,t,i=1/0){let r=Math.round(-t/xn),s=-2+.05,a="bay";for(let o=r-1;o<=r+1;o++)for(let l of this.rows.get(o)?.solids||[])if(l.top+this.datum<=i&&l.top>s&&Math.abs(l.x-e)<=l.rx&&Math.abs(l.z-t)<=l.rz){if(l.shape){let c=(l.x-e)/l.rx,h=(l.z-t)/l.rz;if(c*c+h*h>1)continue}s=l.top,a=l.kind}return{y:s+this.datum,kind:a}}};var $f={dash:[0,.035,0],bow:[0,.18,.28,.18,0],wave:[0,.22,.14,-.14,-.22,0],sweep:[-.32,-.16,0,.16,.32],bank:[.08,.24,.42,.57,.7],single:[.16],jewel:[.68]},fv=["dash","dash","bow","wave"],mv=["dash","bow","wave","sweep","bank","bank","single","jewel"],Du=3;function Qf(n,e=!1){let t=n.track,i=[],r=rt(t.i+.5);for(let s of t.lanes){let a=gt(t.seed^Math.imul(s+2,2135587861)),o=(t.length+(t.routes[s]?.arc||0))/r-.25,l=(t.i?1.5:.56)+.22*a(),c,h=Hn(t,s),d=1,u,p=(f,g,m,v,y=0)=>{let x=zl(t,s,f*r);if(y){let L=(f-u.time)*r;for(x=u.s;d<h.length;){let N=h[d-1],D=h[d],G=Math.hypot(D.x-N.x,D.y-N.y,D.forward-N.forward),U=G*(D.s-x)/(D.s-N.s);if(L<=U){x+=L*(D.s-N.s)/G;break}L-=U,x=D.s,d++}x=Math.min(x,zl(t,s,f*r))}for(;d<h.length-1&&h[d].s<x;)d++;let _=h[d-1],M=h[d],b=Math.hypot(M.x-_.x,M.y-_.y,M.forward-_.forward)/(M.s-_.s);u={s:x,time:f};let P=Qe(t,x,s),I=P.r*g,w=St(P,I,.98+kl(I,P.r));i.push({...w,lane:s,s:x,offset:I,value:m,line:v,step:y,metric:b})};for(;l<o;){let f=!c&&!t.i,g=f?fv:mv.filter(I=>I!==c),m=g[Math.floor(a()*g.length)],v=.18+.07*a();l+v*($f[m].length-1)>o&&(m=l+2*v<=o?"dash":"single");let y=$f[m],x=y.length,_=(a()<.5?-1:1)*(.9+.16*a())*(f?.64:1),M=x>1?{shape:m,size:x,hits:0}:null;for(let I=0;I<x;I++){let w=f&&I===0?0:_*y[I],L=m==="jewel"||m==="bank"&&I===x-1,N=f?.19+I*.52/(x-1):l+I*v;p(N,w,L?5:1,M,I)}let b=l+(x-1)*v,P=1.75+1.4*a();e&&b+.5*P<o&&p(b+.5*P,-.08*_,5,null),l=b+P,c=m}}return i.concat(em(n))}function em(n){let e=n.track,t=[],i=n.list[1],r=rt(i.i),s=gt(e.seed^1093305795),a=i.gap*(.8+.16*s()),o=a/r,l=Qe(e,e.end,n.lane);for(let c of i.lanes){let h=i.gap+i.mouths[c].hit,d=Qe(i,i.s+i.mouths[c].hit,c);t.push({s:e.end+a,forward:l.forward+a,x:l.x+(d.x-l.x)*a/h,y:l.y+(e.launch.lift-Ui*r)*o-.5*lt*o*o+1,air:!0,value:25})}return t}function Lu(n,e,t){for(;n.track.i<e;)n.list.shift(),n.track=n.list[0],n.extend();let i=n.track;i.lanes.includes(t)||(t=i.lanes[0]);let r=i.s+(e?rt(e)*.86:0),s=Qe(i,r,t);Object.assign(n,{s:r,lane:t,x:s.x,y:s.y,travel:s.forward,heading:s.heading,yaw:s.heading,pitch:-.12,v:rt(e),vx:0,vy:0,offset:0,air:!1,flight:!1,dead:"",crossing:null,recovery:null,rescueView:0,cityLevel:void 0,waterSpeed:rt(e),airForward:rt(e),freeAfter:0,surfacePitch:0,budget:0,roll:0,invert:0,twist:0,impact:0,outside:0,airTime:0,clearance:0})}var Ra=class{constructor(e,t={},i=()=>{}){if(this.options=t,this.notify=i,this.r=new Tr(e,r=>{r!=="death"&&i(r)}),this.tape=[],this.lines=this.baseCount=this.count=this.combo=this.earned=this.raw=0,this.blocked=-1,this.bubble=t.boost==="bubble",t.resume){let{stage:r,lane:s,time:a,s:o}=t.resume;Lu(this.r,r,s),this.r.elapsed=this.r.time=a,this.blocked=o}else t.boost==="skip"&&Lu(this.r,1,0);this.coins=Qf(this.r,t.boost==="luck")}get boosted(){return!!(this.options.boost||this.options.resume)}get rate(){return this.r.air&&this.options.boost==="slow"?.55:1}tick(e,t){let i=this.r;if(i.dead)return;let r=Math.round(e*127),s=Math.round(t*127);this.tape.push((r+127)*256+s+127),i.steer=r/127,i.thrust=s/127;let a=i.track,o=i.lane,l=i.s,c=i.air,h=i.x,d=i.y,u=i.offset;if(i.cityLevel??=Hl(i),i.advance(1/120),i.dead||(i.cityLevel=Hl(i,l,i.cityLevel),i.recovery&&(this.city??=new Ps,i.y<=this.city.recoverySurface(i).y+1.3&&i.die(i.recovery.reason))),i.dead){this.bubble?(this.bubble=!1,this.blocked=i.s,Lu(i,a.i,i.lane),this.notify("rescue")):this.notify("death");return}if(a!==i.track?this.coins=Qf(i,this.options.boost==="luck"):o!==i.lane&&!i.flight&&(this.coins=this.coins.filter(x=>!x.air).concat(em(i))),i.s<=this.blocked)return;let{pet:p,boost:f,twice:g,level:m=0}=this.options,v=p==="turtle"||p==="whale",y=f==="magnet"&&i.elapsed<30;for(let x of this.coins){if(x.done||x.s<=this.blocked)continue;let _=(x.s-i.s)*(x.metric??1),M=a===i.track&&l<=x.s&&x.s<=i.s&&(x.air?i.flight:!c);if(_>1.1)continue;if(_<-.8&&!M){x.lane===i.lane&&(this.combo=0),x.done=!0;continue}if(x.air?!i.flight:i.air||x.lane!==i.lane)continue;let b=M&&i.s>l?(i.s-x.s)/(i.s-l):0,P=x.air?Math.hypot(i.x+b*(h-i.x)-x.x,i.y+b*(d-i.y)+1-x.y):Math.abs(i.offset+b*(u-i.offset)-x.offset);if(P>(y?5:x.air?p==="axolotl"?6:2.2:v?1.95:1.18))continue;if(x.done=!0,x.air)for(let D of this.coins)D.air&&Math.abs(x.s-D.s)<4&&(D.done=!0);P<=(x.air?2.2:1.18)&&this.baseCount++,this.count++;let I=({duck:5,penguin:10,dragon:25,whale:25}[p]||0)+2*m,w=!!x.line&&++x.line.hits===x.line.size;w&&this.lines++,this.raw+=x.value*(++this.combo>=5?2:1)+(w?Du:0);let L=this.earned;this.earned=Math.ceil(this.raw*(100+I)/100)*(g?2:1)*(f==="double"?2:1);let N=this.earned-L;x.line&&(x.line.credited=(x.line.credited||0)+N),this.notify("coin",x,N,w)}}result(){let{elapsed:e,seed:t,s:i,lane:r,track:s}=this.r;return{time:e,seed:t,s:i,lane:r,prior:this.options.resume?.time||0,baseCount:this.baseCount,stage:s.i,earned:this.earned,count:this.count,lines:this.lines,boosted:this.boosted,pet:this.options.pet}}};var Ar=2*Math.PI,Ni=A,Uu={1:0,5:1,25:2},gv=[.46,.5,.57],vv=[[0,.085,0,.83,.16],[.67,.085,0,1,.22],[.697,.085,0,.82,.25],[.72,.076,0,.58,.32],[.737,.095,1,1,.92],[.751,.099,1,1,.92],[.767,.078,0,.51,.45],[.787,.078,0,.48,.35],[.817,.136,1,.77,.83],[.85,.157,1,1,.88],[.928,.157,1,1,.85],[.972,.14,1,1,.91],[1,.102,1,.93,1]],xv=[[0,.09,0,1,.2],[.74,.09,0,.83,.3],[.83,.15,1,1,.75],[.94,.15,1,1,.75],[1,.1,1,.9,.9]];function yv(n=!0){let e=[],t=[],i=[],r=[];function s(u,p,f,g,m){return e.push(...u),t.push(...p),i.push(f,g,m),e.length/3-1}function a(u,p,f,g){g===1?r.push(u,p,f):r.push(u,f,p)}let o=n?64:20,l=Array.from({length:o},(u,p)=>[Math.cos(p*Ar/o),Math.sin(p*Ar/o)]),c=n?vv:xv;for(let u of[1,-1]){let p=function(g,m,v){let y=g*Math.PI/5,x=(g%2?.535:1)*m;return new Ni(-Math.sin(y)*x,Math.cos(y)*x,u*v)},f=function(g,m,v,y,x,_){let M=new Ni().crossVectors(m.clone().sub(g),v.clone().sub(g)).normalize().multiplyScalar(u).toArray(),b=s(g.toArray(),M,y,x,_);s(m.toArray(),M,y,x,_),s(v.toArray(),M,y,x,_),a(b,b+1,b+2,u)};for(let g=1;g<c.length;g++){let m=c[g-1],v=c[g],y=Math.atan2(m[1]-v[1],v[0]-m[0]),x=e.length/3;for(let _ of[m,v]){let[M,b,P,I,w]=_,L=y+(P===0&&y===0?-.09*M:0);for(let[N,D]of l)s([M*N,M*D,b*u],[N*Math.sin(L),D*Math.sin(L),u*Math.cos(L)],P,I,w)}for(let _=0;_<o;_++){let M=x+_,b=x+(_+1)%o;a(M,M+o,b+o,u),m[0]&&a(M,b+o,b,u)}}for(let g=0;g<10;g++){let m=n?[[.68,.086,0,.43,.1],[.64,.093,1,.66,.64],[.6,.155,1,1,.95],[.532,.18,2,1,.72]]:[[.68,.094,0,.47,.2],[.55,.16,2,1,.8]];for(let x=0;x<m.length-1;x++){let[_,M,b,P,I]=m[x],[w,L]=m[x+1],N=p(g,_,M),D=p(g+1,_,M),G=p(g+1,w,L),U=p(g,w,L);f(N,D,G,b,P,I),f(N,G,U,b,P,I)}let[v,y]=m.at(-1);f(p(g,v,y),p(g+1,v,y),new Ni(0,0,u*.264),2,1,.57)}}let h=n?192:o;for(let u=0;u<h;u++){let p=(x,_)=>{let M=n&&x%4<2?.963:1;return new Ni(Math.cos(x*Ar/h)*M,Math.sin(x*Ar/h)*M,_)},f=p(u,-.104),g=p(u+1,-.104),m=new Ni(g.y-f.y,f.x-g.x,0).normalize().toArray(),v=n&&u%4===0?.57:.94,y=s(f.toArray(),m,1,v,.82);for(let x of[g,p(u+1,.104),p(u,.104)])s(x.toArray(),m,1,v,.82);if(a(y,y+1,y+2,1),a(y,y+2,y+3,1),n&&u%4!==2)for(let x of[1,-1]){let _=[0,0,-x],M=e.length/3;for(let b of[u,u+1]){let P=p(b,x*.102);s(P.toArray(),_,1,.72,.7),s([Math.cos(b*Ar/h),Math.sin(b*Ar/h),x*.102],_,1,.72,.7)}u%4<2&&a(M,M+1,M+3,-x),(u+1)%4<2&&a(M,M+3,M+2,-x)}}let d=new je;return d.setAttribute("position",new ye(e,3)),d.setAttribute("normal",new ye(t,3)),d.setAttribute("finish",new ye(i,3)),d.setIndex(r),d.computeBoundingSphere(),d}function Wl(n,e){let t=yv(n);t.setAttribute("tier",new Ai(new Float32Array(e),1));let i=new un(t,new ot({vertexShader:`
    attribute vec3 finish;
    attribute float tier;
    varying vec3 N,P,F,L;
    varying float kind;
    void main(){
      vec4 world=modelMatrix*instanceMatrix*vec4(position,1.);
      P=world.xyz;
      L=position;
      N=mat3(modelMatrix*instanceMatrix)*normal;
      F=finish;
      kind=tier;
      gl_Position=projectionMatrix*viewMatrix*world;
    }`,fragmentShader:`
    varying vec3 N,P,F,L;
    varying float kind;
    vec3 spectrum(float h){
      return .54+.46*cos(6.283185*(h+vec3(0.,.66,.33)));
    }
    void main(){
      vec3 eye=normalize(cameraPosition-P),n=normalize(N);
      vec3 r=reflect(-eye,n);
      float grazing=1.-max(dot(eye,n),0.);
      float sun=max(dot(n,normalize(vec3(-.52,.84,.41))),0.);
      float lift=.5+.5*r.y;
      float bright=smoothstep(.45,.73,lift);
      float horizon=exp(-abs(r.y+.14)*9.);
      float bank=dot(r,vec3(.75,.54,.38));
      float softbox=smoothstep(.46,.69,bank)*(1.-smoothstep(.72,.94,bank));
      float reflection=.3+.45*bright+.4*horizon+.6*softbox+.17*sun;
      float sheen=pow(max(dot(r,normalize(vec3(-.62,.68,.36))),0.),24.);
      float glint=pow(max(dot(r,normalize(vec3(.78,-.45,.42))),0.),48.);
      float foil=clamp(F.x,0.,1.);
      float star=clamp(F.x-1.,0.,1.);
      float grain=sin(290.*length(L.xy))*(1.-smoothstep(.004,.022,fwidth(length(L.xy))));
      float brushed=clamp(.54+.39*L.y-.24*L.x+.13*r.x+.04*grain,0.,1.);
      vec3 field=mix(vec3(.88,.34,.008),vec3(1.,.79,.045),brushed);
      vec3 base=vec3(1.,.63,.065);
      vec3 flash=vec3(1.,.94,.62);
      if(kind>.5){
        field=mix(vec3(.025,.17,.68),vec3(.025,.9,1.),brushed);
        base=vec3(.24,.78,1.);
        flash=vec3(.79,1.,1.);
      }
      if(kind>1.5){
        float h=.74+.17*L.x-.24*L.y+.18*r.x;
        field=spectrum(h)*.88+vec3(.085,.01,.15);
        base=.39+.61*spectrum(h+.12);
        flash=vec3(1.,.88,1.);
      }
      vec3 metal=base*(.59+.56*sun)+flash*(.06+.08*lift);
      metal=mix(metal,base*(.19+reflection)+flash*max(0.,reflection-.68),F.z);
      vec3 col=mix(field*(.83+.21*sun)+flash*(.085*reflection),metal,foil);
      vec3 crown=mix(vec3(1.,.70,.115),vec3(1.,.98,.7),sun);
      if(kind>.5)crown=mix(vec3(.54,.8,1.),vec3(.99,1.,1.),sun);
      if(kind>1.5)crown=mix(vec3(1.,.63,.13),vec3(1.,1.,.78),sun);
      col=mix(col,crown*(.8+.27*reflection+.1*sun),star);
      col*=F.y;
      col+=flash*(glint+.95*sheen+pow(grazing,4.)*.29)*F.z;
      gl_FragColor=vec4(col,1.);
    }`}),e);return i.instanceMatrix.setUsage(Tl),i.frustumCulled=!1,i.count=0,i}function Nu(n,e,t){let i=n.count++;n.setMatrixAt(i,e),n.geometry.attributes.tier.setX(i,Uu[t])}function Cr(n){n.count&&(n.instanceMatrix.needsUpdate=!0,n.geometry.attributes.tier&&(n.geometry.attributes.tier.needsUpdate=!0))}var Wn=n=>new Ni(n.x,n.y,-n.forward),Pa=Se;function _v(n,e){if(e.air)return{center:Wn(e),basis:new Pa().makeRotationX(-.54)};let t=Qe(n,e.s,e.lane),i=p=>Wn(St(Qe(n,e.s+p,e.lane),e.offset)),r=i(-.05).sub(i(.05)).normalize(),s=Wn(St(t,1,0)).sub(Wn(St(t,0,0))),a=new Ni().crossVectors(r,s).normalize(),o=new Pa().makeBasis(new Ni().crossVectors(a,r),a,r),l=Wn(St(t,e.offset)),c=Wn(St(t,e.offset+.02)).sub(Wn(St(t,e.offset-.02))),h=new Ni().crossVectors(r,c).normalize(),d=new Pa().makeBasis(new Ni().crossVectors(h,r),r.clone().negate(),h);d.setPosition(l.clone().addScaledVector(h,.09));let u=e.line?.29*Math.sin(Math.PI*e.step/(e.line.size-1)):0;return{center:l.addScaledVector(a,.98+u),basis:o,shadow:d}}function Fu(n,e,t,i=!1){let r=new un(new Ci(2,2),new ot({vertexShader:e,fragmentShader:t,transparent:!0,depthWrite:!1,depthTest:!i}),n);return r.count=0,r.instanceMatrix.setUsage(Tl),r.frustumCulled=!1,r.renderOrder=i?100:4,r}function Mv(){return Fu(256,`
    varying vec2 p;
    void main(){
      p=position.xy;
      vec4 center=viewMatrix*vec4(instanceMatrix[3].xyz,1.);
      center.xy+=position.xy*instanceMatrix[0].x;
      gl_Position=projectionMatrix*center;
    }`,`
    varying vec2 p;
    void main(){
      float core=1.-smoothstep(.13,.56,abs(p.x)+abs(p.y)+abs(p.x*p.y)*5.);
      float glow=exp(-dot(p,p)*4.);
      gl_FragColor=vec4(1.,.68+.32*core,.04+.79*core,min(1.,core+.62*glow));
    }`)}function bv(){return Fu(64,`
  varying vec2 p;
  void main(){
    p=position.xy;
    gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);
  }`,`
  varying vec2 p;
  void main(){
    float d=dot(p,p);
    float opacity=.44*exp(-4.6*d)*(1.-smoothstep(.6,1.,d));
    gl_FragColor=vec4(.08,.14,.29,opacity);
  }`)}function Sv(){let n=Fu(36,`
    varying vec2 p;
    varying vec4 tint;
    attribute vec4 flare;
    void main(){
      p=position.xy;
      tint=flare;
      gl_Position=instanceMatrix*vec4(position,1.);
    }`,`
    varying vec2 p;
    varying vec4 tint;
    void main(){
      float d=length(p);
      float a=abs(tint.a);
      float alpha;
      vec3 col;
      if(tint.a<0.){
        float ring=abs(d-.85);
        alpha=1.-smoothstep(.01,.075,ring);
        col=mix(tint.rgb,vec3(1.),alpha*.72);
        alpha+=.28*exp(-ring*13.)+.38*exp(-d*d*4.);
      }else{
        float star=dot(abs(p),vec2(1.))+abs(p.x*p.y)*8.;
        float body=1.-smoothstep(.72,1.,star);
        col=mix(tint.rgb,vec3(1.),1.-smoothstep(.15,.86,star));
        alpha=body+.6*exp(-d*d*5.);
      }
      gl_FragColor=vec4(col,min(1.,alpha)*a);
    }`,!0);return n.geometry.setAttribute("flare",new Ai(new Float32Array(144),4)),n}var tm=[[1,.68,.04],[.11,.91,1],[1,.45,.92]],Xl=class{constructor(e,t){this.near=Wl(!0,64),this.far=Wl(!1,256),this.shade=bv(),this.glints=Mv(),this.dot=new Ni,this.sparks=Sv(),this.frames=new WeakMap,this.events=[],this.matrix=new Pa,this.spin=new Pa,e.add(this.near,this.far,this.shade,this.glints),t.add(this.sparks),this.reduced=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches}pickup(e,t,i){let s=(this.frames.get(e)?.center.clone()||Wn(e)).project(t),a=El.clamp(s.x,-.76,.76),o=El.clamp(s.y,-.62,.62);this.events.push({x:a,y:o,t:i,tier:Uu[e.value],scale:e.line?e.line.hits===e.line.size?1.16:.68:1}),this.events.length>4&&this.events.shift()}flash(e,t){let i=this.sparks,r=i.geometry.attributes.flare;for(i.count=0;this.events.length&&e-this.events[0].t>.43;)this.events.shift();for(let s of this.events){let a=(e-s.t)/.43,o=1-(1-a)**3,l=Math.min(1,t*1.55)*(1+s.tier*.13)*s.scale,c=(d,u,p,f,g,m)=>{let v=p*Math.cos(f),y=p*Math.sin(f),x=this.matrix.set(v/t,-y/t,0,d,y,v,0,u,0,0,1,0,0,0,0,1);r.setXYZW(i.count,...m,g),i.setMatrixAt(i.count++,x)},h=tm[s.tier];if(a<.65&&c(s.x,s.y,l*(this.reduced?.18:.09+.32*o),0,-(1-a/.65),h),!this.reduced)for(let d=0;d<8;d++){let u=d*Ar/8+s.t*3.7,p=l*(.045+(.26+.14*Math.cos(17*d))*o),f=l*(.062+.03*Math.sin(d*8))*(1-a*a);c(s.x+Math.cos(u)*p/t,s.y+Math.sin(u)*p+.12*a-.22*a*a,f,u+a*1.6,1-a**3,s.tier===2?tm[d%3]:h)}}i.count&&(r.needsUpdate=!0),Cr(i)}draw(e,t,i){let{near:r,far:s,shade:a,glints:o,matrix:l,spin:c}=this;if(r.count=s.count=a.count=o.count=0,!e){this.events.length=0,this.sparks.count=0;return}this.flash(i,t.aspect);let h;for(let d of e.coins){if(d.done||d.s<=e.blocked||d.s-e.r.s>145)continue;let u=this.frames.get(d);u||(u=_v(e.r.track,d),this.frames.set(d,u));let p=u.center.distanceToSquared(t.position);if(d.line&&h?.line===d.line&&d.step===h.step+1&&p<1296){let y=this.frames.get(h).center;for(let x=1;x<=4;x++){let _=x/5,M=this.reduced?.135:.16+.055*Math.cos(6*i-x*1.25);this.dot.lerpVectors(y,u.center,_),l.makeScale(M,M,M).setPosition(this.dot),o.setMatrixAt(o.count++,l)}}h=d;let f=p<225?r:s,g=i*2.15+d.s*.133,m=g-.37*Math.sin(2*g),v=gv[Uu[d.value]];l.copy(u.basis).setPosition(u.center),l.multiply(c.makeTranslation(0,.045*Math.sin(i*3+d.s),0)),l.multiply(c.makeRotationY(m)),l.multiply(c.makeScale(v,v,v)),Nu(f,l,d.value),u.shadow&&p<900&&(l.copy(u.shadow).multiply(c.makeScale(.64,.46,1)),a.setMatrixAt(a.count++,l))}Cr(r),Cr(s),Cr(a),Cr(o)}};var Ji=A,im=Math.PI*2,nm=new Ji(1,0,0),ql=new ei({color:399403,roughness:.24,metalness:.45}),Yl=new ei({color:16757258,roughness:.43}),jl=new ei({color:16381926}),rm=new ga({color:14457472,specular:8873574,shininess:48}),wv=new Qt(1,14,10),Zl=new Ji(-.55,.77,.36).normalize(),Tv=`
varying vec3 n,p;
varying vec2 st;
void main(){
 n=normalMatrix*normal;
 vec4 eye=modelViewMatrix*vec4(position,1.);
 p=eye.xyz;st=uv;
 gl_Position=projectionMatrix*eye;
}`;function sm(n){return new ot({side:_t,uniforms:{tint:{value:new xe(1,1,1)},light:{value:Zl}},vertexShader:Tv,defines:n?{FABRIC:1}:{},fragmentShader:`
 varying vec3 n,p;
 varying vec2 st;
 uniform vec3 light,tint;
 float hash(vec2 q){
  vec3 v=fract(q.xyx*vec3(.1031,.103,.0973));
  v+=dot(v,v.yzx+33.33);
  return fract((v.x+v.y)*v.z);
 }
 float noise(vec2 q){
  vec2 i=floor(q),t=fract(q);
  t=t*t*(3.-2.*t);
  return mix(mix(hash(i),hash(i+vec2(1,0)),t.x),mix(hash(i+vec2(0,1)),hash(i+1.),t.x),t.y);
 }
 void main(){
  vec3 N=normalize(n),V=normalize(-p);
  if(dot(N,V)<0.)N=-N;
  vec3 H=normalize(light+V);
  float lambert=dot(N,light);
  float facing=abs(dot(V,N));
  float shine=clamp(dot(N,H),0.,1.);
  float wrap=smoothstep(-.45,1.,lambert);
  float edge=pow(max(0.,1.-facing),3.);
  vec2 q=st*vec2(1.,2.);
  float grain=hash(floor(q*610.))-.5;
  #ifdef FABRIC
    float u=st.x*6.283;
    float ripple=sin(5.*u+st.y*3.)+.45*sin(u*17.-st.y*2.);
    vec3 col=mix(vec3(.035,.08,.165),vec3(.056,.19,.31),wrap);
    float stripe=st.y+.012*sin(u*3.);
    if(stripe>.66&&stripe<.83)col=vec3(.01,.74,.8);
    if(stripe>.85&&stripe<.885)col=vec3(.93,.98,1.);
    if(stripe>.90&&stripe<.99)col=vec3(.99,.42,.13);
    col*=.78+.23*wrap+.068*ripple+.05*grain;
    col+=.055*pow(shine,8.);
  #else
    float coarse=noise(q*13.)-.5;
    float speck=noise(q*149.);
    float knee=exp(-pow(abs(st.y-.5)*18.,2.));
    vec3 shade=vec3(.455,.228,.166);
    vec3 lit=vec3(.931,.659,.467);
    vec3 col=mix(shade,lit,wrap);
    col+=vec3(.04,-.017,-.019)*knee;
    col+=vec3(.027,.049,.039)*coarse+.023*grain+.023*(speck-.5);
    col-=vec3(.072,.083,.068)*smoothstep(.889,.96,speck);
    col+=vec3(.05,.14,.195)*(.5-.5*N.y)+vec3(.17,.18,.18)*edge;
    // A thin wet surface and scattered droplets over the diffuse skin layer.
    vec2 cell=q*vec2(78.,94.);
    vec2 off=fract(cell)-.5;
    float seed=hash(floor(cell));
    off+=.4*vec2(fract(seed*32.)-.5,fract(seed*74.)-.5);
    float bead=step(.77,seed)*(1.-smoothstep(.077,.16,length(off)));
    col+=vec3(.13,.12,.11)*pow(shine,38.)+.20*pow(shine,180.);
    col+=bead*(.10+.16*wrap)*smoothstep(-.08,.10,off.y-off.x);
  #endif
  gl_FragColor=vec4(col*tint,1.);
 }`})}var Ls=sm(!1),am=sm(!0);function Kl(n){Zl.set(-.62,.91,-.38).normalize().applyQuaternion(n.quaternion.clone().invert()),Zl.y+=.32,Zl.normalize()}function Is(n,e,t,i=0,r=0,s=0){let a=new $e(e,t);return n.add(a),a.position.set(i,r,s),a}function Jl(n,e,t,i,r,s,a,o){let l=Is(n,wv,e,t,i,r);return l.scale.set(s,a,o),l}function Ou(n,e,t=Ls,i=24){let r=new je,s=new Tt(new Float32Array(e*i*3),3),a=new Tt(new Float32Array(e*i*2),2),o=[];for(let c=0;c<e;c++)for(let h=0;h<i;h++){let d=c*i+h,u=c*i+(h+1)%i;a.setXY(d,h/i,c/(e-1)),c&&o.push(d-i,d,u,u,u-i,d-i)}r.setAttribute("position",s),r.setAttribute("uv",a),r.setIndex(o);let l=Is(n,r,t);return l.frustumCulled=!1,{ring(c,h,d,u,p,f,g){for(let m=0;m<i;m++){let v=im*m/i,y=Math.cos(v),x=Math.sin(v),_=y*p,M=x*f+(g?g(y,x,v):0);s.setXYZ(c*i+m,h.x+_*d.x+M*u.x,h.y+_*d.y+M*u.y,h.z+_*d.z+M*u.z)}},finish(){s.needsUpdate=!0,r.computeVertexNormals()}}}function Xn(n,e,t=1,i=Ls,r=20){let s=Ou(n,e.length,i,r),a=new Ji(0,0,1);e.forEach(([o,l,c,h=0,d=0],u)=>s.ring(u,new Ji(h*t,o,d),nm,a,l,c)),s.finish()}function Ev(n){let e=new it;Xn(e,[[-.092,.003,.01,0,-.028],[-.084,.026,.039,0,-.027],[-.067,.044,.061,0,-.017],[-.039,.051,.077,0,-.008],[-.014,.055,.084,0,-.002],[.008,.055,.085,0,0],[.027,.052,.079,.001,-.004],[.055,.048,.069,.002,-.007],[.084,.048,.054,.005,-.008],[.113,.054,.045,.004,-.014],[.148,.065,.041,0,-.024],[.17,.07,.038,-.003,-.026],[.188,.068,.033,-.005,-.027],[.207,.05,.023,-.012,-.027],[.213,.022,.012,-.023,-.026]],n);for(let t=0;t<5;t++){let i=new it,r=[.0185,.014,.0125,.011,.01][t],s=[.071,.07,.062,.052,.044][t];i.position.set(n*[-.054,-.021,.006,.03,.05][t],.186-.003*t,-.023),i.rotation.z=n*(.026-t*.017),e.add(i),Xn(i,[[0,r,r,0,0],[.28*s,r,r,0,.001],[.5*s,r*.87,r*.85,0,.003],[.72*s,r*.98,r*.93,0,.005],[.89*s,r*.86,r*.73,0,.006],[s,.001,.002,0,.007]],1,Ls,12),Jl(i,rm,0,.757*s,r*.9+.005,r*.61,.142*s,.0019).rotation.x=-.1}return e}function Av(n){let e=new it,t=[];Xn(e,[[-.055,.012,.01],[-.033,.038,.029],[.003,.041,.03],[.028,.045,.032,-.002,0],[.055,.052,.031,-.004,-.001],[.083,.055,.026,-.002,-.003],[.102,.053,.022,0,-.002],[.115,.048,.019,0,-.003],[.124,.03,.014,-.009,-.002]],n);for(let i=0;i<5;i++){let r=i===4,s=new it,a=new it,o=[.013,.0133,.012,.0104,.016][i],l=[.105,.117,.108,.085,.095][i];s.position.set(n*[-.038,-.012,.014,.037,-.037][i],[.103,.107,.104,.094,.031][i],r?-.008:-.003),e.add(s),s.add(a),Xn(s,[[0,o*1.2,o*1.22],[l*.13,o*1.08,o*1.08],[l*.37,o*.91,o*.96],[l*.52,o*.99,o],[l*.64,o*.76,o*.72],[l*.68,.001,.001]],1,Ls,12),a.position.y=l*.51,Xn(a,[[-o*.5,o*.8,o*.77],[0,o*.97,o],[l*.13,o*.85,o*.86],[l*.28,o*.81,o*.86],[l*.4,o*.74,o*.77],[l*.48,o*.48,o*.53],[l*.5,.001,.001]],1,Ls,12),Jl(a,rm,0,l*.358,o*.78,o*.55,l*.096,.0015),t.push({joint:s,tip:a})}return e.userData.flex=(i,r)=>{t.forEach(({joint:s,tip:a},o)=>{s.rotation.z=n*(o===4?.81+r*.27:(1.5-o)*(.084+r*.165)),s.rotation.x=-(o===4?.27:.07)-i*(.43+.075*o),a.rotation.x=-.13-i*(o===4?.53:1.02)})},e}var Cv=[[0,.162,.158],[.18,.151,.152],[.4,.134,.143],[.58,.118,.126],[.74,.107,.113],[.82,.102,.105],[.9,.099,.1],[.96,.101,.103],[1,.103,.102],[1.05,.098,.095],[1.1,.091,.089],[1.17,.091,.092],[1.26,.094,.102],[1.35,.092,.103],[1.44,.083,.094],[1.56,.067,.077],[1.69,.055,.064],[1.8,.046,.056],[1.88,.045,.054],[1.93,.048,.054],[1.98,.048,.05],[2.035,.036,.04],[2.065,.01,.015]],Rv=[[0,.09,.086],[.28,.091,.092],[.58,.083,.085],[.8,.071,.078],[.94,.065,.067],[1,.063,.065],[1.1,.068,.068],[1.22,.074,.072],[1.33,.072,.07],[1.49,.063,.058],[1.63,.055,.049],[1.74,.048,.042],[1.86,.043,.035],[1.94,.042,.033],[2,.039,.03],[2.05,.018,.017]];function Pv(n,e){let t=new it;if(n.add(t),e===1){Xn(t,[[-.019,.049,.045],[-.017,.052,.046],[.017,.052,.046],[.019,.049,.045]],1,Yl),Xn(t,[[.009,.0524,.0465],[.012,.0524,.0465]],1,jl);for(let i=-2;i<=2;i++)Jl(t,ql,.012*i,0,.046-.0012*i*i,.0024,.0024,.0013);Jl(t,jl,-.027,-.003,.04,.005,.005,.003)}else{Xn(t,[[-.026,.048,.041],[-.021,.052,.046],[.021,.052,.046],[.026,.048,.041]],1,ql);let i=new ei({color:6386309,metalness:.65,roughness:.29}),r=(s,a,o,l)=>{let c=Is(t,new Zt(s,s,a,36),l,0,0,o);c.rotation.x=Math.PI/2};r(.033,.012,.047,i),r(.028,.004,.055,ql);for(let s=0;s<12;s++){let a=im*s/12;Is(t,new Lt(.0016,.004,.0012),s%3?jl:Yl,Math.sin(a)*.023,Math.cos(a)*.023,.058).rotation.z=-a}Is(t,new Lt(.002,.023,.001),jl,.004,.006,.059).rotation.z=-.58,Is(t,new Lt(.021,.0025,.001),Yl,-.006,.004,.059).rotation.z=-.49}return t}function Ia(n,e,t){let i=t?Cv:Rv,r=Ou(n,i.length),s=t?Ou(n,13,am):Pv(n,e),a=new Ji,o=new Ji,l=new Ji,c=new Ji,h=new Ji,d=new Ji,u=new Se,p=t?Ev(e):Av(e);n.add(p);function f(g,m,v){h.subVectors(m,g).normalize(),d.subVectors(v,m).normalize();function y(x){let _=Di(Ce((x-.78)/.44,0,1));a.lerpVectors(h,d,_).normalize(),o.copy(nm).addScaledVector(a,-a.x),o.lengthSq()<.001&&o.set(0,0,1),o.normalize(),l.crossVectors(o,a).normalize(),x<1?c.lerpVectors(g,m,x):c.lerpVectors(m,v,x-1)}if(i.forEach(([x,_,M],b)=>{if(y(x),t){let P=Math.exp(-(((x-1)/.098)**2)),I=Math.exp(-(((x-1.35)/.22)**2));c.addScaledVector(l,-.022*I),r.ring(b,c,o,l,_,M,(w,L)=>L>0?.019*P*L**6+.005*I*L**11:.009*I*w*e)}else r.ring(b,c,o,l,_,M)}),r.finish(),t){for(let x=0;x<3;x++){y([-.21,-.155,-.083][x]);let _=[0,.119,.17][x];s.ring(x,c,o,l,_,_)}for(let x=0;x<10;x++){let _=.64*x/9;y(_);let M=.185-_*.074+(x===8?.003:0);s.ring(x+3,c,o,l,M,M+.007,(b,P,I)=>.004*P*Math.sin(I*9+_*6))}s.finish()}else y(1.824),s.position.copy(c),s.quaternion.setFromRotationMatrix(u.makeBasis(o,a,l));p.position.copy(v)}return{fit:f,end:p}}function om(n){let e=new xe(n||16777215);Ls.uniforms.tint.value.copy(e).lerp(new xe(1,1,1),.19),am.uniforms.tint.value.copy(e),Yl.color.set(n||16757258),ql.color.set(n||399403)}var Iv=new Qt(1,20,14),Bu=new Map,ku=new Map;function qn(n,e,t,i=0,r=0,s=0){Bu.has(e)||Bu.set(e,new ei({color:e,roughness:.32}));let a=new $e(t,Bu.get(e));return a.position.set(i,r,s),n.add(a),a}function Xt(n,e,t,i,r,s,a=s,o=s){let l=qn(n,e,Iv,t,i,r);return l.scale.set(s,a,o),l}var La=1057868,jn=16776947,$l=16757013;function Da(n){if(ku.has(n))return ku.get(n).clone();let{color:e,slot:t}=Mt[n],i=new it;if(ku.set(n,i),t==="tube")for(let r=0;r<12;r++){let s=r*Math.PI/6,a=r%2?e:{berry:16757622,orbit:4601557,mint:16772179,sun:16736294}[n]||jn;if(qn(i,a,new pn(.73,.235,24,12,Math.PI/6+.003)).rotation.set(-Math.PI/2,0,s),n==="berry"||n==="orbit"||n==="sun")for(let l=0;l<3;l++){let c=s+l*.17,h=.73+.085*Math.sin(c*29);Xt(i,[$l,jn,5177051][l],Math.sin(c)*h,.22,Math.cos(c)*h,.025,.027,.074).rotation.y=c+l}}else if(t==="pet"){let r=n==="whale",s=n==="penguin",a=n==="turtle",o=n==="duck";Xt(i,s?La:e,0,-.12,0,.59,.55,.62),Xt(i,a?1669477:jn,0,-.24,.18,.52,.45,.5),Xt(i,s?La:e,0,.24,.24,.65,.57,.58),(s||r)&&Xt(i,jn,0,.12,.42,.56,.43,.46);for(let l of[-1,1]){if(Xt(i,e,.55*l,-.2,0,.26,.15,.28).rotation.z=l*.5,Xt(i,La,.25*l,.27,.778,.071,.097,.066),Xt(i,jn,.25*l-.017,.307,.835,.025),Xt(i,16745348,.39*l,.137,.689,.093,.049,.047),n==="dragon"&&(qn(i,$l,new ls(.14,.48,12),l*.39,.81,.16).rotation.z=-l*.36),n==="axolotl")for(let c=-1;c<=1;c++)Xt(i,16724585,.68*l,.28+c*.24,.08,.27,.084,.1).rotation.z=l*c*.55;r&&(Xt(i,e,l*.13,.94,.08,.1,.24,.1).rotation.z=-l*.55),(a||s||o)&&Xt(i,a?e:$l,.22*l,-.63,.28,.2,.085,.24)}o||s?Xt(i,16744456,0,.115,.845,.206,.09,.187):qn(i,La,new pn(.09,.018,8,15,Math.PI),0,.145,.87).rotation.z=Math.PI}else if(t==="skin"){qn(i,e,new pn(.53,.18,16,48)).scale.set(.86,1.19,1);for(let[s,a,o]of[[.5,.45,jn],[.435,.51,La]])qn(i,o,new Zt(s,s,.16,48),0,0,a).rotation.x=Math.PI/2;for(let s=0;s<12;s++)Xt(i,e,.35*Math.sin(s*.524),.35*Math.cos(s*.524),.6,.024);for(let s of[-.9,1.1])qn(i,jn,new Lt(.046,.32,.04),.11*Math.sin(s),.11*Math.cos(s),.62).rotation.z=-s}else Xt(i,e,0,0,0,.71),qn(i,jn,new pn(.94,.045,12,50)).rotation.x=1.25,Xt(i,$l,.65,.56,0,.14);return i.clone()}function lm(n){let e=new oi,t=new fn(-1.5,1.5,1.02,-1.02,.1,15);e.add(new Ri(16775666,10799359,1.85));let i=new mn(16774370,2.1);i.position.set(-3,5,4),e.add(i),t.position.z=5;let r={};return s=>{if(r[s])return r[s];let a=new $t(240,164,{samples:4});a.texture.colorSpace=It;let o=s==="coin",l=o?Wl(!0,1):Da(s);o&&(Nu(l,new Se,1),Cr(l)),l.rotation.set(Mt[s]?.slot==="tube"?.62:.13,-.43,-.18),e.add(l);let c=n.getClearColor(new xe),h=n.getClearAlpha();n.setRenderTarget(a),n.setClearColor(0,0),n.clear(),n.render(e,t);let d=new Uint8Array(39360*4);n.readRenderTargetPixels(a,0,0,240,164,d),n.setRenderTarget(null),n.setClearColor(c,h),e.remove(l),o&&(l.geometry.dispose(),l.material.dispose(),l.dispose()),a.dispose();let u=document.createElement("canvas");u.width=240,u.height=164;let p=u.getContext("2d"),f=p.createImageData(240,164);for(let g=0;g<164;g++)f.data.set(d.subarray(960*g,960*(g+1)),960*(163-g));return p.putImageData(f,0,0),r[s]=u.toDataURL()}}var Ql=class{constructor(e,t,i,r){Object.assign(this,{rider:t,room:i,crash:r}),this.coins=new Xl(e,t.scene),this.ghost=new $e(new os(.33,.85,6,16),new Yt({color:11206655,transparent:!0,opacity:.34,depthWrite:!1})),e.add(this.ghost)}wear(e){for(let t of[this.pet,this.buddy,this.tube,this.ring])t?.removeFromParent();this.pet=this.buddy=this.tube=this.ring=null,e.pet&&(this.pet=Da(e.pet),this.pet.scale.setScalar(.16),this.rider.scene.add(this.pet),this.buddy=Da(e.pet),this.buddy.scale.setScalar(.36),this.buddy.position.set(.87,1.44,-.62),this.room.scene.add(this.buddy)),e.tube&&(this.tube=Da(e.tube),this.tube.scale.setScalar(.87),this.tube.position.set(0,-.7,-.084),this.rider.root.add(this.tube),this.ring=Da(e.tube),this.crash.torso.add(this.ring)),om(Mt[e.skin]?.color),this.room.scene.background.set(Mt[e.room]?.color||599127),this.room.moon.color.set(Mt[e.room]?.color||7518975),this.room.duvet.color.set(Mt[e.room]?.color||8890838)}draw(e,t,i,r){this.ghost.visible=!!(e&&r&&!r.dead&&r.s>e.r.s+2),this.ghost.visible&&(this.ghost.position.set(r.x,r.y+.52,-r.travel),this.ghost.rotation.set(r.pitch+Math.PI/2,-r.yaw,r.roll,"YXZ")),this.coins.draw(e,t,i),e&&this.pet&&(this.pet.position.set(-Math.min(1.13,t.aspect*1.58),-.18+.07*Math.sin(4*i),-1.93),this.pet.rotation.set(.12,.48,.16*Math.cos(i*4)))}};var yn=globalThis.dreamStore,cm=yn?.base??(document.body.hasAttribute("data-cloud")?new URL("./api/",location.href).href:""),zu=n=>{try{return localStorage.getItem(n)}catch{return null}};function Gu(n,e){try{return localStorage.setItem(n,e),!0}catch{return!1}}var hm="dream.drop.v1";function Lv(){let n=Ff(Number(zu("dreamDropTime"))||0);document.body.hasAttribute("data-premium")&&(n.owned.push("berry","dragon","night"),n.revives=5,n.gems=200);try{return{...n,...JSON.parse(zu(hm))}}catch{return n}}var ae={p:Lv(),online:!1,available:!1,prices:{},native:yn,token:zu("dream.token"),saved:!0},Ua,gi,_n;async function vi(n,e={},t=ae.token){let i=await fetch(cm+n,{method:"POST",headers:{"Content-Type":"application/json",...t?{Authorization:"Bearer "+t}:{}},body:JSON.stringify(e),signal:AbortSignal.timeout(15e3)});if(i.status===404)throw Error("Cloud service unavailable");let r=await i.json();return Ft(i.ok,r.error||"Cloud service unavailable"),r}function Ds(n){return n.profile&&(ae.p=n.profile),n}async function tc(n){Ft(!_n,"Retry your cloud save before switching profiles"),n&&Ft(/^[a-f0-9]{48}$/.test(n),"Invalid recovery code");let e=await vi(n?"profile":"new",{},n||null);ae.token=e.token||n,Ua=null,ae.online=!0,ae.saved=Gu("dream.token",ae.token),ae.id=e.id,Ds(e),ae.prices=yn?await yn.setup(e.id).catch(()=>({})):e.prices,ae.ads=!!(yn&&e.ads&&yn.ads),gi=null}async function um(){if(cm)try{await vi("ping",{},null),ae.available=!0,ae.token&&await tc(ae.token)}catch{ae.token&&(ae.unavailable=!0)}}async function dm(){Ft(!_n,"Retry your cloud save first"),await vi("delete",{confirm:"DELETE"}),Vu()}function Vu(){Ft(!_n,"Retry your cloud save before switching profiles"),Gu("dream.token",""),location.reload()}function ec(){ae.online||(ae.saved=Gu(hm,JSON.stringify(ae.p)))}async function ic(n){if(ae.online)return Ds(await vi("action",n)).prize;let e=wu(ae.p,n);return ec(),e}async function pm(n,e,t,i){if(Ft(!_n,"Save the last run before starting"),ae.online){let s=Ds(await vi("begin",{seed:n,classic:e,race:i,revive:t?Ua:null}));return Ua=s.ticket,s.options}if(t)return Ft(gi&&!gi.resumed),wu(ae.p,{type:"revive"}),ec(),{...gi.options,resume:gi,boost:gi.options.boost==="bubble"?"":gi.options.boost};let r=Bf(ae.p,e);return ec(),r}function Hu(){return!!gi&&!gi.resumed&&!_n}async function nc(n,e=!1){return vi("race",{code:n,create:e})}function fm(){_n=null,gi=null}async function mm(n){if(gi={...n.result(),options:n.options,resumed:!!n.options.resume},ae.online)return _n={ticket:Ua,tape:n.tape},Wu();let e=zf(ae.p,gi);return ec(),e}async function Wu(){let n=Ds(await vi("finish",_n));return _n=null,n.summary}async function gm(n,e){if(ae.online)return(await vi("leaders",{board:n,range:e})).rows;let t=e==="all"?"":zn(Date.now()-(e==="week"?6:0)*864e5);return ae.p.scores.filter(i=>i.board===n&&i.day>=t).slice(0,10)}async function vm(n){if(Ft(ae.online&&ae.prices[n]),yn){let t=ae.p.gems;await yn.purchase(n);for(let i=0;i<8;i++){if(await Xu(),ae.p.gems>t||Rr(n))return;await new Promise(r=>setTimeout(r,1e3))}throw Error("Waiting for store confirmation. Refresh balances shortly.")}let{url:e}=await vi("checkout",{id:n});location.assign(e)}async function Xu(){Ds(await vi("profile"))}async function xm(n,e=Ua){let{nonce:t}=await vi("reward",{kind:n,ticket:e});await yn.watch(t);for(let i=0;i<12;i++){if(Ds(await vi("profile")).reward===t)return;await new Promise(s=>setTimeout(s,1e3))}throw Error("Waiting for ad confirmation. Refresh your profile shortly.")}function Rr(n){return ae.p.paid.includes(n==="pass"?n+Sr(zn()):n)}var st=n=>document.querySelector(n),Fi=st("#panel"),Na=st("#page"),Mm;function jt(n){clearTimeout(Mm);let e=st("#toast");Fi.open?Fi.append(e):st("#game").append(e),e.hidden=!1,e.textContent=n,Mm=setTimeout(()=>e.hidden=!0,2800)}function Ot(n,e="coins"){return'<span class="cash">'+(e==="coins"?'<i class="coin" aria-hidden="true"></i>':e==="keys"?'<svg class="keys"><use href="#key"/></svg>':'<i class="gem"></i>')+n.toLocaleString("en-US")+"</span>"}function et(n,e,t="chip",i=!1){return'<button class="'+t+'" data-action="'+e+'" '+(i?"disabled":"")+">"+n+"</button>"}var Nv=["Shop","Locker","Boosts","Chests","Daily","Records","Profile"],Fv=["All","Tubes","Pets","Skins","Rooms"];function bm(n,e,t){let i=lm(n);document.documentElement.style.setProperty("--mint","url("+i("coin")+")");let r="Shop",s="All",a="classic",o="all",l=!1,c=0,h="",d="",u="",p=!1,f;function g(){let w=ae.p;st("#balance").innerHTML=st("#wallet").innerHTML=Ot(w.coins)+Ot(w.gems,"gems")+Ot(w.keys,"keys"),st("#best").textContent=t(w.wins.classic),st("#boost").hidden=!w.selected,st("#boost").textContent=w.selected?Mt[w.selected].name+" \xB7 "+Mt[w.selected].cost+" coins \xD7":"",st("#dock [data-tab=Chests]").dataset.ready=As.some((L,N)=>L<=w.keys&&Nl(w,N).length)?"yes":"no",ae.saved||jt("Storage unavailable. Changes last until you leave.")}function m(w){r=w,s="All",u=h=d="",p=!1,Fi.open||Fi.showModal(),M(),Na.scrollTop=0}st("#close").onclick=()=>Fi.close(),Fi.onclose=()=>{clearTimeout(f),c++,st("#toast").hidden=!0,st("#game").append(st("#toast"))},st("#wallet").onclick=()=>m("Shop"),st("#boost").onclick=()=>I("clear"),document.querySelectorAll("[data-tab]").forEach(w=>w.onclick=()=>m(w.dataset.tab));function v(){return ae.online&&Object.keys(Zi).some(w=>ae.prices[w])}function y(w){let L=Zi[w],N=ae.p,D=L.detail;if(w==="pass"){let G=Sr(zn()),U=N.month===G?Math.min(10,Math.floor(N.stars/40)):0,V=new Date(G+"-01T00:00Z").toLocaleDateString("en-US",{month:"long",year:"numeric",timeZone:"UTC"});D+=" \xB7 "+V+" UTC only. No renewal."+(U?" Includes "+U*75+" gems for completed tiers.":"")}if(!Rr(w)){let G=Of(N,w);for(let U of["coins","gems"])G[U]&&(D+=" \xB7 Get "+G[U].toLocaleString("en-US")+" "+U+" for gear you already own.")}return D}function x(){let w=Object.keys(Zi).filter(U=>ae.prices[U]),L=w.filter(U=>Zi[U].once),N=w.filter(U=>!Zi[U].once),D=U=>et(Rr(U)?"Owned":ae.prices[U],"buy/"+U,"pay",Rr(U)),G="<p>Optional purchases for your cloud profile. "+et("Earn gems in Daily","tab/Daily","earnLink")+"</p>";if(L.length){G+='<div class="offers">';for(let U of L){let V=Zi[U],X=V.gear?V.gear.map(J=>'<img alt="" src="'+i(J)+'">').join(""):'<i class="coin"></i><b>2\xD7</b>';G+='<article class="offer '+U+'"><div class="showcase">'+X+"</div><div><strong>"+V.name+"</strong><p>"+y(U)+"</p>"+D(U)+"</div></article>"}G+="</div>"}if(N.length){G+='<h3>Dream gems</h3><p>Choose gear directly in the shop. Chest keys come from play.</p><div class="refills">';for(let U of N)G+='<div class="line">'+Ot(Zi[U].gems,"gems")+D(U)+"</div>";G+="</div>"}return G}function _(w){let L=ae.p,N=L.owned.includes(w.id),D=w.slot==="boost"?L.selected===w.id:L.gear[w.slot]===w.id,G=w.slot==="pet"&&N?" \xB7 Lv "+(1+Math.min(5,Math.floor((L.petXP[w.id]||0)/50))):"",U=Ot(w.cost,w.currency),V=D?N?"Equipped \u2713":"Cancel boost":N?"Equip":w.slot==="boost"?U:d===w.id?"Buy "+U:U,X=w.slot==="boost"?'<div class="power">'+{skip:"\xBB",bubble:"\u25CE",magnet:"\u222A",double:"2\xD7",slow:"\u25F7",luck:"\u2726"}[w.id]+"</div>":'<img alt="" src="'+i(w.id)+'">';if(u===w.id&&!N&&L[w.currency]<w.cost){let J=w.cost-L[w.currency];return'<article style="--c:'+w.color+'"><div class="art">'+X+"</div><strong>"+w.name+"</strong><p>Need "+J+" more "+w.currency+'</p><div class="getMore">'+et("Daily","tab/Daily")+(w.currency==="gems"&&v()?et("Packs","tab/Packs","pay"):"")+et("Back","back","earnLink")+"</div></article>"}return'<article style="--c:'+w.color+'"><div class="art">'+X+"</div><strong>"+w.name+"</strong><p>"+w.detail+G+"</p>"+et(V,"item/"+w.id,D?"selected":N?"chip":"pay")+"</article>"}function M(){clearTimeout(f);let w=++c;g();let L=ae.p,N=zn(),D=Sr(N);st("#bar strong").textContent=r;let G=Nv.slice();v()&&G.splice(1,0,"Packs"),st("#tabs").innerHTML=G.map(V=>et(V,"tab/"+V,V===r?"current":"")).join(""),st("#tabs .current").scrollIntoView({block:"nearest",inline:"nearest"});let U="";if(["Shop","Locker","Boosts"].includes(r)){let V=r==="Boosts";V?U="<p>Choose one boost. Coins are spent when the next regular run starts. Daily runs stay Classic.</p>":U='<div class="filters">'+Fv.map(J=>et(J,"filter/"+J,s===J?"selected":"chip")).join("")+"</div>";let X=Object.values(Mt).filter(J=>V?J.slot==="boost":J.slot!=="boost"&&(r==="Shop"||L.owned.includes(J.id))&&(s==="All"||s.toLowerCase()===J.slot+"s")).map(_);U+='<div class="cards">'+X.join("")+"</div>",X.length||(U+="<p>Open a chest or visit the shop to collect your first item.</p>"+et("Open chests","tab/Chests")),r==="Shop"&&(U+="<p>Earn 10 gems every 100 XP and 5 gems per daily challenge. "+et("View rewards","tab/Daily","earnLink")+"</p>")}else if(r==="Packs")U=x();else if(r==="Chests")if(h)U='<div class="reveal"><small>NEW IN YOUR LOCKER</small><img src="'+i(h)+'"><h3>'+Mt[h].name+"</h3>"+et("Equip now","item/"+h,"pay")+et("Back to chests","tab/Chests")+"</div>";else{U="<p>Each chest has its own collection. Get one new item with equal odds among those listed. Earn keys from Classic challenges and your first "+3+" Classic landings each day.</p>";for(let[V,X]of Nf.entries()){let J=Nl(L,V);U+='<div class="line"><div><strong>'+X+"</strong><details><summary>"+J.length+" items left</summary><p>"+J.map(K=>K.name).join(" \xB7 ")+"</p></details></div>"+et(J.length?"Open "+Ot(As[V],"keys"):"Complete","open/"+V,"pay",!J.length||As[V]>L.keys)+"</div>"}U+=et("Earn keys","tab/Daily")}else if(r==="Daily"){U='<div class="feature"><small>DAILY DROP \xB7 '+N+" UTC</small><h3>One course for everyone</h3>"+et("Play Classic","daily","pay")+"</div><h3>Ride rewards</h3><p>Finish a full coin line for +"+Du+" coins. Keep a streak going for 2\xD7 from the fifth pickup. Collect a coin and ride for 2 seconds for +"+3+" coins once per run.</p><h3>Classic challenges</h3>",ae.online?U+='<p>Invite up to 19 friends. The longest survivor wins. Everyone starts after 30 seconds.</p><div class="line">'+et("Host heat","host")+'<input placeholder="Room code" id="room" maxlength="6">'+et("Join","join")+'</div><div id="raceBox"></div>':ae.available&&(U+=et("Cloud profile for multiplayer","tab/Profile")),kf.forEach((J,K)=>U+='<div class="line">'+J+(L.day===N&&L.missions.includes(K)?"<b>Done \u2713</b>":"<div>"+Ot(10)+" "+Ot(1,"keys")+" "+Ot(5,"gems")+"</div>")+"</div>");let V=L.day===N&&L.landings||0;U+='<div class="line">Classic landings \xB7 '+V+" / "+3+"<b>"+Ot(1,"keys")+" each</b></div><p>"+L.xp+" XP \xB7 "+(100-L.xp%100)+" XP until your next 10 gems</p>";let X=L.month===D?L.stars:0;U+="<h3>Sunset season \xB7 "+D+'</h3><progress value="'+Math.min(400,X)+'" max="400"></progress><p>'+Math.min(400,X)+" / 400 XP \xB7 Every 40 XP earns 25 coins"+(Rr("pass")?" and "+75+" gems":"")+".</p>"}else r==="Records"?(U='<div class="filters">'+["classic","boosted"].map(V=>et(V,"board/"+V,V===a?"selected":"chip")).join("")+'</div><div class="filters">'+["today","week","all"].map((V,X)=>et(["Today","7 days","All time"][X],"range/"+V,V===o?"selected":"chip")).join("")+"</div><h3>"+(ae.online?"Global":"Personal")+' top 10</h3><div id="scores">Loading\u2026</div>',gm(a,o).then(V=>{w===c&&(st("#scores").innerHTML=V.map((X,J)=>'<div class="line">#'+(J+1)+" "+(X.name||X.day)+"<b>"+t(X.time)+"</b>"+et("Race","race/"+X.seed)+"</div>").join("")||"<p>Finish a run to set a record.</p>")}).catch(()=>jt("Could not load scores"))):(U="<h3>Level "+(1+Math.floor(L.xp/100))+'</h3><progress max="100" value="'+L.xp%100+'"></progress><p>'+L.xp+" XP \xB7 "+L.runs+" runs \xB7 Slide "+(1+L.stage)+" reached</p><h3>"+(ae.online?"Cloud profile \xB7 "+ae.id.slice(0,6):"Device profile")+"</h3>",ae.online?(ae.ads&&(U+=et("Ad privacy options","privacy")),U+="<p>Your private recovery code opens this profile on another device. Keep it secret.</p>"+et(p?"Hide code":"Show recovery code","reveal")+(p?'<input readonly value="'+ae.token+'">':"")+et("Refresh balances","refresh")+(ae.native?et("Restore purchases","restore"):"")+et("Switch to device profile","logout")+et("Delete cloud profile","delete")):ae.available?U+="<p>Cloud profiles start separately. Your device progress stays here.</p>"+et("Create cloud profile","new")+'<input id="code" autocomplete="off" type="password" placeholder="Private recovery code">'+et("Load cloud profile","login"):U+="<p>Progress is saved in this browser. Cloud sync is offline.</p>",U+="<h3>Crash clips</h3><p>Save the last ten seconds of play. Only the game canvas is captured.</p>"+et(ae.record?"Recording on":"Recording off","clip"));Na.innerHTML=U}function b(w){return!Rr(w)&&ae.prices[w]&&window.confirm("Purchase "+Zi[w].name+" for "+ae.prices[w]+`?

`+y(w))}async function P(w,L,N){let D=await nc(w,L);if(c!==N||!Fi.open)return;let G=Math.ceil(D.wait/1e3);if(G<=0)return D.rows.length<2?(jt("No other riders joined"),M()):(Fi.close(),e(!1,D.seed,!1,D.code));st("#raceBox").textContent="Code "+D.code+" \xB7 "+D.rows.length+"/20 riders \xB7 Starts in "+G+"s",f=setTimeout(()=>P(D.code,!1,N).catch(U=>jt(U.message)),Math.min(1e3,D.wait))}async function I(w){if(l)return;let[L,N]=w.split("/");l=!0;try{if(L==="privacy"&&await ae.native.privacy(),L==="host"||L==="join")return clearTimeout(f),await P(L==="host"?"":st("#room").value.trim().toUpperCase(),L==="host",++c);if(L==="tab")return m(N);if((L==="filter"||L==="back")&&(u=d="",L==="filter"&&(s=N,Na.scrollTop=0)),L==="board"&&(a=N),L==="range"&&(o=N),L==="clip"){ae.record=!ae.record;try{localStorage.setItem("dream.clip",ae.record?"on":"off")}catch{}}if(L==="daily"||L==="race")return Fi.close(),e(!1,L==="daily"?Su(zn()):Number(N));if(L==="item"){let D=Mt[N];if(!ae.p.owned.includes(N)&&D.slot!=="boost"&&d!==N){if(ae.p[D.currency]<D.cost){d="",u=N,M(),Na.querySelector(".getMore")?.scrollIntoView({block:"nearest"});return}u="",d=N,M();return}await ic({type:L,id:N}),u=h=d="",jt(D.slot==="boost"?ae.p.selected?"Boost ready for next run":"Boost removed":ae.p.gear[D.slot]===N?D.name+" equipped":"Unequipped")}if(L==="open"&&(h=await ic({type:"chest",index:Number(N)}),Na.scrollTop=0),L==="clear"&&await ic({type:L}),L==="new"&&await tc(),L==="login"){let D=st("#code").value.trim();if(!D)throw Error("Enter a recovery code");await tc(D)}if(L==="reveal"&&(p=!p),L==="delete"&&window.prompt("Permanently delete your Dream Drop cloud profile, inventory, wallet and scores? Store receipts are retained separately. Type DELETE to confirm.")==="DELETE")return await dm();if(L==="logout"&&window.confirm("Saved your private recovery code? Without it you cannot return to this cloud profile."))return Vu();(L==="login"||L==="new")&&(st("#continue").hidden=st("#adContinue").hidden=st("#adDouble").hidden=!0),L==="buy"&&b(N)&&await vm(N),L==="restore"&&await ae.native.restore(),(L==="refresh"||L==="restore")&&await Xu(),Fi.open?M():g()}catch(D){jt(D.message)}finally{l=!1}}return Fi.addEventListener("click",w=>{let L=w.target.closest("button")?.dataset.action;L&&I(L)}),g}var rc=class{constructor(){this.canvas=document.createElement("canvas"),this.canvas.width=360,this.canvas.height=640,this.ctx=this.canvas.getContext("2d",{alpha:!1}),this.frames=[]}reset(){this.frames=[],this.next=0}capture(e,t,i){if(!globalThis.MediaRecorder||!this.canvas.captureStream||t<this.next)return;this.next=t+1/12;let r=this.ctx,s=e.width,a=e.height,o=Math.max(360/s,640/a);r.drawImage(e,(360-s*o)*.5,(640-a*o)*.5,s*o,a*o),r.save(),r.font="26px Anton",r.textAlign="center",r.lineWidth=5,r.strokeStyle="#09275a";for(let[l,c,h]of[["DREAM DROP",52,"#ffdf18"],[i,595,"white"]])r.strokeText(l,180,c),r.fillStyle=h,r.fillText(l,180,c);r.restore(),this.frames.push(this.canvas.toDataURL("image/jpeg",.79)),this.frames.length>120&&this.frames.shift()}async export(){let e=this.canvas.captureStream(24);try{let t=new MediaRecorder(e),i=[],r=new Promise((l,c)=>{t.onstop=l,t.onerror=c});t.ondataavailable=l=>i.push(l.data);let s=new Image;t.start();for(let l of this.frames)s.src=l,await s.decode(),this.ctx.drawImage(s,0,0),await new Promise(c=>setTimeout(c,83));t.stop(),await r;let a=new File(i,["DreamDrop.",t.mimeType.includes("mp4")?"mp4":"webm"].join(""),{type:t.mimeType.split(";")[0]}),o=document.createElement("a");return o.href=URL.createObjectURL(a),o.download=a.name,o.click(),setTimeout(()=>URL.revokeObjectURL(o.href),6e4),a}finally{e.getTracks().forEach(t=>t.stop())}}};var Ct=A,ju=new Ct(0,1,0),Fa=new Ct,qu=new Ct,Sm=(n,e,t)=>n*1048576+e*1024+t,Yu=class{constructor(e,t){this.grid=new Map;for(let i of e.chunks.values()){let{points:r,rows:s}=i.userData.surface;for(let{start:a,steps:o}of s){let l;for(let c=0;c<=o;c++){let h=a+112*c;if(Math.abs(r.getZ(h+22)-t.z)>74||Math.abs(r.getX(h+22)-t.x)>54||r.getY(h+22)>t.y+16){l=null;continue}let d=[];for(let u=0;u<=44;u+=4)d.push(new Ct().fromBufferAttribute(r,h+u));if(l)for(let u=1;u<d.length;u++)this.add(l[u-1],l[u],d[u]),this.add(l[u-1],d[u],d[u-1]);l=d}}}}add(e,t,i){let r=new Kt(e,t,i),s=e.clone().min(t).min(i).addScalar(-.36).divideScalar(2).floor(),a=e.clone().max(t).max(i).addScalar(.36).divideScalar(2).floor();for(let o=s.x;o<=a.x;o++)for(let l=s.y;l<=a.y;l++)for(let c=s.z;c<=a.z;c++){let h=Sm(o,l,c);this.grid.has(h)||this.grid.set(h,[]),this.grid.get(h).push(r)}}collide(e){let t=e.p,i=this.grid.get(Sm(Math.floor(t.x/2),Math.floor(t.y/2),Math.floor(t.z/2)));if(!i)return;let r=e.radius+.055,s=r*r;for(let a of i){a.closestPointToPoint(t,qu);let o=t.distanceToSquared(qu);o<s&&o>1e-12&&(s=o,e.normal.subVectors(t,qu).normalize())}s<r*r&&(t.addScaledVector(e.normal,r-Math.sqrt(s)),e.hit="slide")}},Ov=new Qt(1,22,15),sc=n=>new ei({color:n,roughness:.52});function Ki(n,e,t,i,r,s=0,a=0,o=0){let l=new $e(Ov,e);return l.scale.set(t,i,r),l.position.set(s,a,o),n.add(l),l}var ac=class{constructor(e,t,i){this.city=e,this.world=i,this.root=new it,t.add(this.root),this.hide(),this.joints=[],this.links=[],this.limbs=[];let r=(f,g,m,v,y=1)=>{let _={home:new Ct(f,g,m),p:new Ct,last:new Ct,v:new Ct,normal:new Ct,radius:v,inv:1/y};return this.joints.push(_),_},s=(f,g,m,v)=>{let y=f.home.distanceTo(g.home);this.links.push({a:f,b:g,lo:m??y,hi:v??y})},a=this.hip=r(0,0,0,.21,3),o=this.chest=r(0,.51,.12,.234,3),l=this.head=r(0,.89,.105,.206,1.5),c=[a,o];for(let f of[-1,1]){let g=r(.265*f,.57,.12,.122,1.35),m=r(.158*f,0,0,.136,1.6);c.push(m,g);let v=r(.51*f,.41,-.19,.087),y=r(.65*f,.63,-.54,.095),x=r(.226*f,.16,-.53,.128,1.2),_=r(.28*f,.035,-1.102,.109);for(let[M,b,P,I]of[[m,x,_,!0],[g,v,y,!1]])s(M,b),s(b,P),s(M,P,I?.38:.24,I?1.13:.85),this.limbs.push({a:M,b,c:P,leg:I,side:f,...Ia(this.root,f,I)});s(l,g,.34,.5),s(o,x,.44,1.06),s(a,v,.32,1.02)}for(let f=0;f<c.length;f++)for(let g=0;g<f;g++)s(c[f],c[g]);s(o,l),s(a,l,.78,.94),s(this.limbs[0].b,this.limbs[2].b,.24,1.08),this.torso=new it,this.root.add(this.torso);let h=sc(796745),d=sc(16734233),u=sc(316380),p=sc(13404002);Ki(this.torso,h,.329,.206,.206),Ki(this.torso,d,.304,.376,.197,0,.37),Ki(this.torso,h,.302,.052,.2,0,.28),Ki(this.torso,h,.293,.05,.198,0,.47),Ki(this.torso,p,.102,.21,.105,0,.697),this.face=new it,this.root.add(this.face),Ki(this.face,p,.176,.211,.178),Ki(this.face,u,.194,.158,.2,0,.087,.012),Ki(this.face,h,.196,.047,.206,0,.021,0);for(let f of[-1,1])Ki(this.face,u,.083,.056,.036,f*.08,.018,-.17);Ki(this.face,h,.047,.043,.012,0,-.1,-.158),this.rig=c,this.cameraPos=new Ct}hide(){this.root.visible=!1,this.world.uniforms?.bodyPoint.value.set(0,9999,0)}begin(e){this.t=0,this.contact=-1,this.done=!1,this.flash=0,this.floorHit="",this.root.visible=!0;let t=new Ct(e.x,e.y+.44,-e.travel);this.surfaces=new Yu(this.world,t),this.ceiling=this.city.datum;for(let s of this.city.rows?.values()??[])for(let a of s.solids)this.ceiling=Math.max(this.ceiling,this.city.datum+a.top);this.sign=Math.sign(e.x-e.list[1].x||e.vx||1),this.cameraPos.copy(t).add(new Ct(this.sign*1.6,2.68,2.55));let i=new Ct(-6.8,this.sign*3.8,7.2*this.sign),r=new Ct(e.vx,e.vy,-e.airForward).clampLength(0,90);for(let s of this.joints)s.p.copy(s.home).applyAxisAngle(ju,-e.yaw),s.v.crossVectors(i,s.p).add(r),s.p.add(t),s.hit="";this.surface="",this.cooldown=0,this.lastHit=-1,this.pose()}substep(e,t){let i=this.city.datum;for(let s of this.joints)s.last.copy(s.p),s.v.y-=(this.contact<0?65+Math.min(140,this.t*145):24)*e,s.v.multiplyScalar(Math.exp(-e*.15)),s.p.addScaledVector(s.v,e),s.hit="";for(let s of this.joints)s.ground=s.p.y>this.ceiling+1?null:this.city.surface(s.p.x,s.p.z);for(let s=0;s<8;s++){for(let{a,b:o,lo:l,hi:c}of this.links){Fa.subVectors(o.p,a.p);let h=Fa.length();h<1e-7||h>=l&&h<=c||(Fa.multiplyScalar((h-Ce(h,l,c))/(h*(a.inv+o.inv))),a.p.addScaledVector(Fa,a.inv),o.p.addScaledVector(Fa,-o.inv))}if(!(s!==2&&s!==5))for(let a of this.joints){if(this.surfaces.collide(a),!a.ground)continue;let o=a.ground;if(a.p.y<=o.y+a.radius){if(o.y>a.last.y+.26&&(this.city.surface(a.last.x,a.last.z).y<=a.last.y+.26&&(a.p.x=a.last.x,a.p.z=a.last.z,a.normal.set(-a.v.x,0,-a.v.z).normalize(),a.hit=o.kind),o=this.city.surface(a.p.x,a.p.z,a.last.y+.26),a.p.y>o.y+a.radius))continue;a.p.y=o.y+a.radius,a.normal.copy(ju),this.floorHit=o.kind,this.done=!0,a.hit=o.kind}}}let r=0;for(let s of this.joints){let a=-s.v.dot(s.normal);s.v.subVectors(s.p,s.last).divideScalar(e),s.hit&&(this.lastHit=this.t,r=Math.max(r,a),this.contact<0&&(this.contact=0,this.surface||=s.hit,this.city.uniforms?.impact.value.set(s.p.x,s.p.y-i,s.p.z)),a>3&&this.cooldown<=0&&(t.event("bounce",Math.min(1,a/22)),this.cooldown=.115,this.flash=Math.min(.42,a/80)),s.v.addScaledVector(s.normal,-s.v.dot(s.normal)),s.v.multiplyScalar(a>2?.61:Math.exp(-e*10)),a>.9&&s.v.addScaledVector(s.normal,Math.min(6,a*.31))),s.v.clampLength(0,112)}if(r>19){let s=Math.sqrt(16/r);for(let a of this.joints)a.v.multiplyScalar(s)}}step(e,t,i){this.t+=t,this.cooldown-=t,this.flash*=Math.exp(-t*13),this.contact>=0&&(this.contact+=t);let r=Math.max(2,Math.ceil(this.hip.v.length()*t/(this.hip.p.y<this.city.datum+178?.19:.089)));for(let o=0;o<r;o++)if(this.substep(t/r,i),this.done)return;this.pose(),this.world.uniforms?.bodyPoint.value.copy(this.hip.p);let s=this.chest.p,a=s.clone().add(new Ct(this.sign*1.56,2.4,2.25));if(this.cameraPos.lerp(a,1-Math.exp(-t*13)),this.cameraPos.y=Math.max(this.cameraPos.y,s.y+1.75),this.contact>0&&this.t-this.lastHit>.36&&this.hip.v.y<-7&&(this.contact=-1),this.contact>.72&&this.t-this.lastHit<.1){for(let o of this.joints)o.v.x+=22*this.sign,o.v.y+=17;this.contact=-1}}pose(){let e=new Ct().subVectors(this.chest.p,this.hip.p).normalize(),t=new Ct().subVectors(this.rig[5].p,this.rig[3].p).normalize(),i=new Ct().crossVectors(t,e).normalize();t.crossVectors(e,i),this.torso.position.copy(this.hip.p),this.torso.quaternion.setFromRotationMatrix(new Se().makeBasis(t,e,i)),this.face.quaternion.copy(this.torso.quaternion),this.face.position.copy(this.head.p);for(let r of this.limbs){r.fit(r.a.p,r.b.p,r.c.p);let s=new Ct().subVectors(r.c.p,r.b.p).normalize();r.leg&&s.addScaledVector(e,1.4).normalize(),r.end.quaternion.setFromUnitVectors(ju,s),r.leg||r.end.userData.flex(.3,.82)}}frame(e){e.position.copy(this.cameraPos),e.lookAt(this.chest.p),Kl(e)}};var Oi=A,Oa=class{constructor(e){this.p=e.clone(),this.v=new Oi}step(e,t,i,r){this.v.addScaledVector(e.clone().sub(this.p),r*i).addScaledVector(t,r),this.v.multiplyScalar(Math.exp(-Math.sqrt(i)*1.18*r)),this.p.addScaledVector(this.v,r)}constrain(e,t){this.p.sub(e).normalize().multiplyScalar(t).add(e)}};function Bv(n,e){let t=new Oi(.19*e,-.7,-.09),i=new Oa(new Oi(.26*e,-.61,-.7)),r=new Oa(new Oi(.3*e,-.77,-1.29)),s=new Oa(new Oi(.82*e,-.62,-.43)),a=Ia(n,e,!0),o=Ia(n,e,!1),l=a.end,c=o.end,h=new Oi,d=new Oi(.29*e,-.41,.05),u=0;return(p,f,g,m,v)=>{if(g.time<=p){i.p.set(.26*e,-.61,-.7),r.p.set(.3*e,-.77,-1.29),s.p.set(.82*e,-.62,-.43);for(let D of[i,r,s])D.v.set(0,0,0);u=0}let y=g.air,x=m?1:y?.48:0,_=g.impact,M=f*(m?11:6)+e*1.46,b=Ce(g.roll,-.52,.52),P=Math.sin(g.pitch),I=new Oi(-Ce(g.vx,-7,7)*.96+b*13,_*(36+e*13*Math.sin(3*f))+x*11*Math.sin(M),x*Math.cos(M)*14),w=m?23:y?54:128;i.step(new Oi(e*(.22+.1*x),-.63-.12*g.rescueView+.245*x+.017*Math.sin(M)+e*.058*b-.045*P,-.69),I,w,p),i.constrain(t,.63),r.step(new Oi(e*(.235+x*.23),-.822-.17*g.rescueView+.29*x+.02*Math.cos(M)+e*.09*b-.078*P,-1.26),I.multiplyScalar(1.45),w,p),r.constrain(i.p,.606),a.fit(t,i.p,r.p),l.rotation.set(-.34+Math.sin(M)*(.05+.57*x)+b*e*.18,e*.15,-e*(.21+x*.35));let L=Ce(-e*b*1.25+Math.max(0,-P-.5)*.52,0,.69),N=Ce(.06+L+x*1.22+_*.34,.02,1);u+=(N-u)*(1-Math.exp(-p*17)),s.step(new Oi(e*(.55+.22*u-(.15+.175*u)*v),-.8+u*1.07+.044*Math.sin(M),-.52-.38*u-.24*v),I.multiplyScalar(.7),w*1.6,p),s.constrain(d,1.04),h.lerpVectors(d,s.p,.42),h.x+=e*(.18-.05*u),h.y-=.13+.065*u,h.z+=.057,o.fit(d,h,s.p),c.rotation.set(-1.2+.58*u+.34*x*Math.cos(M),-e*.31,e*(.21+.22*Math.sin(M)*x)),c.userData.flex(Ce(.48-.31*u+.21*x*Math.cos(M),.08,.87),.2+.74*u)}}var oc=class{constructor(){this.scene=new oi,this.cam=new mt(75,1,.02,6),this.root=new it,this.scene.add(this.root),this.light=new mn(16773850,2.05),this.light.position.set(-3,6,2),this.ambient=new Ri(16773865,6342911,1.55),this.scene.add(this.light,this.ambient),this.limbs=[-1,1].map(r=>Bv(this.root,r)),this.spray=new je;let e=510,t=new Float32Array(e*3);this.spray.setAttribute("position",new Tt(t,3));let i=new ot({transparent:!0,depthWrite:!1,vertexShader:`void main(){vec4 p=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*p;gl_PointSize=min(24.,(2.+8.*fract(position.z*7.))/-p.z);}`,fragmentShader:`void main(){
        vec2 uv=(gl_PointCoord-.5)*2.;
        uv.x*=1.17;
        float r=length(uv);
        float rim=smoothstep(.38,.82,r);
        float glint=1.-smoothstep(.12,.44,length(uv+vec2(.28,.34)));
        vec3 water=mix(vec3(.47,.83,.96),vec3(.94,1.,1.),rim+glint);
        gl_FragColor=vec4(water,(1.-smoothstep(.69,1.,r))*(.30+.49*rim+.66*glint));
      }`});this.mist=new na(this.spray,i),this.mist.frustumCulled=!1,this.scene.add(this.mist),this.drops=Array.from({length:e},()=>[Math.random(),Math.random(),Math.random(),Math.random()])}update(e,t,i,r,s){for(let l of this.limbs)l(e,t,i,r,Ce((1-s)*1.88,0,1));this.root.rotation.z=i.roll*.4,this.mist.visible=!r&&(!i.air||i.impact>.05);let a=Math.max(0,Math.sin(-i.pitch))*.18+.59*i.wash,o=this.spray.attributes.position;for(let l=0;l<this.drops.length;l++){let[c,h,d,u]=this.drops[l],p=(t*(1.5+d)+h)%1,f=i.impact*1.05+(i.air?0:.44+a);o.setXYZ(l,(l%2?-1:1)*(.17+c*.4+p*.56),-.93+f*(.52+u)*4*p*(1-p),-1.9+1.75*p)}o.needsUpdate=!0}draw(e,t){Kl(t),this.cam.aspect=t.aspect,this.cam.fov=t.aspect<1?94:76,this.cam.updateProjectionMatrix(),e.clearDepth(),e.render(this.scene,this.cam)}};var lc=class{unlock(){if(this.ctx){this.ctx.resume();return}let e=this.ctx=new AudioContext;this.out=e.createGain(),this.out.connect(e.destination),this.out.gain.value=this.muted?0:.55,this.noise=e.createBuffer(2,3*e.sampleRate,e.sampleRate);for(let t=0;t<2;t++){let i=this.noise.getChannelData(t);for(let r=0;r<i.length;r++)i[r]=Math.random()*2-1}this.water=this.hiss(3200,0),this.wind=this.hiss(340,0)}hiss(e,t,i){let r=this.ctx,s=r.currentTime,a=r.createBufferSource(),o=r.createGain(),l=r.createBiquadFilter();return a.buffer=this.noise,a.loop=!0,l.type="bandpass",l.frequency.value=e,l.Q.value=.62,a.connect(l).connect(o).connect(this.out),o.gain.value=t,a.start(s,Math.random()*2),i&&(o.gain.exponentialRampToValueAtTime(.001,s+i),a.stop(s+i)),o.gain}bump(e,t=0){let i=this.ctx,r=i.currentTime+t,s=i.createOscillator(),a=i.createGain();s.connect(a).connect(this.out),s.frequency.setValueAtTime(e,r),s.frequency.exponentialRampToValueAtTime(32,r+.21),a.gain.setValueAtTime(.001,r),a.gain.linearRampToValueAtTime(.78,r+.018),a.gain.exponentialRampToValueAtTime(.001,r+.25),s.start(r),s.stop(r+.26)}event(e,t=0){if(this.ctx){if(e==="coin"){let i=this.ctx,r=i.currentTime,s=t===25?1470:t===5?1240:1010;for(let[a,o,l]of[[1,.102,.23],[2.37,.036,.13],[3.83,.016,.052]]){let c=i.createOscillator(),h=i.createGain();c.connect(h).connect(this.out),c.frequency.setValueAtTime(s*a*1.045,r),c.frequency.exponentialRampToValueAtTime(s*a,r+.012),h.gain.setValueAtTime(0,r),h.gain.linearRampToValueAtTime(o,r+.003),h.gain.exponentialRampToValueAtTime(1e-4,r+l),c.start(r),c.stop(r+l)}}if((e==="launch"||e==="fling")&&this.hiss(1320,.42,.35),e==="land"&&(this.hiss(2150-t*460,.3+t*.58,.34+t*.38),this.bump(117+t*38),t>.82&&this.hiss(510,t*.42,.39)),e==="death"&&this.hiss(500,.75,1.42),e==="bounce"&&(this.bump(100+80*t),this.hiss(530,.75*t,.24),this.hiss(2600,.48*t,.17)),e==="wake"){this.hiss(870,.88,.68);for(let i of[0,.22,.71,.92,1.5,1.71])this.bump(88,i)}}}update(e,t){if(!this.ctx)return;let i=this.ctx.currentTime,r=Math.max(0,-Math.sin(t.pitch));this.water.setTargetAtTime(e&&!t.air?.2+.16*r+.035*Math.sin(i*9):0,i,.08),this.wind.setTargetAtTime(e?(t.air?.72:.22+.22*r)*Math.min(t.v,41)/26:0,i,.14)}toggle(){this.muted=!this.muted,this.ctx&&this.out.gain.setTargetAtTime(this.muted?0:.55,this.ctx.currentTime,.025)}};var cc=class{constructor(){let e=this.scene=new oi;this.cam=new mt(75,1,.03,50),e.background=new xe(599127);let t=v=>new Yt({color:v});function i(v,y,x,_,M){let b=new $e(v,typeof y=="number"?new ei({color:y}):y);return e.add(b),b.position.set(x,_,M),b}let r=(v,y,x,_,M,b,P)=>i(new Lt(_,M,b),P,v,y,x),s=5779487;r(0,1.7,-4.05,12,5,.1,6256788),r(0,4,0,12,.1,9,10397884);for(let v of[-1,1])r(v*3.6,2,0,.1,5,9,6058897);for(let v=-15;v<=15;v++)r(v*.25,0,0,.248,.05,10,s);r(0,.41,0,2.68,.74,4.1,s),r(0,.8,0,2.65,.21,4.15,15857919);let a=new Ci(3.25,4.32,130,150),o=a.attributes.position;for(let v=0;v<o.count;v++){let y=o.getX(v),x=o.getY(v),_=.33*Math.exp(-((Math.abs(y)-.32)**2)*8-(x-.12)**2*1.74),M=Math.sin(18*y+3*Math.sin(x*4)+x*4)*.037+Math.cos(x*10+y*3)*.026,b=Math.max(0,Math.abs(y)-1.23)**1.6*2.2+Math.max(0,x-1.87)**1.3;o.setZ(v,_+M-b+.04*Math.sin(x*7+y*8)+.014*Math.sin(x*18-y*12))}a.computeVertexNormals();let l=i(a,8890838,0,1.12,0);l.rotation.x=-Math.PI/2,this.duvet=l.material,r(0,1,-3.98,9,.12,.14,s);let c=t(7715583);r(1.38,2.2,-3.95,2.38,2.32,.06,c);for(let v=0;v<90;v++){let y=.24+Math.random()*2.28,x=1.17+Math.random()*2.1;r(y,x,-3.9,.014,.014,.01,t(16777215))}for(let v=0;v<20;v++){let y=.22+Math.random()*.83;r(.32+v*.113,1.1+y/2,-3.89,.13,y,.03,t(2311799))}for(let v of[-1,0,1])r(1.38+1.16*v,2.2,-3.84,.08,2.42,.15,s);for(let v of[-1,1])r(1.38,2.2+v*1.16,-3.84,2.42,.11,.16,s);for(let v=0;v<12;v++)r(1.38,3.38-v*.092,-3.74,2.5,.046,.086,1520732).rotation.x=-.26;for(let v=0;v<16;v++)r((v<8?-.41:2.22)+v%8*.09,1.97,-3.57+.08*Math.sin(v*2),.13,3.31,.12,2176085);let h=new pr().load("assets/coast.png");h.colorSpace=It,r(-1.77,2.38,-3.95,1.94,1.1,.12,s),r(-1.77,2.38,-3.87,1.81,.94,.04,new Yt({map:h,color:9070983})),r(-2.03,.62,-1.16,1.16,1.24,.9,s);let d=new fs(16749111,4,5);d.position.set(-2.1,1.94,-1.2),e.add(d),i(new Zt(.24,.37,.43,32),t(16764023),-2.1,1.96,-1.24),i(new Zt(.042,.077,.55),s,-2.1,1.51,-1.24),i(new Zt(.2,.2,.05),s,-2.1,1.27,-1.24);let u=document.createElement("canvas");u.width=320,u.height=128;let p=u.getContext("2d");p.fillStyle="#0f1327",p.fillRect(0,0,320,128),p.font="bold 95px monospace",p.fillStyle="#ff6754",p.fillText("03:17",16,96);let f=new ra(u);f.colorSpace=It;let g=r(-1.75,1.4,-.85,.53,.23,.23,1710887);g.rotation.y=.86,i(new Ci(.51,.2),new Yt({map:f}),-1.65,1.4,-.77).rotation.y=.86;let m=this.moon=new fs(7518975,10,9);m.position.set(1.38,2.5,-3.28),e.add(m,new Ri(9221887,3416135,.57))}draw(e,t,i){let r=this.cam,s=1-Math.exp(-i*6)*Math.cos(i*9),a=.022*Math.sin(i*5);r.aspect=t,r.fov=t<1?94:75,r.updateProjectionMatrix(),r.position.set(-.12*s,1.36+s*.8+a,1.65-.72*s),r.rotation.set(.36-.73*s+a,.12*s,.09*Math.sin(i*8)*Math.exp(-i*1.3),"YXZ"),e.render(this.scene,r)}};var hc=class{constructor(e,t,i){this.id=e.pointerId,this.radius=Ce(Math.min(t,i)*.195,56,104),this.baseX=e.clientX-Ce((e.clientX/t-.5)*2.48,-.81,.81)*this.radius,this.baseY=e.clientY,this.move(e)}move(e){let t=e.clientX-this.baseX,i=this.baseY-e.clientY,r=Math.hypot(t,i),s=Ce((r-2.4)/(this.radius-2.4),0,1),a=s*(.57+.43*s);this.x=t/(r||1)*a,this.forward=i/(r||1)*a,r>this.radius&&(this.baseX=e.clientX-this.x*this.radius,this.baseY=e.clientY+this.forward*this.radius)}};var ti=A,kv=[38655,16732421,16717423,54710,16758784,6698990,9034262,16252159,16765460,16734720,724247,660546],Ba=kv.map(n=>new xe(n).convertLinearToSRGB());function Ju(n,e){let t=new je;for(let i of["position","normal","uv","tint"])t.setAttribute(i,new ye(n[i],i==="uv"?2:3));return t.setIndex(n.idx),new $e(t,e)}var Ku=()=>({position:[],normal:[],uv:[],tint:[],idx:[]});function $u(n,e,t,i,r,s,a,o,l){let c=n.position.length/3;n.position.push(e.x,e.y,e.z),n.normal.push(t.x,t.y,t.z),n.tint.push(i.r,i.g,i.b),n.uv.push(r,s),a&&l&&n.idx.push(c-o-1,c-o,c,c-o-1,c,c-1)}function zv(n,e,t){let i=n.position.length/3,r=Hn(e,t),s=r.length-1,a=e.colors[t],o=gt(e.seed^t*2946883),l=Ba[a].clone().lerp(Ba[(a+1+Math.floor(4*o()))%7],.46),c=26+o()*19,h,d=0;for(let u=0;u<=s;u++){let y=function(x,_,M,b,P){let I=St(p,x,_),w=Ca(p,M,b),L=new ti(w.x,w.y,-w.forward);$u(n,new ti(I.x,I.y,-I.forward),L,f,P,d,v++,112,u)},p=r[u];h&&(d+=Math.hypot(p.x-h.x,p.y-h.y,p.forward-h.forward)),h=p;let f=d>52&&d/c%1>.69?l:Ba[a],g=p.r,m=p.arc,v=0;for(let x=-22;x<=22;x++){let _=x*m/22;y(g*Math.sin(_),g*(1-Math.cos(_)),-Math.sin(_),Math.cos(_),x/22)}for(let x of[1,-1]){for(let _=0;_<=10;_++){let M=(x===1?_:10-_)*Math.PI/10-m;y(x*((g+.075)*Math.sin(m)+.075*Math.sin(M)),g-(g+.075)*Math.cos(m)+.075*Math.cos(M),x*Math.sin(M),Math.cos(M),x*1.1)}if(x===1)for(let _=22;_>=-22;_--){let M=_*m/22;y((g+.15)*Math.sin(M),g-(g+.15)*Math.cos(M),Math.sin(M),-Math.cos(M),1.25)}}}n.colliders.push({start:i,steps:s})}function Us(n,e,t,i,r=100,s=14){let a=e.computeFrenetFrames(r,!!e.closed),o=e.getLength();for(let l=0;l<=r;l++){let c=e.getPointAt(l/r),h=Ba[typeof i=="function"?i(l/r):i];for(let d=0;d<=s;d++){let u=d*2*Math.PI/s,p=a.normals[l].clone().multiplyScalar(Math.cos(u)).addScaledVector(a.binormals[l],Math.sin(u));$u(n,c.clone().addScaledVector(p,t),p,h,1.3,o*l/r,d,s+1,l)}}}function Gv(n,e,t,i){function r(s,a,o,l,c,h,d){for(let p=0;p<=14;p++){let f=p/14*Math.PI;for(let g=0;g<=28;g++){let m=g*Math.PI/14,v=Math.sin(f)*Math.sin(m),y=Math.cos(f),x=Math.sin(f)*Math.cos(m),_=new ti(v/l,y/c,x/h).normalize(),M=new ti((s+v*l)*i,a+y*c,o+x*h).multiplyScalar(t).add(e);_.x*=i,$u(n,M,_,Ba[d],1.35,2,g,29,p)}}}r(0,0,0,1.25,.8,.93,8),r(-.46,.9,.11,.8,.8,.8,8),r(-1.14,.74,.32,.48,.155,.44,9),r(-.94,1.06,.69,.094,.102,.094,10),r(-.95,1.102,.76,.028,.028,.028,7),r(.24,.02,.72,.69,.43,.26,8),r(1.06,.38,0,.38,.28,.39,8)}var Zu=new WeakMap;function wm(n){if(Zu.has(n))return Zu.get(n);let e=Qe(n,n.end).forward-n.forward,t=Math.ceil(e/2),i=e/t,r={1:new Float32Array(t+1).fill(22),[-1]:new Float32Array(t+1).fill(22)};for(let s of n.lanes)for(let a of Hn(n,s)){let[o,l,,,c,h]=Pu(a),d=Math.min(t,Math.ceil((h-n.forward+9)/i));for(let u=Math.max(0,Math.floor((c-n.forward-9)/i));u<=d;u++)r[1][u]=Math.max(r[1][u],l+10),r[-1][u]=Math.max(r[-1][u],10-o)}for(let s of Object.values(r)){for(let a=1;a<=t;a++)s[a]=Math.max(s[a],s[a-1]-.86*i);for(let a=t;a>0;a--)s[a-1]=Math.max(s[a-1],s[a]-.86*i)}return Zu.set(n,r),r}function Vv(n,e,t=!1,i){let r=new it,s=Ku(),a=gt(n.seed);s.colliders=[];for(let u of n.lanes)zv(s,n,u);if(n.i){let u=[],p=[];for(let m of n.lanes)for(let v of[-1,1])for(let y=0;y<24;y++){let x=(_,M)=>{let b=Qe(n,Vn(n,m)+_*rt(n.i)*.042,m),P=v*(b.r*(.68-.09*Math.sin(_*.25))+M),I=St(b,P,b.r-Math.sqrt(b.r*b.r-P*P)+.058);return[I.x,I.y,-I.forward]};u.push(...x(y,0),...x(y,.17),...x(y+1,0),...x(y,.17),...x(y+1,0),...x(y+1,.17))}for(let m of n.lanes)for(let v of[-1,1]){let y=Qe(n,Vn(n,m)+.6,m),x=y.x+v*(y.r*.94+.14),_=(M,b)=>[x-v*2.26*M,y.y+y.r*.6+4.55-2.6*b*(1-M*.68),-y.forward+.58*Math.sin(M*6)];for(let M=0;M<8;M++){let b=M/8,P=(M+1)/8;p.push(..._(b,0),..._(b,1),..._(P,0),..._(P,0),..._(b,1),..._(P,1))}}let f=new je;f.setAttribute("position",new ye(p,3)),r.add(new $e(f,new Yt({color:16770560,side:_t})));let g=new je;g.setAttribute("position",new ye(u,3)),r.add(new $e(g,new Yt({color:16383999,side:_t})))}if(n.i)for(let u of n.lanes)for(let p of[-1,1]){let f=Qe(n,Vn(n,u)+.6,u),g=f.x+p*(f.r*.94+.14),m=new ti(g,f.y+f.r*.6,-f.forward);Us(s,new cr(m,m.clone().add(new ti(0,4.55,0))),.13,v=>v<.6?7:8,6,8),Us(s,new cr(m.clone().add(new ti(0,4.46,0)),m.clone().add(new ti(-p*1.12,4.46,0))),.12,8,2,8)}for(let u of n.lanes)if(n.routes[u]?.kind==="levitate")for(let p=0;p<14;p++){let f=Qe(n,n.s+n.length*(.485+p*.011),u),g=new dn(Array.from({length:25},(m,v)=>{let y=(v/24-.5)*Math.PI*1.22,x=St(f,6.4*Math.sin(y),1.3+6.4*Math.cos(y));return new ti(x.x,x.y,-x.forward)}));Us(s,g,.46,p%3?7:n.color,26,7)}let o=Qe(n,n.end);for(let u of[-1,1]){let p=(n.color+(u>0?1:4))%7,f=a()*Math.PI*2,g=wm(n)[u],m=Array.from(g,(v,y)=>{let x=y/(g.length-1),_=Math.sin(Math.PI*x)**2,M=u*(v+_*(4+4*Math.sin(x*14+f))),b=n.i?n.y+(o.y-n.y)*Di(x)+_*Math.sin(x*11+f)*19:Qe(n,n.s+n.length*x).y;return new ti(M,b-9,-n.forward-(o.forward-n.forward)*x)});if(i){let v=i,y=wm(v)[u][0];for(let x=1;x<=60;x++){let _=x/60,M=Di(_),b=Math.sin(_*Math.PI)**2,P=g.at(-1)+(y-g.at(-1))*M,I=u*(P+b*(6+5*Math.cos(_*7+f)));m.push(new ti(I,o.y+(v.y-o.y)*M-9-b*15,-o.forward-v.gap*_))}}Us(s,new dn(m),1.9,v=>v%.155<.014?7:p,t?230:330,11)}let l=Ju(s,e);if(r.add(l),r.userData.surface={rows:s.colliders,points:l.geometry.attributes.position},n.i>3&&a()<.4){let u=Ku(),p=a()>.5?1:-1;for(let g=0;g<3;g++){let m=n.s+n.length*(.4+.155*g),v=Qe(n,m,p);Gv(u,new ti(p*(g?99:104),v.y+(g?4:8),-v.forward),g?1.75:5,p)}let f=Ju(u,e);r.add(f),r.userData.flock=f}if(n.i>=3)return r;let c=[];for(let u of n.lanes){let p=function(f,g){let m=Qe(n,g,u),v=St(m,f,m.r-Math.sqrt(m.r*m.r-f*f)+.11);return[v.x,v.y,-v.forward]};for(let f of[1.25,2.6,3.95])for(let g of[-1,1]){let m=n.end-f;for(let v=0;v<8;v++){let y=v/8,x=(v+1)/8;c.push(...p(y*g,m-y*.73),...p(x*g,m-x*.73),...p(y*g,m-y*.73-.47),...p(x*g,m-x*.73),...p(x*g,m-x*.73-.47),...p(y*g,m-y*.73-.47))}}}let h=new je;h.setAttribute("position",new ye(c,3));let d=new $e(h,new Yt({color:16773969,side:_t}));return d.name="launch-chevrons",r.add(d),r}var uc=164;function Hv(n,e,t){let i=gt(n^Math.imul(e+1,2654435761)),r=Ku(),s=Math.PI*2;for(let o of[-1,1]){let l=i()*s,c=1+Math.floor(i()*4),h=24+i()*84,d=Math.floor(i()*7),u=Array.from({length:81},(v,y)=>{let x=y/80,_=l+x*s*c,M=Math.sin(x*Math.PI)**2;return new ti(o*(124+13*M*Math.cos(_)),M*(h*Math.sin(_)-38),-uc*x)});Us(r,new dn(u),3.8,v=>v%.11<.02?(d+3)%7:d,156,9);let p=2+Math.floor(i()*5),f=42+i()*15,g=i()*142-98,m=Array.from({length:144},(v,y)=>{let x=s*y/144,_=f+11*Math.cos(x*p+l);return new ti(o*(178+24*Math.sin(x*p+l)),g+1.38*_*Math.sin(x),_*Math.cos(x)-uc*.5)});Us(r,new dn(m,!0),2+i()*2,v=>v%.25<.09?d:(d+2)%7,210,9)}for(let o=0;o<r.uv.length;o+=2)r.uv[o]=2;let a=Ju(r,t);return a.position.z=-uc*e,a}var dc=class{constructor(e,t=!1){this.compact=t,this.scene=e,Object.assign(this,Jf(e)),this.distant=new ot({vertexShader:this.pipe.vertexShader,fragmentShader:this.pipe.fragmentShader,uniforms:this.uniforms,transparent:!0,side:_t,forceSinglePass:!0}),this.chunks=new Map,this.skyline=new Map}simplify(){this.simple=!0,this.dome.visible=!1,this.pipe.dispose(),this.distant.dispose(),this.pipe=new ur({vertexColors:!0,side:_t,color:11848149});for(let e of this.chunks.values())this.simpleColors(e);for(let e of this.skyline.values())this.simpleColors(e)}simpleColors(e){e.traverse(t=>{let i=t.geometry?.getAttribute("tint");i&&(t.geometry.setAttribute("color",i),t.material=this.pipe)})}update(e,t,i){this.dome.position.copy(t.position),this.uniforms.clock.value=i,this.uniforms.rescue&&(this.uniforms.rescue.value=e.rescueView),this.uniforms.wash&&(this.uniforms.wash.value=e.air?0:Math.max(e.impact,e.wash)),this.uniforms.dream.value=.5-.5*Math.cos(e.s/280);let r=Math.floor(e.travel/uc);for(let[s,a]of this.skyline)(this.seed!==e.seed||s<r-2||s>r+2)&&(this.scene.remove(a),a.geometry.dispose(),this.skyline.delete(s));this.seed=e.seed;for(let s=r-2;s<=r+2;s++){if(!this.skyline.has(s)){let a=Hv(e.seed,s,this.simple?this.pipe:this.distant||this.pipe);this.simple&&this.simpleColors(a),this.skyline.set(s,a),this.scene.add(a)}this.skyline.get(s).position.y=this.uniforms.datum.value+245}for(let[s,a]of this.chunks)e.list.includes(s)||(a.traverse(o=>{o.geometry?.dispose(),o.material!==this.pipe&&o.material?.dispose()}),this.scene.remove(a),this.chunks.delete(s));for(let s of e.list){if(s!==e.track&&(s!==e.list[1]||!e.recovery&&s.s>e.s+e.list[1].gap+e.v*1.65))break;if(!this.chunks.has(s)){let o=Vv(s,this.pipe,this.compact,e.list[s===e.track?1:2]);this.simple&&this.simpleColors(o),this.chunks.set(s,o),this.scene.add(o)}let a=this.chunks.get(s).userData.flock;a&&(a.position.y=1.15*Math.sin(i*2))}}};var ce=n=>document.querySelector(n),za=matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>1;function Wv(){try{return new Il({canvas:ce("#view"),antialias:!za,alpha:!1})}catch(n){throw ce("#loading").textContent="This game needs WebGL 2",ce("#loading").style.fontSize="5vw",n}}var Ut=Wv(),En=new oi,nt=new mt(73,1,.15,1900);En.add(nt);var Am=new mn(16774629,2.2);Am.position.set(-3,6,2);En.add(Am,new Ri(16773865,7382220,1.65));var bn=new dc(En,za),vc=new Ps(En,bn.uniforms,Ut,za),Zn=new ac(vc,En,bn);function rd(){let n=innerWidth,e=innerHeight;!n||!e||(Ut.setPixelRatio(Math.min(devicePixelRatio,za?1.35:1.65,Math.sqrt((za?9e5:26e5)/(n*e)))),Ut.setSize(n,e,!1),nt.aspect=n/e,nt.fov=nt.aspect<1?101:81,nt.updateProjectionMatrix())}rd();addEventListener("resize",rd);var Ga=new oc,Mn=new lc,sd=new cc;Ut.autoClear=!1;var Va=n=>[Math.floor(n/60),Math.floor(n%60),Math.floor(n*100)%100].map(e=>String(e).padStart(2,"0")).join(":").replace(/:(\d\d)$/,".$1"),Ue,Xe,Jn=0,$i=0,wn=0,Tn=0,Dt=null,ci=new Set,Xv=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowLeft","ArrowDown","ArrowRight"]),ed=!1,Ir=!1,Bt,ka=!1,hi=!1,Bi,Cm=0,ad=new Ql(En,Ga,sd,Zn),od=bm(Ut,Kn,Va),xc=new rc;try{ae.record=localStorage.getItem("dream.clip")!=="off"}catch{}function ii(n,e){ce(n).textContent!==e&&(ce(n).textContent=e)}function Ns(n,e){ce(n+" use").setAttribute("href","#"+e)}function Lr(n){(n==="play"||n==="menu")&&(ud=gc=0),Ue=n,(n==="wake"||n==="menu")&&(bn.uniforms.theme.value=0),document.body.dataset.mode=n,Jn=0,ce("#hit").style.opacity=0,od(),ii("#start span",n==="over"?"Dream again":n==="paused"?"Resume":"Start run"),Ns("#start",n==="over"?"redo":"play"),ci.clear(),ce("#aim").hidden=!0,ce("#stick").hidden=!0,n!=="play"&&(wn=Tn=0,Dt=null)}function ld(){Xe=new Tr(35,Im),Bt=null,ce("#race").hidden=!0,Lr("menu")}var Qu=new URLSearchParams(location.search).get("seed"),pc=[];async function Kn(n=!1,e,t=!1,i){if(!(ka||hi||ce("#panel").open||!ce("#resend").hidden)){if(Mn.unlock(),Ue==="paused"){Lr("play"),Jn=2;return}if(!(Ue!=="menu"&&Ue!=="over")){ka=!0,ce("#wallet").disabled=!0,ce("#dock").inert=!0;try{let r=Ue==="menu"&&/^[0-9]{1,10}$/.test(Qu)&&Number(Qu)<=4294967295,s=e??(n||t?Xe.seed:r?Number(Qu):null);if(s===null)do s=Math.floor(Math.random()*4294967296);while(pc.includes(new Tr(s).track.start));let a=await pm(s,e!==void 0,t,i);Bt=new Ra(s,a,Im),ce("#race").hidden=!0,Rm(a.race),Xe=Bt.r,Bi=null,Cm=0;try{let o=JSON.parse(localStorage.getItem("dream.ghost.v12"));!Bt.boosted&&o?.seed===s&&(Bi=new Ra(s),Bi.record=o)}catch{}pc.unshift(Xe.track.start),pc.length=Math.min(2,pc.length),ad.wear(ae.p.gear),xc.reset(),wn=Tn=0,Dt=null,ce("#loot").innerHTML=Ot(0),ce("#toast").hidden=!0,Lr("play"),(t||a.boost==="skip")&&(Jn=2)}catch(r){jt(r.message)}finally{ka=!1,ce("#wallet").disabled=!1,ce("#dock").inert=!1}}}}var Em;async function Rm(n){if(clearTimeout(Em),!(!n||Bt?.options.race!==n||!ae.online))try{let e=await nc(n);if(Bt?.options.race!==n)return;let t=e.rows.findIndex(s=>s.me)+1,i=e.rows.filter(s=>s.alive).length,r=i?i+" still riding":"Finished \xB7 #"+t+" / "+e.rows.length;ce("#race").hidden=!1,ce("#race").textContent="Heat "+n+" \xB7 "+r,i&&(Em=setTimeout(()=>Rm(n),1500))}catch{}}function jv(n){od(),ii("#newBest",n.board+" \xB7 "+(n.record?"New best time":"Time survived")),ce("#earn").innerHTML=Ot(n.coins)+Ot(n.gems,"gems")+Ot(n.keys,"keys"),ce("#continue").hidden=!Hu(),ce("#continue").disabled=!ae.p.revives&&ae.p.coins<75,ce("#continue").innerHTML=ae.p.revives?"Revive free":"Revive "+Ot(75),ce("#adContinue").hidden=!ae.ads||!Hu()||!!ae.p.revives,ce("#adDouble").hidden=!ae.ads||!Bt.earned,ii("#adDouble","Watch ad for +"+Bt.earned.toLocaleString("en-US")+" coins"),ce("#resend").hidden=ce("#discard").hidden=!0}async function Pm(n=!1){hi=!0;try{jv(await(n?Wu():mm(Bt)))}catch{ii("#earn","Run not saved. Retry to reconnect."),ce("#resend").hidden=ce("#discard").hidden=!1}finally{hi=!1}}ce("#discard").onclick=()=>{!hi&&confirm("Discard this unsaved run? Its rewards and time will be lost.")&&(fm(),ce("#resend").hidden=ce("#discard").hidden=!0,ld())};ce("#resend").onclick=()=>{hi||Pm(!0)};ce("#continue").onclick=()=>Kn(!1,void 0,!0);for(let[n,e]of[["#adContinue","revive"],["#adDouble","double"]])ce(n).onclick=async()=>{if(!(hi||ka)){hi=!0;try{await xm(e),od(),ce(n).hidden=!0,e==="revive"?(hi=!1,await Kn(!1,void 0,!0)):jt("Extra coins added")}catch(t){jt(t.message)}finally{hi=!1}}};ce("#video").onclick=async()=>{if(!(ka||hi)){hi=!0;try{ed=!0,ii("#video","Saving\u2026"),await xc.export(),jt("Clip saved")}catch{jt("Video export unavailable on this device")}finally{ed=!1,ii("#video","Save clip"),hi=!1}}};ce("#share").onclick=async()=>{let n=new URL(location.protocol==="file:"||globalThis.dreamStore?"https://stuff.digiovanni.dev/slide/":location.href);n.search="?seed="+Xe.seed,n.hash="";let e="Can you beat "+Va(Xe.elapsed)+" on Dream Drop?";try{navigator.share?await navigator.share({title:"Dream Drop",text:e,url:n.href}):(await navigator.clipboard.writeText(e+" "+n.href),jt("Challenge link copied"))}catch(t){t.name!=="AbortError"&&prompt("Copy this challenge",n.href)}};function Im(n,e,t,i){if(Mn.event(n,n==="coin"?e.value:Xe.impact),n==="coin"){ad.coins.pickup(e,nt,$i);let r=ce("#loot");r.innerHTML=Ot(Bt.earned)+'<b class="combo">\xD72</b>';let s=document.createElement("strong");if(s.className="gain tier"+e.value+(i?" perfect":""),s.textContent="+"+(e.line?.credited||t).toLocaleString("en-US"),i){let a=document.createElement("small");a.textContent="Perfect line!",s.append(a)}r.append(s),s.onanimationend=()=>s.remove()}if(n==="rescue"&&jt("Bubble saved you!"),(n==="land"||n==="bounce")&&navigator.vibrate?.(n==="bounce"?36:18),n==="death"){if(!Bt.boosted&&Bt.tape.length<12e4)try{(!Bi||Xe.elapsed>Bi.record.time)&&localStorage.setItem("dream.ghost.v12",JSON.stringify({seed:Xe.seed,time:Xe.elapsed,tape:Bt.tape}))}catch{}ii("#reason",Xe.dead),ii("#score",Va(Xe.elapsed)),ii("#newBest","Saving\u2026");for(let r of["#continue","#adContinue","#adDouble"])ce(r).hidden=!0;ce("#earn").textContent="",Pm(),Lr("fall"),Zn.begin(Xe)}}function yc(){Ue==="play"?Lr("paused"):Ue==="paused"&&Kn()}ce("#start").onclick=()=>Kn();ce("#retry").onclick=()=>Kn(!0);ce("#home").onclick=()=>{!hi&&ce("#resend").hidden&&ld()};ce("#pause").onclick=yc;ce("#audio").onclick=()=>{Mn.unlock(),Mn.toggle(),Ns("#audio",Mn.muted?"silent":"loud"),ce("#audio").setAttribute("aria-label",Mn.muted?"Enable sound":"Mute sound")};document.fullscreenEnabled||(ce("#full").hidden=!0);ce("#full").onclick=async()=>{document.fullscreenElement?await document.exitFullscreen():document.fullscreenEnabled&&await document.documentElement.requestFullscreen()};document.onfullscreenchange=()=>Ns("#full",document.fullscreenElement?"small":"expand");var td=!1;function cd(n){n===td&&!Ir||(td=n,ii("#steerTip",n?"Hold to steer":"Move to steer"),ii("#paceTip",n?"Drag up or down":"Up or down for speed"),Ns("#tips > span:first-child",n?"drag":"cursor"),Ns("#tips > span:last-child","pace"))}cd(matchMedia("(pointer: coarse)").matches);var Sn=ce("#view"),Pr=Ut.getContext(),hd=!1,ud=0,gc=0,fc=new Uint8Array(4);function qv(){if(!(bn.simple||![0,3,24,90].includes(ud++))){for(let[n,e]of[[.5,.53],[.37,.69],[.63,.62]])if(Pr.readPixels(Math.floor(n*Pr.drawingBufferWidth),Math.floor(e*Pr.drawingBufferHeight),1,1,Pr.RGBA,Pr.UNSIGNED_BYTE,fc),fc[0]+fc[1]+fc[2]>30){gc=0;return}++gc<2||Pr.isContextLost()||(bn.simplify(),vc.simplify(),Ut.setClearColor(10017534),Ut.clear(),Ut.render(En,nt),Ue!=="menu"&&Ga.draw(Ut,nt))}}function dd(){rd(),ud=gc=0,id=performance.now(),mc=0}Sn.addEventListener("webglcontextlost",n=>{n.preventDefault(),hd=!0;for(let e of[En,Ga.scene,sd.scene])e.traverse(t=>{t.geometry?.dispose(),t.isInstancedMesh&&t.dispose()});Ue==="play"&&yc(),ce("#loading").textContent="Restoring graphics\u2026",ce("#loading").style.display="block"});Sn.addEventListener("webglcontextrestored",()=>{Ut.autoClear=!1,hd=!1,vc.index=null,bn.simple&&Ut.setClearColor(10017534),ce("#loading").style.display="",dd()});addEventListener("pageshow",dd);addEventListener("pagehide",n=>{n.persisted||(Ut.dispose(),Ut.forceContextLoss())});function Lm(){wn=Dt.x,Tn=Dt.forward;let n=ce("#stick");n.hidden=!1,n.style.left=Dt.baseX+"px",n.style.top=Dt.baseY+"px",n.style.width=n.style.height=2*Dt.radius+"px",n.firstElementChild.style.transform="translate("+wn*Dt.radius+"px,"+-Tn*Dt.radius+"px)"}function Dm(n){wn=Ce((n.clientX/innerWidth-.5)*2.35,-1,1),Tn=Ce((.5-n.clientY/innerHeight)*2,-1,1)}Sn.onpointermove=n=>{if(Ue==="play")if(n.pointerType==="mouse"){if(Dt||Ir)return;cd(!1),Dm(n)}else Dt?.id===n.pointerId&&(Dt.move(n),Lm())};Sn.onpointerdown=n=>{if(!(Ue!=="play"||n.button!==0)&&!Dt){if(cd(n.pointerType!=="mouse"),Ir=!1,ci.clear(),!td)return Dm(n);Sn.setPointerCapture(n.pointerId),Dt=new hc(n,innerWidth,innerHeight),Lm()}};function Yv(n){Dt?.id===n.pointerId&&(Dt=null,wn=Tn=0,ce("#stick").hidden=!0)}Sn.onpointerup=Sn.onpointercancel=Sn.onlostpointercapture=Yv;document.addEventListener("keydown",n=>{n.repeat||ce("#panel").open||n.target.matches("button:focus-visible")&&["Space","Enter"].includes(n.code)&&n.target.offsetWidth||(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&n.preventDefault(),Xv.has(n.code)&&Ue==="play"&&(Ir||(ii("#steerTip","Click for mouse"),ii("#paceTip","WASD or arrows"),Ns("#tips > span:first-child","cursor")),Ir=!0,wn=Tn=0,Dt=null,ce("#stick").hidden=!0,ci.add(n.code)),(n.code==="Escape"||n.code==="KeyP")&&yc(),n.code==="KeyR"&&Ue==="over"&&Kn(!0),n.code==="KeyM"&&ce("#audio").click(),n.code==="KeyF"&&ce("#full").click(),(n.code==="Space"||n.code==="Enter")&&(n.preventDefault(),Ue!=="play"&&Kn()))});document.addEventListener("keyup",n=>ci.delete(n.code));addEventListener("blur",()=>{ci.clear(),wn=Tn=0,Dt=null,ce("#stick").hidden=!0});document.addEventListener("visibilitychange",()=>{document.hidden&&Ue==="play"&&yc(),document.hidden||dd()});var Yn=new A;function Zv(){ce("#loot").classList.toggle("streak",Bt.combo>=5),ii("#timer",Va(Xe.elapsed));let n=ce("#aim");if(n.hidden=!Xe.flight,Xe.recovery){let e=Xe.coastHit(),t=Math.max(.08,(Xe.vy+Math.sqrt(Xe.vy**2+2*lt*Math.max(0,Xe.y-Xe.terrain)))/lt),i=e||Es(Xe,t);Yn.set(i.x,i.y+.1,-i.forward).project(nt),n.hidden=Yn.z>1||Yn.z<0,n.style.left=Ce(50+Yn.x*50,6,94)+"%",n.style.top=Ce(50-Yn.y*50,12,88)+"%",n.classList.toggle("aligned",!!e)}if(Xe.flight){let e=Xe.list[1],t=Xe.forecast(),i=t.aligned;Yn.set(t.x,t.y+.18,-e.forward-t.dist).project(nt),n.style.left=Ce(50+Yn.x*50,6,94)+"%",n.style.top=Ce(50-Yn.y*50,17,82)+"%",n.classList.toggle("aligned",i)}}function Jv(n){if(Jn+=n,$i+=n,Ue==="play"){let e=Number(ci.has("ArrowRight")||ci.has("KeyD"))-Number(ci.has("ArrowLeft")||ci.has("KeyA"));if(Xe.steer=Ir?e:wn,Xe.thrust=Ir?Number(ci.has("ArrowUp")||ci.has("KeyW"))-Number(ci.has("ArrowDown")||ci.has("KeyS")):Tn,Bi&&!Bi.r.dead){let t=Bi.record.tape[Cm++];t===void 0?Bi=null:Bi.tick(((t>>8)-127)/127,((t&255)-127)/127)}Bt.tick(Xe.steer,Xe.thrust)}else Ue==="fall"?(Zn.step(Xe,n,Mn),Zn.done&&(ce("#video").hidden=!ae.record||!xc.frames.length,Zn.hide(),Lr("wake"),Mn.event("wake"))):Ue==="wake"&&Jn>1.72&&Lr("over");Ue==="play"&&Ga.update(n,$i,Xe,!1,nt.aspect)}function Kv(){if(Ut.clear(),Ue==="wake"||Ue==="over"){let r=Ue==="wake"?Jn:Jn+1.72;sd.draw(Ut,nt.aspect,r);return}let n=Xe,e=n.flight?Math.min(1,n.airTime*2.1,Math.max(0,(n.list[1].s-n.s)/n.v)):n.rescueView,t=(nt.aspect<1?101:81)+(n.recovery?10:nt.aspect<1?-9:-13)*e;nt.fov!==t&&(nt.fov=t,nt.updateProjectionMatrix());let i=Math.sin($i*1.43);if(Ue==="menu")nt.position.set(i*.07,2.36+.035*i,0),nt.rotation.set(-.226+.003*i,.003*i,.003*i,"YXZ");else{let r=Ue==="play"?Math.exp(-Jn*4):0,s=.005+n.impact*.057,a=1.34;nt.position.set(n.x-a*Math.sin(n.twist)+n.clearance*Math.sin(n.heading),n.y+a*Math.cos(n.twist)*Math.cos(n.invert+(n.surfacePitch||0))+r*1.25-n.impact*.14+s*Math.sin($i*23),-(n.travel??n.s)+a*Math.sin(n.invert)-n.clearance*Math.cos(n.heading)),nt.rotation.set(n.pitch+s*Math.sin($i*28)-r*.04,-n.yaw,n.twist+n.roll+s*Math.sin($i*17),"YXZ"),Ue==="fall"&&(Zn.frame(nt),ce("#hit").style.opacity=Zn.flash)}if(nt.updateMatrixWorld(),Ue==="play"&&Zv(),Ue==="play"||Ue==="paused"||Ue==="fall"){let r=Xe.track.i<2?0:1+(Math.floor(Xe.track.i/2)+new Date().getUTCMonth())%3;r!==bn.uniforms.theme.value&&(bn.uniforms.theme.value=r,r&&jt(["","Neon coast","Lagoon","Candy skies"][r]))}vc.update(n),bn.update(n,nt,$i),ad.draw(Ue==="play"||Ue==="paused"?Bt:null,nt,$i,Bi?.r),Ut.render(En,nt),(Ue==="play"||Ue==="paused")&&Ga.draw(Ut,nt),(Ue==="menu"||Ue==="play"||Ue==="paused")&&qv()}var id=performance.now(),mc=0;function nd(n){if(hd||document.hidden||Pr.isContextLost()){requestAnimationFrame(nd);return}let e=Ce((n-id)*.001,0,.1);if(id=n,Ue!=="paused")for(mc+=e*(Ue==="play"?Bt.rate:1);mc>=1/120;)Jv(1/120),mc-=1/120;Mn.update(Ue==="play"||Ue==="fall"&&Zn.contact<0,Xe),!ce("#panel").open&&(!ed||Ue!=="over")&&Kv(),ae.record&&(Ue==="play"||Ue==="fall")&&xc.capture(Sn,$i,Va(Xe.elapsed)),requestAnimationFrame(nd)}await um();ld();ae.unavailable&&jt("Cloud unavailable. Using device profile.");requestAnimationFrame(nd);
/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
