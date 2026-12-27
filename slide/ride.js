var op=0,_h=1,lp=2;var Mh=1,cp=2,qi=3,xr=0,Jt=1,Mt=2,Gn=0,ya=1,bh=2,Sh=3,wh=4,hp=5,yr=100,up=101,dp=102,pp=103,fp=104,mp=200,gp=201,vp=202,xp=203,yp=204,_p=205,Mp=206,bp=207,Sp=208,wp=209,Tp=210,Ep=211,Ap=212,Cp=213,Rp=214,ll=0,cl=1,hl=2,_a=3,ul=4,dl=5,pl=6,fl=7,Pp=0,Ip=1,Lp=2,vn=0,Dp=1,Up=2,Np=3,Fp=4,Op=5,Bp=6,kp=7;var Th=300,_r=301,gs=302,ml=303,gl=304,Ma=306,er=1e3,tr=1001,ir=1002,ji=1003,zp=1004;var ba=1005;var mi=1006,vl=1007;var xn=1008;var Yi=1009,Eh=1010,Ah=1011,Mr=1012,xl=1013,vs=1014,Di=1015,br=1016,yl=1017,_l=1018,Sr=1020,Ch=35902,Rh=35899,Gp=1021,Vp=1022,Ui=1023,Sa=1026,wa=1027,Ml=1028,bl=1029,Hp=1030,Ph=1031;var Ih=1033,Sl=33776,wl=33777,Tl=33778,El=33779,Lh=35840,Dh=35841,Uh=35842,Nh=35843,Fh=36196,Oh=37492,Bh=37496,kh=37808,zh=37809,Gh=37810,Vh=37811,Hh=37812,Wh=37813,Xh=37814,jh=37815,qh=37816,Yh=37817,Zh=37818,Jh=37819,Kh=37820,$h=37821,Qh=36492,eu=36494,tu=36495,iu=36283,nu=36284,su=36285,ru=36286;var Jr=2300,To=2301,So=2302,lh=2400,ch=2401,hh=2402;var Wp=3201;var Xp=0,jp=1,xs="",It="srgb",cs="srgb-linear",Kr="linear",it="srgb";var ls=7680;var qp=512,Yp=513,Zp=514,au=515,Jp=516,Kp=517,$p=518,Qp=519,uh=35044,Al=35048;var ou="300 es",cn=2e3,$r=2001;var hn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i!==void 0&&i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pd=1234567,$s=Math.PI/180,nr=180/Math.PI;function ys(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(Gt[255&n]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]+"-"+Gt[255&e]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[63&t|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[255&i]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]).toLowerCase()}function ke(n,e,t){return Math.max(e,Math.min(t,n))}function dh(n,e){return(n%e+e)%e}function qr(n,e,t){return(1-t)*n+t*e}function Ks(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function qt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid component type.")}}var Cl={DEG2RAD:$s,RAD2DEG:nr,generateUUID:ys,clamp:ke,euclideanModulo:dh,mapLinear:function(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)},inverseLerp:function(n,e,t){return n!==e?(t-n)/(e-n):0},lerp:qr,damp:function(n,e,t,i){return qr(n,e,1-Math.exp(-t*i))},pingpong:function(n,e=1){return e-Math.abs(dh(n,2*e)-e)},smoothstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*(3-2*n)},smootherstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*n*(n*(6*n-15)+10)},randInt:function(n,e){return n+Math.floor(Math.random()*(e-n+1))},randFloat:function(n,e){return n+Math.random()*(e-n)},randFloatSpread:function(n){return n*(.5-Math.random())},seededRandom:function(n){n!==void 0&&(Pd=n);let e=Pd+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(n){return n*$s},radToDeg:function(n){return n*nr},isPowerOfTwo:function(n){return!(n&n-1)&&n!==0},ceilPowerOfTwo:function(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))},floorPowerOfTwo:function(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))},setQuaternionFromProperEuler:function(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),p=r((i-e)/2),m=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*m,l*p,o*c);break;case"YXY":n.set(l*p,o*h,l*m,o*c);break;case"ZYZ":n.set(l*m,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}},normalize:qt,denormalize:Ks},ee=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ke(this.x,e.x,t.x),this.y=ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ke(this.x,e,t),this.y=ke(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ci=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],p=r[a+1],m=r[a+2],x=r[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=m,void(e[t+3]=x);if(u!==x||l!==d||c!==p||h!==m){let f=1-o,v=l*d+c*p+h*m+u*x,y=v>=0?1:-1,g=1-v*v;if(g>Number.EPSILON){let M=Math.sqrt(g),b=Math.atan2(M,v*y);f=Math.sin(f*b)/M,o=Math.sin(o*b)/M}let _=o*y;if(l=l*f+d*_,c=c*f+p*_,h=h*f+m*_,u=u*f+x*_,f===1-o){let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],p=r[a+2],m=r[a+3];return e[t]=o*m+h*u+l*p-c*d,e[t+1]=l*m+h*d+c*u-o*p,e[t+2]=c*m+h*p+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"YZX":this._x=d*h*u+c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u-d*p*m;break;case"XZY":this._x=d*h*u-c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ke(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Id.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Id.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ke(this.x,e.x,t.x),this.y=ke(this.y,e.y,t.y),this.z=ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ke(this.x,e,t),this.y=ke(this.y,e,t),this.z=ke(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Uc.copy(this).projectOnVector(e),this.sub(Uc)}reflect(e){return this.sub(Uc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Uc=new R,Id=new Ci,Ne=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],m=i[8],x=s[0],f=s[3],v=s[6],y=s[1],g=s[4],_=s[7],M=s[2],b=s[5],T=s[8];return r[0]=a*x+o*y+l*M,r[3]=a*f+o*g+l*b,r[6]=a*v+o*_+l*T,r[1]=c*x+h*y+u*M,r[4]=c*f+h*g+u*b,r[7]=c*v+h*_+u*T,r[2]=d*x+p*y+m*M,r[5]=d*f+p*g+m*b,r[8]=d*v+p*_+m*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,m=t*u+i*d+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(s*c-h*i)*x,e[2]=(o*i-s*a)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Nc.makeScale(e,t)),this}rotate(e){return this.premultiply(Nc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Nc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Nc=new Ne;function lu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function sr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ef(){let n=sr("canvas");return n.style.display="block",n}var Ld={};function rr(n){n in Ld||(Ld[n]=!0,console.warn(n))}function tf(n,e,t){return new Promise(function(i,s){setTimeout(function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}},t)})}var Dd=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ud=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zm(){let n={enabled:!0,workingColorSpace:cs,spaces:{},convert:function(s,r,a){return this.enabled!==!1&&r!==a&&r&&a&&(this.spaces[r].transfer===it&&(s.r=ln(s.r),s.g=ln(s.g),s.b=ln(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===it&&(s.r=Qs(s.r),s.g=Qs(s.g),s.b=Qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===""?Kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return rr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return rr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[cs]:{primaries:e,whitePoint:i,transfer:Kr,toXYZ:Dd,fromXYZ:Ud,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:e,whitePoint:i,transfer:it,toXYZ:Dd,fromXYZ:Ud,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:It}}}),n}var Ye=Zm();function ln(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function Qs(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var Bs,Eo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Bs===void 0&&(Bs=sr("canvas")),Bs.width=e.width,Bs.height=e.height;let s=Bs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Bs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=255*ln(r[a]/255);return i.putImageData(s,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*ln(t[i]/255)):t[i]=ln(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Jm=0,ar=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=ys(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Fc(s[a].image)):r.push(Fc(s[a]))}else r=Fc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Fc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Eo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Km=0,Oc=new R,Ht=class n extends hn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,s=1001,r=1006,a=1008,o=1023,l=1009,c=n.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=ys(),this.name="",this.source=new ar(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Oc).x}get height(){return this.source.getSize(Oc).y}get depth(){return this.source.getSize(Oc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];s!==void 0?s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i:console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Th)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case er:e.x=e.x-Math.floor(e.x);break;case tr:e.x=e.x<0?0:1;break;case ir:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case er:e.y=e.y-Math.floor(e.y);break;case tr:e.y=e.y<0?0:1;break;case ir:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null,Ht.DEFAULT_MAPPING=Th,Ht.DEFAULT_ANISOTROPY=1;var $e=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],m=l[9],x=l[2],f=l[6],v=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+f)<.1&&Math.abs(c+p+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let g=(c+1)/2,_=(p+1)/2,M=(v+1)/2,b=(h+d)/4,T=(u+x)/4,P=(m+f)/4;return g>_&&g>M?g<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(g),s=b/i,r=T/i):_>M?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=b/s,r=P/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=T/r,s=P/r),this.set(i,s,r,t),this}let y=Math.sqrt((f-m)*(f-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(f-m)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+p+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ke(this.x,e.x,t.x),this.y=ke(this.y,e.y,t.y),this.z=ke(this.z,e.z,t.z),this.w=ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ke(this.x,e,t),this.y=ke(this.y,e,t),this.z=ke(this.z,e,t),this.w=ke(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ao=class extends hn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new $e(0,0,e,t),this.scissorTest=!1,this.viewport=new $e(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new Ht(s);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:mi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ar(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qt=class extends Ao{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Qr=class extends Ht{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ji,this.minFilter=ji,this.wrapR=tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Co=class extends Ht{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ji,this.minFilter=ji,this.wrapR=tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gi=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ti):Ti.fromBufferAttribute(r,a),Ti.applyMatrix4(e.matrixWorld),this.expandByPoint(Ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Za.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Za.copy(i.boundingBox)),Za.applyMatrix4(e.matrixWorld),this.union(Za)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ti),Ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(kr),Ja.subVectors(this.max,kr),ks.subVectors(e.a,kr),zs.subVectors(e.b,kr),Gs.subVectors(e.c,kr),In.subVectors(zs,ks),Ln.subVectors(Gs,zs),ss.subVectors(ks,Gs);let t=[0,-In.z,In.y,0,-Ln.z,Ln.y,0,-ss.z,ss.y,In.z,0,-In.x,Ln.z,0,-Ln.x,ss.z,0,-ss.x,-In.y,In.x,0,-Ln.y,Ln.x,0,-ss.y,ss.x,0];return!!Bc(t,ks,zs,Gs,Ja)&&(t=[1,0,0,0,1,0,0,0,1],!!Bc(t,ks,zs,Gs,Ja)&&(Ka.crossVectors(In,Ln),t=[Ka.x,Ka.y,Ka.z],Bc(t,ks,zs,Gs,Ja)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Ti).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(nn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},nn=[new R,new R,new R,new R,new R,new R,new R,new R],Ti=new R,Za=new gi,ks=new R,zs=new R,Gs=new R,In=new R,Ln=new R,ss=new R,kr=new R,Ja=new R,Ka=new R,rs=new R;function Bc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){rs.fromArray(n,r);let o=s.x*Math.abs(rs.x)+s.y*Math.abs(rs.y)+s.z*Math.abs(rs.z),l=e.dot(rs),c=t.dot(rs),h=i.dot(rs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var $m=new gi,zr=new R,kc=new R,vi=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):$m.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zr.subVectors(e,this.center);let t=zr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=.5*(i-this.radius);this.center.addScaledVector(zr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zr.copy(e.center).add(kc)),this.expandByPoint(zr.copy(e.center).sub(kc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sn=new R,zc=new R,$a=new R,Dn=new R,Gc=new R,Qa=new R,Vc=new R,un=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,sn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=sn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(sn.copy(this.origin).addScaledVector(this.direction,t),sn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){zc.copy(e).add(t).multiplyScalar(.5),$a.copy(t).sub(e).normalize(),Dn.copy(this.origin).sub(zc);let r=.5*e.distanceTo(t),a=-this.direction.dot($a),o=Dn.dot(this.direction),l=-Dn.dot($a),c=Dn.lengthSq(),h=Math.abs(1-a*a),u,d,p,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(zc).addScaledVector($a,d),p}intersectSphere(e,t){sn.subVectors(e.center,this.origin);let i=sn.dot(this.direction),s=sn.dot(sn)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s?null:((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>s?null:((o>i||i!=i)&&(i=o),(l<s||s!=s)&&(s=l),s<0?null:this.at(i>=0?i:s,t)))}intersectsBox(e){return this.intersectBox(e,sn)!==null}intersectTriangle(e,t,i,s,r){Gc.subVectors(t,e),Qa.subVectors(i,e),Vc.crossVectors(Gc,Qa);let a,o=this.direction.dot(Vc);if(o>0){if(s)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Dn.subVectors(this.origin,e);let l=a*this.direction.dot(Qa.crossVectors(Dn,Qa));if(l<0)return null;let c=a*this.direction.dot(Gc.cross(Dn));if(c<0||l+c>o)return null;let h=-a*Dn.dot(Vc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Te=class n{constructor(e,t,i,s,r,a,o,l,c,h,u,d,p,m,x,f){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,u,d,p,m,x,f)}set(e,t,i,s,r,a,o,l,c,h,u,d,p,m,x,f){let v=this.elements;return v[0]=e,v[4]=t,v[8]=i,v[12]=s,v[1]=r,v[5]=a,v[9]=o,v[13]=l,v[2]=c,v[6]=h,v[10]=u,v[14]=d,v[3]=p,v[7]=m,v[11]=x,v[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Vs.setFromMatrixColumn(e,0).length(),r=1/Vs.setFromMatrixColumn(e,1).length(),a=1/Vs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*u,m=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+m*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=m+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,m=c*h,x=c*u;t[0]=d+x*o,t[4]=m*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-m,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,m=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,m=o*h,x=o*u;t[0]=l*h,t[4]=m*c-p,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=p*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,m=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=m*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+m,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,p=a*c,m=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=p*u-m,t[2]=m*u-p,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qm,e,e0)}lookAt(e,t,i){let s=this.elements;return ri.subVectors(e,t),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),Un.crossVectors(i,ri),Un.lengthSq()===0&&(Math.abs(i.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),Un.crossVectors(i,ri)),Un.normalize(),eo.crossVectors(ri,Un),s[0]=Un.x,s[4]=eo.x,s[8]=ri.x,s[1]=Un.y,s[5]=eo.y,s[9]=ri.y,s[2]=Un.z,s[6]=eo.z,s[10]=ri.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],m=i[2],x=i[6],f=i[10],v=i[14],y=i[3],g=i[7],_=i[11],M=i[15],b=s[0],T=s[4],P=s[8],w=s[12],A=s[1],N=s[5],D=s[9],G=s[13],U=s[2],V=s[6],W=s[10],J=s[14],K=s[3],ce=s[7],be=s[11],me=s[15];return r[0]=a*b+o*A+l*U+c*K,r[4]=a*T+o*N+l*V+c*ce,r[8]=a*P+o*D+l*W+c*be,r[12]=a*w+o*G+l*J+c*me,r[1]=h*b+u*A+d*U+p*K,r[5]=h*T+u*N+d*V+p*ce,r[9]=h*P+u*D+d*W+p*be,r[13]=h*w+u*G+d*J+p*me,r[2]=m*b+x*A+f*U+v*K,r[6]=m*T+x*N+f*V+v*ce,r[10]=m*P+x*D+f*W+v*be,r[14]=m*w+x*G+f*J+v*me,r[3]=y*b+g*A+_*U+M*K,r[7]=y*T+g*N+_*V+M*ce,r[11]=y*P+g*D+_*W+M*be,r[15]=y*w+g*G+_*J+M*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*p-i*l*p)+e[7]*(+t*l*p-t*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+e[11]*(+t*c*u-t*o*p-r*a*u+i*a*p+r*o*h-i*c*h)+e[15]*(-s*o*h-t*l*u+t*o*d+s*a*u-i*a*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],m=e[12],x=e[13],f=e[14],v=e[15],y=u*f*c-x*d*c+x*l*p-o*f*p-u*l*v+o*d*v,g=m*d*c-h*f*c-m*l*p+a*f*p+h*l*v-a*d*v,_=h*x*c-m*u*c+m*o*p-a*x*p-h*o*v+a*u*v,M=m*u*l-h*x*l-m*o*d+a*x*d+h*o*f-a*u*f,b=t*y+i*g+s*_+r*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/b;return e[0]=y*T,e[1]=(x*d*r-u*f*r-x*s*p+i*f*p+u*s*v-i*d*v)*T,e[2]=(o*f*r-x*l*r+x*s*c-i*f*c-o*s*v+i*l*v)*T,e[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*p-i*l*p)*T,e[4]=g*T,e[5]=(h*f*r-m*d*r+m*s*p-t*f*p-h*s*v+t*d*v)*T,e[6]=(m*l*r-a*f*r-m*s*c+t*f*c+a*s*v-t*l*v)*T,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*p+t*l*p)*T,e[8]=_*T,e[9]=(m*u*r-h*x*r-m*i*p+t*x*p+h*i*v-t*u*v)*T,e[10]=(a*x*r-m*o*r+m*i*c-t*x*c-a*i*v+t*o*v)*T,e[11]=(h*o*r-a*u*r-h*i*c+t*u*c+a*i*p-t*o*p)*T,e[12]=M*T,e[13]=(h*x*s-m*u*s+m*i*d-t*x*d-h*i*f+t*u*f)*T,e[14]=(m*o*s-a*x*s-m*i*l+t*x*l+a*i*f-t*o*f)*T,e[15]=(a*u*s-h*o*s+h*i*l-t*u*l-a*i*d+t*o*d)*T,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,m=r*u,x=a*h,f=a*u,v=o*u,y=l*c,g=l*h,_=l*u,M=i.x,b=i.y,T=i.z;return s[0]=(1-(x+v))*M,s[1]=(p+_)*M,s[2]=(m-g)*M,s[3]=0,s[4]=(p-_)*b,s[5]=(1-(d+v))*b,s[6]=(f+y)*b,s[7]=0,s[8]=(m+g)*T,s[9]=(f-y)*T,s[10]=(1-(d+x))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Vs.set(s[0],s[1],s[2]).length(),a=Vs.set(s[4],s[5],s[6]).length(),o=Vs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ei.copy(this);let l=1/r,c=1/a,h=1/o;return Ei.elements[0]*=l,Ei.elements[1]*=l,Ei.elements[2]*=l,Ei.elements[4]*=c,Ei.elements[5]*=c,Ei.elements[6]*=c,Ei.elements[8]*=h,Ei.elements[9]*=h,Ei.elements[10]*=h,t.setFromRotationMatrix(Ei),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=2e3,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),p=(i+s)/(i-s),m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===cn)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else{if(o!==$r)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);m=-a/(a-r),x=-a*r/(a-r)}return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=2e3,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),p=-(i+s)/(i-s),m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===cn)m=-2/(a-r),x=-(a+r)/(a-r);else{if(o!==$r)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=-1/(a-r),x=-r/(a-r)}return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Vs=new R,Ei=new Te,Qm=new R(0,0,0),e0=new R(1,1,1),Un=new R,eo=new R,ri=new R,Nd=new Te,Fd=new Ci,li=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Nd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fd.setFromEuler(this),this.setFromQuaternion(Fd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};li.DEFAULT_ORDER="XYZ";var ea=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},t0=0,Od=new R,Hs=new Ci,rn=new Te,to=new R,Gr=new R,i0=new R,n0=new Ci,Bd=new R(1,0,0),kd=new R(0,1,0),zd=new R(0,0,1),Gd={type:"added"},s0={type:"removed"},Ws={type:"childadded",child:null},Hc={type:"childremoved",child:null},wt=class n extends hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new R,t=new li,i=new Ci,s=new R(1,1,1);t._onChange(function(){i.setFromEuler(t,!1)}),i._onChange(function(){t.setFromQuaternion(i,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Te},normalMatrix:{value:new Ne}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.premultiply(Hs),this}rotateX(e){return this.rotateOnAxis(Bd,e)}rotateY(e){return this.rotateOnAxis(kd,e)}rotateZ(e){return this.rotateOnAxis(zd,e)}translateOnAxis(e,t){return Od.copy(e).applyQuaternion(this.quaternion),this.position.add(Od.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bd,e)}translateY(e){return this.translateOnAxis(kd,e)}translateZ(e){return this.translateOnAxis(zd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?to.copy(e):to.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rn.lookAt(Gr,to,this.up):rn.lookAt(to,Gr,this.up),this.quaternion.setFromRotationMatrix(rn),s&&(rn.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(rn),this.quaternion.premultiply(Hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gd),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(s0),Hc.child=e,this.dispatchEvent(Hc),Hc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rn.multiply(e.parent.matrixWorld)),e.applyMatrix4(rn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gd),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,e,i0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,n0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};wt.DEFAULT_UP=new R(0,1,0),wt.DEFAULT_MATRIX_AUTO_UPDATE=!0,wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ai=new R,an=new R,Wc=new R,on=new R,Xs=new R,js=new R,Vd=new R,Xc=new R,jc=new R,qc=new R,Yc=new $e,Zc=new $e,Jc=new $e,$t=class n{constructor(e=new R,t=new R,i=new R){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ai.subVectors(e,t),s.cross(Ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ai.subVectors(s,t),an.subVectors(i,t),Wc.subVectors(e,t);let a=Ai.dot(Ai),o=Ai.dot(an),l=Ai.dot(Wc),c=an.dot(an),h=an.dot(Wc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-p-m,m,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,on)!==null&&on.x>=0&&on.y>=0&&on.x+on.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,on)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,on.x),l.addScaledVector(a,on.y),l.addScaledVector(o,on.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Yc.setScalar(0),Zc.setScalar(0),Jc.setScalar(0),Yc.fromBufferAttribute(e,t),Zc.fromBufferAttribute(e,i),Jc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Yc,r.x),a.addScaledVector(Zc,r.y),a.addScaledVector(Jc,r.z),a}static isFrontFacing(e,t,i,s){return Ai.subVectors(i,t),an.subVectors(e,t),Ai.cross(an).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ai.subVectors(this.c,this.b),an.subVectors(this.a,this.b),.5*Ai.cross(an).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Xs.subVectors(s,i),js.subVectors(r,i),Xc.subVectors(e,i);let l=Xs.dot(Xc),c=js.dot(Xc);if(l<=0&&c<=0)return t.copy(i);jc.subVectors(e,s);let h=Xs.dot(jc),u=js.dot(jc);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(Xs,a);qc.subVectors(e,r);let p=Xs.dot(qc),m=js.dot(qc);if(m>=0&&p<=m)return t.copy(r);let x=p*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(js,o);let f=h*m-p*u;if(f<=0&&u-h>=0&&p-m>=0)return Vd.subVectors(r,s),o=(u-h)/(u-h+(p-m)),t.copy(s).addScaledVector(Vd,o);let v=1/(f+x+d);return a=x*v,o=d*v,t.copy(i).addScaledVector(Xs,a).addScaledVector(js,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nn={h:0,s:0,l:0},io={h:0,s:0,l:0};function Kc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}var xe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Ye.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ye.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ye.workingColorSpace){if(e=dh(e,1),t=ke(t,0,1),i=ke(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Kc(a,r,e+1/3),this.g=Kc(a,r,e),this.b=Kc(a,r,e-1/3)}return Ye.colorSpaceToWorking(this,s),this}setStyle(e,t=It){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){let i=nf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ln(e.r),this.g=ln(e.g),this.b=ln(e.b),this}copyLinearToSRGB(e){return this.r=Qs(e.r),this.g=Qs(e.g),this.b=Qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return Ye.workingToColorSpace(Vt.copy(this),e),65536*Math.round(ke(255*Vt.r,0,255))+256*Math.round(ke(255*Vt.g,0,255))+Math.round(ke(255*Vt.b,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.workingToColorSpace(Vt.copy(this),t);let i=Vt.r,s=Vt.g,r=Vt.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ye.workingColorSpace){return Ye.workingToColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=It){Ye.workingToColorSpace(Vt.copy(this),e);let t=Vt.r,i=Vt.g,s=Vt.b;return e!==It?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*s)})`}offsetHSL(e,t,i){return this.getHSL(Nn),this.setHSL(Nn.h+e,Nn.s+t,Nn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Nn),e.getHSL(io);let i=qr(Nn.h,io.h,t),s=qr(Nn.s,io.s,t),r=qr(Nn.l,io.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vt=new xe;xe.NAMES=nf;var r0=0,Ri=class extends hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=ys(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ls,this.stencilZFail=ls,this.stencilZPass=ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];s!==void 0?s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ls&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ls&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ls&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Yt=class extends Ri{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},cx=a0();function a0(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,s[l]=24,s[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,s[l]=-c-1,s[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,s[l]=13,s[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,s[l]=24,s[256|l]=24):(i[l]=31744,i[256|l]=64512,s[l]=13,s[256|l]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}var _t=new R,no=new ee,o0=0,Tt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:o0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=uh,this.updateRanges=[],this.gpuType=Di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)no.fromBufferAttribute(this,t),no.applyMatrix3(e),this.setXY(t,no.x,no.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ks(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=qt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ks(t,this.array)),t}setX(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ks(t,this.array)),t}setY(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ks(t,this.array)),t}setZ(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ks(t,this.array)),t}setW(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),i=qt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),i=qt(i,this.array),s=qt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),i=qt(i,this.array),s=qt(s,this.array),r=qt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==uh&&(e.usage=this.usage),e}};var ta=class extends Tt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ia=class extends Tt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ye=class extends Tt{constructor(e,t,i){super(new Float32Array(e),t,i)}},l0=0,fi=new Te,$c=new wt,qs=new R,ai=new gi,Vr=new gi,Pt=new R,qe=class n extends hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lu(e)?ia:ta)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ne().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return fi.makeRotationFromQuaternion(e),this.applyMatrix4(fi),this}rotateX(e){return fi.makeRotationX(e),this.applyMatrix4(fi),this}rotateY(e){return fi.makeRotationY(e),this.applyMatrix4(fi),this}rotateZ(e){return fi.makeRotationZ(e),this.applyMatrix4(fi),this}translate(e,t,i){return fi.makeTranslation(e,t,i),this.applyMatrix4(fi),this}scale(e,t,i){return fi.makeScale(e,t,i),this.applyMatrix4(fi),this}lookAt(e){return $c.lookAt(e),$c.updateMatrix(),this.applyMatrix4($c.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ye(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(Pt.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(Pt),Pt.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(Pt)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new R,1/0);if(e){let i=this.boundingSphere.center;if(ai.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Vr.setFromBufferAttribute(o),this.morphTargetsRelative?(Pt.addVectors(ai.min,Vr.min),ai.expandByPoint(Pt),Pt.addVectors(ai.max,Vr.max),ai.expandByPoint(Pt)):(ai.expandByPoint(Vr.min),ai.expandByPoint(Vr.max))}ai.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Pt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Pt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Pt.fromBufferAttribute(o,c),l&&(qs.fromBufferAttribute(e,c),Pt.add(qs)),s=Math.max(s,i.distanceToSquared(Pt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<i.count;P++)o[P]=new R,l[P]=new R;let c=new R,h=new R,u=new R,d=new ee,p=new ee,m=new ee,x=new R,f=new R;function v(P,w,A){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,A),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,w),m.fromBufferAttribute(r,A),h.sub(c),u.sub(c),p.sub(d),m.sub(d);let N=1/(p.x*m.y-m.x*p.y);isFinite(N)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(N),f.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(N),o[P].add(x),o[w].add(x),o[A].add(x),l[P].add(f),l[w].add(f),l[A].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let P=0,w=y.length;P<w;++P){let A=y[P],N=A.start;for(let D=N,G=N+A.count;D<G;D+=3)v(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let g=new R,_=new R,M=new R,b=new R;function T(P){M.fromBufferAttribute(s,P),b.copy(M);let w=o[P];g.copy(w),g.sub(M.multiplyScalar(M.dot(w))).normalize(),_.crossVectors(b,w);let A=_.dot(l[P])<0?-1:1;a.setXYZW(P,g.x,g.y,g.z,A)}for(let P=0,w=y.length;P<w;++P){let A=y[P],N=A.start;for(let D=N,G=N+A.count;D<G;D+=3)T(e.getX(D+0)),T(e.getX(D+1)),T(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Tt(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new R,r=new R,a=new R,o=new R,l=new R,c=new R,h=new R,u=new R;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),x=e.getX(d+1),f=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,f),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,f),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Pt.fromBufferAttribute(e,t),Pt.normalize(),e.setXYZ(t,Pt.x,Pt.y,Pt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,m=0;for(let x=0,f=l.length;x<f;x++){p=o.isInterleavedBufferAttribute?l[x]*o.data.stride+o.offset:l[x]*h;for(let v=0;v<h;v++)d[m++]=c[p++]}return new Tt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=e(s[o],i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hd=new Te,as=new un,so=new vi,Wd=new R,ro=new R,ao=new R,oo=new R,Qc=new R,lo=new R,Xd=new R,co=new R,Qe=class extends wt{constructor(e=new qe,t=new Yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){lo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Qc.fromBufferAttribute(u,e),a?lo.addScaledVector(Qc,h):lo.addScaledVector(Qc.sub(t),h))}t.add(lo)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;if(s!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),so.copy(i.boundingSphere),so.applyMatrix4(r),as.copy(e.ray).recast(e.near),so.containsPoint(as.origin)===!1&&(as.intersectSphere(so,Wd)===null||as.origin.distanceToSquared(Wd)>(e.far-e.near)**2))return;Hd.copy(r).invert(),as.copy(e.ray).applyMatrix4(Hd),i.boundingBox!==null&&as.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,as)}}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let f=d[m],v=a[f.materialIndex];for(let y=Math.max(f.start,p.start),g=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));y<g;y+=3)s=ho(this,v,e,i,c,h,u,o.getX(y),o.getX(y+1),o.getX(y+2)),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,t.push(s))}else for(let m=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);m<x;m+=3)s=ho(this,a,e,i,c,h,u,o.getX(m),o.getX(m+1),o.getX(m+2)),s&&(s.faceIndex=Math.floor(m/3),t.push(s));else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let f=d[m],v=a[f.materialIndex];for(let y=Math.max(f.start,p.start),g=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));y<g;y+=3)s=ho(this,v,e,i,c,h,u,y,y+1,y+2),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,t.push(s))}else for(let m=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);m<x;m+=3)s=ho(this,a,e,i,c,h,u,m,m+1,m+2),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}};function ho(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,ro),n.getVertexPosition(l,ao),n.getVertexPosition(c,oo);let h=(function(u,d,p,m,x,f,v,y){let g;if(g=d.side===1?m.intersectTriangle(v,f,x,!0,y):m.intersectTriangle(x,f,v,d.side===0,y),g===null)return null;co.copy(y),co.applyMatrix4(u.matrixWorld);let _=p.ray.origin.distanceTo(co);return _<p.near||_>p.far?null:{distance:_,point:co.clone(),object:u}})(n,e,t,i,ro,ao,oo,Xd);if(h){let u=new R;$t.getBarycoord(Xd,ro,ao,oo,u),s&&(h.uv=$t.getInterpolatedAttribute(s,o,l,c,u,new ee)),r&&(h.uv1=$t.getInterpolatedAttribute(r,o,l,c,u,new ee)),a&&(h.normal=$t.getInterpolatedAttribute(a,o,l,c,u,new R),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new R,materialIndex:0};$t.getNormal(ro,ao,oo,d.normal),h.face=d,h.barycoord=u}return h}var Lt=class n extends qe{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;function m(x,f,v,y,g,_,M,b,T,P,w){let A=_/T,N=M/P,D=_/2,G=M/2,U=b/2,V=T+1,W=P+1,J=0,K=0,ce=new R;for(let be=0;be<W;be++){let me=be*N-G;for(let Ee=0;Ee<V;Ee++){let se=Ee*A-D;ce[x]=se*y,ce[f]=me*g,ce[v]=U,c.push(ce.x,ce.y,ce.z),ce[x]=0,ce[f]=0,ce[v]=b>0?1:-1,h.push(ce.x,ce.y,ce.z),u.push(Ee/T),u.push(1-be/P),J+=1}}for(let be=0;be<P;be++)for(let me=0;me<T;me++){let Ee=d+me+V*be,se=d+me+V*(be+1),re=d+(me+1)+V*(be+1),Q=d+(me+1)+V*be;l.push(Ee,se,Q),l.push(se,re,Q),K+=6}o.addGroup(p,K,w),p+=K,d+=J}m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function _s(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Wt(n){let e={};for(let t=0;t<n.length;t++){let i=_s(n[t]);for(let s in i)e[s]=i[s]}return e}function cu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ye.workingColorSpace}var sf={clone:_s,merge:Wt},lt=class extends Ri{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_s(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let s=0;s<t.length;s++)i.push(t[s].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},or=class extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fn=new R,jd=new ee,qd=new ee,vt=class extends or{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*nr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*$s*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*nr*Math.atan(Math.tan(.5*$s*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Fn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fn.x,Fn.y).multiplyScalar(-e/Fn.z),Fn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fn.x,Fn.y).multiplyScalar(-e/Fn.z)}getViewSize(e,t){return this.getViewBounds(e,jd,qd),t.subVectors(qd,jd)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*$s*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ys=-90,Ro=class extends wt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vt(Ys,1,e,t);s.layers=this.layers,this.add(s);let r=new vt(Ys,1,e,t);r.layers=this.layers,this.add(r);let a=new vt(Ys,1,e,t);a.layers=this.layers,this.add(a);let o=new vt(Ys,1,e,t);o.layers=this.layers,this.add(o);let l=new vt(Ys,1,e,t);l.layers=this.layers,this.add(l);let c=new vt(Ys,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===cn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==$r)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},na=class extends Ht{constructor(e=[],t=301,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Po=class extends Qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new na(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Lt(5,5,5),r=new lt({name:"CubemapFromEquirect",uniforms:_s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=t;let a=new Qe(s,r),o=t.minFilter;return t.minFilter===xn&&(t.minFilter=mi),new Ro(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},rt=class extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},c0={type:"move"},lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let f=t.getJointPose(x,i),v=this._getHandJoint(c,x);f!==null&&(v.matrix.fromArray(f.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=f.radius),v.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(c0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new rt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var ci=class extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var hx=new R;var ux=new R,dx=new R,px=new R,fx=new ee,mx=new ee,gx=new Te,vx=new R,xx=new R,yx=new R,_x=new ee,Mx=new ee,bx=new ee;var Sx=new R,wx=new R;var Tx=new R,Ex=new $e,Ax=new $e,Cx=new R,Rx=new Te,Px=new R,Ix=new vi,Lx=new Te,Dx=new un;var cr=class extends Ht{constructor(e=null,t=1,i=1,s,r,a,o,l,c=1003,h=1003,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ux=new Te,Nx=new Te;var Pi=class extends Tt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Zs=new Te,Yd=new Te,uo=[],Zd=new gi,h0=new Te,Hr=new Qe,Wr=new vi,dn=class extends Qe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pi(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,h0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Zs),Zd.copy(e.boundingBox).applyMatrix4(Zs),this.boundingBox.union(Zd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Zs),Wr.copy(e.boundingSphere).applyMatrix4(Zs),this.boundingSphere.union(Wr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=e*(i.length+1)+1;for(let a=0;a<i.length;a++)i[a]=s[r+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(i),e.ray.intersectsSphere(Wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zs),Yd.multiplyMatrices(i,Zs),Hr.matrixWorld=Yd,Hr.raycast(e,uo);for(let a=0,o=uo.length;a<o;a++){let l=uo[a];l.instanceId=r,l.object=this,t.push(l)}uo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Pi(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new cr(new Float32Array(s*this.count),s,this.count,Ml,Di));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},eh=new R,u0=new R,d0=new Ne,Wi=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=eh.subVectors(i,t).cross(u0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(eh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||d0.getNormalMatrix(e),s=this.coplanarPoint(eh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},os=new vi,p0=new ee(.5,.5),po=new R,kn=class{constructor(e=new Wi,t=new Wi,i=new Wi,s=new Wi,r=new Wi,a=new Wi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],m=r[8],x=r[9],f=r[10],v=r[11],y=r[12],g=r[13],_=r[14],M=r[15];if(s[0].setComponents(c-a,p-h,v-m,M-y).normalize(),s[1].setComponents(c+a,p+h,v+m,M+y).normalize(),s[2].setComponents(c+o,p+u,v+x,M+g).normalize(),s[3].setComponents(c-o,p-u,v-x,M-g).normalize(),i)s[4].setComponents(l,d,f,_).normalize(),s[5].setComponents(c-l,p-d,v-f,M-_).normalize();else if(s[4].setComponents(c-l,p-d,v-f,M-_).normalize(),t===cn)s[5].setComponents(c+l,p+d,v+f,M+_).normalize();else{if(t!==$r)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);s[5].setComponents(l,d,f,_).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(e){os.center.set(0,0,0);let t=p0.distanceTo(e.center);return os.radius=.7071067811865476+t,os.applyMatrix4(e.matrixWorld),this.intersectsSphere(os)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(po.x=s.normal.x>0?e.max.x:e.min.x,po.y=s.normal.y>0?e.max.y:e.min.y,po.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(po)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Vi=new Te,Hi=new kn,Io=class n{constructor(){this.coordinateSystem=cn}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let s=t.cameras[i];if(Vi.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),Hi.setFromProjectionMatrix(Vi,s.coordinateSystem,s.reversedDepth),Hi.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let s=t.cameras[i];if(Vi.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),Hi.setFromProjectionMatrix(Vi,s.coordinateSystem,s.reversedDepth),Hi.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let s=t.cameras[i];if(Vi.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),Hi.setFromProjectionMatrix(Vi,s.coordinateSystem,s.reversedDepth),Hi.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let s=t.cameras[i];if(Vi.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),Hi.setFromProjectionMatrix(Vi,s.coordinateSystem,s.reversedDepth),Hi.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let s=t.cameras[i];if(Vi.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),Hi.setFromProjectionMatrix(Vi,s.coordinateSystem,s.reversedDepth),Hi.containsPoint(e))return!0}return!1}clone(){return new n}};var ph=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,s){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=s}reset(){this.list.length=0,this.index=0}},Fx=new Te,Ox=new xe(1,1,1),Bx=new kn,kx=new Io,zx=new gi,Gx=new vi,Vx=new R,Hx=new R,Wx=new R,Xx=new ph,jx=new Qe;var qx=new R,Yx=new R,Zx=new Te,Jx=new un,Kx=new vi,$x=new R,Qx=new R;var ey=new R,ty=new R;var Lo=class extends Ri{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Jd=new Te,fh=new un,fo=new vi,mo=new R,sa=class extends wt{constructor(e=new qe,t=new Lo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),fo.copy(i.boundingSphere),fo.applyMatrix4(s),fo.radius+=r,e.ray.intersectsSphere(fo)===!1)return;Jd.copy(s).invert(),fh.copy(e.ray).applyMatrix4(Jd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null)for(let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);u<d;u++){let p=c.getX(u);mo.fromBufferAttribute(h,p),Kd(mo,p,l,s,e,t,this)}else for(let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);u<d;u++)mo.fromBufferAttribute(h,u),Kd(mo,u,l,s,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Kd(n,e,t,i,s,r,a){let o=fh.distanceSqToPoint(n);if(o<t){let l=new R;fh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ra=class extends Ht{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},hs=class extends Ht{constructor(e,t,i=1014,s,r,a,o=1003,l=1003,c,h=1026,u=1){if(h!==Sa&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:u},s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ar(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},aa=class extends Ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},hr=class n extends qe{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,p=2*u+d,m=2*i+r,x=s+1,f=new R,v=new R;for(let y=0;y<=m;y++){let g=0,_=0,M=0,b=0;if(y<=i){let w=y/i,A=w*Math.PI/2;_=-h-e*Math.cos(A),M=e*Math.sin(A),b=-e*Math.cos(A),g=w*u}else if(y<=i+r){let w=(y-i)/r;_=w*t-h,M=e,b=0,g=u+w*d}else{let w=(y-i-r)/i,A=w*Math.PI/2;_=h+e*Math.sin(A),M=e*Math.cos(A),b=e*Math.sin(A),g=u+d+w*u}let T=Math.max(0,Math.min(1,g/p)),P=0;y===0?P=.5/s:y===m&&(P=-.5/s);for(let w=0;w<=s;w++){let A=w/s,N=A*Math.PI*2,D=Math.sin(N),G=Math.cos(N);v.x=-M*G,v.y=_,v.z=M*D,o.push(v.x,v.y,v.z),f.set(-M*G,b,M*D),f.normalize(),l.push(f.x,f.y,f.z),c.push(A+P,T)}if(y>0){let w=(y-1)*x;for(let A=0;A<s;A++){let N=w+A,D=w+A+1,G=y*x+A,U=y*x+A+1;a.push(N,D,G),a.push(D,U,G)}}}this.setIndex(a),this.setAttribute("position",new ye(o,3)),this.setAttribute("normal",new ye(l,3)),this.setAttribute("uv",new ye(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Do=class n extends qe{constructor(e=1,t=32,i=0,s=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new R,h=new ee;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=i+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ye(a,3)),this.setAttribute("normal",new ye(o,3)),this.setAttribute("uv",new ye(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Zt=class n extends qe{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],m=0,x=[],f=i/2,v=0;function y(g){let _=m,M=new ee,b=new R,T=0,P=g===!0?e:t,w=g===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,f*w,0),d.push(0,w,0),p.push(.5,.5),m++;let A=m;for(let N=0;N<=s;N++){let D=N/s*l+o,G=Math.cos(D),U=Math.sin(D);b.x=P*U,b.y=f*w,b.z=P*G,u.push(b.x,b.y,b.z),d.push(0,w,0),M.x=.5*G+.5,M.y=.5*U*w+.5,p.push(M.x,M.y),m++}for(let N=0;N<s;N++){let D=_+N,G=A+N;g===!0?h.push(G,G+1,D):h.push(G+1,G,D),T+=3}c.addGroup(v,T,g===!0?1:2),v+=T}(function(){let g=new R,_=new R,M=0,b=(t-e)/i;for(let T=0;T<=r;T++){let P=[],w=T/r,A=w*(t-e)+e;for(let N=0;N<=s;N++){let D=N/s,G=D*l+o,U=Math.sin(G),V=Math.cos(G);_.x=A*U,_.y=-w*i+f,_.z=A*V,u.push(_.x,_.y,_.z),g.set(U,b,V).normalize(),d.push(g.x,g.y,g.z),p.push(D,1-w),P.push(m++)}x.push(P)}for(let T=0;T<s;T++)for(let P=0;P<r;P++){let w=x[P][T],A=x[P+1][T],N=x[P+1][T+1],D=x[P][T+1];(e>0||P!==0)&&(h.push(w,A,D),M+=3),(t>0||P!==r-1)&&(h.push(A,N,D),M+=3)}c.addGroup(v,M,0),v+=M})(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ye(u,3)),this.setAttribute("normal",new ye(d,3)),this.setAttribute("uv",new ye(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ur=class n extends Zt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=2*Math.PI){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},zn=class n extends qe{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];function o(p,m,x,f){let v=f+1,y=[];for(let g=0;g<=v;g++){y[g]=[];let _=p.clone().lerp(x,g/v),M=m.clone().lerp(x,g/v),b=v-g;for(let T=0;T<=b;T++)y[g][T]=T===0&&g===v?_:_.clone().lerp(M,T/b)}for(let g=0;g<v;g++)for(let _=0;_<2*(v-g)-1;_++){let M=Math.floor(_/2);_%2==0?(l(y[g][M+1]),l(y[g+1][M]),l(y[g][M])):(l(y[g][M+1]),l(y[g+1][M+1]),l(y[g+1][M]))}}function l(p){r.push(p.x,p.y,p.z)}function c(p,m){let x=3*p;m.x=e[x+0],m.y=e[x+1],m.z=e[x+2]}function h(p,m,x,f){f<0&&p.x===1&&(a[m]=p.x-1),x.x===0&&x.z===0&&(a[m]=f/2/Math.PI+.5)}function u(p){return Math.atan2(p.z,-p.x)}function d(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let m=new R,x=new R,f=new R;for(let v=0;v<t.length;v+=3)c(t[v+0],m),c(t[v+1],x),c(t[v+2],f),o(m,x,f,p)})(s),(function(p){let m=new R;for(let x=0;x<r.length;x+=3)m.x=r[x+0],m.y=r[x+1],m.z=r[x+2],m.normalize().multiplyScalar(p),r[x+0]=m.x,r[x+1]=m.y,r[x+2]=m.z})(i),(function(){let p=new R;for(let m=0;m<r.length;m+=3){p.x=r[m+0],p.y=r[m+1],p.z=r[m+2];let x=u(p)/2/Math.PI+.5,f=d(p)/Math.PI+.5;a.push(x,1-f)}(function(){let m=new R,x=new R,f=new R,v=new R,y=new ee,g=new ee,_=new ee;for(let M=0,b=0;M<r.length;M+=9,b+=6){m.set(r[M+0],r[M+1],r[M+2]),x.set(r[M+3],r[M+4],r[M+5]),f.set(r[M+6],r[M+7],r[M+8]),y.set(a[b+0],a[b+1]),g.set(a[b+2],a[b+3]),_.set(a[b+4],a[b+5]),v.copy(m).add(x).add(f).divideScalar(3);let T=u(v);h(y,b+0,m,T),h(g,b+2,x,T),h(_,b+4,f,T)}})(),(function(){for(let m=0;m<a.length;m+=6){let x=a[m+0],f=a[m+2],v=a[m+4],y=Math.max(x,f,v),g=Math.min(x,f,v);y>.9&&g<.1&&(x<.2&&(a[m+0]+=1),f<.2&&(a[m+2]+=1),v<.2&&(a[m+4]+=1))}})()})(),this.setAttribute("position",new ye(r,3)),this.setAttribute("normal",new ye(r.slice(),3)),this.setAttribute("uv",new ye(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},Uo=class n extends zn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},go=new R,vo=new R,th=new R,xo=new $t,No=class extends qe{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos($s*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let m=0;m<l;m+=3){a?(c[0]=a.getX(m),c[1]=a.getX(m+1),c[2]=a.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:x,b:f,c:v}=xo;if(x.fromBufferAttribute(o,c[0]),f.fromBufferAttribute(o,c[1]),v.fromBufferAttribute(o,c[2]),xo.getNormal(th),u[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,u[1]=`${Math.round(f.x*s)},${Math.round(f.y*s)},${Math.round(f.z*s)}`,u[2]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let y=0;y<3;y++){let g=(y+1)%3,_=u[y],M=u[g],b=xo[h[y]],T=xo[h[g]],P=`${_}_${M}`,w=`${M}_${_}`;w in d&&d[w]?(th.dot(d[w].normal)<=r&&(p.push(b.x,b.y,b.z),p.push(T.x,T.y,T.z)),d[w]=null):P in d||(d[P]={index0:c[y],index1:c[g],normal:th.clone()})}}for(let m in d)if(d[m]){let{index0:x,index1:f}=d[m];go.fromBufferAttribute(o,x),vo.fromBufferAttribute(o,f),p.push(go.x,go.y,go.z),p.push(vo.x,vo.y,vo.z)}this.setAttribute("position",new ye(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},hi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;a=t||e*i[r-1];let o,l=0,c=r-1;for(;l<=c;)if(s=Math.floor(l+(c-l)/2),o=i[s]-a,o<0)l=s+1;else{if(!(o>0)){c=s;break}c=s-1}if(s=c,i[s]===a)return s/(r-1);let h=i[s];return(s+(a-h)/(i[s+1]-h))/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ee:new R);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new R,s=[],r=[],a=[],o=new R,l=new Te;for(let p=0;p<=e;p++){let m=p/e;s[p]=this.getTangentAt(m,new R)}r[0]=new R,a[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ke(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(ke(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},dr=class extends hi{constructor(e=0,t=0,i=1,s=1,r=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ee){let i=t,s=2*Math.PI,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(r=a?0:s),this.aClockwise!==!0||a||(r===s?r=-s:r-=s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Fo=class extends dr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function hu(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r;return n+e*r+t*a+i*(a*r)}}}var yo=new R,ih=new hu,nh=new hu,sh=new hu,pn=class extends hi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new R){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:h===0&&c===r-1&&(c=r-2,h=1),this.closed||c>0?o=s[(c-1)%r]:(yo.subVectors(s[0],s[1]).add(s[0]),o=yo);let u=s[c%r],d=s[(c+1)%r];if(this.closed||c+2<r?l=s[(c+2)%r]:(yo.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=yo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(l),p);x<1e-4&&(x=1),m<1e-4&&(m=x),f<1e-4&&(f=x),ih.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,m,x,f),nh.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,m,x,f),sh.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,m,x,f)}else this.curveType==="catmullrom"&&(ih.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),nh.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),sh.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return i.set(ih.calc(h),nh.calc(h),sh.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new R().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function $d(n,e,t,i,s){let r=.5*(i-e),a=.5*(s-t),o=n*n;return(2*t-2*i+r+a)*(n*o)+(-3*t+3*i-2*r-a)*o+r*n+t}function Yr(n,e,t,i){return(function(s,r){let a=1-s;return a*a*r})(n,e)+(function(s,r){return 2*(1-s)*s*r})(n,t)+(function(s,r){return s*s*r})(n,i)}function Zr(n,e,t,i,s){return(function(r,a){let o=1-r;return o*o*o*a})(n,e)+(function(r,a){let o=1-r;return 3*o*o*r*a})(n,t)+(function(r,a){return 3*(1-r)*r*r*a})(n,i)+(function(r,a){return r*r*r*a})(n,s)}var oa=class extends hi{constructor(e=new ee,t=new ee,i=new ee,s=new ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ee){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Zr(e,s.x,r.x,a.x,o.x),Zr(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Oo=class extends hi{constructor(e=new R,t=new R,i=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new R){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Zr(e,s.x,r.x,a.x,o.x),Zr(e,s.y,r.y,a.y,o.y),Zr(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},la=class extends hi{constructor(e=new ee,t=new ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ee){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},us=class extends hi{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ca=class extends hi{constructor(e=new ee,t=new ee,i=new ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ee){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Yr(e,s.x,r.x,a.x),Yr(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ha=class extends hi{constructor(e=new R,t=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new R){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Yr(e,s.x,r.x,a.x),Yr(e,s.y,r.y,a.y),Yr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ua=class extends hi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ee){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set($d(o,l.x,c.x,h.x,u.x),$d(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ee().fromArray(s))}return this}},Bo=Object.freeze({__proto__:null,ArcCurve:Fo,CatmullRomCurve3:pn,CubicBezierCurve:oa,CubicBezierCurve3:Oo,EllipseCurve:dr,LineCurve:la,LineCurve3:us,QuadraticBezierCurve:ca,QuadraticBezierCurve3:ha,SplineCurve:ua}),ko=class extends hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bo[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Bo[s.type]().fromJSON(s))}return this}},da=class extends ko{constructor(e){super(),this.type="Path",this.currentPoint=new ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new la(this.currentPoint.clone(),new ee(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new ca(this.currentPoint.clone(),new ee(e,t),new ee(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new oa(this.currentPoint.clone(),new ee(e,t),new ee(i,s),new ee(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ua(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new dr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},pa=class extends da{constructor(e){super(e),this.uuid=ys(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new da().fromJSON(s))}return this}};function f0(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Qd(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=(function(h,u,d,p){let m=[];for(let x=0,f=u.length;x<f;x++){let v=Qd(h,u[x]*p,x<f-1?u[x+1]*p:h.length,p,!1);v===v.next&&(v.steiner=!0),m.push(b0(v))}m.sort(y0);for(let x=0;x<m.length;x++)d=_0(m[x],d);return d})(n,e,r,t)),n.length>80*t){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){let p=n[d],m=n[d+1];p<o&&(o=p),m<l&&(l=m),p>h&&(h=p),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return fa(r,a,t,o,l,c,0),a}function Qd(n,e,t,i,s){let r;if(s===(function(a,o,l,c){let h=0;for(let u=o,d=l-c;u<l;u+=c)h+=(a[d]-a[u])*(a[u+1]+a[d+1]),d=u;return h})(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=ep(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=ep(a/i|0,n[a],n[a+1],r);return r&&pr(r,r.next)&&(ga(r),r=r.next),r}function ds(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!pr(i,i.next)&&pt(i.prev,i,i.next)!==0)i=i.next;else{if(ga(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function fa(n,e,t,i,s,r,a){if(!n)return;!a&&r&&(function(l,c,h,u){let d=l;do d.z===0&&(d.z=mh(d.x,d.y,c,h,u)),d.prevZ=d.prev,d.nextZ=d.next,d=d.next;while(d!==l);d.prevZ.nextZ=null,d.prevZ=null,(function(p){let m,x=1;do{let f,v=p;p=null;let y=null;for(m=0;v;){m++;let g=v,_=0;for(let b=0;b<x&&(_++,g=g.nextZ,g);b++);let M=x;for(;_>0||M>0&&g;)_!==0&&(M===0||!g||v.z<=g.z)?(f=v,v=v.nextZ,_--):(f=g,g=g.nextZ,M--),y?y.nextZ=f:p=f,f.prevZ=y,y=f;v=g}y.nextZ=null,x*=2}while(m>1)})(d)})(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?g0(n,i,s,r):m0(n))e.push(l.i,n.i,c.i),ga(n),n=c.next,o=c.next;else if((n=c)===o){a?a===1?fa(n=v0(ds(n),e),e,t,i,s,r,2):a===2&&x0(n,e,t,i,s,r):fa(ds(n),e,t,i,s,r,1);break}}}function m0(n){let e=n.prev,t=n,i=n.next;if(pt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),p=Math.max(o,l,c),m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&jr(s,o,r,l,a,c,m.x,m.y)&&pt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function g0(n,e,t,i){let s=n.prev,r=n,a=n.next;if(pt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,p=Math.min(o,l,c),m=Math.min(h,u,d),x=Math.max(o,l,c),f=Math.max(h,u,d),v=mh(p,m,e,t,i),y=mh(x,f,e,t,i),g=n.prevZ,_=n.nextZ;for(;g&&g.z>=v&&_&&_.z<=y;){if(g.x>=p&&g.x<=x&&g.y>=m&&g.y<=f&&g!==s&&g!==a&&jr(o,h,l,u,c,d,g.x,g.y)&&pt(g.prev,g,g.next)>=0||(g=g.prevZ,_.x>=p&&_.x<=x&&_.y>=m&&_.y<=f&&_!==s&&_!==a&&jr(o,h,l,u,c,d,_.x,_.y)&&pt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;g&&g.z>=v;){if(g.x>=p&&g.x<=x&&g.y>=m&&g.y<=f&&g!==s&&g!==a&&jr(o,h,l,u,c,d,g.x,g.y)&&pt(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;_&&_.z<=y;){if(_.x>=p&&_.x<=x&&_.y>=m&&_.y<=f&&_!==s&&_!==a&&jr(o,h,l,u,c,d,_.x,_.y)&&pt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function v0(n,e){let t=n;do{let i=t.prev,s=t.next.next;!pr(i,s)&&af(i,t,t.next,s)&&ma(i,s)&&ma(s,i)&&(e.push(i.i,t.i,s.i),ga(t),ga(t.next),t=n=s),t=t.next}while(t!==n);return ds(t)}function x0(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&S0(a,o)){let l=of(a,o);return a=ds(a,a.next),l=ds(l,l.next),fa(a,e,t,i,s,r,0),void fa(l,e,t,i,s,r,0)}o=o.next}a=a.next}while(a!==n)}function y0(n,e){let t=n.x-e.x;return t===0&&(t=n.y-e.y,t===0)&&(t=(n.next.y-n.y)/(n.next.x-n.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function _0(n,e){let t=(function(s,r){let a=r,o=s.x,l=s.y,c,h=-1/0;if(pr(s,a))return a;do{if(pr(s,a.next))return a.next;if(l<=a.y&&l>=a.next.y&&a.next.y!==a.y){let x=a.x+(l-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(x<=o&&x>h&&(h=x,c=a.x<a.next.x?a:a.next,x===o))return c}a=a.next}while(a!==r);if(!c)return null;let u=c,d=c.x,p=c.y,m=1/0;a=c;do{if(o>=a.x&&a.x>=d&&o!==a.x&&rf(l<p?o:h,l,d,p,l<p?h:o,l,a.x,a.y)){let x=Math.abs(l-a.y)/(o-a.x);ma(a,s)&&(x<m||x===m&&(a.x>c.x||a.x===c.x&&M0(c,a)))&&(c=a,m=x)}a=a.next}while(a!==u);return c})(n,e);if(!t)return e;let i=of(t,n);return ds(i,i.next),ds(t,t.next)}function M0(n,e){return pt(n.prev,n,e.prev)<0&&pt(e.next,n,n.next)<0}function mh(n,e,t,i,s){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*s|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*s|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function b0(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function rf(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function jr(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&rf(n,e,t,i,s,r,a,o)}function S0(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let s=t;do{if(s.i!==t.i&&s.next.i!==t.i&&s.i!==i.i&&s.next.i!==i.i&&af(s,s.next,t,i))return!0;s=s.next}while(s!==t);return!1})(n,e)&&(ma(n,e)&&ma(e,n)&&(function(t,i){let s=t,r=!1,a=(t.x+i.x)/2,o=(t.y+i.y)/2;do s.y>o!=s.next.y>o&&s.next.y!==s.y&&a<(s.next.x-s.x)*(o-s.y)/(s.next.y-s.y)+s.x&&(r=!r),s=s.next;while(s!==t);return r})(n,e)&&(pt(n.prev,n,e.prev)||pt(n,e.prev,e))||pr(n,e)&&pt(n.prev,n,n.next)>0&&pt(e.prev,e,e.next)>0)}function pt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function pr(n,e){return n.x===e.x&&n.y===e.y}function af(n,e,t,i){let s=Mo(pt(n,e,t)),r=Mo(pt(n,e,i)),a=Mo(pt(t,i,n)),o=Mo(pt(t,i,e));return s!==r&&a!==o||!(s!==0||!_o(n,t,e))||!(r!==0||!_o(n,i,e))||!(a!==0||!_o(t,n,i))||!(o!==0||!_o(t,e,i))}function _o(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Mo(n){return n>0?1:n<0?-1:0}function ma(n,e){return pt(n.prev,n,n.next)<0?pt(n,e,n.next)>=0&&pt(n,n.prev,e)>=0:pt(n,e,n.prev)<0||pt(n,n.next,e)<0}function of(n,e){let t=gh(n.i,n.x,n.y),i=gh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function ep(n,e,t,i){let s=gh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ga(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function gh(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var vh=class{static triangulate(e,t,i=2){return f0(e,t,i)}},Xi=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];tp(e),ip(i,e);let a=e.length;t.forEach(tp);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,ip(i,t[l]);let o=vh.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function tp(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function ip(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var zo=class n extends qe{constructor(e=new pa([new ee(.5,.5),new ee(-.5,.5),new ee(-.5,-.5),new ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:w0,g,_,M,b,T,P=!1;v&&(g=v.getSpacedPoints(h),P=!0,d=!1,_=v.computeFrenetFrames(h,!1),M=new R,b=new R,T=new R),d||(f=0,p=0,m=0,x=0);let w=o.extractPoints(c),A=w.shape,N=w.holes;if(!Xi.isClockWise(A)){A=A.reverse();for(let O=0,S=N.length;O<S;O++){let L=N[O];Xi.isClockWise(L)&&(N[O]=L.reverse())}}function D(O){let S=10000000000000001e-36,L=O[0];for(let B=1;B<=O.length;B++){let F=B%O.length,Y=O[F],H=Y.x-L.x,X=Y.y-L.y,ie=H*H+X*X,le=Math.max(Math.abs(Y.x),Math.abs(Y.y),Math.abs(L.x),Math.abs(L.y));ie<=S*le*le?(O.splice(F,1),B--):L=Y}}D(A),N.forEach(D);let G=N.length,U=A;for(let O=0;O<G;O++){let S=N[O];A=A.concat(S)}function V(O,S,L){return S||console.error("THREE.ExtrudeGeometry: vec does not exist"),O.clone().addScaledVector(S,L)}let W=A.length;function J(O,S,L){let B,F,Y,H=O.x-S.x,X=O.y-S.y,ie=L.x-O.x,le=L.y-O.y,ne=H*H+X*X,pe=H*le-X*ie;if(Math.abs(pe)>Number.EPSILON){let Me=Math.sqrt(ne),Ae=Math.sqrt(ie*ie+le*le),Ge=S.x-X/Me,Ze=S.y+H/Me,Je=((L.x-le/Ae-Ge)*le-(L.y+ie/Ae-Ze)*ie)/(H*le-X*ie);B=Ge+H*Je-O.x,F=Ze+X*Je-O.y;let ue=B*B+F*F;if(ue<=2)return new ee(B,F);Y=Math.sqrt(ue/2)}else{let Me=!1;H>Number.EPSILON?ie>Number.EPSILON&&(Me=!0):H<-Number.EPSILON?ie<-Number.EPSILON&&(Me=!0):Math.sign(X)===Math.sign(le)&&(Me=!0),Me?(B=-X,F=H,Y=Math.sqrt(ne)):(B=H,F=X,Y=Math.sqrt(ne/2))}return new ee(B/Y,F/Y)}let K=[];for(let O=0,S=U.length,L=S-1,B=O+1;O<S;O++,L++,B++)L===S&&(L=0),B===S&&(B=0),K[O]=J(U[O],U[L],U[B]);let ce=[],be,me,Ee=K.concat();for(let O=0,S=G;O<S;O++){let L=N[O];be=[];for(let B=0,F=L.length,Y=F-1,H=B+1;B<F;B++,Y++,H++)Y===F&&(Y=0),H===F&&(H=0),be[B]=J(L[B],L[Y],L[H]);ce.push(be),Ee=Ee.concat(be)}if(f===0)me=Xi.triangulateShape(U,N);else{let O=[],S=[];for(let L=0;L<f;L++){let B=L/f,F=p*Math.cos(B*Math.PI/2),Y=m*Math.sin(B*Math.PI/2)+x;for(let H=0,X=U.length;H<X;H++){let ie=V(U[H],K[H],Y);ge(ie.x,ie.y,-F),B===0&&O.push(ie)}for(let H=0,X=G;H<X;H++){let ie=N[H];be=ce[H];let le=[];for(let ne=0,pe=ie.length;ne<pe;ne++){let Me=V(ie[ne],be[ne],Y);ge(Me.x,Me.y,-F),B===0&&le.push(Me)}B===0&&S.push(le)}}me=Xi.triangulateShape(O,S)}let se=me.length,re=m+x;for(let O=0;O<W;O++){let S=d?V(A[O],Ee[O],re):A[O];P?(b.copy(_.normals[0]).multiplyScalar(S.x),M.copy(_.binormals[0]).multiplyScalar(S.y),T.copy(g[0]).add(b).add(M),ge(T.x,T.y,T.z)):ge(S.x,S.y,0)}for(let O=1;O<=h;O++)for(let S=0;S<W;S++){let L=d?V(A[S],Ee[S],re):A[S];P?(b.copy(_.normals[O]).multiplyScalar(L.x),M.copy(_.binormals[O]).multiplyScalar(L.y),T.copy(g[O]).add(b).add(M),ge(T.x,T.y,T.z)):ge(L.x,L.y,u/h*O)}for(let O=f-1;O>=0;O--){let S=O/f,L=p*Math.cos(S*Math.PI/2),B=m*Math.sin(S*Math.PI/2)+x;for(let F=0,Y=U.length;F<Y;F++){let H=V(U[F],K[F],B);ge(H.x,H.y,u+L)}for(let F=0,Y=N.length;F<Y;F++){let H=N[F];be=ce[F];for(let X=0,ie=H.length;X<ie;X++){let le=V(H[X],be[X],B);P?ge(le.x,le.y+g[h-1].y,g[h-1].x+L):ge(le.x,le.y,u+L)}}}function Q(O,S){let L=O.length;for(;--L>=0;){let B=L,F=L-1;F<0&&(F=O.length-1);for(let Y=0,H=h+2*f;Y<H;Y++){let X=W*Y,ie=W*(Y+1);C(S+B+X,S+F+X,S+F+ie,S+B+ie)}}}function ge(O,S,L){l.push(O),l.push(S),l.push(L)}function Re(O,S,L){E(O),E(S),E(L);let B=s.length/3,F=y.generateTopUV(i,s,B-3,B-2,B-1);z(F[0]),z(F[1]),z(F[2])}function C(O,S,L,B){E(O),E(S),E(B),E(S),E(L),E(B);let F=s.length/3,Y=y.generateSideWallUV(i,s,F-6,F-3,F-2,F-1);z(Y[0]),z(Y[1]),z(Y[3]),z(Y[1]),z(Y[2]),z(Y[3])}function E(O){s.push(l[3*O+0]),s.push(l[3*O+1]),s.push(l[3*O+2])}function z(O){r.push(O.x),r.push(O.y)}(function(){let O=s.length/3;if(d){let S=0,L=W*S;for(let B=0;B<se;B++){let F=me[B];Re(F[2]+L,F[1]+L,F[0]+L)}S=h+2*f,L=W*S;for(let B=0;B<se;B++){let F=me[B];Re(F[0]+L,F[1]+L,F[2]+L)}}else{for(let S=0;S<se;S++){let L=me[S];Re(L[2],L[1],L[0])}for(let S=0;S<se;S++){let L=me[S];Re(L[0]+W*h,L[1]+W*h,L[2]+W*h)}}i.addGroup(O,s.length/3-O,0)})(),(function(){let O=s.length/3,S=0;Q(U,S),S+=U.length;for(let L=0,B=N.length;L<B;L++){let F=N[L];Q(F,S),S+=F.length}i.addGroup(O,s.length/3-O,1)})()}this.setAttribute("position",new ye(s,3)),this.setAttribute("uv",new ye(r,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,s){if(s.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let o=t[r];s.shapes.push(o.uuid)}else s.shapes.push(t.uuid);return s.options=Object.assign({},i),i.extrudePath!==void 0&&(s.options.extrudePath=i.extrudePath.toJSON()),s})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Bo[s.type]().fromJSON(s)),new n(i,e.options)}},w0={generateTopUV:function(n,e,t,i,s){let r=e[3*t],a=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*s],h=e[3*s+1];return[new ee(r,a),new ee(o,l),new ee(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],u=e[3*i+2],d=e[3*s],p=e[3*s+1],m=e[3*s+2],x=e[3*r],f=e[3*r+1],v=e[3*r+2];return Math.abs(o-h)<Math.abs(a-c)?[new ee(a,1-l),new ee(c,1-u),new ee(d,1-m),new ee(x,1-v)]:[new ee(o,1-l),new ee(h,1-u),new ee(p,1-m),new ee(f,1-v)]}},Go=class n extends zn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Vo=class n extends qe{constructor(e=[new ee(0,-.5),new ee(.5,0),new ee(0,.5)],t=12,i=0,s=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=ke(s,0,2*Math.PI);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new R,d=new ee,p=new R,m=new R,x=new R,f=0,v=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:f=e[y+1].x-e[y].x,v=e[y+1].y-e[y].y,p.x=1*v,p.y=-f,p.z=0*v,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:f=e[y+1].x-e[y].x,v=e[y+1].y-e[y].y,p.x=1*v,p.y=-f,p.z=0*v,m.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(m)}for(let y=0;y<=t;y++){let g=i+y*h*s,_=Math.sin(g),M=Math.cos(g);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*_,u.y=e[b].y,u.z=e[b].x*M,a.push(u.x,u.y,u.z),d.x=y/t,d.y=b/(e.length-1),o.push(d.x,d.y);let T=l[3*b+0]*_,P=l[3*b+1],w=l[3*b+0]*M;c.push(T,P,w)}}for(let y=0;y<t;y++)for(let g=0;g<e.length-1;g++){let _=g+y*e.length,M=_,b=_+e.length,T=_+e.length+1,P=_+1;r.push(M,b,P),r.push(T,P,b)}this.setIndex(r),this.setAttribute("position",new ye(a,3)),this.setAttribute("uv",new ye(o,2)),this.setAttribute("normal",new ye(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Ho=class n extends zn{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ii=class n extends qe{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,p=[],m=[],x=[],f=[];for(let v=0;v<h;v++){let y=v*d-a;for(let g=0;g<c;g++){let _=g*u-r;m.push(_,-y,0),x.push(0,0,1),f.push(g/o),f.push(1-v/l)}}for(let v=0;v<l;v++)for(let y=0;y<o;y++){let g=y+c*v,_=y+c*(v+1),M=y+1+c*(v+1),b=y+1+c*v;p.push(g,_,b),p.push(_,M,b)}this.setIndex(p),this.setAttribute("position",new ye(m,3)),this.setAttribute("normal",new ye(x,3)),this.setAttribute("uv",new ye(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Wo=class n extends qe{constructor(e=.5,t=1,i=32,s=1,r=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(s=Math.max(1,s)),p=new R,m=new ee;for(let x=0;x<=s;x++){for(let f=0;f<=i;f++){let v=r+f/i*a;p.x=u*Math.cos(v),p.y=u*Math.sin(v),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let x=0;x<s;x++){let f=x*(i+1);for(let v=0;v<i;v++){let y=v+f,g=y,_=y+i+1,M=y+i+2,b=y+1;o.push(g,_,b),o.push(_,M,b)}}this.setIndex(o),this.setAttribute("position",new ye(l,3)),this.setAttribute("normal",new ye(c,3)),this.setAttribute("uv",new ye(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Xo=class n extends qe{constructor(e=new pa([new ee(0,.5),new ee(-.5,-.5),new ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=s.length/3,d=h.extractPoints(t),p=d.shape,m=d.holes;Xi.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,v=m.length;f<v;f++){let y=m[f];Xi.isClockWise(y)===!0&&(m[f]=y.reverse())}let x=Xi.triangulateShape(p,m);for(let f=0,v=m.length;f<v;f++){let y=m[f];p=p.concat(y)}for(let f=0,v=p.length;f<v;f++){let y=p[f];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let f=0,v=x.length;f<v;f++){let y=x[f],g=y[0]+u,_=y[1]+u,M=y[2]+u;i.push(g,_,M),l+=3}}this.setIndex(i),this.setAttribute("position",new ye(s,3)),this.setAttribute("normal",new ye(r,3)),this.setAttribute("uv",new ye(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let s=0,r=t.length;s<r;s++){let a=t[s];i.shapes.push(a.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}},ei=class n extends qe{constructor(e=1,t=32,i=16,s=0,r=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new R,d=new R,p=[],m=[],x=[],f=[];for(let v=0;v<=i;v++){let y=[],g=v/i,_=0;v===0&&a===0?_=.5/t:v===i&&l===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){let b=M/t;u.x=-e*Math.cos(s+b*r)*Math.sin(a+g*o),u.y=e*Math.cos(a+g*o),u.z=e*Math.sin(s+b*r)*Math.sin(a+g*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),f.push(b+_,1-g),y.push(c++)}h.push(y)}for(let v=0;v<i;v++)for(let y=0;y<t;y++){let g=h[v][y+1],_=h[v][y],M=h[v+1][y],b=h[v+1][y+1];(v!==0||a>0)&&p.push(g,_,b),(v!==i-1||l<Math.PI)&&p.push(_,M,b)}this.setIndex(p),this.setAttribute("position",new ye(m,3)),this.setAttribute("normal",new ye(x,3)),this.setAttribute("uv",new ye(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},jo=class n extends zn{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},fn=class n extends qe{constructor(e=1,t=.4,i=12,s=48,r=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new R,u=new R,d=new R;for(let p=0;p<=i;p++)for(let m=0;m<=s;m++){let x=m/s*r,f=p/i*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(x),u.y=(e+t*Math.cos(f))*Math.sin(x),u.z=t*Math.sin(f),o.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=s;m++){let x=(s+1)*p+m-1,f=(s+1)*(p-1)+m-1,v=(s+1)*(p-1)+m,y=(s+1)*p+m;a.push(x,f,y),a.push(f,v,y)}this.setIndex(a),this.setAttribute("position",new ye(o,3)),this.setAttribute("normal",new ye(l,3)),this.setAttribute("uv",new ye(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},qo=class n extends qe{constructor(e=1,t=.4,i=64,s=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:s,p:r,q:a},i=Math.floor(i),s=Math.floor(s);let o=[],l=[],c=[],h=[],u=new R,d=new R,p=new R,m=new R,x=new R,f=new R,v=new R;for(let g=0;g<=i;++g){let _=g/i*r*Math.PI*2;y(_,r,a,e,p),y(_+.01,r,a,e,m),f.subVectors(m,p),v.addVectors(m,p),x.crossVectors(f,v),v.crossVectors(x,f),x.normalize(),v.normalize();for(let M=0;M<=s;++M){let b=M/s*Math.PI*2,T=-t*Math.cos(b),P=t*Math.sin(b);u.x=p.x+(T*v.x+P*x.x),u.y=p.y+(T*v.y+P*x.y),u.z=p.z+(T*v.z+P*x.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(g/i),h.push(M/s)}}for(let g=1;g<=i;g++)for(let _=1;_<=s;_++){let M=(s+1)*(g-1)+(_-1),b=(s+1)*g+(_-1),T=(s+1)*g+_,P=(s+1)*(g-1)+_;o.push(M,b,P),o.push(b,T,P)}function y(g,_,M,b,T){let P=Math.cos(g),w=Math.sin(g),A=M/_*g,N=Math.cos(A);T.x=b*(2+N)*.5*P,T.y=b*(2+N)*w*.5,T.z=b*Math.sin(A)*.5}this.setIndex(o),this.setAttribute("position",new ye(l,3)),this.setAttribute("normal",new ye(c,3)),this.setAttribute("uv",new ye(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Yo=class n extends qe{constructor(e=new ha(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new R,l=new R,c=new ee,h=new R,u=[],d=[],p=[],m=[];function x(f){h=e.getPointAt(f/t,h);let v=a.normals[f],y=a.binormals[f];for(let g=0;g<=s;g++){let _=g/s*Math.PI*2,M=Math.sin(_),b=-Math.cos(_);l.x=b*v.x+M*y.x,l.y=b*v.y+M*y.y,l.z=b*v.z+M*y.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)x(f);x(r===!1?t:0),(function(){for(let f=0;f<=t;f++)for(let v=0;v<=s;v++)c.x=f/t,c.y=v/s,p.push(c.x,c.y)})(),(function(){for(let f=1;f<=t;f++)for(let v=1;v<=s;v++){let y=(s+1)*(f-1)+(v-1),g=(s+1)*f+(v-1),_=(s+1)*f+v,M=(s+1)*(f-1)+v;m.push(y,g,M),m.push(g,_,M)}})()})(),this.setIndex(m),this.setAttribute("position",new ye(u,3)),this.setAttribute("normal",new ye(d,3)),this.setAttribute("uv",new ye(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Bo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Zo=class extends qe{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,s=new R,r=new R;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,m=d+u.count;p<m;p+=3)for(let x=0;x<3;x++){let f=o.getX(p+x),v=o.getX(p+(x+1)%3);s.fromBufferAttribute(a,f),r.fromBufferAttribute(a,v),np(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;s.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),np(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new ye(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function np(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(s)!==!0&&(t.add(i),t.add(s),!0)}var iy=Object.freeze({__proto__:null,BoxGeometry:Lt,CapsuleGeometry:hr,CircleGeometry:Do,ConeGeometry:ur,CylinderGeometry:Zt,DodecahedronGeometry:Uo,EdgesGeometry:No,ExtrudeGeometry:zo,IcosahedronGeometry:Go,LatheGeometry:Vo,OctahedronGeometry:Ho,PlaneGeometry:Ii,PolyhedronGeometry:zn,RingGeometry:Wo,ShapeGeometry:Xo,SphereGeometry:ei,TetrahedronGeometry:jo,TorusGeometry:fn,TorusKnotGeometry:qo,TubeGeometry:Yo,WireframeGeometry:Zo});var ti=class extends Ri{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var va=class extends Ri{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new xe(16777215),this.specular=new xe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ps=class extends Ri{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fr=class extends Ri{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Jo=class extends Ri{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function bo(n,e){return n&&n.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n):n}function T0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var fs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];i:{e:{let a;t:{n:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break i}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ko=class extends fs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lh,endingEnd:lh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ch:r=e,o=2*t-i;break;case hh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ch:a=e,l=2*i-t;break;case hh:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(i-t)/(s-t),x=m*m,f=x*m,v=-d*f+2*d*x-d*m,y=(1+d)*f+(-1.5-2*d)*x+(-.5+d)*m+1,g=(-1-p)*f+(1.5+p)*x+.5*m,_=p*f-p*x;for(let M=0;M!==o;++M)r[M]=v*a[h+M]+y*a[c+M]+g*a[l+M]+_*a[u+M];return r}},$o=class extends fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Qo=class extends fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},oi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=bo(t,this.TimeBufferType),this.values=bo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:bo(e.times,Array),values:bo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ko(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Jr:t=this.InterpolantFactoryMethodDiscrete;break;case To:t=this.InterpolantFactoryMethodLinear;break;case So:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jr;case this.InterpolantFactoryMethodLinear:return To;case this.InterpolantFactoryMethodSmooth:return So}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&T0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===So,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*i,u=h-i,d=h+i;for(let p=0;p!==i;++p){let m=t[h+p];if(m!==t[u+p]||m!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};oi.prototype.ValueTypeName="",oi.prototype.TimeBufferType=Float32Array,oi.prototype.ValueBufferType=Float32Array,oi.prototype.DefaultInterpolation=To;var On=class extends oi{constructor(e,t,i){super(e,t,i)}};On.prototype.ValueTypeName="bool",On.prototype.ValueBufferType=Array,On.prototype.DefaultInterpolation=Jr,On.prototype.InterpolantFactoryMethodLinear=void 0,On.prototype.InterpolantFactoryMethodSmooth=void 0;var el=class extends oi{constructor(e,t,i,s){super(e,t,i,s)}};el.prototype.ValueTypeName="color";var tl=class extends oi{constructor(e,t,i,s){super(e,t,i,s)}};tl.prototype.ValueTypeName="number";var il=class extends fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ci.slerpFlat(r,0,a,c-o,a,c,l);return r}},xa=class extends oi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new il(this.times,this.values,this.getValueSize(),e)}};xa.prototype.ValueTypeName="quaternion",xa.prototype.InterpolantFactoryMethodSmooth=void 0;var Bn=class extends oi{constructor(e,t,i){super(e,t,i)}};Bn.prototype.ValueTypeName="string",Bn.prototype.ValueBufferType=Array,Bn.prototype.DefaultInterpolation=Jr,Bn.prototype.InterpolantFactoryMethodLinear=void 0,Bn.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends oi{constructor(e,t,i,s){super(e,t,i,s)}};nl.prototype.ValueTypeName="vector";var wo={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},sl=class{constructor(e,t,i){let s=this,r,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){l++,a===!1&&s.onStart!==void 0&&s.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,l),o===l&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return r?r(h):h},this.setURLModifier=function(h){return r=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},lf=new sl,mr=class{constructor(e){this.manager=e!==void 0?e:lf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};mr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Js=new WeakMap,rl=class extends mr{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=wo.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Js.get(a);u===void 0&&(u=[],Js.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=sr("img");function l(){h(),t&&t(this);let u=Js.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}Js.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),wo.remove(`image:${e}`);let d=Js.get(this)||[];for(let p=0;p<d.length;p++){let m=d[p];m.onError&&m.onError(u)}Js.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),wo.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var ms=class extends mr{constructor(e){super(e)}load(e,t,i,s){let r=new Ht,a=new rl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},gr=class extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Li=class extends gr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},rh=new Te,sp=new R,rp=new R,al=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.mapType=Yi,this.map=null,this.mapPass=null,this.matrix=new Te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kn,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new $e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;sp.setFromMatrixPosition(e.matrixWorld),t.position.copy(sp),rp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rp),t.updateMatrixWorld(),rh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(rh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ap=new Te,Xr=new R,ah=new R,xh=class extends al{constructor(){super(new vt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ee(4,2),this._viewportCount=6,this._viewports=[new $e(2,1,1,1),new $e(0,1,1,1),new $e(3,1,1,1),new $e(1,1,1,1),new $e(3,0,1,1),new $e(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Xr.setFromMatrixPosition(e.matrixWorld),i.position.copy(Xr),ah.copy(i.position),ah.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(ah),i.updateMatrixWorld(),s.makeTranslation(-Xr.x,-Xr.y,-Xr.z),ap.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ap,i.coordinateSystem,i.reversedDepth)}},vr=class extends gr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new xh}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},mn=class extends or{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},yh=class extends al{constructor(){super(new mn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gn=class extends gr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new yh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ny=new Te,sy=new Te,ry=new Te;var ol=class extends vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var ay=new R,oy=new Ci,ly=new R,cy=new R,hy=new R;var uy=new R,dy=new Ci,py=new R,fy=new R;var uu="\\[\\]\\.:\\/",E0=new RegExp("["+uu+"]","g"),oh="[^"+uu+"]",A0="[^"+uu.replace("\\.","")+"]",C0=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",oh)+/(WCOD+)?/.source.replace("WCOD",A0)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oh)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oh)+"$"),R0=["material","materials","bones","map"],ot=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(E0,"")}static parseTrackName(e){let t=C0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);R0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ot.Composite=class{constructor(n,e,t){let i=t||ot.parseTrackName(e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=t.length;i!==s;++i)t[i].setValue(n,e)}bind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].unbind()}},ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray],ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var my=new Float32Array(1);var gy=new Te;var vy=new ee;var xy=new R,yy=new R,_y=new R,My=new R,by=new R,Sy=new R,wy=new R;var Ty=new R;var Ey=new R,Ay=new Te,Cy=new Te;var Ry=new R,Py=new xe,Iy=new xe;var Ly=new R,Dy=new R,Uy=new R;var Ny=new R,Fy=new or;var Oy=new gi;var By=new R;function du(n,e,t,i){let s=(function(r){switch(r){case Yi:case Eh:return{byteLength:1,components:1};case Mr:case Ah:case br:return{byteLength:2,components:1};case yl:case _l:return{byteLength:2,components:4};case vs:case xl:case Di:return{byteLength:4,components:1};case Ch:case Rh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)})(i);switch(t){case 1021:return n*e;case Ml:case bl:return n*e/s.components*s.byteLength;case 1030:case 1031:return n*e*2/s.components*s.byteLength;case 1022:return n*e*3/s.components*s.byteLength;case Ui:case 1033:return n*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(n,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(n,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(n/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(n/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Lf(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function I0(n){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(n.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let r=e.get(t);return void((!r||r.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let s=e.get(t);if(s===void 0)e.set(t,(function(r,a){let o=r.array,l=r.usage,c=o.byteLength,h=n.createBuffer(),u;if(n.bindBuffer(a,h),n.bufferData(a,o,l),r.onUploadCallback(),o instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=n.HALF_FLOAT;else if(o instanceof Uint16Array)u=r.isFloat16BufferAttribute?n.HALF_FLOAT:n.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=n.SHORT;else if(o instanceof Uint32Array)u=n.UNSIGNED_INT;else if(o instanceof Int32Array)u=n.INT;else if(o instanceof Int8Array)u=n.BYTE;else if(o instanceof Uint8Array)u=n.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=n.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:r.version,size:c}})(t,i));else if(s.version<t.version){if(s.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(r,a,o){let l=a.array,c=a.updateRanges;if(n.bindBuffer(o,r),c.length===0)n.bufferSubData(o,0,l);else{c.sort((u,d)=>u.start-d.start);let h=0;for(let u=1;u<c.length;u++){let d=c[h],p=c[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let p=c[u];n.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(s.buffer,t,i),s.version=t.version}}}}var Fe={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},oe={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},Zi={basic:{uniforms:Wt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:Wt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new xe(0)}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:Wt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:Wt([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:Wt([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new xe(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:Wt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:Wt([oe.points,oe.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:Wt([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:Wt([oe.common,oe.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:Wt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:Wt([oe.sprite,oe.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distanceRGBA:{uniforms:Wt([oe.common,oe.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distanceRGBA_vert,fragmentShader:Fe.distanceRGBA_frag},shadow:{uniforms:Wt([oe.lights,oe.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};Zi.physical={uniforms:Wt([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};var Rl={r:0,b:0,g:0},Ms=new li,L0=new Te;function D0(n,e,t,i,s,r,a){let o=new xe(0),l,c,h=r===!0?0:1,u=null,d=0,p=null;function m(f){let v=f.isScene===!0?f.background:null;return v&&v.isTexture&&(v=(f.backgroundBlurriness>0?t:e).get(v)),v}function x(f,v){f.getRGB(Rl,cu(n)),i.buffers.color.setClear(Rl.r,Rl.g,Rl.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(f,v=1){o.set(f),h=v,x(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(f){h=f,x(o,h)},render:function(f){let v=!1,y=m(f);y===null?x(o,h):y&&y.isColor&&(x(y,1),v=!0);let g=n.xr.getEnvironmentBlendMode();g==="additive"?i.buffers.color.setClear(0,0,0,1,a):g==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))},addToRenderList:function(f,v){let y=m(v);y&&(y.isCubeTexture||y.mapping===Ma)?(c===void 0&&(c=new Qe(new Lt(1,1,1),new lt({name:"BackgroundCubeMaterial",uniforms:_s(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(g,_,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),Ms.copy(v.backgroundRotation),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(L0.makeRotationFromEuler(Ms)),c.material.toneMapped=Ye.getTransfer(y.colorSpace)!==it,u===y&&d===y.version&&p===n.toneMapping||(c.material.needsUpdate=!0,u=y,d=y.version,p=n.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Qe(new Ii(2,2),new lt({name:"BackgroundMaterial",uniforms:_s(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:xr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Ye.getTransfer(y.colorSpace)!==it,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),u===y&&d===y.version&&p===n.toneMapping||(l.material.needsUpdate=!0,u=y,d=y.version,p=n.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}}}function U0(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=c(null),r=s,a=!1;function o(v){return n.bindVertexArray(v)}function l(v){return n.deleteVertexArray(v)}function c(v){let y=[],g=[],_=[];for(let M=0;M<t;M++)y[M]=0,g[M]=0,_[M]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:g,attributeDivisors:_,object:v,attributes:{},index:null}}function h(){let v=r.newAttributes;for(let y=0,g=v.length;y<g;y++)v[y]=0}function u(v){d(v,0)}function d(v,y){let g=r.newAttributes,_=r.enabledAttributes,M=r.attributeDivisors;g[v]=1,_[v]===0&&(n.enableVertexAttribArray(v),_[v]=1),M[v]!==y&&(n.vertexAttribDivisor(v,y),M[v]=y)}function p(){let v=r.newAttributes,y=r.enabledAttributes;for(let g=0,_=y.length;g<_;g++)y[g]!==v[g]&&(n.disableVertexAttribArray(g),y[g]=0)}function m(v,y,g,_,M,b,T){T===!0?n.vertexAttribIPointer(v,y,g,M,b):n.vertexAttribPointer(v,y,g,_,M,b)}function x(){f(),a=!0,r!==s&&(r=s,o(r.object))}function f(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:function(v,y,g,_,M){let b=!1,T=(function(P,w,A){let N=A.wireframe===!0,D=i[P.id];D===void 0&&(D={},i[P.id]=D);let G=D[w.id];G===void 0&&(G={},D[w.id]=G);let U=G[N];return U===void 0&&(U=c(n.createVertexArray()),G[N]=U),U})(_,g,y);r!==T&&(r=T,o(r.object)),b=(function(P,w,A,N){let D=r.attributes,G=w.attributes,U=0,V=A.getAttributes();for(let W in V)if(V[W].location>=0){let J=D[W],K=G[W];if(K===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(K=P.instanceColor)),J===void 0||J.attribute!==K||K&&J.data!==K.data)return!0;U++}return r.attributesNum!==U||r.index!==N})(v,_,g,M),b&&(function(P,w,A,N){let D={},G=w.attributes,U=0,V=A.getAttributes();for(let W in V)if(V[W].location>=0){let J=G[W];J===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(J=P.instanceColor));let K={};K.attribute=J,J&&J.data&&(K.data=J.data),D[W]=K,U++}r.attributes=D,r.attributesNum=U,r.index=N})(v,_,g,M),M!==null&&e.update(M,n.ELEMENT_ARRAY_BUFFER),(b||a)&&(a=!1,(function(P,w,A,N){h();let D=N.attributes,G=A.getAttributes(),U=w.defaultAttributeValues;for(let V in G){let W=G[V];if(W.location>=0){let J=D[V];if(J===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(J=P.instanceColor)),J!==void 0){let K=J.normalized,ce=J.itemSize,be=e.get(J);if(be===void 0)continue;let me=be.buffer,Ee=be.type,se=be.bytesPerElement,re=Ee===n.INT||Ee===n.UNSIGNED_INT||J.gpuType===xl;if(J.isInterleavedBufferAttribute){let Q=J.data,ge=Q.stride,Re=J.offset;if(Q.isInstancedInterleavedBuffer){for(let C=0;C<W.locationSize;C++)d(W.location+C,Q.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let C=0;C<W.locationSize;C++)u(W.location+C);n.bindBuffer(n.ARRAY_BUFFER,me);for(let C=0;C<W.locationSize;C++)m(W.location+C,ce/W.locationSize,Ee,K,ge*se,(Re+ce/W.locationSize*C)*se,re)}else{if(J.isInstancedBufferAttribute){for(let Q=0;Q<W.locationSize;Q++)d(W.location+Q,J.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Q=0;Q<W.locationSize;Q++)u(W.location+Q);n.bindBuffer(n.ARRAY_BUFFER,me);for(let Q=0;Q<W.locationSize;Q++)m(W.location+Q,ce/W.locationSize,Ee,K,ce*se,ce/W.locationSize*Q*se,re)}}else if(U!==void 0){let K=U[V];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(W.location,K);break;case 3:n.vertexAttrib3fv(W.location,K);break;case 4:n.vertexAttrib4fv(W.location,K);break;default:n.vertexAttrib1fv(W.location,K)}}}}p()})(v,y,g,_),M!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(M).buffer))},reset:x,resetDefaultState:f,dispose:function(){x();for(let v in i){let y=i[v];for(let g in y){let _=y[g];for(let M in _)l(_[M].object),delete _[M];delete y[g]}delete i[v]}},releaseStatesOfGeometry:function(v){if(i[v.id]===void 0)return;let y=i[v.id];for(let g in y){let _=y[g];for(let M in _)l(_[M].object),delete _[M];delete y[g]}delete i[v.id]},releaseStatesOfProgram:function(v){for(let y in i){let g=i[y];if(g[v.id]===void 0)continue;let _=g[v.id];for(let M in _)l(_[M].object),delete _[M];delete g[v.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function N0(n,e,t){let i;function s(r,a,o){o!==0&&(n.drawArraysInstanced(i,r,a,o),t.update(a,i,o))}this.setMode=function(r){i=r},this.render=function(r,a){n.drawArrays(i,r,a),t.update(a,i,1)},this.renderInstances=s,this.renderMultiDraw=function(r,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,r,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];t.update(l,i,1)},this.renderMultiDrawInstances=function(r,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<r.length;h++)s(r[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(i,r,0,a,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*l[u];t.update(h,i,1)}}}function F0(n,e,t,i){let s;function r(d){if(d==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=r(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,c=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s},getMaxPrecision:r,textureFormatReadable:function(d){return d===Ui||i.convert(d)===n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===br&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Yi&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==Di&&!p)},precision:a,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:n.getParameter(n.MAX_TEXTURE_SIZE),maxCubemapSize:n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:n.getParameter(n.MAX_VERTEX_ATTRIBS),maxVertexUniforms:n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:n.getParameter(n.MAX_VARYING_VECTORS),maxFragmentUniforms:n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:n.getParameter(n.MAX_SAMPLES)}}function O0(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Wi,o=new Ne,l={value:null,needsUpdate:!1};function c(h,u,d,p){let m=h!==null?h.length:0,x=null;if(m!==0){if(x=l.value,p!==!0||x===null){let f=d+4*m,v=u.matrixWorldInverse;o.getNormalMatrix(v),(x===null||x.length<f)&&(x=new Float32Array(f));for(let y=0,g=d;y!==m;++y,g+=4)a.copy(h[y]).applyMatrix4(v,o),a.normal.toArray(x,g),x[g+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,x}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||s;return s=u,i=h.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,m=h.clipIntersection,x=h.clipShadows,f=n.get(h);if(!s||p===null||p.length===0||r&&!x)r?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let v=r?0:i,y=4*v,g=f.clippingState||null;l.value=g,g=c(p,u,y,d);for(let _=0;_!==y;++_)g[_]=t[_];f.clippingState=g,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=v}}}function B0(n){let e=new WeakMap;function t(s,r){return r===ml?s.mapping=_r:r===gl&&(s.mapping=gs),s}function i(s){let r=s.target;r.removeEventListener("dispose",i);let a=e.get(r);a!==void 0&&(e.delete(r),a.dispose())}return{get:function(s){if(s&&s.isTexture){let r=s.mapping;if(r===ml||r===gl){if(e.has(s))return t(e.get(s).texture,s.mapping);{let a=s.image;if(a&&a.height>0){let o=new Po(a.height);return o.fromEquirectangularTexture(n,s),e.set(s,o),s.addEventListener("dispose",i),t(o.texture,s.mapping)}return null}}}return s},dispose:function(){e=new WeakMap}}}var cf=[.125,.215,.35,.446,.526,.582],Ta=20,pu=new mn,hf=new xe,fu=null,mu=0,gu=0,vu=!1,Ss=(1+Math.sqrt(5))/2,wr=1/Ss,uf=[new R(-Ss,wr,0),new R(Ss,wr,0),new R(-wr,0,Ss),new R(wr,0,Ss),new R(0,Ss,-wr),new R(0,Ss,wr),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],k0=new R,Ll=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=k0}=r;fu=this._renderer.getRenderTarget(),mu=this._renderer.getActiveCubeFace(),gu=this._renderer.getActiveMipmapLevel(),vu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ff(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(fu,mu,gu),this._renderer.xr.enabled=vu,e.scissorTest=!1,Pl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===_r||e.mapping===gs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),fu=this._renderer.getRenderTarget(),mu=this._renderer.getActiveCubeFace(),gu=this._renderer.getActiveMipmapLevel(),vu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:mi,minFilter:mi,generateMipmaps:!1,type:br,format:Ui,colorSpace:cs,depthBuffer:!1},s=df(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=df(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,u=a-4+1+cf.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);l.push(p);let m=1/p;d>a-4?m=cf[d-a+4-1]:d===0&&(m=0),c.push(m);let x=1/(p-2),f=-x,v=1+x,y=[f,f,v,f,v,v,f,f,v,v,f,v],g=6,_=6,M=3,b=2,T=1,P=new Float32Array(M*_*g),w=new Float32Array(b*_*g),A=new Float32Array(T*_*g);for(let D=0;D<g;D++){let G=D%3*2/3-1,U=D>2?0:-1,V=[G,U,0,G+2/3,U,0,G+2/3,U+1,0,G,U,0,G+2/3,U+1,0,G,U+1,0];P.set(V,M*_*D),w.set(y,b*_*D);let W=[D,D,D,D,D,D];A.set(W,T*_*D)}let N=new qe;N.setAttribute("position",new Tt(P,M)),N.setAttribute("uv",new Tt(w,b)),N.setAttribute("faceIndex",new Tt(A,T)),o.push(N),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(r)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(Ta),h=new R(0,1,0);return new lt({name:"SphericalGaussianBlur",defines:{n:Ta,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Au(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})})(r,e,t)}return s}_compileMaterial(e){let t=new Qe(this._lodPlanes[0],e);this._renderer.compile(t,pu)}_sceneToCubeUV(e,t,i,s,r){let a=new vt(90,1,t,i),o=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,h=c.autoClear,u=c.toneMapping;c.getClearColor(hf),c.toneMapping=vn,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(s),c.clearDepth(),c.setRenderTarget(null));let d=new Yt({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1}),p=new Qe(new Lt,d),m=!1,x=e.background;x?x.isColor&&(d.color.copy(x),e.background=null,m=!0):(d.color.copy(hf),m=!0);for(let f=0;f<6;f++){let v=f%3;v===0?(a.up.set(0,o[f],0),a.position.set(r.x,r.y,r.z),a.lookAt(r.x+l[f],r.y,r.z)):v===1?(a.up.set(0,0,o[f]),a.position.set(r.x,r.y,r.z),a.lookAt(r.x,r.y+l[f],r.z)):(a.up.set(0,o[f],0),a.position.set(r.x,r.y,r.z),a.lookAt(r.x,r.y,r.z+l[f]));let y=this._cubeSize;Pl(s,v*y,f>2?y:0,y,y),c.setRenderTarget(s),m&&c.render(p,a),c.render(e,a)}p.geometry.dispose(),p.material.dispose(),c.toneMapping=u,c.autoClear=h,e.background=x}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===_r||e.mapping===gs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ff()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Qe(this._lodPlanes[0],r);r.uniforms.envMap.value=e;let o=this._cubeSize;Pl(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,pu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=uf[(s-r-1)%uf.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Qe(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/39,m=r/p,x=isFinite(r)?1+Math.floor(3*m):Ta;x>Ta&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to 20`);let f=[],v=0;for(let _=0;_<Ta;++_){let M=_/m,b=Math.exp(-M*M/2);f.push(b),_===0?v+=b:_<x&&(v+=2*b)}for(let _=0;_<f.length;_++)f[_]=f[_]/v;u.envMap.value=e.texture,u.samples.value=x,u.weights.value=f,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:y}=this;u.dTheta.value=p,u.mipInt.value=y-i;let g=this._sizeLods[s];Pl(t,3*g*(s>y-4?s-y+4:0),4*(this._cubeSize-g),3*g,2*g),l.setRenderTarget(t),l.render(h,pu)}};function df(n,e,t){let i=new Qt(n,e,t);return i.texture.mapping=Ma,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Pl(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function pf(){return new lt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Au(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function ff(){return new lt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Au(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Au(){return`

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
	`}function z0(n){let e=new WeakMap,t=null;function i(s){let r=s.target;r.removeEventListener("dispose",i);let a=e.get(r);a!==void 0&&(e.delete(r),a.dispose())}return{get:function(s){if(s&&s.isTexture){let r=s.mapping,a=r===ml||r===gl,o=r===_r||r===gs;if(a||o){let l=e.get(s),c=l!==void 0?l.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==c)return t===null&&(t=new Ll(n)),l=a?t.fromEquirectangular(s,l):t.fromCubemap(s,l),l.texture.pmremVersion=s.pmremVersion,e.set(s,l),l.texture;if(l!==void 0)return l.texture;{let h=s.image;return a&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let m=0;m<p;m++)u[m]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new Ll(n)),l=a?t.fromEquirectangular(s):t.fromCubemap(s),l.texture.pmremVersion=s.pmremVersion,e.set(s,l),s.addEventListener("dispose",i),l.texture):null}}}return s},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function G0(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&rr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function V0(n,e,t,i){let s={},r=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);c.removeEventListener("dispose",a),delete s[c.id];let h=r.get(c);h&&(e.remove(h),r.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let x=h.array;d=h.version;for(let f=0,v=x.length;f<v;f+=3){let y=x[f+0],g=x[f+1],_=x[f+2];c.push(y,g,g,_,_,y)}}else{if(u===void 0)return;{let x=u.array;d=u.version;for(let f=0,v=x.length/3-1;f<v;f+=3){let y=f+0,g=f+1,_=f+2;c.push(y,g,g,_,_,y)}}}let p=new(lu(c)?ia:ta)(c,1);p.version=d;let m=r.get(l);m&&e.remove(m),r.set(l,p)}return{get:function(l,c){return s[c.id]===!0||(c.addEventListener("dispose",a),s[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let h in c)e.update(c[h],n.ARRAY_BUFFER)},getWireframeAttribute:function(l){let c=r.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return r.get(l)}}}function H0(n,e,t){let i,s,r;function a(o,l,c){c!==0&&(n.drawElementsInstanced(i,l,s,o*r,c),t.update(l,i,c))}this.setMode=function(o){i=o},this.setIndex=function(o){s=o.type,r=o.bytesPerElement},this.render=function(o,l){n.drawElements(i,l,s,o*r),t.update(l,i,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,s,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/r,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(i,l,0,s,o,0,h,0,c);let d=0;for(let p=0;p<c;p++)d+=l[p]*h[p];t.update(d,i,1)}}}function W0(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,s){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=s*(t/3);break;case n.LINES:e.lines+=s*(t/2);break;case n.LINE_STRIP:e.lines+=s*(t-1);break;case n.LINE_LOOP:e.lines+=s*t;break;case n.POINTS:e.points+=s*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function X0(n,e,t){let i=new WeakMap,s=new $e;return{update:function(r,a,o){let l=r.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=i.get(a);if(u===void 0||u.count!==h){let P=function(){b.dispose(),i.delete(a),a.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),m===!0&&(y=3);let g=a.attributes.position.count*y,_=1;g>e.maxTextureSize&&(_=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let M=new Float32Array(g*_*4*h),b=new Qr(M,g,_,h);b.type=Di,b.needsUpdate=!0;let T=4*y;for(let w=0;w<h;w++){let A=x[w],N=f[w],D=v[w],G=g*_*4*w;for(let U=0;U<A.count;U++){let V=U*T;d===!0&&(s.fromBufferAttribute(A,U),M[G+V+0]=s.x,M[G+V+1]=s.y,M[G+V+2]=s.z,M[G+V+3]=0),p===!0&&(s.fromBufferAttribute(N,U),M[G+V+4]=s.x,M[G+V+5]=s.y,M[G+V+6]=s.z,M[G+V+7]=0),m===!0&&(s.fromBufferAttribute(D,U),M[G+V+8]=s.x,M[G+V+9]=s.y,M[G+V+10]=s.z,M[G+V+11]=D.itemSize===4?s.w:1)}}u={count:h,texture:b,size:new ee(g,_)},i.set(a,u),a.addEventListener("dispose",P)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let d=0;for(let m=0;m<l.length;m++)d+=l[m];let p=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(n,"morphTargetBaseInfluence",p),o.getUniforms().setValue(n,"morphTargetInfluences",l)}o.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}}}function j0(n,e,t,i){let s=new WeakMap;function r(a){let o=a.target;o.removeEventListener("dispose",r),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,l=a.geometry,c=e.get(a,l);if(s.get(c)!==o&&(e.update(c),s.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",r)===!1&&a.addEventListener("dispose",r),s.get(a)!==o&&(t.update(a.instanceMatrix,n.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,n.ARRAY_BUFFER),s.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;s.get(h)!==o&&(h.update(),s.set(h,o))}return c},dispose:function(){s=new WeakMap}}}var Df=new Ht,mf=new hs(1,1),Uf=new Qr,Nf=new Co,Ff=new na,gf=[],vf=[],xf=new Float32Array(16),yf=new Float32Array(9),_f=new Float32Array(4);function Er(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=gf[s];if(r===void 0&&(r=new Float32Array(s),gf[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Et(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function At(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ul(n,e){let t=vf[e];t===void 0&&(t=new Int32Array(e),vf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function q0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Y0(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2fv(this.addr,e),At(t,e)}}function Z0(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;n.uniform3fv(this.addr,e),At(t,e)}}function J0(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4fv(this.addr,e),At(t,e)}}function K0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),At(t,e)}else{if(Et(t,i))return;_f.set(i),n.uniformMatrix2fv(this.addr,!1,_f),At(t,i)}}function $0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),At(t,e)}else{if(Et(t,i))return;yf.set(i),n.uniformMatrix3fv(this.addr,!1,yf),At(t,i)}}function Q0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),At(t,e)}else{if(Et(t,i))return;xf.set(i),n.uniformMatrix4fv(this.addr,!1,xf),At(t,i)}}function eg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function tg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2iv(this.addr,e),At(t,e)}}function ig(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;n.uniform3iv(this.addr,e),At(t,e)}}function ng(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4iv(this.addr,e),At(t,e)}}function sg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function rg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2uiv(this.addr,e),At(t,e)}}function ag(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;n.uniform3uiv(this.addr,e),At(t,e)}}function og(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4uiv(this.addr,e),At(t,e)}}function lg(n,e,t){let i=this.cache,s=t.allocateTextureUnit(),r;i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),this.type===n.SAMPLER_2D_SHADOW?(mf.compareFunction=au,r=mf):r=Df,t.setTexture2D(e||r,s)}function cg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Nf,s)}function hg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Ff,s)}function ug(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Uf,s)}function dg(n,e){n.uniform1fv(this.addr,e)}function pg(n,e){let t=Er(e,this.size,2);n.uniform2fv(this.addr,t)}function fg(n,e){let t=Er(e,this.size,3);n.uniform3fv(this.addr,t)}function mg(n,e){let t=Er(e,this.size,4);n.uniform4fv(this.addr,t)}function gg(n,e){let t=Er(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function vg(n,e){let t=Er(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function xg(n,e){let t=Er(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function yg(n,e){n.uniform1iv(this.addr,e)}function _g(n,e){n.uniform2iv(this.addr,e)}function Mg(n,e){n.uniform3iv(this.addr,e)}function bg(n,e){n.uniform4iv(this.addr,e)}function Sg(n,e){n.uniform1uiv(this.addr,e)}function wg(n,e){n.uniform2uiv(this.addr,e)}function Tg(n,e){n.uniform3uiv(this.addr,e)}function Eg(n,e){n.uniform4uiv(this.addr,e)}function Ag(n,e,t){let i=this.cache,s=e.length,r=Ul(t,s);Et(i,r)||(n.uniform1iv(this.addr,r),At(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Df,r[a])}function Cg(n,e,t){let i=this.cache,s=e.length,r=Ul(t,s);Et(i,r)||(n.uniform1iv(this.addr,r),At(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Nf,r[a])}function Rg(n,e,t){let i=this.cache,s=e.length,r=Ul(t,s);Et(i,r)||(n.uniform1iv(this.addr,r),At(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Ff,r[a])}function Pg(n,e,t){let i=this.cache,s=e.length,r=Ul(t,s);Et(i,r)||(n.uniform1iv(this.addr,r),At(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Uf,r[a])}var yu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(s){switch(s){case 5126:return q0;case 35664:return Y0;case 35665:return Z0;case 35666:return J0;case 35674:return K0;case 35675:return $0;case 35676:return Q0;case 5124:case 35670:return eg;case 35667:case 35671:return tg;case 35668:case 35672:return ig;case 35669:case 35673:return ng;case 5125:return sg;case 36294:return rg;case 36295:return ag;case 36296:return og;case 35678:case 36198:case 36298:case 36306:case 35682:return lg;case 35679:case 36299:case 36307:return cg;case 35680:case 36300:case 36308:case 36293:return hg;case 36289:case 36303:case 36311:case 36292:return ug}})(t.type)}},_u=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(s){switch(s){case 5126:return dg;case 35664:return pg;case 35665:return fg;case 35666:return mg;case 35674:return gg;case 35675:return vg;case 35676:return xg;case 5124:case 35670:return yg;case 35667:case 35671:return _g;case 35668:case 35672:return Mg;case 35669:case 35673:return bg;case 5125:return Sg;case 36294:return wg;case 36295:return Tg;case 36296:return Eg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ag;case 35679:case 36299:case 36307:return Cg;case 35680:case 36300:case 36308:case 36293:return Rg;case 36289:case 36303:case 36311:case 36292:return Pg}})(t.type)}},Mu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},xu=/(\w+)(\])?(\[|\.)?/g;function Mf(n,e){n.seq.push(e),n.map[e.id]=e}function Ig(n,e,t){let i=n.name,s=i.length;for(xu.lastIndex=0;;){let r=xu.exec(i),a=xu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===s){Mf(t,c===void 0?new yu(o,n,e):new _u(o,n,e));break}{let h=t.map[o];h===void 0&&(h=new Mu(o),Mf(t,h)),t=h}}}var Tr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s);Ig(r,e.getUniformLocation(t,r.name),this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function bf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Lg=0,Sf=new Ne;function wf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let m=p+1;h.push(`${m===l?">":" "} ${m}: ${c[p]}`)}return h.join(`
`)})(n.getShaderSource(e),a)}return s}function Dg(n,e){let t=(function(i){Ye._getMatrix(Sf,Ye.workingColorSpace,i);let s=`mat3( ${Sf.elements.map(r=>r.toFixed(4))} )`;switch(Ye.getTransfer(i)){case Kr:return[s,"LinearTransferOETF"];case it:return[s,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[s,"LinearTransferOETF"]}})(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ug(n,e){let t;switch(e){case Dp:t="Linear";break;case Up:t="Reinhard";break;case Np:t="Cineon";break;case Fp:t="ACESFilmic";break;case Bp:t="AgX";break;case kp:t="Neutral";break;case Op:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Il=new R;function Ng(){return Ye.getLuminanceCoefficients(Il),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Il.x.toFixed(4)}, ${Il.y.toFixed(4)}, ${Il.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ea(n){return n!==""}function Tf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ef(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Fg=/^[ \t]*#include +<([\w\d./]+)>/gm;function bu(n){return n.replace(Fg,Bg)}var Og=new Map;function Bg(n,e){let t=Fe[e];if(t===void 0){let i=Og.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=Fe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return bu(t)}var kg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Af(n){return n.replace(kg,zg)}function zg(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Gg(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(N){let D="SHADOWMAP_TYPE_BASIC";return N.shadowMapType===Mh?D="SHADOWMAP_TYPE_PCF":N.shadowMapType===cp?D="SHADOWMAP_TYPE_PCF_SOFT":N.shadowMapType===qi&&(D="SHADOWMAP_TYPE_VSM"),D})(t),c=(function(N){let D="ENVMAP_TYPE_CUBE";if(N.envMap)switch(N.envMapMode){case _r:case gs:D="ENVMAP_TYPE_CUBE";break;case Ma:D="ENVMAP_TYPE_CUBE_UV"}return D})(t),h=(function(N){let D="ENVMAP_MODE_REFLECTION";return N.envMap&&N.envMapMode===gs&&(D="ENVMAP_MODE_REFRACTION"),D})(t),u=(function(N){let D="ENVMAP_BLENDING_NONE";if(N.envMap)switch(N.combine){case Pp:D="ENVMAP_BLENDING_MULTIPLY";break;case Ip:D="ENVMAP_BLENDING_MIX";break;case Lp:D="ENVMAP_BLENDING_ADD"}return D})(t),d=(function(N){let D=N.envMapCubeUVHeight;if(D===null)return null;let G=Math.log2(D)-2,U=1/D;return{texelWidth:1/(3*Math.max(Math.pow(2,G),112)),texelHeight:U,maxMip:G}})(t),p=(function(N){return[N.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",N.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)})(t),m=(function(N){let D=[];for(let G in N){let U=N[G];U!==!1&&D.push("#define "+G+" "+U)}return D.join(`
`)})(r),x=s.createProgram(),f,v,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ea).join(`
`),f.length>0&&(f+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ea).join(`
`),v.length>0&&(v+=`
`)):(f=[Cf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),v=[Cf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vn?"#define TONE_MAPPING":"",t.toneMapping!==vn?Fe.tonemapping_pars_fragment:"",t.toneMapping!==vn?Ug("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,Dg("linearToOutputTexel",t.outputColorSpace),Ng(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ea).join(`
`)),a=bu(a),a=Tf(a,t),a=Ef(a,t),o=bu(o),o=Tf(o,t),o=Ef(o,t),a=Af(a),o=Af(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,v=["#define varying in",t.glslVersion===ou?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ou?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let g=y+f+a,_=y+v+o,M=bf(s,s.VERTEX_SHADER,g),b=bf(s,s.FRAGMENT_SHADER,_);function T(N){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",G=s.getShaderInfoLog(M)||"",U=s.getShaderInfoLog(b)||"",V=D.trim(),W=G.trim(),J=U.trim(),K=!0,ce=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,M,b);else{let be=wf(s,M,"vertex"),me=wf(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+V+`
`+be+`
`+me)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):W!==""&&J!==""||(ce=!1);ce&&(N.diagnostics={runnable:K,programLog:V,vertexShader:{log:W,prefix:f},fragmentShader:{log:J,prefix:v}})}s.deleteShader(M),s.deleteShader(b),P=new Tr(s,x),w=(function(D,G){let U={},V=D.getProgramParameter(G,D.ACTIVE_ATTRIBUTES);for(let W=0;W<V;W++){let J=D.getActiveAttrib(G,W),K=J.name,ce=1;J.type===D.FLOAT_MAT2&&(ce=2),J.type===D.FLOAT_MAT3&&(ce=3),J.type===D.FLOAT_MAT4&&(ce=4),U[K]={type:J.type,location:D.getAttribLocation(G,K),locationSize:ce}}return U})(s,x)}let P,w;s.attachShader(x,M),s.attachShader(x,b),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x),this.getUniforms=function(){return P===void 0&&T(this),P},this.getAttributes=function(){return w===void 0&&T(this),w};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(x,37297)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Lg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=b,this}var Vg=0,Su=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new wu(e),t.set(e,i)),i}},wu=class{constructor(e){this.id=Vg++,this.code=e,this.usedTimes=0}};function Hg(n,e,t,i,s,r,a){let o=new ea,l=new Su,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(f){return c.add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,v,y,g,_){let M=g.fog,b=_.geometry,T=f.isMeshStandardMaterial?g.environment:null,P=(f.isMeshStandardMaterial?t:e).get(f.envMap||T),w=P&&P.mapping===Ma?P.image.height:null,A=m[f.type];f.precision!==null&&(p=s.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let N=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,D=N!==void 0?N.length:0,G,U,V,W,J=0;if(b.morphAttributes.position!==void 0&&(J=1),b.morphAttributes.normal!==void 0&&(J=2),b.morphAttributes.color!==void 0&&(J=3),A){let zt=Zi[A];G=zt.vertexShader,U=zt.fragmentShader}else G=f.vertexShader,U=f.fragmentShader,l.update(f),V=l.getVertexShaderID(f),W=l.getFragmentShaderID(f);let K=n.getRenderTarget(),ce=n.state.buffers.depth.getReversed(),be=_.isInstancedMesh===!0,me=_.isBatchedMesh===!0,Ee=!!f.map,se=!!f.matcap,re=!!P,Q=!!f.aoMap,ge=!!f.lightMap,Re=!!f.bumpMap,C=!!f.normalMap,E=!!f.displacementMap,z=!!f.emissiveMap,O=!!f.metalnessMap,S=!!f.roughnessMap,L=f.anisotropy>0,B=f.clearcoat>0,F=f.dispersion>0,Y=f.iridescence>0,H=f.sheen>0,X=f.transmission>0,ie=L&&!!f.anisotropyMap,le=B&&!!f.clearcoatMap,ne=B&&!!f.clearcoatNormalMap,pe=B&&!!f.clearcoatRoughnessMap,Me=Y&&!!f.iridescenceMap,Ae=Y&&!!f.iridescenceThicknessMap,Ge=H&&!!f.sheenColorMap,Ze=H&&!!f.sheenRoughnessMap,Je=!!f.specularMap,ue=!!f.specularColorMap,Ce=!!f.specularIntensityMap,ze=X&&!!f.transmissionMap,kt=X&&!!f.thicknessMap,ve=!!f.gradientMap,Ke=!!f.alphaMap,Ve=f.alphaTest>0,Mi=!!f.alphaHash,en=!!f.extensions,k=vn;f.toneMapped&&(K!==null&&K.isXRRenderTarget!==!0||(k=n.toneMapping));let Rt={shaderID:A,shaderType:f.type,shaderName:f.name,vertexShader:G,fragmentShader:U,defines:f.defines,customVertexShaderID:V,customFragmentShaderID:W,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:me,batchingColor:me&&_._colorsTexture!==null,instancing:be,instancingColor:be&&_.instanceColor!==null,instancingMorph:be&&_.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:cs,alphaToCoverage:!!f.alphaToCoverage,map:Ee,matcap:se,envMap:re,envMapMode:re&&P.mapping,envMapCubeUVHeight:w,aoMap:Q,lightMap:ge,bumpMap:Re,normalMap:C,displacementMap:d&&E,emissiveMap:z,normalMapObjectSpace:C&&f.normalMapType===jp,normalMapTangentSpace:C&&f.normalMapType===Xp,metalnessMap:O,roughnessMap:S,anisotropy:L,anisotropyMap:ie,clearcoat:B,clearcoatMap:le,clearcoatNormalMap:ne,clearcoatRoughnessMap:pe,dispersion:F,iridescence:Y,iridescenceMap:Me,iridescenceThicknessMap:Ae,sheen:H,sheenColorMap:Ge,sheenRoughnessMap:Ze,specularMap:Je,specularColorMap:ue,specularIntensityMap:Ce,transmission:X,transmissionMap:ze,thicknessMap:kt,gradientMap:ve,opaque:f.transparent===!1&&f.blending===ya&&f.alphaToCoverage===!1,alphaMap:Ke,alphaTest:Ve,alphaHash:Mi,combine:f.combine,mapUv:Ee&&x(f.map.channel),aoMapUv:Q&&x(f.aoMap.channel),lightMapUv:ge&&x(f.lightMap.channel),bumpMapUv:Re&&x(f.bumpMap.channel),normalMapUv:C&&x(f.normalMap.channel),displacementMapUv:E&&x(f.displacementMap.channel),emissiveMapUv:z&&x(f.emissiveMap.channel),metalnessMapUv:O&&x(f.metalnessMap.channel),roughnessMapUv:S&&x(f.roughnessMap.channel),anisotropyMapUv:ie&&x(f.anisotropyMap.channel),clearcoatMapUv:le&&x(f.clearcoatMap.channel),clearcoatNormalMapUv:ne&&x(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&x(f.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&x(f.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&x(f.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&x(f.sheenColorMap.channel),sheenRoughnessMapUv:Ze&&x(f.sheenRoughnessMap.channel),specularMapUv:Je&&x(f.specularMap.channel),specularColorMapUv:ue&&x(f.specularColorMap.channel),specularIntensityMapUv:Ce&&x(f.specularIntensityMap.channel),transmissionMapUv:ze&&x(f.transmissionMap.channel),thicknessMapUv:kt&&x(f.thicknessMap.channel),alphaMapUv:Ke&&x(f.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(C||L),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!b.attributes.uv&&(Ee||Ke),fog:!!M,useFog:f.fog===!0,fogExp2:!!M&&M.isFogExp2,flatShading:f.flatShading===!0&&f.wireframe===!1,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ce,skinning:_.isSkinnedMesh===!0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:J,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:f.dithering,shadowMapEnabled:n.shadowMap.enabled&&y.length>0,shadowMapType:n.shadowMap.type,toneMapping:k,decodeVideoTexture:Ee&&f.map.isVideoTexture===!0&&Ye.getTransfer(f.map.colorSpace)===it,decodeVideoTextureEmissive:z&&f.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(f.emissiveMap.colorSpace)===it,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Mt,flipSided:f.side===Jt,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:en&&f.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(en&&f.extensions.multiDraw===!0||me)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Rt.vertexUv1s=c.has(1),Rt.vertexUv2s=c.has(2),Rt.vertexUv3s=c.has(3),c.clear(),Rt},getProgramCacheKey:function(f){let v=[];if(f.shaderID?v.push(f.shaderID):(v.push(f.customVertexShaderID),v.push(f.customFragmentShaderID)),f.defines!==void 0)for(let y in f.defines)v.push(y),v.push(f.defines[y]);return f.isRawShaderMaterial===!1&&((function(y,g){y.push(g.precision),y.push(g.outputColorSpace),y.push(g.envMapMode),y.push(g.envMapCubeUVHeight),y.push(g.mapUv),y.push(g.alphaMapUv),y.push(g.lightMapUv),y.push(g.aoMapUv),y.push(g.bumpMapUv),y.push(g.normalMapUv),y.push(g.displacementMapUv),y.push(g.emissiveMapUv),y.push(g.metalnessMapUv),y.push(g.roughnessMapUv),y.push(g.anisotropyMapUv),y.push(g.clearcoatMapUv),y.push(g.clearcoatNormalMapUv),y.push(g.clearcoatRoughnessMapUv),y.push(g.iridescenceMapUv),y.push(g.iridescenceThicknessMapUv),y.push(g.sheenColorMapUv),y.push(g.sheenRoughnessMapUv),y.push(g.specularMapUv),y.push(g.specularColorMapUv),y.push(g.specularIntensityMapUv),y.push(g.transmissionMapUv),y.push(g.thicknessMapUv),y.push(g.combine),y.push(g.fogExp2),y.push(g.sizeAttenuation),y.push(g.morphTargetsCount),y.push(g.morphAttributeCount),y.push(g.numDirLights),y.push(g.numPointLights),y.push(g.numSpotLights),y.push(g.numSpotLightMaps),y.push(g.numHemiLights),y.push(g.numRectAreaLights),y.push(g.numDirLightShadows),y.push(g.numPointLightShadows),y.push(g.numSpotLightShadows),y.push(g.numSpotLightShadowsWithMaps),y.push(g.numLightProbes),y.push(g.shadowMapType),y.push(g.toneMapping),y.push(g.numClippingPlanes),y.push(g.numClipIntersection),y.push(g.depthPacking)})(v,f),(function(y,g){o.disableAll(),g.supportsVertexTextures&&o.enable(0),g.instancing&&o.enable(1),g.instancingColor&&o.enable(2),g.instancingMorph&&o.enable(3),g.matcap&&o.enable(4),g.envMap&&o.enable(5),g.normalMapObjectSpace&&o.enable(6),g.normalMapTangentSpace&&o.enable(7),g.clearcoat&&o.enable(8),g.iridescence&&o.enable(9),g.alphaTest&&o.enable(10),g.vertexColors&&o.enable(11),g.vertexAlphas&&o.enable(12),g.vertexUv1s&&o.enable(13),g.vertexUv2s&&o.enable(14),g.vertexUv3s&&o.enable(15),g.vertexTangents&&o.enable(16),g.anisotropy&&o.enable(17),g.alphaHash&&o.enable(18),g.batching&&o.enable(19),g.dispersion&&o.enable(20),g.batchingColor&&o.enable(21),g.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.reversedDepthBuffer&&o.enable(4),g.skinning&&o.enable(5),g.morphTargets&&o.enable(6),g.morphNormals&&o.enable(7),g.morphColors&&o.enable(8),g.premultipliedAlpha&&o.enable(9),g.shadowMapEnabled&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),g.decodeVideoTextureEmissive&&o.enable(20),g.alphaToCoverage&&o.enable(21),y.push(o.mask)})(v,f),v.push(n.outputColorSpace)),v.push(f.customProgramCacheKey),v.join()},getUniforms:function(f){let v=m[f.type],y;if(v){let g=Zi[v];y=sf.clone(g.uniforms)}else y=f.uniforms;return y},acquireProgram:function(f,v){let y;for(let g=0,_=h.length;g<_;g++){let M=h[g];if(M.cacheKey===v){y=M,++y.usedTimes;break}}return y===void 0&&(y=new Gg(n,v,f,r),h.push(y)),y},releaseProgram:function(f){if(--f.usedTimes===0){let v=h.indexOf(f);h[v]=h[h.length-1],h.pop(),f.destroy()}},releaseShaderCache:function(f){l.remove(f)},programs:h,dispose:function(){l.dispose()}}}function Wg(){let n=new WeakMap;return{has:function(e){return n.has(e)},get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function Xg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Rf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Pf(){let n=[],e=0,t=[],i=[],s=[];function r(a,o,l,c,h,u){let d=n[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:u},n[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:i,transparent:s,init:function(){e=0,t.length=0,i.length=0,s.length=0},push:function(a,o,l,c,h,u){let d=r(a,o,l,c,h,u);l.transmission>0?i.push(d):l.transparent===!0?s.push(d):t.push(d)},unshift:function(a,o,l,c,h,u){let d=r(a,o,l,c,h,u);l.transmission>0?i.unshift(d):l.transparent===!0?s.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=n.length;a<o;a++){let l=n[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||Xg),i.length>1&&i.sort(o||Rf),s.length>1&&s.sort(o||Rf)}}}function jg(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),s;return i===void 0?(s=new Pf,n.set(e,[s])):t>=i.length?(s=new Pf,i.push(s)):s=i[t],s},dispose:function(){n=new WeakMap}}}function qg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new xe};break;case"SpotLight":t={position:new R,direction:new R,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":t={color:new xe,position:new R,halfWidth:new R,halfHeight:new R}}return n[e.id]=t,t}}}var Yg=0;function Zg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Jg(n){let e=new qg,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new R);let s=new R,r=new Te,a=new Te;return{setup:function(o){let l=0,c=0,h=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let u=0,d=0,p=0,m=0,x=0,f=0,v=0,y=0,g=0,_=0,M=0;o.sort(Zg);for(let T=0,P=o.length;T<P;T++){let w=o[T],A=w.color,N=w.intensity,D=w.distance,G=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)l+=A.r*N,c+=A.g*N,h+=A.b*N;else if(w.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(w.sh.coefficients[U],N);M++}else if(w.isDirectionalLight){let U=e.get(w);if(U.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let V=w.shadow,W=t.get(w);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize=V.mapSize,i.directionalShadow[u]=W,i.directionalShadowMap[u]=G,i.directionalShadowMatrix[u]=w.shadow.matrix,f++}i.directional[u]=U,u++}else if(w.isSpotLight){let U=e.get(w);U.position.setFromMatrixPosition(w.matrixWorld),U.color.copy(A).multiplyScalar(N),U.distance=D,U.coneCos=Math.cos(w.angle),U.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),U.decay=w.decay,i.spot[p]=U;let V=w.shadow;if(w.map&&(i.spotLightMap[g]=w.map,g++,V.updateMatrices(w),w.castShadow&&_++),i.spotLightMatrix[p]=V.matrix,w.castShadow){let W=t.get(w);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize=V.mapSize,i.spotShadow[p]=W,i.spotShadowMap[p]=G,y++}p++}else if(w.isRectAreaLight){let U=e.get(w);U.color.copy(A).multiplyScalar(N),U.halfWidth.set(.5*w.width,0,0),U.halfHeight.set(0,.5*w.height,0),i.rectArea[m]=U,m++}else if(w.isPointLight){let U=e.get(w);if(U.color.copy(w.color).multiplyScalar(w.intensity),U.distance=w.distance,U.decay=w.decay,w.castShadow){let V=w.shadow,W=t.get(w);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize=V.mapSize,W.shadowCameraNear=V.camera.near,W.shadowCameraFar=V.camera.far,i.pointShadow[d]=W,i.pointShadowMap[d]=G,i.pointShadowMatrix[d]=w.shadow.matrix,v++}i.point[d]=U,d++}else if(w.isHemisphereLight){let U=e.get(w);U.skyColor.copy(w.color).multiplyScalar(N),U.groundColor.copy(w.groundColor).multiplyScalar(N),i.hemi[x]=U,x++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=oe.LTC_FLOAT_1,i.rectAreaLTC2=oe.LTC_FLOAT_2):(i.rectAreaLTC1=oe.LTC_HALF_1,i.rectAreaLTC2=oe.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=h;let b=i.hash;b.directionalLength===u&&b.pointLength===d&&b.spotLength===p&&b.rectAreaLength===m&&b.hemiLength===x&&b.numDirectionalShadows===f&&b.numPointShadows===v&&b.numSpotShadows===y&&b.numSpotMaps===g&&b.numLightProbes===M||(i.directional.length=u,i.spot.length=p,i.rectArea.length=m,i.point.length=d,i.hemi.length=x,i.directionalShadow.length=f,i.directionalShadowMap.length=f,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=f,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+g-_,i.spotLightMap.length=g,i.numSpotLightShadowsWithMaps=_,i.numLightProbes=M,b.directionalLength=u,b.pointLength=d,b.spotLength=p,b.rectAreaLength=m,b.hemiLength=x,b.numDirectionalShadows=f,b.numPointShadows=v,b.numSpotShadows=y,b.numSpotMaps=g,b.numLightProbes=M,i.version=Yg++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,p=0,m=l.matrixWorldInverse;for(let x=0,f=o.length;x<f;x++){let v=o[x];if(v.isDirectionalLight){let y=i.directional[c];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),c++}else if(v.isSpotLight){let y=i.spot[u];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(v.isRectAreaLight){let y=i.rectArea[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(.5*v.width,0,0),y.halfHeight.set(0,.5*v.height,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),d++}else if(v.isPointLight){let y=i.point[h];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),h++}else if(v.isHemisphereLight){let y=i.hemi[p];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),p++}}},state:i}}function If(n){let e=new Jg(n),t=[],i=[],s={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(r){s.camera=r,t.length=0,i.length=0},state:s,setupLights:function(){e.setup(t)},setupLightsView:function(r){e.setupView(t,r)},pushLight:function(r){t.push(r)},pushShadow:function(r){i.push(r)}}}function Kg(n){let e=new WeakMap;return{get:function(t,i=0){let s=e.get(t),r;return s===void 0?(r=new If(n),e.set(t,[r])):i>=s.length?(r=new If(n),s.push(r)):r=s[i],r},dispose:function(){e=new WeakMap}}}function $g(n,e,t){let i=new kn,s=new ee,r=new ee,a=new $e,o=new fr({depthPacking:Wp}),l=new Jo,c={},h=t.maxTextureSize,u={[xr]:Jt,[Jt]:xr,[Mt]:Mt},d=new lt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new qe;m.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Qe(m,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mh;let v=this.type;function y(b,T){let P=e.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Qt(s.x,s.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(T,null,P,d,x,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(T,null,P,p,x,null)}function g(b,T,P,w){let A=null,N=P.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(N!==void 0)A=N;else if(A=P.isPointLight===!0?l:o,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let D=A.uuid,G=T.uuid,U=c[D];U===void 0&&(U={},c[D]=U);let V=U[G];V===void 0&&(V=A.clone(),U[G]=V,T.addEventListener("dispose",M)),A=V}return A.visible=T.visible,A.wireframe=T.wireframe,A.side=w===qi?T.shadowSide!==null?T.shadowSide:T.side:T.shadowSide!==null?T.shadowSide:u[T.side],A.alphaMap=T.alphaMap,A.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,A.map=T.map,A.clipShadows=T.clipShadows,A.clippingPlanes=T.clippingPlanes,A.clipIntersection=T.clipIntersection,A.displacementMap=T.displacementMap,A.displacementScale=T.displacementScale,A.displacementBias=T.displacementBias,A.wireframeLinewidth=T.wireframeLinewidth,A.linewidth=T.linewidth,P.isPointLight===!0&&A.isMeshDistanceMaterial===!0&&(n.properties.get(A).light=P),A}function _(b,T,P,w,A){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&A===qi)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,b.matrixWorld);let D=e.update(b),G=b.material;if(Array.isArray(G)){let U=D.groups;for(let V=0,W=U.length;V<W;V++){let J=U[V],K=G[J.materialIndex];if(K&&K.visible){let ce=g(b,K,w,A);b.onBeforeShadow(n,b,T,P,D,ce,J),n.renderBufferDirect(P,null,D,ce,b,J),b.onAfterShadow(n,b,T,P,D,ce,J)}}}else if(G.visible){let U=g(b,G,w,A);b.onBeforeShadow(n,b,T,P,D,U,null),n.renderBufferDirect(P,null,D,U,b,null),b.onAfterShadow(n,b,T,P,D,U,null)}}let N=b.children;for(let D=0,G=N.length;D<G;D++)_(N[D],T,P,w,A)}function M(b){b.target.removeEventListener("dispose",M);for(let T in c){let P=c[T],w=b.target.uuid;w in P&&(P[w].dispose(),delete P[w])}}this.render=function(b,T,P){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||b.length===0)return;let w=n.getRenderTarget(),A=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Gn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let G=v!==qi&&this.type===qi,U=v===qi&&this.type!==qi;for(let V=0,W=b.length;V<W;V++){let J=b[V],K=J.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let ce=K.getFrameExtents();if(s.multiply(ce),r.copy(K.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ce.x),s.x=r.x*ce.x,K.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ce.y),s.y=r.y*ce.y,K.mapSize.y=r.y)),K.map===null||G===!0||U===!0){let me=this.type!==qi?{minFilter:ji,magFilter:ji}:{};K.map!==null&&K.map.dispose(),K.map=new Qt(s.x,s.y,me),K.map.texture.name=J.name+".shadowMap",K.camera.updateProjectionMatrix()}n.setRenderTarget(K.map),n.clear();let be=K.getViewportCount();for(let me=0;me<be;me++){let Ee=K.getViewport(me);a.set(r.x*Ee.x,r.y*Ee.y,r.x*Ee.z,r.y*Ee.w),D.viewport(a),K.updateMatrices(J,me),i=K.getFrustum(),_(T,P,K.camera,J,this.type)}K.isPointLightShadow!==!0&&this.type===qi&&y(K,P),K.needsUpdate=!1}v=this.type,f.needsUpdate=!1,n.setRenderTarget(w,A,N)}}var Qg={[ll]:cl,[hl]:pl,[ul]:fl,[_a]:dl,[cl]:ll,[pl]:hl,[fl]:ul,[dl]:_a};function ev(n,e){let t=new function(){let S=!1,L=new $e,B=null,F=new $e(0,0,0,0);return{setMask:function(Y){B===Y||S||(n.colorMask(Y,Y,Y,Y),B=Y)},setLocked:function(Y){S=Y},setClear:function(Y,H,X,ie,le){le===!0&&(Y*=ie,H*=ie,X*=ie),L.set(Y,H,X,ie),F.equals(L)===!1&&(n.clearColor(Y,H,X,ie),F.copy(L))},reset:function(){S=!1,B=null,F.set(-1,0,0,0)}}},i=new function(){let S=!1,L=!1,B=null,F=null,Y=null;return{setReversed:function(H){if(L!==H){let X=e.get("EXT_clip_control");H?X.clipControlEXT(X.LOWER_LEFT_EXT,X.ZERO_TO_ONE_EXT):X.clipControlEXT(X.LOWER_LEFT_EXT,X.NEGATIVE_ONE_TO_ONE_EXT),L=H;let ie=Y;Y=null,this.setClear(ie)}},getReversed:function(){return L},setTest:function(H){H?re(n.DEPTH_TEST):Q(n.DEPTH_TEST)},setMask:function(H){B===H||S||(n.depthMask(H),B=H)},setFunc:function(H){if(L&&(H=Qg[H]),F!==H){switch(H){case ll:n.depthFunc(n.NEVER);break;case cl:n.depthFunc(n.ALWAYS);break;case hl:n.depthFunc(n.LESS);break;case _a:n.depthFunc(n.LEQUAL);break;case ul:n.depthFunc(n.EQUAL);break;case dl:n.depthFunc(n.GEQUAL);break;case pl:n.depthFunc(n.GREATER);break;case fl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}F=H}},setLocked:function(H){S=H},setClear:function(H){Y!==H&&(L&&(H=1-H),n.clearDepth(H),Y=H)},reset:function(){S=!1,B=null,F=null,Y=null,L=!1}}},s=new function(){let S=!1,L=null,B=null,F=null,Y=null,H=null,X=null,ie=null,le=null;return{setTest:function(ne){S||(ne?re(n.STENCIL_TEST):Q(n.STENCIL_TEST))},setMask:function(ne){L===ne||S||(n.stencilMask(ne),L=ne)},setFunc:function(ne,pe,Me){B===ne&&F===pe&&Y===Me||(n.stencilFunc(ne,pe,Me),B=ne,F=pe,Y=Me)},setOp:function(ne,pe,Me){H===ne&&X===pe&&ie===Me||(n.stencilOp(ne,pe,Me),H=ne,X=pe,ie=Me)},setLocked:function(ne){S=ne},setClear:function(ne){le!==ne&&(n.clearStencil(ne),le=ne)},reset:function(){S=!1,L=null,B=null,F=null,Y=null,H=null,X=null,ie=null,le=null}}},r=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,m=null,x=null,f=null,v=null,y=null,g=null,_=new xe(0,0,0),M=0,b=!1,T=null,P=null,w=null,A=null,N=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,U=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(V)[1]),G=U>=1):V.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),G=U>=2);let W=null,J={},K=n.getParameter(n.SCISSOR_BOX),ce=n.getParameter(n.VIEWPORT),be=new $e().fromArray(K),me=new $e().fromArray(ce);function Ee(S,L,B,F){let Y=new Uint8Array(4),H=n.createTexture();n.bindTexture(S,H),n.texParameteri(S,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(S,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let X=0;X<B;X++)S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY?n.texImage3D(L,0,n.RGBA,1,1,F,0,n.RGBA,n.UNSIGNED_BYTE,Y):n.texImage2D(L+X,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Y);return H}let se={};function re(S){o[S]!==!0&&(n.enable(S),o[S]=!0)}function Q(S){o[S]!==!1&&(n.disable(S),o[S]=!1)}se[n.TEXTURE_2D]=Ee(n.TEXTURE_2D,n.TEXTURE_2D,1),se[n.TEXTURE_CUBE_MAP]=Ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[n.TEXTURE_2D_ARRAY]=Ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),se[n.TEXTURE_3D]=Ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),s.setClear(0),re(n.DEPTH_TEST),i.setFunc(_a),E(!1),z(_h),re(n.CULL_FACE),C(Gn);let ge={[yr]:n.FUNC_ADD,[up]:n.FUNC_SUBTRACT,[dp]:n.FUNC_REVERSE_SUBTRACT};ge[pp]=n.MIN,ge[fp]=n.MAX;let Re={[mp]:n.ZERO,[gp]:n.ONE,[vp]:n.SRC_COLOR,[yp]:n.SRC_ALPHA,[Tp]:n.SRC_ALPHA_SATURATE,[Sp]:n.DST_COLOR,[Mp]:n.DST_ALPHA,[xp]:n.ONE_MINUS_SRC_COLOR,[_p]:n.ONE_MINUS_SRC_ALPHA,[wp]:n.ONE_MINUS_DST_COLOR,[bp]:n.ONE_MINUS_DST_ALPHA,[Ep]:n.CONSTANT_COLOR,[Ap]:n.ONE_MINUS_CONSTANT_COLOR,[Cp]:n.CONSTANT_ALPHA,[Rp]:n.ONE_MINUS_CONSTANT_ALPHA};function C(S,L,B,F,Y,H,X,ie,le,ne){if(S!==Gn){if(d===!1&&(re(n.BLEND),d=!0),S===hp)Y=Y||L,H=H||B,X=X||F,L===m&&Y===v||(n.blendEquationSeparate(ge[L],ge[Y]),m=L,v=Y),B===x&&F===f&&H===y&&X===g||(n.blendFuncSeparate(Re[B],Re[F],Re[H],Re[X]),x=B,f=F,y=H,g=X),ie.equals(_)!==!1&&le===M||(n.blendColor(ie.r,ie.g,ie.b,le),_.copy(ie),M=le),p=S,b=!1;else if(S!==p||ne!==b){if(m===yr&&v===yr||(n.blendEquation(n.FUNC_ADD),m=yr,v=yr),ne)switch(S){case ya:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bh:n.blendFunc(n.ONE,n.ONE);break;case Sh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case wh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}else switch(S){case ya:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Sh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}x=null,f=null,y=null,g=null,_.set(0,0,0),M=0,p=S,b=ne}}else d===!0&&(Q(n.BLEND),d=!1)}function E(S){T!==S&&(S?n.frontFace(n.CW):n.frontFace(n.CCW),T=S)}function z(S){S!==op?(re(n.CULL_FACE),S!==P&&(S===_h?n.cullFace(n.BACK):S===lp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Q(n.CULL_FACE),P=S}function O(S,L,B){S?(re(n.POLYGON_OFFSET_FILL),A===L&&N===B||(n.polygonOffset(L,B),A=L,N=B)):Q(n.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:s},enable:re,disable:Q,bindFramebuffer:function(S,L){return l[S]!==L&&(n.bindFramebuffer(S,L),l[S]=L,S===n.DRAW_FRAMEBUFFER&&(l[n.FRAMEBUFFER]=L),S===n.FRAMEBUFFER&&(l[n.DRAW_FRAMEBUFFER]=L),!0)},drawBuffers:function(S,L){let B=h,F=!1;if(S){B=c.get(L),B===void 0&&(B=[],c.set(L,B));let Y=S.textures;if(B.length!==Y.length||B[0]!==n.COLOR_ATTACHMENT0){for(let H=0,X=Y.length;H<X;H++)B[H]=n.COLOR_ATTACHMENT0+H;B.length=Y.length,F=!0}}else B[0]!==n.BACK&&(B[0]=n.BACK,F=!0);F&&n.drawBuffers(B)},useProgram:function(S){return u!==S&&(n.useProgram(S),u=S,!0)},setBlending:C,setMaterial:function(S,L){S.side===Mt?Q(n.CULL_FACE):re(n.CULL_FACE);let B=S.side===Jt;L&&(B=!B),E(B),S.blending===ya&&S.transparent===!1?C(Gn):C(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),i.setFunc(S.depthFunc),i.setTest(S.depthTest),i.setMask(S.depthWrite),t.setMask(S.colorWrite);let F=S.stencilWrite;s.setTest(F),F&&(s.setMask(S.stencilWriteMask),s.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),s.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass)),O(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?re(n.SAMPLE_ALPHA_TO_COVERAGE):Q(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:E,setCullFace:z,setLineWidth:function(S){S!==w&&(G&&n.lineWidth(S),w=S)},setPolygonOffset:O,setScissorTest:function(S){S?re(n.SCISSOR_TEST):Q(n.SCISSOR_TEST)},activeTexture:function(S){S===void 0&&(S=n.TEXTURE0+D-1),W!==S&&(n.activeTexture(S),W=S)},bindTexture:function(S,L,B){B===void 0&&(B=W===null?n.TEXTURE0+D-1:W);let F=J[B];F===void 0&&(F={type:void 0,texture:void 0},J[B]=F),F.type===S&&F.texture===L||(W!==B&&(n.activeTexture(B),W=B),n.bindTexture(S,L||se[S]),F.type=S,F.texture=L)},unbindTexture:function(){let S=J[W];S!==void 0&&S.type!==void 0&&(n.bindTexture(S.type,null),S.type=void 0,S.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexImage3D:function(){try{n.compressedTexImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage2D:function(){try{n.texImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage3D:function(){try{n.texImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},updateUBOMapping:function(S,L){let B=a.get(L);B===void 0&&(B=new WeakMap,a.set(L,B));let F=B.get(S);F===void 0&&(F=n.getUniformBlockIndex(L,S.name),B.set(S,F))},uniformBlockBinding:function(S,L){let B=a.get(L).get(S);r.get(L)!==B&&(n.uniformBlockBinding(L,B,S.__bindingPointIndex),r.set(L,B))},texStorage2D:function(){try{n.texStorage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texStorage3D:function(){try{n.texStorage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage2D:function(){try{n.texSubImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage3D:function(){try{n.texSubImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},scissor:function(S){be.equals(S)===!1&&(n.scissor(S.x,S.y,S.z,S.w),be.copy(S))},viewport:function(S){me.equals(S)===!1&&(n.viewport(S.x,S.y,S.z,S.w),me.copy(S))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),i.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),o={},W=null,J={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,m=null,x=null,f=null,v=null,y=null,g=null,_=new xe(0,0,0),M=0,b=!1,T=null,P=null,w=null,A=null,N=null,be.set(0,0,n.canvas.width,n.canvas.height),me.set(0,0,n.canvas.width,n.canvas.height),t.reset(),i.reset(),s.reset()}}}function tv(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new ee,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,E){return p?new OffscreenCanvas(C,E):sr("canvas")}function x(C,E,z){let O=1,S=Re(C);if((S.width>z||S.height>z)&&(O=z/Math.max(S.width,S.height)),O<1){if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let L=Math.floor(O*S.width),B=Math.floor(O*S.height);u===void 0&&(u=m(L,B));let F=E?m(L,B):u;return F.width=L,F.height=B,F.getContext("2d").drawImage(C,0,0,L,B),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+S.width+"x"+S.height+") to ("+L+"x"+B+")."),F}return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+S.width+"x"+S.height+")."),C}return C}function f(C){return C.generateMipmaps}function v(C){n.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function g(C,E,z,O,S=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let L=E;if(E===n.RED&&(z===n.FLOAT&&(L=n.R32F),z===n.HALF_FLOAT&&(L=n.R16F),z===n.UNSIGNED_BYTE&&(L=n.R8)),E===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(L=n.R8UI),z===n.UNSIGNED_SHORT&&(L=n.R16UI),z===n.UNSIGNED_INT&&(L=n.R32UI),z===n.BYTE&&(L=n.R8I),z===n.SHORT&&(L=n.R16I),z===n.INT&&(L=n.R32I)),E===n.RG&&(z===n.FLOAT&&(L=n.RG32F),z===n.HALF_FLOAT&&(L=n.RG16F),z===n.UNSIGNED_BYTE&&(L=n.RG8)),E===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(L=n.RG8UI),z===n.UNSIGNED_SHORT&&(L=n.RG16UI),z===n.UNSIGNED_INT&&(L=n.RG32UI),z===n.BYTE&&(L=n.RG8I),z===n.SHORT&&(L=n.RG16I),z===n.INT&&(L=n.RG32I)),E===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(L=n.RGB8UI),z===n.UNSIGNED_SHORT&&(L=n.RGB16UI),z===n.UNSIGNED_INT&&(L=n.RGB32UI),z===n.BYTE&&(L=n.RGB8I),z===n.SHORT&&(L=n.RGB16I),z===n.INT&&(L=n.RGB32I)),E===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(L=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(L=n.RGBA16UI),z===n.UNSIGNED_INT&&(L=n.RGBA32UI),z===n.BYTE&&(L=n.RGBA8I),z===n.SHORT&&(L=n.RGBA16I),z===n.INT&&(L=n.RGBA32I)),E===n.RGB&&(z===n.UNSIGNED_INT_5_9_9_9_REV&&(L=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(L=n.R11F_G11F_B10F)),E===n.RGBA){let B=S?Kr:Ye.getTransfer(O);z===n.FLOAT&&(L=n.RGBA32F),z===n.HALF_FLOAT&&(L=n.RGBA16F),z===n.UNSIGNED_BYTE&&(L=B===it?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(L=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(L=n.RGB5_A1)}return L!==n.R16F&&L!==n.R32F&&L!==n.RG16F&&L!==n.RG32F&&L!==n.RGBA16F&&L!==n.RGBA32F||e.get("EXT_color_buffer_float"),L}function _(C,E){let z;return C?E===null||E===vs||E===Sr?z=n.DEPTH24_STENCIL8:E===Di?z=n.DEPTH32F_STENCIL8:E===Mr&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===vs||E===Sr?z=n.DEPTH_COMPONENT24:E===Di?z=n.DEPTH_COMPONENT32F:E===Mr&&(z=n.DEPTH_COMPONENT16),z}function M(C,E){return f(C)===!0||C.isFramebufferTexture&&C.minFilter!==ji&&C.minFilter!==mi?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function b(C){let E=C.target;E.removeEventListener("dispose",b),(function(z){let O=i.get(z);if(O.__webglInit===void 0)return;let S=z.source,L=d.get(S);if(L){let B=L[O.__cacheKey];B.usedTimes--,B.usedTimes===0&&P(z),Object.keys(L).length===0&&d.delete(S)}i.remove(z)})(E),E.isVideoTexture&&h.delete(E)}function T(C){let E=C.target;E.removeEventListener("dispose",T),(function(z){let O=i.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),i.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let L=0;L<6;L++){if(Array.isArray(O.__webglFramebuffer[L]))for(let B=0;B<O.__webglFramebuffer[L].length;B++)n.deleteFramebuffer(O.__webglFramebuffer[L][B]);else n.deleteFramebuffer(O.__webglFramebuffer[L]);O.__webglDepthbuffer&&n.deleteRenderbuffer(O.__webglDepthbuffer[L])}else{if(Array.isArray(O.__webglFramebuffer))for(let L=0;L<O.__webglFramebuffer.length;L++)n.deleteFramebuffer(O.__webglFramebuffer[L]);else n.deleteFramebuffer(O.__webglFramebuffer);if(O.__webglDepthbuffer&&n.deleteRenderbuffer(O.__webglDepthbuffer),O.__webglMultisampledFramebuffer&&n.deleteFramebuffer(O.__webglMultisampledFramebuffer),O.__webglColorRenderbuffer)for(let L=0;L<O.__webglColorRenderbuffer.length;L++)O.__webglColorRenderbuffer[L]&&n.deleteRenderbuffer(O.__webglColorRenderbuffer[L]);O.__webglDepthRenderbuffer&&n.deleteRenderbuffer(O.__webglDepthRenderbuffer)}let S=z.textures;for(let L=0,B=S.length;L<B;L++){let F=i.get(S[L]);F.__webglTexture&&(n.deleteTexture(F.__webglTexture),a.memory.textures--),i.remove(S[L])}i.remove(z)})(E)}function P(C){let E=i.get(C);n.deleteTexture(E.__webglTexture);let z=C.source;delete d.get(z)[E.__cacheKey],a.memory.textures--}let w=0;function A(C,E){let z=i.get(C);if(C.isVideoTexture&&(function(O){let S=a.render.frame;h.get(O)!==S&&(h.set(O,S),O.update())})(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&z.__version!==C.version){let O=C.image;if(O===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(O.complete!==!1)return void J(z,C,E);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+E)}let N={[er]:n.REPEAT,[tr]:n.CLAMP_TO_EDGE,[ir]:n.MIRRORED_REPEAT},D={[ji]:n.NEAREST,[zp]:n.NEAREST_MIPMAP_NEAREST,[ba]:n.NEAREST_MIPMAP_LINEAR,[mi]:n.LINEAR,[vl]:n.LINEAR_MIPMAP_NEAREST,[xn]:n.LINEAR_MIPMAP_LINEAR},G={[qp]:n.NEVER,[Qp]:n.ALWAYS,[Yp]:n.LESS,[au]:n.LEQUAL,[Zp]:n.EQUAL,[$p]:n.GEQUAL,[Jp]:n.GREATER,[Kp]:n.NOTEQUAL};function U(C,E){if(E.type!==Di||e.has("OES_texture_float_linear")!==!1||E.magFilter!==mi&&E.magFilter!==vl&&E.magFilter!==ba&&E.magFilter!==xn&&E.minFilter!==mi&&E.minFilter!==vl&&E.minFilter!==ba&&E.minFilter!==xn||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,N[E.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,N[E.wrapT]),C!==n.TEXTURE_3D&&C!==n.TEXTURE_2D_ARRAY||n.texParameteri(C,n.TEXTURE_WRAP_R,N[E.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,D[E.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,D[E.minFilter]),E.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,G[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ji||E.minFilter!==ba&&E.minFilter!==xn||E.type===Di&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function V(C,E){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",b));let O=E.source,S=d.get(O);S===void 0&&(S={},d.set(O,S));let L=(function(B){let F=[];return F.push(B.wrapS),F.push(B.wrapT),F.push(B.wrapR||0),F.push(B.magFilter),F.push(B.minFilter),F.push(B.anisotropy),F.push(B.internalFormat),F.push(B.format),F.push(B.type),F.push(B.generateMipmaps),F.push(B.premultiplyAlpha),F.push(B.flipY),F.push(B.unpackAlignment),F.push(B.colorSpace),F.join()})(E);if(L!==C.__cacheKey){S[L]===void 0&&(S[L]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),S[L].usedTimes++;let B=S[C.__cacheKey];B!==void 0&&(S[C.__cacheKey].usedTimes--,B.usedTimes===0&&P(E)),C.__cacheKey=L,C.__webglTexture=S[L].texture}return z}function W(C,E,z){return Math.floor(Math.floor(C/z)/E)}function J(C,E,z){let O=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(O=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(O=n.TEXTURE_3D);let S=V(C,E),L=E.source;t.bindTexture(O,C.__webglTexture,n.TEXTURE0+z);let B=i.get(L);if(L.version!==B.__version||S===!0){t.activeTexture(n.TEXTURE0+z);let F=Ye.getPrimaries(Ye.workingColorSpace),Y=E.colorSpace===xs?null:Ye.getPrimaries(E.colorSpace),H=E.colorSpace===xs||F===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);let X=x(E.image,!1,s.maxTextureSize);X=ge(E,X);let ie=r.convert(E.format,E.colorSpace),le=r.convert(E.type),ne,pe=g(E.internalFormat,ie,le,E.colorSpace,E.isVideoTexture);U(O,E);let Me=E.mipmaps,Ae=E.isVideoTexture!==!0,Ge=B.__version===void 0||S===!0,Ze=L.dataReady,Je=M(E,X);if(E.isDepthTexture)pe=_(E.format===wa,E.type),Ge&&(Ae?t.texStorage2D(n.TEXTURE_2D,1,pe,X.width,X.height):t.texImage2D(n.TEXTURE_2D,0,pe,X.width,X.height,0,ie,le,null));else if(E.isDataTexture)if(Me.length>0){Ae&&Ge&&t.texStorage2D(n.TEXTURE_2D,Je,pe,Me[0].width,Me[0].height);for(let ue=0,Ce=Me.length;ue<Ce;ue++)ne=Me[ue],Ae?Ze&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,ne.width,ne.height,ie,le,ne.data):t.texImage2D(n.TEXTURE_2D,ue,pe,ne.width,ne.height,0,ie,le,ne.data);E.generateMipmaps=!1}else Ae?(Ge&&t.texStorage2D(n.TEXTURE_2D,Je,pe,X.width,X.height),Ze&&(function(ue,Ce,ze,kt){let ve=ue.updateRanges;if(ve.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ce.width,Ce.height,ze,kt,Ce.data);else{ve.sort((k,Rt)=>k.start-Rt.start);let Ke=0;for(let k=1;k<ve.length;k++){let Rt=ve[Ke],zt=ve[k],ut=Rt.start+Rt.count,es=W(zt.start,Ce.width,4),ts=W(Rt.start,Ce.width,4);zt.start<=ut+1&&es===ts&&W(zt.start+zt.count-1,Ce.width,4)===es?Rt.count=Math.max(Rt.count,zt.start+zt.count-Rt.start):(++Ke,ve[Ke]=zt)}ve.length=Ke+1;let Ve=n.getParameter(n.UNPACK_ROW_LENGTH),Mi=n.getParameter(n.UNPACK_SKIP_PIXELS),en=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,Ce.width);for(let k=0,Rt=ve.length;k<Rt;k++){let zt=ve[k],ut=Math.floor(zt.start/4),es=Math.ceil(zt.count/4),ts=ut%Ce.width,Or=Math.floor(ut/Ce.width),Xa=es;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ts),n.pixelStorei(n.UNPACK_SKIP_ROWS,Or),t.texSubImage2D(n.TEXTURE_2D,0,ts,Or,Xa,1,ze,kt,Ce.data)}ue.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Ve),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Mi),n.pixelStorei(n.UNPACK_SKIP_ROWS,en)}})(E,X,ie,le)):t.texImage2D(n.TEXTURE_2D,0,pe,X.width,X.height,0,ie,le,X.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Ae&&Ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Je,pe,Me[0].width,Me[0].height,X.depth);for(let ue=0,Ce=Me.length;ue<Ce;ue++)if(ne=Me[ue],E.format!==Ui)if(ie!==null)if(Ae){if(Ze)if(E.layerUpdates.size>0){let ze=du(ne.width,ne.height,E.format,E.type);for(let kt of E.layerUpdates){let ve=ne.data.subarray(kt*ze/ne.data.BYTES_PER_ELEMENT,(kt+1)*ze/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,kt,ne.width,ne.height,1,ie,ve)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,ne.width,ne.height,X.depth,ie,ne.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,pe,ne.width,ne.height,X.depth,0,ne.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ae?Ze&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,ne.width,ne.height,X.depth,ie,le,ne.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,pe,ne.width,ne.height,X.depth,0,ie,le,ne.data)}else{Ae&&Ge&&t.texStorage2D(n.TEXTURE_2D,Je,pe,Me[0].width,Me[0].height);for(let ue=0,Ce=Me.length;ue<Ce;ue++)ne=Me[ue],E.format!==Ui?ie!==null?Ae?Ze&&t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,ne.width,ne.height,ie,ne.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,pe,ne.width,ne.height,0,ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ae?Ze&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,ne.width,ne.height,ie,le,ne.data):t.texImage2D(n.TEXTURE_2D,ue,pe,ne.width,ne.height,0,ie,le,ne.data)}else if(E.isDataArrayTexture)if(Ae){if(Ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Je,pe,X.width,X.height,X.depth),Ze)if(E.layerUpdates.size>0){let ue=du(X.width,X.height,E.format,E.type);for(let Ce of E.layerUpdates){let ze=X.data.subarray(Ce*ue/X.data.BYTES_PER_ELEMENT,(Ce+1)*ue/X.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ce,X.width,X.height,1,ie,le,ze)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,ie,le,X.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,pe,X.width,X.height,X.depth,0,ie,le,X.data);else if(E.isData3DTexture)Ae?(Ge&&t.texStorage3D(n.TEXTURE_3D,Je,pe,X.width,X.height,X.depth),Ze&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,ie,le,X.data)):t.texImage3D(n.TEXTURE_3D,0,pe,X.width,X.height,X.depth,0,ie,le,X.data);else if(E.isFramebufferTexture){if(Ge)if(Ae)t.texStorage2D(n.TEXTURE_2D,Je,pe,X.width,X.height);else{let ue=X.width,Ce=X.height;for(let ze=0;ze<Je;ze++)t.texImage2D(n.TEXTURE_2D,ze,pe,ue,Ce,0,ie,le,null),ue>>=1,Ce>>=1}}else if(Me.length>0){if(Ae&&Ge){let ue=Re(Me[0]);t.texStorage2D(n.TEXTURE_2D,Je,pe,ue.width,ue.height)}for(let ue=0,Ce=Me.length;ue<Ce;ue++)ne=Me[ue],Ae?Ze&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,ie,le,ne):t.texImage2D(n.TEXTURE_2D,ue,pe,ie,le,ne);E.generateMipmaps=!1}else if(Ae){if(Ge){let ue=Re(X);t.texStorage2D(n.TEXTURE_2D,Je,pe,ue.width,ue.height)}Ze&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ie,le,X)}else t.texImage2D(n.TEXTURE_2D,0,pe,ie,le,X);f(E)&&v(O),B.__version=L.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function K(C,E,z,O,S,L){let B=r.convert(z.format,z.colorSpace),F=r.convert(z.type),Y=g(z.internalFormat,B,F,z.colorSpace),H=i.get(E),X=i.get(z);if(X.__renderTarget=E,!H.__hasExternalTextures){let ie=Math.max(1,E.width>>L),le=Math.max(1,E.height>>L);S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY?t.texImage3D(S,L,Y,ie,le,E.depth,0,B,F,null):t.texImage2D(S,L,Y,ie,le,0,B,F,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),Q(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,O,S,X.__webglTexture,0,re(E)):(S===n.TEXTURE_2D||S>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&S<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,O,S,X.__webglTexture,L),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(C,E,z){if(n.bindRenderbuffer(n.RENDERBUFFER,C),E.depthBuffer){let O=E.depthTexture,S=O&&O.isDepthTexture?O.type:null,L=_(E.stencilBuffer,S),B=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,F=re(E);Q(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,F,L,E.width,E.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,F,L,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,L,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,B,n.RENDERBUFFER,C)}else{let O=E.textures;for(let S=0;S<O.length;S++){let L=O[S],B=r.convert(L.format,L.colorSpace),F=r.convert(L.type),Y=g(L.internalFormat,B,F,L.colorSpace),H=re(E);z&&Q(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,H,Y,E.width,E.height):Q(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,H,Y,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Y,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function be(C,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!E.depthTexture||!E.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let z=i.get(E.depthTexture);z.__renderTarget=E,z.__webglTexture&&E.depthTexture.image.width===E.width&&E.depthTexture.image.height===E.height||(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),A(E.depthTexture,0);let O=z.__webglTexture,S=re(E);if(E.depthTexture.format===Sa)Q(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,O,0,S):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,O,0);else{if(E.depthTexture.format!==wa)throw new Error("Unknown depthTexture format");Q(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,O,0,S):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,O,0)}}function me(C){let E=i.get(C),z=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let O=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),O){let S=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,O.removeEventListener("dispose",S)};O.addEventListener("dispose",S),E.__depthDisposeCallback=S}E.__boundDepthTexture=O}if(C.depthTexture&&!E.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let O=C.texture.mipmaps;O&&O.length>0?be(E.__webglFramebuffer[0],C):be(E.__webglFramebuffer,C)}else if(z){E.__webglDepthbuffer=[];for(let O=0;O<6;O++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[O]),E.__webglDepthbuffer[O]===void 0)E.__webglDepthbuffer[O]=n.createRenderbuffer(),ce(E.__webglDepthbuffer[O],C,!1);else{let S=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,L=E.__webglDepthbuffer[O];n.bindRenderbuffer(n.RENDERBUFFER,L),n.framebufferRenderbuffer(n.FRAMEBUFFER,S,n.RENDERBUFFER,L)}}else{let O=C.texture.mipmaps;if(O&&O.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),ce(E.__webglDepthbuffer,C,!1);else{let S=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,L=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,L),n.framebufferRenderbuffer(n.FRAMEBUFFER,S,n.RENDERBUFFER,L)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}let Ee=[],se=[];function re(C){return Math.min(s.maxSamples,C.samples)}function Q(C){let E=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ge(C,E){let z=C.colorSpace,O=C.format,S=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==cs&&z!==xs&&(Ye.getTransfer(z)===it?O===Ui&&S===Yi||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),E}function Re(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=function(){let C=w;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),w+=1,C},this.resetTextureUnits=function(){w=0},this.setTexture2D=A,this.setTexture2DArray=function(C,E){let z=i.get(C);C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version?J(z,C,E):t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+E)},this.setTexture3D=function(C,E){let z=i.get(C);C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version?J(z,C,E):t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+E)},this.setTextureCube=function(C,E){let z=i.get(C);C.version>0&&z.__version!==C.version?(function(O,S,L){if(S.image.length!==6)return;let B=V(O,S),F=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+L);let Y=i.get(F);if(F.version!==Y.__version||B===!0){t.activeTexture(n.TEXTURE0+L);let H=Ye.getPrimaries(Ye.workingColorSpace),X=S.colorSpace===xs?null:Ye.getPrimaries(S.colorSpace),ie=S.colorSpace===xs||H===X?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let le=S.isCompressedTexture||S.image[0].isCompressedTexture,ne=S.image[0]&&S.image[0].isDataTexture,pe=[];for(let ve=0;ve<6;ve++)pe[ve]=le||ne?ne?S.image[ve].image:S.image[ve]:x(S.image[ve],!0,s.maxCubemapSize),pe[ve]=ge(S,pe[ve]);let Me=pe[0],Ae=r.convert(S.format,S.colorSpace),Ge=r.convert(S.type),Ze=g(S.internalFormat,Ae,Ge,S.colorSpace),Je=S.isVideoTexture!==!0,ue=Y.__version===void 0||B===!0,Ce=F.dataReady,ze,kt=M(S,Me);if(U(n.TEXTURE_CUBE_MAP,S),le){Je&&ue&&t.texStorage2D(n.TEXTURE_CUBE_MAP,kt,Ze,Me.width,Me.height);for(let ve=0;ve<6;ve++){ze=pe[ve].mipmaps;for(let Ke=0;Ke<ze.length;Ke++){let Ve=ze[Ke];S.format!==Ui?Ae!==null?Je?Ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ke,0,0,Ve.width,Ve.height,Ae,Ve.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ke,Ze,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ke,0,0,Ve.width,Ve.height,Ae,Ge,Ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ke,Ze,Ve.width,Ve.height,0,Ae,Ge,Ve.data)}}}else{if(ze=S.mipmaps,Je&&ue){ze.length>0&&kt++;let ve=Re(pe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,kt,Ze,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(ne){Je?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,pe[ve].width,pe[ve].height,Ae,Ge,pe[ve].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Ze,pe[ve].width,pe[ve].height,0,Ae,Ge,pe[ve].data);for(let Ke=0;Ke<ze.length;Ke++){let Ve=ze[Ke].image[ve].image;Je?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ke+1,0,0,Ve.width,Ve.height,Ae,Ge,Ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ke+1,Ze,Ve.width,Ve.height,0,Ae,Ge,Ve.data)}}else{Je?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,Ae,Ge,pe[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Ze,Ae,Ge,pe[ve]);for(let Ke=0;Ke<ze.length;Ke++){let Ve=ze[Ke];Je?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ke+1,0,0,Ae,Ge,Ve.image[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ke+1,Ze,Ae,Ge,Ve.image[ve])}}}f(S)&&v(n.TEXTURE_CUBE_MAP),Y.__version=F.version,S.onUpdate&&S.onUpdate(S)}O.__version=S.version})(z,C,E):t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+E)},this.rebindTextures=function(C,E,z){let O=i.get(C);E!==void 0&&K(O.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&me(C)},this.setupRenderTarget=function(C){let E=C.texture,z=i.get(C),O=i.get(E);C.addEventListener("dispose",T);let S=C.textures,L=C.isWebGLCubeRenderTarget===!0,B=S.length>1;if(B||(O.__webglTexture===void 0&&(O.__webglTexture=n.createTexture()),O.__version=E.version,a.memory.textures++),L){z.__webglFramebuffer=[];for(let F=0;F<6;F++)if(E.mipmaps&&E.mipmaps.length>0){z.__webglFramebuffer[F]=[];for(let Y=0;Y<E.mipmaps.length;Y++)z.__webglFramebuffer[F][Y]=n.createFramebuffer()}else z.__webglFramebuffer[F]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){z.__webglFramebuffer=[];for(let F=0;F<E.mipmaps.length;F++)z.__webglFramebuffer[F]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(B)for(let F=0,Y=S.length;F<Y;F++){let H=i.get(S[F]);H.__webglTexture===void 0&&(H.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&Q(C)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let F=0;F<S.length;F++){let Y=S[F];z.__webglColorRenderbuffer[F]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[F]);let H=r.convert(Y.format,Y.colorSpace),X=r.convert(Y.type),ie=g(Y.internalFormat,H,X,Y.colorSpace,C.isXRRenderTarget===!0),le=re(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,le,ie,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+F,n.RENDERBUFFER,z.__webglColorRenderbuffer[F])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),ce(z.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(L){t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture),U(n.TEXTURE_CUBE_MAP,E);for(let F=0;F<6;F++)if(E.mipmaps&&E.mipmaps.length>0)for(let Y=0;Y<E.mipmaps.length;Y++)K(z.__webglFramebuffer[F][Y],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+F,Y);else K(z.__webglFramebuffer[F],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+F,0);f(E)&&v(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(B){for(let F=0,Y=S.length;F<Y;F++){let H=S[F],X=i.get(H),ie=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ie=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,X.__webglTexture),U(ie,H),K(z.__webglFramebuffer,C,H,n.COLOR_ATTACHMENT0+F,ie,0),f(H)&&v(ie)}t.unbindTexture()}else{let F=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(F=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(F,O.__webglTexture),U(F,E),E.mipmaps&&E.mipmaps.length>0)for(let Y=0;Y<E.mipmaps.length;Y++)K(z.__webglFramebuffer[Y],C,E,n.COLOR_ATTACHMENT0,F,Y);else K(z.__webglFramebuffer,C,E,n.COLOR_ATTACHMENT0,F,0);f(E)&&v(F),t.unbindTexture()}C.depthBuffer&&me(C)},this.updateRenderTargetMipmap=function(C){let E=C.textures;for(let z=0,O=E.length;z<O;z++){let S=E[z];if(f(S)){let L=y(C),B=i.get(S).__webglTexture;t.bindTexture(L,B),v(L),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(C){if(C.samples>0){if(Q(C)===!1){let E=C.textures,z=C.width,O=C.height,S=n.COLOR_BUFFER_BIT,L=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,B=i.get(C),F=E.length>1;if(F)for(let H=0;H<E.length;H++)t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,B.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,B.__webglMultisampledFramebuffer);let Y=C.texture.mipmaps;Y&&Y.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,B.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,B.__webglFramebuffer);for(let H=0;H<E.length;H++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(S|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(S|=n.STENCIL_BUFFER_BIT)),F){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,B.__webglColorRenderbuffer[H]);let X=i.get(E[H]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,X,0)}n.blitFramebuffer(0,0,z,O,0,0,z,O,S,n.NEAREST),l===!0&&(Ee.length=0,se.length=0,Ee.push(n.COLOR_ATTACHMENT0+H),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ee.push(L),se.push(L),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,se)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ee))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),F)for(let H=0;H<E.length;H++){t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.RENDERBUFFER,B.__webglColorRenderbuffer[H]);let X=i.get(E[H]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,B.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.TEXTURE_2D,X,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,B.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let E=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}},this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=K,this.useMultisampledRTT=Q}function iv(n,e){return{convert:function(t,i=xs){let s,r=Ye.getTransfer(i);if(t===Yi)return n.UNSIGNED_BYTE;if(t===yl)return n.UNSIGNED_SHORT_4_4_4_4;if(t===_l)return n.UNSIGNED_SHORT_5_5_5_1;if(t===Ch)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===Rh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(t===Eh)return n.BYTE;if(t===Ah)return n.SHORT;if(t===Mr)return n.UNSIGNED_SHORT;if(t===xl)return n.INT;if(t===vs)return n.UNSIGNED_INT;if(t===Di)return n.FLOAT;if(t===br)return n.HALF_FLOAT;if(t===Gp)return n.ALPHA;if(t===Vp)return n.RGB;if(t===Ui)return n.RGBA;if(t===Sa)return n.DEPTH_COMPONENT;if(t===wa)return n.DEPTH_STENCIL;if(t===Ml)return n.RED;if(t===bl)return n.RED_INTEGER;if(t===Hp)return n.RG;if(t===Ph)return n.RG_INTEGER;if(t===Ih)return n.RGBA_INTEGER;if(t===Sl||t===wl||t===Tl||t===El)if(r===it){if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s===null)return null;if(t===Sl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===wl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Tl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===El)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(s=e.get("WEBGL_compressed_texture_s3tc"),s===null)return null;if(t===Sl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===wl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Tl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===El)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Lh||t===Dh||t===Uh||t===Nh){if(s=e.get("WEBGL_compressed_texture_pvrtc"),s===null)return null;if(t===Lh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Dh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Uh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Nh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Fh||t===Oh||t===Bh){if(s=e.get("WEBGL_compressed_texture_etc"),s===null)return null;if(t===Fh||t===Oh)return r===it?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(t===Bh)return r===it?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}if(t===kh||t===zh||t===Gh||t===Vh||t===Hh||t===Wh||t===Xh||t===jh||t===qh||t===Yh||t===Zh||t===Jh||t===Kh||t===$h){if(s=e.get("WEBGL_compressed_texture_astc"),s===null)return null;if(t===kh)return r===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===zh)return r===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Gh)return r===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Vh)return r===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Hh)return r===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Wh)return r===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Xh)return r===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===jh)return r===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===qh)return r===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Yh)return r===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Zh)return r===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Jh)return r===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Kh)return r===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===$h)return r===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Qh||t===eu||t===tu){if(s=e.get("EXT_texture_compression_bptc"),s===null)return null;if(t===Qh)return r===it?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===eu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===tu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===iu||t===nu||t===su||t===ru){if(s=e.get("EXT_texture_compression_rgtc"),s===null)return null;if(t===iu)return s.COMPRESSED_RED_RGTC1_EXT;if(t===nu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===su)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===ru)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Sr?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}}}var Tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new aa(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new lt({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qe(new Ii(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Eu=class extends hn{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,m=null,x=typeof XRWebGLBinding<"u",f=new Tu,v={},y=t.getContextAttributes(),g=null,_=null,M=[],b=[],T=new ee,P=null,w=new vt;w.viewport=new $e;let A=new vt;A.viewport=new $e;let N=[w,A],D=new ol,G=null,U=null;function V(se){let re=b.indexOf(se.inputSource);if(re===-1)return;let Q=M[re];Q!==void 0&&(Q.update(se.inputSource,se.frame,c||a),Q.dispatchEvent({type:se.type,data:se.inputSource}))}function W(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",J);for(let se=0;se<M.length;se++){let re=b[se];re!==null&&(b[se]=null,M[se].disconnect(re))}G=null,U=null,f.reset();for(let se in v)delete v[se];e.setRenderTarget(g),p=null,d=null,u=null,s=null,_=null,Ee.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}function J(se){for(let re=0;re<se.removed.length;re++){let Q=se.removed[re],ge=b.indexOf(Q);ge>=0&&(b[ge]=null,M[ge].disconnect(Q))}for(let re=0;re<se.added.length;re++){let Q=se.added[re],ge=b.indexOf(Q);if(ge===-1){for(let C=0;C<M.length;C++){if(C>=b.length){b.push(Q),ge=C;break}if(b[C]===null){b[C]=Q,ge=C;break}}if(ge===-1)break}let Re=M[ge];Re&&Re.connect(Q)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let re=M[se];return re===void 0&&(re=new lr,M[se]=re),re.getTargetRaySpace()},this.getControllerGrip=function(se){let re=M[se];return re===void 0&&(re=new lr,M[se]=re),re.getGripSpace()},this.getHand=function(se){let re=M[se];return re===void 0&&(re=new lr,M[se]=re),re.getHandSpace()},this.setFramebufferScaleFactor=function(se){r=se,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){o=se,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(se){c=se},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(se){if(s=se,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",W),s.addEventListener("inputsourceschange",J),y.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,Q=null,ge=null;y.depth&&(ge=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=y.stencil?wa:Sa,Q=y.stencil?Sr:vs);let Re={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Re),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Qt(d.textureWidth,d.textureHeight,{format:Ui,type:Yi,depthTexture:new hs(d.textureWidth,d.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let re={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Qt(p.framebufferWidth,p.framebufferHeight,{format:Ui,type:Yi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ee.setContext(s),Ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};let K=new R,ce=new R;function be(se,re){re===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(re.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(s===null)return;let re=se.near,Q=se.far;f.texture!==null&&(f.depthNear>0&&(re=f.depthNear),f.depthFar>0&&(Q=f.depthFar)),D.near=A.near=w.near=re,D.far=A.far=w.far=Q,G===D.near&&U===D.far||(s.updateRenderState({depthNear:D.near,depthFar:D.far}),G=D.near,U=D.far),D.layers.mask=6|se.layers.mask,w.layers.mask=3&D.layers.mask,A.layers.mask=5&D.layers.mask;let ge=se.parent,Re=D.cameras;be(D,ge);for(let C=0;C<Re.length;C++)be(Re[C],ge);Re.length===2?(function(C,E,z){K.setFromMatrixPosition(E.matrixWorld),ce.setFromMatrixPosition(z.matrixWorld);let O=K.distanceTo(ce),S=E.projectionMatrix.elements,L=z.projectionMatrix.elements,B=S[14]/(S[10]-1),F=S[14]/(S[10]+1),Y=(S[9]+1)/S[5],H=(S[9]-1)/S[5],X=(S[8]-1)/S[0],ie=(L[8]+1)/L[0],le=B*X,ne=B*ie,pe=O/(-X+ie),Me=pe*-X;if(E.matrixWorld.decompose(C.position,C.quaternion,C.scale),C.translateX(Me),C.translateZ(pe),C.matrixWorld.compose(C.position,C.quaternion,C.scale),C.matrixWorldInverse.copy(C.matrixWorld).invert(),S[10]===-1)C.projectionMatrix.copy(E.projectionMatrix),C.projectionMatrixInverse.copy(E.projectionMatrixInverse);else{let Ae=B+pe,Ge=F+pe,Ze=le-Me,Je=ne+(O-Me),ue=Y*F/Ge*Ae,Ce=H*F/Ge*Ae;C.projectionMatrix.makePerspective(Ze,Je,ue,Ce,Ae,Ge),C.projectionMatrixInverse.copy(C.projectionMatrix).invert()}})(D,w,A):D.projectionMatrix.copy(w.projectionMatrix),(function(C,E,z){z===null?C.matrix.copy(E.matrixWorld):(C.matrix.copy(z.matrixWorld),C.matrix.invert(),C.matrix.multiply(E.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(E.projectionMatrix),C.projectionMatrixInverse.copy(E.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=2*nr*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)})(se,D,ge)},this.getCamera=function(){return D},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(se){l=se,d!==null&&(d.fixedFoveation=se),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=se)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(D)},this.getCameraTexture=function(se){return v[se]};let me=null,Ee=new Lf;Ee.setAnimationLoop(function(se,re){if(h=re.getViewerPose(c||a),m=re,h!==null){let Q=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let ge=!1;Q.length!==D.cameras.length&&(D.cameras.length=0,ge=!0);for(let C=0;C<Q.length;C++){let E=Q[C],z=null;if(p!==null)z=p.getViewport(E);else{let S=u.getViewSubImage(d,E);z=S.viewport,C===0&&(e.setRenderTargetTextures(_,S.colorTexture,S.depthStencilTexture),e.setRenderTarget(_))}let O=N[C];O===void 0&&(O=new vt,O.layers.enable(C),O.viewport=new $e,N[C]=O),O.matrix.fromArray(E.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.projectionMatrix.fromArray(E.projectionMatrix),O.projectionMatrixInverse.copy(O.projectionMatrix).invert(),O.viewport.set(z.x,z.y,z.width,z.height),C===0&&(D.matrix.copy(O.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ge===!0&&D.cameras.push(O)}let Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let C=u.getDepthInformation(Q[0]);C&&C.isValid&&C.texture&&f.init(C,s.renderState)}if(Re&&Re.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let C=0;C<Q.length;C++){let E=Q[C].camera;if(E){let z=v[E];z||(z=new aa,v[E]=z);let O=u.getCameraImage(E);z.sourceTexture=O}}}}for(let Q=0;Q<M.length;Q++){let ge=b[Q],Re=M[Q];ge!==null&&Re!==void 0&&Re.update(ge,re,c||a)}me&&me(se,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),m=null}),this.setAnimationLoop=function(se){me=se},this.dispose=function(){}}},bs=new li,nv=new Te;function sv(n,e){function t(s,r){s.matrixAutoUpdate===!0&&s.updateMatrix(),r.value.copy(s.matrix)}function i(s,r){s.opacity.value=r.opacity,r.color&&s.diffuse.value.copy(r.color),r.emissive&&s.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(s.map.value=r.map,t(r.map,s.mapTransform)),r.alphaMap&&(s.alphaMap.value=r.alphaMap,t(r.alphaMap,s.alphaMapTransform)),r.bumpMap&&(s.bumpMap.value=r.bumpMap,t(r.bumpMap,s.bumpMapTransform),s.bumpScale.value=r.bumpScale,r.side===Jt&&(s.bumpScale.value*=-1)),r.normalMap&&(s.normalMap.value=r.normalMap,t(r.normalMap,s.normalMapTransform),s.normalScale.value.copy(r.normalScale),r.side===Jt&&s.normalScale.value.negate()),r.displacementMap&&(s.displacementMap.value=r.displacementMap,t(r.displacementMap,s.displacementMapTransform),s.displacementScale.value=r.displacementScale,s.displacementBias.value=r.displacementBias),r.emissiveMap&&(s.emissiveMap.value=r.emissiveMap,t(r.emissiveMap,s.emissiveMapTransform)),r.specularMap&&(s.specularMap.value=r.specularMap,t(r.specularMap,s.specularMapTransform)),r.alphaTest>0&&(s.alphaTest.value=r.alphaTest);let a=e.get(r),o=a.envMap,l=a.envMapRotation;o&&(s.envMap.value=o,bs.copy(l),bs.x*=-1,bs.y*=-1,bs.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),s.envMapRotation.value.setFromMatrix4(nv.makeRotationFromEuler(bs)),s.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,s.reflectivity.value=r.reflectivity,s.ior.value=r.ior,s.refractionRatio.value=r.refractionRatio),r.lightMap&&(s.lightMap.value=r.lightMap,s.lightMapIntensity.value=r.lightMapIntensity,t(r.lightMap,s.lightMapTransform)),r.aoMap&&(s.aoMap.value=r.aoMap,s.aoMapIntensity.value=r.aoMapIntensity,t(r.aoMap,s.aoMapTransform))}return{refreshFogUniforms:function(s,r){r.color.getRGB(s.fogColor.value,cu(n)),r.isFog?(s.fogNear.value=r.near,s.fogFar.value=r.far):r.isFogExp2&&(s.fogDensity.value=r.density)},refreshMaterialUniforms:function(s,r,a,o,l){r.isMeshBasicMaterial||r.isMeshLambertMaterial?i(s,r):r.isMeshToonMaterial?(i(s,r),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(s,r)):r.isMeshPhongMaterial?(i(s,r),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(s,r)):r.isMeshStandardMaterial?(i(s,r),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(s,r),r.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Jt&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(s,r,l)):r.isMeshMatcapMaterial?(i(s,r),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(s,r)):r.isMeshDepthMaterial?i(s,r):r.isMeshDistanceMaterial?(i(s,r),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(s,r)):r.isMeshNormalMaterial?i(s,r):r.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(s,r),r.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(s,r)):r.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(s,r,a,o):r.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(s,r):r.isShadowMaterial?(s.color.value.copy(r.color),s.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}}}function rv(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,p,m){let x=u.value,f=d+"_"+p;if(m[f]===void 0)return m[f]=typeof x=="number"||typeof x=="boolean"?x:x.clone(),!0;{let v=m[f];if(typeof x=="number"||typeof x=="boolean"){if(v!==x)return m[f]=x,!0}else if(v.equals(x)===!1)return v.copy(x),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),n.deleteBuffer(s[d.id]),delete s[d.id],delete r[d.id]}return{bind:function(u,d){let p=d.program;i.uniformBlockBinding(u,p)},update:function(u,d){let p=s[u.id];p===void 0&&((function(f){let v=f.uniforms,y=0,g=16;for(let M=0,b=v.length;M<b;M++){let T=Array.isArray(v[M])?v[M]:[v[M]];for(let P=0,w=T.length;P<w;P++){let A=T[P],N=Array.isArray(A.value)?A.value:[A.value];for(let D=0,G=N.length;D<G;D++){let U=c(N[D]),V=y%g,W=V%U.boundary,J=V+W;y+=W,J!==0&&g-J<U.storage&&(y+=g-J),A.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),A.__offset=y,y+=U.storage}}}let _=y%g;_>0&&(y+=g-_),f.__size=y,f.__cache={}})(u),p=(function(f){let v=(function(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=v;let y=n.createBuffer(),g=f.__size,_=f.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,g,_),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y})(u),s[u.id]=p,u.addEventListener("dispose",h));let m=d.program;i.updateUBOMapping(u,m);let x=e.render.frame;r[u.id]!==x&&((function(f){let v=s[f.id],y=f.uniforms,g=f.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let _=0,M=y.length;_<M;_++){let b=Array.isArray(y[_])?y[_]:[y[_]];for(let T=0,P=b.length;T<P;T++){let w=b[T];if(l(w,_,T,g)===!0){let A=w.__offset,N=Array.isArray(w.value)?w.value:[w.value],D=0;for(let G=0;G<N.length;G++){let U=N[G],V=c(U);typeof U=="number"||typeof U=="boolean"?(w.__data[0]=U,n.bufferSubData(n.UNIFORM_BUFFER,A+D,w.__data)):U.isMatrix3?(w.__data[0]=U.elements[0],w.__data[1]=U.elements[1],w.__data[2]=U.elements[2],w.__data[3]=0,w.__data[4]=U.elements[3],w.__data[5]=U.elements[4],w.__data[6]=U.elements[5],w.__data[7]=0,w.__data[8]=U.elements[6],w.__data[9]=U.elements[7],w.__data[10]=U.elements[8],w.__data[11]=0):(U.toArray(w.__data,D),D+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,A,w.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(u),r[u.id]=x)},dispose:function(){for(let u in s)n.deleteBuffer(s[u]);a=[],s={},r={}}}}var Dl=class{constructor(e={}){let{canvas:t=ef(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let m=new Uint32Array(4),x=new Int32Array(4),f=null,v=null,y=[],g=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,M=!1;this._outputColorSpace=It;let b=0,T=0,P=null,w=-1,A=null,N=new $e,D=new $e,G=null,U=new xe(0),V=0,W=t.width,J=t.height,K=1,ce=null,be=null,me=new $e(0,0,W,J),Ee=new $e(0,0,W,J),se=!1,re=new kn,Q=!1,ge=!1,Re=new Te,C=new R,E=new $e,z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},O=!1;function S(){return P===null?K:1}let L,B,F,Y,H,X,ie,le,ne,pe,Me,Ae,Ge,Ze,Je,ue,Ce,ze,kt,ve,Ke,Ve,Mi,en,k=i;function Rt(I,j){return t.getContext(I,j)}try{let I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",es,!1),t.addEventListener("webglcontextrestored",ts,!1),t.addEventListener("webglcontextcreationerror",Or,!1),k===null){let j="webgl2";if(k=Rt(j,I),k===null)throw Rt(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}function zt(){L=new G0(k),L.init(),Ve=new iv(k,L),B=new F0(k,L,e,Ve),F=new ev(k,L),B.reversedDepthBuffer&&d&&F.buffers.depth.setReversed(!0),Y=new W0(k),H=new Wg,X=new tv(k,L,F,H,B,Ve,Y),ie=new B0(_),le=new z0(_),ne=new I0(k),Mi=new U0(k,ne),pe=new V0(k,ne,Y,Mi),Me=new j0(k,pe,ne,Y),kt=new X0(k,B,X),ue=new O0(H),Ae=new Hg(_,ie,le,L,B,Mi,ue),Ge=new sv(_,H),Ze=new jg,Je=new Kg(L),ze=new D0(_,ie,le,F,Me,p,l),Ce=new $g(_,Me,B),en=new rv(k,Y,B,F),ve=new N0(k,L,Y),Ke=new H0(k,L,Y),Y.programs=Ae.programs,_.capabilities=B,_.extensions=L,_.properties=H,_.renderLists=Ze,_.shadowMap=Ce,_.state=F,_.info=Y}zt();let ut=new Eu(_,k);function es(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function ts(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let I=Y.autoReset,j=Ce.enabled,Z=Ce.autoUpdate,$=Ce.needsUpdate,q=Ce.type;zt(),Y.autoReset=I,Ce.enabled=j,Ce.autoUpdate=Z,Ce.needsUpdate=$,Ce.type=q}function Or(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Xa(I){let j=I.target;j.removeEventListener("dispose",Xa),(function(Z){(function($){let q=H.get($).programs;q!==void 0&&(q.forEach(function(te){Ae.releaseProgram(te)}),$.isShaderMaterial&&Ae.releaseShaderCache($))})(Z),H.remove(Z)})(j)}function Ec(I,j,Z){I.transparent===!0&&I.side===Mt&&I.forceSinglePass===!1?(I.side=Jt,I.needsUpdate=!0,qa(I,j,Z),I.side=xr,I.needsUpdate=!0,qa(I,j,Z),I.side=Mt):qa(I,j,Z)}this.xr=ut,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let I=L.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=L.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(I){I!==void 0&&(K=I,this.setSize(W,J,!1))},this.getSize=function(I){return I.set(W,J)},this.setSize=function(I,j,Z=!0){ut.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(W=I,J=j,t.width=Math.floor(I*K),t.height=Math.floor(j*K),Z===!0&&(t.style.width=I+"px",t.style.height=j+"px"),this.setViewport(0,0,I,j))},this.getDrawingBufferSize=function(I){return I.set(W*K,J*K).floor()},this.setDrawingBufferSize=function(I,j,Z){W=I,J=j,K=Z,t.width=Math.floor(I*Z),t.height=Math.floor(j*Z),this.setViewport(0,0,I,j)},this.getCurrentViewport=function(I){return I.copy(N)},this.getViewport=function(I){return I.copy(me)},this.setViewport=function(I,j,Z,$){I.isVector4?me.set(I.x,I.y,I.z,I.w):me.set(I,j,Z,$),F.viewport(N.copy(me).multiplyScalar(K).round())},this.getScissor=function(I){return I.copy(Ee)},this.setScissor=function(I,j,Z,$){I.isVector4?Ee.set(I.x,I.y,I.z,I.w):Ee.set(I,j,Z,$),F.scissor(D.copy(Ee).multiplyScalar(K).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(I){F.setScissorTest(se=I)},this.setOpaqueSort=function(I){ce=I},this.setTransparentSort=function(I){be=I},this.getClearColor=function(I){return I.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(I=!0,j=!0,Z=!0){let $=0;if(I){let q=!1;if(P!==null){let te=P.texture.format;q=te===Ih||te===Ph||te===bl}if(q){let te=P.texture.type,de=te===Yi||te===vs||te===Mr||te===Sr||te===yl||te===_l,fe=ze.getClearColor(),Se=ze.getClearAlpha(),Pe=fe.r,De=fe.g,Ie=fe.b;de?(m[0]=Pe,m[1]=De,m[2]=Ie,m[3]=Se,k.clearBufferuiv(k.COLOR,0,m)):(x[0]=Pe,x[1]=De,x[2]=Ie,x[3]=Se,k.clearBufferiv(k.COLOR,0,x))}else $|=k.COLOR_BUFFER_BIT}j&&($|=k.DEPTH_BUFFER_BIT),Z&&($|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",es,!1),t.removeEventListener("webglcontextrestored",ts,!1),t.removeEventListener("webglcontextcreationerror",Or,!1),ze.dispose(),Ze.dispose(),Je.dispose(),H.dispose(),ie.dispose(),le.dispose(),Me.dispose(),Mi.dispose(),en.dispose(),Ae.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",yd),ut.removeEventListener("sessionend",_d),is.stop()},this.renderBufferDirect=function(I,j,Z,$,q,te){j===null&&(j=z);let de=q.isMesh&&q.matrixWorld.determinant()<0,fe=(function(He,dt,Nt,Be,Ue){dt.isScene!==!0&&(dt=z),X.resetTextureUnits();let bi=dt.fog,Rc=Be.isMeshStandardMaterial?dt.environment:null,Ya=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:cs,Rn=(Be.isMeshStandardMaterial?le:ie).get(Be.envMap||Rc),zi=Be.vertexColors===!0&&!!Nt.attributes.color&&Nt.attributes.color.itemSize===4,Fs=!!Nt.attributes.tangent&&(!!Be.normalMap||Be.anisotropy>0),tn=!!Nt.morphAttributes.position,Pc=!!Nt.morphAttributes.normal,Os=!!Nt.morphAttributes.color,Ed=vn;Be.toneMapped&&(P!==null&&P.isXRRenderTarget!==!0||(Ed=_.toneMapping));let Ad=Nt.morphAttributes.position||Nt.morphAttributes.normal||Nt.morphAttributes.color,jm=Ad!==void 0?Ad.length:0,We=H.get(Be),qm=v.state.lights;if(Q===!0&&(ge===!0||He!==A)){let pi=He===A&&Be.id===w;ue.setState(Be,He,pi)}let Si=!1;Be.version===We.__version?We.needsLights&&We.lightsStateVersion!==qm.state.version||We.outputColorSpace!==Ya||Ue.isBatchedMesh&&We.batching===!1?Si=!0:Ue.isBatchedMesh||We.batching!==!0?Ue.isBatchedMesh&&We.batchingColor===!0&&Ue.colorTexture===null||Ue.isBatchedMesh&&We.batchingColor===!1&&Ue.colorTexture!==null||Ue.isInstancedMesh&&We.instancing===!1?Si=!0:Ue.isInstancedMesh||We.instancing!==!0?Ue.isSkinnedMesh&&We.skinning===!1?Si=!0:Ue.isSkinnedMesh||We.skinning!==!0?Ue.isInstancedMesh&&We.instancingColor===!0&&Ue.instanceColor===null||Ue.isInstancedMesh&&We.instancingColor===!1&&Ue.instanceColor!==null||Ue.isInstancedMesh&&We.instancingMorph===!0&&Ue.morphTexture===null||Ue.isInstancedMesh&&We.instancingMorph===!1&&Ue.morphTexture!==null||We.envMap!==Rn||Be.fog===!0&&We.fog!==bi?Si=!0:We.numClippingPlanes===void 0||We.numClippingPlanes===ue.numPlanes&&We.numIntersection===ue.numIntersection?(We.vertexAlphas!==zi||We.vertexTangents!==Fs||We.morphTargets!==tn||We.morphNormals!==Pc||We.morphColors!==Os||We.toneMapping!==Ed||We.morphTargetsCount!==jm)&&(Si=!0):Si=!0:Si=!0:Si=!0:Si=!0:(Si=!0,We.__version=Be.version);let ns=We.currentProgram;Si===!0&&(ns=qa(Be,dt,Ue));let Cd=!1,Br=!1,Ic=!1,yt=ns.getUniforms(),Pn=We.uniforms;if(F.useProgram(ns.program)&&(Cd=!0,Br=!0,Ic=!0),Be.id!==w&&(w=Be.id,Br=!0),Cd||A!==He){F.buffers.depth.getReversed()&&He.reversedDepth!==!0&&(He._reversedDepth=!0,He.updateProjectionMatrix()),yt.setValue(k,"projectionMatrix",He.projectionMatrix),yt.setValue(k,"viewMatrix",He.matrixWorldInverse);let pi=yt.map.cameraPosition;pi!==void 0&&pi.setValue(k,C.setFromMatrixPosition(He.matrixWorld)),B.logarithmicDepthBuffer&&yt.setValue(k,"logDepthBufFC",2/(Math.log(He.far+1)/Math.LN2)),(Be.isMeshPhongMaterial||Be.isMeshToonMaterial||Be.isMeshLambertMaterial||Be.isMeshBasicMaterial||Be.isMeshStandardMaterial||Be.isShaderMaterial)&&yt.setValue(k,"isOrthographic",He.isOrthographicCamera===!0),A!==He&&(A=He,Br=!0,Ic=!0)}if(Ue.isSkinnedMesh){yt.setOptional(k,Ue,"bindMatrix"),yt.setOptional(k,Ue,"bindMatrixInverse");let pi=Ue.skeleton;pi&&(pi.boneTexture===null&&pi.computeBoneTexture(),yt.setValue(k,"boneTexture",pi.boneTexture,X))}Ue.isBatchedMesh&&(yt.setOptional(k,Ue,"batchingTexture"),yt.setValue(k,"batchingTexture",Ue._matricesTexture,X),yt.setOptional(k,Ue,"batchingIdTexture"),yt.setValue(k,"batchingIdTexture",Ue._indirectTexture,X),yt.setOptional(k,Ue,"batchingColorTexture"),Ue._colorsTexture!==null&&yt.setValue(k,"batchingColorTexture",Ue._colorsTexture,X));let Lc=Nt.morphAttributes;Lc.position===void 0&&Lc.normal===void 0&&Lc.color===void 0||kt.update(Ue,Nt,ns),(Br||We.receiveShadow!==Ue.receiveShadow)&&(We.receiveShadow=Ue.receiveShadow,yt.setValue(k,"receiveShadow",Ue.receiveShadow)),Be.isMeshGouraudMaterial&&Be.envMap!==null&&(Pn.envMap.value=Rn,Pn.flipEnvMap.value=Rn.isCubeTexture&&Rn.isRenderTargetTexture===!1?-1:1),Be.isMeshStandardMaterial&&Be.envMap===null&&dt.environment!==null&&(Pn.envMapIntensity.value=dt.environmentIntensity),Br&&(yt.setValue(k,"toneMappingExposure",_.toneMappingExposure),We.needsLights&&(wi=Ic,(Gi=Pn).ambientLightColor.needsUpdate=wi,Gi.lightProbe.needsUpdate=wi,Gi.directionalLights.needsUpdate=wi,Gi.directionalLightShadows.needsUpdate=wi,Gi.pointLights.needsUpdate=wi,Gi.pointLightShadows.needsUpdate=wi,Gi.spotLights.needsUpdate=wi,Gi.spotLightShadows.needsUpdate=wi,Gi.rectAreaLights.needsUpdate=wi,Gi.hemisphereLights.needsUpdate=wi),bi&&Be.fog===!0&&Ge.refreshFogUniforms(Pn,bi),Ge.refreshMaterialUniforms(Pn,Be,K,J,v.state.transmissionRenderTarget[He.id]),Tr.upload(k,wd(We),Pn,X));var Gi,wi;if(Be.isShaderMaterial&&Be.uniformsNeedUpdate===!0&&(Tr.upload(k,wd(We),Pn,X),Be.uniformsNeedUpdate=!1),Be.isSpriteMaterial&&yt.setValue(k,"center",Ue.center),yt.setValue(k,"modelViewMatrix",Ue.modelViewMatrix),yt.setValue(k,"normalMatrix",Ue.normalMatrix),yt.setValue(k,"modelMatrix",Ue.matrixWorld),Be.isShaderMaterial||Be.isRawShaderMaterial){let pi=Be.uniformsGroups;for(let Dc=0,Ym=pi.length;Dc<Ym;Dc++){let Rd=pi[Dc];en.update(Rd,ns),en.bind(Rd,ns)}}return ns})(I,j,Z,$,q);F.setMaterial($,de);let Se=Z.index,Pe=1;if($.wireframe===!0){if(Se=pe.getWireframeAttribute(Z),Se===void 0)return;Pe=2}let De=Z.drawRange,Ie=Z.attributes.position,Oe=De.start*Pe,ct=(De.start+De.count)*Pe;te!==null&&(Oe=Math.max(Oe,te.start*Pe),ct=Math.min(ct,(te.start+te.count)*Pe)),Se!==null?(Oe=Math.max(Oe,0),ct=Math.min(ct,Se.count)):Ie!=null&&(Oe=Math.max(Oe,0),ct=Math.min(ct,Ie.count));let ft=ct-Oe;if(ft<0||ft===1/0)return;let xt;Mi.setup(q,$,fe,Z,Se);let ht=ve;if(Se!==null&&(xt=ne.get(Se),ht=Ke,ht.setIndex(xt)),q.isMesh)$.wireframe===!0?(F.setLineWidth($.wireframeLinewidth*S()),ht.setMode(k.LINES)):ht.setMode(k.TRIANGLES);else if(q.isLine){let He=$.linewidth;He===void 0&&(He=1),F.setLineWidth(He*S()),q.isLineSegments?ht.setMode(k.LINES):q.isLineLoop?ht.setMode(k.LINE_LOOP):ht.setMode(k.LINE_STRIP)}else q.isPoints?ht.setMode(k.POINTS):q.isSprite&&ht.setMode(k.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)rr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ht.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(L.get("WEBGL_multi_draw"))ht.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let He=q._multiDrawStarts,dt=q._multiDrawCounts,Nt=q._multiDrawCount,Be=Se?ne.get(Se).bytesPerElement:1,Ue=H.get($).currentProgram.getUniforms();for(let bi=0;bi<Nt;bi++)Ue.setValue(k,"_gl_DrawID",bi),ht.render(He[bi]/Be,dt[bi])}else if(q.isInstancedMesh)ht.renderInstances(Oe,ft,q.count);else if(Z.isInstancedBufferGeometry){let He=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,dt=Math.min(Z.instanceCount,He);ht.renderInstances(Oe,ft,dt)}else ht.render(Oe,ft)},this.compile=function(I,j,Z=null){Z===null&&(Z=I),v=Je.get(Z),v.init(j),g.push(v),Z.traverseVisible(function(q){q.isLight&&q.layers.test(j.layers)&&(v.pushLight(q),q.castShadow&&v.pushShadow(q))}),I!==Z&&I.traverseVisible(function(q){q.isLight&&q.layers.test(j.layers)&&(v.pushLight(q),q.castShadow&&v.pushShadow(q))}),v.setupLights();let $=new Set;return I.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let te=q.material;if(te)if(Array.isArray(te))for(let de=0;de<te.length;de++){let fe=te[de];Ec(fe,Z,q),$.add(fe)}else Ec(te,Z,q),$.add(te)}),v=g.pop(),$},this.compileAsync=function(I,j,Z=null){let $=this.compile(I,j,Z);return new Promise(q=>{function te(){$.forEach(function(de){H.get(de).currentProgram.isReady()&&$.delete(de)}),$.size!==0?setTimeout(te,10):q(I)}L.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let Ac=null;function yd(){is.stop()}function _d(){is.start()}let is=new Lf;function Cc(I,j,Z,$){if(I.visible===!1)return;if(I.layers.test(j.layers)){if(I.isGroup)Z=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(j);else if(I.isLight)v.pushLight(I),I.castShadow&&v.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||re.intersectsSprite(I)){$&&E.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Re);let te=Me.update(I),de=I.material;de.visible&&f.push(I,te,de,Z,E.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||re.intersectsObject(I))){let te=Me.update(I),de=I.material;if($&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),E.copy(I.boundingSphere.center)):(te.boundingSphere===null&&te.computeBoundingSphere(),E.copy(te.boundingSphere.center)),E.applyMatrix4(I.matrixWorld).applyMatrix4(Re)),Array.isArray(de)){let fe=te.groups;for(let Se=0,Pe=fe.length;Se<Pe;Se++){let De=fe[Se],Ie=de[De.materialIndex];Ie&&Ie.visible&&f.push(I,te,Ie,Z,E.z,De)}}else de.visible&&f.push(I,te,de,Z,E.z,null)}}let q=I.children;for(let te=0,de=q.length;te<de;te++)Cc(q[te],j,Z,$)}function Md(I,j,Z,$){let q=I.opaque,te=I.transmissive,de=I.transparent;v.setupLightsView(Z),Q===!0&&ue.setGlobalState(_.clippingPlanes,Z),$&&F.viewport(N.copy($)),q.length>0&&ja(q,j,Z),te.length>0&&ja(te,j,Z),de.length>0&&ja(de,j,Z),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function bd(I,j,Z,$){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[$.id]===void 0&&(v.state.transmissionRenderTarget[$.id]=new Qt(1,1,{generateMipmaps:!0,type:L.has("EXT_color_buffer_half_float")||L.has("EXT_color_buffer_float")?br:Yi,minFilter:xn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ye.workingColorSpace}));let q=v.state.transmissionRenderTarget[$.id],te=$.viewport||N;q.setSize(te.z*_.transmissionResolutionScale,te.w*_.transmissionResolutionScale);let de=_.getRenderTarget(),fe=_.getActiveCubeFace(),Se=_.getActiveMipmapLevel();_.setRenderTarget(q),_.getClearColor(U),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),O&&ze.render(Z);let Pe=_.toneMapping;_.toneMapping=vn;let De=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),v.setupLightsView($),Q===!0&&ue.setGlobalState(_.clippingPlanes,$),ja(I,Z,$),X.updateMultisampleRenderTarget(q),X.updateRenderTargetMipmap(q),L.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let Oe=0,ct=j.length;Oe<ct;Oe++){let ft=j[Oe],xt=ft.object,ht=ft.geometry,He=ft.material,dt=ft.group;if(He.side===Mt&&xt.layers.test($.layers)){let Nt=He.side;He.side=Jt,He.needsUpdate=!0,Sd(xt,Z,$,ht,He,dt),He.side=Nt,He.needsUpdate=!0,Ie=!0}}Ie===!0&&(X.updateMultisampleRenderTarget(q),X.updateRenderTargetMipmap(q))}_.setRenderTarget(de,fe,Se),_.setClearColor(U,V),De!==void 0&&($.viewport=De),_.toneMapping=Pe}function ja(I,j,Z){let $=j.isScene===!0?j.overrideMaterial:null;for(let q=0,te=I.length;q<te;q++){let de=I[q],fe=de.object,Se=de.geometry,Pe=de.group,De=de.material;De.allowOverride===!0&&$!==null&&(De=$),fe.layers.test(Z.layers)&&Sd(fe,j,Z,Se,De,Pe)}}function Sd(I,j,Z,$,q,te){I.onBeforeRender(_,j,Z,$,q,te),I.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),q.onBeforeRender(_,j,Z,$,I,te),q.transparent===!0&&q.side===Mt&&q.forceSinglePass===!1?(q.side=Jt,q.needsUpdate=!0,_.renderBufferDirect(Z,j,$,q,I,te),q.side=xr,q.needsUpdate=!0,_.renderBufferDirect(Z,j,$,q,I,te),q.side=Mt):_.renderBufferDirect(Z,j,$,q,I,te),I.onAfterRender(_,j,Z,$,q,te)}function qa(I,j,Z){j.isScene!==!0&&(j=z);let $=H.get(I),q=v.state.lights,te=v.state.shadowsArray,de=q.state.version,fe=Ae.getParameters(I,q.state,te,j,Z),Se=Ae.getProgramCacheKey(fe),Pe=$.programs;$.environment=I.isMeshStandardMaterial?j.environment:null,$.fog=j.fog,$.envMap=(I.isMeshStandardMaterial?le:ie).get(I.envMap||$.environment),$.envMapRotation=$.environment!==null&&I.envMap===null?j.environmentRotation:I.envMapRotation,Pe===void 0&&(I.addEventListener("dispose",Xa),Pe=new Map,$.programs=Pe);let De=Pe.get(Se);if(De!==void 0){if($.currentProgram===De&&$.lightsStateVersion===de)return Td(I,fe),De}else fe.uniforms=Ae.getUniforms(I),I.onBeforeCompile(fe,_),De=Ae.acquireProgram(fe,Se),Pe.set(Se,De),$.uniforms=fe.uniforms;let Ie=$.uniforms;return(I.isShaderMaterial||I.isRawShaderMaterial)&&I.clipping!==!0||(Ie.clippingPlanes=ue.uniform),Td(I,fe),$.needsLights=(function(Oe){return Oe.isMeshLambertMaterial||Oe.isMeshToonMaterial||Oe.isMeshPhongMaterial||Oe.isMeshStandardMaterial||Oe.isShadowMaterial||Oe.isShaderMaterial&&Oe.lights===!0})(I),$.lightsStateVersion=de,$.needsLights&&(Ie.ambientLightColor.value=q.state.ambient,Ie.lightProbe.value=q.state.probe,Ie.directionalLights.value=q.state.directional,Ie.directionalLightShadows.value=q.state.directionalShadow,Ie.spotLights.value=q.state.spot,Ie.spotLightShadows.value=q.state.spotShadow,Ie.rectAreaLights.value=q.state.rectArea,Ie.ltc_1.value=q.state.rectAreaLTC1,Ie.ltc_2.value=q.state.rectAreaLTC2,Ie.pointLights.value=q.state.point,Ie.pointLightShadows.value=q.state.pointShadow,Ie.hemisphereLights.value=q.state.hemi,Ie.directionalShadowMap.value=q.state.directionalShadowMap,Ie.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ie.spotShadowMap.value=q.state.spotShadowMap,Ie.spotLightMatrix.value=q.state.spotLightMatrix,Ie.spotLightMap.value=q.state.spotLightMap,Ie.pointShadowMap.value=q.state.pointShadowMap,Ie.pointShadowMatrix.value=q.state.pointShadowMatrix),$.currentProgram=De,$.uniformsList=null,De}function wd(I){if(I.uniformsList===null){let j=I.currentProgram.getUniforms();I.uniformsList=Tr.seqWithValue(j.seq,I.uniforms)}return I.uniformsList}function Td(I,j){let Z=H.get(I);Z.outputColorSpace=j.outputColorSpace,Z.batching=j.batching,Z.batchingColor=j.batchingColor,Z.instancing=j.instancing,Z.instancingColor=j.instancingColor,Z.instancingMorph=j.instancingMorph,Z.skinning=j.skinning,Z.morphTargets=j.morphTargets,Z.morphNormals=j.morphNormals,Z.morphColors=j.morphColors,Z.morphTargetsCount=j.morphTargetsCount,Z.numClippingPlanes=j.numClippingPlanes,Z.numIntersection=j.numClipIntersection,Z.vertexAlphas=j.vertexAlphas,Z.vertexTangents=j.vertexTangents,Z.toneMapping=j.toneMapping}is.setAnimationLoop(function(I){Ac&&Ac(I)}),typeof self<"u"&&is.setContext(self),this.setAnimationLoop=function(I){Ac=I,ut.setAnimationLoop(I),I===null?is.stop():is.start()},ut.addEventListener("sessionstart",yd),ut.addEventListener("sessionend",_d),this.render=function(I,j){if(j!==void 0&&j.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(M===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(j),j=ut.getCamera()),I.isScene===!0&&I.onBeforeRender(_,I,j,P),v=Je.get(I,g.length),v.init(j),g.push(v),Re.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),re.setFromProjectionMatrix(Re,cn,j.reversedDepth),ge=this.localClippingEnabled,Q=ue.init(this.clippingPlanes,ge),f=Ze.get(I,y.length),f.init(),y.push(f),ut.enabled===!0&&ut.isPresenting===!0){let te=_.xr.getDepthSensingMesh();te!==null&&Cc(te,j,-1/0,_.sortObjects)}Cc(I,j,0,_.sortObjects),f.finish(),_.sortObjects===!0&&f.sort(ce,be),O=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,O&&ze.addToRenderList(f,I),this.info.render.frame++,Q===!0&&ue.beginShadows();let Z=v.state.shadowsArray;Ce.render(Z,I,j),Q===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=f.opaque,q=f.transmissive;if(v.setupLights(),j.isArrayCamera){let te=j.cameras;if(q.length>0)for(let de=0,fe=te.length;de<fe;de++)bd($,q,I,te[de]);O&&ze.render(I);for(let de=0,fe=te.length;de<fe;de++){let Se=te[de];Md(f,I,Se,Se.viewport)}}else q.length>0&&bd($,q,I,j),O&&ze.render(I),Md(f,I,j);P!==null&&T===0&&(X.updateMultisampleRenderTarget(P),X.updateRenderTargetMipmap(P)),I.isScene===!0&&I.onAfterRender(_,I,j),Mi.resetDefaultState(),w=-1,A=null,g.pop(),g.length>0?(v=g[g.length-1],Q===!0&&ue.setGlobalState(_.clippingPlanes,v.state.camera)):v=null,y.pop(),f=y.length>0?y[y.length-1]:null},this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(I,j,Z){let $=H.get(I);$.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),H.get(I.texture).__webglTexture=j,H.get(I.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Z,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,j){let Z=H.get(I);Z.__webglFramebuffer=j,Z.__useDefaultFramebuffer=j===void 0};let Hm=k.createFramebuffer();this.setRenderTarget=function(I,j=0,Z=0){P=I,b=j,T=Z;let $=!0,q=null,te=!1,de=!1;if(I){let fe=H.get(I);if(fe.__useDefaultFramebuffer!==void 0)F.bindFramebuffer(k.FRAMEBUFFER,null),$=!1;else if(fe.__webglFramebuffer===void 0)X.setupRenderTarget(I);else if(fe.__hasExternalTextures)X.rebindTextures(I,H.get(I.texture).__webglTexture,H.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let De=I.depthTexture;if(fe.__boundDepthTexture!==De){if(De!==null&&H.has(De)&&(I.width!==De.image.width||I.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");X.setupDepthRenderbuffer(I)}}let Se=I.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(de=!0);let Pe=H.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(q=Array.isArray(Pe[j])?Pe[j][Z]:Pe[j],te=!0):q=I.samples>0&&X.useMultisampledRTT(I)===!1?H.get(I).__webglMultisampledFramebuffer:Array.isArray(Pe)?Pe[Z]:Pe,N.copy(I.viewport),D.copy(I.scissor),G=I.scissorTest}else N.copy(me).multiplyScalar(K).floor(),D.copy(Ee).multiplyScalar(K).floor(),G=se;if(Z!==0&&(q=Hm),F.bindFramebuffer(k.FRAMEBUFFER,q)&&$&&F.drawBuffers(I,q),F.viewport(N),F.scissor(D),F.setScissorTest(G),te){let fe=H.get(I.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+j,fe.__webglTexture,Z)}else if(de){let fe=j;for(let Se=0;Se<I.textures.length;Se++){let Pe=H.get(I.textures[Se]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Se,Pe.__webglTexture,Z,fe)}}else if(I!==null&&Z!==0){let fe=H.get(I.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,fe.__webglTexture,Z)}w=-1},this.readRenderTargetPixels=function(I,j,Z,$,q,te,de,fe=0){if(!I||!I.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=H.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&de!==void 0&&(Se=Se[de]),Se){F.bindFramebuffer(k.FRAMEBUFFER,Se);try{let Pe=I.textures[fe],De=Pe.format,Ie=Pe.type;if(!B.textureFormatReadable(De))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!B.textureTypeReadable(Ie))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");j>=0&&j<=I.width-$&&Z>=0&&Z<=I.height-q&&(I.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+fe),k.readPixels(j,Z,$,q,Ve.convert(De),Ve.convert(Ie),te))}finally{let Pe=P!==null?H.get(P).__webglFramebuffer:null;F.bindFramebuffer(k.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(I,j,Z,$,q,te,de,fe=0){if(!I||!I.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=H.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&de!==void 0&&(Se=Se[de]),Se){if(j>=0&&j<=I.width-$&&Z>=0&&Z<=I.height-q){F.bindFramebuffer(k.FRAMEBUFFER,Se);let Pe=I.textures[fe],De=Pe.format,Ie=Pe.type;if(!B.textureFormatReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!B.textureTypeReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Oe=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Oe),k.bufferData(k.PIXEL_PACK_BUFFER,te.byteLength,k.STREAM_READ),I.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+fe),k.readPixels(j,Z,$,q,Ve.convert(De),Ve.convert(Ie),0);let ct=P!==null?H.get(P).__webglFramebuffer:null;F.bindFramebuffer(k.FRAMEBUFFER,ct);let ft=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await tf(k,ft,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Oe),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,te),k.deleteBuffer(Oe),k.deleteSync(ft),te}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,j=null,Z=0){let $=Math.pow(2,-Z),q=Math.floor(I.image.width*$),te=Math.floor(I.image.height*$),de=j!==null?j.x:0,fe=j!==null?j.y:0;X.setTexture2D(I,0),k.copyTexSubImage2D(k.TEXTURE_2D,Z,0,0,de,fe,q,te),F.unbindTexture()};let Wm=k.createFramebuffer(),Xm=k.createFramebuffer();this.copyTextureToTexture=function(I,j,Z=null,$=null,q=0,te=null){let de,fe,Se,Pe,De,Ie,Oe,ct,ft;te===null&&(q!==0?(rr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=q,q=0):te=0);let xt=I.isCompressedTexture?I.mipmaps[te]:I.image;if(Z!==null)de=Z.max.x-Z.min.x,fe=Z.max.y-Z.min.y,Se=Z.isBox3?Z.max.z-Z.min.z:1,Pe=Z.min.x,De=Z.min.y,Ie=Z.isBox3?Z.min.z:0;else{let zi=Math.pow(2,-q);de=Math.floor(xt.width*zi),fe=Math.floor(xt.height*zi),Se=I.isDataArrayTexture?xt.depth:I.isData3DTexture?Math.floor(xt.depth*zi):1,Pe=0,De=0,Ie=0}$!==null?(Oe=$.x,ct=$.y,ft=$.z):(Oe=0,ct=0,ft=0);let ht=Ve.convert(j.format),He=Ve.convert(j.type),dt;j.isData3DTexture?(X.setTexture3D(j,0),dt=k.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(X.setTexture2DArray(j,0),dt=k.TEXTURE_2D_ARRAY):(X.setTexture2D(j,0),dt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,j.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,j.unpackAlignment);let Nt=k.getParameter(k.UNPACK_ROW_LENGTH),Be=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Ue=k.getParameter(k.UNPACK_SKIP_PIXELS),bi=k.getParameter(k.UNPACK_SKIP_ROWS),Rc=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,xt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,xt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Pe),k.pixelStorei(k.UNPACK_SKIP_ROWS,De),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ie);let Ya=I.isDataArrayTexture||I.isData3DTexture,Rn=j.isDataArrayTexture||j.isData3DTexture;if(I.isDepthTexture){let zi=H.get(I),Fs=H.get(j),tn=H.get(zi.__renderTarget),Pc=H.get(Fs.__renderTarget);F.bindFramebuffer(k.READ_FRAMEBUFFER,tn.__webglFramebuffer),F.bindFramebuffer(k.DRAW_FRAMEBUFFER,Pc.__webglFramebuffer);for(let Os=0;Os<Se;Os++)Ya&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,H.get(I).__webglTexture,q,Ie+Os),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,H.get(j).__webglTexture,te,ft+Os)),k.blitFramebuffer(Pe,De,de,fe,Oe,ct,de,fe,k.DEPTH_BUFFER_BIT,k.NEAREST);F.bindFramebuffer(k.READ_FRAMEBUFFER,null),F.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(q!==0||I.isRenderTargetTexture||H.has(I)){let zi=H.get(I),Fs=H.get(j);F.bindFramebuffer(k.READ_FRAMEBUFFER,Wm),F.bindFramebuffer(k.DRAW_FRAMEBUFFER,Xm);for(let tn=0;tn<Se;tn++)Ya?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,zi.__webglTexture,q,Ie+tn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,zi.__webglTexture,q),Rn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Fs.__webglTexture,te,ft+tn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Fs.__webglTexture,te),q!==0?k.blitFramebuffer(Pe,De,de,fe,Oe,ct,de,fe,k.COLOR_BUFFER_BIT,k.NEAREST):Rn?k.copyTexSubImage3D(dt,te,Oe,ct,ft+tn,Pe,De,de,fe):k.copyTexSubImage2D(dt,te,Oe,ct,Pe,De,de,fe);F.bindFramebuffer(k.READ_FRAMEBUFFER,null),F.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Rn?I.isDataTexture||I.isData3DTexture?k.texSubImage3D(dt,te,Oe,ct,ft,de,fe,Se,ht,He,xt.data):j.isCompressedArrayTexture?k.compressedTexSubImage3D(dt,te,Oe,ct,ft,de,fe,Se,ht,xt.data):k.texSubImage3D(dt,te,Oe,ct,ft,de,fe,Se,ht,He,xt):I.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,te,Oe,ct,de,fe,ht,He,xt.data):I.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,te,Oe,ct,xt.width,xt.height,ht,xt.data):k.texSubImage2D(k.TEXTURE_2D,te,Oe,ct,de,fe,ht,He,xt);k.pixelStorei(k.UNPACK_ROW_LENGTH,Nt),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Be),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Ue),k.pixelStorei(k.UNPACK_SKIP_ROWS,bi),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Rc),te===0&&j.generateMipmaps&&k.generateMipmap(dt),F.unbindTexture()},this.initRenderTarget=function(I){H.get(I).__webglFramebuffer===void 0&&X.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?X.setTextureCube(I,0):I.isData3DTexture?X.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?X.setTexture2DArray(I,0):X.setTexture2D(I,0),F.unbindTexture()},this.resetState=function(){b=0,T=0,P=null,F.reset(),Mi.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}};var Of=(n,e)=>-Math.expm1(-e*n)/e,kf=n=>n.bounced?6.8:n.crest?5.6:3.6,Ru=n=>n.scoop?.86:n.crest?1.06:3.6;function zf(n,e){if(!n.crest&&!n.bounced)return;let t=Math.exp(-Ru(n)*e);n.carryX*=t,n.carryZ*=t}function Cu(n,e){let{carryX:t=0,carryZ:i=0}=n.recovery,s=Of(e,kf(n.recovery)),r=Of(e,Ru(n.recovery))-s;return{d:s,x:n.x+n.vx*s+t*r,z:n.travel+n.airForward*s+i*r}}var Xe=18,Gf=n=>Math.max(25,n*.85);function Pu(n){return n.recovery.scoop?11.35:n.recovery.crest?Math.max(13,n.v*.68):n.recovery.bounced?13:Gf(n.v)}function Vn(n,e,t=0,i=0){let{sin:s,cos:r}=n.recovery,{d:a,x:o,z:l}=Cu(n,e),{carryX:c=0,carryZ:h=0}=n.recovery,u=kf(n.recovery),d=Math.exp(-Ru(n.recovery)*e)-Math.exp(-u*e),p=Pu(n)/Math.max(1,Math.hypot(t,i)),m=p*(t*r+i*s),x=p*(i*r-t*s);return{x:o+m*(e-a),forward:l+x*(e-a),y:n.y+(n.vy-.5*Xe*e)*e,vx:n.vx+(m-n.vx)*u*a+c*d,airForward:n.airForward+(x-n.airForward)*u*a+h*d,vy:n.vy-Xe*e}}var Ar=new un,Cr=new R,ws=new R;function av(n,e,t){let i=n.arc*e/22,s=n.r*Math.sin(i),r=t(n,s,n.r*(1-Math.cos(i))),a=new R(r.x,r.y,-r.forward);return a.s=n.s,a.offset=s,a}function Bf(n,e){return n.strip||(n.strip=Array.from({length:45},(t,i)=>av(n,i-22,e))),n.strip}var Nl=class{constructor(e,t,i){this.place=i,this.section=e,this.bins=new Map,this.segments=[];for(let s of e.lanes){let r;for(let a of t(e,s)){if(r){let o=1.45*Math.max(a.r,r.r),l={lane:s,prev:r,row:a,low:Math.min(a.y,r.y)-o,high:Math.max(a.y,r.y)+o,left:Math.min(a.x,r.x)-o,right:Math.max(a.x,r.x)+o,near:Math.min(a.forward,r.forward)-o,far:Math.max(a.forward,r.forward)+o};this.segments.push(l);for(let c=Math.floor(l.low/12);c<=Math.floor(l.high/12);c++)this.bins.has(c)||this.bins.set(c,[]),this.bins.get(c).push(l)}r=a}}}reachable(e){let t=Gf(e.v);for(let i of this.segments){if(i.high<e.terrain||i.low>e.y+Math.max(0,e.vy)**2/(2*Xe))continue;let s=e.y-Math.max(i.low,e.terrain),r=(e.vy+Math.sqrt(Math.max(0,e.vy*e.vy+2*Xe*s)))/Xe;if(r<=0)continue;let{x:a,z:o,d:l}=Cu(e,r),c=t*(r-l),h=Math.min(e.y,i.high),u=h===e.y?0:(e.vy+Math.sqrt(e.vy*e.vy+2*Xe*(e.y-h)))/Xe,{x:d,z:p}=Cu(e,u),m=Math.max(0,i.left-Math.max(a,d),Math.min(a,d)-i.right),x=Math.max(0,i.near-Math.max(o,p),Math.min(o,p)-i.far);if(m*m+x*x<=c*c)return!0}return!1}sweep(e,t,i=null,s){Ar.origin.set(e.x,e.y,-e.forward),Ar.direction.set(t.x-e.x,t.y-e.y,e.forward-t.forward);let r=Ar.direction.length();if(r<1e-8)return i;Ar.direction.divideScalar(r);let a=Math.min(e.y,t.y),o=Math.max(e.y,t.y),l=Math.min(e.x,t.x),c=Math.max(e.x,t.x),h=Math.min(e.forward,t.forward),u=Math.max(e.forward,t.forward),d=(p,m,x,f)=>{if(!Ar.intersectTriangle(m,x,f,!0,Cr))return;let v=Cr.distanceTo(Ar.origin)/r;if(v>1||i&&v>=i.fraction||!$t.getBarycoord(Cr,m,x,f,ws))return;let y=ws.x*m.s+ws.y*x.s+ws.z*f.s;if(s?.(this.section,p,y))return;let g=ws.x*m.offset+ws.y*x.offset+ws.z*f.offset,_=$t.getNormal(m,x,f,new R);i={normal:{x:_.x,y:_.y,forward:-_.z},section:this.section,lane:p,s:y,offset:g,fraction:v,x:Cr.x,y:Cr.y,forward:-Cr.z}};for(let p=Math.floor(a/12);p<=Math.floor(o/12);p++)for(let m of this.bins.get(p)??[]){if(m.low>o||m.high<a||m.left>c||m.right<l||m.near>u||m.far<h)continue;let x=Bf(m.prev,this.place),f=Bf(m.row,this.place);for(let v=0;v<44;v++)d(m.lane,x[v],x[v+1],f[v+1]),d(m.lane,x[v],f[v+1],f[v])}return i}};function Vf(n,e,t,i,s){let{track:r,s:a,lane:o,v:l}=n,c=(r.exits?.[o]?.end??r.end)-a;if(c<=0)return 0;let h=Math.min(c,.18/t.scale),u=i(r,a+h,o),d=u.x-t.x,p=u.y-t.y,m=u.forward-t.forward,x=Math.max(1e-8,Math.hypot(d,p,m)),f=-p/x,v=l*(1+.14*n.thrust),y=n.waterSpeed,g=Math.max(0,y*y-v*v),_=r.bowl&&a<r.bowl.release?0:Math.max(0,1-1.6*Math.abs(f)),M=s*f-.0011*g+_*(v-y)*2.2,b=Math.max(v*.87,y+e*M),T=Math.max(.45,r.launch.duration),P=c/l;if(P<T+.42){let G=Math.min(1,(T+.42-P)/.42),U=l*x/(h*t.scale);b+=(U-b)*G*G*(3-2*G)}n.waterSpeed=b;let w=(y+b)*.5*e,A=Math.min(c,w*h/x),N=i(r,a+A,o),D=Math.hypot(N.x-t.x,N.y-t.y,N.forward-t.forward);return D>1e-8&&(A=Math.min(c,A*w/D)),A}function Hf(n,e,t,i,s,r){let a=n.track;if(a.spiral&&n.s>a.spiral.entry||e.inKnot||Math.abs(e.twist)>.08||Math.abs(e.bank)>.5||a.end-n.s<n.v*1.25||e.y-t.y>=0)return!1;let l=n.rateS*i,c=s(a,n.s+l,n.lane),h=(m,x)=>Math.atan2(x.y-m.y,Math.hypot(x.x-m.x,x.forward-m.forward)),u=h(t,e);if(r*Math.cos(u)+n.waterSpeed*(h(e,c)-u)/i>=0||u<-.85||u>-.27)return!1;let p=s(a,n.s+4/e.scale,n.lane);return h(e,p)<-1.14}function Fl(n,e,t){let i=e.normal,s=-(i.x*t.vx+i.y*t.vy+i.forward*t.airForward);if(s<10||n.airTime<.22)return!1;let r=Math.min(17.4,.46*s,9+.105*s),a=.56-.48*Math.min(1,s/55),o=r+a*s;return n.slam={normal:i,force:Math.min(1,s/72),time:n.time},n.vx=a*t.vx+o*i.x,n.vy=a*t.vy+o*i.y,n.airForward=a*t.airForward+o*i.forward,n.x=e.x+.04*i.x,n.y=e.y+.04*i.y,n.travel=e.forward+.04*i.forward,!0}var _e=(n,e,t)=>Math.min(t,Math.max(e,n)),xi=n=>n*n*(3-2*n);function mt(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0,n/4294967296)}var st=n=>Math.min(38,23+13*Math.log1p(n/12)),ov=n=>Math.min(2.8,1.2+n/68);var Kt=.115,lv=.38,Ts=n=>(n.r+.075)*Math.sin(Math.min(n.arc,Math.PI/2))+.075,Iu=1.36,jf=.48,zl=(n,e)=>e*(1-Math.sqrt(Math.max(0,1-(n/e)**2))),bt=Math.PI*2,cv={lightning:6,sidewinder:8,terraces:11,camelback:9,slalom:4.4,auger:10,pendulum:12};function we(n,e,t){return xi(_e((n-e)/(t-e),0,1))}function hv(n,e){let t=mt(n.seed^626481),i=t(),s=st(n.i+1),r=[{kind:"ramp",lift:10+11*t(),duration:jf},{kind:"cut",lift:0,duration:0},{kind:"crest",lift:s*Kt,duration:.77,height:14+10*t()},{kind:"plunge",lift:-2-10*t(),duration:.56},{kind:"catapult",lift:24+12*t(),duration:.66}],a=r.filter(o=>o.kind!==(e?.launch.kind??"ramp"));return!n.i&&i<.36?r[0]:a[Math.floor((n.i?i:(i-.36)/.64)*a.length)]}function Gl(n,e){let{lift:t,duration:i,height:s}=n.launch;if(!i)return 0;let r=_e(1-e/(st(n.i+1)*i),0,1);return s===void 0?.5*t*i*r*r:s*xi(r)+t*i*r*r*(r-1)}function uv(n){let e=mt(n.seed^396339148),t=n.lanes.slice();for(let a=t.length-1;a>0;a--){let o=Math.floor(e()*(a+1));[t[a],t[o]]=[t[o],t[a]]}let i=st(n.i+1),s=1.23+1.05*e(),r={};for(let[a,o]of t.entries()){let l=a===0?0:a===t.length-1?s:s*(.35+.3*e()),c=n.launch.lift-Xe*l,h=Gl(n,0)+l*(n.launch.lift-.5*Xe*l),u=Math.max(.49,n.launch.duration);r[o]={end:n.end+i*l,time:l,lift:c,height:h,lead:u,depth:l*(1.6+4.2*e()),bias:e()*1.5-.75}}return r}function Fi(n,e=0){return n.exits?.[e]?.end??n.end}function Ca(n,e,t=0){n.i&&!n.routes[t]&&(t=n.lanes[0]);let i=n.exits?.[t];if(!i?.time)return Bl(n,e,t);let s=st(n.i+1),r=(e-n.end)/s;if(r<=-i.lead)return Bl(n,e,t);let a=Bl(n,Math.min(e,n.end),t),o=i.time+i.lead,l=_e((r+i.lead)/o,0,1),c=16*l*l*(1-l)*(1-l)*(1+i.bias*(2*l-1)),h=i.height*xi(l)+i.lift*o*l*l*(l-1)-i.depth*c,u=Math.max(0,e-n.end);return a.forward+=u,a.y+=h-Gl(n,Math.max(0,n.end-e))-Kt*u,a}function qf(n,e,t){let i=n.length-e.begin-e.tail,s=_e((t-e.begin)/i,0,1);return{run:t+e.arc*xi(s),scale:1+e.arc*6*s*(1-s)/i}}function Vl(n,e,t){let i=n.routes[e];if(!i?.arc||t<=i.begin)return n.s+t;if(t>=n.length+i.arc-i.tail)return n.s+t-i.arc;let s=i.begin,r=n.length-i.tail;for(let a=0;a<19;a++){let o=(s+r)*.5;qf(n,i,o).run<t?s=o:r=o}return n.s+(s+r)*.5}function Bl(n,e,t=0){n.i&&!n.routes[t]&&(t=n.lanes[0]);let i=n.routes[t];if(!n.i&&!t)return Rr(n,e);if(!n.i&&n.spiral){let G=Rr(n,e),U=we(e,i.begin,n.length-st(0)*.52),V=Math.sin(U*Math.PI)**2,{entry:W,arc:J}=n.spiral,K=8*we(e,W-2,W+8)*(1-we(e,W+J,n.end-4));return Object.assign(G,gt(G,t*(n.spacing+K+12*V),V*(28*Math.sin(U*bt)-14))),G}let s=e-n.s,{run:r,scale:a}=qf(n,i,s),o=_e(r-i.entry,0,i.arc),l=r-o,c=i.span,h=l/c,u=st(n.i),d=o/i.radius,{side:p,exit:m,kind:x}=i,f=i.arc?o/i.arc:0,v=o>0&&o<i.arc,y,g,_,M=0,b=0,T=0,P=0,w=n.forward+l;if(n.i){let{cx:G,turnIn:U,turnOut:V,first:W,last:J}=i,K=n.x+t*n.spacing,ce=n.turn+m*n.spacing,be=i.loop?p*i.shift:0,me=G-be*.5,Ee=me+be,se=we(h,U,.334),re=we(h,.6,V);y=K+(me-K)*se+(ce-Ee)*re,_=((me-K)*Ol(h,U,.334)+(ce-Ee)*Ol(h,.6,V))/c;let Q=_e((h-.305)/.282,0,1),ge=Math.sin(Q*Math.PI)**2,Re=Q*bt;if(!i.arc){let S=x==="lightning"?2.5:x==="slalom"||x==="sidewinder"?2:1,L=S*bt*Q,B=p*(cv[x]??3.4),F=x==="lightning",Y=F?Math.asin(.96*Math.sin(L)):Math.sin(L),H=Math.cos(L)/(F?Math.sqrt(1-(.96*Math.sin(L))**2)/.96:1);y+=B*ge*Y,_+=B*(Math.PI*Math.sin(Re)*Y+ge*S*bt*H)/(.282*c)}let C=W*we(l,1.36*u,c*.313),E=(1-J)*we(h,.834,n.launch.approach),z;i.spiral?z=.035*we(h,.32,i.entry/c)+.31*f+.655*we(h,i.entry/c,.615):i.loop?z=we(h,i.entry/c+.035,.6):x==="terraces"?z=(we(Q,.15,.24)+we(Q,.42,.51)+we(Q,.68,.77)+we(Q,.9,1))*.25:x==="camelback"?z=we(Q,.68,1):x==="sidewinder"?z=we(Q,.65,1):x==="waterfall"?z=we(h,.49,.578):x==="cascade"?z=.45*we(h,.34,.416)+.55*we(h,.5,.6):z=we(h,.396,.59),g=n.y-Kt*l-n.drop*(C+(J-W)*z+E)+Gl(n,c-l),i.arc||(g+=i.wave*ge*Math.sin(Q*bt),x==="camelback"&&(g+=Math.sin(Re)**2*(30+29*Q)),x==="lightning"&&(b=1.16*ge*Math.sin(Re*2.5)),x==="sidewinder"&&(g+=ge*21*Math.cos(2*Re),P=-p*bt*2*xi(Q)),x==="auger"&&(g+=12*ge*Math.cos(bt*Q)),x==="skyhook"&&(g+=68*ge),x==="pendulum"&&(b=1.45*Math.sin(bt*Q)*ge),(x==="barrel"||x==="twister"||x==="auger")&&(P=p*bt*(x==="twister"?2:1)*we(h,.302,.57)));let O=n.mouths[t];s<O.join&&(g+=(1-we(s,O.blend,O.join))*(O.height+O.pitch*(s-O.hit)))}else{let G=Rr(n,n.s+l),U=we(l,i.begin,i.entry),V=we(l,i.entry,c-u*.49),W=G.x,J=i.cx-t*n.spacing;if(y=W+t*n.spacing+J*(U-V)-p*i.shift*V,_=J*Ol(l,i.begin,i.entry)-(J+p*i.shift)*Ol(l,i.entry,c-u*.49),g=G.y+(i.loop?26:i.wave)*(U-V),i.loop&&n.start==="cascade"){let K=Rr(n,i.entry).y+26;g+=(K-g)*we(l,i.begin,i.entry-8)*(1-V)}if(n.rolls){let K=(1-we(l,i.begin,i.begin+u*.56))*G.bank;y+=t*n.spacing*(Math.cos(K)-1),g+=t*n.spacing*Math.sin(K),P=K}if(l<=i.begin)return Object.assign(G,gt(G,t*n.spacing,0)),G}if(M=Math.atan(_),b+=P-.29*Math.sin(M),i.loop){T=d,y+=p*i.shift*f;let G=1-Math.cos(d),U=Math.sin(d),V=G;x==="diamond"?(U*=1-.42*Math.cos(d)**2,V=1-Math.cos(d)*(1-.42*Math.sin(d)**2)):x==="keyhole"?(U*=.52+.68*G,V=1.37*G):x==="hourglass"&&(U*=.55+1.38*Math.cos(d)**2,V=1.55*G),g+=i.radius*V,n.i&&(y+=p*(t===0?.46:x==="halo"?1.02:x==="loop"||x==="doubleLoop"?.56:.85)*i.radius*(x==="diamond"?V:G),x==="halo"&&(g+=i.radius*.85*(1-Math.cos(d)))),w+=i.radius*U}else if(i.spiral){let G=x==="eight"&&d>bt,U=G?-p:p;M+=p*(G?2*bt-d:d);let V=i.radius*(x==="drain"?1.58-.98*xi(f):x==="bloom"?1+.53*Math.sin(d*2)**2:1),W=Math.cos(d),J=Math.sin(d);if(x==="square")y+=U*V*(1-W*(1+.465*J*J)),w+=V*J*(1+.465*W*W);else if(x==="rotor")y+=U*V*(1.24-W-.24*Math.cos(2*d)),w+=V*(J-.24*Math.sin(2*d)),b+=.58*Math.sin(3*d);else if(x==="conch"){let K=.77+.55*xi(f);y+=U*V*(K*(1-W)+.44*Math.sin(f*Math.PI)**2),w+=V*K*J}else y+=U*V*(1-W),w+=V*J;x==="bloom"&&(b+=.68*Math.sin(d*3)),b+=U*.33*we(o,0,6)*(1-we(o,i.arc-6,i.arc))*(x==="eight"?we(Math.abs(o-bt*i.radius),0,6):1),n.i||(g-=i.plunge*(f-we(l,i.entry,c-u*.49)))}let A=Math.sin(Math.PI*_e(h,0,1))**2,N=Math.sin(h*bt+i.phase),D=Math.min(n.r*(1+A*we(s/u,1.38,1.95)*(.06+.19*N))+(n.i?n.flare*(1-we(s/u,1.38,1.95)):0),(n.spacing-(n.i?.55:1.15))*.5);return{x:y,y:g,forward:w,r:D,bank:b,heading:M,invert:T,twist:P,arc:1.22+A*we(s/u,1.38,1.95)*(.12-.24*N),scale:a,inKnot:v,travel:o,branch:!0}}function Ol(n,e,t){let i=_e((n-e)/(t-e),0,1);return 6*i*(1-i)/(t-e)}function Rr(n,e){let t=e-n.s,i=n.bowl,s=i?Math.min(t,42)+Math.max(0,t-170)*(i.span-42)/(n.length-170):t,r=_e(s/(i?.span??n.length),0,1),a=jf*st(0)/n.length,o=Math.sin(r*Math.PI)**2*we(r,0,.1)*(1-we(r,.9-a,1-a)),l=n.forward+t,c=n.x,h=0,u=0,d=0,p=0;if(n.spiral){let{radius:g,entry:_,side:M,arc:b}=n.spiral,T=_e(t-_,0,b),P=T/g;h=M*P,c+=M*g*(1-Math.cos(P)),l+=g*Math.sin(P)-T,u=M*.33*we(T,0,6)*(1-we(T,b-6,b)),p=n.drop*(.51*we(r,n.crest*.55,_/n.length+.06)+.49*we(r,_/n.length,.86))+n.wave*o*Math.sin(P*2)}else{c+=n.bend*o*Math.sin(r*Math.PI*n.freq+n.phase)+n.turn*we(r,.3,.78);let g=n.crest,_=.033*we(r,.036,g)+(n.pattern===3?.49*we(r,g,g+.166)+.417*we(r,.48,.7):.907*we(r,g,g+(n.rolls?.32:.255)))+.06*we(r,.46,.74);p=n.drop*_-n.wave*o*Math.sin(r*Math.PI*(n.pattern===3?5:3)),n.rolls&&(d=u=bt*n.rolls*we(r,.32,1-a-.04))}let m=18.5+16*(n.crest-.115),x=.14*t,f=we(t,m,m+9);if(p=x+(p-x)*f,i&&t>31){let g=t-i.low,_=g<0?g*g*(.038-.0017*g):.5*i.curvature*g*g,M=.5*i.slope*(i.release-i.low),b=t-i.release,T=b<=0?_:M+i.slope*b*Math.exp(-b/5),P=we(t,31,41)*(1-we(t,164,n.length-25));p+=P*(n.drop-T-Kt*(t-i.low)-p)}let v=Math.sin(r*bt+n.phase),y=Math.min(n.r*(1+o*(.11+.25*v)),(n.spacing-(n.i?.55:1.15))*.5);return{x:c,y:n.y-Kt*t+Gl(n,n.length-t)-p,r:y,forward:l,heading:h,bank:u,arc:1.22+o*(.13-.32*v),invert:0,twist:d,scale:1}}function Es(n,e,t){let i=e*Math.cos(n.bank)-t*Math.sin(n.bank),s=t*Math.cos(n.bank)+e*Math.sin(n.bank),r=n.invert+(n.pitch??0),a=-s*Math.sin(r);return{x:i*Math.cos(n.heading)+a*Math.sin(n.heading),y:s*Math.cos(r),forward:a*Math.cos(n.heading)-i*Math.sin(n.heading)}}function gt(n,e,t=zl(e,n.r)){let i=Es(n,e,t);return i.x+=n.x,i.y+=n.y,i.forward+=n.forward,i}function dv(n,e,t,i){let s=mt(n.seed^3836838857),r={},a=n.lanes.slice();for(let h=a.length-1;h>0;h--){let u=Math.floor(s()*(h+1));[a[h],a[u]]=[a[u],a[h]]}let o=s()<.5?-1:1,l=.28+.15*s(),c=s()<.32?s()<.5?1:2:0;for(let[h,u]of a.entries()){let d=a.length===1?s()-.5:h*2/(a.length-1)-1,p=d*l+(s()-.5)*.046,m=(.54+p)*t,x=n.s+m-t*(.4+.2*s()+(1-d)*.18),f=(i-Xe*e)*p-.5*Xe*p*p,v=a.length===3?(h+c)%3-1:Math.sign(d),y=v*o<0?-Math.min(.93+.75*s(),.69*(Xe*e-i)/t):v*o>0?.42+.63*s():-.36+.3*s();r[u]={start:x,hit:m,height:f,pitch:y+Kt,blend:Math.max(m+.23*t,1.02*t),join:2.62*t}}return r}function Hn(n,e){return n.mouths?.[e]?.start??n.s}function Wf(n,e,t=n.s){let i=n.lanes[0],s=1/0;for(let r of n.lanes){let a=et(n,t,r).x-e;Math.abs(a)<Math.abs(s)&&(i=r,s=a)}return{lane:i,dx:s}}function yn(n,e){return zl(Math.min(Math.abs(e),Ts(n)-.15),n.r)}var kl=["square","rotor","conch"],Uu=["diamond","keyhole","hourglass"],Nu=["lightning","terraces","camelback","sidewinder"],Yf=[...kl,...Uu,...Nu],pv=[...Yf,"orbit","eight","whirlpool","loop","doubleLoop","barrel","levitate","braid","fork","twister","waterfall","slalom","tidal","drain","bloom","skyhook","halo","pendulum","auger"];function fv(n,e){if(!n)return"plunge";let t=n.i===0?["orbit","whirlpool","eight","loop","braid","barrel","fork","twister","waterfall","slalom","tidal"].filter(i=>!(n.spiral&&["orbit","whirlpool","eight"].includes(i))&&!(n.rolls&&["barrel","twister"].includes(i))):pv.filter(i=>!n.recent.includes(i));return t[Math.floor(e()*t.length)]}function mv(n,e){let t=mt(n.seed^1512626737),i=t()<.5?-1:1,s={};if(!n.i){let v=n.length-(n.spiral?.arc||0);for(let y of n.lanes.filter(Boolean)){let g=!n.spiral&&y===i,_=!n.spiral&&!g,M=9.5+t()*2;s[y]={kind:g?"orbit":_?"loop":"cascade",loop:_,spiral:g,side:y,arc:_||g?bt*M:0,radius:M,shift:_?10.3:0,begin:n.bowl?170:n.rolls?n.length*.236:e*2.05,tail:e*.48,entry:v*(n.bowl?.82:.676),span:v,cx:y*(_?12:14),wave:9+10*t(),phase:t()*bt,plunge:31}}return s}let r=n.lanes.length===2,a=r?[1,-1]:[[1,0,-1],[0,1,-1],[1,-1,0]][Math.floor(t()*3)],o=t()<.5?1:-1,l=[...kl,"orbit","whirlpool","eight","drain","bloom"],c=["loop","doubleLoop","halo",...Uu],h=["waterfall","cascade","tidal","barrel","twister","levitate","slalom","skyhook","auger","pendulum"],u=v=>v[Math.floor(t()*v.length)],d={};n.kind==="eight"?(d[0]="eight",d[i]=u(c),d[-i]=u(h)):(d[i]=l.includes(n.kind)?n.kind:u(["whirlpool","orbit"]),d[-i]=c.includes(n.kind)?n.kind:u(n.i>1?c:["loop"]),d[0]=h.includes(n.kind)||Nu.includes(n.kind)?n.kind:u(h),!r&&t()<.42&&([d[0],d[-i]]=[d[-i],d[0]]));let p=mt(n.seed^3238788260);for(let v in d)if(p()<.52&&!Yf.includes(d[v])&&d[v]!=="eight"){let y=l.includes(d[v])?["drain","bloom"]:c.includes(d[v])?["halo"]:["auger","pendulum","skyhook"];d[v]=y[Math.floor(p()*y.length)]}let m=mt(n.seed^799493);if(m()>.42)for(let v in d){if(m()>.7||d[v]==="eight")continue;let y=l.includes(d[v])?kl:c.includes(d[v])?Uu:Nu;d[v]=y[Math.floor(m()*y.length)]}let x=d[a[1]],f=!r&&l.includes(x);for(let[v,y]of n.lanes.entries()){let g=a[v],_=d[g],M=l.includes(_),b=c.includes(_),T=y||i,P=_==="conch"||_==="whirlpool"||_==="eight"||_==="doubleLoop"||_==="drain"?2:1,w=Math.min(_==="eight"?11:_==="drain"||_==="bloom"||kl.includes(_)?12:M?15:19,e/(1.48+.32*t())),A=M||b?P*bt*w:0,N=y*o;s[y]={kind:_,slot:g,exit:-y,side:T,spiral:M,loop:b,turns:P,radius:w,arc:A,span:n.length,begin:1.36*e,tail:.55*e,entry:n.length*(.38+.046*t()),cx:y*(f&&(x==="eight"||y===i)?x==="eight"?46:57:(_==="eight"?48:33)+3*t()),shift:12.6*P,turnIn:1.36*e/n.length+.013*t(),turnOut:.818+.017*t(),first:.06+.056*N,last:.575+.213*N,phase:t()*bt,wave:_==="levitate"?44:_==="tidal"?30:_==="waterfall"?0:8+t()*7}}return s}function gv(n,e){let t=n?n.i+1:0,i=st(t),s=fv(n,e),r=[s,...n?.recent||[]].slice(0,4),a=s==="braid",o=t>1&&(a||s==="fork")?11.7+e()*1.2:0,l=e()<.5?-1:1,c=t>1&&e()<.36,h=n?.launch.lift??0,d=(t===1?154+32*e():(c?208:135)+e()*43)+Math.max(0,-h)*3.85,p=n?Math.max(...n.lanes.map(A=>n.exits[A].time)):0,m=Math.max(p+4.36,(h+Math.sqrt(h*h+2*Xe*d))/Xe),x=(.5*Xe*m-h)*m,f=t?st(t)*(m-.54):0,v=n?Bl(n,n.end):{x:0,y:0,forward:0};n?.i&&(v.x=n.turn);let y=t&&!o?(t===1?12.5+1.75*e():7+Math.min(6,t*.39)+e()*4)*(Math.abs(v.x)>20?-Math.sign(v.x):l):0,g=n?n.end+f:0,_=v.x+y;t||(e(),e());let M=i*(t?8.62+1.18*e():3.8+.17*e()),b=Math.floor(e()*4),T={s:g,forward:v.forward+f,pattern:b,kind:s,recent:r,end:g+M,length:M,i:t,gap:f,fall:x,fork:o,x:_,y:n?v.y-Kt*f-x:0,r:t?Math.max(2.56,3.17-t*.026)+e()*.27:2.8+e()*.15,flare:Math.max(.67,1.35-t*.06),turn:t?(e()-.5)*8:l*(4.55+e()*.85),bend:a?.65:t?(1.55+1.8*e())*l:.34+e()*.27,freq:t?1+Math.floor(e()*2):2,phase:e()*6,drop:t?308+e()*84:e(),wave:2.2+e()*2,color:t?1+Math.floor(5*e()):0,seed:e()*4294967295};if(t||vv(T,i),T.lanes=o?[-1,1]:T.spiral?[0,-T.spiral.side]:[-1,0,1],T.spacing=o||(t?11.8:7.65)+mt(T.seed)()*.68,T.launch=hv(T,n),T.launch.approach=Math.min(.94,1-T.launch.duration*st(t+1)/T.length),t&&(T.mouths=dv(T,m,i,h)),T.routes=mv(T,i),T.exits=uv(T),!Du(T)){if(!t)T.spacing+=.8;else for(let A of T.lanes)A&&(T.routes[A].cx+=A*9);if(!Du(T)){T.spacing+=1.4;for(let A of T.lanes)A&&(T.routes[A].cx+=A*5)}for(;T.lanes.length>1&&!Du(T);){let A=T.lanes.find(Boolean);T.lanes.splice(T.lanes.indexOf(A),1),delete T.exits[A],delete T.routes[A],t&&delete T.mouths[A]}}let P=mt(T.seed^3023672963),w=[0,1,2,3,4,5,6];T.colors={};for(let A of T.lanes)T.colors[A]=w.splice(Math.floor(P()*w.length),1)[0];return T}function vv(n,e){let t=mt(n.seed),i=["precipice","cascade","switchback","corkscrew","sinkhole","maelstrom"];if(n.start=i[Math.floor(t()*i.length)],n.drop=310+t()*114,n.crest=.115+.085*t(),n.color=Math.floor(t()*7),n.r=3.05+t()*.45,n.pattern=n.start==="cascade"?3:0,n.start==="switchback"&&(n.turn*=.82,n.bend=-Math.sign(n.turn)*3.3,n.freq=1,n.phase=0),n.start==="corkscrew"&&(n.rolls=Math.sign(n.turn),n.length=e*(5.4+t()*.8)),n.start==="sinkhole"||n.start==="maelstrom"){let s=e/(1.8+.35*t()),r=n.start==="maelstrom"?2:1,a=bt*s*r,o=e*(1.3+.5*t());n.spiral={radius:s,arc:a,entry:o,turns:r,side:Math.sign(n.turn),cross:!1,reverseGravity:!1},n.length=o+a+e*1.36,n.drop+=r*28}if(n.start==="precipice"||n.start==="switchback"){let s=58+3*t(),r=s+8+4*t(),a=.165+.022*t();n.bowl={span:n.length,low:s,release:r,slope:a,curvature:a/(r-s)},n.length+=165}n.end=n.length}var xv=n=>Math.ceil(n/1.04),Lu=new WeakMap,Xf=new WeakMap;function Wn(n,e){let t=Xf.get(n);t||Xf.set(n,t=new Map);let i=n.routes[e],s=t.get(e);if(s&&s.spacing===n.spacing&&s.route===i&&s.cx===i?.cx)return s.rows;let r=Hn(n,e),a=Fi(n,e)-r+(i?.arc??0),o=xv(a),l=[];for(let u=0;u<=o;u++){let d=Vl(n,e,r-n.s+a*u/o),p=Ca(n,d,e),m=l.at(-1),x=m?Math.ceil(Math.abs(p.y-m.y)/3.5):1;for(let f=1;f<x;f++){let v=m.s+(d-m.s)*f/x,y=Ca(n,v,e);y.s=v,l.push(y)}p.s=d,l.push(p)}let c=l.length-1;for(let u=0;u<=c;u++){let d=l[u],p=l[Math.max(0,u-1)],m=l[Math.min(c,u+1)],x=Math.atan2(m.y-p.y,Math.hypot(m.x-p.x,m.forward-p.forward));d.pitch=i?.loop&&d.inKnot?0:x}function h(u,d){let m=Math.hypot(u.x-d.x,u.y-d.y,u.forward-d.forward)/(1.75*Math.max(u.r,d.r));u.pitch>0?u.pitch=Math.min(u.pitch,Math.max(0,d.pitch)+m):u.pitch<0&&(u.pitch=Math.max(u.pitch,Math.min(0,d.pitch)-m))}for(let u=1;u<=c;u++)h(l[u],l[u-1]);l[c].pitch=Math.atan(n.exits[e].lift/st(n.i+1)-Kt);for(let u=c-1;u>=0;u--)h(l[u],l[u+1]);for(let u of l)Zf(u);return t.set(e,{rows:l,route:i,cx:i?.cx,spacing:n.spacing}),l}function Zf(n){n.arc+=Math.max(0,1.46-n.arc)*we(Math.abs(n.pitch),.25,1.24)}function et(n,e,t=0){n.i&&!n.routes[t]&&(t=n.lanes[0]);let i=Ca(n,e,t),s=Wn(n,t),r=0,a=s.length-1;for(;a-r>1;){let c=r+a>>1;s[c].s<e?r=c:a=c}let o=s[r],l=s[a];return i.pitch=o.pitch+(l.pitch-o.pitch)*_e((e-o.s)/(l.s-o.s),0,1),Zf(i),i}function Fu(n){let e=Ts(n)+.025,t=n.r*(1-Math.cos(n.arc))*.5+.16,i=gt(n,0,t-.16),s=Es(n,e,0),r=Es(n,0,t),a=Math.abs(s.x)+Math.abs(r.x)+.095,o=Math.abs(s.y)+Math.abs(r.y)+.095,l=Math.abs(s.forward)+Math.abs(r.forward)+.095;return[i.x-a,i.x+a,i.y-o,i.y+o,i.forward-l,i.forward+l]}function Du(n){let e=new Map;for(let t of n.lanes){let i;for(let s of Wn(n,t)){let r=Fu(s);if(i){let a=[Math.min(i[0],r[0]),Math.max(i[1],r[1]),Math.min(i[2],r[2]),Math.max(i[3],r[3]),Math.min(i[4],r[4]),Math.max(i[5],r[5]),t];for(let o=Math.floor(a[4]/5);o<=Math.floor(a[5]/5);o++){e.has(o)||e.set(o,[]);let l=e.get(o);for(let c of l){if(c[6]===t)break;if(a[1]>=c[0]&&a[0]<=c[1]&&a[3]>=c[2]&&a[2]<=c[3]&&a[5]>=c[4]&&a[4]<=c[5])return!1}l.push(a)}}i=r}}return!0}function Aa(n){return Lu.has(n)||Lu.set(n,new Nl(n,Wn,gt)),Lu.get(n)}var As=class{constructor(e,t=()=>{}){this.notify=t,this.seed=e>>>0,this.rng=mt(e),this.list=[],this.s=0,this.elapsed=this.budget=0,this.travel=0,this.invert=0,this.extend(),this.track=this.list[0],this.lane=0,this.x=this.y=this.offset=this.vx=this.vy=this.time=0,this.air=!1,this.v=this.waterSpeed=st(0),this.steer=0,this.pitch=-.115,this.yaw=0,this.dead="",this.twist=0,this.outside=0,this.rescueView=0,this.slam=null,this.recovery=null,this.crossing=null,this.wash=0,this.clearance=0,this.surfacePitch=0,this.heading=0,this.flight=!1,this.airTime=0,this.thrust=0,this.airForward=this.v,this.impact=0,this.roll=0}extend(){for(;!this.list.length||this.list.at(-1).end<this.s+440||this.list.length<6;)this.list.push(gv(this.list.at(-1),this.rng))}takeoff(){this.v=st(this.track.i+1),this.vy=this.track.exits[this.lane].lift-Kt*this.v,this.airForward=this.v,this.flight=this.air=!0,this.airTime=0,this.notify("launch")}die(e){this.dead=e,this.notify("death")}forecast(){let e=this.list[1],t;for(let i of e.lanes){let s=e.mouths[i],r=s.pitch-Kt,a=this.y-e.y-s.height+s.pitch*s.hit-r*(this.s-e.s),o=this.vy-r*this.v,l=Math.max(0,(o+Math.sqrt(Math.max(0,o*o+2*Xe*a)))/Xe),c,h,u,d,p;for(let y=0;y<5;y++)if(c=this.x+this.vx*(1-Math.exp(-3.1*l))/3.1,h=this.s-e.s+this.v*l+(this.airForward-this.v)*(1-Math.exp(-2*l))/2,d=et(e,e.s+h,i),u=d.x-c,p=d.y+yn(d,u)/Math.cos(d.pitch),y<4){let g=this.y+(this.vy-.5*Xe*l)*l-p;l=Math.max(0,l+g/Math.max(5,Xe*l-this.vy+r*this.v))}let m=e.s+h+yn(d,u)*Math.tan(d.pitch),x=m>=s.start&&m<e.s+Iu*st(e.i)&&this.y>=p-.4,f=x&&Math.abs(u)<Ts(d)-.13,v=Math.abs(u)+(x?0:25);(!t||v<t.cost)&&(t={x:c,dist:h,t:l,lane:i,dx:u,y:p,aligned:f,cost:v})}return t}leaveRim(e){this.air=!0,this.outside=0,this.crossing={height:yn(e,this.offset),up:5.6},this.notify("launch")}cross(e,t,i,s){let r=this.crossing;this.outside+=e;let a=this.steer*(this.steer*this.offset<0?12.8:8.5);this.vx+=(a-this.vx)*(1-Math.exp(-e*7)),this.vx-=s*Math.sin(i)*.42,this.offset+=this.vx*e,r.up-=Xe*e,r.height+=r.up*e;let o=this.offset,l=yn(t,o);return Math.abs(o)<=Ts(t)&&r.up<0&&r.height<=l&&r.height>=l-.58?(this.crossing=null,this.outside=0,this.air=!1,this.vx*=this.vx*o<0?.96:.3,this.impact=_e(-r.up/23,.23,.8),this.notify("land")):this.outside>=lv&&r.height<-.6&&(r.missed=!0),t}detach(e,t,i=!1){this.recovery={reason:e,heading:t,crest:i,sin:Math.sin(t),cos:Math.cos(t),age:0},i&&(this.recovery.carryX=this.vx,this.recovery.carryZ=this.airForward),this.outside=0,this.crossing=null,this.flight=!1,this.air=!0,this.clearance=0,this.surfacePitch=0,this.roll=Math.atan2(Math.sin(this.roll+this.twist),Math.cos(this.roll+this.twist)),this.invert=this.twist=0,this.terrain=this.cityLevel??Math.min(this.y-285,this.track.y-this.track.drop-180),this.checkRecovery()}fling(e,t,i){this.vy=(t.y-e.y)/i,this.airForward=(t.forward-e.forward)/i-this.vx*Math.sin(t.heading),this.vx=this.vx*Math.cos(t.heading)+(t.x-e.x)/i,this.airTime=0,this.y+=.05,this.freeAfter=this.s+9,this.detach("Missed the slide",t.heading,!0),this.notify("fling")}checkRecovery(){this.y>this.terrain&&this.list.slice(0,2).some(e=>Aa(e).reachable(this))||this.die(this.recovery.reason)}catchWater(e){let{section:t,lane:i,s,offset:r}=e,a=et(t,s,i),o=gt(a,r,yn(a,r)),l=!!this.recovery,c=this.vx*Math.cos(a.heading)-this.airForward*Math.sin(a.heading);t!==this.track&&(this.list.shift(),this.track=t),this.s=s;let u=(this.vx*Math.sin(a.heading)+this.airForward*Math.cos(a.heading))*Math.cos(a.pitch)+this.vy*Math.sin(a.pitch);this.waterSpeed=Math.max(st(t.i),u*.94),this.lane=i,this.offset=r,this.x=o.x,this.y=o.y,this.travel=o.forward,this.impact=l?_e(-this.vy/37,.46,1.35):.43,this.vx=_e((l?c:this.vx)*.14,-3.5,3.5),this.vy=this.airTime=this.outside=0,this.invert=a.invert,this.heading=a.heading,this.surfacePitch=a.pitch,this.twist=a.twist,l&&(this.clearance=-1.34*Math.sin(a.pitch)*Math.cos(a.twist),this.roll=-a.bank+a.twist),this.flight=this.air=!1,this.recovery=this.crossing=null,this.extend(),this.notify("land")}sweep(e,t,i){let s=Aa(this.track).sweep(e,t,null,i),r=this.list[1];return Math.max(e.forward,t.forward)>r.forward-st(r.i)*1.12-6&&(s=Aa(r).sweep(e,t,s,i)),s}coastHit(){let e={x:this.x,y:this.y,forward:this.travel};for(let t=1;e.y>this.terrain&&t<=90;t++){let i=Vn(this,t*.08),s=this.sweep(e,i);if(s)return s;e=i}return null}bounce(){let e=this.recovery;e.carryX=this.vx,e.carryZ=this.airForward,e.bounced=!0,e.crest=!1;let t=this.slam.normal;this.slam.side=t.x*e.cos-t.forward*e.sin,this.slam.along=t.x*e.sin+t.forward*e.cos,this.airTime=0,this.impact=.72+.75*this.slam.force,this.wash=1,this.notify("bounce")}fall(e){let t=this.recovery;this.wash*=Math.exp(-e*5);let i=Vn(this,e,this.steer,this.thrust),s=this.sweep({x:this.x,y:this.y,forward:this.travel},i);if(s&&s.y>this.terrain){let a=Vn(this,e*s.fraction,this.steer,this.thrust),o=s.section.bowl,l=et(s.section,s.s,s.lane),c=o&&s.s>31&&s.s<o.release;if((c||l.pitch<-.45)&&Math.abs(s.offset)<.86*l.r)return this.freeAfter=c?o.release+2:s.s+6,this.catchWater(s);if(!t.bounced&&Fl(this,s,a))return this.bounce();this.freeAfter=s.s+6,this.catchWater(s);return}zf(t,e),this.x=i.x,this.y=i.y,this.travel=i.forward,this.vx=i.vx,this.vy=i.vy,this.airForward=i.airForward,this.airTime+=e,t.age+=e;let r=t.scoop?Math.atan2(this.vy-14,Math.max(8,this.airForward*.65)):t.crest?Math.atan2(this.vy-17,Math.max(1.6,Math.hypot(this.vx,this.airForward)*.56)):-1.49;this.pitch+=Math.atan2(Math.sin(r-this.pitch),Math.cos(r-this.pitch))*(1-Math.exp(-e*8)),this.yaw+=Math.atan2(Math.sin(t.heading-this.yaw),Math.cos(t.heading-this.yaw))*(1-Math.exp(-e*7)),this.roll+=(-this.steer*.09-this.roll)*(1-Math.exp(-e*7)),(t.age>=.06||this.y<=this.terrain)&&(t.age=0,this.checkRecovery())}advance(e){if(!this.dead)for(this.budget+=e*ov(this.elapsed),this.elapsed+=e;this.budget>=1/120&&!this.dead;)this.budget-=1/120,this.tick(1/120)}tick(e){if(this.dead)return;this.time+=e,this.impact*=Math.exp(-e*6),this.slam&&this.time-this.slam.time>1.4&&(this.slam=null);let t=this.recovery?1:this.crossing?.6:0;if(this.rescueView+=(t-this.rescueView)*(1-Math.exp(-e*(t?12:6))),this.recovery)return this.fall(e);let i=this.track;if(this.v=st(i.i+_e((this.s-i.s)/i.length,0,1)),this.flight){this.airTime+=e,this.vx+=(this.steer*12.5-this.vx)*e*3.1,this.airForward+=(this.v+this.thrust*7-this.airForward)*e*2;let p={x:this.x,y:this.y,forward:this.travel};this.travel+=e*this.airForward,this.s+=e*this.airForward,this.vy-=Xe*e,this.y+=(this.vy+.5*Xe*e)*e,this.x+=this.vx*e;let m=this.list[1],{lane:x}=Wf(m,this.x,this.s),f=et(m,this.s,x),v=this.x-f.x,y={x:this.x,y:this.y,forward:this.travel},g=this.sweep(p,y,(P,w)=>P===i&&w===this.lane),_=Ts(f),M=f.y+yn(f,v)/Math.cos(f.pitch),b=Math.abs(v)<=_,T=this.s>=Hn(m,x)&&this.s<=m.s+st(m.i)*Iu;if(g){if(Math.abs(g.offset)>.79*et(g.section,g.s,g.lane).r&&this.vy<-86&&Fl(this,g,this))return this.detach("Missed the slide",0),this.bounce();let w=this.airTime;this.catchWater(g),this.impact=_e(-(y.y-p.y)/e/34,.55,1.32),this.airTime=w,i=this.track}else if(this.vy<0&&(this.s>m.s+st(m.i)*Iu||m.lanes.every(P=>{if(this.s<Hn(m,P)-5)return!1;let w=et(m,this.s,P),A=Math.abs(w.x-this.x),N=A-Ts(w);return N<=0?this.y<w.y-.68:this.y<=w.y+yn(w,A)/Math.cos(w.pitch)?!0:N>1&&this.y<w.y+w.r*.7}))){if(T&&!b&&Math.abs(v)-_<.14&&Math.abs(this.y-M)<.64){let P=.48+2*(Math.abs(v)-_),w={x:Math.sign(v)*P,y:Math.sqrt(1-P*P),forward:0};if(Fl(this,{x:this.x,y:M,forward:this.travel,normal:w},this))return this.detach("Clipped the rim",0),this.bounce()}this.detach(this.s<Hn(m,x)?"Came up short":Math.abs(v)<f.r+1?"Clipped the rim":"Missed the slide",0);return}}else{let p=et(i,this.s,this.lane),m=Vf(this,e,p,Ca,Xe);if(i.bowl&&!this.crossing&&this.s<i.bowl.release&&this.s+m>=i.bowl.release&&this.waterSpeed**2*(2*i.bowl.slope/5)>Xe){this.s=i.bowl.release;let b=et(i,this.s,this.lane),T=gt(b,this.offset,yn(b,this.offset));return this.x=T.x,this.y=T.y+.05,this.travel=T.forward,this.airForward=this.waterSpeed/Math.hypot(1,i.bowl.slope),this.vy=this.airForward*i.bowl.slope,this.airTime=0,this.detach("Missed the slide",0),this.recovery.scoop=!0,this.slam={normal:{x:0,y:1,forward:0},force:_e(this.waterSpeed/105,.15,1),time:this.time,side:0,along:0},this.bounce()}this.rateS=m/e;let x=Math.min(this.v,this.rateS*p.scale);this.s+=m;let f=et(i,this.s,this.lane);if(!this.crossing&&this.s>(this.freeAfter??0)&&Hf(this,f,p,e,Ca,Xe))return this.s-=m,this.fling(p,f,e);let v=f.heading-p.heading,y=Math.atan2(Math.sin(v),Math.cos(v)),g=f.branch?f.inKnot||p.inKnot?0:(f.x-p.x)*.12*Math.cos(f.twist)*we((this.s-i.s)/this.v,2,2.45):i.spiral?0:i.rolls?Rr(i,this.s).x-Rr(i,this.s-m).x:f.x-p.x;if(this.crossing)this.offset-=g,f=this.cross(e,f,y,x);else{let b=this.steer*this.v*(i.spiral||f.inKnot&&!f.invert?.275:.335),T=y?Math.max(10.8,Math.abs(y)/e*4.9):Math.abs(b)<.01||b*this.vx<0?15:11;this.vx+=(b-this.vx)*(1-Math.exp(-T*e)),this.vx=this.vx*Math.cos(y)-x*Math.sin(_e(y,-2.3*e,2.3*e));let P=Ts(f);if(this.vx*this.offset>0){let w=we(Math.abs(this.offset)/P,.48,.96);this.vx*=Math.exp(-e*w*(Math.abs(this.steer)>.62?20:52))}this.offset+=this.vx*e-g,Math.abs(this.offset)>P&&this.leaveRim(f)}let _=this.crossing&&this.outside>0?{x:this.x,y:this.y,forward:this.travel}:null;this.invert=f.invert,this.twist=f.twist;let M=gt(f,this.offset,this.crossing?.height??yn(f,this.offset));if(this.x=M.x,this.y=M.y,this.travel=M.forward,_){let b=this.sweep(_,M,(T,P,w)=>T===i&&P===this.lane&&Math.abs(w-this.s)<4);if(b)return this.catchWater(b)}if(this.crossing?.missed){this.airForward=(f.forward-p.forward)/e-this.vx*Math.sin(f.heading),this.vx=this.vx*Math.cos(f.heading)+(f.x-p.x)/e,this.vy=(f.y-p.y)/e+this.crossing.up,this.detach("Over the edge",f.heading);return}this.s>=Fi(i,this.lane)&&(this.outside=0,this.crossing=null,this.takeoff())}let s=et(i,this.s,this.lane),r=Fi(i,this.lane),a=et(i,Math.min(r,this.s+3/s.scale),this.lane),o=Math.max(.01,Math.min(3,(r-this.s)*s.scale)),l=s.inKnot&&s.invert>0?a.invert-.1:_e(Math.atan((a.y-s.y)/o)-.1,-1.48,.86),c=s.heading+Math.atan2(this.vx,this.v)*.64,h=-_e(this.offset,-3.6,3.6)*.1-(s.bank-s.twist)-this.steer*.075;if((s.branch||i.spiral)&&!this.flight&&(c+=et(i,Math.min(r,this.s+this.v*.235/s.scale),this.lane).heading-s.heading),s.twist&&(c*=Math.cos(this.twist)),this.flight){let p=this.list[1],m=Math.max(6,p.s-this.s+this.v*.65),x=et(p,Math.max(this.s,p.s+this.v*.54),Wf(p,this.x).lane),f=we(this.y-x.y,9,67);l=_e(Math.atan2(x.y-this.y-2-9*f,m+f*38),-1.42,-.14),c=_e(Math.atan2(p.x-this.x,m+f*82)*.58,-.34,.34),h=-this.vx*.018}this.surfacePitch=this.flight?0:s.pitch;let u=-1.34*Math.sin(this.surfacePitch)*Math.cos(s.twist);this.heading=s.heading,this.clearance+=(u-this.clearance)*(1-Math.exp(-e*24));let d=Math.atan2(Math.sin(l-this.pitch),Math.cos(l-this.pitch));this.wash=Math.max(this.wash*Math.exp(-e*4),this.flight?0:_e(d*1.55,0,1)),this.pitch+=d*e*(this.flight?5:12),this.yaw+=Math.atan2(Math.sin(c-this.yaw),Math.cos(c-this.yaw))*e*9,this.roll+=(h-this.roll)*e*7}};function yv(n){let e,t=1/0,i=Pu(n),s=n.y+Math.max(0,n.vy)**2/(2*Xe);for(let r of n.list.slice(0,2))for(let{row:a}of Aa(r).segments){if(a.y>s||a.y<n.terrain)continue;let o=a.x-n.x,l=a.forward-n.travel,c=n.y-a.y,h=o*o+l*l;if(h+.045*c*c>t)continue;let u=Es(a,0,1);if(u.y<.1||c*u.y-o*u.x-l*u.forward<-a.r)continue;let d=(n.vy+Math.sqrt(Math.max(0,n.vy*n.vy+2*Xe*c)))/Xe;if(d<.09)continue;let p=Vn(n,d),m=Math.hypot(p.x-a.x,p.forward-a.forward);if(m>a.r+i*(d+.05))continue;let x=h+.045*c*c+m*m*.45;x<t&&(t=x,e={water:a,coast:p})}return e}var Hl=class{reset(){this.right=this.up=0,this.close=0,this.last=this.next=0,this.ride=this.focus=this.point=this.hit=null}constructor(){this.reset()}update(e,t){let i=e.recovery;this.ride!==e&&(this.reset(),this.ride=e,this.last=e.time);let s=_e(e.time-this.last,0,.1);this.last=e.time;let r=0,a=0;this.hit=null;let o=e.crossing?1:0;if(i){this.hit=e.coastHit(),!this.hit&&(e.time>=this.next||i!==this.fall)&&(this.focus=yv(e),this.next=e.time+.065),this.fall=i;let p=this.hit||this.focus?.water;if(this.point=this.hit||this.focus?.coast,p){let m=p.x-e.x,x=p.forward-e.travel,f=Math.max(4.5,e.y-p.y+1.34);o=_e((f-12)/76,0,1),o=1-o*o*(3-2*o);let v=m*i.cos-x*i.sin,y=m*i.sin+x*i.cos,g=this.hit?.42:.74;r=_e(Math.atan2(v,f)*g,-.55,.55),a=_e(Math.atan2(y,f)*g,-.38,.38)}else o=1}else this.focus=this.fall=null;let l=1-Math.exp(-s*8);this.right+=(r-this.right)*l,this.up+=(a-this.up)*l,this.close+=(o-this.close)*l;let c=_e((1-t)*2,0,1),h=81+20*c,u=86+16*c+(12+10*c)*this.close,d=e.flight?Math.min(1,e.airTime*2.1,Math.max(0,(e.list[1].s-e.s)/e.v)):0;return h+(u-h)*e.rescueView-(13-10*c)*d}};var St={};function Ra(n,e){for(let[t,i,s,r,a,o="coins",l=1]of e)St[t]={id:t,slot:n,name:i,color:s,cost:r,detail:a,currency:o,tier:l}}Ra("tube",[["float","Lifeguard","#ff5038",100,"Striped rescue ring"],["berry","Berry glaze","#fc5fa2",350,"Frosting and sprinkles"],["mint","Mint twist","#17edbc",700,"Mint and lemon stripes","coins",2],["orbit","Supernova","#9258ff",400,"Violet ring with bright studs","gems",3],["sun","Sun flare","#ffaa1e",600,"Orange ring with bright studs","gems",4]]);Ra("pet",[["duck","Ducky","#ffc82c",155,"5% more coins"],["turtle","Pebble","#45d699",325,"Wider coin reach"],["penguin","Pip","#67aeff",950,"10% more coins","coins",2],["axolotl","Lotl","#ff7099",100,"Airborne coin magnet","gems",2],["dragon","Cirrus","#a788ff",500,"25% more coins","gems",3],["whale","Cosmo","#3776fa",800,"25% more coins and wider reach","gems",4]]);Ra("skin",[["reef","Reef racer","#17daca",190,"Turquoise suit and watch"],["solar","Solar suit","#ffac23",650,"Gold suit and watch","coins",2],["alien","Stardust","#c589ff",300,"Violet suit and watch","gems",3],["arctic","Polar glow","#82dbff",650,"Ice suit and blue band","gems",4]]);Ra("room",[["rose","Sunset suite","#ff847a",240,"Warm sunset bedroom"],["lagoon","Lagoon","#2beebc",550,"Lagoon-blue bedding","coins",2],["night","Deep space","#8669ff",350,"Midnight violet bedroom","gems",3]]);Ra("boost",[["skip","Head start","#59caff",35,"Start on slide 2"],["magnet","Coin magnet","#ff6d85",25,"Wide reach for 30 seconds"],["double","Double coins","#ffbf25",15,"Twice the coins this run"],["slow","Slow motion","#67d3ff",15,"Extra time to aim in flight"],["bubble","Safety bubble","#7ef3ee",60,"One automatic rescue"],["luck","Lucky run","#9be55c",20,"Extra blue coins between lines"]]);var Ji={starter:{name:"Splash pack",detail:"Berry glaze + Ducky + 300 gems",cents:299,once:!0,gear:["berry","duck"],gems:300},twice:{name:"Permanent 2\xD7",detail:"Double pickup earnings forever",cents:499,once:!0},pass:{name:"Sunset pass",detail:"Sunset suite + 300 gems, then 75 gems per tier for 10 tiers",cents:699,once:!0,gear:["rose"],gems:300},ultimate:{name:"Sky club",detail:"Cosmo + Supernova + 2,500 gems",cents:1999,once:!0,gear:["whale","orbit"],gems:2500},...Object.fromEntries([[100,99],[600,499],[1400,999],[3500,1999]].map(([n,e])=>["gems"+n,{name:n+" gems",detail:"Spend on gear in the shop",gems:n,cents:e}]))},Kf=["Beach","Tropical","Storm","Celestial"],Pr=[1,4,10,18],Xn=(n=Date.now())=>new Date(n).toISOString().slice(0,10),Ou=n=>Number(n.replaceAll("-","")),Cs=n=>n.slice(0,7);function $f(n=0){return{coins:100,gems:0,keys:1,owned:[],gear:{},xp:0,petXP:{},wins:{classic:n,boosted:0},scores:[],paid:[],day:"",missions:[],landings:0,runs:0,stage:0,month:"",stars:0,revives:1,selected:"",version:1}}function Ft(n,e="Invalid action"){if(!n)throw Error(e)}function Jf(n,e){n.owned.includes(e)||n.owned.push(e)}function Qf(n,e){let t={coins:0,gems:0};for(let i of Ji[e].gear||[])if(n.owned.includes(i)){let s=St[i];t[s.currency]+=s.cost}return t}function Wl(n,e){return Object.values(St).filter(t=>t.slot!=="boost"&&t.tier===e+1&&!n.owned.includes(t.id))}function Bu(n,e,t=Math.random){if(e.type==="chest"){let s=e.index;Ft(Number.isInteger(s)&&n.keys>=Pr[s],"Earn more keys in Classic");let r=Wl(n,s);Ft(r.length,"Collection complete");let a=r[Math.floor(t()*r.length)];return n.keys-=Pr[s],Jf(n,a.id),a.id}if(e.type==="clear"){n.selected="";return}if(e.type==="revive"){n.revives?n.revives--:(Ft(n.coins>=75,"Need 75 coins"),n.coins-=75);return}Ft(e.type==="item"&&Object.hasOwn(St,e.id));let i=St[e.id];if(i.slot==="boost"){Ft(n.selected===i.id||n.coins>=i.cost,"Earn more coins"),n.selected=n.selected===i.id?"":i.id;return}n.owned.includes(i.id)?n.gear[i.slot]===i.id?delete n.gear[i.slot]:n.gear[i.slot]=i.id:(Ft(n[i.currency]>=i.cost,"Earn more "+i.currency),n[i.currency]-=i.cost,Jf(n,i.id),n.gear[i.slot]=i.id)}function em(n,e=!1){let t=e?"":n.selected;t&&(Ft(n.coins>=St[t].cost,"Choose another boost"),n.coins-=St[t].cost,n.selected="");let i=n.gear.pet;return{boost:t,pet:i,level:Math.min(5,Math.floor((n.petXP[i]||0)/50)),twice:n.paid.includes("twice")}}var tm=["Pick up 5 coins","Survive 5 seconds","Survive 2s on the daily course"];function im(n,e,t=Xn()){let{seed:i,time:s,boosted:r,earned:a,count:o,stage:l,pet:c}=e,h=r?"boosted":"classic",u={...n},d=s>n.wins[h];d&&(n.wins[h]=s),n.scores=[...n.scores,{seed:i,time:s,board:h,day:t}].sort((v,y)=>y.time-v.time).slice(0,200),n.coins+=a+(!e.prior&&s>=2&&o?3:0),n.runs++,n.stage=Math.max(l,n.stage);let p=5+o+Math.floor(s-(e.prior||0));c&&(n.petXP[c]=(n.petXP[c]||0)+o);let m=Math.floor(n.xp/100);n.xp+=p,n.gems+=10*(Math.floor(n.xp/100)-m),n.day!==t&&(n.day=t,n.missions=[],n.landings=0),n.month!==Cs(t)&&(n.month=Cs(t),n.stars=0);let x=()=>Math.min(10,Math.floor(n.stars/40)),f=x();if(n.stars+=p,n.coins+=25*(x()-f),n.paid.includes("pass"+n.month)&&(n.gems+=75*(x()-f)),!r){[(e.baseCount??o)>=5,s>=5,i===Ou(t)&&s>=2].forEach((_,M)=>{_&&!n.missions.includes(M)&&(n.missions.push(M),n.keys++,n.coins+=10,n.gems+=5)});let y=n.landings||0,g=Math.min(3-y,l);n.keys+=g,n.landings=y+g}return{board:h,record:d,coins:n.coins-u.coins,gems:n.gems-u.gems,keys:n.keys-u.keys}}function _v(){let e=mt(44),t=new Uint8Array(512*512*4),i=new Float32Array(512*512);for(let r=8;r<=256;r*=2){let a=Float32Array.from({length:r*r},e),o=(l,c)=>a[c%r*r+l%r];for(let l=0;l<512;l++)for(let c=0;c<512;c++){let h=c*r/512,u=l*r/512,d=h|0,p=u|0,m=h-d,x=u-p;m*=m*(3-2*m),x*=x*(3-2*x),i[l*512+c]+=((o(d,p)*(1-m)+o(d+1,p)*m)*(1-x)+(o(d,p+1)*(1-m)+o(d+1,p+1)*m)*x)*.4*(8/r)**.62}}for(let r=0;r<i.length;r++)t[r*4]=i[r]*255,t[r*4+1]=128+1200*(i[r]-i[(r+1)%i.length]),t[r*4+2]=128+1200*(i[r]-i[(r+512)%i.length]),t[r*4+3]=255;let s=new cr(t,512,512);return s.wrapS=s.wrapT=er,s.generateMipmaps=!0,s.magFilter=mi,s.minFilter=xn,s.needsUpdate=!0,s}var Xl=`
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
}`;function nm(n){let e=new ms().load("assets/coast.png");e.wrapS=e.wrapT=ir;let t={coast:{value:e},noiseTex:{value:_v()},clock:{value:0},wash:{value:0},rescue:{value:0},bodyPoint:{value:new R(0,9999,0)},dream:{value:0},theme:{value:0}},i=new Qe(new ei(600,48,32),new lt({side:Jt,depthWrite:!1,uniforms:t,vertexShader:`varying vec3 dir;
      void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:Xl+"varying vec3 dir;void main(){gl_FragColor=vec4(sky(normalize(dir)),1.);}"}));i.renderOrder=-10,n.add(i);let s=new lt({side:Mt,uniforms:t,vertexShader:`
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
    }`,fragmentShader:Xl+`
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
    }`});return{uniforms:t,dome:i,pipe:s}}function sm(n,e=!1){return new lt({uniforms:n,defines:e?{NO_SHADOW:1}:{},vertexShader:`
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
 }`,fragmentShader:Xl+`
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
 }`})}var _n=84,Mv=[2713470,5343642,2187904,5410718,3166576,4496554,7575464],bv=[16052193,15263964,13291474,14537924,15134193],Sv=[15921906,2109506,7543841,14538956,16759588,3165562,3882048],ku=R,wv=[new Lt,new Zt(.5,.5,1,12),new ei(.5,7,5)],Rs=14868178,jl=class{constructor(e,t,i=!0){this.index=t,this.solids=[],this.batches=[[],[],[]];let s=mt((e^Math.imul(2654435761,t))>>>0),r=-t*_n,a=mt(e^188979881),o=(a()-.5)*42,l=(a()-.5)*_n,c=m=>m[Math.floor(s()*m.length)],h=(m,x,f,v,y,g,_,M=0,b=0,T="",P=0,w=0,A=0)=>{m+=o,f+=l,this.batches[P].push({x:m,y:x,z:f,w:v,h:y,d:g,c:_,kind:M,variant:b,angle:w,tilt:A}),T&&this.solids.push({x:m,z:f,rx:v*.5,rz:g*.5,top:x+y*.5,shape:P,kind:T})},u=(m,x,f,v,y,g,_=!1)=>{let M=1+Math.floor(s()*3),b=c(Mv),T=c(bv),P=s(),w=_?1:0,A=y>93&&s()<.69?3:1;for(let N=0;N<A;N++){let D=N*y/A,G=(N+1)*y/A;if(h(m,(D+G)*.5,x,f,G-D,v,b,M,P,"roof",w),h(m,G-.28,x,f+.48,.65,v+.48,T,0,0,"roof",w),g&&!_)for(let U of[-1,1]){for(let V of[-1,1])h(m+U*(f*.5-.19),(G+D)*.5,x+V*(v*.5-.19),.75,G-D,.75,T);y>42&&h(m+U*f*.5,(G+D)*.5,x,.58,G-D,1.6,T)}if(g&&y>32&&P>.49)for(let U=D+3.3;U<G-.5;U+=6.6)h(m,U,x,f+.78,.31,v+.78,T,0,0,"",w);N+1<A&&(f*=.85,v*=.84)}if(h(m,y+.08,x,f,.12,v,11974839,6,0,"roof",w),y>88&&P>.37&&(h(m,y+2.3,x,f*.78,4.5,v*.78,11057343,9,0,"crown",w),h(m,y+4.6,x,f*.8,.23,v*.8,T,0,0,"crown",w),h(m+f*.24,y+11.1,x-v*.25,.28,20,.28,15854310)),g){if(!_)for(let N of[-1,1])h(m+N*f*.5,y+.39,x,.19,.82,v,Rs,0,0,"parapet"),h(m,y+.39,x+N*v*.5,f,.82,.19,Rs,0,0,"parapet");if(P>.28&&P<.45&&!_&&f>14){h(m,y+.14,x,f*.91,.22,v*.9,7701851,8,0,"terrace");for(let N=-1;N<=1;N++)for(let D=-1;D<=1;D++){let G=m+f*.24*D,U=x+v*.24*N;h(G,y+.73,U,f*.224,.13,v*.175,2308166,0,0,"solar panel",0,0,.16),h(G,y+.74,U,.065,.17,v*.176,12895935,0,0,"",0,0,.16)}}else if(P<.26&&!_&&y<90){h(m,y+.23,x,f*.79,.25,v*.51,15724e3,0,0,"pool surround"),h(m,y+.37,x,f*.73,.06,v*.44,498618,12,0,"pool");for(let N of[-1,1])for(let D=-1;D<=1;D++)h(m+D*f*.23,y+.38,x+N*v*.34,1.85,.33,.79,16446169,0,0,"lounger")}else if(P>.79&&f>13){let N=Math.min(f,v)*.85;h(m,y+.2,x,N,.16,N,5398111,10,0,"helipad")}else{h(m-f*.2,y+1.49,x-v*.2,f*.28,2.87,v*.31,T,9,0,"plant room");for(let N=0;N<4;N++){let D=m+f*.26,G=x+v*(N*.135-.26);h(D,y+.71,G,2.65,1.16,1.6,12041664,9,0,"vent"),h(D,y+1.31,G,2.29,.072,1.21,3822178,0,0,"vent")}}y>92&&(h(m,y+2.55,x,f*.44,5,v*.5,12438735,9,0,"spire",w),h(m,y+9,x,.4,18,.4,Rs),h(m,y+20,x,.13,11,.13,11318466))}},d=(m,x,f)=>{let v=f*6.7;h(m,v*.5,x,.29,v,.29,9139288,9,0,"",1);for(let y=0;y<9;y++){let g=y*2.4+m,_=f*(.9+y*.092);h(m+Math.sin(g)*_,v+.69-y*.18,x+Math.cos(g)*_,.78*f,.32,_*2.42,[6324534,4288314,6655282,3367735][y%4],8,0,"",2,g,(y-3)*.135)}},p=(m,x)=>{let f=c(Sv);h(m,.56,x,1.92,.77,4.48,f,11,0,"car"),h(m,1.17,x,1.65,.55,2.56,2112075,11,0,"car"),h(m,1.47,x,1.61,.12,2.17,f,11,0,"car");for(let v of[-1,1]){h(m+v*.59,.71,x+2.25,.56,.17,.089,12787221);for(let y of[-1,1])h(m+v*.92,.33,x+y*1.38,.19,.71,.71,1844266)}};h(0,-3.05,r,144,6,_n,10593439,6,0,"foundation"),h(0,-.16,r,144,.32,14,5068121,4,1,"cross street");for(let m of[-1,1]){let x=r+m*24.5;h(0,-.16,x,16,.32,35,5002589,4,0,"boulevard"),h(40,.015,x,64,.35,35,13816004,5,0,"pavement"),h(-40,.015,x,64,.35,35,14539471,5,0,"pavement");for(let f of[-1,1]){let v=s()<.26,y=10+s()**1.47*72;if(v){if(h(f*27,.21,x,27,.18,24,7971404,8,0,"garden"),h(f*27,.31,x,28,.08,3.2,Rs,5,0,"garden path"),i)for(let g=0;g<8;g++){let _=f*(16+g%4*7),M=x+(g<4?1:-1)*7;d(_,M,.82),h(_,.74,M,3.6,1.04,3.6,4746294,8,0,"hedge",2)}}else u(f*(25+s()*4),x,17+s()*9,17+s()*8,y,i);if(u(f*56,x,17+s()*6,19+s()*8,18+s()**2*86,i,s()>.67),i){for(let g=-1;g<2;g++)d(f*10.1,x+g*10.4,.75+.48*s()),s()>.44&&p(f*6.45,x+g*9.33);h(f*8.46,4.6,x+6,.16,9,.16,4611686),h(f*7.46,9.08,x+6,2.3,.18,.28,5464684),h(f*6.2,9.04,x+6,1.05,.27,.58,10265511),h(f*32,.66,x+m*13.7,32,.94,1.22,5075240,8,0,"hedge")}else for(let g=-1;g<2;g++)s(),s()>.44&&s()}}for(let m of[-1,1]){let x=m*(110+Math.floor(1.85+1.7*Math.sin(t*.6+m))*14),f=Math.abs(x)-72;if(t%3===0){h((72+f/2)*m,-.51,r,f,1,13,6845049,4,1,"bridge");for(let y of[-1,1]){h((72+f/2)*m,.32,r+y*6.4,f,.75,.25,Rs);for(let g of[.22,.78]){let _=m*(72+g*f);h(_,4.2,r+y*6.28,.83,9.3,.85,15920864),h(_,-2,r+y*5,2.2,3,2.2,11906466);for(let M of[-1,1]){let b=f*(M===y?.2:.16);h(_+M*b*.5,4.45,r+y*6.22,.12,Math.hypot(8.25,b),.12,Rs,0,0,"",0,Math.PI/2,-Math.atan2(M*b,8.25))}}}}if(!i)for(let y=0;y<15;y++)s();if(i)for(let y=0;y<7;y++){let g=r+(y-3)*11;h(m*69,.3,g,4.1,.31,9.4,6719559,8),d(m*69,g,.7+.39*s()),y%2===0&&h(m*74,-.93,g,8.8,.74,1.55,11834487)}if(i)for(let y=0;y<4;y++){let g=m*(85+(f-20)*s()),_=r+(y<2?-1:1)*(14+s()*22);h(g,-1.8,_,3.3,1.56,8.65,15986663),h(g,-.5,_,2.96,1.14,4.69,2838118),h(g,.16,_,3,.3,5,Rs)}if(h(x+m*485,-3.5,r,970,7,_n,12762032,5,0,"quay"),h(x+m*9,.05,r,10,.12,_n,4671819,4,0,"quayside road"),i)for(let y=-4;y<=4;y++)d(x+m*2,r+y*9,1.12);for(let y=0;y<10;y++){let g=x+m*(36+y*91);h(g,-.21,r,82,.53,15,6779513,4,1);for(let _=0;_<2;_++){let M=.5+.5*Math.sin(t*.52+y*1.85+m*1.4),b=y===0?46+(60+M*95)*s():13+(53+M*214)*s()**1.53,T=24+s()*18;u(g+s()*25-12,r+(_?1:-1)*22,T,20+s()*14,b,y<2&&i,y<3&&s()>.68)}}}}bake(e){let t=new rt,i=new wt,s=new xe;return this.batches.forEach((r,a)=>{if(!r.length)return;let o=wv[a].clone(),l=new dn(o,e,r.length),c=new Float32Array(r.length*2);r.forEach((h,u)=>{i.position.set(h.x,h.y,h.z),i.scale.set(h.w,h.h,h.d),i.rotation.set(h.tilt,h.angle,0,"YXZ"),i.updateMatrix(),l.setMatrixAt(u,i.matrix),l.setColorAt(u,s.setHex(h.c).convertLinearToSRGB()),c[2*u]=h.kind,c[2*u+1]=h.variant}),o.setAttribute("finish",new Pi(c,2)),t.add(l)}),this.batches=null,this.group=t,t}};function ql(n,e,t){let i=n.track,s=_e((n.s-i.s)/i.length,0,1),r=i.y-(i.length*Kt+i.drop)*s-(395+(i.i?0:Math.max(0,i.drop-144)*(1-s)))-Math.max(0,n.s-i.end)*(n.list[1].fall/n.list[1].gap+Kt);if(t==null||n.s<e)return r;let a=_e(n.s-(e??0),0,n.cityLevel==null?1/0:1.25);return t+(r-t)*(1-Math.exp(-a/28))}var Ir=class{constructor(e,t,i,s=!1){if(this.compact=s,this.root=new rt,this.rows=new Map,this.datum=-225,!e)return;this.scene=e,e.add(this.root),this.renderer=i,this.uniforms=t;let r=innerWidth<650?1024:2048;s||(this.map=new Qt(r,r,{depthTexture:new hs(r,r)})),this.sun=new mn(-185,185,185,-185,1,810),this.depth=new fr,this.sunPass=new ci,this.sunPass.overrideMaterial=this.depth,Object.assign(t,{shadowDepth:{value:this.map?.depthTexture??null},sunMatrix:{value:new Te},texel:{value:new ee(1/r,1/r)},datum:{value:this.datum},impact:{value:new ku(0,1e4,0)}}),this.material=sm(t,s);let a=new dn(new Lt,this.material,1);a.setMatrixAt(0,new Te().makeScale(3200,.1,3400)),a.setColorAt(0,new xe(42177).convertLinearToSRGB()),a.geometry.setAttribute("finish",new Pi(new Float32Array([7,0]),2)),this.water=a,e.add(a)}simplify(){this.material.dispose(),this.material=new ps({color:11977680}),this.root.traverse(e=>{e.isMesh&&(e.material=this.material)}),this.water.material=this.material,this.map?.dispose(),this.map=null}rebuildShadow(e){let t=new ku(0,26,-e*_n-28);this.sun.position.copy(t).addScaledVector(new ku(-.62,.91,-.38),355),this.sun.lookAt(t),this.sun.updateMatrixWorld(),this.uniforms.sunMatrix.value.multiplyMatrices(this.sun.projectionMatrix,this.sun.matrixWorldInverse),this.sunPass.add(this.root),this.root.position.y=0;let i=this.renderer.getRenderTarget();this.renderer.setRenderTarget(this.map),this.renderer.clear(),this.renderer.render(this.sunPass,this.sun),this.renderer.setRenderTarget(i),this.scene.add(this.root)}update(e){if(e.dead)return;let t=e.travel??e.s,i=Math.round(t/_n);this.datum=e.cityLevel??ql(e,this.lastS,this.seed===e.seed?this.datum:null),this.lastS=e.s;let s=this.compact?4:6,r=this.compact?9:15,a=this.compact?3:5;if(i!==this.index||this.seed!==e.seed){for(let[o,l]of this.rows)(o<i-s||o>i+r||this.seed!==e.seed||!l.rich&&Math.abs(i-o)<=a)&&(l.group&&(this.root.remove(l.group),l.group.children.forEach(c=>{c.geometry.dispose(),c.dispose()})),this.rows.delete(o));this.seed=e.seed,this.index=i;for(let o=i-s;o<=i+r;o++){if(this.rows.has(o))continue;let l=Math.abs(o-i)<=a,c=new jl(this.seed,o,l);c.rich=l,this.material&&this.root.add(c.bake(this.material)),this.rows.set(o,c)}this.map&&this.rebuildShadow(i)}this.renderer&&(this.root.position.y=this.datum,this.water.position.set(0,this.datum-2,-t),this.uniforms.datum.value=this.datum,this.uniforms.impact.value.set(0,1e4,0))}recoverySurface(e){let t=Math.round(e.travel/_n);if(this.index!==t||this.seed!==e.seed){this.seed!==e.seed&&this.rows.clear(),this.index=t,this.seed=e.seed;for(let i of this.rows.keys())Math.abs(i-t)>1&&this.rows.delete(i);for(let i=t-1;i<=t+1;i++)this.rows.has(i)||this.rows.set(i,{solids:new jl(e.seed,i,!0).solids})}return this.datum=e.cityLevel,this.surface(e.x,-e.travel)}surface(e,t,i=1/0){let s=Math.round(-t/_n),r=-2+.05,a="bay";for(let o=s-1;o<=s+1;o++)for(let l of this.rows.get(o)?.solids||[])if(l.top+this.datum<=i&&l.top>r&&Math.abs(l.x-e)<=l.rx&&Math.abs(l.z-t)<=l.rz){if(l.shape){let c=(l.x-e)/l.rx,h=(l.z-t)/l.rz;if(c*c+h*h>1)continue}r=l.top,a=l.kind}return{y:r+this.datum,kind:a}}};var rm={dash:[0,.035,0],bow:[0,.18,.28,.18,0],wave:[0,.22,.14,-.14,-.22,0],sweep:[-.32,-.16,0,.16,.32],bank:[.08,.24,.42,.57,.7],single:[.16],jewel:[.68]},Tv=["dash","dash","bow","wave"],Ev=["dash","bow","wave","sweep","bank","bank","single","jewel"],Gu=3;function am(n,e=!1){let t=n.track,i=[],s=st(t.i+.5);for(let r of t.lanes){let a=mt(t.seed^Math.imul(r+2,2135587861)),o=(Fi(t,r)-t.s+(t.routes[r]?.arc||0))/s-.25,l=(t.i?1.5:.56)+.22*a(),c,h=Wn(t,r),u=1,d,p=(m,x,f,v,y=0)=>{let g=Vl(t,r,m*s);if(y){let A=(m-d.time)*s;for(g=d.s;u<h.length;){let N=h[u-1],D=h[u],G=Math.hypot(D.x-N.x,D.y-N.y,D.forward-N.forward),U=G*(D.s-g)/(D.s-N.s);if(A<=U){g+=A*(D.s-N.s)/G;break}A-=U,g=D.s,u++}g=Math.min(g,Vl(t,r,m*s))}for(;u<h.length-1&&h[u].s<g;)u++;let _=h[u-1],M=h[u],b=Math.hypot(M.x-_.x,M.y-_.y,M.forward-_.forward)/(M.s-_.s);d={s:g,time:m};let T=et(t,g,r),P=T.r*x,w=gt(T,P,.98+zl(P,T.r));i.push({...w,lane:r,s:g,offset:P,value:f,line:v,step:y,metric:b})};for(;l<o;){let m=!c&&!t.i,x=m?Tv:Ev.filter(P=>P!==c),f=x[Math.floor(a()*x.length)],v=.18+.07*a();l+v*(rm[f].length-1)>o&&(f=l+2*v<=o?"dash":"single");let y=rm[f],g=y.length,_=(a()<.5?-1:1)*(.9+.16*a())*(m?.64:1),M=g>1?{shape:f,size:g,hits:0}:null;for(let P=0;P<g;P++){let w=m&&P===0?0:_*y[P],A=f==="jewel"||f==="bank"&&P===g-1,N=m?.19+P*.52/(g-1):l+P*v;p(N,w,A?5:1,M,P)}let b=l+(g-1)*v,T=1.75+1.4*a();e&&b+.5*T<o&&p(b+.5*T,-.08*_,5,null),l=b+T,c=f}}return i.concat(om(n))}function om(n){let e=n.track,t=[],i=n.list[1],s=st(i.i),r=mt(e.seed^1093305795),a=Fi(e,n.lane),o=i.s-a,l=o*(.8+.16*r()),c=l/s,h=et(e,a,n.lane);for(let u of i.lanes){let d=o+i.mouths[u].hit,p=et(i,i.s+i.mouths[u].hit,u);t.push({s:a+l,forward:h.forward+l,x:h.x+(p.x-h.x)*l/d,y:h.y+(e.exits[n.lane].lift-Kt*s)*c-.5*Xe*c*c+1,air:!0,value:25})}return t}function zu(n,e,t){for(;n.track.i<e;)n.list.shift(),n.track=n.list[0],n.extend();let i=n.track;i.lanes.includes(t)||(t=i.lanes[0]);let s=i.s+(e?i.mouths[t].hit+.08*st(e):0),r=et(i,s,t);Object.assign(n,{s,lane:t,x:r.x,y:r.y,travel:r.forward,heading:r.heading,yaw:r.heading,pitch:r.pitch-.1,v:st(e),vx:0,vy:0,offset:0,air:!1,flight:!1,dead:"",crossing:null,recovery:null,rescueView:0,slam:null,cityLevel:void 0,waterSpeed:st(e),airForward:st(e),freeAfter:0,surfacePitch:r.pitch,budget:0,roll:0,invert:0,twist:0,impact:0,outside:0,airTime:0,clearance:0})}var Pa=class{constructor(e,t={},i=()=>{}){if(this.options=t,this.notify=i,this.r=new As(e,s=>{s!=="death"&&i(s)}),this.tape=[],this.lines=this.baseCount=this.count=this.combo=this.earned=this.raw=0,this.blocked=-1,this.bubble=t.boost==="bubble",t.resume){let{stage:s,lane:r,time:a,s:o}=t.resume;zu(this.r,s,r),this.r.elapsed=this.r.time=a,this.blocked=o}else t.boost==="skip"&&zu(this.r,1,0);this.coins=am(this.r,t.boost==="luck")}get boosted(){return!!(this.options.boost||this.options.resume)}get rate(){return this.r.air&&this.options.boost==="slow"?.55:1}tick(e,t){let i=this.r;if(i.dead)return;let s=Math.round(e*127),r=Math.round(t*127);this.tape.push((s+127)*256+r+127),i.steer=s/127,i.thrust=r/127;let a=i.track,o=i.lane,l=i.s,c=i.air,h=i.x,u=i.y,d=i.offset;if(i.cityLevel??=ql(i),i.advance(1/120),i.dead||(i.cityLevel=ql(i,l,i.cityLevel),i.recovery&&(this.city??=new Ir,i.y<=this.city.recoverySurface(i).y+1.3&&i.die(i.recovery.reason))),i.dead){this.bubble?(this.bubble=!1,this.blocked=i.s,zu(i,a.i,i.lane),this.notify("rescue")):this.notify("death");return}if(a!==i.track?this.coins=am(i,this.options.boost==="luck"):o!==i.lane&&!i.flight&&(this.coins=this.coins.filter(g=>!g.air).concat(om(i))),i.s<=this.blocked)return;let{pet:p,boost:m,twice:x,level:f=0}=this.options,v=p==="turtle"||p==="whale",y=m==="magnet"&&i.elapsed<30;for(let g of this.coins){if(g.done||g.s<=this.blocked)continue;let _=(g.s-i.s)*(g.metric??1),M=a===i.track&&l<=g.s&&g.s<=i.s&&(g.air?i.flight:!c);if(_>1.1)continue;if(_<-.8&&!M){g.lane===i.lane&&(this.combo=0),g.done=!0;continue}if(g.air?!i.flight:i.air||g.lane!==i.lane)continue;let b=M&&i.s>l?(i.s-g.s)/(i.s-l):0,T=g.air?Math.hypot(i.x+b*(h-i.x)-g.x,i.y+b*(u-i.y)+1-g.y):Math.abs(i.offset+b*(d-i.offset)-g.offset);if(T>(y?5:g.air?p==="axolotl"?6:2.2:v?1.95:1.18))continue;if(g.done=!0,g.air)for(let D of this.coins)D.air&&Math.abs(g.s-D.s)<4&&(D.done=!0);T<=(g.air?2.2:1.18)&&this.baseCount++,this.count++;let P=({duck:5,penguin:10,dragon:25,whale:25}[p]||0)+2*f,w=!!g.line&&++g.line.hits===g.line.size;w&&this.lines++,this.raw+=g.value*(++this.combo>=5?2:1)+(w?Gu:0);let A=this.earned;this.earned=Math.ceil(this.raw*(100+P)/100)*(x?2:1)*(m==="double"?2:1);let N=this.earned-A;g.line&&(g.line.credited=(g.line.credited||0)+N),this.notify("coin",g,N,w)}}result(){let{elapsed:e,seed:t,s:i,lane:s,track:r}=this.r;return{time:e,seed:t,s:i,lane:s,prior:this.options.resume?.time||0,baseCount:this.baseCount,stage:r.i,earned:this.earned,count:this.count,lines:this.lines,boosted:this.boosted,pet:this.options.pet}}};var Ps=2*Math.PI,Oi=R,Vu={1:0,5:1,25:2},Av=[.46,.5,.57],Cv=[[0,.085,0,.83,.16],[.67,.085,0,1,.22],[.697,.085,0,.82,.25],[.72,.076,0,.58,.32],[.737,.095,1,1,.92],[.751,.099,1,1,.92],[.767,.078,0,.51,.45],[.787,.078,0,.48,.35],[.817,.136,1,.77,.83],[.85,.157,1,1,.88],[.928,.157,1,1,.85],[.972,.14,1,1,.91],[1,.102,1,.93,1]],Rv=[[0,.09,0,1,.2],[.74,.09,0,.83,.3],[.83,.15,1,1,.75],[.94,.15,1,1,.75],[1,.1,1,.9,.9]];function Pv(n=!0){let e=[],t=[],i=[],s=[];function r(d,p,m,x,f){return e.push(...d),t.push(...p),i.push(m,x,f),e.length/3-1}function a(d,p,m,x){x===1?s.push(d,p,m):s.push(d,m,p)}let o=n?64:20,l=Array.from({length:o},(d,p)=>[Math.cos(p*Ps/o),Math.sin(p*Ps/o)]),c=n?Cv:Rv;for(let d of[1,-1]){let p=function(x,f,v){let y=x*Math.PI/5,g=(x%2?.535:1)*f;return new Oi(-Math.sin(y)*g,Math.cos(y)*g,d*v)},m=function(x,f,v,y,g,_){let M=new Oi().crossVectors(f.clone().sub(x),v.clone().sub(x)).normalize().multiplyScalar(d).toArray(),b=r(x.toArray(),M,y,g,_);r(f.toArray(),M,y,g,_),r(v.toArray(),M,y,g,_),a(b,b+1,b+2,d)};for(let x=1;x<c.length;x++){let f=c[x-1],v=c[x],y=Math.atan2(f[1]-v[1],v[0]-f[0]),g=e.length/3;for(let _ of[f,v]){let[M,b,T,P,w]=_,A=y+(T===0&&y===0?-.09*M:0);for(let[N,D]of l)r([M*N,M*D,b*d],[N*Math.sin(A),D*Math.sin(A),d*Math.cos(A)],T,P,w)}for(let _=0;_<o;_++){let M=g+_,b=g+(_+1)%o;a(M,M+o,b+o,d),f[0]&&a(M,b+o,b,d)}}for(let x=0;x<10;x++){let f=n?[[.68,.086,0,.43,.1],[.64,.093,1,.66,.64],[.6,.155,1,1,.95],[.532,.18,2,1,.72]]:[[.68,.094,0,.47,.2],[.55,.16,2,1,.8]];for(let g=0;g<f.length-1;g++){let[_,M,b,T,P]=f[g],[w,A]=f[g+1],N=p(x,_,M),D=p(x+1,_,M),G=p(x+1,w,A),U=p(x,w,A);m(N,D,G,b,T,P),m(N,G,U,b,T,P)}let[v,y]=f.at(-1);m(p(x,v,y),p(x+1,v,y),new Oi(0,0,d*.264),2,1,.57)}}let h=n?192:o;for(let d=0;d<h;d++){let p=(g,_)=>{let M=n&&g%4<2?.963:1;return new Oi(Math.cos(g*Ps/h)*M,Math.sin(g*Ps/h)*M,_)},m=p(d,-.104),x=p(d+1,-.104),f=new Oi(x.y-m.y,m.x-x.x,0).normalize().toArray(),v=n&&d%4===0?.57:.94,y=r(m.toArray(),f,1,v,.82);for(let g of[x,p(d+1,.104),p(d,.104)])r(g.toArray(),f,1,v,.82);if(a(y,y+1,y+2,1),a(y,y+2,y+3,1),n&&d%4!==2)for(let g of[1,-1]){let _=[0,0,-g],M=e.length/3;for(let b of[d,d+1]){let T=p(b,g*.102);r(T.toArray(),_,1,.72,.7),r([Math.cos(b*Ps/h),Math.sin(b*Ps/h),g*.102],_,1,.72,.7)}d%4<2&&a(M,M+1,M+3,-g),(d+1)%4<2&&a(M,M+3,M+2,-g)}}let u=new qe;return u.setAttribute("position",new ye(e,3)),u.setAttribute("normal",new ye(t,3)),u.setAttribute("finish",new ye(i,3)),u.setIndex(s),u.computeBoundingSphere(),u}function Yl(n,e){let t=Pv(n);t.setAttribute("tier",new Pi(new Float32Array(e),1));let i=new dn(t,new lt({vertexShader:`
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
    }`}),e);return i.instanceMatrix.setUsage(Al),i.frustumCulled=!1,i.count=0,i}function Hu(n,e,t){let i=n.count++;n.setMatrixAt(i,e),n.geometry.attributes.tier.setX(i,Vu[t])}function Is(n){n.count&&(n.instanceMatrix.needsUpdate=!0,n.geometry.attributes.tier&&(n.geometry.attributes.tier.needsUpdate=!0))}var jn=n=>new Oi(n.x,n.y,-n.forward),Ia=Te;function Iv(n,e){if(e.air)return{center:jn(e),basis:new Ia().makeRotationX(-.54)};let t=et(n,e.s,e.lane),i=p=>jn(gt(et(n,e.s+p,e.lane),e.offset)),s=i(-.05).sub(i(.05)).normalize(),r=jn(gt(t,1,0)).sub(jn(gt(t,0,0))),a=new Oi().crossVectors(s,r).normalize(),o=new Ia().makeBasis(new Oi().crossVectors(a,s),a,s),l=jn(gt(t,e.offset)),c=jn(gt(t,e.offset+.02)).sub(jn(gt(t,e.offset-.02))),h=new Oi().crossVectors(s,c).normalize(),u=new Ia().makeBasis(new Oi().crossVectors(h,s),s.clone().negate(),h);u.setPosition(l.clone().addScaledVector(h,.09));let d=e.line?.29*Math.sin(Math.PI*e.step/(e.line.size-1)):0;return{center:l.addScaledVector(a,.98+d),basis:o,shadow:u}}function Wu(n,e,t,i=!1){let s=new dn(new Ii(2,2),new lt({vertexShader:e,fragmentShader:t,transparent:!0,depthWrite:!1,depthTest:!i}),n);return s.count=0,s.instanceMatrix.setUsage(Al),s.frustumCulled=!1,s.renderOrder=i?100:4,s}function Lv(){return Wu(256,`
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
    }`)}function Dv(){return Wu(64,`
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
  }`)}function Uv(){let n=Wu(36,`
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
    }`,!0);return n.geometry.setAttribute("flare",new Pi(new Float32Array(144),4)),n}var lm=[[1,.68,.04],[.11,.91,1],[1,.45,.92]],Zl=class{constructor(e,t){this.near=Yl(!0,64),this.far=Yl(!1,256),this.shade=Dv(),this.glints=Lv(),this.dot=new Oi,this.sparks=Uv(),this.frames=new WeakMap,this.events=[],this.matrix=new Ia,this.spin=new Ia,e.add(this.near,this.far,this.shade,this.glints),t.add(this.sparks),this.reduced=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches}pickup(e,t,i){let r=(this.frames.get(e)?.center.clone()||jn(e)).project(t),a=Cl.clamp(r.x,-.76,.76),o=Cl.clamp(r.y,-.62,.62);this.events.push({x:a,y:o,t:i,tier:Vu[e.value],scale:e.line?e.line.hits===e.line.size?1.16:.68:1}),this.events.length>4&&this.events.shift()}flash(e,t){let i=this.sparks,s=i.geometry.attributes.flare;for(i.count=0;this.events.length&&e-this.events[0].t>.43;)this.events.shift();for(let r of this.events){let a=(e-r.t)/.43,o=1-(1-a)**3,l=Math.min(1,t*1.55)*(1+r.tier*.13)*r.scale,c=(u,d,p,m,x,f)=>{let v=p*Math.cos(m),y=p*Math.sin(m),g=this.matrix.set(v/t,-y/t,0,u,y,v,0,d,0,0,1,0,0,0,0,1);s.setXYZW(i.count,...f,x),i.setMatrixAt(i.count++,g)},h=lm[r.tier];if(a<.65&&c(r.x,r.y,l*(this.reduced?.18:.09+.32*o),0,-(1-a/.65),h),!this.reduced)for(let u=0;u<8;u++){let d=u*Ps/8+r.t*3.7,p=l*(.045+(.26+.14*Math.cos(17*u))*o),m=l*(.062+.03*Math.sin(u*8))*(1-a*a);c(r.x+Math.cos(d)*p/t,r.y+Math.sin(d)*p+.12*a-.22*a*a,m,d+a*1.6,1-a**3,r.tier===2?lm[u%3]:h)}}i.count&&(s.needsUpdate=!0),Is(i)}draw(e,t,i){let{near:s,far:r,shade:a,glints:o,matrix:l,spin:c}=this;if(s.count=r.count=a.count=o.count=0,!e){this.events.length=0,this.sparks.count=0;return}this.flash(i,t.aspect);let h;for(let u of e.coins){if(u.done||u.s<=e.blocked||u.s-e.r.s>145)continue;let d=this.frames.get(u);d||(d=Iv(e.r.track,u),this.frames.set(u,d));let p=d.center.distanceToSquared(t.position);if(u.line&&h?.line===u.line&&u.step===h.step+1&&p<1296){let y=this.frames.get(h).center;for(let g=1;g<=4;g++){let _=g/5,M=this.reduced?.135:.16+.055*Math.cos(6*i-g*1.25);this.dot.lerpVectors(y,d.center,_),l.makeScale(M,M,M).setPosition(this.dot),o.setMatrixAt(o.count++,l)}}h=u;let m=p<225?s:r,x=i*2.15+u.s*.133,f=x-.37*Math.sin(2*x),v=Av[Vu[u.value]];l.copy(d.basis).setPosition(d.center),l.multiply(c.makeTranslation(0,.045*Math.sin(i*3+u.s),0)),l.multiply(c.makeRotationY(f)),l.multiply(c.makeScale(v,v,v)),Hu(m,l,u.value),d.shadow&&p<900&&(l.copy(d.shadow).multiply(c.makeScale(.64,.46,1)),a.setMatrixAt(a.count++,l))}Is(s),Is(r),Is(a),Is(o)}};var Ki=R,cm=Math.PI*2,hm=new Ki(1,0,0),Kl=new ti({color:399403,roughness:.24,metalness:.45}),$l=new ti({color:16757258,roughness:.43}),Jl=new ti({color:16381926}),um=new va({color:14457472,specular:8873574,shininess:48}),Nv=new ei(1,14,10),Ql=new Ki(-.55,.77,.36).normalize(),Fv=`
varying vec3 n,p;
varying vec2 st;
void main(){
 n=normalMatrix*normal;
 vec4 eye=modelViewMatrix*vec4(position,1.);
 p=eye.xyz;st=uv;
 gl_Position=projectionMatrix*eye;
}`;function dm(n){return new lt({side:Mt,uniforms:{tint:{value:new xe(1,1,1)},light:{value:Ql}},vertexShader:Fv,defines:n?{FABRIC:1}:{},fragmentShader:`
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
 }`})}var Dr=dm(!1),pm=dm(!0);function tc(n){Ql.set(-.62,.91,-.38).normalize().applyQuaternion(n.quaternion.clone().invert()),Ql.y+=.32,Ql.normalize()}function Lr(n,e,t,i=0,s=0,r=0){let a=new Qe(e,t);return n.add(a),a.position.set(i,s,r),a}function ec(n,e,t,i,s,r,a,o){let l=Lr(n,Nv,e,t,i,s);return l.scale.set(r,a,o),l}function Xu(n,e,t=Dr,i=24){let s=new qe,r=new Tt(new Float32Array(e*i*3),3),a=new Tt(new Float32Array(e*i*2),2),o=[];for(let c=0;c<e;c++)for(let h=0;h<i;h++){let u=c*i+h,d=c*i+(h+1)%i;a.setXY(u,h/i,c/(e-1)),c&&o.push(u-i,u,d,d,d-i,u-i)}s.setAttribute("position",r),s.setAttribute("uv",a),s.setIndex(o);let l=Lr(n,s,t);return l.frustumCulled=!1,{ring(c,h,u,d,p,m,x){for(let f=0;f<i;f++){let v=cm*f/i,y=Math.cos(v),g=Math.sin(v),_=y*p,M=g*m+(x?x(y,g,v):0);r.setXYZ(c*i+f,h.x+_*u.x+M*d.x,h.y+_*u.y+M*d.y,h.z+_*u.z+M*d.z)}},finish(){r.needsUpdate=!0,s.computeVertexNormals()}}}function qn(n,e,t=1,i=Dr,s=20){let r=Xu(n,e.length,i,s),a=new Ki(0,0,1);e.forEach(([o,l,c,h=0,u=0],d)=>r.ring(d,new Ki(h*t,o,u),hm,a,l,c)),r.finish()}function Ov(n){let e=new rt;qn(e,[[-.092,.003,.01,0,-.028],[-.084,.026,.039,0,-.027],[-.067,.044,.061,0,-.017],[-.039,.051,.077,0,-.008],[-.014,.055,.084,0,-.002],[.008,.055,.085,0,0],[.027,.052,.079,.001,-.004],[.055,.048,.069,.002,-.007],[.084,.048,.054,.005,-.008],[.113,.054,.045,.004,-.014],[.148,.065,.041,0,-.024],[.17,.07,.038,-.003,-.026],[.188,.068,.033,-.005,-.027],[.207,.05,.023,-.012,-.027],[.213,.022,.012,-.023,-.026]],n);for(let t=0;t<5;t++){let i=new rt,s=[.0185,.014,.0125,.011,.01][t],r=[.071,.07,.062,.052,.044][t];i.position.set(n*[-.054,-.021,.006,.03,.05][t],.186-.003*t,-.023),i.rotation.z=n*(.026-t*.017),e.add(i),qn(i,[[0,s,s,0,0],[.28*r,s,s,0,.001],[.5*r,s*.87,s*.85,0,.003],[.72*r,s*.98,s*.93,0,.005],[.89*r,s*.86,s*.73,0,.006],[r,.001,.002,0,.007]],1,Dr,12),ec(i,um,0,.757*r,s*.9+.005,s*.61,.142*r,.0019).rotation.x=-.1}return e}function Bv(n){let e=new rt,t=[];qn(e,[[-.055,.012,.01],[-.033,.038,.029],[.003,.041,.03],[.028,.045,.032,-.002,0],[.055,.052,.031,-.004,-.001],[.083,.055,.026,-.002,-.003],[.102,.053,.022,0,-.002],[.115,.048,.019,0,-.003],[.124,.03,.014,-.009,-.002]],n);for(let i=0;i<5;i++){let s=i===4,r=new rt,a=new rt,o=[.013,.0133,.012,.0104,.016][i],l=[.105,.117,.108,.085,.095][i];r.position.set(n*[-.038,-.012,.014,.037,-.037][i],[.103,.107,.104,.094,.031][i],s?-.008:-.003),e.add(r),r.add(a),qn(r,[[0,o*1.2,o*1.22],[l*.13,o*1.08,o*1.08],[l*.37,o*.91,o*.96],[l*.52,o*.99,o],[l*.64,o*.76,o*.72],[l*.68,.001,.001]],1,Dr,12),a.position.y=l*.51,qn(a,[[-o*.5,o*.8,o*.77],[0,o*.97,o],[l*.13,o*.85,o*.86],[l*.28,o*.81,o*.86],[l*.4,o*.74,o*.77],[l*.48,o*.48,o*.53],[l*.5,.001,.001]],1,Dr,12),ec(a,um,0,l*.358,o*.78,o*.55,l*.096,.0015),t.push({joint:r,tip:a})}return e.userData.flex=(i,s)=>{t.forEach(({joint:r,tip:a},o)=>{r.rotation.z=n*(o===4?.81+s*.27:(1.5-o)*(.084+s*.165)),r.rotation.x=-(o===4?.27:.07)-i*(.43+.075*o),a.rotation.x=-.13-i*(o===4?.53:1.02)})},e}var kv=[[0,.162,.158],[.18,.151,.152],[.4,.134,.143],[.58,.118,.126],[.74,.107,.113],[.82,.102,.105],[.9,.099,.1],[.96,.101,.103],[1,.103,.102],[1.05,.098,.095],[1.1,.091,.089],[1.17,.091,.092],[1.26,.094,.102],[1.35,.092,.103],[1.44,.083,.094],[1.56,.067,.077],[1.69,.055,.064],[1.8,.046,.056],[1.88,.045,.054],[1.93,.048,.054],[1.98,.048,.05],[2.035,.036,.04],[2.065,.01,.015]],zv=[[0,.09,.086],[.28,.091,.092],[.58,.083,.085],[.8,.071,.078],[.94,.065,.067],[1,.063,.065],[1.1,.068,.068],[1.22,.074,.072],[1.33,.072,.07],[1.49,.063,.058],[1.63,.055,.049],[1.74,.048,.042],[1.86,.043,.035],[1.94,.042,.033],[2,.039,.03],[2.05,.018,.017]];function Gv(n,e){let t=new rt;if(n.add(t),e===1){qn(t,[[-.019,.049,.045],[-.017,.052,.046],[.017,.052,.046],[.019,.049,.045]],1,$l),qn(t,[[.009,.0524,.0465],[.012,.0524,.0465]],1,Jl);for(let i=-2;i<=2;i++)ec(t,Kl,.012*i,0,.046-.0012*i*i,.0024,.0024,.0013);ec(t,Jl,-.027,-.003,.04,.005,.005,.003)}else{qn(t,[[-.026,.048,.041],[-.021,.052,.046],[.021,.052,.046],[.026,.048,.041]],1,Kl);let i=new ti({color:6386309,metalness:.65,roughness:.29}),s=(r,a,o,l)=>{let c=Lr(t,new Zt(r,r,a,36),l,0,0,o);c.rotation.x=Math.PI/2};s(.033,.012,.047,i),s(.028,.004,.055,Kl);for(let r=0;r<12;r++){let a=cm*r/12;Lr(t,new Lt(.0016,.004,.0012),r%3?Jl:$l,Math.sin(a)*.023,Math.cos(a)*.023,.058).rotation.z=-a}Lr(t,new Lt(.002,.023,.001),Jl,.004,.006,.059).rotation.z=-.58,Lr(t,new Lt(.021,.0025,.001),$l,-.006,.004,.059).rotation.z=-.49}return t}function La(n,e,t){let i=t?kv:zv,s=Xu(n,i.length),r=t?Xu(n,13,pm):Gv(n,e),a=new Ki,o=new Ki,l=new Ki,c=new Ki,h=new Ki,u=new Ki,d=new Te,p=t?Ov(e):Bv(e);n.add(p);function m(x,f,v){h.subVectors(f,x).normalize(),u.subVectors(v,f).normalize();function y(g){let _=xi(_e((g-.78)/.44,0,1));a.lerpVectors(h,u,_).normalize(),o.copy(hm).addScaledVector(a,-a.x),o.lengthSq()<.001&&o.set(0,0,1),o.normalize(),l.crossVectors(o,a).normalize(),g<1?c.lerpVectors(x,f,g):c.lerpVectors(f,v,g-1)}if(i.forEach(([g,_,M],b)=>{if(y(g),t){let T=Math.exp(-(((g-1)/.098)**2)),P=Math.exp(-(((g-1.35)/.22)**2));c.addScaledVector(l,-.022*P),s.ring(b,c,o,l,_,M,(w,A)=>A>0?.019*T*A**6+.005*P*A**11:.009*P*w*e)}else s.ring(b,c,o,l,_,M)}),s.finish(),t){for(let g=0;g<3;g++){y([-.21,-.155,-.083][g]);let _=[0,.119,.17][g];r.ring(g,c,o,l,_,_)}for(let g=0;g<10;g++){let _=.64*g/9;y(_);let M=.185-_*.074+(g===8?.003:0);r.ring(g+3,c,o,l,M,M+.007,(b,T,P)=>.004*T*Math.sin(P*9+_*6))}r.finish()}else y(1.824),r.position.copy(c),r.quaternion.setFromRotationMatrix(d.makeBasis(o,a,l));p.position.copy(v)}return{fit:m,end:p}}function fm(n){let e=new xe(n||16777215);Dr.uniforms.tint.value.copy(e).lerp(new xe(1,1,1),.19),pm.uniforms.tint.value.copy(e),$l.color.set(n||16757258),Kl.color.set(n||399403)}var Vv=new ei(1,20,14),ju=new Map,qu=new Map;function Zn(n,e,t,i=0,s=0,r=0){ju.has(e)||ju.set(e,new ti({color:e,roughness:.32}));let a=new Qe(t,ju.get(e));return a.position.set(i,s,r),n.add(a),a}function Xt(n,e,t,i,s,r,a=r,o=r){let l=Zn(n,e,Vv,t,i,s);return l.scale.set(r,a,o),l}var Da=1057868,Yn=16776947,ic=16757013;function Ua(n){if(qu.has(n))return qu.get(n).clone();let{color:e,slot:t}=St[n],i=new rt;if(qu.set(n,i),t==="tube")for(let s=0;s<12;s++){let r=s*Math.PI/6,a=s%2?e:{berry:16757622,orbit:4601557,mint:16772179,sun:16736294}[n]||Yn;if(Zn(i,a,new fn(.73,.235,24,12,Math.PI/6+.003)).rotation.set(-Math.PI/2,0,r),n==="berry"||n==="orbit"||n==="sun")for(let l=0;l<3;l++){let c=r+l*.17,h=.73+.085*Math.sin(c*29);Xt(i,[ic,Yn,5177051][l],Math.sin(c)*h,.22,Math.cos(c)*h,.025,.027,.074).rotation.y=c+l}}else if(t==="pet"){let s=n==="whale",r=n==="penguin",a=n==="turtle",o=n==="duck";Xt(i,r?Da:e,0,-.12,0,.59,.55,.62),Xt(i,a?1669477:Yn,0,-.24,.18,.52,.45,.5),Xt(i,r?Da:e,0,.24,.24,.65,.57,.58),(r||s)&&Xt(i,Yn,0,.12,.42,.56,.43,.46);for(let l of[-1,1]){if(Xt(i,e,.55*l,-.2,0,.26,.15,.28).rotation.z=l*.5,Xt(i,Da,.25*l,.27,.778,.071,.097,.066),Xt(i,Yn,.25*l-.017,.307,.835,.025),Xt(i,16745348,.39*l,.137,.689,.093,.049,.047),n==="dragon"&&(Zn(i,ic,new ur(.14,.48,12),l*.39,.81,.16).rotation.z=-l*.36),n==="axolotl")for(let c=-1;c<=1;c++)Xt(i,16724585,.68*l,.28+c*.24,.08,.27,.084,.1).rotation.z=l*c*.55;s&&(Xt(i,e,l*.13,.94,.08,.1,.24,.1).rotation.z=-l*.55),(a||r||o)&&Xt(i,a?e:ic,.22*l,-.63,.28,.2,.085,.24)}o||r?Xt(i,16744456,0,.115,.845,.206,.09,.187):Zn(i,Da,new fn(.09,.018,8,15,Math.PI),0,.145,.87).rotation.z=Math.PI}else if(t==="skin"){Zn(i,e,new fn(.53,.18,16,48)).scale.set(.86,1.19,1);for(let[r,a,o]of[[.5,.45,Yn],[.435,.51,Da]])Zn(i,o,new Zt(r,r,.16,48),0,0,a).rotation.x=Math.PI/2;for(let r=0;r<12;r++)Xt(i,e,.35*Math.sin(r*.524),.35*Math.cos(r*.524),.6,.024);for(let r of[-.9,1.1])Zn(i,Yn,new Lt(.046,.32,.04),.11*Math.sin(r),.11*Math.cos(r),.62).rotation.z=-r}else Xt(i,e,0,0,0,.71),Zn(i,Yn,new fn(.94,.045,12,50)).rotation.x=1.25,Xt(i,ic,.65,.56,0,.14);return i.clone()}function mm(n){let e=new ci,t=new mn(-1.5,1.5,1.02,-1.02,.1,15);e.add(new Li(16775666,10799359,1.85));let i=new gn(16774370,2.1);i.position.set(-3,5,4),e.add(i),t.position.z=5;let s={};return r=>{if(s[r])return s[r];let a=new Qt(240,164,{samples:4});a.texture.colorSpace=It;let o=r==="coin",l=o?Yl(!0,1):Ua(r);o&&(Hu(l,new Te,1),Is(l)),l.rotation.set(St[r]?.slot==="tube"?.62:.13,-.43,-.18),e.add(l);let c=n.getClearColor(new xe),h=n.getClearAlpha();n.setRenderTarget(a),n.setClearColor(0,0),n.clear(),n.render(e,t);let u=new Uint8Array(39360*4);n.readRenderTargetPixels(a,0,0,240,164,u),n.setRenderTarget(null),n.setClearColor(c,h),e.remove(l),o&&(l.geometry.dispose(),l.material.dispose(),l.dispose()),a.dispose();let d=document.createElement("canvas");d.width=240,d.height=164;let p=d.getContext("2d"),m=p.createImageData(240,164);for(let x=0;x<164;x++)m.data.set(u.subarray(960*x,960*(x+1)),960*(163-x));return p.putImageData(m,0,0),s[r]=d.toDataURL()}}var nc=class{constructor(e,t,i,s){Object.assign(this,{rider:t,room:i,crash:s}),this.coins=new Zl(e,t.scene),this.ghost=new Qe(new hr(.33,.85,6,16),new Yt({color:11206655,transparent:!0,opacity:.34,depthWrite:!1})),e.add(this.ghost)}wear(e){for(let t of[this.pet,this.buddy,this.tube,this.ring])t?.removeFromParent();this.pet=this.buddy=this.tube=this.ring=null,e.pet&&(this.pet=Ua(e.pet),this.pet.scale.setScalar(.16),this.rider.scene.add(this.pet),this.buddy=Ua(e.pet),this.buddy.scale.setScalar(.36),this.buddy.position.set(.87,1.44,-.62),this.room.scene.add(this.buddy)),e.tube&&(this.tube=Ua(e.tube),this.tube.scale.setScalar(.87),this.tube.position.set(0,-.7,-.084),this.rider.root.add(this.tube),this.ring=Ua(e.tube),this.crash.torso.add(this.ring)),fm(St[e.skin]?.color),this.room.scene.background.set(St[e.room]?.color||599127),this.room.moon.color.set(St[e.room]?.color||7518975),this.room.duvet.color.set(St[e.room]?.color||8890838)}draw(e,t,i,s){this.ghost.visible=!!(e&&s&&!s.dead&&s.s>e.r.s+2),this.ghost.visible&&(this.ghost.position.set(s.x,s.y+.52,-s.travel),this.ghost.rotation.set(s.pitch+Math.PI/2,-s.yaw,s.roll,"YXZ")),this.coins.draw(e,t,i),e&&this.pet&&(this.pet.position.set(-Math.min(1.13,t.aspect*1.58),-.18+.07*Math.sin(4*i),-1.93),this.pet.rotation.set(.12,.48,.16*Math.cos(i*4)))}};var Mn=globalThis.dreamStore,gm=Mn?.base??(document.body.hasAttribute("data-cloud")?new URL("./api/",location.href).href:""),Yu=n=>{try{return localStorage.getItem(n)}catch{return null}};function Zu(n,e){try{return localStorage.setItem(n,e),!0}catch{return!1}}var vm="dream.drop.v1";function Hv(){let n=$f(Number(Yu("dreamDropTime"))||0);document.body.hasAttribute("data-premium")&&(n.owned.push("berry","dragon","night"),n.revives=5,n.gems=200);try{return{...n,...JSON.parse(Yu(vm))}}catch{return n}}var ae={p:Hv(),online:!1,available:!1,prices:{},native:Mn,token:Yu("dream.token"),saved:!0},Na,yi,bn;async function _i(n,e={},t=ae.token){let i=await fetch(gm+n,{method:"POST",headers:{"Content-Type":"application/json",...t?{Authorization:"Bearer "+t}:{}},body:JSON.stringify(e),signal:AbortSignal.timeout(15e3)});if(i.status===404)throw Error("Cloud service unavailable");let s=await i.json();return Ft(i.ok,s.error||"Cloud service unavailable"),s}function Ur(n){return n.profile&&(ae.p=n.profile),n}async function rc(n){Ft(!bn,"Retry your cloud save before switching profiles"),n&&Ft(/^[a-f0-9]{48}$/.test(n),"Invalid recovery code");let e=await _i(n?"profile":"new",{},n||null);ae.token=e.token||n,Na=null,ae.online=!0,ae.saved=Zu("dream.token",ae.token),ae.id=e.id,Ur(e),ae.prices=Mn?await Mn.setup(e.id).catch(()=>({})):e.prices,ae.ads=!!(Mn&&e.ads&&Mn.ads),yi=null}async function xm(){if(gm)try{await _i("ping",{},null),ae.available=!0,ae.token&&await rc(ae.token)}catch{ae.token&&(ae.unavailable=!0)}}async function ym(){Ft(!bn,"Retry your cloud save first"),await _i("delete",{confirm:"DELETE"}),Ju()}function Ju(){Ft(!bn,"Retry your cloud save before switching profiles"),Zu("dream.token",""),location.reload()}function sc(){ae.online||(ae.saved=Zu(vm,JSON.stringify(ae.p)))}async function ac(n){if(ae.online)return Ur(await _i("action",n)).prize;let e=Bu(ae.p,n);return sc(),e}async function _m(n,e,t,i){if(Ft(!bn,"Save the last run before starting"),ae.online){let r=Ur(await _i("begin",{seed:n,classic:e,race:i,revive:t?Na:null}));return Na=r.ticket,r.options}if(t)return Ft(yi&&!yi.resumed),Bu(ae.p,{type:"revive"}),sc(),{...yi.options,resume:yi,boost:yi.options.boost==="bubble"?"":yi.options.boost};let s=em(ae.p,e);return sc(),s}function Ku(){return!!yi&&!yi.resumed&&!bn}async function oc(n,e=!1){return _i("race",{code:n,create:e})}function Mm(){bn=null,yi=null}async function bm(n){if(yi={...n.result(),options:n.options,resumed:!!n.options.resume},ae.online)return bn={ticket:Na,tape:n.tape},$u();let e=im(ae.p,yi);return sc(),e}async function $u(){let n=Ur(await _i("finish",bn));return bn=null,n.summary}async function Sm(n,e){if(ae.online)return(await _i("leaders",{board:n,range:e})).rows;let t=e==="all"?"":Xn(Date.now()-(e==="week"?6:0)*864e5);return ae.p.scores.filter(i=>i.board===n&&i.day>=t).slice(0,10)}async function wm(n){if(Ft(ae.online&&ae.prices[n]),Mn){let t=ae.p.gems;await Mn.purchase(n);for(let i=0;i<8;i++){if(await Qu(),ae.p.gems>t||Ls(n))return;await new Promise(s=>setTimeout(s,1e3))}throw Error("Waiting for store confirmation. Refresh balances shortly.")}let{url:e}=await _i("checkout",{id:n});location.assign(e)}async function Qu(){Ur(await _i("profile"))}async function Tm(n,e=Na){let{nonce:t}=await _i("reward",{kind:n,ticket:e});await Mn.watch(t);for(let i=0;i<12;i++){if(Ur(await _i("profile")).reward===t)return;await new Promise(r=>setTimeout(r,1e3))}throw Error("Waiting for ad confirmation. Refresh your profile shortly.")}function Ls(n){return ae.p.paid.includes(n==="pass"?n+Cs(Xn()):n)}var at=n=>document.querySelector(n),Bi=at("#panel"),Fa=at("#page"),Cm;function jt(n){clearTimeout(Cm);let e=at("#toast");Bi.open?Bi.append(e):at("#game").append(e),e.hidden=!1,e.textContent=n,Cm=setTimeout(()=>e.hidden=!0,2800)}function Ot(n,e="coins"){return'<span class="cash">'+(e==="coins"?'<i class="coin" aria-hidden="true"></i>':e==="keys"?'<svg class="keys"><use href="#key"/></svg>':'<i class="gem"></i>')+n.toLocaleString("en-US")+"</span>"}function tt(n,e,t="chip",i=!1){return'<button class="'+t+'" data-action="'+e+'" '+(i?"disabled":"")+">"+n+"</button>"}var jv=["Shop","Locker","Boosts","Chests","Daily","Records","Profile"],qv=["All","Tubes","Pets","Skins","Rooms"];function Rm(n,e,t){let i=mm(n);document.documentElement.style.setProperty("--mint","url("+i("coin")+")");let s="Shop",r="All",a="classic",o="all",l=!1,c=0,h="",u="",d="",p=!1,m;function x(){let w=ae.p;at("#balance").innerHTML=at("#wallet").innerHTML=Ot(w.coins)+Ot(w.gems,"gems")+Ot(w.keys,"keys"),at("#best").textContent=t(w.wins.classic),at("#boost").hidden=!w.selected,at("#boost").textContent=w.selected?St[w.selected].name+" \xB7 "+St[w.selected].cost+" coins \xD7":"",at("#dock [data-tab=Chests]").dataset.ready=Pr.some((A,N)=>A<=w.keys&&Wl(w,N).length)?"yes":"no",ae.saved||jt("Storage unavailable. Changes last until you leave.")}function f(w){s=w,r="All",d=h=u="",p=!1,Bi.open||Bi.showModal(),M(),Fa.scrollTop=0}at("#close").onclick=()=>Bi.close(),Bi.onclose=()=>{clearTimeout(m),c++,at("#toast").hidden=!0,at("#game").append(at("#toast"))},at("#wallet").onclick=()=>f("Shop"),at("#boost").onclick=()=>P("clear"),document.querySelectorAll("[data-tab]").forEach(w=>w.onclick=()=>f(w.dataset.tab));function v(){return ae.online&&Object.keys(Ji).some(w=>ae.prices[w])}function y(w){let A=Ji[w],N=ae.p,D=A.detail;if(w==="pass"){let G=Cs(Xn()),U=N.month===G?Math.min(10,Math.floor(N.stars/40)):0,V=new Date(G+"-01T00:00Z").toLocaleDateString("en-US",{month:"long",year:"numeric",timeZone:"UTC"});D+=" \xB7 "+V+" UTC only. No renewal."+(U?" Includes "+U*75+" gems for completed tiers.":"")}if(!Ls(w)){let G=Qf(N,w);for(let U of["coins","gems"])G[U]&&(D+=" \xB7 Get "+G[U].toLocaleString("en-US")+" "+U+" for gear you already own.")}return D}function g(){let w=Object.keys(Ji).filter(U=>ae.prices[U]),A=w.filter(U=>Ji[U].once),N=w.filter(U=>!Ji[U].once),D=U=>tt(Ls(U)?"Owned":ae.prices[U],"buy/"+U,"pay",Ls(U)),G="<p>Optional purchases for your cloud profile. "+tt("Earn gems in Daily","tab/Daily","earnLink")+"</p>";if(A.length){G+='<div class="offers">';for(let U of A){let V=Ji[U],W=V.gear?V.gear.map(J=>'<img alt="" src="'+i(J)+'">').join(""):'<i class="coin"></i><b>2\xD7</b>';G+='<article class="offer '+U+'"><div class="showcase">'+W+"</div><div><strong>"+V.name+"</strong><p>"+y(U)+"</p>"+D(U)+"</div></article>"}G+="</div>"}if(N.length){G+='<h3>Dream gems</h3><p>Choose gear directly in the shop. Chest keys come from play.</p><div class="refills">';for(let U of N)G+='<div class="line">'+Ot(Ji[U].gems,"gems")+D(U)+"</div>";G+="</div>"}return G}function _(w){let A=ae.p,N=A.owned.includes(w.id),D=w.slot==="boost"?A.selected===w.id:A.gear[w.slot]===w.id,G=w.slot==="pet"&&N?" \xB7 Lv "+(1+Math.min(5,Math.floor((A.petXP[w.id]||0)/50))):"",U=Ot(w.cost,w.currency),V=D?N?"Equipped \u2713":"Cancel boost":N?"Equip":w.slot==="boost"?U:u===w.id?"Buy "+U:U,W=w.slot==="boost"?'<div class="power">'+{skip:"\xBB",bubble:"\u25CE",magnet:"\u222A",double:"2\xD7",slow:"\u25F7",luck:"\u2726"}[w.id]+"</div>":'<img alt="" src="'+i(w.id)+'">';if(d===w.id&&!N&&A[w.currency]<w.cost){let J=w.cost-A[w.currency];return'<article style="--c:'+w.color+'"><div class="art">'+W+"</div><strong>"+w.name+"</strong><p>Need "+J+" more "+w.currency+'</p><div class="getMore">'+tt("Daily","tab/Daily")+(w.currency==="gems"&&v()?tt("Packs","tab/Packs","pay"):"")+tt("Back","back","earnLink")+"</div></article>"}return'<article style="--c:'+w.color+'"><div class="art">'+W+"</div><strong>"+w.name+"</strong><p>"+w.detail+G+"</p>"+tt(V,"item/"+w.id,D?"selected":N?"chip":"pay")+"</article>"}function M(){clearTimeout(m);let w=++c;x();let A=ae.p,N=Xn(),D=Cs(N);at("#bar strong").textContent=s;let G=jv.slice();v()&&G.splice(1,0,"Packs"),at("#tabs").innerHTML=G.map(V=>tt(V,"tab/"+V,V===s?"current":"")).join(""),at("#tabs .current").scrollIntoView({block:"nearest",inline:"nearest"});let U="";if(["Shop","Locker","Boosts"].includes(s)){let V=s==="Boosts";V?U="<p>Choose one boost. Coins are spent when the next regular run starts. Daily runs stay Classic.</p>":U='<div class="filters">'+qv.map(J=>tt(J,"filter/"+J,r===J?"selected":"chip")).join("")+"</div>";let W=Object.values(St).filter(J=>V?J.slot==="boost":J.slot!=="boost"&&(s==="Shop"||A.owned.includes(J.id))&&(r==="All"||r.toLowerCase()===J.slot+"s")).map(_);U+='<div class="cards">'+W.join("")+"</div>",W.length||(U+="<p>Open a chest or visit the shop to collect your first item.</p>"+tt("Open chests","tab/Chests")),s==="Shop"&&(U+="<p>Earn 10 gems every 100 XP and 5 gems per daily challenge. "+tt("View rewards","tab/Daily","earnLink")+"</p>")}else if(s==="Packs")U=g();else if(s==="Chests")if(h)U='<div class="reveal"><small>NEW IN YOUR LOCKER</small><img src="'+i(h)+'"><h3>'+St[h].name+"</h3>"+tt("Equip now","item/"+h,"pay")+tt("Back to chests","tab/Chests")+"</div>";else{U="<p>Each chest has its own collection. Get one new item with equal odds among those listed. Earn keys from Classic challenges and your first "+3+" Classic landings each day.</p>";for(let[V,W]of Kf.entries()){let J=Wl(A,V);U+='<div class="line"><div><strong>'+W+"</strong><details><summary>"+J.length+" items left</summary><p>"+J.map(K=>K.name).join(" \xB7 ")+"</p></details></div>"+tt(J.length?"Open "+Ot(Pr[V],"keys"):"Complete","open/"+V,"pay",!J.length||Pr[V]>A.keys)+"</div>"}U+=tt("Earn keys","tab/Daily")}else if(s==="Daily"){U='<div class="feature"><small>DAILY DROP \xB7 '+N+" UTC</small><h3>One course for everyone</h3>"+tt("Play Classic","daily","pay")+"</div><h3>Ride rewards</h3><p>Finish a full coin line for +"+Gu+" coins. Keep a streak going for 2\xD7 from the fifth pickup. Collect a coin and ride for 2 seconds for +"+3+" coins once per run.</p><h3>Classic challenges</h3>",ae.online?U+='<p>Invite up to 19 friends. The longest survivor wins. Everyone starts after 30 seconds.</p><div class="line">'+tt("Host heat","host")+'<input placeholder="Room code" id="room" maxlength="6">'+tt("Join","join")+'</div><div id="raceBox"></div>':ae.available&&(U+=tt("Cloud profile for multiplayer","tab/Profile")),tm.forEach((J,K)=>U+='<div class="line">'+J+(A.day===N&&A.missions.includes(K)?"<b>Done \u2713</b>":"<div>"+Ot(10)+" "+Ot(1,"keys")+" "+Ot(5,"gems")+"</div>")+"</div>");let V=A.day===N&&A.landings||0;U+='<div class="line">Classic landings \xB7 '+V+" / "+3+"<b>"+Ot(1,"keys")+" each</b></div><p>"+A.xp+" XP \xB7 "+(100-A.xp%100)+" XP until your next 10 gems</p>";let W=A.month===D?A.stars:0;U+="<h3>Sunset season \xB7 "+D+'</h3><progress value="'+Math.min(400,W)+'" max="400"></progress><p>'+Math.min(400,W)+" / 400 XP \xB7 Every 40 XP earns 25 coins"+(Ls("pass")?" and "+75+" gems":"")+".</p>"}else s==="Records"?(U='<div class="filters">'+["classic","boosted"].map(V=>tt(V,"board/"+V,V===a?"selected":"chip")).join("")+'</div><div class="filters">'+["today","week","all"].map((V,W)=>tt(["Today","7 days","All time"][W],"range/"+V,V===o?"selected":"chip")).join("")+"</div><h3>"+(ae.online?"Global":"Personal")+' top 10</h3><div id="scores">Loading\u2026</div>',Sm(a,o).then(V=>{w===c&&(at("#scores").innerHTML=V.map((W,J)=>'<div class="line">#'+(J+1)+" "+(W.name||W.day)+"<b>"+t(W.time)+"</b>"+tt("Race","race/"+W.seed)+"</div>").join("")||"<p>Finish a run to set a record.</p>")}).catch(()=>jt("Could not load scores"))):(U="<h3>Level "+(1+Math.floor(A.xp/100))+'</h3><progress max="100" value="'+A.xp%100+'"></progress><p>'+A.xp+" XP \xB7 "+A.runs+" runs \xB7 Slide "+(1+A.stage)+" reached</p><h3>"+(ae.online?"Cloud profile \xB7 "+ae.id.slice(0,6):"Device profile")+"</h3>",ae.online?(ae.ads&&(U+=tt("Ad privacy options","privacy")),U+="<p>Your private recovery code opens this profile on another device. Keep it secret.</p>"+tt(p?"Hide code":"Show recovery code","reveal")+(p?'<input readonly value="'+ae.token+'">':"")+tt("Refresh balances","refresh")+(ae.native?tt("Restore purchases","restore"):"")+tt("Switch to device profile","logout")+tt("Delete cloud profile","delete")):ae.available?U+="<p>Cloud profiles start separately. Your device progress stays here.</p>"+tt("Create cloud profile","new")+'<input id="code" autocomplete="off" type="password" placeholder="Private recovery code">'+tt("Load cloud profile","login"):U+="<p>Progress is saved in this browser. Cloud sync is offline.</p>",U+="<h3>Crash clips</h3><p>Save the last ten seconds of play. Only the game canvas is captured.</p>"+tt(ae.record?"Recording on":"Recording off","clip"));Fa.innerHTML=U}function b(w){return!Ls(w)&&ae.prices[w]&&window.confirm("Purchase "+Ji[w].name+" for "+ae.prices[w]+`?

`+y(w))}async function T(w,A,N){let D=await oc(w,A);if(c!==N||!Bi.open)return;let G=Math.ceil(D.wait/1e3);if(G<=0)return D.rows.length<2?(jt("No other riders joined"),M()):(Bi.close(),e(!1,D.seed,!1,D.code));at("#raceBox").textContent="Code "+D.code+" \xB7 "+D.rows.length+"/20 riders \xB7 Starts in "+G+"s",m=setTimeout(()=>T(D.code,!1,N).catch(U=>jt(U.message)),Math.min(1e3,D.wait))}async function P(w){if(l)return;let[A,N]=w.split("/");l=!0;try{if(A==="privacy"&&await ae.native.privacy(),A==="host"||A==="join")return clearTimeout(m),await T(A==="host"?"":at("#room").value.trim().toUpperCase(),A==="host",++c);if(A==="tab")return f(N);if((A==="filter"||A==="back")&&(d=u="",A==="filter"&&(r=N,Fa.scrollTop=0)),A==="board"&&(a=N),A==="range"&&(o=N),A==="clip"){ae.record=!ae.record;try{localStorage.setItem("dream.clip",ae.record?"on":"off")}catch{}}if(A==="daily"||A==="race")return Bi.close(),e(!1,A==="daily"?Ou(Xn()):Number(N));if(A==="item"){let D=St[N];if(!ae.p.owned.includes(N)&&D.slot!=="boost"&&u!==N){if(ae.p[D.currency]<D.cost){u="",d=N,M(),Fa.querySelector(".getMore")?.scrollIntoView({block:"nearest"});return}d="",u=N,M();return}await ac({type:A,id:N}),d=h=u="",jt(D.slot==="boost"?ae.p.selected?"Boost ready for next run":"Boost removed":ae.p.gear[D.slot]===N?D.name+" equipped":"Unequipped")}if(A==="open"&&(h=await ac({type:"chest",index:Number(N)}),Fa.scrollTop=0),A==="clear"&&await ac({type:A}),A==="new"&&await rc(),A==="login"){let D=at("#code").value.trim();if(!D)throw Error("Enter a recovery code");await rc(D)}if(A==="reveal"&&(p=!p),A==="delete"&&window.prompt("Permanently delete your Dream Drop cloud profile, inventory, wallet and scores? Store receipts are retained separately. Type DELETE to confirm.")==="DELETE")return await ym();if(A==="logout"&&window.confirm("Saved your private recovery code? Without it you cannot return to this cloud profile."))return Ju();(A==="login"||A==="new")&&(at("#continue").hidden=at("#adContinue").hidden=at("#adDouble").hidden=!0),A==="buy"&&b(N)&&await wm(N),A==="restore"&&await ae.native.restore(),(A==="refresh"||A==="restore")&&await Qu(),Bi.open?M():x()}catch(D){jt(D.message)}finally{l=!1}}return Bi.addEventListener("click",w=>{let A=w.target.closest("button")?.dataset.action;A&&P(A)}),x}var lc=class{constructor(){this.canvas=document.createElement("canvas"),this.canvas.width=360,this.canvas.height=640,this.ctx=this.canvas.getContext("2d",{alpha:!1}),this.frames=[]}reset(){this.frames=[],this.next=0}capture(e,t,i){if(!globalThis.MediaRecorder||!this.canvas.captureStream||t<this.next)return;this.next=t+1/12;let s=this.ctx,r=e.width,a=e.height,o=Math.max(360/r,640/a);s.drawImage(e,(360-r*o)*.5,(640-a*o)*.5,r*o,a*o),s.save(),s.font="26px Anton",s.textAlign="center",s.lineWidth=5,s.strokeStyle="#09275a";for(let[l,c,h]of[["DREAM DROP",52,"#ffdf18"],[i,595,"white"]])s.strokeText(l,180,c),s.fillStyle=h,s.fillText(l,180,c);s.restore(),this.frames.push(this.canvas.toDataURL("image/jpeg",.79)),this.frames.length>120&&this.frames.shift()}async export(){let e=this.canvas.captureStream(24);try{let t=new MediaRecorder(e),i=[],s=new Promise((l,c)=>{t.onstop=l,t.onerror=c});t.ondataavailable=l=>i.push(l.data);let r=new Image;t.start();for(let l of this.frames)r.src=l,await r.decode(),this.ctx.drawImage(r,0,0),await new Promise(c=>setTimeout(c,83));t.stop(),await s;let a=new File(i,["DreamDrop.",t.mimeType.includes("mp4")?"mp4":"webm"].join(""),{type:t.mimeType.split(";")[0]}),o=document.createElement("a");return o.href=URL.createObjectURL(a),o.download=a.name,o.click(),setTimeout(()=>URL.revokeObjectURL(o.href),6e4),a}finally{e.getTracks().forEach(t=>t.stop())}}};var Ct=R,ed=new Ct(0,1,0),Oa=new Ct,td=new Ct,Pm=(n,e,t)=>n*1048576+e*1024+t,id=class{constructor(e,t){this.grid=new Map;for(let i of e.chunks.values()){let{points:s,rows:r}=i.userData.surface;for(let{start:a,steps:o}of r){let l;for(let c=0;c<=o;c++){let h=a+112*c;if(Math.abs(s.getZ(h+22)-t.z)>74||Math.abs(s.getX(h+22)-t.x)>54||s.getY(h+22)>t.y+16){l=null;continue}let u=[];for(let d=0;d<=44;d+=4)u.push(new Ct().fromBufferAttribute(s,h+d));if(l)for(let d=1;d<u.length;d++)this.add(l[d-1],l[d],u[d]),this.add(l[d-1],u[d],u[d-1]);l=u}}}}add(e,t,i){let s=new $t(e,t,i),r=e.clone().min(t).min(i).addScalar(-.36).divideScalar(2).floor(),a=e.clone().max(t).max(i).addScalar(.36).divideScalar(2).floor();for(let o=r.x;o<=a.x;o++)for(let l=r.y;l<=a.y;l++)for(let c=r.z;c<=a.z;c++){let h=Pm(o,l,c);this.grid.has(h)||this.grid.set(h,[]),this.grid.get(h).push(s)}}collide(e){let t=e.p,i=this.grid.get(Pm(Math.floor(t.x/2),Math.floor(t.y/2),Math.floor(t.z/2)));if(!i)return;let s=e.radius+.055,r=s*s;for(let a of i){a.closestPointToPoint(t,td);let o=t.distanceToSquared(td);o<r&&o>1e-12&&(r=o,e.normal.subVectors(t,td).normalize())}r<s*s&&(t.addScaledVector(e.normal,s-Math.sqrt(r)),e.hit="slide")}},Yv=new ei(1,22,15),cc=n=>new ti({color:n,roughness:.52});function $i(n,e,t,i,s,r=0,a=0,o=0){let l=new Qe(Yv,e);return l.scale.set(t,i,s),l.position.set(r,a,o),n.add(l),l}var hc=class{constructor(e,t,i){this.city=e,this.world=i,this.root=new rt,t.add(this.root),this.hide(),this.joints=[],this.links=[],this.limbs=[];let s=(m,x,f,v,y=1)=>{let _={home:new Ct(m,x,f),p:new Ct,last:new Ct,v:new Ct,normal:new Ct,radius:v,inv:1/y};return this.joints.push(_),_},r=(m,x,f,v)=>{let y=m.home.distanceTo(x.home);this.links.push({a:m,b:x,lo:f??y,hi:v??y})},a=this.hip=s(0,0,0,.21,3),o=this.chest=s(0,.51,.12,.234,3),l=this.head=s(0,.89,.105,.206,1.5),c=[a,o];for(let m of[-1,1]){let x=s(.265*m,.57,.12,.122,1.35),f=s(.158*m,0,0,.136,1.6);c.push(f,x);let v=s(.51*m,.41,-.19,.087),y=s(.65*m,.63,-.54,.095),g=s(.226*m,.16,-.53,.128,1.2),_=s(.28*m,.035,-1.102,.109);for(let[M,b,T,P]of[[f,g,_,!0],[x,v,y,!1]])r(M,b),r(b,T),r(M,T,P?.38:.24,P?1.13:.85),this.limbs.push({a:M,b,c:T,leg:P,side:m,...La(this.root,m,P)});r(l,x,.34,.5),r(o,g,.44,1.06),r(a,v,.32,1.02)}for(let m=0;m<c.length;m++)for(let x=0;x<m;x++)r(c[m],c[x]);r(o,l),r(a,l,.78,.94),r(this.limbs[0].b,this.limbs[2].b,.24,1.08),this.torso=new rt,this.root.add(this.torso);let h=cc(796745),u=cc(16734233),d=cc(316380),p=cc(13404002);$i(this.torso,h,.329,.206,.206),$i(this.torso,u,.304,.376,.197,0,.37),$i(this.torso,h,.302,.052,.2,0,.28),$i(this.torso,h,.293,.05,.198,0,.47),$i(this.torso,p,.102,.21,.105,0,.697),this.face=new rt,this.root.add(this.face),$i(this.face,p,.176,.211,.178),$i(this.face,d,.194,.158,.2,0,.087,.012),$i(this.face,h,.196,.047,.206,0,.021,0);for(let m of[-1,1])$i(this.face,d,.083,.056,.036,m*.08,.018,-.17);$i(this.face,h,.047,.043,.012,0,-.1,-.158),this.rig=c,this.cameraPos=new Ct}hide(){this.root.visible=!1,this.world.uniforms?.bodyPoint.value.set(0,9999,0)}begin(e){this.t=0,this.contact=-1,this.done=!1,this.flash=0,this.floorHit="",this.root.visible=!0;let t=new Ct(e.x,e.y+.44,-e.travel);this.surfaces=new id(this.world,t),this.ceiling=this.city.datum;for(let r of this.city.rows?.values()??[])for(let a of r.solids)this.ceiling=Math.max(this.ceiling,this.city.datum+a.top);this.sign=Math.sign(e.x-e.list[1].x||e.vx||1),this.cameraPos.copy(t).add(new Ct(this.sign*1.6,2.68,2.55));let i=new Ct(-6.8,this.sign*3.8,7.2*this.sign),s=new Ct(e.vx,e.vy,-e.airForward).clampLength(0,90);for(let r of this.joints)r.p.copy(r.home).applyAxisAngle(ed,-e.yaw),r.v.crossVectors(i,r.p).add(s),r.p.add(t),r.hit="";this.surface="",this.cooldown=0,this.lastHit=-1,this.pose()}substep(e,t){let i=this.city.datum;for(let r of this.joints)r.last.copy(r.p),r.v.y-=(this.contact<0?65+Math.min(140,this.t*145):24)*e,r.v.multiplyScalar(Math.exp(-e*.15)),r.p.addScaledVector(r.v,e),r.hit="";for(let r of this.joints)r.ground=r.p.y>this.ceiling+1?null:this.city.surface(r.p.x,r.p.z);for(let r=0;r<8;r++){for(let{a,b:o,lo:l,hi:c}of this.links){Oa.subVectors(o.p,a.p);let h=Oa.length();h<1e-7||h>=l&&h<=c||(Oa.multiplyScalar((h-_e(h,l,c))/(h*(a.inv+o.inv))),a.p.addScaledVector(Oa,a.inv),o.p.addScaledVector(Oa,-o.inv))}if(!(r!==2&&r!==5))for(let a of this.joints){if(this.surfaces.collide(a),!a.ground)continue;let o=a.ground;if(a.p.y<=o.y+a.radius){if(o.y>a.last.y+.26&&(this.city.surface(a.last.x,a.last.z).y<=a.last.y+.26&&(a.p.x=a.last.x,a.p.z=a.last.z,a.normal.set(-a.v.x,0,-a.v.z).normalize(),a.hit=o.kind),o=this.city.surface(a.p.x,a.p.z,a.last.y+.26),a.p.y>o.y+a.radius))continue;a.p.y=o.y+a.radius,a.normal.copy(ed),this.floorHit=o.kind,this.done=!0,a.hit=o.kind}}}let s=0;for(let r of this.joints){let a=-r.v.dot(r.normal);r.v.subVectors(r.p,r.last).divideScalar(e),r.hit&&(this.lastHit=this.t,s=Math.max(s,a),this.contact<0&&(this.contact=0,this.surface||=r.hit,this.city.uniforms?.impact.value.set(r.p.x,r.p.y-i,r.p.z)),a>3&&this.cooldown<=0&&(t.event("bounce",Math.min(1,a/22)),this.cooldown=.115,this.flash=Math.min(.42,a/80)),r.v.addScaledVector(r.normal,-r.v.dot(r.normal)),r.v.multiplyScalar(a>2?.61:Math.exp(-e*10)),a>.9&&r.v.addScaledVector(r.normal,Math.min(6,a*.31))),r.v.clampLength(0,112)}if(s>19){let r=Math.sqrt(16/s);for(let a of this.joints)a.v.multiplyScalar(r)}}step(e,t,i){this.t+=t,this.cooldown-=t,this.flash*=Math.exp(-t*13),this.contact>=0&&(this.contact+=t);let s=Math.max(2,Math.ceil(this.hip.v.length()*t/(this.hip.p.y<this.city.datum+178?.19:.089)));for(let o=0;o<s;o++)if(this.substep(t/s,i),this.done)return;this.pose(),this.world.uniforms?.bodyPoint.value.copy(this.hip.p);let r=this.chest.p,a=r.clone().add(new Ct(this.sign*1.56,2.4,2.25));if(this.cameraPos.lerp(a,1-Math.exp(-t*13)),this.cameraPos.y=Math.max(this.cameraPos.y,r.y+1.75),this.contact>0&&this.t-this.lastHit>.36&&this.hip.v.y<-7&&(this.contact=-1),this.contact>.72&&this.t-this.lastHit<.1){for(let o of this.joints)o.v.x+=22*this.sign,o.v.y+=17;this.contact=-1}}pose(){let e=new Ct().subVectors(this.chest.p,this.hip.p).normalize(),t=new Ct().subVectors(this.rig[5].p,this.rig[3].p).normalize(),i=new Ct().crossVectors(t,e).normalize();t.crossVectors(e,i),this.torso.position.copy(this.hip.p),this.torso.quaternion.setFromRotationMatrix(new Te().makeBasis(t,e,i)),this.face.quaternion.copy(this.torso.quaternion),this.face.position.copy(this.head.p);for(let s of this.limbs){s.fit(s.a.p,s.b.p,s.c.p);let r=new Ct().subVectors(s.c.p,s.b.p).normalize();s.leg&&r.addScaledVector(e,1.4).normalize(),s.end.quaternion.setFromUnitVectors(ed,r),s.leg||s.end.userData.flex(.3,.82)}}frame(e){e.position.copy(this.cameraPos),e.lookAt(this.chest.p),tc(e)}};var ii=R,Ba=class{constructor(e){this.p=e.clone(),this.v=new ii}step(e,t,i,s){this.v.addScaledVector(e.clone().sub(this.p),s*i).addScaledVector(t,s),this.v.multiplyScalar(Math.exp(-Math.sqrt(i)*1.18*s)),this.p.addScaledVector(this.v,s)}constrain(e,t){this.p.sub(e).normalize().multiplyScalar(t).add(e)}};function Zv(n,e){let t=new ii(.19*e,-.7,-.09),i=new Ba(new ii(.26*e,-.61,-.7)),s=new Ba(new ii(.3*e,-.77,-1.29)),r=new Ba(new ii(.82*e,-.62,-.43)),a=La(n,e,!0),o=La(n,e,!1),l=a.end,c=o.end,h=new ii,u=new ii(.29*e,-.41,.05),d=0,p=null;return(m,x,f,v,y)=>{if(f.time<=m){i.p.set(.26*e,-.61,-.7),s.p.set(.3*e,-.77,-1.29),r.p.set(.82*e,-.62,-.43);for(let ce of[i,s,r])ce.v.set(0,0,0);d=0}let g=f.slam,_=g?f.time-g.time:0,M=g?g.force*Math.exp(-2.9*_):0,b=g?_e(g.side*1.7+.38*g.along,-1,1):0,T=b<0?-1:1;if(g&&g!==p){let ce=g.force;i.v.addScaledVector(new ii(e*.95-b,e===T?4.2:1.1,1.15),ce),s.v.addScaledVector(new ii(e*1.25-b*1.8,e===T?6.9:1.8,1.8),ce),r.v.addScaledVector(new ii(e*1.55-b,e===T?-4.8:5.5,-1.1),ce)}p=g;let P=M*Math.sin(_*13)*e*T,w=f.air,A=v?1:w?.48+M*.42:0,N=f.impact,D=x*(v?11:6)+e*1.46,G=_e(f.roll,-.52,.52),U=Math.sin(f.pitch),V=new ii(-_e(f.vx,-7,7)*.96+G*13,N*(g?10:36+e*13*Math.sin(3*x))+A*11*Math.sin(D)+P*18,A*Math.cos(D)*14),W=v?23:w?54-22*M:128;i.step(new ii(e*(.22+.1*A+.08*M),-.63-.12*f.rescueView+.245*A+.017*Math.sin(D)+e*.058*G-.045*U,-.69),V,W,m),i.constrain(t,.63),s.step(new ii(e*(.235+A*.23+.14*M),-.822-.17*f.rescueView+.29*A+.02*Math.cos(D)+e*.09*G-.078*U,-1.26),V.multiplyScalar(1.45),W,m),s.constrain(i.p,.606),a.fit(t,i.p,s.p),l.rotation.set(-.34+Math.sin(D)*(.05+.57*A)+G*e*.18+P*.68,e*.15,-e*(.21+A*.35));let J=_e(-e*G*1.25+Math.max(0,-U-.5)*.52,0,.69),K=_e(.06+J+A*1.22+N*.34,.02,1);d+=(K-d)*(1-Math.exp(-m*17)),V.y-=P*51,r.step(new ii(e*(.55+.22*d-(.15+.175*d)*y),-.8+d*1.07+.044*Math.sin(D),-.52-.38*d-.24*y),V.multiplyScalar(.7),W*1.6,m),r.constrain(u,1.04),h.lerpVectors(u,r.p,.42),h.x+=e*(.18-.05*d),h.y-=.13+.065*d,h.z+=.057,o.fit(u,h,r.p),c.rotation.set(-1.2+.58*d+.34*A*Math.cos(D),-e*.31,e*(.21+.22*Math.sin(D)*A)+.8*P),c.userData.flex(_e(.48-.31*d+.21*A*Math.cos(D),.08,.87),.2+.74*d)}}var uc=class{constructor(){this.rescue=0,this.scene=new ci,this.cam=new vt(75,1,.02,6),this.root=new rt,this.scene.add(this.root),this.light=new gn(16773850,2.05),this.light.position.set(-3,6,2),this.ambient=new Li(16773865,6342911,1.55),this.scene.add(this.light,this.ambient),this.limbs=[-1,1].map(s=>Zv(this.root,s)),this.spray=new qe;let e=510,t=new Float32Array(e*3);this.spray.setAttribute("position",new Tt(t,3));let i=new lt({transparent:!0,depthWrite:!1,vertexShader:`void main(){vec4 p=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*p;gl_PointSize=min(24.,(2.+8.*fract(position.z*7.))/-p.z);}`,fragmentShader:`void main(){
        vec2 uv=(gl_PointCoord-.5)*2.;
        uv.x*=1.17;
        float r=length(uv);
        float rim=smoothstep(.38,.82,r);
        float glint=1.-smoothstep(.12,.44,length(uv+vec2(.28,.34)));
        vec3 water=mix(vec3(.47,.83,.96),vec3(.94,1.,1.),rim+glint);
        gl_FragColor=vec4(water,(1.-smoothstep(.69,1.,r))*(.30+.49*rim+.66*glint));
      }`});this.mist=new sa(this.spray,i),this.mist.frustumCulled=!1,this.scene.add(this.mist),this.drops=Array.from({length:e},()=>[Math.random(),Math.random(),Math.random(),Math.random()])}update(e,t,i,s,r){this.rescue=i.rescueView;for(let h of this.limbs)h(e,t,i,s,_e((1-r)*1.88,0,1));let a=i.slam?i.time-i.slam.time:0,o=i.slam?i.slam.force*Math.exp(-a*3.2)*Math.sin(a*12):0;this.root.rotation.z=i.roll*.4+o*(i.slam?.side||0)*.59,this.root.position.y=-.095*i.rescueView-Math.abs(o)*.085,this.root.position.z=-.09*i.rescueView,this.mist.visible=!s&&(!i.air||i.impact>.05);let l=Math.max(0,Math.sin(-i.pitch))*.18+.59*i.wash,c=this.spray.attributes.position;for(let h=0;h<this.drops.length;h++){let[u,d,p,m]=this.drops[h],x=(t*(1.5+p)+d)%1;if(i.slam&&a<.45&&h<310){let v=h%2?1:-1,y=Math.max(0,a-m*.048),g=(3.9+4.1*d)*(.65+.35*i.slam.force);c.setXYZ(h,v*(.13+u*.28+y*(1.4+2.2*p))-i.slam.side*y,-.63+y*(g-10*y),-1.28-.45*p+y*2.3);continue}let f=i.impact*1.05+(i.air?0:.44+l);c.setXYZ(h,(h%2?-1:1)*(.17+u*.4+x*.56),-.93+f*(.52+m)*4*x*(1-x),-1.9+1.75*x)}c.needsUpdate=!0}draw(e,t){tc(t),this.cam.aspect=t.aspect,this.cam.fov=(t.aspect<1?94:76)+(t.aspect<1?10:5)*this.rescue,this.cam.updateProjectionMatrix(),e.clearDepth(),e.render(this.scene,this.cam)}};var dc=class{unlock(){if(this.ctx){this.ctx.resume();return}let e=this.ctx=new AudioContext;this.out=e.createGain(),this.out.connect(e.destination),this.out.gain.value=this.muted?0:.55,this.noise=e.createBuffer(2,3*e.sampleRate,e.sampleRate);for(let t=0;t<2;t++){let i=this.noise.getChannelData(t);for(let s=0;s<i.length;s++)i[s]=Math.random()*2-1}this.water=this.hiss(3200,0),this.wind=this.hiss(340,0)}hiss(e,t,i){let s=this.ctx,r=s.currentTime,a=s.createBufferSource(),o=s.createGain(),l=s.createBiquadFilter();return a.buffer=this.noise,a.loop=!0,l.type="bandpass",l.frequency.value=e,l.Q.value=.62,a.connect(l).connect(o).connect(this.out),o.gain.value=t,a.start(r,Math.random()*2),i&&(o.gain.exponentialRampToValueAtTime(.001,r+i),a.stop(r+i)),o.gain}bump(e,t=0){let i=this.ctx,s=i.currentTime+t,r=i.createOscillator(),a=i.createGain();r.connect(a).connect(this.out),r.frequency.setValueAtTime(e,s),r.frequency.exponentialRampToValueAtTime(32,s+.21),a.gain.setValueAtTime(.001,s),a.gain.linearRampToValueAtTime(.78,s+.018),a.gain.exponentialRampToValueAtTime(.001,s+.25),r.start(s),r.stop(s+.26)}event(e,t=0){if(this.ctx){if(e==="coin"){let i=this.ctx,s=i.currentTime,r=t===25?1470:t===5?1240:1010;for(let[a,o,l]of[[1,.102,.23],[2.37,.036,.13],[3.83,.016,.052]]){let c=i.createOscillator(),h=i.createGain();c.connect(h).connect(this.out),c.frequency.setValueAtTime(r*a*1.045,s),c.frequency.exponentialRampToValueAtTime(r*a,s+.012),h.gain.setValueAtTime(0,s),h.gain.linearRampToValueAtTime(o,s+.003),h.gain.exponentialRampToValueAtTime(1e-4,s+l),c.start(s),c.stop(s+l)}}if((e==="launch"||e==="fling")&&this.hiss(1320,.42,.35),e==="land"&&(this.hiss(2150-t*460,.3+t*.58,.34+t*.38),this.bump(117+t*38),t>.82&&this.hiss(510,t*.42,.39)),e==="death"&&this.hiss(500,.75,1.42),e==="bounce"&&(this.bump(100+80*t),this.hiss(530,.75*t,.24),this.hiss(2600,.48*t,.17)),e==="wake"){this.hiss(870,.88,.68);for(let i of[0,.22,.71,.92,1.5,1.71])this.bump(88,i)}}}update(e,t){if(!this.ctx)return;let i=this.ctx.currentTime,s=Math.max(0,-Math.sin(t.pitch));this.water.setTargetAtTime(e&&!t.air?.2+.16*s+.035*Math.sin(i*9):0,i,.08),this.wind.setTargetAtTime(e?(t.air?.72:.22+.22*s)*Math.min(t.v,41)/26:0,i,.14)}toggle(){this.muted=!this.muted,this.ctx&&this.out.gain.setTargetAtTime(this.muted?0:.55,this.ctx.currentTime,.025)}};var pc=class{constructor(){let e=this.scene=new ci;this.cam=new vt(75,1,.03,50),e.background=new xe(599127);let t=v=>new Yt({color:v});function i(v,y,g,_,M){let b=new Qe(v,typeof y=="number"?new ti({color:y}):y);return e.add(b),b.position.set(g,_,M),b}let s=(v,y,g,_,M,b,T)=>i(new Lt(_,M,b),T,v,y,g),r=5779487;s(0,1.7,-4.05,12,5,.1,6256788),s(0,4,0,12,.1,9,10397884);for(let v of[-1,1])s(v*3.6,2,0,.1,5,9,6058897);for(let v=-15;v<=15;v++)s(v*.25,0,0,.248,.05,10,r);s(0,.41,0,2.68,.74,4.1,r),s(0,.8,0,2.65,.21,4.15,15857919);let a=new Ii(3.25,4.32,130,150),o=a.attributes.position;for(let v=0;v<o.count;v++){let y=o.getX(v),g=o.getY(v),_=.33*Math.exp(-((Math.abs(y)-.32)**2)*8-(g-.12)**2*1.74),M=Math.sin(18*y+3*Math.sin(g*4)+g*4)*.037+Math.cos(g*10+y*3)*.026,b=Math.max(0,Math.abs(y)-1.23)**1.6*2.2+Math.max(0,g-1.87)**1.3;o.setZ(v,_+M-b+.04*Math.sin(g*7+y*8)+.014*Math.sin(g*18-y*12))}a.computeVertexNormals();let l=i(a,8890838,0,1.12,0);l.rotation.x=-Math.PI/2,this.duvet=l.material,s(0,1,-3.98,9,.12,.14,r);let c=t(7715583);s(1.38,2.2,-3.95,2.38,2.32,.06,c);for(let v=0;v<90;v++){let y=.24+Math.random()*2.28,g=1.17+Math.random()*2.1;s(y,g,-3.9,.014,.014,.01,t(16777215))}for(let v=0;v<20;v++){let y=.22+Math.random()*.83;s(.32+v*.113,1.1+y/2,-3.89,.13,y,.03,t(2311799))}for(let v of[-1,0,1])s(1.38+1.16*v,2.2,-3.84,.08,2.42,.15,r);for(let v of[-1,1])s(1.38,2.2+v*1.16,-3.84,2.42,.11,.16,r);for(let v=0;v<12;v++)s(1.38,3.38-v*.092,-3.74,2.5,.046,.086,1520732).rotation.x=-.26;for(let v=0;v<16;v++)s((v<8?-.41:2.22)+v%8*.09,1.97,-3.57+.08*Math.sin(v*2),.13,3.31,.12,2176085);let h=new ms().load("assets/coast.png");h.colorSpace=It,s(-1.77,2.38,-3.95,1.94,1.1,.12,r),s(-1.77,2.38,-3.87,1.81,.94,.04,new Yt({map:h,color:9070983})),s(-2.03,.62,-1.16,1.16,1.24,.9,r);let u=new vr(16749111,4,5);u.position.set(-2.1,1.94,-1.2),e.add(u),i(new Zt(.24,.37,.43,32),t(16764023),-2.1,1.96,-1.24),i(new Zt(.042,.077,.55),r,-2.1,1.51,-1.24),i(new Zt(.2,.2,.05),r,-2.1,1.27,-1.24);let d=document.createElement("canvas");d.width=320,d.height=128;let p=d.getContext("2d");p.fillStyle="#0f1327",p.fillRect(0,0,320,128),p.font="bold 95px monospace",p.fillStyle="#ff6754",p.fillText("03:17",16,96);let m=new ra(d);m.colorSpace=It;let x=s(-1.75,1.4,-.85,.53,.23,.23,1710887);x.rotation.y=.86,i(new Ii(.51,.2),new Yt({map:m}),-1.65,1.4,-.77).rotation.y=.86;let f=this.moon=new vr(7518975,10,9);f.position.set(1.38,2.5,-3.28),e.add(f,new Li(9221887,3416135,.57))}draw(e,t,i){let s=this.cam,r=1-Math.exp(-i*6)*Math.cos(i*9),a=.022*Math.sin(i*5);s.aspect=t,s.fov=t<1?94:75,s.updateProjectionMatrix(),s.position.set(-.12*r,1.36+r*.8+a,1.65-.72*r),s.rotation.set(.36-.73*r+a,.12*r,.09*Math.sin(i*8)*Math.exp(-i*1.3),"YXZ"),e.render(this.scene,s)}};var fc=class{constructor(e,t,i){this.id=e.pointerId,this.radius=_e(Math.min(t,i)*.195,56,104),this.baseX=e.clientX-_e((e.clientX/t-.5)*2.48,-.81,.81)*this.radius,this.baseY=e.clientY,this.move(e)}move(e){let t=e.clientX-this.baseX,i=this.baseY-e.clientY,s=Math.hypot(t,i),r=_e((s-2.4)/(this.radius-2.4),0,1),a=r*(.57+.43*r);this.x=t/(s||1)*a,this.forward=i/(s||1)*a,s>this.radius&&(this.baseX=e.clientX-this.x*this.radius,this.baseY=e.clientY+this.forward*this.radius)}};var ni=R,Jv=[38655,16732421,16717423,54710,16758784,6698990,9034262,16252159,16765460,16734720,724247,660546],ka=Jv.map(n=>new xe(n).convertLinearToSRGB());function mc(n,e){let t=new qe;for(let i of["position","normal","uv","tint"])t.setAttribute(i,new ye(n[i],i==="uv"?2:3));return t.setIndex(n.idx),new Qe(t,e)}var gc=()=>({position:[],normal:[],uv:[],tint:[],idx:[]});function sd(n,e,t,i,s,r,a,o,l){let c=n.position.length/3;n.position.push(e.x,e.y,e.z),n.normal.push(t.x,t.y,t.z),n.tint.push(i.r,i.g,i.b),n.uv.push(s,r),a&&l&&n.idx.push(c-o-1,c-o,c,c-o-1,c,c-1)}function Kv(n,e,t){let i=n.position.length/3,s=Wn(e,t),r=s.length-1,a=e.colors[t],o=mt(e.seed^t*2946883),l=ka[a].clone().lerp(ka[(a+1+Math.floor(4*o()))%7],.46),c=26+o()*19,h,u=0;for(let d=0;d<=r;d++){let y=function(g,_,M,b,T){let P=gt(p,g,_),w=Es(p,M,b),A=new ni(w.x,w.y,-w.forward);sd(n,new ni(P.x,P.y,-P.forward),A,m,T,u,v++,112,d)},p=s[d];h&&(u+=Math.hypot(p.x-h.x,p.y-h.y,p.forward-h.forward)),h=p;let m=u>52&&u/c%1>.69?l:ka[a],x=p.r,f=p.arc,v=0;for(let g=-22;g<=22;g++){let _=g*f/22;y(x*Math.sin(_),x*(1-Math.cos(_)),-Math.sin(_),Math.cos(_),g/22)}for(let g of[1,-1]){for(let _=0;_<=10;_++){let M=(g===1?_:10-_)*Math.PI/10-f;y(g*((x+.075)*Math.sin(f)+.075*Math.sin(M)),x-(x+.075)*Math.cos(f)+.075*Math.cos(M),g*Math.sin(M),Math.cos(M),g*1.1)}if(g===1)for(let _=22;_>=-22;_--){let M=_*f/22;y((x+.15)*Math.sin(M),x-(x+.15)*Math.cos(M),Math.sin(M),-Math.cos(M),1.25)}}}n.colliders.push({start:i,steps:r})}function Nr(n,e,t,i,s=100,r=14){let a=e.computeFrenetFrames(s,!!e.closed),o=e.getLength();for(let l=0;l<=s;l++){let c=e.getPointAt(l/s),h=ka[typeof i=="function"?i(l/s):i];for(let u=0;u<=r;u++){let d=u*2*Math.PI/r,p=a.normals[l].clone().multiplyScalar(Math.cos(d)).addScaledVector(a.binormals[l],Math.sin(d));sd(n,c.clone().addScaledVector(p,t),p,h,1.3,o*l/s,u,r+1,l)}}}function $v(n,e,t,i){function s(r,a,o,l,c,h,u){for(let p=0;p<=14;p++){let m=p/14*Math.PI;for(let x=0;x<=28;x++){let f=x*Math.PI/14,v=Math.sin(m)*Math.sin(f),y=Math.cos(m),g=Math.sin(m)*Math.cos(f),_=new ni(v/l,y/c,g/h).normalize(),M=new ni((r+v*l)*i,a+y*c,o+g*h).multiplyScalar(t).add(e);_.x*=i,sd(n,M,_,ka[u],1.35,2,x,29,p)}}}s(0,0,0,1.25,.8,.93,8),s(-.46,.9,.11,.8,.8,.8,8),s(-1.14,.74,.32,.48,.155,.44,9),s(-.94,1.06,.69,.094,.102,.094,10),s(-.95,1.102,.76,.028,.028,.028,7),s(.24,.02,.72,.69,.43,.26,8),s(1.06,.38,0,.38,.28,.39,8)}var nd=new WeakMap;function Dm(n){let e=n.lanes.reduce((t,i)=>Fi(n,i)>Fi(n,t)?i:t);return et(n,Fi(n,e),e)}function Im(n){if(nd.has(n))return nd.get(n);let e=Dm(n).forward-n.forward,t=Math.ceil(e/2),i=e/t,s={1:new Float32Array(t+1).fill(22),[-1]:new Float32Array(t+1).fill(22)};for(let r of n.lanes)for(let a of Wn(n,r)){let[o,l,,,c,h]=Fu(a),u=Math.min(t,Math.ceil((h-n.forward+9)/i));for(let d=Math.max(0,Math.floor((c-n.forward-9)/i));d<=u;d++)s[1][d]=Math.max(s[1][d],l+10),s[-1][d]=Math.max(s[-1][d],10-o)}for(let r of Object.values(s)){for(let a=1;a<=t;a++)r[a]=Math.max(r[a],r[a-1]-.86*i);for(let a=t;a>0;a--)r[a-1]=Math.max(r[a-1],r[a]-.86*i)}return nd.set(n,s),s}function Lm(n,e){return gt(n,e*(n.r+.075)*Math.sin(n.arc),n.r*(1-Math.cos(n.arc)))}function Qv(n,e,t=!1,i,s=e){let r=new rt,a=gc(),o=mt(n.seed);a.colliders=[];for(let m of n.lanes)Kv(a,n,m);if(n.i){let m=[],x=[];for(let y of n.lanes)for(let g of[-1,1])for(let _=0;_<24;_++){let M=(b,T)=>{let P=et(n,Hn(n,y)+b*st(n.i)*.042,y),w=g*(P.r*(.68-.09*Math.sin(b*.25))+T),A=gt(P,w,P.r-Math.sqrt(P.r*P.r-w*w)+.058);return[A.x,A.y,-A.forward]};m.push(...M(_,0),...M(_,.17),...M(_+1,0),...M(_,.17),...M(_+1,0),...M(_+1,.17))}for(let y of n.lanes)for(let g of[-1,1]){let _=et(n,Hn(n,y)+.6,y),M=Lm(_,g),b=M.x,T=(P,w)=>[b-g*2.26*P,M.y+4.55-2.6*w*(1-P*.68),-M.forward+.58*Math.sin(P*6)];for(let P=0;P<8;P++){let w=P/8,A=(P+1)/8;x.push(...T(w,0),...T(w,1),...T(A,0),...T(A,0),...T(w,1),...T(A,1))}}let f=new qe;f.setAttribute("position",new ye(x,3)),r.add(new Qe(f,new Yt({color:16770560,side:Mt})));let v=new qe;v.setAttribute("position",new ye(m,3)),r.add(new Qe(v,new Yt({color:16383999,side:Mt})))}if(n.i)for(let m of n.lanes)for(let x of[-1,1]){let f=et(n,Hn(n,m)+.6,m),v=Lm(f,x),y=new ni(v.x,v.y,-v.forward);Nr(a,new us(y,y.clone().add(new ni(0,4.55,0))),.13,g=>g<.6?7:8,6,8),Nr(a,new us(y.clone().add(new ni(0,4.46,0)),y.clone().add(new ni(-x*1.12,4.46,0))),.12,8,2,8)}for(let m of n.lanes)if(n.routes[m]?.kind==="levitate")for(let x=0;x<14;x++){let f=et(n,n.s+n.length*(.485+x*.011),m),v=new pn(Array.from({length:25},(y,g)=>{let _=(g/24-.5)*Math.PI*1.22,M=gt(f,6.4*Math.sin(_),1.3+6.4*Math.cos(_));return new ni(M.x,M.y,-M.forward)}));Nr(a,v,.46,x%3?7:n.color,26,7)}let l=Dm(n),c=gc();for(let m of[-1,1]){let x=(n.color+(m>0?1:4))%7,f=o()*Math.PI*2,v=Im(n)[m],y=Array.from(v,(g,_)=>{let M=_/(v.length-1),b=Math.sin(Math.PI*M)**2,T=m*(g+b*(4+4*Math.sin(M*14+f))),P=n.i?n.y+(l.y-n.y)*xi(M)+b*Math.sin(M*11+f)*19:et(n,n.s+n.length*M).y;return new ni(T,P-9,-n.forward-(l.forward-n.forward)*M)});if(i){let g=i,_=Im(g)[m][0];for(let M=1;M<=60;M++){let b=M/60,T=xi(b),P=Math.sin(b*Math.PI)**2,w=v.at(-1)+(_-v.at(-1))*T,A=m*(w+P*(6+5*Math.cos(b*7+f)));y.push(new ni(A,l.y+(g.y-l.y)*T-9-P*15,-l.forward-(g.forward-l.forward)*b))}}Nr(c,new pn(y),1.9,g=>g%.155<.014?7:x,t?230:330,11)}let h=mc(a,e);r.add(h);for(let m=0;m<c.uv.length;m+=2)c.uv[m]=1.6;if(r.add(mc(c,s)),r.userData.surface={rows:a.colliders,points:h.geometry.attributes.position},n.i>3&&o()<.4){let m=gc(),x=o()>.5?1:-1;for(let v=0;v<3;v++){let y=n.s+n.length*(.4+.155*v),g=et(n,y,x);$v(m,new ni(x*(v?99:104),g.y+(v?4:8),-g.forward),v?1.75:5,x)}let f=mc(m,e);r.add(f),r.userData.flock=f}if(n.i>=3)return r;let u=[];for(let m of n.lanes){let x=function(f,v){let y=et(n,v,m),g=gt(y,f,y.r-Math.sqrt(y.r*y.r-f*f)+.11);return[g.x,g.y,-g.forward]};for(let f of[1.25,2.6,3.95])for(let v of[-1,1]){let y=Fi(n,m)-f;for(let g=0;g<8;g++){let _=g/8,M=(g+1)/8;u.push(...x(_*v,y-_*.73),...x(M*v,y-M*.73),...x(_*v,y-_*.73-.47),...x(M*v,y-M*.73),...x(M*v,y-M*.73-.47),...x(_*v,y-_*.73-.47))}}}let d=new qe;d.setAttribute("position",new ye(u,3));let p=new Qe(d,new Yt({color:16773969,side:Mt}));return p.name="launch-chevrons",r.add(p),r}var vc=164;function ex(n,e,t){let i=mt(n^Math.imul(e+1,2654435761)),s=gc(),r=Math.PI*2;for(let o of[-1,1]){let l=i()*r,c=1+Math.floor(i()*4),h=24+i()*84,u=Math.floor(i()*7),d=Array.from({length:81},(v,y)=>{let g=y/80,_=l+g*r*c,M=Math.sin(g*Math.PI)**2;return new ni(o*(124+13*M*Math.cos(_)),M*(h*Math.sin(_)-38),-vc*g)});Nr(s,new pn(d),3.8,v=>v%.11<.02?(u+3)%7:u,156,9);let p=2+Math.floor(i()*5),m=42+i()*15,x=i()*142-98,f=Array.from({length:144},(v,y)=>{let g=r*y/144,_=m+11*Math.cos(g*p+l);return new ni(o*(178+24*Math.sin(g*p+l)),x+1.38*_*Math.sin(g),_*Math.cos(g)-vc*.5)});Nr(s,new pn(f,!0),2+i()*2,v=>v%.25<.09?u:(u+2)%7,210,9)}for(let o=0;o<s.uv.length;o+=2)s.uv[o]=2;let a=mc(s,t);return a.position.z=-vc*e,a}var xc=class{constructor(e,t=!1){this.compact=t,this.scene=e,Object.assign(this,nm(e)),this.distant=new lt({vertexShader:this.pipe.vertexShader,fragmentShader:this.pipe.fragmentShader,uniforms:this.uniforms,transparent:!0,side:Mt,forceSinglePass:!0}),this.chunks=new Map,this.skyline=new Map}simplify(){this.simple=!0,this.dome.visible=!1,this.pipe.dispose(),this.distant.dispose(),this.pipe=new ps({vertexColors:!0,side:Mt,color:11848149});for(let e of this.chunks.values())this.simpleColors(e);for(let e of this.skyline.values())this.simpleColors(e)}simpleColors(e){e.traverse(t=>{let i=t.geometry?.getAttribute("tint");i&&(t.geometry.setAttribute("color",i),t.material=this.pipe)})}update(e,t,i){this.dome.position.copy(t.position),this.uniforms.clock.value=i,this.uniforms.rescue&&(this.uniforms.rescue.value=e.rescueView),this.uniforms.wash&&(this.uniforms.wash.value=e.air?0:Math.max(e.impact,e.wash)),this.uniforms.dream.value=.5-.5*Math.cos(e.s/280);let s=Math.floor(e.travel/vc);for(let[r,a]of this.skyline)(this.seed!==e.seed||r<s-2||r>s+2)&&(this.scene.remove(a),a.geometry.dispose(),this.skyline.delete(r));this.seed=e.seed;for(let r=s-2;r<=s+2;r++){if(!this.skyline.has(r)){let a=ex(e.seed,r,this.simple?this.pipe:this.distant||this.pipe);this.simple&&this.simpleColors(a),this.skyline.set(r,a),this.scene.add(a)}this.skyline.get(r).position.y=this.uniforms.datum.value+245}for(let[r,a]of this.chunks)e.list.includes(r)||(a.traverse(o=>{o.geometry?.dispose(),o.material!==this.pipe&&o.material!==this.distant&&o.material?.dispose()}),this.scene.remove(a),this.chunks.delete(r));for(let r of e.list){if(r!==e.track&&(r!==e.list[1]||!e.recovery&&r.s>e.s+e.list[1].gap+e.v*1.65))break;if(!this.chunks.has(r)){let o=Qv(r,this.pipe,this.compact,e.list[r===e.track?1:2],this.simple?this.pipe:this.distant);this.simple&&this.simpleColors(o),this.chunks.set(r,o),this.scene.add(o)}let a=this.chunks.get(r).userData.flock;a&&(a.position.y=1.15*Math.sin(i*2))}}};var he=n=>document.querySelector(n),Va=matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>1;function tx(){try{return new Dl({canvas:he("#view"),antialias:!Va,alpha:!1})}catch(n){throw he("#loading").textContent="This game needs WebGL 2",he("#loading").style.fontSize="5vw",n}}var Ut=tx(),Cn=new ci,nt=new vt(73,1,.15,1900);Cn.add(nt);var Fm=new gn(16774629,2.2);Fm.position.set(-3,6,2);Cn.add(Fm,new Li(16773865,7382220,1.65));var wn=new xc(Cn,Va),Sc=new Ir(Cn,wn.uniforms,Ut,Va),Kn=new hc(Sc,Cn,wn);function hd(){let n=innerWidth,e=innerHeight;!n||!e||(Ut.setPixelRatio(Math.min(devicePixelRatio,Va?1.35:1.65,Math.sqrt((Va?9e5:26e5)/(n*e)))),Ut.setSize(n,e,!1),nt.aspect=n/e,nt.fov=nt.aspect<1?101:81,nt.updateProjectionMatrix())}hd();addEventListener("resize",hd);var Ha=new uc,Sn=new dc,ud=new pc;Ut.autoClear=!1;var Wa=n=>[Math.floor(n/60),Math.floor(n%60),Math.floor(n*100)%100].map(e=>String(e).padStart(2,"0")).join(":").replace(/:(\d\d)$/,".$1"),Le,je,$n=0,Qi=0,En=0,An=0,Dt=null,ui=new Set,ix=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowLeft","ArrowDown","ArrowRight"]),ad=!1,Us=!1,Bt,za=!1,di=!1,ki,Om=0,dd=new nc(Cn,Ha,ud,Kn),pd=Rm(Ut,Qn,Wa),wc=new lc;try{ae.record=localStorage.getItem("dream.clip")!=="off"}catch{}function si(n,e){he(n).textContent!==e&&(he(n).textContent=e)}function Fr(n,e){he(n+" use").setAttribute("href","#"+e)}function Ns(n){(n==="play"||n==="menu")&&(vd=bc=0),Le=n,(n==="wake"||n==="menu")&&(wn.uniforms.theme.value=0),document.body.dataset.mode=n,$n=0,he("#hit").style.opacity=0,pd(),si("#start span",n==="over"?"Dream again":n==="paused"?"Resume":"Start run"),Fr("#start",n==="over"?"redo":"play"),ui.clear(),he("#aim").hidden=!0,he("#stick").hidden=!0,n!=="play"&&(En=An=0,Dt=null)}function fd(){je=new As(35,zm),Bt=null,he("#race").hidden=!0,Ns("menu")}var rd=new URLSearchParams(location.search).get("seed"),yc=[];async function Qn(n=!1,e,t=!1,i){if(!(za||di||he("#panel").open||!he("#resend").hidden)){if(Sn.unlock(),Le==="paused"){Ns("play"),$n=2;return}if(!(Le!=="menu"&&Le!=="over")){za=!0,he("#wallet").disabled=!0,he("#dock").inert=!0;try{let s=Le==="menu"&&/^[0-9]{1,10}$/.test(rd)&&Number(rd)<=4294967295,r=e??(n||t?je.seed:s?Number(rd):null);if(r===null)do r=Math.floor(Math.random()*4294967296);while(yc.includes(new As(r).track.start));let a=await _m(r,e!==void 0,t,i);Bt=new Pa(r,a,zm),he("#race").hidden=!0,Bm(a.race),je=Bt.r,ki=null,Om=0;try{let o=JSON.parse(localStorage.getItem("dream.ghost.v16"));!Bt.boosted&&o?.seed===r&&(ki=new Pa(r),ki.record=o)}catch{}yc.unshift(je.track.start),yc.length=Math.min(2,yc.length),dd.wear(ae.p.gear),wc.reset(),En=An=0,Dt=null,he("#loot").innerHTML=Ot(0),he("#toast").hidden=!0,Ns("play"),(t||a.boost==="skip")&&($n=2)}catch(s){jt(s.message)}finally{za=!1,he("#wallet").disabled=!1,he("#dock").inert=!1}}}}var Nm;async function Bm(n){if(clearTimeout(Nm),!(!n||Bt?.options.race!==n||!ae.online))try{let e=await oc(n);if(Bt?.options.race!==n)return;let t=e.rows.findIndex(r=>r.me)+1,i=e.rows.filter(r=>r.alive).length,s=i?i+" still riding":"Finished \xB7 #"+t+" / "+e.rows.length;he("#race").hidden=!1,he("#race").textContent="Heat "+n+" \xB7 "+s,i&&(Nm=setTimeout(()=>Bm(n),1500))}catch{}}function nx(n){pd(),si("#newBest",n.board+" \xB7 "+(n.record?"New best time":"Time survived")),he("#earn").innerHTML=Ot(n.coins)+Ot(n.gems,"gems")+Ot(n.keys,"keys"),he("#continue").hidden=!Ku(),he("#continue").disabled=!ae.p.revives&&ae.p.coins<75,he("#continue").innerHTML=ae.p.revives?"Revive free":"Revive "+Ot(75),he("#adContinue").hidden=!ae.ads||!Ku()||!!ae.p.revives,he("#adDouble").hidden=!ae.ads||!Bt.earned,si("#adDouble","Watch ad for +"+Bt.earned.toLocaleString("en-US")+" coins"),he("#resend").hidden=he("#discard").hidden=!0}async function km(n=!1){di=!0;try{nx(await(n?$u():bm(Bt)))}catch{si("#earn","Run not saved. Retry to reconnect."),he("#resend").hidden=he("#discard").hidden=!1}finally{di=!1}}he("#discard").onclick=()=>{!di&&confirm("Discard this unsaved run? Its rewards and time will be lost.")&&(Mm(),he("#resend").hidden=he("#discard").hidden=!0,fd())};he("#resend").onclick=()=>{di||km(!0)};he("#continue").onclick=()=>Qn(!1,void 0,!0);for(let[n,e]of[["#adContinue","revive"],["#adDouble","double"]])he(n).onclick=async()=>{if(!(di||za)){di=!0;try{await Tm(e),pd(),he(n).hidden=!0,e==="revive"?(di=!1,await Qn(!1,void 0,!0)):jt("Extra coins added")}catch(t){jt(t.message)}finally{di=!1}}};he("#video").onclick=async()=>{if(!(za||di)){di=!0;try{ad=!0,si("#video","Saving\u2026"),await wc.export(),jt("Clip saved")}catch{jt("Video export unavailable on this device")}finally{ad=!1,si("#video","Save clip"),di=!1}}};he("#share").onclick=async()=>{let n=new URL(location.protocol==="file:"||globalThis.dreamStore?"https://stuff.digiovanni.dev/slide/":location.href);n.search="?seed="+je.seed,n.hash="";let e="Can you beat "+Wa(je.elapsed)+" on Dream Drop?";try{navigator.share?await navigator.share({title:"Dream Drop",text:e,url:n.href}):(await navigator.clipboard.writeText(e+" "+n.href),jt("Challenge link copied"))}catch(t){t.name!=="AbortError"&&prompt("Copy this challenge",n.href)}};function zm(n,e,t,i){if(Sn.event(n,n==="coin"?e.value:je.impact),n==="coin"){dd.coins.pickup(e,nt,Qi);let s=he("#loot");s.innerHTML=Ot(Bt.earned)+'<b class="combo">\xD72</b>';let r=document.createElement("strong");if(r.className="gain tier"+e.value+(i?" perfect":""),r.textContent="+"+(e.line?.credited||t).toLocaleString("en-US"),i){let a=document.createElement("small");a.textContent="Perfect line!",r.append(a)}s.append(r),r.onanimationend=()=>r.remove()}if(n==="rescue"&&jt("Bubble saved you!"),(n==="land"||n==="bounce")&&navigator.vibrate?.(n==="bounce"?36:18),n==="death"){if(!Bt.boosted&&Bt.tape.length<12e4)try{(!ki||je.elapsed>ki.record.time)&&localStorage.setItem("dream.ghost.v16",JSON.stringify({seed:je.seed,time:je.elapsed,tape:Bt.tape}))}catch{}si("#reason",je.dead),si("#score",Wa(je.elapsed)),si("#newBest","Saving\u2026");for(let s of["#continue","#adContinue","#adDouble"])he(s).hidden=!0;he("#earn").textContent="",km(),Ns("fall"),Kn.begin(je)}}function Tc(){Le==="play"?Ns("paused"):Le==="paused"&&Qn()}he("#start").onclick=()=>Qn();he("#retry").onclick=()=>Qn(!0);he("#home").onclick=()=>{!di&&he("#resend").hidden&&fd()};he("#pause").onclick=Tc;he("#audio").onclick=()=>{Sn.unlock(),Sn.toggle(),Fr("#audio",Sn.muted?"silent":"loud"),he("#audio").setAttribute("aria-label",Sn.muted?"Enable sound":"Mute sound")};document.fullscreenEnabled||(he("#full").hidden=!0);he("#full").onclick=async()=>{document.fullscreenElement?await document.exitFullscreen():document.fullscreenEnabled&&await document.documentElement.requestFullscreen()};document.onfullscreenchange=()=>Fr("#full",document.fullscreenElement?"small":"expand");var od=!1;function md(n){n===od&&!Us||(od=n,si("#steerTip",n?"Hold to steer":"Move to steer"),si("#paceTip",n?"Drag up or down":"Up or down for speed"),Fr("#tips > span:first-child",n?"drag":"cursor"),Fr("#tips > span:last-child","pace"))}md(matchMedia("(pointer: coarse)").matches);var Tn=he("#view"),Ds=Ut.getContext(),gd=!1,vd=0,bc=0,_c=new Uint8Array(4);function sx(){if(!(wn.simple||![0,3,24,90].includes(vd++))){for(let[n,e]of[[.5,.53],[.37,.69],[.63,.62]])if(Ds.readPixels(Math.floor(n*Ds.drawingBufferWidth),Math.floor(e*Ds.drawingBufferHeight),1,1,Ds.RGBA,Ds.UNSIGNED_BYTE,_c),_c[0]+_c[1]+_c[2]>30){bc=0;return}++bc<2||Ds.isContextLost()||(wn.simplify(),Sc.simplify(),Ut.setClearColor(10017534),Ut.clear(),Ut.render(Cn,nt),Le!=="menu"&&Ha.draw(Ut,nt))}}function xd(){hd(),vd=bc=0,ld=performance.now(),Mc=0}Tn.addEventListener("webglcontextlost",n=>{n.preventDefault(),gd=!0;for(let e of[Cn,Ha.scene,ud.scene])e.traverse(t=>{t.geometry?.dispose(),t.isInstancedMesh&&t.dispose()});Le==="play"&&Tc(),he("#loading").textContent="Restoring graphics\u2026",he("#loading").style.display="block"});Tn.addEventListener("webglcontextrestored",()=>{Ut.autoClear=!1,gd=!1,Sc.index=null,wn.simple&&Ut.setClearColor(10017534),he("#loading").style.display="",xd()});addEventListener("pageshow",xd);addEventListener("pagehide",n=>{n.persisted||(Ut.dispose(),Ut.forceContextLoss())});function Gm(){En=Dt.x,An=Dt.forward;let n=he("#stick");n.hidden=!1,n.style.left=Dt.baseX+"px",n.style.top=Dt.baseY+"px",n.style.width=n.style.height=2*Dt.radius+"px",n.firstElementChild.style.transform="translate("+En*Dt.radius+"px,"+-An*Dt.radius+"px)"}function Vm(n){En=_e((n.clientX/innerWidth-.5)*2.35,-1,1),An=_e((.5-n.clientY/innerHeight)*2,-1,1)}Tn.onpointermove=n=>{if(Le==="play")if(n.pointerType==="mouse"){if(Dt||Us)return;md(!1),Vm(n)}else Dt?.id===n.pointerId&&(Dt.move(n),Gm())};Tn.onpointerdown=n=>{if(!(Le!=="play"||n.button!==0)&&!Dt){if(md(n.pointerType!=="mouse"),Us=!1,ui.clear(),!od)return Vm(n);Tn.setPointerCapture(n.pointerId),Dt=new fc(n,innerWidth,innerHeight),Gm()}};function rx(n){Dt?.id===n.pointerId&&(Dt=null,En=An=0,he("#stick").hidden=!0)}Tn.onpointerup=Tn.onpointercancel=Tn.onlostpointercapture=rx;document.addEventListener("keydown",n=>{n.repeat||he("#panel").open||n.target.matches("button:focus-visible")&&["Space","Enter"].includes(n.code)&&n.target.offsetWidth||(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&n.preventDefault(),ix.has(n.code)&&Le==="play"&&(Us||(si("#steerTip","Click for mouse"),si("#paceTip","WASD or arrows"),Fr("#tips > span:first-child","cursor")),Us=!0,En=An=0,Dt=null,he("#stick").hidden=!0,ui.add(n.code)),(n.code==="Escape"||n.code==="KeyP")&&Tc(),n.code==="KeyR"&&Le==="over"&&Qn(!0),n.code==="KeyM"&&he("#audio").click(),n.code==="KeyF"&&he("#full").click(),(n.code==="Space"||n.code==="Enter")&&(n.preventDefault(),Le!=="play"&&Qn()))});document.addEventListener("keyup",n=>ui.delete(n.code));addEventListener("blur",()=>{ui.clear(),En=An=0,Dt=null,he("#stick").hidden=!0});document.addEventListener("visibilitychange",()=>{document.hidden&&Le==="play"&&Tc(),document.hidden||xd()});var Ga=new Hl,Jn=new R;function ax(){he("#loot").classList.toggle("streak",Bt.combo>=5),si("#timer",Wa(je.elapsed));let n=he("#aim");if(n.hidden=!je.flight,je.recovery){let e=Ga.hit,t=Math.max(.08,(je.vy+Math.sqrt(je.vy**2+2*Xe*Math.max(0,je.y-je.terrain)))/Xe),i=Ga.point||Vn(je,t);Jn.set(i.x,i.y+.1,-i.forward).project(nt),n.hidden=Jn.z>1||Jn.z<0,n.style.left=_e(50+Jn.x*50,6,94)+"%",n.style.top=_e(50-Jn.y*50,12,88)+"%",n.classList.toggle("aligned",!!e)}if(je.flight){let e=je.list[1],t=je.forecast(),i=t.aligned;Jn.set(t.x,t.y+.18,-e.forward-t.dist).project(nt),n.style.left=_e(50+Jn.x*50,6,94)+"%",n.style.top=_e(50-Jn.y*50,17,82)+"%",n.classList.toggle("aligned",i)}}function ox(n){if($n+=n,Qi+=n,Le==="play"){let e=Number(ui.has("ArrowRight")||ui.has("KeyD"))-Number(ui.has("ArrowLeft")||ui.has("KeyA"));if(je.steer=Us?e:En,je.thrust=Us?Number(ui.has("ArrowUp")||ui.has("KeyW"))-Number(ui.has("ArrowDown")||ui.has("KeyS")):An,ki&&!ki.r.dead){let t=ki.record.tape[Om++];t===void 0?ki=null:ki.tick(((t>>8)-127)/127,((t&255)-127)/127)}Bt.tick(je.steer,je.thrust)}else Le==="fall"?(Kn.step(je,n,Sn),Kn.done&&(he("#video").hidden=!ae.record||!wc.frames.length,Kn.hide(),Ns("wake"),Sn.event("wake"))):Le==="wake"&&$n>1.72&&Ns("over");Le==="play"&&Ha.update(n,Qi,je,!1,nt.aspect)}function lx(){if(Ut.clear(),Le==="wake"||Le==="over"){let i=Le==="wake"?$n:$n+1.72;ud.draw(Ut,nt.aspect,i);return}let n=je,e=Ga.update(n,nt.aspect);nt.fov!==e&&(nt.fov=e,nt.updateProjectionMatrix());let t=Math.sin(Qi*1.43);if(Le==="menu")nt.position.set(t*.07,2.36+.035*t,0),nt.rotation.set(-.226+.003*t,.003*t,.003*t,"YXZ");else{let i=Le==="play"?Math.exp(-$n*4):0,s=.005+n.impact*(n.recovery?.bounced?.024:.057),r=n.slam,a=r?n.time-r.time:0,o=r?r.force*Math.exp(-a*5.8)*Math.sin(a*16):0,l=1.34;nt.position.set(n.x-l*Math.sin(n.twist)+n.clearance*Math.sin(n.heading),n.y+l*Math.cos(n.twist)*Math.cos(n.invert+(n.surfacePitch||0))+i*1.25-n.impact*.14+s*Math.sin(Qi*23),-(n.travel??n.s)+l*Math.sin(n.invert)-n.clearance*Math.cos(n.heading)),nt.rotation.set(n.pitch+s*Math.sin(Qi*28)-i*.04,-n.yaw,n.twist+n.roll+s*Math.sin(Qi*17),"YXZ"),(Le==="play"||Le==="paused")&&(nt.rotateY(-Ga.right),nt.rotateX(Ga.up+o*.13),nt.rotateZ(o*(r?.side||0)*.24)),Le==="fall"&&(Kn.frame(nt),he("#hit").style.opacity=Kn.flash)}if(nt.updateMatrixWorld(),Le==="play"&&ax(),Le==="play"||Le==="paused"||Le==="fall"){let i=je.track.i<2?0:1+(Math.floor(je.track.i/2)+new Date().getUTCMonth())%3;i!==wn.uniforms.theme.value&&(wn.uniforms.theme.value=i,i&&jt(["","Neon coast","Lagoon","Candy skies"][i]))}Sc.update(n),wn.update(n,nt,Qi),dd.draw(Le==="play"||Le==="paused"?Bt:null,nt,Qi,ki?.r),Ut.render(Cn,nt),(Le==="play"||Le==="paused")&&Ha.draw(Ut,nt),(Le==="menu"||Le==="play"||Le==="paused")&&sx()}var ld=performance.now(),Mc=0;function cd(n){if(gd||document.hidden||Ds.isContextLost()){requestAnimationFrame(cd);return}let e=_e((n-ld)*.001,0,.1);if(ld=n,Le!=="paused")for(Mc+=e*(Le==="play"?Bt.rate:1);Mc>=1/120;)ox(1/120),Mc-=1/120;Sn.update(Le==="play"||Le==="fall"&&Kn.contact<0,je),!he("#panel").open&&(!ad||Le!=="over")&&lx(),ae.record&&(Le==="play"||Le==="fall")&&wc.capture(Tn,Qi,Wa(je.elapsed)),requestAnimationFrame(cd)}await xm();fd();ae.unavailable&&jt("Cloud unavailable. Using device profile.");requestAnimationFrame(cd);
/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
