var np=0,xh=1,sp=2;var yh=1,rp=2,ji=3,vr=0,Jt=1,_t=2,kn=0,_a=1,_h=2,Mh=3,bh=4,ap=5,xr=100,op=101,lp=102,cp=103,hp=104,up=200,dp=201,pp=202,fp=203,mp=204,gp=205,vp=206,xp=207,yp=208,_p=209,Mp=210,bp=211,Sp=212,wp=213,Tp=214,ll=0,cl=1,hl=2,Ma=3,ul=4,dl=5,pl=6,fl=7,Ep=0,Ap=1,Cp=2,gn=0,Rp=1,Pp=2,Ip=3,Lp=4,Dp=5,Up=6,Np=7;var Sh=300,yr=301,ms=302,ml=303,gl=304,ba=306,Qs=1e3,er=1001,tr=1002,Xi=1003,Fp=1004;var Sa=1005;var fi=1006,vl=1007;var vn=1008;var qi=1009,wh=1010,Th=1011,_r=1012,xl=1013,gs=1014,Ii=1015,Mr=1016,yl=1017,_l=1018,br=1020,Eh=35902,Ah=35899,Op=1021,Bp=1022,Li=1023,wa=1026,Ta=1027,Ml=1028,bl=1029,kp=1030,Ch=1031;var Rh=1033,Sl=33776,wl=33777,Tl=33778,El=33779,Ph=35840,Ih=35841,Lh=35842,Dh=35843,Uh=36196,Nh=37492,Fh=37496,Oh=37808,Bh=37809,kh=37810,zh=37811,Gh=37812,Vh=37813,Hh=37814,Wh=37815,Xh=37816,jh=37817,qh=37818,Yh=37819,Zh=37820,Jh=37821,Kh=36492,$h=36494,Qh=36495,eu=36283,tu=36284,iu=36285,nu=36286;var Kr=2300,To=2301,So=2302,ah=2400,oh=2401,lh=2402;var zp=3201;var Gp=0,Vp=1,vs="",It="srgb",ls="srgb-linear",$r="linear",tt="srgb";var os=7680;var Hp=512,Wp=513,Xp=514,su=515,jp=516,qp=517,Yp=518,Zp=519,ch=35044,Al=35048;var ru="300 es",ln=2e3,Qr=2001;var cn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i!==void 0&&i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ed=1234567,Ks=Math.PI/180,ir=180/Math.PI;function xs(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(Gt[255&n]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]+"-"+Gt[255&e]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[63&t|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[255&i]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]).toLowerCase()}function ke(n,e,t){return Math.max(e,Math.min(t,n))}function hh(n,e){return(n%e+e)%e}function Yr(n,e,t){return(1-t)*n+t*e}function Js(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function qt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid component type.")}}var Cl={DEG2RAD:Ks,RAD2DEG:ir,generateUUID:xs,clamp:ke,euclideanModulo:hh,mapLinear:function(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)},inverseLerp:function(n,e,t){return n!==e?(t-n)/(e-n):0},lerp:Yr,damp:function(n,e,t,i){return Yr(n,e,1-Math.exp(-t*i))},pingpong:function(n,e=1){return e-Math.abs(hh(n,2*e)-e)},smoothstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*(3-2*n)},smootherstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*n*(n*(6*n-15)+10)},randInt:function(n,e){return n+Math.floor(Math.random()*(e-n+1))},randFloat:function(n,e){return n+Math.random()*(e-n)},randFloatSpread:function(n){return n*(.5-Math.random())},seededRandom:function(n){n!==void 0&&(Ed=n);let e=Ed+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(n){return n*Ks},radToDeg:function(n){return n*ir},isPowerOfTwo:function(n){return!(n&n-1)&&n!==0},ceilPowerOfTwo:function(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))},floorPowerOfTwo:function(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))},setQuaternionFromProperEuler:function(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),d=r((e-i)/2),u=a((e-i)/2),p=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*d,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*d,o*c);break;case"ZXZ":n.set(l*d,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*p,o*c);break;case"YXY":n.set(l*p,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}},normalize:qt,denormalize:Js},ee=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ke(this.x,e.x,t.x),this.y=ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ke(this.x,e,t),this.y=ke(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ei=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],p=r[a+1],g=r[a+2],f=r[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=d);if(o===1)return e[t+0]=u,e[t+1]=p,e[t+2]=g,void(e[t+3]=f);if(d!==f||l!==u||c!==p||h!==g){let m=1-o,v=l*u+c*p+h*g+d*f,y=v>=0?1:-1,x=1-v*v;if(x>Number.EPSILON){let M=Math.sqrt(x),b=Math.atan2(M,v*y);m=Math.sin(m*b)/M,o=Math.sin(o*b)/M}let _=o*y;if(l=l*m+u*_,c=c*m+p*_,h=h*m+g*_,d=d*m+f*_,m===1-o){let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*d+l*p-c*u,e[t+1]=l*g+h*u+c*d-o*p,e[t+2]=c*g+h*p+o*u-l*d,e[t+3]=h*g-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"YZX":this._x=u*h*d+c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d-u*p*g;break;case"XZY":this._x=u*h*d-c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ke(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ad.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ad.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ke(this.x,e.x,t.x),this.y=ke(this.y,e.y,t.y),this.z=ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ke(this.x,e,t),this.y=ke(this.y,e,t),this.z=ke(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Lc.copy(this).projectOnVector(e),this.sub(Lc)}reflect(e){return this.sub(Lc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Lc=new A,Ad=new Ei,Ne=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],p=i[5],g=i[8],f=s[0],m=s[3],v=s[6],y=s[1],x=s[4],_=s[7],M=s[2],b=s[5],C=s[8];return r[0]=a*f+o*y+l*M,r[3]=a*m+o*x+l*b,r[6]=a*v+o*_+l*C,r[1]=c*f+h*y+d*M,r[4]=c*m+h*x+d*b,r[7]=c*v+h*_+d*C,r[2]=u*f+p*y+g*M,r[5]=u*m+p*x+g*b,r[8]=u*v+p*_+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,p=c*r-a*l,g=t*d+i*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let f=1/g;return e[0]=d*f,e[1]=(s*c-h*i)*f,e[2]=(o*i-s*a)*f,e[3]=u*f,e[4]=(h*t-s*l)*f,e[5]=(s*r-o*t)*f,e[6]=p*f,e[7]=(i*l-c*t)*f,e[8]=(a*t-i*r)*f,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Dc.makeScale(e,t)),this}rotate(e){return this.premultiply(Dc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Dc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Dc=new Ne;function au(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function nr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Jp(){let n=nr("canvas");return n.style.display="block",n}var Cd={};function sr(n){n in Cd||(Cd[n]=!0,console.warn(n))}function Kp(n,e,t){return new Promise(function(i,s){setTimeout(function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}},t)})}var Rd=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pd=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wm(){let n={enabled:!0,workingColorSpace:ls,spaces:{},convert:function(s,r,a){return this.enabled!==!1&&r!==a&&r&&a&&(this.spaces[r].transfer===tt&&(s.r=on(s.r),s.g=on(s.g),s.b=on(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===tt&&(s.r=$s(s.r),s.g=$s(s.g),s.b=$s(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===""?$r:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return sr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return sr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ls]:{primaries:e,whitePoint:i,transfer:$r,toXYZ:Rd,fromXYZ:Pd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:e,whitePoint:i,transfer:tt,toXYZ:Rd,fromXYZ:Pd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:It}}}),n}var qe=Wm();function on(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function $s(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var Os,Eo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Os===void 0&&(Os=nr("canvas")),Os.width=e.width,Os.height=e.height;let s=Os.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Os}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=nr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=255*on(r[a]/255);return i.putImageData(s,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*on(t[i]/255)):t[i]=on(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Xm=0,rr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=xs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Uc(s[a].image)):r.push(Uc(s[a]))}else r=Uc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Uc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Eo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var jm=0,Nc=new A,Ht=class n extends cn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,s=1001,r=1006,a=1008,o=1023,l=1009,c=n.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=xs(),this.name="",this.source=new rr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Nc).x}get height(){return this.source.getSize(Nc).y}get depth(){return this.source.getSize(Nc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];s!==void 0?s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i:console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qs:e.x=e.x-Math.floor(e.x);break;case er:e.x=e.x<0?0:1;break;case tr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Qs:e.y=e.y-Math.floor(e.y);break;case er:e.y=e.y<0?0:1;break;case tr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null,Ht.DEFAULT_MAPPING=Sh,Ht.DEFAULT_ANISOTROPY=1;var Ke=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],g=l[9],f=l[2],m=l[6],v=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-f)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+f)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,_=(p+1)/2,M=(v+1)/2,b=(h+u)/4,C=(d+f)/4,R=(g+m)/4;return x>_&&x>M?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=b/i,r=C/i):_>M?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=b/s,r=R/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=C/r,s=R/r),this.set(i,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(d-f)*(d-f)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-f)/y,this.z=(u-h)/y,this.w=Math.acos((c+p+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ke(this.x,e.x,t.x),this.y=ke(this.y,e.y,t.y),this.z=ke(this.z,e.z,t.z),this.w=ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ke(this.x,e,t),this.y=ke(this.y,e,t),this.z=ke(this.z,e,t),this.w=ke(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ao=class extends cn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ke(0,0,e,t),this.scissorTest=!1,this.viewport=new Ke(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new Ht(s);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:fi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new rr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},$t=class extends Ao{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ea=class extends Ht{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Xi,this.minFilter=Xi,this.wrapR=er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Co=class extends Ht{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Xi,this.minFilter=Xi,this.wrapR=er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mi=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Si):Si.fromBufferAttribute(r,a),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Za.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Za.copy(i.boundingBox)),Za.applyMatrix4(e.matrixWorld),this.union(Za)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zr),Ja.subVectors(this.max,zr),Bs.subVectors(e.a,zr),ks.subVectors(e.b,zr),zs.subVectors(e.c,zr),Rn.subVectors(ks,Bs),Pn.subVectors(zs,ks),ns.subVectors(Bs,zs);let t=[0,-Rn.z,Rn.y,0,-Pn.z,Pn.y,0,-ns.z,ns.y,Rn.z,0,-Rn.x,Pn.z,0,-Pn.x,ns.z,0,-ns.x,-Rn.y,Rn.x,0,-Pn.y,Pn.x,0,-ns.y,ns.x,0];return!!Fc(t,Bs,ks,zs,Ja)&&(t=[1,0,0,0,1,0,0,0,1],!!Fc(t,Bs,ks,zs,Ja)&&(Ka.crossVectors(Rn,Pn),t=[Ka.x,Ka.y,Ka.z],Fc(t,Bs,ks,zs,Ja)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Si).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(tn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),tn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),tn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),tn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),tn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),tn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),tn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),tn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(tn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},tn=[new A,new A,new A,new A,new A,new A,new A,new A],Si=new A,Za=new mi,Bs=new A,ks=new A,zs=new A,Rn=new A,Pn=new A,ns=new A,zr=new A,Ja=new A,Ka=new A,ss=new A;function Fc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ss.fromArray(n,r);let o=s.x*Math.abs(ss.x)+s.y*Math.abs(ss.y)+s.z*Math.abs(ss.z),l=e.dot(ss),c=t.dot(ss),h=i.dot(ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var qm=new mi,Gr=new A,Oc=new A,gi=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):qm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gr.subVectors(e,this.center);let t=Gr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=.5*(i-this.radius);this.center.addScaledVector(Gr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Oc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gr.copy(e.center).add(Oc)),this.expandByPoint(Gr.copy(e.center).sub(Oc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},nn=new A,Bc=new A,$a=new A,In=new A,kc=new A,Qa=new A,zc=new A,hn=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,nn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=nn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(nn.copy(this.origin).addScaledVector(this.direction,t),nn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Bc.copy(e).add(t).multiplyScalar(.5),$a.copy(t).sub(e).normalize(),In.copy(this.origin).sub(Bc);let r=.5*e.distanceTo(t),a=-this.direction.dot($a),o=In.dot(this.direction),l=-In.dot($a),c=In.lengthSq(),h=Math.abs(1-a*a),d,u,p,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let f=1/h;d*=f,u*=f,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Bc).addScaledVector($a,u),p}intersectSphere(e,t){nn.subVectors(e.center,this.origin);let i=nn.dot(this.direction),s=nn.dot(nn)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>s?null:((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>s?null:((o>i||i!=i)&&(i=o),(l<s||s!=s)&&(s=l),s<0?null:this.at(i>=0?i:s,t)))}intersectsBox(e){return this.intersectBox(e,nn)!==null}intersectTriangle(e,t,i,s,r){kc.subVectors(t,e),Qa.subVectors(i,e),zc.crossVectors(kc,Qa);let a,o=this.direction.dot(zc);if(o>0){if(s)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}In.subVectors(this.origin,e);let l=a*this.direction.dot(Qa.crossVectors(In,Qa));if(l<0)return null;let c=a*this.direction.dot(kc.cross(In));if(c<0||l+c>o)return null;let h=-a*In.dot(zc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},we=class n{constructor(e,t,i,s,r,a,o,l,c,h,d,u,p,g,f,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,d,u,p,g,f,m)}set(e,t,i,s,r,a,o,l,c,h,d,u,p,g,f,m){let v=this.elements;return v[0]=e,v[4]=t,v[8]=i,v[12]=s,v[1]=r,v[5]=a,v[9]=o,v[13]=l,v[2]=c,v[6]=h,v[10]=d,v[14]=u,v[3]=p,v[7]=g,v[11]=f,v[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Gs.setFromMatrixColumn(e,0).length(),r=1/Gs.setFromMatrixColumn(e,1).length(),a=1/Gs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,p=a*d,g=o*h,f=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=u-f*c,t[9]=-o*l,t[2]=f-u*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,g=c*h,f=c*d;t[0]=u+f*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=f+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,g=c*h,f=c*d;t[0]=u-f*o,t[4]=-a*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=f-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,p=a*d,g=o*h,f=o*d;t[0]=l*h,t[4]=g*c-p,t[8]=u*c+f,t[1]=l*d,t[5]=f*c+u,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,g=o*l,f=o*c;t[0]=l*h,t[4]=f-u*d,t[8]=g*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+g,t[10]=u-f*d}else if(e.order==="XZY"){let u=a*l,p=a*c,g=o*l,f=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+f,t[5]=a*h,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*h,t[10]=f*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ym,e,Zm)}lookAt(e,t,i){let s=this.elements;return si.subVectors(e,t),si.lengthSq()===0&&(si.z=1),si.normalize(),Ln.crossVectors(i,si),Ln.lengthSq()===0&&(Math.abs(i.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),Ln.crossVectors(i,si)),Ln.normalize(),eo.crossVectors(si,Ln),s[0]=Ln.x,s[4]=eo.x,s[8]=si.x,s[1]=Ln.y,s[5]=eo.y,s[9]=si.y,s[2]=Ln.z,s[6]=eo.z,s[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],p=i[13],g=i[2],f=i[6],m=i[10],v=i[14],y=i[3],x=i[7],_=i[11],M=i[15],b=s[0],C=s[4],R=s[8],w=s[12],I=s[1],N=s[5],D=s[9],G=s[13],U=s[2],V=s[6],W=s[10],J=s[14],K=s[3],ce=s[7],Me=s[11],me=s[15];return r[0]=a*b+o*I+l*U+c*K,r[4]=a*C+o*N+l*V+c*ce,r[8]=a*R+o*D+l*W+c*Me,r[12]=a*w+o*G+l*J+c*me,r[1]=h*b+d*I+u*U+p*K,r[5]=h*C+d*N+u*V+p*ce,r[9]=h*R+d*D+u*W+p*Me,r[13]=h*w+d*G+u*J+p*me,r[2]=g*b+f*I+m*U+v*K,r[6]=g*C+f*N+m*V+v*ce,r[10]=g*R+f*D+m*W+v*Me,r[14]=g*w+f*G+m*J+v*me,r[3]=y*b+x*I+_*U+M*K,r[7]=y*C+x*N+_*V+M*ce,r[11]=y*R+x*D+_*W+M*Me,r[15]=y*w+x*G+_*J+M*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14];return e[3]*(+r*l*d-s*c*d-r*o*u+i*c*u+s*o*p-i*l*p)+e[7]*(+t*l*p-t*c*u+r*a*u-s*a*p+s*c*h-r*l*h)+e[11]*(+t*c*d-t*o*p-r*a*d+i*a*p+r*o*h-i*c*h)+e[15]*(-s*o*h-t*l*d+t*o*u+s*a*d-i*a*u+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],g=e[12],f=e[13],m=e[14],v=e[15],y=d*m*c-f*u*c+f*l*p-o*m*p-d*l*v+o*u*v,x=g*u*c-h*m*c-g*l*p+a*m*p+h*l*v-a*u*v,_=h*f*c-g*d*c+g*o*p-a*f*p-h*o*v+a*d*v,M=g*d*l-h*f*l-g*o*u+a*f*u+h*o*m-a*d*m,b=t*y+i*x+s*_+r*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/b;return e[0]=y*C,e[1]=(f*u*r-d*m*r-f*s*p+i*m*p+d*s*v-i*u*v)*C,e[2]=(o*m*r-f*l*r+f*s*c-i*m*c-o*s*v+i*l*v)*C,e[3]=(d*l*r-o*u*r-d*s*c+i*u*c+o*s*p-i*l*p)*C,e[4]=x*C,e[5]=(h*m*r-g*u*r+g*s*p-t*m*p-h*s*v+t*u*v)*C,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*v-t*l*v)*C,e[7]=(a*u*r-h*l*r+h*s*c-t*u*c-a*s*p+t*l*p)*C,e[8]=_*C,e[9]=(g*d*r-h*f*r-g*i*p+t*f*p+h*i*v-t*d*v)*C,e[10]=(a*f*r-g*o*r+g*i*c-t*f*c-a*i*v+t*o*v)*C,e[11]=(h*o*r-a*d*r-h*i*c+t*d*c+a*i*p-t*o*p)*C,e[12]=M*C,e[13]=(h*f*s-g*d*s+g*i*u-t*f*u-h*i*m+t*d*m)*C,e[14]=(g*o*s-a*f*s-g*i*l+t*f*l+a*i*m-t*o*m)*C,e[15]=(a*d*s-h*o*s+h*i*l-t*d*l-a*i*u+t*o*u)*C,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,p=r*h,g=r*d,f=a*h,m=a*d,v=o*d,y=l*c,x=l*h,_=l*d,M=i.x,b=i.y,C=i.z;return s[0]=(1-(f+v))*M,s[1]=(p+_)*M,s[2]=(g-x)*M,s[3]=0,s[4]=(p-_)*b,s[5]=(1-(u+v))*b,s[6]=(m+y)*b,s[7]=0,s[8]=(g+x)*C,s[9]=(m-y)*C,s[10]=(1-(u+f))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Gs.set(s[0],s[1],s[2]).length(),a=Gs.set(s[4],s[5],s[6]).length(),o=Gs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],wi.copy(this);let l=1/r,c=1/a,h=1/o;return wi.elements[0]*=l,wi.elements[1]*=l,wi.elements[2]*=l,wi.elements[4]*=c,wi.elements[5]*=c,wi.elements[6]*=c,wi.elements[8]*=h,wi.elements[9]*=h,wi.elements[10]*=h,t.setFromRotationMatrix(wi),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=2e3,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),p=(i+s)/(i-s),g,f;if(l)g=r/(a-r),f=a*r/(a-r);else if(o===ln)g=-(a+r)/(a-r),f=-2*a*r/(a-r);else{if(o!==Qr)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);g=-a/(a-r),f=-a*r/(a-r)}return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=f,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=2e3,l=!1){let c=this.elements,h=2/(t-e),d=2/(i-s),u=-(t+e)/(t-e),p=-(i+s)/(i-s),g,f;if(l)g=1/(a-r),f=a/(a-r);else if(o===ln)g=-2/(a-r),f=-(a+r)/(a-r);else{if(o!==Qr)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);g=-1/(a-r),f=-r/(a-r)}return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=f,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Gs=new A,wi=new we,Ym=new A(0,0,0),Zm=new A(1,1,1),Ln=new A,eo=new A,si=new A,Id=new we,Ld=new Ei,oi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ke(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Id.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Id,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ld.setFromEuler(this),this.setFromQuaternion(Ld,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oi.DEFAULT_ORDER="XYZ";var ta=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Jm=0,Dd=new A,Vs=new Ei,sn=new we,to=new A,Vr=new A,Km=new A,$m=new Ei,Ud=new A(1,0,0),Nd=new A(0,1,0),Fd=new A(0,0,1),Od={type:"added"},Qm={type:"removed"},Hs={type:"childadded",child:null},Gc={type:"childremoved",child:null},wt=class n extends cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new A,t=new oi,i=new Ei,s=new A(1,1,1);t._onChange(function(){i.setFromEuler(t,!1)}),i._onChange(function(){t.setFromQuaternion(i,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new we},normalMatrix:{value:new Ne}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.premultiply(Vs),this}rotateX(e){return this.rotateOnAxis(Ud,e)}rotateY(e){return this.rotateOnAxis(Nd,e)}rotateZ(e){return this.rotateOnAxis(Fd,e)}translateOnAxis(e,t){return Dd.copy(e).applyQuaternion(this.quaternion),this.position.add(Dd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ud,e)}translateY(e){return this.translateOnAxis(Nd,e)}translateZ(e){return this.translateOnAxis(Fd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(sn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?to.copy(e):to.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?sn.lookAt(Vr,to,this.up):sn.lookAt(to,Vr,this.up),this.quaternion.setFromRotationMatrix(sn),s&&(sn.extractRotation(s.matrixWorld),Vs.setFromRotationMatrix(sn),this.quaternion.premultiply(Vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Od),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qm),Gc.child=e,this.dispatchEvent(Gc),Gc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),sn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),sn.multiply(e.parent.matrixWorld)),e.applyMatrix4(sn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Od),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,e,Km),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,$m,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};wt.DEFAULT_UP=new A(0,1,0),wt.DEFAULT_MATRIX_AUTO_UPDATE=!0,wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ti=new A,rn=new A,Vc=new A,an=new A,Ws=new A,Xs=new A,Bd=new A,Hc=new A,Wc=new A,Xc=new A,jc=new Ke,qc=new Ke,Yc=new Ke,Kt=class n{constructor(e=new A,t=new A,i=new A){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ti.subVectors(e,t),s.cross(Ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ti.subVectors(s,t),rn.subVectors(i,t),Vc.subVectors(e,t);let a=Ti.dot(Ti),o=Ti.dot(rn),l=Ti.dot(Vc),c=rn.dot(rn),h=rn.dot(Vc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,an)!==null&&an.x>=0&&an.y>=0&&an.x+an.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,an)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,an.x),l.addScaledVector(a,an.y),l.addScaledVector(o,an.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return jc.setScalar(0),qc.setScalar(0),Yc.setScalar(0),jc.fromBufferAttribute(e,t),qc.fromBufferAttribute(e,i),Yc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(jc,r.x),a.addScaledVector(qc,r.y),a.addScaledVector(Yc,r.z),a}static isFrontFacing(e,t,i,s){return Ti.subVectors(i,t),rn.subVectors(e,t),Ti.cross(rn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),rn.subVectors(this.a,this.b),.5*Ti.cross(rn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Ws.subVectors(s,i),Xs.subVectors(r,i),Hc.subVectors(e,i);let l=Ws.dot(Hc),c=Xs.dot(Hc);if(l<=0&&c<=0)return t.copy(i);Wc.subVectors(e,s);let h=Ws.dot(Wc),d=Xs.dot(Wc);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(Ws,a);Xc.subVectors(e,r);let p=Ws.dot(Xc),g=Xs.dot(Xc);if(g>=0&&p<=g)return t.copy(r);let f=p*c-l*g;if(f<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Xs,o);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return Bd.subVectors(r,s),o=(d-h)/(d-h+(p-g)),t.copy(s).addScaledVector(Bd,o);let v=1/(m+f+u);return a=f*v,o=u*v,t.copy(i).addScaledVector(Ws,a).addScaledVector(Xs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$p={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},io={h:0,s:0,l:0};function Zc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}var xe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,qe.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,qe.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=qe.workingColorSpace){if(e=hh(e,1),t=ke(t,0,1),i=ke(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Zc(a,r,e+1/3),this.g=Zc(a,r,e),this.b=Zc(a,r,e-1/3)}return qe.colorSpaceToWorking(this,s),this}setStyle(e,t=It){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){let i=$p[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=on(e.r),this.g=on(e.g),this.b=on(e.b),this}copyLinearToSRGB(e){return this.r=$s(e.r),this.g=$s(e.g),this.b=$s(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return qe.workingToColorSpace(Vt.copy(this),e),65536*Math.round(ke(255*Vt.r,0,255))+256*Math.round(ke(255*Vt.g,0,255))+Math.round(ke(255*Vt.b,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.workingToColorSpace(Vt.copy(this),t);let i=Vt.r,s=Vt.g,r=Vt.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=qe.workingColorSpace){return qe.workingToColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=It){qe.workingToColorSpace(Vt.copy(this),e);let t=Vt.r,i=Vt.g,s=Vt.b;return e!==It?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*s)})`}offsetHSL(e,t,i){return this.getHSL(Dn),this.setHSL(Dn.h+e,Dn.s+t,Dn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Dn),e.getHSL(io);let i=Yr(Dn.h,io.h,t),s=Yr(Dn.s,io.s,t),r=Yr(Dn.l,io.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vt=new xe;xe.NAMES=$p;var e0=0,Ai=class extends cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=xs(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=os,this.stencilZFail=os,this.stencilZPass=os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];s!==void 0?s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==os&&(i.stencilFail=this.stencilFail),this.stencilZFail!==os&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==os&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Yt=class extends Ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},nx=t0();function t0(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,s[l]=24,s[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,s[l]=-c-1,s[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,s[l]=13,s[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,s[l]=24,s[256|l]=24):(i[l]=31744,i[256|l]=64512,s[l]=13,s[256|l]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}var yt=new A,no=new ee,i0=0,Tt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:i0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ch,this.updateRanges=[],this.gpuType=Ii,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)no.fromBufferAttribute(this,t),no.applyMatrix3(e),this.setXY(t,no.x,no.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Js(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=qt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Js(t,this.array)),t}setX(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Js(t,this.array)),t}setY(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Js(t,this.array)),t}setZ(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Js(t,this.array)),t}setW(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),i=qt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),i=qt(i,this.array),s=qt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),i=qt(i,this.array),s=qt(s,this.array),r=qt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ch&&(e.usage=this.usage),e}};var ia=class extends Tt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var na=class extends Tt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ye=class extends Tt{constructor(e,t,i){super(new Float32Array(e),t,i)}},n0=0,pi=new we,Jc=new wt,js=new A,ri=new mi,Hr=new mi,Pt=new A,je=class n extends cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(au(e)?na:ia)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ne().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return pi.makeRotationFromQuaternion(e),this.applyMatrix4(pi),this}rotateX(e){return pi.makeRotationX(e),this.applyMatrix4(pi),this}rotateY(e){return pi.makeRotationY(e),this.applyMatrix4(pi),this}rotateZ(e){return pi.makeRotationZ(e),this.applyMatrix4(pi),this}translate(e,t,i){return pi.makeTranslation(e,t,i),this.applyMatrix4(pi),this}scale(e,t,i){return pi.makeScale(e,t,i),this.applyMatrix4(pi),this}lookAt(e){return Jc.lookAt(e),Jc.updateMatrix(),this.applyMatrix4(Jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ye(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];ri.setFromBufferAttribute(r),this.morphTargetsRelative?(Pt.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(Pt),Pt.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(Pt)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new A,1/0);if(e){let i=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Hr.setFromBufferAttribute(o),this.morphTargetsRelative?(Pt.addVectors(ri.min,Hr.min),ri.expandByPoint(Pt),Pt.addVectors(ri.max,Hr.max),ri.expandByPoint(Pt)):(ri.expandByPoint(Hr.min),ri.expandByPoint(Hr.max))}ri.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Pt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Pt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Pt.fromBufferAttribute(o,c),l&&(js.fromBufferAttribute(e,c),Pt.add(js)),s=Math.max(s,i.distanceToSquared(Pt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<i.count;R++)o[R]=new A,l[R]=new A;let c=new A,h=new A,d=new A,u=new ee,p=new ee,g=new ee,f=new A,m=new A;function v(R,w,I){c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,w),d.fromBufferAttribute(i,I),u.fromBufferAttribute(r,R),p.fromBufferAttribute(r,w),g.fromBufferAttribute(r,I),h.sub(c),d.sub(c),p.sub(u),g.sub(u);let N=1/(p.x*g.y-g.x*p.y);isFinite(N)&&(f.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(N),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(N),o[R].add(f),o[w].add(f),o[I].add(f),l[R].add(m),l[w].add(m),l[I].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,w=y.length;R<w;++R){let I=y[R],N=I.start;for(let D=N,G=N+I.count;D<G;D+=3)v(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let x=new A,_=new A,M=new A,b=new A;function C(R){M.fromBufferAttribute(s,R),b.copy(M);let w=o[R];x.copy(w),x.sub(M.multiplyScalar(M.dot(w))).normalize(),_.crossVectors(b,w);let I=_.dot(l[R])<0?-1:1;a.setXYZW(R,x.x,x.y,x.z,I)}for(let R=0,w=y.length;R<w;++R){let I=y[R],N=I.start;for(let D=N,G=N+I.count;D<G;D+=3)C(e.getX(D+0)),C(e.getX(D+1)),C(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Tt(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new A,r=new A,a=new A,o=new A,l=new A,c=new A,h=new A,d=new A;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),f=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,f),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,f),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(f,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Pt.fromBufferAttribute(e,t),Pt.normalize(),e.setXYZ(t,Pt.x,Pt.y,Pt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,g=0;for(let f=0,m=l.length;f<m;f++){p=o.isInterleavedBufferAttribute?l[f]*o.data.stride+o.offset:l[f]*h;for(let v=0;v<h;v++)u[g++]=c[p++]}return new Tt(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=e(s[o],i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=e(c[h],i);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},kd=new we,rs=new hn,so=new gi,zd=new A,ro=new A,ao=new A,oo=new A,Kc=new A,lo=new A,Gd=new A,co=new A,$e=class extends wt{constructor(e=new je,t=new Yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){lo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(Kc.fromBufferAttribute(d,e),a?lo.addScaledVector(Kc,h):lo.addScaledVector(Kc.sub(t),h))}t.add(lo)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;if(s!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),so.copy(i.boundingSphere),so.applyMatrix4(r),rs.copy(e.ray).recast(e.near),so.containsPoint(rs.origin)===!1&&(rs.intersectSphere(so,zd)===null||rs.origin.distanceToSquared(zd)>(e.far-e.near)**2))return;kd.copy(r).invert(),rs.copy(e.ray).applyMatrix4(kd),i.boundingBox!==null&&rs.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,rs)}}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,f=u.length;g<f;g++){let m=u[g],v=a[m.materialIndex];for(let y=Math.max(m.start,p.start),x=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));y<x;y+=3)s=ho(this,v,e,i,c,h,d,o.getX(y),o.getX(y+1),o.getX(y+2)),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}else for(let g=Math.max(0,p.start),f=Math.min(o.count,p.start+p.count);g<f;g+=3)s=ho(this,a,e,i,c,h,d,o.getX(g),o.getX(g+1),o.getX(g+2)),s&&(s.faceIndex=Math.floor(g/3),t.push(s));else if(l!==void 0)if(Array.isArray(a))for(let g=0,f=u.length;g<f;g++){let m=u[g],v=a[m.materialIndex];for(let y=Math.max(m.start,p.start),x=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));y<x;y+=3)s=ho(this,v,e,i,c,h,d,y,y+1,y+2),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}else for(let g=Math.max(0,p.start),f=Math.min(l.count,p.start+p.count);g<f;g+=3)s=ho(this,a,e,i,c,h,d,g,g+1,g+2),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}};function ho(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,ro),n.getVertexPosition(l,ao),n.getVertexPosition(c,oo);let h=(function(d,u,p,g,f,m,v,y){let x;if(x=u.side===1?g.intersectTriangle(v,m,f,!0,y):g.intersectTriangle(f,m,v,u.side===0,y),x===null)return null;co.copy(y),co.applyMatrix4(d.matrixWorld);let _=p.ray.origin.distanceTo(co);return _<p.near||_>p.far?null:{distance:_,point:co.clone(),object:d}})(n,e,t,i,ro,ao,oo,Gd);if(h){let d=new A;Kt.getBarycoord(Gd,ro,ao,oo,d),s&&(h.uv=Kt.getInterpolatedAttribute(s,o,l,c,d,new ee)),r&&(h.uv1=Kt.getInterpolatedAttribute(r,o,l,c,d,new ee)),a&&(h.normal=Kt.getInterpolatedAttribute(a,o,l,c,d,new A),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new A,materialIndex:0};Kt.getNormal(ro,ao,oo,u.normal),h.face=u,h.barycoord=d}return h}var Lt=class n extends je{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,p=0;function g(f,m,v,y,x,_,M,b,C,R,w){let I=_/C,N=M/R,D=_/2,G=M/2,U=b/2,V=C+1,W=R+1,J=0,K=0,ce=new A;for(let Me=0;Me<W;Me++){let me=Me*N-G;for(let Ee=0;Ee<V;Ee++){let se=Ee*I-D;ce[f]=se*y,ce[m]=me*x,ce[v]=U,c.push(ce.x,ce.y,ce.z),ce[f]=0,ce[m]=0,ce[v]=b>0?1:-1,h.push(ce.x,ce.y,ce.z),d.push(Ee/C),d.push(1-Me/R),J+=1}}for(let Me=0;Me<R;Me++)for(let me=0;me<C;me++){let Ee=u+me+V*Me,se=u+me+V*(Me+1),re=u+(me+1)+V*(Me+1),Q=u+(me+1)+V*Me;l.push(Ee,se,Q),l.push(se,re,Q),K+=6}o.addGroup(p,K,w),p+=K,u+=J}g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ys(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Wt(n){let e={};for(let t=0;t<n.length;t++){let i=ys(n[t]);for(let s in i)e[s]=i[s]}return e}function ou(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}var Qp={clone:ys,merge:Wt},lt=class extends Ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ys(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let s=0;s<t.length;s++)i.push(t[s].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ar=class extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Un=new A,Vd=new ee,Hd=new ee,mt=class extends ar{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*ir*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Ks*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*ir*Math.atan(Math.tan(.5*Ks*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Un.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Un.x,Un.y).multiplyScalar(-e/Un.z),Un.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Un.x,Un.y).multiplyScalar(-e/Un.z)}getViewSize(e,t){return this.getViewBounds(e,Vd,Hd),t.subVectors(Hd,Vd)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Ks*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},qs=-90,Ro=class extends wt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mt(qs,1,e,t);s.layers=this.layers,this.add(s);let r=new mt(qs,1,e,t);r.layers=this.layers,this.add(r);let a=new mt(qs,1,e,t);a.layers=this.layers,this.add(a);let o=new mt(qs,1,e,t);o.layers=this.layers,this.add(o);let l=new mt(qs,1,e,t);l.layers=this.layers,this.add(l);let c=new mt(qs,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ln)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==Qr)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let f=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=f,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},sa=class extends Ht{constructor(e=[],t=301,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Po=class extends $t{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new sa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Lt(5,5,5),r=new lt({name:"CubemapFromEquirect",uniforms:ys(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=t;let a=new $e(s,r),o=t.minFilter;return t.minFilter===vn&&(t.minFilter=fi),new Ro(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},st=class extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},s0={type:"move"},or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new st,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new st,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new st,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let f of e.hand.values()){let m=t.getJointPose(f,i),v=this._getHandJoint(c,f);m!==null&&(v.matrix.fromArray(m.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=m.radius),v.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(s0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new st;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var li=class extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var sx=new A;var rx=new A,ax=new A,ox=new A,lx=new ee,cx=new ee,hx=new we,ux=new A,dx=new A,px=new A,fx=new ee,mx=new ee,gx=new ee;var vx=new A,xx=new A;var yx=new A,_x=new Ke,Mx=new Ke,bx=new A,Sx=new we,wx=new A,Tx=new gi,Ex=new we,Ax=new hn;var lr=class extends Ht{constructor(e=null,t=1,i=1,s,r,a,o,l,c=1003,h=1003,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cx=new we,Rx=new we;var Ci=class extends Tt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ys=new we,Wd=new we,uo=[],Xd=new mi,r0=new we,Wr=new $e,Xr=new gi,un=class extends $e{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ci(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,r0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ys),Xd.copy(e.boundingBox).applyMatrix4(Ys),this.boundingBox.union(Xd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new gi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ys),Xr.copy(e.boundingSphere).applyMatrix4(Ys),this.boundingSphere.union(Xr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=e*(i.length+1)+1;for(let a=0;a<i.length;a++)i[a]=s[r+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Wr.geometry=this.geometry,Wr.material=this.material,Wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xr.copy(this.boundingSphere),Xr.applyMatrix4(i),e.ray.intersectsSphere(Xr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ys),Wd.multiplyMatrices(i,Ys),Wr.matrixWorld=Wd,Wr.raycast(e,uo);for(let a=0,o=uo.length;a<o;a++){let l=uo[a];l.instanceId=r,l.object=this,t.push(l)}uo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ci(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new lr(new Float32Array(s*this.count),s,this.count,Ml,Ii));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},$c=new A,a0=new A,o0=new Ne,Hi=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=$c.subVectors(i,t).cross(a0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta($c),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||o0.getNormalMatrix(e),s=this.coplanarPoint($c).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},as=new gi,l0=new ee(.5,.5),po=new A,On=class{constructor(e=new Hi,t=new Hi,i=new Hi,s=new Hi,r=new Hi,a=new Hi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],p=r[7],g=r[8],f=r[9],m=r[10],v=r[11],y=r[12],x=r[13],_=r[14],M=r[15];if(s[0].setComponents(c-a,p-h,v-g,M-y).normalize(),s[1].setComponents(c+a,p+h,v+g,M+y).normalize(),s[2].setComponents(c+o,p+d,v+f,M+x).normalize(),s[3].setComponents(c-o,p-d,v-f,M-x).normalize(),i)s[4].setComponents(l,u,m,_).normalize(),s[5].setComponents(c-l,p-u,v-m,M-_).normalize();else if(s[4].setComponents(c-l,p-u,v-m,M-_).normalize(),t===ln)s[5].setComponents(c+l,p+u,v+m,M+_).normalize();else{if(t!==Qr)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);s[5].setComponents(l,u,m,_).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(e){as.center.set(0,0,0);let t=l0.distanceTo(e.center);return as.radius=.7071067811865476+t,as.applyMatrix4(e.matrixWorld),this.intersectsSphere(as)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(po.x=s.normal.x>0?e.max.x:e.min.x,po.y=s.normal.y>0?e.max.y:e.min.y,po.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(po)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gi=new we,Vi=new On,Io=class n{constructor(){this.coordinateSystem=ln}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let s=t.cameras[i];if(Gi.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),Vi.setFromProjectionMatrix(Gi,s.coordinateSystem,s.reversedDepth),Vi.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let s=t.cameras[i];if(Gi.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),Vi.setFromProjectionMatrix(Gi,s.coordinateSystem,s.reversedDepth),Vi.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let s=t.cameras[i];if(Gi.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),Vi.setFromProjectionMatrix(Gi,s.coordinateSystem,s.reversedDepth),Vi.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let s=t.cameras[i];if(Gi.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),Vi.setFromProjectionMatrix(Gi,s.coordinateSystem,s.reversedDepth),Vi.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let s=t.cameras[i];if(Gi.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),Vi.setFromProjectionMatrix(Gi,s.coordinateSystem,s.reversedDepth),Vi.containsPoint(e))return!0}return!1}clone(){return new n}};var uh=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,s){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=s}reset(){this.list.length=0,this.index=0}},Px=new we,Ix=new xe(1,1,1),Lx=new On,Dx=new Io,Ux=new mi,Nx=new gi,Fx=new A,Ox=new A,Bx=new A,kx=new uh,zx=new $e;var Gx=new A,Vx=new A,Hx=new we,Wx=new hn,Xx=new gi,jx=new A,qx=new A;var Yx=new A,Zx=new A;var Lo=class extends Ai{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},jd=new we,dh=new hn,fo=new gi,mo=new A,ra=class extends wt{constructor(e=new je,t=new Lo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),fo.copy(i.boundingSphere),fo.applyMatrix4(s),fo.radius+=r,e.ray.intersectsSphere(fo)===!1)return;jd.copy(s).invert(),dh.copy(e.ray).applyMatrix4(jd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null)for(let d=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);d<u;d++){let p=c.getX(d);mo.fromBufferAttribute(h,p),qd(mo,p,l,s,e,t,this)}else for(let d=Math.max(0,a.start),u=Math.min(h.count,a.start+a.count);d<u;d++)mo.fromBufferAttribute(h,d),qd(mo,d,l,s,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function qd(n,e,t,i,s,r,a){let o=dh.distanceSqToPoint(n);if(o<t){let l=new A;dh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var aa=class extends Ht{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},cs=class extends Ht{constructor(e,t,i=1014,s,r,a,o=1003,l=1003,c,h=1026,d=1){if(h!==wa&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:d},s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},oa=class extends Ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},cr=class n extends je{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,d=Math.PI/2*e,u=t,p=2*d+u,g=2*i+r,f=s+1,m=new A,v=new A;for(let y=0;y<=g;y++){let x=0,_=0,M=0,b=0;if(y<=i){let w=y/i,I=w*Math.PI/2;_=-h-e*Math.cos(I),M=e*Math.sin(I),b=-e*Math.cos(I),x=w*d}else if(y<=i+r){let w=(y-i)/r;_=w*t-h,M=e,b=0,x=d+w*u}else{let w=(y-i-r)/i,I=w*Math.PI/2;_=h+e*Math.sin(I),M=e*Math.cos(I),b=e*Math.sin(I),x=d+u+w*d}let C=Math.max(0,Math.min(1,x/p)),R=0;y===0?R=.5/s:y===g&&(R=-.5/s);for(let w=0;w<=s;w++){let I=w/s,N=I*Math.PI*2,D=Math.sin(N),G=Math.cos(N);v.x=-M*G,v.y=_,v.z=M*D,o.push(v.x,v.y,v.z),m.set(-M*G,b,M*D),m.normalize(),l.push(m.x,m.y,m.z),c.push(I+R,C)}if(y>0){let w=(y-1)*f;for(let I=0;I<s;I++){let N=w+I,D=w+I+1,G=y*f+I,U=y*f+I+1;a.push(N,D,G),a.push(D,U,G)}}}this.setIndex(a),this.setAttribute("position",new ye(o,3)),this.setAttribute("normal",new ye(l,3)),this.setAttribute("uv",new ye(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Do=class n extends je{constructor(e=1,t=32,i=0,s=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new A,h=new ee;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=i+d/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ye(a,3)),this.setAttribute("normal",new ye(o,3)),this.setAttribute("uv",new ye(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Zt=class n extends je{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],p=[],g=0,f=[],m=i/2,v=0;function y(x){let _=g,M=new ee,b=new A,C=0,R=x===!0?e:t,w=x===!0?1:-1;for(let N=1;N<=s;N++)d.push(0,m*w,0),u.push(0,w,0),p.push(.5,.5),g++;let I=g;for(let N=0;N<=s;N++){let D=N/s*l+o,G=Math.cos(D),U=Math.sin(D);b.x=R*U,b.y=m*w,b.z=R*G,d.push(b.x,b.y,b.z),u.push(0,w,0),M.x=.5*G+.5,M.y=.5*U*w+.5,p.push(M.x,M.y),g++}for(let N=0;N<s;N++){let D=_+N,G=I+N;x===!0?h.push(G,G+1,D):h.push(G+1,G,D),C+=3}c.addGroup(v,C,x===!0?1:2),v+=C}(function(){let x=new A,_=new A,M=0,b=(t-e)/i;for(let C=0;C<=r;C++){let R=[],w=C/r,I=w*(t-e)+e;for(let N=0;N<=s;N++){let D=N/s,G=D*l+o,U=Math.sin(G),V=Math.cos(G);_.x=I*U,_.y=-w*i+m,_.z=I*V,d.push(_.x,_.y,_.z),x.set(U,b,V).normalize(),u.push(x.x,x.y,x.z),p.push(D,1-w),R.push(g++)}f.push(R)}for(let C=0;C<s;C++)for(let R=0;R<r;R++){let w=f[R][C],I=f[R+1][C],N=f[R+1][C+1],D=f[R][C+1];(e>0||R!==0)&&(h.push(w,I,D),M+=3),(t>0||R!==r-1)&&(h.push(I,N,D),M+=3)}c.addGroup(v,M,0),v+=M})(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ye(d,3)),this.setAttribute("normal",new ye(u,3)),this.setAttribute("uv",new ye(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},hr=class n extends Zt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=2*Math.PI){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Bn=class n extends je{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];function o(p,g,f,m){let v=m+1,y=[];for(let x=0;x<=v;x++){y[x]=[];let _=p.clone().lerp(f,x/v),M=g.clone().lerp(f,x/v),b=v-x;for(let C=0;C<=b;C++)y[x][C]=C===0&&x===v?_:_.clone().lerp(M,C/b)}for(let x=0;x<v;x++)for(let _=0;_<2*(v-x)-1;_++){let M=Math.floor(_/2);_%2==0?(l(y[x][M+1]),l(y[x+1][M]),l(y[x][M])):(l(y[x][M+1]),l(y[x+1][M+1]),l(y[x+1][M]))}}function l(p){r.push(p.x,p.y,p.z)}function c(p,g){let f=3*p;g.x=e[f+0],g.y=e[f+1],g.z=e[f+2]}function h(p,g,f,m){m<0&&p.x===1&&(a[g]=p.x-1),f.x===0&&f.z===0&&(a[g]=m/2/Math.PI+.5)}function d(p){return Math.atan2(p.z,-p.x)}function u(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let g=new A,f=new A,m=new A;for(let v=0;v<t.length;v+=3)c(t[v+0],g),c(t[v+1],f),c(t[v+2],m),o(g,f,m,p)})(s),(function(p){let g=new A;for(let f=0;f<r.length;f+=3)g.x=r[f+0],g.y=r[f+1],g.z=r[f+2],g.normalize().multiplyScalar(p),r[f+0]=g.x,r[f+1]=g.y,r[f+2]=g.z})(i),(function(){let p=new A;for(let g=0;g<r.length;g+=3){p.x=r[g+0],p.y=r[g+1],p.z=r[g+2];let f=d(p)/2/Math.PI+.5,m=u(p)/Math.PI+.5;a.push(f,1-m)}(function(){let g=new A,f=new A,m=new A,v=new A,y=new ee,x=new ee,_=new ee;for(let M=0,b=0;M<r.length;M+=9,b+=6){g.set(r[M+0],r[M+1],r[M+2]),f.set(r[M+3],r[M+4],r[M+5]),m.set(r[M+6],r[M+7],r[M+8]),y.set(a[b+0],a[b+1]),x.set(a[b+2],a[b+3]),_.set(a[b+4],a[b+5]),v.copy(g).add(f).add(m).divideScalar(3);let C=d(v);h(y,b+0,g,C),h(x,b+2,f,C),h(_,b+4,m,C)}})(),(function(){for(let g=0;g<a.length;g+=6){let f=a[g+0],m=a[g+2],v=a[g+4],y=Math.max(f,m,v),x=Math.min(f,m,v);y>.9&&x<.1&&(f<.2&&(a[g+0]+=1),m<.2&&(a[g+2]+=1),v<.2&&(a[g+4]+=1))}})()})(),this.setAttribute("position",new ye(r,3)),this.setAttribute("normal",new ye(r.slice(),3)),this.setAttribute("uv",new ye(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},Uo=class n extends Bn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},go=new A,vo=new A,Qc=new A,xo=new Kt,No=class extends je{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Ks*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u={},p=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:f,b:m,c:v}=xo;if(f.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),v.fromBufferAttribute(o,c[2]),xo.getNormal(Qc),d[0]=`${Math.round(f.x*s)},${Math.round(f.y*s)},${Math.round(f.z*s)}`,d[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,d[2]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let y=0;y<3;y++){let x=(y+1)%3,_=d[y],M=d[x],b=xo[h[y]],C=xo[h[x]],R=`${_}_${M}`,w=`${M}_${_}`;w in u&&u[w]?(Qc.dot(u[w].normal)<=r&&(p.push(b.x,b.y,b.z),p.push(C.x,C.y,C.z)),u[w]=null):R in u||(u[R]={index0:c[y],index1:c[x],normal:Qc.clone()})}}for(let g in u)if(u[g]){let{index0:f,index1:m}=u[g];go.fromBufferAttribute(o,f),vo.fromBufferAttribute(o,m),p.push(go.x,go.y,go.z),p.push(vo.x,vo.y,vo.z)}this.setAttribute("position",new ye(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;a=t||e*i[r-1];let o,l=0,c=r-1;for(;l<=c;)if(s=Math.floor(l+(c-l)/2),o=i[s]-a,o<0)l=s+1;else{if(!(o>0)){c=s;break}c=s-1}if(s=c,i[s]===a)return s/(r-1);let h=i[s];return(s+(a-h)/(i[s+1]-h))/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ee:new A);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new A,s=[],r=[],a=[],o=new A,l=new we;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new A)}r[0]=new A,a[0]=new A;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ke(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(ke(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ur=class extends ci{constructor(e=0,t=0,i=1,s=1,r=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ee){let i=t,s=2*Math.PI,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(r=a?0:s),this.aClockwise!==!0||a||(r===s?r=-s:r-=s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Fo=class extends ur{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function lu(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,p*=h,s(a,o,u,p)},calc:function(r){let a=r*r;return n+e*r+t*a+i*(a*r)}}}var yo=new A,eh=new lu,th=new lu,ih=new lu,dn=class extends ci{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new A){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:h===0&&c===r-1&&(c=r-2,h=1),this.closed||c>0?o=s[(c-1)%r]:(yo.subVectors(s[0],s[1]).add(s[0]),o=yo);let d=s[c%r],u=s[(c+1)%r];if(this.closed||c+2<r?l=s[(c+2)%r]:(yo.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=yo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(o.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(l),p);f<1e-4&&(f=1),g<1e-4&&(g=f),m<1e-4&&(m=f),eh.initNonuniformCatmullRom(o.x,d.x,u.x,l.x,g,f,m),th.initNonuniformCatmullRom(o.y,d.y,u.y,l.y,g,f,m),ih.initNonuniformCatmullRom(o.z,d.z,u.z,l.z,g,f,m)}else this.curveType==="catmullrom"&&(eh.initCatmullRom(o.x,d.x,u.x,l.x,this.tension),th.initCatmullRom(o.y,d.y,u.y,l.y,this.tension),ih.initCatmullRom(o.z,d.z,u.z,l.z,this.tension));return i.set(eh.calc(h),th.calc(h),ih.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new A().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Yd(n,e,t,i,s){let r=.5*(i-e),a=.5*(s-t),o=n*n;return(2*t-2*i+r+a)*(n*o)+(-3*t+3*i-2*r-a)*o+r*n+t}function Zr(n,e,t,i){return(function(s,r){let a=1-s;return a*a*r})(n,e)+(function(s,r){return 2*(1-s)*s*r})(n,t)+(function(s,r){return s*s*r})(n,i)}function Jr(n,e,t,i,s){return(function(r,a){let o=1-r;return o*o*o*a})(n,e)+(function(r,a){let o=1-r;return 3*o*o*r*a})(n,t)+(function(r,a){return 3*(1-r)*r*r*a})(n,i)+(function(r,a){return r*r*r*a})(n,s)}var la=class extends ci{constructor(e=new ee,t=new ee,i=new ee,s=new ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ee){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Jr(e,s.x,r.x,a.x,o.x),Jr(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Oo=class extends ci{constructor(e=new A,t=new A,i=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new A){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Jr(e,s.x,r.x,a.x,o.x),Jr(e,s.y,r.y,a.y,o.y),Jr(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ca=class extends ci{constructor(e=new ee,t=new ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ee){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hs=class extends ci{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ha=class extends ci{constructor(e=new ee,t=new ee,i=new ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ee){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Zr(e,s.x,r.x,a.x),Zr(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ua=class extends ci{constructor(e=new A,t=new A,i=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new A){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Zr(e,s.x,r.x,a.x),Zr(e,s.y,r.y,a.y),Zr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},da=class extends ci{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ee){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(Yd(o,l.x,c.x,h.x,d.x),Yd(o,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ee().fromArray(s))}return this}},Bo=Object.freeze({__proto__:null,ArcCurve:Fo,CatmullRomCurve3:dn,CubicBezierCurve:la,CubicBezierCurve3:Oo,EllipseCurve:ur,LineCurve:ca,LineCurve3:hs,QuadraticBezierCurve:ha,QuadraticBezierCurve3:ua,SplineCurve:da}),ko=class extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bo[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Bo[s.type]().fromJSON(s))}return this}},pa=class extends ko{constructor(e){super(),this.type="Path",this.currentPoint=new ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ca(this.currentPoint.clone(),new ee(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new ha(this.currentPoint.clone(),new ee(e,t),new ee(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new la(this.currentPoint.clone(),new ee(e,t),new ee(i,s),new ee(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new da(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new ur(e,t,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},fa=class extends pa{constructor(e){super(e),this.uuid=xs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new pa().fromJSON(s))}return this}};function c0(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Zd(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=(function(h,d,u,p){let g=[];for(let f=0,m=d.length;f<m;f++){let v=Zd(h,d[f]*p,f<m-1?d[f+1]*p:h.length,p,!1);v===v.next&&(v.steiner=!0),g.push(v0(v))}g.sort(f0);for(let f=0;f<g.length;f++)u=m0(g[f],u);return u})(n,e,r,t)),n.length>80*t){o=1/0,l=1/0;let h=-1/0,d=-1/0;for(let u=t;u<s;u+=t){let p=n[u],g=n[u+1];p<o&&(o=p),g<l&&(l=g),p>h&&(h=p),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return ma(r,a,t,o,l,c,0),a}function Zd(n,e,t,i,s){let r;if(s===(function(a,o,l,c){let h=0;for(let d=o,u=l-c;d<l;d+=c)h+=(a[u]-a[d])*(a[d+1]+a[u+1]),u=d;return h})(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Jd(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Jd(a/i|0,n[a],n[a+1],r);return r&&dr(r,r.next)&&(va(r),r=r.next),r}function us(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!dr(i,i.next)&&pt(i.prev,i,i.next)!==0)i=i.next;else{if(va(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function ma(n,e,t,i,s,r,a){if(!n)return;!a&&r&&(function(l,c,h,d){let u=l;do u.z===0&&(u.z=ph(u.x,u.y,c,h,d)),u.prevZ=u.prev,u.nextZ=u.next,u=u.next;while(u!==l);u.prevZ.nextZ=null,u.prevZ=null,(function(p){let g,f=1;do{let m,v=p;p=null;let y=null;for(g=0;v;){g++;let x=v,_=0;for(let b=0;b<f&&(_++,x=x.nextZ,x);b++);let M=f;for(;_>0||M>0&&x;)_!==0&&(M===0||!x||v.z<=x.z)?(m=v,v=v.nextZ,_--):(m=x,x=x.nextZ,M--),y?y.nextZ=m:p=m,m.prevZ=y,y=m;v=x}y.nextZ=null,f*=2}while(g>1)})(u)})(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?u0(n,i,s,r):h0(n))e.push(l.i,n.i,c.i),va(n),n=c.next,o=c.next;else if((n=c)===o){a?a===1?ma(n=d0(us(n),e),e,t,i,s,r,2):a===2&&p0(n,e,t,i,s,r):ma(us(n),e,t,i,s,r,1);break}}}function h0(n){let e=n.prev,t=n,i=n.next;if(pt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),p=Math.max(o,l,c),g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=p&&qr(s,o,r,l,a,c,g.x,g.y)&&pt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function u0(n,e,t,i){let s=n.prev,r=n,a=n.next;if(pt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,p=Math.min(o,l,c),g=Math.min(h,d,u),f=Math.max(o,l,c),m=Math.max(h,d,u),v=ph(p,g,e,t,i),y=ph(f,m,e,t,i),x=n.prevZ,_=n.nextZ;for(;x&&x.z>=v&&_&&_.z<=y;){if(x.x>=p&&x.x<=f&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&qr(o,h,l,d,c,u,x.x,x.y)&&pt(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=p&&_.x<=f&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&qr(o,h,l,d,c,u,_.x,_.y)&&pt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=v;){if(x.x>=p&&x.x<=f&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&qr(o,h,l,d,c,u,x.x,x.y)&&pt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=y;){if(_.x>=p&&_.x<=f&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&qr(o,h,l,d,c,u,_.x,_.y)&&pt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function d0(n,e){let t=n;do{let i=t.prev,s=t.next.next;!dr(i,s)&&tf(i,t,t.next,s)&&ga(i,s)&&ga(s,i)&&(e.push(i.i,t.i,s.i),va(t),va(t.next),t=n=s),t=t.next}while(t!==n);return us(t)}function p0(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&x0(a,o)){let l=nf(a,o);return a=us(a,a.next),l=us(l,l.next),ma(a,e,t,i,s,r,0),void ma(l,e,t,i,s,r,0)}o=o.next}a=a.next}while(a!==n)}function f0(n,e){let t=n.x-e.x;return t===0&&(t=n.y-e.y,t===0)&&(t=(n.next.y-n.y)/(n.next.x-n.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function m0(n,e){let t=(function(s,r){let a=r,o=s.x,l=s.y,c,h=-1/0;if(dr(s,a))return a;do{if(dr(s,a.next))return a.next;if(l<=a.y&&l>=a.next.y&&a.next.y!==a.y){let f=a.x+(l-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(f<=o&&f>h&&(h=f,c=a.x<a.next.x?a:a.next,f===o))return c}a=a.next}while(a!==r);if(!c)return null;let d=c,u=c.x,p=c.y,g=1/0;a=c;do{if(o>=a.x&&a.x>=u&&o!==a.x&&ef(l<p?o:h,l,u,p,l<p?h:o,l,a.x,a.y)){let f=Math.abs(l-a.y)/(o-a.x);ga(a,s)&&(f<g||f===g&&(a.x>c.x||a.x===c.x&&g0(c,a)))&&(c=a,g=f)}a=a.next}while(a!==d);return c})(n,e);if(!t)return e;let i=nf(t,n);return us(i,i.next),us(t,t.next)}function g0(n,e){return pt(n.prev,n,e.prev)<0&&pt(e.next,n,n.next)<0}function ph(n,e,t,i,s){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*s|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*s|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function v0(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function ef(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function qr(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&ef(n,e,t,i,s,r,a,o)}function x0(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let s=t;do{if(s.i!==t.i&&s.next.i!==t.i&&s.i!==i.i&&s.next.i!==i.i&&tf(s,s.next,t,i))return!0;s=s.next}while(s!==t);return!1})(n,e)&&(ga(n,e)&&ga(e,n)&&(function(t,i){let s=t,r=!1,a=(t.x+i.x)/2,o=(t.y+i.y)/2;do s.y>o!=s.next.y>o&&s.next.y!==s.y&&a<(s.next.x-s.x)*(o-s.y)/(s.next.y-s.y)+s.x&&(r=!r),s=s.next;while(s!==t);return r})(n,e)&&(pt(n.prev,n,e.prev)||pt(n,e.prev,e))||dr(n,e)&&pt(n.prev,n,n.next)>0&&pt(e.prev,e,e.next)>0)}function pt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function dr(n,e){return n.x===e.x&&n.y===e.y}function tf(n,e,t,i){let s=Mo(pt(n,e,t)),r=Mo(pt(n,e,i)),a=Mo(pt(t,i,n)),o=Mo(pt(t,i,e));return s!==r&&a!==o||!(s!==0||!_o(n,t,e))||!(r!==0||!_o(n,i,e))||!(a!==0||!_o(t,n,i))||!(o!==0||!_o(t,e,i))}function _o(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Mo(n){return n>0?1:n<0?-1:0}function ga(n,e){return pt(n.prev,n,n.next)<0?pt(n,e,n.next)>=0&&pt(n,n.prev,e)>=0:pt(n,e,n.prev)<0||pt(n,n.next,e)<0}function nf(n,e){let t=fh(n.i,n.x,n.y),i=fh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Jd(n,e,t,i){let s=fh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function va(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function fh(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var mh=class{static triangulate(e,t,i=2){return c0(e,t,i)}},Wi=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Kd(e),$d(i,e);let a=e.length;t.forEach(Kd);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,$d(i,t[l]);let o=mh.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Kd(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function $d(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var zo=class n extends je{constructor(e=new fa([new ee(.5,.5),new ee(-.5,.5),new ee(-.5,-.5),new ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,f=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:y0,x,_,M,b,C,R=!1;v&&(x=v.getSpacedPoints(h),R=!0,u=!1,_=v.computeFrenetFrames(h,!1),M=new A,b=new A,C=new A),u||(m=0,p=0,g=0,f=0);let w=o.extractPoints(c),I=w.shape,N=w.holes;if(!Wi.isClockWise(I)){I=I.reverse();for(let O=0,S=N.length;O<S;O++){let L=N[O];Wi.isClockWise(L)&&(N[O]=L.reverse())}}function D(O){let S=10000000000000001e-36,L=O[0];for(let B=1;B<=O.length;B++){let F=B%O.length,Y=O[F],H=Y.x-L.x,X=Y.y-L.y,ie=H*H+X*X,le=Math.max(Math.abs(Y.x),Math.abs(Y.y),Math.abs(L.x),Math.abs(L.y));ie<=S*le*le?(O.splice(F,1),B--):L=Y}}D(I),N.forEach(D);let G=N.length,U=I;for(let O=0;O<G;O++){let S=N[O];I=I.concat(S)}function V(O,S,L){return S||console.error("THREE.ExtrudeGeometry: vec does not exist"),O.clone().addScaledVector(S,L)}let W=I.length;function J(O,S,L){let B,F,Y,H=O.x-S.x,X=O.y-S.y,ie=L.x-O.x,le=L.y-O.y,ne=H*H+X*X,pe=H*le-X*ie;if(Math.abs(pe)>Number.EPSILON){let _e=Math.sqrt(ne),Ae=Math.sqrt(ie*ie+le*le),Ge=S.x-X/_e,Ye=S.y+H/_e,Ze=((L.x-le/Ae-Ge)*le-(L.y+ie/Ae-Ye)*ie)/(H*le-X*ie);B=Ge+H*Ze-O.x,F=Ye+X*Ze-O.y;let ue=B*B+F*F;if(ue<=2)return new ee(B,F);Y=Math.sqrt(ue/2)}else{let _e=!1;H>Number.EPSILON?ie>Number.EPSILON&&(_e=!0):H<-Number.EPSILON?ie<-Number.EPSILON&&(_e=!0):Math.sign(X)===Math.sign(le)&&(_e=!0),_e?(B=-X,F=H,Y=Math.sqrt(ne)):(B=H,F=X,Y=Math.sqrt(ne/2))}return new ee(B/Y,F/Y)}let K=[];for(let O=0,S=U.length,L=S-1,B=O+1;O<S;O++,L++,B++)L===S&&(L=0),B===S&&(B=0),K[O]=J(U[O],U[L],U[B]);let ce=[],Me,me,Ee=K.concat();for(let O=0,S=G;O<S;O++){let L=N[O];Me=[];for(let B=0,F=L.length,Y=F-1,H=B+1;B<F;B++,Y++,H++)Y===F&&(Y=0),H===F&&(H=0),Me[B]=J(L[B],L[Y],L[H]);ce.push(Me),Ee=Ee.concat(Me)}if(m===0)me=Wi.triangulateShape(U,N);else{let O=[],S=[];for(let L=0;L<m;L++){let B=L/m,F=p*Math.cos(B*Math.PI/2),Y=g*Math.sin(B*Math.PI/2)+f;for(let H=0,X=U.length;H<X;H++){let ie=V(U[H],K[H],Y);ge(ie.x,ie.y,-F),B===0&&O.push(ie)}for(let H=0,X=G;H<X;H++){let ie=N[H];Me=ce[H];let le=[];for(let ne=0,pe=ie.length;ne<pe;ne++){let _e=V(ie[ne],Me[ne],Y);ge(_e.x,_e.y,-F),B===0&&le.push(_e)}B===0&&S.push(le)}}me=Wi.triangulateShape(O,S)}let se=me.length,re=g+f;for(let O=0;O<W;O++){let S=u?V(I[O],Ee[O],re):I[O];R?(b.copy(_.normals[0]).multiplyScalar(S.x),M.copy(_.binormals[0]).multiplyScalar(S.y),C.copy(x[0]).add(b).add(M),ge(C.x,C.y,C.z)):ge(S.x,S.y,0)}for(let O=1;O<=h;O++)for(let S=0;S<W;S++){let L=u?V(I[S],Ee[S],re):I[S];R?(b.copy(_.normals[O]).multiplyScalar(L.x),M.copy(_.binormals[O]).multiplyScalar(L.y),C.copy(x[O]).add(b).add(M),ge(C.x,C.y,C.z)):ge(L.x,L.y,d/h*O)}for(let O=m-1;O>=0;O--){let S=O/m,L=p*Math.cos(S*Math.PI/2),B=g*Math.sin(S*Math.PI/2)+f;for(let F=0,Y=U.length;F<Y;F++){let H=V(U[F],K[F],B);ge(H.x,H.y,d+L)}for(let F=0,Y=N.length;F<Y;F++){let H=N[F];Me=ce[F];for(let X=0,ie=H.length;X<ie;X++){let le=V(H[X],Me[X],B);R?ge(le.x,le.y+x[h-1].y,x[h-1].x+L):ge(le.x,le.y,d+L)}}}function Q(O,S){let L=O.length;for(;--L>=0;){let B=L,F=L-1;F<0&&(F=O.length-1);for(let Y=0,H=h+2*m;Y<H;Y++){let X=W*Y,ie=W*(Y+1);E(S+B+X,S+F+X,S+F+ie,S+B+ie)}}}function ge(O,S,L){l.push(O),l.push(S),l.push(L)}function Re(O,S,L){T(O),T(S),T(L);let B=s.length/3,F=y.generateTopUV(i,s,B-3,B-2,B-1);z(F[0]),z(F[1]),z(F[2])}function E(O,S,L,B){T(O),T(S),T(B),T(S),T(L),T(B);let F=s.length/3,Y=y.generateSideWallUV(i,s,F-6,F-3,F-2,F-1);z(Y[0]),z(Y[1]),z(Y[3]),z(Y[1]),z(Y[2]),z(Y[3])}function T(O){s.push(l[3*O+0]),s.push(l[3*O+1]),s.push(l[3*O+2])}function z(O){r.push(O.x),r.push(O.y)}(function(){let O=s.length/3;if(u){let S=0,L=W*S;for(let B=0;B<se;B++){let F=me[B];Re(F[2]+L,F[1]+L,F[0]+L)}S=h+2*m,L=W*S;for(let B=0;B<se;B++){let F=me[B];Re(F[0]+L,F[1]+L,F[2]+L)}}else{for(let S=0;S<se;S++){let L=me[S];Re(L[2],L[1],L[0])}for(let S=0;S<se;S++){let L=me[S];Re(L[0]+W*h,L[1]+W*h,L[2]+W*h)}}i.addGroup(O,s.length/3-O,0)})(),(function(){let O=s.length/3,S=0;Q(U,S),S+=U.length;for(let L=0,B=N.length;L<B;L++){let F=N[L];Q(F,S),S+=F.length}i.addGroup(O,s.length/3-O,1)})()}this.setAttribute("position",new ye(s,3)),this.setAttribute("uv",new ye(r,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,s){if(s.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let o=t[r];s.shapes.push(o.uuid)}else s.shapes.push(t.uuid);return s.options=Object.assign({},i),i.extrudePath!==void 0&&(s.options.extrudePath=i.extrudePath.toJSON()),s})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Bo[s.type]().fromJSON(s)),new n(i,e.options)}},y0={generateTopUV:function(n,e,t,i,s){let r=e[3*t],a=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*s],h=e[3*s+1];return[new ee(r,a),new ee(o,l),new ee(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],d=e[3*i+2],u=e[3*s],p=e[3*s+1],g=e[3*s+2],f=e[3*r],m=e[3*r+1],v=e[3*r+2];return Math.abs(o-h)<Math.abs(a-c)?[new ee(a,1-l),new ee(c,1-d),new ee(u,1-g),new ee(f,1-v)]:[new ee(o,1-l),new ee(h,1-d),new ee(p,1-g),new ee(m,1-v)]}},Go=class n extends Bn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Vo=class n extends je{constructor(e=[new ee(0,-.5),new ee(.5,0),new ee(0,.5)],t=12,i=0,s=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=ke(s,0,2*Math.PI);let r=[],a=[],o=[],l=[],c=[],h=1/t,d=new A,u=new ee,p=new A,g=new A,f=new A,m=0,v=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,v=e[y+1].y-e[y].y,p.x=1*v,p.y=-m,p.z=0*v,f.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(f.x,f.y,f.z);break;default:m=e[y+1].x-e[y].x,v=e[y+1].y-e[y].y,p.x=1*v,p.y=-m,p.z=0*v,g.copy(p),p.x+=f.x,p.y+=f.y,p.z+=f.z,p.normalize(),l.push(p.x,p.y,p.z),f.copy(g)}for(let y=0;y<=t;y++){let x=i+y*h*s,_=Math.sin(x),M=Math.cos(x);for(let b=0;b<=e.length-1;b++){d.x=e[b].x*_,d.y=e[b].y,d.z=e[b].x*M,a.push(d.x,d.y,d.z),u.x=y/t,u.y=b/(e.length-1),o.push(u.x,u.y);let C=l[3*b+0]*_,R=l[3*b+1],w=l[3*b+0]*M;c.push(C,R,w)}}for(let y=0;y<t;y++)for(let x=0;x<e.length-1;x++){let _=x+y*e.length,M=_,b=_+e.length,C=_+e.length+1,R=_+1;r.push(M,b,R),r.push(C,R,b)}this.setIndex(r),this.setAttribute("position",new ye(a,3)),this.setAttribute("uv",new ye(o,2)),this.setAttribute("normal",new ye(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Ho=class n extends Bn{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ri=class n extends je{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,p=[],g=[],f=[],m=[];for(let v=0;v<h;v++){let y=v*u-a;for(let x=0;x<c;x++){let _=x*d-r;g.push(_,-y,0),f.push(0,0,1),m.push(x/o),m.push(1-v/l)}}for(let v=0;v<l;v++)for(let y=0;y<o;y++){let x=y+c*v,_=y+c*(v+1),M=y+1+c*(v+1),b=y+1+c*v;p.push(x,_,b),p.push(_,M,b)}this.setIndex(p),this.setAttribute("position",new ye(g,3)),this.setAttribute("normal",new ye(f,3)),this.setAttribute("uv",new ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Wo=class n extends je{constructor(e=.5,t=1,i=32,s=1,r=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/(s=Math.max(1,s)),p=new A,g=new ee;for(let f=0;f<=s;f++){for(let m=0;m<=i;m++){let v=r+m/i*a;p.x=d*Math.cos(v),p.y=d*Math.sin(v),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let f=0;f<s;f++){let m=f*(i+1);for(let v=0;v<i;v++){let y=v+m,x=y,_=y+i+1,M=y+i+2,b=y+1;o.push(x,_,b),o.push(_,M,b)}}this.setIndex(o),this.setAttribute("position",new ye(l,3)),this.setAttribute("normal",new ye(c,3)),this.setAttribute("uv",new ye(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Xo=class n extends je{constructor(e=new fa([new ee(0,.5),new ee(-.5,-.5),new ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let d=s.length/3,u=h.extractPoints(t),p=u.shape,g=u.holes;Wi.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,v=g.length;m<v;m++){let y=g[m];Wi.isClockWise(y)===!0&&(g[m]=y.reverse())}let f=Wi.triangulateShape(p,g);for(let m=0,v=g.length;m<v;m++){let y=g[m];p=p.concat(y)}for(let m=0,v=p.length;m<v;m++){let y=p[m];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let m=0,v=f.length;m<v;m++){let y=f[m],x=y[0]+d,_=y[1]+d,M=y[2]+d;i.push(x,_,M),l+=3}}this.setIndex(i),this.setAttribute("position",new ye(s,3)),this.setAttribute("normal",new ye(r,3)),this.setAttribute("uv",new ye(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let s=0,r=t.length;s<r;s++){let a=t[s];i.shapes.push(a.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}},Qt=class n extends je{constructor(e=1,t=32,i=16,s=0,r=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new A,u=new A,p=[],g=[],f=[],m=[];for(let v=0;v<=i;v++){let y=[],x=v/i,_=0;v===0&&a===0?_=.5/t:v===i&&l===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){let b=M/t;d.x=-e*Math.cos(s+b*r)*Math.sin(a+x*o),d.y=e*Math.cos(a+x*o),d.z=e*Math.sin(s+b*r)*Math.sin(a+x*o),g.push(d.x,d.y,d.z),u.copy(d).normalize(),f.push(u.x,u.y,u.z),m.push(b+_,1-x),y.push(c++)}h.push(y)}for(let v=0;v<i;v++)for(let y=0;y<t;y++){let x=h[v][y+1],_=h[v][y],M=h[v+1][y],b=h[v+1][y+1];(v!==0||a>0)&&p.push(x,_,b),(v!==i-1||l<Math.PI)&&p.push(_,M,b)}this.setIndex(p),this.setAttribute("position",new ye(g,3)),this.setAttribute("normal",new ye(f,3)),this.setAttribute("uv",new ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},jo=class n extends Bn{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},pn=class n extends je{constructor(e=1,t=.4,i=12,s=48,r=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new A,d=new A,u=new A;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){let f=g/s*r,m=p/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(f),d.y=(e+t*Math.cos(m))*Math.sin(f),d.z=t*Math.sin(m),o.push(d.x,d.y,d.z),h.x=e*Math.cos(f),h.y=e*Math.sin(f),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){let f=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,v=(s+1)*(p-1)+g,y=(s+1)*p+g;a.push(f,m,y),a.push(m,v,y)}this.setIndex(a),this.setAttribute("position",new ye(o,3)),this.setAttribute("normal",new ye(l,3)),this.setAttribute("uv",new ye(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},qo=class n extends je{constructor(e=1,t=.4,i=64,s=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:s,p:r,q:a},i=Math.floor(i),s=Math.floor(s);let o=[],l=[],c=[],h=[],d=new A,u=new A,p=new A,g=new A,f=new A,m=new A,v=new A;for(let x=0;x<=i;++x){let _=x/i*r*Math.PI*2;y(_,r,a,e,p),y(_+.01,r,a,e,g),m.subVectors(g,p),v.addVectors(g,p),f.crossVectors(m,v),v.crossVectors(f,m),f.normalize(),v.normalize();for(let M=0;M<=s;++M){let b=M/s*Math.PI*2,C=-t*Math.cos(b),R=t*Math.sin(b);d.x=p.x+(C*v.x+R*f.x),d.y=p.y+(C*v.y+R*f.y),d.z=p.z+(C*v.z+R*f.z),l.push(d.x,d.y,d.z),u.subVectors(d,p).normalize(),c.push(u.x,u.y,u.z),h.push(x/i),h.push(M/s)}}for(let x=1;x<=i;x++)for(let _=1;_<=s;_++){let M=(s+1)*(x-1)+(_-1),b=(s+1)*x+(_-1),C=(s+1)*x+_,R=(s+1)*(x-1)+_;o.push(M,b,R),o.push(b,C,R)}function y(x,_,M,b,C){let R=Math.cos(x),w=Math.sin(x),I=M/_*x,N=Math.cos(I);C.x=b*(2+N)*.5*R,C.y=b*(2+N)*w*.5,C.z=b*Math.sin(I)*.5}this.setIndex(o),this.setAttribute("position",new ye(l,3)),this.setAttribute("normal",new ye(c,3)),this.setAttribute("uv",new ye(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Yo=class n extends je{constructor(e=new ua(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new A,l=new A,c=new ee,h=new A,d=[],u=[],p=[],g=[];function f(m){h=e.getPointAt(m/t,h);let v=a.normals[m],y=a.binormals[m];for(let x=0;x<=s;x++){let _=x/s*Math.PI*2,M=Math.sin(_),b=-Math.cos(_);l.x=b*v.x+M*y.x,l.y=b*v.y+M*y.y,l.z=b*v.z+M*y.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,d.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)f(m);f(r===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let v=0;v<=s;v++)c.x=m/t,c.y=v/s,p.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let v=1;v<=s;v++){let y=(s+1)*(m-1)+(v-1),x=(s+1)*m+(v-1),_=(s+1)*m+v,M=(s+1)*(m-1)+v;g.push(y,x,M),g.push(x,_,M)}})()})(),this.setIndex(g),this.setAttribute("position",new ye(d,3)),this.setAttribute("normal",new ye(u,3)),this.setAttribute("uv",new ye(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Bo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Zo=class extends je{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,s=new A,r=new A;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let d=l[c],u=d.start;for(let p=u,g=u+d.count;p<g;p+=3)for(let f=0;f<3;f++){let m=o.getX(p+f),v=o.getX(p+(f+1)%3);s.fromBufferAttribute(a,m),r.fromBufferAttribute(a,v),Qd(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,d=3*o+(c+1)%3;s.fromBufferAttribute(a,h),r.fromBufferAttribute(a,d),Qd(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new ye(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Qd(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(s)!==!0&&(t.add(i),t.add(s),!0)}var Jx=Object.freeze({__proto__:null,BoxGeometry:Lt,CapsuleGeometry:cr,CircleGeometry:Do,ConeGeometry:hr,CylinderGeometry:Zt,DodecahedronGeometry:Uo,EdgesGeometry:No,ExtrudeGeometry:zo,IcosahedronGeometry:Go,LatheGeometry:Vo,OctahedronGeometry:Ho,PlaneGeometry:Ri,PolyhedronGeometry:Bn,RingGeometry:Wo,ShapeGeometry:Xo,SphereGeometry:Qt,TetrahedronGeometry:jo,TorusGeometry:pn,TorusKnotGeometry:qo,TubeGeometry:Yo,WireframeGeometry:Zo});var ei=class extends Ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var xa=class extends Ai{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new xe(16777215),this.specular=new xe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ds=class extends Ai{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pr=class extends Ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Jo=class extends Ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function bo(n,e){return n&&n.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n):n}function _0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ps=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];i:{e:{let a;t:{n:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break i}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ko=class extends ps{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ah,endingEnd:ah}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case oh:r=e,o=2*t-i;break;case lh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case oh:a=e,l=2*i-t;break;case lh:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),f=g*g,m=f*g,v=-u*m+2*u*f-u*g,y=(1+u)*m+(-1.5-2*u)*f+(-.5+u)*g+1,x=(-1-p)*m+(1.5+p)*f+.5*g,_=p*m-p*f;for(let M=0;M!==o;++M)r[M]=v*a[h+M]+y*a[c+M]+x*a[l+M]+_*a[d+M];return r}},$o=class extends ps{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Qo=class extends ps{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ai=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=bo(t,this.TimeBufferType),this.values=bo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:bo(e.times,Array),values:bo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ko(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Kr:t=this.InterpolantFactoryMethodDiscrete;break;case To:t=this.InterpolantFactoryMethodLinear;break;case So:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Kr;case this.InterpolantFactoryMethodLinear:return To;case this.InterpolantFactoryMethodSmooth:return So}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&_0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===So,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*i,d=h-i,u=h+i;for(let p=0;p!==i;++p){let g=t[h+p];if(g!==t[d+p]||g!==t[u+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,d=a*i;for(let u=0;u!==i;++u)t[d+u]=t[h+u]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};ai.prototype.ValueTypeName="",ai.prototype.TimeBufferType=Float32Array,ai.prototype.ValueBufferType=Float32Array,ai.prototype.DefaultInterpolation=To;var Nn=class extends ai{constructor(e,t,i){super(e,t,i)}};Nn.prototype.ValueTypeName="bool",Nn.prototype.ValueBufferType=Array,Nn.prototype.DefaultInterpolation=Kr,Nn.prototype.InterpolantFactoryMethodLinear=void 0,Nn.prototype.InterpolantFactoryMethodSmooth=void 0;var el=class extends ai{constructor(e,t,i,s){super(e,t,i,s)}};el.prototype.ValueTypeName="color";var tl=class extends ai{constructor(e,t,i,s){super(e,t,i,s)}};tl.prototype.ValueTypeName="number";var il=class extends ps{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ei.slerpFlat(r,0,a,c-o,a,c,l);return r}},ya=class extends ai{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new il(this.times,this.values,this.getValueSize(),e)}};ya.prototype.ValueTypeName="quaternion",ya.prototype.InterpolantFactoryMethodSmooth=void 0;var Fn=class extends ai{constructor(e,t,i){super(e,t,i)}};Fn.prototype.ValueTypeName="string",Fn.prototype.ValueBufferType=Array,Fn.prototype.DefaultInterpolation=Kr,Fn.prototype.InterpolantFactoryMethodLinear=void 0,Fn.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends ai{constructor(e,t,i,s){super(e,t,i,s)}};nl.prototype.ValueTypeName="vector";var wo={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},sl=class{constructor(e,t,i){let s=this,r,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){l++,a===!1&&s.onStart!==void 0&&s.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,l),o===l&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return r?r(h):h},this.setURLModifier=function(h){return r=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},sf=new sl,fr=class{constructor(e){this.manager=e!==void 0?e:sf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};fr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zs=new WeakMap,rl=class extends fr{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=wo.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=Zs.get(a);d===void 0&&(d=[],Zs.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=nr("img");function l(){h(),t&&t(this);let d=Zs.get(this)||[];for(let u=0;u<d.length;u++){let p=d[u];p.onLoad&&p.onLoad(this)}Zs.delete(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),wo.remove(`image:${e}`);let u=Zs.get(this)||[];for(let p=0;p<u.length;p++){let g=u[p];g.onError&&g.onError(d)}Zs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),wo.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var fs=class extends fr{constructor(e){super(e)}load(e,t,i,s){let r=new Ht,a=new rl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},mr=class extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Pi=class extends mr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},nh=new we,ep=new A,tp=new A,al=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.mapType=qi,this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new On,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;ep.setFromMatrixPosition(e.matrixWorld),t.position.copy(ep),tp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tp),t.updateMatrixWorld(),nh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(nh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ip=new we,jr=new A,sh=new A,gh=class extends al{constructor(){super(new mt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ee(4,2),this._viewportCount=6,this._viewports=[new Ke(2,1,1,1),new Ke(0,1,1,1),new Ke(3,1,1,1),new Ke(1,1,1,1),new Ke(3,0,1,1),new Ke(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),jr.setFromMatrixPosition(e.matrixWorld),i.position.copy(jr),sh.copy(i.position),sh.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(sh),i.updateMatrixWorld(),s.makeTranslation(-jr.x,-jr.y,-jr.z),ip.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ip,i.coordinateSystem,i.reversedDepth)}},gr=class extends mr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new gh}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},fn=class extends ar{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vh=class extends al{constructor(){super(new fn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mn=class extends mr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new vh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Kx=new we,$x=new we,Qx=new we;var ol=class extends mt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var ey=new A,ty=new Ei,iy=new A,ny=new A,sy=new A;var ry=new A,ay=new Ei,oy=new A,ly=new A;var cu="\\[\\]\\.:\\/",M0=new RegExp("["+cu+"]","g"),rh="[^"+cu+"]",b0="[^"+cu.replace("\\.","")+"]",S0=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",rh)+/(WCOD+)?/.source.replace("WCOD",b0)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rh)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rh)+"$"),w0=["material","materials","bones","map"],ot=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(M0,"")}static parseTrackName(e){let t=S0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);w0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ot.Composite=class{constructor(n,e,t){let i=t||ot.parseTrackName(e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=t.length;i!==s;++i)t[i].setValue(n,e)}bind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].unbind()}},ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray],ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cy=new Float32Array(1);var hy=new we;var uy=new ee;var dy=new A,py=new A,fy=new A,my=new A,gy=new A,vy=new A,xy=new A;var yy=new A;var _y=new A,My=new we,by=new we;var Sy=new A,wy=new xe,Ty=new xe;var Ey=new A,Ay=new A,Cy=new A;var Ry=new A,Py=new ar;var Iy=new mi;var Ly=new A;function hu(n,e,t,i){let s=(function(r){switch(r){case qi:case wh:return{byteLength:1,components:1};case _r:case Th:case Mr:return{byteLength:2,components:1};case yl:case _l:return{byteLength:2,components:4};case gs:case xl:case Ii:return{byteLength:4,components:1};case Eh:case Ah:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)})(i);switch(t){case 1021:return n*e;case Ml:case bl:return n*e/s.components*s.byteLength;case 1030:case 1031:return n*e*2/s.components*s.byteLength;case 1022:return n*e*3/s.components*s.byteLength;case Li:case 1033:return n*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(n,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(n,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(n/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(n/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Cf(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function E0(n){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(n.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let r=e.get(t);return void((!r||r.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let s=e.get(t);if(s===void 0)e.set(t,(function(r,a){let o=r.array,l=r.usage,c=o.byteLength,h=n.createBuffer(),d;if(n.bindBuffer(a,h),n.bufferData(a,o,l),r.onUploadCallback(),o instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)d=n.HALF_FLOAT;else if(o instanceof Uint16Array)d=r.isFloat16BufferAttribute?n.HALF_FLOAT:n.UNSIGNED_SHORT;else if(o instanceof Int16Array)d=n.SHORT;else if(o instanceof Uint32Array)d=n.UNSIGNED_INT;else if(o instanceof Int32Array)d=n.INT;else if(o instanceof Int8Array)d=n.BYTE;else if(o instanceof Uint8Array)d=n.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);d=n.UNSIGNED_BYTE}return{buffer:h,type:d,bytesPerElement:o.BYTES_PER_ELEMENT,version:r.version,size:c}})(t,i));else if(s.version<t.version){if(s.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(r,a,o){let l=a.array,c=a.updateRanges;if(n.bindBuffer(o,r),c.length===0)n.bufferSubData(o,0,l);else{c.sort((d,u)=>d.start-u.start);let h=0;for(let d=1;d<c.length;d++){let u=c[h],p=c[d];p.start<=u.start+u.count+1?u.count=Math.max(u.count,p.start+p.count-u.start):(++h,c[h]=p)}c.length=h+1;for(let d=0,u=c.length;d<u;d++){let p=c[d];n.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(s.buffer,t,i),s.version=t.version}}}}var Fe={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},oe={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},Yi={basic:{uniforms:Wt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:Wt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new xe(0)}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:Wt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:Wt([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:Wt([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new xe(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:Wt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:Wt([oe.points,oe.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:Wt([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:Wt([oe.common,oe.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:Wt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:Wt([oe.sprite,oe.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distanceRGBA:{uniforms:Wt([oe.common,oe.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distanceRGBA_vert,fragmentShader:Fe.distanceRGBA_frag},shadow:{uniforms:Wt([oe.lights,oe.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};Yi.physical={uniforms:Wt([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};var Rl={r:0,b:0,g:0},_s=new oi,A0=new we;function C0(n,e,t,i,s,r,a){let o=new xe(0),l,c,h=r===!0?0:1,d=null,u=0,p=null;function g(m){let v=m.isScene===!0?m.background:null;return v&&v.isTexture&&(v=(m.backgroundBlurriness>0?t:e).get(v)),v}function f(m,v){m.getRGB(Rl,ou(n)),i.buffers.color.setClear(Rl.r,Rl.g,Rl.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(m,v=1){o.set(m),h=v,f(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,f(o,h)},render:function(m){let v=!1,y=g(m);y===null?f(o,h):y&&y.isColor&&(f(y,1),v=!0);let x=n.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,a):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))},addToRenderList:function(m,v){let y=g(v);y&&(y.isCubeTexture||y.mapping===ba)?(c===void 0&&(c=new $e(new Lt(1,1,1),new lt({name:"BackgroundCubeMaterial",uniforms:ys(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,_,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),_s.copy(v.backgroundRotation),_s.x*=-1,_s.y*=-1,_s.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(A0.makeRotationFromEuler(_s)),c.material.toneMapped=qe.getTransfer(y.colorSpace)!==tt,d===y&&u===y.version&&p===n.toneMapping||(c.material.needsUpdate=!0,d=y,u=y.version,p=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new $e(new Ri(2,2),new lt({name:"BackgroundMaterial",uniforms:ys(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:vr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=qe.getTransfer(y.colorSpace)!==tt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),d===y&&u===y.version&&p===n.toneMapping||(l.material.needsUpdate=!0,d=y,u=y.version,p=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}}}function R0(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=c(null),r=s,a=!1;function o(v){return n.bindVertexArray(v)}function l(v){return n.deleteVertexArray(v)}function c(v){let y=[],x=[],_=[];for(let M=0;M<t;M++)y[M]=0,x[M]=0,_[M]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:x,attributeDivisors:_,object:v,attributes:{},index:null}}function h(){let v=r.newAttributes;for(let y=0,x=v.length;y<x;y++)v[y]=0}function d(v){u(v,0)}function u(v,y){let x=r.newAttributes,_=r.enabledAttributes,M=r.attributeDivisors;x[v]=1,_[v]===0&&(n.enableVertexAttribArray(v),_[v]=1),M[v]!==y&&(n.vertexAttribDivisor(v,y),M[v]=y)}function p(){let v=r.newAttributes,y=r.enabledAttributes;for(let x=0,_=y.length;x<_;x++)y[x]!==v[x]&&(n.disableVertexAttribArray(x),y[x]=0)}function g(v,y,x,_,M,b,C){C===!0?n.vertexAttribIPointer(v,y,x,M,b):n.vertexAttribPointer(v,y,x,_,M,b)}function f(){m(),a=!0,r!==s&&(r=s,o(r.object))}function m(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:function(v,y,x,_,M){let b=!1,C=(function(R,w,I){let N=I.wireframe===!0,D=i[R.id];D===void 0&&(D={},i[R.id]=D);let G=D[w.id];G===void 0&&(G={},D[w.id]=G);let U=G[N];return U===void 0&&(U=c(n.createVertexArray()),G[N]=U),U})(_,x,y);r!==C&&(r=C,o(r.object)),b=(function(R,w,I,N){let D=r.attributes,G=w.attributes,U=0,V=I.getAttributes();for(let W in V)if(V[W].location>=0){let J=D[W],K=G[W];if(K===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(K=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(K=R.instanceColor)),J===void 0||J.attribute!==K||K&&J.data!==K.data)return!0;U++}return r.attributesNum!==U||r.index!==N})(v,_,x,M),b&&(function(R,w,I,N){let D={},G=w.attributes,U=0,V=I.getAttributes();for(let W in V)if(V[W].location>=0){let J=G[W];J===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(J=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(J=R.instanceColor));let K={};K.attribute=J,J&&J.data&&(K.data=J.data),D[W]=K,U++}r.attributes=D,r.attributesNum=U,r.index=N})(v,_,x,M),M!==null&&e.update(M,n.ELEMENT_ARRAY_BUFFER),(b||a)&&(a=!1,(function(R,w,I,N){h();let D=N.attributes,G=I.getAttributes(),U=w.defaultAttributeValues;for(let V in G){let W=G[V];if(W.location>=0){let J=D[V];if(J===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(J=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(J=R.instanceColor)),J!==void 0){let K=J.normalized,ce=J.itemSize,Me=e.get(J);if(Me===void 0)continue;let me=Me.buffer,Ee=Me.type,se=Me.bytesPerElement,re=Ee===n.INT||Ee===n.UNSIGNED_INT||J.gpuType===xl;if(J.isInterleavedBufferAttribute){let Q=J.data,ge=Q.stride,Re=J.offset;if(Q.isInstancedInterleavedBuffer){for(let E=0;E<W.locationSize;E++)u(W.location+E,Q.meshPerAttribute);R.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let E=0;E<W.locationSize;E++)d(W.location+E);n.bindBuffer(n.ARRAY_BUFFER,me);for(let E=0;E<W.locationSize;E++)g(W.location+E,ce/W.locationSize,Ee,K,ge*se,(Re+ce/W.locationSize*E)*se,re)}else{if(J.isInstancedBufferAttribute){for(let Q=0;Q<W.locationSize;Q++)u(W.location+Q,J.meshPerAttribute);R.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Q=0;Q<W.locationSize;Q++)d(W.location+Q);n.bindBuffer(n.ARRAY_BUFFER,me);for(let Q=0;Q<W.locationSize;Q++)g(W.location+Q,ce/W.locationSize,Ee,K,ce*se,ce/W.locationSize*Q*se,re)}}else if(U!==void 0){let K=U[V];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(W.location,K);break;case 3:n.vertexAttrib3fv(W.location,K);break;case 4:n.vertexAttrib4fv(W.location,K);break;default:n.vertexAttrib1fv(W.location,K)}}}}p()})(v,y,x,_),M!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(M).buffer))},reset:f,resetDefaultState:m,dispose:function(){f();for(let v in i){let y=i[v];for(let x in y){let _=y[x];for(let M in _)l(_[M].object),delete _[M];delete y[x]}delete i[v]}},releaseStatesOfGeometry:function(v){if(i[v.id]===void 0)return;let y=i[v.id];for(let x in y){let _=y[x];for(let M in _)l(_[M].object),delete _[M];delete y[x]}delete i[v.id]},releaseStatesOfProgram:function(v){for(let y in i){let x=i[y];if(x[v.id]===void 0)continue;let _=x[v.id];for(let M in _)l(_[M].object),delete _[M];delete x[v.id]}},initAttributes:h,enableAttribute:d,disableUnusedAttributes:p}}function P0(n,e,t){let i;function s(r,a,o){o!==0&&(n.drawArraysInstanced(i,r,a,o),t.update(a,i,o))}this.setMode=function(r){i=r},this.render=function(r,a){n.drawArrays(i,r,a),t.update(a,i,1)},this.renderInstances=s,this.renderMultiDraw=function(r,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,r,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];t.update(l,i,1)},this.renderMultiDrawInstances=function(r,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<r.length;h++)s(r[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(i,r,0,a,0,l,0,o);let h=0;for(let d=0;d<o;d++)h+=a[d]*l[d];t.update(h,i,1)}}}function I0(n,e,t,i){let s;function r(u){if(u==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=r(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,c=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s},getMaxPrecision:r,textureFormatReadable:function(u){return u===Li||i.convert(u)===n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(u){let p=u===Mr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==qi&&i.convert(u)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&u!==Ii&&!p)},precision:a,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:h,maxVertexTextures:d,maxTextureSize:n.getParameter(n.MAX_TEXTURE_SIZE),maxCubemapSize:n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:n.getParameter(n.MAX_VERTEX_ATTRIBS),maxVertexUniforms:n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:n.getParameter(n.MAX_VARYING_VECTORS),maxFragmentUniforms:n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:d>0,maxSamples:n.getParameter(n.MAX_SAMPLES)}}function L0(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Hi,o=new Ne,l={value:null,needsUpdate:!1};function c(h,d,u,p){let g=h!==null?h.length:0,f=null;if(g!==0){if(f=l.value,p!==!0||f===null){let m=u+4*g,v=d.matrixWorldInverse;o.getNormalMatrix(v),(f===null||f.length<m)&&(f=new Float32Array(m));for(let y=0,x=u;y!==g;++y,x+=4)a.copy(h[y]).applyMatrix4(v,o),a.normal.toArray(f,x),f[x+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,f}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||i!==0||s;return s=d,i=h.length,u},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=c(h,d,0)},this.setState=function(h,d,u){let p=h.clippingPlanes,g=h.clipIntersection,f=h.clipShadows,m=n.get(h);if(!s||p===null||p.length===0||r&&!f)r?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let v=r?0:i,y=4*v,x=m.clippingState||null;l.value=x,x=c(p,d,y,u);for(let _=0;_!==y;++_)x[_]=t[_];m.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}}}function D0(n){let e=new WeakMap;function t(s,r){return r===ml?s.mapping=yr:r===gl&&(s.mapping=ms),s}function i(s){let r=s.target;r.removeEventListener("dispose",i);let a=e.get(r);a!==void 0&&(e.delete(r),a.dispose())}return{get:function(s){if(s&&s.isTexture){let r=s.mapping;if(r===ml||r===gl){if(e.has(s))return t(e.get(s).texture,s.mapping);{let a=s.image;if(a&&a.height>0){let o=new Po(a.height);return o.fromEquirectangularTexture(n,s),e.set(s,o),s.addEventListener("dispose",i),t(o.texture,s.mapping)}return null}}}return s},dispose:function(){e=new WeakMap}}}var rf=[.125,.215,.35,.446,.526,.582],Ea=20,uu=new fn,af=new xe,du=null,pu=0,fu=0,mu=!1,bs=(1+Math.sqrt(5))/2,Sr=1/bs,of=[new A(-bs,Sr,0),new A(bs,Sr,0),new A(-Sr,0,bs),new A(Sr,0,bs),new A(0,bs,-Sr),new A(0,bs,Sr),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],U0=new A,Ll=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=U0}=r;du=this._renderer.getRenderTarget(),pu=this._renderer.getActiveCubeFace(),fu=this._renderer.getActiveMipmapLevel(),mu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(du,pu,fu),this._renderer.xr.enabled=mu,e.scissorTest=!1,Pl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===yr||e.mapping===ms?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),du=this._renderer.getRenderTarget(),pu=this._renderer.getActiveCubeFace(),fu=this._renderer.getActiveMipmapLevel(),mu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:fi,minFilter:fi,generateMipmaps:!1,type:Mr,format:Li,colorSpace:ls,depthBuffer:!1},s=lf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lf(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,d=a-4+1+rf.length;for(let u=0;u<d;u++){let p=Math.pow(2,h);l.push(p);let g=1/p;u>a-4?g=rf[u-a+4-1]:u===0&&(g=0),c.push(g);let f=1/(p-2),m=-f,v=1+f,y=[m,m,v,m,v,v,m,m,v,v,m,v],x=6,_=6,M=3,b=2,C=1,R=new Float32Array(M*_*x),w=new Float32Array(b*_*x),I=new Float32Array(C*_*x);for(let D=0;D<x;D++){let G=D%3*2/3-1,U=D>2?0:-1,V=[G,U,0,G+2/3,U,0,G+2/3,U+1,0,G,U,0,G+2/3,U+1,0,G,U+1,0];R.set(V,M*_*D),w.set(y,b*_*D);let W=[D,D,D,D,D,D];I.set(W,C*_*D)}let N=new je;N.setAttribute("position",new Tt(R,M)),N.setAttribute("uv",new Tt(w,b)),N.setAttribute("faceIndex",new Tt(I,C)),o.push(N),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(r)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(Ea),h=new A(0,1,0);return new lt({name:"SphericalGaussianBlur",defines:{n:Ea,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Tu(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})})(r,e,t)}return s}_compileMaterial(e){let t=new $e(this._lodPlanes[0],e);this._renderer.compile(t,uu)}_sceneToCubeUV(e,t,i,s,r){let a=new mt(90,1,t,i),o=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,h=c.autoClear,d=c.toneMapping;c.getClearColor(af),c.toneMapping=gn,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(s),c.clearDepth(),c.setRenderTarget(null));let u=new Yt({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1}),p=new $e(new Lt,u),g=!1,f=e.background;f?f.isColor&&(u.color.copy(f),e.background=null,g=!0):(u.color.copy(af),g=!0);for(let m=0;m<6;m++){let v=m%3;v===0?(a.up.set(0,o[m],0),a.position.set(r.x,r.y,r.z),a.lookAt(r.x+l[m],r.y,r.z)):v===1?(a.up.set(0,0,o[m]),a.position.set(r.x,r.y,r.z),a.lookAt(r.x,r.y+l[m],r.z)):(a.up.set(0,o[m],0),a.position.set(r.x,r.y,r.z),a.lookAt(r.x,r.y,r.z+l[m]));let y=this._cubeSize;Pl(s,v*y,m>2?y:0,y,y),c.setRenderTarget(s),g&&c.render(p,a),c.render(e,a)}p.geometry.dispose(),p.material.dispose(),c.toneMapping=d,c.autoClear=h,e.background=f}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===yr||e.mapping===ms;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new $e(this._lodPlanes[0],r);r.uniforms.envMap.value=e;let o=this._cubeSize;Pl(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,uu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=of[(s-r-1)%of.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new $e(this._lodPlanes[s],c),d=c.uniforms,u=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*u):2*Math.PI/39,g=r/p,f=isFinite(r)?1+Math.floor(3*g):Ea;f>Ea&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to 20`);let m=[],v=0;for(let _=0;_<Ea;++_){let M=_/g,b=Math.exp(-M*M/2);m.push(b),_===0?v+=b:_<f&&(v+=2*b)}for(let _=0;_<m.length;_++)m[_]=m[_]/v;d.envMap.value=e.texture,d.samples.value=f,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=p,d.mipInt.value=y-i;let x=this._sizeLods[s];Pl(t,3*x*(s>y-4?s-y+4:0),4*(this._cubeSize-x),3*x,2*x),l.setRenderTarget(t),l.render(h,uu)}};function lf(n,e,t){let i=new $t(n,e,t);return i.texture.mapping=ba,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Pl(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function cf(){return new lt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tu(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function hf(){return new lt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:kn,depthTest:!1,depthWrite:!1})}function Tu(){return`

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
	`}function N0(n){let e=new WeakMap,t=null;function i(s){let r=s.target;r.removeEventListener("dispose",i);let a=e.get(r);a!==void 0&&(e.delete(r),a.dispose())}return{get:function(s){if(s&&s.isTexture){let r=s.mapping,a=r===ml||r===gl,o=r===yr||r===ms;if(a||o){let l=e.get(s),c=l!==void 0?l.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==c)return t===null&&(t=new Ll(n)),l=a?t.fromEquirectangular(s,l):t.fromCubemap(s,l),l.texture.pmremVersion=s.pmremVersion,e.set(s,l),l.texture;if(l!==void 0)return l.texture;{let h=s.image;return a&&h&&h.height>0||o&&h&&(function(d){let u=0,p=6;for(let g=0;g<p;g++)d[g]!==void 0&&u++;return u===p})(h)?(t===null&&(t=new Ll(n)),l=a?t.fromEquirectangular(s):t.fromCubemap(s),l.texture.pmremVersion=s.pmremVersion,e.set(s,l),s.addEventListener("dispose",i),l.texture):null}}}return s},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function F0(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&sr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function O0(n,e,t,i){let s={},r=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let d in c.attributes)e.remove(c.attributes[d]);c.removeEventListener("dispose",a),delete s[c.id];let h=r.get(c);h&&(e.remove(h),r.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,d=l.attributes.position,u=0;if(h!==null){let f=h.array;u=h.version;for(let m=0,v=f.length;m<v;m+=3){let y=f[m+0],x=f[m+1],_=f[m+2];c.push(y,x,x,_,_,y)}}else{if(d===void 0)return;{let f=d.array;u=d.version;for(let m=0,v=f.length/3-1;m<v;m+=3){let y=m+0,x=m+1,_=m+2;c.push(y,x,x,_,_,y)}}}let p=new(au(c)?na:ia)(c,1);p.version=u;let g=r.get(l);g&&e.remove(g),r.set(l,p)}return{get:function(l,c){return s[c.id]===!0||(c.addEventListener("dispose",a),s[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let h in c)e.update(c[h],n.ARRAY_BUFFER)},getWireframeAttribute:function(l){let c=r.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return r.get(l)}}}function B0(n,e,t){let i,s,r;function a(o,l,c){c!==0&&(n.drawElementsInstanced(i,l,s,o*r,c),t.update(l,i,c))}this.setMode=function(o){i=o},this.setIndex=function(o){s=o.type,r=o.bytesPerElement},this.render=function(o,l){n.drawElements(i,l,s,o*r),t.update(l,i,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,s,o,0,c);let h=0;for(let d=0;d<c;d++)h+=l[d];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<o.length;u++)a(o[u]/r,l[u],h[u]);else{d.multiDrawElementsInstancedWEBGL(i,l,0,s,o,0,h,0,c);let u=0;for(let p=0;p<c;p++)u+=l[p]*h[p];t.update(u,i,1)}}}function k0(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,s){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=s*(t/3);break;case n.LINES:e.lines+=s*(t/2);break;case n.LINE_STRIP:e.lines+=s*(t-1);break;case n.LINE_LOOP:e.lines+=s*t;break;case n.POINTS:e.points+=s*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function z0(n,e,t){let i=new WeakMap,s=new Ke;return{update:function(r,a,o){let l=r.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,d=i.get(a);if(d===void 0||d.count!==h){let R=function(){b.dispose(),i.delete(a),a.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;u===!0&&(y=1),p===!0&&(y=2),g===!0&&(y=3);let x=a.attributes.position.count*y,_=1;x>e.maxTextureSize&&(_=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let M=new Float32Array(x*_*4*h),b=new ea(M,x,_,h);b.type=Ii,b.needsUpdate=!0;let C=4*y;for(let w=0;w<h;w++){let I=f[w],N=m[w],D=v[w],G=x*_*4*w;for(let U=0;U<I.count;U++){let V=U*C;u===!0&&(s.fromBufferAttribute(I,U),M[G+V+0]=s.x,M[G+V+1]=s.y,M[G+V+2]=s.z,M[G+V+3]=0),p===!0&&(s.fromBufferAttribute(N,U),M[G+V+4]=s.x,M[G+V+5]=s.y,M[G+V+6]=s.z,M[G+V+7]=0),g===!0&&(s.fromBufferAttribute(D,U),M[G+V+8]=s.x,M[G+V+9]=s.y,M[G+V+10]=s.z,M[G+V+11]=D.itemSize===4?s.w:1)}}d={count:h,texture:b,size:new ee(x,_)},i.set(a,d),a.addEventListener("dispose",R)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let u=0;for(let g=0;g<l.length;g++)u+=l[g];let p=a.morphTargetsRelative?1:1-u;o.getUniforms().setValue(n,"morphTargetBaseInfluence",p),o.getUniforms().setValue(n,"morphTargetInfluences",l)}o.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}}}function G0(n,e,t,i){let s=new WeakMap;function r(a){let o=a.target;o.removeEventListener("dispose",r),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,l=a.geometry,c=e.get(a,l);if(s.get(c)!==o&&(e.update(c),s.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",r)===!1&&a.addEventListener("dispose",r),s.get(a)!==o&&(t.update(a.instanceMatrix,n.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,n.ARRAY_BUFFER),s.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;s.get(h)!==o&&(h.update(),s.set(h,o))}return c},dispose:function(){s=new WeakMap}}}var Rf=new Ht,uf=new cs(1,1),Pf=new ea,If=new Co,Lf=new sa,df=[],pf=[],ff=new Float32Array(16),mf=new Float32Array(9),gf=new Float32Array(4);function Tr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=df[s];if(r===void 0&&(r=new Float32Array(s),df[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Et(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function At(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ul(n,e){let t=pf[e];t===void 0&&(t=new Int32Array(e),pf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function V0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function H0(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2fv(this.addr,e),At(t,e)}}function W0(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;n.uniform3fv(this.addr,e),At(t,e)}}function X0(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4fv(this.addr,e),At(t,e)}}function j0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),At(t,e)}else{if(Et(t,i))return;gf.set(i),n.uniformMatrix2fv(this.addr,!1,gf),At(t,i)}}function q0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),At(t,e)}else{if(Et(t,i))return;mf.set(i),n.uniformMatrix3fv(this.addr,!1,mf),At(t,i)}}function Y0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),At(t,e)}else{if(Et(t,i))return;ff.set(i),n.uniformMatrix4fv(this.addr,!1,ff),At(t,i)}}function Z0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function J0(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2iv(this.addr,e),At(t,e)}}function K0(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;n.uniform3iv(this.addr,e),At(t,e)}}function $0(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4iv(this.addr,e),At(t,e)}}function Q0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function eg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2uiv(this.addr,e),At(t,e)}}function tg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;n.uniform3uiv(this.addr,e),At(t,e)}}function ig(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4uiv(this.addr,e),At(t,e)}}function ng(n,e,t){let i=this.cache,s=t.allocateTextureUnit(),r;i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),this.type===n.SAMPLER_2D_SHADOW?(uf.compareFunction=su,r=uf):r=Rf,t.setTexture2D(e||r,s)}function sg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||If,s)}function rg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Lf,s)}function ag(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Pf,s)}function og(n,e){n.uniform1fv(this.addr,e)}function lg(n,e){let t=Tr(e,this.size,2);n.uniform2fv(this.addr,t)}function cg(n,e){let t=Tr(e,this.size,3);n.uniform3fv(this.addr,t)}function hg(n,e){let t=Tr(e,this.size,4);n.uniform4fv(this.addr,t)}function ug(n,e){let t=Tr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function dg(n,e){let t=Tr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function pg(n,e){let t=Tr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function fg(n,e){n.uniform1iv(this.addr,e)}function mg(n,e){n.uniform2iv(this.addr,e)}function gg(n,e){n.uniform3iv(this.addr,e)}function vg(n,e){n.uniform4iv(this.addr,e)}function xg(n,e){n.uniform1uiv(this.addr,e)}function yg(n,e){n.uniform2uiv(this.addr,e)}function _g(n,e){n.uniform3uiv(this.addr,e)}function Mg(n,e){n.uniform4uiv(this.addr,e)}function bg(n,e,t){let i=this.cache,s=e.length,r=Ul(t,s);Et(i,r)||(n.uniform1iv(this.addr,r),At(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Rf,r[a])}function Sg(n,e,t){let i=this.cache,s=e.length,r=Ul(t,s);Et(i,r)||(n.uniform1iv(this.addr,r),At(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||If,r[a])}function wg(n,e,t){let i=this.cache,s=e.length,r=Ul(t,s);Et(i,r)||(n.uniform1iv(this.addr,r),At(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Lf,r[a])}function Tg(n,e,t){let i=this.cache,s=e.length,r=Ul(t,s);Et(i,r)||(n.uniform1iv(this.addr,r),At(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Pf,r[a])}var vu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(s){switch(s){case 5126:return V0;case 35664:return H0;case 35665:return W0;case 35666:return X0;case 35674:return j0;case 35675:return q0;case 35676:return Y0;case 5124:case 35670:return Z0;case 35667:case 35671:return J0;case 35668:case 35672:return K0;case 35669:case 35673:return $0;case 5125:return Q0;case 36294:return eg;case 36295:return tg;case 36296:return ig;case 35678:case 36198:case 36298:case 36306:case 35682:return ng;case 35679:case 36299:case 36307:return sg;case 35680:case 36300:case 36308:case 36293:return rg;case 36289:case 36303:case 36311:case 36292:return ag}})(t.type)}},xu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(s){switch(s){case 5126:return og;case 35664:return lg;case 35665:return cg;case 35666:return hg;case 35674:return ug;case 35675:return dg;case 35676:return pg;case 5124:case 35670:return fg;case 35667:case 35671:return mg;case 35668:case 35672:return gg;case 35669:case 35673:return vg;case 5125:return xg;case 36294:return yg;case 36295:return _g;case 36296:return Mg;case 35678:case 36198:case 36298:case 36306:case 35682:return bg;case 35679:case 36299:case 36307:return Sg;case 35680:case 36300:case 36308:case 36293:return wg;case 36289:case 36303:case 36311:case 36292:return Tg}})(t.type)}},yu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},gu=/(\w+)(\])?(\[|\.)?/g;function vf(n,e){n.seq.push(e),n.map[e.id]=e}function Eg(n,e,t){let i=n.name,s=i.length;for(gu.lastIndex=0;;){let r=gu.exec(i),a=gu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===s){vf(t,c===void 0?new vu(o,n,e):new xu(o,n,e));break}{let h=t.map[o];h===void 0&&(h=new yu(o),vf(t,h)),t=h}}}var wr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s);Eg(r,e.getUniformLocation(t,r.name),this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function xf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Ag=0,yf=new Ne;function _f(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+(function(o,l){let c=o.split(`
`),h=[],d=Math.max(l-6,0),u=Math.min(l+6,c.length);for(let p=d;p<u;p++){let g=p+1;h.push(`${g===l?">":" "} ${g}: ${c[p]}`)}return h.join(`
`)})(n.getShaderSource(e),a)}return s}function Cg(n,e){let t=(function(i){qe._getMatrix(yf,qe.workingColorSpace,i);let s=`mat3( ${yf.elements.map(r=>r.toFixed(4))} )`;switch(qe.getTransfer(i)){case $r:return[s,"LinearTransferOETF"];case tt:return[s,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[s,"LinearTransferOETF"]}})(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Rg(n,e){let t;switch(e){case Rp:t="Linear";break;case Pp:t="Reinhard";break;case Ip:t="Cineon";break;case Lp:t="ACESFilmic";break;case Up:t="AgX";break;case Np:t="Neutral";break;case Dp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Il=new A;function Pg(){return qe.getLuminanceCoefficients(Il),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Il.x.toFixed(4)}, ${Il.y.toFixed(4)}, ${Il.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Aa(n){return n!==""}function Mf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ig=/^[ \t]*#include +<([\w\d./]+)>/gm;function _u(n){return n.replace(Ig,Dg)}var Lg=new Map;function Dg(n,e){let t=Fe[e];if(t===void 0){let i=Lg.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=Fe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return _u(t)}var Ug=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sf(n){return n.replace(Ug,Ng)}function Ng(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Fg(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(N){let D="SHADOWMAP_TYPE_BASIC";return N.shadowMapType===yh?D="SHADOWMAP_TYPE_PCF":N.shadowMapType===rp?D="SHADOWMAP_TYPE_PCF_SOFT":N.shadowMapType===ji&&(D="SHADOWMAP_TYPE_VSM"),D})(t),c=(function(N){let D="ENVMAP_TYPE_CUBE";if(N.envMap)switch(N.envMapMode){case yr:case ms:D="ENVMAP_TYPE_CUBE";break;case ba:D="ENVMAP_TYPE_CUBE_UV"}return D})(t),h=(function(N){let D="ENVMAP_MODE_REFLECTION";return N.envMap&&N.envMapMode===ms&&(D="ENVMAP_MODE_REFRACTION"),D})(t),d=(function(N){let D="ENVMAP_BLENDING_NONE";if(N.envMap)switch(N.combine){case Ep:D="ENVMAP_BLENDING_MULTIPLY";break;case Ap:D="ENVMAP_BLENDING_MIX";break;case Cp:D="ENVMAP_BLENDING_ADD"}return D})(t),u=(function(N){let D=N.envMapCubeUVHeight;if(D===null)return null;let G=Math.log2(D)-2,U=1/D;return{texelWidth:1/(3*Math.max(Math.pow(2,G),112)),texelHeight:U,maxMip:G}})(t),p=(function(N){return[N.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",N.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Aa).join(`
`)})(t),g=(function(N){let D=[];for(let G in N){let U=N[G];U!==!1&&D.push("#define "+G+" "+U)}return D.join(`
`)})(r),f=s.createProgram(),m,v,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Aa).join(`
`),m.length>0&&(m+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Aa).join(`
`),v.length>0&&(v+=`
`)):(m=[wf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Aa).join(`
`),v=[wf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gn?"#define TONE_MAPPING":"",t.toneMapping!==gn?Fe.tonemapping_pars_fragment:"",t.toneMapping!==gn?Rg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,Cg("linearToOutputTexel",t.outputColorSpace),Pg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Aa).join(`
`)),a=_u(a),a=Mf(a,t),a=bf(a,t),o=_u(o),o=Mf(o,t),o=bf(o,t),a=Sf(a),o=Sf(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,v=["#define varying in",t.glslVersion===ru?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ru?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let x=y+m+a,_=y+v+o,M=xf(s,s.VERTEX_SHADER,x),b=xf(s,s.FRAGMENT_SHADER,_);function C(N){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(f)||"",G=s.getShaderInfoLog(M)||"",U=s.getShaderInfoLog(b)||"",V=D.trim(),W=G.trim(),J=U.trim(),K=!0,ce=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,f,M,b);else{let Me=_f(s,M,"vertex"),me=_f(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+V+`
`+Me+`
`+me)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):W!==""&&J!==""||(ce=!1);ce&&(N.diagnostics={runnable:K,programLog:V,vertexShader:{log:W,prefix:m},fragmentShader:{log:J,prefix:v}})}s.deleteShader(M),s.deleteShader(b),R=new wr(s,f),w=(function(D,G){let U={},V=D.getProgramParameter(G,D.ACTIVE_ATTRIBUTES);for(let W=0;W<V;W++){let J=D.getActiveAttrib(G,W),K=J.name,ce=1;J.type===D.FLOAT_MAT2&&(ce=2),J.type===D.FLOAT_MAT3&&(ce=3),J.type===D.FLOAT_MAT4&&(ce=4),U[K]={type:J.type,location:D.getAttribLocation(G,K),locationSize:ce}}return U})(s,f)}let R,w;s.attachShader(f,M),s.attachShader(f,b),t.index0AttributeName!==void 0?s.bindAttribLocation(f,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f),this.getUniforms=function(){return R===void 0&&C(this),R},this.getAttributes=function(){return w===void 0&&C(this),w};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(f,37297)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ag++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=M,this.fragmentShader=b,this}var Og=0,Mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new bu(e),t.set(e,i)),i}},bu=class{constructor(e){this.id=Og++,this.code=e,this.usedTimes=0}};function Bg(n,e,t,i,s,r,a){let o=new ta,l=new Mu,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return c.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,v,y,x,_){let M=x.fog,b=_.geometry,C=m.isMeshStandardMaterial?x.environment:null,R=(m.isMeshStandardMaterial?t:e).get(m.envMap||C),w=R&&R.mapping===ba?R.image.height:null,I=g[m.type];m.precision!==null&&(p=s.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let N=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,D=N!==void 0?N.length:0,G,U,V,W,J=0;if(b.morphAttributes.position!==void 0&&(J=1),b.morphAttributes.normal!==void 0&&(J=2),b.morphAttributes.color!==void 0&&(J=3),I){let zt=Yi[I];G=zt.vertexShader,U=zt.fragmentShader}else G=m.vertexShader,U=m.fragmentShader,l.update(m),V=l.getVertexShaderID(m),W=l.getFragmentShaderID(m);let K=n.getRenderTarget(),ce=n.state.buffers.depth.getReversed(),Me=_.isInstancedMesh===!0,me=_.isBatchedMesh===!0,Ee=!!m.map,se=!!m.matcap,re=!!R,Q=!!m.aoMap,ge=!!m.lightMap,Re=!!m.bumpMap,E=!!m.normalMap,T=!!m.displacementMap,z=!!m.emissiveMap,O=!!m.metalnessMap,S=!!m.roughnessMap,L=m.anisotropy>0,B=m.clearcoat>0,F=m.dispersion>0,Y=m.iridescence>0,H=m.sheen>0,X=m.transmission>0,ie=L&&!!m.anisotropyMap,le=B&&!!m.clearcoatMap,ne=B&&!!m.clearcoatNormalMap,pe=B&&!!m.clearcoatRoughnessMap,_e=Y&&!!m.iridescenceMap,Ae=Y&&!!m.iridescenceThicknessMap,Ge=H&&!!m.sheenColorMap,Ye=H&&!!m.sheenRoughnessMap,Ze=!!m.specularMap,ue=!!m.specularColorMap,Ce=!!m.specularIntensityMap,ze=X&&!!m.transmissionMap,kt=X&&!!m.thicknessMap,ve=!!m.gradientMap,Je=!!m.alphaMap,Ve=m.alphaTest>0,yi=!!m.alphaHash,Qi=!!m.extensions,k=gn;m.toneMapped&&(K!==null&&K.isXRRenderTarget!==!0||(k=n.toneMapping));let Rt={shaderID:I,shaderType:m.type,shaderName:m.name,vertexShader:G,fragmentShader:U,defines:m.defines,customVertexShaderID:V,customFragmentShaderID:W,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:me,batchingColor:me&&_._colorsTexture!==null,instancing:Me,instancingColor:Me&&_.instanceColor!==null,instancingMorph:Me&&_.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ls,alphaToCoverage:!!m.alphaToCoverage,map:Ee,matcap:se,envMap:re,envMapMode:re&&R.mapping,envMapCubeUVHeight:w,aoMap:Q,lightMap:ge,bumpMap:Re,normalMap:E,displacementMap:u&&T,emissiveMap:z,normalMapObjectSpace:E&&m.normalMapType===Vp,normalMapTangentSpace:E&&m.normalMapType===Gp,metalnessMap:O,roughnessMap:S,anisotropy:L,anisotropyMap:ie,clearcoat:B,clearcoatMap:le,clearcoatNormalMap:ne,clearcoatRoughnessMap:pe,dispersion:F,iridescence:Y,iridescenceMap:_e,iridescenceThicknessMap:Ae,sheen:H,sheenColorMap:Ge,sheenRoughnessMap:Ye,specularMap:Ze,specularColorMap:ue,specularIntensityMap:Ce,transmission:X,transmissionMap:ze,thicknessMap:kt,gradientMap:ve,opaque:m.transparent===!1&&m.blending===_a&&m.alphaToCoverage===!1,alphaMap:Je,alphaTest:Ve,alphaHash:yi,combine:m.combine,mapUv:Ee&&f(m.map.channel),aoMapUv:Q&&f(m.aoMap.channel),lightMapUv:ge&&f(m.lightMap.channel),bumpMapUv:Re&&f(m.bumpMap.channel),normalMapUv:E&&f(m.normalMap.channel),displacementMapUv:T&&f(m.displacementMap.channel),emissiveMapUv:z&&f(m.emissiveMap.channel),metalnessMapUv:O&&f(m.metalnessMap.channel),roughnessMapUv:S&&f(m.roughnessMap.channel),anisotropyMapUv:ie&&f(m.anisotropyMap.channel),clearcoatMapUv:le&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:ne&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&f(m.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:Ye&&f(m.sheenRoughnessMap.channel),specularMapUv:Ze&&f(m.specularMap.channel),specularColorMapUv:ue&&f(m.specularColorMap.channel),specularIntensityMapUv:Ce&&f(m.specularIntensityMap.channel),transmissionMapUv:ze&&f(m.transmissionMap.channel),thicknessMapUv:kt&&f(m.thicknessMap.channel),alphaMapUv:Je&&f(m.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(E||L),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!b.attributes.uv&&(Ee||Je),fog:!!M,useFog:m.fog===!0,fogExp2:!!M&&M.isFogExp2,flatShading:m.flatShading===!0&&m.wireframe===!1,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ce,skinning:_.isSkinnedMesh===!0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:J,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&y.length>0,shadowMapType:n.shadowMap.type,toneMapping:k,decodeVideoTexture:Ee&&m.map.isVideoTexture===!0&&qe.getTransfer(m.map.colorSpace)===tt,decodeVideoTextureEmissive:z&&m.emissiveMap.isVideoTexture===!0&&qe.getTransfer(m.emissiveMap.colorSpace)===tt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===_t,flipSided:m.side===Jt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Qi&&m.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qi&&m.extensions.multiDraw===!0||me)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Rt.vertexUv1s=c.has(1),Rt.vertexUv2s=c.has(2),Rt.vertexUv3s=c.has(3),c.clear(),Rt},getProgramCacheKey:function(m){let v=[];if(m.shaderID?v.push(m.shaderID):(v.push(m.customVertexShaderID),v.push(m.customFragmentShaderID)),m.defines!==void 0)for(let y in m.defines)v.push(y),v.push(m.defines[y]);return m.isRawShaderMaterial===!1&&((function(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)})(v,m),(function(y,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),x.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),y.push(o.mask)})(v,m),v.push(n.outputColorSpace)),v.push(m.customProgramCacheKey),v.join()},getUniforms:function(m){let v=g[m.type],y;if(v){let x=Yi[v];y=Qp.clone(x.uniforms)}else y=m.uniforms;return y},acquireProgram:function(m,v){let y;for(let x=0,_=h.length;x<_;x++){let M=h[x];if(M.cacheKey===v){y=M,++y.usedTimes;break}}return y===void 0&&(y=new Fg(n,v,m,r),h.push(y)),y},releaseProgram:function(m){if(--m.usedTimes===0){let v=h.indexOf(m);h[v]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:h,dispose:function(){l.dispose()}}}function kg(){let n=new WeakMap;return{has:function(e){return n.has(e)},get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function zg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Tf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ef(){let n=[],e=0,t=[],i=[],s=[];function r(a,o,l,c,h,d){let u=n[e];return u===void 0?(u={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:d},n[e]=u):(u.id=a.id,u.object=a,u.geometry=o,u.material=l,u.groupOrder=c,u.renderOrder=a.renderOrder,u.z=h,u.group=d),e++,u}return{opaque:t,transmissive:i,transparent:s,init:function(){e=0,t.length=0,i.length=0,s.length=0},push:function(a,o,l,c,h,d){let u=r(a,o,l,c,h,d);l.transmission>0?i.push(u):l.transparent===!0?s.push(u):t.push(u)},unshift:function(a,o,l,c,h,d){let u=r(a,o,l,c,h,d);l.transmission>0?i.unshift(u):l.transparent===!0?s.unshift(u):t.unshift(u)},finish:function(){for(let a=e,o=n.length;a<o;a++){let l=n[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||zg),i.length>1&&i.sort(o||Tf),s.length>1&&s.sort(o||Tf)}}}function Gg(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),s;return i===void 0?(s=new Ef,n.set(e,[s])):t>=i.length?(s=new Ef,i.push(s)):s=i[t],s},dispose:function(){n=new WeakMap}}}function Vg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new xe};break;case"SpotLight":t={position:new A,direction:new A,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":t={color:new xe,position:new A,halfWidth:new A,halfHeight:new A}}return n[e.id]=t,t}}}var Hg=0;function Wg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Xg(n){let e=new Vg,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new A);let s=new A,r=new we,a=new we;return{setup:function(o){let l=0,c=0,h=0;for(let C=0;C<9;C++)i.probe[C].set(0,0,0);let d=0,u=0,p=0,g=0,f=0,m=0,v=0,y=0,x=0,_=0,M=0;o.sort(Wg);for(let C=0,R=o.length;C<R;C++){let w=o[C],I=w.color,N=w.intensity,D=w.distance,G=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)l+=I.r*N,c+=I.g*N,h+=I.b*N;else if(w.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(w.sh.coefficients[U],N);M++}else if(w.isDirectionalLight){let U=e.get(w);if(U.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let V=w.shadow,W=t.get(w);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize=V.mapSize,i.directionalShadow[d]=W,i.directionalShadowMap[d]=G,i.directionalShadowMatrix[d]=w.shadow.matrix,m++}i.directional[d]=U,d++}else if(w.isSpotLight){let U=e.get(w);U.position.setFromMatrixPosition(w.matrixWorld),U.color.copy(I).multiplyScalar(N),U.distance=D,U.coneCos=Math.cos(w.angle),U.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),U.decay=w.decay,i.spot[p]=U;let V=w.shadow;if(w.map&&(i.spotLightMap[x]=w.map,x++,V.updateMatrices(w),w.castShadow&&_++),i.spotLightMatrix[p]=V.matrix,w.castShadow){let W=t.get(w);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize=V.mapSize,i.spotShadow[p]=W,i.spotShadowMap[p]=G,y++}p++}else if(w.isRectAreaLight){let U=e.get(w);U.color.copy(I).multiplyScalar(N),U.halfWidth.set(.5*w.width,0,0),U.halfHeight.set(0,.5*w.height,0),i.rectArea[g]=U,g++}else if(w.isPointLight){let U=e.get(w);if(U.color.copy(w.color).multiplyScalar(w.intensity),U.distance=w.distance,U.decay=w.decay,w.castShadow){let V=w.shadow,W=t.get(w);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize=V.mapSize,W.shadowCameraNear=V.camera.near,W.shadowCameraFar=V.camera.far,i.pointShadow[u]=W,i.pointShadowMap[u]=G,i.pointShadowMatrix[u]=w.shadow.matrix,v++}i.point[u]=U,u++}else if(w.isHemisphereLight){let U=e.get(w);U.skyColor.copy(w.color).multiplyScalar(N),U.groundColor.copy(w.groundColor).multiplyScalar(N),i.hemi[f]=U,f++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=oe.LTC_FLOAT_1,i.rectAreaLTC2=oe.LTC_FLOAT_2):(i.rectAreaLTC1=oe.LTC_HALF_1,i.rectAreaLTC2=oe.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=h;let b=i.hash;b.directionalLength===d&&b.pointLength===u&&b.spotLength===p&&b.rectAreaLength===g&&b.hemiLength===f&&b.numDirectionalShadows===m&&b.numPointShadows===v&&b.numSpotShadows===y&&b.numSpotMaps===x&&b.numLightProbes===M||(i.directional.length=d,i.spot.length=p,i.rectArea.length=g,i.point.length=u,i.hemi.length=f,i.directionalShadow.length=m,i.directionalShadowMap.length=m,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=m,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+x-_,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=_,i.numLightProbes=M,b.directionalLength=d,b.pointLength=u,b.spotLength=p,b.rectAreaLength=g,b.hemiLength=f,b.numDirectionalShadows=m,b.numPointShadows=v,b.numSpotShadows=y,b.numSpotMaps=x,b.numLightProbes=M,i.version=Hg++)},setupView:function(o,l){let c=0,h=0,d=0,u=0,p=0,g=l.matrixWorldInverse;for(let f=0,m=o.length;f<m;f++){let v=o[f];if(v.isDirectionalLight){let y=i.directional[c];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),c++}else if(v.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let y=i.rectArea[u];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),y.halfWidth.set(.5*v.width,0,0),y.halfHeight.set(0,.5*v.height,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),u++}else if(v.isPointLight){let y=i.point[h];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),h++}else if(v.isHemisphereLight){let y=i.hemi[p];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(g),p++}}},state:i}}function Af(n){let e=new Xg(n),t=[],i=[],s={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(r){s.camera=r,t.length=0,i.length=0},state:s,setupLights:function(){e.setup(t)},setupLightsView:function(r){e.setupView(t,r)},pushLight:function(r){t.push(r)},pushShadow:function(r){i.push(r)}}}function jg(n){let e=new WeakMap;return{get:function(t,i=0){let s=e.get(t),r;return s===void 0?(r=new Af(n),e.set(t,[r])):i>=s.length?(r=new Af(n),s.push(r)):r=s[i],r},dispose:function(){e=new WeakMap}}}function qg(n,e,t){let i=new On,s=new ee,r=new ee,a=new Ke,o=new pr({depthPacking:zp}),l=new Jo,c={},h=t.maxTextureSize,d={[vr]:Jt,[Jt]:vr,[_t]:_t},u=new lt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new je;g.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let f=new $e(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yh;let v=this.type;function y(b,C){let R=e.update(f);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new $t(s.x,s.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(C,null,R,u,f,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(C,null,R,p,f,null)}function x(b,C,R,w){let I=null,N=R.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(N!==void 0)I=N;else if(I=R.isPointLight===!0?l:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let D=I.uuid,G=C.uuid,U=c[D];U===void 0&&(U={},c[D]=U);let V=U[G];V===void 0&&(V=I.clone(),U[G]=V,C.addEventListener("dispose",M)),I=V}return I.visible=C.visible,I.wireframe=C.wireframe,I.side=w===ji?C.shadowSide!==null?C.shadowSide:C.side:C.shadowSide!==null?C.shadowSide:d[C.side],I.alphaMap=C.alphaMap,I.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,I.map=C.map,I.clipShadows=C.clipShadows,I.clippingPlanes=C.clippingPlanes,I.clipIntersection=C.clipIntersection,I.displacementMap=C.displacementMap,I.displacementScale=C.displacementScale,I.displacementBias=C.displacementBias,I.wireframeLinewidth=C.wireframeLinewidth,I.linewidth=C.linewidth,R.isPointLight===!0&&I.isMeshDistanceMaterial===!0&&(n.properties.get(I).light=R),I}function _(b,C,R,w,I){if(b.visible===!1)return;if(b.layers.test(C.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===ji)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,b.matrixWorld);let D=e.update(b),G=b.material;if(Array.isArray(G)){let U=D.groups;for(let V=0,W=U.length;V<W;V++){let J=U[V],K=G[J.materialIndex];if(K&&K.visible){let ce=x(b,K,w,I);b.onBeforeShadow(n,b,C,R,D,ce,J),n.renderBufferDirect(R,null,D,ce,b,J),b.onAfterShadow(n,b,C,R,D,ce,J)}}}else if(G.visible){let U=x(b,G,w,I);b.onBeforeShadow(n,b,C,R,D,U,null),n.renderBufferDirect(R,null,D,U,b,null),b.onAfterShadow(n,b,C,R,D,U,null)}}let N=b.children;for(let D=0,G=N.length;D<G;D++)_(N[D],C,R,w,I)}function M(b){b.target.removeEventListener("dispose",M);for(let C in c){let R=c[C],w=b.target.uuid;w in R&&(R[w].dispose(),delete R[w])}}this.render=function(b,C,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let w=n.getRenderTarget(),I=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),D=n.state;D.setBlending(kn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let G=v!==ji&&this.type===ji,U=v===ji&&this.type!==ji;for(let V=0,W=b.length;V<W;V++){let J=b[V],K=J.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let ce=K.getFrameExtents();if(s.multiply(ce),r.copy(K.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ce.x),s.x=r.x*ce.x,K.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ce.y),s.y=r.y*ce.y,K.mapSize.y=r.y)),K.map===null||G===!0||U===!0){let me=this.type!==ji?{minFilter:Xi,magFilter:Xi}:{};K.map!==null&&K.map.dispose(),K.map=new $t(s.x,s.y,me),K.map.texture.name=J.name+".shadowMap",K.camera.updateProjectionMatrix()}n.setRenderTarget(K.map),n.clear();let Me=K.getViewportCount();for(let me=0;me<Me;me++){let Ee=K.getViewport(me);a.set(r.x*Ee.x,r.y*Ee.y,r.x*Ee.z,r.y*Ee.w),D.viewport(a),K.updateMatrices(J,me),i=K.getFrustum(),_(C,R,K.camera,J,this.type)}K.isPointLightShadow!==!0&&this.type===ji&&y(K,R),K.needsUpdate=!1}v=this.type,m.needsUpdate=!1,n.setRenderTarget(w,I,N)}}var Yg={[ll]:cl,[hl]:pl,[ul]:fl,[Ma]:dl,[cl]:ll,[pl]:hl,[fl]:ul,[dl]:Ma};function Zg(n,e){let t=new function(){let S=!1,L=new Ke,B=null,F=new Ke(0,0,0,0);return{setMask:function(Y){B===Y||S||(n.colorMask(Y,Y,Y,Y),B=Y)},setLocked:function(Y){S=Y},setClear:function(Y,H,X,ie,le){le===!0&&(Y*=ie,H*=ie,X*=ie),L.set(Y,H,X,ie),F.equals(L)===!1&&(n.clearColor(Y,H,X,ie),F.copy(L))},reset:function(){S=!1,B=null,F.set(-1,0,0,0)}}},i=new function(){let S=!1,L=!1,B=null,F=null,Y=null;return{setReversed:function(H){if(L!==H){let X=e.get("EXT_clip_control");H?X.clipControlEXT(X.LOWER_LEFT_EXT,X.ZERO_TO_ONE_EXT):X.clipControlEXT(X.LOWER_LEFT_EXT,X.NEGATIVE_ONE_TO_ONE_EXT),L=H;let ie=Y;Y=null,this.setClear(ie)}},getReversed:function(){return L},setTest:function(H){H?re(n.DEPTH_TEST):Q(n.DEPTH_TEST)},setMask:function(H){B===H||S||(n.depthMask(H),B=H)},setFunc:function(H){if(L&&(H=Yg[H]),F!==H){switch(H){case ll:n.depthFunc(n.NEVER);break;case cl:n.depthFunc(n.ALWAYS);break;case hl:n.depthFunc(n.LESS);break;case Ma:n.depthFunc(n.LEQUAL);break;case ul:n.depthFunc(n.EQUAL);break;case dl:n.depthFunc(n.GEQUAL);break;case pl:n.depthFunc(n.GREATER);break;case fl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}F=H}},setLocked:function(H){S=H},setClear:function(H){Y!==H&&(L&&(H=1-H),n.clearDepth(H),Y=H)},reset:function(){S=!1,B=null,F=null,Y=null,L=!1}}},s=new function(){let S=!1,L=null,B=null,F=null,Y=null,H=null,X=null,ie=null,le=null;return{setTest:function(ne){S||(ne?re(n.STENCIL_TEST):Q(n.STENCIL_TEST))},setMask:function(ne){L===ne||S||(n.stencilMask(ne),L=ne)},setFunc:function(ne,pe,_e){B===ne&&F===pe&&Y===_e||(n.stencilFunc(ne,pe,_e),B=ne,F=pe,Y=_e)},setOp:function(ne,pe,_e){H===ne&&X===pe&&ie===_e||(n.stencilOp(ne,pe,_e),H=ne,X=pe,ie=_e)},setLocked:function(ne){S=ne},setClear:function(ne){le!==ne&&(n.clearStencil(ne),le=ne)},reset:function(){S=!1,L=null,B=null,F=null,Y=null,H=null,X=null,ie=null,le=null}}},r=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],d=null,u=!1,p=null,g=null,f=null,m=null,v=null,y=null,x=null,_=new xe(0,0,0),M=0,b=!1,C=null,R=null,w=null,I=null,N=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,U=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(V)[1]),G=U>=1):V.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),G=U>=2);let W=null,J={},K=n.getParameter(n.SCISSOR_BOX),ce=n.getParameter(n.VIEWPORT),Me=new Ke().fromArray(K),me=new Ke().fromArray(ce);function Ee(S,L,B,F){let Y=new Uint8Array(4),H=n.createTexture();n.bindTexture(S,H),n.texParameteri(S,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(S,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let X=0;X<B;X++)S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY?n.texImage3D(L,0,n.RGBA,1,1,F,0,n.RGBA,n.UNSIGNED_BYTE,Y):n.texImage2D(L+X,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Y);return H}let se={};function re(S){o[S]!==!0&&(n.enable(S),o[S]=!0)}function Q(S){o[S]!==!1&&(n.disable(S),o[S]=!1)}se[n.TEXTURE_2D]=Ee(n.TEXTURE_2D,n.TEXTURE_2D,1),se[n.TEXTURE_CUBE_MAP]=Ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[n.TEXTURE_2D_ARRAY]=Ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),se[n.TEXTURE_3D]=Ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),s.setClear(0),re(n.DEPTH_TEST),i.setFunc(Ma),T(!1),z(xh),re(n.CULL_FACE),E(kn);let ge={[xr]:n.FUNC_ADD,[op]:n.FUNC_SUBTRACT,[lp]:n.FUNC_REVERSE_SUBTRACT};ge[cp]=n.MIN,ge[hp]=n.MAX;let Re={[up]:n.ZERO,[dp]:n.ONE,[pp]:n.SRC_COLOR,[mp]:n.SRC_ALPHA,[Mp]:n.SRC_ALPHA_SATURATE,[yp]:n.DST_COLOR,[vp]:n.DST_ALPHA,[fp]:n.ONE_MINUS_SRC_COLOR,[gp]:n.ONE_MINUS_SRC_ALPHA,[_p]:n.ONE_MINUS_DST_COLOR,[xp]:n.ONE_MINUS_DST_ALPHA,[bp]:n.CONSTANT_COLOR,[Sp]:n.ONE_MINUS_CONSTANT_COLOR,[wp]:n.CONSTANT_ALPHA,[Tp]:n.ONE_MINUS_CONSTANT_ALPHA};function E(S,L,B,F,Y,H,X,ie,le,ne){if(S!==kn){if(u===!1&&(re(n.BLEND),u=!0),S===ap)Y=Y||L,H=H||B,X=X||F,L===g&&Y===v||(n.blendEquationSeparate(ge[L],ge[Y]),g=L,v=Y),B===f&&F===m&&H===y&&X===x||(n.blendFuncSeparate(Re[B],Re[F],Re[H],Re[X]),f=B,m=F,y=H,x=X),ie.equals(_)!==!1&&le===M||(n.blendColor(ie.r,ie.g,ie.b,le),_.copy(ie),M=le),p=S,b=!1;else if(S!==p||ne!==b){if(g===xr&&v===xr||(n.blendEquation(n.FUNC_ADD),g=xr,v=xr),ne)switch(S){case _a:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _h:n.blendFunc(n.ONE,n.ONE);break;case Mh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}else switch(S){case _a:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _h:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Mh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}f=null,m=null,y=null,x=null,_.set(0,0,0),M=0,p=S,b=ne}}else u===!0&&(Q(n.BLEND),u=!1)}function T(S){C!==S&&(S?n.frontFace(n.CW):n.frontFace(n.CCW),C=S)}function z(S){S!==np?(re(n.CULL_FACE),S!==R&&(S===xh?n.cullFace(n.BACK):S===sp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Q(n.CULL_FACE),R=S}function O(S,L,B){S?(re(n.POLYGON_OFFSET_FILL),I===L&&N===B||(n.polygonOffset(L,B),I=L,N=B)):Q(n.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:s},enable:re,disable:Q,bindFramebuffer:function(S,L){return l[S]!==L&&(n.bindFramebuffer(S,L),l[S]=L,S===n.DRAW_FRAMEBUFFER&&(l[n.FRAMEBUFFER]=L),S===n.FRAMEBUFFER&&(l[n.DRAW_FRAMEBUFFER]=L),!0)},drawBuffers:function(S,L){let B=h,F=!1;if(S){B=c.get(L),B===void 0&&(B=[],c.set(L,B));let Y=S.textures;if(B.length!==Y.length||B[0]!==n.COLOR_ATTACHMENT0){for(let H=0,X=Y.length;H<X;H++)B[H]=n.COLOR_ATTACHMENT0+H;B.length=Y.length,F=!0}}else B[0]!==n.BACK&&(B[0]=n.BACK,F=!0);F&&n.drawBuffers(B)},useProgram:function(S){return d!==S&&(n.useProgram(S),d=S,!0)},setBlending:E,setMaterial:function(S,L){S.side===_t?Q(n.CULL_FACE):re(n.CULL_FACE);let B=S.side===Jt;L&&(B=!B),T(B),S.blending===_a&&S.transparent===!1?E(kn):E(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),i.setFunc(S.depthFunc),i.setTest(S.depthTest),i.setMask(S.depthWrite),t.setMask(S.colorWrite);let F=S.stencilWrite;s.setTest(F),F&&(s.setMask(S.stencilWriteMask),s.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),s.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass)),O(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?re(n.SAMPLE_ALPHA_TO_COVERAGE):Q(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:T,setCullFace:z,setLineWidth:function(S){S!==w&&(G&&n.lineWidth(S),w=S)},setPolygonOffset:O,setScissorTest:function(S){S?re(n.SCISSOR_TEST):Q(n.SCISSOR_TEST)},activeTexture:function(S){S===void 0&&(S=n.TEXTURE0+D-1),W!==S&&(n.activeTexture(S),W=S)},bindTexture:function(S,L,B){B===void 0&&(B=W===null?n.TEXTURE0+D-1:W);let F=J[B];F===void 0&&(F={type:void 0,texture:void 0},J[B]=F),F.type===S&&F.texture===L||(W!==B&&(n.activeTexture(B),W=B),n.bindTexture(S,L||se[S]),F.type=S,F.texture=L)},unbindTexture:function(){let S=J[W];S!==void 0&&S.type!==void 0&&(n.bindTexture(S.type,null),S.type=void 0,S.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexImage3D:function(){try{n.compressedTexImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage2D:function(){try{n.texImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage3D:function(){try{n.texImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},updateUBOMapping:function(S,L){let B=a.get(L);B===void 0&&(B=new WeakMap,a.set(L,B));let F=B.get(S);F===void 0&&(F=n.getUniformBlockIndex(L,S.name),B.set(S,F))},uniformBlockBinding:function(S,L){let B=a.get(L).get(S);r.get(L)!==B&&(n.uniformBlockBinding(L,B,S.__bindingPointIndex),r.set(L,B))},texStorage2D:function(){try{n.texStorage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texStorage3D:function(){try{n.texStorage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage2D:function(){try{n.texSubImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage3D:function(){try{n.texSubImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},scissor:function(S){Me.equals(S)===!1&&(n.scissor(S.x,S.y,S.z,S.w),Me.copy(S))},viewport:function(S){me.equals(S)===!1&&(n.viewport(S.x,S.y,S.z,S.w),me.copy(S))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),i.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),o={},W=null,J={},l={},c=new WeakMap,h=[],d=null,u=!1,p=null,g=null,f=null,m=null,v=null,y=null,x=null,_=new xe(0,0,0),M=0,b=!1,C=null,R=null,w=null,I=null,N=null,Me.set(0,0,n.canvas.width,n.canvas.height),me.set(0,0,n.canvas.width,n.canvas.height),t.reset(),i.reset(),s.reset()}}}function Jg(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new ee,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,T){return p?new OffscreenCanvas(E,T):nr("canvas")}function f(E,T,z){let O=1,S=Re(E);if((S.width>z||S.height>z)&&(O=z/Math.max(S.width,S.height)),O<1){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let L=Math.floor(O*S.width),B=Math.floor(O*S.height);d===void 0&&(d=g(L,B));let F=T?g(L,B):d;return F.width=L,F.height=B,F.getContext("2d").drawImage(E,0,0,L,B),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+S.width+"x"+S.height+") to ("+L+"x"+B+")."),F}return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+S.width+"x"+S.height+")."),E}return E}function m(E){return E.generateMipmaps}function v(E){n.generateMipmap(E)}function y(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(E,T,z,O,S=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let L=T;if(T===n.RED&&(z===n.FLOAT&&(L=n.R32F),z===n.HALF_FLOAT&&(L=n.R16F),z===n.UNSIGNED_BYTE&&(L=n.R8)),T===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(L=n.R8UI),z===n.UNSIGNED_SHORT&&(L=n.R16UI),z===n.UNSIGNED_INT&&(L=n.R32UI),z===n.BYTE&&(L=n.R8I),z===n.SHORT&&(L=n.R16I),z===n.INT&&(L=n.R32I)),T===n.RG&&(z===n.FLOAT&&(L=n.RG32F),z===n.HALF_FLOAT&&(L=n.RG16F),z===n.UNSIGNED_BYTE&&(L=n.RG8)),T===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(L=n.RG8UI),z===n.UNSIGNED_SHORT&&(L=n.RG16UI),z===n.UNSIGNED_INT&&(L=n.RG32UI),z===n.BYTE&&(L=n.RG8I),z===n.SHORT&&(L=n.RG16I),z===n.INT&&(L=n.RG32I)),T===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(L=n.RGB8UI),z===n.UNSIGNED_SHORT&&(L=n.RGB16UI),z===n.UNSIGNED_INT&&(L=n.RGB32UI),z===n.BYTE&&(L=n.RGB8I),z===n.SHORT&&(L=n.RGB16I),z===n.INT&&(L=n.RGB32I)),T===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(L=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(L=n.RGBA16UI),z===n.UNSIGNED_INT&&(L=n.RGBA32UI),z===n.BYTE&&(L=n.RGBA8I),z===n.SHORT&&(L=n.RGBA16I),z===n.INT&&(L=n.RGBA32I)),T===n.RGB&&(z===n.UNSIGNED_INT_5_9_9_9_REV&&(L=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(L=n.R11F_G11F_B10F)),T===n.RGBA){let B=S?$r:qe.getTransfer(O);z===n.FLOAT&&(L=n.RGBA32F),z===n.HALF_FLOAT&&(L=n.RGBA16F),z===n.UNSIGNED_BYTE&&(L=B===tt?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(L=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(L=n.RGB5_A1)}return L!==n.R16F&&L!==n.R32F&&L!==n.RG16F&&L!==n.RG32F&&L!==n.RGBA16F&&L!==n.RGBA32F||e.get("EXT_color_buffer_float"),L}function _(E,T){let z;return E?T===null||T===gs||T===br?z=n.DEPTH24_STENCIL8:T===Ii?z=n.DEPTH32F_STENCIL8:T===_r&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===gs||T===br?z=n.DEPTH_COMPONENT24:T===Ii?z=n.DEPTH_COMPONENT32F:T===_r&&(z=n.DEPTH_COMPONENT16),z}function M(E,T){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Xi&&E.minFilter!==fi?Math.log2(Math.max(T.width,T.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?T.mipmaps.length:1}function b(E){let T=E.target;T.removeEventListener("dispose",b),(function(z){let O=i.get(z);if(O.__webglInit===void 0)return;let S=z.source,L=u.get(S);if(L){let B=L[O.__cacheKey];B.usedTimes--,B.usedTimes===0&&R(z),Object.keys(L).length===0&&u.delete(S)}i.remove(z)})(T),T.isVideoTexture&&h.delete(T)}function C(E){let T=E.target;T.removeEventListener("dispose",C),(function(z){let O=i.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),i.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let L=0;L<6;L++){if(Array.isArray(O.__webglFramebuffer[L]))for(let B=0;B<O.__webglFramebuffer[L].length;B++)n.deleteFramebuffer(O.__webglFramebuffer[L][B]);else n.deleteFramebuffer(O.__webglFramebuffer[L]);O.__webglDepthbuffer&&n.deleteRenderbuffer(O.__webglDepthbuffer[L])}else{if(Array.isArray(O.__webglFramebuffer))for(let L=0;L<O.__webglFramebuffer.length;L++)n.deleteFramebuffer(O.__webglFramebuffer[L]);else n.deleteFramebuffer(O.__webglFramebuffer);if(O.__webglDepthbuffer&&n.deleteRenderbuffer(O.__webglDepthbuffer),O.__webglMultisampledFramebuffer&&n.deleteFramebuffer(O.__webglMultisampledFramebuffer),O.__webglColorRenderbuffer)for(let L=0;L<O.__webglColorRenderbuffer.length;L++)O.__webglColorRenderbuffer[L]&&n.deleteRenderbuffer(O.__webglColorRenderbuffer[L]);O.__webglDepthRenderbuffer&&n.deleteRenderbuffer(O.__webglDepthRenderbuffer)}let S=z.textures;for(let L=0,B=S.length;L<B;L++){let F=i.get(S[L]);F.__webglTexture&&(n.deleteTexture(F.__webglTexture),a.memory.textures--),i.remove(S[L])}i.remove(z)})(T)}function R(E){let T=i.get(E);n.deleteTexture(T.__webglTexture);let z=E.source;delete u.get(z)[T.__cacheKey],a.memory.textures--}let w=0;function I(E,T){let z=i.get(E);if(E.isVideoTexture&&(function(O){let S=a.render.frame;h.get(O)!==S&&(h.set(O,S),O.update())})(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&z.__version!==E.version){let O=E.image;if(O===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(O.complete!==!1)return void J(z,E,T);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}else E.isExternalTexture&&(z.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+T)}let N={[Qs]:n.REPEAT,[er]:n.CLAMP_TO_EDGE,[tr]:n.MIRRORED_REPEAT},D={[Xi]:n.NEAREST,[Fp]:n.NEAREST_MIPMAP_NEAREST,[Sa]:n.NEAREST_MIPMAP_LINEAR,[fi]:n.LINEAR,[vl]:n.LINEAR_MIPMAP_NEAREST,[vn]:n.LINEAR_MIPMAP_LINEAR},G={[Hp]:n.NEVER,[Zp]:n.ALWAYS,[Wp]:n.LESS,[su]:n.LEQUAL,[Xp]:n.EQUAL,[Yp]:n.GEQUAL,[jp]:n.GREATER,[qp]:n.NOTEQUAL};function U(E,T){if(T.type!==Ii||e.has("OES_texture_float_linear")!==!1||T.magFilter!==fi&&T.magFilter!==vl&&T.magFilter!==Sa&&T.magFilter!==vn&&T.minFilter!==fi&&T.minFilter!==vl&&T.minFilter!==Sa&&T.minFilter!==vn||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,N[T.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,N[T.wrapT]),E!==n.TEXTURE_3D&&E!==n.TEXTURE_2D_ARRAY||n.texParameteri(E,n.TEXTURE_WRAP_R,N[T.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,D[T.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,D[T.minFilter]),T.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,G[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Xi||T.minFilter!==Sa&&T.minFilter!==vn||T.type===Ii&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function V(E,T){let z=!1;E.__webglInit===void 0&&(E.__webglInit=!0,T.addEventListener("dispose",b));let O=T.source,S=u.get(O);S===void 0&&(S={},u.set(O,S));let L=(function(B){let F=[];return F.push(B.wrapS),F.push(B.wrapT),F.push(B.wrapR||0),F.push(B.magFilter),F.push(B.minFilter),F.push(B.anisotropy),F.push(B.internalFormat),F.push(B.format),F.push(B.type),F.push(B.generateMipmaps),F.push(B.premultiplyAlpha),F.push(B.flipY),F.push(B.unpackAlignment),F.push(B.colorSpace),F.join()})(T);if(L!==E.__cacheKey){S[L]===void 0&&(S[L]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),S[L].usedTimes++;let B=S[E.__cacheKey];B!==void 0&&(S[E.__cacheKey].usedTimes--,B.usedTimes===0&&R(T)),E.__cacheKey=L,E.__webglTexture=S[L].texture}return z}function W(E,T,z){return Math.floor(Math.floor(E/z)/T)}function J(E,T,z){let O=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(O=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(O=n.TEXTURE_3D);let S=V(E,T),L=T.source;t.bindTexture(O,E.__webglTexture,n.TEXTURE0+z);let B=i.get(L);if(L.version!==B.__version||S===!0){t.activeTexture(n.TEXTURE0+z);let F=qe.getPrimaries(qe.workingColorSpace),Y=T.colorSpace===vs?null:qe.getPrimaries(T.colorSpace),H=T.colorSpace===vs||F===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);let X=f(T.image,!1,s.maxTextureSize);X=ge(T,X);let ie=r.convert(T.format,T.colorSpace),le=r.convert(T.type),ne,pe=x(T.internalFormat,ie,le,T.colorSpace,T.isVideoTexture);U(O,T);let _e=T.mipmaps,Ae=T.isVideoTexture!==!0,Ge=B.__version===void 0||S===!0,Ye=L.dataReady,Ze=M(T,X);if(T.isDepthTexture)pe=_(T.format===Ta,T.type),Ge&&(Ae?t.texStorage2D(n.TEXTURE_2D,1,pe,X.width,X.height):t.texImage2D(n.TEXTURE_2D,0,pe,X.width,X.height,0,ie,le,null));else if(T.isDataTexture)if(_e.length>0){Ae&&Ge&&t.texStorage2D(n.TEXTURE_2D,Ze,pe,_e[0].width,_e[0].height);for(let ue=0,Ce=_e.length;ue<Ce;ue++)ne=_e[ue],Ae?Ye&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,ne.width,ne.height,ie,le,ne.data):t.texImage2D(n.TEXTURE_2D,ue,pe,ne.width,ne.height,0,ie,le,ne.data);T.generateMipmaps=!1}else Ae?(Ge&&t.texStorage2D(n.TEXTURE_2D,Ze,pe,X.width,X.height),Ye&&(function(ue,Ce,ze,kt){let ve=ue.updateRanges;if(ve.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ce.width,Ce.height,ze,kt,Ce.data);else{ve.sort((k,Rt)=>k.start-Rt.start);let Je=0;for(let k=1;k<ve.length;k++){let Rt=ve[Je],zt=ve[k],ut=Rt.start+Rt.count,Qn=W(zt.start,Ce.width,4),es=W(Rt.start,Ce.width,4);zt.start<=ut+1&&Qn===es&&W(zt.start+zt.count-1,Ce.width,4)===Qn?Rt.count=Math.max(Rt.count,zt.start+zt.count-Rt.start):(++Je,ve[Je]=zt)}ve.length=Je+1;let Ve=n.getParameter(n.UNPACK_ROW_LENGTH),yi=n.getParameter(n.UNPACK_SKIP_PIXELS),Qi=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,Ce.width);for(let k=0,Rt=ve.length;k<Rt;k++){let zt=ve[k],ut=Math.floor(zt.start/4),Qn=Math.ceil(zt.count/4),es=ut%Ce.width,Br=Math.floor(ut/Ce.width),Xa=Qn;n.pixelStorei(n.UNPACK_SKIP_PIXELS,es),n.pixelStorei(n.UNPACK_SKIP_ROWS,Br),t.texSubImage2D(n.TEXTURE_2D,0,es,Br,Xa,1,ze,kt,Ce.data)}ue.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Ve),n.pixelStorei(n.UNPACK_SKIP_PIXELS,yi),n.pixelStorei(n.UNPACK_SKIP_ROWS,Qi)}})(T,X,ie,le)):t.texImage2D(n.TEXTURE_2D,0,pe,X.width,X.height,0,ie,le,X.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ae&&Ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ze,pe,_e[0].width,_e[0].height,X.depth);for(let ue=0,Ce=_e.length;ue<Ce;ue++)if(ne=_e[ue],T.format!==Li)if(ie!==null)if(Ae){if(Ye)if(T.layerUpdates.size>0){let ze=hu(ne.width,ne.height,T.format,T.type);for(let kt of T.layerUpdates){let ve=ne.data.subarray(kt*ze/ne.data.BYTES_PER_ELEMENT,(kt+1)*ze/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,kt,ne.width,ne.height,1,ie,ve)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,ne.width,ne.height,X.depth,ie,ne.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,pe,ne.width,ne.height,X.depth,0,ne.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ae?Ye&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,ne.width,ne.height,X.depth,ie,le,ne.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,pe,ne.width,ne.height,X.depth,0,ie,le,ne.data)}else{Ae&&Ge&&t.texStorage2D(n.TEXTURE_2D,Ze,pe,_e[0].width,_e[0].height);for(let ue=0,Ce=_e.length;ue<Ce;ue++)ne=_e[ue],T.format!==Li?ie!==null?Ae?Ye&&t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,ne.width,ne.height,ie,ne.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,pe,ne.width,ne.height,0,ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ae?Ye&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,ne.width,ne.height,ie,le,ne.data):t.texImage2D(n.TEXTURE_2D,ue,pe,ne.width,ne.height,0,ie,le,ne.data)}else if(T.isDataArrayTexture)if(Ae){if(Ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ze,pe,X.width,X.height,X.depth),Ye)if(T.layerUpdates.size>0){let ue=hu(X.width,X.height,T.format,T.type);for(let Ce of T.layerUpdates){let ze=X.data.subarray(Ce*ue/X.data.BYTES_PER_ELEMENT,(Ce+1)*ue/X.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ce,X.width,X.height,1,ie,le,ze)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,ie,le,X.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,pe,X.width,X.height,X.depth,0,ie,le,X.data);else if(T.isData3DTexture)Ae?(Ge&&t.texStorage3D(n.TEXTURE_3D,Ze,pe,X.width,X.height,X.depth),Ye&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,ie,le,X.data)):t.texImage3D(n.TEXTURE_3D,0,pe,X.width,X.height,X.depth,0,ie,le,X.data);else if(T.isFramebufferTexture){if(Ge)if(Ae)t.texStorage2D(n.TEXTURE_2D,Ze,pe,X.width,X.height);else{let ue=X.width,Ce=X.height;for(let ze=0;ze<Ze;ze++)t.texImage2D(n.TEXTURE_2D,ze,pe,ue,Ce,0,ie,le,null),ue>>=1,Ce>>=1}}else if(_e.length>0){if(Ae&&Ge){let ue=Re(_e[0]);t.texStorage2D(n.TEXTURE_2D,Ze,pe,ue.width,ue.height)}for(let ue=0,Ce=_e.length;ue<Ce;ue++)ne=_e[ue],Ae?Ye&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,ie,le,ne):t.texImage2D(n.TEXTURE_2D,ue,pe,ie,le,ne);T.generateMipmaps=!1}else if(Ae){if(Ge){let ue=Re(X);t.texStorage2D(n.TEXTURE_2D,Ze,pe,ue.width,ue.height)}Ye&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ie,le,X)}else t.texImage2D(n.TEXTURE_2D,0,pe,ie,le,X);m(T)&&v(O),B.__version=L.version,T.onUpdate&&T.onUpdate(T)}E.__version=T.version}function K(E,T,z,O,S,L){let B=r.convert(z.format,z.colorSpace),F=r.convert(z.type),Y=x(z.internalFormat,B,F,z.colorSpace),H=i.get(T),X=i.get(z);if(X.__renderTarget=T,!H.__hasExternalTextures){let ie=Math.max(1,T.width>>L),le=Math.max(1,T.height>>L);S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY?t.texImage3D(S,L,Y,ie,le,T.depth,0,B,F,null):t.texImage2D(S,L,Y,ie,le,0,B,F,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),Q(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,O,S,X.__webglTexture,0,re(T)):(S===n.TEXTURE_2D||S>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&S<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,O,S,X.__webglTexture,L),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(E,T,z){if(n.bindRenderbuffer(n.RENDERBUFFER,E),T.depthBuffer){let O=T.depthTexture,S=O&&O.isDepthTexture?O.type:null,L=_(T.stencilBuffer,S),B=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,F=re(T);Q(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,F,L,T.width,T.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,F,L,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,L,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,B,n.RENDERBUFFER,E)}else{let O=T.textures;for(let S=0;S<O.length;S++){let L=O[S],B=r.convert(L.format,L.colorSpace),F=r.convert(L.type),Y=x(L.internalFormat,B,F,L.colorSpace),H=re(T);z&&Q(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,H,Y,T.width,T.height):Q(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,H,Y,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Y,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Me(E,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,E),!T.depthTexture||!T.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let z=i.get(T.depthTexture);z.__renderTarget=T,z.__webglTexture&&T.depthTexture.image.width===T.width&&T.depthTexture.image.height===T.height||(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),I(T.depthTexture,0);let O=z.__webglTexture,S=re(T);if(T.depthTexture.format===wa)Q(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,O,0,S):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,O,0);else{if(T.depthTexture.format!==Ta)throw new Error("Unknown depthTexture format");Q(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,O,0,S):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,O,0)}}function me(E){let T=i.get(E),z=E.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==E.depthTexture){let O=E.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),O){let S=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,O.removeEventListener("dispose",S)};O.addEventListener("dispose",S),T.__depthDisposeCallback=S}T.__boundDepthTexture=O}if(E.depthTexture&&!T.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let O=E.texture.mipmaps;O&&O.length>0?Me(T.__webglFramebuffer[0],E):Me(T.__webglFramebuffer,E)}else if(z){T.__webglDepthbuffer=[];for(let O=0;O<6;O++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[O]),T.__webglDepthbuffer[O]===void 0)T.__webglDepthbuffer[O]=n.createRenderbuffer(),ce(T.__webglDepthbuffer[O],E,!1);else{let S=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,L=T.__webglDepthbuffer[O];n.bindRenderbuffer(n.RENDERBUFFER,L),n.framebufferRenderbuffer(n.FRAMEBUFFER,S,n.RENDERBUFFER,L)}}else{let O=E.texture.mipmaps;if(O&&O.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ce(T.__webglDepthbuffer,E,!1);else{let S=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,L=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,L),n.framebufferRenderbuffer(n.FRAMEBUFFER,S,n.RENDERBUFFER,L)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}let Ee=[],se=[];function re(E){return Math.min(s.maxSamples,E.samples)}function Q(E){let T=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ge(E,T){let z=E.colorSpace,O=E.format,S=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||z!==ls&&z!==vs&&(qe.getTransfer(z)===tt?O===Li&&S===qi||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),T}function Re(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=function(){let E=w;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),w+=1,E},this.resetTextureUnits=function(){w=0},this.setTexture2D=I,this.setTexture2DArray=function(E,T){let z=i.get(E);E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version?J(z,E,T):t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+T)},this.setTexture3D=function(E,T){let z=i.get(E);E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version?J(z,E,T):t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+T)},this.setTextureCube=function(E,T){let z=i.get(E);E.version>0&&z.__version!==E.version?(function(O,S,L){if(S.image.length!==6)return;let B=V(O,S),F=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+L);let Y=i.get(F);if(F.version!==Y.__version||B===!0){t.activeTexture(n.TEXTURE0+L);let H=qe.getPrimaries(qe.workingColorSpace),X=S.colorSpace===vs?null:qe.getPrimaries(S.colorSpace),ie=S.colorSpace===vs||H===X?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let le=S.isCompressedTexture||S.image[0].isCompressedTexture,ne=S.image[0]&&S.image[0].isDataTexture,pe=[];for(let ve=0;ve<6;ve++)pe[ve]=le||ne?ne?S.image[ve].image:S.image[ve]:f(S.image[ve],!0,s.maxCubemapSize),pe[ve]=ge(S,pe[ve]);let _e=pe[0],Ae=r.convert(S.format,S.colorSpace),Ge=r.convert(S.type),Ye=x(S.internalFormat,Ae,Ge,S.colorSpace),Ze=S.isVideoTexture!==!0,ue=Y.__version===void 0||B===!0,Ce=F.dataReady,ze,kt=M(S,_e);if(U(n.TEXTURE_CUBE_MAP,S),le){Ze&&ue&&t.texStorage2D(n.TEXTURE_CUBE_MAP,kt,Ye,_e.width,_e.height);for(let ve=0;ve<6;ve++){ze=pe[ve].mipmaps;for(let Je=0;Je<ze.length;Je++){let Ve=ze[Je];S.format!==Li?Ae!==null?Ze?Ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Je,0,0,Ve.width,Ve.height,Ae,Ve.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Je,Ye,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Je,0,0,Ve.width,Ve.height,Ae,Ge,Ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Je,Ye,Ve.width,Ve.height,0,Ae,Ge,Ve.data)}}}else{if(ze=S.mipmaps,Ze&&ue){ze.length>0&&kt++;let ve=Re(pe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,kt,Ye,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(ne){Ze?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,pe[ve].width,pe[ve].height,Ae,Ge,pe[ve].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Ye,pe[ve].width,pe[ve].height,0,Ae,Ge,pe[ve].data);for(let Je=0;Je<ze.length;Je++){let Ve=ze[Je].image[ve].image;Ze?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Je+1,0,0,Ve.width,Ve.height,Ae,Ge,Ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Je+1,Ye,Ve.width,Ve.height,0,Ae,Ge,Ve.data)}}else{Ze?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,Ae,Ge,pe[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Ye,Ae,Ge,pe[ve]);for(let Je=0;Je<ze.length;Je++){let Ve=ze[Je];Ze?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Je+1,0,0,Ae,Ge,Ve.image[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Je+1,Ye,Ae,Ge,Ve.image[ve])}}}m(S)&&v(n.TEXTURE_CUBE_MAP),Y.__version=F.version,S.onUpdate&&S.onUpdate(S)}O.__version=S.version})(z,E,T):t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+T)},this.rebindTextures=function(E,T,z){let O=i.get(E);T!==void 0&&K(O.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&me(E)},this.setupRenderTarget=function(E){let T=E.texture,z=i.get(E),O=i.get(T);E.addEventListener("dispose",C);let S=E.textures,L=E.isWebGLCubeRenderTarget===!0,B=S.length>1;if(B||(O.__webglTexture===void 0&&(O.__webglTexture=n.createTexture()),O.__version=T.version,a.memory.textures++),L){z.__webglFramebuffer=[];for(let F=0;F<6;F++)if(T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer[F]=[];for(let Y=0;Y<T.mipmaps.length;Y++)z.__webglFramebuffer[F][Y]=n.createFramebuffer()}else z.__webglFramebuffer[F]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer=[];for(let F=0;F<T.mipmaps.length;F++)z.__webglFramebuffer[F]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(B)for(let F=0,Y=S.length;F<Y;F++){let H=i.get(S[F]);H.__webglTexture===void 0&&(H.__webglTexture=n.createTexture(),a.memory.textures++)}if(E.samples>0&&Q(E)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let F=0;F<S.length;F++){let Y=S[F];z.__webglColorRenderbuffer[F]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[F]);let H=r.convert(Y.format,Y.colorSpace),X=r.convert(Y.type),ie=x(Y.internalFormat,H,X,Y.colorSpace,E.isXRRenderTarget===!0),le=re(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,le,ie,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+F,n.RENDERBUFFER,z.__webglColorRenderbuffer[F])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),ce(z.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(L){t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture),U(n.TEXTURE_CUBE_MAP,T);for(let F=0;F<6;F++)if(T.mipmaps&&T.mipmaps.length>0)for(let Y=0;Y<T.mipmaps.length;Y++)K(z.__webglFramebuffer[F][Y],E,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+F,Y);else K(z.__webglFramebuffer[F],E,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+F,0);m(T)&&v(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(B){for(let F=0,Y=S.length;F<Y;F++){let H=S[F],X=i.get(H),ie=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ie=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,X.__webglTexture),U(ie,H),K(z.__webglFramebuffer,E,H,n.COLOR_ATTACHMENT0+F,ie,0),m(H)&&v(ie)}t.unbindTexture()}else{let F=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(F=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(F,O.__webglTexture),U(F,T),T.mipmaps&&T.mipmaps.length>0)for(let Y=0;Y<T.mipmaps.length;Y++)K(z.__webglFramebuffer[Y],E,T,n.COLOR_ATTACHMENT0,F,Y);else K(z.__webglFramebuffer,E,T,n.COLOR_ATTACHMENT0,F,0);m(T)&&v(F),t.unbindTexture()}E.depthBuffer&&me(E)},this.updateRenderTargetMipmap=function(E){let T=E.textures;for(let z=0,O=T.length;z<O;z++){let S=T[z];if(m(S)){let L=y(E),B=i.get(S).__webglTexture;t.bindTexture(L,B),v(L),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(E){if(E.samples>0){if(Q(E)===!1){let T=E.textures,z=E.width,O=E.height,S=n.COLOR_BUFFER_BIT,L=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,B=i.get(E),F=T.length>1;if(F)for(let H=0;H<T.length;H++)t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,B.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,B.__webglMultisampledFramebuffer);let Y=E.texture.mipmaps;Y&&Y.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,B.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,B.__webglFramebuffer);for(let H=0;H<T.length;H++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(S|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(S|=n.STENCIL_BUFFER_BIT)),F){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,B.__webglColorRenderbuffer[H]);let X=i.get(T[H]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,X,0)}n.blitFramebuffer(0,0,z,O,0,0,z,O,S,n.NEAREST),l===!0&&(Ee.length=0,se.length=0,Ee.push(n.COLOR_ATTACHMENT0+H),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Ee.push(L),se.push(L),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,se)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ee))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),F)for(let H=0;H<T.length;H++){t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.RENDERBUFFER,B.__webglColorRenderbuffer[H]);let X=i.get(T[H]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,B.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.TEXTURE_2D,X,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,B.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let T=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}},this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=K,this.useMultisampledRTT=Q}function Kg(n,e){return{convert:function(t,i=vs){let s,r=qe.getTransfer(i);if(t===qi)return n.UNSIGNED_BYTE;if(t===yl)return n.UNSIGNED_SHORT_4_4_4_4;if(t===_l)return n.UNSIGNED_SHORT_5_5_5_1;if(t===Eh)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===Ah)return n.UNSIGNED_INT_10F_11F_11F_REV;if(t===wh)return n.BYTE;if(t===Th)return n.SHORT;if(t===_r)return n.UNSIGNED_SHORT;if(t===xl)return n.INT;if(t===gs)return n.UNSIGNED_INT;if(t===Ii)return n.FLOAT;if(t===Mr)return n.HALF_FLOAT;if(t===Op)return n.ALPHA;if(t===Bp)return n.RGB;if(t===Li)return n.RGBA;if(t===wa)return n.DEPTH_COMPONENT;if(t===Ta)return n.DEPTH_STENCIL;if(t===Ml)return n.RED;if(t===bl)return n.RED_INTEGER;if(t===kp)return n.RG;if(t===Ch)return n.RG_INTEGER;if(t===Rh)return n.RGBA_INTEGER;if(t===Sl||t===wl||t===Tl||t===El)if(r===tt){if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s===null)return null;if(t===Sl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===wl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Tl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===El)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(s=e.get("WEBGL_compressed_texture_s3tc"),s===null)return null;if(t===Sl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===wl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Tl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===El)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Ph||t===Ih||t===Lh||t===Dh){if(s=e.get("WEBGL_compressed_texture_pvrtc"),s===null)return null;if(t===Ph)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Ih)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Lh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Dh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Uh||t===Nh||t===Fh){if(s=e.get("WEBGL_compressed_texture_etc"),s===null)return null;if(t===Uh||t===Nh)return r===tt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(t===Fh)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}if(t===Oh||t===Bh||t===kh||t===zh||t===Gh||t===Vh||t===Hh||t===Wh||t===Xh||t===jh||t===qh||t===Yh||t===Zh||t===Jh){if(s=e.get("WEBGL_compressed_texture_astc"),s===null)return null;if(t===Oh)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Bh)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===kh)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===zh)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Gh)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Vh)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Hh)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Wh)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Xh)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===jh)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===qh)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Yh)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Zh)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Jh)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Kh||t===$h||t===Qh){if(s=e.get("EXT_texture_compression_bptc"),s===null)return null;if(t===Kh)return r===tt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===$h)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Qh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===eu||t===tu||t===iu||t===nu){if(s=e.get("EXT_texture_compression_rgtc"),s===null)return null;if(t===eu)return s.COMPRESSED_RED_RGTC1_EXT;if(t===tu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===iu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===nu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===br?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}}}var Su=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new oa(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new lt({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new Ri(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wu=class extends cn{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,g=null,f=typeof XRWebGLBinding<"u",m=new Su,v={},y=t.getContextAttributes(),x=null,_=null,M=[],b=[],C=new ee,R=null,w=new mt;w.viewport=new Ke;let I=new mt;I.viewport=new Ke;let N=[w,I],D=new ol,G=null,U=null;function V(se){let re=b.indexOf(se.inputSource);if(re===-1)return;let Q=M[re];Q!==void 0&&(Q.update(se.inputSource,se.frame,c||a),Q.dispatchEvent({type:se.type,data:se.inputSource}))}function W(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",J);for(let se=0;se<M.length;se++){let re=b[se];re!==null&&(b[se]=null,M[se].disconnect(re))}G=null,U=null,m.reset();for(let se in v)delete v[se];e.setRenderTarget(x),p=null,u=null,d=null,s=null,_=null,Ee.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}function J(se){for(let re=0;re<se.removed.length;re++){let Q=se.removed[re],ge=b.indexOf(Q);ge>=0&&(b[ge]=null,M[ge].disconnect(Q))}for(let re=0;re<se.added.length;re++){let Q=se.added[re],ge=b.indexOf(Q);if(ge===-1){for(let E=0;E<M.length;E++){if(E>=b.length){b.push(Q),ge=E;break}if(b[E]===null){b[E]=Q,ge=E;break}}if(ge===-1)break}let Re=M[ge];Re&&Re.connect(Q)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let re=M[se];return re===void 0&&(re=new or,M[se]=re),re.getTargetRaySpace()},this.getControllerGrip=function(se){let re=M[se];return re===void 0&&(re=new or,M[se]=re),re.getGripSpace()},this.getHand=function(se){let re=M[se];return re===void 0&&(re=new or,M[se]=re),re.getHandSpace()},this.setFramebufferScaleFactor=function(se){r=se,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){o=se,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(se){c=se},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&f&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(se){if(s=se,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",W),s.addEventListener("inputsourceschange",J),y.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(C),f&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,Q=null,ge=null;y.depth&&(ge=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=y.stencil?Ta:wa,Q=y.stencil?br:gs);let Re={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Re),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new $t(u.textureWidth,u.textureHeight,{format:Li,type:qi,depthTexture:new cs(u.textureWidth,u.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let re={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new $t(p.framebufferWidth,p.framebufferHeight,{format:Li,type:qi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ee.setContext(s),Ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};let K=new A,ce=new A;function Me(se,re){re===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(re.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(s===null)return;let re=se.near,Q=se.far;m.texture!==null&&(m.depthNear>0&&(re=m.depthNear),m.depthFar>0&&(Q=m.depthFar)),D.near=I.near=w.near=re,D.far=I.far=w.far=Q,G===D.near&&U===D.far||(s.updateRenderState({depthNear:D.near,depthFar:D.far}),G=D.near,U=D.far),D.layers.mask=6|se.layers.mask,w.layers.mask=3&D.layers.mask,I.layers.mask=5&D.layers.mask;let ge=se.parent,Re=D.cameras;Me(D,ge);for(let E=0;E<Re.length;E++)Me(Re[E],ge);Re.length===2?(function(E,T,z){K.setFromMatrixPosition(T.matrixWorld),ce.setFromMatrixPosition(z.matrixWorld);let O=K.distanceTo(ce),S=T.projectionMatrix.elements,L=z.projectionMatrix.elements,B=S[14]/(S[10]-1),F=S[14]/(S[10]+1),Y=(S[9]+1)/S[5],H=(S[9]-1)/S[5],X=(S[8]-1)/S[0],ie=(L[8]+1)/L[0],le=B*X,ne=B*ie,pe=O/(-X+ie),_e=pe*-X;if(T.matrixWorld.decompose(E.position,E.quaternion,E.scale),E.translateX(_e),E.translateZ(pe),E.matrixWorld.compose(E.position,E.quaternion,E.scale),E.matrixWorldInverse.copy(E.matrixWorld).invert(),S[10]===-1)E.projectionMatrix.copy(T.projectionMatrix),E.projectionMatrixInverse.copy(T.projectionMatrixInverse);else{let Ae=B+pe,Ge=F+pe,Ye=le-_e,Ze=ne+(O-_e),ue=Y*F/Ge*Ae,Ce=H*F/Ge*Ae;E.projectionMatrix.makePerspective(Ye,Ze,ue,Ce,Ae,Ge),E.projectionMatrixInverse.copy(E.projectionMatrix).invert()}})(D,w,I):D.projectionMatrix.copy(w.projectionMatrix),(function(E,T,z){z===null?E.matrix.copy(T.matrixWorld):(E.matrix.copy(z.matrixWorld),E.matrix.invert(),E.matrix.multiply(T.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(T.projectionMatrix),E.projectionMatrixInverse.copy(T.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=2*ir*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)})(se,D,ge)},this.getCamera=function(){return D},this.getFoveation=function(){if(u!==null||p!==null)return l},this.setFoveation=function(se){l=se,u!==null&&(u.fixedFoveation=se),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=se)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(se){return v[se]};let me=null,Ee=new Cf;Ee.setAnimationLoop(function(se,re){if(h=re.getViewerPose(c||a),g=re,h!==null){let Q=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let ge=!1;Q.length!==D.cameras.length&&(D.cameras.length=0,ge=!0);for(let E=0;E<Q.length;E++){let T=Q[E],z=null;if(p!==null)z=p.getViewport(T);else{let S=d.getViewSubImage(u,T);z=S.viewport,E===0&&(e.setRenderTargetTextures(_,S.colorTexture,S.depthStencilTexture),e.setRenderTarget(_))}let O=N[E];O===void 0&&(O=new mt,O.layers.enable(E),O.viewport=new Ke,N[E]=O),O.matrix.fromArray(T.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.projectionMatrix.fromArray(T.projectionMatrix),O.projectionMatrixInverse.copy(O.projectionMatrix).invert(),O.viewport.set(z.x,z.y,z.width,z.height),E===0&&(D.matrix.copy(O.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ge===!0&&D.cameras.push(O)}let Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&f){d=i.getBinding();let E=d.getDepthInformation(Q[0]);E&&E.isValid&&E.texture&&m.init(E,s.renderState)}if(Re&&Re.includes("camera-access")&&f){e.state.unbindTexture(),d=i.getBinding();for(let E=0;E<Q.length;E++){let T=Q[E].camera;if(T){let z=v[T];z||(z=new oa,v[T]=z);let O=d.getCameraImage(T);z.sourceTexture=O}}}}for(let Q=0;Q<M.length;Q++){let ge=b[Q],Re=M[Q];ge!==null&&Re!==void 0&&Re.update(ge,re,c||a)}me&&me(se,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),g=null}),this.setAnimationLoop=function(se){me=se},this.dispose=function(){}}},Ms=new oi,$g=new we;function Qg(n,e){function t(s,r){s.matrixAutoUpdate===!0&&s.updateMatrix(),r.value.copy(s.matrix)}function i(s,r){s.opacity.value=r.opacity,r.color&&s.diffuse.value.copy(r.color),r.emissive&&s.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(s.map.value=r.map,t(r.map,s.mapTransform)),r.alphaMap&&(s.alphaMap.value=r.alphaMap,t(r.alphaMap,s.alphaMapTransform)),r.bumpMap&&(s.bumpMap.value=r.bumpMap,t(r.bumpMap,s.bumpMapTransform),s.bumpScale.value=r.bumpScale,r.side===Jt&&(s.bumpScale.value*=-1)),r.normalMap&&(s.normalMap.value=r.normalMap,t(r.normalMap,s.normalMapTransform),s.normalScale.value.copy(r.normalScale),r.side===Jt&&s.normalScale.value.negate()),r.displacementMap&&(s.displacementMap.value=r.displacementMap,t(r.displacementMap,s.displacementMapTransform),s.displacementScale.value=r.displacementScale,s.displacementBias.value=r.displacementBias),r.emissiveMap&&(s.emissiveMap.value=r.emissiveMap,t(r.emissiveMap,s.emissiveMapTransform)),r.specularMap&&(s.specularMap.value=r.specularMap,t(r.specularMap,s.specularMapTransform)),r.alphaTest>0&&(s.alphaTest.value=r.alphaTest);let a=e.get(r),o=a.envMap,l=a.envMapRotation;o&&(s.envMap.value=o,Ms.copy(l),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),s.envMapRotation.value.setFromMatrix4($g.makeRotationFromEuler(Ms)),s.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,s.reflectivity.value=r.reflectivity,s.ior.value=r.ior,s.refractionRatio.value=r.refractionRatio),r.lightMap&&(s.lightMap.value=r.lightMap,s.lightMapIntensity.value=r.lightMapIntensity,t(r.lightMap,s.lightMapTransform)),r.aoMap&&(s.aoMap.value=r.aoMap,s.aoMapIntensity.value=r.aoMapIntensity,t(r.aoMap,s.aoMapTransform))}return{refreshFogUniforms:function(s,r){r.color.getRGB(s.fogColor.value,ou(n)),r.isFog?(s.fogNear.value=r.near,s.fogFar.value=r.far):r.isFogExp2&&(s.fogDensity.value=r.density)},refreshMaterialUniforms:function(s,r,a,o,l){r.isMeshBasicMaterial||r.isMeshLambertMaterial?i(s,r):r.isMeshToonMaterial?(i(s,r),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(s,r)):r.isMeshPhongMaterial?(i(s,r),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(s,r)):r.isMeshStandardMaterial?(i(s,r),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(s,r),r.isMeshPhysicalMaterial&&(function(c,h,d){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Jt&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=d.texture,c.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(s,r,l)):r.isMeshMatcapMaterial?(i(s,r),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(s,r)):r.isMeshDepthMaterial?i(s,r):r.isMeshDistanceMaterial?(i(s,r),(function(c,h){let d=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(d.matrixWorld),c.nearDistance.value=d.shadow.camera.near,c.farDistance.value=d.shadow.camera.far})(s,r)):r.isMeshNormalMaterial?i(s,r):r.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(s,r),r.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(s,r)):r.isPointsMaterial?(function(c,h,d,u){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*d,c.scale.value=.5*u,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(s,r,a,o):r.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(s,r):r.isShadowMaterial?(s.color.value.copy(r.color),s.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}}}function ev(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(d,u,p,g){let f=d.value,m=u+"_"+p;if(g[m]===void 0)return g[m]=typeof f=="number"||typeof f=="boolean"?f:f.clone(),!0;{let v=g[m];if(typeof f=="number"||typeof f=="boolean"){if(v!==f)return g[m]=f,!0}else if(v.equals(f)===!1)return v.copy(f),!0}return!1}function c(d){let u={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(u.boundary=4,u.storage=4):d.isVector2?(u.boundary=8,u.storage=8):d.isVector3||d.isColor?(u.boundary=16,u.storage=12):d.isVector4?(u.boundary=16,u.storage=16):d.isMatrix3?(u.boundary=48,u.storage=48):d.isMatrix4?(u.boundary=64,u.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),u}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=a.indexOf(u.__bindingPointIndex);a.splice(p,1),n.deleteBuffer(s[u.id]),delete s[u.id],delete r[u.id]}return{bind:function(d,u){let p=u.program;i.uniformBlockBinding(d,p)},update:function(d,u){let p=s[d.id];p===void 0&&((function(m){let v=m.uniforms,y=0,x=16;for(let M=0,b=v.length;M<b;M++){let C=Array.isArray(v[M])?v[M]:[v[M]];for(let R=0,w=C.length;R<w;R++){let I=C[R],N=Array.isArray(I.value)?I.value:[I.value];for(let D=0,G=N.length;D<G;D++){let U=c(N[D]),V=y%x,W=V%U.boundary,J=V+W;y+=W,J!==0&&x-J<U.storage&&(y+=x-J),I.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=U.storage}}}let _=y%x;_>0&&(y+=x-_),m.__size=y,m.__cache={}})(d),p=(function(m){let v=(function(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=v;let y=n.createBuffer(),x=m.__size,_=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,x,_),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y})(d),s[d.id]=p,d.addEventListener("dispose",h));let g=u.program;i.updateUBOMapping(d,g);let f=e.render.frame;r[d.id]!==f&&((function(m){let v=s[m.id],y=m.uniforms,x=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let _=0,M=y.length;_<M;_++){let b=Array.isArray(y[_])?y[_]:[y[_]];for(let C=0,R=b.length;C<R;C++){let w=b[C];if(l(w,_,C,x)===!0){let I=w.__offset,N=Array.isArray(w.value)?w.value:[w.value],D=0;for(let G=0;G<N.length;G++){let U=N[G],V=c(U);typeof U=="number"||typeof U=="boolean"?(w.__data[0]=U,n.bufferSubData(n.UNIFORM_BUFFER,I+D,w.__data)):U.isMatrix3?(w.__data[0]=U.elements[0],w.__data[1]=U.elements[1],w.__data[2]=U.elements[2],w.__data[3]=0,w.__data[4]=U.elements[3],w.__data[5]=U.elements[4],w.__data[6]=U.elements[5],w.__data[7]=0,w.__data[8]=U.elements[6],w.__data[9]=U.elements[7],w.__data[10]=U.elements[8],w.__data[11]=0):(U.toArray(w.__data,D),D+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,w.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(d),r[d.id]=f)},dispose:function(){for(let d in s)n.deleteBuffer(s[d]);a=[],s={},r={}}}}var Dl=class{constructor(e={}){let{canvas:t=Jp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=e,p;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),f=new Int32Array(4),m=null,v=null,y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,M=!1;this._outputColorSpace=It;let b=0,C=0,R=null,w=-1,I=null,N=new Ke,D=new Ke,G=null,U=new xe(0),V=0,W=t.width,J=t.height,K=1,ce=null,Me=null,me=new Ke(0,0,W,J),Ee=new Ke(0,0,W,J),se=!1,re=new On,Q=!1,ge=!1,Re=new we,E=new A,T=new Ke,z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},O=!1;function S(){return R===null?K:1}let L,B,F,Y,H,X,ie,le,ne,pe,_e,Ae,Ge,Ye,Ze,ue,Ce,ze,kt,ve,Je,Ve,yi,Qi,k=i;function Rt(P,j){return t.getContext(P,j)}try{let P={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Qn,!1),t.addEventListener("webglcontextrestored",es,!1),t.addEventListener("webglcontextcreationerror",Br,!1),k===null){let j="webgl2";if(k=Rt(j,P),k===null)throw Rt(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}function zt(){L=new F0(k),L.init(),Ve=new Kg(k,L),B=new I0(k,L,e,Ve),F=new Zg(k,L),B.reversedDepthBuffer&&u&&F.buffers.depth.setReversed(!0),Y=new k0(k),H=new kg,X=new Jg(k,L,F,H,B,Ve,Y),ie=new D0(_),le=new N0(_),ne=new E0(k),yi=new R0(k,ne),pe=new O0(k,ne,Y,yi),_e=new G0(k,pe,ne,Y),kt=new z0(k,B,X),ue=new L0(H),Ae=new Bg(_,ie,le,L,B,yi,ue),Ge=new Qg(_,H),Ye=new Gg,Ze=new jg(L),ze=new C0(_,ie,le,F,_e,p,l),Ce=new qg(_,_e,B),Qi=new ev(k,Y,B,F),ve=new P0(k,L,Y),Je=new B0(k,L,Y),Y.programs=Ae.programs,_.capabilities=B,_.extensions=L,_.properties=H,_.renderLists=Ye,_.shadowMap=Ce,_.state=F,_.info=Y}zt();let ut=new wu(_,k);function Qn(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function es(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let P=Y.autoReset,j=Ce.enabled,Z=Ce.autoUpdate,$=Ce.needsUpdate,q=Ce.type;zt(),Y.autoReset=P,Ce.enabled=j,Ce.autoUpdate=Z,Ce.needsUpdate=$,Ce.type=q}function Br(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Xa(P){let j=P.target;j.removeEventListener("dispose",Xa),(function(Z){(function($){let q=H.get($).programs;q!==void 0&&(q.forEach(function(te){Ae.releaseProgram(te)}),$.isShaderMaterial&&Ae.releaseShaderCache($))})(Z),H.remove(Z)})(j)}function wc(P,j,Z){P.transparent===!0&&P.side===_t&&P.forceSinglePass===!1?(P.side=Jt,P.needsUpdate=!0,qa(P,j,Z),P.side=vr,P.needsUpdate=!0,qa(P,j,Z),P.side=_t):qa(P,j,Z)}this.xr=ut,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let P=L.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=L.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(P){P!==void 0&&(K=P,this.setSize(W,J,!1))},this.getSize=function(P){return P.set(W,J)},this.setSize=function(P,j,Z=!0){ut.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(W=P,J=j,t.width=Math.floor(P*K),t.height=Math.floor(j*K),Z===!0&&(t.style.width=P+"px",t.style.height=j+"px"),this.setViewport(0,0,P,j))},this.getDrawingBufferSize=function(P){return P.set(W*K,J*K).floor()},this.setDrawingBufferSize=function(P,j,Z){W=P,J=j,K=Z,t.width=Math.floor(P*Z),t.height=Math.floor(j*Z),this.setViewport(0,0,P,j)},this.getCurrentViewport=function(P){return P.copy(N)},this.getViewport=function(P){return P.copy(me)},this.setViewport=function(P,j,Z,$){P.isVector4?me.set(P.x,P.y,P.z,P.w):me.set(P,j,Z,$),F.viewport(N.copy(me).multiplyScalar(K).round())},this.getScissor=function(P){return P.copy(Ee)},this.setScissor=function(P,j,Z,$){P.isVector4?Ee.set(P.x,P.y,P.z,P.w):Ee.set(P,j,Z,$),F.scissor(D.copy(Ee).multiplyScalar(K).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(P){F.setScissorTest(se=P)},this.setOpaqueSort=function(P){ce=P},this.setTransparentSort=function(P){Me=P},this.getClearColor=function(P){return P.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(P=!0,j=!0,Z=!0){let $=0;if(P){let q=!1;if(R!==null){let te=R.texture.format;q=te===Rh||te===Ch||te===bl}if(q){let te=R.texture.type,de=te===qi||te===gs||te===_r||te===br||te===yl||te===_l,fe=ze.getClearColor(),be=ze.getClearAlpha(),Pe=fe.r,De=fe.g,Ie=fe.b;de?(g[0]=Pe,g[1]=De,g[2]=Ie,g[3]=be,k.clearBufferuiv(k.COLOR,0,g)):(f[0]=Pe,f[1]=De,f[2]=Ie,f[3]=be,k.clearBufferiv(k.COLOR,0,f))}else $|=k.COLOR_BUFFER_BIT}j&&($|=k.DEPTH_BUFFER_BIT),Z&&($|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Qn,!1),t.removeEventListener("webglcontextrestored",es,!1),t.removeEventListener("webglcontextcreationerror",Br,!1),ze.dispose(),Ye.dispose(),Ze.dispose(),H.dispose(),ie.dispose(),le.dispose(),_e.dispose(),yi.dispose(),Qi.dispose(),Ae.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",md),ut.removeEventListener("sessionend",gd),ts.stop()},this.renderBufferDirect=function(P,j,Z,$,q,te){j===null&&(j=z);let de=q.isMesh&&q.matrixWorld.determinant()<0,fe=(function(He,dt,Nt,Be,Ue){dt.isScene!==!0&&(dt=z),X.resetTextureUnits();let _i=dt.fog,Ac=Be.isMeshStandardMaterial?dt.environment:null,Ya=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ls,An=(Be.isMeshStandardMaterial?le:ie).get(Be.envMap||Ac),ki=Be.vertexColors===!0&&!!Nt.attributes.color&&Nt.attributes.color.itemSize===4,Ns=!!Nt.attributes.tangent&&(!!Be.normalMap||Be.anisotropy>0),en=!!Nt.morphAttributes.position,Cc=!!Nt.morphAttributes.normal,Fs=!!Nt.morphAttributes.color,bd=gn;Be.toneMapped&&(R!==null&&R.isXRRenderTarget!==!0||(bd=_.toneMapping));let Sd=Nt.morphAttributes.position||Nt.morphAttributes.normal||Nt.morphAttributes.color,Gm=Sd!==void 0?Sd.length:0,We=H.get(Be),Vm=v.state.lights;if(Q===!0&&(ge===!0||He!==I)){let di=He===I&&Be.id===w;ue.setState(Be,He,di)}let Mi=!1;Be.version===We.__version?We.needsLights&&We.lightsStateVersion!==Vm.state.version||We.outputColorSpace!==Ya||Ue.isBatchedMesh&&We.batching===!1?Mi=!0:Ue.isBatchedMesh||We.batching!==!0?Ue.isBatchedMesh&&We.batchingColor===!0&&Ue.colorTexture===null||Ue.isBatchedMesh&&We.batchingColor===!1&&Ue.colorTexture!==null||Ue.isInstancedMesh&&We.instancing===!1?Mi=!0:Ue.isInstancedMesh||We.instancing!==!0?Ue.isSkinnedMesh&&We.skinning===!1?Mi=!0:Ue.isSkinnedMesh||We.skinning!==!0?Ue.isInstancedMesh&&We.instancingColor===!0&&Ue.instanceColor===null||Ue.isInstancedMesh&&We.instancingColor===!1&&Ue.instanceColor!==null||Ue.isInstancedMesh&&We.instancingMorph===!0&&Ue.morphTexture===null||Ue.isInstancedMesh&&We.instancingMorph===!1&&Ue.morphTexture!==null||We.envMap!==An||Be.fog===!0&&We.fog!==_i?Mi=!0:We.numClippingPlanes===void 0||We.numClippingPlanes===ue.numPlanes&&We.numIntersection===ue.numIntersection?(We.vertexAlphas!==ki||We.vertexTangents!==Ns||We.morphTargets!==en||We.morphNormals!==Cc||We.morphColors!==Fs||We.toneMapping!==bd||We.morphTargetsCount!==Gm)&&(Mi=!0):Mi=!0:Mi=!0:Mi=!0:Mi=!0:(Mi=!0,We.__version=Be.version);let is=We.currentProgram;Mi===!0&&(is=qa(Be,dt,Ue));let wd=!1,kr=!1,Rc=!1,xt=is.getUniforms(),Cn=We.uniforms;if(F.useProgram(is.program)&&(wd=!0,kr=!0,Rc=!0),Be.id!==w&&(w=Be.id,kr=!0),wd||I!==He){F.buffers.depth.getReversed()&&He.reversedDepth!==!0&&(He._reversedDepth=!0,He.updateProjectionMatrix()),xt.setValue(k,"projectionMatrix",He.projectionMatrix),xt.setValue(k,"viewMatrix",He.matrixWorldInverse);let di=xt.map.cameraPosition;di!==void 0&&di.setValue(k,E.setFromMatrixPosition(He.matrixWorld)),B.logarithmicDepthBuffer&&xt.setValue(k,"logDepthBufFC",2/(Math.log(He.far+1)/Math.LN2)),(Be.isMeshPhongMaterial||Be.isMeshToonMaterial||Be.isMeshLambertMaterial||Be.isMeshBasicMaterial||Be.isMeshStandardMaterial||Be.isShaderMaterial)&&xt.setValue(k,"isOrthographic",He.isOrthographicCamera===!0),I!==He&&(I=He,kr=!0,Rc=!0)}if(Ue.isSkinnedMesh){xt.setOptional(k,Ue,"bindMatrix"),xt.setOptional(k,Ue,"bindMatrixInverse");let di=Ue.skeleton;di&&(di.boneTexture===null&&di.computeBoneTexture(),xt.setValue(k,"boneTexture",di.boneTexture,X))}Ue.isBatchedMesh&&(xt.setOptional(k,Ue,"batchingTexture"),xt.setValue(k,"batchingTexture",Ue._matricesTexture,X),xt.setOptional(k,Ue,"batchingIdTexture"),xt.setValue(k,"batchingIdTexture",Ue._indirectTexture,X),xt.setOptional(k,Ue,"batchingColorTexture"),Ue._colorsTexture!==null&&xt.setValue(k,"batchingColorTexture",Ue._colorsTexture,X));let Pc=Nt.morphAttributes;Pc.position===void 0&&Pc.normal===void 0&&Pc.color===void 0||kt.update(Ue,Nt,is),(kr||We.receiveShadow!==Ue.receiveShadow)&&(We.receiveShadow=Ue.receiveShadow,xt.setValue(k,"receiveShadow",Ue.receiveShadow)),Be.isMeshGouraudMaterial&&Be.envMap!==null&&(Cn.envMap.value=An,Cn.flipEnvMap.value=An.isCubeTexture&&An.isRenderTargetTexture===!1?-1:1),Be.isMeshStandardMaterial&&Be.envMap===null&&dt.environment!==null&&(Cn.envMapIntensity.value=dt.environmentIntensity),kr&&(xt.setValue(k,"toneMappingExposure",_.toneMappingExposure),We.needsLights&&(bi=Rc,(zi=Cn).ambientLightColor.needsUpdate=bi,zi.lightProbe.needsUpdate=bi,zi.directionalLights.needsUpdate=bi,zi.directionalLightShadows.needsUpdate=bi,zi.pointLights.needsUpdate=bi,zi.pointLightShadows.needsUpdate=bi,zi.spotLights.needsUpdate=bi,zi.spotLightShadows.needsUpdate=bi,zi.rectAreaLights.needsUpdate=bi,zi.hemisphereLights.needsUpdate=bi),_i&&Be.fog===!0&&Ge.refreshFogUniforms(Cn,_i),Ge.refreshMaterialUniforms(Cn,Be,K,J,v.state.transmissionRenderTarget[He.id]),wr.upload(k,_d(We),Cn,X));var zi,bi;if(Be.isShaderMaterial&&Be.uniformsNeedUpdate===!0&&(wr.upload(k,_d(We),Cn,X),Be.uniformsNeedUpdate=!1),Be.isSpriteMaterial&&xt.setValue(k,"center",Ue.center),xt.setValue(k,"modelViewMatrix",Ue.modelViewMatrix),xt.setValue(k,"normalMatrix",Ue.normalMatrix),xt.setValue(k,"modelMatrix",Ue.matrixWorld),Be.isShaderMaterial||Be.isRawShaderMaterial){let di=Be.uniformsGroups;for(let Ic=0,Hm=di.length;Ic<Hm;Ic++){let Td=di[Ic];Qi.update(Td,is),Qi.bind(Td,is)}}return is})(P,j,Z,$,q);F.setMaterial($,de);let be=Z.index,Pe=1;if($.wireframe===!0){if(be=pe.getWireframeAttribute(Z),be===void 0)return;Pe=2}let De=Z.drawRange,Ie=Z.attributes.position,Oe=De.start*Pe,ct=(De.start+De.count)*Pe;te!==null&&(Oe=Math.max(Oe,te.start*Pe),ct=Math.min(ct,(te.start+te.count)*Pe)),be!==null?(Oe=Math.max(Oe,0),ct=Math.min(ct,be.count)):Ie!=null&&(Oe=Math.max(Oe,0),ct=Math.min(ct,Ie.count));let ft=ct-Oe;if(ft<0||ft===1/0)return;let vt;yi.setup(q,$,fe,Z,be);let ht=ve;if(be!==null&&(vt=ne.get(be),ht=Je,ht.setIndex(vt)),q.isMesh)$.wireframe===!0?(F.setLineWidth($.wireframeLinewidth*S()),ht.setMode(k.LINES)):ht.setMode(k.TRIANGLES);else if(q.isLine){let He=$.linewidth;He===void 0&&(He=1),F.setLineWidth(He*S()),q.isLineSegments?ht.setMode(k.LINES):q.isLineLoop?ht.setMode(k.LINE_LOOP):ht.setMode(k.LINE_STRIP)}else q.isPoints?ht.setMode(k.POINTS):q.isSprite&&ht.setMode(k.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)sr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ht.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(L.get("WEBGL_multi_draw"))ht.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let He=q._multiDrawStarts,dt=q._multiDrawCounts,Nt=q._multiDrawCount,Be=be?ne.get(be).bytesPerElement:1,Ue=H.get($).currentProgram.getUniforms();for(let _i=0;_i<Nt;_i++)Ue.setValue(k,"_gl_DrawID",_i),ht.render(He[_i]/Be,dt[_i])}else if(q.isInstancedMesh)ht.renderInstances(Oe,ft,q.count);else if(Z.isInstancedBufferGeometry){let He=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,dt=Math.min(Z.instanceCount,He);ht.renderInstances(Oe,ft,dt)}else ht.render(Oe,ft)},this.compile=function(P,j,Z=null){Z===null&&(Z=P),v=Ze.get(Z),v.init(j),x.push(v),Z.traverseVisible(function(q){q.isLight&&q.layers.test(j.layers)&&(v.pushLight(q),q.castShadow&&v.pushShadow(q))}),P!==Z&&P.traverseVisible(function(q){q.isLight&&q.layers.test(j.layers)&&(v.pushLight(q),q.castShadow&&v.pushShadow(q))}),v.setupLights();let $=new Set;return P.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let te=q.material;if(te)if(Array.isArray(te))for(let de=0;de<te.length;de++){let fe=te[de];wc(fe,Z,q),$.add(fe)}else wc(te,Z,q),$.add(te)}),v=x.pop(),$},this.compileAsync=function(P,j,Z=null){let $=this.compile(P,j,Z);return new Promise(q=>{function te(){$.forEach(function(de){H.get(de).currentProgram.isReady()&&$.delete(de)}),$.size!==0?setTimeout(te,10):q(P)}L.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let Tc=null;function md(){ts.stop()}function gd(){ts.start()}let ts=new Cf;function Ec(P,j,Z,$){if(P.visible===!1)return;if(P.layers.test(j.layers)){if(P.isGroup)Z=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(j);else if(P.isLight)v.pushLight(P),P.castShadow&&v.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||re.intersectsSprite(P)){$&&T.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Re);let te=_e.update(P),de=P.material;de.visible&&m.push(P,te,de,Z,T.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||re.intersectsObject(P))){let te=_e.update(P),de=P.material;if($&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),T.copy(P.boundingSphere.center)):(te.boundingSphere===null&&te.computeBoundingSphere(),T.copy(te.boundingSphere.center)),T.applyMatrix4(P.matrixWorld).applyMatrix4(Re)),Array.isArray(de)){let fe=te.groups;for(let be=0,Pe=fe.length;be<Pe;be++){let De=fe[be],Ie=de[De.materialIndex];Ie&&Ie.visible&&m.push(P,te,Ie,Z,T.z,De)}}else de.visible&&m.push(P,te,de,Z,T.z,null)}}let q=P.children;for(let te=0,de=q.length;te<de;te++)Ec(q[te],j,Z,$)}function vd(P,j,Z,$){let q=P.opaque,te=P.transmissive,de=P.transparent;v.setupLightsView(Z),Q===!0&&ue.setGlobalState(_.clippingPlanes,Z),$&&F.viewport(N.copy($)),q.length>0&&ja(q,j,Z),te.length>0&&ja(te,j,Z),de.length>0&&ja(de,j,Z),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function xd(P,j,Z,$){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[$.id]===void 0&&(v.state.transmissionRenderTarget[$.id]=new $t(1,1,{generateMipmaps:!0,type:L.has("EXT_color_buffer_half_float")||L.has("EXT_color_buffer_float")?Mr:qi,minFilter:vn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace}));let q=v.state.transmissionRenderTarget[$.id],te=$.viewport||N;q.setSize(te.z*_.transmissionResolutionScale,te.w*_.transmissionResolutionScale);let de=_.getRenderTarget(),fe=_.getActiveCubeFace(),be=_.getActiveMipmapLevel();_.setRenderTarget(q),_.getClearColor(U),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),O&&ze.render(Z);let Pe=_.toneMapping;_.toneMapping=gn;let De=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),v.setupLightsView($),Q===!0&&ue.setGlobalState(_.clippingPlanes,$),ja(P,Z,$),X.updateMultisampleRenderTarget(q),X.updateRenderTargetMipmap(q),L.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let Oe=0,ct=j.length;Oe<ct;Oe++){let ft=j[Oe],vt=ft.object,ht=ft.geometry,He=ft.material,dt=ft.group;if(He.side===_t&&vt.layers.test($.layers)){let Nt=He.side;He.side=Jt,He.needsUpdate=!0,yd(vt,Z,$,ht,He,dt),He.side=Nt,He.needsUpdate=!0,Ie=!0}}Ie===!0&&(X.updateMultisampleRenderTarget(q),X.updateRenderTargetMipmap(q))}_.setRenderTarget(de,fe,be),_.setClearColor(U,V),De!==void 0&&($.viewport=De),_.toneMapping=Pe}function ja(P,j,Z){let $=j.isScene===!0?j.overrideMaterial:null;for(let q=0,te=P.length;q<te;q++){let de=P[q],fe=de.object,be=de.geometry,Pe=de.group,De=de.material;De.allowOverride===!0&&$!==null&&(De=$),fe.layers.test(Z.layers)&&yd(fe,j,Z,be,De,Pe)}}function yd(P,j,Z,$,q,te){P.onBeforeRender(_,j,Z,$,q,te),P.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),q.onBeforeRender(_,j,Z,$,P,te),q.transparent===!0&&q.side===_t&&q.forceSinglePass===!1?(q.side=Jt,q.needsUpdate=!0,_.renderBufferDirect(Z,j,$,q,P,te),q.side=vr,q.needsUpdate=!0,_.renderBufferDirect(Z,j,$,q,P,te),q.side=_t):_.renderBufferDirect(Z,j,$,q,P,te),P.onAfterRender(_,j,Z,$,q,te)}function qa(P,j,Z){j.isScene!==!0&&(j=z);let $=H.get(P),q=v.state.lights,te=v.state.shadowsArray,de=q.state.version,fe=Ae.getParameters(P,q.state,te,j,Z),be=Ae.getProgramCacheKey(fe),Pe=$.programs;$.environment=P.isMeshStandardMaterial?j.environment:null,$.fog=j.fog,$.envMap=(P.isMeshStandardMaterial?le:ie).get(P.envMap||$.environment),$.envMapRotation=$.environment!==null&&P.envMap===null?j.environmentRotation:P.envMapRotation,Pe===void 0&&(P.addEventListener("dispose",Xa),Pe=new Map,$.programs=Pe);let De=Pe.get(be);if(De!==void 0){if($.currentProgram===De&&$.lightsStateVersion===de)return Md(P,fe),De}else fe.uniforms=Ae.getUniforms(P),P.onBeforeCompile(fe,_),De=Ae.acquireProgram(fe,be),Pe.set(be,De),$.uniforms=fe.uniforms;let Ie=$.uniforms;return(P.isShaderMaterial||P.isRawShaderMaterial)&&P.clipping!==!0||(Ie.clippingPlanes=ue.uniform),Md(P,fe),$.needsLights=(function(Oe){return Oe.isMeshLambertMaterial||Oe.isMeshToonMaterial||Oe.isMeshPhongMaterial||Oe.isMeshStandardMaterial||Oe.isShadowMaterial||Oe.isShaderMaterial&&Oe.lights===!0})(P),$.lightsStateVersion=de,$.needsLights&&(Ie.ambientLightColor.value=q.state.ambient,Ie.lightProbe.value=q.state.probe,Ie.directionalLights.value=q.state.directional,Ie.directionalLightShadows.value=q.state.directionalShadow,Ie.spotLights.value=q.state.spot,Ie.spotLightShadows.value=q.state.spotShadow,Ie.rectAreaLights.value=q.state.rectArea,Ie.ltc_1.value=q.state.rectAreaLTC1,Ie.ltc_2.value=q.state.rectAreaLTC2,Ie.pointLights.value=q.state.point,Ie.pointLightShadows.value=q.state.pointShadow,Ie.hemisphereLights.value=q.state.hemi,Ie.directionalShadowMap.value=q.state.directionalShadowMap,Ie.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ie.spotShadowMap.value=q.state.spotShadowMap,Ie.spotLightMatrix.value=q.state.spotLightMatrix,Ie.spotLightMap.value=q.state.spotLightMap,Ie.pointShadowMap.value=q.state.pointShadowMap,Ie.pointShadowMatrix.value=q.state.pointShadowMatrix),$.currentProgram=De,$.uniformsList=null,De}function _d(P){if(P.uniformsList===null){let j=P.currentProgram.getUniforms();P.uniformsList=wr.seqWithValue(j.seq,P.uniforms)}return P.uniformsList}function Md(P,j){let Z=H.get(P);Z.outputColorSpace=j.outputColorSpace,Z.batching=j.batching,Z.batchingColor=j.batchingColor,Z.instancing=j.instancing,Z.instancingColor=j.instancingColor,Z.instancingMorph=j.instancingMorph,Z.skinning=j.skinning,Z.morphTargets=j.morphTargets,Z.morphNormals=j.morphNormals,Z.morphColors=j.morphColors,Z.morphTargetsCount=j.morphTargetsCount,Z.numClippingPlanes=j.numClippingPlanes,Z.numIntersection=j.numClipIntersection,Z.vertexAlphas=j.vertexAlphas,Z.vertexTangents=j.vertexTangents,Z.toneMapping=j.toneMapping}ts.setAnimationLoop(function(P){Tc&&Tc(P)}),typeof self<"u"&&ts.setContext(self),this.setAnimationLoop=function(P){Tc=P,ut.setAnimationLoop(P),P===null?ts.stop():ts.start()},ut.addEventListener("sessionstart",md),ut.addEventListener("sessionend",gd),this.render=function(P,j){if(j!==void 0&&j.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(M===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(j),j=ut.getCamera()),P.isScene===!0&&P.onBeforeRender(_,P,j,R),v=Ze.get(P,x.length),v.init(j),x.push(v),Re.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),re.setFromProjectionMatrix(Re,ln,j.reversedDepth),ge=this.localClippingEnabled,Q=ue.init(this.clippingPlanes,ge),m=Ye.get(P,y.length),m.init(),y.push(m),ut.enabled===!0&&ut.isPresenting===!0){let te=_.xr.getDepthSensingMesh();te!==null&&Ec(te,j,-1/0,_.sortObjects)}Ec(P,j,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ce,Me),O=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,O&&ze.addToRenderList(m,P),this.info.render.frame++,Q===!0&&ue.beginShadows();let Z=v.state.shadowsArray;Ce.render(Z,P,j),Q===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=m.opaque,q=m.transmissive;if(v.setupLights(),j.isArrayCamera){let te=j.cameras;if(q.length>0)for(let de=0,fe=te.length;de<fe;de++)xd($,q,P,te[de]);O&&ze.render(P);for(let de=0,fe=te.length;de<fe;de++){let be=te[de];vd(m,P,be,be.viewport)}}else q.length>0&&xd($,q,P,j),O&&ze.render(P),vd(m,P,j);R!==null&&C===0&&(X.updateMultisampleRenderTarget(R),X.updateRenderTargetMipmap(R)),P.isScene===!0&&P.onAfterRender(_,P,j),yi.resetDefaultState(),w=-1,I=null,x.pop(),x.length>0?(v=x[x.length-1],Q===!0&&ue.setGlobalState(_.clippingPlanes,v.state.camera)):v=null,y.pop(),m=y.length>0?y[y.length-1]:null},this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(P,j,Z){let $=H.get(P);$.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),H.get(P.texture).__webglTexture=j,H.get(P.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Z,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,j){let Z=H.get(P);Z.__webglFramebuffer=j,Z.__useDefaultFramebuffer=j===void 0};let Bm=k.createFramebuffer();this.setRenderTarget=function(P,j=0,Z=0){R=P,b=j,C=Z;let $=!0,q=null,te=!1,de=!1;if(P){let fe=H.get(P);if(fe.__useDefaultFramebuffer!==void 0)F.bindFramebuffer(k.FRAMEBUFFER,null),$=!1;else if(fe.__webglFramebuffer===void 0)X.setupRenderTarget(P);else if(fe.__hasExternalTextures)X.rebindTextures(P,H.get(P.texture).__webglTexture,H.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let De=P.depthTexture;if(fe.__boundDepthTexture!==De){if(De!==null&&H.has(De)&&(P.width!==De.image.width||P.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");X.setupDepthRenderbuffer(P)}}let be=P.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(de=!0);let Pe=H.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(q=Array.isArray(Pe[j])?Pe[j][Z]:Pe[j],te=!0):q=P.samples>0&&X.useMultisampledRTT(P)===!1?H.get(P).__webglMultisampledFramebuffer:Array.isArray(Pe)?Pe[Z]:Pe,N.copy(P.viewport),D.copy(P.scissor),G=P.scissorTest}else N.copy(me).multiplyScalar(K).floor(),D.copy(Ee).multiplyScalar(K).floor(),G=se;if(Z!==0&&(q=Bm),F.bindFramebuffer(k.FRAMEBUFFER,q)&&$&&F.drawBuffers(P,q),F.viewport(N),F.scissor(D),F.setScissorTest(G),te){let fe=H.get(P.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+j,fe.__webglTexture,Z)}else if(de){let fe=j;for(let be=0;be<P.textures.length;be++){let Pe=H.get(P.textures[be]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+be,Pe.__webglTexture,Z,fe)}}else if(P!==null&&Z!==0){let fe=H.get(P.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,fe.__webglTexture,Z)}w=-1},this.readRenderTargetPixels=function(P,j,Z,$,q,te,de,fe=0){if(!P||!P.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=H.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&de!==void 0&&(be=be[de]),be){F.bindFramebuffer(k.FRAMEBUFFER,be);try{let Pe=P.textures[fe],De=Pe.format,Ie=Pe.type;if(!B.textureFormatReadable(De))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!B.textureTypeReadable(Ie))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");j>=0&&j<=P.width-$&&Z>=0&&Z<=P.height-q&&(P.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+fe),k.readPixels(j,Z,$,q,Ve.convert(De),Ve.convert(Ie),te))}finally{let Pe=R!==null?H.get(R).__webglFramebuffer:null;F.bindFramebuffer(k.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(P,j,Z,$,q,te,de,fe=0){if(!P||!P.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=H.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&de!==void 0&&(be=be[de]),be){if(j>=0&&j<=P.width-$&&Z>=0&&Z<=P.height-q){F.bindFramebuffer(k.FRAMEBUFFER,be);let Pe=P.textures[fe],De=Pe.format,Ie=Pe.type;if(!B.textureFormatReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!B.textureTypeReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Oe=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Oe),k.bufferData(k.PIXEL_PACK_BUFFER,te.byteLength,k.STREAM_READ),P.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+fe),k.readPixels(j,Z,$,q,Ve.convert(De),Ve.convert(Ie),0);let ct=R!==null?H.get(R).__webglFramebuffer:null;F.bindFramebuffer(k.FRAMEBUFFER,ct);let ft=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Kp(k,ft,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Oe),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,te),k.deleteBuffer(Oe),k.deleteSync(ft),te}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,j=null,Z=0){let $=Math.pow(2,-Z),q=Math.floor(P.image.width*$),te=Math.floor(P.image.height*$),de=j!==null?j.x:0,fe=j!==null?j.y:0;X.setTexture2D(P,0),k.copyTexSubImage2D(k.TEXTURE_2D,Z,0,0,de,fe,q,te),F.unbindTexture()};let km=k.createFramebuffer(),zm=k.createFramebuffer();this.copyTextureToTexture=function(P,j,Z=null,$=null,q=0,te=null){let de,fe,be,Pe,De,Ie,Oe,ct,ft;te===null&&(q!==0?(sr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=q,q=0):te=0);let vt=P.isCompressedTexture?P.mipmaps[te]:P.image;if(Z!==null)de=Z.max.x-Z.min.x,fe=Z.max.y-Z.min.y,be=Z.isBox3?Z.max.z-Z.min.z:1,Pe=Z.min.x,De=Z.min.y,Ie=Z.isBox3?Z.min.z:0;else{let ki=Math.pow(2,-q);de=Math.floor(vt.width*ki),fe=Math.floor(vt.height*ki),be=P.isDataArrayTexture?vt.depth:P.isData3DTexture?Math.floor(vt.depth*ki):1,Pe=0,De=0,Ie=0}$!==null?(Oe=$.x,ct=$.y,ft=$.z):(Oe=0,ct=0,ft=0);let ht=Ve.convert(j.format),He=Ve.convert(j.type),dt;j.isData3DTexture?(X.setTexture3D(j,0),dt=k.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(X.setTexture2DArray(j,0),dt=k.TEXTURE_2D_ARRAY):(X.setTexture2D(j,0),dt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,j.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,j.unpackAlignment);let Nt=k.getParameter(k.UNPACK_ROW_LENGTH),Be=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Ue=k.getParameter(k.UNPACK_SKIP_PIXELS),_i=k.getParameter(k.UNPACK_SKIP_ROWS),Ac=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,vt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,vt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Pe),k.pixelStorei(k.UNPACK_SKIP_ROWS,De),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ie);let Ya=P.isDataArrayTexture||P.isData3DTexture,An=j.isDataArrayTexture||j.isData3DTexture;if(P.isDepthTexture){let ki=H.get(P),Ns=H.get(j),en=H.get(ki.__renderTarget),Cc=H.get(Ns.__renderTarget);F.bindFramebuffer(k.READ_FRAMEBUFFER,en.__webglFramebuffer),F.bindFramebuffer(k.DRAW_FRAMEBUFFER,Cc.__webglFramebuffer);for(let Fs=0;Fs<be;Fs++)Ya&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,H.get(P).__webglTexture,q,Ie+Fs),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,H.get(j).__webglTexture,te,ft+Fs)),k.blitFramebuffer(Pe,De,de,fe,Oe,ct,de,fe,k.DEPTH_BUFFER_BIT,k.NEAREST);F.bindFramebuffer(k.READ_FRAMEBUFFER,null),F.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(q!==0||P.isRenderTargetTexture||H.has(P)){let ki=H.get(P),Ns=H.get(j);F.bindFramebuffer(k.READ_FRAMEBUFFER,km),F.bindFramebuffer(k.DRAW_FRAMEBUFFER,zm);for(let en=0;en<be;en++)Ya?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ki.__webglTexture,q,Ie+en):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ki.__webglTexture,q),An?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ns.__webglTexture,te,ft+en):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ns.__webglTexture,te),q!==0?k.blitFramebuffer(Pe,De,de,fe,Oe,ct,de,fe,k.COLOR_BUFFER_BIT,k.NEAREST):An?k.copyTexSubImage3D(dt,te,Oe,ct,ft+en,Pe,De,de,fe):k.copyTexSubImage2D(dt,te,Oe,ct,Pe,De,de,fe);F.bindFramebuffer(k.READ_FRAMEBUFFER,null),F.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else An?P.isDataTexture||P.isData3DTexture?k.texSubImage3D(dt,te,Oe,ct,ft,de,fe,be,ht,He,vt.data):j.isCompressedArrayTexture?k.compressedTexSubImage3D(dt,te,Oe,ct,ft,de,fe,be,ht,vt.data):k.texSubImage3D(dt,te,Oe,ct,ft,de,fe,be,ht,He,vt):P.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,te,Oe,ct,de,fe,ht,He,vt.data):P.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,te,Oe,ct,vt.width,vt.height,ht,vt.data):k.texSubImage2D(k.TEXTURE_2D,te,Oe,ct,de,fe,ht,He,vt);k.pixelStorei(k.UNPACK_ROW_LENGTH,Nt),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Be),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Ue),k.pixelStorei(k.UNPACK_SKIP_ROWS,_i),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ac),te===0&&j.generateMipmaps&&k.generateMipmap(dt),F.unbindTexture()},this.initRenderTarget=function(P){H.get(P).__webglFramebuffer===void 0&&X.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?X.setTextureCube(P,0):P.isData3DTexture?X.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?X.setTexture2DArray(P,0):X.setTexture2D(P,0),F.unbindTexture()},this.resetState=function(){b=0,C=0,R=null,F.reset(),yi.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}};var Df=(n,e)=>-Math.expm1(-e*n)/e,Nf=n=>n.bounced?6.8:n.crest?5.6:3.6,Au=n=>n.crest?1.06:3.6;function Ff(n,e){if(!n.crest&&!n.bounced)return;let t=Math.exp(-Au(n)*e);n.carryX*=t,n.carryZ*=t}function Eu(n,e){let{carryX:t=0,carryZ:i=0}=n.recovery,s=Df(e,Nf(n.recovery)),r=Df(e,Au(n.recovery))-s;return{d:s,x:n.x+n.vx*s+t*r,z:n.travel+n.airForward*s+i*r}}var it=18,Of=n=>Math.max(25,n*.85);function zn(n,e,t=0,i=0){let{sin:s,cos:r}=n.recovery,{d:a,x:o,z:l}=Eu(n,e),{carryX:c=0,carryZ:h=0}=n.recovery,d=Nf(n.recovery),u=Math.exp(-Au(n.recovery)*e)-Math.exp(-d*e),p=(n.recovery.crest||n.recovery.bounced?13:Of(n.v))/Math.max(1,Math.hypot(t,i)),g=p*(t*r+i*s),f=p*(i*r-t*s);return{x:o+g*(e-a),forward:l+f*(e-a),y:n.y+(n.vy-.5*it*e)*e,vx:n.vx+(g-n.vx)*d*a+c*u,airForward:n.airForward+(f-n.airForward)*d*a+h*u,vy:n.vy-it*e}}var Er=new hn,Ar=new A,Ss=new A;function tv(n,e,t){let i=n.arc*e/22,s=n.r*Math.sin(i),r=t(n,s,n.r*(1-Math.cos(i))),a=new A(r.x,r.y,-r.forward);return a.s=n.s,a.offset=s,a}function Uf(n,e){return n.strip||(n.strip=Array.from({length:45},(t,i)=>tv(n,i-22,e))),n.strip}var Nl=class{constructor(e,t,i){this.place=i,this.section=e,this.bins=new Map,this.segments=[];for(let s of e.lanes){let r;for(let a of t(e,s)){if(r){let o=1.45*Math.max(a.r,r.r),l={lane:s,prev:r,row:a,low:Math.min(a.y,r.y)-o,high:Math.max(a.y,r.y)+o,left:Math.min(a.x,r.x)-o,right:Math.max(a.x,r.x)+o,near:Math.min(a.forward,r.forward)-o,far:Math.max(a.forward,r.forward)+o};this.segments.push(l);for(let c=Math.floor(l.low/12);c<=Math.floor(l.high/12);c++)this.bins.has(c)||this.bins.set(c,[]),this.bins.get(c).push(l)}r=a}}}reachable(e){let t=Of(e.v);for(let i of this.segments){if(i.high<e.terrain||i.low>e.y+Math.max(0,e.vy)**2/(2*it))continue;let s=e.y-Math.max(i.low,e.terrain),r=(e.vy+Math.sqrt(Math.max(0,e.vy*e.vy+2*it*s)))/it;if(r<=0)continue;let{x:a,z:o,d:l}=Eu(e,r),c=t*(r-l),h=Math.min(e.y,i.high),d=h===e.y?0:(e.vy+Math.sqrt(e.vy*e.vy+2*it*(e.y-h)))/it,{x:u,z:p}=Eu(e,d),g=Math.max(0,i.left-Math.max(a,u),Math.min(a,u)-i.right),f=Math.max(0,i.near-Math.max(o,p),Math.min(o,p)-i.far);if(g*g+f*f<=c*c)return!0}return!1}sweep(e,t,i=null,s){Er.origin.set(e.x,e.y,-e.forward),Er.direction.set(t.x-e.x,t.y-e.y,e.forward-t.forward);let r=Er.direction.length();if(r<1e-8)return i;Er.direction.divideScalar(r);let a=Math.min(e.y,t.y),o=Math.max(e.y,t.y),l=Math.min(e.x,t.x),c=Math.max(e.x,t.x),h=Math.min(e.forward,t.forward),d=Math.max(e.forward,t.forward),u=(p,g,f,m)=>{if(!Er.intersectTriangle(g,f,m,!0,Ar))return;let v=Ar.distanceTo(Er.origin)/r;if(v>1||i&&v>=i.fraction||!Kt.getBarycoord(Ar,g,f,m,Ss))return;let y=Ss.x*g.s+Ss.y*f.s+Ss.z*m.s;if(s?.(this.section,p,y))return;let x=Ss.x*g.offset+Ss.y*f.offset+Ss.z*m.offset,_=Kt.getNormal(g,f,m,new A);i={normal:{x:_.x,y:_.y,forward:-_.z},section:this.section,lane:p,s:y,offset:x,fraction:v,x:Ar.x,y:Ar.y,forward:-Ar.z}};for(let p=Math.floor(a/12);p<=Math.floor(o/12);p++)for(let g of this.bins.get(p)??[]){if(g.low>o||g.high<a||g.left>c||g.right<l||g.near>d||g.far<h)continue;let f=Uf(g.prev,this.place),m=Uf(g.row,this.place);for(let v=0;v<44;v++)u(g.lane,f[v],f[v+1],m[v+1]),u(g.lane,f[v],m[v+1],m[v])}return i}};function Bf(n,e,t,i,s){let{track:r,s:a,lane:o,v:l}=n,c=r.end-a;if(c<=0)return 0;let h=Math.min(c,.18/t.scale),d=i(r,a+h,o),u=d.x-t.x,p=d.y-t.y,g=d.forward-t.forward,f=Math.max(1e-8,Math.hypot(u,p,g)),m=-p/f,v=l*(1+.14*n.thrust),y=n.waterSpeed,x=Math.max(0,y*y-v*v),_=Math.max(0,1-1.6*Math.abs(m)),M=s*m-.0011*x+_*(v-y)*2.2,b=Math.max(v*.87,y+e*M),C=Math.max(.45,r.launch.duration),R=c/l;if(R<C+.42){let G=Math.min(1,(C+.42-R)/.42),U=l*f/(h*t.scale);b+=(U-b)*G*G*(3-2*G)}n.waterSpeed=b;let w=(y+b)*.5*e,I=Math.min(c,w*h/f),N=i(r,a+I,o),D=Math.hypot(N.x-t.x,N.y-t.y,N.forward-t.forward);return D>1e-8&&(I=Math.min(c,I*w/D)),I}function kf(n,e,t,i,s,r){let a=n.track;if(a.spiral&&n.s>a.spiral.entry||e.inKnot||Math.abs(e.twist)>.08||Math.abs(e.bank)>.5||a.end-n.s<n.v*1.25||e.y-t.y>=0)return!1;let l=n.rateS*i,c=s(a,n.s+l,n.lane),h=(g,f)=>Math.atan2(f.y-g.y,Math.hypot(f.x-g.x,f.forward-g.forward)),d=h(t,e);if(r*Math.cos(d)+n.waterSpeed*(h(e,c)-d)/i>=0||d<-.85||d>-.27)return!1;let p=s(a,n.s+4/e.scale,n.lane);return h(e,p)<-1.14}function Fl(n,e,t){let i=e.normal,s=-(i.x*t.vx+i.y*t.vy+i.forward*t.airForward);if(s<10||n.airTime<.22)return!1;let r=Math.min(17.4,.46*s,9+.105*s),a=.56-.48*Math.min(1,s/55),o=r+a*s;return n.slam={normal:i,force:Math.min(1,s/72),time:n.time},n.vx=a*t.vx+o*i.x,n.vy=a*t.vy+o*i.y,n.airForward=a*t.airForward+o*i.forward,n.x=e.x+.04*i.x,n.y=e.y+.04*i.y,n.travel=e.forward+.04*i.forward,!0}var Se=(n,e,t)=>Math.min(t,Math.max(e,n)),Ui=n=>n*n*(3-2*n);function gt(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0,n/4294967296)}var rt=n=>Math.min(38,23+13*Math.log1p(n/12)),iv=n=>Math.min(2.8,1.2+n/68);var Ni=.115,nv=.38,ws=n=>(n.r+.075)*Math.sin(Math.min(n.arc,Math.PI/2))+.075,Cr=1.36,Vf=.48,kl=(n,e)=>e*(1-Math.sqrt(Math.max(0,1-(n/e)**2))),Mt=Math.PI*2,sv={lightning:6,sidewinder:8,terraces:11,camelback:9,slalom:4.4,auger:10,pendulum:12};function Te(n,e,t){return Ui(Se((n-e)/(t-e),0,1))}function rv(n,e){let t=gt(n.seed^626481),i=t(),s=rt(n.i+1),r=[{kind:"ramp",lift:15,duration:Vf},{kind:"cut",lift:0,duration:0},{kind:"crest",lift:s*Ni,duration:.77,height:14+10*t()},{kind:"plunge",lift:-19-11*t(),duration:.56},{kind:"catapult",lift:28+7*t(),duration:.66}],a=r.filter(o=>o.kind!==(e?.launch.kind??"ramp"));return!n.i&&i<.36?r[0]:a[Math.floor((n.i?i:(i-.36)/.64)*a.length)]}function Hf(n,e){let{lift:t,duration:i,height:s}=n.launch;if(!i)return 0;let r=Se(1-e/(rt(n.i+1)*i),0,1);return s===void 0?.5*t*i*r*r:s*Ui(r)+t*i*r*r*(r-1)}function Wf(n,e,t){let i=n.length-e.begin-e.tail,s=Se((t-e.begin)/i,0,1);return{run:t+e.arc*Ui(s),scale:1+e.arc*6*s*(1-s)/i}}function zl(n,e,t){let i=n.routes[e];if(!i?.arc||t<=i.begin)return n.s+t;if(t>=n.length+i.arc-i.tail)return n.s+t-i.arc;let s=i.begin,r=n.length-i.tail;for(let a=0;a<19;a++){let o=(s+r)*.5;Wf(n,i,o).run<t?s=o:r=o}return n.s+(s+r)*.5}function Ca(n,e,t=0){n.i&&!n.routes[t]&&(t=n.lanes[0]);let i=n.routes[t];if(!n.i&&!t)return Rr(n,e);if(!n.i&&n.spiral){let G=Rr(n,e),U=Te(e,i.begin,n.length-rt(0)*.52),V=Math.sin(U*Math.PI)**2,{entry:W,arc:J}=n.spiral,K=8*Te(e,W-2,W+8)*(1-Te(e,W+J,n.end-4));return Object.assign(G,bt(G,t*(n.spacing+K+12*V),V*(28*Math.sin(U*Mt)-14))),G}let s=e-n.s,{run:r,scale:a}=Wf(n,i,s),o=Se(r-i.entry,0,i.arc),l=r-o,c=i.span,h=l/c,d=rt(n.i),u=o/i.radius,{side:p,exit:g,kind:f}=i,m=i.arc?o/i.arc:0,v=o>0&&o<i.arc,y,x,_,M=0,b=0,C=0,R=0,w=n.forward+l;if(n.i){let{cx:G,turnIn:U,turnOut:V,first:W,last:J}=i,K=n.x+t*n.spacing,ce=n.turn+g*n.spacing,Me=i.loop?p*i.shift:0,me=G-Me*.5,Ee=me+Me,se=Te(h,U,.334),re=Te(h,.6,V);y=K+(me-K)*se+(ce-Ee)*re,_=((me-K)*Ol(h,U,.334)+(ce-Ee)*Ol(h,.6,V))/c;let Q=Se((h-.305)/.282,0,1),ge=Math.sin(Q*Math.PI)**2,Re=Q*Mt;if(!i.arc){let S=f==="lightning"?2.5:f==="slalom"||f==="sidewinder"?2:1,L=S*Mt*Q,B=p*(sv[f]??3.4),F=f==="lightning",Y=F?Math.asin(.96*Math.sin(L)):Math.sin(L),H=Math.cos(L)/(F?Math.sqrt(1-(.96*Math.sin(L))**2)/.96:1);y+=B*ge*Y,_+=B*(Math.PI*Math.sin(Re)*Y+ge*S*Mt*H)/(.282*c)}let E=W*Te(l,1.36*d,c*.313),T=(1-J)*Te(h,.834,n.launch.approach),z;i.spiral?z=.035*Te(h,.32,i.entry/c)+.31*m+.655*Te(h,i.entry/c,.615):i.loop?z=Te(h,i.entry/c+.035,.6):f==="terraces"?z=(Te(Q,.15,.24)+Te(Q,.42,.51)+Te(Q,.68,.77)+Te(Q,.9,1))*.25:f==="camelback"?z=Te(Q,.68,1):f==="sidewinder"?z=Te(Q,.65,1):f==="waterfall"?z=Te(h,.49,.578):f==="cascade"?z=.45*Te(h,.34,.416)+.55*Te(h,.5,.6):z=Te(h,.396,.59),x=n.y-Ni*l-n.drop*(E+(J-W)*z+T)+Hf(n,c-l),i.arc||(x+=i.wave*ge*Math.sin(Q*Mt),f==="camelback"&&(x+=Math.sin(Re)**2*(30+29*Q)),f==="lightning"&&(b=1.16*ge*Math.sin(Re*2.5)),f==="sidewinder"&&(x+=ge*21*Math.cos(2*Re),R=-p*Mt*2*Ui(Q)),f==="auger"&&(x+=12*ge*Math.cos(Mt*Q)),f==="skyhook"&&(x+=68*ge),f==="pendulum"&&(b=1.45*Math.sin(Mt*Q)*ge),(f==="barrel"||f==="twister"||f==="auger")&&(R=p*Mt*(f==="twister"?2:1)*Te(h,.302,.57)));let O=n.mouths[t];s<O.join&&(x+=(1-Te(s,O.blend,O.join))*(O.height+O.pitch*(s-O.hit)))}else{let G=Rr(n,n.s+l),U=Te(l,i.begin,i.entry),V=Te(l,i.entry,c-d*.49),W=G.x,J=i.cx-t*n.spacing;if(y=W+t*n.spacing+J*(U-V)-p*i.shift*V,_=J*Ol(l,i.begin,i.entry)-(J+p*i.shift)*Ol(l,i.entry,c-d*.49),x=G.y+(i.loop?26:i.wave)*(U-V),i.loop&&n.start==="cascade"){let K=Rr(n,i.entry).y+26;x+=(K-x)*Te(l,i.begin,i.entry-8)*(1-V)}if(n.rolls){let K=(1-Te(l,i.begin,i.begin+d*.56))*G.bank;y+=t*n.spacing*(Math.cos(K)-1),x+=t*n.spacing*Math.sin(K),R=K}if(l<=i.begin)return Object.assign(G,bt(G,t*n.spacing,0)),G}if(M=Math.atan(_),b+=R-.29*Math.sin(M),i.loop){C=u,y+=p*i.shift*m;let G=1-Math.cos(u),U=Math.sin(u),V=G;f==="diamond"?(U*=1-.42*Math.cos(u)**2,V=1-Math.cos(u)*(1-.42*Math.sin(u)**2)):f==="keyhole"?(U*=.52+.68*G,V=1.37*G):f==="hourglass"&&(U*=.55+1.38*Math.cos(u)**2,V=1.55*G),x+=i.radius*V,n.i&&(y+=p*(t===0?.46:f==="halo"?1.02:f==="loop"||f==="doubleLoop"?.56:.85)*i.radius*(f==="diamond"?V:G),f==="halo"&&(x+=i.radius*.85*(1-Math.cos(u)))),w+=i.radius*U}else if(i.spiral){let G=f==="eight"&&u>Mt,U=G?-p:p;M+=p*(G?2*Mt-u:u);let V=i.radius*(f==="drain"?1.58-.98*Ui(m):f==="bloom"?1+.53*Math.sin(u*2)**2:1),W=Math.cos(u),J=Math.sin(u);if(f==="square")y+=U*V*(1-W*(1+.465*J*J)),w+=V*J*(1+.465*W*W);else if(f==="rotor")y+=U*V*(1.24-W-.24*Math.cos(2*u)),w+=V*(J-.24*Math.sin(2*u)),b+=.58*Math.sin(3*u);else if(f==="conch"){let K=.77+.55*Ui(m);y+=U*V*(K*(1-W)+.44*Math.sin(m*Math.PI)**2),w+=V*K*J}else y+=U*V*(1-W),w+=V*J;f==="bloom"&&(b+=.68*Math.sin(u*3)),b+=U*.33*Te(o,0,6)*(1-Te(o,i.arc-6,i.arc))*(f==="eight"?Te(Math.abs(o-Mt*i.radius),0,6):1),n.i||(x-=i.plunge*(m-Te(l,i.entry,c-d*.49)))}let I=Math.sin(Math.PI*Se(h,0,1))**2,N=Math.sin(h*Mt+i.phase),D=Math.min(n.r*(1+I*Te(s/d,1.38,1.95)*(.06+.19*N))+(n.i?n.flare*(1-Te(s/d,1.38,1.95)):0),(n.spacing-(n.i?.55:1.15))*.5);return{x:y,y:x,forward:w,r:D,bank:b,heading:M,invert:C,twist:R,arc:1.22+I*Te(s/d,1.38,1.95)*(.12-.24*N),scale:a,inKnot:v,travel:o,branch:!0}}function Ol(n,e,t){let i=Se((n-e)/(t-e),0,1);return 6*i*(1-i)/(t-e)}function Rr(n,e){let t=e-n.s,i=Se(t/n.length,0,1),s=Vf*rt(0)/n.length,r=Math.sin(i*Math.PI)**2*Te(i,0,.1)*(1-Te(i,.9-s,1-s)),a=n.forward+t,o=n.x,l=0,c=0,h=0,d=0;if(n.spiral){let{radius:v,entry:y,side:x,arc:_}=n.spiral,M=Se(t-y,0,_),b=M/v;l=x*b,o+=x*v*(1-Math.cos(b)),a+=v*Math.sin(b)-M,c=x*.33*Te(M,0,6)*(1-Te(M,_-6,_)),d=n.drop*(.51*Te(i,n.crest*.55,y/n.length+.06)+.49*Te(i,y/n.length,.86))+n.wave*r*Math.sin(b*2)}else{o+=n.bend*r*Math.sin(i*Math.PI*n.freq+n.phase)+n.turn*Te(i,.3,.78);let v=n.crest,y=.033*Te(i,.036,v)+(n.pattern===3?.49*Te(i,v,v+.166)+.417*Te(i,.48,.7):.907*Te(i,v,v+(n.rolls?.32:.255)))+.06*Te(i,.46,.74);d=n.drop*y-n.wave*r*Math.sin(i*Math.PI*(n.pattern===3?5:3)),n.rolls&&(h=c=Mt*n.rolls*Te(i,.32,1-s-.04))}let u=18.5+16*(n.crest-.115),p=.14*t,g=Te(t,u,u+9);d=p+(d-p)*g;let f=Math.sin(i*Mt+n.phase),m=Math.min(n.r*(1+r*(.11+.25*f)),(n.spacing-(n.i?.55:1.15))*.5);return{x:o,y:n.y-Ni*t+Hf(n,n.length-t)-d,r:m,forward:a,heading:l,bank:c,arc:1.22+r*(.13-.32*f),invert:0,twist:h,scale:1}}function Ts(n,e,t){let i=e*Math.cos(n.bank)-t*Math.sin(n.bank),s=t*Math.cos(n.bank)+e*Math.sin(n.bank),r=n.invert+(n.pitch??0),a=-s*Math.sin(r);return{x:i*Math.cos(n.heading)+a*Math.sin(n.heading),y:s*Math.cos(r),forward:a*Math.cos(n.heading)-i*Math.sin(n.heading)}}function bt(n,e,t=kl(e,n.r)){let i=Ts(n,e,t);return i.x+=n.x,i.y+=n.y,i.forward+=n.forward,i}function av(n,e,t,i){let s=gt(n.seed^3836838857),r={},a=n.lanes.slice();for(let l=a.length-1;l>0;l--){let c=Math.floor(s()*(l+1));[a[l],a[c]]=[a[c],a[l]]}let o=s()<.5?-1:1;for(let[l,c]of a.entries()){let h=a.length===1?s()-.5:l*2/(a.length-1)-1,d=h*(.138+.046*s())+(s()-.5)*.06,u=(.54+d)*t,p=n.s+t*(h*.34+(s()-.5)*.074),g=(i-it*e)*d-.5*it*d*d,f=(-.08+h*o*(.29+.16*s())+(s()-.5)*.12)*Math.min(1,29/t);r[c]={start:p,hit:u,height:g,pitch:f,blend:t*1.01,join:t*1.85}}return r}function Vn(n,e){return n.mouths?.[e]?.start??n.s}function zf(n,e,t=n.s){let i=n.lanes[0],s=1/0;for(let r of n.lanes){let a=Qe(n,t,r).x-e;Math.abs(a)<Math.abs(s)&&(i=r,s=a)}return{lane:i,dx:s}}function Gn(n,e){return kl(Math.min(Math.abs(e),ws(n)-.15),n.r)}var Bl=["square","rotor","conch"],Pu=["diamond","keyhole","hourglass"],Iu=["lightning","terraces","camelback","sidewinder"],Xf=[...Bl,...Pu,...Iu],ov=[...Xf,"orbit","eight","whirlpool","loop","doubleLoop","barrel","levitate","braid","fork","twister","waterfall","slalom","tidal","drain","bloom","skyhook","halo","pendulum","auger"];function lv(n,e){if(!n)return"plunge";let t=n.i===0?["orbit","whirlpool","eight","loop","braid","barrel","fork","twister","waterfall","slalom","tidal"].filter(i=>!(n.spiral&&["orbit","whirlpool","eight"].includes(i))&&!(n.rolls&&["barrel","twister"].includes(i))):ov.filter(i=>!n.recent.includes(i));return t[Math.floor(e()*t.length)]}function cv(n,e){let t=gt(n.seed^1512626737),i=t()<.5?-1:1,s={};if(!n.i){let v=n.length-(n.spiral?.arc||0);for(let y of n.lanes.filter(Boolean)){let x=!n.spiral&&y===i,_=!n.spiral&&!x,M=9.5+t()*2;s[y]={kind:x?"orbit":_?"loop":"cascade",loop:_,spiral:x,side:y,arc:_||x?Mt*M:0,radius:M,shift:_?10.3:0,begin:n.rolls?n.length*.236:e*(n.start==="switchback"?2.27:2.05),tail:e*.48,entry:v*.676,span:v,cx:y*(_?12:14),wave:9+10*t(),phase:t()*Mt,plunge:31}}return s}let r=n.lanes.length===2,a=r?[1,-1]:[[1,0,-1],[0,1,-1],[1,-1,0]][Math.floor(t()*3)],o=t()<.5?1:-1,l=[...Bl,"orbit","whirlpool","eight","drain","bloom"],c=["loop","doubleLoop","halo",...Pu],h=["waterfall","cascade","tidal","barrel","twister","levitate","slalom","skyhook","auger","pendulum"],d=v=>v[Math.floor(t()*v.length)],u={};n.kind==="eight"?(u[0]="eight",u[i]=d(c),u[-i]=d(h)):(u[i]=l.includes(n.kind)?n.kind:d(["whirlpool","orbit"]),u[-i]=c.includes(n.kind)?n.kind:d(n.i>1?c:["loop"]),u[0]=h.includes(n.kind)||Iu.includes(n.kind)?n.kind:d(h),!r&&t()<.42&&([u[0],u[-i]]=[u[-i],u[0]]));let p=gt(n.seed^3238788260);for(let v in u)if(p()<.52&&!Xf.includes(u[v])&&u[v]!=="eight"){let y=l.includes(u[v])?["drain","bloom"]:c.includes(u[v])?["halo"]:["auger","pendulum","skyhook"];u[v]=y[Math.floor(p()*y.length)]}let g=gt(n.seed^799493);if(g()>.42)for(let v in u){if(g()>.7||u[v]==="eight")continue;let y=l.includes(u[v])?Bl:c.includes(u[v])?Pu:Iu;u[v]=y[Math.floor(g()*y.length)]}let f=u[a[1]],m=!r&&l.includes(f);for(let[v,y]of n.lanes.entries()){let x=a[v],_=u[x],M=l.includes(_),b=c.includes(_),C=y||i,R=_==="conch"||_==="whirlpool"||_==="eight"||_==="doubleLoop"||_==="drain"?2:1,w=Math.min(_==="eight"?11:_==="drain"||_==="bloom"||Bl.includes(_)?12:M?15:19,e/(1.48+.32*t())),I=M||b?R*Mt*w:0,N=y*o;s[y]={kind:_,slot:x,exit:-y,side:C,spiral:M,loop:b,turns:R,radius:w,arc:I,span:n.length,begin:1.36*e,tail:.55*e,entry:n.length*(.38+.046*t()),cx:y*(m&&(f==="eight"||y===i)?f==="eight"?46:57:(_==="eight"?48:33)+3*t()),shift:12.6*R,turnIn:1.36*e/n.length+.013*t(),turnOut:.818+.017*t(),first:.06+.056*N,last:.575+.213*N,phase:t()*Mt,wave:_==="levitate"?44:_==="tidal"?30:_==="waterfall"?0:8+t()*7}}return s}function hv(n,e){let t=n?n.i+1:0,i=rt(t),s=lv(n,e),r=[s,...n?.recent||[]].slice(0,4),a=s==="braid",o=t>1&&(a||s==="fork")?11.7+e()*1.2:0,l=e()<.5?-1:1,c=t>1&&e()<.36,h=n?.launch.lift??0,u=(t===1?154+32*e():(c?208:135)+e()*43)+Math.max(0,-h)*3.85,p=(h+Math.sqrt(h*h+2*it*u))/it,g=t?rt(t)*(p-.54):0,f=n?Qe(n,n.end):{x:0,y:0,forward:0};n?.i&&(f.x=n.turn);let m=t&&!o?(t===1?12.5+1.75*e():7+Math.min(6,t*.39)+e()*4)*(Math.abs(f.x)>20?-Math.sign(f.x):l):0,v=n?n.end+g:0,y=f.x+m;t||(e(),e());let x=i*(t?8.62+1.18*e():3.8+.17*e()),_=Math.floor(e()*4),M={s:v,forward:f.forward+g,pattern:_,kind:s,recent:r,end:v+x,length:x,i:t,gap:g,fall:u,fork:o,x:y,y:n?f.y-Ni*g-u:0,r:t?Math.max(2.56,3.17-t*.026)+e()*.27:2.8+e()*.15,flare:Math.max(.67,1.35-t*.06),turn:t?(e()-.5)*8:l*(4.55+e()*.85),bend:a?.65:t?(1.55+1.8*e())*l:.34+e()*.27,freq:t?1+Math.floor(e()*2):2,phase:e()*6,drop:t?308+e()*84:e(),wave:2.2+e()*2,color:t?1+Math.floor(5*e()):0,seed:e()*4294967295};if(t||uv(M,i),M.lanes=o?[-1,1]:M.spiral?[0,-M.spiral.side]:[-1,0,1],M.spacing=o||(t?11.8:7.65)+gt(M.seed)()*.68,M.launch=rv(M,n),M.launch.approach=Math.min(.94,1-M.launch.duration*rt(t+1)/M.length),t&&(M.mouths=av(M,p,i,h)),M.routes=cv(M,i),!Ru(M)){if(!t)M.spacing+=.8;else for(let R of M.lanes)R&&(M.routes[R].cx+=R*9);if(!Ru(M)){M.spacing+=1.4;for(let R of M.lanes)R&&(M.routes[R].cx+=R*5)}for(;M.lanes.length>1&&!Ru(M);){let R=M.lanes.find(Boolean);M.lanes.splice(M.lanes.indexOf(R),1),delete M.routes[R],t&&delete M.mouths[R]}}let b=gt(M.seed^3023672963),C=[0,1,2,3,4,5,6];M.colors={};for(let R of M.lanes)M.colors[R]=C.splice(Math.floor(b()*C.length),1)[0];return M}function uv(n,e){let t=gt(n.seed),i=["precipice","cascade","switchback","corkscrew","sinkhole","maelstrom"];if(n.start=i[Math.floor(t()*i.length)],n.drop=310+t()*114,n.crest=.115+.085*t(),n.color=Math.floor(t()*7),n.r=3.05+t()*.45,n.pattern=n.start==="cascade"?3:0,n.start==="switchback"&&(n.turn*=.82,n.bend=-Math.sign(n.turn)*3.3,n.freq=1,n.phase=0),n.start==="corkscrew"&&(n.rolls=Math.sign(n.turn),n.length=e*(5.4+t()*.8)),n.start==="sinkhole"||n.start==="maelstrom"){let s=e/(1.8+.35*t()),r=n.start==="maelstrom"?2:1,a=Mt*s*r,o=e*(1.3+.5*t());n.spiral={radius:s,arc:a,entry:o,turns:r,side:Math.sign(n.turn),cross:!1,reverseGravity:!1},n.length=o+a+e*1.36,n.drop+=r*28}n.end=n.length}var dv=n=>Math.ceil(n/1.04),Cu=new WeakMap,Gf=new WeakMap;function Hn(n,e){let t=Gf.get(n);t||Gf.set(n,t=new Map);let i=n.routes[e],s=t.get(e);if(s&&s.spacing===n.spacing&&s.route===i&&s.cx===i?.cx)return s.rows;let r=Vn(n,e),a=n.end-r+(i?.arc??0),o=dv(a),l=[];for(let u=0;u<=o;u++){let p=zl(n,e,r-n.s+a*u/o),g=Ca(n,p,e),f=l.at(-1),m=f?Math.ceil(Math.abs(g.y-f.y)/3.5):1;for(let v=1;v<m;v++){let y=f.s+(p-f.s)*v/m,x=Ca(n,y,e);x.s=y,l.push(x)}g.s=p,l.push(g)}let c=l.length-1,h=rt(n.i);for(let u=0;u<=c;u++){let p=l[u],g=l[Math.max(0,u-1)],f=l[Math.min(c,u+1)],m=Math.atan2(f.y-g.y,Math.hypot(f.x-g.x,f.forward-g.forward)),v=n.i?Te((p.s-n.s)/h,Cr,Cr+.36):1;p.pitch=i?.loop&&p.inKnot?0:v*m}function d(u,p){let f=Math.hypot(u.x-p.x,u.y-p.y,u.forward-p.forward)/(1.75*Math.max(u.r,p.r));u.pitch>0?u.pitch=Math.min(u.pitch,Math.max(0,p.pitch)+f):u.pitch<0&&(u.pitch=Math.max(u.pitch,Math.min(0,p.pitch)-f))}for(let u=1;u<=c;u++)d(l[u],l[u-1]);for(let u=c-1;u>=0;u--)d(l[u],l[u+1]);for(let u of l)jf(u);return t.set(e,{rows:l,route:i,cx:i?.cx,spacing:n.spacing}),l}function jf(n){n.arc+=Math.max(0,1.46-n.arc)*Te(Math.abs(n.pitch),.25,1.24)}function Qe(n,e,t=0){n.i&&!n.routes[t]&&(t=n.lanes[0]);let i=Ca(n,e,t),s=Hn(n,t),r=0,a=s.length-1;for(;a-r>1;){let c=r+a>>1;s[c].s<e?r=c:a=c}let o=s[r],l=s[a];return i.pitch=o.pitch+(l.pitch-o.pitch)*Se((e-o.s)/(l.s-o.s),0,1),jf(i),i}function Lu(n){let e=ws(n)+.025,t=n.r*(1-Math.cos(n.arc))*.5+.16,i=bt(n,0,t-.16),s=Ts(n,e,0),r=Ts(n,0,t),a=Math.abs(s.x)+Math.abs(r.x)+.095,o=Math.abs(s.y)+Math.abs(r.y)+.095,l=Math.abs(s.forward)+Math.abs(r.forward)+.095;return[i.x-a,i.x+a,i.y-o,i.y+o,i.forward-l,i.forward+l]}function Ru(n){let e=new Map;for(let t of n.lanes){let i;for(let s of Hn(n,t)){let r=Lu(s);if(i){let a=[Math.min(i[0],r[0]),Math.max(i[1],r[1]),Math.min(i[2],r[2]),Math.max(i[3],r[3]),Math.min(i[4],r[4]),Math.max(i[5],r[5]),t];for(let o=Math.floor(a[4]/5);o<=Math.floor(a[5]/5);o++){e.has(o)||e.set(o,[]);let l=e.get(o);for(let c of l){if(c[6]===t)break;if(a[1]>=c[0]&&a[0]<=c[1]&&a[3]>=c[2]&&a[2]<=c[3]&&a[5]>=c[4]&&a[4]<=c[5])return!1}l.push(a)}}i=r}}return!0}function Pr(n){return Cu.has(n)||Cu.set(n,new Nl(n,Hn,bt)),Cu.get(n)}var Es=class{constructor(e,t=()=>{}){this.notify=t,this.seed=e>>>0,this.rng=gt(e),this.list=[],this.s=0,this.elapsed=this.budget=0,this.travel=0,this.invert=0,this.extend(),this.track=this.list[0],this.lane=0,this.x=this.y=this.offset=this.vx=this.vy=this.time=0,this.air=!1,this.v=this.waterSpeed=rt(0),this.steer=0,this.pitch=-.115,this.yaw=0,this.dead="",this.twist=0,this.outside=0,this.rescueView=0,this.slam=null,this.recovery=null,this.crossing=null,this.wash=0,this.clearance=0,this.surfacePitch=0,this.heading=0,this.flight=!1,this.airTime=0,this.thrust=0,this.airForward=this.v,this.impact=0,this.roll=0}extend(){for(;!this.list.length||this.list.at(-1).end<this.s+440||this.list.length<6;)this.list.push(hv(this.list.at(-1),this.rng))}takeoff(){this.vy=this.track.launch.lift-Ni*this.v,this.airForward=this.v,this.flight=this.air=!0,this.airTime=0,this.notify("launch")}die(e){this.dead=e,this.notify("death")}forecast(){let e=this.list[1],t;for(let i of e.lanes){let s=e.mouths[i],r=s.pitch-Ni,a=this.y-e.y-s.height+s.pitch*s.hit-r*(this.s-e.s),o=this.vy-r*this.v,l=Math.max(0,(o+Math.sqrt(Math.max(0,o*o+2*it*a)))/it),c,h,d,u,p;for(let v=0;v<5;v++)if(c=this.x+this.vx*(1-Math.exp(-3.1*l))/3.1,h=this.s-e.s+this.v*l+(this.airForward-this.v)*(1-Math.exp(-2*l))/2,u=Qe(e,e.s+h,i),d=u.x-c,p=u.y+Gn(u,d),v<4){let y=this.y+(this.vy-.5*it*(l+.008333333333333333))*l-p;l=Math.max(0,l+y/Math.max(5,it*l-this.vy+r*this.v))}let g=e.s+h>=s.start&&h<Cr*rt(e.i)&&this.y>=p-.4,f=g&&Math.abs(d)<ws(u)-.13,m=Math.abs(d)+(g?0:25);(!t||m<t.cost)&&(t={x:c,dist:h,t:l,lane:i,dx:d,y:p,aligned:f,cost:m})}return t}leaveRim(e){this.air=!0,this.outside=0,this.crossing={height:Gn(e,this.offset),up:5.6},this.notify("launch")}cross(e,t,i,s){let r=this.crossing;this.outside+=e;let a=this.steer*(this.steer*this.offset<0?10.5:8.5);this.vx+=(a-this.vx)*(1-Math.exp(-e*7)),this.vx-=s*Math.sin(i)*.42,this.offset+=this.vx*e,r.up-=it*e,r.height+=r.up*e;let o=this.offset,l=Gn(t,o);return Math.abs(o)<=ws(t)&&r.up<0&&r.height<=l&&r.height>=l-.58?(this.crossing=null,this.outside=0,this.air=!1,this.vx*=this.vx*o<0?.67:.3,this.impact=Se(-r.up/23,.23,.8),this.notify("land")):this.outside>=nv&&r.height<-.6&&(r.missed=!0),t}detach(e,t,i=!1){this.recovery={reason:e,heading:t,crest:i,sin:Math.sin(t),cos:Math.cos(t),age:0},i&&(this.recovery.carryX=this.vx,this.recovery.carryZ=this.airForward),this.outside=0,this.crossing=null,this.flight=!1,this.air=!0,this.clearance=0,this.surfacePitch=0,this.roll=Math.atan2(Math.sin(this.roll+this.twist),Math.cos(this.roll+this.twist)),this.invert=this.twist=0,this.terrain=this.cityLevel??Math.min(this.y-285,this.track.y-this.track.drop-180),this.checkRecovery()}fling(e,t,i){this.vy=(t.y-e.y)/i,this.airForward=(t.forward-e.forward)/i-this.vx*Math.sin(t.heading),this.vx=this.vx*Math.cos(t.heading)+(t.x-e.x)/i,this.airTime=0,this.y+=.05,this.freeAfter=this.s+9,this.detach("Missed the slide",t.heading,!0),this.notify("fling")}checkRecovery(){this.y>this.terrain&&this.list.slice(0,2).some(e=>Pr(e).reachable(this))||this.die(this.recovery.reason)}catchWater(e){let{section:t,lane:i,s,offset:r}=e,a=Qe(t,s,i),o=bt(a,r,Gn(a,r)),l=!!this.recovery,c=Math.hypot(this.vx,this.vy,this.airForward),h=this.vx*Math.cos(a.heading)-this.airForward*Math.sin(a.heading);t!==this.track&&(this.list.shift(),this.track=t),this.s=s,this.waterSpeed=Math.max(rt(t.i),c*Math.abs(Math.sin(a.pitch))*.87),this.lane=i,this.offset=r,this.x=o.x,this.y=o.y,this.travel=o.forward,this.impact=l?Se(-this.vy/37,.46,1.35):.43,this.vx=Se((l?h:this.vx)*.14,-3.5,3.5),this.vy=this.airTime=this.outside=0,this.invert=a.invert,this.heading=a.heading,this.surfacePitch=a.pitch,this.twist=a.twist,l&&(this.clearance=.5,this.roll=-a.bank+a.twist),this.flight=this.air=!1,this.recovery=this.crossing=null,this.extend(),this.notify("land")}sweep(e,t,i){let s=Pr(this.track).sweep(e,t,null,i),r=this.list[1];return Math.max(e.forward,t.forward)>r.forward-rt(r.i)*.45-6&&(s=Pr(r).sweep(e,t,s,i)),s}coastHit(){let e={x:this.x,y:this.y,forward:this.travel};for(let t=1;e.y>this.terrain&&t<=90;t++){let i=zn(this,t*.08),s=this.sweep(e,i);if(s)return s;e=i}return null}bounce(){let e=this.recovery;e.carryX=this.vx,e.carryZ=this.airForward,e.bounced=!0,e.crest=!1;let t=this.slam.normal;this.slam.side=t.x*e.cos-t.forward*e.sin,this.slam.along=t.x*e.sin+t.forward*e.cos,this.airTime=0,this.impact=.72+.75*this.slam.force,this.wash=1,this.notify("bounce")}fall(e){let t=this.recovery;this.wash*=Math.exp(-e*5);let i=zn(this,e,this.steer,this.thrust),s=this.sweep({x:this.x,y:this.y,forward:this.travel},i);if(s&&s.y>this.terrain){let a=zn(this,e*s.fraction,this.steer,this.thrust);if(!t.bounced&&Fl(this,s,a))return this.bounce();this.freeAfter=s.s+6,this.catchWater(s);return}Ff(t,e),this.x=i.x,this.y=i.y,this.travel=i.forward,this.vx=i.vx,this.vy=i.vy,this.airForward=i.airForward,this.airTime+=e,t.age+=e;let r=t.crest?Math.atan2(this.vy-17,Math.max(1.6,Math.hypot(this.vx,this.airForward)*.56)):-1.49;this.pitch+=Math.atan2(Math.sin(r-this.pitch),Math.cos(r-this.pitch))*(1-Math.exp(-e*8)),this.yaw+=Math.atan2(Math.sin(t.heading-this.yaw),Math.cos(t.heading-this.yaw))*(1-Math.exp(-e*7)),this.roll+=(-this.steer*.09-this.roll)*(1-Math.exp(-e*7)),(t.age>=.06||this.y<=this.terrain)&&(t.age=0,this.checkRecovery())}advance(e){if(!this.dead)for(this.budget+=e*iv(this.elapsed),this.elapsed+=e;this.budget>=1/120&&!this.dead;)this.budget-=1/120,this.tick(1/120)}tick(e){if(this.dead)return;this.time+=e,this.impact*=Math.exp(-e*6),this.slam&&this.time-this.slam.time>1.4&&(this.slam=null);let t=this.recovery?1:this.crossing?.6:0;if(this.rescueView+=(t-this.rescueView)*(1-Math.exp(-e*(t?12:6))),this.recovery)return this.fall(e);let i=this.track;if(this.v=rt(i.i+Se((this.s-i.s)/i.length,0,1)),this.flight){this.airTime+=e,this.vx+=(this.steer*12.5-this.vx)*e*3.1,this.airForward+=(this.v+this.thrust*7-this.airForward)*e*2,this.travel+=e*this.airForward,this.s+=e*this.airForward,this.vy-=it*e,this.y+=this.vy*e,this.x+=this.vx*e;let u=this.list[1],{lane:p}=zf(u,this.x,this.s),g=Qe(u,this.s,p),f=this.x-g.x;if(this.vy<-86&&this.s>=Vn(u,p)-2&&this.s<u.s+rt(u.i)*Cr){let b=Pr(u).sweep({x:this.x-this.vx*e,y:this.y-this.vy*e,forward:this.travel-this.airForward*e},{x:this.x,y:this.y,forward:this.travel});if(b&&Fl(this,b,this))return this.detach("Missed the slide",0),this.bounce()}let m=ws(g),v=g.y+Gn(g,f),y=Math.abs(f)<=m,x=this.s>=Vn(u,p)&&this.s<=u.s+rt(u.i)*Cr,_=Qe(u,this.s-e*this.airForward,p),M=_.y+Gn(_,this.x-this.vx*e-_.x);if(this.vy<0&&x&&y&&this.y<=v&&this.y-this.vy*e>=M-.03)this.outside=0,this.offset=f,this.y=v,this.travel=g.forward,this.vx*=.14,this.lane=p,this.flight=this.air=!1,this.impact=Se(-this.vy/34,.55,1.32),this.list.shift(),this.extend(),this.waterSpeed=this.v,this.track=i=u,this.invert=g.invert,this.notify("land");else if(this.vy<0&&(this.s>u.s+rt(u.i)*Cr||u.lanes.every(b=>{let C=Qe(u,this.s,b),R=Math.abs(C.x-this.x),w=R-ws(C);return w<=0?this.y<C.y-.68:this.y<=C.y+Gn(C,R)?!0:w>1&&this.y<C.y+C.r*.7}))){if(x&&!y&&Math.abs(f)-m<.14&&Math.abs(this.y-v)<.64){let b=.48+2*(Math.abs(f)-m),C={x:Math.sign(f)*b,y:Math.sqrt(1-b*b),forward:0};if(Fl(this,{x:this.x,y:v,forward:this.travel,normal:C},this))return this.detach("Clipped the rim",0),this.bounce()}this.detach(this.s<Vn(u,p)?"Came up short":Math.abs(f)<g.r+1?"Clipped the rim":"Missed the slide",0);return}}else{let u=Qe(i,this.s,this.lane),p=Bf(this,e,u,Ca,it);this.rateS=p/e;let g=Math.min(this.v,this.rateS*u.scale);this.s+=p;let f=Qe(i,this.s,this.lane);if(!this.crossing&&this.s>(this.freeAfter??0)&&kf(this,f,u,e,Ca,it))return this.s-=p,this.fling(u,f,e);let m=f.heading-u.heading,v=Math.atan2(Math.sin(m),Math.cos(m)),y=f.branch?f.inKnot||u.inKnot?0:(f.x-u.x)*.12*Math.cos(f.twist)*Te((this.s-i.s)/this.v,2,2.45):i.spiral?0:i.rolls?Rr(i,this.s).x-Rr(i,this.s-p).x:f.x-u.x;if(this.crossing)this.offset-=y,f=this.cross(e,f,v,g);else{let M=this.steer*this.v*(i.spiral||f.inKnot&&!f.invert?.275:.335),b=v?Math.max(10.8,Math.abs(v)/e*4.9):Math.abs(M)<.01||M*this.vx<0?15:11;this.vx+=(M-this.vx)*(1-Math.exp(-b*e)),this.vx=this.vx*Math.cos(v)-g*Math.sin(Se(v,-2.3*e,2.3*e));let C=ws(f);if(this.vx*this.offset>0){let R=Te(Math.abs(this.offset)/C,.48,.96);this.vx*=Math.exp(-e*R*(Math.abs(this.steer)>.62?20:52))}this.offset+=this.vx*e-y,Math.abs(this.offset)>C&&this.leaveRim(f)}let x=this.crossing&&this.outside>0?{x:this.x,y:this.y,forward:this.travel}:null;this.invert=f.invert,this.twist=f.twist;let _=bt(f,this.offset,this.crossing?.height??Gn(f,this.offset));if(this.x=_.x,this.y=_.y,this.travel=_.forward,x){let M=this.sweep(x,_,(b,C,R)=>b===i&&C===this.lane&&Math.abs(R-this.s)<4);if(M)return this.catchWater(M)}if(this.crossing?.missed){this.airForward=(f.forward-u.forward)/e-this.vx*Math.sin(f.heading),this.vx=this.vx*Math.cos(f.heading)+(f.x-u.x)/e,this.vy=(f.y-u.y)/e+this.crossing.up,this.detach("Over the edge",f.heading);return}this.s>=i.end&&(this.outside=0,this.crossing=null,this.takeoff())}let s=Qe(i,this.s,this.lane),r=Qe(i,Math.min(i.end,this.s+3/s.scale),this.lane),a=Math.max(.01,Math.min(3,(i.end-this.s)*s.scale)),o=s.inKnot&&s.invert>0?r.invert-.1:Se(Math.atan((r.y-s.y)/a)-.1,-1.48,.86),l=s.heading+Math.atan2(this.vx,this.v)*.64,c=-Se(this.offset,-3.6,3.6)*.1-(s.bank-s.twist)-this.steer*.075;if((s.branch||i.spiral)&&!this.flight&&(l+=Qe(i,Math.min(i.end,this.s+this.v*.235/s.scale),this.lane).heading-s.heading),s.twist&&(l*=Math.cos(this.twist)),this.flight){let u=this.list[1],p=Math.max(6,u.s-this.s+this.v*.65),g=Qe(u,Math.max(this.s,u.s+this.v*.54),zf(u,this.x).lane),f=Te(this.y-g.y,9,67);o=Se(Math.atan2(g.y-this.y-2-9*f,p+f*38),-1.42,-.14),l=Se(Math.atan2(u.x-this.x,p+f*82)*.58,-.34,.34),c=-this.vx*.018}this.surfacePitch=this.flight?0:s.pitch;let h=-1.34*Math.sin(this.surfacePitch)*Math.cos(s.twist);this.heading=s.heading,this.clearance+=(h-this.clearance)*(1-Math.exp(-e*24));let d=Math.atan2(Math.sin(o-this.pitch),Math.cos(o-this.pitch));this.wash=Math.max(this.wash*Math.exp(-e*4),this.flight?0:Se(d*1.55,0,1)),this.pitch+=d*e*(this.flight?5:12),this.yaw+=Math.atan2(Math.sin(l-this.yaw),Math.cos(l-this.yaw))*e*9,this.roll+=(c-this.roll)*e*7}};function pv(n){let e,t=1/0,i=n.recovery,s=i.bounced||i.crest?13:Math.max(25,n.v*.85),r=n.y+Math.max(0,n.vy)**2/(2*it);for(let a of n.list.slice(0,2))for(let{row:o}of Pr(a).segments){if(o.y>r||o.y<n.terrain)continue;let l=o.x-n.x,c=o.forward-n.travel,h=n.y-o.y,d=l*l+c*c;if(d+.045*h*h>t)continue;let u=Ts(o,0,1);if(u.y<.1||h*u.y-l*u.x-c*u.forward<-o.r)continue;let p=(n.vy+Math.sqrt(Math.max(0,n.vy*n.vy+2*it*h)))/it;if(p<.09)continue;let g=zn(n,p),f=Math.hypot(g.x-o.x,g.forward-o.forward);if(f>o.r+s*(p+.05))continue;let m=d+.045*h*h+f*f*.45;m<t&&(t=m,e={water:o,coast:g})}return e}var Gl=class{reset(){this.right=this.up=0,this.close=0,this.last=this.next=0,this.ride=this.focus=this.point=this.hit=null}constructor(){this.reset()}update(e,t){let i=e.recovery;this.ride!==e&&(this.reset(),this.ride=e,this.last=e.time);let s=Se(e.time-this.last,0,.1);this.last=e.time;let r=0,a=0;this.hit=null;let o=e.crossing?1:0;if(i){this.hit=e.coastHit(),!this.hit&&(e.time>=this.next||i!==this.fall)&&(this.focus=pv(e),this.next=e.time+.065),this.fall=i;let p=this.hit||this.focus?.water;if(this.point=this.hit||this.focus?.coast,p){let g=p.x-e.x,f=p.forward-e.travel,m=Math.max(4.5,e.y-p.y+1.34);o=Se((m-12)/76,0,1),o=1-o*o*(3-2*o);let v=g*i.cos-f*i.sin,y=g*i.sin+f*i.cos,x=this.hit?.42:.74;r=Se(Math.atan2(v,m)*x,-.55,.55),a=Se(Math.atan2(y,m)*x,-.38,.38)}else o=1}else this.focus=this.fall=null;let l=1-Math.exp(-s*8);this.right+=(r-this.right)*l,this.up+=(a-this.up)*l,this.close+=(o-this.close)*l;let c=Se((1-t)*2,0,1),h=81+20*c,d=86+16*c+(12+10*c)*this.close,u=e.flight?Math.min(1,e.airTime*2.1,Math.max(0,(e.list[1].s-e.s)/e.v)):0;return h+(d-h)*e.rescueView-(13-10*c)*u}};var St={};function Ra(n,e){for(let[t,i,s,r,a,o="coins",l=1]of e)St[t]={id:t,slot:n,name:i,color:s,cost:r,detail:a,currency:o,tier:l}}Ra("tube",[["float","Lifeguard","#ff5038",100,"Striped rescue ring"],["berry","Berry glaze","#fc5fa2",350,"Frosting and sprinkles"],["mint","Mint twist","#17edbc",700,"Mint and lemon stripes","coins",2],["orbit","Supernova","#9258ff",400,"Violet ring with bright studs","gems",3],["sun","Sun flare","#ffaa1e",600,"Orange ring with bright studs","gems",4]]);Ra("pet",[["duck","Ducky","#ffc82c",155,"5% more coins"],["turtle","Pebble","#45d699",325,"Wider coin reach"],["penguin","Pip","#67aeff",950,"10% more coins","coins",2],["axolotl","Lotl","#ff7099",100,"Airborne coin magnet","gems",2],["dragon","Cirrus","#a788ff",500,"25% more coins","gems",3],["whale","Cosmo","#3776fa",800,"25% more coins and wider reach","gems",4]]);Ra("skin",[["reef","Reef racer","#17daca",190,"Turquoise suit and watch"],["solar","Solar suit","#ffac23",650,"Gold suit and watch","coins",2],["alien","Stardust","#c589ff",300,"Violet suit and watch","gems",3],["arctic","Polar glow","#82dbff",650,"Ice suit and blue band","gems",4]]);Ra("room",[["rose","Sunset suite","#ff847a",240,"Warm sunset bedroom"],["lagoon","Lagoon","#2beebc",550,"Lagoon-blue bedding","coins",2],["night","Deep space","#8669ff",350,"Midnight violet bedroom","gems",3]]);Ra("boost",[["skip","Head start","#59caff",35,"Start on slide 2"],["magnet","Coin magnet","#ff6d85",25,"Wide reach for 30 seconds"],["double","Double coins","#ffbf25",15,"Twice the coins this run"],["slow","Slow motion","#67d3ff",15,"Extra time to aim in flight"],["bubble","Safety bubble","#7ef3ee",60,"One automatic rescue"],["luck","Lucky run","#9be55c",20,"Extra blue coins between lines"]]);var Zi={starter:{name:"Splash pack",detail:"Berry glaze + Ducky + 300 gems",cents:299,once:!0,gear:["berry","duck"],gems:300},twice:{name:"Permanent 2\xD7",detail:"Double pickup earnings forever",cents:499,once:!0},pass:{name:"Sunset pass",detail:"Sunset suite + 300 gems, then 75 gems per tier for 10 tiers",cents:699,once:!0,gear:["rose"],gems:300},ultimate:{name:"Sky club",detail:"Cosmo + Supernova + 2,500 gems",cents:1999,once:!0,gear:["whale","orbit"],gems:2500},...Object.fromEntries([[100,99],[600,499],[1400,999],[3500,1999]].map(([n,e])=>["gems"+n,{name:n+" gems",detail:"Spend on gear in the shop",gems:n,cents:e}]))},Yf=["Beach","Tropical","Storm","Celestial"],Ir=[1,4,10,18],Wn=(n=Date.now())=>new Date(n).toISOString().slice(0,10),Du=n=>Number(n.replaceAll("-","")),As=n=>n.slice(0,7);function Zf(n=0){return{coins:100,gems:0,keys:1,owned:[],gear:{},xp:0,petXP:{},wins:{classic:n,boosted:0},scores:[],paid:[],day:"",missions:[],landings:0,runs:0,stage:0,month:"",stars:0,revives:1,selected:"",version:1}}function Ft(n,e="Invalid action"){if(!n)throw Error(e)}function qf(n,e){n.owned.includes(e)||n.owned.push(e)}function Jf(n,e){let t={coins:0,gems:0};for(let i of Zi[e].gear||[])if(n.owned.includes(i)){let s=St[i];t[s.currency]+=s.cost}return t}function Vl(n,e){return Object.values(St).filter(t=>t.slot!=="boost"&&t.tier===e+1&&!n.owned.includes(t.id))}function Uu(n,e,t=Math.random){if(e.type==="chest"){let s=e.index;Ft(Number.isInteger(s)&&n.keys>=Ir[s],"Earn more keys in Classic");let r=Vl(n,s);Ft(r.length,"Collection complete");let a=r[Math.floor(t()*r.length)];return n.keys-=Ir[s],qf(n,a.id),a.id}if(e.type==="clear"){n.selected="";return}if(e.type==="revive"){n.revives?n.revives--:(Ft(n.coins>=75,"Need 75 coins"),n.coins-=75);return}Ft(e.type==="item"&&Object.hasOwn(St,e.id));let i=St[e.id];if(i.slot==="boost"){Ft(n.selected===i.id||n.coins>=i.cost,"Earn more coins"),n.selected=n.selected===i.id?"":i.id;return}n.owned.includes(i.id)?n.gear[i.slot]===i.id?delete n.gear[i.slot]:n.gear[i.slot]=i.id:(Ft(n[i.currency]>=i.cost,"Earn more "+i.currency),n[i.currency]-=i.cost,qf(n,i.id),n.gear[i.slot]=i.id)}function Kf(n,e=!1){let t=e?"":n.selected;t&&(Ft(n.coins>=St[t].cost,"Choose another boost"),n.coins-=St[t].cost,n.selected="");let i=n.gear.pet;return{boost:t,pet:i,level:Math.min(5,Math.floor((n.petXP[i]||0)/50)),twice:n.paid.includes("twice")}}var $f=["Pick up 5 coins","Survive 5 seconds","Survive 2s on the daily course"];function Qf(n,e,t=Wn()){let{seed:i,time:s,boosted:r,earned:a,count:o,stage:l,pet:c}=e,h=r?"boosted":"classic",d={...n},u=s>n.wins[h];u&&(n.wins[h]=s),n.scores=[...n.scores,{seed:i,time:s,board:h,day:t}].sort((v,y)=>y.time-v.time).slice(0,200),n.coins+=a+(!e.prior&&s>=2&&o?3:0),n.runs++,n.stage=Math.max(l,n.stage);let p=5+o+Math.floor(s-(e.prior||0));c&&(n.petXP[c]=(n.petXP[c]||0)+o);let g=Math.floor(n.xp/100);n.xp+=p,n.gems+=10*(Math.floor(n.xp/100)-g),n.day!==t&&(n.day=t,n.missions=[],n.landings=0),n.month!==As(t)&&(n.month=As(t),n.stars=0);let f=()=>Math.min(10,Math.floor(n.stars/40)),m=f();if(n.stars+=p,n.coins+=25*(f()-m),n.paid.includes("pass"+n.month)&&(n.gems+=75*(f()-m)),!r){[(e.baseCount??o)>=5,s>=5,i===Du(t)&&s>=2].forEach((_,M)=>{_&&!n.missions.includes(M)&&(n.missions.push(M),n.keys++,n.coins+=10,n.gems+=5)});let y=n.landings||0,x=Math.min(3-y,l);n.keys+=x,n.landings=y+x}return{board:h,record:u,coins:n.coins-d.coins,gems:n.gems-d.gems,keys:n.keys-d.keys}}function fv(){let e=gt(44),t=new Uint8Array(512*512*4),i=new Float32Array(512*512);for(let r=8;r<=256;r*=2){let a=Float32Array.from({length:r*r},e),o=(l,c)=>a[c%r*r+l%r];for(let l=0;l<512;l++)for(let c=0;c<512;c++){let h=c*r/512,d=l*r/512,u=h|0,p=d|0,g=h-u,f=d-p;g*=g*(3-2*g),f*=f*(3-2*f),i[l*512+c]+=((o(u,p)*(1-g)+o(u+1,p)*g)*(1-f)+(o(u,p+1)*(1-g)+o(u+1,p+1)*g)*f)*.4*(8/r)**.62}}for(let r=0;r<i.length;r++)t[r*4]=i[r]*255,t[r*4+1]=128+1200*(i[r]-i[(r+1)%i.length]),t[r*4+2]=128+1200*(i[r]-i[(r+512)%i.length]),t[r*4+3]=255;let s=new lr(t,512,512);return s.wrapS=s.wrapT=Qs,s.generateMipmaps=!0,s.magFilter=fi,s.minFilter=vn,s.needsUpdate=!0,s}var Hl=`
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
  // Blend by elevation, before longitude converges at the zenith.
  c=mix(c,vec3(.025,.32,.72),smoothstep(.46,1.24,y));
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
}`;function em(n){let e=new fs().load("assets/coast.png");e.wrapS=e.wrapT=tr;let t={coast:{value:e},noiseTex:{value:fv()},clock:{value:0},wash:{value:0},rescue:{value:0},bodyPoint:{value:new A(0,9999,0)},dream:{value:0},theme:{value:0}},i=new $e(new Qt(600,48,32),new lt({side:Jt,depthWrite:!1,uniforms:t,vertexShader:`varying vec3 dir;
      void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:Hl+"varying vec3 dir;void main(){gl_FragColor=vec4(sky(normalize(dir)),1.);}"}));i.renderOrder=-10,n.add(i);let s=new lt({side:_t,uniforms:t,vertexShader:`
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
    }`,fragmentShader:Hl+`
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
      if(edge>1.5){
        col=mix(col,vec3(.58,.74,.83),.64*rescue);
        alpha*=1.-rescue*mix(.98,.57,smoothstep(9.,95.,dist));
      }else if(edge<1.27)col+=rescue*gleam*.32;
      gl_FragColor=vec4(col,alpha);
    }`});return{uniforms:t,dome:i,pipe:s}}function tm(n,e=!1){return new lt({uniforms:n,defines:e?{NO_SHADOW:1}:{},vertexShader:`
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
 }`,fragmentShader:Hl+`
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
 }`})}var xn=84,mv=[2713470,5343642,2187904,5410718,3166576,4496554,7575464],gv=[16052193,15263964,13291474,14537924,15134193],vv=[15921906,2109506,7543841,14538956,16759588,3165562,3882048],Nu=A,xv=[new Lt,new Zt(.5,.5,1,12),new Qt(.5,7,5)],Cs=14868178,Wl=class{constructor(e,t,i=!0){this.index=t,this.solids=[],this.batches=[[],[],[]];let s=gt((e^Math.imul(2654435761,t))>>>0),r=-t*xn,a=gt(e^188979881),o=(a()-.5)*42,l=(a()-.5)*xn,c=g=>g[Math.floor(s()*g.length)],h=(g,f,m,v,y,x,_,M=0,b=0,C="",R=0,w=0,I=0)=>{g+=o,m+=l,this.batches[R].push({x:g,y:f,z:m,w:v,h:y,d:x,c:_,kind:M,variant:b,angle:w,tilt:I}),C&&this.solids.push({x:g,z:m,rx:v*.5,rz:x*.5,top:f+y*.5,shape:R,kind:C})},d=(g,f,m,v,y,x,_=!1)=>{let M=1+Math.floor(s()*3),b=c(mv),C=c(gv),R=s(),w=_?1:0,I=y>93&&s()<.69?3:1;for(let N=0;N<I;N++){let D=N*y/I,G=(N+1)*y/I;if(h(g,(D+G)*.5,f,m,G-D,v,b,M,R,"roof",w),h(g,G-.28,f,m+.48,.65,v+.48,C,0,0,"roof",w),x&&!_)for(let U of[-1,1]){for(let V of[-1,1])h(g+U*(m*.5-.19),(G+D)*.5,f+V*(v*.5-.19),.75,G-D,.75,C);y>42&&h(g+U*m*.5,(G+D)*.5,f,.58,G-D,1.6,C)}if(x&&y>32&&R>.49)for(let U=D+3.3;U<G-.5;U+=6.6)h(g,U,f,m+.78,.31,v+.78,C,0,0,"",w);N+1<I&&(m*=.85,v*=.84)}if(h(g,y+.08,f,m,.12,v,11974839,6,0,"roof",w),y>88&&R>.37&&(h(g,y+2.3,f,m*.78,4.5,v*.78,11057343,9,0,"crown",w),h(g,y+4.6,f,m*.8,.23,v*.8,C,0,0,"crown",w),h(g+m*.24,y+11.1,f-v*.25,.28,20,.28,15854310)),x){if(!_)for(let N of[-1,1])h(g+N*m*.5,y+.39,f,.19,.82,v,Cs,0,0,"parapet"),h(g,y+.39,f+N*v*.5,m,.82,.19,Cs,0,0,"parapet");if(R>.28&&R<.45&&!_&&m>14){h(g,y+.14,f,m*.91,.22,v*.9,7701851,8,0,"terrace");for(let N=-1;N<=1;N++)for(let D=-1;D<=1;D++){let G=g+m*.24*D,U=f+v*.24*N;h(G,y+.73,U,m*.224,.13,v*.175,2308166,0,0,"solar panel",0,0,.16),h(G,y+.74,U,.065,.17,v*.176,12895935,0,0,"",0,0,.16)}}else if(R<.26&&!_&&y<90){h(g,y+.23,f,m*.79,.25,v*.51,15724e3,0,0,"pool surround"),h(g,y+.37,f,m*.73,.06,v*.44,498618,12,0,"pool");for(let N of[-1,1])for(let D=-1;D<=1;D++)h(g+D*m*.23,y+.38,f+N*v*.34,1.85,.33,.79,16446169,0,0,"lounger")}else if(R>.79&&m>13){let N=Math.min(m,v)*.85;h(g,y+.2,f,N,.16,N,5398111,10,0,"helipad")}else{h(g-m*.2,y+1.49,f-v*.2,m*.28,2.87,v*.31,C,9,0,"plant room");for(let N=0;N<4;N++){let D=g+m*.26,G=f+v*(N*.135-.26);h(D,y+.71,G,2.65,1.16,1.6,12041664,9,0,"vent"),h(D,y+1.31,G,2.29,.072,1.21,3822178,0,0,"vent")}}y>92&&(h(g,y+2.55,f,m*.44,5,v*.5,12438735,9,0,"spire",w),h(g,y+9,f,.4,18,.4,Cs),h(g,y+20,f,.13,11,.13,11318466))}},u=(g,f,m)=>{let v=m*6.7;h(g,v*.5,f,.29,v,.29,9139288,9,0,"",1);for(let y=0;y<9;y++){let x=y*2.4+g,_=m*(.9+y*.092);h(g+Math.sin(x)*_,v+.69-y*.18,f+Math.cos(x)*_,.78*m,.32,_*2.42,[6324534,4288314,6655282,3367735][y%4],8,0,"",2,x,(y-3)*.135)}},p=(g,f)=>{let m=c(vv);h(g,.56,f,1.92,.77,4.48,m,11,0,"car"),h(g,1.17,f,1.65,.55,2.56,2112075,11,0,"car"),h(g,1.47,f,1.61,.12,2.17,m,11,0,"car");for(let v of[-1,1]){h(g+v*.59,.71,f+2.25,.56,.17,.089,12787221);for(let y of[-1,1])h(g+v*.92,.33,f+y*1.38,.19,.71,.71,1844266)}};h(0,-3.05,r,144,6,xn,10593439,6,0,"foundation"),h(0,-.16,r,144,.32,14,5068121,4,1,"cross street");for(let g of[-1,1]){let f=r+g*24.5;h(0,-.16,f,16,.32,35,5002589,4,0,"boulevard"),h(40,.015,f,64,.35,35,13816004,5,0,"pavement"),h(-40,.015,f,64,.35,35,14539471,5,0,"pavement");for(let m of[-1,1]){let v=s()<.26,y=10+s()**1.47*72;if(v){if(h(m*27,.21,f,27,.18,24,7971404,8,0,"garden"),h(m*27,.31,f,28,.08,3.2,Cs,5,0,"garden path"),i)for(let x=0;x<8;x++){let _=m*(16+x%4*7),M=f+(x<4?1:-1)*7;u(_,M,.82),h(_,.74,M,3.6,1.04,3.6,4746294,8,0,"hedge",2)}}else d(m*(25+s()*4),f,17+s()*9,17+s()*8,y,i);if(d(m*56,f,17+s()*6,19+s()*8,18+s()**2*86,i,s()>.67),i){for(let x=-1;x<2;x++)u(m*10.1,f+x*10.4,.75+.48*s()),s()>.44&&p(m*6.45,f+x*9.33);h(m*8.46,4.6,f+6,.16,9,.16,4611686),h(m*7.46,9.08,f+6,2.3,.18,.28,5464684),h(m*6.2,9.04,f+6,1.05,.27,.58,10265511),h(m*32,.66,f+g*13.7,32,.94,1.22,5075240,8,0,"hedge")}else for(let x=-1;x<2;x++)s(),s()>.44&&s()}}for(let g of[-1,1]){let f=g*(110+Math.floor(1.85+1.7*Math.sin(t*.6+g))*14),m=Math.abs(f)-72;if(t%3===0){h((72+m/2)*g,-.51,r,m,1,13,6845049,4,1,"bridge");for(let y of[-1,1]){h((72+m/2)*g,.32,r+y*6.4,m,.75,.25,Cs);for(let x of[.22,.78]){let _=g*(72+x*m);h(_,4.2,r+y*6.28,.83,9.3,.85,15920864),h(_,-2,r+y*5,2.2,3,2.2,11906466);for(let M of[-1,1]){let b=m*(M===y?.2:.16);h(_+M*b*.5,4.45,r+y*6.22,.12,Math.hypot(8.25,b),.12,Cs,0,0,"",0,Math.PI/2,-Math.atan2(M*b,8.25))}}}}if(!i)for(let y=0;y<15;y++)s();if(i)for(let y=0;y<7;y++){let x=r+(y-3)*11;h(g*69,.3,x,4.1,.31,9.4,6719559,8),u(g*69,x,.7+.39*s()),y%2===0&&h(g*74,-.93,x,8.8,.74,1.55,11834487)}if(i)for(let y=0;y<4;y++){let x=g*(85+(m-20)*s()),_=r+(y<2?-1:1)*(14+s()*22);h(x,-1.8,_,3.3,1.56,8.65,15986663),h(x,-.5,_,2.96,1.14,4.69,2838118),h(x,.16,_,3,.3,5,Cs)}if(h(f+g*485,-3.5,r,970,7,xn,12762032,5,0,"quay"),h(f+g*9,.05,r,10,.12,xn,4671819,4,0,"quayside road"),i)for(let y=-4;y<=4;y++)u(f+g*2,r+y*9,1.12);for(let y=0;y<10;y++){let x=f+g*(36+y*91);h(x,-.21,r,82,.53,15,6779513,4,1);for(let _=0;_<2;_++){let M=.5+.5*Math.sin(t*.52+y*1.85+g*1.4),b=y===0?46+(60+M*95)*s():13+(53+M*214)*s()**1.53,C=24+s()*18;d(x+s()*25-12,r+(_?1:-1)*22,C,20+s()*14,b,y<2&&i,y<3&&s()>.68)}}}}bake(e){let t=new st,i=new wt,s=new xe;return this.batches.forEach((r,a)=>{if(!r.length)return;let o=xv[a].clone(),l=new un(o,e,r.length),c=new Float32Array(r.length*2);r.forEach((h,d)=>{i.position.set(h.x,h.y,h.z),i.scale.set(h.w,h.h,h.d),i.rotation.set(h.tilt,h.angle,0,"YXZ"),i.updateMatrix(),l.setMatrixAt(d,i.matrix),l.setColorAt(d,s.setHex(h.c).convertLinearToSRGB()),c[2*d]=h.kind,c[2*d+1]=h.variant}),o.setAttribute("finish",new Ci(c,2)),t.add(l)}),this.batches=null,this.group=t,t}};function Xl(n,e,t){let i=n.track,s=Se((n.s-i.s)/i.length,0,1),r=i.y-(i.length*Ni+i.drop)*s-(395+(i.i?0:Math.max(0,i.drop-144)*(1-s)))-Math.max(0,n.s-i.end)*(n.list[1].fall/n.list[1].gap+Ni);if(t==null||n.s<e)return r;let a=Se(n.s-(e??0),0,n.cityLevel==null?1/0:1.25);return t+(r-t)*(1-Math.exp(-a/28))}var Lr=class{constructor(e,t,i,s=!1){if(this.compact=s,this.root=new st,this.rows=new Map,this.datum=-225,!e)return;this.scene=e,e.add(this.root),this.renderer=i,this.uniforms=t;let r=innerWidth<650?1024:2048;s||(this.map=new $t(r,r,{depthTexture:new cs(r,r)})),this.sun=new fn(-185,185,185,-185,1,810),this.depth=new pr,this.sunPass=new li,this.sunPass.overrideMaterial=this.depth,Object.assign(t,{shadowDepth:{value:this.map?.depthTexture??null},sunMatrix:{value:new we},texel:{value:new ee(1/r,1/r)},datum:{value:this.datum},impact:{value:new Nu(0,1e4,0)}}),this.material=tm(t,s);let a=new un(new Lt,this.material,1);a.setMatrixAt(0,new we().makeScale(3200,.1,3400)),a.setColorAt(0,new xe(42177).convertLinearToSRGB()),a.geometry.setAttribute("finish",new Ci(new Float32Array([7,0]),2)),this.water=a,e.add(a)}simplify(){this.material.dispose(),this.material=new ds({color:11977680}),this.root.traverse(e=>{e.isMesh&&(e.material=this.material)}),this.water.material=this.material,this.map?.dispose(),this.map=null}rebuildShadow(e){let t=new Nu(0,26,-e*xn-28);this.sun.position.copy(t).addScaledVector(new Nu(-.62,.91,-.38),355),this.sun.lookAt(t),this.sun.updateMatrixWorld(),this.uniforms.sunMatrix.value.multiplyMatrices(this.sun.projectionMatrix,this.sun.matrixWorldInverse),this.sunPass.add(this.root),this.root.position.y=0;let i=this.renderer.getRenderTarget();this.renderer.setRenderTarget(this.map),this.renderer.clear(),this.renderer.render(this.sunPass,this.sun),this.renderer.setRenderTarget(i),this.scene.add(this.root)}update(e){if(e.dead)return;let t=e.travel??e.s,i=Math.round(t/xn);this.datum=e.cityLevel??Xl(e,this.lastS,this.seed===e.seed?this.datum:null),this.lastS=e.s;let s=this.compact?4:6,r=this.compact?9:15,a=this.compact?3:5;if(i!==this.index||this.seed!==e.seed){for(let[o,l]of this.rows)(o<i-s||o>i+r||this.seed!==e.seed||!l.rich&&Math.abs(i-o)<=a)&&(l.group&&(this.root.remove(l.group),l.group.children.forEach(c=>{c.geometry.dispose(),c.dispose()})),this.rows.delete(o));this.seed=e.seed,this.index=i;for(let o=i-s;o<=i+r;o++){if(this.rows.has(o))continue;let l=Math.abs(o-i)<=a,c=new Wl(this.seed,o,l);c.rich=l,this.material&&this.root.add(c.bake(this.material)),this.rows.set(o,c)}this.map&&this.rebuildShadow(i)}this.renderer&&(this.root.position.y=this.datum,this.water.position.set(0,this.datum-2,-t),this.uniforms.datum.value=this.datum,this.uniforms.impact.value.set(0,1e4,0))}recoverySurface(e){let t=Math.round(e.travel/xn);if(this.index!==t||this.seed!==e.seed){this.seed!==e.seed&&this.rows.clear(),this.index=t,this.seed=e.seed;for(let i of this.rows.keys())Math.abs(i-t)>1&&this.rows.delete(i);for(let i=t-1;i<=t+1;i++)this.rows.has(i)||this.rows.set(i,{solids:new Wl(e.seed,i,!0).solids})}return this.datum=e.cityLevel,this.surface(e.x,-e.travel)}surface(e,t,i=1/0){let s=Math.round(-t/xn),r=-2+.05,a="bay";for(let o=s-1;o<=s+1;o++)for(let l of this.rows.get(o)?.solids||[])if(l.top+this.datum<=i&&l.top>r&&Math.abs(l.x-e)<=l.rx&&Math.abs(l.z-t)<=l.rz){if(l.shape){let c=(l.x-e)/l.rx,h=(l.z-t)/l.rz;if(c*c+h*h>1)continue}r=l.top,a=l.kind}return{y:r+this.datum,kind:a}}};var im={dash:[0,.035,0],bow:[0,.18,.28,.18,0],wave:[0,.22,.14,-.14,-.22,0],sweep:[-.32,-.16,0,.16,.32],bank:[.08,.24,.42,.57,.7],single:[.16],jewel:[.68]},yv=["dash","dash","bow","wave"],_v=["dash","bow","wave","sweep","bank","bank","single","jewel"],Ou=3;function nm(n,e=!1){let t=n.track,i=[],s=rt(t.i+.5);for(let r of t.lanes){let a=gt(t.seed^Math.imul(r+2,2135587861)),o=(t.length+(t.routes[r]?.arc||0))/s-.25,l=(t.i?1.5:.56)+.22*a(),c,h=Hn(t,r),d=1,u,p=(g,f,m,v,y=0)=>{let x=zl(t,r,g*s);if(y){let I=(g-u.time)*s;for(x=u.s;d<h.length;){let N=h[d-1],D=h[d],G=Math.hypot(D.x-N.x,D.y-N.y,D.forward-N.forward),U=G*(D.s-x)/(D.s-N.s);if(I<=U){x+=I*(D.s-N.s)/G;break}I-=U,x=D.s,d++}x=Math.min(x,zl(t,r,g*s))}for(;d<h.length-1&&h[d].s<x;)d++;let _=h[d-1],M=h[d],b=Math.hypot(M.x-_.x,M.y-_.y,M.forward-_.forward)/(M.s-_.s);u={s:x,time:g};let C=Qe(t,x,r),R=C.r*f,w=bt(C,R,.98+kl(R,C.r));i.push({...w,lane:r,s:x,offset:R,value:m,line:v,step:y,metric:b})};for(;l<o;){let g=!c&&!t.i,f=g?yv:_v.filter(R=>R!==c),m=f[Math.floor(a()*f.length)],v=.18+.07*a();l+v*(im[m].length-1)>o&&(m=l+2*v<=o?"dash":"single");let y=im[m],x=y.length,_=(a()<.5?-1:1)*(.9+.16*a())*(g?.64:1),M=x>1?{shape:m,size:x,hits:0}:null;for(let R=0;R<x;R++){let w=g&&R===0?0:_*y[R],I=m==="jewel"||m==="bank"&&R===x-1,N=g?.19+R*.52/(x-1):l+R*v;p(N,w,I?5:1,M,R)}let b=l+(x-1)*v,C=1.75+1.4*a();e&&b+.5*C<o&&p(b+.5*C,-.08*_,5,null),l=b+C,c=m}}return i.concat(sm(n))}function sm(n){let e=n.track,t=[],i=n.list[1],s=rt(i.i),r=gt(e.seed^1093305795),a=i.gap*(.8+.16*r()),o=a/s,l=Qe(e,e.end,n.lane);for(let c of i.lanes){let h=i.gap+i.mouths[c].hit,d=Qe(i,i.s+i.mouths[c].hit,c);t.push({s:e.end+a,forward:l.forward+a,x:l.x+(d.x-l.x)*a/h,y:l.y+(e.launch.lift-Ni*s)*o-.5*it*o*o+1,air:!0,value:25})}return t}function Fu(n,e,t){for(;n.track.i<e;)n.list.shift(),n.track=n.list[0],n.extend();let i=n.track;i.lanes.includes(t)||(t=i.lanes[0]);let s=i.s+(e?rt(e)*.86:0),r=Qe(i,s,t);Object.assign(n,{s,lane:t,x:r.x,y:r.y,travel:r.forward,heading:r.heading,yaw:r.heading,pitch:-.12,v:rt(e),vx:0,vy:0,offset:0,air:!1,flight:!1,dead:"",crossing:null,recovery:null,rescueView:0,slam:null,cityLevel:void 0,waterSpeed:rt(e),airForward:rt(e),freeAfter:0,surfacePitch:0,budget:0,roll:0,invert:0,twist:0,impact:0,outside:0,airTime:0,clearance:0})}var Pa=class{constructor(e,t={},i=()=>{}){if(this.options=t,this.notify=i,this.r=new Es(e,s=>{s!=="death"&&i(s)}),this.tape=[],this.lines=this.baseCount=this.count=this.combo=this.earned=this.raw=0,this.blocked=-1,this.bubble=t.boost==="bubble",t.resume){let{stage:s,lane:r,time:a,s:o}=t.resume;Fu(this.r,s,r),this.r.elapsed=this.r.time=a,this.blocked=o}else t.boost==="skip"&&Fu(this.r,1,0);this.coins=nm(this.r,t.boost==="luck")}get boosted(){return!!(this.options.boost||this.options.resume)}get rate(){return this.r.air&&this.options.boost==="slow"?.55:1}tick(e,t){let i=this.r;if(i.dead)return;let s=Math.round(e*127),r=Math.round(t*127);this.tape.push((s+127)*256+r+127),i.steer=s/127,i.thrust=r/127;let a=i.track,o=i.lane,l=i.s,c=i.air,h=i.x,d=i.y,u=i.offset;if(i.cityLevel??=Xl(i),i.advance(1/120),i.dead||(i.cityLevel=Xl(i,l,i.cityLevel),i.recovery&&(this.city??=new Lr,i.y<=this.city.recoverySurface(i).y+1.3&&i.die(i.recovery.reason))),i.dead){this.bubble?(this.bubble=!1,this.blocked=i.s,Fu(i,a.i,i.lane),this.notify("rescue")):this.notify("death");return}if(a!==i.track?this.coins=nm(i,this.options.boost==="luck"):o!==i.lane&&!i.flight&&(this.coins=this.coins.filter(x=>!x.air).concat(sm(i))),i.s<=this.blocked)return;let{pet:p,boost:g,twice:f,level:m=0}=this.options,v=p==="turtle"||p==="whale",y=g==="magnet"&&i.elapsed<30;for(let x of this.coins){if(x.done||x.s<=this.blocked)continue;let _=(x.s-i.s)*(x.metric??1),M=a===i.track&&l<=x.s&&x.s<=i.s&&(x.air?i.flight:!c);if(_>1.1)continue;if(_<-.8&&!M){x.lane===i.lane&&(this.combo=0),x.done=!0;continue}if(x.air?!i.flight:i.air||x.lane!==i.lane)continue;let b=M&&i.s>l?(i.s-x.s)/(i.s-l):0,C=x.air?Math.hypot(i.x+b*(h-i.x)-x.x,i.y+b*(d-i.y)+1-x.y):Math.abs(i.offset+b*(u-i.offset)-x.offset);if(C>(y?5:x.air?p==="axolotl"?6:2.2:v?1.95:1.18))continue;if(x.done=!0,x.air)for(let D of this.coins)D.air&&Math.abs(x.s-D.s)<4&&(D.done=!0);C<=(x.air?2.2:1.18)&&this.baseCount++,this.count++;let R=({duck:5,penguin:10,dragon:25,whale:25}[p]||0)+2*m,w=!!x.line&&++x.line.hits===x.line.size;w&&this.lines++,this.raw+=x.value*(++this.combo>=5?2:1)+(w?Ou:0);let I=this.earned;this.earned=Math.ceil(this.raw*(100+R)/100)*(f?2:1)*(g==="double"?2:1);let N=this.earned-I;x.line&&(x.line.credited=(x.line.credited||0)+N),this.notify("coin",x,N,w)}}result(){let{elapsed:e,seed:t,s:i,lane:s,track:r}=this.r;return{time:e,seed:t,s:i,lane:s,prior:this.options.resume?.time||0,baseCount:this.baseCount,stage:r.i,earned:this.earned,count:this.count,lines:this.lines,boosted:this.boosted,pet:this.options.pet}}};var Rs=2*Math.PI,Fi=A,Bu={1:0,5:1,25:2},Mv=[.46,.5,.57],bv=[[0,.085,0,.83,.16],[.67,.085,0,1,.22],[.697,.085,0,.82,.25],[.72,.076,0,.58,.32],[.737,.095,1,1,.92],[.751,.099,1,1,.92],[.767,.078,0,.51,.45],[.787,.078,0,.48,.35],[.817,.136,1,.77,.83],[.85,.157,1,1,.88],[.928,.157,1,1,.85],[.972,.14,1,1,.91],[1,.102,1,.93,1]],Sv=[[0,.09,0,1,.2],[.74,.09,0,.83,.3],[.83,.15,1,1,.75],[.94,.15,1,1,.75],[1,.1,1,.9,.9]];function wv(n=!0){let e=[],t=[],i=[],s=[];function r(u,p,g,f,m){return e.push(...u),t.push(...p),i.push(g,f,m),e.length/3-1}function a(u,p,g,f){f===1?s.push(u,p,g):s.push(u,g,p)}let o=n?64:20,l=Array.from({length:o},(u,p)=>[Math.cos(p*Rs/o),Math.sin(p*Rs/o)]),c=n?bv:Sv;for(let u of[1,-1]){let p=function(f,m,v){let y=f*Math.PI/5,x=(f%2?.535:1)*m;return new Fi(-Math.sin(y)*x,Math.cos(y)*x,u*v)},g=function(f,m,v,y,x,_){let M=new Fi().crossVectors(m.clone().sub(f),v.clone().sub(f)).normalize().multiplyScalar(u).toArray(),b=r(f.toArray(),M,y,x,_);r(m.toArray(),M,y,x,_),r(v.toArray(),M,y,x,_),a(b,b+1,b+2,u)};for(let f=1;f<c.length;f++){let m=c[f-1],v=c[f],y=Math.atan2(m[1]-v[1],v[0]-m[0]),x=e.length/3;for(let _ of[m,v]){let[M,b,C,R,w]=_,I=y+(C===0&&y===0?-.09*M:0);for(let[N,D]of l)r([M*N,M*D,b*u],[N*Math.sin(I),D*Math.sin(I),u*Math.cos(I)],C,R,w)}for(let _=0;_<o;_++){let M=x+_,b=x+(_+1)%o;a(M,M+o,b+o,u),m[0]&&a(M,b+o,b,u)}}for(let f=0;f<10;f++){let m=n?[[.68,.086,0,.43,.1],[.64,.093,1,.66,.64],[.6,.155,1,1,.95],[.532,.18,2,1,.72]]:[[.68,.094,0,.47,.2],[.55,.16,2,1,.8]];for(let x=0;x<m.length-1;x++){let[_,M,b,C,R]=m[x],[w,I]=m[x+1],N=p(f,_,M),D=p(f+1,_,M),G=p(f+1,w,I),U=p(f,w,I);g(N,D,G,b,C,R),g(N,G,U,b,C,R)}let[v,y]=m.at(-1);g(p(f,v,y),p(f+1,v,y),new Fi(0,0,u*.264),2,1,.57)}}let h=n?192:o;for(let u=0;u<h;u++){let p=(x,_)=>{let M=n&&x%4<2?.963:1;return new Fi(Math.cos(x*Rs/h)*M,Math.sin(x*Rs/h)*M,_)},g=p(u,-.104),f=p(u+1,-.104),m=new Fi(f.y-g.y,g.x-f.x,0).normalize().toArray(),v=n&&u%4===0?.57:.94,y=r(g.toArray(),m,1,v,.82);for(let x of[f,p(u+1,.104),p(u,.104)])r(x.toArray(),m,1,v,.82);if(a(y,y+1,y+2,1),a(y,y+2,y+3,1),n&&u%4!==2)for(let x of[1,-1]){let _=[0,0,-x],M=e.length/3;for(let b of[u,u+1]){let C=p(b,x*.102);r(C.toArray(),_,1,.72,.7),r([Math.cos(b*Rs/h),Math.sin(b*Rs/h),x*.102],_,1,.72,.7)}u%4<2&&a(M,M+1,M+3,-x),(u+1)%4<2&&a(M,M+3,M+2,-x)}}let d=new je;return d.setAttribute("position",new ye(e,3)),d.setAttribute("normal",new ye(t,3)),d.setAttribute("finish",new ye(i,3)),d.setIndex(s),d.computeBoundingSphere(),d}function jl(n,e){let t=wv(n);t.setAttribute("tier",new Ci(new Float32Array(e),1));let i=new un(t,new lt({vertexShader:`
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
    }`}),e);return i.instanceMatrix.setUsage(Al),i.frustumCulled=!1,i.count=0,i}function ku(n,e,t){let i=n.count++;n.setMatrixAt(i,e),n.geometry.attributes.tier.setX(i,Bu[t])}function Ps(n){n.count&&(n.instanceMatrix.needsUpdate=!0,n.geometry.attributes.tier&&(n.geometry.attributes.tier.needsUpdate=!0))}var Xn=n=>new Fi(n.x,n.y,-n.forward),Ia=we;function Tv(n,e){if(e.air)return{center:Xn(e),basis:new Ia().makeRotationX(-.54)};let t=Qe(n,e.s,e.lane),i=p=>Xn(bt(Qe(n,e.s+p,e.lane),e.offset)),s=i(-.05).sub(i(.05)).normalize(),r=Xn(bt(t,1,0)).sub(Xn(bt(t,0,0))),a=new Fi().crossVectors(s,r).normalize(),o=new Ia().makeBasis(new Fi().crossVectors(a,s),a,s),l=Xn(bt(t,e.offset)),c=Xn(bt(t,e.offset+.02)).sub(Xn(bt(t,e.offset-.02))),h=new Fi().crossVectors(s,c).normalize(),d=new Ia().makeBasis(new Fi().crossVectors(h,s),s.clone().negate(),h);d.setPosition(l.clone().addScaledVector(h,.09));let u=e.line?.29*Math.sin(Math.PI*e.step/(e.line.size-1)):0;return{center:l.addScaledVector(a,.98+u),basis:o,shadow:d}}function zu(n,e,t,i=!1){let s=new un(new Ri(2,2),new lt({vertexShader:e,fragmentShader:t,transparent:!0,depthWrite:!1,depthTest:!i}),n);return s.count=0,s.instanceMatrix.setUsage(Al),s.frustumCulled=!1,s.renderOrder=i?100:4,s}function Ev(){return zu(256,`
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
    }`)}function Av(){return zu(64,`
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
  }`)}function Cv(){let n=zu(36,`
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
    }`,!0);return n.geometry.setAttribute("flare",new Ci(new Float32Array(144),4)),n}var rm=[[1,.68,.04],[.11,.91,1],[1,.45,.92]],ql=class{constructor(e,t){this.near=jl(!0,64),this.far=jl(!1,256),this.shade=Av(),this.glints=Ev(),this.dot=new Fi,this.sparks=Cv(),this.frames=new WeakMap,this.events=[],this.matrix=new Ia,this.spin=new Ia,e.add(this.near,this.far,this.shade,this.glints),t.add(this.sparks),this.reduced=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches}pickup(e,t,i){let r=(this.frames.get(e)?.center.clone()||Xn(e)).project(t),a=Cl.clamp(r.x,-.76,.76),o=Cl.clamp(r.y,-.62,.62);this.events.push({x:a,y:o,t:i,tier:Bu[e.value],scale:e.line?e.line.hits===e.line.size?1.16:.68:1}),this.events.length>4&&this.events.shift()}flash(e,t){let i=this.sparks,s=i.geometry.attributes.flare;for(i.count=0;this.events.length&&e-this.events[0].t>.43;)this.events.shift();for(let r of this.events){let a=(e-r.t)/.43,o=1-(1-a)**3,l=Math.min(1,t*1.55)*(1+r.tier*.13)*r.scale,c=(d,u,p,g,f,m)=>{let v=p*Math.cos(g),y=p*Math.sin(g),x=this.matrix.set(v/t,-y/t,0,d,y,v,0,u,0,0,1,0,0,0,0,1);s.setXYZW(i.count,...m,f),i.setMatrixAt(i.count++,x)},h=rm[r.tier];if(a<.65&&c(r.x,r.y,l*(this.reduced?.18:.09+.32*o),0,-(1-a/.65),h),!this.reduced)for(let d=0;d<8;d++){let u=d*Rs/8+r.t*3.7,p=l*(.045+(.26+.14*Math.cos(17*d))*o),g=l*(.062+.03*Math.sin(d*8))*(1-a*a);c(r.x+Math.cos(u)*p/t,r.y+Math.sin(u)*p+.12*a-.22*a*a,g,u+a*1.6,1-a**3,r.tier===2?rm[d%3]:h)}}i.count&&(s.needsUpdate=!0),Ps(i)}draw(e,t,i){let{near:s,far:r,shade:a,glints:o,matrix:l,spin:c}=this;if(s.count=r.count=a.count=o.count=0,!e){this.events.length=0,this.sparks.count=0;return}this.flash(i,t.aspect);let h;for(let d of e.coins){if(d.done||d.s<=e.blocked||d.s-e.r.s>145)continue;let u=this.frames.get(d);u||(u=Tv(e.r.track,d),this.frames.set(d,u));let p=u.center.distanceToSquared(t.position);if(d.line&&h?.line===d.line&&d.step===h.step+1&&p<1296){let y=this.frames.get(h).center;for(let x=1;x<=4;x++){let _=x/5,M=this.reduced?.135:.16+.055*Math.cos(6*i-x*1.25);this.dot.lerpVectors(y,u.center,_),l.makeScale(M,M,M).setPosition(this.dot),o.setMatrixAt(o.count++,l)}}h=d;let g=p<225?s:r,f=i*2.15+d.s*.133,m=f-.37*Math.sin(2*f),v=Mv[Bu[d.value]];l.copy(u.basis).setPosition(u.center),l.multiply(c.makeTranslation(0,.045*Math.sin(i*3+d.s),0)),l.multiply(c.makeRotationY(m)),l.multiply(c.makeScale(v,v,v)),ku(g,l,d.value),u.shadow&&p<900&&(l.copy(u.shadow).multiply(c.makeScale(.64,.46,1)),a.setMatrixAt(a.count++,l))}Ps(s),Ps(r),Ps(a),Ps(o)}};var Ji=A,am=Math.PI*2,om=new Ji(1,0,0),Zl=new ei({color:399403,roughness:.24,metalness:.45}),Jl=new ei({color:16757258,roughness:.43}),Yl=new ei({color:16381926}),lm=new xa({color:14457472,specular:8873574,shininess:48}),Rv=new Qt(1,14,10),Kl=new Ji(-.55,.77,.36).normalize(),Pv=`
varying vec3 n,p;
varying vec2 st;
void main(){
 n=normalMatrix*normal;
 vec4 eye=modelViewMatrix*vec4(position,1.);
 p=eye.xyz;st=uv;
 gl_Position=projectionMatrix*eye;
}`;function cm(n){return new lt({side:_t,uniforms:{tint:{value:new xe(1,1,1)},light:{value:Kl}},vertexShader:Pv,defines:n?{FABRIC:1}:{},fragmentShader:`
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
 }`})}var Ur=cm(!1),hm=cm(!0);function Ql(n){Kl.set(-.62,.91,-.38).normalize().applyQuaternion(n.quaternion.clone().invert()),Kl.y+=.32,Kl.normalize()}function Dr(n,e,t,i=0,s=0,r=0){let a=new $e(e,t);return n.add(a),a.position.set(i,s,r),a}function $l(n,e,t,i,s,r,a,o){let l=Dr(n,Rv,e,t,i,s);return l.scale.set(r,a,o),l}function Gu(n,e,t=Ur,i=24){let s=new je,r=new Tt(new Float32Array(e*i*3),3),a=new Tt(new Float32Array(e*i*2),2),o=[];for(let c=0;c<e;c++)for(let h=0;h<i;h++){let d=c*i+h,u=c*i+(h+1)%i;a.setXY(d,h/i,c/(e-1)),c&&o.push(d-i,d,u,u,u-i,d-i)}s.setAttribute("position",r),s.setAttribute("uv",a),s.setIndex(o);let l=Dr(n,s,t);return l.frustumCulled=!1,{ring(c,h,d,u,p,g,f){for(let m=0;m<i;m++){let v=am*m/i,y=Math.cos(v),x=Math.sin(v),_=y*p,M=x*g+(f?f(y,x,v):0);r.setXYZ(c*i+m,h.x+_*d.x+M*u.x,h.y+_*d.y+M*u.y,h.z+_*d.z+M*u.z)}},finish(){r.needsUpdate=!0,s.computeVertexNormals()}}}function jn(n,e,t=1,i=Ur,s=20){let r=Gu(n,e.length,i,s),a=new Ji(0,0,1);e.forEach(([o,l,c,h=0,d=0],u)=>r.ring(u,new Ji(h*t,o,d),om,a,l,c)),r.finish()}function Iv(n){let e=new st;jn(e,[[-.092,.003,.01,0,-.028],[-.084,.026,.039,0,-.027],[-.067,.044,.061,0,-.017],[-.039,.051,.077,0,-.008],[-.014,.055,.084,0,-.002],[.008,.055,.085,0,0],[.027,.052,.079,.001,-.004],[.055,.048,.069,.002,-.007],[.084,.048,.054,.005,-.008],[.113,.054,.045,.004,-.014],[.148,.065,.041,0,-.024],[.17,.07,.038,-.003,-.026],[.188,.068,.033,-.005,-.027],[.207,.05,.023,-.012,-.027],[.213,.022,.012,-.023,-.026]],n);for(let t=0;t<5;t++){let i=new st,s=[.0185,.014,.0125,.011,.01][t],r=[.071,.07,.062,.052,.044][t];i.position.set(n*[-.054,-.021,.006,.03,.05][t],.186-.003*t,-.023),i.rotation.z=n*(.026-t*.017),e.add(i),jn(i,[[0,s,s,0,0],[.28*r,s,s,0,.001],[.5*r,s*.87,s*.85,0,.003],[.72*r,s*.98,s*.93,0,.005],[.89*r,s*.86,s*.73,0,.006],[r,.001,.002,0,.007]],1,Ur,12),$l(i,lm,0,.757*r,s*.9+.005,s*.61,.142*r,.0019).rotation.x=-.1}return e}function Lv(n){let e=new st,t=[];jn(e,[[-.055,.012,.01],[-.033,.038,.029],[.003,.041,.03],[.028,.045,.032,-.002,0],[.055,.052,.031,-.004,-.001],[.083,.055,.026,-.002,-.003],[.102,.053,.022,0,-.002],[.115,.048,.019,0,-.003],[.124,.03,.014,-.009,-.002]],n);for(let i=0;i<5;i++){let s=i===4,r=new st,a=new st,o=[.013,.0133,.012,.0104,.016][i],l=[.105,.117,.108,.085,.095][i];r.position.set(n*[-.038,-.012,.014,.037,-.037][i],[.103,.107,.104,.094,.031][i],s?-.008:-.003),e.add(r),r.add(a),jn(r,[[0,o*1.2,o*1.22],[l*.13,o*1.08,o*1.08],[l*.37,o*.91,o*.96],[l*.52,o*.99,o],[l*.64,o*.76,o*.72],[l*.68,.001,.001]],1,Ur,12),a.position.y=l*.51,jn(a,[[-o*.5,o*.8,o*.77],[0,o*.97,o],[l*.13,o*.85,o*.86],[l*.28,o*.81,o*.86],[l*.4,o*.74,o*.77],[l*.48,o*.48,o*.53],[l*.5,.001,.001]],1,Ur,12),$l(a,lm,0,l*.358,o*.78,o*.55,l*.096,.0015),t.push({joint:r,tip:a})}return e.userData.flex=(i,s)=>{t.forEach(({joint:r,tip:a},o)=>{r.rotation.z=n*(o===4?.81+s*.27:(1.5-o)*(.084+s*.165)),r.rotation.x=-(o===4?.27:.07)-i*(.43+.075*o),a.rotation.x=-.13-i*(o===4?.53:1.02)})},e}var Dv=[[0,.162,.158],[.18,.151,.152],[.4,.134,.143],[.58,.118,.126],[.74,.107,.113],[.82,.102,.105],[.9,.099,.1],[.96,.101,.103],[1,.103,.102],[1.05,.098,.095],[1.1,.091,.089],[1.17,.091,.092],[1.26,.094,.102],[1.35,.092,.103],[1.44,.083,.094],[1.56,.067,.077],[1.69,.055,.064],[1.8,.046,.056],[1.88,.045,.054],[1.93,.048,.054],[1.98,.048,.05],[2.035,.036,.04],[2.065,.01,.015]],Uv=[[0,.09,.086],[.28,.091,.092],[.58,.083,.085],[.8,.071,.078],[.94,.065,.067],[1,.063,.065],[1.1,.068,.068],[1.22,.074,.072],[1.33,.072,.07],[1.49,.063,.058],[1.63,.055,.049],[1.74,.048,.042],[1.86,.043,.035],[1.94,.042,.033],[2,.039,.03],[2.05,.018,.017]];function Nv(n,e){let t=new st;if(n.add(t),e===1){jn(t,[[-.019,.049,.045],[-.017,.052,.046],[.017,.052,.046],[.019,.049,.045]],1,Jl),jn(t,[[.009,.0524,.0465],[.012,.0524,.0465]],1,Yl);for(let i=-2;i<=2;i++)$l(t,Zl,.012*i,0,.046-.0012*i*i,.0024,.0024,.0013);$l(t,Yl,-.027,-.003,.04,.005,.005,.003)}else{jn(t,[[-.026,.048,.041],[-.021,.052,.046],[.021,.052,.046],[.026,.048,.041]],1,Zl);let i=new ei({color:6386309,metalness:.65,roughness:.29}),s=(r,a,o,l)=>{let c=Dr(t,new Zt(r,r,a,36),l,0,0,o);c.rotation.x=Math.PI/2};s(.033,.012,.047,i),s(.028,.004,.055,Zl);for(let r=0;r<12;r++){let a=am*r/12;Dr(t,new Lt(.0016,.004,.0012),r%3?Yl:Jl,Math.sin(a)*.023,Math.cos(a)*.023,.058).rotation.z=-a}Dr(t,new Lt(.002,.023,.001),Yl,.004,.006,.059).rotation.z=-.58,Dr(t,new Lt(.021,.0025,.001),Jl,-.006,.004,.059).rotation.z=-.49}return t}function La(n,e,t){let i=t?Dv:Uv,s=Gu(n,i.length),r=t?Gu(n,13,hm):Nv(n,e),a=new Ji,o=new Ji,l=new Ji,c=new Ji,h=new Ji,d=new Ji,u=new we,p=t?Iv(e):Lv(e);n.add(p);function g(f,m,v){h.subVectors(m,f).normalize(),d.subVectors(v,m).normalize();function y(x){let _=Ui(Se((x-.78)/.44,0,1));a.lerpVectors(h,d,_).normalize(),o.copy(om).addScaledVector(a,-a.x),o.lengthSq()<.001&&o.set(0,0,1),o.normalize(),l.crossVectors(o,a).normalize(),x<1?c.lerpVectors(f,m,x):c.lerpVectors(m,v,x-1)}if(i.forEach(([x,_,M],b)=>{if(y(x),t){let C=Math.exp(-(((x-1)/.098)**2)),R=Math.exp(-(((x-1.35)/.22)**2));c.addScaledVector(l,-.022*R),s.ring(b,c,o,l,_,M,(w,I)=>I>0?.019*C*I**6+.005*R*I**11:.009*R*w*e)}else s.ring(b,c,o,l,_,M)}),s.finish(),t){for(let x=0;x<3;x++){y([-.21,-.155,-.083][x]);let _=[0,.119,.17][x];r.ring(x,c,o,l,_,_)}for(let x=0;x<10;x++){let _=.64*x/9;y(_);let M=.185-_*.074+(x===8?.003:0);r.ring(x+3,c,o,l,M,M+.007,(b,C,R)=>.004*C*Math.sin(R*9+_*6))}r.finish()}else y(1.824),r.position.copy(c),r.quaternion.setFromRotationMatrix(u.makeBasis(o,a,l));p.position.copy(v)}return{fit:g,end:p}}function um(n){let e=new xe(n||16777215);Ur.uniforms.tint.value.copy(e).lerp(new xe(1,1,1),.19),hm.uniforms.tint.value.copy(e),Jl.color.set(n||16757258),Zl.color.set(n||399403)}var Fv=new Qt(1,20,14),Vu=new Map,Hu=new Map;function Yn(n,e,t,i=0,s=0,r=0){Vu.has(e)||Vu.set(e,new ei({color:e,roughness:.32}));let a=new $e(t,Vu.get(e));return a.position.set(i,s,r),n.add(a),a}function Xt(n,e,t,i,s,r,a=r,o=r){let l=Yn(n,e,Fv,t,i,s);return l.scale.set(r,a,o),l}var Da=1057868,qn=16776947,ec=16757013;function Ua(n){if(Hu.has(n))return Hu.get(n).clone();let{color:e,slot:t}=St[n],i=new st;if(Hu.set(n,i),t==="tube")for(let s=0;s<12;s++){let r=s*Math.PI/6,a=s%2?e:{berry:16757622,orbit:4601557,mint:16772179,sun:16736294}[n]||qn;if(Yn(i,a,new pn(.73,.235,24,12,Math.PI/6+.003)).rotation.set(-Math.PI/2,0,r),n==="berry"||n==="orbit"||n==="sun")for(let l=0;l<3;l++){let c=r+l*.17,h=.73+.085*Math.sin(c*29);Xt(i,[ec,qn,5177051][l],Math.sin(c)*h,.22,Math.cos(c)*h,.025,.027,.074).rotation.y=c+l}}else if(t==="pet"){let s=n==="whale",r=n==="penguin",a=n==="turtle",o=n==="duck";Xt(i,r?Da:e,0,-.12,0,.59,.55,.62),Xt(i,a?1669477:qn,0,-.24,.18,.52,.45,.5),Xt(i,r?Da:e,0,.24,.24,.65,.57,.58),(r||s)&&Xt(i,qn,0,.12,.42,.56,.43,.46);for(let l of[-1,1]){if(Xt(i,e,.55*l,-.2,0,.26,.15,.28).rotation.z=l*.5,Xt(i,Da,.25*l,.27,.778,.071,.097,.066),Xt(i,qn,.25*l-.017,.307,.835,.025),Xt(i,16745348,.39*l,.137,.689,.093,.049,.047),n==="dragon"&&(Yn(i,ec,new hr(.14,.48,12),l*.39,.81,.16).rotation.z=-l*.36),n==="axolotl")for(let c=-1;c<=1;c++)Xt(i,16724585,.68*l,.28+c*.24,.08,.27,.084,.1).rotation.z=l*c*.55;s&&(Xt(i,e,l*.13,.94,.08,.1,.24,.1).rotation.z=-l*.55),(a||r||o)&&Xt(i,a?e:ec,.22*l,-.63,.28,.2,.085,.24)}o||r?Xt(i,16744456,0,.115,.845,.206,.09,.187):Yn(i,Da,new pn(.09,.018,8,15,Math.PI),0,.145,.87).rotation.z=Math.PI}else if(t==="skin"){Yn(i,e,new pn(.53,.18,16,48)).scale.set(.86,1.19,1);for(let[r,a,o]of[[.5,.45,qn],[.435,.51,Da]])Yn(i,o,new Zt(r,r,.16,48),0,0,a).rotation.x=Math.PI/2;for(let r=0;r<12;r++)Xt(i,e,.35*Math.sin(r*.524),.35*Math.cos(r*.524),.6,.024);for(let r of[-.9,1.1])Yn(i,qn,new Lt(.046,.32,.04),.11*Math.sin(r),.11*Math.cos(r),.62).rotation.z=-r}else Xt(i,e,0,0,0,.71),Yn(i,qn,new pn(.94,.045,12,50)).rotation.x=1.25,Xt(i,ec,.65,.56,0,.14);return i.clone()}function dm(n){let e=new li,t=new fn(-1.5,1.5,1.02,-1.02,.1,15);e.add(new Pi(16775666,10799359,1.85));let i=new mn(16774370,2.1);i.position.set(-3,5,4),e.add(i),t.position.z=5;let s={};return r=>{if(s[r])return s[r];let a=new $t(240,164,{samples:4});a.texture.colorSpace=It;let o=r==="coin",l=o?jl(!0,1):Ua(r);o&&(ku(l,new we,1),Ps(l)),l.rotation.set(St[r]?.slot==="tube"?.62:.13,-.43,-.18),e.add(l);let c=n.getClearColor(new xe),h=n.getClearAlpha();n.setRenderTarget(a),n.setClearColor(0,0),n.clear(),n.render(e,t);let d=new Uint8Array(39360*4);n.readRenderTargetPixels(a,0,0,240,164,d),n.setRenderTarget(null),n.setClearColor(c,h),e.remove(l),o&&(l.geometry.dispose(),l.material.dispose(),l.dispose()),a.dispose();let u=document.createElement("canvas");u.width=240,u.height=164;let p=u.getContext("2d"),g=p.createImageData(240,164);for(let f=0;f<164;f++)g.data.set(d.subarray(960*f,960*(f+1)),960*(163-f));return p.putImageData(g,0,0),s[r]=u.toDataURL()}}var tc=class{constructor(e,t,i,s){Object.assign(this,{rider:t,room:i,crash:s}),this.coins=new ql(e,t.scene),this.ghost=new $e(new cr(.33,.85,6,16),new Yt({color:11206655,transparent:!0,opacity:.34,depthWrite:!1})),e.add(this.ghost)}wear(e){for(let t of[this.pet,this.buddy,this.tube,this.ring])t?.removeFromParent();this.pet=this.buddy=this.tube=this.ring=null,e.pet&&(this.pet=Ua(e.pet),this.pet.scale.setScalar(.16),this.rider.scene.add(this.pet),this.buddy=Ua(e.pet),this.buddy.scale.setScalar(.36),this.buddy.position.set(.87,1.44,-.62),this.room.scene.add(this.buddy)),e.tube&&(this.tube=Ua(e.tube),this.tube.scale.setScalar(.87),this.tube.position.set(0,-.7,-.084),this.rider.root.add(this.tube),this.ring=Ua(e.tube),this.crash.torso.add(this.ring)),um(St[e.skin]?.color),this.room.scene.background.set(St[e.room]?.color||599127),this.room.moon.color.set(St[e.room]?.color||7518975),this.room.duvet.color.set(St[e.room]?.color||8890838)}draw(e,t,i,s){this.ghost.visible=!!(e&&s&&!s.dead&&s.s>e.r.s+2),this.ghost.visible&&(this.ghost.position.set(s.x,s.y+.52,-s.travel),this.ghost.rotation.set(s.pitch+Math.PI/2,-s.yaw,s.roll,"YXZ")),this.coins.draw(e,t,i),e&&this.pet&&(this.pet.position.set(-Math.min(1.13,t.aspect*1.58),-.18+.07*Math.sin(4*i),-1.93),this.pet.rotation.set(.12,.48,.16*Math.cos(i*4)))}};var yn=globalThis.dreamStore,pm=yn?.base??(document.body.hasAttribute("data-cloud")?new URL("./api/",location.href).href:""),Wu=n=>{try{return localStorage.getItem(n)}catch{return null}};function Xu(n,e){try{return localStorage.setItem(n,e),!0}catch{return!1}}var fm="dream.drop.v1";function Ov(){let n=Zf(Number(Wu("dreamDropTime"))||0);document.body.hasAttribute("data-premium")&&(n.owned.push("berry","dragon","night"),n.revives=5,n.gems=200);try{return{...n,...JSON.parse(Wu(fm))}}catch{return n}}var ae={p:Ov(),online:!1,available:!1,prices:{},native:yn,token:Wu("dream.token"),saved:!0},Na,vi,_n;async function xi(n,e={},t=ae.token){let i=await fetch(pm+n,{method:"POST",headers:{"Content-Type":"application/json",...t?{Authorization:"Bearer "+t}:{}},body:JSON.stringify(e),signal:AbortSignal.timeout(15e3)});if(i.status===404)throw Error("Cloud service unavailable");let s=await i.json();return Ft(i.ok,s.error||"Cloud service unavailable"),s}function Nr(n){return n.profile&&(ae.p=n.profile),n}async function nc(n){Ft(!_n,"Retry your cloud save before switching profiles"),n&&Ft(/^[a-f0-9]{48}$/.test(n),"Invalid recovery code");let e=await xi(n?"profile":"new",{},n||null);ae.token=e.token||n,Na=null,ae.online=!0,ae.saved=Xu("dream.token",ae.token),ae.id=e.id,Nr(e),ae.prices=yn?await yn.setup(e.id).catch(()=>({})):e.prices,ae.ads=!!(yn&&e.ads&&yn.ads),vi=null}async function mm(){if(pm)try{await xi("ping",{},null),ae.available=!0,ae.token&&await nc(ae.token)}catch{ae.token&&(ae.unavailable=!0)}}async function gm(){Ft(!_n,"Retry your cloud save first"),await xi("delete",{confirm:"DELETE"}),ju()}function ju(){Ft(!_n,"Retry your cloud save before switching profiles"),Xu("dream.token",""),location.reload()}function ic(){ae.online||(ae.saved=Xu(fm,JSON.stringify(ae.p)))}async function sc(n){if(ae.online)return Nr(await xi("action",n)).prize;let e=Uu(ae.p,n);return ic(),e}async function vm(n,e,t,i){if(Ft(!_n,"Save the last run before starting"),ae.online){let r=Nr(await xi("begin",{seed:n,classic:e,race:i,revive:t?Na:null}));return Na=r.ticket,r.options}if(t)return Ft(vi&&!vi.resumed),Uu(ae.p,{type:"revive"}),ic(),{...vi.options,resume:vi,boost:vi.options.boost==="bubble"?"":vi.options.boost};let s=Kf(ae.p,e);return ic(),s}function qu(){return!!vi&&!vi.resumed&&!_n}async function rc(n,e=!1){return xi("race",{code:n,create:e})}function xm(){_n=null,vi=null}async function ym(n){if(vi={...n.result(),options:n.options,resumed:!!n.options.resume},ae.online)return _n={ticket:Na,tape:n.tape},Yu();let e=Qf(ae.p,vi);return ic(),e}async function Yu(){let n=Nr(await xi("finish",_n));return _n=null,n.summary}async function _m(n,e){if(ae.online)return(await xi("leaders",{board:n,range:e})).rows;let t=e==="all"?"":Wn(Date.now()-(e==="week"?6:0)*864e5);return ae.p.scores.filter(i=>i.board===n&&i.day>=t).slice(0,10)}async function Mm(n){if(Ft(ae.online&&ae.prices[n]),yn){let t=ae.p.gems;await yn.purchase(n);for(let i=0;i<8;i++){if(await Zu(),ae.p.gems>t||Is(n))return;await new Promise(s=>setTimeout(s,1e3))}throw Error("Waiting for store confirmation. Refresh balances shortly.")}let{url:e}=await xi("checkout",{id:n});location.assign(e)}async function Zu(){Nr(await xi("profile"))}async function bm(n,e=Na){let{nonce:t}=await xi("reward",{kind:n,ticket:e});await yn.watch(t);for(let i=0;i<12;i++){if(Nr(await xi("profile")).reward===t)return;await new Promise(r=>setTimeout(r,1e3))}throw Error("Waiting for ad confirmation. Refresh your profile shortly.")}function Is(n){return ae.p.paid.includes(n==="pass"?n+As(Wn()):n)}var at=n=>document.querySelector(n),Oi=at("#panel"),Fa=at("#page"),Tm;function jt(n){clearTimeout(Tm);let e=at("#toast");Oi.open?Oi.append(e):at("#game").append(e),e.hidden=!1,e.textContent=n,Tm=setTimeout(()=>e.hidden=!0,2800)}function Ot(n,e="coins"){return'<span class="cash">'+(e==="coins"?'<i class="coin" aria-hidden="true"></i>':e==="keys"?'<svg class="keys"><use href="#key"/></svg>':'<i class="gem"></i>')+n.toLocaleString("en-US")+"</span>"}function et(n,e,t="chip",i=!1){return'<button class="'+t+'" data-action="'+e+'" '+(i?"disabled":"")+">"+n+"</button>"}var zv=["Shop","Locker","Boosts","Chests","Daily","Records","Profile"],Gv=["All","Tubes","Pets","Skins","Rooms"];function Em(n,e,t){let i=dm(n);document.documentElement.style.setProperty("--mint","url("+i("coin")+")");let s="Shop",r="All",a="classic",o="all",l=!1,c=0,h="",d="",u="",p=!1,g;function f(){let w=ae.p;at("#balance").innerHTML=at("#wallet").innerHTML=Ot(w.coins)+Ot(w.gems,"gems")+Ot(w.keys,"keys"),at("#best").textContent=t(w.wins.classic),at("#boost").hidden=!w.selected,at("#boost").textContent=w.selected?St[w.selected].name+" \xB7 "+St[w.selected].cost+" coins \xD7":"",at("#dock [data-tab=Chests]").dataset.ready=Ir.some((I,N)=>I<=w.keys&&Vl(w,N).length)?"yes":"no",ae.saved||jt("Storage unavailable. Changes last until you leave.")}function m(w){s=w,r="All",u=h=d="",p=!1,Oi.open||Oi.showModal(),M(),Fa.scrollTop=0}at("#close").onclick=()=>Oi.close(),Oi.onclose=()=>{clearTimeout(g),c++,at("#toast").hidden=!0,at("#game").append(at("#toast"))},at("#wallet").onclick=()=>m("Shop"),at("#boost").onclick=()=>R("clear"),document.querySelectorAll("[data-tab]").forEach(w=>w.onclick=()=>m(w.dataset.tab));function v(){return ae.online&&Object.keys(Zi).some(w=>ae.prices[w])}function y(w){let I=Zi[w],N=ae.p,D=I.detail;if(w==="pass"){let G=As(Wn()),U=N.month===G?Math.min(10,Math.floor(N.stars/40)):0,V=new Date(G+"-01T00:00Z").toLocaleDateString("en-US",{month:"long",year:"numeric",timeZone:"UTC"});D+=" \xB7 "+V+" UTC only. No renewal."+(U?" Includes "+U*75+" gems for completed tiers.":"")}if(!Is(w)){let G=Jf(N,w);for(let U of["coins","gems"])G[U]&&(D+=" \xB7 Get "+G[U].toLocaleString("en-US")+" "+U+" for gear you already own.")}return D}function x(){let w=Object.keys(Zi).filter(U=>ae.prices[U]),I=w.filter(U=>Zi[U].once),N=w.filter(U=>!Zi[U].once),D=U=>et(Is(U)?"Owned":ae.prices[U],"buy/"+U,"pay",Is(U)),G="<p>Optional purchases for your cloud profile. "+et("Earn gems in Daily","tab/Daily","earnLink")+"</p>";if(I.length){G+='<div class="offers">';for(let U of I){let V=Zi[U],W=V.gear?V.gear.map(J=>'<img alt="" src="'+i(J)+'">').join(""):'<i class="coin"></i><b>2\xD7</b>';G+='<article class="offer '+U+'"><div class="showcase">'+W+"</div><div><strong>"+V.name+"</strong><p>"+y(U)+"</p>"+D(U)+"</div></article>"}G+="</div>"}if(N.length){G+='<h3>Dream gems</h3><p>Choose gear directly in the shop. Chest keys come from play.</p><div class="refills">';for(let U of N)G+='<div class="line">'+Ot(Zi[U].gems,"gems")+D(U)+"</div>";G+="</div>"}return G}function _(w){let I=ae.p,N=I.owned.includes(w.id),D=w.slot==="boost"?I.selected===w.id:I.gear[w.slot]===w.id,G=w.slot==="pet"&&N?" \xB7 Lv "+(1+Math.min(5,Math.floor((I.petXP[w.id]||0)/50))):"",U=Ot(w.cost,w.currency),V=D?N?"Equipped \u2713":"Cancel boost":N?"Equip":w.slot==="boost"?U:d===w.id?"Buy "+U:U,W=w.slot==="boost"?'<div class="power">'+{skip:"\xBB",bubble:"\u25CE",magnet:"\u222A",double:"2\xD7",slow:"\u25F7",luck:"\u2726"}[w.id]+"</div>":'<img alt="" src="'+i(w.id)+'">';if(u===w.id&&!N&&I[w.currency]<w.cost){let J=w.cost-I[w.currency];return'<article style="--c:'+w.color+'"><div class="art">'+W+"</div><strong>"+w.name+"</strong><p>Need "+J+" more "+w.currency+'</p><div class="getMore">'+et("Daily","tab/Daily")+(w.currency==="gems"&&v()?et("Packs","tab/Packs","pay"):"")+et("Back","back","earnLink")+"</div></article>"}return'<article style="--c:'+w.color+'"><div class="art">'+W+"</div><strong>"+w.name+"</strong><p>"+w.detail+G+"</p>"+et(V,"item/"+w.id,D?"selected":N?"chip":"pay")+"</article>"}function M(){clearTimeout(g);let w=++c;f();let I=ae.p,N=Wn(),D=As(N);at("#bar strong").textContent=s;let G=zv.slice();v()&&G.splice(1,0,"Packs"),at("#tabs").innerHTML=G.map(V=>et(V,"tab/"+V,V===s?"current":"")).join(""),at("#tabs .current").scrollIntoView({block:"nearest",inline:"nearest"});let U="";if(["Shop","Locker","Boosts"].includes(s)){let V=s==="Boosts";V?U="<p>Choose one boost. Coins are spent when the next regular run starts. Daily runs stay Classic.</p>":U='<div class="filters">'+Gv.map(J=>et(J,"filter/"+J,r===J?"selected":"chip")).join("")+"</div>";let W=Object.values(St).filter(J=>V?J.slot==="boost":J.slot!=="boost"&&(s==="Shop"||I.owned.includes(J.id))&&(r==="All"||r.toLowerCase()===J.slot+"s")).map(_);U+='<div class="cards">'+W.join("")+"</div>",W.length||(U+="<p>Open a chest or visit the shop to collect your first item.</p>"+et("Open chests","tab/Chests")),s==="Shop"&&(U+="<p>Earn 10 gems every 100 XP and 5 gems per daily challenge. "+et("View rewards","tab/Daily","earnLink")+"</p>")}else if(s==="Packs")U=x();else if(s==="Chests")if(h)U='<div class="reveal"><small>NEW IN YOUR LOCKER</small><img src="'+i(h)+'"><h3>'+St[h].name+"</h3>"+et("Equip now","item/"+h,"pay")+et("Back to chests","tab/Chests")+"</div>";else{U="<p>Each chest has its own collection. Get one new item with equal odds among those listed. Earn keys from Classic challenges and your first "+3+" Classic landings each day.</p>";for(let[V,W]of Yf.entries()){let J=Vl(I,V);U+='<div class="line"><div><strong>'+W+"</strong><details><summary>"+J.length+" items left</summary><p>"+J.map(K=>K.name).join(" \xB7 ")+"</p></details></div>"+et(J.length?"Open "+Ot(Ir[V],"keys"):"Complete","open/"+V,"pay",!J.length||Ir[V]>I.keys)+"</div>"}U+=et("Earn keys","tab/Daily")}else if(s==="Daily"){U='<div class="feature"><small>DAILY DROP \xB7 '+N+" UTC</small><h3>One course for everyone</h3>"+et("Play Classic","daily","pay")+"</div><h3>Ride rewards</h3><p>Finish a full coin line for +"+Ou+" coins. Keep a streak going for 2\xD7 from the fifth pickup. Collect a coin and ride for 2 seconds for +"+3+" coins once per run.</p><h3>Classic challenges</h3>",ae.online?U+='<p>Invite up to 19 friends. The longest survivor wins. Everyone starts after 30 seconds.</p><div class="line">'+et("Host heat","host")+'<input placeholder="Room code" id="room" maxlength="6">'+et("Join","join")+'</div><div id="raceBox"></div>':ae.available&&(U+=et("Cloud profile for multiplayer","tab/Profile")),$f.forEach((J,K)=>U+='<div class="line">'+J+(I.day===N&&I.missions.includes(K)?"<b>Done \u2713</b>":"<div>"+Ot(10)+" "+Ot(1,"keys")+" "+Ot(5,"gems")+"</div>")+"</div>");let V=I.day===N&&I.landings||0;U+='<div class="line">Classic landings \xB7 '+V+" / "+3+"<b>"+Ot(1,"keys")+" each</b></div><p>"+I.xp+" XP \xB7 "+(100-I.xp%100)+" XP until your next 10 gems</p>";let W=I.month===D?I.stars:0;U+="<h3>Sunset season \xB7 "+D+'</h3><progress value="'+Math.min(400,W)+'" max="400"></progress><p>'+Math.min(400,W)+" / 400 XP \xB7 Every 40 XP earns 25 coins"+(Is("pass")?" and "+75+" gems":"")+".</p>"}else s==="Records"?(U='<div class="filters">'+["classic","boosted"].map(V=>et(V,"board/"+V,V===a?"selected":"chip")).join("")+'</div><div class="filters">'+["today","week","all"].map((V,W)=>et(["Today","7 days","All time"][W],"range/"+V,V===o?"selected":"chip")).join("")+"</div><h3>"+(ae.online?"Global":"Personal")+' top 10</h3><div id="scores">Loading\u2026</div>',_m(a,o).then(V=>{w===c&&(at("#scores").innerHTML=V.map((W,J)=>'<div class="line">#'+(J+1)+" "+(W.name||W.day)+"<b>"+t(W.time)+"</b>"+et("Race","race/"+W.seed)+"</div>").join("")||"<p>Finish a run to set a record.</p>")}).catch(()=>jt("Could not load scores"))):(U="<h3>Level "+(1+Math.floor(I.xp/100))+'</h3><progress max="100" value="'+I.xp%100+'"></progress><p>'+I.xp+" XP \xB7 "+I.runs+" runs \xB7 Slide "+(1+I.stage)+" reached</p><h3>"+(ae.online?"Cloud profile \xB7 "+ae.id.slice(0,6):"Device profile")+"</h3>",ae.online?(ae.ads&&(U+=et("Ad privacy options","privacy")),U+="<p>Your private recovery code opens this profile on another device. Keep it secret.</p>"+et(p?"Hide code":"Show recovery code","reveal")+(p?'<input readonly value="'+ae.token+'">':"")+et("Refresh balances","refresh")+(ae.native?et("Restore purchases","restore"):"")+et("Switch to device profile","logout")+et("Delete cloud profile","delete")):ae.available?U+="<p>Cloud profiles start separately. Your device progress stays here.</p>"+et("Create cloud profile","new")+'<input id="code" autocomplete="off" type="password" placeholder="Private recovery code">'+et("Load cloud profile","login"):U+="<p>Progress is saved in this browser. Cloud sync is offline.</p>",U+="<h3>Crash clips</h3><p>Save the last ten seconds of play. Only the game canvas is captured.</p>"+et(ae.record?"Recording on":"Recording off","clip"));Fa.innerHTML=U}function b(w){return!Is(w)&&ae.prices[w]&&window.confirm("Purchase "+Zi[w].name+" for "+ae.prices[w]+`?

`+y(w))}async function C(w,I,N){let D=await rc(w,I);if(c!==N||!Oi.open)return;let G=Math.ceil(D.wait/1e3);if(G<=0)return D.rows.length<2?(jt("No other riders joined"),M()):(Oi.close(),e(!1,D.seed,!1,D.code));at("#raceBox").textContent="Code "+D.code+" \xB7 "+D.rows.length+"/20 riders \xB7 Starts in "+G+"s",g=setTimeout(()=>C(D.code,!1,N).catch(U=>jt(U.message)),Math.min(1e3,D.wait))}async function R(w){if(l)return;let[I,N]=w.split("/");l=!0;try{if(I==="privacy"&&await ae.native.privacy(),I==="host"||I==="join")return clearTimeout(g),await C(I==="host"?"":at("#room").value.trim().toUpperCase(),I==="host",++c);if(I==="tab")return m(N);if((I==="filter"||I==="back")&&(u=d="",I==="filter"&&(r=N,Fa.scrollTop=0)),I==="board"&&(a=N),I==="range"&&(o=N),I==="clip"){ae.record=!ae.record;try{localStorage.setItem("dream.clip",ae.record?"on":"off")}catch{}}if(I==="daily"||I==="race")return Oi.close(),e(!1,I==="daily"?Du(Wn()):Number(N));if(I==="item"){let D=St[N];if(!ae.p.owned.includes(N)&&D.slot!=="boost"&&d!==N){if(ae.p[D.currency]<D.cost){d="",u=N,M(),Fa.querySelector(".getMore")?.scrollIntoView({block:"nearest"});return}u="",d=N,M();return}await sc({type:I,id:N}),u=h=d="",jt(D.slot==="boost"?ae.p.selected?"Boost ready for next run":"Boost removed":ae.p.gear[D.slot]===N?D.name+" equipped":"Unequipped")}if(I==="open"&&(h=await sc({type:"chest",index:Number(N)}),Fa.scrollTop=0),I==="clear"&&await sc({type:I}),I==="new"&&await nc(),I==="login"){let D=at("#code").value.trim();if(!D)throw Error("Enter a recovery code");await nc(D)}if(I==="reveal"&&(p=!p),I==="delete"&&window.prompt("Permanently delete your Dream Drop cloud profile, inventory, wallet and scores? Store receipts are retained separately. Type DELETE to confirm.")==="DELETE")return await gm();if(I==="logout"&&window.confirm("Saved your private recovery code? Without it you cannot return to this cloud profile."))return ju();(I==="login"||I==="new")&&(at("#continue").hidden=at("#adContinue").hidden=at("#adDouble").hidden=!0),I==="buy"&&b(N)&&await Mm(N),I==="restore"&&await ae.native.restore(),(I==="refresh"||I==="restore")&&await Zu(),Oi.open?M():f()}catch(D){jt(D.message)}finally{l=!1}}return Oi.addEventListener("click",w=>{let I=w.target.closest("button")?.dataset.action;I&&R(I)}),f}var ac=class{constructor(){this.canvas=document.createElement("canvas"),this.canvas.width=360,this.canvas.height=640,this.ctx=this.canvas.getContext("2d",{alpha:!1}),this.frames=[]}reset(){this.frames=[],this.next=0}capture(e,t,i){if(!globalThis.MediaRecorder||!this.canvas.captureStream||t<this.next)return;this.next=t+1/12;let s=this.ctx,r=e.width,a=e.height,o=Math.max(360/r,640/a);s.drawImage(e,(360-r*o)*.5,(640-a*o)*.5,r*o,a*o),s.save(),s.font="26px Anton",s.textAlign="center",s.lineWidth=5,s.strokeStyle="#09275a";for(let[l,c,h]of[["DREAM DROP",52,"#ffdf18"],[i,595,"white"]])s.strokeText(l,180,c),s.fillStyle=h,s.fillText(l,180,c);s.restore(),this.frames.push(this.canvas.toDataURL("image/jpeg",.79)),this.frames.length>120&&this.frames.shift()}async export(){let e=this.canvas.captureStream(24);try{let t=new MediaRecorder(e),i=[],s=new Promise((l,c)=>{t.onstop=l,t.onerror=c});t.ondataavailable=l=>i.push(l.data);let r=new Image;t.start();for(let l of this.frames)r.src=l,await r.decode(),this.ctx.drawImage(r,0,0),await new Promise(c=>setTimeout(c,83));t.stop(),await s;let a=new File(i,["DreamDrop.",t.mimeType.includes("mp4")?"mp4":"webm"].join(""),{type:t.mimeType.split(";")[0]}),o=document.createElement("a");return o.href=URL.createObjectURL(a),o.download=a.name,o.click(),setTimeout(()=>URL.revokeObjectURL(o.href),6e4),a}finally{e.getTracks().forEach(t=>t.stop())}}};var Ct=A,Ju=new Ct(0,1,0),Oa=new Ct,Ku=new Ct,Am=(n,e,t)=>n*1048576+e*1024+t,$u=class{constructor(e,t){this.grid=new Map;for(let i of e.chunks.values()){let{points:s,rows:r}=i.userData.surface;for(let{start:a,steps:o}of r){let l;for(let c=0;c<=o;c++){let h=a+112*c;if(Math.abs(s.getZ(h+22)-t.z)>74||Math.abs(s.getX(h+22)-t.x)>54||s.getY(h+22)>t.y+16){l=null;continue}let d=[];for(let u=0;u<=44;u+=4)d.push(new Ct().fromBufferAttribute(s,h+u));if(l)for(let u=1;u<d.length;u++)this.add(l[u-1],l[u],d[u]),this.add(l[u-1],d[u],d[u-1]);l=d}}}}add(e,t,i){let s=new Kt(e,t,i),r=e.clone().min(t).min(i).addScalar(-.36).divideScalar(2).floor(),a=e.clone().max(t).max(i).addScalar(.36).divideScalar(2).floor();for(let o=r.x;o<=a.x;o++)for(let l=r.y;l<=a.y;l++)for(let c=r.z;c<=a.z;c++){let h=Am(o,l,c);this.grid.has(h)||this.grid.set(h,[]),this.grid.get(h).push(s)}}collide(e){let t=e.p,i=this.grid.get(Am(Math.floor(t.x/2),Math.floor(t.y/2),Math.floor(t.z/2)));if(!i)return;let s=e.radius+.055,r=s*s;for(let a of i){a.closestPointToPoint(t,Ku);let o=t.distanceToSquared(Ku);o<r&&o>1e-12&&(r=o,e.normal.subVectors(t,Ku).normalize())}r<s*s&&(t.addScaledVector(e.normal,s-Math.sqrt(r)),e.hit="slide")}},Vv=new Qt(1,22,15),oc=n=>new ei({color:n,roughness:.52});function Ki(n,e,t,i,s,r=0,a=0,o=0){let l=new $e(Vv,e);return l.scale.set(t,i,s),l.position.set(r,a,o),n.add(l),l}var lc=class{constructor(e,t,i){this.city=e,this.world=i,this.root=new st,t.add(this.root),this.hide(),this.joints=[],this.links=[],this.limbs=[];let s=(g,f,m,v,y=1)=>{let _={home:new Ct(g,f,m),p:new Ct,last:new Ct,v:new Ct,normal:new Ct,radius:v,inv:1/y};return this.joints.push(_),_},r=(g,f,m,v)=>{let y=g.home.distanceTo(f.home);this.links.push({a:g,b:f,lo:m??y,hi:v??y})},a=this.hip=s(0,0,0,.21,3),o=this.chest=s(0,.51,.12,.234,3),l=this.head=s(0,.89,.105,.206,1.5),c=[a,o];for(let g of[-1,1]){let f=s(.265*g,.57,.12,.122,1.35),m=s(.158*g,0,0,.136,1.6);c.push(m,f);let v=s(.51*g,.41,-.19,.087),y=s(.65*g,.63,-.54,.095),x=s(.226*g,.16,-.53,.128,1.2),_=s(.28*g,.035,-1.102,.109);for(let[M,b,C,R]of[[m,x,_,!0],[f,v,y,!1]])r(M,b),r(b,C),r(M,C,R?.38:.24,R?1.13:.85),this.limbs.push({a:M,b,c:C,leg:R,side:g,...La(this.root,g,R)});r(l,f,.34,.5),r(o,x,.44,1.06),r(a,v,.32,1.02)}for(let g=0;g<c.length;g++)for(let f=0;f<g;f++)r(c[g],c[f]);r(o,l),r(a,l,.78,.94),r(this.limbs[0].b,this.limbs[2].b,.24,1.08),this.torso=new st,this.root.add(this.torso);let h=oc(796745),d=oc(16734233),u=oc(316380),p=oc(13404002);Ki(this.torso,h,.329,.206,.206),Ki(this.torso,d,.304,.376,.197,0,.37),Ki(this.torso,h,.302,.052,.2,0,.28),Ki(this.torso,h,.293,.05,.198,0,.47),Ki(this.torso,p,.102,.21,.105,0,.697),this.face=new st,this.root.add(this.face),Ki(this.face,p,.176,.211,.178),Ki(this.face,u,.194,.158,.2,0,.087,.012),Ki(this.face,h,.196,.047,.206,0,.021,0);for(let g of[-1,1])Ki(this.face,u,.083,.056,.036,g*.08,.018,-.17);Ki(this.face,h,.047,.043,.012,0,-.1,-.158),this.rig=c,this.cameraPos=new Ct}hide(){this.root.visible=!1,this.world.uniforms?.bodyPoint.value.set(0,9999,0)}begin(e){this.t=0,this.contact=-1,this.done=!1,this.flash=0,this.floorHit="",this.root.visible=!0;let t=new Ct(e.x,e.y+.44,-e.travel);this.surfaces=new $u(this.world,t),this.ceiling=this.city.datum;for(let r of this.city.rows?.values()??[])for(let a of r.solids)this.ceiling=Math.max(this.ceiling,this.city.datum+a.top);this.sign=Math.sign(e.x-e.list[1].x||e.vx||1),this.cameraPos.copy(t).add(new Ct(this.sign*1.6,2.68,2.55));let i=new Ct(-6.8,this.sign*3.8,7.2*this.sign),s=new Ct(e.vx,e.vy,-e.airForward).clampLength(0,90);for(let r of this.joints)r.p.copy(r.home).applyAxisAngle(Ju,-e.yaw),r.v.crossVectors(i,r.p).add(s),r.p.add(t),r.hit="";this.surface="",this.cooldown=0,this.lastHit=-1,this.pose()}substep(e,t){let i=this.city.datum;for(let r of this.joints)r.last.copy(r.p),r.v.y-=(this.contact<0?65+Math.min(140,this.t*145):24)*e,r.v.multiplyScalar(Math.exp(-e*.15)),r.p.addScaledVector(r.v,e),r.hit="";for(let r of this.joints)r.ground=r.p.y>this.ceiling+1?null:this.city.surface(r.p.x,r.p.z);for(let r=0;r<8;r++){for(let{a,b:o,lo:l,hi:c}of this.links){Oa.subVectors(o.p,a.p);let h=Oa.length();h<1e-7||h>=l&&h<=c||(Oa.multiplyScalar((h-Se(h,l,c))/(h*(a.inv+o.inv))),a.p.addScaledVector(Oa,a.inv),o.p.addScaledVector(Oa,-o.inv))}if(!(r!==2&&r!==5))for(let a of this.joints){if(this.surfaces.collide(a),!a.ground)continue;let o=a.ground;if(a.p.y<=o.y+a.radius){if(o.y>a.last.y+.26&&(this.city.surface(a.last.x,a.last.z).y<=a.last.y+.26&&(a.p.x=a.last.x,a.p.z=a.last.z,a.normal.set(-a.v.x,0,-a.v.z).normalize(),a.hit=o.kind),o=this.city.surface(a.p.x,a.p.z,a.last.y+.26),a.p.y>o.y+a.radius))continue;a.p.y=o.y+a.radius,a.normal.copy(Ju),this.floorHit=o.kind,this.done=!0,a.hit=o.kind}}}let s=0;for(let r of this.joints){let a=-r.v.dot(r.normal);r.v.subVectors(r.p,r.last).divideScalar(e),r.hit&&(this.lastHit=this.t,s=Math.max(s,a),this.contact<0&&(this.contact=0,this.surface||=r.hit,this.city.uniforms?.impact.value.set(r.p.x,r.p.y-i,r.p.z)),a>3&&this.cooldown<=0&&(t.event("bounce",Math.min(1,a/22)),this.cooldown=.115,this.flash=Math.min(.42,a/80)),r.v.addScaledVector(r.normal,-r.v.dot(r.normal)),r.v.multiplyScalar(a>2?.61:Math.exp(-e*10)),a>.9&&r.v.addScaledVector(r.normal,Math.min(6,a*.31))),r.v.clampLength(0,112)}if(s>19){let r=Math.sqrt(16/s);for(let a of this.joints)a.v.multiplyScalar(r)}}step(e,t,i){this.t+=t,this.cooldown-=t,this.flash*=Math.exp(-t*13),this.contact>=0&&(this.contact+=t);let s=Math.max(2,Math.ceil(this.hip.v.length()*t/(this.hip.p.y<this.city.datum+178?.19:.089)));for(let o=0;o<s;o++)if(this.substep(t/s,i),this.done)return;this.pose(),this.world.uniforms?.bodyPoint.value.copy(this.hip.p);let r=this.chest.p,a=r.clone().add(new Ct(this.sign*1.56,2.4,2.25));if(this.cameraPos.lerp(a,1-Math.exp(-t*13)),this.cameraPos.y=Math.max(this.cameraPos.y,r.y+1.75),this.contact>0&&this.t-this.lastHit>.36&&this.hip.v.y<-7&&(this.contact=-1),this.contact>.72&&this.t-this.lastHit<.1){for(let o of this.joints)o.v.x+=22*this.sign,o.v.y+=17;this.contact=-1}}pose(){let e=new Ct().subVectors(this.chest.p,this.hip.p).normalize(),t=new Ct().subVectors(this.rig[5].p,this.rig[3].p).normalize(),i=new Ct().crossVectors(t,e).normalize();t.crossVectors(e,i),this.torso.position.copy(this.hip.p),this.torso.quaternion.setFromRotationMatrix(new we().makeBasis(t,e,i)),this.face.quaternion.copy(this.torso.quaternion),this.face.position.copy(this.head.p);for(let s of this.limbs){s.fit(s.a.p,s.b.p,s.c.p);let r=new Ct().subVectors(s.c.p,s.b.p).normalize();s.leg&&r.addScaledVector(e,1.4).normalize(),s.end.quaternion.setFromUnitVectors(Ju,r),s.leg||s.end.userData.flex(.3,.82)}}frame(e){e.position.copy(this.cameraPos),e.lookAt(this.chest.p),Ql(e)}};var ti=A,Ba=class{constructor(e){this.p=e.clone(),this.v=new ti}step(e,t,i,s){this.v.addScaledVector(e.clone().sub(this.p),s*i).addScaledVector(t,s),this.v.multiplyScalar(Math.exp(-Math.sqrt(i)*1.18*s)),this.p.addScaledVector(this.v,s)}constrain(e,t){this.p.sub(e).normalize().multiplyScalar(t).add(e)}};function Hv(n,e){let t=new ti(.19*e,-.7,-.09),i=new Ba(new ti(.26*e,-.61,-.7)),s=new Ba(new ti(.3*e,-.77,-1.29)),r=new Ba(new ti(.82*e,-.62,-.43)),a=La(n,e,!0),o=La(n,e,!1),l=a.end,c=o.end,h=new ti,d=new ti(.29*e,-.41,.05),u=0,p=null;return(g,f,m,v,y)=>{if(m.time<=g){i.p.set(.26*e,-.61,-.7),s.p.set(.3*e,-.77,-1.29),r.p.set(.82*e,-.62,-.43);for(let ce of[i,s,r])ce.v.set(0,0,0);u=0}let x=m.slam,_=x?m.time-x.time:0,M=x?x.force*Math.exp(-2.9*_):0,b=x?Se(x.side*1.7+.38*x.along,-1,1):0,C=b<0?-1:1;if(x&&x!==p){let ce=x.force;i.v.addScaledVector(new ti(e*.95-b,e===C?4.2:1.1,1.15),ce),s.v.addScaledVector(new ti(e*1.25-b*1.8,e===C?6.9:1.8,1.8),ce),r.v.addScaledVector(new ti(e*1.55-b,e===C?-4.8:5.5,-1.1),ce)}p=x;let R=M*Math.sin(_*13)*e*C,w=m.air,I=v?1:w?.48+M*.42:0,N=m.impact,D=f*(v?11:6)+e*1.46,G=Se(m.roll,-.52,.52),U=Math.sin(m.pitch),V=new ti(-Se(m.vx,-7,7)*.96+G*13,N*(x?10:36+e*13*Math.sin(3*f))+I*11*Math.sin(D)+R*18,I*Math.cos(D)*14),W=v?23:w?54-22*M:128;i.step(new ti(e*(.22+.1*I+.08*M),-.63-.12*m.rescueView+.245*I+.017*Math.sin(D)+e*.058*G-.045*U,-.69),V,W,g),i.constrain(t,.63),s.step(new ti(e*(.235+I*.23+.14*M),-.822-.17*m.rescueView+.29*I+.02*Math.cos(D)+e*.09*G-.078*U,-1.26),V.multiplyScalar(1.45),W,g),s.constrain(i.p,.606),a.fit(t,i.p,s.p),l.rotation.set(-.34+Math.sin(D)*(.05+.57*I)+G*e*.18+R*.68,e*.15,-e*(.21+I*.35));let J=Se(-e*G*1.25+Math.max(0,-U-.5)*.52,0,.69),K=Se(.06+J+I*1.22+N*.34,.02,1);u+=(K-u)*(1-Math.exp(-g*17)),V.y-=R*51,r.step(new ti(e*(.55+.22*u-(.15+.175*u)*y),-.8+u*1.07+.044*Math.sin(D),-.52-.38*u-.24*y),V.multiplyScalar(.7),W*1.6,g),r.constrain(d,1.04),h.lerpVectors(d,r.p,.42),h.x+=e*(.18-.05*u),h.y-=.13+.065*u,h.z+=.057,o.fit(d,h,r.p),c.rotation.set(-1.2+.58*u+.34*I*Math.cos(D),-e*.31,e*(.21+.22*Math.sin(D)*I)+.8*R),c.userData.flex(Se(.48-.31*u+.21*I*Math.cos(D),.08,.87),.2+.74*u)}}var cc=class{constructor(){this.rescue=0,this.scene=new li,this.cam=new mt(75,1,.02,6),this.root=new st,this.scene.add(this.root),this.light=new mn(16773850,2.05),this.light.position.set(-3,6,2),this.ambient=new Pi(16773865,6342911,1.55),this.scene.add(this.light,this.ambient),this.limbs=[-1,1].map(s=>Hv(this.root,s)),this.spray=new je;let e=510,t=new Float32Array(e*3);this.spray.setAttribute("position",new Tt(t,3));let i=new lt({transparent:!0,depthWrite:!1,vertexShader:`void main(){vec4 p=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*p;gl_PointSize=min(24.,(2.+8.*fract(position.z*7.))/-p.z);}`,fragmentShader:`void main(){
        vec2 uv=(gl_PointCoord-.5)*2.;
        uv.x*=1.17;
        float r=length(uv);
        float rim=smoothstep(.38,.82,r);
        float glint=1.-smoothstep(.12,.44,length(uv+vec2(.28,.34)));
        vec3 water=mix(vec3(.47,.83,.96),vec3(.94,1.,1.),rim+glint);
        gl_FragColor=vec4(water,(1.-smoothstep(.69,1.,r))*(.30+.49*rim+.66*glint));
      }`});this.mist=new ra(this.spray,i),this.mist.frustumCulled=!1,this.scene.add(this.mist),this.drops=Array.from({length:e},()=>[Math.random(),Math.random(),Math.random(),Math.random()])}update(e,t,i,s,r){this.rescue=i.rescueView;for(let h of this.limbs)h(e,t,i,s,Se((1-r)*1.88,0,1));let a=i.slam?i.time-i.slam.time:0,o=i.slam?i.slam.force*Math.exp(-a*3.2)*Math.sin(a*12):0;this.root.rotation.z=i.roll*.4+o*(i.slam?.side||0)*.59,this.root.position.y=-.095*i.rescueView-Math.abs(o)*.085,this.root.position.z=-.09*i.rescueView,this.mist.visible=!s&&(!i.air||i.impact>.05);let l=Math.max(0,Math.sin(-i.pitch))*.18+.59*i.wash,c=this.spray.attributes.position;for(let h=0;h<this.drops.length;h++){let[d,u,p,g]=this.drops[h],f=(t*(1.5+p)+u)%1;if(i.slam&&a<.45&&h<310){let v=h%2?1:-1,y=Math.max(0,a-g*.048),x=(3.9+4.1*u)*(.65+.35*i.slam.force);c.setXYZ(h,v*(.13+d*.28+y*(1.4+2.2*p))-i.slam.side*y,-.63+y*(x-10*y),-1.28-.45*p+y*2.3);continue}let m=i.impact*1.05+(i.air?0:.44+l);c.setXYZ(h,(h%2?-1:1)*(.17+d*.4+f*.56),-.93+m*(.52+g)*4*f*(1-f),-1.9+1.75*f)}c.needsUpdate=!0}draw(e,t){Ql(t),this.cam.aspect=t.aspect,this.cam.fov=(t.aspect<1?94:76)+(t.aspect<1?10:5)*this.rescue,this.cam.updateProjectionMatrix(),e.clearDepth(),e.render(this.scene,this.cam)}};var hc=class{unlock(){if(this.ctx){this.ctx.resume();return}let e=this.ctx=new AudioContext;this.out=e.createGain(),this.out.connect(e.destination),this.out.gain.value=this.muted?0:.55,this.noise=e.createBuffer(2,3*e.sampleRate,e.sampleRate);for(let t=0;t<2;t++){let i=this.noise.getChannelData(t);for(let s=0;s<i.length;s++)i[s]=Math.random()*2-1}this.water=this.hiss(3200,0),this.wind=this.hiss(340,0)}hiss(e,t,i){let s=this.ctx,r=s.currentTime,a=s.createBufferSource(),o=s.createGain(),l=s.createBiquadFilter();return a.buffer=this.noise,a.loop=!0,l.type="bandpass",l.frequency.value=e,l.Q.value=.62,a.connect(l).connect(o).connect(this.out),o.gain.value=t,a.start(r,Math.random()*2),i&&(o.gain.exponentialRampToValueAtTime(.001,r+i),a.stop(r+i)),o.gain}bump(e,t=0){let i=this.ctx,s=i.currentTime+t,r=i.createOscillator(),a=i.createGain();r.connect(a).connect(this.out),r.frequency.setValueAtTime(e,s),r.frequency.exponentialRampToValueAtTime(32,s+.21),a.gain.setValueAtTime(.001,s),a.gain.linearRampToValueAtTime(.78,s+.018),a.gain.exponentialRampToValueAtTime(.001,s+.25),r.start(s),r.stop(s+.26)}event(e,t=0){if(this.ctx){if(e==="coin"){let i=this.ctx,s=i.currentTime,r=t===25?1470:t===5?1240:1010;for(let[a,o,l]of[[1,.102,.23],[2.37,.036,.13],[3.83,.016,.052]]){let c=i.createOscillator(),h=i.createGain();c.connect(h).connect(this.out),c.frequency.setValueAtTime(r*a*1.045,s),c.frequency.exponentialRampToValueAtTime(r*a,s+.012),h.gain.setValueAtTime(0,s),h.gain.linearRampToValueAtTime(o,s+.003),h.gain.exponentialRampToValueAtTime(1e-4,s+l),c.start(s),c.stop(s+l)}}if((e==="launch"||e==="fling")&&this.hiss(1320,.42,.35),e==="land"&&(this.hiss(2150-t*460,.3+t*.58,.34+t*.38),this.bump(117+t*38),t>.82&&this.hiss(510,t*.42,.39)),e==="death"&&this.hiss(500,.75,1.42),e==="bounce"&&(this.bump(100+80*t),this.hiss(530,.75*t,.24),this.hiss(2600,.48*t,.17)),e==="wake"){this.hiss(870,.88,.68);for(let i of[0,.22,.71,.92,1.5,1.71])this.bump(88,i)}}}update(e,t){if(!this.ctx)return;let i=this.ctx.currentTime,s=Math.max(0,-Math.sin(t.pitch));this.water.setTargetAtTime(e&&!t.air?.2+.16*s+.035*Math.sin(i*9):0,i,.08),this.wind.setTargetAtTime(e?(t.air?.72:.22+.22*s)*Math.min(t.v,41)/26:0,i,.14)}toggle(){this.muted=!this.muted,this.ctx&&this.out.gain.setTargetAtTime(this.muted?0:.55,this.ctx.currentTime,.025)}};var uc=class{constructor(){let e=this.scene=new li;this.cam=new mt(75,1,.03,50),e.background=new xe(599127);let t=v=>new Yt({color:v});function i(v,y,x,_,M){let b=new $e(v,typeof y=="number"?new ei({color:y}):y);return e.add(b),b.position.set(x,_,M),b}let s=(v,y,x,_,M,b,C)=>i(new Lt(_,M,b),C,v,y,x),r=5779487;s(0,1.7,-4.05,12,5,.1,6256788),s(0,4,0,12,.1,9,10397884);for(let v of[-1,1])s(v*3.6,2,0,.1,5,9,6058897);for(let v=-15;v<=15;v++)s(v*.25,0,0,.248,.05,10,r);s(0,.41,0,2.68,.74,4.1,r),s(0,.8,0,2.65,.21,4.15,15857919);let a=new Ri(3.25,4.32,130,150),o=a.attributes.position;for(let v=0;v<o.count;v++){let y=o.getX(v),x=o.getY(v),_=.33*Math.exp(-((Math.abs(y)-.32)**2)*8-(x-.12)**2*1.74),M=Math.sin(18*y+3*Math.sin(x*4)+x*4)*.037+Math.cos(x*10+y*3)*.026,b=Math.max(0,Math.abs(y)-1.23)**1.6*2.2+Math.max(0,x-1.87)**1.3;o.setZ(v,_+M-b+.04*Math.sin(x*7+y*8)+.014*Math.sin(x*18-y*12))}a.computeVertexNormals();let l=i(a,8890838,0,1.12,0);l.rotation.x=-Math.PI/2,this.duvet=l.material,s(0,1,-3.98,9,.12,.14,r);let c=t(7715583);s(1.38,2.2,-3.95,2.38,2.32,.06,c);for(let v=0;v<90;v++){let y=.24+Math.random()*2.28,x=1.17+Math.random()*2.1;s(y,x,-3.9,.014,.014,.01,t(16777215))}for(let v=0;v<20;v++){let y=.22+Math.random()*.83;s(.32+v*.113,1.1+y/2,-3.89,.13,y,.03,t(2311799))}for(let v of[-1,0,1])s(1.38+1.16*v,2.2,-3.84,.08,2.42,.15,r);for(let v of[-1,1])s(1.38,2.2+v*1.16,-3.84,2.42,.11,.16,r);for(let v=0;v<12;v++)s(1.38,3.38-v*.092,-3.74,2.5,.046,.086,1520732).rotation.x=-.26;for(let v=0;v<16;v++)s((v<8?-.41:2.22)+v%8*.09,1.97,-3.57+.08*Math.sin(v*2),.13,3.31,.12,2176085);let h=new fs().load("assets/coast.png");h.colorSpace=It,s(-1.77,2.38,-3.95,1.94,1.1,.12,r),s(-1.77,2.38,-3.87,1.81,.94,.04,new Yt({map:h,color:9070983})),s(-2.03,.62,-1.16,1.16,1.24,.9,r);let d=new gr(16749111,4,5);d.position.set(-2.1,1.94,-1.2),e.add(d),i(new Zt(.24,.37,.43,32),t(16764023),-2.1,1.96,-1.24),i(new Zt(.042,.077,.55),r,-2.1,1.51,-1.24),i(new Zt(.2,.2,.05),r,-2.1,1.27,-1.24);let u=document.createElement("canvas");u.width=320,u.height=128;let p=u.getContext("2d");p.fillStyle="#0f1327",p.fillRect(0,0,320,128),p.font="bold 95px monospace",p.fillStyle="#ff6754",p.fillText("03:17",16,96);let g=new aa(u);g.colorSpace=It;let f=s(-1.75,1.4,-.85,.53,.23,.23,1710887);f.rotation.y=.86,i(new Ri(.51,.2),new Yt({map:g}),-1.65,1.4,-.77).rotation.y=.86;let m=this.moon=new gr(7518975,10,9);m.position.set(1.38,2.5,-3.28),e.add(m,new Pi(9221887,3416135,.57))}draw(e,t,i){let s=this.cam,r=1-Math.exp(-i*6)*Math.cos(i*9),a=.022*Math.sin(i*5);s.aspect=t,s.fov=t<1?94:75,s.updateProjectionMatrix(),s.position.set(-.12*r,1.36+r*.8+a,1.65-.72*r),s.rotation.set(.36-.73*r+a,.12*r,.09*Math.sin(i*8)*Math.exp(-i*1.3),"YXZ"),e.render(this.scene,s)}};var dc=class{constructor(e,t,i){this.id=e.pointerId,this.radius=Se(Math.min(t,i)*.195,56,104),this.baseX=e.clientX-Se((e.clientX/t-.5)*2.48,-.81,.81)*this.radius,this.baseY=e.clientY,this.move(e)}move(e){let t=e.clientX-this.baseX,i=this.baseY-e.clientY,s=Math.hypot(t,i),r=Se((s-2.4)/(this.radius-2.4),0,1),a=r*(.57+.43*r);this.x=t/(s||1)*a,this.forward=i/(s||1)*a,s>this.radius&&(this.baseX=e.clientX-this.x*this.radius,this.baseY=e.clientY+this.forward*this.radius)}};var ii=A,Wv=[38655,16732421,16717423,54710,16758784,6698990,9034262,16252159,16765460,16734720,724247,660546],ka=Wv.map(n=>new xe(n).convertLinearToSRGB());function pc(n,e){let t=new je;for(let i of["position","normal","uv","tint"])t.setAttribute(i,new ye(n[i],i==="uv"?2:3));return t.setIndex(n.idx),new $e(t,e)}var fc=()=>({position:[],normal:[],uv:[],tint:[],idx:[]});function ed(n,e,t,i,s,r,a,o,l){let c=n.position.length/3;n.position.push(e.x,e.y,e.z),n.normal.push(t.x,t.y,t.z),n.tint.push(i.r,i.g,i.b),n.uv.push(s,r),a&&l&&n.idx.push(c-o-1,c-o,c,c-o-1,c,c-1)}function Xv(n,e,t){let i=n.position.length/3,s=Hn(e,t),r=s.length-1,a=e.colors[t],o=gt(e.seed^t*2946883),l=ka[a].clone().lerp(ka[(a+1+Math.floor(4*o()))%7],.46),c=26+o()*19,h,d=0;for(let u=0;u<=r;u++){let y=function(x,_,M,b,C){let R=bt(p,x,_),w=Ts(p,M,b),I=new ii(w.x,w.y,-w.forward);ed(n,new ii(R.x,R.y,-R.forward),I,g,C,d,v++,112,u)},p=s[u];h&&(d+=Math.hypot(p.x-h.x,p.y-h.y,p.forward-h.forward)),h=p;let g=d>52&&d/c%1>.69?l:ka[a],f=p.r,m=p.arc,v=0;for(let x=-22;x<=22;x++){let _=x*m/22;y(f*Math.sin(_),f*(1-Math.cos(_)),-Math.sin(_),Math.cos(_),x/22)}for(let x of[1,-1]){for(let _=0;_<=10;_++){let M=(x===1?_:10-_)*Math.PI/10-m;y(x*((f+.075)*Math.sin(m)+.075*Math.sin(M)),f-(f+.075)*Math.cos(m)+.075*Math.cos(M),x*Math.sin(M),Math.cos(M),x*1.1)}if(x===1)for(let _=22;_>=-22;_--){let M=_*m/22;y((f+.15)*Math.sin(M),f-(f+.15)*Math.cos(M),Math.sin(M),-Math.cos(M),1.25)}}}n.colliders.push({start:i,steps:r})}function Fr(n,e,t,i,s=100,r=14){let a=e.computeFrenetFrames(s,!!e.closed),o=e.getLength();for(let l=0;l<=s;l++){let c=e.getPointAt(l/s),h=ka[typeof i=="function"?i(l/s):i];for(let d=0;d<=r;d++){let u=d*2*Math.PI/r,p=a.normals[l].clone().multiplyScalar(Math.cos(u)).addScaledVector(a.binormals[l],Math.sin(u));ed(n,c.clone().addScaledVector(p,t),p,h,1.3,o*l/s,d,r+1,l)}}}function jv(n,e,t,i){function s(r,a,o,l,c,h,d){for(let p=0;p<=14;p++){let g=p/14*Math.PI;for(let f=0;f<=28;f++){let m=f*Math.PI/14,v=Math.sin(g)*Math.sin(m),y=Math.cos(g),x=Math.sin(g)*Math.cos(m),_=new ii(v/l,y/c,x/h).normalize(),M=new ii((r+v*l)*i,a+y*c,o+x*h).multiplyScalar(t).add(e);_.x*=i,ed(n,M,_,ka[d],1.35,2,f,29,p)}}}s(0,0,0,1.25,.8,.93,8),s(-.46,.9,.11,.8,.8,.8,8),s(-1.14,.74,.32,.48,.155,.44,9),s(-.94,1.06,.69,.094,.102,.094,10),s(-.95,1.102,.76,.028,.028,.028,7),s(.24,.02,.72,.69,.43,.26,8),s(1.06,.38,0,.38,.28,.39,8)}var Qu=new WeakMap;function Cm(n){if(Qu.has(n))return Qu.get(n);let e=Qe(n,n.end).forward-n.forward,t=Math.ceil(e/2),i=e/t,s={1:new Float32Array(t+1).fill(22),[-1]:new Float32Array(t+1).fill(22)};for(let r of n.lanes)for(let a of Hn(n,r)){let[o,l,,,c,h]=Lu(a),d=Math.min(t,Math.ceil((h-n.forward+9)/i));for(let u=Math.max(0,Math.floor((c-n.forward-9)/i));u<=d;u++)s[1][u]=Math.max(s[1][u],l+10),s[-1][u]=Math.max(s[-1][u],10-o)}for(let r of Object.values(s)){for(let a=1;a<=t;a++)r[a]=Math.max(r[a],r[a-1]-.86*i);for(let a=t;a>0;a--)r[a-1]=Math.max(r[a-1],r[a]-.86*i)}return Qu.set(n,s),s}function qv(n,e,t=!1,i,s=e){let r=new st,a=fc(),o=gt(n.seed);a.colliders=[];for(let g of n.lanes)Xv(a,n,g);if(n.i){let g=[],f=[];for(let y of n.lanes)for(let x of[-1,1])for(let _=0;_<24;_++){let M=(b,C)=>{let R=Qe(n,Vn(n,y)+b*rt(n.i)*.042,y),w=x*(R.r*(.68-.09*Math.sin(b*.25))+C),I=bt(R,w,R.r-Math.sqrt(R.r*R.r-w*w)+.058);return[I.x,I.y,-I.forward]};g.push(...M(_,0),...M(_,.17),...M(_+1,0),...M(_,.17),...M(_+1,0),...M(_+1,.17))}for(let y of n.lanes)for(let x of[-1,1]){let _=Qe(n,Vn(n,y)+.6,y),M=_.x+x*(_.r*.94+.14),b=(C,R)=>[M-x*2.26*C,_.y+_.r*.6+4.55-2.6*R*(1-C*.68),-_.forward+.58*Math.sin(C*6)];for(let C=0;C<8;C++){let R=C/8,w=(C+1)/8;f.push(...b(R,0),...b(R,1),...b(w,0),...b(w,0),...b(R,1),...b(w,1))}}let m=new je;m.setAttribute("position",new ye(f,3)),r.add(new $e(m,new Yt({color:16770560,side:_t})));let v=new je;v.setAttribute("position",new ye(g,3)),r.add(new $e(v,new Yt({color:16383999,side:_t})))}if(n.i)for(let g of n.lanes)for(let f of[-1,1]){let m=Qe(n,Vn(n,g)+.6,g),v=m.x+f*(m.r*.94+.14),y=new ii(v,m.y+m.r*.6,-m.forward);Fr(a,new hs(y,y.clone().add(new ii(0,4.55,0))),.13,x=>x<.6?7:8,6,8),Fr(a,new hs(y.clone().add(new ii(0,4.46,0)),y.clone().add(new ii(-f*1.12,4.46,0))),.12,8,2,8)}for(let g of n.lanes)if(n.routes[g]?.kind==="levitate")for(let f=0;f<14;f++){let m=Qe(n,n.s+n.length*(.485+f*.011),g),v=new dn(Array.from({length:25},(y,x)=>{let _=(x/24-.5)*Math.PI*1.22,M=bt(m,6.4*Math.sin(_),1.3+6.4*Math.cos(_));return new ii(M.x,M.y,-M.forward)}));Fr(a,v,.46,f%3?7:n.color,26,7)}let l=Qe(n,n.end),c=fc();for(let g of[-1,1]){let f=(n.color+(g>0?1:4))%7,m=o()*Math.PI*2,v=Cm(n)[g],y=Array.from(v,(x,_)=>{let M=_/(v.length-1),b=Math.sin(Math.PI*M)**2,C=g*(x+b*(4+4*Math.sin(M*14+m))),R=n.i?n.y+(l.y-n.y)*Ui(M)+b*Math.sin(M*11+m)*19:Qe(n,n.s+n.length*M).y;return new ii(C,R-9,-n.forward-(l.forward-n.forward)*M)});if(i){let x=i,_=Cm(x)[g][0];for(let M=1;M<=60;M++){let b=M/60,C=Ui(b),R=Math.sin(b*Math.PI)**2,w=v.at(-1)+(_-v.at(-1))*C,I=g*(w+R*(6+5*Math.cos(b*7+m)));y.push(new ii(I,l.y+(x.y-l.y)*C-9-R*15,-l.forward-x.gap*b))}}Fr(c,new dn(y),1.9,x=>x%.155<.014?7:f,t?230:330,11)}let h=pc(a,e);r.add(h);for(let g=0;g<c.uv.length;g+=2)c.uv[g]=1.6;if(r.add(pc(c,s)),r.userData.surface={rows:a.colliders,points:h.geometry.attributes.position},n.i>3&&o()<.4){let g=fc(),f=o()>.5?1:-1;for(let v=0;v<3;v++){let y=n.s+n.length*(.4+.155*v),x=Qe(n,y,f);jv(g,new ii(f*(v?99:104),x.y+(v?4:8),-x.forward),v?1.75:5,f)}let m=pc(g,e);r.add(m),r.userData.flock=m}if(n.i>=3)return r;let d=[];for(let g of n.lanes){let f=function(m,v){let y=Qe(n,v,g),x=bt(y,m,y.r-Math.sqrt(y.r*y.r-m*m)+.11);return[x.x,x.y,-x.forward]};for(let m of[1.25,2.6,3.95])for(let v of[-1,1]){let y=n.end-m;for(let x=0;x<8;x++){let _=x/8,M=(x+1)/8;d.push(...f(_*v,y-_*.73),...f(M*v,y-M*.73),...f(_*v,y-_*.73-.47),...f(M*v,y-M*.73),...f(M*v,y-M*.73-.47),...f(_*v,y-_*.73-.47))}}}let u=new je;u.setAttribute("position",new ye(d,3));let p=new $e(u,new Yt({color:16773969,side:_t}));return p.name="launch-chevrons",r.add(p),r}var mc=164;function Yv(n,e,t){let i=gt(n^Math.imul(e+1,2654435761)),s=fc(),r=Math.PI*2;for(let o of[-1,1]){let l=i()*r,c=1+Math.floor(i()*4),h=24+i()*84,d=Math.floor(i()*7),u=Array.from({length:81},(v,y)=>{let x=y/80,_=l+x*r*c,M=Math.sin(x*Math.PI)**2;return new ii(o*(124+13*M*Math.cos(_)),M*(h*Math.sin(_)-38),-mc*x)});Fr(s,new dn(u),3.8,v=>v%.11<.02?(d+3)%7:d,156,9);let p=2+Math.floor(i()*5),g=42+i()*15,f=i()*142-98,m=Array.from({length:144},(v,y)=>{let x=r*y/144,_=g+11*Math.cos(x*p+l);return new ii(o*(178+24*Math.sin(x*p+l)),f+1.38*_*Math.sin(x),_*Math.cos(x)-mc*.5)});Fr(s,new dn(m,!0),2+i()*2,v=>v%.25<.09?d:(d+2)%7,210,9)}for(let o=0;o<s.uv.length;o+=2)s.uv[o]=2;let a=pc(s,t);return a.position.z=-mc*e,a}var gc=class{constructor(e,t=!1){this.compact=t,this.scene=e,Object.assign(this,em(e)),this.distant=new lt({vertexShader:this.pipe.vertexShader,fragmentShader:this.pipe.fragmentShader,uniforms:this.uniforms,transparent:!0,side:_t,forceSinglePass:!0}),this.chunks=new Map,this.skyline=new Map}simplify(){this.simple=!0,this.dome.visible=!1,this.pipe.dispose(),this.distant.dispose(),this.pipe=new ds({vertexColors:!0,side:_t,color:11848149});for(let e of this.chunks.values())this.simpleColors(e);for(let e of this.skyline.values())this.simpleColors(e)}simpleColors(e){e.traverse(t=>{let i=t.geometry?.getAttribute("tint");i&&(t.geometry.setAttribute("color",i),t.material=this.pipe)})}update(e,t,i){this.dome.position.copy(t.position),this.uniforms.clock.value=i,this.uniforms.rescue&&(this.uniforms.rescue.value=e.rescueView),this.uniforms.wash&&(this.uniforms.wash.value=e.air?0:Math.max(e.impact,e.wash)),this.uniforms.dream.value=.5-.5*Math.cos(e.s/280);let s=Math.floor(e.travel/mc);for(let[r,a]of this.skyline)(this.seed!==e.seed||r<s-2||r>s+2)&&(this.scene.remove(a),a.geometry.dispose(),this.skyline.delete(r));this.seed=e.seed;for(let r=s-2;r<=s+2;r++){if(!this.skyline.has(r)){let a=Yv(e.seed,r,this.simple?this.pipe:this.distant||this.pipe);this.simple&&this.simpleColors(a),this.skyline.set(r,a),this.scene.add(a)}this.skyline.get(r).position.y=this.uniforms.datum.value+245}for(let[r,a]of this.chunks)e.list.includes(r)||(a.traverse(o=>{o.geometry?.dispose(),o.material!==this.pipe&&o.material!==this.distant&&o.material?.dispose()}),this.scene.remove(a),this.chunks.delete(r));for(let r of e.list){if(r!==e.track&&(r!==e.list[1]||!e.recovery&&r.s>e.s+e.list[1].gap+e.v*1.65))break;if(!this.chunks.has(r)){let o=qv(r,this.pipe,this.compact,e.list[r===e.track?1:2],this.simple?this.pipe:this.distant);this.simple&&this.simpleColors(o),this.chunks.set(r,o),this.scene.add(o)}let a=this.chunks.get(r).userData.flock;a&&(a.position.y=1.15*Math.sin(i*2))}}};var he=n=>document.querySelector(n),Va=matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>1;function Zv(){try{return new Dl({canvas:he("#view"),antialias:!Va,alpha:!1})}catch(n){throw he("#loading").textContent="This game needs WebGL 2",he("#loading").style.fontSize="5vw",n}}var Ut=Zv(),En=new li,nt=new mt(73,1,.15,1900);En.add(nt);var Im=new mn(16774629,2.2);Im.position.set(-3,6,2);En.add(Im,new Pi(16773865,7382220,1.65));var bn=new gc(En,Va),Mc=new Lr(En,bn.uniforms,Ut,Va),Jn=new lc(Mc,En,bn);function ad(){let n=innerWidth,e=innerHeight;!n||!e||(Ut.setPixelRatio(Math.min(devicePixelRatio,Va?1.35:1.65,Math.sqrt((Va?9e5:26e5)/(n*e)))),Ut.setSize(n,e,!1),nt.aspect=n/e,nt.fov=nt.aspect<1?101:81,nt.updateProjectionMatrix())}ad();addEventListener("resize",ad);var Ha=new cc,Mn=new hc,od=new uc;Ut.autoClear=!1;var Wa=n=>[Math.floor(n/60),Math.floor(n%60),Math.floor(n*100)%100].map(e=>String(e).padStart(2,"0")).join(":").replace(/:(\d\d)$/,".$1"),Le,Xe,Kn=0,$i=0,wn=0,Tn=0,Dt=null,hi=new Set,Jv=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowLeft","ArrowDown","ArrowRight"]),id=!1,Ds=!1,Bt,za=!1,ui=!1,Bi,Lm=0,ld=new tc(En,Ha,od,Jn),cd=Em(Ut,$n,Wa),bc=new ac;try{ae.record=localStorage.getItem("dream.clip")!=="off"}catch{}function ni(n,e){he(n).textContent!==e&&(he(n).textContent=e)}function Or(n,e){he(n+" use").setAttribute("href","#"+e)}function Us(n){(n==="play"||n==="menu")&&(pd=_c=0),Le=n,(n==="wake"||n==="menu")&&(bn.uniforms.theme.value=0),document.body.dataset.mode=n,Kn=0,he("#hit").style.opacity=0,cd(),ni("#start span",n==="over"?"Dream again":n==="paused"?"Resume":"Start run"),Or("#start",n==="over"?"redo":"play"),hi.clear(),he("#aim").hidden=!0,he("#stick").hidden=!0,n!=="play"&&(wn=Tn=0,Dt=null)}function hd(){Xe=new Es(35,Nm),Bt=null,he("#race").hidden=!0,Us("menu")}var td=new URLSearchParams(location.search).get("seed"),vc=[];async function $n(n=!1,e,t=!1,i){if(!(za||ui||he("#panel").open||!he("#resend").hidden)){if(Mn.unlock(),Le==="paused"){Us("play"),Kn=2;return}if(!(Le!=="menu"&&Le!=="over")){za=!0,he("#wallet").disabled=!0,he("#dock").inert=!0;try{let s=Le==="menu"&&/^[0-9]{1,10}$/.test(td)&&Number(td)<=4294967295,r=e??(n||t?Xe.seed:s?Number(td):null);if(r===null)do r=Math.floor(Math.random()*4294967296);while(vc.includes(new Es(r).track.start));let a=await vm(r,e!==void 0,t,i);Bt=new Pa(r,a,Nm),he("#race").hidden=!0,Dm(a.race),Xe=Bt.r,Bi=null,Lm=0;try{let o=JSON.parse(localStorage.getItem("dream.ghost.v13"));!Bt.boosted&&o?.seed===r&&(Bi=new Pa(r),Bi.record=o)}catch{}vc.unshift(Xe.track.start),vc.length=Math.min(2,vc.length),ld.wear(ae.p.gear),bc.reset(),wn=Tn=0,Dt=null,he("#loot").innerHTML=Ot(0),he("#toast").hidden=!0,Us("play"),(t||a.boost==="skip")&&(Kn=2)}catch(s){jt(s.message)}finally{za=!1,he("#wallet").disabled=!1,he("#dock").inert=!1}}}}var Pm;async function Dm(n){if(clearTimeout(Pm),!(!n||Bt?.options.race!==n||!ae.online))try{let e=await rc(n);if(Bt?.options.race!==n)return;let t=e.rows.findIndex(r=>r.me)+1,i=e.rows.filter(r=>r.alive).length,s=i?i+" still riding":"Finished \xB7 #"+t+" / "+e.rows.length;he("#race").hidden=!1,he("#race").textContent="Heat "+n+" \xB7 "+s,i&&(Pm=setTimeout(()=>Dm(n),1500))}catch{}}function Kv(n){cd(),ni("#newBest",n.board+" \xB7 "+(n.record?"New best time":"Time survived")),he("#earn").innerHTML=Ot(n.coins)+Ot(n.gems,"gems")+Ot(n.keys,"keys"),he("#continue").hidden=!qu(),he("#continue").disabled=!ae.p.revives&&ae.p.coins<75,he("#continue").innerHTML=ae.p.revives?"Revive free":"Revive "+Ot(75),he("#adContinue").hidden=!ae.ads||!qu()||!!ae.p.revives,he("#adDouble").hidden=!ae.ads||!Bt.earned,ni("#adDouble","Watch ad for +"+Bt.earned.toLocaleString("en-US")+" coins"),he("#resend").hidden=he("#discard").hidden=!0}async function Um(n=!1){ui=!0;try{Kv(await(n?Yu():ym(Bt)))}catch{ni("#earn","Run not saved. Retry to reconnect."),he("#resend").hidden=he("#discard").hidden=!1}finally{ui=!1}}he("#discard").onclick=()=>{!ui&&confirm("Discard this unsaved run? Its rewards and time will be lost.")&&(xm(),he("#resend").hidden=he("#discard").hidden=!0,hd())};he("#resend").onclick=()=>{ui||Um(!0)};he("#continue").onclick=()=>$n(!1,void 0,!0);for(let[n,e]of[["#adContinue","revive"],["#adDouble","double"]])he(n).onclick=async()=>{if(!(ui||za)){ui=!0;try{await bm(e),cd(),he(n).hidden=!0,e==="revive"?(ui=!1,await $n(!1,void 0,!0)):jt("Extra coins added")}catch(t){jt(t.message)}finally{ui=!1}}};he("#video").onclick=async()=>{if(!(za||ui)){ui=!0;try{id=!0,ni("#video","Saving\u2026"),await bc.export(),jt("Clip saved")}catch{jt("Video export unavailable on this device")}finally{id=!1,ni("#video","Save clip"),ui=!1}}};he("#share").onclick=async()=>{let n=new URL(location.protocol==="file:"||globalThis.dreamStore?"https://stuff.digiovanni.dev/slide/":location.href);n.search="?seed="+Xe.seed,n.hash="";let e="Can you beat "+Wa(Xe.elapsed)+" on Dream Drop?";try{navigator.share?await navigator.share({title:"Dream Drop",text:e,url:n.href}):(await navigator.clipboard.writeText(e+" "+n.href),jt("Challenge link copied"))}catch(t){t.name!=="AbortError"&&prompt("Copy this challenge",n.href)}};function Nm(n,e,t,i){if(Mn.event(n,n==="coin"?e.value:Xe.impact),n==="coin"){ld.coins.pickup(e,nt,$i);let s=he("#loot");s.innerHTML=Ot(Bt.earned)+'<b class="combo">\xD72</b>';let r=document.createElement("strong");if(r.className="gain tier"+e.value+(i?" perfect":""),r.textContent="+"+(e.line?.credited||t).toLocaleString("en-US"),i){let a=document.createElement("small");a.textContent="Perfect line!",r.append(a)}s.append(r),r.onanimationend=()=>r.remove()}if(n==="rescue"&&jt("Bubble saved you!"),(n==="land"||n==="bounce")&&navigator.vibrate?.(n==="bounce"?36:18),n==="death"){if(!Bt.boosted&&Bt.tape.length<12e4)try{(!Bi||Xe.elapsed>Bi.record.time)&&localStorage.setItem("dream.ghost.v13",JSON.stringify({seed:Xe.seed,time:Xe.elapsed,tape:Bt.tape}))}catch{}ni("#reason",Xe.dead),ni("#score",Wa(Xe.elapsed)),ni("#newBest","Saving\u2026");for(let s of["#continue","#adContinue","#adDouble"])he(s).hidden=!0;he("#earn").textContent="",Um(),Us("fall"),Jn.begin(Xe)}}function Sc(){Le==="play"?Us("paused"):Le==="paused"&&$n()}he("#start").onclick=()=>$n();he("#retry").onclick=()=>$n(!0);he("#home").onclick=()=>{!ui&&he("#resend").hidden&&hd()};he("#pause").onclick=Sc;he("#audio").onclick=()=>{Mn.unlock(),Mn.toggle(),Or("#audio",Mn.muted?"silent":"loud"),he("#audio").setAttribute("aria-label",Mn.muted?"Enable sound":"Mute sound")};document.fullscreenEnabled||(he("#full").hidden=!0);he("#full").onclick=async()=>{document.fullscreenElement?await document.exitFullscreen():document.fullscreenEnabled&&await document.documentElement.requestFullscreen()};document.onfullscreenchange=()=>Or("#full",document.fullscreenElement?"small":"expand");var nd=!1;function ud(n){n===nd&&!Ds||(nd=n,ni("#steerTip",n?"Hold to steer":"Move to steer"),ni("#paceTip",n?"Drag up or down":"Up or down for speed"),Or("#tips > span:first-child",n?"drag":"cursor"),Or("#tips > span:last-child","pace"))}ud(matchMedia("(pointer: coarse)").matches);var Sn=he("#view"),Ls=Ut.getContext(),dd=!1,pd=0,_c=0,xc=new Uint8Array(4);function $v(){if(!(bn.simple||![0,3,24,90].includes(pd++))){for(let[n,e]of[[.5,.53],[.37,.69],[.63,.62]])if(Ls.readPixels(Math.floor(n*Ls.drawingBufferWidth),Math.floor(e*Ls.drawingBufferHeight),1,1,Ls.RGBA,Ls.UNSIGNED_BYTE,xc),xc[0]+xc[1]+xc[2]>30){_c=0;return}++_c<2||Ls.isContextLost()||(bn.simplify(),Mc.simplify(),Ut.setClearColor(10017534),Ut.clear(),Ut.render(En,nt),Le!=="menu"&&Ha.draw(Ut,nt))}}function fd(){ad(),pd=_c=0,sd=performance.now(),yc=0}Sn.addEventListener("webglcontextlost",n=>{n.preventDefault(),dd=!0;for(let e of[En,Ha.scene,od.scene])e.traverse(t=>{t.geometry?.dispose(),t.isInstancedMesh&&t.dispose()});Le==="play"&&Sc(),he("#loading").textContent="Restoring graphics\u2026",he("#loading").style.display="block"});Sn.addEventListener("webglcontextrestored",()=>{Ut.autoClear=!1,dd=!1,Mc.index=null,bn.simple&&Ut.setClearColor(10017534),he("#loading").style.display="",fd()});addEventListener("pageshow",fd);addEventListener("pagehide",n=>{n.persisted||(Ut.dispose(),Ut.forceContextLoss())});function Fm(){wn=Dt.x,Tn=Dt.forward;let n=he("#stick");n.hidden=!1,n.style.left=Dt.baseX+"px",n.style.top=Dt.baseY+"px",n.style.width=n.style.height=2*Dt.radius+"px",n.firstElementChild.style.transform="translate("+wn*Dt.radius+"px,"+-Tn*Dt.radius+"px)"}function Om(n){wn=Se((n.clientX/innerWidth-.5)*2.35,-1,1),Tn=Se((.5-n.clientY/innerHeight)*2,-1,1)}Sn.onpointermove=n=>{if(Le==="play")if(n.pointerType==="mouse"){if(Dt||Ds)return;ud(!1),Om(n)}else Dt?.id===n.pointerId&&(Dt.move(n),Fm())};Sn.onpointerdown=n=>{if(!(Le!=="play"||n.button!==0)&&!Dt){if(ud(n.pointerType!=="mouse"),Ds=!1,hi.clear(),!nd)return Om(n);Sn.setPointerCapture(n.pointerId),Dt=new dc(n,innerWidth,innerHeight),Fm()}};function Qv(n){Dt?.id===n.pointerId&&(Dt=null,wn=Tn=0,he("#stick").hidden=!0)}Sn.onpointerup=Sn.onpointercancel=Sn.onlostpointercapture=Qv;document.addEventListener("keydown",n=>{n.repeat||he("#panel").open||n.target.matches("button:focus-visible")&&["Space","Enter"].includes(n.code)&&n.target.offsetWidth||(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&n.preventDefault(),Jv.has(n.code)&&Le==="play"&&(Ds||(ni("#steerTip","Click for mouse"),ni("#paceTip","WASD or arrows"),Or("#tips > span:first-child","cursor")),Ds=!0,wn=Tn=0,Dt=null,he("#stick").hidden=!0,hi.add(n.code)),(n.code==="Escape"||n.code==="KeyP")&&Sc(),n.code==="KeyR"&&Le==="over"&&$n(!0),n.code==="KeyM"&&he("#audio").click(),n.code==="KeyF"&&he("#full").click(),(n.code==="Space"||n.code==="Enter")&&(n.preventDefault(),Le!=="play"&&$n()))});document.addEventListener("keyup",n=>hi.delete(n.code));addEventListener("blur",()=>{hi.clear(),wn=Tn=0,Dt=null,he("#stick").hidden=!0});document.addEventListener("visibilitychange",()=>{document.hidden&&Le==="play"&&Sc(),document.hidden||fd()});var Ga=new Gl,Zn=new A;function ex(){he("#loot").classList.toggle("streak",Bt.combo>=5),ni("#timer",Wa(Xe.elapsed));let n=he("#aim");if(n.hidden=!Xe.flight,Xe.recovery){let e=Ga.hit,t=Math.max(.08,(Xe.vy+Math.sqrt(Xe.vy**2+2*it*Math.max(0,Xe.y-Xe.terrain)))/it),i=Ga.point||zn(Xe,t);Zn.set(i.x,i.y+.1,-i.forward).project(nt),n.hidden=Zn.z>1||Zn.z<0,n.style.left=Se(50+Zn.x*50,6,94)+"%",n.style.top=Se(50-Zn.y*50,12,88)+"%",n.classList.toggle("aligned",!!e)}if(Xe.flight){let e=Xe.list[1],t=Xe.forecast(),i=t.aligned;Zn.set(t.x,t.y+.18,-e.forward-t.dist).project(nt),n.style.left=Se(50+Zn.x*50,6,94)+"%",n.style.top=Se(50-Zn.y*50,17,82)+"%",n.classList.toggle("aligned",i)}}function tx(n){if(Kn+=n,$i+=n,Le==="play"){let e=Number(hi.has("ArrowRight")||hi.has("KeyD"))-Number(hi.has("ArrowLeft")||hi.has("KeyA"));if(Xe.steer=Ds?e:wn,Xe.thrust=Ds?Number(hi.has("ArrowUp")||hi.has("KeyW"))-Number(hi.has("ArrowDown")||hi.has("KeyS")):Tn,Bi&&!Bi.r.dead){let t=Bi.record.tape[Lm++];t===void 0?Bi=null:Bi.tick(((t>>8)-127)/127,((t&255)-127)/127)}Bt.tick(Xe.steer,Xe.thrust)}else Le==="fall"?(Jn.step(Xe,n,Mn),Jn.done&&(he("#video").hidden=!ae.record||!bc.frames.length,Jn.hide(),Us("wake"),Mn.event("wake"))):Le==="wake"&&Kn>1.72&&Us("over");Le==="play"&&Ha.update(n,$i,Xe,!1,nt.aspect)}function ix(){if(Ut.clear(),Le==="wake"||Le==="over"){let i=Le==="wake"?Kn:Kn+1.72;od.draw(Ut,nt.aspect,i);return}let n=Xe,e=Ga.update(n,nt.aspect);nt.fov!==e&&(nt.fov=e,nt.updateProjectionMatrix());let t=Math.sin($i*1.43);if(Le==="menu")nt.position.set(t*.07,2.36+.035*t,0),nt.rotation.set(-.226+.003*t,.003*t,.003*t,"YXZ");else{let i=Le==="play"?Math.exp(-Kn*4):0,s=.005+n.impact*(n.recovery?.bounced?.024:.057),r=n.slam,a=r?n.time-r.time:0,o=r?r.force*Math.exp(-a*5.8)*Math.sin(a*16):0,l=1.34;nt.position.set(n.x-l*Math.sin(n.twist)+n.clearance*Math.sin(n.heading),n.y+l*Math.cos(n.twist)*Math.cos(n.invert+(n.surfacePitch||0))+i*1.25-n.impact*.14+s*Math.sin($i*23),-(n.travel??n.s)+l*Math.sin(n.invert)-n.clearance*Math.cos(n.heading)),nt.rotation.set(n.pitch+s*Math.sin($i*28)-i*.04,-n.yaw,n.twist+n.roll+s*Math.sin($i*17),"YXZ"),(Le==="play"||Le==="paused")&&(nt.rotateY(-Ga.right),nt.rotateX(Ga.up+o*.13),nt.rotateZ(o*(r?.side||0)*.24)),Le==="fall"&&(Jn.frame(nt),he("#hit").style.opacity=Jn.flash)}if(nt.updateMatrixWorld(),Le==="play"&&ex(),Le==="play"||Le==="paused"||Le==="fall"){let i=Xe.track.i<2?0:1+(Math.floor(Xe.track.i/2)+new Date().getUTCMonth())%3;i!==bn.uniforms.theme.value&&(bn.uniforms.theme.value=i,i&&jt(["","Neon coast","Lagoon","Candy skies"][i]))}Mc.update(n),bn.update(n,nt,$i),ld.draw(Le==="play"||Le==="paused"?Bt:null,nt,$i,Bi?.r),Ut.render(En,nt),(Le==="play"||Le==="paused")&&Ha.draw(Ut,nt),(Le==="menu"||Le==="play"||Le==="paused")&&$v()}var sd=performance.now(),yc=0;function rd(n){if(dd||document.hidden||Ls.isContextLost()){requestAnimationFrame(rd);return}let e=Se((n-sd)*.001,0,.1);if(sd=n,Le!=="paused")for(yc+=e*(Le==="play"?Bt.rate:1);yc>=1/120;)tx(1/120),yc-=1/120;Mn.update(Le==="play"||Le==="fall"&&Jn.contact<0,Xe),!he("#panel").open&&(!id||Le!=="over")&&ix(),ae.record&&(Le==="play"||Le==="fall")&&bc.capture(Sn,$i,Wa(Xe.elapsed)),requestAnimationFrame(rd)}await mm();hd();ae.unavailable&&jt("Cloud unavailable. Using device profile.");requestAnimationFrame(rd);
/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
